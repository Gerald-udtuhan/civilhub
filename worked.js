// CivilHub — worked examples (step-by-step solutions) and diagrams for subject pages.
// Each step is [explanation, optional LaTeX]. Loaded before extras.js.

const WORKED = {
  math: [
    { t: "Area under a curve", p: "Find the area under y = x² from x = 0 to x = 3.",
      s: [["Integrate the function over the interval.", f`A = \int_0^3 x^2\,dx`], ["Apply the power rule.", f`A = \left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0`]], a: "A = 9 square units" },
    { t: "Maximum area (optimisation)", p: "A rectangular lot has a perimeter of 40 m. What dimensions give the largest area?",
      s: [["Write area using one variable: 2x + 2y = 40 → y = 20 − x.", f`A = x(20 - x) = 20x - x^2`], ["Set the derivative to zero.", f`\frac{dA}{dx} = 20 - 2x = 0 \Rightarrow x = 10`], ["Then y = 20 − 10 = 10.", f`A_{max} = 10 \times 10 = 100\ m^2`]], a: "10 m × 10 m (a square), area = 100 m²" },
  ],
  statics: [
    { t: "Reactions of a simply supported beam", p: "A 6 m simply supported beam carries a 30 kN point load 2 m from support A. Find the reactions.",
      s: [["Take moments about A (counter-clockwise positive).", f`\sum M_A = 0:\ 6R_B - 30(2) = 0`], ["Solve for R_B.", f`R_B = \frac{60}{6} = 10\ kN`], ["Sum of vertical forces.", f`R_A = 30 - 10 = 20\ kN`]], a: "RA = 20 kN, RB = 10 kN (both upward)" },
    { t: "Components of a force", p: "A 100 kN force acts at 30° above the horizontal. Find its x and y components.",
      s: [["Horizontal component.", f`F_x = 100\cos30^\circ = 86.6\ kN`], ["Vertical component.", f`F_y = 100\sin30^\circ = 50\ kN`]], a: "Fx = 86.6 kN, Fy = 50 kN" },
  ],
  dynamics: [
    { t: "Projectile range and height", p: "A ball is thrown at 20 m/s, 30° above the horizontal. Find the range and the maximum height (level ground).",
      s: [["Range.", f`R = \frac{v_0^2\sin2\theta}{g} = \frac{20^2\sin60^\circ}{9.81} = 35.31\ m`], ["Maximum height.", f`H = \frac{v_0^2\sin^2\theta}{2g} = \frac{400(0.25)}{19.62} = 5.10\ m`]], a: "R = 35.31 m, H = 5.10 m" },
    { t: "Block sliding down an incline", p: "A block slides from rest down a 30° incline with μk = 0.2. Find its acceleration.",
      s: [["Along the incline: gravity component minus friction.", f`ma = mg\sin\theta - \mu mg\cos\theta`], ["Mass cancels.", f`a = 9.81(\sin30^\circ - 0.2\cos30^\circ) = 9.81(0.5 - 0.1732)`]], a: "a = 3.21 m/s² down the incline" },
  ],
  strength: [
    { t: "Stress and elongation of a rod", p: "A 20 mm diameter steel rod, 2 m long, carries 50 kN tension. E = 200 GPa. Find the stress and elongation.",
      s: [["Area of the rod.", f`A = \frac{\pi(20)^2}{4} = 314.16\ mm^2`], ["Normal stress.", f`\sigma = \frac{P}{A} = \frac{50\,000}{314.16} = 159.2\ MPa`], ["Elongation.", f`\delta = \frac{PL}{AE} = \frac{50\,000(2000)}{314.16(200\,000)} = 1.59\ mm`]], a: "σ = 159.2 MPa, δ = 1.59 mm" },
    { t: "Bending stress in a beam", p: "A 6 m simply supported beam (200 × 400 mm) carries 10 kN/m. Find the maximum bending stress.",
      s: [["Maximum moment at midspan.", f`M = \frac{wL^2}{8} = \frac{10(6)^2}{8} = 45\ kN\cdot m`], ["Section modulus.", f`S = \frac{bh^2}{6} = \frac{200(400)^2}{6} = 5.333\times10^6\ mm^3`], ["Bending stress.", f`f_b = \frac{M}{S} = \frac{45\times10^6}{5.333\times10^6}`]], a: "fb = 8.44 MPa" },
  ],
  structural: [
    { t: "Cantilever moment and deflection", p: "A 3 m cantilever carries 12 kN/m. EI = 20 000 kN·m². Find the support moment, shear and tip deflection.",
      s: [["Shear at the support.", f`V = wL = 12(3) = 36\ kN`], ["Moment at the support.", f`M = \frac{wL^2}{2} = \frac{12(9)}{2} = 54\ kN\cdot m`], ["Tip deflection.", f`\delta = \frac{wL^4}{8EI} = \frac{12(81)}{8(20\,000)} = 0.00608\ m`]], a: "V = 36 kN, M = 54 kN·m, δ = 6.08 mm" },
    { t: "Fixed-end moments", p: "A fixed-fixed beam spans 8 m and carries 15 kN/m. Find the end and midspan moments.",
      s: [["Fixed-end moments (hogging).", f`M_{end} = -\frac{wL^2}{12} = -\frac{15(64)}{12} = -80\ kN\cdot m`], ["Midspan moment (sagging).", f`M_{mid} = \frac{wL^2}{24} = 40\ kN\cdot m`]], a: "Ends −80 kN·m, midspan +40 kN·m" },
  ],
  rcd: [
    { t: "Capacity of a singly reinforced beam", p: "b = 300 mm, d = 500 mm, As = 1500 mm², f'c = 28 MPa, fy = 415 MPa. Find φMn.",
      s: [["Depth of the stress block.", f`a = \frac{A_s f_y}{0.85f'_c b} = \frac{1500(415)}{0.85(28)(300)} = 87.18\ mm`], ["Neutral axis (β₁ = 0.85).", f`c = \frac{a}{\beta_1} = 102.57\ mm`], ["Check steel strain.", f`\varepsilon_s = 0.003\frac{d - c}{c} = 0.0116 > 0.005\ \Rightarrow\ \phi = 0.90`], ["Nominal moment.", f`M_n = A_s f_y\left(d - \frac{a}{2}\right) = 622\,500(456.41) = 284.1\ kN\cdot m`]], a: "φMn = 0.90(284.1) = 255.7 kN·m (tension-controlled)" },
    { t: "Required steel for a given moment", p: "Mu = 200 kN·m, b = 300 mm, d = 500 mm, f'c = 28 MPa, fy = 415 MPa. Find As.",
      s: [["Strength coefficient.", f`R_n = \frac{M_u}{\phi bd^2} = \frac{200\times10^6}{0.9(300)(500)^2} = 2.963\ MPa`], ["Steel ratio.", f`\rho = \frac{0.85f'_c}{f_y}\left[1 - \sqrt{1 - \frac{2R_n}{0.85f'_c}}\right] = 0.00765`], ["Check minimum.", f`\rho_{min} = \frac{1.4}{f_y} = 0.00337 < 0.00765\ \checkmark`], ["Steel area.", f`A_s = \rho bd = 0.00765(300)(500) = 1148\ mm^2`]], a: "As = 1148 mm² → use 4-20 mm Ø (1257 mm²)" },
  ],
  steel: [
    { t: "Tension member capacity (LRFD)", p: "Ag = 3000 mm², An = 2600 mm², U = 0.85, Fy = 248 MPa, Fu = 400 MPa. Find the design tensile strength.",
      s: [["Yielding of the gross section.", f`\phi P_n = 0.90F_yA_g = 0.90(248)(3000) = 669.6\ kN`], ["Effective net area.", f`A_e = UA_n = 0.85(2600) = 2210\ mm^2`], ["Rupture of the net section.", f`\phi P_n = 0.75F_uA_e = 0.75(400)(2210) = 663.0\ kN`]], a: "φPn = 663.0 kN (rupture governs)" },
    { t: "Flexural capacity of a compact beam", p: "A compact, laterally braced W-section has Zx = 1.2 × 10⁶ mm³, Fy = 345 MPa. Find φMn.",
      s: [["Plastic moment.", f`M_p = F_yZ_x = 345(1.2\times10^6) = 414\ kN\cdot m`], ["Design strength.", f`\phi M_n = 0.90M_p`]], a: "φMn = 372.6 kN·m" },
  ],
  fluids: [
    { t: "Bernoulli in a reducing pipe", p: "Water (Q = 0.1 m³/s) flows from a 300 mm to a 150 mm pipe at the same level. p₁ = 200 kPa. Find p₂ (no losses).",
      s: [["Velocities.", f`v_1 = \frac{0.1}{\pi(0.3)^2/4} = 1.415\ m/s, \quad v_2 = \frac{0.1}{\pi(0.15)^2/4} = 5.659\ m/s`], ["Bernoulli between 1 and 2.", f`p_2 = p_1 + \frac{\rho}{2}(v_1^2 - v_2^2) = 200 + \frac{1}{2}(2.00 - 32.02)`]], a: "p₂ ≈ 185.0 kPa" },
    { t: "Force on a vertical gate", p: "A vertical gate 2 m wide and 3 m high has its top 1 m below the water surface. Find the force and its location.",
      s: [["Depth to centroid.", f`\bar{h} = 1 + 1.5 = 2.5\ m`], ["Total force.", f`F = \gamma\bar{h}A = 9.81(2.5)(6) = 147.2\ kN`], ["Centre of pressure.", f`y_p = \bar{h} + \frac{I_g}{A\bar{h}} = 2.5 + \frac{2(3)^3/12}{6(2.5)} = 2.8\ m`]], a: "F = 147.2 kN, acting 2.8 m below the surface" },
    { t: "Flow in an open channel (Manning)", p: "Rectangular channel: b = 3 m, depth 1.5 m, n = 0.013, S = 0.001. Find Q.",
      s: [["Area, wetted perimeter, hydraulic radius.", f`A = 4.5\ m^2,\ P = 6\ m,\ R = 0.75\ m`], ["Manning's equation.", f`Q = \frac{1}{n}AR^{2/3}S^{1/2} = \frac{1}{0.013}(4.5)(0.75)^{2/3}(0.001)^{1/2}`]], a: "Q ≈ 9.04 m³/s" },
  ],
  hydro: [
    { t: "Peak runoff (Rational method)", p: "Catchment area 200 ha, runoff coefficient C = 0.6, rainfall intensity 50 mm/h. Find the peak flow.",
      s: [["Rational formula with A in hectares and i in mm/h.", f`Q = \frac{CiA}{360} = \frac{0.6(50)(200)}{360}`]], a: "Q = 16.67 m³/s" },
  ],
  geotech: [
    { t: "Saturated soil properties", p: "A saturated soil has Gs = 2.70 and e = 0.60. Find w, γsat and γd.",
      s: [["Water content (S = 1).", f`w = \frac{Se}{G_s} = \frac{0.60}{2.70} = 22.2\%`], ["Saturated unit weight.", f`\gamma_{sat} = \frac{(G_s + e)\gamma_w}{1 + e} = \frac{3.30(9.81)}{1.60} = 20.23\ kN/m^3`], ["Dry unit weight.", f`\gamma_d = \frac{G_s\gamma_w}{1 + e} = \frac{2.70(9.81)}{1.60} = 16.55\ kN/m^3`]], a: "w = 22.2%, γsat = 20.23 kN/m³, γd = 16.55 kN/m³" },
    { t: "Effective stress", p: "Water table at 2 m depth. Soil above: γ = 17 kN/m³; below: γsat = 20 kN/m³. Find σ' at 6 m.",
      s: [["Total stress.", f`\sigma = 2(17) + 4(20) = 114\ kPa`], ["Pore water pressure.", f`u = 4(9.81) = 39.24\ kPa`], ["Effective stress.", f`\sigma' = \sigma - u = 114 - 39.24`]], a: "σ' = 74.76 kPa" },
  ],
  foundation: [
    { t: "Active thrust on a retaining wall", p: "A 5 m wall retains sand with γ = 18 kN/m³ and φ = 30°. Find the Rankine active force and where it acts.",
      s: [["Active pressure coefficient.", f`K_a = \frac{1 - \sin30^\circ}{1 + \sin30^\circ} = \frac{1}{3}`], ["Active force per metre.", f`P_a = \tfrac{1}{2}K_a\gamma H^2 = \tfrac{1}{2}\left(\tfrac{1}{3}\right)(18)(25) = 75\ kN/m`], ["It acts at one-third of the height.", f`\bar{y} = \frac{H}{3} = 1.67\ m`]], a: "Pa = 75 kN/m, 1.67 m above the base" },
  ],
  slabs: [
    { t: "One-way slab design", p: "Simply supported slab, L = 3.5 m, SDL = 1.5 kPa, LL = 2.0 kPa, f'c = 21 MPa, fy = 420 MPa, 12 mm bars, 20 mm cover.",
      s: [["Minimum thickness (round up).", f`h = \frac{L}{20} = 175\ mm, \quad d = 175 - 20 - 6 = 149\ mm`], ["Factored load on a 1 m strip.", f`w_u = 1.2(23.5(0.175) + 1.5) + 1.6(2.0) = 9.94\ kN/m`], ["Factored moment.", f`M_u = \frac{w_uL^2}{8} = \frac{9.94(3.5)^2}{8} = 15.21\ kN\cdot m`], ["Steel ratio.", f`R_n = \frac{15.21\times10^6}{0.9(1000)(149)^2} = 0.761\ MPa \Rightarrow \rho = 0.00185`], ["Compare with temperature steel.", f`A_s = 0.00185(1000)(149) = 276 < 0.0018(1000)(175) = 315\ mm^2`], ["Spacing of 12 mm bars.", f`s = \frac{1000(113.1)}{315} = 359\ mm \Rightarrow 350\ mm`]], a: "h = 175 mm, 12 mm Ø main bars @ 350 mm" },
    { t: "Punching shear in a footing", p: "2.5 m square footing, 400 mm column, d = 400 mm, PD = 720 kN, PL = 480 kN, f'c = 21 MPa. Check punching shear.",
      s: [["Factored load and soil pressure.", f`P_u = 1.2(720) + 1.6(480) = 1632\ kN, \quad q_u = \frac{1632}{2.5^2} = 261.1\ kPa`], ["Critical perimeter at d/2 from the column face.", f`b_o = 4(0.4 + 0.4) = 3.2\ m`], ["Punching shear force.", f`V_u = 261.1(2.5^2 - 0.8^2) = 1464.9\ kN`], ["Concrete capacity.", f`\phi V_c = 0.75\left(\frac{\sqrt{21}}{3}\right)(3200)(400) = 1466.4\ kN`]], a: "Vu = 1464.9 kN ≤ φVc = 1466.4 kN → just OK" },
  ],
  surveying: [
    { t: "Correction for a wrong tape length", p: "A distance was measured as 450.00 m with a 30 m tape that is actually 30.02 m long. Find the true distance.",
      s: [["The tape is too long, so the measured length is too short.", f`D_{true} = D_m\frac{L_{actual}}{L_{nominal}} = 450\left(\frac{30.02}{30}\right)`]], a: "True distance = 450.30 m" },
    { t: "Differential levelling", p: "BM elevation = 100.000 m. Backsight on BM = 1.250 m, foresight on point A = 2.105 m. Find the elevation of A.",
      s: [["Height of instrument.", f`HI = 100.000 + 1.250 = 101.250\ m`], ["Elevation of A.", f`El_A = HI - FS = 101.250 - 2.105`]], a: "Elevation of A = 99.145 m" },
  ],
  transpo: [
    { t: "Stopping sight distance", p: "Design speed 80 kph, reaction time 2.5 s, f = 0.35 (level road). Find SSD.",
      s: [["Reaction distance.", f`d_r = 0.278vt = 0.278(80)(2.5) = 55.6\ m`], ["Braking distance.", f`d_b = \frac{v^2}{254f} = \frac{80^2}{254(0.35)} = 72.0\ m`]], a: "SSD = 127.6 m" },
    { t: "Superelevation of a curve", p: "Design speed 80 kph, radius 250 m, side friction f = 0.15. Find the required superelevation.",
      s: [["Curve equation.", f`e + f = \frac{v^2}{127R}`], ["Solve for e.", f`e = \frac{80^2}{127(250)} - 0.15 = 0.2016 - 0.15 = 0.052`]], a: "e = 5.2%" },
  ],
  construction: [
    { t: "Concrete materials for a slab", p: "Slab 5 m × 4 m × 100 mm, Class A mix (1:2:4). Per m³: 9 bags cement, 0.5 m³ sand, 1.0 m³ gravel.",
      s: [["Volume of concrete.", f`V = 5(4)(0.10) = 2.0\ m^3`], ["Multiply by the factors.", f`\text{Cement} = 2(9) = 18\ bags,\ \ \text{Sand} = 1.0\ m^3,\ \ \text{Gravel} = 2.0\ m^3`]], a: "18 bags cement, 1.0 m³ sand, 2.0 m³ gravel (add 5–10% waste)" },
    { t: "CHB for a wall", p: "A wall is 10 m long and 3 m high. How many 400 × 200 mm CHB are needed?",
      s: [["Wall area.", f`A = 10(3) = 30\ m^2`], ["12.5 blocks per square metre.", f`N = 12.5(30) = 375`]], a: "375 pieces (add about 5% for breakage)" },
  ],
  mgmt: [
    { t: "Present worth", p: "How much must be deposited now to have ₱100,000 in 5 years at 8% compounded annually?",
      s: [["Present worth formula.", f`P = \frac{F}{(1 + i)^n} = \frac{100\,000}{(1.08)^5} = \frac{100\,000}{1.4693}`]], a: "P = ₱68,058.32" },
    { t: "Critical path (CPM)", p: "A (3 days); B (5 days) after A; C (4 days) after A; D (2 days) after B and C. Find the project duration and critical path.",
      s: [["Path A–B–D.", f`3 + 5 + 2 = 10\ days`], ["Path A–C–D.", f`3 + 4 + 2 = 9\ days`], ["The longest path is critical; C has float.", f`\text{Float}_C = 10 - 9 = 1\ day`]], a: "Duration = 10 days, critical path A–B–D" },
  ],
  earthquake: [
    { t: "Static base shear (NSCP 2015)", p: "W = 10 000 kN, hn = 15 m, RC moment frame (Ct = 0.0731), R = 8.5, I = 1.0, Ca = 0.44, Cv = 0.64, Z = 0.4, Nv = 1.0.",
      s: [["Period (Method A).", f`T = C_th_n^{3/4} = 0.0731(15)^{0.75} = 0.557\ s`], ["Base shear formula.", f`V = \frac{C_vIW}{RT} = \frac{0.64(1)(10\,000)}{8.5(0.557)} = 1351\ kN`], ["Upper limit governs if smaller.", f`V_{max} = \frac{2.5C_aIW}{R} = \frac{2.5(0.44)(10\,000)}{8.5} = 1294\ kN`], ["Lower limits.", f`0.11C_aIW = 484\ kN, \quad \frac{0.8ZN_vIW}{R} = 376\ kN`]], a: "V = 1294 kN (upper limit governs); T < 0.7 s so Ft = 0" },
  ],
  wind: [
    { t: "Velocity pressure and wall pressure", p: "V = 250 kph, z = 10 m, exposure C, Kzt = 1.0, Kd = 0.85, G = 0.85, windward Cp = 0.8.",
      s: [["Convert V.", f`V = \frac{250}{3.6} = 69.44\ m/s`], ["Exposure coefficient (α = 9.5, zg = 274.32 m).", f`K_z = 2.01\left(\frac{10}{274.32}\right)^{2/9.5} = 1.00`], ["Velocity pressure.", f`q_z = 0.613(1.00)(1.0)(0.85)(69.44)^2 = 2515\ Pa`], ["Windward wall pressure.", f`p = q_zGC_p = 2.515(0.85)(0.8)`]], a: "qz = 2.52 kPa, windward p = 1.71 kPa" },
  ],
  pipes: [
    { t: "Hazen-Williams discharge", p: "A 300 mm pipe (C = 120) has a hydraulic gradient S = 0.002. Find the flow.",
      s: [["Hazen-Williams in SI.", f`Q = 0.2785CD^{2.63}S^{0.54}`], ["Substitute.", f`Q = 0.2785(120)(0.3)^{2.63}(0.002)^{0.54} = 33.42(0.04215)(0.03488)`]], a: "Q ≈ 0.0491 m³/s = 49.1 L/s" },
  ],
  groundimp: [
    { t: "Field compaction check", p: "Sand cone test: γ = 19.2 kN/m³, w = 12%. Laboratory γd,max = 18.0 kN/m³. Spec: 95% RC. Pass?",
      s: [["Field dry unit weight.", f`\gamma_d = \frac{\gamma}{1 + w} = \frac{19.2}{1.12} = 17.14\ kN/m^3`], ["Relative compaction.", f`RC = \frac{17.14}{18.0}\times100 = 95.2\%`]], a: "RC = 95.2% ≥ 95% → passes" },
  ],
};

