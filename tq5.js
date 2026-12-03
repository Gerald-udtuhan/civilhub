// CivilHub — topic quiz questions: Surveying, Transportation, Hydrology, Construction.
TQ("surveying", "Errors & mistakes", [
  ["Errors that follow a physical law and repeat the same way are", "systematic errors", "random errors", "mistakes", "blunders", "Can be corrected by computation."],
  ["Random errors are reduced by", "repeating measurements and averaging", "a formula correction", "ignoring them", "using one reading", "They follow probability laws."],
  ["Probable error of the mean", "E = 0.6745√(Σv²/(n(n − 1)))", "E = Σv/n", "E = √Σv²", "E = 0.6745Σv", "v = residuals."],
  ["A mistake (blunder) is", "a human error like misreading a tape", "a temperature effect", "tape sag", "instrument error", "Must be found and removed."],
  ["Weights of measurements are", "inversely proportional to the square of their probable errors", "proportional to the errors", "always equal", "proportional to distance", "w ∝ 1/E²."],
]);
TQ("surveying", "Taping & corrections", [
  ["Temperature correction", "Ct = αL(T − Ts)", "Ct = αLT", "Ct = (P − Ps)L/AE", "Ct = w²L³/24P²", "α ≈ 11.6×10⁻⁶/°C for steel."],
  ["Sag correction", "Cs = w²L³/(24P²)", "Cs = wL/P", "Cs = αLΔT", "Cs = PL/AE", "Always negative."],
  ["Pull correction", "Cp = (P − Ps)L/(AE)", "Cp = w²L³/24P²", "Cp = αLΔT", "Cp = P/A", "Positive if pull exceeds standard."],
  ["A 30 m tape is 0.01 m too long. A measured 300 m line is actually", "300.10 m", "299.90 m", "300.01 m", "300 m", "10 tape lengths × 0.01 added."],
  ["Slope correction for a 50 m slope distance and 2 m rise", "−0.04 m", "−0.4 m", "−2 m", "+0.04 m", "h²/2s = 4/100."],
]);
TQ("surveying", "Leveling", [
  ["HI =", "elevation of BM + backsight", "elevation − backsight", "FS + BS", "BS − FS", "Height of instrument."],
  ["Elevation of a point =", "HI − foresight", "HI + foresight", "BS − FS", "HI × FS", "Differential leveling."],
  ["BM elev 100.00, BS 1.50, FS 2.30. Elevation of the new point", "99.20", "100.80", "103.80", "96.20", "100 + 1.5 − 2.3."],
  ["Combined curvature and refraction correction", "hcr = 0.0675K²", "hcr = 0.0785K²", "hcr = 0.0112K²", "hcr = K²", "K in km, hcr in m."],
  ["Arithmetic check in a level book", "ΣBS − ΣFS = last elevation − first elevation", "ΣBS = ΣFS", "ΣHI = 0", "ΣFS − ΣBS = 0", "Checks the math only."],
]);
TQ("surveying", "Stadia & tacheometry", [
  ["Horizontal distance with a level line of sight", "D = Ks + C", "D = s/K", "D = Ks cos θ", "D = K + s", "K ≈ 100, C ≈ 0."],
  ["Inclined sight: horizontal distance", "D = Ks cos²θ", "D = Ks sin θ", "D = Ks cos θ", "D = Ks/cos θ", "θ = vertical angle."],
  ["Vertical distance (inclined)", "V = ½Ks sin 2θ", "V = Ks cos²θ", "V = Ks tan θ", "V = Ks", "Rise of line of sight."],
  ["Stadia intercept 1.25 m, K = 100, level sight. D =", "125 m", "12.5 m", "1250 m", "100 m", "Ks."],
  ["The stadia interval factor K is usually", "100", "10", "1", "1000", "Set by the crosshair spacing."],
]);
TQ("surveying", "Traverse & bearings", [
  ["Latitude of a course", "L cos(bearing)", "L sin(bearing)", "L tan(bearing)", "L", "North–south component."],
  ["Departure of a course", "L sin(bearing)", "L cos(bearing)", "L/cos", "zero", "East–west component."],
  ["Azimuth 250° (from north) as a bearing", "S 70° W", "N 70° W", "S 20° W", "N 20° E", "250 − 180 = 70, SW quadrant."],
  ["Back bearing of N 35° E", "S 35° W", "S 35° E", "N 35° W", "N 55° E", "Reverse both letters."],
  ["Sum of interior angles of a 6-sided closed traverse", "720°", "540°", "1080°", "360°", "(n − 2)180°."],
]);
TQ("surveying", "Area computation", [
  ["Area by coordinates uses", "the shoelace (cross-multiplication) method", "Simpson's rule", "stadia", "the prismoidal formula", "½|Σ(xᵢyᵢ₊₁ − xᵢ₊₁yᵢ)|."],
  ["Area of triangle (0,0), (4,0), (0,3)", "6", "12", "7", "3.5", "½(4)(3)."],
  ["Trapezoidal rule for offsets", "A = d[(h₁ + hn)/2 + Σ middle h]", "A = d Σh", "A = d/3[...]", "A = h × L", "Straight lines between offsets."],
  ["Simpson's 1/3 rule needs", "an odd number of offsets (even intervals)", "an even number of offsets", "only 2 offsets", "equal offsets", "Parabolic arcs."],
  ["Double meridian distance method uses", "latitudes and DMDs", "angles only", "stadia readings", "levels", "Area = ½Σ(DMD × latitude)."],
]);
TQ("surveying", "Earthworks & volumes", [
  ["Average end area volume", "V = L(A₁ + A₂)/2", "V = L(A₁ + 4Am + A₂)/6", "V = A₁A₂L", "V = LA₁", "Common in road works."],
  ["Prismoidal correction", "Cp = L(C₁ − C₂)(D₁ − D₂)/12", "Cp = L/6", "Cp = A₁ − A₂", "Cp = 0 always", "Subtract from end-area volume."],
  ["End areas 20 m² and 30 m², 20 m apart. Volume", "500 m³", "1000 m³", "250 m³", "600 m³", "20(50)/2."],
  ["Swell means excavated soil", "takes more volume than in the bank", "takes less volume", "keeps its volume", "turns to rock", "Loose volume > bank volume."],
  ["Shrinkage means compacted fill", "takes less volume than bank measure", "takes more volume", "keeps volume", "is waste", "Shrinkage factor."],
]);
TQ("surveying", "Simple & compound curves", [
  ["Tangent length of a simple curve", "T = R tan(I/2)", "T = R sin I", "T = 2R sin(I/2)", "T = RI", "I = intersection angle."],
  ["Length of curve (arc basis)", "Lc = πRI/180°", "Lc = R tan I", "Lc = 2R sin(I/2)", "Lc = 20I/D", "Chord basis: 20I/D."],
  ["R = 200 m, I = 60°. Tangent length", "115.47 m", "200 m", "173.2 m", "100 m", "200 tan 30°."],
  ["Degree of curve (arc basis, 20 m)", "D = 1145.916/R", "D = 1718.9/R", "D = R/20", "D = 360/R", "SI arc definition."],
  ["Middle ordinate", "M = R(1 − cos(I/2))", "M = R sec(I/2)", "M = R tan(I/2)", "M = 2R", "Between the arc and the long chord."],
]);
TQ("surveying", "Traverse adjustment (compass & transit rules)", [
  ["Compass (Bowditch) rule distributes errors in proportion to", "course lengths", "latitudes", "angles", "number of courses", "Correction = error × L/ΣL."],
  ["Transit rule distributes latitude error in proportion to", "the absolute latitude of each course", "course lengths", "departures", "angles", "Correction = error × |lat|/Σ|lat|."],
  ["Linear error of closure", "√(ΣL² + ΣD²) of the misclosures", "ΣL + ΣD", "ΣL × ΣD", "Σ lengths", "Using total latitude and departure errors."],
  ["Relative precision", "closure error / perimeter", "perimeter / closure", "error × perimeter", "area / perimeter", "Expressed as 1/x."],
  ["The transit rule is suited when", "angles are measured more precisely than distances", "distances are more precise", "both are equal", "there is no error", "Compass rule assumes equal precision."],
]);
TQ("surveying", "Spiral (transition) curves", [
  ["A spiral curve's radius changes from", "infinity to the circular curve radius", "zero to R", "R to 2R", "constant", "Gradual entry."],
  ["Spiral angle", "θs = Ls/(2R) (radians)", "θs = Ls/R", "θs = R/Ls", "θs = 2Ls/R", "Central angle of the spiral."],
  ["Spirals are used to", "introduce superelevation and centrifugal force gradually", "shorten the road", "save cost only", "improve drainage", "Comfort and safety."],
  ["R = 400 m, Ls = 80 m. Spiral angle", "5.73°", "11.46°", "2.86°", "0.1°", "80/800 = 0.1 rad."],
  ["Length of spiral is often based on the rate of change of", "centripetal acceleration", "grade", "speed limit", "elevation", "Ls = 0.0214V³/(RC)."],
]);
TQ("surveying", "Subtense bar & reciprocal leveling", [
  ["Subtense bar distance", "D = (b/2)cot(α/2)", "D = b tan α", "D = b/α²", "D = Ks", "b = 2 m bar."],
  ["With a 2 m bar, α small, D ≈", "2/α (α in radians)", "α/2", "2α", "1/α²", "cot(α/2) ≈ 2/α."],
  ["Reciprocal leveling eliminates", "curvature, refraction and collimation error", "only reading mistakes", "temperature", "tape sag", "Readings from both sides."],
  ["True difference in elevation (reciprocal)", "average of the two apparent differences", "sum of differences", "larger difference", "difference of differences", "Errors cancel."],
  ["Reciprocal leveling is used across", "rivers and valleys", "short level lines", "buildings", "roads only", "Long sights where balance is impossible."],
]);
TQ("surveying", "Mass diagram & haul", [
  ["A rising mass diagram means", "cut (excavation) along that stretch", "fill", "balance", "borrow", "Cumulative volume increases."],
  ["A falling mass diagram means", "fill", "cut", "free haul", "waste", "Cumulative volume decreases."],
  ["A balance line on a mass diagram shows", "where cut equals fill", "free haul only", "maximum cut", "the grade line", "Horizontal line cutting the curve."],
  ["Free haul distance is", "the distance earth is moved without extra charge", "any distance", "the overhaul", "zero", "Beyond it, overhaul is paid."],
  ["Overhaul is measured in", "station-metres or m³·stations", "m³ only", "metres only", "kN", "Volume × extra distance."],
]);

