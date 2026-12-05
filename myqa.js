/*! CivilHub — Copyright (c) 2026 Gerald Udtuhan. All Rights Reserved. See LICENSE. */
// My Q&A (#myqa): students write their own questions and answers, practise them,
// and check each answer against CivilHub's handouts and lessons.
// The check is word matching, not AI: it finds the closest handout/lesson passage,
// counts how many key words and numbers of the answer appear there, and shows the passage.
// Loaded after handouts.js (uses views, EXTRA_INIT, HANDOUTS, LESSONS, SUBJECTS, subjById, store, esc, t, $, $$, toast).
(function () {
  let items = store.get("myqa", []); // [{id, q, a, topic, ts}]
  const save = () => store.set("myqa", items);

  // ---------- text helpers ----------
  const STOP = new Set(("the and for are with that this from what which when where who whom why how into onto than then them they their there these those its it's "
    + "was were been being has have had does did doing not but can could should would will shall may might must also very more most such each per "
    + "about above below between under over all any some one two use used using your you our ang mga ano ng sa na ay si ni kung para may yung iyong "
    + "nito niya ito iyan doon dito lang din rin pag pero").split(" "));
  // TeX is turned into plain words: \pi -> pi, P_{cr} -> pcr, \frac -> space.
  const norm = (s) => String(s).toLowerCase()
    .replace(/\\(frac|tfrac|dfrac|text|mathrm|quad|qquad|left|right|cdot|cdotp|times|sqrt|bar|overline|[;,!])/g, " ")
    .replace(/\\([a-z]+)/g, "$1").replace(/[_{}^]/g, "")
    .replace(/[′’']/g, "").replace(/[²₂]/g, "2").replace(/[³₃]/g, "3").replace(/[₄⁴]/g, "4").replace(/[⁰₀]/g, "0").replace(/[¹₁]/g, "1")
    .replace(/[^a-z0-9.%\s-]/g, " ");
  const stem = (w) => w.length > 4 ? w.replace(/(ing|ies|es|s|ed)$/, "") : w;
  // Short labels like "Class P", "Type I" or "Zone 4" become one word ("classp") so they still count.
  const LABEL = /\b(class|type|grade|zone|level|item|profile|category|group)\s*:?\s+([a-z0-9]{1,3})\b/g;
  const terms = (s) => {
    const n = norm(s);
    return n.split(/[\s-]+/).map((w) => w.replace(/^\.+|\.+$/g, ""))
      .filter((w) => w && (/\d/.test(w) || (w.length >= 3 && !STOP.has(w)))).map((w) => (/\d/.test(w) ? w.replace(/%$/, "") : stem(w)))
      .concat([...n.matchAll(LABEL)].map((m) => m[1] + m[2]));
  };
  const nums = (s) => (norm(s).match(/\d+(?:\.\d+)?/g) || []);

  // ---------- source passages (built once, on first check) ----------
  let corpus = null, idf = null;
  const build = () => {
    corpus = [];
    for (const h of window.HANDOUTS || []) for (const s of h.sections) {
      const txt = [s.h, s.p || "", ...(s.ul || []), ...(s.tex || []), ...((s.tbl || []).map((r) => r.join(" — ")))].join(" \n ");
      const label = `📄 ${h.title} › ${s.h}`, href = `#handout/${h.id}`, ctx = h.title + " " + s.h;
      // A section split into rows/bullets is only shown, never graded (it contains every row's answer).
      corpus.push({ label, href, txt, ctx: h.title, whole: true, parts: !!((s.tbl && s.tbl.length > 1) || (s.ul && s.ul.length)) });
      // Single table rows and bullets too, so one row can be matched on its own (e.g. "Item 311").
      (s.tbl || []).slice(1).forEach((r) => corpus.push({ label, href, ctx, txt: r.map((c, j) => `${s.tbl[0][j]}: ${c}`).join(" — "),
        cells: r.map((c, j) => ({ h: s.tbl[0][j], v: c })) }));
      (s.ul || []).forEach((x) => corpus.push({ label, href, ctx, txt: x }));
    }
    const L = window.LESSONS || {};
    for (const sid of Object.keys(L)) {
      const s = subjById[sid];
      for (const [topic, v] of Object.entries(L[sid])) {
        const i = s ? s.topics.indexOf(topic) : -1;
        corpus.push({ label: `📖 ${s ? s.name : sid} › ${topic}`, href: i >= 0 ? `#lesson/${sid}~${i}` : `#subjects`,
          txt: [topic, v[0], ...(v[1] || []), ...(v[2] || []), v[3] || ""].join(" \n ") });
      }
    }
    const df = new Map();
    for (const p of corpus) { p.set = new Set(terms(p.txt + " " + (p.ctx || ""))); p.len = terms(p.txt).length; p.nums = new Set(nums(p.txt)); p.set.forEach((w) => df.set(w, (df.get(w) || 0) + 1)); }
    const N = corpus.length;
    idf = (w) => Math.log(1 + N / (1 + (df.get(w) || 0)));
  };

  // Find the passages that best match the question, then grade the answer against them.
  function check(q, a) {
    if (!corpus) build();
    const qt = [...new Set(terms(q))], at = [...new Set(terms(a))];
    const scored = corpus.map((p) => {
      let sq = 0, sa = 0;
      for (const w of qt) if (p.set.has(w)) sq += idf(w) * (/\d/.test(w) ? 2 : 1);
      for (const w of at) if (p.set.has(w)) sa += idf(w);
      // Shorter passages win ties, so a single table row beats the whole table.
      return { p, raw: sq, score: (sq * 2 + sa * 0.5) / (1 + 0.15 * Math.log(1 + p.len)) };
    }).filter((x) => x.raw > 0).sort((x, y) => y.score - x.score);
    if (!scored.length || scored[0].raw < 4) return { verdict: "none", hits: [] };
    // Show whole sections (not single rows), without repeats.
    const full = (p) => corpus.find((c) => c.whole && c.label === p.label) || p;
    const hits = [];
    for (const x of scored) { const p = full(x.p); if (!hits.includes(p)) hits.push(p); if (hits.length === 3) break; }

    // Grade the answer against the passages that fit the question almost as well as the best one.
    const gradable = scored.filter((x) => !x.p.parts);
    if (!gradable.length) return { verdict: "none", hits: [] };
    const near = gradable.filter((x, i) => i < 5 && x.score >= gradable[0].score * 0.8);
    const qset = new Set(qt);
    const best = near.map(({ p }) => {
      // Table row: if the question names a column (e.g. "Eurocode"), compare only with that column
      // and the row label, so the answer from the next column (e.g. NSCP) does not count.
      let set = p.set, pn = p.nums;
      if (p.cells) {
        const cols = p.cells.slice(1).filter((c) => terms(c.h).some((w) => qset.has(w)));
        if (cols.length && cols.length < p.cells.length - 1) {
          const txt = [p.cells[0].v, ...cols.map((c) => c.v)].join(" ");
          set = new Set(terms(txt)); pn = new Set(nums(txt));
        }
      }
      const found = at.filter((w) => set.has(w));
      const wTot = at.reduce((s, w) => s + idf(w), 0) || 1;
      const wHit = found.reduce((s, w) => s + idf(w), 0);
      const an = nums(a), numHit = an.filter((n) => pn.has(n)), numMiss = an.filter((n) => !pn.has(n));
      return { p, cover: wHit / wTot, found, an, numHit, numMiss };
    }).sort((x, y) => (y.cover + y.numHit.length * 0.2) - (x.cover + x.numHit.length * 0.2))[0];

    let verdict;
    if (!at.length) verdict = "empty";
    else if (best.an.length && best.numMiss.length && !best.numHit.length) verdict = "wrongnum";
    else if (best.cover >= 0.6 && !best.numMiss.length) verdict = "ok";
    else if (best.cover >= 0.3) verdict = "partial";
    else verdict = "no";
    if (verdict !== "ok" && /[=^]/.test(a)) verdict = "formula";
    // The passage used for grading is listed first.
    const first = full(best.p);
    return { verdict, best, hits: [first, ...hits.filter((p) => p !== first)].slice(0, 3) };
  }

  // Highlight words of the answer inside a passage snippet.
  const snippet = (txt, words) => {
    const set = new Set(words);
    const out = esc(txt.replace(/\s*\n\s*/g, " · ")).split(/(\s+)/).map((tok) => {
      const k = terms(tok)[0];
      return k && set.has(k) ? `<mark>${tok}</mark>` : tok;
    }).join("");
    return out.length > 900 ? out.slice(0, 900) + "…" : out;
  };

  const VERDICT = () => ({
    ok: ["✅", t("Looks right: your answer matches the source.", "Mukhang tama: tugma ang sagot mo sa source."), "good"],
    partial: ["⚠️", t("Partly matches. Read the source below and compare.", "Bahagyang tugma. Basahin ang source sa ibaba at ikumpara."), "warn"],
    wrongnum: ["❌", t("The numbers in your answer are not in the source. Check the value.", "Wala sa source ang mga numero sa sagot mo. I-check ang value."), "bad"],
    no: ["❌", t("Your answer does not match the closest source. It may be wrong.", "Hindi tugma ang sagot mo sa pinakamalapit na source. Baka mali."), "bad"],
    formula: ["🧮", t("Formula answer: compare it symbol by symbol with the formula in the source.", "Formula ang sagot: ikumpara isa-isa sa formula sa source."), "warn"],
    none: ["🔍", t("No handout or lesson covers this question yet. Check your book.", "Wala pang handout o lesson tungkol dito. I-check sa libro."), "muted"],
    empty: ["✍", t("Write an answer first.", "Magsulat muna ng sagot."), "muted"],
  });

  function resultHTML(r) {
    const [ic, msg, cls] = VERDICT()[r.verdict];
    const b = r.best;
    return `<div class="qa-verdict ${cls}"><b>${ic} ${msg}</b>
      ${b && r.verdict !== "empty" ? `<div class="meta">${t("Match", "Tugma")}: ${Math.round(b.cover * 100)}%${b.an.length ? ` · ${t("numbers found", "numerong nakita")}: ${b.numHit.length}/${b.an.length}` : ""}</div>` : ""}
      </div>
      ${r.hits.length ? `<div class="qa-src">${r.hits.map((p, i) => `
        <details ${i === 0 ? "open" : ""}><summary><a href="${p.href}">${esc(p.label)}</a></summary>
        <p>${snippet(p.txt, b ? b.found : [])}</p></details>`).join("")}</div>` : ""}
      <p class="meta">${t("Automatic word matching, not a teacher. Always read the source to be sure.", "Awtomatikong pagtutugma ng salita, hindi guro. Basahin pa rin ang source para sigurado.")}</p>`;
  }

  // ---------- page ----------
  views.myqa = () => `<h1>✍ ${t("My Q&A", "My Q&A")}</h1>
    <p class="lead">${t("Make your own questions and answers, practise them, and check each answer against CivilHub's handouts and lessons.",
      "Gumawa ng sariling tanong at sagot, i-practice, at i-check ang sagot sa handouts at lessons ng CivilHub.")}</p>
    <div class="card" id="qaForm">
      <h3 id="qaFormTitle">➕ ${t("New question", "Bagong tanong")}</h3>
      <div class="field"><label>${t("Question", "Tanong")}</label><textarea id="qaQ" rows="2" placeholder="${t("e.g. What is the passing average of the CE board exam?", "hal. Ano ang passing average ng CE board exam?")}"></textarea></div>
      <div class="field"><label>${t("Your answer", "Sagot mo")}</label><textarea id="qaA" rows="3" placeholder="${t("e.g. 70% average, no subject below 50%", "hal. 70% average, walang subject na mas mababa sa 50%")}"></textarea></div>
      <div class="field"><label>${t("Topic (optional)", "Topic (opsyonal)")}</label><input id="qaT" list="qaTopics" placeholder="${t("e.g. Hydraulics", "hal. Hydraulics")}"></div>
      <datalist id="qaTopics">${SUBJECTS.map((s) => `<option value="${esc(s.name)}">`).join("")}</datalist>
      <div class="qa-btns">
        <button class="btn" id="qaSave">💾 ${t("Save", "I-save")}</button>
        <button class="btn ghost" id="qaCheckNew">🔍 ${t("Check answer in handouts", "I-check ang sagot sa handouts")}</button>
        <button class="btn ghost" id="qaCancel" hidden>${t("Cancel edit", "Kanselahin")}</button>
      </div>
      <div id="qaNewResult"></div>
    </div>
    <div class="filter-row" style="margin-top:16px">
      <input id="qaFilter" type="search" placeholder="${t("Search my questions…", "Hanapin sa mga tanong ko…")}">
      <button class="btn" id="qaPractice">🎯 ${t("Practise my questions", "I-practice ang mga tanong ko")}</button>
    </div>
    <div id="qaPlay"></div>
    <div id="qaList"></div>`;

  EXTRA_INIT.myqa = () => {
    let editing = null;
    const qEl = $("#qaQ"), aEl = $("#qaA"), tEl = $("#qaT");

    const list = () => {
      const f = norm($("#qaFilter").value).trim();
      const shown = items.filter((it) => !f || norm(it.q + " " + it.a + " " + (it.topic || "")).includes(f));
      $("#qaList").innerHTML = !items.length
        ? `<p class="empty">${t("No questions yet. Write your first one above.", "Wala pang tanong. Isulat ang una mo sa itaas.")}</p>`
        : `<h2>${t("My questions", "Mga tanong ko")} (${items.length})</h2>` + shown.map((it) => `
          <div class="card qa-item" data-id="${it.id}">
            ${it.topic ? `<div class="meta">${esc(it.topic)}</div>` : ""}
            <h3>❓ ${esc(it.q)}</h3>
            <p><b>${t("Answer", "Sagot")}:</b> ${esc(it.a)}</p>
            <div class="qa-btns">
              <button class="btn ghost" data-act="check">🔍 ${t("Check", "I-check")}</button>
              <button class="btn ghost" data-act="edit">✏️ ${t("Edit", "I-edit")}</button>
              <button class="btn ghost" data-act="del">🗑 ${t("Delete", "Burahin")}</button>
            </div>
            <div class="qa-res"></div>
          </div>`).join("");
    };

    const resetForm = () => {
      editing = null; qEl.value = aEl.value = tEl.value = "";
      $("#qaFormTitle").textContent = "➕ " + t("New question", "Bagong tanong");
      $("#qaCancel").hidden = true; $("#qaNewResult").innerHTML = "";
    };

    $("#qaSave").onclick = () => {
      const q = qEl.value.trim(), a = aEl.value.trim(), topic = tEl.value.trim();
      if (!q || !a) { toast(t("Write both a question and an answer.", "Isulat ang tanong at ang sagot.")); return; }
      if (editing) Object.assign(items.find((x) => x.id === editing), { q, a, topic });
      else items.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), q, a, topic, ts: Date.now() });
      save(); resetForm(); list();
      toast(t("Saved.", "Na-save."), 2000);
    };
    $("#qaCancel").onclick = resetForm;
    $("#qaCheckNew").onclick = () => {
      if (!qEl.value.trim()) { toast(t("Write the question first.", "Isulat muna ang tanong.")); return; }
      $("#qaNewResult").innerHTML = resultHTML(check(qEl.value, aEl.value));
    };
    $("#qaFilter").oninput = list;

    $("#qaList").onclick = (e) => {
      const btn = e.target.closest("[data-act]"); if (!btn) return;
      const box = btn.closest(".qa-item"), it = items.find((x) => x.id === box.dataset.id); if (!it) return;
      if (btn.dataset.act === "check") box.querySelector(".qa-res").innerHTML = resultHTML(check(it.q, it.a));
      else if (btn.dataset.act === "edit") {
        editing = it.id; qEl.value = it.q; aEl.value = it.a; tEl.value = it.topic || "";
        $("#qaFormTitle").textContent = "✏️ " + t("Edit question", "I-edit ang tanong");
        $("#qaCancel").hidden = false; $("#qaForm").scrollIntoView({ behavior: "smooth" }); qEl.focus();
      } else if (btn.dataset.act === "del" && confirm(t("Delete this question?", "Burahin ang tanong na ito?"))) {
        items = items.filter((x) => x !== it); save(); list();
      }
    };

    // Practice: one question at a time, type an answer, then compare with your saved answer and the source.
    $("#qaPractice").onclick = () => {
      if (!items.length) { toast(t("Save some questions first.", "Mag-save muna ng mga tanong.")); return; }
      const deck = [...items].sort(() => Math.random() - 0.5);
      let i = 0, right = 0;
      const play = $("#qaPlay");
      const show = () => {
        if (i >= deck.length) {
          play.innerHTML = `<div class="card"><h3>🏁 ${t("Done!", "Tapos!")} ${right}/${deck.length} ${t("marked correct", "minarkahang tama")}</h3>
            <button class="btn ghost" id="qaClose">${t("Close", "Isara")}</button></div>`;
          $("#qaClose").onclick = () => (play.innerHTML = "");
          return;
        }
        const it = deck[i];
        play.innerHTML = `<div class="card qa-play">
          <div class="meta">${i + 1} / ${deck.length}${it.topic ? " · " + esc(it.topic) : ""}</div>
          <h3>❓ ${esc(it.q)}</h3>
          <textarea id="qaTry" rows="2" placeholder="${t("Type your answer…", "I-type ang sagot mo…")}"></textarea>
          <div class="qa-btns"><button class="btn" id="qaReveal">${t("Show answer", "Ipakita ang sagot")}</button></div>
          <div id="qaAns"></div></div>`;
        $("#qaReveal").onclick = () => {
          $("#qaAns").innerHTML = `<p><b>${t("Your saved answer", "Naka-save na sagot")}:</b> ${esc(it.a)}</p>
            <div class="qa-btns">
              <button class="btn" id="qaRight">✅ ${t("I got it", "Tama ako")}</button>
              <button class="btn ghost" id="qaWrong">❌ ${t("I missed it", "Mali ako")}</button>
              <button class="btn ghost" id="qaSrc">🔍 ${t("Check in handouts", "I-check sa handouts")}</button>
            </div><div id="qaSrcBox"></div>`;
          $("#qaRight").onclick = () => { right++; i++; show(); };
          $("#qaWrong").onclick = () => { i++; show(); };
          $("#qaSrc").onclick = () => ($("#qaSrcBox").innerHTML = resultHTML(check(it.q, it.a)));
        };
        play.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      show();
    };

    list();
  };

  // Exposed for testing.
  window.myqaCheck = check;
})();
