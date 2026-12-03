// CivilHub — topic quiz questions: Environmental, Physics, Chemistry, Statistics, Numerical Methods.
TQ("env", "Water quality parameters", [
  ["Turbidity is measured in", "NTU", "mg/L", "pH units", "°C", "Nephelometric turbidity units."],
  ["Total dissolved solids are usually given in", "mg/L", "NTU", "m³/s", "kPa", "Concentration."],
  ["PNSDW limit of turbidity for drinking water", "5 NTU", "50 NTU", "0.01 NTU", "100 NTU", "Philippine National Standards for Drinking Water 2017."],
  ["Coliform bacteria indicate", "faecal contamination", "hardness", "acidity", "colour", "Indicator organisms."],
  ["pH range commonly allowed for drinking water", "6.5–8.5", "2–4", "10–12", "0–14", "PNSDW / WHO guide."],
]);
TQ("env", "Water treatment (coagulation, sedimentation, filtration)", [
  ["The common coagulant in water treatment", "alum (aluminium sulfate)", "chlorine", "lime only", "sodium chloride", "Neutralises particle charges."],
  ["Flocculation is", "gentle mixing to grow flocs", "rapid mixing", "filtration", "disinfection", "After coagulation."],
  ["Rapid sand filters run at about", "5–15 m/h", "0.1 m/h", "100 m/h", "0.01 m/h", "Slow sand filters ~0.1–0.4 m/h."],
  ["Filters are cleaned by", "backwashing", "chlorination", "aeration", "settling", "Reverse flow."],
  ["The usual treatment order", "coagulation → flocculation → sedimentation → filtration → disinfection", "filtration → coagulation → disinfection", "disinfection first", "sedimentation → coagulation", "Conventional train."],
]);
TQ("env", "Wastewater characteristics", [
  ["Typical BOD₅ of medium-strength domestic sewage", "about 200 mg/L", "2 mg/L", "2000 mg/L", "20,000 mg/L", "Metcalf & Eddy."],
  ["COD is usually ___ BOD", "higher than", "lower than", "equal to", "zero compared to", "COD oxidises more matter."],
  ["Suspended solids are removed mainly by", "sedimentation", "chlorination", "aeration only", "pH adjustment", "Primary treatment."],
  ["Nitrogen and phosphorus in effluent cause", "eutrophication", "hardness", "corrosion", "acid rain", "Algal blooms."],
  ["Wastewater flow is often taken as ___ of water supply", "60–85%", "10%", "150%", "5%", "Part is lost to use."],
]);
TQ("env", "BOD & DO", [
  ["BOD₅ means", "oxygen used by microbes in 5 days at 20 °C", "dissolved oxygen", "chemical oxygen demand", "5 mg/L oxygen", "Standard test."],
  ["BOD at time t", "BODt = L₀(1 − e^{−kt})", "BODt = L₀e^{−kt}", "BODt = kt", "BODt = L₀/t", "First-order reaction."],
  ["Saturation DO of fresh water at 20 °C", "about 9.1 mg/L", "1 mg/L", "20 mg/L", "50 mg/L", "Decreases with temperature."],
  ["The Streeter-Phelps equation models", "the DO sag downstream of a discharge", "BOD in lab", "settling", "chlorine decay", "Oxygen sag curve."],
  ["Sample diluted 1:20 shows DO drop from 8 to 4 mg/L in 5 days. BOD₅", "80 mg/L", "4 mg/L", "20 mg/L", "160 mg/L", "(8 − 4) × 20."],
]);
TQ("env", "Sedimentation basins", [
  ["Overflow rate (surface loading)", "Q/As", "Q/V", "V/Q", "As/Q", "Particles with vs ≥ Q/A are removed."],
  ["Detention time", "t = V/Q", "t = Q/V", "t = A/Q", "t = QV", "Basin volume / flow."],
  ["Stokes' law: settling velocity is proportional to", "d²", "d", "1/d", "d³", "Laminar settling of spheres."],
  ["Q = 4000 m³/d, basin area 100 m². Overflow rate", "40 m/d", "400 m/d", "4 m/d", "0.4 m/d", "4000/100."],
  ["Basin 500 m³, Q = 250 m³/h. Detention time", "2 h", "0.5 h", "4 h", "1 h", "500/250."],
]);
TQ("env", "Solid waste management", [
  ["RA 9003 is the", "Ecological Solid Waste Management Act", "Clean Water Act", "Clean Air Act", "Building Code", "2000."],
  ["RA 9003 prohibits", "open dumpsites", "sanitary landfills", "composting", "recycling", "Required closure of open dumps."],
  ["MRF stands for", "materials recovery facility", "municipal refuse fill", "main road facility", "mass removal factor", "Sorting and recovery."],
  ["The preferred waste hierarchy starts with", "reduce", "landfill", "incinerate", "dump", "Reduce, reuse, recycle, recover, dispose."],
  ["Leachate is", "liquid that drains through waste", "landfill gas", "compost", "ash", "Needs collection and treatment."],
]);
TQ("env", "Plumbing basics", [
  ["The National Plumbing Code of the PH is", "RA 1378 (revised 1999)", "PD 1096", "RA 9003", "RA 6541", "Plumbing law."],
  ["A trap seal prevents", "sewer gas from entering the building", "water hammer", "freezing", "backflow of clean water", "Water seal 50–100 mm."],
  ["Vent pipes", "protect trap seals and let gases escape", "carry water supply", "store water", "drain rain only", "Balance air pressure."],
  ["Fixture units measure", "the load a fixture puts on the drainage system", "water pressure", "pipe length", "cost", "Used to size pipes."],
  ["Minimum slope for horizontal drainage pipes (≤ 75 mm) is commonly", "2% (¼ in/ft)", "0.1%", "10%", "0%", "Self-cleansing flow."],
]);
TQ("env", "Water distribution & sewer networks", [
  ["The Hazen-Williams formula is used for", "water main head loss", "open channels", "groundwater", "sediment", "hf with C factor."],
  ["Minimum self-cleansing velocity in sewers", "about 0.6 m/s", "3 m/s", "0.05 m/s", "10 m/s", "Prevents deposits."],
  ["Sewers are usually designed to flow", "partly full (gravity)", "under high pressure", "empty", "always full", "Air space above."],
  ["Manholes are placed at", "changes in direction, grade or size, and at intervals", "every 1 m", "only at the outfall", "only at houses", "Access for cleaning."],
  ["A grid (looped) distribution system", "supplies water from more than one direction", "has dead ends only", "is cheaper than branching always", "has no valves", "More reliable."],
]);
TQ("env", "Activated sludge & stabilization ponds", [
  ["F/M ratio is", "food to microorganism ratio", "flow to mass ratio", "filter to media ratio", "flocs per metre", "BOD load / MLVSS mass."],
  ["MLSS stands for", "mixed liquor suspended solids", "maximum load sewage solids", "minimum level settling speed", "mean liquid solids", "Biomass in the aeration tank."],
  ["Sludge volume index measures", "sludge settleability", "BOD", "flow", "pH", "SVI = settled vol (mL/L) × 1000 / MLSS (mg/L)."],
  ["Facultative ponds have", "an aerobic top and anaerobic bottom", "only anaerobic zones", "mechanical aerators always", "no algae", "Algae make oxygen near the surface."],
  ["Mean cell residence time (sludge age) controls", "process stability and nitrification", "colour", "turbidity of inflow", "pipe size", "θc."],
]);
TQ("env", "Hardness & softening", [
  ["Hardness is mainly caused by", "calcium and magnesium ions", "sodium", "chloride", "iron only", "Multivalent cations."],
  ["Hardness is expressed as mg/L of", "CaCO₃", "NaCl", "CaO", "MgSO₄", "Common basis."],
  ["Water above about ___ mg/L as CaCO₃ is very hard", "300", "10", "50", "1", "0–75 soft, 75–150 moderate, 150–300 hard."],
  ["Lime-soda softening removes", "carbonate and non-carbonate hardness", "only colour", "bacteria", "turbidity only", "Precipitates CaCO₃ and Mg(OH)₂."],
  ["Ion exchange softening swaps Ca and Mg for", "sodium", "chlorine", "iron", "carbon", "Zeolite or resin."],
]);
TQ("env", "Disinfection & chlorination", [
  ["Chlorine demand =", "dose − residual", "dose + residual", "residual − dose", "dose only", "Chlorine used up."],
  ["Breakpoint chlorination ensures", "free chlorine residual", "zero chlorine", "only combined chlorine", "no taste", "Beyond the breakpoint."],
  ["The most effective form of free chlorine is", "HOCl", "OCl⁻", "Cl⁻", "NH₂Cl", "Favoured at lower pH."],
  ["CT concept is", "concentration × contact time", "colour × turbidity", "chlorine × temperature", "cost × time", "Disinfection credit."],
  ["Dose 2 mg/L, residual 0.5 mg/L. Chlorine demand", "1.5 mg/L", "2.5 mg/L", "0.5 mg/L", "4 mg/L", "2 − 0.5."],
]);