TQ("transpo", "Horizontal curves", [
  ["Minimum curve radius", "R = v²/(g(e + f))", "R = v/g", "R = v²/g", "R = (e + f)/v", "Balance of forces."],
  ["Design speed 80 km/h, e = 0.08, f = 0.14. Minimum R", "229 m", "180 m", "300 m", "120 m", "R = V²/127(e + f) = 6400/27.94."],
  ["Side friction factor f decreases as", "speed increases", "speed decreases", "radius decreases", "grade increases", "Drivers tolerate less at high speed."],
  ["Widening on curves is needed because", "the rear wheels track inside the front wheels", "of drainage", "of superelevation", "of sight distance", "Off-tracking."],
  ["The curve formula in km/h", "R = V²/(127(e + f))", "R = V²/(9.81(e + f))", "R = V/(127e)", "R = 127V²", "V in km/h."],
]);
TQ("transpo", "Vertical curves", [
  ["Vertical curves are", "parabolic", "circular", "spiral", "straight", "Constant rate of grade change."],
  ["Rate of change of grade", "r = (g₂ − g₁)/L", "r = g₁g₂", "r = L/(g₂ − g₁)", "r = g₁ + g₂", "Per station or per m."],
  ["Location of the high point from PVC", "x = g₁L/(g₁ − g₂)", "x = L/2", "x = g₂L/g₁", "x = L", "Where the grade is zero."],
  ["g₁ = +3%, g₂ = −2%, L = 200 m. High point from PVC", "120 m", "100 m", "80 m", "150 m", "3(200)/5."],
  ["K value", "K = L/A", "K = A/L", "K = LA", "K = L²", "A = algebraic grade difference in %."],
]);
TQ("transpo", "Superelevation", [
  ["Superelevation e is the", "cross slope of the road on a curve", "longitudinal grade", "camber on tangents", "pavement thickness", "Banking."],
  ["Maximum e on most PH/US rural highways", "0.08 to 0.10", "0.20", "0.02", "0.50", "Higher for no-ice areas."],
  ["Superelevation runoff is", "the length to go from flat crown to full e", "the curve length", "the tangent length", "the shoulder width", "Transition."],
  ["Ideal (no friction) e for 60 km/h on R = 300 m", "0.094", "0.2", "0.05", "0.15", "e = V²/127R = 3600/38100."],
  ["Tangent runout removes", "the adverse crown", "full e", "the shoulder", "drainage", "From normal crown to flat."],
]);
TQ("transpo", "Sight distance", [
  ["Stopping sight distance", "SSD = vt + v²/(2g(f ± G))", "SSD = vt", "SSD = v²/2g", "SSD = 2vt", "Reaction + braking."],
  ["Perception-reaction time used in design", "2.5 s", "1.0 s", "0.5 s", "5 s", "AASHTO."],
  ["Reaction distance at 60 km/h with 2.5 s", "41.7 m", "25 m", "150 m", "60 m", "16.67 m/s × 2.5."],
  ["Passing sight distance is ___ stopping sight distance", "much longer than", "shorter than", "equal to", "half of", "Two-lane highways."],
  ["On a downgrade, braking distance", "increases", "decreases", "stays the same", "is zero", "f − G in the denominator."],
]);
TQ("transpo", "Traffic flow & capacity", [
  ["Fundamental relation", "q = k v", "q = k/v", "q = v/k", "q = k + v", "Flow = density × speed."],
  ["Greenshields: maximum flow", "qmax = vf kj/4", "qmax = vf kj", "qmax = vf/kj", "qmax = vf kj/2", "At k = kj/2."],
  ["vf = 80 km/h, kj = 120 veh/km. qmax", "2400 veh/h", "9600 veh/h", "4800 veh/h", "1200 veh/h", "80(120)/4."],
  ["Headway is", "time between successive vehicles", "distance between vehicles", "speed difference", "lane width", "h = 1/q."],
  ["Space mean speed is the", "harmonic mean of spot speeds", "arithmetic mean", "maximum speed", "median speed", "Always ≤ time mean speed."],
]);
TQ("transpo", "Traffic studies & accident analysis", [
  ["Accident rate per million entering vehicles (intersection)", "R = A × 10⁶/(365 × T × V)", "R = A/V", "R = A × V", "R = 10⁶/A", "V = ADT entering."],
  ["Severity ratio", "(fatal + injury) / total accidents", "fatal / injury", "total / fatal", "injury / ADT", "Higher = more severe."],
  ["Spot speed studies measure", "speeds at a point", "travel time over a route", "volume", "density", "Radar, stopwatch."],
  ["The 85th percentile speed is used for", "setting speed limits", "pavement design", "drainage", "signal cycle", "Most drivers drive at or below it."],
  ["Origin-destination studies find", "where trips start and end", "pavement condition", "accident costs", "signal timing", "Transport planning."],
]);
TQ("transpo", "Flexible pavement design", [
  ["AASHTO structural number", "SN = a₁D₁ + a₂D₂m₂ + a₃D₃m₃", "SN = D₁ + D₂", "SN = a₁/D₁", "SN = ESAL", "Layer coefficients × thickness."],
  ["ESAL means", "equivalent single axle load (80 kN)", "elastic slab analysis", "edge stress allowance", "equal surface area load", "18-kip standard axle."],
  ["Load equivalency follows roughly the", "fourth power law", "linear law", "square law", "tenth power law", "(P/80)⁴."],
  ["CBR stands for", "California bearing ratio", "concrete base resistance", "crushed base rock", "critical bearing reading", "Subgrade strength test."],
  ["In a flexible pavement, loads spread through", "layers of decreasing quality downward", "slab action", "the subgrade only", "steel bars", "Asphalt over base and subbase."],
]);
TQ("transpo", "Rigid pavement design", [
  ["Westergaard analysed stresses at", "interior, edge and corner loading", "the subgrade only", "joints only", "the shoulder", "Three critical positions."],
  ["Radius of relative stiffness", "ℓ = [Eh³/(12(1 − μ²)k)]^(1/4)", "ℓ = kh", "ℓ = E/k", "ℓ = h/k", "Slab vs subgrade."],
  ["k in rigid pavement design is the", "modulus of subgrade reaction", "slab modulus", "Poisson ratio", "CBR", "Plate load test."],
  ["Dowel bars are placed at", "transverse joints to transfer load", "longitudinal joints", "slab centre", "the subgrade", "Tie bars go on longitudinal joints."],
  ["Concrete for pavements is specified by", "flexural strength (modulus of rupture)", "compressive strength only", "tensile splitting", "slump only", "Slabs fail in bending."],
]);
TQ("transpo", "Intersection & signal design", [
  ["Webster's optimum cycle length", "Co = (1.5L + 5)/(1 − Y)", "Co = L/Y", "Co = 1.5L", "Co = 60 s", "L = lost time, Y = Σ flow ratios."],
  ["L = 10 s, Y = 0.6. Webster cycle", "50 s", "40 s", "60 s", "25 s", "(15 + 5)/0.4."],
  ["Saturation flow is", "maximum discharge on green per lane", "average flow", "pedestrian flow", "flow at red", "Often ~1800–1900 pcu/h/lane."],
  ["Effective green time is split in proportion to", "critical flow ratios", "lane widths", "approach speeds", "number of lanes", "gi = (yi/Y)(C − L)."],
  ["A roundabout reduces", "high-speed conflict points", "capacity always", "pedestrian safety", "land use", "Fewer and slower conflicts."],
]);
TQ("transpo", "Highway capacity & level of service", [
  ["Level of service A means", "free flow", "breakdown", "stop-and-go", "near capacity", "A best, F worst."],
  ["LOS F means", "forced or breakdown flow", "free flow", "stable flow", "ideal", "Demand exceeds capacity."],
  ["Peak hour factor", "PHF = V/(4 × V15)", "PHF = V15/V", "PHF = 4V", "PHF = V/24", "V15 = peak 15-min volume."],
  ["Hourly volume 1200, peak 15-min 360. PHF", "0.83", "1.2", "0.30", "0.75", "1200/1440."],
  ["Basic freeway LOS is based on", "density (pc/mi/ln)", "delay", "speed only", "volume only", "HCM criterion."],
]);
TQ("transpo", "Road safety audit", [
  ["A road safety audit is", "a formal check of a road design for crash risk by an independent team", "a pavement test", "a traffic count", "a cost estimate", "Done at design and after opening."],
  ["Audit stages include", "feasibility, design, pre-opening and existing roads", "only after accidents", "only construction", "only maintenance", "Earlier is cheaper."],
  ["Auditors should be", "independent of the design team", "the designers themselves", "contractors", "police only", "Fresh eyes."],
  ["A common audit finding on rural roads", "unprotected roadside hazards", "too many lanes", "excess drainage", "wide shoulders", "Trees, poles, drop-offs."],
  ["The audit report lists", "safety concerns and recommendations", "only costs", "only traffic counts", "design speed only", "Designer responds to each."],
]);

