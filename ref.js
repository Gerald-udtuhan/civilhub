// CivilHub — Reference Tables page, CE Glossary (EN/FIL), board-exam countdown on Home,
// and four more calculators (Rankine earth pressure, footing size, pump power, weir flow).
// Loaded after calcs2.js (uses views, CALCS, rows, fmt, rad, t, esc, $, $$, store, EXTRA_INIT).

// ---------- reference tables ----------
const REF_TABLES = [
  {
    title: "Reinforcing bars — area and weight", note: "Area = πd²/4. Weight = d²/162 kg/m (d in mm).",
    head: ["Bar Ø (mm)", "Area (mm²)", "Weight (kg/m)", "Weight per 6 m bar (kg)"],
    rows: [10, 12, 16, 20, 25, 28, 32, 36].map((d) => [d, fmt((Math.PI * d * d) / 4, 1), fmt((d * d) / 162, 3), fmt((6 * d * d) / 162, 2)]),
  },
  {
    title: "Terzaghi bearing capacity factors (general shear)", note: "Values as tabulated in Das, Principles of Foundation Engineering.",
    head: ["φ (°)", "Nc", "Nq", "Nγ"],
    rows: [[0, 5.7, 1.0, 0.0], [5, 7.34, 1.64, 0.14], [10, 9.61, 2.69, 0.56], [15, 12.86, 4.45, 1.52], [20, 17.69, 7.44, 3.64],
      [25, 25.13, 12.72, 8.34], [30, 37.16, 22.46, 19.13], [35, 57.75, 41.44, 45.41], [40, 95.66, 81.27, 115.31]],
  },
  {
    title: "Strength reduction factors φ (NSCP 2015 / ACI 318)", note: "For compression-controlled sections the value rises to 0.90 as εt goes from εy to 0.005.",
    head: ["Action", "φ"],
    rows: [["Tension-controlled (flexure)", "0.90"], ["Compression-controlled, tied", "0.65"], ["Compression-controlled, spiral", "0.75"],
      ["Shear and torsion", "0.75"], ["Bearing on concrete", "0.65"], ["Plain (unreinforced) concrete", "0.60"]],
  },
  {
    title: "Minimum concrete cover (cast-in-place, non-prestressed)", note: "NSCP 2015 Sec. 420.6 / ACI 318-14 Table 20.6.1.3.1.",
    head: ["Condition", "Cover (mm)"],
    rows: [["Cast against and permanently in contact with earth", "75"], ["Exposed to earth or weather — bars 20 mm and larger", "50"],
      ["Exposed to earth or weather — bars 16 mm and smaller", "40"], ["Not exposed — slabs, walls, joists (bars ≤ 36 mm)", "20"],
      ["Not exposed — beams and columns (to ties/stirrups)", "40"]],
  },
  {
    title: "Concrete mix proportions per m³ (40 kg cement)", note: "Fajardo, Simplified Construction Estimate.",
    head: ["Class", "Mix", "Cement (bags)", "Sand (m³)", "Gravel (m³)"],
    rows: [["AA", "1 : 1.5 : 3", "12.0", "0.50", "1.0"], ["A", "1 : 2 : 4", "9.0", "0.50", "1.0"], ["B", "1 : 2.5 : 5", "7.5", "0.50", "1.0"], ["C", "1 : 3 : 6", "6.0", "0.50", "1.0"]],
  },
  {
    title: "Manning's roughness coefficient n", note: "Typical design values (Chow, Open-Channel Hydraulics).",
    head: ["Surface", "n"],
    rows: [["PVC / plastic pipe", "0.009"], ["Finished concrete", "0.012"], ["Cast iron", "0.013"], ["Unfinished concrete", "0.014"],
      ["Clean earth channel, straight", "0.022"], ["Corrugated metal pipe", "0.024"], ["Rubble masonry", "0.025"],
      ["Earth channel with weeds", "0.030"], ["Clean natural stream", "0.030"], ["Grass-lined channel", "0.035"]],
  },
  {
    title: "Runoff coefficient C (Rational Method)", note: "Typical ranges; use the higher value for steeper or more impervious ground.",
    head: ["Surface / land use", "C"],
    rows: [["Concrete pavement", "0.80 – 0.95"], ["Asphalt pavement", "0.70 – 0.95"], ["Roofs", "0.75 – 0.95"], ["Downtown commercial", "0.70 – 0.95"],
      ["Industrial", "0.50 – 0.90"], ["Residential", "0.30 – 0.50"], ["Parks, cemeteries", "0.10 – 0.25"], ["Lawns, sandy, flat", "0.05 – 0.10"], ["Lawns, clay, flat", "0.13 – 0.17"]],
  },
  {
    title: "Typical densities of materials", note: "Multiply by g = 9.81 m/s² for unit weight (e.g. 2400 kg/m³ → 23.5 kN/m³).",
    head: ["Material", "Density (kg/m³)"],
    rows: [["Normal-weight concrete", "2400"], ["Structural steel", "7850"], ["Aluminium", "2700"], ["Fresh water", "1000"], ["Sea water", "1025"],
      ["Asphalt concrete", "2300"], ["Glass", "2500"], ["Dry sand", "1600"], ["Gravel", "1700 – 1900"], ["Clay brick masonry", "1900"]],
  },
  {
    title: "SI prefixes and handy conversions", note: "",
    head: ["Quantity", "Value"],
    rows: [["1 kN", "1000 N ≈ 224.8 lbf"], ["1 MPa", "1 N/mm² ≈ 145.04 psi"], ["1 kPa", "1 kN/m² ≈ 20.89 psf"], ["1 m", "3.2808 ft"],
      ["1 inch", "25.4 mm"], ["1 hectare", "10 000 m²"], ["1 m³/s", "1000 L/s"], ["1 hp", "0.746 kW"], ["1 atm", "101.325 kPa"]],
  },
];

