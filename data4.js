// CivilHub — remaining gap subjects: wind loads, shear walls & lateral systems, masonry,
// slabs/stairs/footings, ground improvement, pipe networks, air & noise pollution, FEM.
// Loaded after data3.js.

SUBJECTS.push(
  {
    id: "wind", group: "struct", name: "Wind Loads (NSCP 207 / ASCE 7)", icon: "🌬", color: "#0e7490",
    desc: "Basic wind speed, velocity pressure, and design wind pressures on buildings and structures.",
    topics: ["Basic wind speed maps", "Risk category & importance", "Exposure categories B, C, D", "Velocity pressure coefficient Kz", "Topographic factor Kzt", "Directionality factor Kd", "Gust effect factor G", "Pressure coefficients Cp & GCpi", "MWFRS vs components & cladding", "Wind on roofs, signs & towers"],
    notes: [
      "NSCP 2015 Section 207 follows ASCE 7-10: V is a 3-second gust at 10 m in exposure C.",
      "Philippine basic wind speeds go up to about 290–320 kph in typhoon-prone eastern areas — check the NSCP map for your site.",
      "Kd = 0.85 for buildings (MWFRS and C&C).",
      "Internal pressure GCpi = ±0.18 for enclosed, ±0.55 for partially enclosed buildings.",
      "Roofs and corners get the highest suction — that's where roofing sheets fail in typhoons.",
    ],
    formulas: [
      { name: "Velocity pressure (V in m/s)", tex: f`q_z = 0.613\,K_z K_{zt} K_d V^2\ \ (N/m^2)` },
      { name: "Velocity pressure (V in kph)", tex: f`q_z = 47.3\times10^{-6}\,K_z K_{zt} K_d V^2\ \ (kPa)` },
      { name: "Velocity pressure exposure coefficient", tex: f`K_z = 2.01\left(\frac{z}{z_g}\right)^{2/\alpha}, \quad 4.6\ m \le z \le z_g` },
      { name: "Design wind pressure — enclosed building (MWFRS)", tex: f`p = qGC_p - q_i(GC_{pi})` },
      { name: "Wind force on a sign or open structure", tex: f`F = q_z G C_f A_f` },
    ],
  },
  {
    id: "lateral", group: "struct", name: "Shear Walls & Lateral Systems", icon: "🧱", color: "#9f1239",
    desc: "How buildings resist earthquake and wind: moment frames, shear walls, braced frames and diaphragms.",
    topics: ["Load path for lateral loads", "Moment-resisting frames (SMRF, IMRF, OMRF)", "Shear walls & coupled walls", "Braced frames (CBF, EBF)", "Dual systems", "Diaphragms (rigid vs flexible)", "Centre of mass & centre of rigidity", "Torsion & accidental eccentricity", "Storey drift limits", "Irregularities (soft storey, torsional)", "Boundary elements & detailing"],
    notes: [
      "Lateral load path: diaphragm (slab) → vertical elements (walls/frames) → foundation.",
      "Stiffer walls attract more load: wall force is shared in proportion to rigidity.",
      "Shear walls should be placed symmetrically to avoid torsion.",
      "NSCP 2015 drift limit: 0.025h for T < 0.7 s, 0.020h for T ≥ 0.7 s (inelastic drift).",
      "Soft storey (open ground floor for parking) is a common collapse cause in earthquakes.",
    ],
    formulas: [
      { name: "Rigidity of a cantilever wall (flexure + shear)", tex: f`R = \frac{1}{\frac{h^3}{3EI} + \frac{1.2h}{AG}}` },
      { name: "Distribution of storey shear by rigidity", tex: f`V_i = \frac{R_i}{\sum R}V` },
      { name: "Centre of rigidity", tex: f`x_{cr} = \frac{\sum R_y x}{\sum R_y}, \quad y_{cr} = \frac{\sum R_x y}{\sum R_x}` },
      { name: "Torsional shear in a wall", tex: f`V_t = \frac{R_i d_i}{J}\,T, \quad J = \sum R d^2` },
      { name: "Accidental eccentricity", tex: f`e_a = \pm 0.05L` },
      { name: "Inelastic storey drift (NSCP 2015)", tex: f`\Delta_M = 0.7R\Delta_S` },
      { name: "Nominal shear strength of a wall", tex: f`V_n = A_{cv}\left(\alpha_c\lambda\sqrt{f'_c} + \rho_t f_y\right)` },
    ],
  },
  {
    id: "masonry", group: "struct", name: "Masonry Design (CHB & Brick)", icon: "🧱", color: "#a16207",
    desc: "Concrete hollow blocks, reinforced masonry walls, and how to estimate and design them.",
    topics: ["Masonry units: CHB, brick, stone", "Mortar & grout types", "Unreinforced vs reinforced masonry", "Allowable stress design of walls", "Vertical & horizontal reinforcement", "Lintels & bond beams", "Seismic detailing (NSCP Ch. 7)", "CHB estimating"],
    notes: [
      "Standard CHB face is 400 × 200 mm, thickness 100, 150 or 200 mm — about 12.5 blocks per m².",
      "Load-bearing CHB walls are usually 150 mm or more, grouted where bars are placed.",
      "Typical reinforcement: 10 mm vertical bars @ 400–600 mm and horizontal bars every 2–3 courses.",
      "CHB walls in RC frames are infill: tie them to columns and beams so they don't topple in earthquakes.",
    ],
    formulas: [
      { name: "Number of CHB", tex: f`N = 12.5 \times A_{wall}\ (m^2)` },
      { name: "Axial stress check (ASD)", tex: f`f_a = \frac{P}{A_n} \le F_a` },
      { name: "Allowable axial stress (h/r ≤ 99)", tex: f`F_a = 0.25f'_m\left[1 - \left(\frac{h}{140r}\right)^2\right]` },
      { name: "Flexural stress in reinforced masonry", tex: f`f_b = \frac{2M}{jkbd^2}, \quad f_s = \frac{M}{A_s jd}` },
    ],
  },
  {
    id: "slabs", group: "struct", name: "RC Slabs, Stairs & Footings", icon: "▦", color: "#1d4ed8",
    desc: "Design of one-way and two-way slabs, stairs, and isolated/combined footings (NSCP/ACI).",
    topics: ["One-way slabs", "Minimum thickness tables", "Shrinkage & temperature steel", "Two-way slabs (coefficient method)", "Flat plates & punching shear", "Stairs (waist-slab type)", "Isolated square footings", "One-way & two-way shear in footings", "Combined & strap footings", "Mat foundations"],
    notes: [
      "One-way if long side / short side > 2; otherwise two-way action.",
      "Minimum one-way slab thickness (fy = 420 MPa): simply supported L/20, one end continuous L/24, both ends continuous L/28, cantilever L/10.",
      "Shrinkage & temperature steel: 0.0018bh for fy = 420 MPa; spacing ≤ 5h or 450 mm.",
      "Footings are sized with service loads, then designed with factored loads.",
      "Check punching (two-way) shear at d/2 from the column face — it usually controls footing depth.",
    ],
    formulas: [
      { name: "Moment in one-way slab (1 m strip)", tex: f`M_u = \frac{w_u L^2}{8}\ \text{(simple)}, \quad \frac{w_u L^2}{10}\text{ to }\frac{w_u L^2}{16}\ \text{(continuous)}` },
      { name: "Temperature steel", tex: f`A_{s,t} = 0.0018\,b\,h` },
      { name: "Required footing area", tex: f`A = \frac{P_{DL} + P_{LL}}{q_a - \gamma_c h_f - \gamma_s h_s}` },
      { name: "Factored soil pressure", tex: f`q_u = \frac{P_u}{A}` },
      { name: "Punching shear capacity", tex: f`\phi V_c = \phi\,\tfrac{1}{3}\sqrt{f'_c}\,b_o d, \quad b_o = 4(c + d)` },
      { name: "Beam (one-way) shear capacity", tex: f`\phi V_c = \phi\,\tfrac{1}{6}\sqrt{f'_c}\,b d` },
      { name: "Stair waist-slab load along the slope", tex: f`w = \gamma_c\left(\frac{t}{\cos\theta} + \frac{R}{2}\right)` },
    ],
  },
  {
    id: "groundimp", group: "geo", name: "Ground Improvement", icon: "🪨", color: "#78350f",
    desc: "Making weak soil stronger: compaction, preloading, drains, stone columns, grouting and stabilisation.",
    topics: ["Compaction (Proctor tests)", "Field compaction control", "Dynamic compaction & vibro-compaction", "Preloading & surcharge", "Prefabricated vertical drains (PVD)", "Stone columns", "Deep soil mixing", "Grouting (permeation, jet, compaction)", "Lime & cement stabilisation", "Geosynthetics", "Liquefaction mitigation"],
    notes: [
      "Specifications usually require ≥ 95% relative compaction (of modified or standard Proctor).",
      "Compact at or slightly wet of optimum moisture content for best results.",
      "PVDs shorten the drainage path, so consolidation finishes in months instead of years.",
      "Stone columns densify loose sand and drain pore pressure — used against liquefaction.",
      "Reclamation projects in Manila Bay rely heavily on PVDs and surcharge.",
    ],
    formulas: [
      { name: "Relative compaction", tex: f`RC = \frac{\gamma_{d,field}}{\gamma_{d,max}}\times100\%` },
      { name: "Dry unit weight", tex: f`\gamma_d = \frac{\gamma}{1 + w}` },
      { name: "Zero-air-voids line", tex: f`\gamma_{zav} = \frac{G_s\gamma_w}{1 + wG_s}` },
      { name: "Time for consolidation", tex: f`t = \frac{T_v H_{dr}^2}{c_v}, \quad T_{v,90\%} = 0.848` },
      { name: "Dynamic compaction depth (Ménard)", tex: f`D \approx n\sqrt{W H}\ \ (W\ \text{in t},\ H\ \text{in m})` },
      { name: "Radial consolidation (Barron/Hansbo)", tex: f`t = \frac{D_e^2}{8c_h}\,\mu\,\ln\frac{1}{1 - U_h}` },
      { name: "Area replacement ratio (stone columns)", tex: f`a_s = \frac{A_c}{A}` },
    ],
  },
  {
    id: "pipes", group: "water", name: "Pipe Networks & Water Distribution", icon: "🚰", color: "#0284c7",
    desc: "Pipes in series and parallel, Hardy Cross network analysis, pumps and water distribution systems.",
    topics: ["Major & minor losses", "Hazen-Williams & Darcy-Weisbach", "Pipes in series", "Pipes in parallel", "Three-reservoir problem", "Hardy Cross method", "Equivalent pipe", "Pumps: power, efficiency, NPSH", "Water demand & distribution systems", "Water hammer"],
    notes: [
      "Series: same Q in each pipe; head losses add.",
      "Parallel: same head loss in each pipe; flows add.",
      "Hardy Cross: guess flows that satisfy continuity, then correct each loop until Σh ≈ 0.",
      "Use Hazen-Williams C ≈ 130–150 for new PVC/HDPE, ≈ 100 for old cast iron.",
      "Keep residual pressure in Philippine distribution lines around 7–10 m (≈ 70–100 kPa) or more.",
    ],
    formulas: [
      { name: "Hazen-Williams (SI)", tex: f`Q = 0.2785\,C D^{2.63} S^{0.54}` },
      { name: "Hazen-Williams head loss (SI)", tex: f`h_f = \frac{10.67\,L\,Q^{1.852}}{C^{1.852}D^{4.87}}` },
      { name: "Darcy head loss in terms of Q", tex: f`h_f = \frac{0.0826\,fLQ^2}{D^5}` },
      { name: "Minor loss", tex: f`h_m = K\frac{v^2}{2g}` },
      { name: "Hardy Cross loop correction", tex: f`\Delta Q = -\frac{\sum kQ|Q|^{n-1}}{\sum nk|Q|^{n-1}}` },
      { name: "Pump power", tex: f`P = \frac{\gamma Q H}{\eta}` },
      { name: "Water hammer pressure rise", tex: f`\Delta p = \rho c\,\Delta v` },
    ],
  },
  {
    id: "airpol", group: "env", name: "Air Pollution & Noise Control", icon: "🏭", color: "#475569",
    desc: "Air pollutants, dispersion from stacks, air quality standards and construction noise.",
    topics: ["Criteria pollutants (PM2.5, PM10, SO₂, NOx, CO, O₃)", "Sources & effects", "Atmospheric stability", "Gaussian plume dispersion", "Air pollution control devices", "Clean Air Act (RA 8749)", "Air quality index", "Noise levels & decibel addition", "Construction dust & noise control"],
    notes: [
      "RA 8749 (Philippine Clean Air Act of 1999) sets emission and ambient standards, enforced by DENR-EMB.",
      "Decibels add logarithmically: two equal sources = +3 dB, ten equal sources = +10 dB.",
      "Unstable air (sunny afternoons) disperses plumes well; stable air (clear nights) traps pollution.",
      "Control devices: cyclones, bag filters, electrostatic precipitators, wet scrubbers.",
    ],
    formulas: [
      { name: "Gaussian plume (ground-level, centreline)", tex: f`C = \frac{Q}{\pi u\sigma_y\sigma_z}\exp\left(-\frac{H^2}{2\sigma_z^2}\right)` },
      { name: "ppm ↔ µg/m³ (25 °C, 1 atm)", tex: f`\mu g/m^3 = \frac{ppm \times MW \times 1000}{24.45}` },
      { name: "Adding sound levels", tex: f`L_{tot} = 10\log\sum 10^{L_i/10}` },
      { name: "Sound drop with distance (point source)", tex: f`L_2 = L_1 - 20\log\frac{r_2}{r_1}` },
    ],
  },
  {
    id: "fem", group: "tools", name: "Finite Element Method (Basics)", icon: "🔺", color: "#4338ca",
    desc: "The idea behind STAAD, ETABS, SAP2000 and other analysis software: elements, nodes and stiffness.",
    topics: ["Discretisation: nodes & elements", "Bar (truss) element", "Beam element", "Global stiffness matrix assembly", "Boundary conditions", "Solving for displacements", "Plane stress / plane strain elements", "Mesh refinement & convergence", "Checking software results"],
    notes: [
      "Every FEM program solves [K]{u} = {F}: stiffness × displacement = force.",
      "Finer meshes give more accurate results — check that answers stop changing as you refine.",
      "Always hand-check key results (reactions, max moment) — software is only as good as the model.",
      "Garbage in, garbage out: wrong supports or units are the most common modelling errors.",
    ],
    formulas: [
      { name: "Bar element stiffness", tex: f`[k] = \frac{AE}{L}\begin{bmatrix}1 & -1\\ -1 & 1\end{bmatrix}` },
      { name: "Global equation", tex: f`[K]\{u\} = \{F\}` },
      { name: "Beam element stiffness", tex: f`[k] = \frac{EI}{L^3}\begin{bmatrix}12 & 6L & -12 & 6L\\ 6L & 4L^2 & -6L & 2L^2\\ -12 & -6L & 12 & -6L\\ 6L & 2L^2 & -6L & 4L^2\end{bmatrix}` },
      { name: "Element stress from displacements", tex: f`\sigma = E\,\frac{u_2 - u_1}{L}` },
    ],
  },
);

