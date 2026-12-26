/*! CivilHub — Copyright (c) 2026 Gerald Udtuhan. All Rights Reserved.
    Proprietary. No copying, redistribution, or derivative/clone without
    written permission. See LICENSE. */
// CivilHub app: hash router + views.
console.info("%cCivilHub © 2026 Gerald Udtuhan — All Rights Reserved. Proprietary code; copying or cloning is prohibited.", "color:#2563eb;font-weight:bold");
const app = document.getElementById("app");
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const subjById = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
const ALL_FORMULAS = SUBJECTS.flatMap((s) => s.formulas.map((fm, i) => ({ ...fm, subject: s.id, key: `${s.id}-${i}` })));

// ---------- storage ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("civilhub:" + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem("civilhub:" + k, JSON.stringify(v)); },
};
let done = store.get("done", {});       // { "subjectId|topic": true }
let stars = store.get("stars", {});     // { formulaKey: true }

let qbest = store.get("qbest", {});    // { subjectId: best quiz % (runs with at least MIN_Q questions of that subject) }
const MIN_Q = 5, PASS_Q = 80;
function overallProgress() {
  const total = SUBJECTS.reduce((a, s) => a + s.topics.length, 0);
  const n = SUBJECTS.reduce((a, s) => a + s.topics.filter((tp) => done[`${s.id}|${tp}`]).length, 0);
  return { n, total, pct: total ? Math.round((n / total) * 100) : 0 };
}
const bestQuizLine = (id) => qbest[id] != null ? `<div class="meta">${t("Best quiz score", "Pinakamataas na quiz score")}: <b>${qbest[id]}%</b>${qbest[id] >= PASS_Q ? " ✅" : ""}</div>` : "";

function subjectProgress(s) {
  const n = s.topics.filter((t) => done[`${s.id}|${t}`]).length;
  return { n, total: s.topics.length, pct: Math.round((n / s.topics.length) * 100) };
}

// ---------- KaTeX ----------
// Formulas are typeset only when they come near the screen, and each result is cached,
// so pages with hundreds of formulas open at once.
const texCache = new Map();
function typeset(el) {
  if (el.dataset.done) return;
  el.dataset.done = 1;
  const tex = el.dataset.tex;
  let html = texCache.get(tex);
  if (html == null) {
    try { html = katex.renderToString(tex, { displayMode: true, throwOnError: false }); }
    catch { html = esc(tex); }
    texCache.set(tex, html);
  }
  el.innerHTML = html;
}
const texObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting && window.katex) { texObserver.unobserve(e.target); typeset(e.target); }
    }), { rootMargin: "800px 0px" })
  : null;
function renderMath(root = app) {
  if (!window.katex) { setTimeout(() => renderMath(root), 150); return; }
  $$(".tex[data-tex]:not([data-done])", root).forEach((el) => {
    if (texObserver) texObserver.observe(el); else typeset(el);
  });
}
const formulaCard = (fm) => `
  <div class="formula">
    <button class="star ${stars[fm.key] ? "on" : ""}" data-star="${fm.key}" title="Save to starred">★</button>
    <div class="fname">${esc(fm.name)}</div>
    <div class="tex" data-tex="${esc(fm.tex)}"></div>
    <div class="ftag">${esc(subjById[fm.subject].name)}</div>
  </div>`;

// One click handler for every ★ button (it used to be bound twice, so a tap did nothing).
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-star]");
  if (!b) return;
  const k = b.dataset.star;
  if (stars[k]) delete stars[k]; else stars[k] = true;
  store.set("stars", stars);
  b.classList.toggle("on", !!stars[k]);
});
function bindStars() {}

