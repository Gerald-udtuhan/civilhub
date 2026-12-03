// CivilHub — topic quiz questions for the gap-fill topics in data7.js.
TQ("math", "Plane geometry & polygons", [
  ["Sum of the interior angles of a hexagon", "720°", "540°", "1080°", "360°", "(6 − 2)180°."],
  ["Number of diagonals of a decagon", "35", "45", "20", "70", "10(7)/2."],
  ["Each interior angle of a regular octagon", "135°", "120°", "144°", "150°", "1080°/8."],
  ["Area of a triangle with sides 13, 14 and 15", "84", "91", "72", "105", "Heron: s = 21, √(21·8·7·6)."],
  ["The sum of the exterior angles of any convex polygon", "360°", "180°", "depends on n", "720°", "Always one full turn."],
]);
TQ("math", "Algebra word problems (work, mixture, age, clock)", [
  ["A can finish a job in 6 days, B in 3 days. Together they need", "2 days", "4.5 days", "9 days", "3 days", "1/6 + 1/3 = 1/2."],
  ["Angle between the hands of a clock at 3:00", "90°", "180°", "60°", "45°", "|30(3) − 0|."],
  ["Angle between the clock hands at 2:30", "105°", "90°", "120°", "75°", "|60 − 165|."],
  ["How many litres of pure alcohol must be added to 10 L of 20% alcohol to make it 50%?", "6 L", "5 L", "4 L", "10 L", "2 + x = 0.5(10 + x)."],
  ["A father is 3 times as old as his son. In 12 years he will be twice as old. The son is now", "12", "24", "36", "6", "3x + 12 = 2(x + 12)."],
]);
TQ("math", "Partial derivatives & multiple integrals", [
  ["∂/∂x of z = x²y + y³", "2xy", "x² + 3y²", "2x + 3y²", "x²", "Treat y as constant."],
  ["∂/∂y of z = x²y + y³", "x² + 3y²", "2xy", "3y²", "2x", "Treat x as constant."],
  ["∫₀¹∫₀² dy dx equals", "2", "1", "3", "4", "Area of a 1 × 2 rectangle."],
  ["A double integral of f(x, y) = 1 over a region gives its", "area", "volume", "centroid", "perimeter", "∬dA."],
  ["In polar coordinates dA =", "r dr dθ", "dr dθ", "r² dr dθ", "dx dy/r", "Jacobian r."],
]);
TQ("math", "Infinite series & power series", [
  ["Sum of 1 + 1/2 + 1/4 + 1/8 + …", "2", "1", "∞", "1.5", "a/(1 − r) = 1/(1/2)."],
  ["The harmonic series 1 + 1/2 + 1/3 + …", "diverges", "converges to 2", "converges to e", "converges to 1", "Grows like ln n."],
  ["Maclaurin series of eˣ", "1 + x + x²/2! + x³/3! + …", "1 − x + x² − …", "x − x³/3! + …", "1 + x² + x⁴ + …", "All derivatives are eˣ."],
  ["A geometric series converges when", "|r| < 1", "|r| > 1", "r = 1", "always", "Ratio condition."],
  ["sin x ≈ x is the first term of the", "Maclaurin series of sin x", "Fourier series", "harmonic series", "binomial series", "x − x³/6 + …"],
]);

TQ("surveying", "Missing data in a closed traverse", [
  ["In a closed traverse ΣLat and ΣDep must each equal", "zero", "the perimeter", "one", "the area", "Closure condition."],
  ["How many unknowns can be solved from the closure conditions?", "two", "one", "three", "four", "Two equations."],
  ["Known courses give ΣLat = +30 m and ΣDep = −40 m. The missing course length is", "50 m", "70 m", "10 m", "35 m", "It must cancel: √(30² + 40²)."],
  ["For that missing course (it must give Lat −30, Dep +40), its bearing is", "S 53.13° E", "N 53.13° W", "S 36.87° E", "N 36.87° E", "tan β = 40/30, south and east."],
  ["When two lengths are unknown, the problem is solved using", "the sine law on a closing triangle", "Simpson's rule", "the DMD method", "stadia", "Cut-off line technique."],
]);
TQ("surveying", "Partition of land", [
  ["Partition of land means", "dividing a tract into parts of required areas", "measuring elevations", "setting out curves", "levelling", "Subdivision."],
  ["To cut a given area by a line from a corner, you first compute", "the area of the triangle formed and solve for the needed side", "the elevation", "the azimuth only", "the slope", "Trial triangle."],
  ["A line parallel to one side cuts a triangle into a similar triangle; areas are proportional to", "the squares of corresponding sides", "the sides", "the cubes", "the perimeters", "Similar figures."],
  ["To halve the area of a triangle with a line parallel to the base, the cut is at a fraction of the side from the apex of", "1/√2 ≈ 0.707", "1/2", "1/3", "2/3", "(x/L)² = 1/2."],
  ["Partition problems are common in", "subdivision and inheritance surveys", "hydrology", "pavement design", "steel design", "Property division."],
]);
TQ("surveying", "Triangulation & trilateration", [
  ["Triangulation measures mainly", "angles, with one or more base lines", "distances only", "elevations", "areas", "Classic control."],
  ["Trilateration measures mainly", "distances (EDM)", "angles only", "elevations", "bearings", "All sides."],
  ["The strength of figure is best when triangle angles are", "near 60° (avoid very small angles)", "near 0°", "near 180°", "exactly 90° only", "Well-conditioned."],
  ["Spherical excess for ordinary small triangles is", "very small and often neglected", "180°", "large", "negative", "Seconds of arc."],
  ["Modern horizontal control is mostly established with", "GNSS", "chains", "plane tables", "compass only", "Replaced most triangulation."],
]);
TQ("surveying", "Hydrographic & astronomical surveying", [
  ["Hydrographic surveying maps", "underwater depths and shorelines", "mountains", "roads", "buildings", "Soundings."],
  ["Depth soundings today are usually taken with", "echo sounders (sonar)", "chains", "levels", "tapes", "Acoustic."],
  ["Soundings are reduced to", "a tidal datum such as MLLW", "the top of the boat", "the sea floor", "the gauge height only", "Chart datum."],
  ["Astronomical azimuth fixes", "the true (geographic) meridian", "magnetic north only", "the grid only", "elevation", "Polaris or sun."],
  ["The altitude of Polaris is approximately equal to the observer's", "latitude", "longitude", "elevation", "azimuth", "Pole star."],
]);