TQ("physics", "Vectors & kinematics", [
  ["A scalar has", "magnitude only", "magnitude and direction", "direction only", "no units", "Speed, mass, time."],
  ["Displacement after walking 3 m east then 4 m north", "5 m", "7 m", "1 m", "12 m", "√(9 + 16)."],
  ["Average speed for 100 km in 2 h", "50 km/h", "200 km/h", "100 km/h", "25 km/h", "Distance/time."],
  ["Free-fall acceleration near Earth", "9.81 m/s²", "1.62 m/s²", "98.1 m/s²", "0", "g."],
  ["A ball thrown up at 15 m/s reaches its top in", "1.53 s", "3.06 s", "15 s", "0.65 s", "t = v/g."],
]);
TQ("physics", "Newton's laws", [
  ["Newton's first law is the law of", "inertia", "acceleration", "action-reaction", "gravitation", "Bodies keep their state of motion."],
  ["Action and reaction forces act on", "different bodies", "the same body", "nothing", "only moving bodies", "Third law."],
  ["Weight of a 60 kg person", "588.6 N", "60 N", "6.12 N", "600 kg", "W = mg."],
  ["Net force on a body moving at constant velocity", "zero", "mg", "ma > 0", "infinite", "a = 0."],
  ["Universal gravitation", "F = Gm₁m₂/r²", "F = Gm₁m₂/r", "F = mg r", "F = G/r²", "Inverse-square law."],
]);
TQ("physics", "Work, energy & power", [
  ["1 watt equals", "1 J/s", "1 N·m", "1 kg·m/s", "1 J·s", "SI unit of power."],
  ["Work done by a 50 N force over 4 m in its direction", "200 J", "12.5 J", "54 J", "46 J", "W = Fd."],
  ["1 horsepower ≈", "746 W", "1000 W", "550 W", "100 W", "Imperial hp."],
  ["A motor lifts 100 kg by 10 m in 20 s. Power", "490.5 W", "9810 W", "50 W", "981 W", "mgh/t = 9810/20."],
  ["Energy cannot be created or destroyed. This is the", "law of conservation of energy", "first law of motion", "Hooke's law", "Ohm's law", "Energy only changes form."],
]);
TQ("physics", "Momentum & collisions", [
  ["Momentum is", "mass × velocity", "mass × acceleration", "force × distance", "½mv²", "p = mv."],
  ["In all collisions (isolated system) ___ is conserved", "momentum", "kinetic energy", "speed", "shape", "KE only in elastic ones."],
  ["A 0.1 kg ball at 20 m/s is caught and stopped in 0.05 s. Average force", "40 N", "2 N", "100 N", "4 N", "Δp/Δt = 2/0.05."],
  ["A gun recoils because of", "conservation of momentum", "friction", "gravity", "air pressure", "Bullet forward, gun back."],
  ["Coefficient of restitution for a perfectly inelastic collision", "0", "1", "0.5", "−1", "Bodies stick."],
]);
TQ("physics", "Rotational motion", [
  ["Angular momentum", "L = Iω", "L = mv", "L = ½Iω²", "L = τt²", "Rotational analogue."],
  ["A skater pulls in their arms and spins faster because", "angular momentum is conserved and I decreases", "energy is created", "torque increases", "friction drops", "Iω constant."],
  ["Torque", "τ = rF sin θ", "τ = F/r", "τ = mv", "τ = r/F", "Moment of force."],
  ["Moment of inertia of a thin ring about its axis", "mr²", "½mr²", "⅖mr²", "⅓mr²", "All mass at radius r."],
  ["1 revolution equals", "2π rad", "π rad", "360 rad", "1 rad", "Full circle."],
]);
TQ("physics", "Oscillations & waves", [
  ["Period of a simple pendulum", "T = 2π√(L/g)", "T = 2π√(g/L)", "T = L/g", "T = 2πLg", "Small swings."],
  ["Period of a mass-spring system", "T = 2π√(m/k)", "T = 2π√(k/m)", "T = m/k", "T = 2πmk", "Simple harmonic motion."],
  ["Wave speed", "v = fλ", "v = f/λ", "v = λ/f", "v = f + λ", "Frequency × wavelength."],
  ["Period of a 1 m pendulum (g = 9.81)", "2.01 s", "1 s", "6.28 s", "0.5 s", "2π√(1/9.81)."],
  ["Frequency unit", "hertz (1/s)", "metre", "joule", "pascal", "Cycles per second."],
]);
TQ("physics", "Sound", [
  ["Speed of sound in air at 20 °C", "about 343 m/s", "3×10⁸ m/s", "1500 m/s", "34 m/s", "Faster in water (~1480 m/s)."],
  ["Sound is a", "longitudinal mechanical wave", "transverse electromagnetic wave", "light wave", "static pressure", "Needs a medium."],
  ["Doubling the intensity raises the sound level by about", "3 dB", "10 dB", "6 dB", "2 dB", "10 log 2."],
  ["The Doppler effect is a change in", "observed frequency due to relative motion", "amplitude", "medium", "speed of sound", "Approaching = higher pitch."],
  ["Sound level β =", "10 log(I/I₀)", "20 log I", "I/I₀", "log I", "I₀ = 10⁻¹² W/m²."],
]);
TQ("physics", "Heat & thermodynamics", [
  ["Heat to warm 2 kg of water by 10 °C (c = 4.186 kJ/kg·K)", "83.7 kJ", "41.9 kJ", "20 kJ", "8.37 kJ", "Q = mcΔT."],
  ["First law of thermodynamics", "ΔU = Q − W", "ΔU = Q + W only for gases", "Q = W", "S = Q/T", "Energy conservation."],
  ["Absolute zero is", "0 K = −273.15 °C", "0 °C", "−100 °C", "273 °C", "Kelvin scale."],
  ["Latent heat of fusion of ice", "about 334 kJ/kg", "2260 kJ/kg", "4.186 kJ/kg", "100 kJ/kg", "Melting without temperature change."],
  ["Heat transfer through solids mainly by", "conduction", "convection", "radiation", "evaporation", "Fourier's law."],
]);
TQ("physics", "Electricity & circuits", [
  ["Ohm's law", "V = IR", "V = I/R", "P = IR", "R = VI", "Voltage = current × resistance."],
  ["Resistors 4 Ω and 6 Ω in series", "10 Ω", "2.4 Ω", "24 Ω", "1.5 Ω", "Add in series."],
  ["Resistors 4 Ω and 6 Ω in parallel", "2.4 Ω", "10 Ω", "5 Ω", "24 Ω", "(4 × 6)/(4 + 6)."],
  ["Power of a 220 V appliance drawing 5 A", "1100 W", "44 W", "225 W", "2200 W", "P = VI."],
  ["Unit of electric charge", "coulomb", "ampere", "volt", "ohm", "1 C = 1 A·s."],
]);
TQ("physics", "Magnetism", [
  ["Force on a current-carrying wire in a magnetic field", "F = BIL sin θ", "F = BI/L", "F = qE", "F = B/IL", "Motor effect."],
  ["Unit of magnetic flux density", "tesla", "weber", "henry", "farad", "1 T = 1 Wb/m²."],
  ["Faraday's law says induced emf is proportional to", "rate of change of magnetic flux", "current", "resistance", "charge", "ε = −dΦ/dt."],
  ["Like magnetic poles", "repel", "attract", "do nothing", "cancel", "Unlike poles attract."],
  ["A transformer works on", "electromagnetic induction", "electrostatics", "Ohm's law only", "thermal expansion", "Needs AC."],
]);
TQ("physics", "Optics", [
  ["Speed of light in vacuum", "3×10⁸ m/s", "343 m/s", "3×10⁵ m/s", "1500 m/s", "c."],
  ["Snell's law", "n₁ sin θ₁ = n₂ sin θ₂", "n₁θ₁ = n₂θ₂", "n = c × v", "sin θ = n", "Refraction."],
  ["Index of refraction", "n = c/v", "n = v/c", "n = cv", "n = λf", "Always ≥ 1."],
  ["Thin lens equation", "1/f = 1/do + 1/di", "f = do + di", "1/f = do − di", "f = do di", "Gaussian form."],
  ["Total internal reflection needs light going from", "a denser to a less dense medium beyond the critical angle", "air to glass", "any medium", "vacuum to water", "Fibre optics."],
]);

