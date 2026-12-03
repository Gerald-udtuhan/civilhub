// CivilHub — topic quiz questions: Engineering Mathematics, Statics, Dynamics.
// Format: [question, right answer, wrong, wrong, wrong, explanation]
TQ("math", "Algebra & progressions", [
  ["Find the 10th term of the arithmetic progression 3, 7, 11, …", "39", "40", "43", "35", "aₙ = a₁ + (n−1)d = 3 + 9(4) = 39."],
  ["Sum of the first 20 terms of 2, 5, 8, …", "610", "620", "590", "600", "S = n/2[2a + (n−1)d] = 10[4 + 57] = 610."],
  ["The 6th term of the geometric progression 2, 6, 18, … is", "486", "162", "1458", "243", "aₙ = a₁rⁿ⁻¹ = 2(3⁵) = 486."],
  ["Sum to infinity of 1 + 1/2 + 1/4 + …", "2", "1.5", "4", "Infinite", "S∞ = a/(1 − r) = 1/(1 − 0.5) = 2."],
  ["Solve for x: log₂(x) + log₂(x − 2) = 3", "4", "2", "−2", "8", "x(x − 2) = 8 → x² − 2x − 8 = 0 → x = 4 (x = −2 is rejected)."],
  ["The harmonic mean of 3 and 6 is", "4", "4.5", "4.24", "5", "HM = 2ab/(a + b) = 36/9 = 4."],
]);
TQ("math", "Plane & spherical trigonometry", [
  ["In a triangle, a = 10, A = 30°, B = 45°. Find b.", "14.14", "12.25", "7.07", "17.32", "Sine law: b = a·sinB/sinA = 10(0.7071)/0.5 = 14.14."],
  ["Two sides 5 and 8 include an angle of 60°. The third side is", "7", "6.5", "9.43", "8", "Cosine law: c² = 25 + 64 − 2(5)(8)(0.5) = 49 → c = 7."],
  ["sin²θ + cos²θ equals", "1", "0", "tan²θ", "sec²θ", "Pythagorean identity."],
  ["Area of a triangle with sides 3, 4 and 5", "6", "7.5", "12", "10", "Right triangle: ½(3)(4) = 6 (Heron's formula gives the same)."],
  ["An angle of 2.5 radians in degrees is about", "143.2°", "125.0°", "157.1°", "135.0°", "2.5 × 180/π = 143.24°."],
]);
TQ("math", "Analytic geometry", [
  ["Distance between (1, 2) and (4, 6)", "5", "7", "√7", "25", "d = √(3² + 4²) = 5."],
  ["Slope of the line 3x − 4y + 8 = 0", "3/4", "−3/4", "4/3", "−4/3", "y = (3/4)x + 2, so m = 3/4."],
  ["Distance from (2, 3) to the line 3x + 4y − 8 = 0", "2", "1.8", "2.4", "3", "d = |3(2) + 4(3) − 8|/5 = 10/5 = 2."],
  ["Lines with slopes m₁ and m₂ are perpendicular when", "m₁m₂ = −1", "m₁ = m₂", "m₁ + m₂ = 0", "m₁m₂ = 1", "Perpendicular slopes are negative reciprocals."],
  ["Midpoint of (−2, 4) and (6, −2)", "(2, 1)", "(4, 2)", "(2, 3)", "(4, 1)", "((−2 + 6)/2, (4 − 2)/2) = (2, 1)."],
]);
TQ("math", "Differential calculus", [
  ["d/dx (x³ − 4x)", "3x² − 4", "3x² − 4x", "x² − 4", "3x − 4", "Power rule term by term."],
  ["d/dx (sin 2x)", "2cos 2x", "cos 2x", "−2cos 2x", "2sin x cos x", "Chain rule: cos(2x)·2."],
  ["The maximum of y = −x² + 6x + 1 occurs at x =", "3", "6", "−3", "1", "y' = −2x + 6 = 0 → x = 3."],
  ["Slope of y = eˣ at x = 0", "1", "0", "e", "Undefined", "y' = eˣ = 1 at x = 0."],
  ["A square's side grows at 2 cm/s. How fast is its area growing when the side is 5 cm?", "20 cm²/s", "10 cm²/s", "25 cm²/s", "4 cm²/s", "dA/dt = 2s(ds/dt) = 2(5)(2) = 20."],
]);
TQ("math", "Integral calculus", [
  ["∫ 3x² dx", "x³ + C", "6x + C", "x³/3 + C", "3x³ + C", "Reverse power rule."],
  ["∫₀² x dx", "2", "4", "1", "0.5", "x²/2 from 0 to 2 = 2."],
  ["Area under y = x² from 0 to 3", "9", "27", "3", "6", "x³/3 from 0 to 3 = 9."],
  ["∫ (1/x) dx", "ln|x| + C", "−1/x² + C", "x⁻² + C", "eˣ + C", "Standard integral."],
  ["∫₀^π sin x dx", "2", "0", "1", "−2", "−cos x from 0 to π = 1 + 1 = 2."],
]);
TQ("math", "Differential equations", [
  ["The order of y'' + 3y' + 2y = 0 is", "2", "1", "3", "0", "The highest derivative is the second."],
  ["Solution of dy/dx = ky", "y = Ce^{kx}", "y = kx + C", "y = Ce^{−x/k}", "y = Cx^k", "Separate variables: ln y = kx + C."],
  ["Bacteria double every 3 hours. Starting with 100, how many after 9 hours?", "800", "600", "900", "300", "Three doublings: 100 × 2³ = 800."],
  ["Integrating factor of y' + 2y = x", "e^{2x}", "e^{x²}", "e^{−2x}", "2x", "IF = e^{∫2dx} = e^{2x}."],
  ["A DE is linear in y if", "y and its derivatives appear only to the first power and are not multiplied together", "it has constant coefficients", "it is first order", "it has no x terms", "Definition of a linear DE."],
]);
TQ("math", "Probability & statistics", [
  ["Probability of getting a sum of 7 with two dice", "1/6", "1/12", "7/36", "1/9", "6 favourable outcomes out of 36."],
  ["Mean of 4, 8, 6, 10, 2", "6", "5", "8", "7", "Sum 30 ÷ 5 = 6."],
  ["Number of ways to choose 3 people from 7", "35", "210", "21", "42", "C(7,3) = 7!/(3!4!) = 35."],
  ["Median of 3, 9, 1, 7, 5", "5", "7", "3", "4", "Sorted: 1, 3, 5, 7, 9 — middle value 5."],
  ["Two coins are tossed. Probability of at least one head", "3/4", "1/2", "1/4", "2/3", "1 − P(no heads) = 1 − 1/4."],
]);
TQ("math", "Numerical methods", [
  ["Newton-Raphson iteration formula", "xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ)", "xₙ₊₁ = xₙ + f(xₙ)f'(xₙ)", "xₙ₊₁ = (a + b)/2", "xₙ₊₁ = f(xₙ)", "Tangent-line root finding."],
  ["The bisection method needs", "an interval where f changes sign", "the derivative of f", "three starting points", "a symmetric function", "The root is bracketed between a and b with f(a)f(b) < 0."],
  ["Simpson's 1/3 rule needs the number of strips to be", "even", "odd", "a multiple of 3", "any number", "It fits parabolas over pairs of strips."],
  ["Trapezoidal rule for ∫₀² x² dx with one strip gives", "4", "2.67", "8", "2", "(h/2)(f₀ + f₁) = (2/2)(0 + 4) = 4 (exact is 2.67)."],
  ["One Newton step for x² − 2 = 0 from x₀ = 1 gives", "1.5", "1.414", "2", "1.25", "x₁ = 1 − (1 − 2)/2 = 1.5."],
]);
TQ("math", "Complex numbers", [
  ["i² equals", "−1", "1", "i", "−i", "Definition of the imaginary unit."],
  ["(3 + 4i) + (1 − 2i)", "4 + 2i", "4 + 6i", "2 + 2i", "3 − 8i", "Add real and imaginary parts."],
  ["Modulus of 3 + 4i", "5", "7", "25", "1", "√(3² + 4²) = 5."],
  ["(2 + i)(2 − i)", "5", "3", "4 − i", "5 + 4i", "4 − i² = 4 + 1 = 5."],
  ["i⁷ equals", "−i", "i", "1", "−1", "i⁴ = 1, so i⁷ = i³ = −i."],
]);
TQ("math", "Laplace transforms", [
  ["L{1}", "1/s", "s", "1", "1/s²", "∫₀^∞ e^{−st} dt = 1/s."],
  ["L{e^{at}}", "1/(s − a)", "1/(s + a)", "a/s", "s/(s − a)", "Standard transform."],
  ["L{t}", "1/s²", "1/s", "2/s³", "s", "L{tⁿ} = n!/sⁿ⁺¹."],
  ["L{sin kt}", "k/(s² + k²)", "s/(s² + k²)", "k/(s² − k²)", "1/(s² + k²)", "Standard transform."],
  ["L{y'} equals", "sY(s) − y(0)", "sY(s)", "Y(s)/s", "s²Y(s) − y(0)", "Derivative property."],
]);
TQ("math", "Analytic geometry (conic sections)", [
  ["Radius of x² + y² − 6x + 8y = 0", "5", "10", "25", "7", "(x − 3)² + (y + 4)² = 25 → r = 5."],
  ["The eccentricity of a parabola is", "1", "0", "less than 1", "greater than 1", "e = 1 for every parabola."],
  ["Focus of y² = 8x", "(2, 0)", "(8, 0)", "(4, 0)", "(0, 2)", "y² = 4ax with a = 2."],
  ["The conic with eccentricity greater than 1 is a", "hyperbola", "ellipse", "parabola", "circle", "e > 1 is a hyperbola."],
  ["Length of the major axis of x²/25 + y²/9 = 1", "10", "5", "6", "8", "2a = 2(5) = 10."],
]);
TQ("math", "Spherical trigonometry", [
  ["The sum of the angles of a spherical triangle is", "between 180° and 540°", "exactly 180°", "less than 180°", "exactly 360°", "Spherical excess E = A + B + C − 180° > 0."],
  ["Area of a spherical triangle", "πR²E/180°", "½ab sin C", "4πR²", "R²E", "E is the spherical excess in degrees."],
  ["Napier's rules apply to", "right spherical triangles", "oblique plane triangles", "any polygon", "isosceles plane triangles", "They solve right spherical triangles."],
  ["One nautical mile is the arc of", "1 minute of a great circle", "1 degree of latitude", "1 second of longitude", "1 km", "1 nmi ≈ 1852 m = 1′ of arc."],
  ["A spherical triangle has angles 90°, 90°, 90° on a sphere of radius R. Its area is", "πR²/2", "πR²", "πR²/4", "2πR²", "E = 90°: area = πR²(90)/180 = πR²/2 (one-eighth of the sphere)."],
]);
TQ("math", "Solid mensuration", [
  ["Volume of a sphere of radius 3", "36π", "27π", "12π", "108π", "4/3 πr³ = 4/3 π(27) = 36π."],
  ["Volume of a cone, r = 3, h = 4", "12π", "36π", "16π", "48π", "⅓πr²h = ⅓π(9)(4) = 12π."],
  ["Lateral area of a cylinder, r = 2, h = 5", "20π", "10π", "28π", "40π", "2πrh = 20π."],
  ["Prismoidal formula for volume", "V = L(A₁ + 4Am + A₂)/6", "V = L(A₁ + A₂)/2", "V = ⅓Bh", "V = Am·L", "Exact for prismoids."],
  ["Surface area of a sphere of radius 2", "16π", "8π", "32π/3", "4π", "4πr² = 16π."],
]);
TQ("math", "Vectors & matrices", [
  ["Determinant of [[2, 3], [1, 4]]", "5", "11", "8", "−5", "2(4) − 3(1) = 5."],
  ["Dot product of (1, 2, 3) and (4, 0, −1)", "1", "7", "−1", "4", "4 + 0 − 3 = 1."],
  ["Magnitude of (2, 3, 6)", "7", "11", "√11", "49", "√(4 + 9 + 36) = 7."],
  ["Two vectors are perpendicular when their", "dot product is zero", "cross product is zero", "magnitudes are equal", "sum is zero", "a·b = |a||b|cos 90° = 0."],
  ["A matrix has an inverse only if", "its determinant is not zero", "it is symmetric", "it is square and positive", "all entries are non-zero", "A⁻¹ = adj(A)/det(A)."],
]);
TQ("math", "Second-order differential equations", [
  ["Characteristic roots of y'' − 5y' + 6y = 0", "2 and 3", "−2 and −3", "1 and 6", "−1 and 6", "r² − 5r + 6 = (r − 2)(r − 3)."],
  ["General solution of y'' + 4y = 0", "C₁cos 2x + C₂sin 2x", "C₁e^{2x} + C₂e^{−2x}", "(C₁ + C₂x)e^{2x}", "C₁cos 4x + C₂sin 4x", "Roots ±2i."],
  ["Repeated root r gives the solution", "(C₁ + C₂x)e^{rx}", "C₁e^{rx} + C₂e^{rx}", "C₁cos rx + C₂sin rx", "C₁x^r", "Multiply the second solution by x."],
  ["y'' + 2y' + y = 0 has a", "repeated root −1", "complex pair", "roots 1 and −1", "root 0", "(r + 1)² = 0."],
  ["Damped free vibration mẍ + cẋ + kx = 0 is underdamped when", "c² < 4mk", "c² = 4mk", "c² > 4mk", "c = 0 only", "Complex roots oscillate with decay."],
]);

