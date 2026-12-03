// CivilHub — topic quiz questions: Computing, Thermodynamics, Tunnels, Dams, Offshore, ITS.
TQ("computing", "Spreadsheets for engineering calcs", [
  ["An absolute cell reference in Excel looks like", "$A$1", "A1", "A$", "#A1", "Does not change when copied."],
  ["Excel function to find the average", "AVERAGE()", "MEAN()", "AVG()", "SUM()/0", "Built-in."],
  ["Goal Seek is used to", "find an input that gives a target output", "sort data", "draw charts", "print", "Back-solving."],
  ["To look up a value in a table, use", "VLOOKUP or XLOOKUP", "SUM", "COUNT", "ROUND", "Lookup functions."],
  ["Units should be shown in", "column headers or labels", "nowhere", "file name only", "colours", "Avoid unit mistakes."],
]);
TQ("computing", "Flowcharts & algorithms", [
  ["The flowchart symbol for a decision", "diamond", "rectangle", "oval", "parallelogram", "Yes/no branch."],
  ["The symbol for a process", "rectangle", "diamond", "circle", "arrow", "Calculation step."],
  ["Start and end are drawn as", "ovals (terminals)", "diamonds", "rectangles", "triangles", "Terminator."],
  ["Input/output uses a", "parallelogram", "diamond", "oval", "hexagon", "Read/print."],
  ["An algorithm is", "a finite step-by-step procedure", "a computer", "a programming language", "a random guess", "Solves a problem."],
]);
TQ("computing", "Python basics", [
  ["Python list indexing starts at", "0", "1", "−1", "any number", "Zero-based."],
  ["Output of print(7 // 2)", "3", "3.5", "4", "1", "Floor division."],
  ["Output of print(2 ** 3)", "8", "6", "9", "5", "Power."],
  ["Library for numerical arrays in Python", "NumPy", "Pandas only", "Flask", "Django", "Fast arrays."],
  ["A for loop over range(3) runs ___ times", "3", "2", "4", "0", "0, 1, 2."],
]);
TQ("computing", "MATLAB / Octave", [
  ["MATLAB indexing starts at", "1", "0", "−1", "2", "One-based."],
  ["Solve Ax = b in MATLAB", "x = A\\b", "x = b/A", "x = A*b", "x = inv(b)*A", "Backslash operator."],
  ["Element-wise multiplication operator", ".*", "*", "x", "**", "Array operation."],
  ["Free open-source alternative to MATLAB", "GNU Octave", "AutoCAD", "Revit", "Excel", "Mostly compatible syntax."],
  ["A semicolon at the end of a MATLAB line", "suppresses output", "ends the program", "comments the line", "is an error", "Quiet command."],
]);
TQ("computing", "Plotting & data analysis", [
  ["Python library for plots", "Matplotlib", "NumPy only", "Requests", "Tkinter", "pyplot."],
  ["A scatter plot shows", "the relationship between two variables", "a single total", "only time", "categories only", "x vs y points."],
  ["Pandas DataFrames store", "tabular data", "images", "sound", "3-D models", "Rows and columns."],
  ["A histogram shows", "the distribution of values", "a trend line", "a map", "a network", "Frequency bins."],
  ["Axis labels on engineering plots should include", "quantity and units", "only colours", "nothing", "file names", "e.g. Stress (MPa)."],
]);
TQ("computing", "Structural analysis software", [
  ["ETABS is commonly used for", "building analysis and design", "road alignment", "hydrology", "accounting", "CSI software."],
  ["SAP2000 is a", "general-purpose structural analysis program", "word processor", "GIS", "CAD only", "FEM based."],
  ["STAAD.Pro is made by", "Bentley", "Autodesk", "CSI", "Microsoft", "Structural software."],
  ["Before trusting software output, engineers should", "check with hand calculations", "print it", "change colours", "skip checks", "Sanity checks."],
  ["Load combinations in software should follow", "the governing code (e.g. NSCP)", "any guess", "the software default only", "nothing", "Code compliance."],
]);
TQ("computing", "Hydraulic & GIS software", [
  ["HEC-RAS is used for", "river hydraulics and flood modelling", "steel design", "accounting", "CAD", "US Army Corps of Engineers."],
  ["HEC-HMS models", "rainfall-runoff", "pipe stress", "soil bearing", "traffic", "Hydrologic Modelling System."],
  ["EPANET models", "water distribution networks", "roads", "buildings", "soils", "Free from US EPA."],
  ["QGIS is", "free open-source GIS software", "a CAD program", "a spreadsheet", "a BIM tool", "Mapping and analysis."],
  ["SWMM models", "urban stormwater and sewers", "bridges", "earthquakes", "foundations", "Storm Water Management Model."],
]);
TQ("computing", "Automation & scripting", [
  ["Macros in Excel are written in", "VBA", "C++", "HTML", "SQL", "Visual Basic for Applications."],
  ["Dynamo is used to script", "Revit", "Excel", "Word", "QGIS", "Visual programming for BIM."],
  ["Automation helps by", "reducing repetitive manual work and errors", "making work slower", "removing checks", "hiding results", "Efficiency."],
  ["An API allows", "programs to talk to other software", "printing only", "drawing by hand", "nothing", "Application programming interface."],
  ["Version control (e.g. Git) tracks", "changes to files over time", "money", "weather", "workers", "History of edits."],
]);
TQ("computing", "Intro to AI/ML in civil engineering", [
  ["Supervised learning uses", "labelled training data", "no data", "only images", "random outputs", "Input–output pairs."],
  ["A use of ML in CE is", "predicting concrete strength from mix data", "pouring concrete", "driving piles", "painting", "Regression models."],
  ["Computer vision can help", "detect cracks in images of structures", "mix concrete", "survey by tape", "weld steel", "Inspection."],
  ["Overfitting means the model", "fits training data well but predicts new data poorly", "is perfect", "has no data", "is too simple", "Generalisation problem."],
  ["Engineers must still", "check AI outputs and take professional responsibility", "accept all outputs", "stop learning", "ignore codes", "Accountability."],
]);

