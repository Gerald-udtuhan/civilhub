// CivilHub — topic quiz questions (graduate): Performance-Based Seismic Design, Advanced Soil Mechanics &
// Soil Dynamics, Advanced Hydraulics & Hydrologic Modeling, Advanced Construction & Project Management.
TQ("pbsd", "Performance objectives & levels (IO, LS, CP)", [
  ["Immediate Occupancy (IO) means", "minor damage; the building can be used right away", "collapse", "major damage but standing", "no structure", "Lowest damage level."],
  ["Life Safety (LS) means", "significant damage but low risk to life", "no damage", "total collapse", "fully operational", "Typical code target."],
  ["Collapse Prevention (CP) means", "severe damage, the structure is just standing", "no damage", "operational", "minor cracks", "On the verge of collapse."],
  ["A performance objective pairs", "a performance level with a hazard level", "a cost with a schedule", "a material with a load", "a soil with a footing", "e.g. LS at BSE-1."],
  ["Essential facilities (hospitals) usually target", "higher performance (e.g. IO) at design events", "CP only", "no objective", "lower than houses", "Must stay functional."],
]);
TQ("pbsd", "Seismic hazard analysis (PSHA & DSHA)", [
  ["PSHA combines", "all sources, magnitudes and distances with their probabilities", "one scenario earthquake", "only historical records", "wind data", "Hazard curve."],
  ["DSHA uses", "a chosen scenario earthquake (e.g. maximum on a nearby fault)", "probabilities of all events", "only soil data", "random loads", "Deterministic."],
  ["2% probability of exceedance in 50 years corresponds to about", "2475-year return period", "475 years", "72 years", "100 years", "MCE level."],
  ["A hazard curve plots", "annual exceedance rate vs ground-motion intensity", "time vs acceleration", "period vs displacement", "cost vs damage", "PSHA output."],
  ["Deaggregation of PSHA shows", "which magnitude–distance pairs dominate the hazard", "the soil profile", "building periods", "the cost", "Used for record selection."],
]);
TQ("pbsd", "Ground motion selection & scaling", [
  ["Records are usually selected to match", "magnitude, distance, site and spectral shape", "colour", "the building owner", "the record name", "Hazard-consistent."],
  ["ASCE 7-16 response history analysis requires at least", "11 ground motions", "1", "3", "100", "Average response used."],
  ["Spectral matching", "modifies a record so its spectrum matches the target", "adds noise", "removes peaks only", "scales time", "Wavelet adjustments."],
  ["Amplitude scaling", "multiplies the record by a constant factor", "changes its duration", "filters frequencies", "rotates it", "Keeps shape."],
  ["Near-fault records may contain", "velocity pulses", "no motion", "only vertical shaking", "long silence", "Directivity effects."],
]);
TQ("pbsd", "Nonlinear static (pushover) analysis", [
  ["Pushover applies", "monotonically increasing lateral loads", "dynamic records", "only gravity", "cyclic loads", "Capacity curve."],
  ["The pushover output is a", "base shear vs roof displacement curve", "hazard curve", "time history", "fragility curve", "Capacity curve."],
  ["Pushover works best for structures", "dominated by the first mode", "with many important higher modes", "of any height equally", "with no stiffness", "Limitation."],
  ["The target displacement is the", "expected roof displacement under the design earthquake", "yield displacement", "zero point", "elastic limit", "ASCE 41 coefficient method."],
  ["Capacity spectrum method (ATC-40) intersects", "the capacity curve with a reduced demand spectrum", "two hazard curves", "two mode shapes", "cost and time", "Performance point."],
]);
TQ("pbsd", "Nonlinear response history analysis", [
  ["NLRHA integrates the equations of motion", "step by step with nonlinear member models", "using modal superposition", "statically", "once", "Most rigorous."],
  ["Results of NLRHA are usually taken as", "the mean (or median) of the record set", "the maximum of one record", "the first record only", "zero", "With dispersion."],
  ["Inherent damping in NLRHA is often modelled as", "Rayleigh damping (mass + stiffness proportional)", "zero", "100%", "friction only", "Watch spurious damping."],
  ["Residual drift after an earthquake indicates", "permanent deformation and repairability", "elastic behaviour", "no damage", "wind effect", "Repair decisions."],
  ["A common software for NLRHA research is", "OpenSees", "AutoCAD", "Excel only", "HEC-RAS", "Open-source framework."],
]);
TQ("pbsd", "Capacity design & ductility", [
  ["Strong column–weak beam ensures", "hinges form in beams, not columns", "columns yield first", "no hinges", "brittle failure", "Avoids storey mechanism."],
  ["Capacity design protects brittle actions (e.g. shear) by designing them for", "the overstrength of ductile elements", "the elastic load only", "half the load", "zero", "Probable moment."],
  ["NSCP/ACI requires ΣMnc ≥", "(6/5)ΣMnb at beam–column joints", "ΣMnb", "0.5ΣMnb", "2ΣMnb", "Column-to-beam ratio 1.2."],
  ["Overstrength factor Ω0 is used for", "elements that must stay elastic (e.g. collectors)", "wind design", "deflection limits", "fire", "Amplified seismic load."],
  ["A ductile system can be designed with", "a larger response modification factor R", "R = 1 always", "a smaller R", "no R", "Inelastic energy dissipation."],
]);
TQ("pbsd", "Hysteresis & plastic hinge modeling", [
  ["A hysteresis loop shows", "force vs deformation under cyclic loading", "time vs force", "stress vs time", "cost vs damage", "Energy dissipated = loop area."],
  ["Pinching in hysteresis is typical of", "RC members with shear cracking or bond slip", "ideal steel", "rubber", "glass", "Narrow loops."],
  ["Lumped plasticity models place nonlinearity", "at member ends (hinges)", "everywhere uniformly", "in the soil", "nowhere", "Concentrated hinges."],
  ["Fibre models", "divide the section into fibres with uniaxial material laws", "use one spring", "ignore materials", "model only shear", "Distributed plasticity."],
  ["Strength and stiffness degradation are captured by models like", "Ibarra–Medina–Krawinkler", "Hooke", "Mohr", "Manning", "Deteriorating hysteresis."],
]);
TQ("pbsd", "Fragility curves & loss estimation", [
  ["A fragility curve gives", "probability of reaching a damage state vs intensity", "the hazard curve", "the cost per m²", "the period", "Lognormal CDF."],
  ["Fragility curves are usually", "lognormal", "linear", "uniform", "step functions only", "Median θ and dispersion β."],
  ["FEMA P-58 estimates", "repair cost, repair time and casualties", "only base shear", "soil type", "wind speed", "Performance in consequences."],
  ["Expected annual loss combines", "hazard, fragility and consequence", "only the hazard", "only the cost", "drift limits", "Risk integration."],
  ["Dispersion β represents", "uncertainty in capacity and demand", "the median", "the mean drift", "the building height", "Spread of the curve."],
]);
TQ("pbsd", "Guidelines: ASCE 41, FEMA P-58, TBI", [
  ["ASCE 41 is used for", "seismic evaluation and retrofit of existing buildings", "new wind design", "bridge loads", "soil classification", "Performance-based."],
  ["FEMA P-58 is", "a methodology for seismic performance assessment in losses", "a building code", "a soil test", "a fire code", "Next-generation PBEE."],
  ["The PEER TBI guidelines are for", "tall buildings", "houses", "bridges", "dams", "Tall Buildings Initiative."],
  ["Performance-based designs usually require", "independent peer review", "no review", "only the owner's approval", "a fire test", "Checks assumptions."],
  ["In ASCE 41, acceptance criteria are given as", "plastic rotation or force limits per performance level", "colour codes", "costs", "times", "Component checks."],
]);

