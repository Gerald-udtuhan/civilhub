// CivilHub — topic quiz questions for the Surveying, Highway and Transportation update (data8.js).
// Each row: [question, correct, wrong1, wrong2, wrong3, explanation].

// ---------- Surveying ----------
TQ("surveying", "Theodolite & angle measurement (repetition, deflection angles)", [
  ["An angle is repeated 6 times. Initial reading 0°00′00″, final reading 15°06′00″ after passing 360° once. The mean angle is", "62°31′00″", "2°31′00″", "60°00′00″", "65°06′00″", "(15°06′ + 360°)/6 = 375°06′/6."],
  ["The main purpose of the repetition method is to", "reduce reading and pointing errors", "measure distances", "find elevations", "remove the need for a backsight", "Errors are spread over n repetitions."],
  ["Using a 20-m arc with D = 4°, the deflection angle for a 10-m chord from the PC is", "1°00′", "2°00′", "0°30′", "4°00′", "δ = sD/40 = 10(4)/40."],
  ["Deflection angles for laying out a curve are measured from the", "tangent line at the PC", "long chord", "radius line", "external distance", "Each chord's deflection is half its central angle."],
  ["Reversing (plunging) the telescope and averaging face-left and face-right readings eliminates", "most instrumental errors such as collimation", "random errors", "tape errors", "curvature of the earth", "Double centering."],
]);
TQ("surveying", "Profile leveling & cross-sections", [
  ["In profile leveling, an intermediate sight on a ground point is called a", "ground rod (intermediate foresight)", "backsight", "turning point", "benchmark", "It does not carry the line forward."],
  ["HI = 105.20 m and the rod reading on a ground point is 2.75 m. The elevation is", "102.45 m", "107.95 m", "105.20 m", "2.75 m", "Elev = HI − FS."],
  ["Cross-sections are taken", "at right angles to the centerline", "along the centerline only", "at random", "parallel to the centerline", "They show the ground across the route."],
  ["A three-level section has c = 2 m, b = 10 m, dL = 8 m, dR = 9 m, hL = 1.5 m, hR = 2.5 m. Its area is", "27 m²", "34 m²", "17 m²", "20 m²", "(2/2)(8 + 9) + (10/4)(1.5 + 2.5) = 17 + 10."],
  ["Profile leveling results are plotted with the vertical scale", "exaggerated (larger than the horizontal)", "equal to the horizontal", "smaller than the horizontal", "logarithmic", "So small rises are visible."],
]);
TQ("surveying", "Trigonometric leveling", [
  ["A vertical angle of 10° is read to a target 200 m away horizontally (h.i. = target height). The difference in elevation is about", "35.27 m", "34.73 m", "200 m", "17.36 m", "200 tan 10°."],
  ["Slope distance 150 m at a vertical angle of 30°. The vertical distance is", "75 m", "129.9 m", "86.6 m", "150 m", "150 sin 30°."],
  ["For a 2-km sight, the combined curvature-and-refraction correction is about", "0.27 m", "0.0675 m", "0.135 m", "2.7 m", "0.0675(2²)."],
  ["The curvature-and-refraction correction is added because the earth's curvature makes the target appear", "lower than it is", "higher than it is", "farther than it is", "closer than it is", "Curvature drops the line of sight relative to level."],
  ["Reciprocal vertical angles observed from both ends of a line cancel", "curvature and refraction", "random errors", "instrument height", "slope distance errors", "Same principle as reciprocal leveling."],
]);
TQ("surveying", "Route surveying & stationing", [
  ["Sta. 3+120.50 means a distance from the start of", "3,120.50 m", "312.05 m", "3.1205 m", "31,205 m", "3 km + 120.50 m."],
  ["The PI is at Sta. 5+200 and the tangent distance is 120 m. The PC is at", "Sta. 5+080", "Sta. 5+320", "Sta. 5+200", "Sta. 4+880", "PC = PI − T."],
  ["The station of the PT is found from", "PC station + length of curve", "PI station + T", "PC station + 2T", "PI station + L", "Stations follow the curve, not the tangents."],
  ["The reconnaissance survey in route location is meant to", "study possible corridors and pick the best", "set final stakes", "compute earthwork", "pave the road", "First stage before preliminary survey."],
  ["Full stations in Philippine route surveys are usually every", "20 m", "100 ft", "1 km", "5 m", "Stakes at 20-m intervals (closer on curves)."],
]);
TQ("surveying", "Construction & layout surveying (slope stakes)", [
  ["Roadbed width 12 m, cut slope 1.5:1, cut height at the edge 4 m. Slope stake distance from centerline:", "12 m", "6 m", "10 m", "18 m", "b/2 + sh = 6 + 1.5(4)."],
  ["Slope stakes mark", "where the cut or fill slope meets the ground", "the centerline", "the benchmark", "the PI", "Limits of earthwork."],
  ["Batter boards are used to", "transfer lines and grades for foundations", "measure angles", "store equipment", "mark property corners", "Set outside the excavation."],
  ["A grade stake marked C 1.25 means", "cut 1.25 m to reach grade", "fill 1.25 m", "curve no. 1.25", "chainage 1.25 km", "C = cut, F = fill."],
  ["Offset stakes are placed away from the work so that they", "are not destroyed by construction", "are easier to read", "mark the centerline exactly", "replace benchmarks", "References for re-setting points."],
]);
TQ("surveying", "Compass surveying & magnetic declination", [
  ["Magnetic azimuth 120°, declination 2° E. The true azimuth is", "122°", "118°", "120°", "240°", "Add east declination."],
  ["Magnetic bearing N 30° E, declination 3° W. The true bearing is", "N 27° E", "N 33° E", "N 30° W", "S 27° W", "West declination subtracts from a NE azimuth."],
  ["Local attraction is detected when", "the forward and back bearings of a line differ by other than 180°", "the declination is east", "the needle points north", "the traverse closes", "Iron or currents near a station."],
  ["Lines joining points of equal magnetic declination are called", "isogonic lines", "agonic lines", "isoclinal lines", "contours", "Agonic = zero declination."],
  ["Declination changes slowly over the years; this is called", "secular variation", "daily variation", "local attraction", "dip", "Long-term change."],
]);
TQ("surveying", "Weighted observations & error propagation", [
  ["Angle readings 40°20′ (weight 1) and 40°23′ (weight 2). The weighted mean is", "40°22′", "40°21′30″", "40°21′", "40°23′", "(20 + 2·23)/3 = 22′."],
  ["In leveling, the weight of a line is", "inversely proportional to its length", "proportional to its length", "equal for all lines", "proportional to the square of its length", "Longer routes collect more error."],
  ["Three distances each have a probable error of ±0.03 m. The probable error of their sum is", "±0.052 m", "±0.09 m", "±0.03 m", "±0.01 m", "0.03√3."],
  ["Weights are inversely proportional to", "the square of the probable error", "the probable error", "the number of readings squared", "the measured value", "w ∝ 1/E²."],
  ["The probable error of the mean decreases with more observations in proportion to", "1/√n", "1/n", "n", "√n", "E_m = E/√n."],
]);
TQ("surveying", "Plane table & topographic surveying (contours)", [
  ["Contours that are spaced far apart show", "gentle slopes", "steep slopes", "a cliff", "a ridge line", "Spacing is inversely related to slope."],
  ["Points A (elev 98 m) and B (elev 104 m) are 60 m apart. The 100-m contour crosses AB from A at", "20 m", "30 m", "40 m", "10 m", "(100 − 98)/(104 − 98) × 60."],
  ["At a valley, contours form V shapes pointing", "upstream", "downstream", "north", "toward the ridge", "Classic contour rule."],
  ["Plane table surveying plots the map", "directly in the field", "in the office from notes", "from photographs only", "with GPS only", "Simultaneous observation and plotting."],
  ["The vertical distance between consecutive contour lines is the", "contour interval", "horizontal equivalent", "scale", "gradient", "Constant on one map."],
]);
TQ("surveying", "Borrow-pit volumes (unit-area method)", [
  ["In the unit-area method, a corner shared by four squares is multiplied by", "4", "1", "2", "3", "Count how many squares use the height."],
  ["A single 10 m × 10 m square has corner cuts 1.0, 1.4, 1.2 and 1.6 m. Its volume is", "130 m³", "520 m³", "52 m³", "13 m³", "(100/4)(5.2)."],
  ["The unit-area method assumes each square is a", "prism with a plane top", "cone", "sphere", "pyramid", "Average of four corners."],
  ["Borrow pits supply", "fill material taken from outside the roadway", "water", "rock for concrete only", "drainage", "Make up for a shortage of fill."],
  ["Using smaller grid squares in a borrow pit makes the volume", "more accurate", "less accurate", "always larger", "always smaller", "Better fit of the ground surface."],
]);

