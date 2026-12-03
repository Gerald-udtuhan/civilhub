// CivilHub — topic quiz questions: Matrix Analysis & FEM, Geology, Foundation Engineering.
TQ("matrix", "Stiffness vs flexibility methods", [
  ["In the stiffness method the unknowns are", "displacements", "redundant forces", "loads", "reactions only", "Displacement method."],
  ["In the flexibility method the unknowns are", "redundant forces", "displacements", "rotations only", "stresses", "Force method."],
  ["Stiffness and flexibility matrices are", "inverses of each other", "identical", "always diagonal", "unrelated", "K = F⁻¹ for the same coordinates."],
  ["Most structural software uses the", "stiffness method", "flexibility method", "moment-area method", "portal method", "Easy to automate."],
  ["Stiffness coefficient kᵢⱼ is", "force at i due to a unit displacement at j", "displacement at i due to a unit force at j", "load at j", "a stress", "Others held fixed."],
]);
TQ("matrix", "Spring & truss elements", [
  ["Stiffness matrix of a spring element", "k[[1, −1], [−1, 1]]", "k[[1, 1], [1, 1]]", "[[k, 0], [0, k]]", "k[[2, −1], [−1, 2]]", "Two nodes, one DOF each."],
  ["Axial stiffness of a bar", "AE/L", "EI/L", "L/AE", "GJ/L", "Like a spring."],
  ["Two springs k₁ and k₂ in series have stiffness", "k₁k₂/(k₁ + k₂)", "k₁ + k₂", "k₁ − k₂", "√(k₁k₂)", "Flexibilities add."],
  ["A 2-D truss node has ___ DOF", "2", "3", "1", "6", "u and v."],
  ["Bar A = 1000 mm², E = 200 GPa, L = 2 m. AE/L", "100 kN/mm", "100 N/mm", "10 kN/mm", "400 kN/mm", "1000 × 200,000/2000 = 100,000 N/mm."],
]);
TQ("matrix", "Beam element", [
  ["A 2-D beam element (no axial) has ___ DOF", "4", "2", "6", "3", "v and θ at each end."],
  ["Beam element stiffness term k₁₁ (shear for unit translation)", "12EI/L³", "4EI/L", "6EI/L²", "2EI/L", "Fixed-fixed beam."],
  ["Moment at the near end for a unit rotation", "4EI/L", "2EI/L", "6EI/L²", "12EI/L³", "Far end fixed."],
  ["Moment at the far end for a unit rotation at the near end", "2EI/L", "4EI/L", "6EI/L²", "0", "Carry-over."],
  ["Beam element shape functions are", "cubic (Hermitian)", "linear", "constant", "quadratic only", "Exact for end loads."],
]);
TQ("matrix", "Plane frame element", [
  ["A plane frame element has ___ DOF per node", "3", "2", "6", "1", "u, v, θ."],
  ["Plane frame element stiffness matrix size", "6 × 6", "4 × 4", "12 × 12", "3 × 3", "Two nodes × 3 DOF."],
  ["It combines", "truss (axial) and beam (bending) behaviour", "only axial", "only torsion", "plate bending", "Superposition."],
  ["A 3-D frame node has ___ DOF", "6", "3", "4", "12", "3 translations + 3 rotations."],
  ["Axial and bending terms in a plane frame element are", "uncoupled in local coordinates", "always coupled", "zero", "equal", "Coupled after transformation."],
]);
TQ("matrix", "Coordinate transformation", [
  ["Global stiffness from local", "K = Tᵀ k T", "K = k T", "K = T k", "K = k + T", "T = transformation matrix."],
  ["A truss member at angle θ uses direction cosines", "c = cos θ, s = sin θ", "c = tan θ", "c = 1, s = 0 always", "c = θ", "Rotation of axes."],
  ["The transformation matrix is", "orthogonal (T⁻¹ = Tᵀ)", "singular", "diagonal", "symmetric only", "Pure rotation."],
  ["Local member forces are found by", "f = k T d", "f = K d", "f = T d", "f = k d_global", "Transform displacements first."],
  ["For a horizontal member (θ = 0), T is", "the identity matrix", "zero", "negative identity", "undefined", "Local = global."],
]);
TQ("matrix", "Assembly of global stiffness matrix", [
  ["Global stiffness is assembled by", "adding element terms at matching DOF numbers", "multiplying element matrices", "averaging", "taking the largest", "Direct stiffness method."],
  ["The global stiffness matrix is", "symmetric", "always diagonal", "skew-symmetric", "triangular", "Maxwell-Betti."],
  ["Before supports are applied, K is", "singular", "non-singular", "identity", "zero", "Rigid-body motion is free."],
  ["Size of K for 5 nodes with 2 DOF each", "10 × 10", "5 × 5", "20 × 20", "2 × 2", "Total DOF."],
  ["Good node numbering reduces", "bandwidth", "accuracy", "loads", "number of elements", "Faster solution."],
]);
TQ("matrix", "Boundary conditions & solution", [
  ["Supports are applied by", "removing (or penalising) restrained DOF", "adding loads", "changing E", "ignoring them", "Partitioning K."],
  ["Unknown displacements are found from", "Kff df = Ff", "d = F", "K = F", "F = 0", "Free DOF partition."],
  ["Reactions are found from", "Rs = Ksf df − Fs", "R = 0", "R = Kff df", "R = F", "Restrained DOF rows."],
  ["A settlement at a support is handled as", "a prescribed displacement", "a load", "zero", "removed DOF only", "Known nonzero d."],
  ["A singular reduced stiffness matrix means", "the structure is unstable (mechanism)", "the answer is exact", "loads are zero", "it is overdetermined", "Insufficient supports."],
]);
TQ("matrix", "Introduction to FEM (CST element)", [
  ["CST stands for", "constant strain triangle", "complex stress tensor", "continuous shape tetrahedron", "cubic spline triangle", "3-node triangle."],
  ["Strain inside a CST element is", "constant", "linear", "quadratic", "zero", "Linear displacement field."],
  ["A CST has ___ DOF", "6", "3", "9", "12", "2 per node × 3."],
  ["Element stiffness by FEM", "k = ∫Bᵀ D B dV", "k = B D", "k = ∫N dV", "k = AE/L", "B = strain-displacement, D = material."],
  ["CST elements need ___ mesh in bending regions", "a fine", "a coarse", "no", "a one-element", "Constant strain is stiff."],
]);
TQ("matrix", "Structural modelling in software", [
  ["A rigid diaphragm assumption means floors", "do not deform in their own plane", "have no weight", "are flexible", "carry no load", "Common for RC slabs."],
  ["Rigid end offsets model", "the joint zone of beams and columns", "supports", "cracks", "loads", "Shorter clear spans."],
  ["Cracked section properties in seismic models (beams) are often", "0.35Ig", "1.0Ig", "2Ig", "0.01Ig", "NSCP/ACI guidance."],
  ["Pinned (released) member ends are used to model", "simple shear connections", "fixed connections", "rigid zones", "bearings only", "Moment release."],
  ["Model checks should include", "reactions vs total applied load", "only colours", "file size", "screen layout", "Equilibrium check."],
]);
TQ("matrix", "Discretisation: nodes & elements", [
  ["Nodes are placed at", "supports, load points, joints and changes in section", "random points", "only the centre", "nowhere", "Capture geometry and loads."],
  ["More elements usually", "improve accuracy but cost more time", "reduce accuracy", "do nothing", "remove loads", "Convergence."],
  ["A line element is used for", "beams, columns and truss members", "slabs", "soil volumes", "walls always", "1-D element."],
  ["Shell elements are used for", "slabs and walls", "trusses", "cables", "springs", "2-D surfaces with bending."],
  ["Solid elements are used for", "3-D bodies like thick foundations", "cables", "truss bars", "frames", "Brick/tetrahedral."],
]);
TQ("matrix", "Bar (truss) element", [
  ["Global truss stiffness term k₁₁", "(AE/L)c²", "(AE/L)s²", "(AE/L)cs", "AE/L", "c = cos θ."],
  ["Global term k₁₂ (coupling u and v)", "(AE/L)cs", "(AE/L)c²", "0", "(AE/L)s²", "Off-diagonal."],
  ["Bar element force", "N = (AE/L)(u₂' − u₁')", "N = AEu", "N = EI/L", "N = 0", "Local axial displacements."],
  ["A vertical truss member has c =", "0", "1", "0.5", "−1", "θ = 90°."],
  ["A bar element carries", "only axial force", "bending", "shear", "torsion", "Pin-ended."],
]);
TQ("matrix", "Global stiffness matrix assembly", [
  ["Each element contributes to K", "only at its own DOF", "everywhere", "on the diagonal only", "nowhere", "Sparse matrix."],
  ["Two elements sharing a node add their stiffness at", "that node's DOF", "different DOF", "the supports only", "nowhere", "Overlap."],
  ["The diagonal terms of K are", "positive", "negative", "zero", "imaginary", "Physical stiffness."],
  ["Banded storage saves memory because K", "has non-zeros near the diagonal", "is full", "is zero", "is diagonal", "Local connectivity."],
  ["A DOF connected to no element gives a", "zero row and singular K", "large stiffness", "correct answer", "load", "Modelling error."],
]);
TQ("matrix", "Boundary conditions", [
  ["A pin support in 2-D restrains", "u and v", "θ only", "nothing", "u, v, θ", "Free rotation."],
  ["A roller restrains", "one translation", "two translations", "rotation", "everything", "Perpendicular to the surface."],
  ["A fixed support restrains", "all DOF at the node", "only v", "only θ", "nothing", "u, v, θ."],
  ["A spring support is modelled by", "adding k to the diagonal of K", "removing the DOF", "adding load", "ignoring it", "Elastic support."],
  ["Too few restraints give", "rigid-body motion", "zero displacements", "exact results", "large reactions only", "Unstable model."],
]);
TQ("matrix", "Solving for displacements", [
  ["The system solved in FEM", "K d = F", "d = K F", "F = d/K", "K = F d", "Linear equations."],
  ["Common direct solver", "Gaussian elimination / Cholesky", "bisection", "Simpson's rule", "Euler's method", "K is symmetric positive definite."],
  ["After displacements, stresses are found from", "σ = D B d", "σ = K d", "σ = F", "σ = N", "Element level."],
  ["Spring k = 50 kN/m, F = 10 kN. Displacement", "0.2 m", "5 m", "500 m", "0.02 m", "d = F/k."],
  ["Iterative solvers suit", "very large sparse models", "tiny models", "hand calculations", "nothing", "Conjugate gradient."],
]);
TQ("matrix", "Plane stress / plane strain elements", [
  ["Plane stress applies to", "thin plates loaded in their plane", "long dams and tunnels", "3-D blocks", "beams", "σz = 0."],
  ["Plane strain applies to", "long bodies like dams, tunnels and retaining walls", "thin plates", "cables", "shells", "εz = 0."],
  ["In plane strain, σz is", "not zero (νE terms)", "zero", "infinite", "equal to σx", "Out-of-plane stress exists."],
  ["Quadrilateral elements (Q4) usually perform", "better than CST for the same nodes", "worse", "the same always", "only in 3-D", "Bilinear field."],
  ["The D matrix depends on", "E and ν", "loads", "mesh", "nodes", "Material law."],
]);
TQ("matrix", "Mesh refinement & convergence", [
  ["h-refinement means", "using smaller elements", "higher-order elements", "fewer nodes", "changing material", "p-refinement raises polynomial order."],
  ["A converged result", "changes little with further refinement", "always equals hand results", "is the coarsest mesh", "has one element", "Mesh study."],
  ["Refine the mesh near", "stress concentrations (holes, corners, supports)", "far away areas", "nowhere", "the edges only", "High gradients."],
  ["Stress at a sharp re-entrant corner in linear FEM", "keeps rising with refinement (singularity)", "converges to zero", "is exact", "is always small", "Ignore or round the corner."],
  ["Displacements usually converge ___ stresses", "faster than", "slower than", "at the same rate as", "never as", "Stresses are derivatives."],
]);
TQ("matrix", "Checking software results", [
  ["First check of any model", "sum of reactions equals applied loads", "colour scheme", "file name", "font", "Equilibrium."],
  ["A deflected shape check confirms", "supports and connectivity behave as intended", "nothing", "material cost", "drawing scale", "Visual sanity check."],
  ["Hand-check a simple beam by", "comparing with wL²/8 or similar formulas", "trusting the output", "doubling results", "ignoring units", "Order-of-magnitude check."],
  ["Unexpected huge displacements often mean", "a mechanism or unit error", "a good model", "light loads", "stiff supports", "Instability."],
  ["Units should be", "consistent throughout the model", "mixed freely", "ignored", "only SI for loads", "Common source of error."],
]);

