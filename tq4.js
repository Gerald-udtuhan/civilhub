// CivilHub — topic quiz questions: Fluid Mechanics & Hydraulics, Geotechnical Engineering.
TQ("fluids", "Fluid properties", [
  ["Unit weight of water", "9.81 kN/m³", "1000 kN/m³", "9.81 N/m³", "62.4 kN/m³", "γ = ρg = 1000(9.81) N/m³."],
  ["Specific gravity of a liquid with density 850 kg/m³", "0.85", "8.5", "0.085", "85", "SG = ρ/ρwater."],
  ["Bulk modulus measures", "compressibility", "viscosity", "surface tension", "density", "E = −Δp/(ΔV/V)."],
  ["Specific volume is", "1/ρ", "ρg", "m/V", "γ/g", "Volume per unit mass."],
  ["Unit weight of mercury (SG 13.6)", "133.4 kN/m³", "13.6 kN/m³", "1.36 kN/m³", "136 N/m³", "13.6 × 9.81."],
]);
TQ("fluids", "Hydrostatic pressure", [
  ["Pressure 10 m below a water surface (gauge)", "98.1 kPa", "9.81 kPa", "10 kPa", "981 kPa", "p = γh."],
  ["Standard atmospheric pressure", "101.325 kPa", "98.1 kPa", "1 MPa", "760 kPa", "760 mm Hg."],
  ["Absolute pressure =", "gauge + atmospheric", "gauge − atmospheric", "gauge only", "atmospheric only", "Definition."],
  ["Pressure head of 50 kPa in oil of SG 0.8", "6.37 m", "5.1 m", "4.08 m", "62.5 m", "h = p/γ = 50/(0.8 × 9.81)."],
  ["Pascal's law: pressure at a point in a fluid at rest is", "equal in all directions", "largest downward", "zero sideways", "only vertical", "Isotropic pressure."],
]);
TQ("fluids", "Forces on plane & curved surfaces", [
  ["Hydrostatic force on a plane surface", "F = γ h̄ A", "F = γ A", "F = γ h A²", "F = p/A", "h̄ = depth of the centroid."],
  ["Centre of pressure lies", "below the centroid", "above the centroid", "at the centroid", "at the surface", "e = Ī/(h̄A)."],
  ["Force on a vertical wall holding 3 m of water, per metre width", "44.1 kN", "29.4 kN", "88.3 kN", "14.7 kN", "½γh² = ½(9.81)(9)."],
  ["That force acts above the base at", "1 m", "1.5 m", "2 m", "0.5 m", "h/3 from the bottom."],
  ["Vertical force on a curved surface equals", "the weight of fluid above it (real or imaginary)", "γ h̄ A of the projection", "zero", "the horizontal force", "Horizontal force uses the vertical projection."],
]);
TQ("fluids", "Buoyancy & stability", [
  ["Buoyant force equals", "the weight of the displaced fluid", "the weight of the body", "the volume of the body", "zero", "Archimedes' principle."],
  ["A floating body is stable when", "the metacentre is above the centre of gravity", "G is above M", "B is above G always", "it is fully submerged", "Positive GM."],
  ["Metacentric height", "GM = BM − BG", "GM = BG − BM", "GM = I/V", "GM = BG", "BM = I/V."],
  ["A wood block (SG 0.6) floats in water. Fraction submerged", "0.6", "0.4", "1.0", "0.5", "Equal to SG."],
  ["A 0.5 m³ object fully submerged in sea water (SG 1.03) gets buoyancy of", "5.05 kN", "4.9 kN", "5.15 kN", "0.5 kN", "1.03 × 9.81 × 0.5."],
]);
TQ("fluids", "Relative equilibrium", [
  ["A tank accelerates horizontally at a. Water surface slope", "tan θ = a/g", "tan θ = g/a", "θ = 0", "tan θ = a", "Free surface tilts."],
  ["Water surface in a rotating cylinder takes the shape of a", "paraboloid", "cone", "sphere", "plane", "y = ω²x²/2g."],
  ["Height of the paraboloid at radius r", "ω²r²/2g", "ωr/g", "ω²r/g", "ωr²/2", "Rise above the vertex."],
  ["A tank accelerates upward at a. Pressure at depth h", "γh(1 + a/g)", "γh", "γh(1 − a/g)", "γa", "Effective gravity g + a."],
  ["Volume of a paraboloid is ___ of its circumscribing cylinder", "½", "⅓", "⅔", "¼", "Used in spill problems."],
]);
TQ("fluids", "Bernoulli's energy equation", [
  ["Bernoulli: total head =", "p/γ + v²/2g + z", "p + v + z", "pγ + v²g + z", "p/γ + v/g", "Energy per unit weight."],
  ["Velocity head for v = 3 m/s", "0.459 m", "0.306 m", "0.92 m", "4.5 m", "9/19.62."],
  ["Torricelli: jet speed from a tank with 5 m head", "9.9 m/s", "49 m/s", "7 m/s", "4.9 m/s", "√(2gh)."],
  ["Continuity equation", "Q = A₁v₁ = A₂v₂", "Q = v/A", "p₁ = p₂", "A₁ = A₂", "Incompressible flow."],
  ["Bernoulli assumes", "steady, incompressible, frictionless flow along a streamline", "turbulent flow", "compressible gas", "unsteady flow", "Losses are added separately."],
]);
TQ("fluids", "Pipe flow & head losses", [
  ["Darcy-Weisbach head loss", "hf = fLv²/(2gD)", "hf = fLv/D", "hf = 10.67LQ^1.85/C^1.85D^4.87", "hf = v²/2g", "f = friction factor."],
  ["Laminar friction factor", "64/Re", "0.316/Re^0.25", "0.02", "Re/64", "Re < 2000."],
  ["Reynolds number", "Re = vD/ν", "Re = ν/vD", "Re = ρD/μ", "Re = v²/gD", "Inertia/viscous."],
  ["Flow is turbulent in pipes when Re is above about", "4000", "2000", "500", "100", "Transition 2000–4000."],
  ["Minor losses are written as", "K v²/2g", "fL/D", "Kv", "v/2g", "Fittings, valves, bends."],
]);
TQ("fluids", "Pipes in series/parallel", [
  ["Pipes in series share the same", "flow rate", "head loss", "velocity", "diameter", "Losses add up."],
  ["Pipes in parallel share the same", "head loss", "flow rate", "velocity", "length", "Flows add up."],
  ["Two identical pipes in parallel replace one. For the same head, flow becomes", "2Q", "Q", "√2 Q", "4Q", "Each carries Q."],
  ["Equivalent pipe means a pipe that", "carries the same Q with the same head loss", "has the same diameter", "has the same length", "has the same velocity", "Used to simplify networks."],
  ["Hardy Cross method is used for", "pipe networks", "single pipes", "open channels", "pumps", "Iterative loop balancing."],
]);
TQ("fluids", "Orifices, weirs, tanks", [
  ["Flow through an orifice", "Q = Cd A √(2gh)", "Q = A√h", "Q = Cd A h", "Q = 1.84Lh^1.5", "Cd ≈ 0.6."],
  ["Coefficient of discharge", "Cd = Cc × Cv", "Cd = Cc + Cv", "Cd = Cv/Cc", "Cd = 1", "Contraction × velocity."],
  ["Francis formula for a suppressed rectangular weir", "Q = 1.84 L H^1.5", "Q = 1.38 H^2.5", "Q = Cd A √2gh", "Q = 0.6LH", "SI units."],
  ["90° V-notch weir", "Q = 1.38 H^2.5 (approx.)", "Q = 1.84 L H^1.5", "Q = H²", "Q = 2.5H", "Triangular weir."],
  ["Each end contraction reduces the effective weir length by", "0.1H", "0.2H", "H", "0.5H", "L' = L − 0.1nH."],
]);
TQ("fluids", "Open channel flow", [
  ["Manning's equation", "v = (1/n)R^(2/3)S^(1/2)", "v = C√(RS)", "v = nR²S", "v = √(2gh)", "SI units."],
  ["Hydraulic radius", "R = A/P", "R = P/A", "R = D/2", "R = A·P", "P = wetted perimeter."],
  ["R of a wide rectangular channel is about", "the depth", "the width", "half the depth", "zero", "P ≈ b."],
  ["Most efficient rectangular section", "b = 2y", "b = y", "b = y/2", "b = 4y", "R = y/2."],
  ["Chezy's formula", "v = C√(RS)", "v = (1/n)R^(2/3)S^(1/2)", "v = CRS", "v = √(gy)", "Manning gives C = R^(1/6)/n."],
]);
TQ("fluids", "Hydraulic jump", [
  ["A hydraulic jump happens when flow changes from", "supercritical to subcritical", "subcritical to supercritical", "laminar to turbulent", "uniform to steady", "Sudden rise in depth."],
  ["Conjugate depth (rectangular)", "y₂ = (y₁/2)(√(1 + 8F₁²) − 1)", "y₂ = y₁F₁", "y₂ = 2y₁", "y₂ = y₁²/F", "Momentum equation."],
  ["Energy loss in a jump", "(y₂ − y₁)³/(4y₁y₂)", "y₂ − y₁", "v²/2g", "zero", "Rectangular channel."],
  ["Hydraulic jumps are used to", "dissipate energy below spillways", "increase velocity", "measure flow only", "stop sediment", "Stilling basins."],
  ["Froude number", "F = v/√(gy)", "F = vy/ν", "F = v²/gy²", "F = gy/v", "F > 1 is supercritical."],
]);
TQ("fluids", "Viscosity & surface tension", [
  ["Newton's law of viscosity", "τ = μ du/dy", "τ = μ y", "τ = ρ v", "τ = E ε", "Shear ∝ velocity gradient."],
  ["Kinematic viscosity", "ν = μ/ρ", "ν = ρ/μ", "ν = μg", "ν = μρ", "m²/s."],
  ["Capillary rise in a tube", "h = 4σcosθ/(γd)", "h = σ/γ", "h = 2σd/γ", "h = γd/4σ", "Larger in thinner tubes."],
  ["Surface tension of water at 20 °C is about", "0.073 N/m", "7.3 N/m", "73 N/m", "0.0073 N/m", "Standard value."],
  ["Viscosity of liquids ___ as temperature rises", "decreases", "increases", "stays the same", "becomes zero", "Gases do the opposite."],
]);
TQ("fluids", "Unsteady flow: emptying tanks", [
  ["Time to drain a tank of constant area through an orifice", "t = 2A(√h₁ − √h₂)/(Cd a √2g)", "t = Ah/Q", "t = h/v", "t = A/a", "Integrate dh/dt."],
  ["The draining rate slows because", "the head falls", "the orifice grows", "viscosity rises", "air enters", "Q ∝ √h."],
  ["Halving the head of a draining tank takes ___ the time of draining the rest", "less than", "more than", "exactly the same as", "twice", "Time ∝ √h₁ − √h₂: 1 − 0.707 = 0.29 vs 0.71."],
  ["For two connected tanks, flow depends on", "the difference in their levels", "the sum of levels", "the tank areas only", "the pipe length only", "Driving head."],
  ["A tank with inflow and outflow reaches steady level when", "inflow equals outflow", "the orifice closes", "head is zero", "time is infinite always", "Q_in = Cd a √(2gh)."],
]);
TQ("fluids", "Specific energy", [
  ["Specific energy", "E = y + v²/2g", "E = p/γ + z", "E = y²", "E = v²/2g only", "Measured from the channel bottom."],
  ["Critical depth in a rectangular channel", "yc = (q²/g)^(1/3)", "yc = q/g", "yc = √(qg)", "yc = 2q", "q = Q/b."],
  ["At critical depth, specific energy is", "minimum", "maximum", "zero", "infinite", "For a given q."],
  ["In a rectangular channel Ec =", "1.5yc", "2yc", "yc", "0.5yc", "yc = ⅔E."],
  ["q = 2 m³/s/m. Critical depth", "0.742 m", "0.408 m", "1.0 m", "0.2 m", "(4/9.81)^(1/3)."],
]);

