// CivilHub extras: backup & restore, mock board exam, flashcards, worked examples & diagrams
// on subject pages, and more calculators. Loaded after app.js (uses its globals).

window.EXTRA_INIT = {};

// =====================================================================
// 1. Backup & restore (everything the app saves on this device)
// =====================================================================
const PREFIX = "civilhub:";
function allSavedKeys() { return Object.keys(localStorage).filter((k) => k.startsWith(PREFIX)); }

function exportBackup() {
  const data = {};
  allSavedKeys().forEach((k) => { data[k.slice(PREFIX.length)] = localStorage.getItem(k); });
  const now = new Date();
  const file = { app: "CivilHub", format: 1, exported: now.toISOString(), data };
  const blob = new Blob([JSON.stringify(file, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `civilhub-backup-${now.toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  store.set("lastBackup", now.toISOString());
  toast(t("✔ Backup file saved. Keep it in Google Drive, Messenger or email so it's safe.", "✔ Na-save ang backup file. Itago sa Google Drive, Messenger o email para ligtas."), 5000);
}

function importBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    let parsed;
    try { parsed = JSON.parse(reader.result); } catch { parsed = null; }
    if (!parsed || parsed.app !== "CivilHub" || typeof parsed.data !== "object") {
      toast(t("✘ That is not a CivilHub backup file.", "✘ Hindi ito CivilHub backup file."), 5000); return;
    }
    const when = new Date(parsed.exported).toLocaleString();
    if (!confirm(t(`Restore the backup from ${when}?\nThis replaces the notes, pages and progress on this device.`,
      `I-restore ang backup mula ${when}?\nPapalitan nito ang notes, pages at progress sa device na ito.`))) return;
    allSavedKeys().forEach((k) => localStorage.removeItem(k));
    Object.entries(parsed.data).forEach(([k, v]) => { if (typeof v === "string") localStorage.setItem(PREFIX + k, v); });
    sessionStorage.setItem("civilhub:restored", "1");
    location.reload();
  };
  reader.readAsText(file);
}

function backupCardHTML() {
  const last = store.get("lastBackup", null);
  const pages = (store.get("pages", []) || []).length;
  return `<div class="card backup-card">
    <h3>💾 ${t("Backup & restore", "Backup at restore")}</h3>
    <p>${t("Your notes, saved pages, progress and starred formulas live only on this device. Save a backup file so you don't lose them if you clear your browser or change phones.",
      "Nasa device na ito lang ang notes, saved pages, progress at starred formulas mo. Mag-save ng backup file para hindi mawala kapag nag-clear ka ng browser o nagpalit ng phone.")}</p>
    <p class="meta">${pages} ${t("saved page(s)", "saved page")} · ${t("Last backup", "Huling backup")}: <b>${last ? new Date(last).toLocaleString() : t("never", "wala pa")}</b></p>
    <div class="backup-btns">
      <button class="btn" id="bkExport">⬇ ${t("Save backup file", "I-save ang backup")}</button>
      <label class="btn ghost">⬆ ${t("Restore from file", "I-restore mula sa file")}<input type="file" id="bkImport" accept=".json,application/json" hidden></label>
    </div>
  </div>`;
}
function bindBackup() {
  const ex = $("#bkExport"), im = $("#bkImport");
  if (ex) ex.onclick = exportBackup;
  if (im) im.onchange = () => im.files[0] && importBackup(im.files[0]);
}

// Add the backup card to My Notes
const _mynotes = views.mynotes;
views.mynotes = () => _mynotes().replace(`<h1>My Notes</h1>`, `<h1>My Notes</h1>${backupCardHTML()}`);
EXTRA_INIT.mynotes = bindBackup;

// After a restore, and a gentle weekly reminder when there is something to lose
if (sessionStorage.getItem("civilhub:restored")) {
  sessionStorage.removeItem("civilhub:restored");
  setTimeout(() => toast(t("✔ Backup restored.", "✔ Na-restore ang backup."), 4000), 500);
} else {
  const last = store.get("lastBackup", null), pages = (store.get("pages", []) || []).length;
  const old = !last || Date.now() - new Date(last).getTime() > 7 * 864e5;
  if (pages && old && !sessionStorage.getItem("civilhub:bkNag")) {
    sessionStorage.setItem("civilhub:bkNag", "1");
    setTimeout(() => toast(`${t("💾 You have saved pages but no recent backup.", "💾 May saved pages ka pero walang bagong backup.")} <a class="btn" href="#mynotes">${t("Back up now", "Mag-backup")}</a>`, 9000), 2500);
  }
}

// =====================================================================
// 2. Mock board exam (timed, no answers shown until you submit)
// =====================================================================
const MOCK_SETS = [
  { id: "full", name: "Full CELE mix (all 3 parts)", subjects: null },
  ...EXAMS[0].parts.map((p, i) => ({ id: "p" + i, name: `Part ${i + 1}: ${p.name}`, subjects: p.subjects })),
];
const mockPool = (setId) => { const s = MOCK_SETS.find((m) => m.id === setId); return QUIZ.map((q, i) => i).filter((i) => !s.subjects || s.subjects.includes(QUIZ[i].s)); };
let mockTimer = null;

views.mock = () => {
  const run = store.get("mockRun", null);
  if (run && !run.done) return `<h1>⏱ Mock Board Exam</h1><div id="mockbox"></div>`;
  const hist = store.get("mocks", []);
  return `<h1>⏱ Mock Board Exam</h1>
    <p class="lead">${t("Exam conditions: a timer, no answers shown until you submit, and 70% to pass — like the PRC CELE.",
      "Parang totoong exam: may timer, walang sagot na lalabas hangga't hindi ka nagsa-submit, at 70% para pumasa — tulad ng PRC CELE.")}</p>
    <div class="card" style="max-width:720px">
      <label class="lbl">${t("Exam set", "Exam set")}</label>
      <select id="mkSet">${MOCK_SETS.map((m) => `<option value="${m.id}">${esc(m.name)} — ${mockPool(m.id).length} ${t("questions", "tanong")}</option>`).join("")}<option value="custom">⚙ ${t("Custom — choose subjects, topics & items", "Custom — ikaw ang pipili ng subjects, topics at items")}</option></select>
      <div id="mkCustom" hidden>${typeof customBuilderHTML === "function" ? customBuilderHTML("mk") : ""}</div>
      <label class="lbl">${t("Number of items", "Bilang ng tanong")}</label>
      <input id="mkN" type="number" min="5" max="300" value="50" inputmode="numeric">
      <label class="lbl">${t("Time limit", "Oras")}</label>
      <select id="mkT"><option value="3">${t("Board pace — 3 min per item", "Board pace — 3 min bawat tanong")}</option><option value="1.5">${t("Speed drill — 1.5 min per item", "Speed drill — 1.5 min bawat tanong")}</option><option value="0">${t("No timer", "Walang timer")}</option><option value="c">${t("Custom total time…", "Custom na kabuuang oras…")}</option></select>
      <label class="lbl" id="mkTTl" hidden>${t("Total time (minutes)", "Kabuuang oras (minuto)")} <input id="mkTT" type="number" min="1" max="600" value="60" inputmode="numeric"></label>
      <p class="meta" style="margin-top:8px">${t("If a set has fewer questions than you pick, you get all of them.", "Kapag kulang ang tanong sa set, lahat ng meron ang ibibigay.")}</p>
      <p style="margin-top:14px"><button class="btn" id="mkStart">${t("Start exam", "Simulan")}</button></p>
    </div>
    ${hist.length ? `<h2>${t("Past attempts", "Mga nakaraang attempt")}</h2>
      <table><thead><tr><th>${t("Date", "Petsa")}</th><th>Set</th><th>Score</th><th></th></tr></thead><tbody>
      ${hist.slice(-10).reverse().map((h) => `<tr><td>${new Date(h.date).toLocaleString()}</td><td>${esc(h.set)}</td><td>${h.score}/${h.n} (${h.pct}%)</td><td>${h.pct >= 70 ? "✅ PASS" : "❌ " + t("Not yet", "Hindi pa")}</td></tr>`).join("")}
      </tbody></table>` : ""}`;
};

function startMock() {
  const setId = $("#mkSet").value, n = Math.max(5, Math.min(300, +$("#mkN").value || 50)), tSel = $("#mkT").value;
  const custom = setId === "custom";
  const pool = custom ? customPool() : mockPool(setId);
  if (!pool.length) { toast(t("Tick at least one subject first.", "Mag-check muna ng kahit isang subject.")); return; }
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const items = pool.slice(0, n);
  const minutes = tSel === "c" ? Math.max(1, Math.min(600, +$("#mkTT").value || 60)) : items.length * +tSel;
  const run = { set: custom ? t("Custom: ", "Custom: ") + customLabel() : MOCK_SETS.find((m) => m.id === setId).name, items, answers: items.map(() => null), flags: items.map(() => false), idx: 0,
    end: minutes ? Date.now() + minutes * 60000 : 0, done: false };
  store.set("mockRun", run);
  route();
}

function drawMock() {
  const run = store.get("mockRun", null), box = $("#mockbox");
  if (!run || !box) return;
  const q = QUIZ[run.items[run.idx]];
  const answered = run.answers.filter((a) => a !== null).length;
  box.innerHTML = `
    <div class="mock-top card">
      <div><b>${esc(run.set)}</b><div class="meta">${answered}/${run.items.length} ${t("answered", "nasagutan")}</div></div>
      ${run.end ? `<div class="mock-clock" id="mkClock"></div>` : ""}
      <button class="btn" id="mkSubmit">${t("Submit", "I-submit")}</button>
    </div>
    <div class="mock-grid">${run.items.map((_, i) => `<button class="mg ${i === run.idx ? "cur" : ""} ${run.answers[i] !== null ? "ans" : ""} ${run.flags[i] ? "flag" : ""}" data-go="${i}">${i + 1}</button>`).join("")}</div>
    <div class="card q-card">
      <div class="meta">${t("Item", "Tanong")} ${run.idx + 1} ${t("of", "sa")} ${run.items.length} · ${esc(subjById[q.s].name)}</div>
      <h3>${esc(q.q)}</h3>
      <div class="choices">${q.c.map((c, i) => `<button class="choice ${run.answers[run.idx] === i ? "picked" : ""}" data-pick="${i}">${String.fromCharCode(65 + i)}. ${esc(c)}</button>`).join("")}</div>
      <div class="mock-nav">
        <button class="btn ghost" id="mkPrev" ${run.idx === 0 ? "disabled" : ""}>← ${t("Previous", "Nakaraan")}</button>
        <button class="btn ghost" id="mkFlag">${run.flags[run.idx] ? "🚩 " + t("Unflag", "Alisin ang flag") : "🏳 " + t("Flag for review", "I-flag")}</button>
        <button class="btn ghost" id="mkNext" ${run.idx === run.items.length - 1 ? "disabled" : ""}>${t("Next", "Susunod")} →</button>
      </div>
    </div>`;
  const save = () => store.set("mockRun", run);
  $$("[data-pick]", box).forEach((b) => b.onclick = () => { run.answers[run.idx] = +b.dataset.pick; save(); if (run.idx < run.items.length - 1) run.idx++; save(); drawMock(); });
  $$("[data-go]", box).forEach((b) => b.onclick = () => { run.idx = +b.dataset.go; save(); drawMock(); });
  $("#mkPrev").onclick = () => { run.idx--; save(); drawMock(); };
  $("#mkNext").onclick = () => { run.idx++; save(); drawMock(); };
  $("#mkFlag").onclick = () => { run.flags[run.idx] = !run.flags[run.idx]; save(); drawMock(); };
  $("#mkSubmit").onclick = () => {
    const left = run.answers.filter((a) => a === null).length;
    if (!confirm(left ? t(`You still have ${left} unanswered item(s). Submit anyway?`, `May ${left} pang hindi nasasagutan. I-submit pa rin?`) : t("Submit your exam?", "I-submit ang exam?"))) return;
    finishMock();
  };
  tickMock();
}

function tickMock() {
  const run = store.get("mockRun", null), el = $("#mkClock");
  if (!run || !run.end || !el) return;
  const ms = run.end - Date.now();
  if (ms <= 0) { finishMock(true); return; }
  const s = Math.floor(ms / 1000);
  el.textContent = `⏱ ${String(Math.floor(s / 3600)).padStart(1, "0")}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  el.classList.toggle("low", ms < 5 * 60000);
}

function finishMock(timeUp) {
  clearInterval(mockTimer);
  const run = store.get("mockRun", null);
  if (!run) return;
  run.done = true;
  const score = run.items.reduce((a, qi, i) => a + (run.answers[i] === QUIZ[qi].a ? 1 : 0), 0);
  const pct = Math.round((score / run.items.length) * 100);
  const hist = store.get("mocks", []);
  hist.push({ date: new Date().toISOString(), set: run.set, n: run.items.length, score, pct });
  store.set("mocks", hist.slice(-50));
  store.set("mockRun", run);
  const bySub = {};
  run.items.forEach((qi, i) => { const s = QUIZ[qi].s; bySub[s] = bySub[s] || [0, 0]; bySub[s][1]++; if (run.answers[i] === QUIZ[qi].a) bySub[s][0]++; });
  const box = $("#mockbox");
  box.innerHTML = `
    <div class="card mock-result ${pct >= 70 ? "pass" : "fail"}">
      ${timeUp ? `<p class="meta">⏰ ${t("Time is up — your exam was submitted automatically.", "Ubos na ang oras — awtomatikong na-submit ang exam.")}</p>` : ""}
      <h2 style="margin:0">${pct >= 70 ? "✅ PASSED" : "❌ " + t("Not yet passing", "Hindi pa pasado")} — ${score}/${run.items.length} (${pct}%)</h2>
      <p>${pct >= 70 ? t("Great work! Keep practising to stay above 70%.", "Ang galing! Ituloy ang practice para manatili sa itaas ng 70%.") : t("You need 70% to pass. Review the subjects below with the lowest scores.", "Kailangan ng 70% para pumasa. I-review ang mga subject sa ibaba na may pinakamababang score.")}</p>
      <p><button class="btn" id="mkNew">${t("New mock exam", "Bagong mock exam")}</button></p>
    </div>
    <h2>${t("Score by subject", "Score kada subject")}</h2>
    <table><thead><tr><th>Subject</th><th>Score</th><th></th></tr></thead><tbody>
      ${Object.entries(bySub).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([s, [c, n]]) => `<tr><td><a href="#subject/${s}">${subjById[s].icon} ${esc(subjById[s].name)}</a></td><td>${c}/${n}</td><td>${Math.round((c / n) * 100)}%</td></tr>`).join("")}
    </tbody></table>
    <h2>${t("Review your answers", "I-review ang mga sagot")}</h2>
    ${run.items.map((qi, i) => { const q = QUIZ[qi], mine = run.answers[i], ok = mine === q.a; return `
      <div class="card review ${ok ? "ok" : "bad"}">
        <div class="meta">${i + 1}. ${esc(subjById[q.s].name)} · ${ok ? "✔ " + t("Correct", "Tama") : "✘ " + t("Wrong", "Mali")}</div>
        <b>${esc(q.q)}</b>
        <p>${t("Your answer", "Sagot mo")}: ${mine === null ? "—" : esc(q.c[mine])}${ok ? "" : ` · ${t("Correct", "Tama")}: <b>${esc(q.c[q.a])}</b>`}</p>
        <div class="explain">${esc(q.e)}</div>
      </div>`; }).join("")}`;
  $("#mkNew").onclick = () => { store.set("mockRun", null); route(); };
  window.scrollTo(0, 0);
}

EXTRA_INIT.mock = () => {
  clearInterval(mockTimer);
  const run = store.get("mockRun", null);
  if (run && !run.done) {
    drawMock();
    if (run.end) mockTimer = setInterval(() => { if (location.hash.startsWith("#mock")) tickMock(); else clearInterval(mockTimer); }, 1000);
  } else {
    $("#mkStart").onclick = startMock;
    const setSel = $("#mkSet"), tSel = $("#mkT");
    setSel.onchange = () => { $("#mkCustom").hidden = setSel.value !== "custom"; };
    tSel.onchange = () => { $("#mkTTl").hidden = tSel.value !== "c"; };
    if (window.initCustomBuilder) initCustomBuilder("mk");
  }
};

// =====================================================================
// 3. Flashcards (formulas + board questions, with a simple Leitner system)
// =====================================================================
views.flash = () => `<h1>🃏 Flashcards</h1>
  <p class="lead">${t("Tap the card to flip it. Mark “Got it” or “Again” — cards you miss come back more often.", "I-tap ang card para baligtarin. Piliin ang “Gets ko” o “Ulitin” — mas madalas babalik ang mga mali mo.")}</p>
  <div class="filter-row" style="max-width:820px">
    <select id="fcDeck"><option value="f">${t("Formulas", "Formulas")}</option><option value="q">${t("Board questions", "Board questions")}</option></select>
    <select id="fcSub"><option value="">${t("All subjects", "Lahat ng subject")}</option><option value="__star">★ ${t("Starred formulas", "Starred formulas")}</option>${subjectOptions(SUBJECTS)}</select>
    <label class="chk"><input type="checkbox" id="fcHide"> ${t("Hide mastered", "Itago ang kabisado na")}</label>
  </div>
  <div id="fcBox"></div>`;

EXTRA_INIT.flash = () => {
  const levels = store.get("cards", {});
  let deck = [], i = 0, flipped = false;
  const build = () => {
    const kind = $("#fcDeck").value, sub = $("#fcSub").value, hide = $("#fcHide").checked;
    $("#fcSub option[value='__star']").disabled = kind !== "f";
    if (kind === "f") deck = ALL_FORMULAS.filter((f) => !sub || (sub === "__star" ? stars[f.key] : f.subject === sub)).map((f) => ({ key: "f:" + f.key, s: f.subject, front: esc(f.name), back: `<div class="tex" data-tex="${esc(f.tex)}"></div>` }));
    else deck = QUIZ.map((q, n) => ({ q, n })).filter(({ q }) => !sub || sub === "__star" || q.s === sub).map(({ q, n }) => ({ key: "q:" + n + ":" + q.q.slice(0, 20), s: q.s, front: esc(q.q), back: `<b>${esc(q.c[q.a])}</b><p class="meta" style="margin-top:8px">${esc(q.e)}</p>` }));
    if (hide) deck = deck.filter((c) => (levels[c.key] || 0) < 3);
    deck.forEach((c) => (c.r = Math.random() + (levels[c.key] || 0)));
    deck.sort((a, b) => a.r - b.r);
    i = 0; flipped = false; draw();
  };
  const draw = () => {
    const box = $("#fcBox");
    if (!deck.length) { box.innerHTML = `<p class="empty">${t("No cards here. Pick another deck or subject.", "Walang card dito. Pumili ng ibang deck o subject.")}</p>`; return; }
    if (i >= deck.length) {
      const mastered = deck.filter((c) => (levels[c.key] || 0) >= 3).length;
      box.innerHTML = `<div class="card" style="max-width:640px"><h3>🎉 ${t("Deck finished!", "Tapos ang deck!")}</h3><p>${mastered}/${deck.length} ${t("cards mastered.", "card ang kabisado na.")}</p><p><button class="btn" id="fcAgain">${t("Go again", "Ulitin")}</button></p></div>`;
      $("#fcAgain").onclick = build; return;
    }
    const c = deck[i], lv = levels[c.key] || 0;
    box.innerHTML = `
      <div class="meta" style="margin-bottom:6px">${i + 1} / ${deck.length} · ${esc(subjById[c.s].name)} · ${"●".repeat(Math.min(lv, 3))}${"○".repeat(3 - Math.min(lv, 3))}</div>
      <div class="flashcard ${flipped ? "flipped" : ""}" id="fcCard" tabindex="0">
        <div class="fc-face">${flipped ? c.back : `<div class="fc-front">${c.front}</div><div class="meta">${t("Tap to see the answer", "I-tap para makita ang sagot")}</div>`}</div>
      </div>
      <div class="fc-btns">
        <button class="btn ghost" id="fcAgainBtn" ${flipped ? "" : "disabled"}>↺ ${t("Again", "Ulitin")}</button>
        <button class="btn" id="fcGot" ${flipped ? "" : "disabled"}>✔ ${t("Got it", "Gets ko")}</button>
      </div>`;
    $("#fcCard").onclick = () => { flipped = !flipped; draw(); };
    const mark = (ok) => { levels[c.key] = ok ? lv + 1 : 0; store.set("cards", levels); if (!ok) deck.push({ ...c }); i++; flipped = false; draw(); };
    $("#fcAgainBtn").onclick = () => mark(false);
    $("#fcGot").onclick = () => mark(true);
    if (flipped) renderMath(box);
  };
  $("#fcDeck").onchange = build; $("#fcSub").onchange = build; $("#fcHide").onchange = build;
  document.onkeydown = (e) => {
    if (!location.hash.startsWith("#flash") || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === " ") { e.preventDefault(); $("#fcCard") && $("#fcCard").click(); }
    if (e.key === "1" && !$("#fcAgainBtn")?.disabled) $("#fcAgainBtn").click();
    if (e.key === "2" && !$("#fcGot")?.disabled) $("#fcGot").click();
  };
  build();
};

// =====================================================================
// 4. Worked examples & diagrams on each subject page
// =====================================================================
window.subjectExtras = (id) => {
  const fil = getLang() === "fil";
  const fw = (fil && typeof FIL_W !== "undefined" && FIL_W) || {};
  const fd = (fil && typeof FIL_D !== "undefined" && FIL_D) || {};
  const dias = ((typeof DIAGRAMS !== "undefined" && DIAGRAMS[id]) || []).map((d) => fd[d.title] ? { ...d, title: fd[d.title].t, caption: fd[d.title].c } : d);
  const ex = ((typeof WORKED !== "undefined" && WORKED[id]) || []).map((w) => {
    const x = fw[w.t];
    return x ? { t: x.t, p: x.p, a: x.a, s: w.s.map(([txt, tex], i) => [x.s[i] || txt, tex]) } : w;
  });
  let html = "";
  if (dias.length) html += `<h2>${t("Diagrams", "Mga diagram")}</h2><div class="diagram-list">${dias.map((d) => `
    <figure class="card diagram">${d.svg}<figcaption><b>${esc(d.title)}</b><br>${esc(d.caption)}</figcaption></figure>`).join("")}</div>`;
  if (ex.length) html += `<h2>${t("Worked examples", "Mga halimbawang solusyon")} (${ex.length})</h2>${ex.map((w, n) => `
    <div class="card worked">
      <h3>${n + 1}. ${esc(w.t)}</h3>
      <p>${esc(w.p)}</p>
      <details><summary>${t("Show solution", "Ipakita ang solusyon")}</summary>
        <ol class="steps">${w.s.map(([txt, tex]) => `<li>${esc(txt)}${tex ? `<div class="tex" data-tex="${esc(tex)}"></div>` : ""}</li>`).join("")}</ol>
        <div class="answer">✅ ${esc(w.a)}</div>
      </details>
    </div>`).join("")}`;
  return html;
};

// =====================================================================
// 5. More calculators
// =====================================================================
CALCS.push(
  {
    title: "One-way Slab Design (1 m strip)", desc: "Minimum thickness, factored moment, and main & temperature bars (NSCP/ACI).",
    inputs: [{ id: "L", label: "Clear span L (m)", v: 3.5 },
      { id: "sup", label: "Support condition", options: [["ss", "Simply supported"], ["one", "One end continuous"], ["both", "Both ends continuous"], ["cant", "Cantilever"]] },
      { id: "SDL", label: "Superimposed dead load (kPa)", v: 1.5 }, { id: "LL", label: "Live load (kPa)", v: 2.0 },
      { id: "fc", label: "f'c (MPa)", v: 21 }, { id: "fy", label: "fy (MPa)", v: 420 }, { id: "db", label: "Main bar Ø (mm)", v: 12 }],
    run({ L, sup, SDL, LL, fc, fy, db }) {
      const div = { ss: 20, one: 24, both: 28, cant: 10 }[sup], mc = { ss: 8, one: 10, both: 11, cant: 2 }[sup];
      const h = Math.max(100, Math.ceil((L * 1000) / div / 10) * 10);
      const wu = 1.2 * (23.5 * h / 1000 + SDL) + 1.6 * LL;
      const Mu = (wu * L * L) / mc;
      const d = h - 20 - db / 2, b = 1000;
      const Rn = (Mu * 1e6) / (0.9 * b * d * d);
      const k = 1 - (2 * Rn) / (0.85 * fc);
      if (k < 0) return rows([["Slab thickness h", h + " mm"], ["Result", "Section too small — increase h", "warn"]]);
      const rho = ((0.85 * fc) / fy) * (1 - Math.sqrt(k));
      const Ast = 0.0018 * b * h, As = Math.max(rho * b * d, Ast);
      const Ab = (Math.PI * db * db) / 4, sMax = Math.min(3 * h, 450), s = Math.min(Math.floor((1000 * Ab) / As / 10) * 10, sMax);
      const s10 = Math.min(Math.floor((1000 * 78.54) / Ast / 10) * 10, 5 * h, 450);
      return rows([["Minimum thickness h (L/" + div + ")", h + " mm"], ["Effective depth d", fmt(d, 0) + " mm"], ["wu = 1.2D + 1.6L", fmt(wu) + " kN/m"],
        ["Mu (wL²/" + mc + ")", fmt(Mu) + " kN·m"], ["Required As", fmt(As, 0) + " mm²/m"],
        ["Main bars", `${db} mm Ø @ ${s} mm`, "ok"], ["Temperature bars", `10 mm Ø @ ${s10} mm`, "ok"]])
        + `<p class="meta">Uses ACI moment coefficients for uniform load and γc = 23.5 kN/m³. Check deflection and shear for unusual cases.</p>`;
    },
  },
  {
    title: "Isolated Square Footing", desc: "Footing size from service loads, then one-way and punching shear checks.",
    inputs: [{ id: "PD", label: "Dead load PD (kN)", v: 600 }, { id: "PL", label: "Live load PL (kN)", v: 400 }, { id: "qa", label: "Net allowable soil pressure (kPa)", v: 200 },
      { id: "c", label: "Square column size (mm)", v: 400 }, { id: "h", label: "Footing thickness (mm)", v: 500 }, { id: "fc", label: "f'c (MPa)", v: 21 }],
    run({ PD, PL, qa, c, h, fc }) {
      const B = Math.ceil(Math.sqrt((PD + PL) / qa) * 20) / 20;
      const Pu = 1.2 * PD + 1.6 * PL, qu = Pu / (B * B);
      const d = (h - 75 - 20) / 1000, cm = c / 1000;
      const Vu2 = qu * (B * B - (cm + d) ** 2), bo = 4 * (cm + d), phiVc2 = (0.75 * (Math.sqrt(fc) / 3) * bo * d) * 1000;
      const x = (B - cm) / 2 - d, Vu1 = x > 0 ? qu * B * x : 0, phiVc1 = 0.75 * (Math.sqrt(fc) / 6) * B * d * 1000;
      return rows([["Footing size B × B", `${fmt(B, 2)} m × ${fmt(B, 2)} m`], ["Pu = 1.2PD + 1.6PL", fmt(Pu) + " kN"], ["qu", fmt(qu) + " kPa"], ["Effective depth d", fmt(d * 1000, 0) + " mm"],
        ["Punching: Vu vs φVc", `${fmt(Vu2)} vs ${fmt(phiVc2)} kN`, Vu2 <= phiVc2 ? "ok" : "warn"],
        ["One-way: Vu vs φVc", `${fmt(Vu1)} vs ${fmt(phiVc1)} kN`, Vu1 <= phiVc1 ? "ok" : "warn"],
        ["Verdict", Vu2 <= phiVc2 && Vu1 <= phiVc1 ? "Thickness OK" : "Increase thickness", Vu2 <= phiVc2 && Vu1 <= phiVc1 ? "ok" : "warn"]])
        + `<p class="meta">Assumes 75 mm cover and ~20 mm bars. Flexural steel is designed next using Mu at the column face.</p>`;
    },
  },
  {
    title: "Cantilever Retaining Wall — Stability", desc: "Rankine active thrust, then overturning and sliding factors of safety.",
    inputs: [{ id: "H", label: "Wall height H (m)", v: 4 }, { id: "g", label: "Backfill γ (kN/m³)", v: 18 }, { id: "phi", label: "Backfill φ (°)", v: 30 },
      { id: "q", label: "Surcharge q (kPa)", v: 0 }, { id: "W", label: "Total resisting weight ΣW (kN/m)", v: 220 },
      { id: "xW", label: "Lever arm of ΣW from toe (m)", v: 1.6 }, { id: "mu", label: "Base friction μ", v: 0.5 }],
    run({ H, g, phi, q, W, xW, mu }) {
      const Ka = (1 - Math.sin(rad(phi))) / (1 + Math.sin(rad(phi)));
      const P1 = 0.5 * Ka * g * H * H, P2 = Ka * q * H, Pa = P1 + P2;
      const Mo = P1 * (H / 3) + P2 * (H / 2), Mr = W * xW;
      const FSo = Mr / Mo, FSs = (mu * W) / Pa;
      return rows([["Ka", fmt(Ka, 4)], ["Active thrust Pa", fmt(Pa) + " kN/m"], ["Overturning moment", fmt(Mo) + " kN·m/m"], ["Resisting moment", fmt(Mr) + " kN·m/m"],
        ["FS overturning (≥ 2.0)", fmt(FSo, 2), FSo >= 2 ? "ok" : "warn"], ["FS sliding (≥ 1.5)", fmt(FSs, 2), FSs >= 1.5 ? "ok" : "warn"]])
        + `<p class="meta">Passive resistance at the toe is ignored (conservative). Also check bearing pressure under the base.</p>`;
    },
  },
  {
    title: "Wind Pressure (NSCP 2015 Sec. 207)", desc: "Velocity pressure qz and design pressures on walls of an enclosed building.",
    inputs: [{ id: "V", label: "Basic wind speed V (kph)", v: 260 }, { id: "z", label: "Height z (m)", v: 15 },
      { id: "exp", label: "Exposure", options: [["C", "C — open terrain"], ["B", "B — urban / suburban"], ["D", "D — flat, facing open sea"]] },
      { id: "Kzt", label: "Topographic factor Kzt", v: 1.0 }, { id: "Cpl", label: "Leeward Cp (L/B: ≤1 → −0.5, 2 → −0.3, ≥4 → −0.2)", v: -0.5 }],
    run({ V, z, exp, Kzt, Cpl }) {
      const [alpha, zg] = { B: [7, 365.76], C: [9.5, 274.32], D: [11.5, 213.36] }[exp];
      const Kz = 2.01 * (Math.max(z, 4.6) / zg) ** (2 / alpha);
      const v = V / 3.6, qz = (0.613 * Kz * Kzt * 0.85 * v * v) / 1000;
      const G = 0.85, pw = qz * G * 0.8, pl = qz * G * Cpl, gi = qz * 0.18;
      return rows([["V", `${fmt(v, 2)} m/s`], ["Kz", fmt(Kz, 3)], ["qz", fmt(qz) + " kPa"],
        ["Windward wall qGCp", fmt(pw) + " kPa"], ["Leeward wall qGCp", fmt(pl) + " kPa"], ["Internal ±qi(GCpi)", "±" + fmt(gi) + " kPa"],
        ["Net across building", fmt(pw - pl) + " kPa", "ok"]])
        + `<p class="meta">Kd = 0.85, G = 0.85 (rigid building), windward Cp = 0.8. Leeward uses qh in the code — this uses qz at the height you enter.</p>`;
    },
  },
  {
    title: "Pipe Flow (Hazen-Williams)", desc: "Head loss and velocity for water in a pressure pipe.",
    inputs: [{ id: "Q", label: "Flow Q (L/s)", v: 50 }, { id: "D", label: "Diameter D (mm)", v: 300 }, { id: "L", label: "Length L (m)", v: 1000 },
      { id: "C", label: "Hazen-Williams C", options: [["140", "140 — PVC / HDPE"], ["130", "130 — new steel / cement-lined"], ["120", "120 — good condition"], ["100", "100 — old cast iron"]] }],
    run({ Q, D, L, C }) {
      const q = Q / 1000, d = D / 1000, hf = (10.67 * L * q ** 1.852) / (C ** 1.852 * d ** 4.87), v = q / ((Math.PI * d * d) / 4);
      return rows([["Velocity", fmt(v) + " m/s", v > 3 ? "warn" : v < 0.6 ? "warn" : "ok"], ["Head loss hf", fmt(hf) + " m"], ["Slope S = hf/L", fmt(hf / L, 5)], ["Pressure drop", fmt(hf * 9.81) + " kPa"]])
        + `<p class="meta">Keep velocities around 0.6–3 m/s in distribution mains.</p>`;
    },
  },
);