// ---------- Highway Engineering ----------
TQ("transpo", "Design speed, design vehicle & cross-section elements", [
  ["Design speed is used to set", "the geometric features of a road (curves, sight distance)", "the toll fee", "the pavement color", "the number of signs only", "It controls geometric design."],
  ["A typical travel lane width on major highways is about", "3.35–3.65 m", "2.0 m", "5.0 m", "1.5 m", "Common standard lane widths."],
  ["The crown (camber) of a paved road is mainly provided for", "surface drainage", "beauty", "sight distance", "superelevation", "Rainwater flows to the edges."],
  ["The design vehicle mainly controls", "turning radii and lane widths at intersections", "pavement color", "speed limits", "lighting", "Largest vehicle expected to use the road."],
  ["The right-of-way is", "the full strip of land reserved for the road", "the paved lane only", "the shoulder only", "the median only", "Includes future widening."],
]);
TQ("transpo", "Passing sight distance", [
  ["Passing sight distance is needed mainly on", "two-lane, two-way highways", "one-way streets", "divided expressways only", "parking lots", "Passing uses the opposing lane."],
  ["In PSD, d4 (distance covered by the opposing car) is about", "2/3 of d2", "d2", "half of d1", "d3", "AASHTO assumption."],
  ["Compared with stopping sight distance, passing sight distance is", "much longer", "shorter", "the same", "zero on curves", "Passing needs far more road."],
  ["If d1 = 80 m, d2 = 250 m, d3 = 60 m and d4 = (2/3)d2, the PSD is", "556.7 m", "390 m", "640 m", "473.3 m", "80 + 250 + 60 + 166.7."],
  ["Where PSD is not available, the road is marked with", "a no-passing (solid) line", "a broken white line", "no marking", "a zebra crossing", "Solid yellow/white line."],
]);
TQ("transpo", "Sight distance on horizontal curves", [
  ["R = 200 m, S = 120 m (S < L). The middle ordinate clearance M is about", "8.93 m", "4.5 m", "12.0 m", "17.9 m", "200[1 − cos(28.65·120/200)] = 200(1 − cos 17.19°)."],
  ["An obstruction on the inside of a curve should be placed", "outside the distance M from the inner lane center", "on the centerline", "inside M", "on the outer edge", "Keeps the sight line clear."],
  ["For the same sight distance, a sharper curve (smaller R) needs", "a larger clearance M", "a smaller M", "no clearance", "the same M", "M grows as R drops."],
  ["Sight distance on curves is measured along the", "center of the inside lane", "outer edge", "road centerline only", "shoulder", "Driver's path."],
  ["The angle 28.65 S/R in the formula is in", "degrees", "radians", "grads", "percent", "28.65 = 90/π."],
]);
TQ("transpo", "Sag curves (headlight & comfort criteria)", [
  ["Sag vertical curves are usually governed by", "headlight sight distance", "passing sight distance", "drainage only", "superelevation", "Night driving."],
  ["A = 5%, V = 80 kph. The minimum sag length for comfort is about", "81 m", "40 m", "162 m", "395 m", "5(80²)/395."],
  ["A = 4%, S = 100 m (S < L). Headlight sag curve length:", "85.1 m", "60.8 m", "100 m", "200 m", "4(100²)/(120 + 350) = 40000/470."],
  ["The comfort criterion limits", "centripetal (vertical) acceleration", "braking distance", "lane width", "grade length", "About 0.3 m/s²."],
  ["A sag curve needs special attention to", "drainage at the low point", "passing sight distance", "crown", "wind", "Water collects at the bottom."],
]);
TQ("transpo", "Curve widening & transition curves", [
  ["Two-lane road, wheelbase 6 m, R = 150 m, V = 60 kph. Total widening is about", "0.76 m", "0.24 m", "0.52 m", "1.20 m", "2(36)/300 + 60/(9.5√150) = 0.24 + 0.52."],
  ["Mechanical widening is needed because", "rear wheels track inside the front wheels on a curve", "drivers drive faster", "the road is wet", "of superelevation", "Off-tracking."],
  ["Psychological widening accounts for", "drivers keeping away from the pavement edge on curves", "rear-wheel tracking", "drainage", "lighting", "Driver behavior."],
  ["A transition (spiral) curve lets", "curvature and superelevation change gradually", "the road get narrower", "the speed drop to zero", "vertical curves be skipped", "Radius goes from ∞ to R."],
  ["Widening is usually added on the", "inside of the curve", "outside of the curve", "centerline only", "shoulder only", "Where the off-tracking happens."],
]);
TQ("transpo", "Highway route location & alignment", [
  ["The stages of route location in order are", "reconnaissance, preliminary survey, final location", "final location, reconnaissance, preliminary", "design, paving, survey", "preliminary, design, reconnaissance", "From broad to detailed."],
  ["A good highway alignment should be", "short, easy, safe and economical", "as curvy as possible", "steep to save cost", "along floodplains always", "Basic requirements."],
  ["Long tangents followed by sharp curves should be avoided because", "drivers arrive at the curve too fast", "they cost more paint", "they need more lanes", "they improve drainage", "Consistency of alignment."],
  ["Combining a sharp horizontal curve at the top of a crest vertical curve is undesirable because", "drivers cannot see the curve in time", "it improves drainage", "it saves earthwork", "it shortens the road", "Coordinate horizontal and vertical alignment."],
  ["The ruling gradient is the", "maximum grade used in normal design", "minimum grade for drainage", "grade at curves only", "grade of railways", "Governs alignment on hilly terrain."],
]);
TQ("transpo", "Earthwork shrinkage, swell & road quantities", [
  ["Bank volume 1,000 m³ with 25% swell becomes a loose volume of", "1,250 m³", "800 m³", "750 m³", "1,025 m³", "1000(1.25)."],
  ["Bank volume 1,000 m³ with 10% shrinkage gives a compacted volume of", "900 m³", "1,100 m³", "1,000 m³", "910 m³", "1000(0.90)."],
  ["Trucks haul earth in the", "loose state", "bank state", "compacted state", "frozen state", "Hauling volume is loose volume."],
  ["Before balancing cut and fill, the volumes should be", "converted to the same state", "added as they are", "doubled", "ignored", "Apples to apples."],
  ["When cut exceeds fill after shrinkage, the extra material is", "waste (spoil)", "borrow", "subgrade", "aggregate", "Hauled away."],
]);

