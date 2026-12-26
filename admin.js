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
    ["v68", "2026-12-26", "Test update: confirms the Android app refreshes in place after tapping Update.", "Test update: pang-check na sa loob lang ng app nagre-refresh pagkapindot ng Update."],
    ["v67", "2026-12-26", "The Android app now updates by itself: tap Update and the new version opens. No link, no install.", "Kusa nang nag-a-update ang Android app: pindutin ang Update at bubukas ang bago. Walang link, walang install."],
    ["v66", "2026-12-26", "The Android app now updates inside the app: tap Update now, then confirm Install. No browser or link.", "Sa loob na ng app nag-a-update ang Android app: pindutin ang Update now, tapos Install. Wala nang browser o link."],
    ["v65", "2026-12-26", "2026 update: new CE board exam order and hours, 2027 exam dates, and the new DOLE safety rules (D.O. 252).", "Update para sa 2026: bagong ayos at oras ng CE board exam, petsa ng 2027 exam, at bagong patakaran ng DOLE sa safety (D.O. 252)."],
    ["v64", "2026-12-26", "New topics: hydrodynamics and eccentric/slender columns.", "Bagong topics: hydrodynamics at eccentric/slender columns."],
    ["v63", "2026-12-26", "Text size setting and back-to-top button. Install options removed.", "May text size setting at back-to-top button na. Inalis ang install options."],
    ["v62", "2026-12-26", "Android app (APK) download in Me > Settings.", "Pwede nang i-download ang Android app (APK) sa Ako > Settings."],
    ["v61", "2026-12-26", "New cleaner design with 5 tabs; nothing removed.", "Bagong mas malinis na disenyo na may 5 tab; walang tinanggal."],
    ["v60", "2026-12-07", "Shorter update history.", "Pinaikling update history."],
    ["v59", "2026-12-07", "Admin code changed.", "Napalitan ang admin code."],
    ["v58", "2026-12-05", "More reliable updates and a Repair app button.", "Mas maayos na update at may Repair app button."],
    ["v57", "2026-12-05", "My lesson and My questions on every topic page.", "May My lesson at My questions sa bawat topic page."],
    ["v56", "2026-12-05", "Search covers lessons and handouts; stricter answer checking.", "Kasama na sa Search ang lessons at handouts; mas istriktong pag-check ng sagot."],
    ["v55", "2026-12-05", "New: My Q&A with answer checking.", "Bago: My Q&A na may pag-check ng sagot."],
    ["v54", "2026-12-05", "11 printable handouts; Subjects, Notes & Resources merged.", "11 printable handouts; pinagsama ang Subjects, Notes & Resources."],
    ["v53", "2026-12-05", "A lesson for every topic (716 lessons).", "May lesson na ang bawat topic (716 lessons)."],
    ["v51", "2026-12-04", "Faster Formula Bank, Study Tracker and Calculators.", "Mas mabilis na Formula Bank, Study Tracker at Calculators."],
    ["v50", "2026-12-04", "New Practice page with Quiz and Exam modes.", "Bagong Practice page na may Quiz at Exam mode."],
    ["v49", "2026-12-04", "Add to Home opens Chrome from other browsers.", "Binubuksan ng Add to Home ang Chrome mula sa ibang browser."],
    ["v48", "2026-12-04", "Add to Home button in the header.", "Add to Home button sa header."],
    ["v47", "2026-12-04", "Admin: update history and the app version on this device.", "Admin: update history at ang version ng app sa device na ito."],
    ["v46", "2026-12-04", "Custom Quiz and Mock Exam builder.", "Custom Quiz at Mock Exam builder."],
    ["v45", "2026-12-04", "Highway and Transportation split into two subjects.", "Hiniwalay ang Highway at Transportation."],
    ["v44", "2026-12-04", "Surveying group, Opera GX steps, Admin code lock.", "Surveying group, Opera GX steps, Admin code lock."],
    ["v43", "2026-12-04", "Hidden Admin page with visitor counts (tap the logo 5 times).", "Nakatagong Admin page na may bilang ng bisita (i-tap ang logo nang 5 beses)."],
    ["v42", "2026-12-04", "Anonymous visit counter (GoatCounter, no cookies).", "Anonymous na visit counter (GoatCounter, walang cookies)."],
    ["v41", "2026-12-03", "Surveying, Highway and Transportation content added.", "Nadagdag ang Surveying, Highway at Transportation."],
    ["v40", "2026-12-03", "Always-visible Install button.", "Laging nakikitang Install button."],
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
    if (location.hostname === "app.civilhub.local") fetch("sw.js").then((r) => r.text()).then((s) => { const el = $("#admVer"); if (el) el.textContent = (s.match(/civilhub-(v\d+)/) || [])[1] || "—"; }).catch(() => {});
    else if ("caches" in window) caches.keys().then((k) => { const v = k.map((x) => (x.match(/v\d+$/) || [])[0]).filter(Boolean).sort((a, b) => +b.slice(1) - +a.slice(1))[0]; const el = $("#admVer"); if (el) el.textContent = v || "—"; }).catch(() => {});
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