TQ("thermo", "Systems, properties & states", [
  ["A closed system exchanges", "energy but not mass", "mass but not energy", "nothing", "both mass and energy", "Control mass."],
  ["An open system (control volume) exchanges", "mass and energy", "only energy", "nothing", "only mass", "e.g. pump, turbine."],
  ["Intensive properties", "do not depend on system size", "depend on size", "are always zero", "are extensive", "e.g. T, p."],
  ["Extensive properties", "depend on system size", "do not depend on size", "are ratios", "are temperatures", "e.g. mass, volume."],
  ["Temperature 25 °C in kelvin", "298.15 K", "248 K", "25 K", "373 K", "Add 273.15."],
]);
TQ("thermo", "First law (energy balance)", [
  ["First law for a closed system", "Q − W = ΔU", "Q = W always", "Q + W = 0", "ΔU = 0 always", "Energy conservation."],
  ["Heat added to a system is taken as", "positive (usual sign)", "negative", "zero", "work", "Sign convention."],
  ["Steady-flow energy equation includes", "enthalpy, kinetic and potential energy", "only heat", "only work", "only mass", "For turbines, pumps."],
  ["Enthalpy", "h = u + pv", "h = u − pv", "h = pv", "h = u", "Property."],
  ["100 kJ of heat added and 40 kJ of work done by the system. ΔU", "60 kJ", "140 kJ", "40 kJ", "−60 kJ", "100 − 40."],
]);
TQ("thermo", "Ideal gas processes", [
  ["Isothermal process has constant", "temperature", "pressure", "volume", "entropy", "pV = const for ideal gas."],
  ["Isobaric process has constant", "pressure", "volume", "temperature", "enthalpy", "Work = pΔV."],
  ["Isochoric process has constant", "volume", "pressure", "temperature", "entropy", "No boundary work."],
  ["Adiabatic process has", "no heat transfer", "constant temperature", "constant pressure", "no work", "pV^k = const (reversible)."],
  ["For air, k = cp/cv ≈", "1.4", "1.0", "1.67", "2.0", "Diatomic gas."],
]);
TQ("thermo", "Second law & entropy", [
  ["The second law says heat flows naturally from", "hot to cold", "cold to hot", "nowhere", "any direction", "Clausius."],
  ["Entropy of an isolated system", "never decreases", "always decreases", "is zero", "is constant always", "Increase of entropy principle."],
  ["Entropy change for reversible heat transfer", "dS = δQ/T", "dS = Q·T", "dS = T/Q", "dS = 0", "Definition."],
  ["No heat engine can be", "100% efficient", "50% efficient", "useful", "built", "Kelvin-Planck."],
  ["A refrigerator needs", "work input to move heat from cold to hot", "no energy", "only heat", "nothing", "Clausius statement."],
]);
TQ("thermo", "Carnot cycle & efficiency", [
  ["Carnot efficiency", "η = 1 − TL/TH", "η = TL/TH", "η = TH − TL", "η = 1", "Temperatures in kelvin."],
  ["TH = 600 K, TL = 300 K. Carnot efficiency", "50%", "100%", "33%", "200%", "1 − 0.5."],
  ["Carnot COP of a refrigerator", "TL/(TH − TL)", "TH/TL", "1 − TL/TH", "TH − TL", "Ideal limit."],
  ["Carnot cycle consists of", "two isothermal and two adiabatic processes", "four isobaric", "two isochoric only", "one process", "Reversible cycle."],
  ["Raising TH ___ Carnot efficiency", "increases", "decreases", "does not change", "halves", "Bigger temperature gap."],
]);
TQ("thermo", "Heat conduction (Fourier)", [
  ["Fourier's law", "q = −kA dT/dx", "q = hAΔT", "q = σT⁴", "q = mcΔT", "Conduction."],
  ["Conduction through a 0.2 m wall, k = 1 W/m·K, A = 10 m², ΔT = 20 K", "1000 W", "100 W", "400 W", "4000 W", "kAΔT/L."],
  ["Thermal conductivity of concrete is about", "1–2 W/m·K", "200 W/m·K", "0.02 W/m·K", "50 W/m·K", "Steel ~50."],
  ["Good insulators have", "low k", "high k", "k = 1000", "no thickness", "e.g. foam, mineral wool."],
  ["Thermal conductivity unit", "W/m·K", "W/m²·K", "J/kg·K", "K/W", "SI."],
]);
TQ("thermo", "Convection & radiation", [
  ["Newton's law of cooling", "q = hA(Ts − T∞)", "q = kAΔT/L", "q = σT⁴", "q = mc", "Convection."],
  ["Stefan-Boltzmann law", "q = εσAT⁴", "q = hAΔT", "q = kA/L", "q = T²", "Radiation."],
  ["σ (Stefan-Boltzmann constant)", "5.67×10⁻⁸ W/m²·K⁴", "9.81", "6.67×10⁻¹¹", "8.314", "Universal constant."],
  ["Forced convection uses", "fans or pumps", "only buoyancy", "radiation", "conduction", "Higher h."],
  ["A shiny surface has ___ emissivity", "low", "high", "1.0", "negative", "Reflective."],
]);
TQ("thermo", "Thermal resistance of walls", [
  ["Thermal resistance of a layer", "R = L/(kA) (or L/k per m²)", "R = kL", "R = k/L", "R = hA", "Like electric resistance."],
  ["Layers in series", "add their resistances", "add their conductivities", "multiply", "average", "R total = ΣR."],
  ["U-value", "U = 1/R_total", "U = R", "U = k", "U = L", "W/m²·K."],
  ["Walls with R = 2 m²·K/W, area 20 m², ΔT = 10 K. Heat flow", "100 W", "400 W", "40 W", "1000 W", "AΔT/R."],
  ["Surface films (inside/outside air) add", "resistance 1/h", "nothing", "conductivity", "mass", "Include in R total."],
]);
TQ("thermo", "Thermal expansion & stresses", [
  ["Linear thermal strain", "ε = αΔT", "ε = ΔT/α", "ε = E/α", "ε = α/E", "Free expansion."],
  ["α of steel and concrete are about", "both ≈ 10–12 ×10⁻⁶/°C", "very different", "zero", "1/°C", "Why RC works."],
  ["Expansion joints in long buildings relieve", "thermal movement", "loads", "water", "sound", "Every ~30–60 m."],
  ["Volumetric expansion coefficient ≈", "3α", "α", "α²", "2α", "Isotropic solids."],
  ["A steel bridge girder 40 m long warms 25 °C (α = 12×10⁻⁶). Expansion", "12 mm", "1.2 mm", "120 mm", "6 mm", "40,000 × 12e-6 × 25."],
]);
TQ("thermo", "Building heat gain & cooling load", [
  ["Cooling load includes", "solar, conduction, people, lights and equipment", "only people", "only solar", "nothing", "Sensible + latent."],
  ["Latent heat load comes from", "moisture (people, outside air)", "walls", "lights", "computers only", "Humidity."],
  ["Shading windows reduces", "solar heat gain", "ventilation", "views only", "nothing", "Overhangs, fins."],
  ["A person seated gives off about", "100–120 W", "1 W", "1000 W", "10 W", "Sensible + latent."],
  ["Cooling load in tons =", "kW / 3.517", "kW × 3.517", "kW", "BTU × 12", "1 TR = 3.517 kW."],
]);

