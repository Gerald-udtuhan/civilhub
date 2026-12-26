// CivilHub — My Notes tabs + automatic history.
// Every change is kept, even if you never press Save:
//  • notesHist  — versions of the My Notes text (a new version every few minutes of writing,
//                 and right away before a big deletion), newest first, max NOTE_MAX.
//  • paperAuto  — automatic copies of the Calculator & Paper page whenever it has unsaved work
//                 (every minute, when you leave the page, close the app, start a new page,
//                 open another page or clear it), newest first, max PAPER_MAX.
// Loaded after grades.js (uses app.js, calc.js and extras.js globals).
(function () {
  const NOTE_MAX = 60, PAPER_MAX = 12, NEW_VERSION_MS = 3 * 60 * 1000;

  // Save a list; if the browser storage is full, drop the oldest entries until it fits.
  function saveList(key, list) {
    while (true) {
      try { store.set(key, list); return true; } catch {
        if (list.length <= 1) return false;
        list.pop();
      }
    }
  }

  // ---------- notes text versions ----------
  function snapNotes(text, force) {
    text = text ?? store.get("notes", "");
    const hist = store.get("notesHist", []);
    const last = hist[0];
    if (last && last.text === text) return;
    if (!text.trim() && !last) return;
    const now = Date.now();
    const bigDelete = last && text.length < last.text.length - 30;   // keep the old text safe
    if (last && !force && !bigDelete && now - last.start < NEW_VERSION_MS) {
      last.text = text; last.at = now;                                // same writing session
    } else {
      hist.unshift({ start: now, at: now, text });
    }
    saveList("notesHist", hist.slice(0, NOTE_MAX));
  }

  // ---------- paper auto-copies ----------
  function snapPaper(reason) {
    const blocks = (store.get("paper", { blocks: [] }) || {}).blocks || [];
    const ink = store.get("paperInk", "");
    if (!blocks.some((b) => b.text.trim()) && !ink) return;
    const list = store.get("paperAuto", []);
    const sig = JSON.stringify(blocks) + ink.length + ink.slice(-64);
    if (list[0] && list[0].sig === sig) return;
    const pid = store.get("paperPageId", null);
    const page = (store.get("pages", []) || []).find((p) => p.id === pid);
    list.unshift({ id: "a" + Date.now(), at: Date.now(), reason, pageId: pid, title: page ? page.title : "", blocks, ink, sig });
    saveList("paperAuto", list.slice(0, PAPER_MAX));
  }
  window.snapPaper = snapPaper;

  const paperDirty = () => typeof PAPER !== "undefined" && PAPER.dirty;

  // Leaving the paper page with unsaved work → keep a copy.
  let lastHash = location.hash;
  window.addEventListener("hashchange", () => {
    if (lastHash.startsWith("#scratch") && paperDirty()) snapPaper("leave");
    if (lastHash.startsWith("#mynotes")) snapNotes(null, false);
    lastHash = location.hash;
  });
  // Closing the tab / app, or switching away on a phone.
  const onHide = () => {
    if (location.hash.startsWith("#scratch") && paperDirty()) snapPaper("close");
    if (location.hash.startsWith("#mynotes")) { const a = $("#notesArea"); if (a) { store.set("notes", a.value); snapNotes(a.value, false); } }
  };
  window.addEventListener("pagehide", onHide);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") onHide(); });
  // Every minute while there is unsaved work on the paper.
  setInterval(() => { if (location.hash.startsWith("#scratch") && paperDirty()) snapPaper("auto"); }, 60000);

  // ---------- view ----------
  const fmt = (ms) => new Date(ms).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const preview = (s, n = 110) => (s.replace(/\s+/g, " ").trim() || t("(empty)", "(walang laman)")).slice(0, n);
  const REASON = {
    auto: ["auto-saved", "auto-save"], leave: ["left the page", "umalis sa page"], close: ["app closed", "sinara ang app"],
    new: ["before new page", "bago mag-new page"], open: ["before opening another page", "bago magbukas ng ibang page"],
    clear: ["before clearing", "bago i-clear"], restore: ["before restore", "bago i-restore"],
  };

  function historyHTML() {
    const nh = store.get("notesHist", []), pa = store.get("paperAuto", []);
    return `
      <p class="lead">${t("Everything you write is kept here automatically — even if you forgot to press Save.",
        "Lahat ng isinulat mo ay kusang nakatago dito — kahit nakalimutan mong pindutin ang Save.")}</p>
      <h3>🗒 ${t("My Notes versions", "Mga bersyon ng My Notes")} (${nh.length})</h3>
      ${nh.length ? `<div class="hist-list">${nh.map((v, i) => `
        <div class="hist-item">
          <div class="hist-main" data-nview="${i}">
            <div class="hist-title">${fmt(v.at)}${i === 0 ? ` <span class="pill">${t("latest", "pinakabago")}</span>` : ""}</div>
            <div class="hist-prev">${esc(preview(v.text))}</div>
            <div class="meta">${v.text.length} ${t("characters", "characters")}</div>
          </div>
          <div class="hist-actions">
            <button class="tool" data-nview="${i}">👁 ${t("View", "Tingnan")}</button>
            <button class="tool" data-nrestore="${i}">↩ ${t("Restore", "Ibalik")}</button>
          </div>
        </div>`).join("")}</div>` : `<p class="empty">${t("No versions yet. Start writing in the Notes tab.", "Wala pang bersyon. Magsulat sa Notes tab.")}</p>`}
      <div id="nviewBox"></div>

      <h3 style="margin-top:20px">🧮 ${t("Calculator & Paper — unsaved work", "Calculator & Paper — hindi na-save")} (${pa.length})</h3>
      ${pa.length ? `<div class="hist-list">${pa.map((d) => `
        <div class="hist-item">
          <div class="hist-main" data-popen="${d.id}">
            <div class="hist-title">${fmt(d.at)} · <span class="meta">${t(...(REASON[d.reason] || REASON.auto))}</span>${d.title ? ` · ${esc(d.title)}` : ""}</div>
            <div class="hist-prev">${esc(preview(d.blocks.map((b) => b.text).join(" "), 90)) || ""}${d.ink ? " ✍" : ""}</div>
          </div>
          <div class="hist-actions">
            <button class="tool" data-popen="${d.id}">📂 ${t("Open on paper", "Buksan sa papel")}</button>
            <button class="tool danger-ghost" data-pdel="${d.id}">🗑</button>
          </div>
        </div>`).join("")}</div>` : `<p class="empty">${t("Nothing here yet. Unsaved work on the paper is copied here automatically.", "Wala pa. Kusang kinokopya dito ang hindi na-save sa papel.")}</p>`}
      ${nh.length || pa.length ? `<p style="margin-top:16px"><button class="tool danger" id="histClear">🗑 ${t("Clear history", "Burahin ang history")}</button></p>` : ""}`;
  }

  function updateHistCount() {
    const b = $('[data-ntab="history"]'); if (!b) return;
    b.textContent = `🕘 ${t("History", "History")} (${store.get("notesHist", []).length + store.get("paperAuto", []).length})`;
  }

  function drawHistory() {
    updateHistCount();
    const box = $("#nhBox"); if (!box) return;
    box.innerHTML = historyHTML();
    $$("[data-nview]", box).forEach((b) => b.onclick = () => {
      const v = store.get("notesHist", [])[+b.dataset.nview]; if (!v) return;
      $("#nviewBox").innerHTML = `<div class="card"><div class="meta">${fmt(v.at)}</div><pre class="nview">${esc(v.text)}</pre>
        <button class="btn" data-nrestore="${b.dataset.nview}">↩ ${t("Restore this version", "Ibalik ang bersyong ito")}</button></div>`;
      $("[data-nrestore]", $("#nviewBox")).onclick = () => restoreNotes(+b.dataset.nview);
      $("#nviewBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    $$("[data-nrestore]", box).forEach((b) => b.onclick = () => restoreNotes(+b.dataset.nrestore));
    $$("[data-popen]", box).forEach((b) => b.onclick = () => openDraft(b.dataset.popen));
    $$("[data-pdel]", box).forEach((b) => b.onclick = () => {
      saveList("paperAuto", store.get("paperAuto", []).filter((d) => d.id !== b.dataset.pdel)); drawHistory();
    });
    const c = $("#histClear", box);
    if (c) c.onclick = () => {
      if (!confirm(t("Delete all history? Your current notes and saved pages stay.", "Burahin lahat ng history? Mananatili ang current notes at saved pages mo."))) return;
      store.set("notesHist", []); store.set("paperAuto", []); drawHistory();
    };
  }

  function restoreNotes(i) {
    const v = store.get("notesHist", [])[i]; if (!v) return;
    if (!confirm(t(`Restore the notes from ${fmt(v.at)}? Your current text is kept in history.`, `Ibalik ang notes mula ${fmt(v.at)}? Mananatili sa history ang kasalukuyang text.`))) return;
    snapNotes(store.get("notes", ""), true);           // current text → history first
    store.set("notes", v.text);
    snapNotes(v.text, true);
    const a = $("#notesArea"); if (a) a.value = v.text;
    showTab("notes");
    toast(t("✔ Notes restored.", "✔ Naibalik ang notes."), 3000);
  }

  function openDraft(id) {
    const d = store.get("paperAuto", []).find((x) => x.id === id); if (!d) return;
    snapPaper("restore");                               // whatever is on the paper now stays safe
    store.set("paper", { blocks: d.blocks }); store.set("paperInk", d.ink || "");
    store.set("paperPageId", null);                     // opens as a new, unsaved page
    location.hash = "#scratch";
  }

  const TABS = [["notes", "📝", "Notes", "Notes"], ["history", "🕘", "History", "History"], ["pages", "📂", "Saved pages", "Saved pages"]];
  function showTab(name) {
    store.set("notesTab", name);
    $$(".ntab").forEach((b) => b.classList.toggle("on", b.dataset.ntab === name));
    $$(".npanel").forEach((p) => p.classList.toggle("hidden", p.dataset.npanel !== name));
    if (name === "history") { const a = $("#notesArea"); if (a) snapNotes(a.value, false); drawHistory(); }
  }

  views.mynotes = () => {
    const pages = (store.get("pages", []) || []).length, nh = store.get("notesHist", []).length + store.get("paperAuto", []).length;
    const count = { notes: "", history: ` (${nh})`, pages: ` (${pages})` };
    return `<h1>My Notes</h1>
      ${backupCardHTML()}
      <div class="ntabs">${TABS.map(([k, ic, en, fil]) => `<button class="ntab" data-ntab="${k}">${ic} ${t(en, fil)}${count[k]}</button>`).join("")}</div>
      <div class="npanel" data-npanel="notes">
        <p class="lead">${t("Your own scratchpad — saved automatically on this device. Older versions are in the History tab.", "Sarili mong scratchpad — kusang naka-save sa device na ito. Nasa History tab ang mga lumang bersyon.")}</p>
        <textarea id="notesArea" placeholder="${t("Write your reviewer notes, mnemonics, solutions…", "Isulat ang reviewer notes, mnemonics, solutions…")}">${esc(store.get("notes", ""))}</textarea>
        <p class="meta" id="notesSaved"></p>
      </div>
      <div class="npanel hidden" data-npanel="history"><div id="nhBox"></div></div>
      <div class="npanel hidden" data-npanel="pages">
        <p class="lead">${t("Pages you saved on Calculator & Paper. Click any page to open it again.", "Mga page na sinave mo sa Calculator & Paper. I-click para buksan ulit.")}</p>
        <div id="notesHistory">${historyListHTML()}</div>
      </div>`;
  };

  // ---------- housekeeping: remove saved data the app no longer shows ----------
  // Runs once per app start. Never touches notes, saved pages or history.
  // Every key the app saves must be listed here, or it is deleted on the next start.
  (function cleanStorage() {
    const KNOWN = new Set(["cards", "done", "examDate", "hwsplit", "customSel", "pxCfg", "lang", "lastBackup", "mockRun", "mocks", "mylesson", "myqa", "notes", "notesHist", "notesTab", "pages",
      "paper", "paperAuto", "paperInk", "paperPageId", "qbest", "sgrade", "stars", "tgrade", "theme", "lastLesson", "studyDays", "textSize"]);
    try {
      Object.keys(localStorage).filter((k) => k.startsWith("civilhub:") && !KNOWN.has(k.slice(9))).forEach((k) => localStorage.removeItem(k));
      const topicKeys = new Set(SUBJECTS.flatMap((s) => s.topics.map((tp) => `${s.id}|${tp}`)));
      const ids = new Set(SUBJECTS.map((s) => s.id));
      const prune = (key, keep) => {
        const obj = store.get(key, null); if (!obj || typeof obj !== "object") return;
        let changed = false;
        Object.keys(obj).forEach((k) => { if (!keep(k)) { delete obj[k]; changed = true; } });
        if (changed) store.set(key, obj);
        return changed;
      };
      if (prune("done", (k) => topicKeys.has(k))) Object.keys(done).forEach((k) => { if (!topicKeys.has(k)) delete done[k]; });
      prune("tgrade", (k) => topicKeys.has(k));
      prune("sgrade", (k) => ids.has(k));
      prune("qbest", (k) => ids.has(k));
      const run = store.get("mockRun", null);
      if (run && run.done && run.end && Date.now() - (run.end || 0) > 30 * 864e5) store.set("mockRun", null);   // finished mock older than 30 days
    } catch { /* storage unavailable */ }
  })();

  const prevInit = EXTRA_INIT.mynotes;
  EXTRA_INIT.mynotes = (arg) => {
    if (prevInit) prevInit(arg);
    $$(".ntab").forEach((b) => b.onclick = () => showTab(b.dataset.ntab));
    showTab(store.get("notesTab", "notes"));
    setTimeout(updateHistCount, 0);   // after the leave-page copy is made
    let tm;
    $("#notesArea").addEventListener("input", (e) => { clearTimeout(tm); tm = setTimeout(() => { snapNotes(e.target.value, false); updateHistCount(); }, 1500); });
  };
})();
