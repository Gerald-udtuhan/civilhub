// CivilHub — topic quiz questions (graduate): Advanced Engineering Mathematics, Structural Dynamics,
// Theory of Elasticity, Structural Stability.
TQ("adveng", "First-order ODEs & applications", [
  ["A first-order ODE M dx + N dy = 0 is exact when", "∂M/∂y = ∂N/∂x", "M = N", "∂M/∂x = ∂N/∂y", "M + N = 0", "Test for exactness."],
  ["The integrating factor of y' + P(x)y = Q(x) is", "e^{∫P dx}", "e^{∫Q dx}", "∫P dx", "1/P", "Multiply both sides, then integrate."],
  ["Newton's law of cooling leads to a solution of the form", "T = Ts + (T0 − Ts)e^{−kt}", "T = kt", "T = T0 + kt²", "T = Ts·ln t", "Exponential approach to surroundings."],
  ["dy/dx = ky with y(0) = 5 gives", "y = 5e^{kx}", "y = 5 + kx", "y = ke^{5x}", "y = 5kx", "Separable: growth or decay."],
  ["A Bernoulli equation y' + Py = Qyⁿ becomes linear with the substitution", "v = y^{1−n}", "v = yⁿ", "v = ln y", "v = y'", "Reduces to a linear first-order ODE."],
]);
TQ("adveng", "Higher-order linear ODEs", [
  ["Roots r = 2, 3 of the characteristic equation give", "y = C1e^{2x} + C2e^{3x}", "y = (C1 + C2x)e^{2x}", "y = C1cos 2x + C2sin 3x", "y = C1x² + C2x³", "Distinct real roots."],
  ["A repeated root r = −1 gives", "y = (C1 + C2x)e^{−x}", "y = C1e^{−x}", "y = C1e^{x} + C2e^{−x}", "y = C1cos x", "Multiply by x for the repeat."],
  ["Complex roots r = α ± βi give", "y = e^{αx}(C1cos βx + C2sin βx)", "y = C1e^{αx} + C2e^{βx}", "y = (C1 + C2x)e^{αx}", "y = C1cos αx", "Oscillating solution."],
  ["The general solution of a nonhomogeneous linear ODE is", "complementary + particular solution", "particular only", "complementary only", "the product of both", "y = yc + yp."],
  ["y'' + 9y = 0 has natural frequency", "3 rad per unit time", "9", "81", "1/3", "r = ±3i."],
]);
TQ("adveng", "Laplace transforms", [
  ["L{1} =", "1/s", "s", "1", "1/s²", "For s > 0."],
  ["L{e^{at}} =", "1/(s − a)", "1/(s + a)", "a/s", "e^{as}", "Standard pair."],
  ["L{sin ωt} =", "ω/(s² + ω²)", "s/(s² + ω²)", "1/(s² − ω²)", "ω/s", "Standard pair."],
  ["L{tⁿ} =", "n!/s^{n+1}", "n/sⁿ", "sⁿ/n!", "1/sⁿ", "Power of t."],
  ["The first shifting theorem says L{e^{at}f(t)} =", "F(s − a)", "F(s + a)", "e^{as}F(s)", "aF(s)", "Shift in s."],
]);
TQ("adveng", "Fourier series & transforms", [
  ["An even function has a Fourier series with only", "cosine terms (and a0)", "sine terms", "no constant", "complex terms", "bn = 0."],
  ["An odd function has a Fourier series with only", "sine terms", "cosine terms", "a constant", "exponentials", "an = 0."],
  ["Gibbs phenomenon is", "overshoot near a jump discontinuity", "loss of energy", "divergence everywhere", "aliasing", "About 9% overshoot."],
  ["The Fourier transform converts a signal from", "time domain to frequency domain", "frequency to time only", "space to time", "real to integer", "Spectrum."],
  ["The FFT is", "a fast algorithm for the discrete Fourier transform", "a filter", "a Laplace table", "a series test", "O(N log N)."],
]);
TQ("adveng", "Vector calculus: gradient, divergence, curl", [
  ["The gradient ∇f points in the direction of", "steepest increase of f", "zero change", "steepest decrease", "the tangent of a level curve", "Normal to level surfaces."],
  ["Divergence of a vector field measures", "net outflow per unit volume", "rotation", "length", "slope", "Source strength."],
  ["Curl of a vector field measures", "local rotation", "outflow", "magnitude", "potential", "Vorticity in fluids."],
  ["A field with zero curl everywhere (simply connected region) is", "conservative (a gradient field)", "solenoidal", "random", "zero", "F = ∇φ."],
  ["∇·(∇ × F) =", "0", "∇²F", "1", "F", "Divergence of a curl is zero."],
]);
TQ("adveng", "Integral theorems: Green, Stokes, Gauss", [
  ["Green's theorem relates a line integral around C to", "a double integral over the enclosed region", "a triple integral", "a derivative", "a point value", "Plane version of Stokes."],
  ["Gauss's divergence theorem converts a volume integral of ∇·F into", "a surface flux integral", "a line integral", "a point value", "a derivative", "Closed surface."],
  ["Stokes' theorem converts the surface integral of curl F into", "a line integral around the boundary", "a volume integral", "a gradient", "zero always", "Circulation."],
  ["For a conservative field, the line integral between two points is", "independent of path", "always zero", "path dependent", "infinite", "Depends only on endpoints."],
  ["The divergence theorem is used in fluids to derive", "the continuity equation", "Bernoulli's equation only", "Manning's equation", "Darcy's law", "Mass balance."],
]);
TQ("adveng", "PDEs: heat, wave & Laplace equations", [
  ["Laplace's equation ∇²u = 0 is", "elliptic", "parabolic", "hyperbolic", "nonlinear", "Steady-state problems."],
  ["The heat equation is", "parabolic", "elliptic", "hyperbolic", "algebraic", "Diffusion in time."],
  ["The wave equation is", "hyperbolic", "parabolic", "elliptic", "first-order", "Finite wave speed."],
  ["The usual analytic method for these PDEs on simple domains is", "separation of variables", "Euler's method only", "trial and error", "dimensional analysis", "With Fourier series."],
  ["Steady seepage under a dam satisfies", "Laplace's equation", "the wave equation", "the heat equation with source", "Bernoulli only", "Flow nets solve it graphically."],
]);
TQ("adveng", "Complex variables", [
  ["|3 + 4i| =", "5", "7", "1", "25", "√(9 + 16)."],
  ["Euler's formula", "e^{iθ} = cos θ + i sin θ", "e^{iθ} = cos θ − sin θ", "e^{θ} = i", "e^{iθ} = θ", "Basis of phasors."],
  ["A function is analytic in a region when it", "satisfies Cauchy–Riemann with continuous partials", "is real", "has a pole", "is constant only", "Differentiable in the complex sense."],
  ["The real and imaginary parts of an analytic function are", "harmonic", "linear", "constant", "discontinuous", "Each satisfies Laplace's equation."],
  ["Conformal mapping is used in CE for", "seepage and potential flow problems", "concrete mix design", "surveying traverses", "cost estimates", "Maps hard domains to simple ones."],
]);
TQ("adveng", "Eigenvalues & matrix methods", [
  ["The sum of the eigenvalues of a matrix equals its", "trace", "determinant", "rank", "norm", "Sum of diagonal entries."],
  ["The product of the eigenvalues equals the", "determinant", "trace", "inverse", "transpose", "det A = Πλ."],
  ["A symmetric real matrix has", "real eigenvalues and orthogonal eigenvectors", "complex eigenvalues", "no eigenvectors", "zero determinant", "Like stiffness matrices."],
  ["A positive definite stiffness matrix means the structure is", "stable", "a mechanism", "statically indeterminate", "unloaded", "All eigenvalues > 0."],
  ["The power method finds the", "largest eigenvalue", "smallest determinant", "inverse", "rank", "Iterative."],
]);

