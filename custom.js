// CivilHub — custom question set builder, shared by the Board Exam Quiz (#quiz) and the Mock Board Exam (#mock).
// The student ticks subjects and, inside each, the topics to include. The choice is saved as
// store "customSel" = { subjectId: null (all topics) | [topic, ...] }.
// Loaded after extras.js (uses SUBJECTS, GROUPS, QUIZ, EXAMS, store, t, esc, $, $$).

(function () {
  const KEY = "customSel";
  let sel = store.get(KEY, {});
  if (!sel || typeof sel !== "object") sel = {};

  // Question counts per subject and per topic.
  const cnt = {}, total = {};
  QUIZ.forEach((q) => {
    total[q.s] = (total[q.s] || 0) + 1;
    if (q.t) { cnt[q.s] = cnt[q.s] || {}; cnt[q.s][q.t] = (cnt[q.s][q.t] || 0) + 1; }
  });
  const subs = () => SUBJECTS.filter((s) => total[s.id]);
  const topicsOf = (s) => s.topics.filter((tp) => cnt[s.id] && cnt[s.id][tp]);
  const save = () => { Object.keys(sel).forEach((id) => { if (!total[id]) delete sel[id]; }); store.set(KEY, sel); };

  const countFor = (id) => {
    const v = sel[id];
    if (v === undefined) return 0;
    if (v === null) return total[id] || 0;
    return v.reduce((n, tp) => n + ((cnt[id] && cnt[id][tp]) || 0), 0);
  };

  const refreshers = {};
  window.customGet = () => JSON.parse(JSON.stringify(sel));
  window.customSet = (obj) => { sel = obj && typeof obj === "object" ? obj : {}; save(); Object.values(refreshers).forEach((f) => f()); };

  window.customPool = () => QUIZ.map((q, i) => i).filter((i) => {
    const q = QUIZ[i], v = sel[q.s];
    return v === null || (Array.isArray(v) && q.t && v.includes(q.t));
  });
  window.customLabel = () => {
    const ids = Object.keys(sel).filter((id) => countFor(id));
    const names = ids.map((id) => {
      const s = SUBJECTS.find((x) => x.id === id), v = sel[id];
      return v === null ? s.name : `${s.name} (${v.length} ${t(v.length > 1 ? "topics" : "topic", "topic")})`;
    });
    return names.length > 3 ? `${names.slice(0, 3).join(", ")} +${names.length - 3}` : names.join(", ");
  };

  const topicRows = (s) => {
    const v = sel[s.id], list = topicsOf(s);
    if (!list.length) return "";
    const untagged = (total[s.id] || 0) - list.reduce((n, tp) => n + cnt[s.id][tp], 0);
    return `<div class="cx-topics">
      <label class="cx-all"><input type="checkbox" data-allt="${s.id}" ${v === null ? "checked" : ""}> <b>${t("All topics", "Lahat ng topic")}</b> <span class="meta">${total[s.id]}${untagged > 0 ? ` · ${t("includes", "kasama ang")} ${untagged} ${t("mixed questions", "halo-halong tanong")}` : ""}</span></label>
      ${list.map((tp) => `<label><input type="checkbox" data-top="${s.id}" value="${esc(tp)}" ${v === null || (v && v.includes(tp)) ? "checked" : ""}> <span class="cx-t">${esc(tp)}</span> <span class="meta">${cnt[s.id][tp]}</span></label>`).join("")}
    </div>`;
  };
  const subjRow = (s) => {
    const on = sel[s.id] !== undefined;
    return `<div class="cx-subj${on ? " on" : ""}" data-row="${s.id}">
      <label class="cx-head"><input type="checkbox" data-sub="${s.id}" ${on ? "checked" : ""}> <span>${s.icon || ""} ${esc(s.name)}</span>
        <span class="meta" data-cnt="${s.id}">${on ? countFor(s.id) + " / " : ""}${total[s.id]}</span></label>
      ${on ? topicRows(s) : ""}</div>`;
  };

  const listHTML = () => {
    const groups = GROUPS.map((g) => ({ g, list: subs().filter((s) => s.group === g.id) })).filter((x) => x.list.length);
    const loose = subs().filter((s) => !GROUPS.some((g) => g.id === s.group));
    return groups.map(({ g, list }) => `<div class="cx-group" data-grp><div class="cx-gname">${esc(g.name)}</div>${list.map(subjRow).join("")}</div>`).join("")
      + (loose.length ? `<div class="cx-group" data-grp><div class="cx-gname">${t("Other", "Iba pa")}</div>${loose.map(subjRow).join("")}</div>` : "");
  };

  window.customBuilderHTML = (p) => {
    const parts = (typeof EXAMS !== "undefined" && EXAMS[0] ? EXAMS[0].parts : []);
    return `<div class="cx card" id="${p}Cx">
      <h3>⚙ ${t("Choose what the exam covers", "Piliin ang sakop ng exam")}</h3>
      <p class="meta">${t("Tick the subjects, then untick any topics you don't want. Your choice is saved.", "I-check ang subjects, tapos i-uncheck ang topics na ayaw mong isama. Naka-save ang pinili mo.")}</p>
      <div class="cx-tools">
        <input type="search" class="cx-find" id="${p}CxFind" placeholder="${t("Find a subject…", "Hanapin ang subject…")}">
        <button type="button" class="btn ghost" data-cx="clear">${t("Clear", "I-clear")}</button>
        ${parts.map((pt, i) => `<button type="button" class="btn ghost" data-cx="part${i}" title="${esc(pt.name)}">${t("Board Part", "Board Part")} ${i + 1}</button>`).join("")}
      </div>
      <div class="cx-list" id="${p}CxList">${listHTML()}</div>
      <div class="cx-sum" id="${p}CxSum"></div>
    </div>`;
  };

  window.initCustomBuilder = (p, onChange) => {
    const box = $("#" + p + "Cx"); if (!box) return;
    const list = $("#" + p + "CxList"), sum = $("#" + p + "CxSum");
    const summary = () => {
      const n = customPool().length, k = Object.keys(sel).filter((id) => countFor(id)).length;
      sum.innerHTML = n ? `✅ <b>${k}</b> ${t(k > 1 ? "subjects" : "subject", "subject")} · <b>${n}</b> ${t("questions available", "tanong na pwedeng lumabas")}`
        : `<span class="adm-warn">${t("Tick at least one subject.", "Mag-check ng kahit isang subject.")}</span>`;
      if (onChange) onChange(n);
    };
    const redraw = (id) => {
      const s = SUBJECTS.find((x) => x.id === id), row = $(`[data-row="${id}"]`, list);
      if (s && row) row.outerHTML = subjRow(s);
    };
    list.addEventListener("change", (e) => {
      const el = e.target;
      if (el.dataset.sub) { const id = el.dataset.sub; if (el.checked) sel[id] = null; else delete sel[id]; save(); redraw(id); }
      else if (el.dataset.allt) { const id = el.dataset.allt; sel[id] = el.checked ? null : []; save(); redraw(id); }
      else if (el.dataset.top) {
        const id = el.dataset.top, s = SUBJECTS.find((x) => x.id === id), all = topicsOf(s);
        let v = sel[id] === null ? all.slice() : (sel[id] || []).slice();
        if (el.checked) { if (!v.includes(el.value)) v.push(el.value); } else v = v.filter((x) => x !== el.value);
        sel[id] = v.length === all.length ? null : v; save(); redraw(id);
      }
      summary();
    });
    $$("[data-cx]", box).forEach((b) => b.onclick = () => {
      const a = b.dataset.cx;
      if (a === "clear") sel = {};
      else if (a.startsWith("part")) { sel = {}; (EXAMS[0].parts[+a.slice(4)].subjects || []).forEach((id) => { if (total[id]) sel[id] = null; }); }
      save();
      list.innerHTML = listHTML(); $("#" + p + "CxFind").value = "";
      summary();
    });
    $("#" + p + "CxFind").oninput = (e) => {
      const q = e.target.value.toLowerCase();
      $$(".cx-subj", list).forEach((r) => { r.hidden = q && !r.textContent.toLowerCase().includes(q); });
      $$("[data-grp]", list).forEach((g) => { g.hidden = !$$(".cx-subj", g).some((r) => !r.hidden); });
    };
    refreshers[p] = () => { if (!document.body.contains(list)) { delete refreshers[p]; return; } list.innerHTML = listHTML(); summary(); };
    summary();
  };
})();
