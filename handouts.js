/*! CivilHub — Copyright (c) 2026 Gerald Udtuhan. All Rights Reserved. See LICENSE. */
// Handout viewer (#handout/<id>) and the merged "Subjects, Notes & Resources" page.
// External links appear only in the Resources section of the Subjects page.
// Loaded after lessons.js and handouts-data.js (uses views, EXTRA_INIT, HANDOUTS, BOOKS, RESOURCES, esc, t, $, bookTable, subjectGrid).
(function () {
  const byId = Object.fromEntries(HANDOUTS.map((h) => [h.id, h]));

  // Which handouts suit each subject group (shown as internal links on subject and lesson pages).
  const FOR_GROUP = {
    basic: ["math", "physics", "chem"], engsci: ["mechanics", "chem", "physics"],
    struct: ["mechanics", "eurocodes", "phivolcs"], geo: ["mechanics", "phivolcs"],
    water: ["physics", "dpwh"], survey: ["math", "cecore"], transpo: ["dpwh", "cecore"],
    constr: ["laws", "dpwh"], env: ["chem", "laws"], prof: ["laws", "ncees"], tools: ["math", "cecore"],
  };
  const pickFor = (sid) => {
    const s = subjById[sid];
    const ids = (s && FOR_GROUP[s.group]) || [];
    return [...new Set([...ids, "prc"])].map((id) => byId[id]).filter(Boolean).slice(0, 4);
  };

  const card = (h) => `
    <a class="card handout-card" href="#handout/${h.id}">
      <div class="ho-icon">${h.icon}</div>
      <h3>${esc(h.title)}</h3><p>${esc(h.sub)}</p>
      <span class="meta">📄 ${t("Handout · printable", "Handout · puwedeng i-print")}</span>
    </a>`;

  // Internal-only box for subject and lesson pages.
  window.handoutsFor = (sid) => {
    const list = pickFor(sid);
    if (!list.length) return "";
    return `<h2>📄 ${t("Study handouts", "Study handouts")}</h2>
      <div class="grid">${list.map(card).join("")}</div>`;
  };

  const sectionHTML = (s) => `
    <section class="ho-sec">
      <h2>${esc(s.h)}</h2>
      ${s.p ? `<p>${esc(s.p)}</p>` : ""}
      ${s.ul ? `<ul>${s.ul.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${s.tex ? s.tex.map((x) => `<div class="tex" data-tex="${esc(x)}"></div>`).join("") : ""}
      ${s.tbl ? `<div class="table-wrap"><table class="ho-tbl"><thead><tr>${s.tbl[0].map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${s.tbl.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
    </section>`;

  views.handout = () => `<div id="handoutBox"></div>`;
  EXTRA_INIT.handout = (arg) => {
    const box = $("#handoutBox"), h = byId[arg];
    if (!h) { box.innerHTML = views.notFound(); return; }
    const i = HANDOUTS.indexOf(h), prev = HANDOUTS[i - 1], next = HANDOUTS[i + 1];
    box.innerHTML = `
      <div class="no-print ho-bar">
        <a class="back" href="#subjects/resources">← ${t("Resources", "Resources")}</a>
        <button class="btn" id="hoPrint">🖨 ${t("Save as PDF / Print", "I-save bilang PDF / I-print")}</button>
      </div>
      <article class="handout">
        <header class="ho-head">
          <div class="ho-brand">CivilHub · ${t("Study Handout", "Study Handout")}</div>
          <h1>${h.icon} ${esc(h.title)}</h1>
          <p class="lead">${esc(h.sub)}</p>
          <p class="meta">${t("Topics also covered by", "Mga topic na sakop din ng")}: ${h.basedOn.map(esc).join(", ")}. ${t("Written by CivilHub as a summary; not copied from these sources. Check official sources for current rules.", "Sariling buod ng CivilHub; hindi kinopya sa mga source na ito. I-check ang opisyal na source para sa kasalukuyang rules.")}</p>
        </header>
        ${h.sections.map(sectionHTML).join("")}
        <footer class="ho-foot">© CivilHub — ${t("for personal study only", "para sa personal na pag-aaral lamang")}</footer>
      </article>
      <div class="lesson-nav no-print">
        ${prev ? `<a class="btn ghost" href="#handout/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a class="btn ghost" href="#handout/${next.id}">${esc(next.title)} →</a>` : "<span></span>"}
      </div>`;
    $("#hoPrint").onclick = () => window.print();
  };

  // ---------- merged Subjects, Notes & Resources page ----------
  views.subjects = () => `<h1>${t("Subjects, Notes & Resources", "Subjects, Notes & Resources")}</h1>
    <p class="lead">${t("Pick a subject to see its topics, lessons, key notes and formulas. Handouts, books and official websites are in Resources below.",
      "Pumili ng subject para makita ang topics, lessons, key notes at formulas. Nasa Resources sa ibaba ang handouts, libro at opisyal na websites.")}</p>
    <p><a class="chip" href="#subjects/resources">📚 ${t("Jump to Resources", "Pumunta sa Resources")} ↓</a></p>
    ${subjectGrid()}
    <h2 id="resources">📚 ${t("Resources", "Resources")}</h2>
    <h3 class="res-h">📄 ${t("Study handouts", "Study handouts")} (${HANDOUTS.length})</h3>
    <p class="meta">${t("CivilHub's own review documents. Open one and tap \"Save as PDF\" to keep a copy.", "Sariling review documents ng CivilHub. Buksan at pindutin ang \"Save as PDF\" para may kopya ka.")}</p>
    <div class="grid">${HANDOUTS.map(card).join("")}</div>
    <h3 class="res-h">📖 ${t("Recommended textbooks by subject", "Mga inirerekomendang libro bawat subject")}</h3>
    <p class="meta">${t("Buy, borrow from your library, or use your school's e-library for copyrighted books.", "Bilhin, hiramin sa library, o gamitin ang e-library ng school para sa may copyright na libro.")}</p>
    ${bookTable(BOOKS, true)}
    <h3 class="res-h">🌐 ${t("Official and free websites", "Opisyal at libreng websites")}</h3>
    <div class="grid">${RESOURCES.map((r) => `
      <a class="card" href="${r.url}" target="_blank" rel="noopener"><h3>${esc(r.name)} ↗</h3><p>${esc(r.desc)}</p></a>`).join("")}
    </div>`;
  // Old #books links open the same page at Resources.
  views.books = views.subjects;
  const toRes = () => { const el = document.getElementById("resources"); if (el) el.scrollIntoView(); };
  EXTRA_INIT.subjects = (arg) => { if (arg === "resources") toRes(); };
  EXTRA_INIT.books = toRes;
})();