TQ("advsoil", "Stress paths (p–q space)", [
  ["In triaxial tests, p′ is", "(σ1′ + 2σ3′)/3", "σ1′ − σ3′", "σ1′/σ3′", "σ3′", "Mean effective stress."],
  ["q is", "σ1′ − σ3′", "(σ1′ + σ3′)/2", "σ3′", "σ1′ + σ3′", "Deviator stress."],
  ["A drained compression test (σ3 constant) follows a path with slope", "3 (Δq/Δp′ = 3)", "1", "0", "infinite", "Δp′ = Δq/3."],
  ["An undrained test on normally consolidated clay shows", "p′ decreasing as q rises (positive pore pressure)", "p′ increasing", "no change", "q falling", "Contractive."],
  ["The MIT stress path uses", "s′ = (σ1′ + σ3′)/2 and t = (σ1′ − σ3′)/2", "p′ and q", "e and log p", "τ and σ", "Lambe's notation."],
]);
TQ("advsoil", "Critical state soil mechanics", [
  ["At the critical state, soil shears with", "no change in volume or stress", "increasing volume", "decreasing strength", "zero stress", "Ultimate state."],
  ["M for φ′ = 30° (compression)", "1.2", "0.5", "1.5", "2.0", "6 sin30°/(3 − sin30°) = 3/2.5."],
  ["Dense sand (dry of critical) tends to", "dilate", "contract", "liquefy", "creep only", "Peak then softening."],
  ["Loose sand (wet of critical) tends to", "contract", "dilate", "harden infinitely", "crack", "Positive pore pressure undrained."],
  ["The parameter λ is the slope of", "the normal consolidation line in v–ln p′", "the CSL in p′–q", "the swelling line", "Mohr envelope", "Compressibility."],
]);
TQ("advsoil", "Constitutive models (Mohr-Coulomb, Cam-clay)", [
  ["Mohr-Coulomb is", "linear elastic–perfectly plastic", "hardening", "viscous", "elastic only", "c′ and φ′."],
  ["Modified Cam-clay has a yield surface shaped as", "an ellipse in p′–q", "a straight line", "a circle centred at origin", "a hexagon", "Roscoe & Burland."],
  ["Cam-clay hardening depends on", "plastic volumetric strain", "temperature", "time only", "shear strain only", "Preconsolidation pressure changes."],
  ["The Hardening Soil model (PLAXIS) improves on Mohr-Coulomb with", "stress-dependent stiffness", "zero stiffness", "fluid flow only", "no plasticity", "E50, Eoed, Eur."],
  ["Overconsolidation ratio OCR =", "σ′p / σ′v0", "σ′v0 / σ′p", "e0/ep", "φ′/c′", "Past max over current."],
]);
TQ("advsoil", "Advanced consolidation & secondary compression", [
  ["Secondary compression occurs", "after primary consolidation, at constant effective stress", "before loading", "only in sand", "during excavation", "Creep."],
  ["Cα for organic soils is", "high", "zero", "negative", "the same as sand", "Peats creep a lot."],
  ["Radial consolidation theory (Barron) applies to", "vertical drains", "raft footings", "sand only", "piles in rock", "PVDs."],
  ["Large-strain consolidation (Gibson) is needed for", "very soft soils with large settlement", "rock", "dense sand", "small loads", "Nonlinear geometry."],
  ["Cα/Cc for most inorganic clays is about", "0.04 ± 0.01", "0.5", "1.0", "0.001", "Mesri's ratio."],
]);
TQ("advsoil", "Unsaturated soil mechanics", [
  ["Matric suction is", "ua − uw", "uw − ua", "σ − ua", "σ − uw", "Air minus water pressure."],
  ["The soil-water characteristic curve relates", "water content (or saturation) to suction", "load to settlement", "time to settlement", "density to strength", "SWCC."],
  ["Increasing suction generally", "increases shear strength", "reduces strength to zero", "has no effect", "causes liquefaction", "Apparent cohesion."],
  ["Collapsible soils lose volume when", "wetted under load", "dried", "frozen", "compacted", "Loess."],
  ["Expansive clays swell because of", "montmorillonite absorbing water", "sand content", "low plasticity", "organic matter only", "High PI."],
]);
TQ("advsoil", "Wave propagation in soils", [
  ["Body waves in soil are", "P-waves and S-waves", "Love and Rayleigh", "only surface waves", "sound only", "Travel through the ground."],
  ["P-wave velocity is", "greater than S-wave velocity", "less", "equal", "zero in solids", "Compressional is faster."],
  ["Water-saturated soil P-wave velocity is close to", "1500 m/s (water)", "100 m/s", "5000 m/s", "zero", "Water carries P-waves."],
  ["Shear waves cannot pass through a saturated soil's pore", "water", "rock", "clay", "sand", "Fluids have no shear stiffness."],
  ["The MASW/SASW method measures", "Vs profiles from surface waves", "water table", "density only", "permeability", "Non-invasive."],
]);
TQ("advsoil", "Dynamic soil properties (G, damping)", [
  ["Gmax is measured at", "very small strains (< 10⁻⁴ %)", "failure", "large strains", "zero density", "Elastic range."],
  ["As shear strain increases, G/Gmax", "decreases", "increases", "stays at 1", "becomes negative", "Modulus reduction curve."],
  ["As shear strain increases, damping ratio", "increases", "decreases", "is zero", "is constant", "More hysteresis."],
  ["Higher plasticity clays have", "more linear behaviour (G/Gmax stays higher)", "less linear", "no damping", "zero Gmax", "Vucetic & Dobry."],
  ["Resonant column tests measure", "G and damping at small strains", "permeability", "consolidation", "CBR", "Lab dynamic test."],
]);
TQ("advsoil", "Site response analysis", [
  ["1-D equivalent-linear site response is done with", "SHAKE-type programs", "HEC-RAS", "SAP2000 only", "STAAD only", "Iterates G and damping."],
  ["Soft soils amplify", "long-period motion", "only short-period motion", "nothing", "only vertical motion", "Site effects (Mexico 1985)."],
  ["Site period of a 20 m layer with Vs = 200 m/s", "0.4 s", "4 s", "0.1 s", "1 s", "4H/Vs."],
  ["NSCP soil profile SE is", "soft soil", "hard rock", "rock", "very dense soil", "Vs < 180 m/s."],
  ["Nonlinear site response is needed for", "strong shaking of soft soils", "small earthquakes on rock", "wind loads", "static loads", "Large strains."],
]);
TQ("advsoil", "Liquefaction triggering & post-liquefaction behaviour", [
  ["Liquefaction occurs in", "loose saturated sands under cyclic loading", "dry gravel", "stiff clay", "rock", "Pore pressure rise."],
  ["CRR is often estimated from", "SPT (N1)60cs, CPT qc1N or Vs", "Atterberg limits", "Proctor test", "slump", "Field correlations."],
  ["Magnitude scaling factor adjusts CRR to", "magnitude 7.5", "magnitude 5", "magnitude 9", "PGA 1 g", "Reference magnitude."],
  ["Post-liquefaction effects include", "settlement, lateral spreading and loss of bearing", "soil hardening", "higher strength", "no movement", "Damage mechanisms."],
  ["Sand boils indicate", "liquefaction at depth", "dry soil", "frost", "erosion by wind", "Ejected sand."],
]);