// ---------- views ----------
const views = {
  home() {
    const op = overallProgress();
    return `
      <section class="hero">
        <h1>${t("Everything you need for Civil Engineering, in one place.", "Lahat ng kailangan mo sa Civil Engineering, nasa iisang lugar.")}</h1>
        <p>Notes, formulas, calculators, book references, and board-exam practice for CE students — from Math to Geotech to Construction.</p>
        <div class="stats">
          <div><b>${SUBJECTS.length}</b><span>Subjects</span></div>
          <div><b>${ALL_FORMULAS.length}</b><span>Formulas</span></div>
          <div><b>${CALCS.length}</b><span>Calculators</span></div>
          <div><b>${QUIZ.length}</b><span>Quiz questions</span></div>
          <div><b>${op.pct}%</b><span>${t("Topics finished", "Tapos na topics")} (${op.n}/${op.total})</span></div>
        </div>
      </section>
      <div class="quick">
        <a class="card" href="#formulas"><h3>📐 Formula Bank</h3><p>Search every formula by subject.</p></a>
        <a class="card" href="#calculators"><h3>🧮 Calculators</h3><p>Beams, RC, soils, seismic, pipes, curves.</p></a>
        <a class="card" href="#quiz"><h3>📝 Practice Quiz</h3><p>Board-exam style questions with solutions.</p></a>
        <a class="card" href="#exams"><h3>🎓 Licensure Exams</h3><p>PH CELE, US FE/PE and more.</p></a>
        <a class="card" href="#codes"><h3>🌐 Codes & Standards</h3><p>NSCP, ACI, AISC, Eurocodes, IS…</p></a>
        <a class="card" href="#mock"><h3>⏱ Mock Board Exam</h3><p>Timed, 70% to pass — like the real CELE.</p></a>
        <a class="card" href="#flash"><h3>🃏 Flashcards</h3><p>Memorise formulas and code values.</p></a>
        <a class="card" href="#tracker"><h3>✅ Study Tracker</h3><p>Track what you've reviewed.</p></a>
      </div>
      <h2>Subjects</h2>
      ${subjectGrid()}`;
  },

  subjects() {
    return `<h1>Subjects & Notes</h1>
      <p class="lead">Pick a subject to see its topics, key notes, formulas and references.</p>
      ${subjectGrid()}`;
  },

  subject(id) {
    const s = subjById[id];
    if (!s) return views.notFound();
    const p = subjectProgress(s);
    const nq = QUIZ.filter((q) => q.s === id).length;
    const grp = GROUPS.find((g) => g.id === s.group);
    return `
      <a class="back" href="#subjects">← All subjects</a>
      ${grp ? `<div class="meta" style="margin-bottom:4px">${esc(grp.name)}</div>` : ""}
      <div class="subject-head"><span class="icon" style="background:${s.color}">${s.icon}</span><h1>${esc(s.name)}</h1></div>
      <p class="lead">${esc(sDesc(s))}${nq ? ` <a href="#quiz/${id}">📝 Practice ${nq} question${nq > 1 ? "s" : ""} →</a>` : ""}</p>
      <div class="two-col">
        <div class="card">
          <h3>Topics <span class="meta">(${p.pct}% · ${p.n}/${p.total} done)</span></h3>${bestQuizLine(id)}
          ${topicList(s)}
          <div class="progress"><span style="width:${p.pct}%"></span></div>
        </div>
        <div class="card">
          <h3>Key notes & tips</h3>
          <ul class="notes">${sNotes(s).map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
        </div>
      </div>
      ${window.subjectExtras ? subjectExtras(id) : ""}
      <h2>Formulas (${s.formulas.length})</h2>
      <div class="formula-list">${ALL_FORMULAS.filter((f) => f.subject === id).map(formulaCard).join("")}</div>
      ${window.handoutsFor ? handoutsFor(id) : ""}`;
  },

  formulas() {
    const opts = subjectOptions(SUBJECTS);
    return `<h1>Formula Bank</h1>
      <p class="lead">${ALL_FORMULAS.length} formulas. Tap ★ to save the ones you need for review.</p>
      <div class="filter-row">
        <input id="fq" type="search" placeholder="Filter by name… (e.g. moment, Manning, bearing)">
        <select id="fs"><option value="">All subjects</option><option value="__star">★ Starred only</option>${opts}</select>
      </div>
      <div class="formula-list" id="flist"></div>`;
  },

  calculators() {
    return `<h1>Calculators</h1>
      <p class="lead">Quick checks for homework and board review. Always show your full solution in exams!</p>
      <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(330px,1fr))">${CALCS.map((c, i) => `
        <div class="card calc">
          <h3>${c.title}</h3>
          <p style="margin-bottom:12px">${c.desc}</p>
          <form data-calc="${i}">
            <div class="fields">${c.inputs.map((inp) => inp.text
              ? `<div class="field" style="grid-column:1/-1"><label>${inp.label}</label><textarea name="${inp.id}" rows="5" class="calc-text">${esc(inp.v)}</textarea></div>`
              : inp.options
              ? `<div class="field"><label>${inp.label}</label><select name="${inp.id}">${inp.options.map((o) => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select></div>`
              : `<div class="field"><label>${inp.label}</label><input name="${inp.id}" type="number" step="any" value="${inp.v}"></div>`).join("")}
            </div>
            <button class="btn" type="submit">Calculate</button>
            <div class="result"></div>
          </form>
        </div>`).join("")}
      </div>`;
  },

  books() {
    return `<h1>Books & Resources</h1>
      <p class="lead">Standard textbooks used in CE programs and board review, plus free and legal online resources.
      Buy, borrow from your library, or use your school's e-library for copyrighted books.</p>
      <h2>Free online resources</h2>
      <div class="grid">${RESOURCES.map((r) => `
        <a class="card" href="${r.url}" target="_blank" rel="noopener"><h3>${esc(r.name)} ↗</h3><p>${esc(r.desc)}</p></a>`).join("")}
      </div>
      <h2>Recommended textbooks by subject</h2>
      ${bookTable(BOOKS, true)}`;
  },

  quiz() {
    const groupOpts = EXAMS[0].parts.map((p, i) => `<option value="__cele${i}">PH board: ${esc(p.name)}</option>`).join("");
    return `<h1>Board Exam Practice Quiz</h1>
      <p class="lead">${QUIZ.length} board-exam style problems with solutions. Pick a subject, a board exam part, or mix them all.</p>
      <div class="filter-row" style="max-width:820px">
        <select id="qs"><option value="">All subjects (mixed)</option><option value="__custom">⚙ ${t("Custom — choose subjects & topics", "Custom — ikaw ang pipili ng subjects at topics")}</option>${groupOpts}${subjectOptions(SUBJECTS.filter((s) => QUIZ.some((q) => q.s === s.id)))}</select>
        <label class="cx-n">${t("Items", "Items")} <input id="qn" type="number" min="1" max="500" value="10" inputmode="numeric"></label>
        <button class="btn" id="qstart">Start quiz</button>
      </div>
      <div id="qCustom" hidden>${typeof customBuilderHTML === "function" ? customBuilderHTML("q") : ""}</div>
      <div id="qbox"></div>`;
  },

  codes() {
    return `<h1>Codes & Standards</h1>
      <p class="lead">Philippine and international design codes, with the key numbers students are asked about.
      Values are summaries for study — always design from the official, current edition.</p>
      <h2>Basic load combination by country</h2>
      <table><thead><tr><th>Country / code</th><th>Dead + live (strength)</th><th>Dead only</th></tr></thead>
        <tbody>${COMBO_TABLE.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      ${CODES.map((g) => `
        <h2>${g.region}</h2>
        <div class="grid">${g.items.map((c) => `
          <div class="card">
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.scope)} <span class="pill">${esc(c.body)}</span></p>
            ${c.keys.length ? `<ul class="notes" style="margin:10px 0 0;padding-left:18px">${c.keys.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
          </div>`).join("")}
        </div>`).join("")}`;
  },

  exams() {
    return `<h1>Licensure Exams</h1>
      <p class="lead">What each exam covers, and which CivilHub subjects to review for it.
      Exam formats change — always confirm with PRC or NCEES before you apply.</p>
      ${EXAMS.map((ex) => `
        <div class="card" style="margin-bottom:16px">
          <h2 style="margin-top:0">${esc(ex.name)}</h2>
          <div class="meta">${esc(ex.body)}</div>
          <ul class="notes" style="margin-top:10px">${ex.info.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
          ${ex.parts.map((p) => `
            <div class="exam-part">
              <b>${esc(p.name)}</b> ${p.weight ? `<span class="pill">${p.weight}</span>` : ""}
              <div class="chips">${p.subjects.filter((id) => subjById[id]).map((id) => `<a class="chip" href="#subject/${id}">${subjById[id].icon} ${esc(subjById[id].name)}</a>`).join("")}</div>
            </div>`).join("")}
        </div>`).join("")}`;
  },

  tracker() {
    const op = overallProgress();
    return `<h1>Study Tracker</h1>
      <p class="lead">Check off topics as you finish them. Progress is saved on this device.
      Overall: <b>${op.pct}%</b> (${op.n}/${op.total} topics).
      ${t(`Score ${PASS_Q}% or higher on a subject quiz (at least ${MIN_Q} questions) to mark its topics in one tap.`, `Mag-${PASS_Q}% pataas sa quiz ng isang subject (${MIN_Q} tanong man lang) para ma-mark ang topics nito sa isang pindot.`)}</p>
      <div class="progress" style="height:10px;margin-bottom:20px"><span style="width:${op.pct}%"></span></div>
      <div class="grid">${SUBJECTS.map((s) => {
        const p = subjectProgress(s);
        return `<div class="card tcard"><div class="subject-head"><span class="icon" style="background:${s.color}">${s.icon}</span><h3>${esc(s.name)}</h3></div>
          ${topicList(s)}<div class="progress"><span style="width:${p.pct}%"></span></div><div class="meta"><b>${p.pct}%</b> · ${p.n}/${p.total} done</div>${bestQuizLine(s.id)}</div>`;
      }).join("")}</div>
      <p style="margin-top:20px"><button class="btn ghost" id="resetTracker">Reset tracker</button></p>`;
  },

  scratch() { return scratchView(); },

  mynotes() {
    return `<h1>My Notes</h1>
      <p class="lead">Your own scratchpad — saved automatically on this device.</p>
      <textarea id="notesArea" placeholder="Write your reviewer notes, mnemonics, solutions…">${esc(store.get("notes", ""))}</textarea>
      <p class="meta" id="notesSaved"></p>
      <h2>📂 ${t("Saved pages (Calculator & Paper)", "Naka-save na pages (Calculator & Paper)")}</h2>
      <p class="lead">${t("Click any page to open it again on the paper.", "I-click ang kahit alin para buksan ulit sa papel.")}</p>
      <div id="notesHistory">${historyListHTML()}</div>`;
  },

  search(q) {
    const needle = q.toLowerCase().trim();
    if (!needle) return `<h1>Search</h1><p class="empty">Type something in the search bar.</p>`;
    const fr = ALL_FORMULAS.filter((f) => (f.name + " " + subjById[f.subject].name).toLowerCase().includes(needle));
    const tr = SUBJECTS.flatMap((s) => s.topics.filter((t) => t.toLowerCase().includes(needle)).map((t) => ({ s, t })));
    const nr = SUBJECTS.flatMap((s) => [...new Set([...sNotes(s), ...s.notes, ...((FIL[s.id] || {}).n || [])])].filter((n) => n.toLowerCase().includes(needle)).map((n) => ({ s, n })));
    // Lessons and handouts: show a short piece of text around the first match.
    const cut = (txt) => { const i = txt.toLowerCase().indexOf(needle); return i < 0 ? null : (i > 70 ? "…" : "") + txt.slice(Math.max(0, i - 70), i + needle.length + 110) + (i + needle.length + 110 < txt.length ? "…" : ""); };
    const lr = [], hr = [];
    if (window.lessonFor) for (const s of SUBJECTS) s.topics.forEach((tp, i) => {
      const L = lessonFor(s.id, tp); if (!L || lr.length >= 60) return;
      const c = cut([L[0], ...(L[1] || []), L[3] || ""].join(" · ")); if (c) lr.push({ s, tp, i, c });
    });
    for (const h of window.HANDOUTS || []) for (const sec of h.sections) {
      const c = cut([sec.h, sec.p || "", ...(sec.ul || []), ...((sec.tbl || []).map((r) => r.join(" — ")))].join(" · ")); if (c) hr.push({ h, sec, c });
    }
    const hl = (txt) => esc(txt).replace(new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), (m) => `<mark>${m}</mark>`);
    return `<h1>Search: “${esc(q)}”</h1>
      <p class="lead">${fr.length} formulas · ${tr.length} topics · ${lr.length}${lr.length >= 60 ? "+" : ""} lessons · ${hr.length} handouts · ${nr.length} notes</p>
      ${tr.length ? `<h2>Topics</h2><div class="card"><ul class="notes">${tr.map(({ s, t }) => `<li><a href="#lesson/${s.id}~${s.topics.indexOf(t)}">${hl(t)}</a> <span class="meta">— ${esc(s.name)}</span></li>`).join("")}</ul></div>` : ""}
      ${lr.length ? `<h2>Lessons</h2><div class="card"><ul class="notes">${lr.map(({ s, tp, i, c }) => `<li><a href="#lesson/${s.id}~${i}"><b>${esc(tp)}</b></a> <span class="meta">— ${esc(s.name)}</span><br><span class="meta">${hl(c)}</span></li>`).join("")}</ul></div>` : ""}
      ${hr.length ? `<h2>Handouts</h2><div class="card"><ul class="notes">${hr.map(({ h, sec, c }) => `<li><a href="#handout/${h.id}"><b>${esc(h.title)}</b> › ${esc(sec.h)}</a><br><span class="meta">${hl(c)}</span></li>`).join("")}</ul></div>` : ""}
      ${nr.length ? `<h2>Notes</h2><div class="card"><ul class="notes">${nr.map(({ s, n }) => `<li>${hl(n)} <a class="meta" href="#subject/${s.id}">${esc(s.name)}</a></li>`).join("")}</ul></div>` : ""}
      ${fr.length ? `<h2>Formulas</h2><div class="formula-list">${fr.map(formulaCard).join("")}</div>` : ""}
      ${!fr.length && !tr.length && !nr.length && !lr.length && !hr.length ? `<p class="empty">${t("No results found. Try another keyword.", "Walang nahanap. Subukan ang ibang keyword.")}</p>` : ""}`;
  },

  notFound() { return `<h1>Page not found</h1><p><a href="#home">Go home</a></p>`; },
};

function subjectCard(s) {
  const p = subjectProgress(s);
  return `<a class="card subj-card" href="#subject/${s.id}">
    <span class="icon" style="background:${s.color}">${s.icon}</span>
    <h3>${esc(s.name)}</h3><p>${esc(sDesc(s))}</p>
    <div class="meta">${s.topics.length} topics · ${s.formulas.length} formulas · ${p.pct}% done</div>
    <div class="progress"><span style="width:${p.pct}%"></span></div></a>`;
}

function subjectGrid() {
  return GROUPS.map((g) => {
    const list = SUBJECTS.filter((s) => s.group === g.id);
    return list.length ? `<h3 class="group-title">${esc(g.name)} <span class="meta">(${list.length})</span></h3><div class="grid">${list.map(subjectCard).join("")}</div>` : "";
  }).join("");
}

// <select> options grouped by category
function subjectOptions(list) {
  return GROUPS.map((g) => {
    const items = list.filter((s) => s.group === g.id);
    return items.length ? `<optgroup label="${esc(g.name)}">${items.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</optgroup>` : "";
  }).join("");
}

function topicList(s) {
  return `<ul class="topic-list">${s.topics.map((t, i) => {
    const k = `${s.id}|${t}`, id = `t-${s.id}-${i}`;
    return `<li class="${done[k] ? "done" : ""}"><input type="checkbox" id="${id}" data-topic="${esc(k)}" ${done[k] ? "checked" : ""}><label for="${id}">${esc(t)}</label></li>`;
  }).join("")}</ul>`;
}

function bookTable(list, showSubject) {
  return `<table><thead><tr><th>Title</th><th>Author</th>${showSubject ? "<th>Subject</th>" : ""}<th>Note</th></tr></thead><tbody>
    ${list.map((b) => `<tr><td>${b.url ? `<a href="${b.url}" target="_blank" rel="noopener">${esc(b.title)} ↗</a>` : esc(b.title)}</td>
      <td>${esc(b.author)}</td>${showSubject ? `<td><span class="pill">${esc(subjById[b.subject].name)}</span></td>` : ""}<td>${esc(b.note)}</td></tr>`).join("")}
  </tbody></table>`;
}

// ---------- calculators ----------
const fmt = (x, d = 3) => (Number.isFinite(x) ? (Math.abs(x) >= 1e9 || (Math.abs(x) < 1e-3 && x !== 0) ? x.toExponential(3) : x.toLocaleString(undefined, { maximumFractionDigits: d })) : "—");
const rows = (pairs) => pairs.map(([k, v, cls]) => `<div class="${cls || ""}"><span>${k}</span><b>${v}</b></div>`).join("");
const rad = (deg) => (deg * Math.PI) / 180;

const CALCS = [
  {
    title: "Simple Beam (UDL + Point Load)", desc: "Reactions, max moment and max deflection of a simply supported beam.",
    inputs: [
      { id: "L", label: "Span L (m)", v: 6 }, { id: "w", label: "UDL w (kN/m)", v: 10 },
      { id: "P", label: "Point load P (kN)", v: 20 }, { id: "a", label: "P location from left, a (m)", v: 3 },
      { id: "E", label: "E (GPa)", v: 200 }, { id: "I", label: "I (×10⁶ mm⁴)", v: 300 },
    ],
    run({ L, w, P, a, E, I }) {
      if (L <= 0 || a < 0 || a > L) return `<span class="warn">Check L and a (0 ≤ a ≤ L).</span>`;
      const b = L - a, EI = E * I; // kN·m²
      const RB = (w * L * L / 2 + P * a) / L, RA = w * L + P - RB;
      let Mmax = 0, xm = 0, dmax = 0, xd = 0;
      for (let k = 0; k <= 2000; k++) {
        const x = (L * k) / 2000;
        const M = RA * x - (w * x * x) / 2 - (x > a ? P * (x - a) : 0);
        if (Math.abs(M) > Math.abs(Mmax)) { Mmax = M; xm = x; }
        let d = (w * x * (L ** 3 - 2 * L * x * x + x ** 3)) / (24 * EI);
        d += x <= a ? (P * b * x * (L * L - b * b - x * x)) / (6 * L * EI)
                    : (P * a * (L - x) * (L * L - a * a - (L - x) ** 2)) / (6 * L * EI);
        if (d > dmax) { dmax = d; xd = x; }
      }
      return rows([["R_A", fmt(RA) + " kN"], ["R_B", fmt(RB) + " kN"], ["M_max", `${fmt(Mmax)} kN·m @ x = ${fmt(xm, 2)} m`],
        ["δ_max", `${fmt(dmax * 1000)} mm @ x = ${fmt(xd, 2)} m`], ["L/360 limit", fmt((L * 1000) / 360) + " mm", dmax * 1000 <= (L * 1000) / 360 ? "ok" : "warn"]]);
    },
  },
  {
    title: "RC Beam — Singly Reinforced (USD)", desc: "Nominal & design moment capacity per NSCP 2015 / ACI 318.",
    inputs: [
      { id: "b", label: "Width b (mm)", v: 300 }, { id: "d", label: "Effective depth d (mm)", v: 500 },
      { id: "As", label: "Steel area As (mm²)", v: 1500 }, { id: "fc", label: "f'c (MPa)", v: 28 }, { id: "fy", label: "fy (MPa)", v: 415 },
    ],
    run({ b, d, As, fc, fy }) {
      const beta1 = fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - (0.05 * (fc - 28)) / 7);
      const a = (As * fy) / (0.85 * fc * b), c = a / beta1;
      const et = (0.003 * (d - c)) / c, ey = fy / 200000;
      const phi = et >= 0.005 ? 0.9 : et <= ey ? 0.65 : 0.65 + (0.25 * (et - ey)) / (0.005 - ey);
      const Mn = (As * fy * (d - a / 2)) / 1e6;
      const rho = As / (b * d), rhoMin = Math.max(Math.sqrt(fc) / (4 * fy), 1.4 / fy);
      const rhoB = ((0.85 * fc * beta1) / fy) * (600 / (600 + fy));
      return rows([["β₁", fmt(beta1)], ["a", fmt(a) + " mm"], ["c", fmt(c) + " mm"], ["ε_t", fmt(et, 5)],
        ["Section", et >= 0.005 ? "Tension-controlled" : et <= ey ? "Compression-controlled" : "Transition", et >= 0.005 ? "ok" : "warn"],
        ["φ", fmt(phi)], ["M_n", fmt(Mn) + " kN·m"], ["φM_n", fmt(phi * Mn) + " kN·m"],
        ["ρ / ρ_min / ρ_b", `${fmt(rho, 5)} / ${fmt(rhoMin, 5)} / ${fmt(rhoB, 5)}`, rho >= rhoMin ? "" : "warn"]]);
    },
  },
  {
    title: "Soil Phase Relationships", desc: "From Gs, e and w — compute S, n and unit weights.",
    inputs: [{ id: "Gs", label: "Specific gravity Gs", v: 2.7 }, { id: "e", label: "Void ratio e", v: 0.6 }, { id: "w", label: "Moisture content w (%)", v: 15 }],
    run({ Gs, e, w }) {
      const wd = w / 100, S = (Gs * wd) / e, gw = 9.81;
      return rows([["Degree of saturation S", fmt(S * 100, 2) + " %", S > 1 ? "warn" : ""], ["Porosity n", fmt(e / (1 + e), 4)],
        ["γ (moist)", fmt(((Gs + S * e) * gw) / (1 + e)) + " kN/m³"], ["γ_dry", fmt((Gs * gw) / (1 + e)) + " kN/m³"],
        ["γ_sat", fmt(((Gs + e) * gw) / (1 + e)) + " kN/m³"], ["γ' (buoyant)", fmt(((Gs - 1) * gw) / (1 + e)) + " kN/m³"]]);
    },
  },
  {
    title: "Manning's Equation — Rectangular Channel", desc: "Uniform flow velocity and discharge.",
    inputs: [{ id: "b", label: "Bottom width b (m)", v: 3 }, { id: "y", label: "Flow depth y (m)", v: 1.2 },
      { id: "n", label: "Manning's n", v: 0.013 }, { id: "S", label: "Slope S (m/m)", v: 0.001 }],
    run({ b, y, n, S }) {
      const A = b * y, P = b + 2 * y, R = A / P, v = (1 / n) * R ** (2 / 3) * Math.sqrt(S), Q = A * v, F = v / Math.sqrt(9.81 * y);
      return rows([["Area A", fmt(A) + " m²"], ["Wetted perimeter P", fmt(P) + " m"], ["Hydraulic radius R", fmt(R, 4) + " m"],
        ["Velocity v", fmt(v) + " m/s"], ["Discharge Q", fmt(Q) + " m³/s"], ["Froude no.", `${fmt(F)} (${F < 1 ? "subcritical" : F > 1 ? "supercritical" : "critical"})`]]);
    },
  },
  {
    title: "Simple Horizontal Curve", desc: "Curve elements from radius and intersection angle.",
    inputs: [{ id: "R", label: "Radius R (m)", v: 200 }, { id: "I", label: "Intersection angle I (°)", v: 40 }, { id: "PI", label: "Station of PI (m)", v: 1000 }],
    run({ R, I, PI }) {
      const h = rad(I / 2), T = R * Math.tan(h), Lc = (Math.PI * R * I) / 180;
      const sta = (x) => `${Math.floor(x / 1000)}+${(x % 1000).toFixed(2).padStart(6, "0")}`;
      return rows([["Degree of curve D (20 m)", fmt(1145.916 / R, 4) + "°"], ["Tangent T", fmt(T) + " m"], ["Length of curve Lc", fmt(Lc) + " m"],
        ["Long chord LC", fmt(2 * R * Math.sin(h)) + " m"], ["External E", fmt(R * (1 / Math.cos(h) - 1)) + " m"], ["Middle ordinate M", fmt(R * (1 - Math.cos(h))) + " m"],
        ["Sta. PC", sta(PI - T)], ["Sta. PT", sta(PI - T + Lc)]]);
    },
  },
  {
    title: "Concrete Materials Estimate", desc: "Cement (40-kg bags), sand and gravel per class of mix.",
    inputs: [{ id: "V", label: "Concrete volume (m³)", v: 5 },
      { id: "cls", label: "Class of mix", options: [["12", "Class AA (1:1.5:3)"], ["9", "Class A (1:2:4)"], ["7.5", "Class B (1:2.5:5)"], ["6", "Class C (1:3:6)"]] },
      { id: "waste", label: "Allowance for waste (%)", v: 5 }],
    run({ V, cls, waste }) {
      const k = 1 + waste / 100;
      return rows([["Cement", `${fmt(Math.ceil(V * cls * k), 0)} bags`], ["Sand", fmt(V * 0.5 * k) + " m³"], ["Gravel", fmt(V * 1.0 * k) + " m³"]])
        + `<p class="meta">Based on common PH estimating factors (Fajardo). Confirm with your project specs.</p>`;
    },
  },
  {
    title: "Engineering Economy — Compound Interest", desc: "Future worth and effective rate.",
    inputs: [{ id: "P", label: "Present worth P", v: 10000 }, { id: "r", label: "Nominal rate (% per year)", v: 8 },
      { id: "n", label: "Years n", v: 5 }, { id: "m", label: "Compoundings per year m", v: 1 }],
    run({ P, r, n, m }) {
      const i = r / 100 / m, F = P * (1 + i) ** (m * n);
      return rows([["Future worth F", fmt(F, 2)], ["Interest earned", fmt(F - P, 2)], ["Effective annual rate", fmt(((1 + i) ** m - 1) * 100, 4) + " %"]]);
    },
  },
  {
    title: "Unit Converter", desc: "Common SI ↔ English conversions in CE.",
    inputs: [{ id: "x", label: "Value", v: 1 },
      { id: "u", label: "Conversion", options: [["kN-kip", "kN → kip"], ["kip-kN", "kip → kN"], ["MPa-psi", "MPa → psi"], ["psi-MPa", "psi → MPa"],
        ["m-ft", "m → ft"], ["ft-m", "ft → m"], ["kNm-kipft", "kN·m → kip·ft"], ["kipft-kNm", "kip·ft → kN·m"], ["kPa-psf", "kPa → psf"], ["m3-yd3", "m³ → yd³"]] }],
    run({ x, u }) {
      const k = { "kN-kip": 0.224809, "kip-kN": 4.44822, "MPa-psi": 145.038, "psi-MPa": 0.00689476, "m-ft": 3.28084, "ft-m": 0.3048,
        "kNm-kipft": 0.737562, "kipft-kNm": 1.35582, "kPa-psf": 20.8854, "m3-yd3": 1.30795 }[u];
      return rows([["Result", fmt(x * k, 5) + " " + u.split("-")[1]]]);
    },
  },
  {
    title: "RC Tied Column — Axial Capacity", desc: "Maximum design axial strength of a short tied column (NSCP/ACI).",
    inputs: [{ id: "b", label: "Width b (mm)", v: 400 }, { id: "h", label: "Depth h (mm)", v: 400 },
      { id: "Ast", label: "Total steel Ast (mm²)", v: 3200 }, { id: "fc", label: "f'c (MPa)", v: 28 }, { id: "fy", label: "fy (MPa)", v: 415 }],
    run({ b, h, Ast, fc, fy }) {
      const Ag = b * h, rho = Ast / Ag;
      const P0 = 0.85 * fc * (Ag - Ast) + fy * Ast;
      const phiPn = 0.65 * 0.8 * P0 / 1000;
      return rows([["Ag", fmt(Ag, 0) + " mm²"], ["ρg", fmt(rho * 100, 2) + " %", rho < 0.01 || rho > 0.08 ? "warn" : "ok"],
        ["P₀ (nominal)", fmt(P0 / 1000) + " kN"], ["φPn,max = 0.65(0.80)P₀", fmt(phiPn) + " kN"]])
        + `<p class="meta">Code limits: 1% ≤ ρg ≤ 8%. Short column, concentric load only.</p>`;
    },
  },
  {
    title: "Bearing Capacity (Terzaghi)", desc: "Ultimate & allowable bearing capacity. Enter Nc, Nq, Nγ from tables for your φ.",
    inputs: [{ id: "shape", label: "Footing shape", options: [["strip", "Strip"], ["square", "Square"], ["circle", "Circular"]] },
      { id: "B", label: "Width / diameter B (m)", v: 2 }, { id: "Df", label: "Depth Df (m)", v: 1.5 }, { id: "c", label: "Cohesion c (kPa)", v: 10 },
      { id: "g", label: "Unit weight γ (kN/m³)", v: 18 }, { id: "Nc", label: "Nc", v: 37.16 }, { id: "Nq", label: "Nq", v: 22.46 },
      { id: "Ng", label: "Nγ", v: 19.13 }, { id: "FS", label: "Factor of safety", v: 3 }],
    run({ shape, B, Df, c, g, Nc, Nq, Ng, FS }) {
      const q = g * Df;
      const [sc, sg] = shape === "strip" ? [1, 0.5] : shape === "square" ? [1.3, 0.4] : [1.3, 0.3];
      const qu = sc * c * Nc + q * Nq + sg * g * B * Ng;
      const area = shape === "circle" ? Math.PI * B * B / 4 : B * B;
      return rows([["Overburden q = γDf", fmt(q) + " kPa"], ["q_ult", fmt(qu) + " kPa"], ["q_allow = q_ult/FS", fmt(qu / FS) + " kPa"],
        ...(shape === "strip" ? [["Allowable load per m", fmt((qu / FS) * B) + " kN/m"]] : [["Allowable column load", fmt((qu / FS) * area) + " kN"]])])
        + `<p class="meta">Default factors are Terzaghi's values for φ = 30°.</p>`;
    },
  },
  {
    title: "Pipe Head Loss (Darcy-Weisbach)", desc: "Friction factor from Swamee-Jain (turbulent) or 64/Re (laminar).",
    inputs: [{ id: "Q", label: "Flow Q (L/s)", v: 20 }, { id: "D", label: "Diameter D (mm)", v: 150 }, { id: "L", label: "Length L (m)", v: 500 },
      { id: "eps", label: "Roughness ε (mm)", v: 0.045 }, { id: "nu", label: "Kinematic viscosity ν (×10⁻⁶ m²/s)", v: 1.0 }],
    run({ Q, D, L, eps, nu }) {
      const q = Q / 1000, d = D / 1000, A = Math.PI * d * d / 4, v = q / A, Re = (v * d) / (nu * 1e-6);
      const f = Re < 2000 ? 64 / Re : 0.25 / Math.log10((eps / 1000) / (3.7 * d) + 5.74 / Re ** 0.9) ** 2;
      const hf = (f * L * v * v) / (d * 2 * 9.81);
      return rows([["Velocity v", fmt(v) + " m/s"], ["Reynolds no.", `${fmt(Re, 0)} (${Re < 2000 ? "laminar" : Re > 4000 ? "turbulent" : "transition"})`],
        ["Friction factor f", fmt(f, 5)], ["Head loss h_f", fmt(hf) + " m"], ["Loss per 100 m", fmt((hf / L) * 100) + " m"]]);
    },
  },
  {
    title: "Symmetrical Vertical Curve", desc: "PVC/PVT elevations and the high or low point.",
    inputs: [{ id: "g1", label: "Grade g₁ (%)", v: 3 }, { id: "g2", label: "Grade g₂ (%)", v: -2 }, { id: "L", label: "Length L (m)", v: 200 },
      { id: "sta", label: "Station of PVI (m)", v: 1500 }, { id: "el", label: "Elevation of PVI (m)", v: 100 }],
    run({ g1, g2, L, sta, el }) {
      const a = g1 / 100, b = g2 / 100;
      const pvcEl = el - a * L / 2, pvtEl = el + b * L / 2;
      let extra = [];
      const x = (-a * L) / (b - a);
      if (b !== a && x > 0 && x < L) {
        const y = pvcEl + a * x + ((b - a) / (2 * L)) * x * x;
        extra = [[a > b ? "Highest point" : "Lowest point", `Sta ${fmt(sta - L / 2 + x, 2)}, elev ${fmt(y, 3)} m`]];
      }
      return rows([["Sta PVC", fmt(sta - L / 2, 2)], ["Elev PVC", fmt(pvcEl, 3) + " m"], ["Sta PVT", fmt(sta + L / 2, 2)], ["Elev PVT", fmt(pvtEl, 3) + " m"],
        ["Curve type", a > b ? "Crest (summit)" : "Sag"], ...extra]);
    },
  },
  {
    title: "Euler Column Buckling", desc: "Critical load and stress for a slender column.",
    inputs: [{ id: "E", label: "E (GPa)", v: 200 }, { id: "I", label: "I (×10⁶ mm⁴)", v: 20 }, { id: "A", label: "Area A (mm²)", v: 5000 },
      { id: "L", label: "Length L (m)", v: 5 }, { id: "K", label: "Effective length factor K", options: [["1", "1.0 pinned-pinned"], ["0.5", "0.5 fixed-fixed"], ["0.7", "0.7 fixed-pinned"], ["2", "2.0 fixed-free"]] }],
    run({ E, I, A, L, K }) {
      const Le = K * L * 1000, Ii = I * 1e6, Pcr = (Math.PI ** 2 * E * 1000 * Ii) / Le ** 2;
      const r = Math.sqrt(Ii / A);
      return rows([["Effective length KL", fmt(Le / 1000) + " m"], ["Radius of gyration r", fmt(r) + " mm"], ["Slenderness KL/r", fmt(Le / r, 1), Le / r > 200 ? "warn" : ""],
        ["P_cr", fmt(Pcr / 1000) + " kN"], ["σ_cr", fmt(Pcr / A) + " MPa"]]);
    },
  },
  {
    title: "Seismic Base Shear (NSCP 2015 Static)", desc: "Period (Method A), base shear with limits, and top force Ft.",
    inputs: [{ id: "W", label: "Seismic weight W (kN)", v: 20000 }, { id: "hn", label: "Building height hn (m)", v: 20 },
      { id: "Ct", label: "Ct", options: [["0.0731", "0.0731 RC moment frame / EBF"], ["0.0853", "0.0853 steel moment frame"], ["0.0488", "0.0488 other buildings"]] },
      { id: "R", label: "R (system factor)", v: 8.5 }, { id: "I", label: "Importance I", v: 1.0 }, { id: "Z", label: "Zone factor Z", v: 0.4 },
      { id: "Ca", label: "Ca", v: 0.44 }, { id: "Cv", label: "Cv", v: 0.64 }, { id: "Nv", label: "Nv (Zone 4)", v: 1.0 }],
    run({ W, hn, Ct, R, I, Z, Ca, Cv, Nv }) {
      const T = Ct * hn ** 0.75;
      const V1 = (Cv * I * W) / (R * T), Vmax = (2.5 * Ca * I * W) / R, Vmin = 0.11 * Ca * I * W;
      const Vz4 = Z >= 0.4 ? (0.8 * Z * Nv * I * W) / R : 0;
      const V = Math.max(Math.min(V1, Vmax), Vmin, Vz4);
      const gov = V === Vz4 && Vz4 > 0 ? "Zone 4 minimum" : V === Vmin ? "Lower limit 0.11CaIW" : V === Vmax ? "Upper limit 2.5CaIW/R" : "CvIW/(RT)";
      const Ft = T <= 0.7 ? 0 : Math.min(0.07 * T * V, 0.25 * V);
      return rows([["Period T", fmt(T) + " s"], ["CvIW/(RT)", fmt(V1) + " kN"], ["Upper limit", fmt(Vmax) + " kN"], ["Lower limit", fmt(Vmin) + " kN"],
        ...(Vz4 ? [["Zone 4 minimum", fmt(Vz4) + " kN"]] : []), ["Design V", `${fmt(V)} kN (${fmt((V / W) * 100, 2)}% of W)`, "ok"], ["Governs", gov], ["Top force Ft", fmt(Ft) + " kN"]])
        + `<p class="meta">Get Ca, Cv, Na, Nv and R from NSCP 2015 tables for your soil profile, fault distance and system.</p>`;
    },
  },
  {
    title: "Earned Value (Project Control)", desc: "Cost & schedule performance of a project.",
    inputs: [{ id: "BAC", label: "Budget at completion BAC", v: 1000000 }, { id: "PV", label: "Planned value PV", v: 500000 },
      { id: "EV", label: "Earned value EV", v: 450000 }, { id: "AC", label: "Actual cost AC", v: 520000 }],
    run({ BAC, PV, EV, AC }) {
      const CPI = EV / AC, SPI = EV / PV, EAC = BAC / CPI;
      return rows([["CV = EV − AC", fmt(EV - AC, 2), EV - AC < 0 ? "warn" : "ok"], ["SV = EV − PV", fmt(EV - PV, 2), EV - PV < 0 ? "warn" : "ok"],
        ["CPI", `${fmt(CPI, 3)} (${CPI < 1 ? "over budget" : "on/under budget"})`], ["SPI", `${fmt(SPI, 3)} (${SPI < 1 ? "behind schedule" : "on/ahead of schedule"})`],
        ["EAC = BAC/CPI", fmt(EAC, 2)], ["ETC = EAC − AC", fmt(EAC - AC, 2)], ["% complete (EV/BAC)", fmt((EV / BAC) * 100, 1) + " %"]]);
    },
  },
];

// ---------- quiz ----------
// Feedback after an answer: on a wrong pick, always show the right answer and the explanation.
function feedbackHTML(q, pick) {
  const ok = pick === q.a;
  return `<div class="explain fb ${ok ? "ok" : "bad"}"><b>${ok ? t("Correct! ✔", "Tama! ✔") : t("Wrong ✘", "Mali ✘")}</b>
    ${ok ? "" : `<div class="fb-ans">${t("Your answer", "Sagot mo")}: <s>${String.fromCharCode(65 + pick)}. ${esc(q.c[pick])}</s><br>${t("Correct answer", "Tamang sagot")}: <b>${String.fromCharCode(65 + q.a)}. ${esc(q.c[q.a])}</b></div>`}
    <div class="fb-why"><b>${t("Explanation", "Paliwanag")}:</b> ${esc(q.e)}</div></div>`;
}
// End-of-quiz list of every missed question with the right answer and explanation.
function mistakesHTML(list) {
  if (!list.length) return `<p class="ok" style="margin-top:12px">${t("No mistakes — perfect! 🎉", "Walang mali — perfect! 🎉")}</p>`;
  return `<h3 style="margin-top:16px">${t("Review your mistakes", "I-review ang mga mali mo")} (${list.length})</h3>` +
    list.map(([q, pick], i) => `<div class="card review bad"><div class="meta">${i + 1}. ${esc((subjById[q.s] || {}).name || "")}${q.t ? " · " + esc(q.t) : ""}</div>
      <b>${esc(q.q)}</b>${feedbackHTML(q, pick)}</div>`).join("");
}
function startQuiz(subject, count = 10) {
  const inPart = subject && subject.startsWith("__cele") ? EXAMS[0].parts[+subject.slice(6)].subjects : null;
  const pool = subject === "__custom" ? customPool().map((i) => QUIZ[i]) : QUIZ.filter((q) => !subject || (inPart ? inPart.includes(q.s) : q.s === subject));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  pool.splice(count);
  let idx = 0, score = 0;
  const missed = [];
  const tally = {};   // { subjectId: [right, answered] }
  const box = $("#qbox");
  const show = () => {
    if (idx >= pool.length) {
      const offers = [];
      Object.entries(tally).forEach(([sid, [r, n]]) => {
        if (n < MIN_Q) return;
        const pct = Math.round((r / n) * 100);
        if (qbest[sid] == null || pct > qbest[sid]) qbest[sid] = pct;
        const sub = subjById[sid];
        const left = sub.topics.filter((tp) => !done[`${sid}|${tp}`]).length;
        if (pct >= PASS_Q && left) offers.push({ sid, pct, left, name: sub.name });
      });
      store.set("qbest", qbest);
      const offerHtml = offers.map((o) => `<div class="explain" style="margin-top:10px">🎯 <b>${esc(o.name)}</b>: ${o.pct}%. ${t(`Mark its ${o.left} remaining topic${o.left > 1 ? "s" : ""} as done?`, `I-mark na tapos ang ${o.left} natitirang topic nito?`)}
        <button class="btn" data-markall="${o.sid}" style="margin-left:8px">${t("Yes, mark done", "Oo, i-mark")}</button></div>`).join("");
      box.innerHTML = `<div class="card q-card"><h3>${t("Finished!", "Tapos na!")} Score: ${score}/${pool.length} (${Math.round((score / pool.length) * 100)}%)</h3>
        <p>${score / pool.length >= 0.7 ? t("Great job! Keep it up. 💪", "Ang galing! Keep it up. 💪") : t("Review the topics and try again — you can do it!", "I-review ang topics at subukan ulit — kaya mo 'yan!")}</p>
        ${offerHtml}
        <p style="margin-top:12px"><button class="btn" id="qagain">Try again</button></p>${mistakesHTML(missed)}</div>`;
      $("#qagain").onclick = () => startQuiz(subject, count);
      $$("[data-markall]", box).forEach((b) => b.onclick = () => {
        const sid = b.dataset.markall;
        subjById[sid].topics.forEach((tp) => { done[`${sid}|${tp}`] = true; });
        store.set("done", done);
        b.parentElement.innerHTML = `✅ ${esc(subjById[sid].name)}: ${t("all topics marked done.", "na-mark na ang lahat ng topics.")}`;
      });
      return;
    }
    const q = pool[idx];
    box.innerHTML = `<div class="card q-card">
      <div class="meta">Question ${idx + 1} of ${pool.length} · ${esc(subjById[q.s].name)} · Score ${score}</div>
      <h3>${esc(q.q)}</h3>
      <div class="choices">${q.c.map((c, i) => `<button class="choice" data-i="${i}">${String.fromCharCode(65 + i)}. ${esc(c)}</button>`).join("")}</div>
      <div id="qexp"></div></div>`;
    $$(".choice", box).forEach((btn) => btn.onclick = () => {
      const pick = +btn.dataset.i;
      $$(".choice", box).forEach((b) => { b.disabled = true; if (+b.dataset.i === q.a) b.classList.add("correct"); });
      if (pick === q.a) score++; else { btn.classList.add("wrong"); missed.push([q, pick]); }
      tally[q.s] = tally[q.s] || [0, 0]; tally[q.s][1]++; if (pick === q.a) tally[q.s][0]++;
      $("#qexp").innerHTML = `${feedbackHTML(q, pick)}
        <p style="margin-top:12px"><button class="btn" id="qnext">${idx + 1 < pool.length ? "Next →" : "See score"}</button></p>`;
      $("#qnext").onclick = () => { idx++; show(); };
    });
  };
  show();
}

// ---------- router ----------
function route() {
  const hash = decodeURIComponent(location.hash.slice(1) || "home");
  const [page, arg] = hash.split("/");
  const [name, query] = page.split("?");
  let html;
  if (name === "subject") html = views.subject(arg);
  else if (name === "search") html = views.search(new URLSearchParams(query).get("q") || "");
  else html = (views[name] || views.notFound)();
  app.innerHTML = html;
  window.scrollTo(0, 0);


  // page-specific wiring
  if (name === "formulas") {
    // Show the list in pages of 60 cards; the next page is added as you scroll near the end.
    const PAGE = 60, box = $("#flist");
    let list = [], shown = 0, more;
    const addPage = () => {
      const next = list.slice(shown, shown + PAGE);
      shown += next.length;
      if (more) more.remove();
      box.insertAdjacentHTML("beforeend", next.map(formulaCard).join(""));
      if (shown < list.length) {
        box.insertAdjacentHTML("beforeend", `<button class="btn more-btn" id="fmore" style="grid-column:1/-1">${t("Show more", "Ipakita pa")} (${list.length - shown})</button>`);
        more = $("#fmore"); more.onclick = addPage;
        if (moreObs) moreObs.observe(more);
      } else more = null;
      renderMath(box);
    };
    const moreObs = "IntersectionObserver" in window
      ? new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { moreObs.unobserve(e.target); addPage(); } }), { rootMargin: "1200px 0px" })
      : null;
    const draw = () => {
      const q = $("#fq").value.toLowerCase(), s = $("#fs").value;
      list = ALL_FORMULAS.filter((f) => (!s || (s === "__star" ? stars[f.key] : f.subject === s)) && f.name.toLowerCase().includes(q));
      shown = 0; more = null; box.innerHTML = "";
      if (!list.length) { box.innerHTML = `<p class="empty">No formulas match.</p>`; return; }
      addPage();
    };
    let ft; $("#fq").oninput = () => { clearTimeout(ft); ft = setTimeout(draw, 150); };
    $("#fs").onchange = draw; draw();
  }
  if (name === "calculators") {
    $$("form[data-calc]").forEach((form) => {
      const calc = CALCS[+form.dataset.calc];
      const go = (e) => {
        e && e.preventDefault();
        const vals = {};
        calc.inputs.forEach((inp) => { const v = form.elements[inp.id].value; vals[inp.id] = inp.text ? v : inp.options && isNaN(+v) ? v : +v; });
        $(".result", form).innerHTML = calc.run(vals);
      };
      form.onsubmit = go; go();
    });
  }
  if (name === "scratch") initScratch();
  if (name === "quiz") {
    const qCount = () => Math.max(1, Math.min(500, +$("#qn").value || 10));
    $("#qs").onchange = () => { $("#qCustom").hidden = $("#qs").value !== "__custom"; };
    if (window.initCustomBuilder) initCustomBuilder("q");
    $("#qstart").onclick = () => {
      if ($("#qs").value === "__custom" && !customPool().length) { $("#qCustom").hidden = false; toast(t("Tick at least one subject first.", "Mag-check muna ng kahit isang subject.")); return; }
      startQuiz($("#qs").value, qCount());
    };
    if (arg && subjById[arg]) { $("#qs").value = arg; startQuiz(arg, +$("#qn").value); }
  }
  if (name === "tracker") $("#resetTracker").onclick = () => { if (confirm("Reset all progress?")) { done = {}; store.set("done", done); route(); } };
  if (name === "mynotes") {
    const refresh = () => { $("#notesHistory").innerHTML = historyListHTML(); bindHistory($("#notesHistory")); };
    bindHistory($("#notesHistory"));
    $("#notesHistory").addEventListener("click", (e) => { if (e.target.closest("[data-del],[data-rename]")) setTimeout(refresh, 0); });
    let t; $("#notesArea").oninput = (e) => { clearTimeout(t); t = setTimeout(() => { store.set("notes", e.target.value); $("#notesSaved").textContent = "Saved ✔ " + new Date().toLocaleTimeString(); }, 400); };
  }
  $$("[data-topic]").forEach((cb) => cb.onchange = () => {
    if (cb.checked) done[cb.dataset.topic] = true; else delete done[cb.dataset.topic];
    store.set("done", done);
    cb.closest("li").classList.toggle("done", cb.checked);
  });
  if (window.EXTRA_INIT && EXTRA_INIT[name]) EXTRA_INIT[name](arg);
  renderMath(); bindStars();
  if (window.afterRoute) afterRoute(name, arg);   // shell.js: tabs, title, back button
}