TQ("tunnel", "Site investigation for tunnels", [
  ["Tunnel site investigation focuses on", "geology, groundwater and rock mass quality along the alignment", "only the portals", "only traffic", "only cost", "Linear project."],
  ["Horizontal directional drilling or probe holes help", "check ground ahead of the face", "paint tunnels", "ventilate", "drain only", "Probing."],
  ["Geophysical seismic surveys can locate", "faults and weak zones", "cars", "pipes only", "people", "Velocity contrast."],
  ["Groundwater inflow estimates are needed for", "pumping and waterproofing design", "lighting", "signage", "paint", "Water control."],
  ["Overburden depth affects", "in-situ stress and support needs", "nothing", "colour", "traffic", "Deeper = higher stress."],
]);
TQ("tunnel", "Rock mass classification (RMR, Q-system, GSI)", [
  ["The Q-system was developed by", "Barton (NGI)", "Bieniawski", "Terzaghi", "Hoek", "Norway, 1974."],
  ["Q = (RQD/Jn)(Jr/Ja)(Jw/SRF). Jn represents", "number of joint sets", "joint roughness", "water", "stress", "Block size term."],
  ["GSI is used with", "the Hoek-Brown criterion", "Rankine theory", "Darcy's law", "Manning", "Rock mass strength."],
  ["Higher Q means", "better rock needing less support", "worse rock", "more water", "more stress", "Log scale 0.001–1000."],
  ["RMR can be estimated from Q by", "RMR ≈ 9 ln Q + 44", "RMR = Q", "RMR = 10Q", "RMR = ln Q", "Bieniawski correlation."],
]);
TQ("tunnel", "In-situ stresses", [
  ["Vertical in-situ stress", "σv = γz", "σv = γ/z", "σv = 0", "σv = K", "Overburden weight."],
  ["The ratio K = σh/σv", "can be above 1 at shallow depth in rock", "is always 0.5", "is always 1", "is zero", "Tectonic stresses."],
  ["At 200 m depth with γ = 27 kN/m³, σv", "5.4 MPa", "54 MPa", "0.54 MPa", "27 MPa", "27 × 200 = 5400 kPa."],
  ["Stress concentration around a circular opening (σh = σv) is about", "2 times at the wall", "1 time", "10 times", "0", "Kirsch solution."],
  ["Rock bursts happen in", "brittle rock under high stress", "soft clay", "loose sand", "water", "Deep tunnels."],
]);
TQ("tunnel", "Drill & blast", [
  ["The drill-and-blast cycle", "drill, charge, blast, ventilate, muck, support", "dig by hand", "TBM boring", "freeze ground", "Repeated each round."],
  ["Cut holes are blasted", "first to create a free face", "last", "never", "at the perimeter", "Opening."],
  ["Smooth (perimeter) blasting reduces", "overbreak and damage", "advance", "safety", "cost only", "Lightly charged contour holes."],
  ["Typical advance per round is about", "90% of hole depth", "10%", "200%", "50%", "Pull efficiency."],
  ["Drill and blast suits", "hard rock and variable cross-sections", "soft soil under cities", "water", "sand", "Flexible method."],
]);
TQ("tunnel", "NATM / sequential excavation", [
  ["NATM uses", "the ground itself as part of the support", "only steel rings", "no support", "concrete blocks", "New Austrian Tunnelling Method."],
  ["Primary support in NATM", "shotcrete, rock bolts and lattice girders", "cast iron", "timber", "segments", "Flexible early support."],
  ["Monitoring in NATM checks", "convergence and settlement", "colour", "noise", "lighting", "Observational method."],
  ["Sequential excavation divides the face into", "smaller drifts (top heading, bench, invert)", "one big face", "vertical shafts", "nothing", "Control stability."],
  ["Ring closure means", "completing the invert to close the support ring", "opening the tunnel", "stopping work", "removing support", "Stiffens support."],
]);
TQ("tunnel", "Tunnel boring machines (TBM, EPB, slurry)", [
  ["EPB TBMs support the face with", "pressurised excavated soil", "slurry", "air only", "nothing", "Earth pressure balance."],
  ["Slurry TBMs suit", "permeable granular soils under water", "hard rock only", "dry clay", "air", "Bentonite slurry."],
  ["Open (gripper) TBMs suit", "hard, stable rock", "soft soil", "water", "loose sand", "Grip the walls."],
  ["The Metro Manila Subway uses", "TBMs", "drill and blast", "hand mining", "cut and cover only", "Soft ground and rock."],
  ["Disc cutters on a TBM", "break rock by rolling pressure", "drill holes", "spray concrete", "pump water", "Cutterhead tools."],
]);
TQ("tunnel", "Cut-and-cover", [
  ["Cut-and-cover means", "excavating from the surface, building the tunnel, then backfilling", "boring underground", "drilling and blasting", "immersed tubes", "Shallow tunnels."],
  ["Top-down construction", "builds the roof slab first, then excavates below", "builds from the bottom", "has no slabs", "uses TBMs", "Reduces surface disruption."],
  ["Diaphragm walls in cut-and-cover act as", "temporary and permanent walls", "roofs", "drains", "roads", "Retaining."],
  ["Cut-and-cover suits", "shallow tunnels like metro stations", "deep mountain tunnels", "under seas", "anything", "Shallow depth."],
  ["A drawback of cut-and-cover is", "surface disruption and utility diversions", "it is slow underground", "it needs TBMs", "it cannot be done", "Traffic impacts."],
]);
TQ("tunnel", "Ground support: rock bolts, shotcrete, steel sets", [
  ["Rock bolts work by", "tying loose blocks to stable rock and reinforcing the mass", "adding weight", "draining water", "lighting", "Reinforcement."],
  ["Shotcrete is", "sprayed concrete", "precast segments", "steel mesh", "grout", "Wet or dry mix."],
  ["Steel sets are used in", "poor ground needing stiff support", "excellent rock", "water", "air", "Steel arches."],
  ["Fibre-reinforced shotcrete replaces", "wire mesh", "rock bolts", "segments", "concrete", "Steel or synthetic fibres."],
  ["Spiling (forepoling) supports", "the ground ahead of the face", "the invert", "the portal", "the lining only", "Bars ahead of excavation."],
]);
TQ("tunnel", "Segmental linings", [
  ["Segmental linings are", "precast concrete segments erected in rings", "sprayed concrete", "timber", "steel sets", "Used with TBMs."],
  ["Segments are sealed with", "gaskets", "paint", "sand", "nothing", "Watertightness."],
  ["The key segment is", "the last segment placed to close the ring", "the first segment", "a bolt", "the invert", "Wedge shape."],
  ["Annular gap behind segments is filled with", "grout", "air", "soil only", "water", "Controls settlement."],
  ["Segments are designed for", "ground load, water pressure and TBM jacking forces", "only weight", "only traffic", "nothing", "Several stages."],
]);
TQ("tunnel", "Groundwater control & waterproofing", [
  ["Waterproof membranes in NATM tunnels sit", "between primary and final linings", "on the road", "outside the ground", "nowhere", "Sheet membrane."],
  ["Drained tunnels let water", "flow to drains, reducing water pressure on the lining", "build pressure", "stay outside", "freeze", "Lower lining load."],
  ["Undrained tunnels must resist", "full hydrostatic pressure", "no pressure", "half pressure", "air pressure", "Watertight lining."],
  ["Grouting ahead of the face reduces", "water inflow", "advance rate only", "safety", "light", "Seal fractures."],
  ["Ground freezing is used to", "temporarily make soil strong and watertight", "melt soil", "add water", "heat tunnels", "Brine or nitrogen."],
]);
TQ("tunnel", "Settlement & monitoring", [
  ["Surface settlement trough above a tunnel is usually", "Gaussian (bell-shaped)", "rectangular", "flat", "triangular", "Peck (1969)."],
  ["Volume loss is", "ground lost into the tunnel as a % of face area", "concrete volume", "water volume", "air", "Typically 0.5–2% for TBMs."],
  ["Trough width parameter i relates to", "tunnel depth (i ≈ K z₀)", "tunnel length", "lining thickness", "traffic", "K ≈ 0.5 in clay."],
  ["Instruments for monitoring include", "settlement points, extensometers, piezometers", "slump cones", "sieves", "Proctor moulds", "Ground response."],
  ["Building damage assessment uses", "settlement and angular distortion", "colour", "age only", "price", "Burland categories."],
]);
TQ("tunnel", "Ventilation, fire safety & portals", [
  ["Longitudinal ventilation uses", "jet fans pushing air along the tunnel", "no fans", "only shafts", "open windows", "Road tunnels."],
  ["Critical velocity prevents", "backlayering of smoke", "traffic", "lighting", "rain", "Smoke control."],
  ["Emergency cross-passages connect", "parallel tunnel tubes for escape", "portals", "shafts", "drains", "Spacing ~250–500 m."],
  ["Portals need", "slope stabilisation and transition lighting", "nothing", "only signs", "fans only", "Entrance zone."],
  ["Main fire hazard in road tunnels is", "heat and smoke from burning vehicles", "water", "noise", "darkness", "Heavy goods vehicles."],
]);