TQ("chem", "Matter & measurement", [
  ["A pure substance made of one kind of atom is", "an element", "a compound", "a mixture", "a solution", "e.g. iron."],
  ["Density =", "mass/volume", "volume/mass", "mass × volume", "weight/area", "kg/m³."],
  ["Number of significant figures in 0.00450", "3", "5", "2", "6", "Leading zeros don't count."],
  ["Concrete is an example of a", "heterogeneous mixture", "pure element", "compound", "solution", "Visible different parts."],
  ["A physical change", "does not create new substances", "creates new substances", "always releases gas", "cannot be reversed", "e.g. melting ice."],
]);
TQ("chem", "Atomic structure & periodic table", [
  ["The atomic number equals the number of", "protons", "neutrons", "nucleons", "electron shells", "Defines the element."],
  ["Mass number =", "protons + neutrons", "protons + electrons", "neutrons only", "electrons only", "Nucleons."],
  ["Elements in the same group have similar", "chemical properties", "masses", "densities", "numbers of neutrons", "Same valence electrons."],
  ["Isotopes differ in the number of", "neutrons", "protons", "electrons in neutral atoms", "shells", "Same element."],
  ["Noble gases are in group", "18", "1", "2", "17", "Full valence shells."],
]);
TQ("chem", "Chemical bonding", [
  ["NaCl is held together by", "ionic bonds", "covalent bonds", "metallic bonds", "hydrogen bonds", "Electron transfer."],
  ["Water molecules are joined to each other by", "hydrogen bonds", "ionic bonds", "metallic bonds", "no forces", "Intermolecular forces."],
  ["A covalent bond is", "a shared pair of electrons", "a transferred electron", "a sea of electrons", "a nuclear force", "Between non-metals."],
  ["Metals conduct electricity because of", "delocalised electrons", "ions in solution", "covalent bonds", "hydrogen bonds", "Metallic bonding."],
  ["The water molecule's shape is", "bent (about 104.5°)", "linear", "tetrahedral at 109.5° exactly", "planar triangle", "Two lone pairs."],
]);
TQ("chem", "Stoichiometry", [
  ["Molar mass of H₂O", "18 g/mol", "16 g/mol", "10 g/mol", "34 g/mol", "2(1) + 16."],
  ["Avogadro's number", "6.022×10²³", "3×10⁸", "9.81", "1.6×10⁻¹⁹", "Particles per mole."],
  ["Moles in 44 g of CO₂", "1", "2", "0.5", "44", "M = 44 g/mol."],
  ["In 2H₂ + O₂ → 2H₂O, moles of O₂ needed for 4 mol H₂", "2", "4", "1", "8", "Ratio 2:1."],
  ["The limiting reactant is", "the one used up first", "the one in excess", "the product", "the catalyst", "It limits the product formed."],
]);
TQ("chem", "Gas laws", [
  ["Ideal gas law", "PV = nRT", "PV = nR/T", "P = nRTV", "PT = nRV", "R = 8.314 J/mol·K."],
  ["Boyle's law (constant T)", "P₁V₁ = P₂V₂", "V/T = const", "P/T = const", "PV = T", "Inverse P–V."],
  ["Charles's law (constant P)", "V₁/T₁ = V₂/T₂", "P₁V₁ = P₂V₂", "PT = const", "V = P", "T in kelvin."],
  ["A gas at 2 atm and 3 L is compressed to 1 L (constant T). New pressure", "6 atm", "0.67 atm", "3 atm", "2 atm", "2(3) = P(1)."],
  ["Molar volume of an ideal gas at STP (0 °C, 1 atm)", "22.4 L", "24.5 L", "1 L", "8.314 L", "Standard value."],
]);
TQ("chem", "Solutions & concentration", [
  ["Molarity", "moles of solute per litre of solution", "grams per litre", "moles per kg solvent", "percent by mass", "mol/L."],
  ["0.5 mol NaCl in 250 mL solution. Molarity", "2 M", "0.5 M", "0.125 M", "1 M", "0.5/0.25."],
  ["1 ppm in water is about", "1 mg/L", "1 g/L", "1 kg/L", "1 µg/L", "Dilute solutions."],
  ["Dilution equation", "M₁V₁ = M₂V₂", "M₁/V₁ = M₂/V₂", "M₁M₂ = V₁V₂", "M = V", "Moles stay the same."],
  ["A saturated solution", "holds the maximum dissolved solute at that temperature", "has no solute", "is always concentrated acid", "boils easily", "Equilibrium."],
]);
TQ("chem", "Acids, bases & pH", [
  ["pH =", "−log[H⁺]", "log[H⁺]", "[H⁺]", "14 + log[OH⁻] only", "Acidity scale."],
  ["pH of a solution with [H⁺] = 10⁻³ M", "3", "−3", "11", "0.001", "−log(10⁻³)."],
  ["pH + pOH =", "14 (at 25 °C)", "7", "1", "0", "Water ionisation."],
  ["A solution with pH 9 is", "basic", "acidic", "neutral", "pure water", "pH > 7."],
  ["Acid + base →", "salt + water", "gas only", "metal + oxygen", "acid only", "Neutralisation."],
]);
TQ("chem", "Electrochemistry & corrosion", [
  ["Corrosion of steel is an", "electrochemical (oxidation) process", "only physical process", "nuclear reaction", "endothermic melting", "Fe → Fe²⁺ + 2e⁻."],
  ["The anode is where", "oxidation happens", "reduction happens", "nothing happens", "electrons are gained", "An Ox, Red Cat."],
  ["Galvanising protects steel with a coat of", "zinc", "copper", "lead", "tin only", "Sacrificial protection."],
  ["Cathodic protection makes the steel the", "cathode", "anode", "electrolyte", "insulator", "Impressed current or sacrificial anodes."],
  ["Chlorides in concrete cause", "rebar corrosion", "faster setting only", "colour change only", "higher strength", "Break the passive layer."],
]);
TQ("chem", "Chemistry of cement & concrete", [
  ["The compound giving early strength in cement", "C₃S (alite)", "C₂S", "C₃A", "C₄AF", "Tricalcium silicate."],
  ["Gypsum is added to cement to", "control setting (prevent flash set)", "colour it", "increase heat", "make it waterproof", "Retards C₃A."],
  ["Hydration of C₃S produces", "C-S-H gel and calcium hydroxide", "only water", "sand", "gypsum", "C-S-H gives strength."],
  ["Low-heat cement has less", "C₃S and C₃A", "C₂S", "gypsum", "iron", "Mass concrete."],
  ["Sulfate-resisting cement has low", "C₃A", "C₃S", "C₂S", "silica", "C₃A reacts with sulfates."],
]);
TQ("chem", "Polymers & construction chemicals", [
  ["Superplasticizers", "greatly reduce water for the same workability", "slow corrosion only", "add air", "colour concrete", "High-range water reducers."],
  ["PVC pipes are made of", "polyvinyl chloride", "polyethylene", "polystyrene", "nylon", "Thermoplastic."],
  ["Epoxy resins are used for", "bonding, injection of cracks and coatings", "making cement", "insulation only", "aggregates", "Thermosetting polymer."],
  ["Thermoplastics", "soften when heated and can be reshaped", "never soften", "are always rubber", "are metals", "e.g. PVC, PE."],
  ["Air-entraining agents improve", "freeze-thaw resistance and workability", "early strength", "density", "steel bond only", "Tiny air bubbles."],
]);