// ---------- global UI ----------
let searchTimer;
$("#globalSearch").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { location.hash = "search?q=" + encodeURIComponent(e.target.value); }, 250);
});
// Search opens over the top bar (phone) or sits in it (desktop).
const openSearch = () => { $(".topbar").classList.add("searching"); $("#globalSearch").focus(); };
const closeSearch = () => { $(".topbar").classList.remove("searching"); $("#globalSearch").value = ""; };
$("#searchBtn").onclick = openSearch;
$("#searchClose").onclick = closeSearch;
window.openSearch = openSearch;
// Theme and language: set from Me › Settings (shell.js).
const applyTheme = (t) => {
  document.documentElement.dataset.theme = t; store.set("theme", t);
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === "dark" ? "#0b1120" : "#ffffff";
};
applyTheme(store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
const drawLang = () => { document.documentElement.lang = getLang() === "fil" ? "fil" : "en"; };
const setLang = (l) => { store.set("lang", l === "fil" ? "fil" : "en"); drawLang(); route(); };
window.applyTheme = applyTheme; window.setLang = setLang;
drawLang();

window.addEventListener("hashchange", route);
// Wait for every script (extras.js adds pages and features) before the first draw.
document.addEventListener("DOMContentLoaded", route);

// ---------- Web app (PWA): offline, install, updates ----------
function toast(html, ms = 5000) {
  const el = $("#toast");
  el.innerHTML = html; el.hidden = false;
  clearTimeout(toast.timer);
  if (ms) toast.timer = setTimeout(() => (el.hidden = true), ms);
  return el;
}

// Online / offline badge
const drawNet = () => { $("#netStatus").hidden = navigator.onLine; };
window.addEventListener("online", () => { drawNet(); toast(t("✔ Back online", "✔ May internet na ulit"), 2500); });
window.addEventListener("offline", () => { drawNet(); toast(t("You're offline — CivilHub still works.", "Offline ka — gumagana pa rin ang CivilHub."), 3500); });
drawNet();

// Install button (Android / desktop Chrome & Edge)
let installEvent = null;
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
// Header install button: on phones it is always shown (until installed) as "Add to Home";
// on laptops only when the browser offers its install prompt.
const phoneMQ = matchMedia("(max-width: 860px)");
let a2hsDone = false;
// Inside the Android APK (a WebView) the app is already installed, so the button stays hidden there.
const inWebView = /; wv\)/.test(navigator.userAgent);
const syncInstallBtn = () => { const b = $("#installBtn"); if (b) b.hidden = inWebView || a2hsDone || isStandalone() || !(installEvent || phoneMQ.matches); };
window.syncInstallBtn = syncInstallBtn;
phoneMQ.addEventListener ? phoneMQ.addEventListener("change", syncInstallBtn) : phoneMQ.addListener(syncInstallBtn);
syncInstallBtn();
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; syncInstallBtn(); });

