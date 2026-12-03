// CivilHub — topic quiz questions: Reinforced Concrete Design, Steel Design.
TQ("rcd", "Materials & load combinations", [
  ["NSCP 2015 basic strength combination for dead and live load", "1.2D + 1.6L", "1.4D + 1.7L", "1.0D + 1.0L", "1.5D + 1.8L", "Same as ACI 318."],
  ["Load combination for dead load alone", "1.4D", "1.2D", "1.6D", "1.0D", "U = 1.4D."],
  ["Modulus of elasticity of normal-weight concrete", "4700√f'c", "57000√f'c MPa", "200,000 MPa", "0.85f'c", "In MPa (ACI/NSCP)."],
  ["fy of Grade 60 (Grade 420) bars", "420 MPa", "275 MPa", "230 MPa", "520 MPa", "Common PH bar grade."],
  ["Unit weight of normal reinforced concrete used in design", "23.5–24 kN/m³", "18 kN/m³", "78.5 kN/m³", "10 kN/m³", "About 2400 kg/m³."],
]);
TQ("rcd", "Singly reinforced beams", [
  ["Depth of the stress block", "a = Asfy/(0.85f'c b)", "a = 0.85f'c b/Asfy", "a = d/2", "a = β₁d", "From C = T."],
  ["Nominal moment", "Mn = Asfy(d − a/2)", "Mn = Asfy d", "Mn = 0.85f'c ab", "Mn = Asfy(d − a)", "Lever arm d − a/2."],
  ["β₁ for f'c ≤ 28 MPa", "0.85", "0.65", "0.75", "0.90", "Reduces 0.05 per 7 MPa above 28."],
  ["Strength reduction factor φ for tension-controlled sections", "0.90", "0.75", "0.65", "0.85", "εt ≥ 0.005."],
  ["Minimum steel ratio (fy = 420 MPa, f'c ≤ 31 MPa)", "1.4/fy = 0.00333", "0.0018", "0.01", "0.025", "ρmin = 1.4/fy governs at low f'c."],
]);
TQ("rcd", "Doubly reinforced beams", [
  ["Compression steel is added when", "the moment exceeds the singly reinforced capacity", "the beam is too deep", "shear is high", "the span is short", "Section is otherwise compression-controlled."],
  ["Compression steel yields when", "ε's ≥ fy/Es", "ε's = 0", "a > d", "fs = 0", "Check strain at depth d'."],
  ["Doubly reinforced section capacity is split into", "concrete–steel couple + steel–steel couple", "shear + moment", "two T-beams", "flange + web", "Mn = Mn1 + Mn2."],
  ["Compression steel also helps reduce", "long-term deflection", "shear", "torsion", "bond", "Creep is resisted."],
  ["Compression bars must be held by", "ties or stirrups", "nothing", "spirals only", "welds", "To stop buckling."],
]);
TQ("rcd", "T-beams", [
  ["Effective flange width of an interior T-beam (NSCP/ACI)", "smallest of L/4, bw + 16t, centre-to-centre spacing", "L/2", "bw + 6t", "the slab width", "Classic limits."],
  ["A T-beam behaves as rectangular when", "a ≤ flange thickness", "a > t", "the web is wide", "d < t", "Stress block stays in the flange."],
  ["When a > t, the compression zone is", "flange overhangs + web part", "flange only", "web only", "steel only", "True T-section analysis."],
  ["T-beams are efficient in positive moment because", "the slab works as the compression flange", "steel is cheaper", "concrete carries tension", "shear is smaller", "Monolithic slab."],
  ["In negative moment regions, a T-beam acts like", "a rectangular beam of web width", "a T-beam", "a slab", "a column", "Flange is in tension."],
]);
TQ("rcd", "Shear design (stirrups)", [
  ["Concrete shear strength (simplified)", "Vc = 0.17√f'c bw d", "Vc = 0.85f'c bd", "Vc = √f'c bd", "Vc = 0.5√f'c bw d", "MPa units, λ = 1."],
  ["φ for shear", "0.75", "0.90", "0.65", "0.85", "NSCP 2015/ACI 318-14."],
  ["Stirrup strength", "Vs = Av fy d/s", "Vs = Av fy s/d", "Vs = Av d/s", "Vs = fy s", "Vertical stirrups."],
  ["Maximum stirrup spacing when Vs ≤ 0.33√f'c bw d", "d/2 or 600 mm", "d/4 or 300 mm", "d", "150 mm", "Halve it above that limit."],
  ["Minimum shear reinforcement is required when", "Vu > 0.5φVc", "Vu > φVc only", "never", "always", "Some exceptions apply (slabs, shallow beams)."],
]);
TQ("rcd", "One-way & two-way slabs", [
  ["A slab is one-way when the long/short span ratio is", "greater than 2", "less than 2", "equal to 1", "less than 1.5", "Load goes mostly the short way."],
  ["Min thickness of a simply supported one-way slab (fy 420)", "L/20", "L/24", "L/28", "L/10", "NSCP Table 407.3.1.1."],
  ["Shrinkage and temperature steel ratio (fy 420)", "0.0018", "0.0025", "0.0033", "0.01", "Of the gross area."],
  ["Max spacing of main bars in slabs", "3h or 450 mm", "2h", "600 mm", "d/2", "Whichever is smaller."],
  ["Two-way slabs can be designed by", "direct design or equivalent frame method", "portal method", "moment-area", "Mohr's circle", "ACI/NSCP methods."],
]);
TQ("rcd", "Short columns", [
  ["Axial capacity of a tied column", "φPn = 0.65(0.80)[0.85f'c(Ag − Ast) + fyAst]", "φPn = 0.75(0.85)…", "φPn = 0.90 Ag fy", "φPn = f'c Ag", "φ = 0.65, factor 0.80 for ties."],
  ["Spiral columns use φ =", "0.75 with 0.85", "0.65 with 0.80", "0.90", "0.70", "Spirals are tougher."],
  ["Limits of longitudinal steel ratio in columns", "1% to 8%", "0.5% to 4%", "2% to 10%", "0.18% to 2%", "4% is practical (laps)."],
  ["Minimum number of bars in a rectangular tied column", "4", "6", "3", "8", "One per corner."],
  ["Minimum bars in a spiral column", "6", "4", "8", "3", "Circular arrangement."],
]);
TQ("rcd", "Footings", [
  ["Footing area is found using", "service (unfactored) loads and allowable soil pressure", "factored loads", "ultimate bearing capacity", "the column size only", "A = P/qa."],
  ["Critical section for one-way shear in a footing", "d from the column face", "at the column face", "d/2 from the face", "at the footing edge", "Beam shear."],
  ["Critical section for punching shear", "d/2 from the column face", "d from the face", "at the face", "2d from the face", "Two-way shear perimeter."],
  ["Critical section for moment in a footing under a concrete column", "at the column face", "at d from the face", "at the centre", "at the edge", "Cantilever from the face."],
  ["Minimum cover for concrete cast against earth", "75 mm", "40 mm", "20 mm", "50 mm", "Permanently exposed to earth."],
]);
TQ("rcd", "Development length", [
  ["Development length makes sure the bar", "can reach its yield stress without pulling out", "does not corrode", "carries shear", "is easy to place", "Bond length."],
  ["Development length increases with", "bar diameter and fy", "f'c", "cover", "spacing", "ld ∝ db·fy/√f'c."],
  ["A standard hook is used when", "there is not enough straight length", "bars are in compression only", "always", "never", "Shorter ldh."],
  ["Top bars (more than 300 mm of fresh concrete below) get a factor of", "1.3", "1.0", "1.5", "0.8", "ψt = 1.3."],
  ["Epoxy-coated bars need", "longer development length", "shorter development length", "no development", "hooks only", "Reduced bond."],
]);
TQ("rcd", "Serviceability: deflection & cracking", [
  ["Effective moment of inertia Ie is between", "Icr and Ig", "0 and Icr", "Ig and 2Ig", "only Ig", "Branson's equation."],
  ["Cracking moment", "Mcr = fr Ig/yt", "Mcr = fy S", "Mcr = 0.85f'c bd", "Mcr = Mn", "fr = 0.62√f'c."],
  ["Long-term deflection multiplier λΔ for 5+ years (no compression steel)", "2.0", "1.0", "1.4", "3.0", "ξ = 2.0, ρ' = 0."],
  ["Crack control is achieved by", "limiting bar spacing", "using bigger bars far apart", "less cover", "higher fy", "Many small bars, closely spaced."],
  ["Modulus of rupture of concrete", "0.62√f'c", "0.85f'c", "4700√f'c", "0.17√f'c", "MPa."],
]);
TQ("rcd", "Retaining walls & stairs", [
  ["Factor of safety against overturning for retaining walls (usual)", "2.0", "1.0", "1.2", "3.0", "Resisting / overturning moment."],
  ["Factor of safety against sliding (usual)", "1.5", "1.0", "2.5", "3.0", "Resisting / driving force."],
  ["In a cantilever retaining wall the main stem bars go on the", "earth (tension) face", "front face", "centre", "top only", "Stem bends away from the soil."],
  ["A stair waist slab is designed as", "an inclined one-way slab", "a column", "a two-way slab", "a T-beam", "Spans between landings."],
  ["Weep holes in a retaining wall", "relieve water pressure", "save concrete", "add weight", "carry load", "Hydrostatic pressure is large."],
]);
TQ("rcd", "Seismic detailing (special moment frames)", [
  ["Strong-column/weak-beam rule", "ΣMnc ≥ 1.2ΣMnb", "ΣMnc ≤ ΣMnb", "ΣMnc = ΣMnb", "ΣMnb ≥ 1.2ΣMnc", "Hinges form in beams first."],
  ["Hoops in special moment frames end with", "135° seismic hooks", "90° hooks", "straight ends", "welds", "Hooks anchor into the core."],
  ["Lap splices of beam bars in SMF should not be placed", "within the joint or within 2h of the column face", "at midspan", "in the beam at all", "near supports of simple beams", "Plastic hinge zone."],
  ["Hoop spacing near beam ends (SMF) is limited by d/4, 6db and", "150 mm", "300 mm", "d/2", "600 mm", "NSCP/ACI 18.6.4."],
  ["Design shear in SMF beams is based on", "probable moment strength Mpr (1.25fy)", "the factored analysis only", "service loads", "wind only", "Capacity design."],
]);

