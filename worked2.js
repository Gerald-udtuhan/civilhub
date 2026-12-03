// CivilHub — more worked examples (every remaining subject) and more diagrams.
// Loaded after worked.js; adds to WORKED and DIAGRAMS.

(function () {
  const addW = (id, list) => { WORKED[id] = (WORKED[id] || []).concat(list); };
  const addD = (id, list) => { DIAGRAMS[id] = (DIAGRAMS[id] || []).concat(list); };

  addW("math", [
    { t: "Modulus and argument of a complex number", p: "Write z = 3 + 4i in polar form.",
      s: [["Modulus.", f`r = \sqrt{3^2 + 4^2} = 5`], ["Argument.", f`\theta = \tan^{-1}\frac{4}{3} = 53.13^\circ`]], a: "z = 5∠53.13° = 5(cos 53.13° + i sin 53.13°)" },
    { t: "Laplace transform", p: "Find the Laplace transform of f(t) = 3e^(2t).",
      s: [["Use linearity and L{e^(at)} = 1/(s − a).", f`\mathcal{L}\{3e^{2t}\} = 3\cdot\frac{1}{s-2}`]], a: "F(s) = 3/(s − 2), for s > 2" },
  ]);
  addW("physics", [
    { t: "Resistors in parallel", p: "Resistors of 2 Ω, 3 Ω and 6 Ω are connected in parallel to a 12 V source. Find the total resistance, current and power.",
      s: [["Equivalent resistance.", f`\frac{1}{R} = \frac{1}{2} + \frac{1}{3} + \frac{1}{6} = 1 \Rightarrow R = 1\ \Omega`], ["Total current (Ohm's law).", f`I = \frac{V}{R} = \frac{12}{1} = 12\ A`], ["Power.", f`P = VI = 12(12) = 144\ W`]], a: "R = 1 Ω, I = 12 A, P = 144 W" },
  ]);
  addW("chem", [
    { t: "Dilution of a solution", p: "How much 5 M stock solution is needed to make 2 L of 0.5 M solution?",
      s: [["Moles stay the same when diluting.", f`C_1V_1 = C_2V_2`], ["Solve for V₁.", f`V_1 = \frac{0.5(2)}{5} = 0.2\ L`]], a: "200 mL of stock, topped up with water to 2 L" },
  ]);
  addW("stats", [
    { t: "Mean, standard deviation and CV", p: "Five cylinder tests give 20, 22, 24, 26 and 28 MPa. Find the mean, sample standard deviation and coefficient of variation.",
      s: [["Mean.", f`\bar{x} = \frac{20+22+24+26+28}{5} = 24\ MPa`], ["Sample standard deviation.", f`s = \sqrt{\frac{16+4+0+4+16}{5-1}} = \sqrt{10} = 3.162\ MPa`], ["Coefficient of variation.", f`CV = \frac{s}{\bar{x}} = \frac{3.162}{24} = 13.18\%`]], a: "Mean = 24 MPa, s = 3.162 MPa, CV = 13.18%" },
  ]);
  addW("numerical", [
    { t: "Newton-Raphson method", p: "Find √2 by solving x² − 2 = 0 with Newton-Raphson, starting at x₀ = 1.",
      s: [["Iteration formula with f'(x) = 2x.", f`x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n}`], ["First step.", f`x_1 = 1 - \frac{-1}{2} = 1.5`], ["Second step.", f`x_2 = 1.5 - \frac{0.25}{3} = 1.41667`], ["Third step.", f`x_3 = 1.41667 - \frac{0.006944}{2.83333} = 1.414216`]], a: "x ≈ 1.41421 (√2) after 3 steps" },
  ]);
  addW("materials", [
    { t: "Water from the water-cement ratio", p: "A mix uses 350 kg of cement per m³ at w/c = 0.50. How much water is needed?",
      s: [["Water = w/c × cement.", f`W = 0.50(350) = 175\ kg`]], a: "175 kg ≈ 175 L of water per m³" },
  ]);
  addW("timber", [
    { t: "Bending stress in a timber joist", p: "A 100 × 200 mm timber beam spans 3 m and carries 3 kN/m. Find the bending stress.",
      s: [["Maximum moment.", f`M = \frac{wL^2}{8} = \frac{3(3)^2}{8} = 3.375\ kN\cdot m`], ["Section modulus.", f`S = \frac{bd^2}{6} = \frac{100(200)^2}{6} = 666\,667\ mm^3`], ["Bending stress.", f`f_b = \frac{M}{S} = \frac{3.375\times10^6}{666\,667} = 5.06\ MPa`]], a: "fb = 5.06 MPa — compare with the allowable stress of the wood grade" },
  ]);
  addW("prestressed", [
    { t: "Stresses from eccentric prestress", p: "A 300 × 400 mm beam has P = 1000 kN at e = 100 mm below the centroid. Find top and bottom stresses (ignore self-weight; compression +).",
      s: [["Axial part.", f`\frac{P}{A} = \frac{1\,000\,000}{120\,000} = 8.333\ MPa`], ["Bending part.", f`\frac{Pe}{S} = \frac{1\,000\,000(100)}{8\times10^6} = 12.5\ MPa`], ["Top fibre.", f`f_{top} = 8.333 - 12.5 = -4.167\ MPa`], ["Bottom fibre.", f`f_{bot} = 8.333 + 12.5 = 20.833\ MPa`]], a: "Top = 4.167 MPa tension, bottom = 20.833 MPa compression" },
  ]);
  addW("bridge", [
    { t: "Expansion joint movement", p: "A 40 m steel girder (α = 11.7 × 10⁻⁶ /°C) has a 30 °C temperature range. Find the joint movement.",
      s: [["Thermal movement.", f`\Delta = \alpha L\Delta T = 11.7\times10^{-6}(40\,000)(30)`]], a: "Δ = 14.04 mm — pick a joint rated above this" },
  ]);
  addW("matrix", [
    { t: "Stiffness of an axial member", p: "A bar has A = 500 mm², E = 200 GPa, L = 2 m. Find its stiffness and the displacement under 50 kN.",
      s: [["Axial stiffness.", f`k = \frac{AE}{L} = \frac{500(200\,000)}{2000} = 50\,000\ N/mm = 50\ kN/mm`], ["Solve P = ku.", f`u = \frac{P}{k} = \frac{50}{50} = 1\ mm`]], a: "k = 50 kN/mm, u = 1 mm" },
  ]);
  addW("structural", [
    { t: "Plastic collapse load", p: "A fixed-fixed steel beam spans 8 m. Z = 992 × 10³ mm³ and Fy = 250 MPa. Find the uniform collapse load.",
      s: [["Plastic moment.", f`M_p = F_yZ = 250(992\times10^3) = 248\ kN\cdot m`], ["Hinges at both ends and midspan.", f`w_c = \frac{16M_p}{L^2} = \frac{16(248)}{8^2}`]], a: "wc = 62 kN/m" },
  ]);
  addW("steel", [
    { t: "Fillet weld strength", p: "An 8 mm fillet weld, 200 mm long, uses E70 electrodes (FEXX = 482 MPa). Find its LRFD design strength.",
      s: [["Effective throat.", f`t_e = 0.707(8) = 5.656\ mm`], ["Design strength.", f`\phi R_n = 0.75(0.60)(482)(5.656)(200) = 245\,400\ N`]], a: "φRn = 245.4 kN" },
  ]);
  addW("geotech", [
    { t: "Triaxial test on sand", p: "Dry sand (c = 0, φ = 30°) is tested in a CD triaxial test at σ₃ = 100 kPa. Find σ₁ at failure and the deviator stress.",
      s: [["Mohr-Coulomb for c = 0.", f`\sigma_1 = \sigma_3\tan^2(45^\circ + 15^\circ) = 100(3)`], ["Deviator stress.", f`\Delta\sigma = \sigma_1 - \sigma_3 = 300 - 100`]], a: "σ₁ = 300 kPa, deviator = 200 kPa" },
  ]);
  addW("geology", [
    { t: "Rock quality designation", p: "In a 1.5 m core run, the pieces 100 mm or longer add up to 1.05 m. Find RQD and the rock quality.",
      s: [["RQD formula.", f`RQD = \frac{\sum \text{pieces} \ge 100\ mm}{\text{run length}} = \frac{1.05}{1.5}`]], a: "RQD = 70% → fair rock (50–75%)" },
  ]);
  addW("waterres", [
    { t: "Irrigation duty and delta", p: "A crop has a base period of 120 days and a duty of 1000 ha/m³/s. Find the depth of water (delta).",
      s: [["Delta in cm.", f`\Delta = \frac{864B}{D} = \frac{864(120)}{1000}`]], a: "Δ = 103.68 cm" },
  ]);
  addW("coastal", [
    { t: "Shallow-water wave speed", p: "How fast does a wave travel in water 2 m deep (shallow water)?",
      s: [["Shallow-water celerity.", f`c = \sqrt{gh} = \sqrt{9.81(2)}`]], a: "c = 4.43 m/s" },
  ]);
  addW("pavement", [
    { t: "Fourth-power law", p: "How much more damage does a 120 kN axle cause than the 80 kN standard axle?",
      s: [["Load equivalency factor.", f`LEF = \left(\frac{120}{80}\right)^4 = 1.5^4`]], a: "LEF = 5.06 — one pass equals about 5 standard axles" },
  ]);
  addW("railairport", [
    { t: "Runway length for elevation", p: "The basic runway length is 2000 m. Correct it for an airport 300 m above sea level (ICAO: +7% per 300 m).",
      s: [["Elevation correction.", f`L = 2000\left(1 + 0.07\cdot\frac{300}{300}\right)`]], a: "L = 2140 m (before temperature and slope corrections)" },
  ]);
  addW("geomatics", [
    { t: "Photo scale", p: "A camera with f = 152 mm flies 1520 m above the ground. Find the photo scale.",
      s: [["Scale = focal length / flying height.", f`S = \frac{f}{H} = \frac{0.152}{1520} = \frac{1}{10\,000}`]], a: "Scale 1 : 10 000" },
  ]);
  addW("methods", [
    { t: "Truck trips with swell", p: "100 m³ of bank soil swells 25% when dug. How many trips does a 10 m³ truck need?",
      s: [["Loose volume.", f`V_L = 100(1.25) = 125\ m^3`], ["Trips (round up).", f`n = \frac{125}{10} = 12.5 \rightarrow 13`]], a: "13 trips" },
  ]);
  addW("bldgsys", [
    { t: "Air-conditioning capacity", p: "A room has a cooling load of 10.55 kW. What size of aircon in tons of refrigeration (TR)?",
      s: [["1 TR = 3.517 kW.", f`TR = \frac{10.55}{3.517}`]], a: "3 TR" },
  ]);
  addW("envpro", [
    { t: "Noise drop with distance", p: "A generator measures 90 dB at 10 m. What is the level at 40 m (point source)?",
      s: [["Inverse-square law.", f`L_2 = L_1 - 20\log\frac{r_2}{r_1} = 90 - 20\log4`]], a: "L₂ = 77.96 dB (−6 dB per doubling of distance)" },
  ]);
  addW("env", [
    { t: "Settling tank detention time", p: "A 500 m³ settling tank with 100 m² surface treats 2000 m³/day. Find the detention time and overflow rate.",
      s: [["Detention time.", f`t = \frac{V}{Q} = \frac{500}{2000} = 0.25\ day`], ["Overflow rate.", f`v_o = \frac{Q}{A} = \frac{2000}{100}`]], a: "t = 6 h, overflow rate = 20 m³/m²/day" },
  ]);
  addW("thermo", [
    { t: "U-value of a wall", p: "A 150 mm hollow block wall (k = 0.6 W/m·K) has Rsi = 0.13 and Rse = 0.04 m²K/W. Find the U-value.",
      s: [["Total thermal resistance.", f`R = 0.13 + \frac{0.15}{0.6} + 0.04 = 0.42\ m^2K/W`], ["U-value.", f`U = \frac{1}{R} = \frac{1}{0.42}`]], a: "U = 2.38 W/m²K" },
  ]);
  addW("tunnel", [
    { t: "Stress around a circular tunnel", p: "A circular tunnel is 200 m deep in rock with γ = 26 kN/m³. Assume equal in-situ stresses. Find the vertical stress and the hoop stress at the wall.",
      s: [["In-situ vertical stress.", f`\sigma_v = \gamma z = 26(200) = 5200\ kPa = 5.2\ MPa`], ["Hoop stress at the wall (Kirsch, K = 1).", f`\sigma_\theta = 2p = 2(5.2)`]], a: "σv = 5.2 MPa, σθ = 10.4 MPa" },
  ]);
  addW("dams", [
    { t: "Gravity dam stability", p: "A triangular concrete dam (γ = 23.5 kN/m³) is 20 m high with a 15 m base and vertical upstream face; water reaches the top. Find FS against overturning and sliding (μ = 0.7, ignore uplift), per metre.",
      s: [["Weight and its arm from the toe.", f`W = \tfrac12(15)(20)(23.5) = 3525\ kN,\ \ x = \tfrac23(15) = 10\ m`], ["Water thrust and its arm.", f`P = \tfrac12(9.81)(20)^2 = 1962\ kN,\ \ y = \tfrac{20}{3} = 6.667\ m`], ["Overturning.", f`FS_o = \frac{3525(10)}{1962(6.667)} = \frac{35\,250}{13\,080} = 2.70`], ["Sliding.", f`FS_s = \frac{\mu W}{P} = \frac{0.7(3525)}{1962} = 1.26`]], a: "FSo = 2.70 (OK > 1.5), FSs = 1.26 (low — add shear keys or check with c)" },
  ]);
  addW("offshore", [
    { t: "Deep-water wavelength", p: "A wave has a period of 8 s. Find its deep-water wavelength and speed.",
      s: [["Wavelength.", f`L_0 = \frac{gT^2}{2\pi} = 1.56(8)^2 = 99.92\ m`], ["Speed.", f`C_0 = \frac{L_0}{T} = \frac{99.92}{8}`]], a: "L₀ = 99.9 m, C₀ = 12.49 m/s" },
  ]);
  addW("its", [
    { t: "Webster optimum cycle", p: "An intersection has total lost time L = 12 s and sum of critical flow ratios Y = 0.6. Find the optimum cycle.",
      s: [["Webster's formula.", f`C_0 = \frac{1.5L + 5}{1 - Y} = \frac{1.5(12) + 5}{1 - 0.6} = \frac{23}{0.4} = 57.5\ s`]], a: "Use C = 58 s (round up)" },
  ]);
  addW("sustain", [
    { t: "Rainwater harvesting", p: "A 100 m² roof (C = 0.8) gets 2000 mm of rain a year. How much water can be collected?",
      s: [["Volume = C × rainfall × area.", f`V = 0.8(2.0)(100)`]], a: "V = 160 m³ per year" },
  ]);
  addW("drr", [
    { t: "Return period from probability", p: "A design earthquake has a 10% chance of being exceeded in 50 years. Find its return period.",
      s: [["Probability of exceedance.", f`P = 1 - e^{-t/T} \Rightarrow T = \frac{-t}{\ln(1 - P)}`], ["Substitute.", f`T = \frac{-50}{\ln 0.9} = 474.6`]], a: "T ≈ 475 years" },
  ]);
  addW("research", [
    { t: "Sample size (Slovin)", p: "A survey covers N = 5000 residents with a 5% margin of error. How many respondents?",
      s: [["Slovin's formula.", f`n = \frac{N}{1 + Ne^2} = \frac{5000}{1 + 5000(0.05)^2} = \frac{5000}{13.5} = 370.4`]], a: "n = 371 respondents (round up)" },
  ]);
  addW("lateral", [
    { t: "Shear distribution by rigidity", p: "Three shear walls with rigidities 2, 3 and 5 share a storey shear of 1000 kN (rigid diaphragm, no torsion).",
      s: [["Each wall takes its share of total rigidity.", f`V_i = \frac{R_i}{\sum R}V,\ \ \sum R = 10`], ["Wall shears.", f`V_1 = 200,\ V_2 = 300,\ V_3 = 500\ kN`]], a: "200 kN, 300 kN and 500 kN" },
  ]);
  addW("masonry", [
    { t: "Number of CHB", p: "A 10 × 2.4 m wall has a 0.9 × 2.1 m door and a 1.2 × 1.2 m window. How many CHB (12.5 pcs/m²)?",
      s: [["Net wall area.", f`A = 24 - 1.89 - 1.44 = 20.67\ m^2`], ["Number of blocks.", f`n = 20.67(12.5) = 258.4`]], a: "259 pcs (add 5% for breakage → 272)" },
  ]);
  addW("laws", [
    { t: "Liquidated damages (RA 9184)", p: "A ₱2,000,000 contract is 15 days late. Liquidated damages are 1/10 of 1% of the contract cost per day.",
      s: [["Daily rate × cost × days.", f`LD = 0.001(2\,000\,000)(15)`]], a: "LD = ₱30,000" },
  ]);
  addW("cadbim", [
    { t: "Reading a scaled drawing", p: "On a 1:100 plan, a room measures 45 mm. What is its real length?",
      s: [["Real = drawing × scale.", f`L = 45(100) = 4500\ mm`]], a: "4.5 m" },
  ]);
  addW("transplan", [
    { t: "Gravity model trip distribution", p: "Zone 1 produces 1000 trips. Zone A attracts 600 (t = 10 min), zone B attracts 400 (t = 20 min). Use F = 1/t².",
      s: [["Attraction × friction.", f`A_AF_A = 600(0.01) = 6,\ \ A_BF_B = 400(0.0025) = 1`], ["Share the productions.", f`T_A = 1000\cdot\frac{6}{7} = 857,\ \ T_B = 1000\cdot\frac{1}{7} = 143`]], a: "857 trips to A, 143 trips to B" },
  ]);
  addW("drainage", [
    { t: "Full-flow capacity of a storm pipe", p: "A 600 mm concrete pipe (n = 0.013) is laid at 0.5%. Find its full-flow capacity.",
      s: [["Area and hydraulic radius.", f`A = \frac{\pi(0.6)^2}{4} = 0.2827\ m^2,\ \ R = \frac{D}{4} = 0.15\ m`], ["Manning.", f`Q = \frac{1}{0.013}(0.2827)(0.15)^{2/3}(0.005)^{1/2}`]], a: "Q = 0.434 m³/s (v = 1.54 m/s — self-cleansing)" },
  ]);
  addW("retrofit", [
    { t: "Core test acceptance", p: "f'c = 28 MPa. Three cores test 25, 24 and 22 MPa. Is the concrete acceptable (ACI 318)?",
      s: [["Average of cores vs 0.85f'c.", f`\bar{f} = \frac{25+24+22}{3} = 23.67 < 0.85(28) = 23.8\ MPa`], ["Each core vs 0.75f'c.", f`22 \ge 0.75(28) = 21\ MPa\ \checkmark`]], a: "Not acceptable — the average fails, so investigate or strengthen" },
  ]);
  addW("urban", [
    { t: "Population projection", p: "A town of 50 000 grows geometrically at 2% a year. Project the population in 10 years.",
      s: [["Geometric growth.", f`P_{10} = 50\,000(1.02)^{10} = 50\,000(1.219)`]], a: "P ≈ 60 950" },
  ]);

  // ---------- more diagrams ----------
  addD("its", [{ title: "Speed-flow-density (Greenshields)", caption: "Flow q = k·v rises to a maximum qmax = vf·kj/4 at half the jam density, then falls as traffic gets congested.",
    svg: svg(`${arrow}<line x1="40" y1="170" x2="330" y2="170" marker-end="url(#ah)"/><line x1="40" y1="170" x2="40" y2="20" marker-end="url(#ah)"/>
      <path d="M40 170 Q175 -30 310 170" class="acc" stroke-width="2"/><line x1="175" y1="70" x2="175" y2="170" stroke-dasharray="3 3"/>
      <text x="182" y="66">qmax</text><text x="160" y="186">kj/2</text><text x="300" y="186">kj</text><text x="320" y="160">k</text><text x="14" y="30">q</text>
      <text x="70" y="120">free flow</text><text x="230" y="120">congested</text>`, 195) }]);
  addD("hydro", [{ title: "Storm hydrograph", caption: "Discharge rises after rainfall, peaks after the lag time, then recedes. Direct runoff sits above the base flow.",
    svg: svg(`${arrow}<g class="acc">${[60, 75, 90, 105].map((x) => `<rect x="${x}" y="20" width="12" height="${[20, 34, 26, 12][(x - 60) / 15]}" class="fillW"/>`).join("")}</g>
      <line x1="40" y1="180" x2="330" y2="180" marker-end="url(#ah)"/><line x1="40" y1="180" x2="40" y2="20" marker-end="url(#ah)"/>
      <path d="M40 160 L100 158 Q140 60 160 60 Q190 62 230 140 Q270 160 320 162" class="acc" stroke-width="2"/>
      <path d="M40 160 L100 158 L320 155" stroke-dasharray="4 3"/><text x="250" y="172">base flow</text><text x="166" y="56">peak</text>
      <line x1="84" y1="70" x2="160" y2="70" stroke-dasharray="2 3" marker-end="url(#ah)"/><text x="100" y="84">lag</text>
      <text x="310" y="196">t</text><text x="14" y="30">Q</text><text x="125" y="32">rain</text>`) }]);
  addD("lateral", [{ title: "Centre of mass vs centre of rigidity", caption: "When the storey shear (through CM) does not pass through the centre of rigidity (CR), eccentricity e causes torsion Vt = V·e.",
    svg: svg(`${arrow}<rect x="60" y="30" width="240" height="140"/>
      <rect x="64" y="60" width="10" height="80" class="fillA"/><rect x="286" y="80" width="10" height="40" class="fillA"/><rect x="120" y="34" width="80" height="10" class="fillA"/><rect x="120" y="156" width="80" height="10" class="fillA"/>
      <circle cx="180" cy="100" r="5" class="fillA"/><text x="188" y="96">CM</text>
      <circle cx="140" cy="100" r="5"/><text x="112" y="118">CR</text>
      <line x1="140" y1="132" x2="180" y2="132"/><text x="154" y="146">e</text>
      <line x1="180" y1="190" x2="180" y2="108" marker-end="url(#ah)" class="acc"/><text x="186" y="186">V</text>`, 200) }]);
  addD("transplan", [{ title: "Four-step travel demand model", caption: "Each step feeds the next: how many trips, where they go, by which mode, and on which routes.",
    svg: svg(`${arrow}${["Trip generation", "Trip distribution", "Modal split", "Traffic assignment"].map((n, i) => `<rect x="90" y="${10 + i * 48}" width="180" height="32" rx="6" class="${i % 2 ? "" : "fillA"}"/><text x="${180 - n.length * 3.2}" y="${31 + i * 48}">${n}</text>${i < 3 ? `<line x1="180" y1="${42 + i * 48}" x2="180" y2="${56 + i * 48}" marker-end="url(#ah)"/>` : ""}`).join("")}
      <text x="280" y="31">how many</text><text x="280" y="79">where to</text><text x="280" y="127">which mode</text><text x="280" y="175">which route</text>`, 200) }]);
  addD("drainage", [{ title: "Culvert under a road", caption: "Headwater HW at the inlet drives flow through the barrel. Inlet control: the entrance limits flow; outlet control: barrel friction and tailwater TW limit it.",
    svg: svg(`${arrow}<polygon points="70,150 130,60 230,60 290,150" class="fillA"/><text x="146" y="54">road</text><line x1="130" y1="60" x2="230" y2="60" stroke-width="3"/>
      <line x1="10" y1="160" x2="350" y2="160"/><rect x="70" y="128" width="220" height="22" fill="var(--panel)"/><text x="160" y="144">barrel</text>
      <polygon points="10,90 85,90 70,128 70,160 10,160" class="fillW"/><line x1="10" y1="90" x2="85" y2="90" class="acc" stroke-width="2"/>
      <polygon points="290,138 350,138 350,160 290,160" class="fillW"/><line x1="290" y1="138" x2="350" y2="138" class="acc" stroke-width="2"/>
      <line x1="40" y1="158" x2="40" y2="93" marker-end="url(#ah)"/><line x1="40" y1="93" x2="40" y2="158" marker-end="url(#ah)"/><text x="16" y="84">HW</text><text x="316" y="132">TW</text>
      <line x1="92" y1="139" x2="130" y2="139" marker-end="url(#ah)" class="acc"/><text x="10" y="186">inlet</text><text x="300" y="186">outlet</text>`, 195) }]);
  addD("geotech", [{ title: "Mohr circle at failure (triaxial)", caption: "The circle from σ₃ to σ₁ touches the failure envelope τ = c + σ tan φ. For sand (c = 0, φ = 30°) at σ₃ = 100 kPa, σ₁ = 300 kPa.",
    svg: svg(`${arrow}<line x1="20" y1="170" x2="340" y2="170" marker-end="url(#ah)"/><line x1="20" y1="170" x2="20" y2="20" marker-end="url(#ah)"/>
      <path d="M100 170 A80 80 0 0 1 260 170" class="acc" stroke-width="2"/><line x1="20" y1="170" x2="320" y2="-3" stroke-dasharray="5 3"/>
      <text x="92" y="186">σ₃</text><text x="252" y="186">σ₁</text><text x="330" y="186">σ</text><text x="10" y="30">τ</text>
      <text x="270" y="40">τ = σ tan φ</text><text x="60" y="160">φ</text><circle cx="180" cy="170" r="3" class="fillA"/>`, 195) }]);
})();
