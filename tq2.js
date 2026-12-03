// CivilHub — topic quiz questions: Strength of Materials, Structural Analysis.
TQ("strength", "Simple stress (normal, shear, bearing)", [
  ["A 20 mm × 50 mm bar carries 100 kN tension. Normal stress", "100 MPa", "50 MPa", "200 MPa", "10 MPa", "σ = P/A = 100,000/1000."],
  ["A 20 mm bolt in single shear carries 31.4 kN. Shear stress", "100 MPa", "50 MPa", "200 MPa", "78.5 MPa", "A = π(20²)/4 = 314 mm²."],
  ["The same bolt in double shear under 31.4 kN has a shear stress of", "50 MPa", "100 MPa", "25 MPa", "200 MPa", "Two shear planes share the load."],
  ["Bearing stress of a 20 mm bolt in a 10 mm plate carrying 40 kN", "200 MPa", "127 MPa", "400 MPa", "100 MPa", "σb = P/(dt) = 40,000/200."],
  ["Normal stress acts", "perpendicular to the cut surface", "parallel to the cut surface", "along the bolt shank only", "at 45° always", "Shear stress is the parallel one."],
]);
TQ("strength", "Strain & Hooke's law", [
  ["A 2 m steel rod (E = 200 GPa) is stressed to 100 MPa. Elongation", "1 mm", "2 mm", "0.5 mm", "10 mm", "δ = σL/E = 100(2000)/200,000."],
  ["Hooke's law", "σ = Eε", "σ = E/ε", "ε = Eσ", "σ = ε/E", "Linear elastic range."],
  ["Poisson's ratio is", "−lateral strain / axial strain", "axial / lateral strain", "stress / strain", "shear / normal stress", "ν ≈ 0.3 for steel."],
  ["Strain is", "dimensionless", "in MPa", "in mm", "in N", "Change in length / original length."],
  ["Relation of E, G and ν", "E = 2G(1 + ν)", "G = 2E(1 + ν)", "E = G(1 − ν)", "E = 3G", "Isotropic materials."],
]);
TQ("strength", "Thermal stress", [
  ["Free thermal elongation", "δ = αLΔT", "δ = αΔT/L", "δ = EαΔT", "δ = L/αΔT", "Unrestrained bar."],
  ["A fully restrained steel bar (α = 11.7×10⁻⁶/°C, E = 200 GPa) is heated 50 °C. Stress", "117 MPa", "58.5 MPa", "234 MPa", "11.7 MPa", "σ = EαΔT = 200,000(11.7e-6)(50)."],
  ["A restrained bar that is heated develops", "compression", "tension", "no stress", "shear only", "It is prevented from expanding."],
  ["Thermal stress in a fully restrained bar depends on", "E, α and ΔT, not on length", "length only", "area", "the load", "σ = EαΔT."],
  ["A 10 m rail (α = 11.7×10⁻⁶) warms 30 °C. Free expansion", "3.51 mm", "0.35 mm", "35.1 mm", "1.17 mm", "10,000(11.7e-6)(30)."],
]);
TQ("strength", "Thin-walled pressure vessels", [
  ["Hoop stress in a thin cylinder", "pD/2t", "pD/4t", "pD/t", "2pD/t", "Tangential stress."],
  ["Longitudinal stress in a thin cylinder", "pD/4t", "pD/2t", "pD/t", "pD/8t", "Half the hoop stress."],
  ["Stress in a thin sphere", "pD/4t", "pD/2t", "pD/t", "2pD/t", "Same in all directions."],
  ["A 1 m diameter tank, 10 mm thick, at 2 MPa. Hoop stress", "100 MPa", "50 MPa", "200 MPa", "25 MPa", "2(1000)/(2·10)."],
  ["A vessel is 'thin-walled' when", "t is under about D/20", "t > D/10", "t = D", "it has no seams", "Stress is nearly uniform through t."],
]);
TQ("strength", "Torsion", [
  ["Torsion formula", "τ = Tr/J", "τ = T/J", "τ = Mc/I", "τ = VQ/Ib", "Max at the outer fibre."],
  ["Polar moment of inertia of a solid shaft", "πd⁴/32", "πd⁴/64", "πd³/16", "πd²/4", "J = πd⁴/32."],
  ["Power transmitted by a shaft", "P = 2πNT", "P = T/N", "P = NT/2π", "P = πNT", "N in rev/s."],
  ["Angle of twist", "θ = TL/GJ", "θ = TL/EI", "θ = GJ/TL", "θ = PL/AE", "In radians."],
  ["Max shear stress in a solid shaft", "16T/πd³", "32T/πd³", "T/πd²", "16T/πd⁴", "τ = Tr/J with r = d/2."],
]);
TQ("strength", "Shear & moment diagrams", [
  ["The slope of the moment diagram equals", "the shear", "the load", "the deflection", "zero", "dM/dx = V."],
  ["The slope of the shear diagram equals", "the load intensity (−w)", "the moment", "the reaction", "the span", "dV/dx = −w."],
  ["Maximum moment occurs where", "the shear is zero or changes sign", "the load is largest", "the support is", "the shear is maximum", "dM/dx = 0."],
  ["Under a UDL the moment diagram is", "a parabola", "a straight line", "a cubic", "constant", "Second degree."],
  ["Max moment of a 6 m simple beam with 10 kN/m", "45 kN·m", "90 kN·m", "30 kN·m", "60 kN·m", "wL²/8 = 10(36)/8."],
]);
TQ("strength", "Flexural & shear stresses in beams", [
  ["Flexure formula", "σ = Mc/I", "σ = My/A", "σ = P/A", "σ = Tr/J", "Bending stress."],
  ["Section modulus of a rectangle", "bh²/6", "bh³/12", "bh²/12", "bh/6", "S = I/c."],
  ["Max shear stress in a rectangular beam", "1.5V/A", "V/A", "2V/A", "4V/3A", "At the neutral axis."],
  ["A 100 × 200 mm beam carries M = 10 kN·m. Max bending stress", "15 MPa", "30 MPa", "7.5 MPa", "10 MPa", "S = 100(200²)/6 = 666,667 mm³."],
  ["Bending stress is zero at", "the neutral axis", "the top fibre", "the bottom fibre", "the supports only", "y = 0."],
]);
TQ("strength", "Beam deflection", [
  ["Max deflection of a simple beam under UDL", "5wL⁴/384EI", "wL⁴/8EI", "wL³/48EI", "PL³/3EI", "At midspan."],
  ["Max deflection of a cantilever with end load P", "PL³/3EI", "PL³/48EI", "PL³/8EI", "5PL³/384EI", "At the free end."],
  ["Doubling the span of a simple beam under UDL multiplies deflection by", "16", "4", "8", "2", "Deflection ∝ L⁴."],
  ["EI is called the", "flexural rigidity", "section modulus", "torsional rigidity", "axial stiffness", "Resistance to bending."],
  ["The elastic curve equation", "EI y'' = M", "EI y' = V", "EI y = M", "y'' = EI/M", "Double integration starts here."],
]);
TQ("strength", "Combined stresses & Mohr's circle", [
  ["Centre of Mohr's circle", "(σx + σy)/2", "(σx − σy)/2", "τxy", "σx + σy", "Average normal stress."],
  ["σx = 80, σy = 20, τ = 40 MPa. Radius of Mohr's circle", "50 MPa", "40 MPa", "30 MPa", "60 MPa", "√(30² + 40²)."],
  ["The principal stresses for the same state", "100 and 0 MPa", "80 and 20 MPa", "90 and 10 MPa", "50 and −50 MPa", "50 ± 50."],
  ["On principal planes the shear stress is", "zero", "maximum", "equal to the normal stress", "half the radius", "Definition."],
  ["Planes of maximum shear are at ___ to the principal planes", "45°", "90°", "30°", "60°", "2θ = 90° on the circle."],
]);
TQ("strength", "Columns", [
  ["Euler's critical load", "π²EI/(KL)²", "πEI/L", "π²EA/L", "EI/L²", "Elastic buckling."],
  ["K for a column fixed at both ends", "0.5", "1.0", "0.7", "2.0", "Effective length 0.5L."],
  ["K for a cantilever column (fixed–free)", "2.0", "1.0", "0.5", "0.7", "Effective length 2L."],
  ["Slenderness ratio", "KL/r", "L/d", "I/A", "P/A", "r = radius of gyration."],
  ["Doubling the length of a pinned column changes Pcr by a factor of", "1/4", "1/2", "2", "4", "Pcr ∝ 1/L²."],
]);
TQ("strength", "Combined axial and bending stress", [
  ["Combined stress at a fibre", "σ = P/A ± Mc/I", "σ = P/A × Mc/I", "σ = M/P", "σ = PA + MI", "Superposition."],
  ["Eccentric load: the moment equals", "Pe", "P/e", "P + e", "Pe²", "Eccentricity times load."],
  ["For no tension in a rectangular footing, the load must lie within the", "middle third (kern)", "middle half", "outer third", "edge", "e ≤ b/6."],
  ["A 200 × 200 mm post with P = 400 kN at e = 0 has stress", "10 MPa", "20 MPa", "5 MPa", "40 MPa", "400,000/40,000."],
  ["Kern limit for a rectangle of width b", "b/6", "b/3", "b/4", "b/2", "Middle-third rule."],
]);
TQ("strength", "Standard beam deflection formulas", [
  ["Simple beam, centre point load: max deflection", "PL³/48EI", "PL³/3EI", "5PL³/384EI", "PL³/192EI", "At midspan."],
  ["Cantilever with UDL: max deflection", "wL⁴/8EI", "wL⁴/3EI", "5wL⁴/384EI", "wL⁴/48EI", "At the free end."],
  ["Fixed–fixed beam, centre point load: max deflection", "PL³/192EI", "PL³/48EI", "PL³/3EI", "PL³/96EI", "One-quarter of the simple-beam value."],
  ["Fixed–fixed beam with UDL: max deflection", "wL⁴/384EI", "5wL⁴/384EI", "wL⁴/8EI", "wL⁴/185EI", "One-fifth of the simple-beam value."],
  ["Cantilever end slope under end load P", "PL²/2EI", "PL³/3EI", "PL²/EI", "PL/EI", "θ = PL²/2EI."],
]);

