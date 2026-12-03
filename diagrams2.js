// CivilHub — a diagram for every remaining subject. Uses svg() and arrow from worked.js.

(function () {
  const addD = (id, title, caption, body, h) => { DIAGRAMS[id] = (DIAGRAMS[id] || []).concat([{ title, caption, svg: svg(body, h) }]); };
  const axes = (x0, y0, x1, y1, xl, yl) => `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" marker-end="url(#ah)"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" marker-end="url(#ah)"/><text x="${x1 - 6}" y="${y0 + 16}">${xl}</text><text x="${x0 - 18}" y="${y1 + 8}">${yl}</text>`;
  const box = (x, y, w, h, label, cls = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="${cls}"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle">${label}</text>`;
  const flow = (labels, y, cls = "fillA") => { const w = 340 / labels.length; return labels.map((l, i) => box(10 + i * w + 3, y, w - 14, 34, l, i % 2 ? "" : cls) + (i < labels.length - 1 ? `<line x1="${10 + (i + 1) * w - 11}" y1="${y + 17}" x2="${10 + (i + 1) * w + 2}" y2="${y + 17}" marker-end="url(#ah)"/>` : "")).join(""); };

  addD("math", "Right triangle and trig ratios", "SOH-CAH-TOA: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent. Pythagoras: c² = a² + b².",
    `<polygon points="60,170 300,170 300,40" class="fillA"/><rect x="286" y="156" width="14" height="14"/><path d="M100 170 A40 40 0 0 0 96 152"/><text x="104" y="162">θ</text>
     <text x="170" y="188">adjacent (b)</text><text x="306" y="104">opp.</text><text x="306" y="120">(a)</text><text x="120" y="96" transform="rotate(-28 160 100)">hypotenuse (c)</text>`, 195);
  addD("dynamics", "Projectile motion", "Horizontal velocity stays v₀cos θ; vertical velocity changes by g. Max height at mid-flight; range R = v₀² sin 2θ / g on level ground.",
    `${arrow}${axes(30, 170, 340, 20, "x", "y")}<path d="M30 170 Q180 -10 330 170" class="acc" stroke-width="2" stroke-dasharray="5 3"/>
     <line x1="30" y1="170" x2="90" y2="110" marker-end="url(#ah)"/><text x="58" y="122">v₀</text><path d="M60 170 A30 30 0 0 0 52 149"/><text x="64" y="162">θ</text>
     <line x1="180" y1="80" x2="180" y2="170" stroke-dasharray="3 3"/><text x="186" y="130">H</text><line x1="40" y1="186" x2="320" y2="186" marker-end="url(#ah)" marker-start="url(#ah)"/><text x="172" y="200">R</text>`, 205);
  addD("structural", "Pratt truss with panel loads", "Diagonals slope toward the centre so they work in tension under gravity load; verticals are in compression. Solve by joints or sections.",
    `${arrow}<polyline points="30,150 330,150"/><polyline points="80,90 280,90"/>
     ${[30, 80, 130, 180, 230, 280, 330].map((x) => `<circle cx="${x}" cy="150" r="3" class="fillA"/>`).join("")}${[80, 130, 180, 230, 280].map((x) => `<line x1="${x}" y1="150" x2="${x}" y2="90"/><circle cx="${x}" cy="90" r="3" class="fillA"/>`).join("")}
     <line x1="30" y1="150" x2="80" y2="90"/><line x1="80" y1="90" x2="130" y2="150"/><line x1="130" y1="90" x2="180" y2="150"/><line x1="230" y1="90" x2="180" y2="150"/><line x1="280" y1="90" x2="230" y2="150"/><line x1="330" y1="150" x2="280" y2="90"/>
     ${[80, 130, 180, 230, 280].map((x) => `<line x1="${x}" y1="40" x2="${x}" y2="84" marker-end="url(#ah)" class="acc"/>`).join("")}<text x="150" y="34">P at each panel point</text>
     <path d="M30 153 l-10 18 h20z"/><circle cx="330" cy="160" r="7"/><text x="22" y="190">pin</text><text x="310" y="190">roller</text>`, 200);
  addD("steel", "Wide-flange (W) section", "Flanges (bf × tf) carry most of the bending; the web (tw) carries shear. Check flange and web slenderness for local buckling.",
    `${arrow}<rect x="120" y="20" width="120" height="16" class="fillA"/><rect x="172" y="36" width="16" height="128" class="fillA"/><rect x="120" y="164" width="120" height="16" class="fillA"/>
     <line x1="120" y1="12" x2="240" y2="12" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="172" y="8">bf</text>
     <line x1="270" y1="20" x2="270" y2="180" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="278" y="104">d</text>
     <text x="248" y="32">tf</text><text x="196" y="104">tw</text><line x1="100" y1="100" x2="260" y2="100" stroke-dasharray="4 3"/><text x="70" y="104">x–x</text>`, 190);
  addD("construction", "CPM network", "The longest path (critical path) sets the project duration. Activities on it have zero float — any delay delays the whole project.",
    `${arrow}${[[30, 100, "1"], [120, 40, "2"], [120, 160, "3"], [220, 100, "4"], [320, 100, "5"]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="16"/><text x="${x - 4}" y="${y + 4}">${n}</text>`).join("")}
     <line x1="44" y1="92" x2="104" y2="48" marker-end="url(#ah)" class="acc" stroke-width="2.5"/><text x="56" y="62">A 4</text>
     <line x1="44" y1="108" x2="104" y2="152" marker-end="url(#ah)"/><text x="56" y="150">B 3</text>
     <line x1="136" y1="48" x2="204" y2="92" marker-end="url(#ah)" class="acc" stroke-width="2.5"/><text x="172" y="60">C 5</text>
     <line x1="136" y1="152" x2="204" y2="108" marker-end="url(#ah)"/><text x="172" y="150">D 2</text>
     <line x1="236" y1="100" x2="302" y2="100" marker-end="url(#ah)" class="acc" stroke-width="2.5"/><text x="258" y="92">E 3</text><text x="120" y="196">Critical path A–C–E = 12 days</text>`, 205);
  addD("env", "Water treatment train", "Surface water goes through coagulation, flocculation, sedimentation, filtration and disinfection before it reaches the tap.",
    `${arrow}${flow(["Intake", "Coag.", "Floc.", "Sedim.", "Filter", "Chlor."], 50)}<text x="20" y="116">Alum makes tiny particles stick into flocs;</text><text x="20" y="134">flocs settle, sand filters, chlorine kills germs.</text>`, 150);
  addD("physics", "Resistors in series and parallel", "Series: R = R₁ + R₂ (same current). Parallel: 1/R = 1/R₁ + 1/R₂ (same voltage).",
    `<line x1="30" y1="40" x2="30" y2="160"/><line x1="22" y1="90" x2="38" y2="90" stroke-width="3"/><line x1="26" y1="100" x2="34" y2="100"/><text x="6" y="80">V</text>
     <polyline points="30,40 100,40 105,30 115,50 125,30 135,50 145,30 150,40 330,40"/><text x="112" y="24">R₁</text>
     <line x1="330" y1="40" x2="330" y2="160"/><line x1="200" y1="40" x2="200" y2="70"/><line x1="280" y1="40" x2="280" y2="70"/>
     <polyline points="200,70 200,80 190,85 210,95 190,105 210,115 200,120 200,160"/><text x="212" y="100">R₂</text>
     <polyline points="280,70 280,80 270,85 290,95 270,105 290,115 280,120 280,160"/><text x="292" y="100">R₃</text><line x1="30" y1="160" x2="330" y2="160"/>
     <text x="60" y="186">R₁ in series with (R₂ ∥ R₃)</text>`, 195);
  addD("chem", "pH scale", "pH = −log[H⁺]. Below 7 is acidic, 7 neutral, above 7 basic. Fresh concrete pore water is about pH 12.5–13, which protects steel from rust.",
    `<defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stop-color="#ef4444"/><stop offset=".5" stop-color="#22c55e"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>
     <rect x="20" y="50" width="320" height="30" style="fill:url(#phg)"/>${Array.from({ length: 15 }, (_, i) => `<text x="${20 + i * 22.4 - 4}" y="100">${i}</text>`).join("")}
     <text x="20" y="40">acidic</text><text x="160" y="40">neutral</text><text x="290" y="40">basic</text>
     <text x="40" y="126">rain ≈ 5.6</text><text x="150" y="126">pure water 7</text><text x="250" y="126">concrete ≈ 12.5</text>`, 140);
  addD("stats", "Normal distribution", "About 68% of values lie within ±1σ of the mean, 95% within ±2σ and 99.7% within ±3σ.",
    `${(() => { const pts = []; for (let i = 0; i <= 60; i++) { const z = -3 + i * 0.1; pts.push(`${180 + z * 50},${170 - 130 * Math.exp(-z * z / 2)}`); } return `<polyline points="${pts.join(" ")}" class="acc" stroke-width="2"/>`; })()}
     <line x1="20" y1="170" x2="340" y2="170"/>${[-2, -1, 0, 1, 2].map((z) => `<line x1="${180 + z * 50}" y1="170" x2="${180 + z * 50}" y2="${170 - 130 * Math.exp(-z * z / 2)}" stroke-dasharray="3 3"/><text x="${180 + z * 50 - 10}" y="186">${z === 0 ? "μ" : (z > 0 ? "+" : "−") + Math.abs(z) + "σ"}</text>`).join("")}
     <text x="160" y="100">68%</text><text x="240" y="150">95% within ±2σ</text>`, 195);
  addD("numerical", "Newton-Raphson iteration", "Draw the tangent at xₙ; where it crosses the x-axis is xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ). It converges fast near the root.",
    `${arrow}${axes(20, 160, 340, 15, "x", "f")}<path d="M60 175 Q200 150 320 30" class="acc" stroke-width="2"/>
     <line x1="290" y1="62" x2="160" y2="160" stroke-dasharray="4 3"/><circle cx="290" cy="62" r="3" class="fillA"/><text x="296" y="66">xₙ</text>
     <text x="146" y="178">xₙ₊₁</text><circle cx="122" cy="160" r="3"/><text x="108" y="150">root</text>`, 190);
  addD("materials", "Stress-strain curve of mild steel", "Straight line up to the yield point (slope = E), a yield plateau, strain hardening up to the ultimate strength, then necking and fracture.",
    `${arrow}${axes(30, 170, 340, 20, "ε", "σ")}<polyline points="30,170 60,70 110,70" class="acc" stroke-width="2"/><path d="M110 70 Q200 10 270 40 Q300 55 315 80" class="acc" stroke-width="2"/>
     <text x="36" y="64">fy</text><text x="190" y="22">fu</text><text x="310" y="96">fracture</text><text x="52" y="130">E</text><text x="66" y="90">plateau</text>`, 190);
  addD("timber", "Grain direction and strength", "Wood is strongest parallel to the grain (along the fibres) and weakest perpendicular to it. Notches and knots on the tension side cut strength sharply.",
    `${arrow}<rect x="60" y="60" width="240" height="60" class="fillA"/>${[70, 80, 90, 100, 110].map((y) => `<path d="M60 ${y} Q180 ${y - 6} 300 ${y}"/>`).join("")}
     <line x1="20" y1="90" x2="56" y2="90" marker-end="url(#ah)" class="acc"/><line x1="340" y1="90" x2="304" y2="90" marker-end="url(#ah)" class="acc"/><text x="110" y="50">parallel to grain — strong</text>
     <line x1="180" y1="20" x2="180" y2="56" marker-end="url(#ah)"/><text x="190" y="148">perpendicular — weak (crushing)</text><line x1="180" y1="160" x2="180" y2="124" marker-end="url(#ah)"/>`, 170);
  addD("prestressed", "Parabolic tendon and load balancing", "A draped tendon with sag h pushes up on the concrete with wb = 8Ph/L², cancelling part of the gravity load.",
    `${arrow}<rect x="30" y="60" width="300" height="60" class="fillA"/><path d="M30 90 Q180 150 330 90" class="acc" stroke-width="2.5"/>
     <line x1="20" y1="90" x2="0" y2="90" marker-end="url(#ah)"/><line x1="340" y1="90" x2="360" y2="90" marker-end="url(#ah)"/><text x="2" y="80">P</text><text x="346" y="80">P</text>
     ${[70, 120, 170, 220, 270].map((x) => `<line x1="${x + 10}" y1="170" x2="${x + 10}" y2="128" marker-end="url(#ah)"/>`).join("")}<text x="130" y="186">wb = 8Ph/L² (upward)</text>
     <line x1="180" y1="90" x2="180" y2="120" stroke-dasharray="3 3"/><text x="186" y="112">h</text>`, 195);
  addD("earthquake", "Design response spectrum", "Short, stiff buildings sit on the flat top (Sa = Sds); longer-period buildings feel less acceleration (Sa = Sd1/T).",
    `${arrow}${axes(30, 170, 340, 20, "T (s)", "Sa")}<polyline points="30,120 70,50 160,50" class="acc" stroke-width="2"/><path d="M160 50 Q220 120 330 150" class="acc" stroke-width="2"/>
     <text x="80" y="42">Sds</text><text x="230" y="110">Sd1/T</text><line x1="70" y1="50" x2="70" y2="170" stroke-dasharray="3 3"/><line x1="160" y1="50" x2="160" y2="170" stroke-dasharray="3 3"/><text x="64" y="186">T₀</text><text x="154" y="186">Ts</text>`, 195);
  addD("bridge", "Parts of a girder bridge", "Superstructure (deck, girders) sits on bearings; substructure (abutments, piers) carries it to the foundation. Expansion joints let the deck move.",
    `<rect x="20" y="50" width="320" height="14" class="fillA"/><rect x="20" y="64" width="320" height="12"/><text x="140" y="44">deck + girders</text>
     <rect x="10" y="80" width="30" height="80"/><rect x="320" y="80" width="30" height="80"/><rect x="168" y="80" width="24" height="80" class="fillA"/>
     ${[30, 180, 330].map((x) => `<rect x="${x - 8}" y="76" width="16" height="6" class="fillA"/>`).join("")}<text x="196" y="120">pier</text><text x="4" y="176">abutment</text><text x="296" y="176">abutment</text>
     <line x1="100" y1="50" x2="100" y2="64" stroke-width="3" class="acc"/><text x="84" y="100">joint</text><text x="200" y="96">bearing</text>`, 185);
  addD("matrix", "Bar element and its stiffness matrix", "Each end has one axial DOF. Element stiffness k = AE/L; the matrix [k −k; −k k] is assembled into the global matrix by DOF numbers.",
    `${arrow}<line x1="60" y1="70" x2="300" y2="70" stroke-width="6" class="acc"/><circle cx="60" cy="70" r="6" class="fillA"/><circle cx="300" cy="70" r="6" class="fillA"/>
     <line x1="60" y1="40" x2="110" y2="40" marker-end="url(#ah)"/><line x1="300" y1="40" x2="350" y2="40" marker-end="url(#ah)"/><text x="70" y="32">u₁, f₁</text><text x="304" y="32">u₂, f₂</text>
     <text x="150" y="96">A, E, L</text><text x="70" y="146">AE/L ·</text><text x="130" y="134">[  1   −1 ]</text><text x="130" y="156">[ −1    1 ]</text><text x="220" y="146">{u₁ u₂} = {f₁ f₂}</text>`, 170);
  addD("geology", "The rock cycle", "Magma cools into igneous rock; weathering and deposition make sedimentary rock; heat and pressure make metamorphic rock; melting closes the loop.",
    `${arrow}${box(130, 10, 100, 34, "Igneous", "fillA")}${box(20, 130, 110, 34, "Sedimentary")}${box(230, 130, 110, 34, "Metamorphic", "fillA")}
     <line x1="140" y1="46" x2="90" y2="126" marker-end="url(#ah)"/><text x="40" y="84">weathering</text><line x1="134" y1="150" x2="226" y2="150" marker-end="url(#ah)"/><text x="140" y="180">heat + pressure</text>
     <line x1="270" y1="126" x2="220" y2="46" marker-end="url(#ah)"/><text x="262" y="84">melting</text>`, 190);
  addD("waterres", "Reservoir storage zones", "Dead storage (below the lowest outlet) holds sediment; useful (live) storage supplies demand; flood storage above the spillway crest absorbs floods.",
    `<polygon points="20,40 300,40 300,180 20,180" class="fillW"/><rect x="300" y="20" width="40" height="160" class="fillA"/>
     <line x1="20" y1="70" x2="300" y2="70" stroke-dasharray="4 3"/><line x1="20" y1="150" x2="300" y2="150" stroke-dasharray="4 3"/>
     <text x="30" y="60">flood storage</text><text x="30" y="114">useful (live) storage</text><text x="30" y="170">dead storage</text>
     <text x="200" y="64">spillway crest</text><text x="200" y="144">min. outlet level</text><text x="306" y="16">dam</text>`, 190);
  addD("coastal", "Groins and longshore drift", "Waves arriving at an angle move sand along the beach. Groins trap sand on the updrift side and starve the downdrift side.",
    `${arrow}<path d="M10 70 Q180 60 350 70" stroke-width="2"/><text x="14" y="56">beach</text><rect x="10" y="70" width="340" height="110" class="fillW"/>
     ${[80, 180, 280].map((x) => `<rect x="${x}" y="66" width="8" height="60" class="fillA"/><polygon points="${x - 50},70 ${x},70 ${x},96" class="fillA"/>`).join("")}
     ${[40, 140, 240].map((x) => `<line x1="${x}" y1="170" x2="${x + 50}" y2="120" marker-end="url(#ah)"/>`).join("")}<line x1="30" y1="104" x2="330" y2="104" marker-end="url(#ah)" class="acc" stroke-dasharray="6 3"/><text x="200" y="160">waves</text><text x="120" y="118">longshore drift</text>`, 190);
  addD("pavement", "Flexible pavement layers", "Load spreads through stronger layers on top to weaker layers below. Each layer's thickness × layer coefficient adds to the structural number.",
    `${[["Asphalt surface", 26, "fillA"], ["Base (crushed aggregate)", 34, ""], ["Subbase", 34, "fillA"], ["Subgrade (natural soil)", 50, ""]].reduce((a, [n, h, c]) => ({ y: a.y + h, s: a.s + `<rect x="40" y="${a.y}" width="280" height="${h}" class="${c}"/><text x="56" y="${a.y + h / 2 + 4}">${n}</text>` }), { y: 30, s: "" }).s}
     <circle cx="180" cy="20" r="10"/><path d="M120 56 L60 174 M240 56 L300 174" stroke-dasharray="4 3"/>`, 185);
  addD("railairport", "Railway track cross-section", "Rails sit on sleepers that keep the gauge; ballast spreads load and drains; subballast and subgrade carry it all.",
    `<rect x="40" y="60" width="280" height="12" class="fillA"/><rect x="90" y="48" width="12" height="12" class="fillA"/><rect x="258" y="48" width="12" height="12" class="fillA"/>
     <polygon points="20,110 60,72 300,72 340,110" class="fillA"/><rect x="10" y="110" width="340" height="22"/><rect x="10" y="132" width="340" height="40" class="fillA"/>
     <line x1="96" y1="36" x2="264" y2="36"/><text x="140" y="30">gauge 1435 mm</text><text x="150" y="68">sleeper</text><text x="150" y="98">ballast</text><text x="150" y="126">subballast</text><text x="150" y="156">subgrade</text>`, 180);
  addD("geomatics", "Vertical aerial photo geometry", "Photo scale S = f/(H − h): focal length over flying height above the ground. Higher ground appears at a larger scale.",
    `${arrow}<line x1="166" y1="30" x2="194" y2="30" stroke-width="3" class="acc"/><text x="200" y="34">photo (negative)</text><circle cx="180" cy="60" r="4" class="fillA"/><text x="190" y="64">lens</text>
     <line x1="166" y1="30" x2="234" y2="200"/><line x1="194" y1="30" x2="126" y2="200"/><text x="150" y="50">f</text>
     <path d="M20 200 L110 200 L140 175 L220 175 L250 200 L340 200" stroke-width="2"/><line x1="300" y1="60" x2="300" y2="200" stroke-dasharray="3 3" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="306" y="134">H</text><text x="176" y="192">h</text><text x="20" y="190">ground</text>`, 210);
  addD("methods", "Bank, loose and compacted volume", "Soil swells when dug (loose) and shrinks when compacted. Haul is based on loose volume; payment is often on bank or compacted volume.",
    `${box(20, 70, 90, 70, "1.00 bank", "fillA")}${box(135, 50, 100, 90, "1.25 loose")}${box(260, 85, 80, 55, "0.90 comp.", "fillA")}
     <text x="20" y="160">in the ground</text><text x="140" y="160">in the truck</text><text x="256" y="160">in the fill</text><text x="80" y="36">example: 25% swell, 10% shrinkage</text>`, 170);
  addD("bldgsys", "P-trap and vent", "The trap holds a water seal that blocks sewer gas. The vent lets air in so the seal is not siphoned out when water drains.",
    `<path d="M80 20 L80 100 Q80 150 130 150 Q180 150 180 110 L180 100 L300 100" stroke-width="10" stroke-linecap="round"/>
     <path d="M80 100 Q80 145 130 145 Q175 145 175 110" stroke="none" class="fillW"/><line x1="240" y1="100" x2="240" y2="20" stroke-width="6"/><text x="248" y="40">vent</text><text x="40" y="40">sink</text><text x="100" y="178">water seal</text><text x="270" y="124">to sewer</text>`, 190);
  addD("mgmt", "S-curve of project progress", "Cumulative cost or progress grows slowly at mobilisation, fast mid-project, then slowly at close-out. Compare actual vs planned to spot delay.",
    `${arrow}${axes(30, 170, 340, 20, "time", "%")}<path d="M30 168 C130 165 160 40 320 30" class="acc" stroke-width="2"/><path d="M30 168 C140 166 170 80 240 66" stroke-dasharray="5 3" stroke-width="2"/>
     <text x="250" y="24">planned</text><text x="246" y="80">actual (behind)</text><line x1="200" y1="62" x2="200" y2="96" stroke-dasharray="2 2"/><text x="206" y="88">slippage</text>`, 190);
  addD("envpro", "Noise from a point source", "Sound spreads over spheres, so the level drops 6 dB each time the distance doubles: L₂ = L₁ − 20 log(r₂/r₁).",
    `<circle cx="60" cy="100" r="8" class="fillA"/>${[[40, "84 dB"], [80, "78 dB"], [160, "72 dB"]].map(([r, l]) => `<path d="M${60 + r * 0.7} ${100 - r * 0.7} A${r} ${r} 0 0 1 ${60 + r * 0.7} ${100 + r * 0.7}" stroke-dasharray="4 3"/><text x="${60 + r + 4}" y="104">${l}</text>`).join("")}
     <text x="20" y="190">source: 90 dB at 1 m → −6 dB per doubling</text>`, 200);
  addD("laws", "Public bidding under RA 9184", "Steps from advertisement to notice to proceed. Bids are opened publicly; the lowest calculated bid goes to post-qualification.",
    `${arrow}${flow(["Advertise", "Pre-bid", "Bid open"], 20)}${flow(["Evaluate", "Post-qual", "Award → NTP"], 90, "")}<line x1="340" y1="56" x2="340" y2="80"/><line x1="340" y1="80" x2="30" y2="80"/><line x1="30" y1="80" x2="30" y2="88" marker-end="url(#ah)"/>`, 135);
  addD("cadbim", "Orthographic projection (third angle)", "Third angle: top view above the front view, right-side view to the right. First angle places them the opposite way.",
    `${box(60, 20, 120, 50, "TOP", "fillA")}${box(60, 90, 120, 70, "FRONT")}${box(200, 90, 70, 70, "RIGHT", "fillA")}
     <line x1="60" y1="80" x2="180" y2="80" stroke-dasharray="3 3"/><line x1="190" y1="90" x2="190" y2="160" stroke-dasharray="3 3"/>`, 175);
  addD("computing", "Flowchart of a design check", "Ovals start and end, parallelograms are input/output, rectangles process, diamonds decide. Loops repeat until the check passes.",
    `${arrow}${box(140, 6, 80, 26, "Start")}<line x1="180" y1="32" x2="180" y2="44" marker-end="url(#ah)"/><polygon points="130,46 240,46 230,72 120,72" class="fillA"/><text x="148" y="64">Input loads</text>
     <line x1="180" y1="72" x2="180" y2="84" marker-end="url(#ah)"/>${box(120, 86, 120, 26, "Compute stress")}<line x1="180" y1="112" x2="180" y2="124" marker-end="url(#ah)"/>
     <polygon points="180,126 230,150 180,174 130,150" class="fillA"/><text x="162" y="154">f ≤ fa?</text><line x1="230" y1="150" x2="290" y2="150" marker-end="url(#ah)"/><text x="244" y="144">yes</text><text x="294" y="154">OK ✓</text>
     <path d="M130 150 L60 150 L60 99 L116 99" marker-end="url(#ah)"/><text x="66" y="144">no: resize</text>`, 180);
  addD("thermo", "Heat flow through a layered wall", "Resistances add in series: R = Rsi + Σ(L/k) + Rse. Then U = 1/R and heat flow Q = U·A·ΔT.",
    `${arrow}<rect x="120" y="30" width="30" height="130" class="fillA"/><rect x="150" y="30" width="60" height="130"/><rect x="210" y="30" width="20" height="130" class="fillA"/>
     <text x="40" y="60">inside 24 °C</text><text x="250" y="60">outside 34 °C</text><line x1="320" y1="100" x2="40" y2="100" marker-end="url(#ah)" class="acc" stroke-width="2"/><text x="120" y="182">plaster | block | plaster</text><text x="250" y="120">heat in</text>`, 190);
  addD("tunnel", "Tunnel cross-section", "Crown is the top, invert the bottom. Rock bolts pin loose rock; shotcrete and a concrete lining form the support ring.",
    `<path d="M60 170 L60 100 A120 100 0 0 1 300 100 L300 170 Z" class="fillA"/><path d="M80 170 L80 102 A100 82 0 0 1 280 102 L280 170 Z" style="fill:var(--panel)"/>
     ${[[100, 60], [180, 20], [260, 60], [70, 120], [290, 120]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${(x - 180) * 0.75 + 180}" y2="${(y - 110) * 0.6 + 110}" stroke-width="3"/>`).join("")}
     <text x="164" y="12">crown</text><text x="164" y="164">invert</text><text x="200" y="60">rock bolts</text><text x="120" y="128">lining</text><line x1="40" y1="170" x2="320" y2="170"/>`, 180);
  addD("offshore", "Fixed jacket platform", "A steel lattice jacket is pinned to the seabed with piles. Waves load the legs (Morison equation); the splash zone corrodes fastest.",
    `<rect x="110" y="20" width="140" height="20" class="fillA"/><text x="150" y="14">topsides</text><path d="M0 70 Q30 60 60 70 T120 70 T180 70 T240 70 T300 70 T360 70" class="acc" stroke-width="2"/>
     <rect x="0" y="70" width="360" height="100" class="fillW"/><line x1="0" y1="170" x2="360" y2="170" stroke-width="2"/>
     <line x1="130" y1="40" x2="100" y2="190"/><line x1="230" y1="40" x2="260" y2="190"/>${[80, 120, 160].map((y) => { const d = (y - 40) * 0.2; return `<line x1="${130 - d}" y1="${y}" x2="${230 + d}" y2="${y}"/>`; }).join("")}
     <line x1="124" y1="80" x2="238" y2="120"/><line x1="118" y1="120" x2="246" y2="160"/><text x="270" y="90">splash zone</text><text x="270" y="190">piles</text>`, 200);
  addD("sustain", "Life cycle of a building", "Life-cycle assessment counts impacts at every stage, from raw materials to demolition and recycling.",
    `${arrow}${box(130, 10, 100, 30, "Materials", "fillA")}${box(250, 80, 100, 30, "Construction")}${box(130, 150, 100, 30, "Use", "fillA")}${box(10, 80, 100, 30, "End of life")}
     <line x1="232" y1="30" x2="280" y2="76" marker-end="url(#ah)"/><line x1="280" y1="112" x2="232" y2="158" marker-end="url(#ah)"/><line x1="128" y1="158" x2="80" y2="112" marker-end="url(#ah)"/><line x1="80" y1="76" x2="128" y2="30" marker-end="url(#ah)"/><text x="40" y="54">recycle</text>`, 190);
  addD("drr", "Disaster risk triangle", "Risk = Hazard × Exposure × Vulnerability. Remove or shrink any side (e.g. relocate, retrofit, warn early) and risk drops.",
    `<polygon points="180,20 330,170 30,170" class="fillA"/><text x="160" y="120">RISK</text><text x="150" y="14">Hazard</text><text x="10" y="190">Exposure</text><text x="270" y="190">Vulnerability</text>`, 195);
  addD("research", "Chapters of a CE thesis", "The usual five-chapter format in Philippine universities.",
    `${["1  Introduction & problem", "2  Related literature", "3  Methodology", "4  Results & discussion", "5  Conclusions & recommendations"].map((n, i) => box(40, 8 + i * 34, 280, 28, n, i % 2 ? "" : "fillA")).join("")}`, 180);
  addD("masonry", "Reinforced CHB wall", "Vertical bars go in grouted cells; horizontal bars sit in bond-beam courses; a lintel spans over each opening.",
    `${Array.from({ length: 7 }, (_, r) => Array.from({ length: 8 }, (_, c) => `<rect x="${20 + c * 40 + (r % 2 ? 20 : 0)}" y="${20 + r * 20}" width="40" height="20"/>`).join("")).join("")}
     <rect x="140" y="80" width="80" height="80" style="fill:var(--panel)"/><rect x="128" y="64" width="104" height="16" class="fillA"/><text x="160" y="76">lintel</text>
     ${[60, 260, 340].map((x) => `<line x1="${x}" y1="20" x2="${x}" y2="160" class="acc" stroke-width="2.5"/>`).join("")}<line x1="20" y1="30" x2="360" y2="30" class="acc" stroke-width="2.5"/><text x="20" y="178">vertical bars in grouted cells · bond beam at top</text>`, 185);
  addD("slabs", "One-way vs two-way slab", "If the long span ÷ short span is 2 or more, load goes mostly the short way (one-way). Below 2, it goes both ways (two-way).",
    `${arrow}<rect x="20" y="40" width="200" height="70" class="fillA"/><line x1="120" y1="44" x2="120" y2="106" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="40" y="130">one-way: L/S ≥ 2</text>
     <rect x="250" y="30" width="90" height="90" class="fillA"/><line x1="295" y1="34" x2="295" y2="116" marker-start="url(#ah)" marker-end="url(#ah)"/><line x1="254" y1="75" x2="336" y2="75" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="250" y="140">two-way: L/S &lt; 2</text>`, 150);
  addD("groundimp", "Preloading with vertical drains", "A surcharge fill squeezes water from soft clay. Prefabricated vertical drains shorten the drainage path, so consolidation takes months instead of years.",
    `${arrow}<polygon points="60,40 300,40 330,70 30,70" class="fillA"/><text x="140" y="60">surcharge fill</text><rect x="20" y="70" width="320" height="100" class="fillW"/><text x="26" y="166">soft clay</text>
     ${[80, 140, 200, 260].map((x) => `<line x1="${x}" y1="70" x2="${x}" y2="160" stroke-width="3" class="acc"/><line x1="${x + 26}" y1="120" x2="${x + 4}" y2="120" marker-end="url(#ah)"/><line x1="${x - 26}" y1="120" x2="${x - 4}" y2="120" marker-end="url(#ah)"/>`).join("")}<text x="222" y="186">PVDs: water flows sideways</text>`, 195);
  addD("pipes", "Energy and hydraulic grade lines", "The EGL sits v²/2g above the HGL. Both drop along the pipe by the friction head loss hf; the HGL is the level water would rise to in a piezometer.",
    `${arrow}<rect x="10" y="40" width="50" height="130" class="fillW"/><rect x="60" y="140" width="290" height="16" class="fillA"/>
     <line x1="10" y1="40" x2="340" y2="80" class="acc" stroke-width="2"/><line x1="10" y1="56" x2="340" y2="96" stroke-dasharray="5 3" stroke-width="2"/><text x="270" y="64">EGL</text><text x="270" y="110">HGL</text>
     <line x1="200" y1="57" x2="200" y2="74" /><text x="206" y="70">v²/2g</text><line x1="160" y1="138" x2="160" y2="70" stroke-dasharray="2 3"/><text x="120" y="186">hf = drop in EGL over length L</text>`, 195);
  addD("retrofit", "Column jacketing", "A new RC jacket with its own bars and ties wraps the old column, increasing area, confinement and shear strength.",
    `<rect x="100" y="20" width="160" height="160" class="fillA"/><rect x="140" y="60" width="80" height="80" style="fill:var(--panel)"/><text x="148" y="104">old column</text>
     ${[110, 180, 250].flatMap((x) => [30, 100, 170].map((y) => (x === 180 && y === 100) ? "" : `<circle cx="${x}" cy="${y}" r="4" class="fillA"/>`)).join("")}<rect x="108" y="28" width="144" height="144" stroke-dasharray="4 3"/>
     <text x="270" y="40">new jacket</text><text x="270" y="60">+ bars + ties</text>`, 190);
  addD("urban", "Floor area ratio and coverage", "FAR = total floor area ÷ lot area. Coverage limits the footprint, so a 50% coverage and FAR 2.5 allows 5 storeys.",
    `<rect x="40" y="160" width="280" height="10" class="fillA"/><text x="140" y="186">lot area A</text>${Array.from({ length: 5 }, (_, i) => `<rect x="110" y="${130 - i * 28}" width="140" height="28" class="${i % 2 ? "" : "fillA"}"/>`).join("")}
     <text x="260" y="60">5 floors × 0.5A</text><text x="260" y="80">= 2.5A → FAR 2.5</text>`, 195);
})();