TQ("stats", "Descriptive statistics", [
  ["Standard deviation measures", "spread of data", "central value", "skewness only", "sample size", "Square root of variance."],
  ["Mode of 2, 3, 3, 5, 7", "3", "4", "5", "2", "Most frequent value."],
  ["Range of 4, 9, 2, 11", "9", "11", "7", "2", "11 − 2."],
  ["Coefficient of variation", "s/x̄ × 100%", "x̄/s", "s²", "x̄ − s", "Relative spread."],
  ["Sample variance divides by", "n − 1", "n", "n + 1", "n²", "Unbiased estimate."],
]);
TQ("stats", "Probability rules & Bayes' theorem", [
  ["P(A or B) =", "P(A) + P(B) − P(A and B)", "P(A) + P(B)", "P(A)P(B)", "1 − P(A)", "Addition rule."],
  ["Independent events: P(A and B) =", "P(A)P(B)", "P(A) + P(B)", "P(A|B)", "0", "Multiplication rule."],
  ["Bayes' theorem gives", "P(A|B) = P(B|A)P(A)/P(B)", "P(A|B) = P(A)P(B)", "P(A|B) = P(A) + P(B)", "P(A|B) = 1 − P(B)", "Updating probabilities."],
  ["Complement: P(not A) =", "1 − P(A)", "P(A)", "0", "1 + P(A)", "Total = 1."],
  ["P(A) = 0.3, P(B) = 0.5, independent. P(A and B)", "0.15", "0.8", "0.2", "0.65", "0.3 × 0.5."],
]);
TQ("stats", "Binomial & Poisson distributions", [
  ["Binomial probability", "C(n,x)pˣ(1 − p)ⁿ⁻ˣ", "λˣe^{−λ}/x!", "1/(b − a)", "pˣ", "n independent trials."],
  ["Mean of a binomial distribution", "np", "np(1 − p)", "n/p", "p", "Expected successes."],
  ["Poisson mean and variance are", "both λ", "λ and λ²", "λ and √λ", "0 and λ", "Equal."],
  ["P(exactly 2 heads in 3 tosses)", "3/8", "1/8", "1/2", "1/4", "C(3,2)(0.5)³."],
  ["Poisson λ = 2. P(X = 0)", "0.135", "0.271", "0.5", "0", "e⁻²."],
]);
TQ("stats", "Normal distribution", [
  ["About ___ of data lie within ±1σ of the mean", "68%", "95%", "99.7%", "50%", "Empirical rule."],
  ["z-score", "z = (x − μ)/σ", "z = x/σ", "z = μ − x", "z = σ/x", "Standard units."],
  ["Mean 70, σ = 10. z for x = 85", "1.5", "15", "0.15", "8.5", "(85 − 70)/10."],
  ["The normal curve is", "symmetric and bell-shaped", "skewed right", "uniform", "bimodal", "Mean = median = mode."],
  ["About 95% lie within", "±1.96σ", "±1σ", "±3σ", "±0.5σ", "Often rounded to ±2σ."],
]);
TQ("stats", "Sampling distributions", [
  ["Standard error of the mean", "σ/√n", "σ/n", "σ√n", "σ²/n", "Spread of sample means."],
  ["The central limit theorem says sample means are approximately", "normal for large n", "uniform", "Poisson", "always skewed", "n ≥ 30 rule of thumb."],
  ["σ = 20, n = 100. Standard error", "2", "0.2", "20", "200", "20/10."],
  ["Increasing sample size ___ the standard error", "decreases", "increases", "does not change", "doubles", "∝ 1/√n."],
  ["A statistic is a value computed from", "a sample", "the whole population", "a theory", "a parameter", "Parameters describe populations."],
]);
TQ("stats", "Confidence intervals", [
  ["95% CI for the mean (σ known)", "x̄ ± 1.96σ/√n", "x̄ ± σ", "x̄ ± 1.645σ", "x̄ ± 2.58σ√n", "z = 1.96."],
  ["x̄ = 50, σ = 10, n = 25. 95% CI", "46.08 to 53.92", "40 to 60", "48 to 52", "30.4 to 69.6", "50 ± 1.96(2)."],
  ["A wider interval comes from", "a higher confidence level", "a bigger sample", "smaller σ", "lower confidence", "More certainty, wider range."],
  ["Use the t-distribution when", "σ is unknown and n is small", "σ is known", "n is huge", "data are counts", "Degrees of freedom n − 1."],
  ["z for 99% confidence", "2.576", "1.96", "1.645", "3.0", "Two-sided."],
]);
TQ("stats", "Hypothesis testing", [
  ["A Type I error is", "rejecting a true null hypothesis", "accepting a false null", "a calculation error", "using a small sample", "Probability α."],
  ["The p-value is", "the probability of results at least this extreme if H₀ is true", "the probability H₀ is true", "the significance level", "the power", "Reject H₀ if p < α."],
  ["Common significance level", "0.05", "0.5", "0.95", "1", "5%."],
  ["A Type II error is", "failing to reject a false null hypothesis", "rejecting a true null", "a bias", "an outlier", "Probability β."],
  ["Power of a test is", "1 − β", "α", "1 − α", "β", "Chance to detect a real effect."],
]);
TQ("stats", "Linear regression & correlation", [
  ["Correlation coefficient r ranges from", "−1 to 1", "0 to 1", "0 to ∞", "−∞ to ∞", "Strength and direction."],
  ["Least squares minimises", "the sum of squared residuals", "the sum of residuals", "the largest residual", "the slope", "Best-fit line."],
  ["Coefficient of determination", "R² = r² (simple regression)", "R² = 2r", "R² = √r", "R² = 1 − r", "Share of variance explained."],
  ["r = −0.9 means", "a strong negative linear relation", "no relation", "a weak positive relation", "an error", "As x rises, y falls."],
  ["Slope of the regression line", "b = Sxy/Sxx", "b = Sxx/Sxy", "b = ȳ/x̄", "b = r", "Least squares."],
]);
TQ("stats", "Design of experiments", [
  ["Randomisation in experiments", "reduces bias", "increases bias", "removes the need for replication", "fixes the result", "Spreads unknown effects."],
  ["ANOVA compares", "means of three or more groups", "two variances only", "proportions", "regression slopes only", "Analysis of variance."],
  ["A factorial design studies", "several factors and their interactions together", "one factor at a time", "only noise", "only controls", "e.g. 2ᵏ designs."],
  ["Replication means", "repeating runs to estimate error", "copying data", "changing factors", "skipping tests", "Gives an error estimate."],
  ["A 2³ factorial design has", "8 runs", "6 runs", "9 runs", "3 runs", "2 × 2 × 2."],
]);

