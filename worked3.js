// CivilHub — a second worked example for every subject (two for computing).
// Loaded after worked2.js.

(function () {
  const addW = (id, list) => { WORKED[id] = (WORKED[id] || []).concat(list); };

  addW("hydro", [{ t: "Average rainfall (Thiessen polygon)", p: "Three gauges record 100, 120 and 80 mm. Their Thiessen areas are 30%, 50% and 20% of the catchment. Find the average rainfall.",
    s: [["Weight each gauge by its area share.", f`\bar{P} = \sum \frac{A_i}{A}P_i = 0.3(100) + 0.5(120) + 0.2(80)`]], a: "P = 106 mm" }]);
  addW("env", [{ t: "BOD of a wastewater sample", p: "A diluted sample (P = 0.02) has DO of 8.5 mg/L at the start and 4.5 mg/L after 5 days. Find BOD₅.",
    s: [["BOD formula for an unseeded sample.", f`BOD_5 = \frac{DO_i - DO_f}{P} = \frac{8.5 - 4.5}{0.02}`]], a: "BOD₅ = 200 mg/L" }]);
  addW("physics", [{ t: "Work and power", p: "A 50 kg bag of cement is lifted 10 m in 20 s. Find the work and power.",
    s: [["Work against gravity.", f`W = mgh = 50(9.81)(10) = 4905\ J`], ["Power.", f`P = \frac{W}{t} = \frac{4905}{20}`]], a: "W = 4905 J, P = 245.3 W" }]);
  addW("chem", [{ t: "pH of a base", p: "Find the pH of a 0.001 M NaOH solution.",
    s: [["Strong base: [OH⁻] = 0.001 M.", f`pOH = -\log(0.001) = 3`], ["pH + pOH = 14.", f`pH = 14 - 3`]], a: "pH = 11" }]);
  addW("stats", [{ t: "Normal distribution probability", p: "Cylinder strengths are normal with mean 30 MPa and s = 3 MPa. What fraction falls below 24 MPa?",
    s: [["Standardise.", f`z = \frac{24 - 30}{3} = -2`], ["From the z-table.", f`P(Z < -2) = 0.0228`]], a: "About 2.28% of cylinders" }]);
  addW("numerical", [{ t: "Trapezoidal rule (4 strips)", p: "Estimate ∫₀² x² dx with the trapezoidal rule, n = 4.",
    s: [["h = 0.5; f = 0, 0.25, 1, 2.25, 4.", f`I \approx \frac{h}{2}\left[f_0 + 2(f_1 + f_2 + f_3) + f_4\right]`], ["Substitute.", f`I \approx 0.25\left[0 + 2(3.5) + 4\right] = 2.75`]], a: "I ≈ 2.75 (exact 2.667; error 3.1%)" }]);
  addW("materials", [{ t: "Concrete materials by class (volume method)", p: "How much cement, sand and gravel for 3 m³ of Class A (1:2:4) concrete? Use 9 bags, 0.5 m³ sand and 1.0 m³ gravel per m³.",
    s: [["Cement.", f`3(9) = 27\ bags`], ["Sand.", f`3(0.5) = 1.5\ m^3`], ["Gravel.", f`3(1.0) = 3.0\ m^3`]], a: "27 bags cement, 1.5 m³ sand, 3 m³ gravel" }]);
  addW("timber", [{ t: "Board feet of lumber", p: "How many board feet are in 10 pieces of 2\" × 4\" × 12' lumber?",
    s: [["Board feet = thickness (in) × width (in) × length (ft) ÷ 12.", f`BF = \frac{2(4)(12)}{12} = 8\ \text{per piece}`], ["Ten pieces.", f`10(8) = 80`]], a: "80 board feet" }]);
  addW("prestressed", [{ t: "Load balancing", p: "A 16 m beam has a parabolic tendon with P = 1500 kN and sag h = 0.4 m. What uniform load does it balance?",
    s: [["Upward load from a parabolic tendon.", f`w_b = \frac{8Ph}{L^2} = \frac{8(1500)(0.4)}{16^2}`]], a: "wb = 18.75 kN/m upward" }]);
  addW("earthquake", [{ t: "Approximate building period", p: "Estimate the period of a 20 m tall RC moment frame (Ct = 0.0731).",
    s: [["NSCP Method A.", f`T = C_t h_n^{3/4} = 0.0731(20)^{0.75}`], ["20^0.75 = 9.457.", f`T = 0.0731(9.457) = 0.691\ s`]], a: "T ≈ 0.69 s" }]);
  addW("bridge", [{ t: "Dynamic load allowance", p: "A design truck axle is 145 kN. Apply the 33% dynamic load allowance (AASHTO).",
    s: [["Multiply by (1 + IM).", f`P = 145(1.33)`]], a: "P = 192.9 kN" }]);
  addW("matrix", [{ t: "Two springs in series (stiffness method)", p: "Two bars, each k = 50 kN/mm, are joined end to end; the left end is fixed. A 10 kN pull acts at the free end. Find the node displacements.",
    s: [["Assemble K for the free nodes 1 and 2.", f`\begin{bmatrix}100 & -50\\ -50 & 50\end{bmatrix}\begin{Bmatrix}u_1\\u_2\end{Bmatrix} = \begin{Bmatrix}0\\10\end{Bmatrix}`], ["Row 1 gives u₁ = u₂/2; row 2 then gives:", f`-25u_2 + 50u_2 = 10 \Rightarrow u_2 = 0.4\ mm`]], a: "u₁ = 0.2 mm, u₂ = 0.4 mm" }]);
  addW("geology", [{ t: "Earthquake energy and magnitude", p: "How much more energy does a magnitude 7 earthquake release than a magnitude 5?",
    s: [["Each magnitude step is about 31.6× the energy.", f`\frac{E_7}{E_5} = 10^{1.5(7-5)} = 10^3`]], a: "About 1000 times more energy" }]);
  addW("foundation", [{ t: "Bearing capacity of a strip footing (Terzaghi)", p: "A 1.5 m strip footing sits 1 m deep in sand: c = 0, φ = 30°, γ = 18 kN/m³ (Nq = 22.46, Nγ = 19.13). Find qu and qa (FS = 3).",
    s: [["Terzaghi for a strip with c = 0.", f`q_u = \gamma D_fN_q + \tfrac12\gamma BN_\gamma`], ["Substitute.", f`q_u = 18(1)(22.46) + 0.5(18)(1.5)(19.13) = 404.3 + 258.3 = 662.6\ kPa`], ["Allowable.", f`q_a = \frac{662.6}{3}`]], a: "qu = 662.6 kPa, qa = 220.9 kPa" }]);
  addW("waterres", [{ t: "Hydropower output", p: "A plant has Q = 15 m³/s, net head 40 m and efficiency 0.85. Find the power.",
    s: [["Hydropower formula.", f`P = \gamma QH\eta = 9.81(15)(40)(0.85)`]], a: "P = 5003 kW ≈ 5.0 MW" }]);
  addW("coastal", [{ t: "Breaking wave height", p: "Waves approach a beach. How high can a wave be in 3 m of water before it breaks?",
    s: [["Breaking criterion (McCowan).", f`H_b = 0.78d = 0.78(3)`]], a: "Hb = 2.34 m" }]);
  addW("pavement", [{ t: "Structural number (AASHTO)", p: "4 in of asphalt (a = 0.44) over 8 in of crushed base (a = 0.14, m = 1.0). Find SN.",
    s: [["Sum of layer contributions.", f`SN = a_1D_1 + a_2D_2m_2 = 0.44(4) + 0.14(8)(1.0) = 1.76 + 1.12`]], a: "SN = 2.88" }]);
  addW("railairport", [{ t: "Crosswind component", p: "A 40 km/h wind blows at 20° to the runway centreline. Find the crosswind component.",
    s: [["Crosswind = V sin θ.", f`V_c = 40\sin20^\circ`]], a: "Vc = 13.7 km/h (headwind 37.6 km/h)" }]);
  addW("geomatics", [{ t: "Relief displacement", p: "A tower top is 90 mm from the photo centre. The tower is 60 m tall; flying height 1200 m. Find the relief displacement.",
    s: [["Relief displacement.", f`d = \frac{rh}{H} = \frac{90(60)}{1200}`]], a: "d = 4.5 mm (outward from the centre)" }]);
  addW("methods", [{ t: "Excavator production", p: "Bucket 1.2 m³, fill factor 0.9, cycle 0.4 min, 50-min hour. Find the hourly production.",
    s: [["Cycles per hour at 100%.", f`\frac{60}{0.4} = 150\ cycles`], ["Apply fill factor and efficiency.", f`Q = 150(1.2)(0.9)\left(\frac{50}{60}\right)`]], a: "Q = 135 m³/h (loose)" }]);
  addW("bldgsys", [{ t: "Pump power", p: "A pump lifts 0.02 m³/s against a total head of 25 m with η = 0.75. Find the power needed.",
    s: [["Pump power.", f`P = \frac{\gamma QH}{\eta} = \frac{9.81(0.02)(25)}{0.75}`]], a: "P = 6.54 kW" }]);
  addW("envpro", [{ t: "Adding noise levels", p: "Two compressors each produce 85 dB at a point. Find the combined level.",
    s: [["Add on an energy basis.", f`L = 10\log\left(10^{8.5} + 10^{8.5}\right) = 85 + 10\log2`]], a: "L = 88 dB" }]);
  addW("laws", [{ t: "Retention money", p: "A progress billing is ₱1,500,000. 10% is retained under RA 9184. How much is retained and paid?",
    s: [["Retention.", f`0.10(1\,500\,000) = 150\,000`], ["Amount paid.", f`1\,500\,000 - 150\,000 = 1\,350\,000`]], a: "₱150,000 retained; ₱1,350,000 paid" }]);
  addW("cadbim", [{ t: "Area from a scaled plan", p: "On a 1:200 plan, a room measures 40 mm × 25 mm. Find its real floor area.",
    s: [["Real dimensions.", f`40(200) = 8000\ mm,\ \ 25(200) = 5000\ mm`], ["Area.", f`A = 8(5) = 40\ m^2`]], a: "40 m² (area scales by 200² = 40 000)" }]);
  addW("computing", [
    { t: "Least-squares line", p: "Fit y = a + bx to the points (1, 2), (2, 4), (3, 5).",
      s: [["Means.", f`\bar{x} = 2,\ \ \bar{y} = 3.667`], ["Slope.", f`b = \frac{\sum(x-\bar{x})(y-\bar{y})}{\sum(x-\bar{x})^2} = \frac{1.667 + 0 + 1.333}{2} = 1.5`], ["Intercept.", f`a = \bar{y} - b\bar{x} = 3.667 - 3 = 0.667`]], a: "y = 0.667 + 1.5x" },
    { t: "Spreadsheet design check", p: "Column B has the actual stress, column C the allowable. Write a formula in D2 that shows OK or FAIL, then count the failures.",
      s: [["Check one row (copy down).", f`\texttt{=IF(B2<=C2,"OK","FAIL")}`], ["Count the failures in the column.", f`\texttt{=COUNTIF(D2:D100,"FAIL")}`]], a: "IF for each row, COUNTIF for the summary" },
  ]);
  addW("thermo", [{ t: "Heat flow through a wall", p: "A 0.2 m concrete wall (k = 0.8 W/m·K) has an area of 10 m² and a 10 °C temperature difference. Find the heat flow.",
    s: [["Fourier's law.", f`Q = \frac{kA\Delta T}{L} = \frac{0.8(10)(10)}{0.2}`]], a: "Q = 400 W" }]);
  addW("tunnel", [{ t: "Muck volume", p: "A 6 m diameter circular tunnel is 100 m long. Rock swells 50% when blasted. Find the loose muck volume.",
    s: [["Excavated (bank) volume.", f`V = \frac{\pi(6)^2}{4}(100) = 2827\ m^3`], ["Loose volume.", f`V_L = 2827(1.5)`]], a: "VL = 4241 m³" }]);
  addW("dams", [{ t: "Uplift on a dam base", p: "A dam base is 15 m wide. Water depth at the heel is 20 m; no tailwater, no drains. Find the uplift force per metre.",
    s: [["Uplift varies from γwH at the heel to 0 at the toe.", f`U = \tfrac12(9.81)(20)(15)`]], a: "U = 1471.5 kN/m, acting 5 m from the heel" }]);
  addW("offshore", [{ t: "Wave energy density", p: "Find the energy per square metre of sea surface for a 2 m high wave (ρ = 1025 kg/m³).",
    s: [["Wave energy density.", f`E = \frac{\rho gH^2}{8} = \frac{1025(9.81)(2)^2}{8}`]], a: "E = 5028 J/m²" }]);
  addW("its", [{ t: "Capacity from Greenshields", p: "A road has free-flow speed 60 km/h and jam density 120 veh/km. Find the maximum flow.",
    s: [["Maximum flow at half jam density.", f`q_{max} = \frac{v_fk_j}{4} = \frac{60(120)}{4}`]], a: "qmax = 1800 veh/h (at k = 60 veh/km, v = 30 km/h)" }]);
  addW("sustain", [{ t: "Embodied carbon of a small structure", p: "A slab uses 20 m³ of concrete (300 kg CO₂e/m³) and 2 t of rebar (1.9 t CO₂e/t). Find the embodied carbon.",
    s: [["Concrete.", f`20(0.300) = 6.0\ t`], ["Steel.", f`2(1.9) = 3.8\ t`]], a: "9.8 t CO₂e" }]);
  addW("drr", [{ t: "Chance of a flood during a project life", p: "What is the chance that a 100-year flood happens at least once in 30 years?",
    s: [["At least once = 1 − never.", f`P = 1 - \left(1 - \frac{1}{100}\right)^{30} = 1 - 0.7397`]], a: "P = 26%" }]);
  addW("research", [{ t: "Percent increase in strength", p: "Control cylinders average 25 MPa; cylinders with an additive average 28 MPa. Find the percent increase.",
    s: [["Percent change.", f`\frac{28 - 25}{25}\times100`]], a: "12% increase (still test significance with a t-test)" }]);
  addW("wind", [{ t: "Wind force on a sign", p: "A 6 m² sign has velocity pressure q = 1.2 kPa and force coefficient Cf = 1.3. Find the wind force (G = 0.85).",
    s: [["Design wind force.", f`F = qGC_fA = 1.2(0.85)(1.3)(6)`]], a: "F = 7.96 kN" }]);
  addW("lateral", [{ t: "Storey drift check", p: "Elastic drift Δs = 6 mm, R = 8.5, storey height 3 m. Check against 0.025h (NSCP 2015).",
    s: [["Inelastic drift.", f`\Delta_M = 0.7R\Delta_s = 0.7(8.5)(6) = 35.7\ mm`], ["Limit.", f`0.025(3000) = 75\ mm`]], a: "35.7 mm < 75 mm — OK" }]);
  addW("masonry", [{ t: "Vertical bars in a CHB wall", p: "A 10 m long CHB wall has 10 mm vertical bars at 0.80 m. How many bars?",
    s: [["Spaces plus one.", f`n = \frac{10}{0.80} + 1 = 13.5`]], a: "14 bars" }]);
  addW("groundimp", [{ t: "Time for consolidation", p: "A 10 m clay layer drains top and bottom (Hdr = 5 m), cv = 2 m²/yr. How long to reach 90% consolidation (Tv = 0.848)?",
    s: [["Time factor relation.", f`t = \frac{T_vH_{dr}^2}{c_v} = \frac{0.848(5)^2}{2}`]], a: "t = 10.6 years — too slow, so use PVDs to shorten the drainage path" }]);
  addW("pipes", [{ t: "Darcy-Weisbach head loss", p: "A 300 mm pipe, 500 m long, carries water at 1.5 m/s. f = 0.02. Find the head loss.",
    s: [["Darcy-Weisbach.", f`h_f = f\frac{L}{D}\frac{v^2}{2g} = 0.02\left(\frac{500}{0.3}\right)\frac{1.5^2}{19.62}`]], a: "hf = 3.82 m" }]);
  addW("transplan", [{ t: "Trip generation by regression", p: "Trips per household T = 2 + 1.5 × (cars owned). A zone has 400 households averaging 1.2 cars. Find the trips.",
    s: [["Trips per household.", f`T = 2 + 1.5(1.2) = 3.8`], ["Zone total.", f`400(3.8)`]], a: "1520 trips per day" }]);
  addW("drainage", [{ t: "Peak runoff for a subdivision", p: "A 3 ha subdivision has C = 0.8 and design intensity 120 mm/h. Find the peak runoff.",
    s: [["Rational method (A in ha).", f`Q = \frac{CiA}{360} = \frac{0.8(120)(3)}{360}`]], a: "Q = 0.8 m³/s" }]);
  addW("retrofit", [{ t: "Period of a base-isolated building", p: "A building weighs 10 000 kN and its isolators have Keff = 40 000 kN/m. Find the isolated period.",
    s: [["Single-mass period.", f`T = 2\pi\sqrt{\frac{W}{gK}} = 2\pi\sqrt{\frac{10\,000}{9.81(40\,000)}}`]], a: "T = 1.0 s (a fixed-base building is often 0.3–0.5 s)" }]);
  addW("urban", [{ t: "Floors allowed by FAR and coverage", p: "A 500 m² lot has FAR 2.5 and maximum coverage 50%. How many floors can be built?",
    s: [["Gross floor area.", f`GFA = 2.5(500) = 1250\ m^2`], ["Footprint.", f`0.5(500) = 250\ m^2`], ["Floors.", f`\frac{1250}{250} = 5`]], a: "5 storeys" }]);
})();