views.tables = () => `<h1>📋 ${t("Reference Tables", "Mga Reference Table")}</h1>
  <p class="meta">${t("Values you look up again and again in CE problems. Always confirm design values with the latest code.",
    "Mga value na madalas hanapin sa CE problems. Laging i-check sa pinakabagong code bago gamitin sa design.")}</p>
  <div class="filter-row"><input id="rq" type="search" placeholder="${t("Filter tables… (e.g. cover, Manning, rebar)", "Hanapin… (hal. cover, Manning, rebar)")}"></div>
  <div id="rlist">${REF_TABLES.map((tb, i) => `<section class="reftable" data-i="${i}"><h2>${esc(tb.title)}</h2>
    <table><thead><tr>${tb.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(String(c))}</td>`).join("")}</tr>`).join("")}</tbody></table>
    ${tb.note ? `<p class="meta">${esc(tb.note)}</p>` : ""}</section>`).join("")}</div>`;
EXTRA_INIT.tables = () => {
  $("#rq").oninput = (e) => {
    const q = e.target.value.toLowerCase();
    $$("#rlist .reftable").forEach((s) => s.classList.toggle("hidden", !!q && !s.textContent.toLowerCase().includes(q)));
  };
};

// ---------- glossary ----------
// [term, English meaning, Filipino meaning]
const GLOSSARY = [
  ["Aggregate", "Sand, gravel or crushed stone mixed with cement to make concrete.", "Buhangin, graba o dinurog na bato na hinahalo sa semento para maging kongkreto."],
  ["Allowable stress", "The highest stress a member may carry in service: strength divided by a safety factor.", "Pinakamataas na stress na puwedeng dalhin ng member: lakas na hinati sa safety factor."],
  ["Aquifer", "An underground layer of soil or rock that holds and yields water.", "Patong ng lupa o bato sa ilalim na may tubig at puwedeng pagkunan nito."],
  ["As-built plan", "Drawings that show what was actually built, including changes.", "Plano na nagpapakita kung ano talaga ang naitayo, kasama ang mga pagbabago."],
  ["Bearing capacity", "The pressure the soil can carry under a footing without shear failure.", "Presyon na kayang dalhin ng lupa sa ilalim ng footing nang hindi bumibigay."],
  ["Bench mark (BM)", "A fixed point of known elevation used in levelling.", "Nakapirming punto na alam ang elevation, ginagamit sa levelling."],
  ["Bill of quantities", "A list of all work items with their quantities, used for pricing.", "Listahan ng lahat ng trabaho at dami nito, ginagamit sa pagpepresyo."],
  ["Buckling", "Sudden sideways failure of a slender member under compression.", "Biglang pagbaluktot ng payat na member kapag ipinipit (compression)."],
  ["Camber", "A slight upward curve built into a beam or road to offset deflection or drain water.", "Bahagyang pataas na kurba sa beam o kalsada para labanan ang deflection o padaluyin ang tubig."],
  ["Cantilever", "A beam fixed at one end and free at the other.", "Beam na nakapirmi sa isang dulo at malaya sa kabila."],
  ["Catchment", "The land area that drains to one point of a river or drain.", "Lawak ng lupa na umaagos papunta sa isang punto ng ilog o kanal."],
  ["Coefficient of permeability (k)", "How easily water flows through soil.", "Sukat kung gaano kadaling dumaloy ang tubig sa lupa."],
  ["Compaction", "Pressing soil to remove air and increase density.", "Pagsiksik sa lupa para mawala ang hangin at tumaas ang density."],
  ["Consolidation", "Slow settlement of clay as water is squeezed out under load.", "Mabagal na paglubog ng clay habang napipiga palabas ang tubig dahil sa bigat."],
  ["Contour line", "A line on a map joining points of equal elevation.", "Linya sa mapa na nagdudugtong sa mga puntong pareho ang elevation."],
  ["Creep", "Slow, permanent deformation under a constant load over time.", "Mabagal at permanenteng pagbabago ng hugis dahil sa tuloy-tuloy na bigat."],
  ["Critical path", "The longest chain of activities; any delay on it delays the project.", "Pinakamahabang hanay ng gawain; anumang delay dito ay delay ng buong proyekto."],
  ["Dead load", "Permanent weight of the structure and fixed parts.", "Permanenteng bigat ng istruktura at mga nakakabit dito."],
  ["Deflection", "How much a member bends or moves under load.", "Gaano kalaki ang baluktot o galaw ng member dahil sa bigat."],
  ["Development length", "The bar length needed in concrete so the bar can reach its full strength.", "Haba ng bakal na kailangan sa kongkreto para makuha nito ang buong lakas."],
  ["Ductility", "The ability of a material to deform a lot before breaking.", "Kakayahan ng materyal na mag-deform nang malaki bago mabali."],
  ["Effective stress", "Total stress minus pore water pressure; it controls soil strength.", "Total stress bawas pore water pressure; ito ang nagkokontrol sa lakas ng lupa."],
  ["Footing", "The part of a foundation that spreads the load to the soil.", "Bahagi ng pundasyon na nagkakalat ng bigat papunta sa lupa."],
  ["Formwork", "Temporary moulds that hold fresh concrete until it hardens.", "Pansamantalang hulmahan na humahawak sa basang kongkreto hanggang tumigas."],
  ["Freeboard", "Extra height above the design water level in a channel, dam or tank.", "Dagdag na taas sa ibabaw ng design water level ng kanal, dam o tangke."],
  ["Grade (slope)", "The rise or fall of a road or pipe, usually in percent.", "Taas o baba ng kalsada o tubo, kadalasan nasa porsiyento."],
  ["Hydraulic jump", "A sudden rise in water surface when fast, shallow flow becomes slow and deep.", "Biglang pagtaas ng tubig kapag ang mabilis at mababaw na daloy ay naging mabagal at malalim."],
  ["Hydrograph", "A graph of river discharge against time.", "Graph ng daloy ng tubig sa ilog laban sa oras."],
  ["Influence line", "A graph showing how a reaction or force changes as a unit load moves across a structure.", "Graph kung paano nagbabago ang reaction o force habang gumagalaw ang unit load sa istruktura."],
  ["Lateral earth pressure", "Sideways push of soil against a wall.", "Patagilid na tulak ng lupa sa pader."],
  ["Live load", "Movable or temporary load such as people, furniture and vehicles.", "Gumagalaw o pansamantalang bigat gaya ng tao, gamit at sasakyan."],
  ["Moment of inertia", "A section property that measures resistance to bending.", "Katangian ng section na sumusukat sa paglaban sa pagbaluktot."],
  ["Mortar", "A mix of cement, sand and water used to bind blocks or bricks.", "Halo ng semento, buhangin at tubig na pandikit sa hollow block o brick."],
  ["Pile", "A long column driven or cast into the ground to carry load to deeper soil.", "Mahabang poste na ibinabaon sa lupa para dalhin ang bigat sa mas malalim na lupa."],
  ["Plasticity index (PI)", "Liquid limit minus plastic limit; shows how plastic a clay is.", "Liquid limit bawas plastic limit; nagpapakita kung gaano ka-plastic ang clay."],
  ["Pore water pressure", "Pressure of water in the voids of soil.", "Presyon ng tubig sa mga butas (voids) ng lupa."],
  ["Prestressed concrete", "Concrete given an initial compression by tensioned steel to resist tension.", "Kongkretong binigyan ng compression gamit ang hinilang bakal para labanan ang tension."],
  ["Retaining wall", "A wall that holds back soil.", "Pader na pumipigil sa lupa."],
  ["Right of way (ROW)", "The strip of land set aside for a road or utility.", "Lupang inilaan para sa kalsada o utility."],
  ["Runoff", "Rainwater that flows over the ground surface.", "Tubig-ulan na dumadaloy sa ibabaw ng lupa."],
  ["Segregation", "Separation of coarse aggregate from the mortar in fresh concrete.", "Paghihiwalay ng graba at mortar sa basang kongkreto."],
  ["Shear wall", "A wall that resists lateral forces such as wind and earthquake.", "Pader na lumalaban sa patagilid na puwersa gaya ng hangin at lindol."],
  ["Slump", "A test of the workability of fresh concrete.", "Test sa workability o lambot ng basang kongkreto."],
  ["Soffit", "The underside of a beam, slab or arch.", "Ilalim na bahagi ng beam, slab o arko."],
  ["Spillway", "A channel that safely releases excess water from a dam.", "Daluyan na ligtas na naglalabas ng sobrang tubig mula sa dam."],
  ["Stirrup", "A bent bar around the main bars of a beam that resists shear.", "Baluktot na bakal na nakapalibot sa main bars ng beam para labanan ang shear."],
  ["Superelevation", "Banking of a road on a curve to resist sliding outward.", "Pagkiling ng kalsada sa kurba para hindi dumulas palabas ang sasakyan."],
  ["Traverse", "A series of connected survey lines with measured lengths and angles.", "Serye ng magkakadugtong na linya sa survey na may sukat na haba at anggulo."],
  ["Truss", "A frame of straight members joined at their ends to form triangles.", "Balangkas ng tuwid na members na pinagdugtong sa dulo para bumuo ng tatsulok."],
  ["Water–cement ratio", "Mass of water divided by mass of cement; lower means stronger concrete.", "Bigat ng tubig hinati sa bigat ng semento; mas mababa, mas matibay ang kongkreto."],
  ["Yield strength (fy)", "The stress at which steel starts to deform permanently.", "Stress kung saan nagsisimulang permanenteng mag-deform ang bakal."],
];