TQ("advhyd", "Gradually varied flow computation", [
  ["The direct step method computes", "distance between known depths", "depth at a given distance", "normal depth only", "critical depth only", "Prismatic channels."],
  ["The standard step method computes", "depth at known stations (natural channels)", "time", "slope only", "rainfall", "Used in HEC-RAS."],
  ["On a mild slope", "yn > yc", "yn < yc", "yn = yc", "no normal depth", "Subcritical normal flow."],
  ["An M1 profile occurs", "upstream of a dam on a mild slope", "below a sluice gate", "at a free fall", "on a steep slope", "Backwater curve."],
  ["GVF computations in subcritical flow proceed", "upstream from a downstream control", "downstream", "both ways at once", "from the middle", "Control at downstream."],
]);
TQ("advhyd", "Hydraulic jump & energy dissipators", [
  ["A hydraulic jump forms when flow changes from", "supercritical to subcritical", "subcritical to supercritical", "laminar to turbulent", "steady to unsteady", "Fr1 > 1."],
  ["Energy loss in a jump (rectangular)", "(y2 − y1)³/(4y1y2)", "y2 − y1", "v²/2g", "y1y2", "Head loss."],
  ["A steady jump (best for stilling basins) has Fr1 of about", "4.5–9", "1–1.7", "> 20", "< 1", "USBR classification."],
  ["USBR Type III stilling basins use", "chute blocks, baffle blocks and an end sill", "no blocks", "only riprap", "a pump", "Shorter basin."],
  ["Fr1 = 1 means the jump", "does not form (critical flow)", "is strong", "is steady", "is oscillating", "y2 = y1."],
]);
TQ("advhyd", "Unsteady flow: Saint-Venant equations", [
  ["Saint-Venant equations are", "continuity and momentum for 1-D unsteady open-channel flow", "energy only", "groundwater flow", "pipe flow", "Dynamic wave."],
  ["The kinematic wave approximation keeps", "friction slope = bed slope", "all terms", "inertia only", "pressure only", "Simplest routing."],
  ["The diffusion wave adds", "the pressure (water surface slope) term", "inertia", "nothing", "rain", "Attenuation."],
  ["A dam break is modelled with", "the full dynamic wave equations", "Manning only", "rational method", "Muskingum only", "Rapid changes."],
  ["Unsteady solvers commonly use the", "Preissmann four-point implicit scheme", "Euler explicit only", "Hardy Cross", "Newmark", "HEC-RAS unsteady."],
]);
TQ("advhyd", "Flood routing (Muskingum, kinematic wave)", [
  ["Muskingum routing is a", "hydrologic (storage) method for river reaches", "reservoir level-pool method", "rainfall model", "groundwater model", "S = K[XI + (1 − X)O]."],
  ["Muskingum coefficients satisfy", "C0 + C1 + C2 = 1", "C0 = C1", "C2 = 0", "sum = 0", "Check."],
  ["X = 0 in Muskingum corresponds to", "reservoir-type (level-pool) storage", "pure translation", "no storage", "infinite storage", "Storage depends on outflow only."],
  ["Level-pool reservoir routing uses", "the storage-indication (modified Puls) method", "Muskingum", "SCS-CN", "Manning", "S vs O relation."],
  ["Routing through a reservoir causes", "peak attenuation and delay", "higher peak", "no change", "earlier peak", "Storage effect."],
]);
TQ("advhyd", "Sediment transport", [
  ["Bed load moves", "by rolling, sliding and saltation near the bed", "in suspension", "dissolved", "by wind", "Coarse sediment."],
  ["Suspended load is held up by", "turbulence", "gravity", "friction only", "bed armour", "Fine sediment."],
  ["Incipient motion is predicted with the", "Shields diagram", "Moody diagram", "IDF curve", "flow net", "Critical shear."],
  ["Reservoir sedimentation reduces", "storage capacity", "evaporation", "dam height", "rainfall", "Dead storage fills."],
  ["Local scour at bridge piers is estimated with", "HEC-18 methods", "rational method", "Proctor test", "Hazen-Williams", "FHWA guidance."],
]);
TQ("advhyd", "Rainfall-runoff models (SCS-CN, unit hydrograph)", [
  ["Higher curve number means", "more runoff", "less runoff", "no runoff", "more infiltration", "CN up to 100."],
  ["Initial abstraction in SCS-CN is usually taken as", "0.2S", "0.5S", "S", "0", "Ia = 0.2S."],
  ["A unit hydrograph is the runoff from", "1 unit (e.g. 1 cm) of effective rain over a given duration", "1 hour of any rain", "1 km² only", "baseflow", "Linear system."],
  ["The SCS dimensionless unit hydrograph has time to peak", "tp = D/2 + tlag", "tp = D", "tp = 2tlag", "tp = tc", "Synthetic UH."],
  ["A synthetic unit hydrograph is used when", "no streamflow records exist", "records are perfect", "rain is zero", "flow is steady", "Ungauged basins."],
]);
TQ("advhyd", "Flood frequency analysis (Gumbel, log-Pearson III)", [
  ["The US standard flood frequency distribution (Bulletin 17) is", "log-Pearson Type III", "Gumbel", "normal", "uniform", "Uses log skew."],
  ["Gumbel K_T for T = 2.33 years is about", "0 (mean annual flood)", "1", "−1", "3", "Mean of Gumbel."],
  ["Annual maximum series takes", "the largest flow of each year", "all peaks above a threshold", "daily flows", "monthly means", "AMS."],
  ["Probability that a 100-year flood occurs at least once in 100 years", "about 63%", "100%", "1%", "50%", "1 − 0.99¹⁰⁰."],
  ["Plotting position (Weibull)", "P = m/(n + 1)", "P = m/n", "P = n/m", "P = 1/m", "Rank m."],
]);
TQ("advhyd", "Groundwater flow modeling", [
  ["The standard groundwater flow code is", "MODFLOW", "HEC-RAS", "SWMM", "SAP2000", "USGS finite difference."],
  ["Transmissivity T =", "K b (hydraulic conductivity × aquifer thickness)", "K/b", "S/b", "Q/A", "m²/day."],
  ["Storativity of confined aquifers is", "very small (10⁻⁵–10⁻³)", "about 0.2", "1", "0", "Elastic storage."],
  ["Specific yield applies to", "unconfined aquifers", "confined aquifers", "aquitards only", "rock only", "Drainable porosity."],
  ["Theis equation describes", "unsteady drawdown around a pumped well", "steady flow", "river routing", "infiltration", "Well function W(u)."],
]);
TQ("advhyd", "HEC-HMS & HEC-RAS modeling", [
  ["HEC-HMS simulates", "rainfall-runoff in watersheds", "river water levels", "groundwater", "structural loads", "Hydrologic Modeling System."],
  ["HEC-RAS simulates", "river hydraulics (water surface profiles, floods)", "watershed rainfall", "pavements", "traffic", "River Analysis System."],
  ["HEC-RAS 2-D is used for", "floodplain inundation mapping", "beam design", "soil tests", "pumps only", "Shallow water equations."],
  ["Manning's n in HEC-RAS is set for", "the channel and the overbanks", "only the bridge", "rain", "soil depth", "Roughness."],
  ["HEC models are", "free software from the US Army Corps of Engineers", "paid PH software", "spreadsheets", "drawings", "Hydrologic Engineering Center."],
]);

