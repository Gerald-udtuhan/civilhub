// CivilHub — grades. 1.00 is the highest, 3.00 the lowest passing grade, 5.00 failed.
// Topic grade = best score on that topic's quiz. Subject grade = best score on the subject exam.
// Loaded after extras.js.
(function () {
  const SCALE = [[97, 1.0], [94, 1.25], [91, 1.5], [88, 1.75], [85, 2.0], [82, 2.25], [79, 2.5], [76, 2.75], [75, 3.0]];
  const gradeOf = (pct) => { for (const [min, g] of SCALE) if (pct >= min) return g; return 5.0; };
  const gtxt = (g) => g.toFixed(2);
  const EXAM_N = 20;      // questions in a subject exam
  const TOPIC_N = 10;     // most questions in a topic quiz
  const PASS = 75;

  let tgrade = store.get("tgrade", {});   // { "subjectId|topic": {best, last, tries, at} }
  let sgrade = store.get("sgrade", {});   // { subjectId: {best, last, tries, at} }
  const reload = () => { tgrade = store.get("tgrade", {}); sgrade = store.get("sgrade", {}); done = store.get("done", {}); };

  const topicPool = (sid, tp) => QUIZ.filter((q) => q.s === sid && q.t === tp);
  const examPool = (sid) => QUIZ.filter((q) => q.s === sid);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const badge = (rec) => {
    if (!rec) return `<span class="gbadge none">—</span>`;
    const g = gradeOf(rec.best);
    return `<span class="gbadge ${g === 5 ? "fail" : g <= 1.75 ? "top" : "pass"}" title="${t("Best", "Pinakamataas")} ${rec.best}% · ${t("last", "huli")} ${rec.last}% · ${rec.tries}×">${gtxt(g)}</span>`;
  };
  const remark = (rec) => !rec ? `<span class="meta">${t("No grade yet", "Wala pang grade")}</span>`
    : gradeOf(rec.best) <= 3 ? `<span class="ok">${t("Passed", "Pasado")}</span>` : `<span class="warn">${t("Failed", "Bagsak")}</span>`;
  const avgGrade = (list) => list.length ? list.reduce((a, g) => a + g, 0) / list.length : null;

  function subjectStats(s) {
    const tg = s.topics.map((tp) => tgrade[`${s.id}|${tp}`]).filter(Boolean).map((r) => gradeOf(r.best));
    return { graded: tg.length, passed: tg.filter((g) => g <= 3).length, avg: avgGrade(tg) };
  }

  // ---------- quiz runner ----------
  function runQuiz({ pool, box, title, onFinish }) {
    let idx = 0, score = 0;
    const missed = [];
    const show = () => {
      if (idx >= pool.length) { onFinish(score, pool.length, missed); return; }
      const q = pool[idx];
      box.innerHTML = `<div class="card q-card">
        <div class="meta">${esc(title)} · ${t("Question", "Tanong")} ${idx + 1} / ${pool.length} · Score ${score}</div>
        <h3>${esc(q.q)}</h3>
        <div class="choices">${q.c.map((c, i) => `<button class="choice" data-i="${i}">${String.fromCharCode(65 + i)}. ${esc(c)}</button>`).join("")}</div>
        <div id="qexp"></div></div>`;
      $$(".choice", box).forEach((btn) => btn.onclick = () => {
        const pick = +btn.dataset.i;
        $$(".choice", box).forEach((b) => { b.disabled = true; if (+b.dataset.i === q.a) b.classList.add("correct"); });
        if (pick === q.a) score++; else { btn.classList.add("wrong"); missed.push([q, pick]); }
        $("#qexp", box).innerHTML = `${feedbackHTML(q, pick)}
          <p style="margin-top:12px"><button class="btn" id="qnext">${idx + 1 < pool.length ? t("Next →", "Susunod →") : t("See grade", "Tingnan ang grade")}</button></p>`;
        $("#qnext", box).onclick = () => { idx++; show(); };
      });
    };
    show();
  }

  const save = (map, key, pct) => {
    const r = map[key] || { best: 0, last: 0, tries: 0 };
    map[key] = { best: Math.max(r.tries ? r.best : 0, pct), last: pct, tries: r.tries + 1, at: Date.now() };
    return map[key];
  };

  function resultCard({ score, n, title, rec, extra, again, next }) {
    const pct = Math.round((score / n) * 100), g = gradeOf(pct);
    return `<div class="card q-card"><div class="meta">${esc(title)}</div>
      <h3>${t("Score", "Iskor")}: ${score}/${n} (${pct}%) → ${t("Grade", "Grado")} <span class="gbadge big ${g === 5 ? "fail" : g <= 1.75 ? "top" : "pass"}">${gtxt(g)}</span></h3>
      <p>${g <= 3 ? t("Passed! 🎉", "Pasado! 🎉") : t(`Failed — you need ${PASS}% to pass. Review and try again.`, `Bagsak — kailangan ng ${PASS}% para pumasa. Mag-review at subukan ulit.`)}
        ${t("Best so far", "Pinakamataas sa ngayon")}: <b>${rec.best}%</b> (${gtxt(gradeOf(rec.best))}).</p>
      ${extra || ""}
      <p style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn" id="gagain">${t("Retake", "Ulitin")}</button>
        ${next ? `<a class="btn ghost" href="${next.href}">${esc(next.label)}</a>` : ""}
        <a class="btn ghost" href="#grades">${t("All grades →", "Lahat ng grades →")}</a></p></div>`;
  }

  // #gquiz/<sid>~<topicIndex> = topic quiz; #gquiz/<sid> = subject exam
  function startGradeQuiz(arg) {
    const box = $("#gbox");
    const [sid, ti] = String(arg || "").split("~");
    const s = subjById[sid];
    if (!s) { box.innerHTML = `<p class="empty">${t("Subject not found.", "Walang ganitong subject.")}</p>`; return; }
    if (ti != null) {
      const tp = s.topics[+ti];
      if (tp == null) { box.innerHTML = `<p class="empty">${t("Topic not found.", "Walang ganitong topic.")}</p>`; return; }
      $("#gtitle").textContent = `📝 ${tp}`;
      $("#gsub").innerHTML = `<a href="#subject/${sid}">${s.icon} ${esc(s.name)}</a> · ${t("Topic quiz", "Topic quiz")}`;
      const all = topicPool(sid, tp);
      if (!all.length) { box.innerHTML = `<p class="empty">${t("No questions for this topic yet.", "Wala pang tanong para sa topic na ito.")}</p>`; return; }
      const pool = shuffle(all.slice()).slice(0, TOPIC_N);
      const key = `${sid}|${tp}`;
      runQuiz({ pool, box, title: tp, onFinish: (score, n, missed) => {
        reload();
        const pct = Math.round((score / n) * 100);
        const rec = save(tgrade, key, pct); store.set("tgrade", tgrade);
        let extra = "";
        if (pct >= PASS && !done[key]) { done[key] = true; store.set("done", done); extra = `<div class="explain">✅ ${t("Topic marked as finished in your Study Tracker.", "Na-mark na tapos ang topic sa Study Tracker mo.")}</div>`; }
        const nx = s.topics.findIndex((x, i) => i > +ti && !tgrade[`${sid}|${x}`]);
        const next = nx >= 0 ? { href: `#gquiz/${sid}~${nx}`, label: t("Next topic →", "Susunod na topic →") }
          : { href: `#gquiz/${sid}`, label: t("Take subject exam →", "Kumuha ng subject exam →") };
        box.innerHTML = resultCard({ score, n, title: tp, rec, extra, next }) + mistakesHTML(missed);
        $("#gagain").onclick = () => startGradeQuiz(arg);
      } });
    } else {
      $("#gtitle").textContent = `🎓 ${s.name}`;
      $("#gsub").innerHTML = `<a href="#subject/${sid}">${s.icon} ${esc(s.name)}</a> · ${t(`Subject exam (${EXAM_N} random questions from all topics)`, `Subject exam (${EXAM_N} random na tanong mula sa lahat ng topic)`)}`;
      const pool = shuffle(examPool(sid).slice()).slice(0, EXAM_N);
      runQuiz({ pool, box, title: s.name, onFinish: (score, n, missed) => {
        reload();
        const rec = save(sgrade, sid, Math.round((score / n) * 100)); store.set("sgrade", sgrade);
        box.innerHTML = resultCard({ score, n, title: `${s.name} — ${t("subject exam", "subject exam")}`, rec, next: { href: `#subject/${sid}`, label: t("Subject page", "Subject page") } }) + mistakesHTML(missed);
        $("#gagain").onclick = () => startGradeQuiz(arg);
      } });
    }
  }

  views.gquiz = () => `<a class="back" href="#grades">← ${t("Grades", "Grades")}</a>
    <h1 id="gtitle"></h1><p class="lead" id="gsub"></p><div id="gbox"></div>`;
  EXTRA_INIT.gquiz = startGradeQuiz;

  // ---------- Grades tab ----------
  const legend = () => `<div class="glegend">${SCALE.map(([min, g], i) => `<span><b>${gtxt(g)}</b> ${!i ? `${min}–100` : min === SCALE[i - 1][0] - 1 ? `${min}` : `${min}–${SCALE[i - 1][0] - 1}`}%</span>`).join("")}
    <span class="fail"><b>5.00</b> ${t("below", "mababa sa")} ${PASS}% · ${t("failed", "bagsak")}</span></div>`;

  function gradesBody(filter, only) {
    const q = (filter || "").toLowerCase();
    const subjG = SUBJECTS.filter((s) => sgrade[s.id]).map((s) => gradeOf(sgrade[s.id].best));
    const topicAll = Object.entries(tgrade).filter(([k]) => { const [sid, tp] = k.split("|"); return subjById[sid] && subjById[sid].topics.includes(tp); });
    const topicG = topicAll.map(([, r]) => gradeOf(r.best));
    const totalTopics = SUBJECTS.reduce((a, s) => a + s.topics.length, 0);
    const gwa = avgGrade(subjG), tgwa = avgGrade(topicG);
    const cards = SUBJECTS.map((s) => {
      const st = subjectStats(s), srec = sgrade[s.id];
      const nameHit = s.name.toLowerCase().includes(q);
      let rows = s.topics.map((tp, i) => ({ tp, i, rec: tgrade[`${s.id}|${tp}`] }));
      if (q && !nameHit) rows = rows.filter((r) => r.tp.toLowerCase().includes(q));
      if (only) rows = rows.filter((r) => r.rec);
      if (!rows.length && (q || (only && !srec))) return "";
      return `<details class="card gcard" data-sid="${s.id}">
        <summary><span class="icon" style="background:${s.color}">${s.icon}</span>
          <span class="gname">${esc(s.name)}<span class="meta">${t("Topics graded", "May grade na topic")}: ${st.graded}/${s.topics.length} · ${t("passed", "pasado")} ${st.passed}${st.avg != null ? ` · ${t("topic average", "average ng topic")} ${gtxt(st.avg)}` : ""}</span></span>
          <span class="gsubj">${t("Subject", "Subject")} ${badge(srec)}</span></summary>
        <p style="margin:10px 0"><a class="btn" href="#gquiz/${s.id}">🎓 ${srec ? t("Retake subject exam", "Ulitin ang subject exam") : t("Take subject exam", "Kumuha ng subject exam")}</a>
          ${srec ? `<span class="meta">${t("Best", "Pinakamataas")} ${srec.best}% · ${t("last", "huli")} ${srec.last}% · ${srec.tries}× · ${remark(srec)}</span>` : ""}</p>
        <table class="gtable"><thead><tr><th>${t("Topic", "Topic")}</th><th>${t("Score", "Iskor")}</th><th>${t("Grade", "Grado")}</th><th>${t("Remark", "Puna")}</th><th></th></tr></thead><tbody>
        ${rows.map(({ tp, i, rec }) => `<tr><td>${esc(tp)}</td><td>${rec ? `${rec.best}%` : "—"}</td><td>${badge(rec)}</td><td>${remark(rec)}</td>
          <td><a class="chip" href="#gquiz/${s.id}~${i}">📝 ${rec ? t("Retake", "Ulitin") : t("Quiz", "Quiz")}</a></td></tr>`).join("")}
        </tbody></table></details>`;
    }).join("");
    return `<div class="stats gstats">
        <div><b>${gwa != null ? gtxt(gwa) : "—"}</b><span>${t("Subject GWA", "GWA ng subjects")} (${subjG.length}/${SUBJECTS.length})</span></div>
        <div><b>${tgwa != null ? gtxt(tgwa) : "—"}</b><span>${t("Topic GWA", "GWA ng topics")}</span></div>
        <div><b>${topicAll.length}/${totalTopics}</b><span>${t("Topics graded", "May grade na topic")}</span></div>
        <div><b>${topicG.filter((g) => g <= 3).length}</b><span>${t("Topics passed", "Pasadong topic")}</span></div>
      </div>
      ${cards || `<p class="empty">${t("Nothing matches.", "Walang tugma.")}</p>`}`;
  }

  views.grades = () => `<h1>🏅 ${t("Grades", "Grades")}</h1>
    <p class="lead">${t(`Take a topic quiz for each topic and a subject exam for each subject. Your best score becomes your grade, and this page updates by itself. Passing a topic quiz (${PASS}%+) also checks the topic in your Study Tracker.`,
      `Kumuha ng topic quiz sa bawat topic at subject exam sa bawat subject. Ang pinakamataas mong iskor ang magiging grade mo, at kusang nag-a-update ang page na ito. Kapag pumasa ka sa topic quiz (${PASS}%+), naka-check na rin ang topic sa Study Tracker.`)}</p>
    ${legend()}
    <div class="filter-row" style="margin-top:14px">
      <input id="gq" type="search" placeholder="${t("Filter subjects or topics…", "Hanapin ang subject o topic…")}">
      <select id="gonly" style="flex:0 0 190px"><option value="">${t("All topics", "Lahat ng topic")}</option><option value="1">${t("Graded only", "May grade lang")}</option></select>
      <button class="btn ghost" id="gopen">${t("Open all", "Buksan lahat")}</button>
      <button class="btn ghost" id="greset">${t("Reset grades", "I-reset ang grades")}</button>
    </div>
    <div id="gbody"></div>`;

  function drawGrades() {
    const body = $("#gbody");
    if (!body) return;
    const open = new Set($$("details[open]", body).map((d) => d.dataset.sid));
    body.innerHTML = gradesBody($("#gq").value, $("#gonly").value === "1");
    $$("details", body).forEach((d) => { if (open.has(d.dataset.sid) || $("#gq").value) d.open = true; });
  }
  EXTRA_INIT.grades = () => {
    reload();
    let tm;
    $("#gq").oninput = () => { clearTimeout(tm); tm = setTimeout(drawGrades, 200); };
    $("#gonly").onchange = drawGrades;
    $("#gopen").onclick = () => { const ds = $$("#gbody details"); const anyClosed = ds.some((d) => !d.open); ds.forEach((d) => (d.open = anyClosed)); };
    $("#greset").onclick = () => {
      if (!confirm(t("Delete all topic and subject grades?", "Burahin ang lahat ng grade sa topic at subject?"))) return;
      tgrade = {}; sgrade = {}; store.set("tgrade", tgrade); store.set("sgrade", sgrade); drawGrades();
    };
    drawGrades();
  };

  // Live: another tab or window finished a quiz.
  window.addEventListener("storage", (e) => {
    if (!e.key || !/^civilhub:(tgrade|sgrade|done)$/.test(e.key)) return;
    reload();
    const page = (location.hash.slice(1) || "home").split("/")[0];
    if (page === "grades") drawGrades();
    else if (page.startsWith("subject") || page === "tracker") route();
  });

  // ---------- grade badges on topic lists (subject page, tracker) ----------
  topicList = function (s) {
    return `<ul class="topic-list">${s.topics.map((tp, i) => {
      const k = `${s.id}|${tp}`, id = `t-${s.id}-${i}`, rec = tgrade[k];
      return `<li class="${done[k] ? "done" : ""}"><input type="checkbox" id="${id}" data-topic="${esc(k)}" ${done[k] ? "checked" : ""}><label for="${id}">${esc(tp)}</label>
        <span class="tgrade">${rec ? badge(rec) : ""}<a class="tq" href="#gquiz/${s.id}~${i}" title="${t("Topic quiz", "Topic quiz")}">📝</a></span></li>`;
    }).join("")}</ul>`;
  };

  const _subject = views.subject;
  views.subject = (id) => {
    reload();
    const html = _subject(id), s = subjById[id];
    if (!s) return html;
    const st = subjectStats(s), srec = sgrade[id];
    const bar = `<div class="card gbar"><b>🏅 ${t("Grades", "Grades")}</b>
      <span>${t("Subject exam", "Subject exam")}: ${badge(srec)} ${remark(srec)}</span>
      <span>${t("Topics graded", "May grade na topic")}: ${st.graded}/${s.topics.length}${st.avg != null ? ` · ${t("average", "average")} ${gtxt(st.avg)}` : ""}</span>
      <a class="btn" href="#gquiz/${id}">🎓 ${srec ? t("Retake subject exam", "Ulitin ang subject exam") : t("Take subject exam", "Kumuha ng subject exam")}</a>
      <a class="chip" href="#grades">${t("All grades →", "Lahat ng grades →")}</a></div>`;
    return html.replace(`<div class="two-col">`, bar + `<div class="two-col">`);
  };
  const _tracker = views.tracker;
  views.tracker = () => { reload(); return _tracker(); };

  window.gradeOf = gradeOf;
})();