TQ("strdyn", "SDOF free vibration", [
  ["Natural circular frequency of an SDOF system", "ωn = √(k/m)", "ωn = k/m", "ωn = √(m/k)", "ωn = km", "rad/s."],
  ["Doubling the stiffness changes the natural period by a factor of", "1/√2", "2", "1/2", "√2", "T ∝ 1/√k."],
  ["Doubling the mass changes the natural period by a factor of", "√2", "2", "1/√2", "1/2", "T ∝ √m."],
  ["k = 4000 kN/m, m = 10,000 kg. ωn", "20 rad/s", "400 rad/s", "2 rad/s", "0.4 rad/s", "√(4×10⁶/10⁴)."],
  ["In free vibration the motion is set by", "initial displacement and velocity", "the external force", "damping only", "gravity only", "No forcing."],
]);
TQ("strdyn", "Damping & logarithmic decrement", [
  ["Critical damping coefficient", "ccr = 2mωn", "ccr = mωn", "ccr = k/m", "ccr = 2k", "ζ = c/ccr."],
  ["A critically damped system", "returns to rest without oscillating, fastest", "oscillates forever", "never returns", "doubles amplitude", "ζ = 1."],
  ["Typical damping for design of RC and steel buildings", "about 5%", "50%", "0%", "100%", "Used in code spectra."],
  ["Damped frequency ωD compared with ωn is", "slightly smaller", "larger", "zero", "twice", "ωD = ωn√(1 − ζ²)."],
  ["Log decrement δ = 0.314. Damping ratio about", "5%", "31%", "0.5%", "50%", "ζ ≈ δ/2π."],
]);
TQ("strdyn", "Harmonic loading & resonance", [
  ["Resonance occurs when the forcing frequency", "equals the natural frequency", "is zero", "is very high", "is half the period", "ω/ωn = 1."],
  ["At resonance the dynamic amplification factor is", "1/(2ζ)", "1", "2ζ", "0", "Damping limits the peak."],
  ["With ζ = 5%, resonance amplification is", "10", "5", "20", "1", "1/(2 × 0.05)."],
  ["For very high forcing frequency (ω ≫ ωn), the response", "becomes very small", "becomes infinite", "equals static", "doubles", "Mass-controlled."],
  ["For very slow forcing (ω ≪ ωn), the response is close to", "the static deflection", "zero", "resonance", "infinite", "Rd → 1."],
]);
TQ("strdyn", "Impulse & general loading (Duhamel integral)", [
  ["The Duhamel integral is", "a convolution of the load with the unit-impulse response", "a static formula", "a damping test", "a mode shape", "Linear systems."],
  ["A short impulse I on a mass at rest gives initial velocity", "I/m", "Im", "m/I", "I/k", "Impulse–momentum."],
  ["A suddenly applied constant force on an undamped SDOF gives a peak of", "twice the static deflection", "the static deflection", "zero", "four times static", "Dynamic factor 2."],
  ["Blast loads are usually treated as", "short-duration pulse loads", "static loads", "harmonic loads", "wind loads", "Impulse regime."],
  ["The Duhamel integral is valid only for", "linear elastic systems", "nonlinear systems", "rigid bodies", "fluids only", "Uses superposition."],
]);
TQ("strdyn", "Response spectra", [
  ["An elastic response spectrum curve shows", "peak response of SDOF systems vs period", "ground acceleration vs time", "mode shapes", "soil profile", "For one damping value."],
  ["Spectral pseudo-acceleration is", "A = ωn²D", "A = D/ωn", "A = ωnD", "A = D", "PSa."],
  ["At T = 0 the spectral acceleration equals", "the peak ground acceleration", "zero", "infinity", "1 g", "Rigid structure."],
  ["A design spectrum (NSCP) is", "a smoothed envelope for a site class", "one recorded ground motion", "a time history", "a fragility curve", "Code-based."],
  ["Very long-period structures tend to have spectral displacement close to", "the peak ground displacement", "zero", "infinity", "PGA", "Mass stays still."],
]);
TQ("strdyn", "MDOF systems & mode shapes", [
  ["An n-DOF system has", "n natural frequencies and mode shapes", "one frequency", "2n frequencies", "no modes", "Eigenproblem size n."],
  ["Mode shapes are orthogonal with respect to", "the mass and stiffness matrices", "the load vector", "damping only", "time", "φmᵀMφn = 0."],
  ["The fundamental mode is the one with", "the lowest frequency (longest period)", "the highest frequency", "zero mass", "most nodes", "Mode 1."],
  ["Mass matrix for a lumped-mass shear building is", "diagonal", "full", "zero", "singular", "Storey masses."],
  ["Higher modes have", "more nodes (sign changes) in the shape", "fewer nodes", "no displacement", "longer periods", "Mode 2 has one node."],
]);
TQ("strdyn", "Modal analysis & modal combination (SRSS, CQC)", [
  ["Modal analysis uncouples an MDOF system into", "independent SDOF equations", "one big equation", "static equations", "nothing", "Modal coordinates."],
  ["Codes require enough modes to capture at least", "90% of the mass", "50%", "10%", "100% always", "Mass participation."],
  ["SRSS is accurate when modal periods are", "well separated", "close together", "equal", "zero", "Otherwise use CQC."],
  ["CQC accounts for", "correlation between modes", "only mode 1", "soil type", "nonlinearity", "Uses cross-modal coefficients."],
  ["Effective modal mass is", "Γn² Mn", "Γn", "Mn/Γn", "ωn²", "Participating mass of mode n."],
]);
TQ("strdyn", "Numerical integration (Newmark, central difference)", [
  ["Newmark with γ = 1/2, β = 1/4 is", "unconditionally stable", "unstable", "conditionally stable only", "explicit", "Average acceleration."],
  ["The central difference method is", "explicit and conditionally stable", "implicit", "unconditionally stable", "exact", "Δt < Tn/π."],
  ["A time step for accurate results is commonly about", "Tn/10 or smaller", "10Tn", "Tn", "any value", "Resolve the period."],
  ["Linear acceleration method is Newmark with β =", "1/6", "1/4", "1/2", "0", "Conditionally stable."],
  ["Nonlinear response history analysis needs", "step-by-step integration", "modal superposition", "the Duhamel integral", "a static load only", "Superposition fails."],
]);
TQ("strdyn", "Vibration control: TMD & isolation", [
  ["A tuned mass damper is tuned to", "the structure's dominant frequency", "zero", "the wind speed", "the soil period", "Absorbs energy."],
  ["An isolated building reduces seismic force mainly by", "lengthening the period and adding damping", "stiffening the base", "adding mass", "reducing the period", "Shifts out of the high-acceleration range."],
  ["A famous building with a large TMD is", "Taipei 101", "Burj Khalifa", "Eiffel Tower", "Empire State Building", "660 t pendulum."],
  ["Lead-rubber bearings provide", "flexibility and hysteretic damping", "rigidity", "waterproofing", "tension capacity", "Isolation devices."],
  ["Isolated buildings need a", "moat (gap) around the base for movement", "deeper footing only", "taller roof", "nothing extra", "Large displacements."],
]);