TQ("geology", "Earth structure & plate tectonics", [
  ["The Earth's layers from outside in", "crust, mantle, outer core, inner core", "core, crust, mantle", "mantle, crust, core", "crust, core, mantle", "Inner core is solid."],
  ["The Philippines lies between the Philippine Sea Plate and the", "Eurasian (Sunda) Plate", "Pacific Plate only", "African Plate", "Indian Plate", "Mobile belt."],
  ["Where one plate sinks under another is a", "subduction zone", "rift", "transform fault", "hot spot", "Trenches form."],
  ["The Philippine Trench is on the", "east side of the archipelago", "west side", "centre of Luzon", "Visayan Sea", "Philippine Sea Plate subducts."],
  ["The lithosphere is", "the rigid crust plus upper mantle", "the liquid outer core", "the atmosphere", "the inner core", "Broken into plates."],
]);
TQ("geology", "Minerals & Mohs hardness", [
  ["Hardest mineral on the Mohs scale", "diamond (10)", "quartz (7)", "corundum (9)", "topaz (8)", "Scale 1–10."],
  ["Softest mineral on the Mohs scale", "talc (1)", "gypsum (2)", "calcite (3)", "quartz", "Can be scratched by fingernail."],
  ["Quartz has hardness", "7", "5", "3", "9", "Scratches glass."],
  ["Calcite reacts with dilute HCl by", "fizzing", "turning blue", "melting", "nothing", "Carbonate test."],
  ["A mineral's colour in powder form is its", "streak", "lustre", "cleavage", "habit", "Streak plate."],
]);
TQ("geology", "Igneous, sedimentary & metamorphic rocks", [
  ["Granite is", "an intrusive igneous rock", "a sedimentary rock", "a metamorphic rock", "a mineral", "Coarse crystals."],
  ["Basalt is", "an extrusive igneous rock", "intrusive", "sedimentary", "metamorphic", "Fine-grained lava rock."],
  ["Limestone is", "a sedimentary rock", "igneous", "metamorphic", "volcanic glass", "Mostly calcite."],
  ["Marble forms from", "metamorphism of limestone", "cooling lava", "sand cementation", "granite weathering", "Metamorphic."],
  ["Shale metamorphoses into", "slate", "marble", "quartzite", "granite", "Low-grade metamorphism."],
]);
TQ("geology", "Weathering & soil formation", [
  ["Physical (mechanical) weathering", "breaks rock without changing its minerals", "changes minerals", "only happens in deserts", "adds water to minerals", "e.g. thermal cracking, roots."],
  ["Chemical weathering of feldspar produces", "clay minerals", "quartz", "diamonds", "salt", "Hydrolysis."],
  ["Residual soil is", "formed in place from the parent rock", "carried by rivers", "carried by wind", "made by glaciers", "Common in tropics."],
  ["Transported soils by rivers are called", "alluvial", "aeolian", "glacial", "colluvial", "Water-laid."],
  ["Laterite forms in", "hot, wet tropical climates", "deserts", "polar regions", "underwater", "Iron and aluminium rich."],
]);
TQ("geology", "Folds, faults & joints", [
  ["An upward fold is an", "anticline", "syncline", "monocline", "fault", "Oldest rocks in the core."],
  ["A normal fault forms under", "tension", "compression", "shear only", "no stress", "Hanging wall moves down."],
  ["A reverse (thrust) fault forms under", "compression", "tension", "no stress", "heat", "Hanging wall moves up."],
  ["A strike-slip fault moves", "horizontally", "vertically", "not at all", "in rotation", "e.g. Philippine Fault Zone."],
  ["Joints are", "fractures with no significant movement", "faults with large movement", "folds", "minerals", "Affect rock mass strength."],
]);
TQ("geology", "Groundwater geology", [
  ["An aquifer is a layer that", "stores and transmits water", "blocks water", "is always clay", "is dry", "Sand, gravel, fractured rock."],
  ["An aquitard is", "a low-permeability layer", "a high-yield aquifer", "a river", "a spring", "Slows flow."],
  ["A confined aquifer is", "between impermeable layers", "open to the surface", "always shallow", "dry", "Artesian conditions possible."],
  ["The water table is", "the top of the saturated zone", "the bottom of the aquifer", "sea level", "the river bed", "Unconfined aquifer surface."],
  ["Karst terrain forms in", "limestone", "granite", "basalt", "shale", "Caves and sinkholes."],
]);
TQ("geology", "Earthquakes & active faults in the Philippines", [
  ["The agency monitoring PH earthquakes and faults", "PHIVOLCS", "PAGASA", "DPWH", "MGB only", "Philippine Institute of Volcanology and Seismology."],
  ["The West Valley Fault runs through", "Metro Manila", "Cebu", "Davao", "Palawan", "Can produce about M7.2."],
  ["The Philippine Fault Zone is mainly a", "strike-slip fault", "normal fault", "thrust fault", "fold", "Left-lateral, about 1200 km long."],
  ["PHIVOLCS recommends a buffer from an active fault trace of at least", "5 m on each side", "500 m", "0 m", "1 km", "No-build zone."],
  ["The 1990 Luzon earthquake (M7.8) was on the", "Philippine Fault (Digdig segment)", "West Valley Fault", "Manila Trench", "Cotabato Trench", "Baguio, Cabanatuan damage."],
]);
TQ("geology", "Landslides & mass wasting", [
  ["The main trigger of landslides in the PH", "heavy rainfall", "wind", "sunshine", "traffic", "Typhoons and monsoon."],
  ["Creep is", "very slow downslope movement", "a rapid rockfall", "a flood", "an earthquake", "Tilted posts and walls."],
  ["A debris flow is", "a fast flow of soil, rock and water", "a slow creep", "a dry rockfall", "a glacier", "Very destructive."],
  ["Adding water to a slope", "reduces effective stress and strength", "increases strength", "has no effect", "always stabilises it", "Pore pressure rises."],
  ["Mitigation measures include", "drainage, retaining structures and vegetation", "removing toe support", "adding water", "cutting steeper", "Stabilisation."],
]);
TQ("geology", "Rock mass classification (RQD, RMR)", [
  ["RQD is", "sum of core pieces ≥ 100 mm / total run × 100%", "rock strength", "joint spacing only", "groundwater", "Rock quality designation."],
  ["A 1.5 m core run has pieces ≥ 100 mm totalling 1.2 m. RQD", "80%", "120%", "1.2%", "60%", "1.2/1.5."],
  ["RQD of 90–100% means", "excellent rock", "very poor rock", "soil", "fair rock", "Deere's classes."],
  ["RMR (Bieniawski) adds ratings for", "strength, RQD, spacing, joint condition, groundwater", "only RQD", "only strength", "colour", "Plus orientation adjustment."],
  ["RMR 81–100 is", "Class I, very good rock", "Class V, very poor", "fair rock", "soil", "Higher is better."],
]);
TQ("geology", "Engineering site investigation", [
  ["The first stage of site investigation is", "desk study and site reconnaissance", "drilling deep boreholes", "construction", "load testing", "Gather existing data."],
  ["Boreholes for buildings usually extend below the foundation to about", "1.5–2 times the foundation width (or to rock)", "0.1 m", "100 m always", "1 m only", "Zone of significant stress."],
  ["Undisturbed clay samples are taken with", "thin-walled (Shelby) tubes", "split spoon only", "shovels", "augers only", "Preserves structure."],
  ["Geophysical methods include", "seismic refraction and resistivity", "slump test", "sieve analysis", "Proctor test", "Non-invasive."],
  ["A boring log records", "soil layers, SPT N-values and water level", "only cost", "only colour", "weather", "Basis for design."],
]);