TQ("structural", "Determinacy & stability", [
  ["A 2-D beam is statically determinate when the number of reactions is", "3 (and they are not concurrent or parallel)", "2", "4", "any number", "Three equilibrium equations."],
  ["A propped cantilever is indeterminate to the", "1st degree", "2nd degree", "3rd degree", "0 degree", "4 reactions − 3 equations."],
  ["A fixed–fixed beam (with axial restraint) is indeterminate to the", "3rd degree", "1st degree", "2nd degree", "0 degree", "6 reactions − 3."],
  ["A structure with all reactions parallel is", "geometrically unstable", "always determinate", "indeterminate", "stable", "It cannot resist a perpendicular force."],
  ["For a plane truss, m + r > 2j means", "statically indeterminate", "unstable", "determinate", "a mechanism", "More unknowns than equations."],
]);
TQ("structural", "Influence lines", [
  ["An influence line shows", "the effect at one point as a unit load moves", "the moment along the beam for a fixed load", "the deflected shape", "the load distribution", "Definition."],
  ["Müller-Breslau principle", "the influence line is the deflected shape after releasing the function", "the sum of moments is zero", "M = EI/R", "virtual work is zero", "Qualitative influence lines."],
  ["Max reaction from a UDL using an influence line", "load the positive area", "load the whole span always", "load the negative area", "place it at midspan only", "Load where ordinates are positive."],
  ["Influence line of the reaction at A of a simple beam: value at A", "1", "0", "0.5", "L", "Load right on the support."],
  ["Influence lines for statically determinate structures are", "straight-line segments", "parabolas", "cubic curves", "circles", "Curved only for indeterminate structures."],
]);
TQ("structural", "Deflection — double integration", [
  ["Double integration starts from", "EI y'' = M(x)", "EI y = M", "y' = M/EI²", "EI y''' = M", "Elastic curve."],
  ["Boundary conditions at a pin support", "y = 0", "y' = 0", "y = 0 and y' = 0", "M = EI", "No vertical deflection."],
  ["Boundary conditions at a fixed support", "y = 0 and y' = 0", "y = 0 only", "M = 0", "V = 0", "No deflection, no rotation."],
  ["The first integration of EI y'' = M gives", "EI × slope", "EI × deflection", "the shear", "the load", "EI y' = ∫M dx + C₁."],
  ["Macaulay's (singularity) functions help with", "loads that start part-way along the beam", "dynamic loads", "trusses", "columns", "One equation for the whole beam."],
]);
TQ("structural", "Deflection — moment-area & conjugate beam", [
  ["First moment-area theorem: change in slope between A and B", "area of M/EI between A and B", "moment of M/EI area", "the shear", "zero", "θ_B − θ_A = ∫M/EI dx."],
  ["Second moment-area theorem gives the", "tangential deviation", "change in slope", "reaction", "axial force", "Moment of the M/EI area."],
  ["In the conjugate beam, a fixed end becomes", "a free end", "a fixed end", "a pin", "a roller", "Slope and deflection are zero at the real fixed end."],
  ["Conjugate beam load is", "M/EI", "w", "V/EI", "EI/M", "The real moment diagram divided by EI."],
  ["Conjugate beam moment equals the real", "deflection", "slope", "shear", "load", "Conjugate shear = real slope."],
]);
TQ("structural", "Virtual work / unit load", [
  ["Unit load method for beam deflection", "Δ = ∫ Mm/EI dx", "Δ = ∫ M/EI dx", "Δ = PL/AE", "Δ = ∫ Vv dx", "m = moment from a unit load."],
  ["For trusses the unit load deflection is", "Σ nNL/AE", "Σ NL/AE", "Σ nL", "Σ Mm/EI", "n = member force from the unit load."],
  ["To find a rotation you apply a", "unit couple", "unit load", "zero load", "real load", "The 'virtual' action matches the wanted displacement."],
  ["A positive result in the unit load method means", "displacement is in the direction of the unit load", "it is opposite", "the structure is unstable", "an error", "Sign convention."],
  ["Virtual work is based on", "conservation of energy", "Hooke's law only", "Newton's 3rd law", "Bernoulli's principle", "External virtual work = internal virtual work."],
]);
TQ("structural", "Three-moment equation", [
  ["The three-moment equation relates", "moments at three consecutive supports", "three loads", "three spans' deflections", "three reactions", "Clapeyron's equation."],
  ["It is used for", "continuous beams", "trusses", "frames with sway", "columns", "Indeterminate beams over supports."],
  ["At a simple end support, the moment is", "zero", "maximum", "wL²/8", "unknown", "Pin or roller end."],
  ["For a UDL on span L, the load term 6Aā/L equals", "wL³/4", "wL²/8", "wL⁴/24", "wL/2", "Standard load term."],
  ["A fixed end in the three-moment equation is modelled by", "an imaginary zero-length span", "a pin", "a free end", "a spring", "Gives zero slope there."],
]);
TQ("structural", "Moment distribution method", [
  ["Moment distribution was developed by", "Hardy Cross", "Clapeyron", "Castigliano", "Maxwell", "1930."],
  ["Carry-over factor to a far fixed end (prismatic member)", "½", "1", "0", "¾", "Half the balanced moment carries over."],
  ["Stiffness of a member with far end fixed", "4EI/L", "3EI/L", "2EI/L", "EI/L", "Far end pinned: 3EI/L."],
  ["Fixed-end moment for a UDL", "wL²/12", "wL²/8", "wL²/24", "wL/2", "At each end."],
  ["Fixed-end moment for a centre point load", "PL/8", "PL/4", "PL/12", "PL/2", "At each end."],
]);
TQ("structural", "Slope-deflection method", [
  ["Unknowns in the slope-deflection method are", "joint rotations and sway", "member forces", "reactions", "loads", "Displacement method."],
  ["Slope-deflection equation", "M = 2EI/L(2θA + θB − 3ψ) + FEM", "M = EI/L(θA + θB)", "M = 4EI/L θ", "M = PL/8", "Standard form, ψ = Δ/L."],
  ["The joint equilibrium condition is", "sum of member end moments at the joint = 0", "sum of forces = 0", "θ = 0", "ψ = 0", "One equation per free joint."],
  ["Sway (ψ) is considered when", "the frame can move sideways", "all joints are fixed", "the frame is symmetric and symmetrically loaded", "there are no columns", "Unbraced frames."],
  ["Slope-deflection is a", "displacement (stiffness) method", "force (flexibility) method", "graphical method", "plastic method", "Unknowns are displacements."],
]);
TQ("structural", "Approximate analysis (portal/cantilever)", [
  ["Portal method assumes inflection points at", "mid-height of columns and mid-span of beams", "the supports", "quarter points", "beam ends", "Hinges where moment is zero."],
  ["In the portal method, interior columns take ___ the shear of exterior columns", "twice", "half", "the same", "three times", "Interior columns serve two bays."],
  ["The cantilever method assumes column axial stress is", "proportional to distance from the centroid of the columns", "uniform", "zero", "the same in all columns", "Like a cantilever beam in bending."],
  ["Portal method suits", "low frames under lateral load", "tall slender towers", "trusses", "cables", "Cantilever method suits tall frames."],
  ["For gravity loads, approximate analysis often assumes inflection points at about ___ of the span from each end", "0.1L", "0.5L", "0.25L", "0.33L", "Rule of thumb."],
]);
TQ("structural", "Virtual work (unit load method)", [
  ["Maxwell's reciprocal theorem: deflection at A from a load at B equals", "deflection at B from the same load at A", "zero", "twice the other", "the slope at A", "δAB = δBA."],
  ["Castigliano's 2nd theorem: deflection equals", "∂U/∂P", "∂P/∂U", "U/P", "PU", "Partial derivative of strain energy."],
  ["Strain energy in an axial member", "P²L/2AE", "PL/AE", "P²L/AE", "PL²/2E", "U = P²L/(2AE)."],
  ["Strain energy in bending", "∫M²/2EI dx", "∫M/EI dx", "∫M²/EI dx", "∫MEI dx", "U = ∫M²dx/(2EI)."],
  ["Truss deflection: member with N = 10 kN, n = 0.5, L = 2 m, AE = 20,000 kN contributes", "0.5 mm", "1 mm", "0.25 mm", "5 mm", "nNL/AE = 0.5(10)(2)/20,000 = 0.0005 m."],
]);
TQ("structural", "Plastic analysis & collapse mechanisms", [
  ["Plastic moment", "Mp = Fy Z", "Mp = Fy S", "Mp = Fy I", "Mp = Fy A", "Z = plastic section modulus."],
  ["Shape factor of a rectangle", "1.5", "1.0", "1.7", "1.14", "Z/S = (bh²/4)/(bh²/6)."],
  ["Collapse load of a simple beam with centre load", "4Mp/L", "8Mp/L", "6Mp/L", "2Mp/L", "One hinge at midspan."],
  ["Collapse load of a fixed–fixed beam with centre load", "8Mp/L", "4Mp/L", "6Mp/L", "16Mp/L", "Three hinges: 2 ends + centre."],
  ["Collapse UDL for a fixed–fixed beam", "16Mp/L²", "8Mp/L²", "12Mp/L²", "11.66Mp/L²", "wL²/8 = 2Mp."],
]);
