// CivilHub — remaining gaps: Engineering Economics and Quantity Surveying as their own subjects,
// solid mensuration, matrices, deflection formulas, traverse adjustment, spiral curves, flood frequency,
// and more formulas for subjects that had few. Notes are [English, Filipino] pairs. Loaded after data5.js.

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

  // ---------- new subjects ----------
  addSubject({
    id: "econ", group: "constr", name: "Engineering Economics", icon: "💰", color: "#15803d",
    desc: "Time value of money for engineers: interest, annuities, gradients, depreciation, break-even and comparing alternatives.",
    topics: ["Simple & compound interest", "Nominal, effective & continuous rates", "Annuities: ordinary, due, deferred & perpetuity", "Arithmetic & geometric gradients", "Depreciation: straight-line, SYD, declining balance, sinking fund", "Capitalized cost & annual cost", "Bonds", "Break-even analysis", "Comparing alternatives: PW, AW, rate of return, B/C", "Payback period & inflation"],
    formulas: [
      { name: "Compound interest (single payment)", tex: f`F = P(1 + i)^n, \quad P = F(1 + i)^{-n}` },
      { name: "Effective rate from nominal rate", tex: f`i_{eff} = \left(1 + \frac{r}{m}\right)^m - 1` },
      { name: "Continuous compounding", tex: f`F = Pe^{rn}, \quad i_{eff} = e^r - 1` },
      { name: "Present worth of an ordinary annuity", tex: f`P = A\left[\frac{1 - (1 + i)^{-n}}{i}\right]` },
      { name: "Future worth of an ordinary annuity", tex: f`F = A\left[\frac{(1 + i)^n - 1}{i}\right]` },
      { name: "Perpetuity", tex: f`P = \frac{A}{i}` },
      { name: "Arithmetic gradient (present worth)", tex: f`P_G = \frac{G}{i}\left[\frac{(1+i)^n - 1}{i(1+i)^n} - \frac{n}{(1+i)^n}\right]` },
      { name: "Sum-of-years'-digits depreciation", tex: f`d_m = \frac{n - m + 1}{n(n+1)/2}(FC - SV)` },
      { name: "Declining balance (Matheson)", tex: f`k = 1 - \left(\frac{SV}{FC}\right)^{1/n}, \quad BV_m = FC(1 - k)^m` },
      { name: "Double declining balance", tex: f`k = \frac{2}{n}, \quad BV_m = FC\left(1 - \frac{2}{n}\right)^m` },
      { name: "Sinking fund depreciation", tex: f`d = \frac{(FC - SV)\,i}{(1 + i)^n - 1}` },
      { name: "Capitalized cost", tex: f`CC = FC + \frac{\text{annual O\&M}}{i} + \frac{\text{replacement cost}}{(1+i)^n - 1}` },
      { name: "Value of a bond", tex: f`P = Zr\left[\frac{1 - (1+i)^{-n}}{i}\right] + C(1+i)^{-n}` },
      { name: "Break-even quantity", tex: f`Q_{BE} = \frac{\text{fixed cost}}{\text{price} - \text{variable cost per unit}}` },
      { name: "Payback period (uniform savings)", tex: f`n_{pb} = \frac{\text{first cost}}{\text{annual net savings}}` },
    ],
  }, "Time value of money para sa engineers: interest, annuities, gradients, depreciation, break-even at paghahambing ng mga alternatibo.", [
    ["Always draw a cash-flow diagram first: arrows up for receipts, down for payments, with time on the axis.", "Laging gumuhit muna ng cash-flow diagram: pataas ang arrow para sa natatanggap, pababa para sa binabayaran, at oras sa axis."],
    ["Ordinary annuity payments are at the END of each period; annuity due payments are at the START.", "Ang bayad sa ordinary annuity ay sa DULO ng bawat period; sa annuity due ay sa SIMULA."],
    ["To compare alternatives with different lives, use annual worth (or present worth over a common multiple of lives).", "Para ikumpara ang mga alternatibong magkaiba ang buhay, gumamit ng annual worth (o present worth sa common multiple ng lives)."],
    ["Engineering economy is part of the Mathematics section of the PH CE board exam — expect several problems.", "Kasama ang engineering economy sa Mathematics na bahagi ng CE board exam — asahan ang ilang problema."],
  ]);
  addSubject({
    id: "qs", group: "constr", name: "Quantity Surveying & Cost Estimating", icon: "📋", color: "#a16207",
    desc: "Taking off quantities and pricing a project: earthworks, concrete, formwork, rebar, masonry, finishes and the DPWH cost build-up.",
    topics: ["Bill of quantities (BOQ) & scope of work", "Earthworks: excavation, backfill, hauling", "Concrete & formwork take-off", "Rebar take-off & bar bending schedule", "Masonry, plaster & mortar", "Tiles, paint & roofing", "Labor, equipment & unit costs", "DPWH detailed estimate: OCM, profit & VAT", "Lap splices, hooks & waste allowances"],
    formulas: [
      { name: "Weight of a reinforcing bar per metre", tex: f`W = \frac{D^2}{162}\ \ kg/m \quad (D\text{ in mm})` },
      { name: "Number of bars at a spacing", tex: f`n = \frac{L}{s} + 1` },
      { name: "Formwork contact area (column or beam)", tex: f`A_f = (\text{perimeter in contact}) \times \text{length}` },
      { name: "Number of tiles", tex: f`n = \frac{A}{a_{tile}}(1 + \text{waste})` },
      { name: "Paint needed", tex: f`V = \frac{A \times \text{coats}}{\text{coverage per litre}}` },
      { name: "Plaster or mortar volume", tex: f`V = A \times t` },
      { name: "Excavation for a footing (vertical sides)", tex: f`V = (B + 2w)(L + 2w)D \quad (w = \text{working space})` },
      { name: "DPWH cost build-up", tex: f`\text{Total} = (DC + OCM + \text{Profit})(1 + 0.12)` },
      { name: "Unit cost", tex: f`\text{Unit cost} = \frac{\text{materials} + \text{labor} + \text{equipment}}{\text{quantity}}` },
    ],
  }, "Pagkuha ng quantities at pagpepresyo ng proyekto: earthworks, concrete, formwork, rebar, masonry, finishes at ang DPWH cost build-up.", [
    ["Take off quantities in the order the work is built: earthworks, concrete, formwork, rebar, masonry, then finishes.", "Kunin ang quantities ayon sa pagkakasunod ng paggawa: earthworks, concrete, formwork, rebar, masonry, saka finishes."],
    ["Rebar weight per metre ≈ D²/162 kg (D in mm); 10 mm ≈ 0.617, 12 mm ≈ 0.888, 16 mm ≈ 1.58 kg/m.", "Ang bigat ng rebar bawat metro ≈ D²/162 kg (D sa mm); 10 mm ≈ 0.617, 12 mm ≈ 0.888, 16 mm ≈ 1.58 kg/m."],
    ["Always add allowances: laps and hooks for rebar, 5–10% waste for concrete, blocks and tiles.", "Laging magdagdag ng allowance: laps at hooks sa rebar, 5–10% na sayang sa concrete, blocks at tiles."],
    ["DPWH estimates add overhead, contingencies & miscellaneous (OCM) and profit to the direct cost, then 12% VAT.", "Sa DPWH estimate, idinadagdag sa direct cost ang overhead, contingencies & miscellaneous (OCM) at profit, saka ang 12% VAT."],
  ]);

  // ---------- additions to existing subjects ----------
  addTo("math", {
    topics: ["Solid mensuration", "Vectors & matrices", "Second-order differential equations"],
    notes: [
      ["Solid mensuration (volumes and surface areas of solids) is a regular board exam topic — memorise the frustum formula.", "Regular na topic sa board exam ang solid mensuration (volume at surface area ng solids) — kabisaduhin ang frustum formula."],
      ["For ay'' + by' + cy = 0, solve the characteristic equation; real, repeated and complex roots give different solution forms.", "Para sa ay'' + by' + cy = 0, i-solve ang characteristic equation; magkakaiba ang anyo ng sagot kapag real, repeated o complex ang roots."],
    ],
    formulas: [
      { name: "Prism and cylinder volume", tex: f`V = Bh` },
      { name: "Pyramid and cone volume", tex: f`V = \frac{1}{3}Bh` },
      { name: "Frustum of a pyramid or cone", tex: f`V = \frac{h}{3}\left(A_1 + A_2 + \sqrt{A_1A_2}\right)` },
      { name: "Sphere", tex: f`V = \frac{4}{3}\pi r^3, \quad A = 4\pi r^2` },
      { name: "Spherical segment (one base, height h)", tex: f`V = \frac{\pi h^2}{3}(3r - h)` },
      { name: "Second-order homogeneous ODE", tex: f`ay'' + by' + cy = 0 \Rightarrow am^2 + bm + c = 0;\ \ y = C_1e^{m_1x} + C_2e^{m_2x}` },
      { name: "Determinant and Cramer's rule (2×2)", tex: f`\begin{vmatrix}a & b\\ c & d\end{vmatrix} = ad - bc, \quad x = \frac{D_x}{D},\ y = \frac{D_y}{D}` },
      { name: "Dot and cross product magnitude", tex: f`\vec{A}\cdot\vec{B} = AB\cos\theta, \quad |\vec{A}\times\vec{B}| = AB\sin\theta` },
    ],
  });
  addTo("surveying", {
    topics: ["Traverse adjustment (compass & transit rules)", "Spiral (transition) curves", "Subtense bar & reciprocal leveling", "Mass diagram & haul"],
    notes: [
      ["Compass (Bowditch) rule spreads the closure error in proportion to each course length; transit rule uses the latitudes and departures.", "Ang compass (Bowditch) rule ay nagkakalat ng closure error ayon sa haba ng bawat course; ang transit rule ay ayon sa latitudes at departures."],
      ["Reciprocal leveling cancels curvature, refraction and collimation errors across rivers and wide gaps.", "Tinatanggal ng reciprocal leveling ang error sa curvature, refraction at collimation kapag tumatawid sa ilog o malapad na puwang."],
    ],
    formulas: [
      { name: "Compass rule correction", tex: f`c_{lat} = -\Sigma L\frac{d}{\Sigma d}, \quad c_{dep} = -\Sigma D\frac{d}{\Sigma d}` },
      { name: "Transit rule correction", tex: f`c_{lat} = -\Sigma L\frac{|lat|}{\Sigma|lat|}` },
      { name: "Spiral angle and length (highway)", tex: f`\theta_s = \frac{L_s}{2R}\ (rad), \quad L_s = \frac{0.036V^3}{R}\ (V\ in\ kph)` },
      { name: "Subtense bar distance", tex: f`D = \frac{b}{2}\cot\frac{\alpha}{2}` },
      { name: "Reciprocal leveling", tex: f`\Delta h = \frac{(a_1 - b_1) + (a_2 - b_2)}{2}` },
    ],
  });
  addTo("strength", {
    topics: ["Combined axial and bending stress", "Standard beam deflection formulas"],
    notes: [["Superpose: for combined loads, add the axial stress P/A and the bending stress Mc/I at each fibre.", "Superposition: sa pinagsamang loads, idagdag ang axial stress P/A at bending stress Mc/I sa bawat fibre."]],
    formulas: [
      { name: "Combined axial and bending stress", tex: f`f = \frac{P}{A} \pm \frac{Mc}{I}` },
      { name: "Maximum in-plane shear stress", tex: f`\tau_{max} = \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}` },
      { name: "Euler critical stress", tex: f`\sigma_{cr} = \frac{\pi^2E}{(KL/r)^2}` },
      { name: "Deflection — simply supported beam", tex: f`\text{UDL: } \delta = \frac{5wL^4}{384EI}, \quad \text{mid } P: \delta = \frac{PL^3}{48EI}` },
      { name: "Deflection — cantilever", tex: f`\text{end } P: \delta = \frac{PL^3}{3EI}, \quad \text{UDL: } \delta = \frac{wL^4}{8EI}` },
    ],
  });
  addTo("fluids", {
    topics: ["Viscosity & surface tension", "Unsteady flow: emptying tanks", "Specific energy"],
    formulas: [
      { name: "Newton's law of viscosity", tex: f`\tau = \mu\frac{du}{dy}, \quad \nu = \frac{\mu}{\rho}` },
      { name: "Capillary rise in a tube", tex: f`h = \frac{4\sigma\cos\theta}{\gamma d}` },
      { name: "Time to empty a tank through an orifice", tex: f`t = \frac{2A_t\left(\sqrt{H_1} - \sqrt{H_2}\right)}{C_dA_o\sqrt{2g}}` },
      { name: "Specific energy", tex: f`E = y + \frac{v^2}{2g} = y + \frac{q^2}{2gy^2}` },
    ],
  });
  addTo("hydro", {
    topics: ["Flood frequency analysis (Gumbel)", "Flood routing (Muskingum)", "Thiessen polygon & isohyetal methods"],
    notes: [["Gumbel's method fits annual maximum floods to estimate the flood for a chosen return period.", "Ginagamit ang Gumbel method sa annual maximum floods para tantyahin ang baha sa napiling return period."]],
    formulas: [
      { name: "Weibull plotting position", tex: f`T = \frac{n + 1}{m}` },
      { name: "Gumbel flood frequency", tex: f`x_T = \bar{x} + Ks, \quad K = -\frac{\sqrt6}{\pi}\left[0.5772 + \ln\ln\frac{T}{T - 1}\right]` },
      { name: "Muskingum routing", tex: f`O_2 = C_0I_2 + C_1I_1 + C_2O_1, \quad C_0 + C_1 + C_2 = 1` },
      { name: "Thiessen average rainfall", tex: f`\bar{P} = \frac{\sum A_iP_i}{\sum A_i}` },
    ],
  });
  addTo("env", {
    topics: ["Hardness & softening", "Disinfection & chlorination"],
    formulas: [
      { name: "Hardness as CaCO₃", tex: f`H = \sum C_i\frac{50}{EW_i}\ \ (mg/L\ as\ CaCO_3)` },
      { name: "Chlorine dose", tex: f`\text{dose} = \text{demand} + \text{residual}` },
      { name: "Chick's law (disinfection)", tex: f`\ln\frac{N}{N_0} = -kt` },
      { name: "Population equivalent", tex: f`PE = \frac{\text{BOD load (kg/day)}}{\text{BOD per person (kg/day)}}` },
    ],
  });
  addTo("geology", {
    formulas: [
      { name: "Rock quality designation", tex: f`RQD = \frac{\sum \text{core pieces} \ge 100\ mm}{\text{total core run}}\times100\%` },
      { name: "Richter (local) magnitude", tex: f`M_L = \log\frac{A}{A_0}` },
      { name: "Earthquake energy", tex: f`\log E = 11.8 + 1.5M\ \ (E\ in\ ergs)` },
      { name: "Darcy's law (groundwater)", tex: f`v = ki, \quad Q = kiA` },
    ],
  });
  addTo("railairport", {
    formulas: [
      { name: "Equilibrium cant (superelevation of track)", tex: f`e = \frac{GV^2}{127R}\ \ (G\ in\ mm,\ V\ in\ kph,\ R\ in\ m)` },
      { name: "Runway corrections (ICAO)", tex: f`\text{elev.: } +7\%/300\ m;\ \text{temp.: } +1\%/^\circ C\ \text{above std.};\ \text{gradient: } +20\%/1\%\ \text{effective gradient}` },
      { name: "Crosswind and headwind", tex: f`V_c = V\sin\theta, \quad V_h = V\cos\theta` },
    ],
  });
  addTo("geomatics", {
    formulas: [
      { name: "Photo scale", tex: f`S = \frac{f}{H - h}` },
      { name: "Relief displacement", tex: f`d = \frac{rh}{H}` },
      { name: "Height from parallax", tex: f`h = \frac{H\,\Delta p}{p + \Delta p}` },
      { name: "Ground coverage of one photo", tex: f`G = \frac{\text{photo size}}{S}` },
    ],
  });
  addTo("masonry", {
    formulas: [
      { name: "Number of CHB (400 × 200 face)", tex: f`n = 12.5A` },
      { name: "Plaster volume", tex: f`V = A \times t \times \text{faces}` },
      { name: "Vertical bars along a wall", tex: f`n = \frac{L}{s} + 1` },
    ],
  });
  addTo("research", {
    formulas: [
      { name: "Pearson correlation coefficient", tex: f`r = \frac{n\sum xy - \sum x\sum y}{\sqrt{[n\sum x^2 - (\sum x)^2][n\sum y^2 - (\sum y)^2]}}` },
      { name: "Two-sample t-test (equal variances)", tex: f`t = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\frac{1}{n_1} + \frac{1}{n_2}}}` },
      { name: "Chi-square test", tex: f`\chi^2 = \sum\frac{(O - E)^2}{E}` },
      { name: "Percent error", tex: f`\%\,error = \frac{|\text{experimental} - \text{theoretical}|}{\text{theoretical}}\times100` },
    ],
  });
  addTo("drr", {
    formulas: [
      { name: "Disaster risk", tex: f`R = H \times E \times V` },
      { name: "Chance of at least one event in n years", tex: f`P = 1 - \left(1 - \frac{1}{T}\right)^n` },
      { name: "Tsunami speed", tex: f`c = \sqrt{gd}` },
    ],
  });
  addTo("sustain", {
    formulas: [
      { name: "Embodied carbon", tex: f`EC = \sum (\text{quantity} \times \text{emission factor})` },
      { name: "Solar PV daily energy", tex: f`E = P_{peak} \times PSH \times PR` },
      { name: "Rainwater harvest", tex: f`V = C \times R \times A` },
    ],
  });
  addTo("computing", {
    formulas: [
      { name: "Least-squares line", tex: f`b = \frac{\sum(x - \bar{x})(y - \bar{y})}{\sum(x - \bar{x})^2}, \quad a = \bar{y} - b\bar{x}` },
      { name: "Binary to decimal", tex: f`N = \sum b_k2^k` },
      { name: "Relative error", tex: f`\varepsilon = \frac{|x_{approx} - x_{true}|}{|x_{true}|}` },
    ],
  });
  addTo("cadbim", {
    formulas: [
      { name: "Real length from a scaled drawing", tex: f`L_{real} = L_{drawing}\times S` },
      { name: "Real area from a scaled drawing", tex: f`A_{real} = A_{drawing}\times S^2` },
    ],
  });
  addTo("laws", {
    formulas: [
      { name: "Liquidated damages (RA 9184)", tex: f`LD = 0.001 \times \text{contract cost} \times \text{days of delay}` },
      { name: "Retention money", tex: f`R = 0.10 \times \text{progress billing}` },
    ],
  });
  addTo("urban", {
    formulas: [{ name: "Building coverage", tex: f`\text{coverage} = \frac{\text{building footprint}}{\text{lot area}}` }],
  });

  EXAMS[0].parts[0].subjects.push("econ");
  EXAMS[0].parts[2].subjects.push("qs");

  BOOKS.push(
    { subject: "econ", title: "Engineering Economy", author: "Sullivan, Wicks & Koelling", note: "Standard textbook" },
    { subject: "econ", title: "Engineering Economy (PH board review)", author: "Hipolito Sta. Maria", note: "Popular in PH reviews" },
    { subject: "qs", title: "Simplified Construction Estimate", author: "Max B. Fajardo Jr.", note: "Popular in the Philippines" },
    { subject: "qs", title: "DPWH Detailed Unit Price Analysis & Cost Estimation Guidelines", author: "DPWH", note: "Official PH guidelines" },
  );

  QUIZ.push(
    // econ
    { s: "econ", q: "₱10,000 is invested at 6% compounded annually for 5 years. Future worth?", c: ["₱13,000", "₱13,382", "₱13,489", "₱12,800"], a: 1, e: "F = 10 000(1.06)⁵ = 13 382.26." },
    { s: "econ", q: "A nominal rate of 12% compounded monthly has an effective annual rate of:", c: ["12.00%", "12.36%", "12.55%", "12.68%"], a: 3, e: "(1.01)¹² − 1 = 0.1268." },
    { s: "econ", q: "₱1000 at 10% compounded continuously for 5 years becomes:", c: ["₱1500.00", "₱1610.51", "₱1648.72", "₱1700.00"], a: 2, e: "F = 1000e^0.5 = 1648.72." },
    { s: "econ", q: "Present worth of ₱5000 a year for 5 years at 8% (end of year):", c: ["₱19,964", "₱25,000", "₱21,561", "₱18,500"], a: 0, e: "P = 5000[1 − 1.08⁻⁵]/0.08 = 5000(3.9927) = 19 963.55." },
    { s: "econ", q: "A perpetual scholarship pays ₱12,000 a year. At 6%, how much must be endowed now?", c: ["₱72,000", "₱120,000", "₱200,000", "₱720,000"], a: 2, e: "P = A/i = 12 000/0.06 = 200 000." },
    { s: "econ", q: "FC = ₱100,000, SV = ₱10,000, n = 5 years. SYD depreciation in year 1?", c: ["₱18,000", "₱20,000", "₱30,000", "₱36,000"], a: 2, e: "SYD = 15; d₁ = (5/15)(90 000) = 30 000." },
    { s: "econ", q: "FC = ₱500,000, SV = ₱50,000, n = 10 years (straight line). Book value after 4 years?", c: ["₱320,000", "₱300,000", "₱345,000", "₱200,000"], a: 0, e: "d = 45 000/yr; BV₄ = 500 000 − 4(45 000) = 320 000." },
    { s: "econ", q: "Fixed cost ₱200,000; price ₱50 per unit; variable cost ₱30 per unit. Break-even quantity?", c: ["4000", "6667", "10,000", "2500"], a: 2, e: "Q = 200 000/(50 − 30) = 10 000 units." },
    { s: "econ", q: "Double declining balance: FC = ₱100,000, n = 5. Book value after 2 years?", c: ["₱60,000", "₱36,000", "₱40,000", "₱64,000"], a: 1, e: "k = 2/5 = 0.4; BV₂ = 100 000(0.6)² = 36 000." },
    { s: "econ", q: "Annual deposit needed to have ₱100,000 in 5 years at 10%?", c: ["₱20,000", "₱16,380", "₱18,182", "₱26,380"], a: 1, e: "A = 100 000(0.1)/(1.1⁵ − 1) = 16 379.75." },
    { s: "econ", q: "A project has benefits of ₱1.2M and costs of ₱1.0M (present worth). It is:", c: ["Not justified, B/C = 0.83", "Justified, B/C = 1.2", "Break-even", "Cannot tell"], a: 1, e: "B/C > 1 means benefits exceed costs." },
    { s: "econ", q: "A ₱100,000 machine saves ₱25,000 a year. Simple payback period?", c: ["2.5 years", "4 years", "5 years", "25 years"], a: 1, e: "100 000/25 000 = 4 years." },
    // qs
    { s: "qs", q: "Weight of 1 m of a 16 mm reinforcing bar (D²/162)?", c: ["0.888 kg", "1.58 kg", "2.47 kg", "1.21 kg"], a: 1, e: "16²/162 = 1.580 kg/m." },
    { s: "qs", q: "Weight of one 12 m length of 10 mm bar?", c: ["5.3 kg", "7.4 kg", "10.7 kg", "12.0 kg"], a: 1, e: "100/162 = 0.617 kg/m × 12 = 7.41 kg." },
    { s: "qs", q: "How many bars at 0.25 m spacing across a 5 m slab?", c: ["20", "21", "25", "19"], a: 1, e: "n = 5/0.25 + 1 = 21." },
    { s: "qs", q: "A 20 m² floor uses 600 × 600 mm tiles with 5% waste. Number of tiles?", c: ["56", "59", "60", "70"], a: 1, e: "20/0.36 = 55.6 × 1.05 = 58.3 → 59." },
    { s: "qs", q: "Paint 100 m² with 2 coats; coverage 10 m² per litre per coat. Paint needed?", c: ["10 L", "20 L", "5 L", "40 L"], a: 1, e: "100 × 2/10 = 20 L." },
    { s: "qs", q: "Formwork area for a 300 × 300 mm column, 3 m high?", c: ["0.9 m²", "1.8 m²", "3.6 m²", "2.7 m²"], a: 2, e: "Perimeter 1.2 m × 3 m = 3.6 m²." },
    { s: "qs", q: "Excavation for a 1.5 × 1.5 m footing, 1.2 m deep (no working space)?", c: ["1.8 m³", "2.25 m³", "2.7 m³", "3.6 m³"], a: 2, e: "1.5 × 1.5 × 1.2 = 2.7 m³." },
    { s: "qs", q: "Direct cost ₱1,000,000; OCM 15% and profit 10% of DC; then 12% VAT. Total?", c: ["₱1,250,000", "₱1,370,000", "₱1,400,000", "₱1,120,000"], a: 2, e: "(1 000 000 + 150 000 + 100 000) × 1.12 = 1 400 000." },
    { s: "qs", q: "BOQ stands for:", c: ["Bill of quantities", "Book of quotations", "Base of quality", "Bond of quantity"], a: 0, e: "A list of work items with quantities, used for pricing and payment." },
    { s: "qs", q: "Plaster 50 m² of wall at 16 mm thick. Mortar volume?", c: ["0.08 m³", "0.8 m³", "8 m³", "3.1 m³"], a: 1, e: "50 × 0.016 = 0.8 m³." },
    // new topics in existing subjects
    { s: "math", q: "Volume of a frustum of a cone with base radii 3 m and 2 m and height 6 m?", c: ["119.4 m³", "150.8 m³", "125.7 m³", "94.2 m³"], a: 0, e: "V = (πh/3)(R² + r² + Rr) = 2π(9 + 4 + 6) = 38π = 119.4 m³." },
    { s: "math", q: "The determinant of [[3, 2], [1, 4]] is:", c: ["10", "14", "−10", "5"], a: 0, e: "3(4) − 2(1) = 10." },
    { s: "strength", q: "Maximum deflection of a simply supported beam under uniform load:", c: ["wL⁴/8EI", "5wL⁴/384EI", "PL³/48EI", "wL⁴/384EI"], a: 1, e: "5wL⁴/384EI at midspan." },
    { s: "surveying", q: "The compass (Bowditch) rule distributes the error of closure in proportion to:", c: ["Latitudes", "Course lengths", "Bearings", "Elevations"], a: 1, e: "Correction = −(total error)(course length/perimeter)." },
    { s: "fluids", q: "Water (σ = 0.073 N/m, θ = 0°) in a 1 mm glass tube rises about:", c: ["3 mm", "30 mm", "300 mm", "0.3 mm"], a: 1, e: "h = 4(0.073)/(9810 × 0.001) = 0.0298 m ≈ 30 mm." },
    { s: "hydro", q: "In a series of 20 annual floods, the largest (m = 1) has a Weibull return period of:", c: ["20 years", "21 years", "10 years", "40 years"], a: 1, e: "T = (n + 1)/m = 21 years." },
  );
})();
