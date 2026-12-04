/*! CivilHub — Copyright (c) 2026 Gerald Udtuhan. All Rights Reserved. See LICENSE. */
// Topic lessons: every topic in a subject opens its own lesson page (#lesson/<subjectId>~<topicIndex>).
// Lesson text lives in lessons-*.js as LESSONS[subjectId][topicName] = [overview, [key points], [TeX formulas], board tip].
// Book and website links are shown under "Resources" only.
// Loaded after grades.js (uses views, EXTRA_INIT, topicList, SUBJECTS, subjById, BOOKS, RESOURCES, done, store, esc, t, $, bookTable).
(function () {
  window.LESSONS = window.LESSONS || {};

  // Find a topic's lesson. Topics can move between subjects (split.js moves highway topics
  // out of "transpo"), so fall back to any subject that has a lesson with the same topic name.
  function lessonFor(sid, name) {
    const own = LESSONS[sid] && LESSONS[sid][name];
    if (own) return own;
    for (const k in LESSONS) if (LESSONS[k][name]) return LESSONS[k][name];
    return null;
  }
  window.lessonFor = lessonFor;

  // Topic names in lists now open the lesson; the checkbox still marks the topic done.
  const _topicList = topicList;
  topicList = function (s) {
    return _topicList(s).replace(/<label for="t-([\w-]+?)-(\d+)">([\s\S]*?)<\/label>/g, (m, sid, i, txt) =>
      `<a class="tlink" href="#lesson/${sid}~${i}" title="${t("Open lesson", "Buksan ang lesson")}">${txt}</a>`)
      .replace(/<input type="checkbox" id="t-/g, `<input type="checkbox" aria-label="${t("Mark as done", "Markahan bilang tapos")}" id="t-`);
  };

  const resourcesHTML = (sid) => {
    const books = BOOKS.filter((b) => b.subject === sid);
    return `<h2>📚 ${t("Resources", "Resources")}</h2>
      <p class="meta" style="margin-bottom:10px">${t("Books and websites for further reading. The lesson above is CivilHub's own summary.", "Mga libro at website para sa dagdag na pagbasa. Ang lesson sa itaas ay sariling buod ng CivilHub.")}</p>
      ${books.length ? bookTable(books, false) : ""}
      <div class="grid" style="margin-top:12px">${RESOURCES.slice(0, 4).map((r) => `
        <a class="card" href="${r.url}" target="_blank" rel="noopener"><h3>${esc(r.name)} ↗</h3><p>${esc(r.desc)}</p></a>`).join("")}
      </div>
      <p style="margin-top:10px"><a href="#books">${t("All books & resources →", "Lahat ng libro at resources →")}</a></p>`;
  };
  window.lessonResourcesHTML = resourcesHTML;

  views.lesson = () => `<div id="lessonBox"></div>`;

  EXTRA_INIT.lesson = (arg) => {
    const box = $("#lessonBox");
    const [sid, ix] = String(arg || "").split("~");
    const s = subjById[sid], i = +ix;
    if (!s || !(i >= 0 && i < s.topics.length)) { box.innerHTML = views.notFound(); return; }
    const name = s.topics[i], L = lessonFor(sid, name), k = `${sid}|${name}`;
    const prev = i > 0 ? `<a class="btn ghost" href="#lesson/${sid}~${i - 1}">← ${esc(s.topics[i - 1])}</a>` : `<span></span>`;
    const next = i + 1 < s.topics.length ? `<a class="btn ghost" href="#lesson/${sid}~${i + 1}">${esc(s.topics[i + 1])} →</a>`
      : `<a class="btn ghost" href="#gquiz/${sid}">🎓 ${t("Take subject exam", "Kumuha ng subject exam")} →</a>`;
    const body = L ? `
      <div class="card lesson-sec"><h3>📖 ${t("Overview", "Overview")}</h3><p>${esc(L[0])}</p></div>
      ${L[1] && L[1].length ? `<div class="card lesson-sec"><h3>🔑 ${t("Key points", "Mahahalagang punto")}</h3><ul class="notes">${L[1].map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>` : ""}
      ${L[2] && L[2].length ? `<div class="card lesson-sec"><h3>📐 ${t("Key formulas", "Mga formula")}</h3>${L[2].map((tex) => `<div class="tex" data-tex="${esc(tex)}"></div>`).join("")}</div>` : ""}
      ${L[3] ? `<div class="card lesson-sec lesson-tip"><h3>💡 ${t("Board-exam tip", "Tip sa board exam")}</h3><p>${esc(L[3])}</p></div>` : ""}`
      : `<div class="card"><p class="empty">${t("Lesson coming soon. Use the key notes and formulas on the subject page for now.", "Malapit na ang lesson. Gamitin muna ang key notes at formulas sa subject page.")}</p></div>`;
    box.innerHTML = `
      <a class="back" href="#subject/${sid}">← ${esc(s.name)}</a>
      <div class="meta" style="margin-bottom:4px">${t("Topic", "Topic")} ${i + 1} ${t("of", "sa")} ${s.topics.length} · ${esc(s.name)}</div>
      <h1>${esc(name)}</h1>
      <div class="lesson-actions">
        <label class="chip"><input type="checkbox" id="lessonDone" ${done[k] ? "checked" : ""}> ${t("Mark as done", "Tapos na")}</label>
        <a class="chip" href="#gquiz/${sid}~${i}">📝 ${t("Topic quiz", "Topic quiz")}</a>
      </div>
      ${body}
      <div class="lesson-nav">${prev}${next}</div>
      ${resourcesHTML(sid)}`;
    $("#lessonDone").onchange = (e) => {
      if (e.target.checked) done[k] = true; else delete done[k];
      store.set("done", done);
    };
  };

  // Subject page: the book list is shown as "Resources".
  const _subject = views.subject;
  views.subject = (id) => _subject(id).replace("<h2>Recommended references</h2>", `<h2>📚 ${t("Resources", "Resources")}</h2>`);
})();
