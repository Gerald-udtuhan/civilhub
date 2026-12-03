// CivilHub — Graduate studies (MSCE / masteral): core courses of Master of Science in Civil Engineering
// programs (structural, geotechnical, water resources, construction management tracks).
// Notes are [English, Filipino] pairs. Loaded after data6.js.

(function () {
  GROUPS.push({ id: "grad", name: "Graduate Studies (MSCE / Masteral)" });

  function addSubject(sub, filDesc, notes, books) {
    sub.group = "grad";
    sub.notes = notes.map(([en]) => en);
    SUBJECTS.push(sub);
    FIL[sub.id] = { d: filDesc, n: notes.map(([, fil]) => fil) };
    books.forEach(([title, author, note]) => BOOKS.push({ subject: sub.id, title, author, note }));
  }

  addSubject({
    id: "adveng", name: "Advanced Engineering Mathematics", icon: "📈", color: "#4338ca",
    desc: "Graduate math for CE: ODEs, Laplace and Fourier methods, vector calculus, PDEs, complex variables and matrix methods.",
    topics: ["First-order ODEs & applications", "Higher-order linear ODEs", "Laplace transforms", "Fourier series & transforms", "Vector calculus: gradient, divergence, curl", "Integral theorems: Green, Stokes, Gauss", "PDEs: heat, wave & Laplace equations", "Complex variables", "Eigenvalues & matrix methods"],
    formulas: [
      { name: "Linear first-order ODE (integrating factor)", tex: f`y' + P(x)y = Q(x),\quad y = \frac{1}{\mu}\int \mu Q\,dx,\ \ \mu = e^{\int P\,dx}` },
      { name: "Characteristic equation (constant coefficients)", tex: f`ay'' + by' + cy = 0 \;\Rightarrow\; ar^2 + br + c = 0` },
      { name: "Laplace transform", tex: f`\mathcal{L}\{f(t)\} = F(s) = \int_0^\infty e^{-st} f(t)\,dt` },
      { name: "Laplace of a derivative", tex: f`\mathcal{L}\{f'\} = sF(s) - f(0),\quad \mathcal{L}\{f''\} = s^2F(s) - sf(0) - f'(0)` },
      { name: "Fourier series", tex: f`f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty}\left[a_n\cos\frac{n\pi x}{L} + b_n\sin\frac{n\pi x}{L}\right]` },
      { name: "Divergence theorem (Gauss)", tex: f`\iiint_V \nabla\cdot\mathbf{F}\,dV = \oiint_S \mathbf{F}\cdot\mathbf{n}\,dS` },
      { name: "Stokes' theorem", tex: f`\iint_S (\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS = \oint_C \mathbf{F}\cdot d\mathbf{r}` },
      { name: "1-D heat equation", tex: f`\frac{\partial u}{\partial t} = \alpha\,\frac{\partial^2 u}{\partial x^2}` },
      { name: "1-D wave equation", tex: f`\frac{\partial^2 u}{\partial t^2} = c^2\,\frac{\partial^2 u}{\partial x^2}` },
      { name: "Cauchy–Riemann equations", tex: f`\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y},\quad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}` },
      { name: "Eigenvalue problem", tex: f`A\mathbf{x} = \lambda\mathbf{x} \;\Rightarrow\; \det(A - \lambda I) = 0` },
    ],
  }, "Graduate na math para sa CE: ODEs, Laplace at Fourier, vector calculus, PDEs, complex variables at matrix methods.", [
    ["Most MSCE programs require this as a core course; it is the basis of structural dynamics, elasticity and FEM.", "Core course ito sa karamihan ng MSCE; ito ang pundasyon ng structural dynamics, elasticity at FEM."],
    ["Laplace transforms turn an ODE with initial conditions into algebra — solve, then invert with tables and partial fractions.", "Ginagawang algebra ng Laplace transform ang ODE na may initial conditions — i-solve, tapos i-invert gamit ang tables at partial fractions."],
    ["Separation of variables + Fourier series solves the classic heat, wave and Laplace PDEs on simple domains.", "Separation of variables + Fourier series ang solusyon sa heat, wave at Laplace PDEs sa simpleng domain."],
    ["Eigenvalues of the stiffness–mass problem are the squared natural frequencies of a structure.", "Ang eigenvalues ng stiffness–mass problem ay ang squared natural frequencies ng structure."],
  ], [["Advanced Engineering Mathematics", "Erwin Kreyszig", "Standard graduate text"], ["Advanced Engineering Mathematics", "Dennis G. Zill", "Clear worked examples"]]);

  addSubject({
    id: "strdyn", name: "Structural Dynamics", icon: "📳", color: "#be123c",
    desc: "Vibration of structures: SDOF and MDOF systems, damping, harmonic and earthquake loading, response spectra, modal analysis and numerical integration.",
    topics: ["SDOF free vibration", "Damping & logarithmic decrement", "Harmonic loading & resonance", "Impulse & general loading (Duhamel integral)", "Response spectra", "MDOF systems & mode shapes", "Modal analysis & modal combination (SRSS, CQC)", "Numerical integration (Newmark, central difference)", "Vibration control: TMD & isolation"],
    formulas: [
      { name: "Equation of motion (SDOF)", tex: f`m\ddot{u} + c\dot{u} + ku = p(t)` },
      { name: "Natural frequency and period", tex: f`\omega_n = \sqrt{\frac{k}{m}},\quad f_n = \frac{\omega_n}{2\pi},\quad T_n = \frac{2\pi}{\omega_n}` },
      { name: "Damping ratio", tex: f`\zeta = \frac{c}{c_{cr}} = \frac{c}{2m\omega_n},\quad \omega_D = \omega_n\sqrt{1 - \zeta^2}` },
      { name: "Logarithmic decrement", tex: f`\delta = \ln\frac{u_i}{u_{i+1}} = \frac{2\pi\zeta}{\sqrt{1-\zeta^2}} \approx 2\pi\zeta` },
      { name: "Dynamic amplification factor", tex: f`R_d = \frac{1}{\sqrt{\left[1 - (\omega/\omega_n)^2\right]^2 + \left[2\zeta\,\omega/\omega_n\right]^2}}` },
      { name: "Duhamel integral (undamped)", tex: f`u(t) = \frac{1}{m\omega_n}\int_0^t p(\tau)\sin\omega_n(t - \tau)\,d\tau` },
      { name: "Pseudo-acceleration and base shear", tex: f`A = \omega_n^2 D,\quad V_b = mA` },
      { name: "MDOF eigenproblem", tex: f`\left(K - \omega^2 M\right)\boldsymbol{\phi} = 0` },
      { name: "Modal participation factor", tex: f`\Gamma_n = \frac{\boldsymbol{\phi}_n^T M \mathbf{1}}{\boldsymbol{\phi}_n^T M \boldsymbol{\phi}_n}` },
      { name: "SRSS modal combination", tex: f`r \approx \sqrt{\sum_n r_n^2}` },
      { name: "Newmark average acceleration", tex: f`\gamma = \tfrac{1}{2},\ \beta = \tfrac{1}{4}\ \ (\text{unconditionally stable})` },
    ],
  }, "Pag-vibrate ng structures: SDOF at MDOF, damping, harmonic at earthquake loading, response spectra, modal analysis at numerical integration.", [
    ["Stiffer structures vibrate faster (short period); heavier structures vibrate slower (long period).", "Mas mabilis mag-vibrate ang matigas na structure (maikling period); mas mabagal ang mabigat (mahabang period)."],
    ["Typical building damping is about 5% of critical — the value used for design response spectra.", "Mga 5% ng critical ang karaniwang damping ng building — ito ang ginagamit sa design response spectra."],
    ["Resonance happens when the loading frequency is near the natural frequency; damping controls the peak.", "Nangyayari ang resonance kapag malapit ang loading frequency sa natural frequency; damping ang nagkokontrol ng peak."],
    ["For closely spaced modes use CQC instead of SRSS.", "Kapag magkalapit ang modes, gamitin ang CQC imbes na SRSS."],
  ], [["Dynamics of Structures", "Anil K. Chopra", "Standard graduate text"], ["Dynamics of Structures", "R. W. Clough & J. Penzien", "Classic reference"]]);

  addSubject({
    id: "elastic", name: "Theory of Elasticity, Plates & Shells", icon: "🔷", color: "#0369a1",
    desc: "Continuum mechanics for structures: stress and strain tensors, Hooke's law in 3-D, plane problems, Airy stress function, torsion, energy methods, plates and shells.",
    topics: ["Stress & strain tensors", "Principal stresses & invariants", "Generalized Hooke's law", "Plane stress & plane strain", "Airy stress function", "Torsion of non-circular sections", "Energy methods & variational principles", "Thin plate bending theory", "Thin shells & membrane theory"],
    formulas: [
      { name: "Equilibrium equations (no body force)", tex: f`\frac{\partial \sigma_{ij}}{\partial x_j} = 0` },
      { name: "Small-strain tensor", tex: f`\varepsilon_{ij} = \tfrac{1}{2}\left(\frac{\partial u_i}{\partial x_j} + \frac{\partial u_j}{\partial x_i}\right)` },
      { name: "Stress invariants", tex: f`I_1 = \sigma_x + \sigma_y + \sigma_z,\quad \sigma^3 - I_1\sigma^2 + I_2\sigma - I_3 = 0` },
      { name: "Generalized Hooke's law", tex: f`\varepsilon_x = \frac{1}{E}\left[\sigma_x - \nu(\sigma_y + \sigma_z)\right],\quad G = \frac{E}{2(1+\nu)}` },
      { name: "Bulk modulus", tex: f`K = \frac{E}{3(1 - 2\nu)}` },
      { name: "Airy stress function", tex: f`\sigma_x = \frac{\partial^2\phi}{\partial y^2},\ \sigma_y = \frac{\partial^2\phi}{\partial x^2},\ \tau_{xy} = -\frac{\partial^2\phi}{\partial x\,\partial y},\quad \nabla^4\phi = 0` },
      { name: "Torsion of a thin rectangle", tex: f`J \approx \tfrac{1}{3}bt^3,\quad \tau_{max} = \frac{T t}{J}` },
      { name: "Plate flexural rigidity", tex: f`D = \frac{Et^3}{12(1 - \nu^2)}` },
      { name: "Plate equation (Kirchhoff)", tex: f`\nabla^4 w = \frac{q}{D}` },
      { name: "Thin spherical shell membrane stress", tex: f`\sigma = \frac{pr}{2t}` },
    ],
  }, "Continuum mechanics para sa structures: stress at strain tensors, Hooke's law sa 3-D, plane problems, Airy stress function, torsion, energy methods, plates at shells.", [
    ["Plane stress fits thin plates loaded in their plane; plane strain fits long bodies like dams, tunnels and retaining walls.", "Ang plane stress ay para sa manipis na plates; ang plane strain ay para sa mahahabang bagay tulad ng dam, tunnel at retaining wall."],
    ["An Airy stress function automatically satisfies equilibrium; compatibility gives the biharmonic equation ∇⁴φ = 0.", "Kusang natutugunan ng Airy stress function ang equilibrium; ang compatibility ang nagbibigay ng ∇⁴φ = 0."],
    ["Open thin-walled sections are weak in torsion (J ≈ Σbt³/3); closed sections are far stronger.", "Mahina sa torsion ang open thin-walled sections (J ≈ Σbt³/3); mas malakas ang closed sections."],
    ["Energy methods (minimum potential energy) are the foundation of the finite element method.", "Ang energy methods (minimum potential energy) ang pundasyon ng finite element method."],
  ], [["Theory of Elasticity", "S. Timoshenko & J. N. Goodier", "Classic graduate text"], ["Theory of Plates and Shells", "S. Timoshenko & S. Woinowsky-Krieger", "Standard plate reference"]]);

  addSubject({
    id: "stability", name: "Structural Stability, Nonlinear & Plastic Analysis", icon: "🗜", color: "#9a3412",
    desc: "Buckling of columns, beams, plates and frames, second-order (P-delta) effects, plastic analysis and collapse mechanisms, and nonlinear analysis.",
    topics: ["Euler buckling & effective length", "Beam-columns & P-delta effects", "Lateral-torsional buckling", "Plate local buckling", "Frame stability & second-order analysis", "Plastic hinges & plastic moment", "Collapse mechanisms (upper & lower bound)", "Geometric & material nonlinearity", "Direct analysis method (AISC)"],
    formulas: [
      { name: "Euler critical load", tex: f`P_{cr} = \frac{\pi^2 EI}{(KL)^2}` },
      { name: "Moment amplification (beam-column)", tex: f`M_{max} \approx \frac{C_m M_0}{1 - P/P_e}` },
      { name: "Elastic lateral-torsional buckling", tex: f`M_{cr} = \frac{\pi}{L}\sqrt{EI_yGJ + \left(\frac{\pi E}{L}\right)^2 I_y C_w}` },
      { name: "Plate buckling stress", tex: f`\sigma_{cr} = k\,\frac{\pi^2 E}{12(1 - \nu^2)}\left(\frac{t}{b}\right)^2` },
      { name: "Plastic moment", tex: f`M_p = F_y Z,\quad \text{shape factor } = \frac{Z}{S}` },
      { name: "Plastic section modulus (rectangle)", tex: f`Z = \frac{bh^2}{4},\quad S = \frac{bh^2}{6}` },
      { name: "Collapse load — fixed-end beam, UDL", tex: f`w_u = \frac{16M_p}{L^2}` },
      { name: "Collapse load — simply supported beam, midspan load", tex: f`P_u = \frac{4M_p}{L}` },
      { name: "Story stability coefficient", tex: f`\theta = \frac{P\,\Delta}{V\,h}` },
    ],
  }, "Buckling ng columns, beams, plates at frames, second-order (P-delta) effects, plastic analysis at collapse mechanisms, at nonlinear analysis.", [
    ["Effective length factor K: 0.5 fixed–fixed, 0.7 fixed–pinned, 1.0 pinned–pinned, 2.0 cantilever (theoretical).", "Effective length factor K: 0.5 fixed–fixed, 0.7 fixed–pinned, 1.0 pinned–pinned, 2.0 cantilever (theoretical)."],
    ["Upper-bound (mechanism) method gives a collapse load ≥ true value; lower-bound (equilibrium) gives ≤ true value.", "Ang upper-bound (mechanism) ay nagbibigay ng collapse load ≥ totoo; ang lower-bound (equilibrium) ay ≤ totoo."],
    ["P-delta grows quickly as P approaches the elastic buckling load — tall flexible frames need second-order analysis.", "Mabilis lumaki ang P-delta habang lumalapit ang P sa buckling load — kailangan ng second-order analysis ang matataas na frame."],
    ["AISC 360 Chapter C (direct analysis) models imperfections and reduced stiffness instead of using K factors.", "Ang AISC 360 Chapter C (direct analysis) ay nagmo-model ng imperfections at reduced stiffness imbes na K factors."],
  ], [["Theory of Elastic Stability", "S. Timoshenko & J. Gere", "Classic stability text"], ["Principles of Structural Stability Theory", "Alexander Chajes", "Clear graduate introduction"]]);

  addSubject({
    id: "pbsd", name: "Performance-Based Seismic Design", icon: "🎯", color: "#b45309",
    desc: "Designing for target seismic performance: hazard analysis, ground motions, pushover and response-history analysis, capacity design, fragility and loss.",
    topics: ["Performance objectives & levels (IO, LS, CP)", "Seismic hazard analysis (PSHA & DSHA)", "Ground motion selection & scaling", "Nonlinear static (pushover) analysis", "Nonlinear response history analysis", "Capacity design & ductility", "Hysteresis & plastic hinge modeling", "Fragility curves & loss estimation", "Guidelines: ASCE 41, FEMA P-58, TBI"],
    formulas: [
      { name: "Probability of exceedance (Poisson)", tex: f`P = 1 - e^{-t/T_R}` },
      { name: "Return period from exceedance", tex: f`T_R = \frac{-t}{\ln(1 - P)}` },
      { name: "Displacement ductility", tex: f`\mu = \frac{\Delta_u}{\Delta_y}` },
      { name: "Equal-displacement rule (long period)", tex: f`R_\mu \approx \mu` },
      { name: "Equal-energy rule (short period)", tex: f`R_\mu \approx \sqrt{2\mu - 1}` },
      { name: "ASCE 41 target displacement", tex: f`\delta_t = C_0 C_1 C_2 S_a \frac{T_e^2}{4\pi^2} g` },
      { name: "Lognormal fragility function", tex: f`P(DS \geq ds \mid IM) = \Phi\left[\frac{\ln(IM/\theta)}{\beta}\right]` },
      { name: "Interstory drift ratio", tex: f`\text{IDR} = \frac{\Delta_i - \Delta_{i-1}}{h_i}` },
    ],
  }, "Pagdisenyo para sa target na seismic performance: hazard analysis, ground motions, pushover at response-history analysis, capacity design, fragility at loss.", [
    ["Common objective: Life Safety at 10% in 50 years (≈ 475-year event) and Collapse Prevention at 2% in 50 years (≈ 2475-year event).", "Karaniwang layunin: Life Safety sa 10% sa 50 taon (≈ 475-year) at Collapse Prevention sa 2% sa 50 taon (≈ 2475-year)."],
    ["Capacity design: make beams yield before columns (strong column–weak beam) and avoid shear failure.", "Capacity design: dapat mauna mag-yield ang beams bago ang columns (strong column–weak beam) at iwasan ang shear failure."],
    ["Pushover gives a capacity curve; response-history analysis with several scaled records gives demand with its scatter.", "Ang pushover ay nagbibigay ng capacity curve; ang response-history analysis gamit ang ilang scaled records ang nagbibigay ng demand at scatter."],
    ["Tall buildings in Metro Manila are often designed with PBSD peer review (e.g. following LA TBI or PEER guidelines).", "Ang matataas na building sa Metro Manila ay madalas idinidisenyo gamit ang PBSD at peer review (hal. LA TBI o PEER guidelines)."],
  ], [["Seismic Design of Reinforced Concrete and Masonry Buildings", "T. Paulay & M. J. N. Priestley", "Capacity design classic"], ["ASCE/SEI 41 — Seismic Evaluation and Retrofit of Existing Buildings", "ASCE", "Performance-based standard"]]);

  addSubject({
    id: "advsoil", name: "Advanced Soil Mechanics & Soil Dynamics", icon: "⛰", color: "#78350f",
    desc: "Stress paths, critical state soil mechanics, constitutive models, advanced consolidation, unsaturated soils, wave propagation, dynamic soil properties, site response and liquefaction.",
    topics: ["Stress paths (p–q space)", "Critical state soil mechanics", "Constitutive models (Mohr-Coulomb, Cam-clay)", "Advanced consolidation & secondary compression", "Unsaturated soil mechanics", "Wave propagation in soils", "Dynamic soil properties (G, damping)", "Site response analysis", "Liquefaction triggering & post-liquefaction behaviour"],
    formulas: [
      { name: "Mean and deviator stress (triaxial)", tex: f`p' = \frac{\sigma_1' + 2\sigma_3'}{3},\quad q = \sigma_1' - \sigma_3'` },
      { name: "Critical state line", tex: f`q = M p',\quad M = \frac{6\sin\phi'}{3 - \sin\phi'}` },
      { name: "Normal consolidation line", tex: f`v = N - \lambda \ln p'` },
      { name: "Secondary compression", tex: f`S_s = \frac{C_\alpha H}{1 + e_p}\log\frac{t_2}{t_1}` },
      { name: "Effective stress (unsaturated, Bishop)", tex: f`\sigma' = (\sigma - u_a) + \chi(u_a - u_w)` },
      { name: "Shear-wave velocity and small-strain modulus", tex: f`G_{max} = \rho V_s^2` },
      { name: "Site period (single layer)", tex: f`T_s = \frac{4H}{V_s}` },
      { name: "Average shear-wave velocity (top 30 m)", tex: f`V_{s30} = \frac{30}{\sum d_i / V_{si}}` },
      { name: "Cyclic stress ratio (simplified)", tex: f`CSR = 0.65\,\frac{a_{max}}{g}\,\frac{\sigma_v}{\sigma_v'}\,r_d` },
    ],
  }, "Stress paths, critical state soil mechanics, constitutive models, advanced consolidation, unsaturated soils, wave propagation, dynamic soil properties, site response at liquefaction.", [
    ["At the critical state soil shears at constant volume and constant stress — dense soils dilate, loose soils contract to reach it.", "Sa critical state, nag-shear ang lupa nang walang pagbabago sa volume at stress — lumalaki ang dense, lumiliit ang loose para maabot ito."],
    ["Shear modulus falls and damping rises as cyclic shear strain grows (modulus reduction and damping curves).", "Bumababa ang shear modulus at tumataas ang damping habang lumalaki ang cyclic shear strain."],
    ["Soft soil sites amplify long-period shaking; a structure with period near the site period can resonate.", "Pinalalakas ng malambot na lupa ang long-period na pagyanig; maaaring mag-resonate ang structure na kapareho ang period ng site."],
    ["Vs30 is used to classify sites (NSCP soil profile types SA–SF).", "Ginagamit ang Vs30 sa pag-classify ng site (NSCP soil profile types SA–SF)."],
  ], [["Critical State Soil Mechanics via Finite Elements", "D. M. Potts & L. Zdravković", "Constitutive modelling"], ["Geotechnical Earthquake Engineering", "Steven L. Kramer", "Standard soil dynamics text"]]);

  addSubject({
    id: "advhyd", name: "Advanced Hydraulics & Hydrologic Modeling", icon: "🌧", color: "#0e7490",
    desc: "Gradually varied and unsteady open-channel flow, flood routing, sediment transport, rainfall-runoff and flood frequency, groundwater modeling and HEC software.",
    topics: ["Gradually varied flow computation", "Hydraulic jump & energy dissipators", "Unsteady flow: Saint-Venant equations", "Flood routing (Muskingum, kinematic wave)", "Sediment transport", "Rainfall-runoff models (SCS-CN, unit hydrograph)", "Flood frequency analysis (Gumbel, log-Pearson III)", "Groundwater flow modeling", "HEC-HMS & HEC-RAS modeling"],
    formulas: [
      { name: "Gradually varied flow equation", tex: f`\frac{dy}{dx} = \frac{S_0 - S_f}{1 - Fr^2}` },
      { name: "Hydraulic jump (rectangular)", tex: f`\frac{y_2}{y_1} = \tfrac{1}{2}\left(\sqrt{1 + 8Fr_1^2} - 1\right)` },
      { name: "Saint-Venant continuity", tex: f`\frac{\partial A}{\partial t} + \frac{\partial Q}{\partial x} = 0` },
      { name: "Muskingum storage and routing", tex: f`S = K\left[XI + (1 - X)O\right],\quad O_2 = C_0I_2 + C_1I_1 + C_2O_1` },
      { name: "Shields parameter", tex: f`\tau_* = \frac{\tau_0}{(\gamma_s - \gamma)d}` },
      { name: "SCS curve number runoff", tex: f`Q = \frac{(P - 0.2S)^2}{P + 0.8S},\quad S = \frac{25400}{CN} - 254\ (\text{mm})` },
      { name: "Frequency factor method", tex: f`x_T = \bar{x} + K_T\,s` },
      { name: "Gumbel frequency factor", tex: f`K_T = -\frac{\sqrt{6}}{\pi}\left[0.5772 + \ln\ln\frac{T}{T - 1}\right]` },
      { name: "2-D confined groundwater flow", tex: f`T\left(\frac{\partial^2 h}{\partial x^2} + \frac{\partial^2 h}{\partial y^2}\right) = S\frac{\partial h}{\partial t}` },
    ],
  }, "Gradually varied at unsteady open-channel flow, flood routing, sediment transport, rainfall-runoff at flood frequency, groundwater modeling at HEC software.", [
    ["Classify GVF profiles (M1, M2, S1…) by comparing the depth with normal and critical depths before computing.", "I-classify muna ang GVF profiles (M1, M2, S1…) sa paghahambing ng lalim sa normal at critical depth bago mag-compute."],
    ["Muskingum K ≈ travel time through the reach; X is 0–0.5 (0.2 is typical for natural rivers).", "Ang Muskingum K ≈ travel time sa reach; ang X ay 0–0.5 (0.2 ang karaniwan sa ilog)."],
    ["HEC-HMS models the watershed (rain to runoff); HEC-RAS models the river (water levels and flood extent).", "Ang HEC-HMS ay para sa watershed (ulan hanggang runoff); ang HEC-RAS ay para sa ilog (water level at lawak ng baha)."],
    ["PH flood studies use PAGASA rainfall records and DPWH design return periods (e.g. 100-year for major rivers).", "Gumagamit ang PH flood studies ng PAGASA rainfall records at DPWH return periods (hal. 100-year sa malalaking ilog)."],
  ], [["Open-Channel Hydraulics", "Ven Te Chow", "Classic reference"], ["Applied Hydrology", "V. T. Chow, D. Maidment & L. Mays", "Standard graduate text"]]);

  addSubject({
    id: "advcm", name: "Advanced Construction & Project Management", icon: "🗂", color: "#334155",
    desc: "Graduate construction management: resource-loaded scheduling, schedule risk, earned value, risk management, lean construction, claims, productivity, safety and digital construction.",
    topics: ["Advanced CPM & resource leveling", "PERT & schedule risk (Monte Carlo)", "Earned value management", "Construction risk management", "Lean construction & Last Planner", "Contracts, claims & delays (FIDIC)", "Construction productivity & methods improvement", "Safety management systems", "BIM 4D/5D & digital construction"],
    formulas: [
      { name: "Total float", tex: f`TF = LS - ES = LF - EF` },
      { name: "PERT expected time and variance", tex: f`t_e = \frac{a + 4m + b}{6},\quad \sigma^2 = \left(\frac{b - a}{6}\right)^2` },
      { name: "Probability of finishing by T", tex: f`z = \frac{T - \sum t_e}{\sqrt{\sum \sigma^2}}` },
      { name: "Cost and schedule variance", tex: f`CV = EV - AC,\quad SV = EV - PV` },
      { name: "Performance indices", tex: f`CPI = \frac{EV}{AC},\quad SPI = \frac{EV}{PV}` },
      { name: "Estimate at completion", tex: f`EAC = \frac{BAC}{CPI},\quad ETC = EAC - AC` },
      { name: "Risk exposure", tex: f`\text{Risk score} = \text{Probability} \times \text{Impact}` },
      { name: "Percent plan complete (Last Planner)", tex: f`PPC = \frac{\text{tasks completed as planned}}{\text{tasks planned}} \times 100\%` },
      { name: "Incident rate (per 200,000 h)", tex: f`IR = \frac{\text{recordable cases} \times 200\,000}{\text{hours worked}}` },
    ],
  }, "Graduate na construction management: resource-loaded scheduling, schedule risk, earned value, risk management, lean construction, claims, productivity, safety at digital construction.", [
    ["CPI < 1 means over budget; SPI < 1 means behind schedule.", "Ang CPI < 1 ay over budget; ang SPI < 1 ay behind schedule."],
    ["Monte Carlo schedule risk runs the network many times with random durations to give a probability of finishing on time.", "Pinapatakbo ng Monte Carlo ang network nang maraming beses na random ang durations para makuha ang probability na matapos sa oras."],
    ["Lean construction cuts waste (waiting, rework, excess inventory) and stabilises workflow with pull planning.", "Binabawasan ng lean construction ang sayang (paghihintay, rework, sobrang materyales) at pinapatatag ang daloy gamit ang pull planning."],
    ["Delay claims need records: daily logs, updated schedules, notices within the contract time limits.", "Kailangan ng records ang delay claims: daily logs, updated schedules, at notices sa loob ng time limits ng kontrata."],
  ], [["Construction Planning, Equipment, and Methods", "R. L. Peurifoy et al.", "Methods and productivity"], ["A Guide to the Project Management Body of Knowledge (PMBOK)", "PMI", "Project management standard"]]);
})();