TQ("dams", "Types: gravity, arch, buttress, embankment", [
  ["A gravity dam resists water mainly by", "its own weight", "arch action", "cables", "piles", "Massive concrete."],
  ["An arch dam suits", "narrow valleys with strong rock abutments", "wide plains", "soft soil", "any site", "Thrust to abutments."],
  ["Embankment dams are made of", "earth or rockfill", "steel", "timber", "glass", "Most common type."],
  ["Buttress dams use", "a sloping face supported by buttresses", "arches only", "earth fill", "cables", "Less concrete."],
  ["Roller-compacted concrete (RCC) is used for", "gravity dams built fast", "arch dams only", "earth dams", "spillway gates", "Dry concrete rolled."],
]);
TQ("dams", "Site selection & foundations", [
  ["A good dam site has", "a narrow valley and sound foundation rock", "wide plains", "soft clay", "active faults", "Economy and safety."],
  ["Foundation grouting reduces", "seepage and uplift", "dam weight", "storage", "spillway capacity", "Grout curtain."],
  ["Active faults under a dam site are", "a major hazard to avoid", "harmless", "good for drainage", "required", "Displacement."],
  ["Earth dams can be built on", "weaker foundations than concrete dams", "only rock", "only water", "nothing", "Flexible."],
  ["A cutoff trench in an earth dam", "reduces seepage under the dam", "carries traffic", "is a spillway", "adds storage", "Impervious key."],
]);
TQ("dams", "Forces: water, uplift, silt, wave, earthquake", [
  ["Horizontal water force on a vertical upstream face (per m)", "½γH²", "γH", "γH²", "½γH", "Triangular pressure."],
  ["For H = 20 m, water force per metre", "1962 kN", "196 kN", "3924 kN", "981 kN", "½(9.81)(400)."],
  ["Uplift pressure acts", "on the base of the dam", "on the top", "on the downstream face", "nowhere", "Reduces stability."],
  ["Drains in the dam base", "reduce uplift", "increase uplift", "store water", "carry traffic", "Drainage gallery."],
  ["Westergaard's method estimates", "hydrodynamic pressure in earthquakes", "silt load", "wave height", "uplift", "Added water mass."],
]);
TQ("dams", "Stability: overturning, sliding, base pressure", [
  ["FS against overturning", "ΣMresisting/ΣMoverturning", "ΣH/ΣV", "ΣV/ΣH", "W/H", "About the toe."],
  ["FS against sliding (no cohesion)", "μΣV/ΣH", "ΣH/μΣV", "ΣV − ΣH", "μ", "Friction resistance."],
  ["Usual minimum sliding FS (no cohesion)", "1.5", "0.5", "5", "1.0", "Static load case."],
  ["Base pressure for e ≤ B/6", "q = (ΣV/B)(1 ± 6e/B)", "q = ΣV", "q = ΣH/B", "q = 0", "Per metre length."],
  ["ΣV = 3000 kN, ΣH = 1500 kN, μ = 0.7. FS sliding", "1.4", "2.0", "0.7", "1.0", "0.7(3000)/1500."],
]);
TQ("dams", "Middle-third rule", [
  ["The middle-third rule ensures", "no tension at the dam base", "no water", "maximum uplift", "zero weight", "Resultant within B/3."],
  ["The resultant must lie within", "the middle third of the base", "the upstream third", "the downstream edge", "anywhere", "e ≤ B/6."],
  ["If e = B/6, the heel pressure is", "zero", "maximum", "negative", "equal to the toe pressure", "Triangular distribution."],
  ["For a 30 m base, the kern limit e is", "5 m", "10 m", "15 m", "3 m", "B/6."],
  ["If e > B/6", "tension develops at the heel", "the dam is safer", "pressure is uniform", "nothing changes", "Cracking risk."],
]);
TQ("dams", "Embankment dams: seepage & slope stability", [
  ["The phreatic line is", "the top seepage line within the dam", "the crest", "the base", "a crack", "Kozeny parabola."],
  ["A core in an embankment dam is made of", "low-permeability clay", "gravel", "rock", "sand", "Water barrier."],
  ["Filters protect against", "piping (internal erosion)", "overtopping", "earthquakes", "evaporation", "Terzaghi filter rules."],
  ["Critical condition for the upstream slope", "rapid drawdown", "full reservoir", "empty dam", "construction", "Pore pressures remain."],
  ["Toe drains", "collect seepage and lower the phreatic line", "add weight", "store water", "carry traffic", "Downstream drainage."],
]);
TQ("dams", "Spillways & energy dissipators", [
  ["The spillway's main job is to", "pass floods safely", "store water", "generate power", "irrigate", "Prevent overtopping."],
  ["A chute spillway", "carries water down a steep open channel", "is a pipe", "is a siphon", "stores water", "Then a stilling basin."],
  ["Gated spillways", "control the reservoir level", "cannot be operated", "never open", "store sediment", "Radial or vertical gates."],
  ["Overtopping is the main failure cause of", "embankment dams", "arch dams only", "levees only", "canals", "Erosion of fill."],
  ["Stilling basins work by forming a", "hydraulic jump", "whirlpool", "waterfall", "lake", "Energy dissipation."],
]);
TQ("dams", "Outlet works & gates", [
  ["Outlet works release water for", "supply, irrigation and reservoir drawdown", "decoration", "storms only", "nothing", "Controlled releases."],
  ["Radial (Tainter) gates", "rotate about a pin to open", "slide vertically", "inflate", "fold", "Curved skin plate."],
  ["Stoplogs are used for", "temporary closure during maintenance", "permanent control", "power", "lighting", "Stacked beams."],
  ["Trash racks prevent", "debris entering intakes", "water flow", "fish", "air", "Screens."],
  ["Cavitation in outlets is reduced by", "aeration and smooth surfaces", "rough concrete", "high velocity", "nothing", "Low-pressure damage."],
]);
TQ("dams", "Reservoir sedimentation", [
  ["Sediment deposits first where", "the river enters the reservoir (delta)", "at the dam crest", "on the spillway", "nowhere", "Velocity drops."],
  ["Reservoir life is reduced by", "sediment filling the storage", "evaporation only", "fish", "rain", "Loss of capacity."],
  ["Watershed management reduces", "erosion and sediment inflow", "rainfall", "storage", "power", "Reforestation."],
  ["Sediment flushing uses", "low-level outlets to scour deposits", "dredgers only", "pumps on the crest", "chemicals", "Drawdown flushing."],
  ["Trap efficiency of a large reservoir is", "high (most sediment is trapped)", "zero", "negative", "random", "Brune curve."],
]);
TQ("dams", "Dam safety & emergency action plans", [
  ["An Emergency Action Plan (EAP) defines", "warnings, evacuation and actions for dam emergencies", "electric tariffs", "irrigation fees", "staff salaries", "Preparedness."],
  ["Dam break analysis estimates", "flood inundation downstream if the dam fails", "power output", "sediment", "cost", "Inundation maps."],
  ["Seepage that carries soil particles signals", "piping — a serious emergency", "normal flow", "rain", "good drainage", "Act immediately."],
  ["Instruments for dam safety include", "piezometers, settlement plates, seepage weirs", "slump cones", "rebound hammers only", "sieves", "Monitoring."],
  ["Spill release protocols in the PH are coordinated with", "PAGASA and the NDRRMC/LGUs", "BIR", "LTO", "DepEd", "Flood warnings."],
]);