EXAMS[0].parts[1].subjects.push("groundimp", "pipes");
EXAMS[0].parts[2].subjects.push("wind", "lateral", "masonry", "slabs");

BOOKS.push(
  { subject: "wind", title: "NSCP 2015 Vol. 1, Section 207", author: "ASEP", note: "Official code" },
  { subject: "wind", title: "ASCE 7 — Minimum Design Loads", author: "ASCE", note: "US load standard" },
  { subject: "lateral", title: "Seismic Design of Reinforced Concrete and Masonry Buildings", author: "Paulay & Priestley", note: "Classic reference" },
  { subject: "masonry", title: "Masonry Structures: Behavior and Design", author: "Drysdale & Hamid", note: "Standard textbook" },
  { subject: "slabs", title: "Design of Reinforced Concrete", author: "McCormac & Brown", note: "Slabs, footings & stairs chapters" },
  { subject: "groundimp", title: "Ground Improvement Techniques", author: "Purushothama Raj", note: "Standard textbook" },
  { subject: "pipes", title: "Water Supply and Pollution Control", author: "Viessman & Hammer", note: "Standard textbook" },
  { subject: "airpol", title: "Air Pollution: Its Origin and Control", author: "Wark, Warner & Davis", note: "Standard textbook" },
  { subject: "fem", title: "A First Course in the Finite Element Method", author: "Daryl Logan", note: "Beginner-friendly textbook" },
);