TQ("steel", "Tension members", [
  ["Tension yielding capacity (LRFD)", "φPn = 0.90 Fy Ag", "φPn = 0.75 Fy Ag", "φPn = 0.90 Fu An", "φPn = Fy An", "Gross section yielding."],
  ["Tension rupture capacity (LRFD)", "φPn = 0.75 Fu Ae", "φPn = 0.90 Fu Ae", "φPn = 0.75 Fy Ag", "φPn = Fu Ag", "Net section fracture."],
  ["Hole size for bolt design (standard holes, AISC)", "d + 1/8 in (≈ d + 3 mm)", "d", "d + 1 mm", "2d", "Hole d + 1/16 plus 1/16 for damage."],
  ["Effective net area Ae", "U An", "An/U", "Ag − An", "U Ag only", "Shear lag factor U."],
  ["Preferred max slenderness L/r for tension members", "300", "200", "100", "500", "Recommended, not mandatory."],
]);
TQ("steel", "Block shear", [
  ["Block shear is a failure of", "tension on one plane and shear on another", "bolt shear only", "buckling", "weld fracture only", "Tearing out a block."],
  ["φ for block shear", "0.75", "0.90", "0.65", "0.85", "AISC."],
  ["Block shear formula", "Rn = 0.6FuAnv + UbsFuAnt ≤ 0.6FyAgv + UbsFuAnt", "Rn = FyAg", "Rn = FuAe", "Rn = 0.6FyAg", "AISC J4.3."],
  ["Ubs = 1.0 when the tension stress is", "uniform", "non-uniform", "zero", "compressive", "0.5 for non-uniform."],
  ["Block shear is checked in", "connections of tension members and coped beams", "columns", "welds only", "base plates only", "Common at end connections."],
]);
TQ("steel", "Compression members", [
  ["Elastic buckling stress Fe", "π²E/(KL/r)²", "Fy/(KL/r)", "πE/(KL/r)", "E/(KL/r)²", "Euler."],
  ["Inelastic buckling governs when KL/r ≤", "4.71√(E/Fy)", "200", "1.5√(E/Fy)", "300", "AISC E3."],
  ["φ for compression (LRFD)", "0.90", "0.75", "0.85", "0.65", "AISC 360-10 onward."],
  ["Recommended max KL/r for compression members", "200", "300", "100", "50", "Slender members are inefficient."],
  ["Local buckling is controlled by", "width-to-thickness ratios", "length", "end conditions", "Fu", "Compact/noncompact/slender."],
]);
TQ("steel", "Flexural members (beams)", [
  ["Plastic moment of a compact, braced beam", "Mp = Fy Zx", "Mp = Fy Sx", "Mp = Fu Zx", "Mp = Fy Ix", "Full yielding."],
  ["φ for flexure (LRFD)", "0.90", "0.75", "0.85", "1.0", "AISC F1."],
  ["Lateral-torsional buckling depends on", "unbraced length Lb", "shear", "bolt size", "web holes", "Lb vs Lp and Lr."],
  ["When Lb ≤ Lp, the nominal moment is", "Mp", "0.7FySx", "Mcr", "zero", "No LTB."],
  ["Cb accounts for", "moment gradient along the unbraced length", "bolt slip", "weld size", "web crippling", "Cb ≥ 1.0."],
]);
TQ("steel", "Shear in beams", [
  ["Nominal shear strength of a rolled I-beam web", "Vn = 0.6Fy Aw Cv", "Vn = Fy Aw", "Vn = 0.9FuAw", "Vn = 0.75FyAg", "Aw = d·tw."],
  ["φ for shear of most rolled I-shapes", "1.00", "0.90", "0.75", "0.65", "AISC G2.1(a)."],
  ["Web area for shear Aw", "d × tw", "bf × tf", "Ag", "h × bf", "Overall depth times web thickness."],
  ["Shear is usually critical in", "short, heavily loaded beams", "long beams", "columns", "tension rods", "High V, low M."],
  ["Intermediate stiffeners increase", "web shear buckling strength", "flexural strength", "tension strength", "weld strength", "Tension field action."],
]);
TQ("steel", "Bolted connections", [
  ["Common high-strength bolt grades", "A325 and A490", "A36 and A992", "Grade 40 and 60", "E70 and E60", "Now F3125 grades."],
  ["Minimum bolt spacing (AISC)", "2⅔d (3d preferred)", "d", "1.5d", "6d", "Centre to centre."],
  ["A bolt in double shear has", "two shear planes", "one shear plane", "no shear", "four planes", "Capacity doubles."],
  ["Bearing failure happens in", "the plate around the hole", "the bolt threads", "the weld", "the beam flange only", "Hole deformation."],
  ["Bolts in a bearing-type connection", "can slip into bearing", "never slip", "need no pretension at all", "carry only tension", "Slip-critical bolts must not slip."],
]);
TQ("steel", "Welded connections", [
  ["Effective throat of an equal-leg fillet weld", "0.707w", "w", "0.5w", "1.414w", "w = leg size."],
  ["Strength of fillet weld metal (LRFD)", "φRn = 0.75(0.60FEXX)(throat × length)", "0.90FEXX", "0.75FEXX × leg", "FEXX × length", "Shear on the throat."],
  ["E70 electrode has FEXX =", "70 ksi (≈ 480 MPa)", "70 MPa", "700 MPa", "7 ksi", "Tensile strength of weld metal."],
  ["A complete-joint-penetration groove weld is as strong as", "the base metal", "half the base metal", "a fillet weld", "a bolt", "Matching filler metal."],
  ["Capacity of a 6 mm E70 fillet weld per mm of length", "≈ 0.92 kN/mm", "≈ 2 kN/mm", "≈ 0.3 kN/mm", "≈ 4.2 kN/mm", "0.75(0.6)(482)(0.707)(6) ≈ 920 N/mm."],
]);
TQ("steel", "Beam-columns", [
  ["Beam-columns carry", "axial force and bending together", "only axial force", "only shear", "only torsion", "Combined effect."],
  ["AISC interaction when Pr/Pc ≥ 0.2", "Pr/Pc + 8/9(Mrx/Mcx + Mry/Mcy) ≤ 1.0", "Pr/Pc + M/Mc ≤ 2", "Pr/2Pc + M/Mc ≤ 1", "Pr ≤ Pc", "Eq. H1-1a."],
  ["Second-order effects (P-Δ, P-δ) increase", "moments", "axial capacity", "stiffness", "Fy", "Amplification factors B1 and B2."],
  ["P-δ is the effect of", "deflection within the member", "story sway", "temperature", "bolt slip", "Member curvature."],
  ["P-Δ is the effect of", "lateral sway of the story", "member curvature", "creep", "fatigue", "Frame drift."],
]);
TQ("steel", "Plate girders", [
  ["Plate girders are used when", "rolled sections are not deep enough", "spans are short", "loads are light", "columns are needed", "Built-up deep beams."],
  ["Bearing stiffeners are placed", "under concentrated loads and at supports", "everywhere", "at midspan only", "on the flange", "Prevent web crippling."],
  ["Tension field action is", "post-buckling strength of the web panel", "a flange failure", "bolt slip", "torsion", "Diagonal tension like a truss."],
  ["A slender web reduces", "flexural strength via Rpg", "shear only", "nothing", "weld strength", "Web plastification factor."],
  ["h/tw for plate girders is typically", "large (slender webs)", "very small", "1", "less than 5", "Economy of material."],
]);
TQ("steel", "Composite beams", [
  ["Shear connectors transfer", "horizontal shear between slab and beam", "vertical loads to the column", "moment to the footing", "wind load", "Studs make the parts act together."],
  ["In positive moment, the concrete slab is in", "compression", "tension", "shear only", "no stress", "Steel takes tension."],
  ["Full composite action means", "connectors can develop the smaller of 0.85f'cAc and AsFy", "no connectors", "only half the studs", "the slab is ignored", "Full shear transfer."],
  ["Effective slab width on each side of the beam (AISC)", "least of span/8, half spacing, edge distance", "span/2", "16t", "the whole slab", "AISC I3.1a."],
  ["Composite construction mainly increases", "stiffness and strength", "weight", "shear only", "fire risk", "Smaller, shallower steel beams."],
]);
TQ("steel", "Seismic steel systems", [
  ["SMF stands for", "special moment frame", "steel member footing", "simple moment frame", "slip-moment frame", "Highest ductility moment frame."],
  ["In EBFs the energy is dissipated in the", "link", "column", "brace", "foundation", "Eccentrically braced frames."],
  ["Special concentrically braced frames dissipate energy by", "brace buckling and yielding", "column hinging", "bolt slip", "link shear", "Braces are the fuse."],
  ["Reduced beam section (dog-bone) moves the plastic hinge", "away from the column face", "into the column", "into the weld", "to midspan always", "Protects the connection."],
  ["Steel seismic provisions are in", "AISC 341", "AISC 360 only", "ACI 318", "ASCE 7 only", "Seismic Provisions for Structural Steel Buildings."],
]);
TQ("steel", "Bolted connections (shear, bearing, slip-critical)", [
  ["Bolt shear capacity", "φRn = 0.75 Fnv Ab ns", "0.90FyAb", "0.75FuAg", "FnvAb/2", "ns = number of shear planes."],
  ["Bearing strength at a hole (deformation considered)", "φRn = 0.75(2.4dtFu)", "0.90FydT", "0.75Fy t", "1.2Fu", "Upper limit; tear-out 1.2LctFu also checked."],
  ["Slip-critical connections are used where", "slip would be harmful (fatigue, reversal, oversized holes)", "loads are static and small", "bolts are snug-tight", "welds fail", "Pretensioned bolts."],
  ["Threads included in the shear plane (N) give", "lower shear strength than threads excluded (X)", "higher strength", "the same strength", "no strength", "Smaller area at the threads."],
  ["Minimum edge distance depends on", "bolt diameter", "plate width only", "number of bolts", "Fy", "AISC Table J3.4."],
]);
TQ("steel", "Welded connections (fillet & groove)", [
  ["Minimum fillet weld size depends on", "the thinner part joined", "the thicker part joined", "the electrode", "the load", "AISC Table J2.4."],
  ["Maximum fillet weld size along a plate edge 6 mm or thicker", "t − 2 mm", "t", "2t", "t/2", "Leave the edge visible."],
  ["Minimum effective length of a fillet weld", "4 × weld size", "2 × weld size", "50 mm", "10 × weld size", "Otherwise use size = L/4."],
  ["A partial-joint-penetration groove weld", "does not go through the full thickness", "is always stronger than base metal", "is a fillet weld", "is a plug weld", "Partial throat."],
  ["Weld symbols: a triangle on the reference line means", "fillet weld", "groove weld", "plug weld", "spot weld", "AWS A2.4."],
]);
TQ("steel", "Cold-formed steel", [
  ["Cold-formed steel members are designed under", "AISI S100", "AISC 360 only", "ACI 318", "NDS", "North American Specification."],
  ["A key limit state in cold-formed sections is", "local and distortional buckling", "plastic hinging", "web crushing only", "fire", "Thin elements."],
  ["Cold forming raises", "yield strength at the corners", "ductility", "thickness", "E", "Strain hardening."],
  ["Typical cold-formed purlin shapes", "C and Z sections", "W shapes", "HSS round", "angles only", "Roof purlins and girts."],
  ["The effective width method accounts for", "post-buckling strength of thin plates", "bolt slip", "welding", "corrosion", "Only part of the plate is effective."],
]);
TQ("steel", "Composite steel-concrete beams & metal deck", [
  ["Ribs of metal deck perpendicular to the beam", "reduce shear stud strength", "increase stud strength", "do nothing", "replace studs", "Rib geometry factors Rg, Rp."],
  ["Metal deck in composite slabs works as", "form work and positive moment steel", "only decoration", "a column", "a brace", "Composite deck."],
  ["Stud diameter is usually", "19 mm (¾ in)", "6 mm", "50 mm", "12 mm always", "Common headed stud."],
  ["Minimum concrete cover over the top of the deck for composite design", "50 mm", "10 mm", "200 mm", "0 mm", "AISC I3.2c."],
  ["Unshored construction means the steel beam alone carries", "the wet concrete and construction loads", "nothing", "only the live load", "wind only", "Check the bare steel."],
]);
