/*! CivilHub — Copyright (c) 2026 Gerald Udtuhan. All Rights Reserved. Proprietary. See LICENSE. */
// App shell (v61 redesign): 5 tabs (Home, Learn, Practice, Tools, Me), hub pages, Settings,
// top bar title + back button, desktop rail. Loaded after admin.js; every old route still works.
(function () {
  // ---------- icons (simple stroke SVGs) ----------
  const P = {
    home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    learn: "M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z",
    train: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
    tools: "M5 3h14v18H5zM8 7h8v3H8zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01",
    me: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    formulas: "M18 5H6l6 7-6 7h12",
    tables: "M3 4h18v16H3zM3 10h18M3 15h18M9 4v16",
    glossary: "M5 19V5a2 2 0 0 1 2-2h12v18H7a2 2 0 0 1-2-2zM9 7h6M9 11h4",
    codes: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
    exams: "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
    resources: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h6",
    quiz: "M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2",
    mock: "M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 10v4l2 2M9 2h6",
    flash: "M8 4h12v13H8zM4 8v12h12",
    myqa: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
    calculators: "M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2",
    tracker: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 12l3 3 5-6",
    grades: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 22l5-3 5 3-1.5-8",
    mynotes: "M6 3h12v18H6zM9 7h6M9 11h6M9 15h4",
    install: "M12 3v12M7 10l5 5 5-5M4 21h16",
    globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    moon: "M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z",
    info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7h.01",
    repair: "M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5",
    flame: "M12 22c4 0 7-3 7-7 0-3-2-5-3-7-1 2-2 3-3 3 0-3-1-6-4-8 0 4-4 6-4 12 0 4 3 7 7 7z",
    chev: "M9 6l6 6-6 6",
    play: "M8 5l11 7-11 7z",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
    star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  };
  const ico = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k] || P.info}"/></svg>`;
  window.shellIcon = ico;
  const n = (x) => (typeof x === "number" ? x.toLocaleString() : x);
  const safe = (f, d = 0) => { try { return f(); } catch { return d; } };

  // ---------- information architecture ----------
  // [route, icon, tone, EN title, FIL title, EN desc, FIL desc, count()]
  const TABS = [
    { id: "home", icon: "home", en: "Home", fil: "Home" },
    { id: "learn", icon: "learn", en: "Learn", fil: "Aralin", sub: "Subjects, lessons, formulas and references.", subFil: "Subjects, lessons, formulas at references.", items: [
      ["subjects", "learn", "blue", "Subjects & topics", "Subjects at topics", "Lessons, key notes and formulas for every subject.", "Lessons, key notes at formulas ng bawat subject.", () => `${SUBJECTS.length} subjects · ${n(SUBJECTS.reduce((a, s) => a + s.topics.length, 0))} lessons`],
      ["subjects/resources", "resources", "teal", "Handouts & books", "Handouts at libro", "Printable handouts, textbooks and official websites.", "Printable handouts, libro at opisyal na websites.", () => `${safe(() => HANDOUTS.length)} handouts`],
      ["formulas", "formulas", "violet", "Formula Bank", "Formula Bank", "Search every formula; star the ones to review.", "Hanapin ang lahat ng formula; i-star ang ire-review.", () => `${n(ALL_FORMULAS.length)} formulas`],
      ["tables", "tables", "amber", "Reference Tables", "Reference Tables", "Rebar, cover, φ, Manning n, C, mixes.", "Rebar, cover, φ, Manning n, C, mixes.", null],
      ["glossary", "glossary", "green", "CE Glossary", "Glosaryo ng CE", "Terms in English and Filipino.", "Mga termino sa English at Filipino.", () => `${n(safe(() => GLOSSARY.length))} terms`],
      ["codes", "codes", "rose", "Codes & Standards", "Codes & Standards", "NSCP, ACI, AISC, Eurocodes, IS and more.", "NSCP, ACI, AISC, Eurocodes, IS at iba pa.", null],
      ["exams", "exams", "blue", "Licensure Exams", "Licensure Exams", "PH CELE, US FE/PE and what to review.", "PH CELE, US FE/PE at ano ang ire-review.", null],
    ] },
    { id: "train", icon: "train", en: "Practice", fil: "Practice", sub: "Quizzes, timed exams and flashcards with solutions.", subFil: "Quiz, timed exam at flashcards na may solusyon.", items: [
      ["practice", "train", "blue", "Practice: Quiz & Exam", "Practice: Quiz & Exam", "Pick topics, then quiz mode or exam mode.", "Pumili ng topics, tapos quiz mode o exam mode.", null],
      ["quiz", "quiz", "violet", "Board Exam Quiz", "Board Exam Quiz", "Board-exam style problems with solutions.", "Board-exam style na problema na may solusyon.", () => `${n(QUIZ.length)} questions`],
      ["mock", "mock", "rose", "Mock Board Exam", "Mock Board Exam", "Timed, 70% to pass — like the real CELE.", "May oras, 70% para pumasa — gaya ng totoong CELE.", null],
      ["flash", "flash", "amber", "Flashcards", "Flashcards", "Memorise formulas and code values.", "Kabisaduhin ang formulas at code values.", null],
      ["myqa", "myqa", "teal", "My Q&A", "My Q&A", "Write your own questions; the app checks your answer.", "Gumawa ng sariling tanong; iche-check ng app ang sagot.", null],
    ] },
    { id: "tools", icon: "tools", en: "Tools", fil: "Tools", sub: "Calculators for homework and board review.", subFil: "Calculators para sa homework at board review.", items: [
      ["scratch", "tools", "blue", "Calculator & Paper", "Calculator & Paper", "Scientific calculator with a paper to write solutions.", "Scientific calculator na may papel para sa solusyon.", null],
      ["calculators", "calculators", "violet", "CE Calculators", "CE Calculators", "Beams, RC, soils, seismic, pipes, curves.", "Beams, RC, soils, seismic, pipes, curves.", () => `${CALCS.length} calculators`],
    ] },
    { id: "me", icon: "me", en: "Me", fil: "Ako", sub: "Your progress, grades, notes and settings.", subFil: "Ang progress, grades, notes at settings mo.", items: [
      ["tracker", "tracker", "green", "Study Tracker", "Study Tracker", "Check off topics as you finish them.", "I-check ang topics na tapos mo na.", () => `${overallProgress().pct}% done`],
      ["grades", "grades", "amber", "Grades", "Grades", "Your subject and topic grades.", "Ang grades mo kada subject at topic.", null],
      ["mynotes", "mynotes", "violet", "My Notes", "My Notes", "Your notes, saved pages and backup.", "Ang notes, saved pages at backup mo.", null],
    ] },
  ];
  const TAB_OF = { home: "home", search: "home", notFound: "home", learn: "learn", subjects: "learn", subject: "learn", books: "learn", lesson: "learn", handout: "learn",
    formulas: "learn", tables: "learn", glossary: "learn", codes: "learn", exams: "learn", train: "train", practice: "train", quiz: "train", mock: "train",
    flash: "train", myqa: "train", gquiz: "train", tools: "tools", scratch: "tools", calculators: "tools", me: "me", tracker: "me", grades: "me", mynotes: "me",
    install: "me", admin: "me" };
  const ROOTS = new Set(["home", "learn", "train", "tools", "me"]);
  const TITLES = { search: ["Search", "Search"], books: ["Resources", "Resources"], handout: ["Handout", "Handout"], gquiz: ["Subject Exam", "Subject Exam"],
    admin: ["Admin", "Admin"], subjects: ["Subjects", "Subjects"], notFound: ["Not found", "Hindi nahanap"] };
  TABS.forEach((tb) => { TITLES[tb.id] = [tb.en, tb.fil]; (tb.items || []).forEach((it) => { if (!TITLES[it[0]]) TITLES[it[0]] = [it[3], it[4]]; }); });

  const itemCard = (it) => {
    const [href, icon, tone, en, fil, den, dfil, cnt] = it;
    const meta = cnt ? safe(cnt, "") : "";
    return `<a class="hub-card" href="#${href}"><span class="tile tone-${tone}">${ico(icon)}</span>
      <span class="hub-txt"><b>${t(en, fil)}</b><small>${t(den, dfil)}</small>${meta ? `<em>${meta}</em>` : ""}</span><span class="chev">${ico("chev")}</span></a>`;
  };
  const hub = (tb, extra = "") => `<header class="hub-head"><h1>${t(tb.en, tb.fil)}</h1><p class="lead">${t(tb.sub, tb.subFil)}</p></header>
    <div class="hub-list">${tb.items.map(itemCard).join("")}</div>${extra}`;
  const tab = (id) => TABS.find((x) => x.id === id);

  views.learn = () => hub(tab("learn"));
  views.train = () => hub(tab("train"));
  views.tools = () => hub(tab("tools"));

  // ---------- text size + back to top ----------
  const textSize = () => { try { return localStorage.getItem("civilhub:textSize") || "normal"; } catch { return "normal"; } };
  const applyTextSize = (v) => { document.documentElement.dataset.size = v; };
  applyTextSize(textSize());
  const toTop = document.createElement("button");
  toTop.type = "button"; toTop.className = "to-top no-print"; toTop.textContent = "↑"; toTop.hidden = true;
  toTop.setAttribute("aria-label", "Back to top");
  toTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(toTop);
  addEventListener("scroll", () => { toTop.hidden = scrollY < 900; }, { passive: true });

  // ---------- Me: hub + Settings ----------
  const seg = (attr, cur, opts) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button type="button" class="${v === cur ? "on" : ""}" ${attr}="${v}" aria-pressed="${v === cur}">${l}</button>`).join("")}</div>`;
  const row = (icon, title, desc, ctl) => `<div class="set-row"><span class="tile tone-slate">${ico(icon)}</span><div class="set-txt"><b>${title}</b>${desc ? `<small>${desc}</small>` : ""}</div><div class="set-ctl">${ctl}</div></div>`;
  views.me = () => {
    const op = overallProgress(), theme = document.documentElement.dataset.theme || "light";
    const settings = `<h2 class="sec-title">${t("Settings", "Settings")}</h2>
      <section class="card set-list">
        ${row("globe", t("Language", "Wika"), t("Lessons and menus in English or Filipino.", "Lessons at menu sa English o Filipino."), seg("data-setlang", getLang(), [["en", "English"], ["fil", "Filipino"]]))}
        ${row("moon", t("Appearance", "Itsura"), t("Dark mode is easier on the eyes at night.", "Mas magaan sa mata ang dark mode sa gabi."), seg("data-settheme", theme, [["light", t("Light", "Light")], ["dark", t("Dark", "Dark")]]))}
        ${row("glossary", t("Text size", "Laki ng letra"), t("Bigger text for easier reading.", "Mas malaking letra para madaling basahin."), seg("data-setsize", textSize(), [["normal", t("Normal", "Normal")], ["large", t("Large", "Malaki")], ["xl", t("Extra", "Sobra")]]))}
        ${row("info", t("App version", "Version ng app"), `<span id="appInfo"></span>`, `<span class="pill" id="setVer">…</span>`)}
        ${location.hostname === "app.civilhub.local" ? row("info", t("App update", "Update ng app"), t("Get the newest version inside the app.", "Kunin ang pinakabago dito mismo sa app."), `<button class="btn sm" id="setUpdate" type="button">${t("Update", "I-update")}</button>`) : ""}
        ${row("repair", t("Repair app", "I-repair ang app"), t("Pages look old or broken? Download a fresh copy. Your notes, grades and questions are kept.", "Luma o sira ang pages? Mag-download ng bagong kopya. Hindi mabubura ang notes, grades at tanong mo."),
          `<button class="btn ghost sm" id="setRepair" type="button">${t("Repair", "I-repair")}</button>`)}
      </section>
      <p class="fine">${t("Study aid only. Always verify design values with the NSCP and your instructors.", "Pang-review lamang. Laging i-verify ang design values sa NSCP at sa mga instructor mo.")}</p>`;
    return `<header class="hub-head"><h1>${t("Me", "Ako")}</h1><p class="lead">${t(tab("me").sub, tab("me").subFil)}</p></header>
      <a class="card me-progress" href="#tracker"><div class="ring" style="--p:${op.pct}"><span>${op.pct}%</span></div>
        <div><b>${t("Overall progress", "Kabuuang progress")}</b><small>${op.n}/${op.total} ${t("topics finished", "topics na tapos")} · ${streak()} ${t("day streak", "araw na sunod-sunod")}</small></div></a>
      <div class="hub-list">${tab("me").items.map(itemCard).join("")}</div>${settings}`;
  };
  EXTRA_INIT.me = () => {
    $$("[data-setlang]").forEach((b) => b.onclick = () => setLang(b.dataset.setlang));
    $$("[data-settheme]").forEach((b) => b.onclick = () => { applyTheme(b.dataset.settheme); $$("[data-settheme]").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); });
    $$("[data-setsize]").forEach((b) => b.onclick = () => { const v = b.dataset.setsize; try { localStorage.setItem("civilhub:textSize", v); } catch {} applyTextSize(v); $$("[data-setsize]").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); });
    if (window.drawAppInfo) drawAppInfo();
    const ver = $("#setVer");
    if (ver && location.hostname === "app.civilhub.local") fetch("sw.js").then((r) => r.text()).then((s) => { ver.textContent = (s.match(/civilhub-(v\d+)/) || [])[1] || "—"; }).catch(() => {});
    else if (ver && "caches" in window) caches.keys().then((k) => {
      const v = k.map((x) => (x.match(/v\d+$/) || [])[0]).filter(Boolean).sort((a, b) => +b.slice(1) - +a.slice(1))[0];
      ver.textContent = v || "v61";
    }).catch(() => { ver.textContent = "v61"; });
    else if (ver) ver.textContent = "v61";
    const ub = $("#setUpdate");
    if (ub) ub.onclick = () => window.CivilHubNative?.update();
    const rb = $("#setRepair");
    if (rb) rb.onclick = () => {
      if (!navigator.onLine) { toast(t("Connect to the internet first.", "Kumonekta muna sa internet.")); return; }
      if (!confirm(t("Repair CivilHub? It reloads and downloads a fresh copy. Your saved data is kept.", "I-repair ang CivilHub? Magre-reload ito at magda-download ng bagong kopya. Hindi mabubura ang saved data mo."))) return;
      rb.disabled = true; rb.textContent = t("Repairing…", "Nire-repair…");
      repairApp();
    };
  };

  // ---------- study days (streak) and last lesson ----------
  const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const STUDY = new Set(["lesson", "subject", "quiz", "practice", "mock", "flash", "gquiz", "handout", "myqa", "formulas", "calculators", "scratch"]);
  function markStudy() {
    const days = store.get("studyDays", []), today = day();
    if (days[days.length - 1] !== today) { days.push(today); store.set("studyDays", days.slice(-120)); }
  }
  function streak() {
    const days = new Set(store.get("studyDays", []));
    const d = new Date();
    if (!days.has(day(d))) d.setDate(d.getDate() - 1);   // streak still counts until today ends
    let s = 0;
    while (days.has(day(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }
  function continueTarget() {
    const L = store.get("lastLesson", null);
    if (L && subjById[L.sid] && subjById[L.sid].topics[L.i] != null) {
      const s = subjById[L.sid];
      return { href: `#lesson/${s.id}~${L.i}`, title: s.topics[L.i], sub: s.name, label: t("Continue studying", "Ituloy ang pag-aaral") };
    }
    for (const s of SUBJECTS) {
      const i = s.topics.findIndex((tp) => !done[`${s.id}|${tp}`]);
      if (i >= 0) return { href: `#lesson/${s.id}~${i}`, title: s.topics[i], sub: s.name, label: t("Start studying", "Magsimulang mag-aral") };
    }
    return { href: "#subjects", title: t("All topics done!", "Tapos na lahat!"), sub: t("Review any subject", "Mag-review ng kahit anong subject"), label: t("Keep reviewing", "Ituloy ang review") };
  }

  // ---------- Home dashboard ----------
  const QUICK = [["practice", "train", "blue", "Practice", "Practice"], ["quiz", "quiz", "violet", "Board Quiz", "Board Quiz"], ["mock", "mock", "rose", "Mock Exam", "Mock Exam"],
    ["flash", "flash", "amber", "Flashcards", "Flashcards"], ["formulas", "formulas", "violet", "Formulas", "Formulas"], ["calculators", "calculators", "teal", "Calculators", "Calculators"],
    ["tracker", "tracker", "green", "Tracker", "Tracker"], ["exams", "exams", "blue", "Exams", "Exams"], ["codes", "codes", "rose", "Codes", "Codes"],
    ["tables", "tables", "amber", "Tables", "Tables"], ["glossary", "glossary", "green", "Glossary", "Glosaryo"]];
  views.home = () => {
    const op = overallProgress(), c = continueTarget(), st = streak();
    const hr = new Date().getHours();
    const hi = hr < 12 ? t("Good morning", "Magandang umaga") : hr < 18 ? t("Good afternoon", "Magandang hapon") : t("Good evening", "Magandang gabi");
    const d = store.get("examDate", "");
    let msg = t("Set your board exam date to see a countdown.", "Ilagay ang petsa ng board exam mo para makita ang countdown.");
    if (d) {
      const days = Math.ceil((new Date(d + "T00:00:00") - new Date()) / 86400000);
      msg = days > 0 ? `<b>${days}</b> ${t(days === 1 ? "day left" : "days left", "araw na lang")} · ${t("about", "mga")} ${Math.ceil(days / 7)} ${t("weeks", "linggo")}`
        : days === 0 ? t("Exam day — good luck, Engineer!", "Araw ng exam — good luck, Engineer!") : t("Exam date has passed. Set a new one.", "Lumipas na ang petsa. Maglagay ng bago.");
    }
    const started = SUBJECTS.map((s) => [s, subjectProgress(s).pct]).filter(([, p]) => p > 0 && p < 100).sort((a, b) => b[1] - a[1]).map(([s]) => s);
    const mine = (started.length ? started : SUBJECTS).slice(0, 6);
    const lessons = SUBJECTS.reduce((a, s) => a + s.topics.length, 0);
    return `<section class="dash-hero">
        <div class="dh-top"><div><p class="dh-hi">${hi}, Engineer</p>
          <h1>${t("Everything you need for Civil Engineering, in one place.", "Lahat ng kailangan mo sa Civil Engineering, nasa iisang lugar.")}</h1></div>
          <div class="ring big" style="--p:${op.pct}" title="${t("Topics finished", "Tapos na topics")}"><span>${op.pct}%</span></div></div>
        <a class="dh-continue" href="${c.href}"><span class="dh-play">${ico("play")}</span><span><small>${c.label}</small><b>${esc(c.title)}</b><em>${esc(c.sub)}</em></span><span class="chev">${ico("chev")}</span></a>
        <div class="dh-stats">
          <div><b>${op.n}/${op.total}</b><span>${t("Topics finished", "Tapos na topics")}</span></div>
          <div><b class="flame">${ico("flame")}${st}</b><span>${t("Day streak", "Araw na sunod")}</span></div>
          <div><b>${n(QUIZ.length)}</b><span>${t("Quiz questions", "Quiz questions")}</span></div>
        </div>
      </section>
      <button class="dash-search" type="button" id="dashSearch">${ico("search")}<span>${t("Search formulas, topics, notes…", "Hanapin ang formulas, topics, notes…")}</span></button>
      <section class="card countdown"><h3>${t("Board exam countdown", "Countdown sa board exam")}</h3>
        <p id="cdMsg">${msg}</p><label>${t("Exam date", "Petsa ng exam")} <input type="date" id="examDate" value="${esc(d)}"></label></section>
      <h2 class="sec-title">${t("Quick access", "Mabilisang puntahan")}</h2>
      <div class="quick-grid">${QUICK.map(([h, i, tone, en, fil]) => `<a href="#${h}"><span class="tile tone-${tone}">${ico(i)}</span><span>${t(en, fil)}</span></a>`).join("")}</div>
      <div class="stat-strip">
        <div><b>${SUBJECTS.length}</b><span>Subjects</span></div><div><b>${n(lessons)}</b><span>Lessons</span></div>
        <div><b>${n(ALL_FORMULAS.length)}</b><span>Formulas</span></div><div><b>${CALCS.length}</b><span>Calculators</span></div>
      </div>
      <div class="sec-row"><h2 class="sec-title">${started.length ? t("Your subjects", "Mga subject mo") : t("Subjects", "Subjects")}</h2><a href="#subjects">${t("See all", "Lahat")} (${SUBJECTS.length})</a></div>
      <div class="grid">${mine.map(subjectCard).join("")}</div>`;
  };
  const _homeInit = EXTRA_INIT.home;
  EXTRA_INIT.home = (arg) => {
    if (_homeInit) _homeInit(arg);
    const b = $("#dashSearch"); if (b) b.onclick = () => window.openSearch && openSearch();
  };

  // ---------- nav, title, back ----------
  const navHTML = (cur) => TABS.map((tb) => `<a href="#${tb.id}" data-tab="${tb.id}" class="${tb.id === cur ? "active" : ""}"${tb.id === cur ? ' aria-current="page"' : ""}>${ico(tb.icon)}<span>${t(tb.en, tb.fil)}</span></a>`).join("");
  function drawNav(curTab, name, arg) {
    const bn = $("#bottomNav"); if (bn) bn.innerHTML = navHTML(curTab);
    const rail = $("#rail"); if (!rail) return;
    const full = { subject: "subjects", lesson: "subjects", books: "subjects/resources", handout: "subjects/resources", gquiz: "practice" }[name] || (arg ? `${name}/${arg}` : name);
    rail.innerHTML = TABS.map((tb) => {
      const on = tb.id === curTab;
      const subs = on && tb.items ? `<div class="rail-sub">${tb.items.map((it) => {
        const act = it[0] === full || (it[0] === name && full !== "subjects/resources");
        return `<a href="#${it[0]}" class="${act ? "active" : ""}">${t(it[3], it[4])}</a>`;
      }).join("")}</div>` : "";
      return `<a href="#${tb.id}" data-tab="${tb.id}" class="${on ? "active" : ""}"${on ? ' aria-current="page"' : ""}>${ico(tb.icon)}<span>${t(tb.en, tb.fil)}</span></a>${subs}`;
    }).join("") + `<p class="rail-foot">${t("Study aid only. Always verify design values with the NSCP and your instructors.", "Pang-review lamang. Laging i-verify ang design values sa NSCP at sa mga instructor mo.")}</p>`;
  }
  // Same-tab tap on a tab root: scroll to top instead of doing nothing.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-tab]");
    if (a && location.hash === a.getAttribute("href")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });

  // In-app history, so Back goes where the user came from.
  const stack = [];
  let curName = "home";
  function track() {
    const h = location.hash || "#home";
    if (stack.length > 1 && stack[stack.length - 2] === h) stack.pop();
    else if (stack[stack.length - 1] !== h) stack.push(h);
    if (stack.length > 50) stack.splice(0, stack.length - 50);
  }
  $("#backBtn").onclick = () => {
    const parent = $("#app .back");
    const prev = stack[stack.length - 2];
    if (parent) {
      const href = parent.getAttribute("href");
      if (prev === href) history.back(); else location.hash = href;
    } else if (prev) history.back();
    else location.hash = "#" + (TAB_OF[curName] || "home");
  };

  // Leading emoji in page headings become hidden; the nav and hubs use SVG icons.
  const EMO = /^\s*(?:\p{Extended_Pictographic}|[\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF])[\uFE0F\u200D\p{Extended_Pictographic}]*\s*/u;
  function tidyHeadings() {
    $$("#app h1, #app > h2, #app .hub-head h1").forEach((h) => {
      const tn = h.firstChild;
      if (!tn || tn.nodeType !== 3) return;
      const m = tn.nodeValue.match(EMO);
      if (!m || m[0].trim() === "") return;
      tn.nodeValue = tn.nodeValue.slice(m[0].length);
    });
  }

  window.afterRoute = (name, arg) => {
    curName = name;
    track();
    const curTab = TAB_OF[name] || "home";
    drawNav(curTab, name, arg);
    const isRoot = ROOTS.has(name);
    let title = TITLES[name] ? t(TITLES[name][0], TITLES[name][1]) : "";
    if ((name === "subject" || name === "gquiz") && arg) { const s = subjById[String(arg).split("~")[0]]; if (s) title = s.name; }
    if (name === "lesson" && arg) {
      const [sid, ix] = String(arg).split("~"), s = subjById[sid];
      if (s) { title = s.name; if (s.topics[+ix] != null) store.set("lastLesson", { sid, i: +ix }); }
    }
    if (name === "subjects" && arg === "resources") title = t("Handouts & books", "Handouts at libro");
    document.body.classList.toggle("is-root", isRoot);
    document.body.dataset.page = name;
    $("#backBtn").hidden = isRoot;
    $("#pageTitle").textContent = isRoot ? "" : title;
    document.title = (isRoot && name === "home" ? "CivilHub — Study Hub for Civil Engineering Students" : `${title || "CivilHub"} · CivilHub`);
    if (STUDY.has(name)) markStudy();
    tidyHeadings();
    if (name !== "search") $(".topbar").classList.remove("searching");   // keep the search box open while typing
  };
})();
