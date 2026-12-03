// CivilHub — gap fill: board-exam topics that were missing (plane geometry, word problems, multiple integrals,
// series, missing data in traverses, partition of land, triangulation, hydrographic & astronomical surveying,
// cables, 3-D forces, relative motion, plane kinetics) and more formulas for subjects that had few.
// Notes are [English, Filipino] pairs. Loaded after grad.js.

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

  // ---------- Mathematics ----------
  addTo("math", {
    topics: ["Plane geometry & polygons", "Algebra word problems (work, mixture, age, clock)", "Partial derivatives & multiple integrals", "Infinite series & power series"],
    notes: [
      ["Clock problems: the minute hand gains 5.5° per minute on the hour hand.", "Sa clock problems: 5.5° bawat minuto ang lamang ng minute hand sa hour hand."],
      ["Work problems: add rates, not times — 1/A + 1/B = 1/T.", "Sa work problems: pagsamahin ang rates, hindi ang oras — 1/A + 1/B = 1/T."],
    ],
    formulas: [
      { name: "Sum of interior angles of a polygon", tex: f`S = (n - 2)\,180^\circ` },
      { name: "Number of diagonals of a polygon", tex: f`d = \frac{n(n - 3)}{2}` },
      { name: "Area of a regular polygon", tex: f`A = \tfrac{1}{2}\,n\,s\,a = \frac{n s^2}{4\tan(180^\circ/n)}` },
      { name: "Heron's formula", tex: f`A = \sqrt{s(s-a)(s-b)(s-c)},\quad s = \frac{a+b+c}{2}` },
      { name: "Cyclic quadrilateral (Brahmagupta)", tex: f`A = \sqrt{(s-a)(s-b)(s-c)(s-d)}` },
      { name: "Work problems (combined rate)", tex: f`\frac{1}{T} = \frac{1}{t_A} + \frac{1}{t_B}` },
      { name: "Clock problem (angle between hands)", tex: f`\theta = \left|30H - 5.5M\right|` },
      { name: "Mixture problem", tex: f`c_1 V_1 + c_2 V_2 = c_f (V_1 + V_2)` },
      { name: "Double integral (area / volume)", tex: f`V = \iint_R f(x,y)\,dA` },
      { name: "Total differential", tex: f`dz = \frac{\partial z}{\partial x}dx + \frac{\partial z}{\partial y}dy` },
      { name: "Geometric series sum", tex: f`\sum_{n=0}^{\infty} ar^n = \frac{a}{1 - r},\quad |r| < 1` },
      { name: "Taylor series", tex: f`f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}(x - a)^n` },
    ],
  });

  // ---------- Surveying ----------
  addTo("surveying", {
    topics: ["Missing data in a closed traverse", "Partition of land", "Triangulation & trilateration", "Hydrographic & astronomical surveying"],
    notes: [
      ["Missing data: in a closed traverse ΣLat = 0 and ΣDep = 0, so up to two unknowns (a length and/or a bearing) can be solved.", "Missing data: sa closed traverse ΣLat = 0 at ΣDep = 0, kaya hanggang dalawang unknown (haba at/o bearing) ang masosolve."],
      ["Astronomical azimuth is usually found from Polaris or the sun; it fixes the true meridian of a survey.", "Ang astronomical azimuth ay karaniwang kinukuha sa Polaris o sa araw; ito ang nagtatakda ng true meridian ng survey."],
    ],
    formulas: [
      { name: "Latitude and departure", tex: f`\text{Lat} = L\cos\beta,\quad \text{Dep} = L\sin\beta` },
      { name: "Missing side from closure", tex: f`L = \sqrt{(\Sigma \text{Lat})^2 + (\Sigma \text{Dep})^2},\quad \tan\beta = \frac{\Sigma\text{Dep}}{\Sigma\text{Lat}}` },
      { name: "Area by DMD", tex: f`2A = \sum (\text{DMD} \times \text{Lat})` },
      { name: "Area by coordinates", tex: f`A = \tfrac{1}{2}\left|\sum (x_i y_{i+1} - x_{i+1} y_i)\right|` },
      { name: "Relative error of closure", tex: f`\text{REC} = \frac{\sqrt{(\Sigma \text{Lat})^2 + (\Sigma \text{Dep})^2}}{\text{perimeter}}` },
      { name: "Triangulation: sine law for unknown sides", tex: f`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}` },
      { name: "Spherical excess", tex: f`E = A + B + C - 180^\circ \approx \frac{\text{area}}{R^2}\ (\text{rad})` },
      { name: "Curvature and refraction correction", tex: f`h_{cr} = 0.0675\,K^2\ (\text{m, K in km})` },
    ],
  });

  // ---------- Statics & Dynamics ----------
  addTo("statics", {
    topics: ["Cables (parabolic & catenary)", "Space (3-D) force systems"],
    notes: [["A cable carrying load uniform along the horizontal hangs as a parabola; one carrying its own weight hangs as a catenary.", "Parabola ang hugis ng cable na may pantay na load sa horizontal; catenary kapag sariling bigat ang dala."]],
    formulas: [
      { name: "Parabolic cable — horizontal tension", tex: f`H = \frac{wL^2}{8d}` },
      { name: "Parabolic cable — maximum tension", tex: f`T_{max} = \sqrt{H^2 + \left(\frac{wL}{2}\right)^2}` },
      { name: "Parabolic cable — length (approx.)", tex: f`S \approx L + \frac{8d^2}{3L}` },
      { name: "Catenary", tex: f`y = c\cosh\frac{x}{c},\quad T = wy,\quad H = wc` },
      { name: "3-D force components", tex: f`F_x = F\cos\theta_x,\ F_y = F\cos\theta_y,\ F_z = F\cos\theta_z` },
      { name: "Moment of a force (vector)", tex: f`\mathbf{M} = \mathbf{r} \times \mathbf{F}` },
    ],
  });
  addTo("dynamics", {
    topics: ["Relative & dependent motion", "Kinetics of rigid bodies in plane motion"],
    notes: [["For pulley systems, write the total rope length as constant; differentiating gives the velocity and acceleration relations.", "Sa pulley systems, isulat na constant ang kabuuang haba ng lubid; i-differentiate para makuha ang relasyon ng velocity at acceleration."]],
    formulas: [
      { name: "Relative velocity", tex: f`\mathbf{v}_{A} = \mathbf{v}_{B} + \mathbf{v}_{A/B}` },
      { name: "Dependent motion (single rope)", tex: f`s_A + 2s_B = \text{const} \;\Rightarrow\; v_A = -2v_B` },
      { name: "Plane motion of a rigid body", tex: f`\Sigma F = m\bar{a},\quad \Sigma M_G = \bar{I}\alpha` },
      { name: "Rolling without slipping", tex: f`v_G = r\omega,\quad a_G = r\alpha` },
      { name: "Kinetic energy of a rigid body", tex: f`T = \tfrac{1}{2}m\bar{v}^2 + \tfrac{1}{2}\bar{I}\omega^2` },
    ],
  });

  // ---------- More formulas where a subject had few ----------
  addTo("laws", {
    formulas: [
      { name: "CELE passing rule (RA 544)", tex: f`\bar{x}_{weighted} \geq 70\%,\quad \text{each subject} \geq 50\%` },
      { name: "Weighted general average", tex: f`\bar{x} = \sum w_i x_i \quad (w = 0.35,\ 0.30,\ 0.35)` },
      { name: "CPD units required for PRC renewal (per 3 years)", tex: f`\text{CPD} = 15\ \text{units (current PRC rule)}` },
      { name: "Liquidated damages (RA 9184 IRR)", tex: f`LD = 0.001 \times \text{cost of unperformed work} \times \text{days of delay}` },
    ],
  });
  addTo("computing", {
    formulas: [
      { name: "Linear interpolation", tex: f`y = y_1 + \frac{(x - x_1)(y_2 - y_1)}{x_2 - x_1}` },
      { name: "Least-squares line", tex: f`m = \frac{n\Sigma xy - \Sigma x\Sigma y}{n\Sigma x^2 - (\Sigma x)^2},\quad b = \bar{y} - m\bar{x}` },
      { name: "Root-mean-square error", tex: f`RMSE = \sqrt{\frac{1}{n}\sum (y_i - \hat{y}_i)^2}` },
      { name: "Floating-point relative error", tex: f`\varepsilon = \frac{|x - \tilde{x}|}{|x|}` },
    ],
  });
  addTo("retrofit", {
    formulas: [
      { name: "UPV pulse velocity", tex: f`V = \frac{L}{t}` },
      { name: "Core strength correction for L/D", tex: f`f_c' = F_{L/D}\,F_{dia}\,F_{mc}\,F_d\,f_{core}` },
      { name: "FRP confined strength (ACI 440.2R)", tex: f`f_{cc}' = f_c' + \psi_f\,3.3\,\kappa_a f_l` },
      { name: "Demand-capacity ratio", tex: f`DCR = \frac{\text{demand}}{\text{capacity}} \leq 1.0` },
    ],
  });
  addTo("methods", {
    formulas: [
      { name: "Equipment production rate", tex: f`Q = q \times \frac{60}{t_{cycle}} \times E\ \ (\text{m}^3/\text{h})` },
      { name: "Truck cycle time", tex: f`t = t_{load} + t_{haul} + t_{dump} + t_{return} + t_{spot}` },
      { name: "Trucks needed to match a loader", tex: f`N = \frac{t_{truck\ cycle}}{t_{load}}` },
      { name: "Equipment hourly cost", tex: f`C = \frac{\text{ownership} + \text{operating}}{\text{hours used}}` },
    ],
  });
  addTo("bldgsys", {
    formulas: [
      { name: "Electrical power", tex: f`P = VI\cos\phi\ (\text{1-phase}),\quad P = \sqrt{3}\,V_L I_L\cos\phi\ (\text{3-phase})` },
      { name: "Cooling load (sensible)", tex: f`q = 1.23\,Q\,\Delta T\ \ (\text{W; Q in L/s})` },
      { name: "Lighting (lumen method)", tex: f`N = \frac{E \times A}{\Phi \times CU \times MF}` },
      { name: "Water supply fixture units → pipe size via Hunter's curve", tex: f`Q_{design} = f(\Sigma \text{WSFU})` },
    ],
  });
  addTo("cadbim", {
    formulas: [
      { name: "Drawing scale", tex: f`\text{actual length} = \text{drawing length} \times \text{scale factor}` },
      { name: "Isometric scale", tex: f`\text{isometric length} \approx 0.816 \times \text{true length}` },
      { name: "Slope from contours", tex: f`S = \frac{\text{contour interval}}{\text{horizontal distance}}` },
    ],
  });
  addTo("wind", {
    formulas: [
      { name: "Velocity pressure (NSCP 207B)", tex: f`q_z = 0.613\,K_z K_{zt} K_d V^2\ \ (\text{Pa, V in m/s})` },
      { name: "Velocity pressure exposure coefficient", tex: f`K_z = 2.01\left(\frac{z}{z_g}\right)^{2/\alpha}` },
      { name: "Design wind pressure (enclosed, MWFRS)", tex: f`p = qGC_p - q_i(GC_{pi})` },
    ],
  });
  addTo("transplan", {
    formulas: [
      { name: "Gravity model", tex: f`T_{ij} = P_i\,\frac{A_j F_{ij}}{\sum_k A_k F_{ik}}` },
      { name: "Multinomial logit", tex: f`P(i) = \frac{e^{U_i}}{\sum_j e^{U_j}}` },
      { name: "BPR link performance", tex: f`t = t_0\left[1 + 0.15\left(\frac{v}{c}\right)^4\right]` },
    ],
  });
  addTo("drainage", {
    formulas: [
      { name: "Rational method (A in ha)", tex: f`Q = \frac{CiA}{360}` },
      { name: "Kirpich time of concentration", tex: f`t_c = 0.0195\,L^{0.77}S^{-0.385}\ (\text{min; L in m})` },
      { name: "Composite runoff coefficient", tex: f`C = \frac{\sum C_i A_i}{\sum A_i}` },
    ],
  });
  addTo("urban", {
    formulas: [
      { name: "Floor area ratio", tex: f`FAR = \frac{\text{gross floor area}}{\text{lot area}}` },
      { name: "Geometric population projection", tex: f`P_n = P_0(1 + r)^n` },
      { name: "Arithmetic population projection", tex: f`P_n = P_0 + n\,\bar{\Delta P}` },
      { name: "Gross density", tex: f`D = \frac{\text{population (or units)}}{\text{gross area}}` },
    ],
  });
  addTo("coastal", {
    formulas: [
      { name: "Deep-water wavelength", tex: f`L_0 = \frac{gT^2}{2\pi} \approx 1.56\,T^2\ (\text{m})` },
      { name: "Shallow-water wave speed", tex: f`c = \sqrt{gd}` },
      { name: "Hudson formula (armour stone)", tex: f`W = \frac{\gamma_r H^3}{K_D (S_r - 1)^3 \cot\alpha}` },
    ],
  });
  addTo("waterres", {
    formulas: [
      { name: "Hydropower", tex: f`P = \eta\,\gamma\,Q\,H` },
      { name: "Reservoir storage (mass curve)", tex: f`S_{t+1} = S_t + I_t - O_t - E_t` },
      { name: "Irrigation requirement", tex: f`NIR = ET_c - P_{eff}` },
    ],
  });
  addTo("timber", {
    formulas: [
      { name: "Timber bending stress", tex: f`f_b = \frac{6M}{bd^2} \leq F_b'` },
      { name: "Timber horizontal shear (rectangle)", tex: f`f_v = \frac{3V}{2bd} \leq F_v'` },
    ],
  });
  addTo("offshore", {
    formulas: [
      { name: "Morison equation (wave force per length)", tex: f`f = \tfrac{1}{2}\rho C_D D\,u|u| + \rho C_M \frac{\pi D^2}{4}\dot{u}` },
      { name: "Linear wave orbital velocity (deep water)", tex: f`u_{max} = \frac{\pi H}{T}e^{kz}` },
    ],
  });
})();