TQ("hydro", "Hydrologic cycle", [
  ["The driving energy of the hydrologic cycle is", "the sun", "gravity alone", "wind", "the moon", "Evaporation needs solar energy."],
  ["Water budget equation", "P − R − ET − G = ΔS", "P = R", "P + R = ET", "ΔS = P", "Inputs − outputs = storage change."],
  ["Transpiration is water lost from", "plants", "lakes", "soil only", "oceans", "Through leaves."],
  ["Runoff that reaches a stream quickly over land is", "surface (overland) runoff", "baseflow", "interflow only", "groundwater", "Baseflow comes from groundwater."],
  ["Condensation forms", "clouds", "rivers", "aquifers", "ice only", "Vapour cools to droplets."],
]);
TQ("hydro", "Precipitation analysis", [
  ["Arithmetic mean rainfall works best for", "flat areas with evenly spread gauges", "mountains", "few gauges", "coastal areas only", "Simplest method."],
  ["Double-mass curve checks", "consistency of a rain gauge record", "intensity", "runoff", "evaporation", "Break in slope = change at the gauge."],
  ["Missing rainfall by the normal ratio method", "Px = (Nx/n)Σ(Pi/Ni)", "Px = ΣPi", "Px = average only", "Px = Nx", "When normals differ by > 10%."],
  ["IDF curves relate", "intensity, duration and frequency", "infiltration, discharge, flow", "inflow, depth, flood", "index, demand, flow", "Used for design storms."],
  ["Return period T and probability p", "T = 1/p", "T = p", "T = 1 − p", "T = p²", "Chance in any year."],
]);
TQ("hydro", "Evaporation & infiltration", [
  ["Pan coefficient converts pan evaporation to", "lake evaporation (about 0.7)", "rainfall", "runoff", "infiltration", "Class A pan."],
  ["Horton's infiltration equation", "f = fc + (f₀ − fc)e^{−kt}", "f = kt", "f = f₀t", "f = constant", "Decays to fc."],
  ["φ-index is", "the average rainfall rate above which all rain becomes runoff", "the peak runoff", "the evaporation rate", "the soil porosity", "Loss rate index."],
  ["Infiltration capacity decreases with", "time during a storm", "dry soil", "vegetation", "sandy soil", "Soil fills up."],
  ["Evapotranspiration combines", "evaporation and plant transpiration", "rain and runoff", "infiltration and seepage", "snow and ice", "ET."],
]);
TQ("hydro", "Runoff & hydrographs", [
  ["A unit hydrograph has a runoff depth of", "1 unit (e.g. 1 cm) over the catchment", "the total rainfall", "zero", "1 m³/s", "Effective rainfall of unit depth."],
  ["Baseflow comes from", "groundwater", "direct rainfall", "overland flow", "evaporation", "Separated from direct runoff."],
  ["Time of concentration is", "travel time from the farthest point to the outlet", "storm duration", "time to peak rainfall", "hydrograph base", "Used in the rational method."],
  ["The S-curve method changes", "unit hydrograph duration", "catchment area", "rainfall depth", "baseflow", "Lag and subtract."],
  ["Direct runoff volume equals", "area under the direct runoff hydrograph", "peak flow", "rainfall depth only", "baseflow", "Integrate Q over time."],
]);
TQ("hydro", "Rational method", [
  ["Rational formula (SI)", "Q = 0.278 CiA", "Q = CiA", "Q = 2.78CiA", "Q = CIA/360", "i in mm/h, A in km², Q in m³/s."],
  ["C = 0.5, i = 60 mm/h, A = 2 km². Q", "16.7 m³/s", "60 m³/s", "1.67 m³/s", "33.4 m³/s", "0.278(0.5)(60)(2)."],
  ["The rational method suits", "small catchments", "large river basins", "snowmelt", "groundwater", "Usually below ~1–2.5 km²."],
  ["Rainfall intensity for design uses duration equal to", "time of concentration", "1 day", "the return period", "1 hour always", "Whole area contributes."],
  ["Runoff coefficient C is highest for", "paved surfaces", "forest", "lawns", "sand", "C ≈ 0.7–0.95."],
]);
TQ("hydro", "Groundwater & wells", [
  ["Thiem equation for a confined aquifer", "Q = 2πKb(h₂ − h₁)/ln(r₂/r₁)", "Q = πK(h₂² − h₁²)/ln(r₂/r₁)", "Q = KiA", "Q = Kb", "b = aquifer thickness."],
  ["Unconfined aquifer well equation", "Q = πK(h₂² − h₁²)/ln(r₂/r₁)", "Q = 2πKb Δh/ln", "Q = KA", "Q = 0.278CiA", "Dupuit assumptions."],
  ["Transmissivity", "T = Kb", "T = K/b", "T = b/K", "T = KS", "m²/s."],
  ["Specific yield is", "water drained by gravity per unit volume", "total porosity", "permeability", "storage coefficient of confined aquifers", "Unconfined storage."],
  ["A cone of depression forms", "around a pumping well", "under a dam", "in a river", "on a hill", "Drawdown."],
]);
TQ("hydro", "Reservoirs", [
  ["Reservoir capacity is often sized by the", "mass curve (Rippl) method", "rational method", "Manning's equation", "Thiem equation", "Cumulative inflow vs demand."],
  ["Dead storage is", "below the lowest outlet", "above the spillway", "flood storage", "live storage", "For sediment."],
  ["Trap efficiency relates to the ratio of", "capacity to inflow", "depth to width", "area to volume", "outflow to rainfall", "Brune's curve."],
  ["Flood control storage lies", "between normal pool and maximum pool", "below dead storage", "in the river", "underground", "Surcharge."],
  ["Firm yield is", "the flow the reservoir can supply in the driest period", "the maximum flood", "the average inflow", "evaporation", "Dependable supply."],
]);
TQ("hydro", "Water demand", [
  ["Per capita demand in PH urban design is about", "150–250 L/person/day", "10 L/day", "1000 L/day", "5000 L/day", "Varies by utility."],
  ["Maximum day demand is about ___ average day", "1.3–1.5 times", "3 times", "equal to", "0.5 times", "Peaking factor."],
  ["Peak hour demand is about ___ average day", "2–3 times", "1.1 times", "10 times", "0.8 times", "Higher peak factor."],
  ["Population forecast by geometric growth", "P = P₀(1 + r)ⁿ", "P = P₀ + nr", "P = P₀/r", "P = rn", "Compound growth."],
  ["Fire demand is added to", "maximum day demand", "minimum demand", "night flow", "nothing", "Design of mains and storage."],
]);
TQ("hydro", "Flood frequency analysis (Gumbel)", [
  ["Gumbel's equation", "xT = x̄ + K σ", "xT = x̄/K", "xT = Kσ only", "xT = x̄ − σ", "K = frequency factor."],
  ["A 100-year flood has an annual probability of", "1%", "10%", "0.1%", "100%", "p = 1/T."],
  ["Risk of at least one T-year flood in n years", "1 − (1 − 1/T)ⁿ", "n/T", "1/T", "(1/T)ⁿ", "Design risk."],
  ["Risk of a 50-year flood within 10 years", "18.3%", "20%", "2%", "50%", "1 − 0.98¹⁰."],
  ["Gumbel distribution is a type of", "extreme value distribution", "normal distribution", "uniform distribution", "Poisson distribution", "EV Type I."],
]);
TQ("hydro", "Flood routing (Muskingum)", [
  ["Muskingum storage", "S = K[xI + (1 − x)O]", "S = KI", "S = O/K", "S = I − O", "Prism + wedge storage."],
  ["Muskingum routing equation", "O₂ = C₀I₂ + C₁I₁ + C₂O₁", "O₂ = I₂", "O₂ = KI", "O₂ = I₁ + I₂", "C₀ + C₁ + C₂ = 1."],
  ["x in Muskingum is usually between", "0 and 0.3 for rivers", "1 and 2", "0.5 and 1", "−1 and 0", "Weighting factor."],
  ["Routing through a reservoir ___ the peak", "reduces and delays", "increases", "does not change", "advances", "Attenuation."],
  ["Level pool routing uses", "the storage-indication (modified Puls) method", "Muskingum", "the rational method", "Gumbel", "Reservoir routing."],
]);
TQ("hydro", "Thiessen polygon & isohyetal methods", [
  ["Thiessen method weights each gauge by", "its polygon area", "its elevation", "its rainfall only", "equally", "Perpendicular bisectors."],
  ["The isohyetal method uses", "lines of equal rainfall", "lines of equal elevation", "stream lines", "polygons", "Most accurate with good data."],
  ["Gauges with 20, 30, 50 mm over areas 2, 3, 5 km². Mean rainfall", "38 mm", "33.3 mm", "40 mm", "35 mm", "(20×2 + 30×3 + 50×5)/10 = 380/10."],
  ["The Thiessen method does not account for", "orographic (terrain) effects", "gauge locations", "area", "rainfall depth", "Only geometry."],
  ["Isohyetal mean rainfall", "Σ(area between isohyets × average depth)/total area", "average of all gauges", "max depth", "Thiessen weights", "Area-weighted."],
]);