// ---------- Diagrams (inline SVG, follow the light/dark theme) ----------
const svg = (body, h = 200) => `<svg viewBox="0 0 360 ${h}" class="dg" role="img">${body}</svg>`;
const arrow = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;

const DIAGRAMS = {
  statics: [{ title: "Free-body diagram of a simply supported beam", caption: "Pin at A gives Ax and Ay; roller at B gives By. Use ΣFx = 0, ΣFy = 0, ΣM = 0.",
    svg: svg(`${arrow}<line x1="40" y1="100" x2="320" y2="100" stroke-width="6" class="acc"/>
      <path d="M40 103 l-14 24 h28z" /><circle cx="320" cy="114" r="10"/><line x1="300" y1="126" x2="340" y2="126"/>
      <line x1="133" y1="40" x2="133" y2="94" marker-end="url(#ah)"/><text x="140" y="50">P = 30 kN</text>
      <line x1="40" y1="170" x2="40" y2="132" marker-end="url(#ah)"/><text x="10" y="186">Ay = 20 kN</text>
      <line x1="320" y1="170" x2="320" y2="128" marker-end="url(#ah)"/><text x="276" y="186">By = 10 kN</text>
      <text x="80" y="90">2 m</text><text x="220" y="90">4 m</text><text x="30" y="80">A</text><text x="324" y="80">B</text>`) }],
  strength: [{ title: "Shear and moment diagrams — uniform load", caption: "Simply supported span with w: shear is a straight line (wL/2 to −wL/2); moment is a parabola with max wL²/8 at midspan.",
    svg: svg(`<text x="8" y="22">w</text><g class="acc">${[50, 80, 110, 140, 170, 200, 230, 260, 290, 320].map((x) => `<line x1="${x}" y1="12" x2="${x}" y2="30"/>`).join("")}</g>
      <line x1="40" y1="34" x2="330" y2="34" stroke-width="4"/>
      <line x1="40" y1="100" x2="330" y2="100" stroke-dasharray="3 3"/><polygon points="40,62 330,138 330,100 40,100" class="fillA"/><text x="44" y="58">+wL/2</text><text x="270" y="152">−wL/2</text><text x="6" y="104">V</text>
      <line x1="40" y1="170" x2="330" y2="170" stroke-dasharray="3 3"/><path d="M40 170 Q185 110 330 170" class="acc" fill="none" stroke-width="2"/><text x="160" y="132">wL²/8</text><text x="6" y="174">M</text>`, 190) }],
  rcd: [{ title: "Whitney equivalent stress block", caption: "Concrete compression C = 0.85f'c·a·b acts at a/2; steel tension T = As·fy acts at d. Set C = T to find a.",
    svg: svg(`${arrow}<rect x="40" y="20" width="110" height="170"/><circle cx="70" cy="165" r="6" class="fillA"/><circle cx="95" cy="165" r="6" class="fillA"/><circle cx="120" cy="165" r="6" class="fillA"/>
      <line x1="40" y1="70" x2="150" y2="70" stroke-dasharray="4 3"/><text x="155" y="74">N.A.</text>
      <rect x="200" y="20" width="60" height="38" class="fillA"/><text x="266" y="36">0.85f'c</text><text x="266" y="52">depth a = β₁c</text>
      <line x1="290" y1="39" x2="220" y2="39" marker-end="url(#ah)"/><text x="296" y="78">C</text>
      <line x1="220" y1="165" x2="300" y2="165" marker-end="url(#ah)"/><text x="306" y="169">T = Asfy</text>
      <line x1="180" y1="20" x2="180" y2="165"/><text x="168" y="110" transform="rotate(-90 172 110)">d</text>`) }],
  geotech: [{ title: "Soil phase diagram", caption: "Total volume V = Vs + Vv; voids Vv = Va + Vw. e = Vv/Vs, n = Vv/V, w = Ww/Ws, S = Vw/Vv.",
    svg: svg(`<rect x="120" y="20" width="120" height="40"/><text x="160" y="45">Air</text>
      <rect x="120" y="60" width="120" height="50" class="fillW"/><text x="155" y="90">Water</text>
      <rect x="120" y="110" width="120" height="75" class="fillA"/><text x="158" y="152">Solids</text>
      <text x="70" y="45">Va</text><text x="70" y="90">Vw</text><text x="70" y="152">Vs</text>
      <text x="252" y="45">Wa ≈ 0</text><text x="252" y="90">Ww</text><text x="252" y="152">Ws</text>
      <line x1="100" y1="20" x2="100" y2="110"/><text x="18" y="70">Vv</text>`) }],
  foundation: [{ title: "Rankine active pressure on a retaining wall", caption: "Pressure grows linearly to Ka·γ·H at the base; the resultant Pa = ½KaγH² acts at H/3.",
    svg: svg(`${arrow}<rect x="120" y="20" width="22" height="160" class="fillA"/><rect x="80" y="180" width="130" height="16" class="fillA"/>
      <polygon points="142,20 142,180 260,180" class="fillW"/><text x="200" y="196">KaγH</text>
      <line x1="300" y1="127" x2="148" y2="127" marker-end="url(#ah)"/><text x="268" y="120">Pa</text>
      <line x1="320" y1="180" x2="320" y2="127"/><text x="326" y="158">H/3</text><text x="40" y="104">H</text><line x1="60" y1="20" x2="60" y2="180"/>`, 205) }],
  transpo: [{ title: "Simple horizontal curve", caption: "T = R tan(I/2), Lc = πRI/180, E = R[sec(I/2) − 1], M = R[1 − cos(I/2)].",
    svg: svg(`<line x1="20" y1="170" x2="180" y2="40" /><line x1="180" y1="40" x2="340" y2="170"/>
      <path d="M86 116 A160 160 0 0 0 274 116" fill="none" class="acc" stroke-width="3"/>
      <circle cx="86" cy="116" r="3"/><circle cx="274" cy="116" r="3"/><circle cx="180" cy="40" r="3"/>
      <text x="58" y="112">PC</text><text x="280" y="112">PT</text><text x="172" y="30">PI</text><text x="190" y="60">I</text>
      <line x1="180" y1="40" x2="180" y2="68" stroke-dasharray="3 3"/><text x="186" y="84">E</text>
      <text x="110" y="70">T</text><text x="240" y="70">T</text><text x="168" y="196">R from centre O below</text>`, 205) }],
  fluids: [{ title: "Rectangular open channel section", caption: "A = by, wetted perimeter P = b + 2y, hydraulic radius R = A/P. Most efficient section: b = 2y.",
    svg: svg(`<polyline points="80,30 80,160 280,160 280,30" fill="none" stroke-width="4"/>
      <rect x="82" y="80" width="196" height="78" class="fillW"/><line x1="70" y1="80" x2="290" y2="80" class="acc"/><text x="292" y="84">▽ WS</text>
      <text x="170" y="182">b</text><line x1="80" y1="172" x2="280" y2="172"/><text x="300" y="124">y</text><line x1="294" y1="80" x2="294" y2="160"/>`) }],
  dams: [{ title: "Forces on a gravity dam", caption: "Water thrust P at h/3, uplift U under the base, self-weight W at its centroid. Check overturning about the toe and sliding.",
    svg: svg(`${arrow}<polygon points="150,20 190,20 280,180 150,180" class="fillA"/>
      <polygon points="40,40 150,40 150,180" class="fillW"/><text x="44" y="34">Reservoir</text>
      <line x1="60" y1="133" x2="146" y2="133" marker-end="url(#ah)"/><text x="64" y="126">P = ½γh²</text>
      <line x1="190" y1="110" x2="190" y2="170" marker-end="url(#ah)"/><text x="196" y="130">W</text>
      <line x1="215" y1="198" x2="215" y2="184" marker-end="url(#ah)"/><text x="222" y="198">U (uplift)</text><text x="284" y="184">toe</text><text x="120" y="194">heel</text>`, 205) }],
  wind: [{ title: "Wind pressure on an enclosed building", caption: "Windward wall is pushed (+), leeward wall and roof are sucked (−). Internal pressure ±GCpi acts on all inside faces.",
    svg: svg(`${arrow}<rect x="140" y="70" width="100" height="110"/><polyline points="140,70 190,40 240,70" fill="none"/>
      ${[85, 110, 135, 160].map((y) => `<line x1="60" y1="${y}" x2="134" y2="${y}" marker-end="url(#ah)"/>`).join("")}<text x="44" y="64">+ windward</text>
      ${[95, 130, 165].map((y) => `<line x1="246" y1="${y}" x2="300" y2="${y}" marker-end="url(#ah)"/>`).join("")}<text x="250" y="80">− leeward</text>
      <line x1="165" y1="52" x2="152" y2="28" marker-end="url(#ah)"/><line x1="215" y1="52" x2="228" y2="28" marker-end="url(#ah)"/><text x="160" y="18">− roof suction</text>
      <text x="10" y="196">Wind →</text>`, 205) }],
};
DIAGRAMS.surveying = DIAGRAMS.transpo;