TQ("elastic", "Stress & strain tensors", [
  ["The Cauchy stress tensor in 3-D has", "9 components, 6 independent", "3 components", "6 components, 3 independent", "12 components", "Symmetric τij = τji."],
  ["Symmetry of the stress tensor follows from", "moment equilibrium", "force equilibrium", "compatibility", "energy", "No net couple."],
  ["Engineering shear strain γxy equals", "2εxy", "εxy", "εxy/2", "εxx", "Tensor vs engineering."],
  ["Compatibility equations ensure", "a continuous displacement field", "equilibrium", "zero stress", "plasticity", "No gaps or overlaps."],
  ["Volumetric strain (small strain) is", "εx + εy + εz", "εx εy εz", "γxy", "εx − εy", "ΔV/V."],
]);
TQ("elastic", "Principal stresses & invariants", [
  ["In 3-D stress analysis, the shear stress on each principal plane is", "zero", "maximum", "equal to σ1", "undefined", "Definition."],
  ["The first stress invariant I1 is", "σx + σy + σz", "σ1σ2σ3", "τmax", "σx − σy", "Trace."],
  ["Maximum shear stress (3-D)", "(σ1 − σ3)/2", "σ1 + σ3", "σ1/2", "σ2", "Largest Mohr circle."],
  ["Hydrostatic (mean) stress", "I1/3", "I1", "3I1", "I2", "Spherical part."],
  ["The deviatoric stress invariant J2 is used in the", "von Mises yield criterion", "Mohr-Coulomb only", "Rankine criterion", "Hooke's law", "Distortion energy."],
]);
TQ("elastic", "Generalized Hooke's law", [
  ["Isotropic linear elastic material needs", "2 independent constants", "1", "21", "9", "E and ν (or G, K)."],
  ["G for E = 200 GPa, ν = 0.3", "76.9 GPa", "100 GPa", "153 GPa", "60 GPa", "E/2(1 + ν)."],
  ["As ν → 0.5 the material becomes", "incompressible", "rigid", "brittle", "anisotropic", "K → ∞."],
  ["Thermal strain is", "αΔT", "αE", "ΔT/E", "α/ΔT", "Free expansion."],
  ["A general anisotropic material has up to", "21 independent constants", "2", "9", "36", "Symmetric stiffness tensor."],
]);
TQ("elastic", "Plane stress & plane strain", [
  ["Plane stress assumes", "σz = τxz = τyz = 0", "εz = 0", "all stresses zero", "τxy = 0", "Thin plates."],
  ["Plane strain assumes", "εz = γxz = γyz = 0", "σz = 0", "no strain", "τxy = 0", "Long bodies."],
  ["In plane strain σz equals", "ν(σx + σy)", "0", "σx", "E εz", "Restrained out of plane."],
  ["A long retaining wall or dam section is modelled as", "plane strain", "plane stress", "axisymmetric", "1-D", "Long direction restrained."],
  ["A thin deep beam loaded in its plane is modelled as", "plane stress", "plane strain", "shell", "3-D only", "Thin."],
]);
TQ("elastic", "Airy stress function", [
  ["The Airy stress function must satisfy", "∇⁴φ = 0 (no body forces)", "∇²φ = 1", "φ = 0", "dφ/dx = 0", "Biharmonic equation."],
  ["φ = Cy² gives", "uniform σx = 2C", "pure shear", "zero stress", "σy = 2C", "σx = ∂²φ/∂y²."],
  ["The Airy approach applies to", "2-D elasticity problems", "3-D plasticity", "dynamics", "fluids", "Plane stress/strain."],
  ["Polynomials of degree ≤ 3", "automatically satisfy the biharmonic equation", "never work", "need body forces", "give zero stress always", "∇⁴ of a cubic is 0."],
  ["Stress concentration factor at a circular hole in a plate under uniaxial tension", "3", "1", "2", "10", "Kirsch solution."],
]);
TQ("elastic", "Torsion of non-circular sections", [
  ["Prandtl's stress function method solves", "torsion of prismatic bars", "plate buckling", "beam deflection", "consolidation", "Membrane analogy."],
  ["In non-circular sections under torsion, plane sections", "warp", "stay plane", "vanish", "buckle", "Saint-Venant torsion."],
  ["Maximum torsional shear in a rectangle occurs at", "the middle of the longer side", "the corners", "the centroid", "the short side middle", "Corners have zero stress."],
  ["Closed thin-walled section torsion (Bredt)", "τ = T/(2At)", "τ = Tr/J", "τ = T/A", "τ = 3T/bt²", "A = enclosed area."],
  ["Compared with an open section, a closed box section of similar size is", "far stiffer in torsion", "weaker", "the same", "unable to twist", "Shear flow loop."],
]);
TQ("elastic", "Energy methods & variational principles", [
  ["Principle of minimum potential energy: equilibrium configuration", "makes total potential energy stationary (minimum)", "maximises strain energy", "has zero energy", "ignores loads", "Basis of displacement FEM."],
  ["Castigliano's second theorem gives deflection as", "∂U/∂P", "U/P", "∂P/∂U", "PU", "Partial derivative of strain energy."],
  ["Strain energy density for uniaxial stress", "σ²/2E", "σE", "σ/2E", "Eε", "Linear elastic."],
  ["The Rayleigh–Ritz method", "assumes a displacement shape with unknown coefficients", "is exact always", "is for fluids", "uses only equilibrium", "Approximate."],
  ["Betti–Maxwell reciprocal theorem states that", "flexibility coefficients are symmetric", "loads are equal", "stiffness is zero", "energy is lost", "δij = δji."],
]);
TQ("elastic", "Thin plate bending theory", [
  ["Kirchhoff plate theory assumes normals to the mid-surface", "stay straight and normal", "rotate freely", "vanish", "stretch", "No transverse shear deformation."],
  ["Mindlin–Reissner theory is used for", "thick plates (includes shear deformation)", "thin membranes", "beams only", "cables", "Transverse shear."],
  ["Plate stiffness D is larger than EI/b of a beam by", "1/(1 − ν²)", "ν", "1 + ν", "2", "Lateral restraint."],
  ["Navier's solution is for", "simply supported rectangular plates (double Fourier series)", "circular plates", "cantilever beams", "shells", "Classic plate solution."],
  ["Yield-line theory gives", "an upper-bound collapse load for slabs", "elastic deflection", "buckling load", "crack width", "Plastic analysis of slabs."],
]);
TQ("elastic", "Thin shells & membrane theory", [
  ["Membrane theory assumes shells carry load mainly by", "in-plane forces (no bending)", "bending", "torsion", "shear only", "Efficient thin shells."],
  ["Membrane hoop stress in a thin cylindrical shell", "pr/t", "pr/2t", "2pr/t", "p/t", "Twice the longitudinal stress."],
  ["Longitudinal stress in a thin closed cylinder", "pr/2t", "pr/t", "p/2t", "2pr/t", "Half the hoop stress."],
  ["Bending in shells is concentrated near", "edges and supports (boundary layer)", "the crown only", "nowhere", "the middle everywhere", "Edge disturbance."],
  ["Thin shells are very sensitive to", "buckling and imperfections", "tension", "temperature only", "colour", "Knock-down factors."],
]);