TQ("statics", "Force systems & resultants", [
  ["Resultant of 30 N east and 40 N north", "50 N", "70 N", "10 N", "35 N", "√(30² + 40²) = 50 N."],
  ["Two equal forces of 10 N at 120° to each other have a resultant of", "10 N", "20 N", "17.3 N", "0", "R² = 100 + 100 + 2(100)cos120° = 100."],
  ["x-component of a 100 N force at 30° above the x-axis", "86.6 N", "50 N", "100 N", "57.7 N", "100 cos 30° = 86.6 N."],
  ["Concurrent forces are forces whose lines of action", "meet at one point", "are parallel", "lie on one line", "are perpendicular", "Definition."],
  ["Forces of 20 N and 50 N act along the same line in opposite directions. The resultant is", "30 N toward the 50 N force", "70 N", "30 N toward the 20 N force", "0", "50 − 20 = 30 N."],
]);
TQ("statics", "Moments & couples", [
  ["Moment of a 50 N force at a 2 m perpendicular distance", "100 N·m", "25 N·m", "52 N·m", "50 N·m", "M = Fd = 100 N·m."],
  ["A couple consists of", "two equal, opposite, parallel non-collinear forces", "two equal collinear forces", "any two forces", "a force and its reaction", "Its resultant force is zero."],
  ["The moment of a couple about any point", "is the same", "is zero", "depends on the point", "is twice the force", "A couple is a free vector."],
  ["Varignon's theorem says the moment of a resultant equals", "the sum of the moments of its components", "the largest component's moment", "zero", "the force times its length", "Principle of moments."],
  ["Two opposite, parallel 10 N forces 0.5 m apart form a couple of", "5 N·m", "10 N·m", "20 N·m", "2.5 N·m", "C = Fd = 10(0.5) = 5 N·m."],
]);
TQ("statics", "Equilibrium of rigid bodies", [
  ["Equations of equilibrium for a 2-D rigid body", "ΣFx = 0, ΣFy = 0, ΣM = 0", "ΣF = ma", "ΣFx = 0 only", "ΣM = Iα", "Three independent equations."],
  ["A 6 m simple beam has 12 kN at midspan. Each reaction is", "6 kN", "12 kN", "3 kN", "4 kN", "Symmetric: 12/2."],
  ["A 6 m simple beam has 12 kN at 2 m from A. The reaction at B is", "4 kN", "8 kN", "6 kN", "2 kN", "ΣM_A: R_B(6) = 12(2) → R_B = 4 kN."],
  ["A pin support provides", "two force components", "one moment and one force", "one force normal to the surface", "three components", "Rx and Ry, no moment."],
  ["A fixed support in 2-D provides", "Rx, Ry and a moment", "only Ry", "Rx and Ry only", "only a moment", "It restrains translation and rotation."],
]);
TQ("statics", "Trusses (joints & sections)", [
  ["The method of sections can solve up to how many unknowns per cut?", "3", "2", "4", "1", "Three equations of equilibrium."],
  ["A zero-force member is found at an unloaded joint where", "two non-collinear members meet", "three members meet at angles", "a load acts", "a support is", "Both forces must be zero."],
  ["In a simple truss, m + r = 2j means the truss is", "statically determinate", "unstable", "indeterminate", "a mechanism", "Equations equal unknowns."],
  ["Truss members carry", "only axial force", "bending moment", "shear only", "torsion", "Two-force members with pinned joints."],
  ["At a joint, a vertical member and two collinear horizontal members meet with no load. The vertical member force is", "zero", "equal to the horizontal force", "half the load", "unknown", "ΣFy = 0 gives zero."],
]);
TQ("statics", "Frames & machines", [
  ["Frames differ from trusses because they have", "at least one multi-force member", "only two-force members", "no pins", "only axial forces", "Members can carry bending."],
  ["To analyse a frame you", "draw free-body diagrams of each member", "use the method of joints only", "assume all members are two-force", "ignore pin forces", "Pin forces are equal and opposite between members."],
  ["Mechanical advantage of a lever with effort arm 2 m and load arm 0.5 m", "4", "0.25", "2.5", "1", "MA = 2/0.5 = 4."],
  ["A machine is a structure that", "transmits and changes forces", "is always stationary and rigid", "has only two-force members", "carries no load", "Pliers, jacks, linkages."],
  ["Pliers grip with 200 N on the handles at 100 mm from the pin; the jaw is 25 mm from the pin. Grip force", "800 N", "50 N", "200 N", "500 N", "200(100) = F(25)."],
]);
TQ("statics", "Friction", [
  ["Friction force at impending motion", "μN", "μ/N", "N/μ", "μ + N", "F = μsN."],
  ["A block on an incline is about to slide at 30°. μs =", "0.577", "0.5", "0.866", "1.732", "μ = tan φ = tan 30°."],
  ["Kinetic friction is usually", "less than static friction", "greater than static friction", "equal to the normal force", "zero", "μk < μs."],
  ["A 100 N block rests on a floor with μ = 0.3. The horizontal force to start it moving is", "30 N", "100 N", "33.3 N", "3 N", "F = 0.3(100)."],
  ["Belt friction ratio T₁/T₂", "e^{μβ}", "μβ", "1 + μβ", "e^{−μβ}", "Capstan equation, β in radians."],
]);
TQ("statics", "Centroids & centers of gravity", [
  ["Centroid of a triangle from its base", "h/3", "h/2", "2h/3", "h/4", "One-third of the height."],
  ["Centroid of a semicircle from its diameter", "4r/3π", "r/2", "2r/π", "3r/8", "ȳ = 4r/(3π)."],
  ["Centroid of a rectangle 4 m wide and 6 m tall from its base", "3 m", "2 m", "4 m", "6 m", "Half the height."],
  ["Composite areas: x̄ =", "ΣAx/ΣA", "ΣA/Σx", "ΣAx", "Σx/n", "Weighted average."],
  ["Centroid of a quarter-circle from each straight edge", "4r/3π", "r/2", "2r/3", "r/π", "Same as the semicircle distance."],
]);
TQ("statics", "Moment of inertia", [
  ["I of a rectangle about its centroidal axis (b × h)", "bh³/12", "bh³/3", "bh²/6", "b³h/12", "Standard formula."],
  ["I of a rectangle about its base", "bh³/3", "bh³/12", "bh³/36", "bh³/4", "Transfer: bh³/12 + bh(h/2)²."],
  ["Parallel-axis theorem", "I = Ī + Ad²", "I = Ī − Ad²", "I = Ad", "I = Ī + Ad", "Transfer to a parallel axis."],
  ["I of a circle about its diameter", "πr⁴/4", "πr⁴/2", "πd⁴/32", "πr²/4", "Polar J = πr⁴/2."],
  ["Radius of gyration", "√(I/A)", "I/A", "A/I", "√(A/I)", "k = √(I/A)."],
]);

