// CivilHub — Practice page (#practice): separate Quiz mode and Exam mode with full control.
//   Subject > main topic (checkboxes, shared builder from custom.js) > number of items > timer.
//   "Type coverage" + Generate: the app reads a typed coverage (e.g. "Highway: horizontal curves,
//   superelevation; Hydraulics; Webster") and picks the matching subjects/topics, then starts.
// Quiz mode runs here with an optional per-question timer. Exam mode uses the Mock exam engine
// (extras.js: drawMock / tickMock / finishMock) inside this page.
// Loaded after custom.js.

(function () {
  const CFG = "pxCfg";
  const cfg = Object.assign({ mode: "quiz", n: 20, qt: "0", qtc: 60, et: "3", etc: 60, cov: "" }, store.get(CFG, {}) || {});
  const saveCfg = () => store.set(CFG, cfg);
  let qTimer = null;

  // ---------- coverage parser ----------
  const STOP = new Set(["the", "of", "in", "and", "for", "to", "a", "an", "on", "with", "ng", "sa", "at", "mga", "ang", "including", "incl", "topic", "topics", "subject", "only", "part"]);
  const stem = (w) => (w.length > 4 && w.endsWith("ies") ? w.slice(0, -3) + "y" : w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
  const toks = (s) => String(s).toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9\s/-]/g, " ").split(/[\s/-]+/).filter((w) => w && !STOP.has(w)).map(stem);
  const norm = (s) => toks(s).join(" ");
  const ALIAS = {
    hydraulics: "fluids", "fluid mechanic": "fluids", fluid: "fluids", geotech: "geotech", "soil mechanic": "geotech", soil: "geotech",
    rcd: "rcd", "reinforced concrete": "rcd", concrete: "rcd", steel: "steel", timber: "timber", math: "math", mathematics: "math",
    strength: "strength", "mechanic material": "strength", som: "strength", statics: "statics", static: "statics", dynamics: "dynamics", dynamic: "dynamics",
    surveying: "surveying", survey: "surveying", highway: "highway", transpo: "transpo", transportation: "transpo",
    hydrology: "hydro", hydro: "hydro", structural: "structural", "theory structure": "structural", structure: "structural",
    construction: "construction", econ: "econ", "engineering economy": "econ", economy: "econ", environmental: "env", env: "env",
    physics: "physics", chemistry: "chem", chem: "chem", statistics: "stats", stat: "stats", geology: "geology", foundation: "foundation",
    earthquake: "earthquake", seismic: "earthquake", bridge: "bridge", pavement: "pavement", railway: "railairport", airport: "railairport",
    geomatics: "geomatics", gis: "geomatics", gnss: "geomatics", ethics: "laws", laws: "laws", law: "laws",
  };

  const ALIASN = Object.fromEntries(Object.entries(ALIAS).map(([k, v]) => [norm(k), v]));
  // Generic words that are dropped when the rest of a phrase still says something ("soil compaction" -> "compaction").
  const GENERIC = new Set(["soil", "design", "analysis", "engineering", "method", "theory", "basic", "problem", "computation", "solving", "principle"]);
  // same word, or same 6-letter root ("integration" ~ "integral")
  const wm = (a, b) => a === b || (a.length >= 6 && b.length >= 6 && a.slice(0, 6) === b.slice(0, 6));
  const coreToks = (s) => { const a = toks(s), b = a.filter((w) => !GENERIC.has(w)); return b.length ? b : a; };

  function questionsFor(sid, tp) { return QUIZ.filter((q) => q.s === sid && (!tp || q.t === tp)); }
  const hasQ = (sid) => QUIZ.some((q) => q.s === sid);

  function matchSubject(seg) {
    const n = norm(seg);
    if (!n) return null;
    if (ALIASN[n] && hasQ(ALIASN[n])) return ALIASN[n];
    const segT = toks(seg);
    let best = null, bestScore = 0;
    SUBJECTS.forEach((s) => {
      if (!hasQ(s.id)) return;
      const st = toks(s.name);
      const hit = st.filter((w) => segT.includes(w)).length;
      // whole subject name typed (or almost), and the phrase is mostly that name
      const score = hit / st.length;
      if (hit && score >= 0.75 && hit / segT.length >= 0.6 && score > bestScore) { best = s.id; bestScore = score; }
    });
    return best;
  }

  function matchTopics(seg, onlySid) {
    const segT = coreToks(seg);
    if (!segT.length) return [];
    const found = [];
    SUBJECTS.forEach((s) => {
      if (onlySid && s.id !== onlySid) return;
      s.topics.forEach((tp) => {
        if (!questionsFor(s.id, tp).length) return;
        const tt = toks(tp);
        const hit = segT.filter((w) => tt.some((x) => wm(w, x))).length;
        if (!hit) return;
        const score = Math.min(hit / segT.length, 1) * 0.7 + (hit / tt.length) * 0.3;
        if (hit / segT.length >= 0.6 && segT.some((w) => w.length >= 4 && tt.some((x) => wm(w, x)))) found.push({ sid: s.id, tp, score, full: hit === segT.length && hit / tt.length >= 0.34 });
      });
    });
    found.sort((a, b) => b.score - a.score);
    const top = found.length ? found[0].score : 0;
    // keep every topic that contains all the typed words, plus near-ties of the best
    return found.filter((f) => f.score >= top - 0.05 || f.full).slice(0, 6);
  }

  function matchKeyword(seg, onlySid) {
    const segT = coreToks(seg).filter((w) => w.length >= 3);
    if (!segT.length) return [];
    const by = {};
    QUIZ.forEach((q) => {
      if (!q.t || (onlySid && q.s !== onlySid)) return;
      const text = norm(q.q + " " + q.e);
      if (segT.every((w) => text.includes(w))) { const k = q.s + "|" + q.t; by[k] = (by[k] || 0) + 1; }
    });
    return Object.entries(by).filter(([, c]) => c >= 2).sort((a, b) => b[1] - a[1]).slice(0, 3)
      .map(([k]) => { const [sid, tp] = k.split("|"); return { sid, tp }; });
  }

  // Returns { sel, hits: [label], miss: [phrase] }
  window.parseCoverage = (text) => {
    const sel = {}, hits = [], miss = [];
    const addSub = (sid) => { sel[sid] = null; hits.push(`📚 ${subjById[sid].name} — ${t("all topics", "lahat ng topic")}`); };
    const addTop = (sid, tp) => {
      if (sel[sid] === null) return;
      sel[sid] = sel[sid] || [];
      if (!sel[sid].includes(tp)) { sel[sid].push(tp); hits.push(`📄 ${tp} <span class="meta">(${subjById[sid].name})</span>`); }
    };
    String(text).split(/\n|;/).map((x) => x.trim()).filter(Boolean).forEach((line) => {
      let hint = null, rest = line;
      const m = line.match(/^([^:]{2,60}):(.*)$/);
      if (m) { hint = matchSubject(m[1]); rest = m[2]; if (hint && !rest.trim()) { addSub(hint); return; } if (!hint) rest = line.replace(":", ","); }
      rest.split(/,|\|/).map((x) => x.trim()).filter(Boolean).forEach((seg) => {
        if (!hint) { const sid = matchSubject(seg); if (sid) { addSub(sid); return; } }
        // inside the named subject first (topic names, then question text), then everywhere
        let list = matchTopics(seg, hint);
        if (!list.length && hint) list = matchKeyword(seg, hint);
        if (!list.length && hint) list = matchTopics(seg, null);
        if (!list.length) list = matchKeyword(seg, null);
        if (list.length) list.forEach((x) => addTop(x.sid, x.tp));
        else miss.push(seg);
      });
    });
    return { sel, hits, miss };
  };

  // ---------- view ----------
  const qTimes = [["0", "No timer", "Walang timer"], ["30", "30 s per question", "30 s bawat tanong"], ["60", "1 min per question", "1 min bawat tanong"], ["90", "1.5 min per question", "1.5 min bawat tanong"], ["120", "2 min per question", "2 min bawat tanong"], ["c", "Custom seconds…", "Custom na segundo…"]];
  const eTimes = [["3", "Board pace — 3 min per item", "Board pace — 3 min bawat item"], ["1.5", "Speed drill — 1.5 min per item", "Speed drill — 1.5 min bawat item"], ["c", "Custom total time…", "Custom na kabuuang oras…"], ["0", "No timer", "Walang timer"]];
  const opt = (list, v) => list.map(([k, en, fil]) => `<option value="${k}" ${k === v ? "selected" : ""}>${t(en, fil)}</option>`).join("");

  views.practice = () => {
    const run = store.get("mockRun", null);
    if (run && !run.done && run.practice) return `<h1>⏱ ${t("Exam mode", "Exam mode")}</h1><div id="mockbox"></div>`;
    const quiz = cfg.mode === "quiz";
    return `<h1>🎯 ${t("Practice: Quiz & Exam", "Practice: Quiz at Exam")}</h1>
    <div class="px-modes" role="tablist">
      <button class="px-mode ${quiz ? "on" : ""}" data-mode="quiz" role="tab"><b>📝 ${t("Quiz mode", "Quiz mode")}</b><small>${t("Answer and explanation right after each question", "Sagot at paliwanag agad pagkatapos ng bawat tanong")}</small></button>
      <button class="px-mode ${!quiz ? "on" : ""}" data-mode="exam" role="tab"><b>⏱ ${t("Exam mode", "Exam mode")}</b><small>${t("Timer, answers shown only after you submit, 70% to pass", "May timer, makikita lang ang sagot pagka-submit, 70% para pumasa")}</small></button>
    </div>
    <div id="pxSetup">
      <section class="card px-step"><h3><span class="px-num">1</span> ${t("Type the coverage", "I-type ang coverage")} <span class="meta">(${t("optional", "opsyonal")})</span></h3>
        <p class="meta">${t("Write subjects or topics separated by commas. Example:", "Isulat ang subjects o topics, hiwalay sa kuwit. Halimbawa:")} <i>Highway: horizontal curves, superelevation; Hydraulics; Webster signal timing</i></p>
        <textarea id="pxCov" rows="3" placeholder="${t("e.g. Surveying, vertical curves, Manning, bearing capacity", "hal. Surveying, vertical curves, Manning, bearing capacity")}">${esc(cfg.cov)}</textarea>
        <p class="px-row"><button class="btn" id="pxGen">⚡ ${t("Generate", "I-generate")} ${quiz ? t("quiz", "quiz") : t("exam", "exam")}</button>
          <button class="btn ghost" id="pxFill">${t("Only fill the picker", "Ilagay lang sa picker")}</button></p>
        <div id="pxMatch"></div></section>
      <section class="px-step"><h3 class="px-h"><span class="px-num">2</span> ${t("Subjects and main topics", "Subjects at main topics")}</h3>
        ${customBuilderHTML("px")}</section>
      <section class="card px-step"><h3><span class="px-num">3</span> ${t("Number of items", "Bilang ng items")}</h3>
        <div class="px-row"><input id="pxN" type="number" min="1" max="300" value="${cfg.n}" inputmode="numeric">
          ${[10, 20, 30, 50, 100].map((n) => `<button class="btn ghost px-chip" data-n="${n}">${n}</button>`).join("")}
          <button class="btn ghost px-chip" data-n="all">${t("All", "Lahat")}</button></div>
        <p class="meta" id="pxAvail"></p></section>
      <section class="card px-step"><h3><span class="px-num">4</span> ${t("Timer", "Timer")}</h3>
        ${quiz ? `<select id="pxQT">${opt(qTimes, cfg.qt)}</select>
          <label class="lbl" id="pxQTcL" ${cfg.qt === "c" ? "" : "hidden"}>${t("Seconds per question", "Segundo bawat tanong")} <input id="pxQTc" type="number" min="5" max="1800" value="${cfg.qtc}"></label>
          <p class="meta">${t("When the time for a question runs out, it counts as wrong and the answer is shown.", "Kapag naubos ang oras sa isang tanong, mali ito at ipapakita ang sagot.")}</p>`
        : `<select id="pxET">${opt(eTimes, cfg.et)}</select>
          <label class="lbl" id="pxETcL" ${cfg.et === "c" ? "" : "hidden"}>${t("Total time (minutes)", "Kabuuang oras (minuto)")} <input id="pxETc" type="number" min="1" max="600" value="${cfg.etc}"></label>
          <p class="meta">${t("When time runs out, the exam is submitted automatically.", "Kapag naubos ang oras, awtomatikong isa-submit ang exam.")}</p>`}</section>
      <p><button class="btn install-big" id="pxStart">▶ ${quiz ? t("Start quiz", "Simulan ang quiz") : t("Start exam", "Simulan ang exam")}</button></p>
    </div>
    <div id="pxBox"></div>`;
  };

  // ---------- quiz runner ----------
  function startPracticeQuiz(items, label) {
    clearInterval(qTimer);
    const per = cfg.qt === "c" ? Math.max(5, Math.min(1800, +cfg.qtc || 60)) : +cfg.qt;
    $("#pxSetup").hidden = true; $$(".px-modes").forEach((x) => (x.hidden = true));
    const box = $("#pxBox");
    let idx = 0, score = 0; const missed = [], tally = {};
    const finish = () => {
      clearInterval(qTimer);
      const pct = Math.round((score / items.length) * 100);
      box.innerHTML = `<div class="card q-card"><h2 style="margin-top:0">${pct >= 70 ? "🎉" : "📘"} ${t("Score", "Score")}: ${score}/${items.length} (${pct}%)</h2>
        <p class="meta">${esc(label)}</p>
        <table><thead><tr><th>Subject</th><th>Score</th></tr></thead><tbody>${Object.entries(tally).map(([s, [r, n]]) => `<tr><td>${esc(subjById[s].name)}</td><td>${r}/${n} (${Math.round((r / n) * 100)}%)</td></tr>`).join("")}</tbody></table>
        <p class="px-row" style="margin-top:12px"><button class="btn" id="pxAgain">🔁 ${t("New set, same coverage", "Bagong set, parehong coverage")}</button><button class="btn ghost" id="pxBack">⚙ ${t("Change setup", "Baguhin ang setup")}</button></p></div>
        ${missed.length ? `<h3>${t("Review your mistakes", "I-review ang mga mali mo")} (${missed.length})</h3>` + missed.map(([q, pick], i) => `<div class="card review bad"><div class="meta">${i + 1}. ${esc(subjById[q.s].name)}${q.t ? " · " + esc(q.t) : ""}</div><b>${esc(q.q)}</b>${fb(q, pick)}</div>`).join("")
          : `<p class="ok">${t("No mistakes — perfect! 🎉", "Walang mali — perfect! 🎉")}</p>`}`;
      $("#pxAgain").onclick = () => start();
      $("#pxBack").onclick = () => route();
      window.scrollTo(0, 0);
    };
    const fb = (q, pick) => pick >= 0 ? feedbackHTML(q, pick)
      : `<div class="explain fb bad"><b>⏰ ${t("Time's up", "Ubos na ang oras")}</b><div class="fb-ans">${t("Correct answer", "Tamang sagot")}: <b>${String.fromCharCode(65 + q.a)}. ${esc(q.c[q.a])}</b></div><div class="fb-why"><b>${t("Explanation", "Paliwanag")}:</b> ${esc(q.e)}</div></div>`;
    const answer = (q, pick) => {
      clearInterval(qTimer);
      $$(".choice", box).forEach((b) => { b.disabled = true; if (+b.dataset.i === q.a) b.classList.add("correct"); if (+b.dataset.i === pick && pick !== q.a) b.classList.add("wrong"); });
      if (pick === q.a) score++; else missed.push([q, pick]);
      tally[q.s] = tally[q.s] || [0, 0]; tally[q.s][1]++; if (pick === q.a) tally[q.s][0]++;
      $("#pxExp").innerHTML = `${fb(q, pick)}<p style="margin-top:12px"><button class="btn" id="pxNext">${idx + 1 < items.length ? t("Next →", "Susunod →") : t("See score", "Tingnan ang score")}</button></p>`;
      $("#pxNext").onclick = () => { idx++; idx < items.length ? show() : finish(); };
    };
    const show = () => {
      const q = QUIZ[items[idx]];
      box.innerHTML = `<div class="px-top card"><div><b>📝 ${t("Quiz mode", "Quiz mode")}</b><div class="meta">${esc(label)}</div></div>
          <div class="meta">${idx + 1}/${items.length} · ${t("Score", "Score")} ${score}</div>${per ? `<div class="mock-clock" id="pxClock"></div>` : ""}
          <button class="btn ghost" id="pxQuit">✕ ${t("Stop", "Itigil")}</button></div>
        ${per ? `<div class="px-bar"><i id="pxBar"></i></div>` : ""}
        <div class="card q-card"><div class="meta">${esc(subjById[q.s].name)}${q.t ? " · " + esc(q.t) : ""}</div><h3>${esc(q.q)}</h3>
        <div class="choices">${q.c.map((c, i) => `<button class="choice" data-i="${i}">${String.fromCharCode(65 + i)}. ${esc(c)}</button>`).join("")}</div><div id="pxExp"></div></div>`;
      $$(".choice", box).forEach((b) => b.onclick = () => answer(q, +b.dataset.i));
      $("#pxQuit").onclick = () => { if (confirm(t("Stop this quiz and see your score so far?", "Itigil ang quiz at tingnan ang score?"))) { items = items.slice(0, idx); items.length ? finish() : route(); } };
      if (per) {
        const end = Date.now() + per * 1000;
        const tick = () => {
          const left = Math.max(0, end - Date.now()), s = Math.ceil(left / 1000);
          const c = $("#pxClock"), bar = $("#pxBar"); if (!c) { clearInterval(qTimer); return; }
          c.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; c.classList.toggle("low", s <= 10);
          bar.style.width = (left / (per * 1000)) * 100 + "%";
          if (!left) answer(q, -1);
        };
        clearInterval(qTimer); tick(); qTimer = setInterval(tick, 250);
      }
      window.scrollTo(0, 0);
    };
    const start = () => {
      const pool = customPool(); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      items = pool.slice(0, items.length || cfg.n); idx = 0; score = 0; missed.length = 0; Object.keys(tally).forEach((k) => delete tally[k]);
      show();
    };
    show();
  }

  function startExam(items, label) {
    const minutes = cfg.et === "c" ? Math.max(1, Math.min(600, +cfg.etc || 60)) : items.length * +cfg.et;
    store.set("mockRun", { set: t("Exam: ", "Exam: ") + label, items, answers: items.map(() => null), flags: items.map(() => false), idx: 0,
      end: minutes ? Date.now() + minutes * 60000 : 0, done: false, practice: true });
    route();
  }

  function begin() {
    const pool = customPool();
    if (!pool.length) { toast(t("Pick at least one subject (step 2), or type a coverage and tap Generate.", "Pumili ng kahit isang subject (step 2), o mag-type ng coverage at pindutin ang Generate.")); return; }
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const n = cfg.n === "all" ? pool.length : Math.max(1, Math.min(300, +cfg.n || 20));
    const items = pool.slice(0, n), label = customLabel();
    if (cfg.mode === "quiz") startPracticeQuiz(items, label); else startExam(items, label);
  }

  EXTRA_INIT.practice = () => {
    clearInterval(qTimer);
    if (typeof mockTimer !== "undefined") clearInterval(mockTimer);
    const run = store.get("mockRun", null);
    if (run && !run.done && run.practice && $("#mockbox")) {
      drawMock();
      if (run.end) mockTimer = setInterval(() => { if (location.hash.startsWith("#practice")) tickMock(); else clearInterval(mockTimer); }, 1000);
      return;
    }
    $$("[data-mode]").forEach((b) => b.onclick = () => { cfg.mode = b.dataset.mode; saveCfg(); route(); });
    const avail = () => { const n = customPool().length; $("#pxAvail").textContent = n ? t(`${n} questions available in your picks.`, `${n} tanong ang pwedeng lumabas sa pinili mo.`) : ""; };
    initCustomBuilder("px", avail);
    const nIn = $("#pxN");
    nIn.oninput = () => { cfg.n = nIn.value; saveCfg(); };
    $$("[data-n]").forEach((b) => b.onclick = () => { cfg.n = b.dataset.n; nIn.value = b.dataset.n === "all" ? customPool().length || "" : b.dataset.n; saveCfg(); });
    const wire = (selId, boxId, inId, k, kc) => {
      const s = $(selId); if (!s) return;
      s.onchange = () => { cfg[k] = s.value; $(boxId).hidden = s.value !== "c"; saveCfg(); };
      $(inId).oninput = (e) => { cfg[kc] = e.target.value; saveCfg(); };
    };
    wire("#pxQT", "#pxQTcL", "#pxQTc", "qt", "qtc");
    wire("#pxET", "#pxETcL", "#pxETc", "et", "etc");
    const cov = $("#pxCov");
    cov.oninput = () => { cfg.cov = cov.value; saveCfg(); };
    const apply = () => {
      const r = parseCoverage(cov.value);
      const ok = Object.keys(r.sel).length;
      $("#pxMatch").innerHTML = !cov.value.trim() ? "" : `<div class="px-match">
        ${r.hits.length ? `<p><b>✔ ${t("Matched", "Nahanap")}:</b></p><ul>${r.hits.map((h) => `<li>${h}</li>`).join("")}</ul>` : ""}
        ${r.miss.length ? `<p class="adm-warn">✘ ${t("Not found", "Hindi nahanap")}: ${r.miss.map(esc).join(", ")}</p>` : ""}</div>`;
      if (ok) customSet(r.sel);
      return ok;
    };
    $("#pxFill").onclick = () => { if (!cov.value.trim()) { toast(t("Type a coverage first.", "Mag-type muna ng coverage.")); return; } if (apply()) toast(t("Picker filled — check step 2.", "Napunan ang picker — tingnan ang step 2.")); };
    $("#pxGen").onclick = () => {
      if (!cov.value.trim()) { toast(t("Type a coverage first, e.g. “Highway, Manning, bearing capacity”.", "Mag-type muna ng coverage, hal. “Highway, Manning, bearing capacity”.")); cov.focus(); return; }
      if (!apply()) { toast(t("Nothing matched. Try subject or topic names.", "Walang nahanap. Subukan ang pangalan ng subject o topic.")); return; }
      begin();
    };
    $("#pxStart").onclick = begin;
    avail();
  };
})();
