// CivilHub — content update, in the order asked: Surveying, then Highway, then Transportation.
// Highway and Transportation topics are added to "transpo"; split.js later moves the highway topics to "highway".
// Notes are [English, Filipino] pairs. Loaded after data7.js.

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

  // ======================= 1. SURVEYING =======================
  addTo("surveying", {
    topics: [
      "Theodolite & angle measurement (repetition, deflection angles)",
      "Profile leveling & cross-sections",
      "Trigonometric leveling",
      "Route surveying & stationing",
      "Construction & layout surveying (slope stakes)",
      "Compass surveying & magnetic declination",
      "Weighted observations & error propagation",
      "Plane table & topographic surveying (contours)",
      "Borrow-pit volumes (unit-area method)",
    ],
    notes: [
      ["Repetition method: measure the same angle n times without resetting; the mean angle is the total swept angle divided by n. It reduces reading errors.",
        "Repetition method: sukatin ang parehong anggulo nang n beses nang hindi nire-reset; ang mean ay ang kabuuang anggulo hinati sa n. Nababawasan nito ang reading error."],
      ["Profile leveling gives elevations along a centerline; cross-sections give elevations at right angles to it. Both are used for earthwork volumes.",
        "Ang profile leveling ay elevation sa kahabaan ng centerline; ang cross-section ay elevation na patayo rito. Pareho itong ginagamit sa earthwork volume."],
      ["Trigonometric leveling finds a height from a vertical angle and a distance. Add the curvature-and-refraction correction for long sights.",
        "Ang trigonometric leveling ay kumukuha ng taas mula sa vertical angle at distansya. Idagdag ang curvature-and-refraction correction sa mahahabang sight."],
      ["Stationing (PH practice): Sta. 2+345.60 means 2 km + 345.60 m from the start of the route.",
        "Stationing (gawi sa PH): ang Sta. 2+345.60 ay 2 km + 345.60 m mula sa simula ng ruta."],
      ["Magnetic declination: true azimuth = magnetic azimuth + east declination (or − west declination). Local attraction affects both bearings of a line at the same station.",
        "Magnetic declination: true azimuth = magnetic azimuth + east declination (o − west declination). Ang local attraction ay nakakaapekto sa parehong bearing sa iisang istasyon."],
      ["Weights are inversely proportional to the square of the probable error; in leveling they are inversely proportional to the length of the route.",
        "Ang weight ay inversely proportional sa square ng probable error; sa leveling, inversely proportional ito sa haba ng ruta."],
      ["Contours: never cross (except overhangs), are closer on steep ground, form V's pointing upstream at valleys, and close on themselves.",
        "Contours: hindi nagtatagpo (maliban sa overhang), mas dikit sa matarik, V na nakaturo pa-upstream sa lambak, at bumabalik sa sarili."],
    ],
    formulas: [
      { name: "Repetition method (mean angle)", tex: f`\theta = \frac{\text{final reading} - \text{initial reading} + k(360^\circ)}{n}` },
      { name: "Deflection angle for curve layout (20-m arc)", tex: f`\delta = \frac{s\,D}{40}\ (\text{degrees}), \quad \delta = \frac{s}{2R}\ (\text{rad})` },
      { name: "Trigonometric leveling (with h.i. and target)", tex: f`\Delta H = D\tan\alpha + h_i - h_t + 0.0675K^2\ (K\ \text{in km})` },
      { name: "Height from slope distance", tex: f`V = S\sin\alpha, \qquad H = S\cos\alpha` },
      { name: "Three-level cross-section area", tex: f`A = \frac{c}{2}(d_L + d_R) + \frac{b}{4}(h_L + h_R)` },
      { name: "Slope stake distance from centerline", tex: f`d = \frac{b}{2} + s\,h` },
      { name: "True azimuth from magnetic azimuth", tex: f`Az_{true} = Az_{mag} + \delta_E \;(\text{or } - \delta_W)` },
      { name: "Weighted mean", tex: f`\bar{x} = \frac{\sum w_i x_i}{\sum w_i}, \qquad w \propto \frac{1}{E^2}` },
      { name: "Weights in leveling", tex: f`w \propto \frac{1}{L}` },
      { name: "Error of a sum (propagation)", tex: f`E_{sum} = \sqrt{E_1^2 + E_2^2 + \cdots + E_n^2}` },
      { name: "Error of a product", tex: f`E_{xy} = \sqrt{(x\,E_y)^2 + (y\,E_x)^2}` },
      { name: "Probable error of a single observation", tex: f`E = 0.6745\sqrt{\frac{\sum v^2}{n - 1}}` },
      { name: "Contour interpolation", tex: f`x = \frac{(E_c - E_A)}{(E_B - E_A)}\,L_{AB}` },
      { name: "Borrow pit — unit-area method", tex: f`V = \frac{A}{4}\left(\sum h_1 + 2\sum h_2 + 3\sum h_3 + 4\sum h_4\right)` },
      { name: "Distance and azimuth from coordinates", tex: f`D = \sqrt{\Delta N^2 + \Delta E^2}, \quad Az = \tan^{-1}\frac{\Delta E}{\Delta N}` },
    ],
  });

  // ======================= 2. HIGHWAY ENGINEERING =======================
  addTo("transpo", {
    topics: [
      "Design speed, design vehicle & cross-section elements",
      "Passing sight distance",
      "Sight distance on horizontal curves",
      "Sag curves (headlight & comfort criteria)",
      "Curve widening & transition curves",
      "Highway route location & alignment",
      "Earthwork shrinkage, swell & road quantities",
    ],
    notes: [
      ["Cross-section elements: travel lanes (3.35–3.65 m), shoulders, crown (normal camber about 1.5–2% on paved roads), side ditches, side slopes and the right-of-way.",
        "Mga bahagi ng cross-section: travel lanes (3.35–3.65 m), shoulders, crown (camber mga 1.5–2% sa sementadong daan), side ditches, side slopes at right-of-way."],
      ["Passing sight distance d = d1 + d2 + d3 + d4: perception and start, time in the opposing lane, clearance, and the opposing car's travel (about 2/3 of d2).",
        "Passing sight distance d = d1 + d2 + d3 + d4: pag-alam at pagsimula, oras sa kabilang lane, clearance, at takbo ng kasalubong (mga 2/3 ng d2)."],
      ["Use sight distance on the inside of curves: buildings, cut slopes and trees must stay outside the middle-ordinate clearance M.",
        "Sa loob ng kurba, ang gusali, cut slope at puno ay dapat nasa labas ng middle-ordinate clearance M."],
      ["Sag curves are designed for headlight sight distance at night; comfort (centripetal acceleration ≤ 0.3 m/s²) gives a shorter minimum.",
        "Ang sag curve ay dinidisenyo para sa headlight sight distance sa gabi; ang comfort (≤ 0.3 m/s²) ay mas maikling minimum."],
      ["Widening on curves = mechanical widening (trailing wheels track inside) + psychological widening (drivers keep away from the edge).",
        "Widening sa kurba = mechanical widening (sumusunod sa loob ang hulihang gulong) + psychological widening (lumalayo ang driver sa gilid)."],
      ["Earthwork: soil swells when excavated (loose) and shrinks when compacted. Convert all volumes to one state (usually bank) before balancing cut and fill.",
        "Earthwork: lumalaki ang lupa kapag hinukay (loose) at lumiliit kapag siniksik. Gawing iisang estado (karaniwang bank) bago ipantay ang cut at fill."],
    ],
    formulas: [
      { name: "Minimum radius of a horizontal curve", tex: f`R_{min} = \frac{V^2}{127(e + f)}\ (V\ \text{in kph})` },
      { name: "Stopping sight distance on a grade", tex: f`SSD = 0.278\,V t + \frac{V^2}{254(f \pm G)}` },
      { name: "Passing sight distance (AASHTO elements)", tex: f`PSD = d_1 + d_2 + d_3 + d_4, \quad d_2 = 0.278\,V t_2, \quad d_4 \approx \tfrac{2}{3}d_2` },
      { name: "Sight distance on a horizontal curve", tex: f`M = R\left[1 - \cos\left(\frac{28.65\,S}{R}\right)\right]` },
      { name: "Crest vertical curve length (S < L)", tex: f`L = \frac{A S^2}{658}` },
      { name: "Crest vertical curve length (S > L)", tex: f`L = 2S - \frac{658}{A}` },
      { name: "Sag curve — headlight (S < L)", tex: f`L = \frac{A S^2}{120 + 3.5S}` },
      { name: "Sag curve — headlight (S > L)", tex: f`L = 2S - \frac{120 + 3.5S}{A}` },
      { name: "Sag curve — comfort", tex: f`L = \frac{A V^2}{395}` },
      { name: "Rate of vertical curvature K", tex: f`K = \frac{L}{A}, \qquad r = \frac{A}{L}` },
      { name: "Widening on a curve", tex: f`W = \frac{n\,L^2}{2R} + \frac{V}{9.5\sqrt{R}}` },
      { name: "Shrinkage and swell", tex: f`V_{loose} = V_{bank}(1 + \text{swell}), \quad V_{compacted} = V_{bank}(1 - \text{shrinkage})` },
    ],
  });

  // ======================= 3. TRANSPORTATION ENGINEERING =======================
  addTo("transpo", {
    topics: [
      "Signal timing & phasing (Webster)",
      "Queuing models (M/M/1, D/D/1)",
      "Shock waves in traffic",
      "Spot speed studies & speed statistics",
      "Parking accumulation, turnover & design",
      "Mass transit capacity & fleet size",
      "Pedestrian crossings & walking time",
    ],
    notes: [
      ["Webster: critical flow ratio y = q/s for each phase; Y = Σy must be less than 1 or the intersection fails.",
        "Webster: critical flow ratio y = q/s bawat phase; ang Y = Σy ay dapat mas mababa sa 1, kundi hindi kakayanin ng intersection."],
      ["Queues grow without limit when arrival rate λ ≥ service rate μ; keep ρ = λ/μ below 1.",
        "Walang katapusan ang pila kapag λ ≥ μ; panatilihing mas mababa sa 1 ang ρ = λ/μ."],
      ["A shock wave is the moving boundary between two traffic states; a negative speed means it travels upstream (against traffic).",
        "Ang shock wave ay gumagalaw na hangganan ng dalawang kondisyon ng trapiko; kapag negatibo ang bilis, papunta ito sa likod (salungat sa trapiko)."],
      ["Spot speeds: the 85th-percentile speed is used to set speed limits; the 15th percentile is a common minimum limit.",
        "Spot speeds: ang 85th-percentile speed ang ginagamit sa speed limit; ang 15th percentile ay karaniwang minimum."],
      ["Parking turnover = vehicles parked ÷ stalls; parking index (occupancy) = accumulation ÷ capacity × 100%.",
        "Parking turnover = sasakyang pumarada ÷ stalls; parking index (occupancy) = accumulation ÷ capacity × 100%."],
      ["Fleet size = round-trip (cycle) time ÷ headway, rounded up; line capacity = vehicles per hour × capacity per vehicle.",
        "Fleet size = round-trip (cycle) time ÷ headway, i-round up; line capacity = sasakyan bawat oras × capacity bawat sasakyan."],
    ],
    formulas: [
      { name: "Webster optimum cycle length", tex: f`C_o = \frac{1.5L + 5}{1 - Y}, \qquad Y = \sum y_i = \sum \frac{q_i}{s_i}` },
      { name: "Total lost time per cycle", tex: f`L = n\,l + R` },
      { name: "Effective green per phase", tex: f`g_i = \frac{y_i}{Y}(C_o - L)` },
      { name: "M/M/1 queue — traffic intensity", tex: f`\rho = \frac{\lambda}{\mu} < 1` },
      { name: "M/M/1 queue — vehicles in system and in queue", tex: f`\bar{n} = \frac{\rho}{1 - \rho}, \qquad \bar{q} = \frac{\rho^2}{1 - \rho}` },
      { name: "M/M/1 queue — time in system and waiting time", tex: f`\bar{t} = \frac{1}{\mu - \lambda}, \qquad \bar{w} = \frac{\lambda}{\mu(\mu - \lambda)}` },
      { name: "Shock wave speed", tex: f`u_w = \frac{q_2 - q_1}{k_2 - k_1}` },
      { name: "Time mean and space mean speed", tex: f`\bar{u}_t = \frac{\sum u_i}{n}, \quad \bar{u}_s = \frac{n}{\sum 1/u_i}, \quad \bar{u}_t \approx \bar{u}_s + \frac{\sigma_s^2}{\bar{u}_s}` },
      { name: "Spot speed sample size", tex: f`N = \left(\frac{K\sigma}{E}\right)^2` },
      { name: "Parking turnover and index", tex: f`\text{Turnover} = \frac{\text{vehicles parked}}{\text{stalls}}, \quad \text{Index} = \frac{\text{accumulation}}{\text{capacity}} \times 100\%` },
      { name: "Transit fleet size and line capacity", tex: f`N = \left\lceil \frac{T_{cycle}}{h} \right\rceil, \qquad C = \frac{60}{h}\,c_v` },
      { name: "Pedestrian green time (HCM)", tex: f`G_p = 3.2 + \frac{L}{S_p} + 0.27\,N_{ped}` },
    ],
  });
})();
// PRC syllabus gaps (Sept 2025 program): hydrodynamics, eccentric/slender columns.
[["fluids", "Hydrodynamics: forces on vanes & bends"], ["rcd", "Eccentric & slender columns"]].forEach(([id, tp]) => { const s = SUBJECTS.find((x) => x.id === id); if (s && !s.topics.includes(tp)) s.topics.push(tp); });