TQ("foundation", "Subsurface exploration & SPT", [
  ["SPT N-value is the blow count for the", "last 300 mm of 450 mm penetration", "first 150 mm", "full 600 mm", "first 300 mm", "63.5 kg hammer, 760 mm drop."],
  ["N60 corrects the blow count to", "60% hammer energy", "60 blows", "60 mm", "60 kPa", "Energy ratio."],
  ["N < 4 in sand means", "very loose sand", "dense sand", "hard clay", "rock", "Relative density classes."],
  ["The split-spoon sampler gives", "disturbed samples", "undisturbed samples", "rock cores", "water samples", "Use for classification."],
  ["CPT measures", "cone resistance and sleeve friction", "blow counts", "core recovery", "permeability only", "Cone penetration test."],
]);
TQ("foundation", "Stress distribution in soil", [
  ["Stress increase under a uniformly loaded circle at its centre uses", "Boussinesq integration", "Rankine", "Coulomb", "Darcy", "Elastic theory."],
  ["Newmark's chart is used for", "stress under irregular loaded areas", "settlement time", "bearing capacity", "pile capacity", "Influence chart."],
  ["Stress under a corner of a rectangle uses", "the influence factor I(m, n)", "Ka", "Nc", "Cc", "Superpose rectangles."],
  ["Stress increase decreases with", "depth", "load", "area", "nothing", "Spreads out."],
  ["A 3 m square footing, 300 kPa. Stress at 3 m depth by 2:1", "75 kPa", "150 kPa", "300 kPa", "33 kPa", "300(9)/(6 × 6)."],
]);
TQ("foundation", "Shallow foundation bearing capacity", [
  ["Meyerhof/Vesic add factors for", "shape, depth and load inclination", "colour", "settlement only", "pile spacing", "General equation."],
  ["Nq for φ = 30° (Meyerhof)", "18.4", "1", "5.14", "100", "Standard table."],
  ["Local shear failure happens in", "loose sand or soft clay", "dense sand", "rock", "steel", "Reduced c and φ."],
  ["Net allowable bearing", "(qu − γDf)/FS", "qu/FS", "qu − FS", "γDf", "Remove overburden."],
  ["A clay with cu = 50 kPa, strip footing, φ = 0 (Nc = 5.14), surface. qu", "257 kPa", "50 kPa", "514 kPa", "128.5 kPa", "5.14 × 50."],
]);
TQ("foundation", "Eccentrically loaded footings", [
  ["Soil pressure under an eccentric load (e ≤ B/6)", "q = P/A (1 ± 6e/B)", "q = P/A", "q = 2P/A", "q = Pe", "Trapezoidal."],
  ["When e > B/6", "part of the footing loses contact (no tension)", "pressure is uniform", "q = 0 everywhere", "nothing changes", "Triangular pressure."],
  ["Meyerhof's effective width", "B' = B − 2e", "B' = B + 2e", "B' = B/2", "B' = e", "Reduced footing."],
  ["P = 600 kN on a 2 m × 2 m footing, e = 0.2 m. qmax", "240 kPa", "150 kPa", "60 kPa", "300 kPa", "150(1 + 0.6)."],
  ["Same footing: qmin", "60 kPa", "0", "240 kPa", "150 kPa", "150(1 − 0.6)."],
]);
TQ("foundation", "Combined & mat foundations", [
  ["A combined footing is used when", "columns are close together or one is at a property line", "soil is rock", "loads are tiny", "there is one column", "Shared footing."],
  ["The combined footing centroid should coincide with", "the resultant of the column loads", "the larger column", "the property line", "the smaller column", "Uniform soil pressure."],
  ["A mat (raft) foundation is used when", "footings would cover more than about half the area", "soil is very strong", "loads are small", "the building is a shed", "Weak soils, heavy loads."],
  ["A strap footing connects", "an exterior footing to an interior footing with a beam", "two piles", "a column to a beam", "two slabs", "Balances eccentricity."],
  ["A compensated (floating) foundation", "excavates soil weight equal to the building load", "floats on water", "uses piles only", "has no basement", "Reduces net pressure."],
]);
TQ("foundation", "Foundation settlement", [
  ["Total settlement", "immediate + primary consolidation + secondary", "only immediate", "only consolidation", "creep only", "Components."],
  ["Immediate settlement is computed with", "elastic theory", "Terzaghi consolidation", "Darcy's law", "Gumbel", "Se = qB(1 − ν²)If/E."],
  ["Differential settlement causes", "distortion and cracking", "uniform movement only", "no damage", "stronger walls", "Angular distortion."],
  ["Allowable angular distortion to avoid cracking in frames", "about 1/300", "1/10", "1/5000", "1/2", "Skempton & MacDonald."],
  ["Secondary compression is due to", "creep of the soil skeleton", "pore water drainage", "elastic strain", "swelling", "After primary."],
]);
TQ("foundation", "Pile foundations", [
  ["End-bearing piles transfer load mainly to", "a firm stratum at the tip", "skin friction", "the pile cap", "the water table", "Point resistance."],
  ["Driven pile capacity can be checked by", "dynamic formulas and pile load tests", "slump test", "sieve analysis", "Proctor", "e.g. Hiley, PDA."],
  ["Bored piles are", "cast in place in a drilled hole", "driven steel", "timber only", "prestressed always", "Drilled shafts."],
  ["Meyerhof point resistance in sand", "qp = q'Nq*", "qp = cu Nc", "qp = 0", "qp = γB", "Limited value."],
  ["A pile load test is usually loaded to", "2–3 times design load", "the design load only", "10 times", "half design load", "Proof or failure test."],
]);
TQ("foundation", "Pile groups", [
  ["Converse-Labarre formula gives", "pile group efficiency", "pile length", "settlement", "pile cap thickness", "Based on spacing."],
  ["Minimum pile spacing is usually", "2.5–3 pile diameters", "1 diameter", "10 diameters", "0.5 m always", "Avoid overlap."],
  ["In clay, group capacity is the lesser of", "sum of single piles and block failure", "single pile only", "sum of piles × 2", "the cap only", "Check both."],
  ["Group settlement compared to a single pile", "is larger", "is smaller", "is equal", "is zero", "Stress zones overlap."],
  ["The 2:1 equivalent footing for a pile group in clay is placed at", "2/3 of the pile length", "the pile tip", "ground level", "mid-cap", "Terzaghi-Peck."],
]);
TQ("foundation", "Retaining walls", [
  ["Gravity walls resist earth pressure by", "their own weight", "anchors", "piles only", "tension bars", "Mass concrete or masonry."],
  ["Cantilever walls are economical up to about", "6–8 m", "30 m", "1 m", "50 m", "Counterforts for taller."],
  ["Counterfort walls have", "vertical ribs behind the stem", "ribs in front", "no heel", "no base", "Tie stem and heel."],
  ["Mechanically stabilised earth walls use", "reinforcing strips or geogrids in fill", "only concrete", "piles", "no fill", "MSE walls."],
  ["Overturning FS =", "ΣMresisting/ΣMoverturning", "ΣMo/ΣMr", "ΣF/ΣM", "W/H", "About the toe."],
]);
TQ("foundation", "Sheet piles & braced cuts", [
  ["Sheet piles are", "interlocking driven sections forming a wall", "bored piles", "footings", "anchors", "Steel, concrete, vinyl."],
  ["Braced cuts use", "struts and wales to support excavation sides", "only gravity walls", "piles at the bottom only", "no support", "Temporary works."],
  ["Peck's apparent pressure diagrams are used for", "strut loads in braced cuts", "bearing capacity", "settlement", "pile capacity", "Empirical envelopes."],
  ["Basal heave is a concern in", "deep cuts in soft clay", "rock", "dense sand", "gravel", "Bottom instability."],
  ["Anchored sheet piles use", "tie-backs or deadman anchors", "no support", "only embedment", "footings", "Reduce embedment and moment."],
]);
TQ("foundation", "Slope stability", [
  ["Culmann's method assumes", "a planar failure surface through the toe", "a circular surface", "no failure", "infinite slope", "Simple slopes."],
  ["Bishop's simplified method satisfies", "moment equilibrium with interslice normal forces", "force only", "nothing", "only vertical forces", "More accurate than Fellenius."],
  ["Typical minimum FS for permanent slopes", "1.5", "1.0", "3.0", "0.8", "Long-term condition."],
  ["Toe cutting a slope", "reduces stability", "increases stability", "has no effect", "always helps drainage", "Removes resisting weight."],
  ["Infinite slope with seepage parallel to surface: FS ≈", "(γ'/γsat) tan φ/tan β", "tan φ/tan β", "c/γH", "1", "About half the dry value."],
]);
TQ("foundation", "Sheet pile walls (cantilever & anchored)", [
  ["Cantilever sheet piles get stability from", "passive resistance on both sides of the toe", "anchors", "struts", "weight", "Embedment only."],
  ["Cantilever sheet piles suit retained heights up to about", "5–6 m", "20 m", "50 m", "0.5 m", "Larger heights need anchors."],
  ["Free earth support method is used for", "anchored sheet piles", "cantilever walls", "gravity walls", "piles", "Shallower embedment."],
  ["Embedment depth is often increased by", "20–40% for safety", "0%", "200%", "1 m always", "Or apply FS to Kp."],
  ["Rowe's moment reduction accounts for", "wall flexibility", "soil weight", "water", "corrosion", "Flexible walls see less moment."],
]);
TQ("foundation", "Braced excavations", [
  ["Wales in a braced excavation", "transfer earth pressure from sheeting to struts", "carry the roof", "are piles", "are drains", "Horizontal beams."],
  ["Strut loads are found by", "tributary areas of Peck's diagram", "Rankine Ka only", "pile formulas", "bearing capacity", "Hinged sheeting assumed."],
  ["Peck's diagram for sand", "uniform 0.65KaγH", "triangular", "trapezoidal 0.2γH", "zero", "Apparent pressure."],
  ["Diaphragm walls are", "cast-in-place concrete walls built in slurry trenches", "timber walls", "sheet piles", "MSE walls", "Deep basements."],
  ["Ground movement around excavations is monitored by", "inclinometers and settlement points", "slump cones", "pycnometers", "Proctor tests", "Instrumentation."],
]);
TQ("foundation", "Dewatering", [
  ["Wellpoints are effective to a lift of about", "5–6 m per stage", "50 m", "0.5 m", "unlimited", "Suction limit."],
  ["Deep wells use", "submersible pumps", "suction only", "gravity", "wellpoints", "Deeper drawdown."],
  ["Dewatering can cause", "settlement of nearby buildings", "uplift only", "no effects", "stronger soil only", "Effective stress rises."],
  ["Sump pumping suits", "shallow excavations in stable soils", "deep sands", "soft silts", "all sites", "Simple open pumping."],
  ["Cut-off walls", "reduce water inflow into the excavation", "add water", "pump water", "are temporary roads", "Sheet piles, slurry walls."],
]);
TQ("foundation", "Underpinning", [
  ["Underpinning means", "strengthening or deepening an existing foundation", "building a new roof", "removing a footing", "adding a floor", "Remedial work."],
  ["Mass concrete underpinning is done", "in short alternate sections (pits)", "all at once", "without excavation", "on the roof", "Hit-and-miss sequence."],
  ["Mini-piles (micropiles) for underpinning are used where", "access is limited", "soil is rock-free only", "loads are zero", "no drilling is possible", "Small rigs."],
  ["Underpinning may be needed when", "adjacent deep excavation or settlement occurs", "painting", "adding windows", "the roof leaks", "Protect existing structure."],
  ["Jet grouting improves soil by", "mixing cement grout with soil using high-pressure jets", "removing soil", "freezing water", "adding sand", "Soilcrete columns."],
]);
