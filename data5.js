// CivilHub — last gap topics: complex numbers & Laplace, plastic analysis, virtual work,
// welds & bolts, cold-formed steel, triaxial tests, sheet piles & dewatering, bridge bearings,
// value engineering & OSH, plus new subjects: transportation planning, urban drainage & culverts,
// structural assessment/retrofit/forensics, and urban & land-use planning.
// Loaded after fil.js so it can add Filipino notes too. Notes are [English, Filipino] pairs.

(function () {
  const find = (id) => SUBJECTS.find((s) => s.id === id);
  function addTo(id, { topics = [], notes = [], formulas = [] }) {
    const s = find(id); if (!s) return;
    topics.forEach((tp) => { if (!s.topics.includes(tp)) s.topics.push(tp); });
    FIL[id] = FIL[id] || { d: "", n: [] };
    while (FIL[id].n.length < s.notes.length) FIL[id].n.push("");
    notes.forEach(([en, fil]) => { s.notes.push(en); FIL[id].n.push(fil); });
    s.formulas.push(...formulas);
  }
  function addSubject(sub, filDesc, notes) {
    sub.notes = notes.map(([en]) => en);
    SUBJECTS.push(sub);
    FIL[sub.id] = { d: filDesc, n: notes.map(([, fil]) => fil) };
  }

  // ---------- additions to existing subjects ----------
  addTo("math", {
    topics: ["Complex numbers", "Laplace transforms", "Analytic geometry (conic sections)", "Spherical trigonometry"],
    notes: [
      ["A complex number z = a + bi has modulus r = √(a² + b²) and argument θ = tan⁻¹(b/a).", "Ang complex number z = a + bi ay may modulus r = √(a² + b²) at argument θ = tan⁻¹(b/a)."],
      ["Laplace transforms turn differential equations into algebra — solve in s, then invert.", "Ginagawang algebra ng Laplace transform ang differential equations — i-solve sa s, saka i-invert."],
      ["Conic sections by eccentricity: circle e = 0, ellipse e < 1, parabola e = 1, hyperbola e > 1.", "Conic sections ayon sa eccentricity: circle e = 0, ellipse e < 1, parabola e = 1, hyperbola e > 1."],
    ],
    formulas: [
      { name: "Complex number — polar & Euler form", tex: f`z = a + bi = r(\cos\theta + i\sin\theta) = re^{i\theta}` },
      { name: "De Moivre's theorem", tex: f`z^n = r^n(\cos n\theta + i\sin n\theta)` },
      { name: "Common Laplace transforms", tex: f`\mathcal{L}\{1\} = \frac{1}{s},\ \ \mathcal{L}\{e^{at}\} = \frac{1}{s-a},\ \ \mathcal{L}\{\sin bt\} = \frac{b}{s^2+b^2},\ \ \mathcal{L}\{t^n\} = \frac{n!}{s^{n+1}}` },
      { name: "Laplace transform of a derivative", tex: f`\mathcal{L}\{f'(t)\} = sF(s) - f(0)` },
      { name: "Eccentricity of a conic", tex: f`e = \frac{\text{distance to focus}}{\text{distance to directrix}}` },
      { name: "Spherical law of cosines (sides)", tex: f`\cos a = \cos b\cos c + \sin b\sin c\cos A` },
    ],
  });
  addTo("structural", {
    topics: ["Virtual work (unit load method)", "Plastic analysis & collapse mechanisms"],
    notes: [
      ["Unit load method: put a unit load where you want the deflection, then sum n·N·L/AE (trusses) or ∫ m·M/EI dx (beams).", "Unit load method: maglagay ng unit load kung saan hinahanap ang deflection, saka i-suma ang n·N·L/AE (trusses) o ∫ m·M/EI dx (beams)."],
      ["Plastic analysis: a beam collapses when enough plastic hinges form to make a mechanism.", "Plastic analysis: bumabagsak ang beam kapag sapat na plastic hinges ang nabuo para maging mechanism."],
      ["Shape factor of a rectangle = 1.5; of a wide-flange (I) section ≈ 1.12.", "Shape factor ng rectangle = 1.5; ng wide-flange (I) section ≈ 1.12."],
    ],
    formulas: [
      { name: "Virtual work — truss deflection", tex: f`\Delta = \sum\frac{nNL}{AE}` },
      { name: "Virtual work — beam deflection", tex: f`\Delta = \int\frac{mM}{EI}\,dx` },
      { name: "Plastic moment & shape factor", tex: f`M_p = F_yZ, \quad SF = \frac{Z}{S}` },
      { name: "Collapse loads (plastic analysis)", tex: f`\text{SS, mid } P: P_c = \frac{4M_p}{L}, \quad \text{fixed, mid } P: P_c = \frac{8M_p}{L}, \quad \text{fixed, UDL}: w_c = \frac{16M_p}{L^2}` },
    ],
  });
  addTo("steel", {
    topics: ["Bolted connections (shear, bearing, slip-critical)", "Welded connections (fillet & groove)", "Block shear", "Cold-formed steel", "Composite steel-concrete beams & metal deck"],
    notes: [
      ["Fillet weld effective throat = 0.707 × leg size; strength uses 0.60 FEXX on the throat.", "Ang effective throat ng fillet weld = 0.707 × leg size; ang strength ay gumagamit ng 0.60 FEXX sa throat."],
      ["Always check bolts for shear, bearing/tear-out on the plates, and block shear of the connection.", "Laging i-check ang bolts sa shear, bearing/tear-out sa plates, at block shear ng connection."],
      ["Cold-formed steel (C/Z purlins, light-gauge framing) is designed to AISI S100 — thin parts buckle locally.", "Ang cold-formed steel (C/Z purlins, light-gauge framing) ay dine-design ayon sa AISI S100 — madaling mag-local buckling ang manipis na bahagi."],
      ["Composite beams use shear studs so the slab and steel act together, increasing stiffness and strength.", "Gumagamit ang composite beams ng shear studs para magkasamang gumana ang slab at bakal, kaya mas matigas at mas matibay."],
    ],
    formulas: [
      { name: "Fillet weld design strength (LRFD)", tex: f`\phi R_n = 0.75(0.60F_{EXX})(0.707w)L` },
      { name: "Bolt shear strength (LRFD)", tex: f`\phi R_n = 0.75F_{nv}A_b\,n_s` },
      { name: "Bolt bearing at holes (deformation considered)", tex: f`\phi R_n = 0.75(2.4\,d\,t\,F_u)` },
      { name: "Block shear rupture", tex: f`R_n = 0.6F_uA_{nv} + U_{bs}F_uA_{nt} \le 0.6F_yA_{gv} + U_{bs}F_uA_{nt}` },
    ],
  });
  addTo("geotech", {
    topics: ["Triaxial tests (UU, CU, CD)", "Unconfined compression test", "Direct shear test"],
    notes: [
      ["UU = unconsolidated-undrained (quick, short-term clay); CU = consolidated-undrained (with pore pressure); CD = drained (long-term).", "UU = unconsolidated-undrained (mabilis, short-term sa clay); CU = consolidated-undrained (may pore pressure); CD = drained (long-term)."],
      ["Unconfined compression: undrained shear strength Su = qu/2.", "Unconfined compression: undrained shear strength Su = qu/2."],
      ["Failure plane is inclined at 45° + φ/2 from the major principal plane.", "Nakahilig ang failure plane sa 45° + φ/2 mula sa major principal plane."],
    ],
    formulas: [
      { name: "Mohr-Coulomb failure criterion", tex: f`\tau_f = c + \sigma'\tan\phi` },
      { name: "Principal stresses at failure (triaxial)", tex: f`\sigma_1 = \sigma_3\tan^2\!\left(45^\circ + \frac{\phi}{2}\right) + 2c\tan\!\left(45^\circ + \frac{\phi}{2}\right)` },
      { name: "Unconfined compression", tex: f`S_u = c_u = \frac{q_u}{2}` },
      { name: "Angle of failure plane", tex: f`\theta = 45^\circ + \frac{\phi}{2}` },
    ],
  });
  addTo("foundation", {
    topics: ["Sheet pile walls (cantilever & anchored)", "Braced excavations", "Dewatering", "Underpinning"],
    notes: [
      ["Cantilever sheet piles suit retained heights up to about 4–5 m; higher walls need anchors or bracing.", "Bagay ang cantilever sheet piles sa taas na hanggang mga 4–5 m; ang mas mataas ay kailangan ng anchors o bracing."],
      ["Dewatering (wellpoints, deep wells, sumps) lowers the water table so excavations stay dry and stable.", "Pinabababa ng dewatering (wellpoints, deep wells, sumps) ang water table para tuyo at stable ang hukay."],
      ["Underpinning strengthens or deepens the foundation of an existing building, e.g. before digging next to it.", "Pinatitibay o pinalalalim ng underpinning ang pundasyon ng dati nang gusali, hal. bago maghukay sa tabi nito."],
    ],
    formulas: [
      { name: "Passive pressure coefficient (Rankine)", tex: f`K_p = \frac{1 + \sin\phi}{1 - \sin\phi} = \tan^2\!\left(45^\circ + \frac{\phi}{2}\right)` },
      { name: "Apparent pressure on braced cut in sand (Peck)", tex: f`\sigma_a = 0.65K_a\gamma H` },
      { name: "Flow into a well (unconfined, Dupuit)", tex: f`Q = \frac{\pi k(H^2 - h^2)}{\ln(R/r)}` },
    ],
  });
  addTo("bridge", {
    topics: ["Bridge bearings (elastomeric, pot, sliding)", "Expansion joints", "Bridge inspection & rating"],
    notes: [
      ["Bearings transfer loads to the substructure while allowing movement and rotation.", "Ipinapasa ng bearings ang loads sa substructure habang pinapayagan ang paggalaw at pag-ikot."],
      ["Expansion joints must accommodate thermal movement Δ = αLΔT plus creep and shrinkage.", "Dapat kayanin ng expansion joints ang thermal movement Δ = αLΔT, pati creep at shrinkage."],
    ],
    formulas: [
      { name: "Thermal movement at a joint", tex: f`\Delta = \alpha L\,\Delta T` },
      { name: "Elastomeric bearing shear strain", tex: f`\gamma_s = \frac{\Delta_s}{h_{rt}} \le 0.5` },
    ],
  });
  addTo("construction", {
    topics: ["Value engineering", "Construction safety & health (RA 11058, DOLE D.O. 13)", "Quality assurance & quality control"],
    notes: [
      ["Value engineering finds a cheaper way to deliver the same function without losing quality or safety.", "Hinahanap ng value engineering ang mas murang paraan para makuha ang parehong function nang hindi nababawasan ang quality o safety."],
      ["RA 11058 (2018) requires a construction safety and health program, a safety officer and PPE on every project.", "Hinihingi ng RA 11058 (2018) ang construction safety and health program, safety officer at PPE sa bawat proyekto."],
      ["QA is the system that prevents defects; QC is the testing and inspection that finds them.", "Ang QA ang sistema para maiwasan ang depekto; ang QC ang testing at inspection para mahanap ang mga ito."],
    ],
    formulas: [
      { name: "Value (value engineering)", tex: f`\text{Value} = \frac{\text{Function}}{\text{Cost}}` },
      { name: "Accident frequency rate", tex: f`FR = \frac{\text{no. of lost-time injuries}\times10^6}{\text{man-hours worked}}` },
    ],
  });

  // ---------- new subjects ----------
  addSubject({
    id: "transplan", group: "transpo", name: "Transportation Planning", icon: "🗺", color: "#b45309",
    desc: "How cities forecast travel: the four-step model, trip generation, gravity model, mode choice and assignment.",
    topics: ["Travel demand & surveys", "Trip generation (regression, rates)", "Trip distribution (gravity model)", "Modal split (logit model)", "Traffic assignment", "Public transport planning", "Parking studies", "Transport impact assessment"],
    formulas: [
      { name: "Trip generation (linear regression)", tex: f`T = a + b_1x_1 + b_2x_2 + \dots` },
      { name: "Gravity model", tex: f`T_{ij} = P_i\frac{A_jF_{ij}}{\sum_j A_jF_{ij}}` },
      { name: "Friction factor (power form)", tex: f`F_{ij} = \frac{1}{t_{ij}^{\,n}}` },
      { name: "Binary logit mode choice", tex: f`P_1 = \frac{e^{U_1}}{e^{U_1} + e^{U_2}}` },
      { name: "Growth factor (uniform)", tex: f`T_{future} = T_{base}\times G` },
    ],
  }, "Paano tinataya ng lungsod ang biyahe: ang four-step model, trip generation, gravity model, mode choice at assignment.", [
    ["Four-step model: trip generation → trip distribution → modal split → traffic assignment.", "Four-step model: trip generation → trip distribution → modal split → traffic assignment."],
    ["Gravity model: more trips go to zones with more attractions and shorter travel times.", "Gravity model: mas maraming biyahe ang pumupunta sa zone na mas maraming attractions at mas maikli ang travel time."],
    ["Logit model: the mode with the higher utility (lower cost/time) gets the bigger share.", "Logit model: mas malaki ang share ng mode na may mas mataas na utility (mas mababang gastos/oras)."],
    ["Origin-destination (O-D) surveys give the base data for Metro Manila studies such as MUCEP.", "Ang origin-destination (O-D) surveys ang nagbibigay ng base data para sa mga pag-aaral sa Metro Manila tulad ng MUCEP."],
  ]);
  addSubject({
    id: "drainage", group: "water", name: "Urban Drainage & Culverts", icon: "🌧", color: "#0369a1",
    desc: "Designing storm drains, canals and road culverts so streets and towns don't flood.",
    topics: ["Design storm & rainfall intensity (IDF curves)", "Time of concentration", "Rational method for drains", "Pipe and box drain sizing", "Open canals & side ditches", "Culvert hydraulics: inlet & outlet control", "Inlets, manholes & catch basins", "Detention ponds", "DPWH drainage design guidelines"],
    formulas: [
      { name: "Rational method (A in ha)", tex: f`Q = \frac{CiA}{360}` },
      { name: "Time of concentration (Kirpich)", tex: f`t_c = 0.0195\,L^{0.77}S^{-0.385}\ \ (min,\ L\ in\ m)` },
      { name: "Full-flow capacity of a circular pipe (Manning)", tex: f`Q_{full} = \frac{1}{n}\left(\frac{\pi D^2}{4}\right)\left(\frac{D}{4}\right)^{2/3}S^{1/2}` },
      { name: "Culvert under outlet control (energy)", tex: f`HW = H + h_o - LS, \quad H = \left(1 + k_e + \frac{2gn^2L}{R^{4/3}}\right)\frac{v^2}{2g}` },
      { name: "Detention storage (simple)", tex: f`V = (Q_{in} - Q_{out})\,t` },
    ],
  }, "Pagdidisenyo ng storm drains, kanal at culverts sa kalsada para hindi bahain ang mga kalye at bayan.", [
    ["Rainfall intensity for design is read from the IDF curve at a duration equal to the time of concentration.", "Kinukuha ang rainfall intensity para sa design mula sa IDF curve, sa duration na katumbas ng time of concentration."],
    ["Keep drain velocity about 0.9–3 m/s: too slow lets silt settle, too fast erodes the channel.", "Panatilihin ang bilis sa drain sa mga 0.9–3 m/s: kapag masyadong mabagal, naiipon ang putik; kapag masyadong mabilis, nasisira ang kanal."],
    ["Culverts work under inlet control (entrance limits flow) or outlet control (barrel friction and tailwater limit flow).", "Gumagana ang culverts sa inlet control (ang pasukan ang naglilimita) o outlet control (ang friction sa barrel at tailwater ang naglilimita)."],
    ["Clogged drains from garbage are a major cause of urban flooding — design for easy cleaning.", "Malaking sanhi ng baha sa lungsod ang baradong kanal dahil sa basura — idisenyo para madaling linisin."],
  ]);
  addSubject({
    id: "retrofit", group: "struct", name: "Structural Assessment, Retrofit & Forensics", icon: "🛠", color: "#7c2d12",
    desc: "Checking old or damaged structures, strengthening them, and finding out why structures fail.",
    topics: ["Visual inspection & condition rating", "Non-destructive tests: rebound hammer, UPV, cover meter", "Core testing & load testing", "Rapid visual screening for earthquakes", "Strengthening: jacketing, FRP, steel plates", "Seismic retrofit: shear walls, bracing, base isolation, dampers", "Repair of cracks & corrosion", "Forensic engineering: failure investigation"],
    formulas: [
      { name: "Core strength acceptance (ACI 318)", tex: f`\bar{f}_{core} \ge 0.85f'_c \ \text{ and each core } \ge 0.75f'_c` },
      { name: "Concrete jacket — new gross area", tex: f`A_{g,new} = (b + 2t)(h + 2t)` },
      { name: "FRP design strain limit (debonding, ACI 440)", tex: f`\varepsilon_{fd} = 0.41\sqrt{\frac{f'_c}{nE_ft_f}} \le 0.9\varepsilon_{fu}` },
      { name: "Base-isolated period", tex: f`T = 2\pi\sqrt{\frac{W}{gK_{eff}}}` },
    ],
  }, "Pagsusuri sa luma o nasirang istruktura, pagpapatibay nito, at pag-alam kung bakit bumibigay ang istruktura.", [
    ["Start with history, drawings and visual inspection; then test (rebound hammer, UPV, cores) before deciding on repair.", "Magsimula sa kasaysayan, mga plano at visual inspection; saka mag-test (rebound hammer, UPV, cores) bago magpasya sa repair."],
    ["Rebound hammer only gives surface hardness — calibrate it against cores before trusting strength values.", "Surface hardness lang ang binibigay ng rebound hammer — i-calibrate muna gamit ang cores bago pagkatiwalaan ang strength values."],
    ["Base isolation lengthens the building period so it feels much smaller earthquake forces.", "Pinahahaba ng base isolation ang period ng gusali kaya mas maliit na lindol force ang nararamdaman nito."],
    ["Forensic work: collect evidence, check design vs as-built, test materials, then identify the root cause.", "Forensic work: mangalap ng ebidensya, ikumpara ang design sa as-built, i-test ang materials, saka tukuyin ang root cause."],
  ]);
  addSubject({
    id: "urban", group: "prof", name: "Urban & Land-Use Planning", icon: "🏙", color: "#0f766e",
    desc: "Population projection, zoning, land use, subdivision standards and how infrastructure fits a growing city.",
    topics: ["Population projection methods", "Comprehensive land use plans (CLUP) & zoning", "Subdivision standards (PD 957, BP 220)", "Density, FAR & building height limits", "Infrastructure & utility planning", "Transit-oriented development", "Climate-resilient planning"],
    formulas: [
      { name: "Arithmetic population growth", tex: f`P_n = P_0 + nk` },
      { name: "Geometric population growth", tex: f`P_n = P_0(1 + r)^n` },
      { name: "Floor area ratio", tex: f`FAR = \frac{\text{total gross floor area}}{\text{lot area}}` },
      { name: "Population density", tex: f`D = \frac{\text{population}}{\text{area}}` },
    ],
  }, "Population projection, zoning, land use, subdivision standards at kung paano umaangkop ang imprastruktura sa lumalaking lungsod.", [
    ["LGUs prepare a Comprehensive Land Use Plan (CLUP) and zoning ordinance — check them before designing a project.", "Gumagawa ang LGUs ng Comprehensive Land Use Plan (CLUP) at zoning ordinance — tingnan muna ang mga ito bago mag-design ng proyekto."],
    ["PD 957 governs subdivisions and condominiums; BP 220 sets standards for economic and socialized housing.", "Ang PD 957 ang para sa subdivisions at condominiums; ang BP 220 ang nagtatakda ng standards para sa economic at socialized housing."],
    ["Geometric growth suits young, fast-growing towns; arithmetic growth suits older, stable cities.", "Bagay ang geometric growth sa bago at mabilis lumaking bayan; ang arithmetic growth sa luma at stable na lungsod."],
  ]);

  EXAMS[0].parts[0].subjects.push("transplan");
  EXAMS[0].parts[1].subjects.push("drainage");
  EXAMS[0].parts[2].subjects.push("retrofit");

  BOOKS.push(
    { subject: "transplan", title: "Modelling Transport", author: "Ortúzar & Willumsen", note: "Standard reference" },
    { subject: "drainage", title: "DPWH Design Guidelines, Criteria & Standards — Vol. 4 (Water/Drainage)", author: "DPWH", note: "Official PH guidelines" },
    { subject: "drainage", title: "Hydraulic Design of Highway Culverts (HDS-5)", author: "US FHWA", note: "Free official manual", url: "https://www.fhwa.dot.gov/engineering/hydraulics/library_arc.cfm?pub_number=7&id=13" },
    { subject: "retrofit", title: "Seismic Evaluation and Retrofit of Existing Buildings (ASCE 41)", author: "ASCE", note: "Standard" },
    { subject: "retrofit", title: "Guide for the Design of Externally Bonded FRP Systems (ACI 440.2R)", author: "ACI", note: "Standard" },
    { subject: "urban", title: "HLURB / DHSUD Guidelines (CLUP, PD 957, BP 220)", author: "DHSUD", note: "Official PH guidelines" },
  );

  QUIZ.push(
    { s: "math", q: "What is the modulus of the complex number 3 + 4i?", c: ["5", "7", "1", "25"], a: 0, e: "|z| = √(3² + 4²) = 5." },
    { s: "math", q: "The Laplace transform of e^(at) is:", c: ["1/(s − a)", "1/(s + a)", "a/(s² + a²)", "s/(s² + a²)"], a: 0, e: "L{e^(at)} = 1/(s − a), for s > a." },
    { s: "math", q: "A conic section with eccentricity e = 1 is a:", c: ["Circle", "Ellipse", "Parabola", "Hyperbola"], a: 2, e: "e = 0 circle, e < 1 ellipse, e = 1 parabola, e > 1 hyperbola." },
    { s: "math", q: "i⁴ equals:", c: ["−1", "1", "i", "−i"], a: 1, e: "i² = −1, so i⁴ = (i²)² = 1." },
    { s: "structural", q: "The shape factor of a solid rectangular section is:", c: ["1.0", "1.12", "1.5", "2.0"], a: 2, e: "Z/S = (bh²/4)/(bh²/6) = 1.5." },
    { s: "structural", q: "A fixed-fixed beam with uniform load collapses (plastic analysis) at:", c: ["8Mp/L²", "12Mp/L²", "16Mp/L²", "24Mp/L²"], a: 2, e: "Hinges at both ends and midspan: wc = 16Mp/L²." },
    { s: "structural", q: "A simply supported beam with a central point load collapses at:", c: ["2Mp/L", "4Mp/L", "8Mp/L", "16Mp/L"], a: 1, e: "One hinge at midspan: PL/4 = Mp → Pc = 4Mp/L." },
    { s: "structural", q: "In the unit load method for truss deflection, Δ equals:", c: ["Σ NL/AE", "Σ nNL/AE", "Σ n²L/AE", "∫ M²/EI dx"], a: 1, e: "Δ = Σ nNL/AE, where n is the member force from the unit load." },
    { s: "steel", q: "The effective throat of a fillet weld with leg size w is:", c: ["0.5w", "0.707w", "w", "1.414w"], a: 1, e: "Throat = w·sin 45° = 0.707w." },
    { s: "steel", q: "Which failure tears out a block of a connected plate along shear and tension planes?", c: ["Bolt shear", "Block shear", "Lateral-torsional buckling", "Web crippling"], a: 1, e: "Block shear combines shear rupture/yield and tension rupture." },
    { s: "steel", q: "Thin C and Z purlins and light-gauge framing are designed as:", c: ["Hot-rolled steel", "Cold-formed steel", "Cast iron", "Stainless steel only"], a: 1, e: "Cold-formed steel (AISI S100); local buckling of thin parts governs." },
    { s: "steel", q: "What makes a steel beam and concrete slab act compositely?", c: ["Paint", "Shear studs", "Expansion joints", "Base plates"], a: 1, e: "Shear connectors (studs) transfer horizontal shear between slab and beam." },
    { s: "geotech", q: "Which triaxial test represents long-term (drained) conditions?", c: ["UU", "CU", "CD", "Unconfined"], a: 2, e: "Consolidated-drained test lets pore pressure dissipate." },
    { s: "geotech", q: "Unconfined compressive strength of a clay is 120 kPa. Its undrained shear strength is:", c: ["30 kPa", "60 kPa", "120 kPa", "240 kPa"], a: 1, e: "Su = qu/2 = 60 kPa." },
    { s: "geotech", q: "Sand (c = 0, φ = 30°) in a CD triaxial test with σ₃ = 100 kPa fails at σ₁ = ?", c: ["150 kPa", "200 kPa", "300 kPa", "400 kPa"], a: 2, e: "σ₁ = σ₃ tan²(45° + 15°) = 100(3) = 300 kPa." },
    { s: "geotech", q: "The failure plane in a triaxial sample makes what angle with the major principal plane?", c: ["45°", "45° + φ/2", "45° − φ/2", "φ"], a: 1, e: "θ = 45° + φ/2." },
    { s: "foundation", q: "Lowering the groundwater table so an excavation stays dry is called:", c: ["Underpinning", "Dewatering", "Grouting", "Shoring"], a: 1, e: "Dewatering uses wellpoints, deep wells or sumps." },
    { s: "foundation", q: "Strengthening or deepening the foundation of an existing building is called:", c: ["Underpinning", "Preloading", "Compaction", "Retrofitting the roof"], a: 0, e: "Underpinning — often needed before deep excavation next door." },
    { s: "foundation", q: "Rankine passive coefficient Kp for φ = 30°:", c: ["0.333", "1.0", "2.0", "3.0"], a: 3, e: "Kp = (1 + sin 30°)/(1 − sin 30°) = 1.5/0.5 = 3." },
    { s: "bridge", q: "A 40 m steel girder (α = 11.7 × 10⁻⁶ /°C) sees a 30 °C temperature range. Movement at the joint?", c: ["4.7 mm", "14.0 mm", "35.1 mm", "1.4 mm"], a: 1, e: "Δ = αLΔT = 11.7×10⁻⁶(40 000)(30) = 14.0 mm." },
    { s: "bridge", q: "Which bridge component lets the superstructure move and rotate while transferring load?", c: ["Bearing", "Parapet", "Wing wall", "Deck drain"], a: 0, e: "Bearings (elastomeric, pot, sliding) allow movement and rotation." },
    { s: "construction", q: "Value engineering aims to:", c: ["Cut quality to save money", "Keep the function at lower cost", "Add more features", "Delay the project"], a: 1, e: "Value = Function/Cost — same function, lower cost, no loss of quality." },
    { s: "construction", q: "Which law strengthens occupational safety and health standards in the Philippines?", c: ["RA 11058", "RA 9184", "RA 544", "RA 7160"], a: 0, e: "RA 11058 (2018), now implemented by DOLE D.O. 252, s. 2025 (which replaced D.O. 198)." },
    { s: "construction", q: "Inspection and testing that finds defects in finished work is:", c: ["Quality assurance", "Quality control", "Value engineering", "Scheduling"], a: 1, e: "QC = inspection/testing; QA = the system that prevents defects." },
    { s: "transplan", q: "What is the correct order of the four-step travel demand model?", c: ["Distribution → generation → assignment → modal split", "Generation → distribution → modal split → assignment", "Modal split → generation → distribution → assignment", "Assignment → modal split → distribution → generation"], a: 1, e: "Generation, distribution, modal split, then assignment." },
    { s: "transplan", q: "Zone 1 produces 1000 trips. Zones A and B attract 600 and 400 trips with travel times 10 and 20 min (F = 1/t²). Trips to A?", c: ["600", "714", "857", "500"], a: 2, e: "A·F: 600(0.01) = 6, 400(0.0025) = 1 → TA = 1000(6/7) = 857." },
    { s: "transplan", q: "In a binary logit model, two modes have equal utility. The share of each is:", c: ["25%", "50%", "75%", "100%"], a: 1, e: "P = e^U/(e^U + e^U) = 0.5." },
    { s: "drainage", q: "The rainfall duration used with the rational method is usually equal to the:", c: ["Return period", "Time of concentration", "Storm duration of 24 h", "Base flow time"], a: 1, e: "Peak runoff occurs when the whole catchment contributes — at t = tc." },
    { s: "drainage", q: "Full-flow capacity of a 600 mm concrete pipe (n = 0.013) on a 0.5% slope?", c: ["0.22 m³/s", "0.43 m³/s", "0.87 m³/s", "1.74 m³/s"], a: 1, e: "A = 0.2827 m², R = D/4 = 0.15 m; Q = (1/0.013)(0.2827)(0.15)^(2/3)(0.005)^(1/2) = 0.434 m³/s." },
    { s: "drainage", q: "A culvert whose capacity is limited by the entrance geometry and headwater is under:", c: ["Outlet control", "Inlet control", "Tailwater control", "Pressure flow only"], a: 1, e: "Inlet control: the entrance governs; outlet control: barrel friction and tailwater govern." },
    { s: "drainage", q: "A good self-cleansing yet non-eroding velocity range for storm drains is about:", c: ["0.1–0.3 m/s", "0.9–3 m/s", "5–8 m/s", "10–15 m/s"], a: 1, e: "Around 0.9 m/s minimum to avoid silting; keep below ~3 m/s to limit erosion." },
    { s: "retrofit", q: "f'c = 28 MPa. Three cores test 25, 24 and 22 MPa. Is the concrete acceptable (ACI 318)?", c: ["Yes — all cores pass", "No — the average is below 0.85f'c", "No — one core is below 0.75f'c", "Cannot tell"], a: 1, e: "Average 23.67 < 0.85(28) = 23.8 MPa → not acceptable, although every core ≥ 0.75f'c = 21 MPa." },
    { s: "retrofit", q: "The rebound (Schmidt) hammer mainly measures:", c: ["Internal cracks", "Surface hardness", "Rebar size", "Concrete cover"], a: 1, e: "It gives surface hardness, which must be correlated to strength (calibrate with cores)." },
    { s: "retrofit", q: "Base isolation reduces earthquake forces mainly by:", c: ["Making the building stiffer", "Lengthening the natural period", "Adding mass", "Increasing R"], a: 1, e: "A longer period moves the building away from the high-acceleration part of the spectrum." },
    { s: "retrofit", q: "Wrapping a column with carbon fibre sheets to increase confinement is:", c: ["Steel jacketing", "FRP strengthening", "Shotcreting", "Underpinning"], a: 1, e: "Fibre-reinforced polymer (FRP) wraps confine columns and add shear strength." },
    { s: "urban", q: "A town of 50 000 grows geometrically at 2% per year. Population after 10 years?", c: ["60 000", "60 950", "55 000", "70 000"], a: 1, e: "P = 50 000(1.02)^10 = 60 950." },
    { s: "urban", q: "A 500 m² lot has a building with 2000 m² of gross floor area. FAR?", c: ["0.25", "2.5", "4.0", "40"], a: 2, e: "FAR = 2000/500 = 4.0." },
    { s: "urban", q: "Which law governs subdivision and condominium projects in the Philippines?", c: ["PD 957", "PD 1096", "RA 9514", "BP 344"], a: 0, e: "PD 957 (Subdivision and Condominium Buyers' Protective Decree); BP 220 for socialized/economic housing." },
  );
})();