views.glossary = () => `<h1>📚 ${t("CE Glossary", "Glosaryo ng CE")}</h1>
  <p class="meta">${GLOSSARY.length} ${t("terms, in English and Filipino.", "na termino, sa English at Filipino.")}</p>
  <div class="filter-row"><input id="gq" type="search" placeholder="${t("Find a term…", "Maghanap ng termino…")}"></div>
  <dl id="glist" class="glossary">${GLOSSARY.map(([term, en, fil]) => `<div class="gterm"><dt>${esc(term)}</dt>
    <dd>${esc(en)}</dd><dd class="fil">🇵🇭 ${esc(fil)}</dd></div>`).join("")}</dl>
  <p id="gnone" class="empty hidden">${t("No term matches.", "Walang tugmang termino.")}</p>`;
EXTRA_INIT.glossary = () => {
  $("#gq").oninput = (e) => {
    const q = e.target.value.toLowerCase(); let n = 0;
    $$("#glist .gterm").forEach((g) => { const hit = !q || g.textContent.toLowerCase().includes(q); g.classList.toggle("hidden", !hit); n += hit; });
    $("#gnone").classList.toggle("hidden", n > 0);
  };
};

// Global search also lists matching glossary terms.
const _searchRef = views.search;
views.search = (q) => {
  const needle = q.toLowerCase().trim(), html = _searchRef(q);
  if (!needle) return html;
  const hits = GLOSSARY.filter((g) => g.join(" ").toLowerCase().includes(needle));
  if (!hits.length) return html;
  const block = `<h2>${t("Glossary", "Glosaryo")}</h2><div class="card"><ul class="notes">${hits.map(([term, en, fil]) =>
    `<li><b>${esc(term)}</b> — ${esc(en)} <span class="meta">${esc(fil)}</span></li>`).join("")}</ul></div>`;
  return html.replace(/<p class="empty">[^<]*<\/p>\s*$/, "") + block;
};