TQ("offshore", "Linear (Airy) wave theory", [
  ["Airy theory assumes", "small-amplitude sinusoidal waves", "breaking waves", "tsunamis only", "no waves", "Linear theory."],
  ["Dispersion relation", "ω² = gk tanh(kh)", "ω = gk", "L = gT", "c = √(gh) always", "Links period and wavelength."],
  ["Water particle orbits in deep water are", "circles that shrink with depth", "straight lines", "ellipses that grow", "zero", "Decay e^{kz}."],
  ["Wave period 8 s in deep water. Wave speed", "12.5 m/s", "8 m/s", "100 m/s", "1.25 m/s", "c = gT/2π."],
  ["Group velocity in deep water is", "half the phase velocity", "equal", "double", "zero", "Energy travels slower."],
]);
TQ("offshore", "Wave forces on piles (Morison equation)", [
  ["Morison equation combines", "drag and inertia forces", "lift and buoyancy", "weight and friction", "wind and current", "Slender members."],
  ["Drag force term is proportional to", "u|u|", "du/dt", "u³", "√u", "Velocity squared."],
  ["Inertia term is proportional to", "fluid acceleration", "velocity", "pressure", "temperature", "CmρV du/dt."],
  ["Morison applies when", "member diameter is small relative to wavelength (D/L < 0.2)", "large caissons", "breaking waves only", "land structures", "Otherwise diffraction."],
  ["Marine growth on piles", "increases diameter and drag", "reduces loads", "has no effect", "removes corrosion", "Design allowance."],
]);
TQ("offshore", "Wharves, piers & jetties", [
  ["A wharf is built", "parallel to the shore", "perpendicular to the shore", "offshore only", "inland", "Marginal berth."],
  ["A pier extends", "out from the shore, berthing on both sides", "along the shore", "underground", "nowhere", "Finger berth."],
  ["An open pile-supported deck", "lets waves pass beneath", "blocks waves", "is a breakwater", "is a dam", "Less reflection."],
  ["Wharf decks are designed for", "crane, truck and container loads", "pedestrians only", "no loads", "wind only", "Heavy surcharge."],
  ["Jetty structures in the PH are often", "RC or steel pile-supported", "timber only", "earth fill only", "floating only", "Durability."],
]);
TQ("offshore", "Breakwaters (rubble mound, caisson)", [
  ["Rubble mound breakwaters dissipate waves by", "breaking and friction in the voids", "reflection only", "floating", "suction", "Porous slopes."],
  ["Caisson breakwaters mainly", "reflect waves", "absorb all energy", "float", "erode", "Vertical walls."],
  ["The Goda formula estimates", "wave pressures on vertical walls", "armour weight", "tide", "sediment", "Japanese method."],
  ["Toe protection prevents", "scour undermining the breakwater", "overtopping", "corrosion", "settlement only", "Rock berm."],
  ["Damage level S in rubble mounds measures", "eroded armour area", "crest height", "wave period", "tide", "Van der Meer."],
]);
TQ("offshore", "Mooring & berthing (fender design)", [
  ["Fender selection is based on", "energy absorption and reaction force", "colour", "price only", "brand", "Performance curves."],
  ["Eccentricity factor Ce accounts for", "the ship hitting off its centre of mass", "ship speed", "water depth", "wind", "Energy reduction."],
  ["Added mass coefficient Cm accounts for", "water moving with the ship", "cargo", "crew", "fuel", "≈ 1.5–1.8."],
  ["Abnormal berthing energy uses a safety factor of about", "1.5–2.0", "0.5", "10", "1.0", "PIANC."],
  ["Mooring lines are arranged as", "breast lines and spring lines", "random", "one line", "chains only", "Hold the ship."],
]);
TQ("offshore", "Port planning & layout", [
  ["Berth length depends on", "design ship length plus clearance", "crane colour", "tide only", "the city size", "LOA + margins."],
  ["Apron width allows", "crane rails and cargo handling", "parking only", "nothing", "a building", "Quay apron."],
  ["Berth occupancy too high causes", "ship waiting times", "empty berths", "lower cost", "nothing", "Queueing."],
  ["Navigation channel width depends on", "ship beam and traffic (one- or two-way)", "colour", "only depth", "tide only", "PIANC guidelines."],
  ["Container ports need", "large stacking yards and gantry cranes", "only small boats", "no land", "warehouses only", "Throughput."],
]);
TQ("offshore", "Corrosion protection in seawater", [
  ["The splash zone is", "the most corrosive zone on marine steel", "the least corrosive", "underground", "dry", "Wet-dry cycles."],
  ["Sacrificial anodes are usually made of", "zinc or aluminium alloys", "copper", "lead", "gold", "Cathodic protection."],
  ["Concrete in seawater needs", "low w/c ratio and more cover", "high w/c", "no cover", "no cement", "Chloride resistance."],
  ["Coatings on marine steel", "provide a barrier against corrosion", "add strength", "cause rust", "are decorative", "Epoxy systems."],
  ["Corrosion allowance means", "extra steel thickness for expected loss", "extra paint", "less steel", "nothing", "mm over design life."],
]);
TQ("offshore", "Offshore platforms (jacket, gravity, floating)", [
  ["Jacket platforms are", "steel lattice structures pinned by piles", "floating", "concrete gravity", "earth fill", "Common in shallow water."],
  ["Gravity-based structures resist loads by", "their weight on the seabed", "piles", "mooring lines", "buoyancy", "Concrete bases."],
  ["Floating platforms are held by", "mooring lines or tendons", "piles", "gravity", "nothing", "TLP, spar, semi-sub."],
  ["Malampaya (PH) uses a", "concrete gravity platform", "jacket only", "floating spar", "nothing", "Gas project."],
  ["Fatigue is critical in offshore structures because of", "millions of wave cycles", "static loads only", "temperature", "earthquakes only", "Cyclic loading."],
]);
TQ("offshore", "Scour around piles", [
  ["Scour around piles is caused by", "horseshoe vortices and accelerated flow", "corrosion", "temperature", "marine growth", "Local scour."],
  ["Equilibrium scour depth around a pile in current is about", "1.3–1.5 D", "0.1 D", "10 D", "zero", "D = pile diameter."],
  ["Scour reduces", "pile embedment and capacity", "loads", "corrosion", "wave height", "Loss of support."],
  ["Scour protection includes", "rock armour around the pile", "painting", "lighting", "anodes", "Rock aprons."],
  ["Scour is monitored using", "sonar surveys", "rebound hammers", "slump tests", "thermometers", "Bathymetry."],
]);