QUIZ.push(
  { s: "wind", q: "Kz = 1.0, Kzt = 1.0, Kd = 0.85, V = 60 m/s. Velocity pressure qz?", c: ["1.88 kPa", "2.21 kPa", "1.10 kPa", "3.06 kPa"], a: 0, e: "qz = 0.613(1.0)(1.0)(0.85)(60²) = 1876 N/m² ≈ 1.88 kPa." },
  { s: "wind", q: "In NSCP 2015, the basic wind speed V is measured as a 3-second gust at what height?", c: ["5 m", "10 m", "15 m", "30 m"], a: 1, e: "3-second gust speed at 10 m above ground in exposure C." },
  { s: "wind", q: "Internal pressure coefficient GCpi for an enclosed building?", c: ["±0.18", "±0.55", "0.85", "0"], a: 0, e: "Enclosed ±0.18; partially enclosed ±0.55; open 0." },
  { s: "lateral", q: "Storey height is 3 m and T < 0.7 s. Maximum inelastic storey drift allowed by NSCP 2015?", c: ["60 mm", "75 mm", "90 mm", "30 mm"], a: 1, e: "ΔM ≤ 0.025h = 0.025(3000) = 75 mm." },
  { s: "lateral", q: "Two walls with rigidities 3 and 1 share a 400 kN storey shear (no torsion). Force on the stiffer wall?", c: ["100 kN", "200 kN", "300 kN", "400 kN"], a: 2, e: "V = 3/(3+1) × 400 = 300 kN." },
  { s: "lateral", q: "An open ground floor used for parking, with stiff walls above, creates which irregularity?", c: ["Re-entrant corner", "Soft storey", "Diaphragm discontinuity", "Mass irregularity"], a: 1, e: "A much less stiff storey is a soft storey — a common collapse mechanism." },
  { s: "masonry", q: "About how many CHB (400 × 200 mm face) are needed for a 30 m² wall?", c: ["250", "300", "375", "450"], a: 2, e: "12.5 blocks/m² × 30 = 375 pcs." },
  { s: "masonry", q: "Common thickness of a load-bearing CHB exterior wall?", c: ["100 mm", "150 mm", "50 mm", "75 mm"], a: 1, e: "100 mm CHB is for partitions; 150 mm (or 200 mm) for exterior or load-bearing walls." },
  { s: "slabs", q: "Minimum thickness of a simply supported one-way slab spanning 4 m (fy = 420 MPa)?", c: ["143 mm", "167 mm", "200 mm", "400 mm"], a: 2, e: "h = L/20 = 4000/20 = 200 mm." },
  { s: "slabs", q: "A slab panel is 6 m × 4 m. How does it act?", c: ["One-way", "Two-way", "Cantilever", "Flat plate only"], a: 1, e: "Long/short = 1.5 ≤ 2 → two-way action." },
  { s: "slabs", q: "Temperature steel for a 1 m strip of 120 mm slab (fy = 420 MPa)?", c: ["144 mm²", "216 mm²", "240 mm²", "180 mm²"], a: 1, e: "As = 0.0018bh = 0.0018(1000)(120) = 216 mm²." },
  { s: "slabs", q: "A column carries 1200 kN service load; allowable net soil pressure is 200 kPa. Minimum square footing side?", c: ["2.0 m", "2.45 m", "3.0 m", "6.0 m"], a: 1, e: "A = 1200/200 = 6 m² → B = √6 = 2.45 m (use 2.5 m)." },
  { s: "groundimp", q: "Field dry unit weight 17.1 kN/m³, laboratory maximum 18.0 kN/m³. Relative compaction?", c: ["90%", "95%", "100%", "105%"], a: 1, e: "RC = 17.1/18.0 = 0.95 = 95%." },
  { s: "groundimp", q: "Clay with cv = 2 m²/yr drains both ways, layer 10 m thick. Time for 90% consolidation?", c: ["4.2 yr", "10.6 yr", "21.2 yr", "42.4 yr"], a: 1, e: "Hdr = 5 m; t = 0.848(5²)/2 = 10.6 years — which is why PVDs are used." },
  { s: "groundimp", q: "Which method mainly speeds up consolidation of soft clay?", c: ["Vibroflotation", "Prefabricated vertical drains", "Dynamic compaction", "Jet grouting"], a: 1, e: "PVDs shorten the drainage path so excess pore pressure dissipates faster." },
  { s: "pipes", q: "For pipes connected in parallel, which quantity is the same in every pipe?", c: ["Flow rate", "Velocity", "Head loss", "Diameter"], a: 2, e: "Parallel pipes share the same head loss; their flows add up." },
  { s: "pipes", q: "Hardy Cross (n = 2): Σ kQ|Q| = 4 m and Σ 2k|Q| = 80 s/m². Loop correction ΔQ?", c: ["+0.05 m³/s", "−0.05 m³/s", "−0.20 m³/s", "+20 m³/s"], a: 1, e: "ΔQ = −4/80 = −0.05 m³/s." },
  { s: "pipes", q: "A pump lifts 0.05 m³/s against 40 m head at 80% efficiency. Power input?", c: ["15.7 kW", "19.6 kW", "24.5 kW", "31.4 kW"], a: 2, e: "P = γQH/η = 9.81(0.05)(40)/0.8 = 24.5 kW." },
  { s: "airpol", q: "Two machines each produce 80 dB. Combined sound level?", c: ["80 dB", "83 dB", "86 dB", "160 dB"], a: 1, e: "L = 10 log(2 × 10⁸) = 83 dB." },
  { s: "airpol", q: "Which law is the Philippine Clean Air Act?", c: ["RA 9003", "RA 9275", "RA 8749", "RA 6969"], a: 2, e: "RA 8749 = Clean Air Act; RA 9003 = Solid Waste; RA 9275 = Clean Water; RA 6969 = Toxic substances." },
  { s: "fem", q: "Bar element: A = 1000 mm², E = 200 GPa, L = 2 m. Axial stiffness AE/L?", c: ["10 kN/mm", "100 kN/mm", "1000 kN/mm", "400 kN/mm"], a: 1, e: "k = (1000)(200 000)/2000 = 100 000 N/mm = 100 kN/mm." },
  { s: "fem", q: "What equation does every finite element program solve?", c: ["σ = My/I", "[K]{u} = {F}", "PV = nRT", "Q = AV"], a: 1, e: "Global stiffness × nodal displacements = nodal forces." },
);

// FEM and air pollution belong with existing subjects: merge them so nothing is listed twice.
(function merge(pairs) {
  pairs.forEach(([from, to]) => {
    const i = SUBJECTS.findIndex((s) => s.id === from), src = SUBJECTS[i], dst = SUBJECTS.find((s) => s.id === to);
    if (!src || !dst) return;
    src.topics.forEach((tp) => { if (!dst.topics.includes(tp)) dst.topics.push(tp); });
    const start = (n) => n.slice(0, 28).toLowerCase();
    dst.notes.push(...src.notes.filter((n) => !dst.notes.some((d) => start(d) === start(n))));
    const have = new Set(dst.formulas.map((fm) => fm.name.toLowerCase()));
    dst.formulas.push(...src.formulas.filter((fm) => !have.has(fm.name.toLowerCase())));
    SUBJECTS.splice(i, 1);
    QUIZ.forEach((q) => { if (q.s === from) q.s = to; });
    BOOKS.forEach((b) => { if (b.subject === from) b.subject = to; });
  });
})([["fem", "matrix"], ["airpol", "envpro"]]);