// ---------- board-exam countdown on Home ----------
const _homeRef = views.home;
views.home = () => {
  const d = store.get("examDate", "");
  let msg = t("Set your board exam date to see a countdown.", "Ilagay ang petsa ng board exam mo para makita ang countdown.");
  if (d) {
    const days = Math.ceil((new Date(d + "T00:00:00") - new Date()) / 86400000);
    msg = days > 0 ? `<b>${days}</b> ${t(days === 1 ? "day left" : "days left", "araw na lang")} · ${t("about", "mga")} ${Math.ceil(days / 7)} ${t("weeks", "linggo")}`
      : days === 0 ? t("Exam day — good luck, Engineer!", "Araw ng exam — good luck, Engineer!") : t("Exam date has passed. Set a new one.", "Lumipas na ang petsa. Maglagay ng bago.");
  }
  const card = `<section class="card countdown"><h3>🎯 ${t("Board exam countdown", "Countdown sa board exam")}</h3>
    <p id="cdMsg">${msg}</p><label>${t("Exam date", "Petsa ng exam")} <input type="date" id="examDate" value="${esc(d)}"></label></section>`;
  return _homeRef().replace(`<div class="quick">`, card + `<div class="quick">
        <a class="card" href="#install"><h3>📲 ${t("Install the app", "I-install ang app")}</h3><p>${t("Phone, tablet or laptop — works offline.", "Phone, tablet o laptop — gumagana offline.")}</p></a>
        <a class="card" href="#tables"><h3>📋 ${t("Reference Tables", "Reference Tables")}</h3><p>${t("Rebar, cover, φ, Manning n, C, mixes.", "Rebar, cover, φ, Manning n, C, mixes.")}</p></a>
        <a class="card" href="#glossary"><h3>📚 ${t("CE Glossary", "Glosaryo ng CE")}</h3><p>${t("Terms in English and Filipino.", "Mga termino sa English at Filipino.")}</p></a>`);
};
EXTRA_INIT.home = () => {
  const inp = $("#examDate");
  if (inp) inp.onchange = () => { store.set("examDate", inp.value); route(); };
};