TQ("construction", "Concrete & aggregates", [
  ["Class A concrete mix (1:2:4) per m³ uses about", "9 bags cement", "6 bags", "12 bags", "4 bags", "Common PH estimate."],
  ["Slump test measures", "workability", "strength", "air content", "setting time", "Consistency of fresh concrete."],
  ["Concrete reaches its specified strength at", "28 days", "7 days", "3 days", "1 year", "Standard design age."],
  ["Water-cement ratio mainly controls", "strength and durability", "colour", "slump only", "aggregate size", "Abrams' law."],
  ["Fineness modulus is a property of", "aggregates", "cement", "water", "steel", "Sum of cumulative % retained / 100."],
]);
TQ("construction", "Masonry (CHB)", [
  ["Number of 10 × 20 × 40 cm CHB per m² of wall", "12.5", "10", "15", "25", "1/(0.2 × 0.4)."],
  ["Common CHB thickness for exterior walls", "150 mm", "50 mm", "300 mm", "100 mm always", "Interior often 100 mm."],
  ["A 3 m × 4 m wall of 10 × 20 × 40 cm CHB needs about", "150 blocks", "120 blocks", "300 blocks", "75 blocks", "12 m² × 12.5 per m²."],
  ["Vertical bars in CHB walls are commonly spaced at", "0.6–0.8 m", "2 m", "0.1 m", "5 m", "Every 3rd or 2nd hole."],
  ["CHB means", "concrete hollow block", "cement hard brick", "clay hollow brick", "concrete high-strength block", "Standard PH wall unit."],
]);
TQ("construction", "Reinforcing steel", [
  ["Weight of a bar per metre", "d²/162 kg/m (d in mm)", "d/162", "d²/100", "πd²", "Approximation of 7850 kg/m³."],
  ["Weight of a 16 mm bar per metre", "1.58 kg/m", "2.47 kg/m", "0.89 kg/m", "3.85 kg/m", "256/162."],
  ["Standard length of rebars in the PH", "6, 7.5, 9, 10.5, 12 m", "3 m only", "20 m", "1 m", "Commercial lengths."],
  ["Lap splice length is specified in", "multiples of bar diameter", "metres only", "kg", "inches only", "e.g. 40d–60d."],
  ["Tie wire (G.I. #16) per tonne of rebar is about", "15–20 kg", "200 kg", "1 kg", "100 kg", "Rule of thumb."],
]);
TQ("construction", "Quantity estimating", [
  ["Concrete volume of a 0.3 × 0.5 × 6 m beam", "0.9 m³", "9 m³", "0.09 m³", "1.8 m³", "0.3 × 0.5 × 6."],
  ["A bill of quantities lists", "items, quantities, units and rates", "only drawings", "only contracts", "soil tests", "Basis of pricing."],
  ["Formwork is usually measured in", "m² of contact area", "m³", "kg", "pieces", "Surface in contact with concrete."],
  ["Wastage allowance for rebar is commonly", "5–10%", "50%", "0%", "25%", "Cutting and laps."],
  ["Plastering is measured in", "m²", "m³", "kg", "linear m", "Wall area."],
]);
TQ("construction", "Project scheduling (CPM/PERT)", [
  ["The critical path is", "the longest path through the network", "the shortest path", "the cheapest path", "any path", "It sets the project duration."],
  ["Total float", "LS − ES", "ES − LS", "EF − ES", "LF + ES", "Zero on the critical path."],
  ["PERT expected time", "te = (a + 4m + b)/6", "te = (a + b)/2", "te = m", "te = (a + m + b)/3", "Beta distribution."],
  ["a = 2, m = 4, b = 12 days. te =", "5 days", "6 days", "4 days", "8 days", "(2 + 16 + 12)/6."],
  ["PERT variance of an activity", "((b − a)/6)²", "(b − a)/6", "b − a", "(a + b)/2", "Sum along the critical path."],
]);
TQ("construction", "Engineering economy", [
  ["Future worth of ₱10,000 at 10% for 2 years (compound)", "₱12,100", "₱12,000", "₱11,000", "₱12,500", "10,000(1.1)²."],
  ["Simple interest on ₱5,000 at 8% for 3 years", "₱1,200", "₱1,298.56", "₱400", "₱1,500", "Pin = 5000(0.08)(3)."],
  ["Straight-line depreciation per year", "(FC − SV)/n", "FC/n", "SV/n", "(FC + SV)/n", "Equal yearly amount."],
  ["Benefit-cost ratio greater than 1 means", "the project is worth doing", "losses", "break-even", "reject", "B/C > 1."],
  ["Effective annual rate of 12% compounded monthly", "12.68%", "12%", "12.36%", "13%", "(1.01)¹² − 1."],
]);
TQ("construction", "Contracts & specifications", [
  ["RA 9184 governs", "government procurement in the PH", "the building code", "labour", "environment", "Government Procurement Reform Act."],
  ["Specifications describe", "quality of materials and workmanship", "only the price", "only the schedule", "the owner's name", "Written part of contract documents."],
  ["A lump-sum contract pays", "a fixed price for the whole work", "per unit quantity", "cost plus fee", "per day", "Risk on the contractor."],
  ["A unit-price contract pays", "for measured quantities at agreed rates", "a fixed total", "only materials", "nothing upfront", "Common in civil works."],
  ["Variation orders are", "approved changes to the contract work", "penalties", "bid bonds", "permits", "Change in scope or quantity."],
]);
TQ("construction", "Construction safety", [
  ["Fall protection is required for work at height above about", "1.8 m (6 ft)", "10 m", "0.3 m", "50 m", "Guardrails, harnesses."],
  ["PPE stands for", "personal protective equipment", "public project expense", "post-pour evaluation", "pre-planned excavation", "Hard hat, boots, gloves…"],
  ["Excavations deeper than about ___ need shoring or sloping", "1.5 m", "0.3 m", "10 m", "5 m", "Cave-in protection."],
  ["Toolbox meetings are", "short daily safety briefings", "budget meetings", "design reviews", "bid openings", "Before work starts."],
  ["The most common cause of construction deaths", "falls from height", "noise", "dust", "paperwork", "Fatal four: falls, struck-by, electrocution, caught-in."],
]);
TQ("construction", "Value engineering", [
  ["Value engineering aims to", "reach required function at the lowest life-cycle cost", "cut quality", "add features", "delay work", "Function analysis."],
  ["Value =", "function / cost", "cost / function", "cost × function", "price", "Higher is better."],
  ["Value engineering is most effective", "early in design", "after completion", "during demolition", "never", "Changes cost less early."],
  ["The VE job plan starts with", "information gathering", "implementation", "bidding", "audit", "Then function analysis, creativity, evaluation…"],
  ["A VE proposal must keep", "required performance and safety", "the highest cost", "every original detail", "the same supplier", "Function is kept."],
]);
TQ("construction", "Construction safety & health (RA 11058, DOLE D.O. 13)", [
  ["RA 11058 is the", "Occupational Safety and Health Standards law", "Building Code", "Procurement law", "Clean Air Act", "Strengthens OSH compliance."],
  ["DOLE D.O. 13 covers", "safety and health in the construction industry", "minimum wage", "tax", "permits", "Construction Safety and Health Program."],
  ["A construction project must have a", "Construction Safety and Health Program (CSHP)", "marketing plan", "loan", "design award", "Submitted for approval."],
  ["A safety officer's role includes", "monitoring hazards and enforcing safety rules", "designing beams", "paying wages", "selling materials", "Required by law."],
  ["Under RA 11058, workers have the right to", "refuse unsafe work", "skip PPE", "remove guards", "work without training", "Right to refuse imminent danger."],
]);
TQ("construction", "Quality assurance & quality control", [
  ["Quality control is", "inspection and testing of the work", "planning only", "marketing", "payroll", "QC checks the product."],
  ["Quality assurance is", "the system that makes sure quality is planned and met", "only testing", "only inspection", "cost cutting", "QA manages the process."],
  ["Concrete cylinders for compressive tests are commonly", "150 × 300 mm", "50 × 50 mm", "300 × 600 mm", "100 × 100 mm cubes only", "Standard size."],
  ["Acceptance of concrete strength (ACI): average of 3 tests ≥", "f'c", "0.5f'c", "2f'c", "f'c − 10 MPa", "And no test below f'c − 3.5 MPa."],
  ["A non-conformance report is issued when", "work does not meet specifications", "work is ahead of schedule", "payment is due", "design changes", "Corrective action follows."],
]);