TQ("advcm", "Advanced CPM & resource leveling", [
  ["Resource leveling", "shifts activities within float to smooth resource use", "shortens the project always", "adds activities", "ignores float", "Smoother histogram."],
  ["Resource-constrained scheduling may", "extend the project duration", "always shorten it", "remove the critical path", "eliminate costs", "Limited crews."],
  ["In CPM, free float of an activity is", "delay allowed without delaying the next activity's early start", "total project float", "zero always", "the critical path length", "FF = ES(next) − EF."],
  ["Crashing reduces duration by", "adding resources to critical activities at least cost", "removing activities", "adding float", "delaying payments", "Time–cost trade-off."],
  ["Fast-tracking means", "overlapping activities normally done in sequence", "adding overtime", "cancelling work", "changing materials", "Increases risk."],
]);
TQ("advcm", "PERT & schedule risk (Monte Carlo)", [
  ["PERT uses", "optimistic, most likely and pessimistic durations", "only one duration", "costs only", "resources only", "Three-point estimate."],
  ["a = 4, m = 6, b = 14 days. te", "7 days", "6 days", "8 days", "24 days", "(4 + 24 + 14)/6."],
  ["PERT variance for a = 4 and b = 14 days", "2.78 days²", "10 days²", "1.67 days²", "100 days²", "((14 − 4)/6)²."],
  ["Monte Carlo simulation gives", "a probability distribution of project finish dates", "one exact date", "the cost only", "nothing useful", "Many iterations."],
  ["Merge bias means", "parallel paths make the expected finish later than the single critical path suggests", "paths merge into one", "costs go down", "float increases", "PERT underestimates."],
]);
TQ("advcm", "Earned value management", [
  ["Earned value (EV) is", "the budgeted cost of work actually performed", "the actual cost", "the planned cost", "the profit", "BCWP."],
  ["CPI = 1.1 means", "under budget", "over budget", "behind schedule", "ahead of schedule", "More value per peso spent."],
  ["SPI = 0.8 means", "behind schedule", "ahead", "under budget", "over budget", "Only 80% of planned work done."],
  ["To-complete performance index (TCPI) is", "(BAC − EV)/(BAC − AC)", "EV/AC", "EV/PV", "AC/EV", "Efficiency needed for the rest."],
  ["Variance at completion VAC =", "BAC − EAC", "EAC − BAC", "EV − AC", "PV − EV", "Expected overrun if negative."],
]);
TQ("advcm", "Construction risk management", [
  ["Risk management steps", "identify, analyse, respond, monitor", "plan, build, sell", "design, bid, build", "hire, fire, pay", "Risk cycle."],
  ["Risk responses for threats", "avoid, transfer, mitigate, accept", "ignore only", "double the price", "delay forever", "PMBOK."],
  ["Buying insurance is an example of", "transferring risk", "avoiding risk", "accepting risk", "mitigating risk", "Shift to another party."],
  ["A risk register records", "risks, owners, probability, impact and responses", "payroll", "drawings", "materials stock", "Living document."],
  ["Contingency reserves cover", "known risks (identified)", "nothing", "profit", "taxes", "Management reserve covers unknowns."],
]);
TQ("advcm", "Lean construction & Last Planner", [
  ["Lean construction aims to", "maximise value and minimise waste", "maximise inventory", "add steps", "increase rework", "From Toyota production."],
  ["The Last Planner System uses", "master, phase (pull), look-ahead and weekly work plans", "only a Gantt chart", "no planning", "cost only", "Collaborative planning."],
  ["PPC measures", "percent of planned tasks completed in the week", "profit", "cost variance", "safety", "Reliability of planning."],
  ["Pull planning works", "backward from a milestone", "forward from today only", "randomly", "without trades", "Handoffs defined."],
  ["Takt planning", "sets a steady work rhythm through zones", "removes schedules", "increases batch sizes", "stops work", "Flow."],
]);
TQ("advcm", "Contracts, claims & delays (FIDIC)", [
  ["FIDIC Red Book is for", "construction designed by the employer", "design-build", "EPC turnkey", "consultancy only", "Measurement contract."],
  ["FIDIC Yellow Book is for", "plant and design-build", "employer design", "short contracts", "consultants", "Contractor designs."],
  ["An excusable compensable delay entitles the contractor to", "time and money", "nothing", "time only", "penalties", "Employer-caused."],
  ["Concurrent delay is", "two or more delays overlapping in time", "a delay after completion", "an early finish", "a weather report", "Complex apportionment."],
  ["FIDIC 2017 requires a notice of claim within", "28 days of becoming aware", "1 year", "7 days", "no limit", "Time bar."],
]);
TQ("advcm", "Construction productivity & methods improvement", [
  ["Productivity is", "output per unit of input (e.g. m³ per man-hour)", "cost per day", "number of workers", "project length", "Efficiency."],
  ["Work sampling estimates", "the proportion of time spent on direct work", "material strength", "soil type", "concrete slump", "Random observations."],
  ["Learning curve effect means", "repeated tasks get faster", "tasks get slower", "no change", "cost increases", "Repetition."],
  ["Prefabrication and modular construction improve", "speed and quality control", "rework", "site congestion", "waste", "Off-site work."],
  ["Overtime for long periods usually", "reduces productivity", "increases it forever", "has no effect", "eliminates fatigue", "Fatigue."],
]);
TQ("advcm", "Safety management systems", [
  ["ISO 45001 is the standard for", "occupational health and safety management", "quality", "environment", "energy", "OH&S."],
  ["The hierarchy of controls starts with", "elimination", "PPE", "training", "signs", "Most effective first."],
  ["PPE in the hierarchy of controls is", "the last line of defence", "the first", "not needed", "optional always", "Least effective."],
  ["A job hazard analysis (JHA)", "breaks a task into steps and lists hazards and controls", "is a cost report", "is a drawing", "checks soil", "Planning tool."],
  ["Leading safety indicators include", "near-miss reports and inspections", "lost-time injuries", "fatalities", "fines", "Measured before incidents."],
]);
TQ("advcm", "BIM 4D/5D & digital construction", [
  ["In digital construction, the 4th BIM dimension is", "time (schedule) to the 3-D model", "cost", "energy", "facility data", "Construction sequencing."],
  ["In digital construction, the 5th BIM dimension is", "cost", "time", "sustainability", "safety", "Quantities to estimates."],
  ["BIM clash detection during coordination finds", "conflicts between disciplines before construction", "cost overruns", "weather delays", "payroll errors", "e.g. pipe through a beam."],
  ["A digital twin is", "a live digital model linked to the real asset's data", "a CAD drawing", "a 2-D plan", "a copy of a file", "Sensors and models."],
  ["Reality capture uses", "laser scanning and photogrammetry (drones)", "only tape measures", "hand sketches", "no data", "Point clouds."],
]);