// ---------- more calculators ----------
CALCS.push(
  {
    title: "Rankine Lateral Earth Pressure", desc: "Active and passive thrust on a smooth vertical wall with level backfill.",
    inputs: [{ id: "H", label: "Wall height H (m)", v: 5 }, { id: "g", label: "Soil unit weight γ (kN/m³)", v: 18 }, { id: "phi", label: "Friction angle φ (°)", v: 30 },
      { id: "q", label: "Surcharge q (kPa)", v: 10 }],
    run({ H, g, phi, q }) {
      const Ka = Math.tan(rad(45 - phi / 2)) ** 2, Kp = Math.tan(rad(45 + phi / 2)) ** 2;
      const P1 = 0.5 * g * H * H * Ka, P2 = q * Ka * H, Pa = P1 + P2, y = (P1 * H / 3 + P2 * H / 2) / Pa;
      return rows([["Ka = tan²(45 − φ/2)", fmt(Ka, 4)], ["Kp = tan²(45 + φ/2)", fmt(Kp, 4)], ["Soil thrust ½γH²Ka", fmt(P1) + " kN/m"],
        ["Surcharge thrust qKaH", fmt(P2) + " kN/m"], ["Total active thrust Pa", fmt(Pa) + " kN/m", "ok"], ["Acts above the base at", fmt(y) + " m"],
        ["Overturning moment about toe", fmt(Pa * y) + " kN·m/m"], ["Passive thrust ½γH²Kp (same H)", fmt(0.5 * g * H * H * Kp) + " kN/m"]])
        + `<p class="meta">Dry, cohesionless backfill. For water behind the wall, use γ′ below the water table and add the water pressure.</p>`;
    },
  },
  {
    title: "Square Footing Size", desc: "Plan size from service loads and allowable soil pressure, then factored soil pressure for design.",
    inputs: [{ id: "P", label: "Service load D + L (kN)", v: 900 }, { id: "Pu", label: "Factored load Pu (kN)", v: 1250 }, { id: "qa", label: "Allowable soil pressure qa (kPa)", v: 200 },
      { id: "Df", label: "Depth to bottom of footing Df (m)", v: 1.5 }, { id: "ga", label: "Average unit weight of soil + concrete (kN/m³)", v: 20 }],
    run({ P, Pu, qa, Df, ga }) {
      const qe = qa - ga * Df;
      if (qe <= 0) return rows([["Effective pressure", "qa − γDf ≤ 0 — footing too deep for this qa", "warn"]]);
      const Breq = Math.sqrt(P / qe), B = Math.ceil(Breq / 0.05) * 0.05;
      return rows([["Effective pressure qe = qa − γDf", fmt(qe) + " kPa"], ["Required area P/qe", fmt(P / qe, 3) + " m²"], ["Required side √A", fmt(Breq, 3) + " m"],
        ["Use B × B", `${fmt(B, 2)} m × ${fmt(B, 2)} m`, "ok"], ["Factored soil pressure qu = Pu/B²", fmt(Pu / (B * B)) + " kPa"]])
        + `<p class="meta">Use qu to check one-way and two-way (punching) shear and flexure when finding the footing depth.</p>`;
    },
  },
  {
    title: "Pump Power", desc: "Water power, brake power and motor size for a pump.",
    inputs: [{ id: "Q", label: "Discharge Q (L/s)", v: 25 }, { id: "H", label: "Total dynamic head H (m)", v: 40 },
      { id: "ep", label: "Pump efficiency (%)", v: 75 }, { id: "em", label: "Motor efficiency (%)", v: 90 }],
    run({ Q, H, ep, em }) {
      const wp = (9.81 * (Q / 1000) * H), bp = wp / (ep / 100), mp = bp / (em / 100);
      return rows([["Water power γQH", fmt(wp, 2) + " kW"], ["Brake (shaft) power", fmt(bp, 2) + " kW"], ["Motor input power", fmt(mp, 2) + " kW", "ok"],
        ["Motor input in hp", fmt(mp / 0.746, 2) + " hp"]])
        + `<p class="meta">H = static lift + pipe friction + minor losses + velocity head. Pick the next standard motor size up.</p>`;
    },
  },
  {
    title: "Weir Discharge", desc: "Sharp-crested rectangular weir (Francis) or 90° V-notch.",
    inputs: [{ id: "type", label: "Weir type", options: [["rect", "Rectangular (Francis)"], ["v", "90° V-notch"]] },
      { id: "H", label: "Head over crest H (m)", v: 0.3 }, { id: "L", label: "Crest length L (m, rectangular only)", v: 1.5 },
      { id: "n", label: "End contractions (rectangular)", options: [["2", "2 (contracted)"], ["1", "1"], ["0", "0 (suppressed)"]] }],
    run({ type, H, L, n }) {
      if (type === "v") {
        const Q = 1.38 * H ** 2.5;
        return rows([["Q = 1.38 H^2.5", fmt(Q, 4) + " m³/s", "ok"], ["In litres per second", fmt(Q * 1000, 1) + " L/s"]])
          + `<p class="meta">From Q = (8/15)Cd√(2g)tan(θ/2)H^2.5 with Cd ≈ 0.584, θ = 90°.</p>`;
      }
      const Le = L - 0.1 * n * H, Q = 1.84 * Le * H ** 1.5;
      return rows([["Effective length L − 0.1nH", fmt(Le, 3) + " m"], ["Q = 1.84 L′ H^1.5", fmt(Q, 4) + " m³/s", "ok"], ["In litres per second", fmt(Q * 1000, 1) + " L/s"]])
        + `<p class="meta">Francis formula (SI). Neglects velocity of approach.</p>`;
    },
  },
);