TQ("geotech", "Weight-volume relationships", [
  ["Void ratio", "e = Vv/Vs", "e = Vv/V", "e = Vs/Vv", "e = Vw/Vv", "Porosity n = Vv/V."],
  ["Relation of n and e", "n = e/(1 + e)", "n = e(1 + e)", "n = 1 + e", "n = 1/e", "Standard identity."],
  ["Se =", "wGs", "w/Gs", "Gs/w", "e/w", "Key relationship."],
  ["A saturated soil has w = 30% and Gs = 2.7. e =", "0.81", "0.30", "0.90", "0.70", "e = wGs/S = 0.3(2.7)."],
  ["Dry unit weight", "γd = Gsγw/(1 + e)", "γd = γ(1 + w)", "γd = Gsγw", "γd = γw/(1 + e)", "Solids only."],
]);
TQ("geotech", "Atterberg limits", [
  ["Plasticity index", "PI = LL − PL", "PI = PL − SL", "PI = LL − SL", "PI = LL/PL", "Plastic range."],
  ["Liquidity index", "LI = (w − PL)/PI", "LI = (LL − w)/PI", "LI = PI/w", "LI = w/LL", "Consistency in the field."],
  ["The liquid limit is found with", "Casagrande cup (25 blows) or fall cone", "sieve analysis", "proctor test", "triaxial test", "Water content at 25 blows."],
  ["The plastic limit is the water content at which a soil thread crumbles at", "3 mm diameter", "10 mm", "1 mm", "25 mm", "Rolling test."],
  ["LL = 50, PL = 20. PI =", "30", "70", "2.5", "20", "50 − 20."],
]);
TQ("geotech", "Soil classification (USCS, AASHTO)", [
  ["In USCS, a soil is coarse-grained when more than 50% is retained on the", "No. 200 sieve (0.075 mm)", "No. 4 sieve", "No. 40 sieve", "No. 10 sieve", "Fines pass No. 200."],
  ["Well-graded gravel needs Cu ≥ 4 and Cc", "between 1 and 3", "below 1", "above 6", "equal to 0", "GW criteria."],
  ["Coefficient of uniformity", "Cu = D60/D10", "Cu = D10/D60", "Cu = D30²/(D10D60)", "Cu = D50/D10", "Grading spread."],
  ["AASHTO group index is used for", "rating subgrade quality", "seepage", "bearing capacity", "slope stability", "Higher GI = poorer subgrade."],
  ["CH in USCS means", "high-plasticity clay", "coarse gravel", "clean sand", "low-plasticity silt", "LL ≥ 50, above A-line."],
]);
TQ("geotech", "Compaction", [
  ["The Proctor test finds", "maximum dry density and optimum moisture content", "permeability", "shear strength", "liquid limit", "Moisture–density curve."],
  ["Relative compaction", "RC = γd field / γd max × 100%", "RC = e/emax", "RC = w/OMC", "RC = γ/γw", "Usually 95% is specified."],
  ["The field density test commonly uses the", "sand cone method", "Casagrande cup", "hydrometer", "vane shear", "Also nuclear gauge."],
  ["Compaction on the dry side of optimum gives", "flocculated structure", "dispersed structure", "zero air voids", "no strength", "Higher strength, more permeable."],
  ["Modified Proctor uses ___ energy than standard Proctor", "more", "less", "the same", "no", "Heavier hammer, higher drop."],
]);
TQ("geotech", "Permeability & seepage", [
  ["Darcy's law", "v = ki", "v = k/i", "v = i/k", "Q = kA", "i = hydraulic gradient."],
  ["Constant-head permeability test suits", "sands and gravels", "clays", "rock", "organic soils", "Falling head for fine soils."],
  ["Seepage through a flow net", "q = kH(Nf/Nd)", "q = kH Nd/Nf", "q = kH", "q = k Nf", "Nf flow channels, Nd drops."],
  ["Critical hydraulic gradient", "ic = (Gs − 1)/(1 + e)", "ic = γ/γw", "ic = 1/e", "ic = Gs", "≈ 1 for most soils."],
  ["k = 10⁻⁴ m/s, i = 0.5, A = 2 m². Flow rate", "1×10⁻⁴ m³/s", "2×10⁻⁴ m³/s", "5×10⁻⁵ m³/s", "1×10⁻³ m³/s", "q = kiA."],
]);
TQ("geotech", "Effective stress", [
  ["Effective stress", "σ' = σ − u", "σ' = σ + u", "σ' = u − σ", "σ' = σu", "Terzaghi's principle."],
  ["Total stress 5 m below ground in soil of γ = 18 kN/m³ (dry)", "90 kPa", "18 kPa", "45 kPa", "180 kPa", "18 × 5."],
  ["Pore pressure 4 m below the water table", "39.2 kPa", "40 kPa", "9.81 kPa", "4 kPa", "9.81 × 4."],
  ["Upward seepage ___ effective stress", "reduces", "increases", "does not change", "doubles", "Can cause quick condition."],
  ["Submerged unit weight", "γ' = γsat − γw", "γ' = γsat + γw", "γ' = γd", "γ' = γw", "Buoyant weight."],
]);
TQ("geotech", "Stress distribution", [
  ["Boussinesq vertical stress under a point load", "Δσ = 3Qz³/(2πR⁵)", "Δσ = Q/z²", "Δσ = Q/A", "Δσ = 2Q/πz", "Elastic half-space."],
  ["2:1 method spreads the load", "1 horizontal for every 2 vertical on each side", "2 horizontal for every 1 vertical", "at 45°", "vertically only", "Area (B + z)(L + z)."],
  ["A 2 m × 2 m footing carries 400 kN. Stress at 2 m depth by 2:1", "25 kPa", "100 kPa", "50 kPa", "12.5 kPa", "400/(4 × 4)."],
  ["Westergaard's method is for", "layered soils with thin stiff layers", "point loads only in sand", "water pressure", "rock", "Lateral strain prevented."],
  ["The pressure bulb shows that stress becomes small at a depth of about", "2B below a square footing", "B/10", "10B", "zero depth", "10% isobar ≈ 2B."],
]);
TQ("geotech", "Consolidation", [
  ["Primary consolidation settlement (NC clay)", "S = Cc H/(1 + e₀) log(σ'f/σ'₀)", "S = mvH", "S = Cc H e₀", "S = H/e", "Normally consolidated."],
  ["Time factor", "Tv = cv t/Hdr²", "Tv = cv/t", "Tv = Hdr/t", "Tv = t/cv", "Hdr = drainage path."],
  ["For double drainage, Hdr =", "half the layer thickness", "the full thickness", "twice the thickness", "zero", "Water leaves top and bottom."],
  ["Overconsolidation ratio", "OCR = σ'c/σ'₀", "OCR = σ'₀/σ'c", "OCR = e/e₀", "OCR = Cc/Cs", "Past max / current stress."],
  ["Skempton's estimate of Cc", "0.009(LL − 10)", "0.3", "0.009LL", "PI/100", "Normally consolidated clay."],
]);
TQ("geotech", "Shear strength", [
  ["Mohr-Coulomb failure criterion", "τ = c + σ tan φ", "τ = σ/φ", "τ = c tan σ", "τ = cφ", "Shear strength."],
  ["For clean dry sand c is about", "0", "large", "equal to φ", "100 kPa", "Cohesionless."],
  ["Undrained strength of saturated clay is", "su = cu (φ = 0)", "zero", "σ tan φ", "the same as sand", "φ = 0 analysis."],
  ["Failure plane angle with the major principal plane", "45° + φ/2", "45° − φ/2", "φ", "90°", "Mohr circle tangent."],
  ["Sensitivity of clay", "undisturbed strength / remoulded strength", "LL/PL", "c/φ", "e/n", "Quick clays are highly sensitive."],
]);
TQ("geotech", "Lateral earth pressure", [
  ["Rankine active coefficient", "Ka = tan²(45° − φ/2)", "Ka = tan²(45° + φ/2)", "Ka = 1 − sin φ only", "Ka = sin φ", "Also (1 − sinφ)/(1 + sinφ)."],
  ["Ka for φ = 30°", "1/3", "3", "0.5", "1", "(1 − 0.5)/(1 + 0.5)."],
  ["At-rest coefficient (Jaky)", "K₀ = 1 − sin φ", "K₀ = tan φ", "K₀ = 1 + sin φ", "K₀ = Ka²", "Normally consolidated."],
  ["Active thrust per metre on a 6 m wall, γ = 18, Ka = 1/3", "108 kN", "216 kN", "54 kN", "324 kN", "½KaγH² = ½(1/3)(18)(36)."],
  ["Passive pressure is mobilised when the wall moves", "toward the soil", "away from the soil", "not at all", "down", "Kp = 1/Ka (Rankine)."],
]);
TQ("geotech", "Bearing capacity", [
  ["Terzaghi's bearing capacity (strip)", "qu = cNc + qNq + ½γBNγ", "qu = cNc", "qu = γB", "qu = qNq only", "General shear."],
  ["For a square footing, Terzaghi uses", "1.3cNc + qNq + 0.4γBNγ", "cNc + qNq + 0.5γBNγ", "1.3cNc + 0.3γBNγ", "cNc only", "Shape factors."],
  ["For φ = 0 clay, Nc (Terzaghi) is", "5.7", "5.14", "9", "1", "Prandtl/Meyerhof Nc = 5.14."],
  ["Allowable bearing capacity", "qa = qu/FS", "qa = qu × FS", "qa = qu − FS", "qa = qu", "FS usually 3."],
  ["A rising water table ___ bearing capacity", "reduces", "increases", "does not change", "doubles", "Use γ' below the water table."],
]);
TQ("geotech", "Slope stability", [
  ["Factor of safety of a slope", "resisting / driving forces (or moments)", "driving / resisting", "height / length", "c/φ", "FS > 1.5 usually."],
  ["Infinite slope in dry sand: FS =", "tan φ / tan β", "tan β / tan φ", "c/γH", "sin φ", "Cohesionless."],
  ["The method of slices was developed by", "Fellenius and Bishop", "Terzaghi", "Darcy", "Rankine", "Circular failure surfaces."],
  ["Taylor's stability number is used for", "simple slopes in cohesive soil", "retaining walls", "piles", "pavements", "Ns = c/(γH FS)."],
  ["Rapid drawdown is critical for", "the upstream face of earth dams", "downstream face", "sand dunes", "rock slopes", "Pore pressure stays high."],
]);
TQ("geotech", "Pile foundations", [
  ["Ultimate pile capacity", "Qu = Qp + Qs", "Qu = Qp − Qs", "Qu = Qs only", "Qu = Qp × Qs", "Point + skin friction."],
  ["The α method computes", "skin friction in clay", "point bearing in sand", "settlement", "lateral load", "fs = αcu."],
  ["Group efficiency is used for", "pile groups", "single piles", "retaining walls", "slabs", "Qg = ηnQu."],
  ["Negative skin friction happens when", "soil around the pile settles more than the pile", "the pile settles more", "there is no soil", "the pile is in rock", "Down-drag."],
  ["A friction pile in clay: perimeter 1.2 m, length 15 m, α = 0.8, cu = 50 kPa. Qs =", "720 kN", "900 kN", "600 kN", "360 kN", "0.8(50)(1.2)(15)."],
]);
TQ("geotech", "Triaxial tests (UU, CU, CD)", [
  ["UU test gives", "undrained strength (φ = 0) of saturated clay", "drained φ'", "consolidation", "permeability", "Unconsolidated undrained."],
  ["CD test measures", "drained (effective) parameters c', φ'", "undrained strength only", "OCR", "LL", "Slow shearing, no pore pressure."],
  ["In a CU test with pore pressure readings, you get", "both total and effective parameters", "only total", "only φ = 0", "nothing", "Pore pressure is measured."],
  ["Deviator stress", "σ₁ − σ₃", "σ₁ + σ₃", "σ₃ − σ₁", "σ₁/σ₃", "Axial stress added in shear."],
  ["Cell pressure in the triaxial test equals", "σ₃", "σ₁", "u", "τ", "Minor principal stress."],
]);
TQ("geotech", "Unconfined compression test", [
  ["Unconfined compression strength qu relates to cu as", "cu = qu/2", "cu = qu", "cu = 2qu", "cu = qu/4", "σ₃ = 0, φ = 0."],
  ["The test is suited to", "saturated clays", "dry sand", "gravel", "rock fill", "Sands cannot stand unconfined."],
  ["σ₃ in an unconfined test", "0", "qu", "cu", "atmospheric only + qu", "No confining pressure."],
  ["A clay with qu = 120 kPa has cu =", "60 kPa", "120 kPa", "240 kPa", "30 kPa", "Half of qu."],
  ["Clay with qu between 50 and 100 kPa is described as", "medium (firm)", "very soft", "hard", "loose", "Consistency classification."],
]);
TQ("geotech", "Direct shear test", [
  ["In a direct shear test the failure plane is", "forced (horizontal)", "free to form", "vertical", "at 45° always", "Fixed by the box."],
  ["Direct shear is best for", "sands (drained)", "undrained clays", "rock", "water", "Quick drainage."],
  ["φ from direct shear results", "tan φ = τ/σn", "φ = τ − σ", "φ = σ/τ", "tan φ = σ/τ", "Plot τ vs σn (c = 0 sand)."],
  ["A sand fails at τ = 60 kPa under σn = 100 kPa. φ ≈", "31°", "45°", "60°", "15°", "tan⁻¹(0.6) = 30.96°."],
  ["A limitation of the direct shear test is", "non-uniform stress and no pore pressure control", "it is too slow", "it needs a triaxial cell", "it works only on rock", "Use triaxial for clays."],
]);