TQ("numerical", "Errors & significant figures", [
  ["Absolute error", "|true − approximate|", "true/approximate", "approximate²", "|true + approximate|", "Size of error."],
  ["Relative error", "|true − approx|/|true|", "|true − approx|", "approx/true", "true − approx", "Often in %."],
  ["Round-off error comes from", "limited digits in computation", "wrong formulas", "mistakes", "series truncation", "Finite precision."],
  ["Truncation error comes from", "using an approximate method (e.g. cutting a series)", "limited digits", "typing errors", "units", "Method error."],
  ["π ≈ 3.14. Relative error", "about 0.05%", "5%", "0.5%", "0.0016%", "0.00159/3.14159."],
]);
TQ("numerical", "Bisection & false position", [
  ["Bisection halves the interval each step, so the error after n steps is about", "(b − a)/2ⁿ", "(b − a)/n", "(b − a)ⁿ", "1/n²", "Linear convergence."],
  ["False position (regula falsi) uses", "a straight line through the two bracket points", "the derivative", "the midpoint", "a parabola", "Secant inside the bracket."],
  ["Both methods need", "f(a)·f(b) < 0", "f'(x)", "three points", "f(a) = f(b)", "Root is bracketed."],
  ["f(x) = x² − 4 on [0, 3]. First bisection midpoint", "1.5", "2", "1", "3", "(0 + 3)/2."],
  ["Bracketing methods are", "always convergent but slow", "fast but may diverge", "exact", "only for polynomials", "Guaranteed convergence."],
]);
TQ("numerical", "Newton-Raphson & secant", [
  ["Newton-Raphson converges", "quadratically near a simple root", "linearly", "never", "only for linear f", "Very fast near the root."],
  ["The secant method replaces f'(x) with", "a finite-difference slope from two points", "zero", "the midpoint", "f(x)", "No derivative needed."],
  ["Newton's method can fail when", "f'(x) is near zero", "f is smooth", "the guess is close", "the root is simple", "Division by a small number."],
  ["Newton step for f(x) = x² − 9 from x₀ = 4", "3.125", "3", "3.5", "2.75", "4 − 7/8."],
  ["Secant method convergence order is about", "1.618", "2", "1", "3", "Golden ratio."],
]);
TQ("numerical", "Gauss elimination & LU", [
  ["Gauss elimination turns a matrix into", "upper triangular form", "identity", "diagonal only", "lower triangular form", "Then back substitution."],
  ["Partial pivoting", "swaps rows to put the largest pivot on the diagonal", "removes rows", "adds columns", "inverts the matrix", "Reduces round-off."],
  ["LU decomposition writes A as", "L × U", "L + U", "U − L", "L/U", "Lower × upper triangular."],
  ["LU is efficient when", "solving many right-hand sides with the same A", "A changes each time", "A is 1×1", "never", "Factor once."],
  ["Gauss-Jordan elimination ends with", "the identity matrix (reduced form)", "upper triangle", "zeros", "a determinant", "No back substitution."],
]);
TQ("numerical", "Gauss-Seidel iteration", [
  ["Gauss-Seidel converges for sure when the matrix is", "diagonally dominant", "singular", "zero", "symmetric only", "|aᵢᵢ| > Σ|aᵢⱼ|."],
  ["Gauss-Seidel differs from Jacobi by", "using new values as soon as they are found", "using old values only", "needing a derivative", "being direct", "Usually faster."],
  ["Iterative methods suit", "large sparse systems", "tiny dense systems", "nonlinear roots only", "integration", "FEM, networks."],
  ["Iteration stops when", "the change between iterations is within a tolerance", "after 1 step", "never", "values grow", "Stopping criterion."],
  ["Relaxation with ω > 1 is called", "over-relaxation (SOR)", "under-relaxation", "pivoting", "bisection", "Speeds convergence."],
]);
TQ("numerical", "Interpolation (Lagrange, Newton)", [
  ["Through n + 1 points passes a unique polynomial of degree at most", "n", "n + 1", "2n", "1", "Interpolating polynomial."],
  ["Linear interpolation between (1, 2) and (3, 6) at x = 2", "4", "3", "5", "8", "Midpoint value."],
  ["Newton's divided differences allow", "adding points easily", "integration only", "no new points", "root finding only", "Build up the polynomial."],
  ["High-degree interpolation with equal spacing can show", "Runge's phenomenon (oscillation)", "perfect accuracy", "zero error", "no curve", "Use splines instead."],
  ["Extrapolation is", "estimating outside the data range", "estimating inside", "curve fitting", "smoothing", "Less reliable."],
]);
TQ("numerical", "Curve fitting", [
  ["Least squares fits a curve that", "minimises the sum of squared errors", "passes through every point", "has zero slope", "maximises error", "Regression."],
  ["Fitting y = ae^{bx} is done by", "linear regression of ln y on x", "linear regression of y on x", "interpolation", "bisection", "Linearisation."],
  ["A cubic spline is", "piecewise cubic with smooth joins", "one high-degree polynomial", "a straight line", "a step function", "Continuous 1st and 2nd derivatives."],
  ["R² = 0.98 means", "98% of the variation is explained by the model", "2% fits", "the slope is 0.98", "98 data points", "Good fit."],
  ["Polynomial regression of degree too high leads to", "overfitting", "underfitting", "zero error forever", "no curve", "Fits noise."],
]);
TQ("numerical", "Numerical differentiation", [
  ["Forward difference", "f'(x) ≈ [f(x + h) − f(x)]/h", "[f(x + h) − f(x − h)]/2h", "f(x)/h", "[f(x) − f(x − h)]/h²", "Error O(h)."],
  ["Central difference", "f'(x) ≈ [f(x + h) − f(x − h)]/(2h)", "[f(x + h) − f(x)]/h", "f(x + h)/h", "f(x)h", "Error O(h²)."],
  ["Second derivative (central)", "[f(x + h) − 2f(x) + f(x − h)]/h²", "[f(x + h) − f(x)]/h", "f(x)/h²", "[f(x + h) + f(x − h)]/h", "O(h²)."],
  ["f(x) = x², h = 0.1, central difference at x = 1", "2.00", "2.10", "1.90", "1.00", "(1.21 − 0.81)/0.2 = 2."],
  ["Making h too small causes", "round-off error to grow", "truncation error to grow", "nothing", "faster convergence", "Subtracting nearly equal numbers."],
]);
TQ("numerical", "Numerical integration", [
  ["Trapezoidal rule error is of order", "h²", "h⁴", "h", "h⁶", "Composite rule."],
  ["Simpson's 1/3 rule error order", "h⁴", "h²", "h", "h³", "Exact for cubics."],
  ["Simpson's 3/8 rule uses", "groups of 3 strips", "2 strips", "1 strip", "4 strips", "Cubic through 4 points."],
  ["Simpson's 1/3 for ∫₀² x² dx with h = 1", "2.667", "2", "4", "3", "(1/3)(0 + 4 + 4) = 8/3."],
  ["Gaussian quadrature chooses", "optimal points and weights", "equal spacing", "random points", "only endpoints", "High accuracy with few points."],
]);
TQ("numerical", "ODEs (Euler, Runge-Kutta)", [
  ["Euler's method", "yₙ₊₁ = yₙ + h f(xₙ, yₙ)", "yₙ₊₁ = yₙ − h", "yₙ₊₁ = h f", "yₙ₊₁ = yₙ/h", "First-order."],
  ["y' = y, y(0) = 1, h = 0.1. One Euler step", "1.1", "1.105", "1.0", "0.9", "1 + 0.1(1)."],
  ["Classic RK4 uses ___ slope evaluations per step", "4", "2", "1", "8", "k₁ … k₄."],
  ["Global error of RK4 is of order", "h⁴", "h", "h²", "h⁸", "Fourth order."],
  ["Higher-order ODEs are solved numerically by", "rewriting them as a system of first-order ODEs", "ignoring terms", "bisection", "interpolation", "State variables."],
]);