TQ("dynamics", "Rectilinear motion", [
  ["A car accelerates from rest at 2 m/s² for 5 s. Its speed is", "10 m/s", "25 m/s", "5 m/s", "20 m/s", "v = at = 10 m/s."],
  ["Distance covered in the same 5 s", "25 m", "50 m", "10 m", "12.5 m", "s = ½at² = 25 m."],
  ["A ball is dropped from 20 m. Time to hit the ground (g = 9.81)", "2.02 s", "4.08 s", "1.43 s", "2.5 s", "t = √(2h/g)."],
  ["A car at 20 m/s brakes at 4 m/s². Stopping distance", "50 m", "100 m", "80 m", "25 m", "v² = 2as → s = 400/8."],
  ["Velocity is the derivative of", "position with respect to time", "acceleration", "force", "momentum", "v = dx/dt."],
]);
TQ("dynamics", "Projectile motion", [
  ["Maximum range on level ground occurs at a launch angle of", "45°", "30°", "60°", "90°", "R = v²sin2θ/g is largest at 2θ = 90°."],
  ["Range of a projectile at 20 m/s and 45° (g = 9.81)", "40.8 m", "20.4 m", "81.5 m", "28.8 m", "R = 400/9.81."],
  ["At the top of its path, a projectile's vertical velocity is", "zero", "maximum", "equal to the launch speed", "g", "It changes sign at the top."],
  ["Horizontal velocity of a projectile (no air drag)", "stays constant", "increases", "decreases", "is zero", "No horizontal force."],
  ["Maximum height for v₀ = 20 m/s straight up", "20.4 m", "40.8 m", "10.2 m", "2.04 m", "h = v²/2g = 400/19.62."],
]);
TQ("dynamics", "Curvilinear motion", [
  ["Normal (centripetal) acceleration", "v²/r", "v/r", "vr", "r/v²", "aₙ = v²/r."],
  ["A car at 20 m/s on a 100 m radius curve has aₙ =", "4 m/s²", "2 m/s²", "0.2 m/s²", "5 m/s²", "400/100."],
  ["Tangential acceleration changes the", "speed", "direction only", "radius", "mass", "aₜ = dv/dt."],
  ["Angular speed of 120 rpm in rad/s", "12.57", "2", "6.28", "20", "120(2π)/60."],
  ["v = rω. A wheel of radius 0.5 m at 10 rad/s has rim speed", "5 m/s", "20 m/s", "10 m/s", "0.05 m/s", "0.5 × 10."],
]);
TQ("dynamics", "Newton's 2nd law (kinetics)", [
  ["Force to accelerate 10 kg at 3 m/s²", "30 N", "3.33 N", "13 N", "300 N", "F = ma."],
  ["An elevator accelerates upward at 2 m/s². A 70 kg person's apparent weight is", "827 N", "687 N", "547 N", "140 N", "N = m(g + a) = 70(11.81)."],
  ["A 5 kg block is pulled by 20 N on a frictionless floor. a =", "4 m/s²", "100 m/s²", "0.25 m/s²", "15 m/s²", "a = F/m."],
  ["Atwood machine with 3 kg and 5 kg. Acceleration", "2.45 m/s²", "4.9 m/s²", "1.23 m/s²", "9.81 m/s²", "a = (5 − 3)g/(5 + 3)."],
  ["1 newton equals", "1 kg·m/s²", "1 kg·m/s", "1 g·cm/s²", "9.81 kg", "SI definition."],
]);
TQ("dynamics", "Work & energy", [
  ["Kinetic energy of 2 kg at 3 m/s", "9 J", "6 J", "18 J", "3 J", "½mv² = ½(2)(9)."],
  ["Work done lifting 10 kg by 2 m", "196.2 J", "20 J", "98.1 J", "49 J", "mgh = 10(9.81)(2)."],
  ["Spring energy, k = 200 N/m, x = 0.1 m", "1 J", "2 J", "10 J", "20 J", "½kx² = ½(200)(0.01)."],
  ["Power is", "work per unit time", "force times distance", "energy times time", "mass times speed", "P = W/t."],
  ["A body falls 5 m from rest. Its speed (g = 9.81)", "9.9 m/s", "49 m/s", "7 m/s", "4.9 m/s", "v = √(2gh) = √98.1."],
]);
TQ("dynamics", "Impulse & momentum", [
  ["Momentum of 1000 kg at 20 m/s", "20,000 kg·m/s", "50 kg·m/s", "200,000 kg·m/s", "10,000 kg·m/s", "p = mv."],
  ["Impulse equals", "change in momentum", "change in kinetic energy", "force times distance", "mass times acceleration", "FΔt = Δ(mv)."],
  ["A 2 kg ball at 4 m/s hits a 2 kg ball at rest and they stick. Final speed", "2 m/s", "4 m/s", "1 m/s", "8 m/s", "Conservation: 8 = 4v."],
  ["In a perfectly elastic collision the coefficient of restitution is", "1", "0", "0.5", "∞", "e = 1, no energy lost."],
  ["A 100 N force acts for 0.2 s on a 5 kg body at rest. Final speed", "4 m/s", "20 m/s", "0.4 m/s", "100 m/s", "FΔt/m = 20/5."],
]);
TQ("dynamics", "Rotation of rigid bodies", [
  ["Torque equation for rotation", "ΣM = Iα", "ΣF = ma", "τ = mv", "M = Fd²", "Newton's 2nd law for rotation."],
  ["Mass moment of inertia of a solid disc about its axis", "½mr²", "mr²", "⅖mr²", "⅓mr²", "Standard."],
  ["Rotational kinetic energy", "½Iω²", "Iω", "½mω²", "Iω²", "KE = ½Iω²."],
  ["A wheel speeds up from rest at 2 rad/s² for 5 s. ω =", "10 rad/s", "25 rad/s", "2.5 rad/s", "5 rad/s", "ω = αt."],
  ["A rolling body has KE equal to", "½mv² + ½Iω²", "½mv² only", "½Iω² only", "mv²", "Translation plus rotation."],
]);
TQ("dynamics", "D'Alembert's principle", [
  ["D'Alembert's principle turns a dynamics problem into", "a statics problem with an inertia force", "an energy problem", "an impulse problem", "a kinematics problem", "Add −ma and use equilibrium."],
  ["The inertia force acts", "opposite the acceleration", "in the direction of acceleration", "upward always", "perpendicular to velocity", "Reversed effective force."],
  ["Inertia force on 50 kg accelerating at 2 m/s²", "100 N", "25 N", "490 N", "52 N", "ma."],
  ["A truck decelerates at 3 m/s². A 100 kg crate on it feels an inertia force of", "300 N forward", "300 N backward", "981 N", "0", "Opposite the deceleration, so forward."],
  ["The reversed effective couple in rotation is", "Iα opposite the angular acceleration", "mv", "½Iω²", "zero", "Added in ΣM = 0."],
]);