TQ("statics", "Cables (parabolic & catenary)", [
  ["Cable span 100 m, sag 10 m, load 2 kN/m (horizontal). Horizontal tension H", "250 kN", "125 kN", "500 kN", "100 kN", "wL²/8d = 2(10000)/80."],
  ["Maximum tension in that cable", "269 kN", "250 kN", "300 kN", "100 kN", "√(250² + 100²)."],
  ["Maximum tension in a symmetric cable occurs at", "the supports", "midspan", "the quarter points", "anywhere", "Largest slope."],
  ["A cable hanging under its own weight takes the shape of a", "catenary", "parabola", "circle", "ellipse", "y = c cosh(x/c)."],
  ["Increasing the sag of a cable", "decreases the horizontal tension", "increases it", "has no effect", "doubles the load", "H ∝ 1/d."],
]);
TQ("statics", "Space (3-D) force systems", [
  ["Direction cosines satisfy", "cos²θx + cos²θy + cos²θz = 1", "their sum = 1", "their sum = 0", "their product = 1", "Unit vector."],
  ["A force of 100 N along vector (3, 4, 0) has Fx =", "60 N", "80 N", "30 N", "100 N", "100(3/5)."],
  ["A rigid body in 3-D needs how many equilibrium equations?", "6", "3", "2", "9", "ΣF and ΣM about x, y, z."],
  ["Moment of a force about a point in vector form", "M = r × F", "M = r · F", "M = F/r", "M = rF²", "Cross product."],
  ["A ball-and-socket support provides", "three force reactions", "one force", "three moments", "none", "Rx, Ry, Rz."],
]);

TQ("dynamics", "Relative & dependent motion", [
  ["Car A moves east at 60 kph, car B north at 80 kph. Speed of A relative to B", "100 kph", "140 kph", "20 kph", "70 kph", "√(60² + 80²)."],
  ["Rain falls vertically at 8 m/s; a man walks at 6 m/s. Relative to him the rain's speed is", "10 m/s", "14 m/s", "2 m/s", "8 m/s", "Vector difference."],
  ["Block A on a rope over a movable pulley with sA + 2sB = constant. If vB = 2 m/s down, vA =", "4 m/s up", "1 m/s", "2 m/s down", "4 m/s down", "vA = −2vB."],
  ["Relative velocity equation", "vA = vB + vA/B", "vA = vB − vA", "vA/B = vA + vB", "vA = vB × vA/B", "Vector sum."],
  ["A boat crosses a river; to land directly opposite it must head", "upstream at an angle", "straight across", "downstream", "parallel to the bank", "Cancel the current."],
]);
TQ("dynamics", "Kinetics of rigid bodies in plane motion", [
  ["A solid cylinder rolls without slipping down an incline. Its acceleration is", "(2/3)g sin θ", "g sin θ", "(1/2)g sin θ", "(5/7)g sin θ", "I = mr²/2."],
  ["A solid sphere rolling without slipping down an incline accelerates at", "(5/7)g sin θ", "(2/3)g sin θ", "g sin θ", "(1/2)g sin θ", "I = 2mr²/5."],
  ["Rolling without slipping means", "vG = rω", "vG = 0", "ω = 0", "vG = 2rω", "Contact point at rest."],
  ["Kinetic energy of a rolling body", "½mv² + ½Iω²", "½mv²", "½Iω²", "mv²", "Translation + rotation."],
  ["Plane-motion equations", "ΣF = ma_G and ΣM_G = I_G α", "ΣF = 0 only", "ΣM = 0 only", "F = mv", "Newton–Euler."],
]);