TQ("its", "Speed, flow & density", [
  ["Flow unit", "veh/h", "veh/km", "km/h", "s", "Vehicles per hour."],
  ["Density unit", "veh/km", "veh/h", "km/h", "m", "Vehicles per km."],
  ["Speed 60 km/h, density 30 veh/km. Flow", "1800 veh/h", "2 veh/h", "90 veh/h", "30 veh/h", "q = kv."],
  ["Jam density is", "the maximum density when traffic stops", "zero density", "free flow", "capacity", "kj."],
  ["Spacing is", "1/density", "1/flow", "speed × time", "flow/speed", "Distance between vehicles."],
]);
TQ("its", "Greenshields model", [
  ["Greenshields assumes speed is", "a linear function of density", "constant", "exponential", "random", "v = vf(1 − k/kj)."],
  ["At capacity, density equals", "kj/2", "kj", "0", "kj/4", "Maximum flow point."],
  ["At capacity, speed equals", "vf/2", "vf", "0", "vf/4", "Half free-flow speed."],
  ["vf = 100 km/h, kj = 160 veh/km. Capacity", "4000 veh/h", "16,000 veh/h", "8000 veh/h", "2000 veh/h", "vf kj/4."],
  ["Flow-density curve in Greenshields is a", "parabola", "straight line", "circle", "step", "q = vf k − (vf/kj)k²."],
]);
TQ("its", "Level of service (HCM)", [
  ["HCM stands for", "Highway Capacity Manual", "Highway Construction Method", "Heavy Cargo Model", "none", "TRB publication."],
  ["Signalised intersection LOS is based on", "average control delay per vehicle", "density", "speed only", "volume", "s/veh."],
  ["LOS A at signals means delay of about", "≤ 10 s/veh", "> 80 s", "50 s", "2 min", "HCM thresholds."],
  ["LOS F at signals means delay above", "80 s/veh", "10 s", "20 s", "35 s", "Oversaturated."],
  ["v/c ratio above 1.0 means", "demand exceeds capacity", "free flow", "no traffic", "LOS A", "Queues grow."],
]);
TQ("its", "Signal timing (Webster)", [
  ["Lost time per phase is about", "4 s", "40 s", "0 s", "1 min", "Start-up + clearance."],
  ["Flow ratio y =", "flow / saturation flow", "saturation / flow", "green / cycle", "cycle / green", "Critical lane group."],
  ["Webster cycle for L = 12 s, Y = 0.7", "76.7 s", "40 s", "60 s", "100 s", "(18 + 5)/0.3."],
  ["Yellow interval is typically", "3–5 s", "10 s", "0 s", "20 s", "Clearance."],
  ["Pedestrian crossing time is based on walking speed of about", "1.0–1.2 m/s", "5 m/s", "0.1 m/s", "3 m/s", "Slower for elderly."],
]);
TQ("its", "Queuing at bottlenecks", [
  ["A queue forms when", "arrival rate exceeds service rate", "arrivals are low", "the road is empty", "the light is green", "Demand > capacity."],
  ["M/M/1 utilisation", "ρ = λ/μ", "ρ = μ/λ", "ρ = λμ", "ρ = 1", "Must be < 1 for steady state."],
  ["λ = 300 veh/h, μ = 400 veh/h. Average number in system (M/M/1)", "3", "0.75", "1", "4", "ρ/(1 − ρ) = 0.75/0.25."],
  ["Shockwaves in traffic move at speed", "(q₂ − q₁)/(k₂ − k₁)", "q/k", "k/q", "vf", "Boundary between states."],
  ["A toll plaza with too few booths causes", "long queues", "faster travel", "no effect", "higher speed", "Service capacity."],
]);
TQ("its", "Intelligent Transport Systems (ITS)", [
  ["ITS uses", "sensors, communication and computing to manage traffic", "only signs", "only paint", "only police", "Smart systems."],
  ["Electronic toll collection in the PH uses", "RFID tags (e.g. Autosweep, Easytrip)", "cash only", "coins", "paper tickets only", "Cashless."],
  ["Adaptive signal control", "changes timing based on real-time traffic", "is fixed time", "has no sensors", "is manual only", "e.g. SCATS."],
  ["Variable message signs give", "real-time traveller information", "speed limits only, fixed", "advertising", "nothing", "Dynamic signs."],
  ["No-contact apprehension uses", "cameras to detect violations", "police on foot only", "speed bumps", "signs only", "Enforcement."],
]);
TQ("its", "Traffic sensors & data", [
  ["Inductive loop detectors sense", "vehicles by change in inductance", "sound", "light", "smell", "Embedded in pavement."],
  ["Video analytics can count", "vehicles and classify types", "only people", "nothing", "soil", "Cameras + AI."],
  ["GPS probe data gives", "travel times and speeds", "pavement strength", "rainfall", "water levels", "From phones and vehicles."],
  ["Microwave radar detectors measure", "speed and volume", "pavement depth", "temperature only", "colour", "Side-fire sensors."],
  ["Origin-destination data can come from", "mobile phone or card data", "Proctor test", "slump test", "soil boring", "Big data."],
]);
TQ("its", "Public transport & BRT", [
  ["BRT stands for", "Bus Rapid Transit", "Basic Road Transport", "Bridge Rail Transit", "Bus Route Ticket", "Dedicated busways."],
  ["A key BRT feature", "dedicated lanes and level boarding", "mixed traffic only", "no stations", "no schedules", "Rail-like service."],
  ["EDSA Busway is an example of", "a dedicated bus lane system", "a railway", "a bikeway", "a toll road", "Metro Manila."],
  ["Headway in transit is", "time between successive vehicles", "seat count", "fare", "route length", "Frequency = 1/headway."],
  ["Line capacity", "vehicle capacity × vehicles per hour", "fare × riders", "length × speed", "stops × time", "Passengers/hour/direction."],
]);
TQ("its", "Active mobility (walking, cycling)", [
  ["Active mobility means", "walking and cycling", "driving", "flying", "riding buses only", "Human-powered travel."],
  ["Protected bike lanes are separated from traffic by", "physical barriers", "paint only", "nothing", "signs only", "Safer cycling."],
  ["A comfortable walking distance to transit is about", "400–800 m", "5 km", "50 m", "10 km", "5–10 minutes."],
  ["Sidewalk clear width should allow", "two wheelchairs to pass (about 1.8 m or more)", "one person only", "cars", "nothing", "Accessibility."],
  ["Active transport benefits include", "health, lower emissions and less congestion", "more pollution", "more traffic", "nothing", "Co-benefits."],
]);
TQ("its", "Smart city & transport planning", [
  ["A smart city uses", "data and technology to improve services", "only more roads", "no planning", "paper records only", "Integrated systems."],
  ["Mobility as a Service (MaaS) offers", "one platform to plan and pay for many modes", "only taxis", "only parking", "nothing", "Integration."],
  ["Transit-oriented development puts", "dense mixed use near stations", "malls far from transit", "parking only", "farms", "Less car use."],
  ["Open data helps", "developers build apps and improve transparency", "hide data", "slow services", "nothing", "Public information."],
  ["Digital twins of cities are", "virtual models updated with real data", "paper maps", "photos only", "statues", "Simulation and planning."],
]);
