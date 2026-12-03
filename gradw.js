// CivilHub — worked examples, diagrams and Filipino text for the graduate (MSCE) subjects.
// Loaded after worked4.js.

(function () {
  const addW = (id, list) => { WORKED[id] = (WORKED[id] || []).concat(list); };
  const addD = (id, d) => { DIAGRAMS[id] = (DIAGRAMS[id] || []).concat([d]); };

  addW("adveng", [
    { t: "Laplace transform solution of an ODE", p: "Solve y' + 2y = 0 with y(0) = 3 using Laplace transforms.",
      s: [["Transform both sides.", f`sY - 3 + 2Y = 0`], ["Solve for Y.", f`Y(s) = \frac{3}{s + 2}`], ["Invert using L{e^{at}} = 1/(s − a).", f`y(t) = 3e^{-2t}`]], a: "y(t) = 3e^(−2t)" },
    { t: "Eigenvalues of a 2×2 matrix", p: "Find the eigenvalues of A = [[4, 1], [2, 3]].",
      s: [["Characteristic equation.", f`\det\begin{bmatrix}4-\lambda & 1\\ 2 & 3-\lambda\end{bmatrix} = (4-\lambda)(3-\lambda) - 2 = 0`], ["Expand.", f`\lambda^2 - 7\lambda + 10 = 0`], ["Factor.", f`(\lambda - 5)(\lambda - 2) = 0`]], a: "λ = 5 and λ = 2" },
  ]);
  addW("strdyn", [
    { t: "Natural period of a one-storey frame", p: "A one-storey frame has a roof mass of 20,000 kg and lateral stiffness 8,000 kN/m. Find ωn, fn and Tn.",
      s: [["Natural circular frequency.", f`\omega_n = \sqrt{\frac{8\,000\,000}{20\,000}} = \sqrt{400} = 20\ rad/s`], ["Frequency.", f`f_n = \frac{20}{2\pi} = 3.18\ Hz`], ["Period.", f`T_n = \frac{1}{f_n} = 0.314\ s`]], a: "ωn = 20 rad/s, fn = 3.18 Hz, Tn = 0.314 s" },
    { t: "Damping from free-vibration decay", p: "Peak amplitudes in free vibration drop from 25 mm to 10 mm after 5 cycles. Find the damping ratio.",
      s: [["Logarithmic decrement over n cycles.", f`\delta = \frac{1}{n}\ln\frac{u_0}{u_n} = \frac{1}{5}\ln\frac{25}{10} = 0.1833`], ["Damping ratio (small damping).", f`\zeta \approx \frac{\delta}{2\pi} = \frac{0.1833}{6.283}`]], a: "ζ ≈ 0.029 (2.9%)" },
  ]);
  addW("elastic", [
    { t: "Plate flexural rigidity", p: "Find D for a 150 mm concrete slab with E = 25 GPa and ν = 0.2.",
      s: [["Flexural rigidity formula.", f`D = \frac{Et^3}{12(1-\nu^2)} = \frac{25\times10^9 (0.15)^3}{12(1 - 0.04)}`], ["Compute.", f`D = \frac{84.375\times10^6}{11.52} = 7.32\times10^6\ N\cdot m`]], a: "D ≈ 7.32 MN·m" },
    { t: "Thin pressure sphere", p: "A spherical steel tank (r = 5 m, t = 20 mm) holds gas at 1.2 MPa. Find the membrane stress.",
      s: [["Membrane stress in a sphere.", f`\sigma = \frac{pr}{2t} = \frac{1.2(5000)}{2(20)}`]], a: "σ = 150 MPa (same in every direction)" },
  ]);
  addW("stability", [
    { t: "Euler load of a fixed–pinned column", p: "A W-shape column, L = 6 m, I = 20×10⁶ mm⁴, E = 200 GPa, fixed at the base and pinned at the top (K = 0.7). Find Pcr.",
      s: [["Effective length.", f`KL = 0.7(6000) = 4200\ mm`], ["Euler load.", f`P_{cr} = \frac{\pi^2 (200\,000)(20\times10^6)}{4200^2} = \frac{3.948\times10^{13}}{1.764\times10^7}`]], a: "Pcr ≈ 2238 kN" },
    { t: "Plastic collapse of a fixed-end beam", p: "A fixed-end beam of span 8 m has Mp = 300 kN·m. Find the uniform load that causes collapse.",
      s: [["Mechanism: hinges at both ends and midspan; virtual work gives wu = 16Mp/L².", f`w_u = \frac{16(300)}{8^2} = \frac{4800}{64}`]], a: "wu = 75 kN/m" },
  ]);
  addW("pbsd", [
    { t: "Return period of the design earthquake", p: "Find the return period of ground motion with a 10% probability of exceedance in 50 years.",
      s: [["Poisson model.", f`T_R = \frac{-t}{\ln(1-P)} = \frac{-50}{\ln(0.90)}`], ["Compute.", f`T_R = \frac{50}{0.10536}`]], a: "TR ≈ 475 years" },
    { t: "Ductility-based force reduction", p: "A long-period structure (equal-displacement rule) yields at 40 mm and is allowed to reach 160 mm. Find μ and Rμ; repeat with the equal-energy rule.",
      s: [["Displacement ductility.", f`\mu = \frac{160}{40} = 4`], ["Equal-displacement rule.", f`R_\mu \approx \mu = 4`], ["Equal-energy rule (short period).", f`R_\mu = \sqrt{2(4) - 1} = \sqrt{7} = 2.65`]], a: "μ = 4; Rμ = 4 (long period), 2.65 (short period)" },
  ]);
  addW("advsoil", [
    { t: "Site period from shear-wave velocity", p: "A 30 m soft clay layer over rock has Vs = 150 m/s. Find the site period and Gmax (ρ = 1800 kg/m³).",
      s: [["Site period of a uniform layer.", f`T_s = \frac{4H}{V_s} = \frac{4(30)}{150} = 0.80\ s`], ["Small-strain shear modulus.", f`G_{max} = \rho V_s^2 = 1800(150)^2 = 40.5\times10^6\ Pa`]], a: "Ts = 0.80 s; Gmax = 40.5 MPa" },
    { t: "Cyclic stress ratio at depth", p: "At 6 m depth: σv = 108 kPa, σv' = 69 kPa, amax = 0.3g, rd = 0.95. Find CSR.",
      s: [["Seed–Idriss simplified method.", f`CSR = 0.65(0.3)\frac{108}{69}(0.95)`], ["Compute.", f`CSR = 0.195(1.565)(0.95)`]], a: "CSR ≈ 0.29" },
  ]);
  addW("advhyd", [
    { t: "SCS curve number runoff", p: "A 120 mm storm falls on a catchment with CN = 80. Find the direct runoff depth.",
      s: [["Potential retention.", f`S = \frac{25400}{80} - 254 = 63.5\ mm`], ["Initial abstraction 0.2S = 12.7 mm; runoff.", f`Q = \frac{(120 - 12.7)^2}{120 + 0.8(63.5)} = \frac{11\,513}{170.8}`]], a: "Q ≈ 67.4 mm" },
    { t: "Hydraulic jump depth", p: "Water flows at 0.5 m depth and 8 m/s in a wide rectangular channel. Find the depth after the jump.",
      s: [["Upstream Froude number.", f`Fr_1 = \frac{8}{\sqrt{9.81(0.5)}} = 3.61`], ["Sequent depth.", f`y_2 = \frac{0.5}{2}\left(\sqrt{1 + 8(3.61)^2} - 1\right) = 0.25(10.26 - 1)`]], a: "y₂ ≈ 2.32 m" },
  ]);
  addW("advcm", [
    { t: "Earned value status", p: "At month 6: PV = ₱12M, EV = ₱10M, AC = ₱11M, BAC = ₱40M. Find CV, SV, CPI, SPI and EAC.",
      s: [["Variances.", f`CV = 10 - 11 = -1M,\quad SV = 10 - 12 = -2M`], ["Indices.", f`CPI = \frac{10}{11} = 0.909,\quad SPI = \frac{10}{12} = 0.833`], ["Estimate at completion.", f`EAC = \frac{40}{0.909}`]], a: "Over budget and behind schedule; EAC ≈ ₱44M" },
    { t: "PERT probability of finishing", p: "The critical path has expected duration 120 days with variance 36 days². What is the probability of finishing within 126 days?",
      s: [["Standard normal variable.", f`z = \frac{126 - 120}{\sqrt{36}} = 1.0`], ["From the normal table, Φ(1.0) = 0.8413."]], a: "≈ 84%" },
  ]);

  addD("strdyn", { title: "SDOF system and response", caption: "Mass m on a spring k with damper c. Free vibration decays at the damped frequency; peaks shrink by the same ratio each cycle (logarithmic decrement).",
    svg: svg(`<rect x="20" y="40" width="10" height="90" class="fillA"/><line x1="30" y1="70" x2="50" y2="70"/><polyline points="50,70 56,60 64,80 72,60 80,80 88,60 94,70 110,70"/><text x="64" y="52">k</text>
      <line x1="30" y1="105" x2="70" y2="105"/><rect x="70" y="97" width="18" height="16"/><line x1="80" y1="105" x2="110" y2="105"/><text x="70" y="128">c</text>
      <rect x="110" y="55" width="50" height="65" class="acc"/><text x="128" y="92">m</text>
      <line x1="185" y1="90" x2="350" y2="90"/>${Array.from({ length: 33 }, (_, i) => { const x = 185 + i * 5, y = 90 - 40 * Math.exp(-i / 14) * Math.cos(i / 2.2); return `${i ? "L" : "M"}${x} ${y.toFixed(1)}`; }).reduce((a, s) => a + s + " ", `<path class="acc" fill="none" d="`) + `"/>`}<text x="300" y="110">t</text><text x="190" y="30">u(t)</text>`, 150) });
  addD("pbsd", { title: "Pushover capacity curve and performance levels", caption: "Base shear vs roof displacement from a pushover. The curve bends at yield; IO, LS and CP mark Immediate Occupancy, Life Safety and Collapse Prevention.",
    svg: svg(`${`<line x1="40" y1="160" x2="340" y2="160"/><line x1="40" y1="160" x2="40" y2="20"/>`}<path class="acc" fill="none" stroke-width="2.5" d="M40 160 L110 70 Q150 50 220 45 L300 52 L320 90"/>
      ${[["IO", 125], ["LS", 210], ["CP", 295]].map(([n, x]) => `<line x1="${x}" y1="160" x2="${x}" y2="40" stroke-dasharray="4 3"/><text x="${x - 8}" y="34">${n}</text>`).join("")}
      <text x="230" y="178">roof displacement</text><text x="44" y="16">base shear</text>`, 185) });
  addD("advsoil", { title: "Stress paths and the critical state line", caption: "In p′–q space a drained triaxial test follows a 3:1 path; undrained tests curve. All end on the critical state line q = Mp′.",
    svg: svg(`<line x1="30" y1="170" x2="340" y2="170"/><line x1="30" y1="170" x2="30" y2="15"/><line x1="30" y1="170" x2="310" y2="30" class="acc" stroke-width="2"/><text x="250" y="40">CSL: q = Mp′</text>
      <line x1="150" y1="170" x2="200" y2="20" stroke-dasharray="5 3"/><text x="190" y="120">drained (3:1)</text>
      <path fill="none" stroke-dasharray="2 3" d="M150 170 Q160 120 115 128"/><text x="60" y="150">undrained (NC)</text><text x="320" y="186">p′</text><text x="36" y="14">q</text>`, 190) });
  addD("advcm", { title: "Earned value S-curves", caption: "PV is the plan, EV the value of work done, AC what it cost. EV below PV = behind schedule; AC above EV = over budget.",
    svg: svg(`<line x1="30" y1="170" x2="340" y2="170"/><line x1="30" y1="170" x2="30" y2="15"/>
      <path fill="none" stroke-width="2" d="M30 168 C120 160 160 60 330 30"/><text x="300" y="25">PV</text>
      <path fill="none" class="acc" stroke-width="2" d="M30 168 C110 162 150 110 210 95"/><text x="214" y="98">EV</text>
      <path fill="none" stroke-dasharray="5 3" stroke-width="2" d="M30 168 C100 158 140 90 210 72"/><text x="214" y="70">AC</text>
      <line x1="210" y1="170" x2="210" y2="60" stroke-dasharray="2 3"/><text x="190" y="186">status date</text>`, 190) });

  addD("adveng", { title: "Fourier series of a square wave", caption: "Adding odd sine terms (4/π)[sin x + sin 3x/3 + sin 5x/5 + …] approaches a square wave; more terms give sharper corners.",
    svg: svg(`<line x1="20" y1="90" x2="340" y2="90"/><path fill="none" stroke-dasharray="4 3" d="M20 90 L20 40 L100 40 L100 140 L180 140 L180 40 L260 40 L260 140 L340 140"/>
      <path class="acc" fill="none" stroke-width="2" d="${Array.from({ length: 161 }, (_, i) => { const x = i * 2, th = (x / 160) * 2 * Math.PI; const y = [1, 3, 5, 7].reduce((a, n) => a + Math.sin(n * th) / n, 0) * 4 / Math.PI; return `${i ? "L" : "M"}${20 + x} ${(90 - 50 * y).toFixed(1)}`; }).join(" ")}"/>
      <text x="230" y="170">4 terms</text>`, 180) });
  addD("elastic", { title: "Plane stress element", caption: "A small element in plane stress carries σx, σy and τxy; σz = τxz = τyz = 0. Rotating the element gives the principal stresses (Mohr's circle).",
    svg: svg(`${arrow}<rect x="140" y="60" width="80" height="80" class="fillA"/>
      <line x1="220" y1="100" x2="280" y2="100" marker-end="url(#ah)"/><line x1="140" y1="100" x2="80" y2="100" marker-end="url(#ah)"/><text x="284" y="104">σx</text>
      <line x1="180" y1="60" x2="180" y2="15" marker-end="url(#ah)"/><line x1="180" y1="140" x2="180" y2="185" marker-end="url(#ah)"/><text x="186" y="20">σy</text>
      <line x1="150" y1="54" x2="210" y2="54" marker-end="url(#ah)" class="acc"/><line x1="226" y1="130" x2="226" y2="70" marker-end="url(#ah)" class="acc"/><text x="232" y="80">τxy</text>`, 195) });
  addD("stability", { title: "Column buckled shapes and effective length", caption: "Pinned–pinned bends in one half-wave (K = 1.0); fixed–fixed has KL = 0.5L; a cantilever buckles like half of a 2L pinned column (K = 2.0).",
    svg: svg(`${[[60, "K = 1.0", "M60 30 Q100 100 60 170"], [180, "K = 0.5", "M180 30 C180 70 210 70 210 100 C210 130 180 130 180 170"], [300, "K = 2.0", "M300 170 Q300 80 335 30"]].map(([x, k, d]) => `<line x1="${x}" y1="30" x2="${x}" y2="170" stroke-dasharray="3 3"/><path class="acc" fill="none" stroke-width="2.5" d="${d}"/><text x="${x - 22}" y="190">${k}</text>`).join("")}
      <rect x="160" y="22" width="40" height="8" class="fillA"/><rect x="160" y="170" width="40" height="8" class="fillA"/><rect x="280" y="170" width="40" height="8" class="fillA"/>`, 200) });
  addD("advhyd", { title: "Gradually varied flow profiles on a mild slope", caption: "On a mild slope (yn > yc): M1 above normal depth (backwater behind a dam), M2 between yn and yc (drawdown to a fall), M3 below yc (after a sluice gate).",
    svg: svg(`<line x1="20" y1="60" x2="340" y2="120"/><line x1="20" y1="95" x2="340" y2="155" stroke-dasharray="6 3"/><line x1="20" y1="150" x2="340" y2="190" stroke-width="3"/>
      <text x="300" y="112">NDL (yn)</text><text x="300" y="150">CDL (yc)</text>
      <path class="acc" fill="none" stroke-width="2" d="M40 62 Q140 75 200 70"/><text x="120" y="60">M1</text>
      <path class="acc" fill="none" stroke-width="2" d="M210 100 Q280 118 330 150"/><text x="250" y="98">M2</text>`, 200) });

  // ---------- worked examples for the gap-fill topics (data7.js) ----------
  addW("math", [
    { t: "Clock hands problem", p: "At what time after 3:00 are the hands of a clock first together?",
      s: [["Angle between hands: θ = |30H − 5.5M|. Set θ = 0 with H = 3.", f`0 = 30(3) - 5.5M`], ["Solve for M.", f`M = \frac{90}{5.5} = 16.36\ \text{min}`]], a: "≈ 3:16:22" },
  ]);
  addW("surveying", [
    { t: "Missing side of a closed traverse", p: "Three courses of a closed traverse give ΣLat = +45.20 m and ΣDep = −60.30 m. Find the length and bearing of the missing fourth course.",
      s: [["The missing course must cancel the sums.", f`\text{Lat}_4 = -45.20,\quad \text{Dep}_4 = +60.30`], ["Length.", f`L = \sqrt{45.20^2 + 60.30^2} = 75.36\ m`], ["Bearing: south (Lat −) and east (Dep +).", f`\beta = \tan^{-1}\frac{60.30}{45.20} = 53.15^\circ`]], a: "75.36 m, S 53.15° E" },
  ]);
  addW("statics", [
    { t: "Parabolic cable tension", p: "A cable spans 80 m with a sag of 8 m and carries 3 kN/m along the horizontal. Find H, Tmax and the cable length.",
      s: [["Horizontal tension.", f`H = \frac{wL^2}{8d} = \frac{3(80)^2}{8(8)} = 300\ kN`], ["Maximum tension at the supports.", f`T_{max} = \sqrt{300^2 + (3 \times 40)^2} = \sqrt{90\,000 + 14\,400}`], ["Approximate length.", f`S \approx 80 + \frac{8(8)^2}{3(80)} = 82.13\ m`]], a: "H = 300 kN, Tmax ≈ 323 kN, S ≈ 82.1 m" },
  ]);
  addW("dynamics", [
    { t: "Cylinder rolling down an incline", p: "A solid cylinder rolls without slipping down a 30° incline from rest. Find its speed after 5 m along the slope.",
      s: [["Energy: mgh = ½mv² + ½(½mr²)(v/r)² = ¾mv².", f`h = 5\sin 30^\circ = 2.5\ m`], ["Solve.", f`v = \sqrt{\tfrac{4}{3}gh} = \sqrt{\tfrac{4}{3}(9.81)(2.5)}`]], a: "v ≈ 5.72 m/s" },
  ]);

  Object.assign(FIL_W, {
    "Clock hands problem": { t: "Problema sa kamay ng orasan", p: "Anong oras pagkatapos ng 3:00 unang magsasama ang mga kamay ng orasan?", s: ["Anggulo ng mga kamay: θ = |30H − 5.5M|. Gawing θ = 0 at H = 3.", "I-solve ang M."], a: "≈ 3:16:22" },
    "Missing side of a closed traverse": { t: "Nawawalang side ng closed traverse", p: "Ang tatlong course ng closed traverse ay may ΣLat = +45.20 m at ΣDep = −60.30 m. Hanapin ang haba at bearing ng nawawalang ikaapat na course.", s: ["Dapat kanselahin ng nawawalang course ang mga suma.", "Haba.", "Bearing: south (Lat −) at east (Dep +)."], a: "75.36 m, S 53.15° E" },
    "Parabolic cable tension": { t: "Tension ng parabolic cable", p: "Ang cable ay may span na 80 m, sag na 8 m at load na 3 kN/m sa horizontal. Hanapin ang H, Tmax at haba ng cable.", s: ["Horizontal tension.", "Maximum tension sa supports.", "Tantyang haba."], a: "H = 300 kN, Tmax ≈ 323 kN, S ≈ 82.1 m" },
    "Cylinder rolling down an incline": { t: "Cylinder na gumugulong pababa ng incline", p: "Ang solid cylinder ay gumugulong nang walang dulas pababa ng 30° na incline mula sa pahinga. Hanapin ang bilis pagkatapos ng 5 m sa slope.", s: ["Energy: mgh = ½mv² + ½(½mr²)(v/r)² = ¾mv².", "I-solve."], a: "v ≈ 5.72 m/s" },
    "Laplace transform solution of an ODE": { t: "Solusyon ng ODE gamit ang Laplace transform", p: "I-solve ang y' + 2y = 0 na may y(0) = 3 gamit ang Laplace transform.", s: ["I-transform ang dalawang panig.", "I-solve ang Y.", "I-invert gamit ang L{e^{at}} = 1/(s − a)."], a: "y(t) = 3e^(−2t)" },
    "Eigenvalues of a 2×2 matrix": { t: "Eigenvalues ng 2×2 matrix", p: "Hanapin ang eigenvalues ng A = [[4, 1], [2, 3]].", s: ["Characteristic equation.", "I-expand.", "I-factor."], a: "λ = 5 at λ = 2" },
    "Natural period of a one-storey frame": { t: "Natural period ng one-storey frame", p: "Ang one-storey frame ay may roof mass na 20,000 kg at lateral stiffness na 8,000 kN/m. Hanapin ang ωn, fn at Tn.", s: ["Natural circular frequency.", "Frequency.", "Period."], a: "ωn = 20 rad/s, fn = 3.18 Hz, Tn = 0.314 s" },
    "Damping from free-vibration decay": { t: "Damping mula sa pagliit ng free vibration", p: "Bumaba ang peak amplitude mula 25 mm hanggang 10 mm pagkatapos ng 5 cycles. Hanapin ang damping ratio.", s: ["Logarithmic decrement sa n cycles.", "Damping ratio (maliit na damping)."], a: "ζ ≈ 0.029 (2.9%)" },
    "Plate flexural rigidity": { t: "Flexural rigidity ng plate", p: "Hanapin ang D ng 150 mm na concrete slab na may E = 25 GPa at ν = 0.2.", s: ["Formula ng flexural rigidity.", "I-compute."], a: "D ≈ 7.32 MN·m" },
    "Thin pressure sphere": { t: "Manipis na pressure sphere", p: "Ang spherical steel tank (r = 5 m, t = 20 mm) ay may gas na 1.2 MPa. Hanapin ang membrane stress.", s: ["Membrane stress sa sphere."], a: "σ = 150 MPa (pareho sa lahat ng direksyon)" },
    "Euler load of a fixed–pinned column": { t: "Euler load ng fixed–pinned column", p: "W-shape column, L = 6 m, I = 20×10⁶ mm⁴, E = 200 GPa, fixed sa base at pinned sa taas (K = 0.7). Hanapin ang Pcr.", s: ["Effective length.", "Euler load."], a: "Pcr ≈ 2238 kN" },
    "Plastic collapse of a fixed-end beam": { t: "Plastic collapse ng fixed-end beam", p: "Ang fixed-end beam na 8 m ang span ay may Mp = 300 kN·m. Hanapin ang uniform load na magdudulot ng collapse.", s: ["Mechanism: hinges sa dalawang dulo at gitna; sa virtual work, wu = 16Mp/L²."], a: "wu = 75 kN/m" },
    "Return period of the design earthquake": { t: "Return period ng design earthquake", p: "Hanapin ang return period ng ground motion na may 10% probability of exceedance sa 50 taon.", s: ["Poisson model.", "I-compute."], a: "TR ≈ 475 taon" },
    "Ductility-based force reduction": { t: "Force reduction batay sa ductility", p: "Ang long-period structure (equal-displacement rule) ay nag-yield sa 40 mm at pinapayagang umabot ng 160 mm. Hanapin ang μ at Rμ; ulitin gamit ang equal-energy rule.", s: ["Displacement ductility.", "Equal-displacement rule.", "Equal-energy rule (short period)."], a: "μ = 4; Rμ = 4 (long period), 2.65 (short period)" },
    "Site period from shear-wave velocity": { t: "Site period mula sa shear-wave velocity", p: "Ang 30 m na malambot na clay sa ibabaw ng bato ay may Vs = 150 m/s. Hanapin ang site period at Gmax (ρ = 1800 kg/m³).", s: ["Site period ng pare-parehong layer.", "Small-strain shear modulus."], a: "Ts = 0.80 s; Gmax = 40.5 MPa" },
    "Cyclic stress ratio at depth": { t: "Cyclic stress ratio sa lalim", p: "Sa 6 m na lalim: σv = 108 kPa, σv' = 69 kPa, amax = 0.3g, rd = 0.95. Hanapin ang CSR.", s: ["Seed–Idriss simplified method.", "I-compute."], a: "CSR ≈ 0.29" },
    "SCS curve number runoff": { t: "SCS curve number runoff", p: "Bumagsak ang 120 mm na ulan sa catchment na may CN = 80. Hanapin ang lalim ng direct runoff.", s: ["Potential retention.", "Initial abstraction 0.2S = 12.7 mm; runoff."], a: "Q ≈ 67.4 mm" },
    "Hydraulic jump depth": { t: "Lalim pagkatapos ng hydraulic jump", p: "Dumadaloy ang tubig sa 0.5 m na lalim at 8 m/s sa malapad na rectangular channel. Hanapin ang lalim pagkatapos ng jump.", s: ["Upstream Froude number.", "Sequent depth."], a: "y₂ ≈ 2.32 m" },
    "Earned value status": { t: "Status gamit ang earned value", p: "Sa ika-6 na buwan: PV = ₱12M, EV = ₱10M, AC = ₱11M, BAC = ₱40M. Hanapin ang CV, SV, CPI, SPI at EAC.", s: ["Variances.", "Indices.", "Estimate at completion."], a: "Over budget at behind schedule; EAC ≈ ₱44M" },
    "PERT probability of finishing": { t: "PERT probability na matapos", p: "Ang critical path ay may expected duration na 120 araw at variance na 36 araw². Ano ang probability na matapos sa loob ng 126 araw?", s: ["Standard normal variable.", "Mula sa normal table, Φ(1.0) = 0.8413."], a: "≈ 84%" },
  });
  Object.assign(FIL_D, {
    "Fourier series of a square wave": { t: "Fourier series ng square wave", c: "Ang pagdagdag ng odd sine terms (4/π)[sin x + sin 3x/3 + sin 5x/5 + …] ay papalapit sa square wave; mas maraming terms, mas matulis ang kanto." },
    "Plane stress element": { t: "Plane stress element", c: "Ang maliit na element sa plane stress ay may σx, σy at τxy; σz = τxz = τyz = 0. Ang pag-ikot ng element ang nagbibigay ng principal stresses (Mohr's circle)." },
    "Column buckled shapes and effective length": { t: "Hugis ng buckled column at effective length", c: "Ang pinned–pinned ay isang half-wave (K = 1.0); ang fixed–fixed ay KL = 0.5L; ang cantilever ay parang kalahati ng 2L na pinned column (K = 2.0)." },
    "Gradually varied flow profiles on a mild slope": { t: "Gradually varied flow profiles sa mild slope", c: "Sa mild slope (yn > yc): M1 sa itaas ng normal depth (backwater sa likod ng dam), M2 sa pagitan ng yn at yc (drawdown papunta sa fall), M3 sa ilalim ng yc (pagkatapos ng sluice gate)." },
    "SDOF system and response": { t: "SDOF system at response", c: "Mass m sa spring k na may damper c. Lumiliit ang free vibration sa damped frequency; pare-pareho ang ratio ng pagliit ng peaks bawat cycle (logarithmic decrement)." },
    "Pushover capacity curve and performance levels": { t: "Pushover capacity curve at performance levels", c: "Base shear laban sa roof displacement mula sa pushover. Bumabaluktot ang curve sa yield; ang IO, LS at CP ay Immediate Occupancy, Life Safety at Collapse Prevention." },
    "Stress paths and the critical state line": { t: "Stress paths at critical state line", c: "Sa p′–q space, 3:1 ang path ng drained triaxial test; kurba ang undrained. Lahat ay nagtatapos sa critical state line q = Mp′." },
    "Earned value S-curves": { t: "Earned value S-curves", c: "Ang PV ay ang plano, ang EV ay halaga ng natapos na trabaho, ang AC ay ang nagastos. EV na mas mababa sa PV = behind schedule; AC na mas mataas sa EV = over budget." },
  });
})();
