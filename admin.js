// CivilHub — owner's Admin page (#admin): visit counts read from GoatCounter's public counter.
// Open it by tapping the ⌂ logo 5 times quickly. Loaded after ref.js (uses views, EXTRA_INIT, $, t, SUBJECTS).

(function () {
  const GC = "https://geveloper.goatcounter.com";
  const PERIODS = [
    ["today", "Today", "Ngayong araw"],
    ["week", "Last 7 days", "Huling 7 araw"],
    ["month", "Last 30 days", "Huling 30 araw"],
    ["all", "All time", "Lahat"],
  ];
  const PAGES = ["home", "subjects", "formulas", "scratch", "calculators", "quiz", "books", "tables", "glossary", "install", "mynotes", "myqa", "tracker"];
  // Update history, newest first. Add one entry for every published version (same number as VERSION in sw.js).
  const UPDATES = [
    ["v59", "2026-12-07", "Admin code changed.", "Napalitan ang admin code."],
    ["v58", "2026-12-05", "More reliable updates: a new version always downloads complete, and an update you skipped is applied the next time you open the app. New Repair app button (Install App page) and an automatic Repair prompt if the app does not load. Saved data is kept.", "Mas maaasahang update: laging buo ang na-download na bagong version, at kusang ina-apply ang update na nilaktawan mo sa susunod na buksan ang app. Bagong Repair app button (Install App page) at kusang Repair prompt kapag hindi nag-load ang app. Hindi nabubura ang saved data."],
    ["v57", "2026-12-05", "Every topic page now has My lesson (write your own lesson or reviewer) and My questions for that topic. After reading, tap Answer my questions to go straight to the questions, then the topic quiz. Fixed: My Q&A questions were deleted when the app restarted.", "May My lesson (sariling lesson o reviewer) at My questions na ang bawat topic page. Pagkatapos magbasa, pindutin ang Answer my questions para diretso sa mga tanong, tapos sa topic quiz. Naayos: nabubura ang mga tanong sa My Q&A kapag binuksan ulit ang app."],
    ["v56", "2026-12-05", "Search now finds text inside lessons and handouts. My Q&A checks table answers more strictly (e.g. Eurocode vs NSCP column, Class A vs Class P concrete).", "Nahahanap na ng Search ang laman ng lessons at handouts. Mas istrikto na ang My Q&A sa mga sagot mula sa table (hal. Eurocode vs NSCP, Class A vs Class P na concrete)."],
    ["v55", "2026-12-05", "New: My Q&A. Write your own questions and answers, practise them, and check each answer against the handouts and lessons (shows the matching passage).", "Bago: My Q&A. Gumawa ng sariling tanong at sagot, i-practice, at i-check ang sagot sa handouts at lessons (ipinapakita ang tugmang bahagi)."],
    ["v54", "2026-12-05", "Subjects, Notes & Resources are now one page. New: 11 printable study handouts (math, physics, chemistry, mechanics, CE course map, PRC exam guide, FE/PE guide, PHIVOLCS hazards, DPWH standards, Eurocodes, PH laws) with Save as PDF. Topics and lessons no longer show outside links; books and websites are only in Resources.", "Iisang page na ang Subjects, Notes & Resources. Bago: 11 study handouts na puwedeng i-print (math, physics, chemistry, mechanics, CE course map, PRC exam guide, FE/PE guide, PHIVOLCS hazards, DPWH standards, Eurocodes, batas ng PH) na may Save as PDF. Wala nang outside links sa topics at lessons; nasa Resources na lang ang libro at websites."],
    ["v53", "2026-12-05", "Every topic now has its own lesson: tap a topic name for an overview, key points, key formulas and a board-exam tip (716 lessons). Book and website links are now under Resources.", "May sariling lesson na ang bawat topic: i-tap ang pangalan ng topic para sa overview, key points, key formulas at board-exam tip (716 lessons). Ang mga link ng libro at website ay nasa Resources na."],
    ["v51", "2026-12-04", "Faster pages: Formula Bank opens instantly (formulas load as you scroll), lighter Study Tracker and Calculators. The ★ save button on the Formula Bank works again.", "Mas mabilis na pages: agad nang bumubukas ang Formula Bank (naglo-load ang formulas habang nag-i-scroll), mas magaan ang Study Tracker at Calculators. Gumagana na ulit ang ★ save sa Formula Bank."],
    ["v50", "2026-12-04", "New Practice page: separate Quiz mode and Exam mode, subject > topic > items > timer pickers, and type-a-coverage Generate.", "Bagong Practice page: hiwalay na Quiz mode at Exam mode, subject > topic > items > timer na pickers, at i-type ang coverage tapos Generate."],
    ["v49", "2026-12-04", "Android: “📲 Add to Home” in Opera GX and other browsers opens Chrome to install in one tap.", "Android: ang “📲 Add to Home” sa Opera GX at ibang browser ay nagbubukas ng Chrome para ma-install sa isang tap."],
    ["v48", "2026-12-04", "Phone: “📲 Add to Home” button in the header with steps for each browser.", "Phone: “📲 Add to Home” button sa header na may steps para sa bawat browser."],
    ["v47", "2026-12-04", "Admin: update history and the app version on this device.", "Admin: update history at ang version ng app sa device na ito."],
    ["v46", "2026-12-04", "Custom Quiz and Mock Exam: choose subjects, topics, number of items and time. Admin opens on Last 7 days.", "Custom Quiz at Mock Exam: pumili ng subjects, topics, bilang ng items at oras. Last 7 days na ang default ng Admin."],
    ["v45", "2026-12-04", "Highway Engineering and Transportation Engineering are now separate subjects. Saved progress moved automatically.", "Magkahiwalay na subject na ang Highway Engineering at Transportation Engineering. Kusang nailipat ang saved progress."],
    ["v44", "2026-12-04", "Surveying & Geomatics has its own group. Opera GX install steps. Admin locked with a 6-digit code.", "May sariling grupo na ang Surveying & Geomatics. Opera GX install steps. Naka-lock ang Admin sa 6-digit code."],
    ["v43", "2026-12-04", "Hidden Admin page with visitor counts (tap the logo 5 times).", "Nakatagong Admin page na may bilang ng bisita (i-tap ang logo nang 5 beses)."],
    ["v42", "2026-12-04", "Anonymous visit counter (GoatCounter, no cookies).", "Anonymous na visit counter (GoatCounter, walang cookies)."],
    ["v41", "2026-12-03", "Surveying, Highway and Transportation: 23 topics, 115 quiz questions, 39 formulas, 6 worked examples, 4 calculators.", "Surveying, Highway at Transportation: 23 topics, 115 tanong, 39 formulas, 6 worked examples, 4 calculators."],
    ["v40", "2026-12-03", "Install page: always-visible Install button with steps for each browser.", "Install page: laging nakikitang Install button at steps para sa bawat browser."],
    ["v39", "2026-12-03", "“Update now / Later” popup when a new version is ready.", "May popup na “I-update ngayon / Mamaya” kapag may bagong version."],
    ["v37", "2026-12-03", "Phone layout fixes: calculator, paper tools, formulas and dropdowns.", "Ayos sa phone: calculator, paper tools, formulas at dropdowns."],
    ["v32", "2026-12-03", "First public release: offline study app for CE students.", "Unang release: offline study app para sa CE students."],
  ];
  let period = "week", timer = null;
  // SHA-256 of the 6-digit admin code (the code itself is not stored in the app).
  const ADMIN_HASH = "2c907490fb5e34567060be7333b370426cf80bdde002a02a185593e25d22cf0a";
  const unlocked = () => sessionStorage.getItem("civilhub:admin") === ADMIN_HASH && !!ADMIN_HASH;
  const sha256 = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
  let wrong = 0, waitUntil = 0;

  const startParam = (p) => {
    if (p === "all") return "";
    // GoatCounter groups days in the site's timezone; set it to Asia/Manila in GoatCounter Settings so "Today" matches.
    if (p === "today") return "?start=" + new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Manila" });
    return "?start=" + p;
  };
  const num = (v) => +String(v == null ? 0 : v).replace(/[^\d]/g, "") || 0;

  async function count(path) {
    const r = await fetch(GC + "/counter/" + encodeURIComponent(path) + ".json" + startParam(period), { cache: "no-store" });
    if (r.status === 403) throw new Error("disabled");
    if (!r.ok) return 0; // no visits yet for this path
    const j = await r.json();
    return num(j.count_unique != null ? j.count_unique : j.count);
  }

  async function pool(items, fn, n = 6) {
    const out = new Array(items.length); let i = 0;
    await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]).catch(() => 0); } }));
    return out;
  }

  const bars = (rows) => {
    const max = Math.max(1, ...rows.map((r) => r[1]));
    const shown = rows.filter((r) => r[1] > 0).sort((a, b) => b[1] - a[1]);
    return shown.length ? `<div class="adm-bars">${shown.map(([label, v]) => `<div class="adm-row"><span class="adm-lbl">${label}</span><span class="adm-bar"><i style="width:${(v / max) * 100}%"></i></span><b>${v.toLocaleString()}</b></div>`).join("")}</div>`
      : `<p class="muted">${t("No visits in this period yet.", "Wala pang bisita sa panahong ito.")}</p>`;
  };

  const lockView = () => `<h1>🔒 Admin</h1>
    <form class="card adm-lock" id="admLock"><label for="admPin">${t("Enter the 6-digit admin code", "Ilagay ang 6-digit admin code")}</label>
      <input id="admPin" type="password" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="off" required>
      <button class="btn" type="submit">${t("Unlock", "Buksan")}</button><p class="meta" id="admMsg"></p></form>`;

  views.admin = () => !unlocked() ? lockView() : `<h1>🛠 Admin <button class="btn ghost adm-out" id="admOut">${t("Lock", "I-lock")}</button></h1>
    <p class="muted">${t("Visitor counts for CivilHub (anonymous, from GoatCounter). Updates every minute; new visits can take a few minutes to appear.", "Bilang ng bisita ng CivilHub (anonymous, mula sa GoatCounter). Nag-a-update kada minuto; ilang minuto bago lumabas ang bagong bisita.")}</p>
    <div class="adm-tabs">${PERIODS.map(([k, en, fil]) => `<button class="btn ${k === period ? "" : "ghost"}" data-per="${k}">${t(en, fil)}</button>`).join("")}</div>
    <div class="adm-big card"><div><span id="admTotal">…</span><small>${t("visitors", "bisita")}</small></div><div class="muted" id="admUpd"></div></div>
    ${period === "today" ? `<p class="meta">${t("“Today” uses Philippine time. If it shows 0 early in the day, set GoatCounter → Settings → Timezone to Asia/Manila.", "Philippine time ang “Ngayong araw”. Kung 0 ito sa umaga, gawing Asia/Manila ang GoatCounter → Settings → Timezone.")}</p>` : ""}
    <section class="card"><h3>📄 ${t("Pages", "Mga page")}</h3><div id="admPages">…</div></section>
    <section class="card"><h3>📚 ${t("Subjects opened", "Mga subject na binuksan")}</h3><div id="admSubj"><button class="btn ghost" id="admLoadSubj">${t("Load subject counts", "Ipakita ang bilang kada subject")}</button></div></section>
    <section class="card"><h3>🕘 ${t("Update history", "Update history")}</h3>
      <p class="meta">${t("Latest published", "Pinakabagong release")}: <b>${UPDATES[0][0]}</b> · ${t("On this device", "Sa device na ito")}: <b id="admVer">…</b></p>
      <ol class="adm-upd">${UPDATES.map(([v, d, en, fil]) => `<li><span class="pill">${v}</span> <span class="meta">${d}</span><div>${esc(t(en, fil))}</div></li>`).join("")}</ol></section>
    <p><a class="btn ghost" href="${GC}" target="_blank" rel="noopener">${t("Open full GoatCounter dashboard ↗", "Buksan ang buong GoatCounter dashboard ↗")}</a></p>`;

  EXTRA_INIT.admin = () => {
    clearInterval(timer);
    const form = $("#admLock");
    if (form) {
      const pin = $("#admPin"), msg = $("#admMsg");
      pin.focus();
      form.onsubmit = async (e) => {
        e.preventDefault();
        if (Date.now() < waitUntil) { msg.textContent = t("Too many tries. Wait a moment.", "Sobrang daming mali. Maghintay sandali."); return; }
        const h = await sha256(pin.value.trim());
        if (ADMIN_HASH && h === ADMIN_HASH) { sessionStorage.setItem("civilhub:admin", h); wrong = 0; route(); return; }
        wrong++; pin.value = "";
        if (wrong >= 3) waitUntil = Date.now() + 30000 * (wrong - 2);
        msg.textContent = t("Wrong code.", "Maling code.");
      };
      return;
    }
    if ("caches" in window) caches.keys().then((k) => { const v = k.map((x) => (x.match(/v\d+$/) || [])[0]).filter(Boolean).sort((a, b) => +b.slice(1) - +a.slice(1))[0]; const el = $("#admVer"); if (el) el.textContent = v || "—"; }).catch(() => {});
    const out = $("#admOut");
    if (out) out.onclick = () => { sessionStorage.removeItem("civilhub:admin"); route(); };
    const show = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
    const disabledMsg = `<p class="adm-warn">${t("Turn on the public counter first: GoatCounter → <b>Settings</b> → tick <b>Allow adding visitor counts on your website</b> → <b>Save</b>.",
      "I-on muna ang public counter: GoatCounter → <b>Settings</b> → i-check ang <b>Allow adding visitor counts on your website</b> → <b>Save</b>.")}</p>`;

    async function load() {
      if (!$("#admTotal")) { clearInterval(timer); return; }
      if (!navigator.onLine) { show("#admTotal", "—"); show("#admUpd", t("Offline — connect to the internet to see counts.", "Offline — kumonekta sa internet para makita ang bilang.")); return; }
      try {
        const [total, ...pages] = await Promise.all([count("TOTAL"), ...PAGES.map((p) => count("/" + p).catch((e) => { if (e.message === "disabled") throw e; return 0; }))]);
        show("#admTotal", total.toLocaleString());
        show("#admPages", bars(PAGES.map((p, i) => ["#" + p, pages[i]])));
        show("#admUpd", t("Updated ", "Na-update ") + new Date().toLocaleTimeString());
      } catch (e) {
        show("#admTotal", "—");
        // GoatCounter's "disabled" 403 has no CORS header, so the browser reports it as a failed fetch.
        show("#admPages", disabledMsg + `<p class="muted">${t("If it is already on, wait a minute and try again.", "Kung naka-on na, maghintay ng isang minuto at subukan ulit.")}</p>`);
        show("#admUpd", "");
      }
    }

    document.querySelectorAll("[data-per]").forEach((b) => b.onclick = () => { period = b.dataset.per; route(); });
    const ls = $("#admLoadSubj");
    if (ls) ls.onclick = async () => {
      show("#admSubj", "…");
      const vals = await pool(SUBJECTS, (s) => count("/subject/" + s.id));
      show("#admSubj", bars(SUBJECTS.map((s, i) => [s.name || s.id, vals[i]])));
    };
    load();
    timer = setInterval(load, 60000);
  };

  // Secret entry: tap the ⌂ logo 5 times within 3 seconds.
  let taps = [];
  const logo = document.querySelector(".brand .logo");
  if (logo) logo.addEventListener("click", (e) => {
    const now = Date.now();
    taps = taps.filter((x) => now - x < 3000).concat(now);
    if (taps.length >= 5) { taps = []; e.preventDefault(); location.hash = "#admin"; }
  });
})();