TQ("stability", "Euler buckling & effective length", [
  ["Euler load depends on", "EI and effective length", "yield strength", "area only", "load eccentricity", "Elastic buckling."],
  ["Effective length factor for fixed–fixed (theoretical)", "0.5", "0.7", "1.0", "2.0", "Inflection points at L/4."],
  ["Effective length factor for a cantilever", "2.0", "1.0", "0.5", "0.7", "Free top."],
  ["Euler's formula is valid only for", "slender columns in the elastic range", "short columns", "all columns", "tension members", "Below proportional limit."],
  ["Halving the effective length increases Pcr by", "4 times", "2 times", "8 times", "no change", "Pcr ∝ 1/(KL)²."],
]);
TQ("stability", "Beam-columns & P-delta effects", [
  ["P-delta (P-Δ) refers to", "extra moment from axial load acting through sway", "plastic deformation", "shear lag", "creep", "Storey sway effect."],
  ["P-δ (small delta) refers to", "member curvature effects between ends", "storey sway", "foundation settlement", "torsion", "Member level."],
  ["Moment amplification increases as P approaches", "the elastic buckling load Pe", "zero", "the yield load only", "the shear capacity", "1/(1 − P/Pe)."],
  ["Cm accounts for", "the moment gradient along the member", "material strength", "connection type", "temperature", "Equivalent uniform moment."],
  ["P/Pe = 0.5 gives an amplification of about", "2", "1.5", "0.5", "4", "1/(1 − 0.5)."],
]);
TQ("stability", "Lateral-torsional buckling", [
  ["Lateral-torsional buckling involves", "lateral bending and twisting together", "axial shortening only", "local web crippling", "shear failure", "Unbraced beams."],
  ["LTB is prevented by", "bracing the compression flange", "bracing the tension flange only", "adding web holes", "reducing span depth", "Lb reduction."],
  ["Mcr increases with", "shorter unbraced length", "longer unbraced length", "lower GJ", "lower Iy", "Mcr ∝ 1/L."],
  ["Cb > 1 when", "the moment is not uniform along the unbraced length", "the moment is uniform", "the beam is in tension", "the beam is short", "Moment gradient benefit."],
  ["Sections most vulnerable to LTB", "deep I-sections with narrow flanges", "closed box sections", "solid squares", "pipes", "Low Iy and J."],
]);
TQ("stability", "Plate local buckling", [
  ["Local buckling depends mainly on", "width-to-thickness ratio b/t", "member length", "yield strength only", "load duration", "Slenderness of plate elements."],
  ["A compact section can", "reach Mp before local buckling", "never yield", "buckle elastically", "only carry tension", "AISC classification."],
  ["Plate buckling coefficient k for a long plate simply supported on all edges (uniform compression)", "4.0", "0.425", "1.0", "23.9", "Classic value."],
  ["Post-buckling strength of plates is used via the", "effective width concept", "Euler formula", "shape factor", "plastic hinge", "Von Kármán."],
  ["Web stiffeners are added to", "prevent web buckling", "increase flange width", "reduce weight only", "aid welding", "Shear and bearing."],
]);
TQ("stability", "Frame stability & second-order analysis", [
  ["Sway frames have K factors", "greater than 1.0", "less than 0.5", "equal to 0.5", "zero", "Unbraced."],
  ["Braced (non-sway) frames have K", "≤ 1.0", "≥ 2.0", "infinite", "always 2", "Ends restrained against sway."],
  ["Alignment charts (Jackson–Mooreland) give K from", "relative stiffness G at the column ends", "load only", "material only", "height only", "G = Σ(EI/L)c / Σ(EI/L)b."],
  ["Second-order analysis includes", "equilibrium on the deformed shape", "only the undeformed shape", "dynamic effects", "temperature", "Geometric nonlinearity."],
  ["A stability coefficient θ above about 0.1 (ASCE 7) means", "P-delta must be considered", "it can be ignored", "the frame is rigid", "no wind load", "Drift check."],
]);
TQ("stability", "Plastic hinges & plastic moment", [
  ["Shape factor of a rectangular section", "1.5", "1.14", "1.0", "1.7", "Z/S = (bh²/4)/(bh²/6)."],
  ["Shape factor of a typical wide-flange I-section", "about 1.10–1.15", "1.5", "2.0", "1.0", "Flanges already effective."],
  ["A plastic hinge forms when", "the full section has yielded (M = Mp)", "first fibre yields", "the beam buckles", "shear is zero", "Rotation at constant moment."],
  ["Plastic neutral axis divides the section into", "equal areas", "equal moments of inertia", "equal depths", "equal weights", "Tension = compression."],
  ["b = 200 mm, h = 400 mm, Fy = 250 MPa. Mp", "2000 kN·m", "1333 kN·m", "200 kN·m", "8000 kN·m", "250 × 200 × 400²/4 = 2.0×10⁹ N·mm."],
]);
TQ("stability", "Collapse mechanisms (upper & lower bound)", [
  ["Number of hinges for collapse of a structure with indeterminacy r", "r + 1 (for a complete mechanism)", "r", "r − 1", "2r", "Becomes a mechanism."],
  ["The kinematic (upper-bound) theorem gives a load", "greater than or equal to the true collapse load", "smaller", "always exact", "zero", "Pick the lowest mechanism."],
  ["The static (lower-bound) theorem gives a load", "less than or equal to the true collapse load", "greater", "always exact", "infinite", "Safe equilibrium state."],
  ["Collapse load of a propped cantilever under UDL", "wu ≈ 11.66 Mp/L²", "8Mp/L²", "16Mp/L²", "4Mp/L²", "Hinge at fixed end and near 0.414L from prop."],
  ["Simply supported beam, central point load: Pu", "4Mp/L", "8Mp/L", "2Mp/L", "Mp/L", "One hinge at midspan."],
]);
TQ("stability", "Geometric & material nonlinearity", [
  ["Geometric nonlinearity comes from", "large displacements changing equilibrium", "nonlinear stress-strain", "cracking only", "temperature", "Deformed geometry."],
  ["Material nonlinearity comes from", "yielding, cracking or crushing", "large rotations", "support movements", "load patterns", "Constitutive behaviour."],
  ["The Newton–Raphson method", "iterates using the tangent stiffness", "uses a constant load only", "is exact in one step", "ignores equilibrium", "Nonlinear solver."],
  ["Snap-through behaviour is traced with the", "arc-length method", "load control only", "SRSS", "Duhamel integral", "Passes limit points."],
  ["Superposition is not valid when", "the response is nonlinear", "loads are small", "the material is elastic", "the beam is short", "Linear only."],
]);
TQ("stability", "Direct analysis method (AISC)", [
  ["The direct analysis method uses K =", "1.0 for all members", "2.0", "0.5", "alignment chart values", "Effects are in the analysis."],
  ["DAM models initial imperfections by", "notional loads or explicit out-of-plumbness", "ignoring them", "increasing E", "removing gravity", "0.002 × gravity load."],
  ["DAM reduces stiffness to", "0.8 EI (and 0.8 EA) with τb for EI", "1.5 EI", "zero", "the gross EI only", "Accounts for inelasticity."],
  ["Notional load in AISC is typically", "0.002 times the gravity load at each level", "10% of gravity", "the wind load", "zero", "Ni = 0.002 Yi."],
  ["DAM is in AISC 360", "Chapter C", "Chapter J", "Chapter F", "Appendix 9", "Design for stability."],
]);