// ---------- how to install (phone, tablet, desktop) ----------
views.install = () => {
  const ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua), android = /android/i.test(ua), opera = /OPR\/|OPX\/|OPT\/|Opera/.test(ua);
  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const secure = window.isSecureContext && "serviceWorker" in navigator;
  const step = (icon, title, list, here) => `<section class="card install-step${here ? " here" : ""}"><h3>${icon} ${title}${here ? ` <span class="pill">${t("your device", "device mo")}</span>` : ""}</h3>
    <ol>${list.map((s) => `<li>${s}</li>`).join("")}</ol></section>`;
  return `<h1>📲 ${t("Install CivilHub", "I-install ang CivilHub")}</h1>
    <p>${installed ? t("✔ You are using the installed app.", "✔ Naka-install na ang app na gamit mo.")
      : t("Install once, then open it like a normal app — no Wi-Fi or data needed.", "I-install nang isang beses, tapos buksan na parang normal na app — kahit walang Wi-Fi o data.")}</p>
    <div class="card"><b>${t("Offline status", "Offline status")}:</b> <span id="offState">${secure ? t("checking…", "tinitingnan…") : t("⚠ Open CivilHub from its https:// address to enable offline mode and installing.", "⚠ Buksan ang CivilHub sa https:// address nito para gumana ang offline at install.")}</span>
      ${secure && !installed ? `<br><button class="btn install-big" id="installNow">⬇ ${t("Install CivilHub", "I-install ang CivilHub")}</button>
      <p class="meta hidden" id="installHelp"></p>` : ""}</div>
    ${step("🤖", "Android (Chrome)", [t("Open CivilHub in Chrome.", "Buksan ang CivilHub sa Chrome."),
      t("Tap <b>Install app</b> in Me › Settings, or the ⋮ menu → <b>Install app</b> / <b>Add to Home screen</b>.", "Pindutin ang <b>Install app</b> sa Me › Settings, o ⋮ menu → <b>Install app</b> / <b>Add to Home screen</b>."),
      t("Open it once while online so every page is saved. After that it works offline.", "Buksan ito minsan habang may internet para ma-save lahat. Pagkatapos, gagana na offline.")], android && !opera)}
    ${step("🎮", t("Phone with Opera / Opera GX", "Phone na Opera / Opera GX"), [t("Open CivilHub in Opera GX.", "Buksan ang CivilHub sa Opera GX."),
      t("Tap the <b>menu</b> button (the GX / ☰ icon at the bottom, or ⋮ at the top) → <b>Add to…</b> → <b>Home screen</b> (or <b>Add to Home screen</b>) → <b>Add</b>.", "Pindutin ang <b>menu</b> (ang GX / ☰ icon sa ibaba, o ⋮ sa itaas) → <b>Add to…</b> → <b>Home screen</b> (o <b>Add to Home screen</b>) → <b>Add</b>."),
      t("If you cannot find it, copy the link, open it in <b>Chrome</b> and tap <b>Install app</b>. Chrome gives the best offline app.", "Kung hindi mo makita, kopyahin ang link, buksan sa <b>Chrome</b> at pindutin ang <b>Install app</b>. Sa Chrome pinakamaayos ang offline app."),
      t("Open it from the home screen once while online.", "Buksan ito sa home screen minsan habang may internet.")], opera && (android || ios))}
    ${step("🍎", "iPhone / iPad (Safari)", [t("Open CivilHub in <b>Safari</b> (not inside Facebook or Messenger).", "Buksan ang CivilHub sa <b>Safari</b> (hindi sa loob ng Facebook o Messenger)."),
      t("Tap the <b>Share</b> button (□↑) → <b>Add to Home Screen</b> → <b>Add</b>.", "Pindutin ang <b>Share</b> (□↑) → <b>Add to Home Screen</b> → <b>Add</b>."),
      t("Open it from the home screen once while online.", "Buksan ito sa home screen minsan habang may internet.")], ios)}
    ${step("💻", t("Windows / Mac / Linux laptop (Chrome or Edge)", "Windows / Mac / Linux laptop (Chrome o Edge)"), [t("Open CivilHub in Chrome or Edge.", "Buksan ang CivilHub sa Chrome o Edge."),
      t("Click the install icon (⊕ / 🖥) at the right end of the address bar, or the menu → <b>Install CivilHub</b> / <b>Apps → Install this site as an app</b>.", "I-click ang install icon (⊕ / 🖥) sa dulo ng address bar, o menu → <b>Install CivilHub</b> / <b>Apps → Install this site as an app</b>."),
      t("It opens in its own window and appears in the Start menu / Applications.", "Bubukas ito sa sariling window at lalabas sa Start menu / Applications.")], !ios && !android)}
    <section class="card"><h3>💡 ${t("Good to know", "Dapat malaman")}</h3><ul>
      <li>${t("Your notes, grades and saved pages stay on this device. Use <a href=\"#mynotes\">My Notes → Backup</a> to move them to another device.", "Nasa device na ito ang notes, grades at saved pages mo. Gamitin ang <a href=\"#mynotes\">My Notes → Backup</a> para ilipat sa ibang device.")}</li>
      <li>${t("When a new version is ready, a popup asks you to “Update now” or “Later”. If you choose Later, it updates by itself the next time you open the app.", "Kapag may bagong version, may popup na magtatanong: “I-update ngayon” o “Mamaya”. Kapag Mamaya, kusa itong mag-a-update sa susunod na buksan mo ang app.")}</li>
      <li>${t("CivilHub counts visits anonymously (no cookies, no personal data) so we know how many students use it.", "Anonymous na binibilang ng CivilHub ang mga bisita (walang cookies, walang personal data) para malaman kung ilang estudyante ang gumagamit.")}</li>
      <li>${t("Only links to outside sites (like MIT OCW) need the internet.", "Ang mga link lang papunta sa ibang website (gaya ng MIT OCW) ang kailangan ng internet.")}</li></ul></section>
    <section class="card"><h3>🔧 ${t("App not working right?", "May problema sa app?")}</h3>
      <p>${t("If pages look old, broken or do not open, repair the app. It downloads a fresh copy (needs internet). Your notes, grades and questions are kept.",
        "Kung luma, sira o ayaw bumukas ang mga page, i-repair ang app. Magda-download ito ng bagong kopya (kailangan ng internet). Hindi mabubura ang notes, grades at mga tanong mo.")}</p>
      <button class="btn ghost" id="repairBtn">🔧 ${t("Repair app", "I-repair ang app")}</button></section>`;
};
EXTRA_INIT.install = async () => {
  const rb = $("#repairBtn");
  if (rb) rb.onclick = () => {
    if (!navigator.onLine) { toast(t("Connect to the internet first.", "Kumonekta muna sa internet.")); return; }
    if (!confirm(t("Repair CivilHub? It reloads and downloads a fresh copy. Your saved data is kept.", "I-repair ang CivilHub? Magre-reload ito at magda-download ng bagong kopya. Hindi mabubura ang saved data mo."))) return;
    rb.disabled = true; rb.textContent = t("Repairing…", "Nire-repair…");
    repairApp();
  };
  const st = $("#offState"); if (!st || !("serviceWorker" in navigator) || !window.isSecureContext) return;
  try {
    await navigator.serviceWorker.ready;
    const keys = await caches.keys(), c = keys.length ? await caches.open(keys[0]) : null, n = c ? (await c.keys()).length : 0;
    st.textContent = n ? t(`✔ Ready offline — ${n} app files saved on this device.`, `✔ Handa na offline — ${n} app files naka-save sa device na ito.`) : t("Saving files… keep this page open for a moment.", "Sine-save pa… hintayin sandali.");
  } catch { st.textContent = t("Offline mode not ready yet.", "Hindi pa handa ang offline mode."); }
  const b = $("#installNow"), help = $("#installHelp");
  if (!b) return;
  const ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua), edge = /Edg\//.test(ua), android = /android/i.test(ua), opera = /OPR\/|OPX\/|OPT\/|Opera/.test(ua);
  b.onclick = async () => {
    if (installEvent) {
      installEvent.prompt();
      const choice = await installEvent.userChoice;
      installEvent = null; { const ib = $("#installBtn"); if (ib) ib.hidden = true; }
      if (choice.outcome === "accepted") { b.disabled = true; b.textContent = t("✔ Installed", "✔ Na-install na"); }
      return;
    }
    // The browser did not offer its install prompt (already installed, or this browser installs from its own menu).
    help.innerHTML = opera && (android || ios) ? t("In Opera GX: tap the <b>menu</b> (GX / ☰ at the bottom, or ⋮) → <b>Add to…</b> → <b>Home screen</b>. Not there? Open the link in <b>Chrome</b> → <b>Install app</b>.", "Sa Opera GX: pindutin ang <b>menu</b> (GX / ☰ sa ibaba, o ⋮) → <b>Add to…</b> → <b>Home screen</b>. Wala? Buksan ang link sa <b>Chrome</b> → <b>Install app</b>.")
      : ios ? t("Tap the <b>Share</b> button (□↑) → <b>Add to Home Screen</b>.", "Pindutin ang <b>Share</b> (□↑) → <b>Add to Home Screen</b>.")
      : android ? t("Tap the <b>⋮</b> menu (top right) → <b>Install app</b> or <b>Add to Home screen</b>.", "Pindutin ang <b>⋮</b> menu (kanang itaas) → <b>Install app</b> o <b>Add to Home screen</b>.")
      : edge ? t("In Edge: click <b>⋯</b> at the right end of the address bar → <b>Apps</b> → <b>Install this site as an app</b>. If CivilHub is already installed, it shows <b>Open in app</b> instead.",
                 "Sa Edge: i-click ang <b>⋯</b> sa kanang dulo ng address bar → <b>Apps</b> → <b>Install this site as an app</b>. Kung naka-install na, <b>Open in app</b> ang lalabas.")
      : t("In Chrome: click <b>⋮</b> at the right end of the address bar → <b>Cast, save and share</b> → <b>Install page as app</b> (or <b>Install CivilHub</b>).",
          "Sa Chrome: i-click ang <b>⋮</b> sa kanang dulo ng address bar → <b>Cast, save and share</b> → <b>Install page as app</b> (o <b>Install CivilHub</b>).");
    help.classList.remove("hidden");
  };
  // The install prompt can arrive after this page opened.
  window.addEventListener("beforeinstallprompt", () => help && help.classList.add("hidden"));};