function a2hsSteps() {
  const ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const opera = /OPR\/|OPX\/|OPT\/|Opera/.test(ua), samsung = /SamsungBrowser/.test(ua), firefox = /Firefox|FxiOS/.test(ua);
  const inApp = /FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\//.test(ua);
  if (inApp) return [t("You are inside Facebook / Messenger. Tap <b>⋯</b> → <b>Open in browser</b> first.", "Nasa loob ka ng Facebook / Messenger. Pindutin ang <b>⋯</b> → <b>Open in browser</b> muna."),
    t("Then tap <b>📲 Add to Home</b> again.", "Tapos pindutin ulit ang <b>📲 Add to Home</b>.")];
  if (ios) return [t("Tap the <b>Share</b> button (□↑) at the bottom of Safari.", "Pindutin ang <b>Share</b> (□↑) sa ibaba ng Safari."),
    t("Scroll down and tap <b>Add to Home Screen</b> → <b>Add</b>.", "Mag-scroll pababa at pindutin ang <b>Add to Home Screen</b> → <b>Add</b>."),
    t("Use Safari — other iPhone browsers may not show this option.", "Gamitin ang Safari — baka wala ang option na ito sa ibang browser sa iPhone.")];
  if (opera) return [t("Tap the Opera <b>menu</b> (GX / ☰ at the bottom, or ⋮ at the top).", "Pindutin ang <b>menu</b> ng Opera (GX / ☰ sa ibaba, o ⋮ sa itaas)."),
    t("Tap <b>Add to…</b> → <b>Home screen</b> (or <b>Add to Home screen</b>) → <b>Add</b>.", "Pindutin ang <b>Add to…</b> → <b>Home screen</b> (o <b>Add to Home screen</b>) → <b>Add</b>."),
    t("Not there? Open this page in <b>Chrome</b> and tap <b>📲 Add to Home</b>.", "Wala? Buksan ang page na ito sa <b>Chrome</b> at pindutin ang <b>📲 Add to Home</b>.")];
  if (samsung) return [t("Tap the <b>☰</b> menu at the bottom right.", "Pindutin ang <b>☰</b> menu sa kanang ibaba."),
    t("Tap <b>Add page to</b> → <b>Home screen</b> → <b>Add</b>.", "Pindutin ang <b>Add page to</b> → <b>Home screen</b> → <b>Add</b>.")];
  if (firefox) return [t("Tap the <b>⋮</b> menu.", "Pindutin ang <b>⋮</b> menu."), t("Tap <b>Install</b> or <b>Add to Home screen</b>.", "Pindutin ang <b>Install</b> o <b>Add to Home screen</b>.")];
  return [t("Tap the <b>⋮</b> menu at the top right of Chrome.", "Pindutin ang <b>⋮</b> menu sa kanang itaas ng Chrome."),
    t("Tap <b>Add to Home screen</b> or <b>Install app</b> → <b>Install</b>.", "Pindutin ang <b>Add to Home screen</b> o <b>Install app</b> → <b>Install</b>.")];
}
function showA2hsSheet() {
  const old = $("#a2hsSheet"); if (old) old.remove();
  const el = document.createElement("div");
  el.id = "a2hsSheet"; el.className = "a2hs-sheet";
  el.innerHTML = `<div class="a2hs-card" role="dialog" aria-label="Add to Home screen">
    <h3>📲 ${t("Add CivilHub to your Home screen", "I-add ang CivilHub sa Home screen")}</h3>
    <ol>${a2hsSteps().map((s) => `<li>${s}</li>`).join("")}</ol>
    <p class="meta">${t("Then open CivilHub from its icon. It works offline.", "Tapos buksan ang CivilHub sa icon nito. Gumagana ito kahit offline.")}</p>
    <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn" id="a2hsOk">${t("OK", "Sige")}</button>
      <a class="btn ghost" href="#install" id="a2hsMore">${t("Full guide", "Buong gabay")}</a></p></div>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  el.onclick = (e) => { if (e.target === el) close(); };
  $("#a2hsOk").onclick = close; $("#a2hsMore").onclick = close;
}
// The button is drawn on Me › Settings, so its click is handled here for whenever it exists.
document.addEventListener("click", (e) => { if (e.target.closest("#installBtn")) doInstall(); });
async function doInstall() {
  if (installEvent) {
    installEvent.prompt();
    await installEvent.userChoice;
    installEvent = null; syncInstallBtn();
    return;
  }
  // No install prompt in this browser. On Android, jump straight to Chrome, which installs with one tap.
  const ua = navigator.userAgent, android = /android/i.test(ua), chrome = /Chrome\//.test(ua) && !/OPR\/|OPX\/|OPT\/|SamsungBrowser|EdgA|FBAN|FBAV|Instagram|; wv\)/.test(ua);
  if (android && !chrome) {
    const page = location.href.split("#")[0].replace(/^https?:\/\//, "");
    toast(t("Opening Chrome… tap “📲 Add to Home” there to install.", "Binubuksan ang Chrome… pindutin doon ang “📲 Add to Home” para ma-install."), 4000);
    location.href = "intent://" + page + "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" + encodeURIComponent(location.href) + ";end";
    return;
  }
  showA2hsSheet();   // iPhone/iPad or desktop without a prompt: Apple allows no install button, so show the 2 taps
}
window.addEventListener("appinstalled", () => { a2hsDone = true; syncInstallBtn(); toast(t("✔ CivilHub installed! Open it from your home screen.", "✔ Na-install na ang CivilHub! Buksan sa home screen."), 4000); });

// App status in the menu (incl. iPhone instructions — iOS has no install button)
function drawAppInfo(ready) {
  if (ready != null) drawAppInfo.ready = ready;
  ready = !!drawAppInfo.ready;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), box = $("#appInfo");
  if (!box) return;
  box.innerHTML = `
    <b>${isStandalone() || inWebView ? t("Running as an app", "Naka-install bilang app") : t("Web app", "Web app")}</b><br>
    ${ready ? t("✔ Ready to use offline", "✔ Pwede nang gamitin offline") : t("Preparing offline mode…", "Inihahanda ang offline mode…")}
    ${!isStandalone() && ios ? `<br>${t("iPhone: tap Share → “Add to Home Screen”.", "iPhone: pindutin ang Share → “Add to Home Screen”.")}` : ""}`;
}
drawAppInfo(false);

// Repair: remove the offline copy of the app and download it fresh. Saved notes, grades and questions are kept
// (they are in localStorage, not in the offline cache).
window.repairApp = async () => {
  try {
    if ("serviceWorker" in navigator) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
    if (window.caches) for (const k of await caches.keys()) await caches.delete(k);
  } catch {}
  location.replace(location.pathname + "?fresh=" + Date.now());
};

if (location.hostname === "app.civilhub.local") {
  drawAppInfo(true);   // Android app: files come from the APK, no offline worker needed
} else if ("serviceWorker" in navigator) {
  // ---- Updates: a new version downloads in the background, then a popup asks the user ----
  let waitingWorker = null, reloading = false;
  const showUpdatePopup = (worker) => {
    waitingWorker = worker;
    if ($("#updPop")) return;
    const pop = document.createElement("div");
    pop.id = "updPop"; pop.className = "upd-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-live", "polite");
    pop.innerHTML = `<div class="upd-card">
      <div class="upd-icon">⬆️</div>
      <div class="upd-text"><b>${t("A new update for CivilHub is ready", "May bagong update ang CivilHub")}</b>
        <span>${t("New content and fixes. Your notes, grades and saved pages stay safe.", "Bagong laman at mga ayos. Ligtas pa rin ang notes, grades at saved pages mo.")}</span></div>
      <div class="upd-actions"><button class="btn" id="updNow">${t("Update now", "I-update ngayon")}</button>
        <button class="btn ghost" id="updLater">${t("Later", "Mamaya")}</button></div></div>`;
    document.body.appendChild(pop);
    $("#updNow").onclick = () => {
      $("#updNow").disabled = true; $("#updNow").textContent = t("Updating…", "Ina-update…");
      if (typeof PAPER !== "undefined" && PAPER.dirty) window.snapPaper?.("update");   // keep unsaved paper in My Notes › History
      waitingWorker && waitingWorker.postMessage("skipWaiting");
    };
    $("#updLater").onclick = () => pop.remove();   // asks again next time the app opens or comes back
  };

  navigator.serviceWorker.register("sw.js").then((reg) => {
    navigator.serviceWorker.ready.then(() => drawAppInfo(true));
    // A version downloaded earlier is still waiting (the user tapped "Later" or closed the app):
    // apply it now, while the app has just opened and nothing is being edited. Only once per session, to avoid loops.
    if (reg.waiting && navigator.serviceWorker.controller) {
      if (!sessionStorage.getItem("civilhub:autoUpd")) { sessionStorage.setItem("civilhub:autoUpd", "1"); reg.waiting.postMessage("skipWaiting"); }
      else showUpdatePopup(reg.waiting);
    }
    reg.addEventListener("updatefound", () => {
      const nw = reg.installing;
      nw.addEventListener("statechange", () => {
        if (nw.state === "installed" && navigator.serviceWorker.controller) showUpdatePopup(nw);
      });
    });
    // Look for a new version when the app opens, when it comes back to the screen, and every 30 minutes.
    const check = () => {
      if (!navigator.onLine) return;
      reg.update().catch(() => {});
      if (reg.waiting && navigator.serviceWorker.controller) showUpdatePopup(reg.waiting);
    };
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
    setInterval(check, 30 * 60 * 1000);
  }).catch(() => drawAppInfo(false));

  // The user tapped "Update now": the new version took over, so reload into it.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloading) return;
    reloading = true;
    sessionStorage.setItem("civilhub:justUpdated", "1");
    location.reload();
  });
  if (sessionStorage.getItem("civilhub:justUpdated")) {
    sessionStorage.removeItem("civilhub:justUpdated");
    setTimeout(() => toast(t("✔ CivilHub updated to the latest version.", "✔ Na-update na ang CivilHub sa pinakabagong version."), 3500), 400);
  }
}
// Ask the browser to keep saved notes even when the phone is low on space.
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
// Android app: the screen started fine, so keep this downloaded version.
window.CivilHubNative?.ready?.();