// ---------- Transportation Engineering ----------
TQ("transpo", "Signal timing & phasing (Webster)", [
  ["Lost time L = 12 s and Y = 0.60. Webster's optimum cycle is", "57.5 s", "45 s", "30 s", "90 s", "(1.5·12 + 5)/(1 − 0.6) = 23/0.4."],
  ["If Y = Σy reaches 1.0, the intersection", "cannot handle the demand", "works best", "needs a shorter cycle", "needs no signal", "Webster's formula blows up."],
  ["Effective green for a phase with y = 0.30, Y = 0.60, Co = 60 s, L = 10 s:", "25 s", "30 s", "50 s", "20 s", "(0.30/0.60)(60 − 10)."],
  ["The flow ratio y for a phase is", "volume ÷ saturation flow of the critical lane group", "saturation ÷ volume", "speed ÷ density", "green ÷ cycle", "q/s."],
  ["Adding more phases to a signal usually", "increases total lost time", "reduces lost time", "has no effect", "removes all delay", "Each phase change wastes time."],
]);
TQ("transpo", "Queuing models (M/M/1, D/D/1)", [
  ["Arrivals 300 veh/h, a toll booth serves 400 veh/h (M/M/1). Average vehicles in the system:", "3", "0.75", "2.25", "4", "ρ = 0.75; ρ/(1 − ρ)."],
  ["For the same booth, average time in the system is", "36 s", "27 s", "9 s", "60 s", "1/(400 − 300) h = 0.01 h."],
  ["Average number waiting in the queue (same booth):", "2.25", "3", "0.75", "1.5", "ρ²/(1 − ρ) = 0.5625/0.25."],
  ["In a D/D/1 queue, arrivals and service are", "deterministic (uniform)", "random (Poisson)", "always zero", "exponential only", "D = deterministic."],
  ["M/M/1 means", "Poisson arrivals, exponential service, one server", "many servers", "deterministic arrivals", "multiple queues", "Kendall notation."],
]);
TQ("transpo", "Shock waves in traffic", [
  ["Upstream: q1 = 1,500 veh/h, k1 = 30 veh/km. Downstream jam: q2 = 0, k2 = 150 veh/km. Shock wave speed:", "−12.5 kph", "12.5 kph", "−10 kph", "50 kph", "(0 − 1500)/(150 − 30)."],
  ["A negative shock wave speed means the wave moves", "upstream (against traffic)", "downstream", "sideways", "not at all", "Back toward oncoming cars."],
  ["When a signal turns red, a shock wave forms between", "arriving traffic and stopped (jam) traffic", "two green phases", "parked cars", "pedestrians", "Queue grows backward."],
  ["The shock wave speed equals the slope of the line joining two states on the", "flow–density diagram", "speed–time graph", "mass diagram", "hydrograph", "Δq/Δk."],
  ["A stationary shock wave occurs when", "q1 = q2 for different densities", "k1 = k2", "speed is zero everywhere", "flow is maximum", "Δq = 0."],
]);
TQ("transpo", "Spot speed studies & speed statistics", [
  ["Speed limits are commonly set near the", "85th-percentile speed", "mean speed", "15th-percentile speed", "maximum speed", "Most drivers drive at or below it."],
  ["Spot speeds 40, 50 and 60 kph. The space mean speed is", "48.6 kph", "50 kph", "52 kph", "45 kph", "3/(1/40 + 1/50 + 1/60)."],
  ["The time mean speed of the same three readings is", "50 kph", "48.6 kph", "60 kph", "40 kph", "Arithmetic mean."],
  ["σ = 8 kph, K = 1.96 (95%), allowed error E = 1.5 kph. Required sample size:", "110", "55", "11", "209", "(1.96·8/1.5)² ≈ 109.3, round up."],
  ["Spot speeds are commonly measured with", "radar guns or timed short distances", "levels", "planimeters", "theodolites", "Speed at one point."],
]);
TQ("transpo", "Parking accumulation, turnover & design", [
  ["A lot with 50 stalls served 150 vehicles in a day. The parking turnover is", "3", "0.33", "150", "50", "150/50."],
  ["Maximum accumulation 40 vehicles in a 50-stall lot. The parking index is", "80%", "40%", "125%", "50%", "40/50 × 100."],
  ["Parking accumulation is the", "number of vehicles parked at a given time", "total vehicles in a day", "stall size", "average duration", "Snapshot count."],
  ["Angle parking at 90° gives", "the most stalls per curb length", "the fewest stalls", "the easiest exit", "no aisle needed", "Needs the widest aisle."],
  ["The license-plate (in-out) survey gives", "parking duration", "pavement strength", "trip distribution", "signal timing", "Times each vehicle in and out."],
]);
TQ("transpo", "Mass transit capacity & fleet size", [
  ["Headway 5 minutes, each bus carries 60 passengers. Line capacity:", "720 passengers/h", "300 passengers/h", "60 passengers/h", "12 passengers/h", "(60/5) × 60."],
  ["Round trip 70 min, headway 6 min. Buses needed:", "12", "11", "70", "6", "70/6 = 11.7, round up."],
  ["Frequency is the", "number of trips per hour", "time between trips", "speed of the bus", "length of the route", "f = 60/h."],
  ["Bus rapid transit (BRT) mainly gains speed through", "dedicated lanes and level boarding", "more stops", "smaller buses", "mixed traffic", "Separation from cars."],
  ["The load factor of a transit vehicle is", "passengers carried ÷ capacity", "capacity ÷ passengers", "speed ÷ headway", "stops ÷ km", "Measures crowding."],
]);
TQ("transpo", "Pedestrian crossings & walking time", [
  ["Crosswalk 15 m, walking speed 1.2 m/s, 10 pedestrians per interval (HCM). Minimum pedestrian green:", "18.4 s", "12.5 s", "15.7 s", "21.4 s", "3.2 + 15/1.2 + 0.27(10)."],
  ["The design walking speed commonly used for signal timing is about", "1.0–1.2 m/s", "3 m/s", "0.3 m/s", "5 m/s", "Slower for elderly areas."],
  ["A pedestrian refuge island helps by", "letting people cross one direction at a time", "increasing vehicle speed", "removing crosswalks", "adding lanes", "Shorter crossings."],
  ["Pedestrian level of service is mainly based on", "space per pedestrian and flow rate", "vehicle speed", "pavement thickness", "signal color", "HCM walkway criteria."],
  ["A mid-block crossing should have", "clear sight lines and warning signs", "no markings", "high vehicle speeds", "parked cars at the edge", "Visibility is key."],
]);
TQ("fluids", "Hydrodynamics: forces on vanes & bends", [
  ["Force of a jet on a stationary plate normal to it (A = 0.01 m², V = 20 m/s, water)", "4 kN", "2 kN", "8 kN", "0.2 kN", "F = ρAV² = 1000(0.01)(400)."],
  ["The same plate moves away at 5 m/s. The force is", "2.25 kN", "3 kN", "4 kN", "6.25 kN", "F = ρA(V − u)² = 1000(0.01)(15²)."],
  ["A stationary vane turns that jet through 180°. The force is", "8 kN", "4 kN", "0", "2 kN", "F = ρAV²(1 − cos 180°)."],
  ["Forces on vanes and pipe bends are found with the", "impulse-momentum principle", "continuity equation alone", "Archimedes' principle", "Manning equation", "ΣF = ρQ(V2 − V1)."],
  ["A single moving vane delivers maximum power when its speed u equals", "V/3", "V/2", "V", "2V/3", "P is proportional to u(V − u)²."],
  ["A series of vanes (Pelton-type wheel) delivers maximum power when u equals", "V/2", "V/3", "V", "V/4", "P is proportional to u(V − u)."],
]);
TQ("rcd", "Eccentric & slender columns", [
  ["Balanced neutral axis depth for d = 400 mm and fy = 415 MPa", "236 mm", "164 mm", "200 mm", "276 mm", "cb = 600d/(600 + fy)."],
  ["Radius of gyration used for a 400 mm square column", "120 mm", "100 mm", "200 mm", "133 mm", "r = 0.3h."],
  ["kLu = 3.6 m for a 400 mm square column. kLu/r is", "30", "9", "36", "25", "3600/120."],
  ["A column whose eccentricity is smaller than eb is", "compression-controlled", "tension-controlled", "balanced", "pure flexure", "Concrete crushes before the steel yields."],
  ["For a sway frame, slenderness may be neglected when kLu/r is at most", "22", "34", "40", "100", "NSCP / ACI limit for sway columns."],
  ["The curve of axial strength against moment strength is the", "interaction diagram", "stress-strain curve", "influence line", "mass diagram", "P–M interaction."],
]);
