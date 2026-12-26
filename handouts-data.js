/*! CivilHub — Copyright (c) 2026 Gerald Udtuhan. All Rights Reserved. See LICENSE. */
// Study handouts: CivilHub's own reviewer documents that replace links to free online sites.
// Each handout covers the kind of material a free resource is known for, written fresh for CivilHub.
// Section fields: h (heading), p (paragraph), ul (bullets), tex (TeX list), tbl ([header row, ...rows]).
(function () {
  const R = String.raw;
  window.HANDOUTS = [
    {
      id: "math", icon: "➗", title: "Math Refresher for Engineers", sub: "Algebra, trigonometry and calculus you need before the CE subjects",
      basedOn: ["Khan Academy", "OpenStax Calculus"],
      sections: [
        { h: "1. Algebra essentials", ul: ["Quadratic: x = [−b ± √(b² − 4ac)]/(2a); discriminant b² − 4ac tells the kind of roots.", "Laws of exponents: aᵐaⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1.", "Logarithms: log(ab) = log a + log b; logₐx = ln x / ln a.", "Sum and product of roots of ax² + bx + c = 0: −b/a and c/a."],
          tex: [R`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`] },
        { h: "2. Trigonometry", ul: ["SOH-CAH-TOA for right triangles.", "Sine law and cosine law for any triangle.", "Radians: 180° = π rad; arc length s = rθ."],
          tex: [R`\sin^2\theta+\cos^2\theta=1,\quad \sin2\theta=2\sin\theta\cos\theta`, R`\cos2\theta=\cos^2\theta-\sin^2\theta`],
          tbl: [["Angle", "sin", "cos", "tan"], ["30°", "1/2", "√3/2", "1/√3"], ["45°", "√2/2", "√2/2", "1"], ["60°", "√3/2", "1/2", "√3"]] },
        { h: "3. Limits and derivatives", p: "A derivative is the slope of a curve at a point. Learn the basic rules well; most engineering derivatives are combinations of them.",
          tbl: [["f(x)", "f′(x)"], ["xⁿ", "n xⁿ⁻¹"], ["eˣ", "eˣ"], ["ln x", "1/x"], ["sin x", "cos x"], ["cos x", "−sin x"], ["tan x", "sec² x"]],
          ul: ["Chain rule: d/dx f(g(x)) = f′(g(x))·g′(x).", "L'Hôpital's rule for 0/0 or ∞/∞ limits."] },
        { h: "4. Integrals", ul: ["∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1).", "∫dx/x = ln|x| + C.", "Definite integral = area under the curve.", "Integration by parts: ∫u dv = uv − ∫v du."],
          tex: [R`\int_a^b f(x)\,dx=F(b)-F(a)`] },
        { h: "5. Applications engineers use", ul: ["Area and centroid of shapes (statics).", "Volume of tanks and solids of revolution.", "Work done by a variable force: W = ∫F dx.", "Rates of change: flow, cooling, growth."] },
        { h: "6. Study tips", ul: ["Practise 10 problems a day instead of 70 on Sunday.", "Master the calculator: SOLVE, integration, matrix and complex modes.", "Write units on every line; they catch half of all mistakes."] },
      ],
    },
    {
      id: "physics", icon: "🧲", title: "Physics Refresher", sub: "Mechanics, heat, waves and electricity in one review sheet",
      basedOn: ["OpenStax University Physics", "Khan Academy"],
      sections: [
        { h: "1. Kinematics", tex: [R`v=v_0+at,\quad s=v_0t+\tfrac12at^2,\quad v^2=v_0^2+2as`], ul: ["Projectile: horizontal velocity constant; vertical acceleration g = 9.81 m/s².", "Range on level ground R = v₀² sin 2θ/g."] },
        { h: "2. Forces and Newton's laws", ul: ["ΣF = ma in each direction.", "Friction f = μN.", "Weight W = mg; 1 kgf = 9.81 N."] },
        { h: "3. Work, energy and power", tex: [R`W=Fd\cos\theta,\quad KE=\tfrac12mv^2,\quad PE=mgh,\quad P=\frac{W}{t}`], ul: ["Energy is conserved when only gravity and springs do work.", "1 hp = 746 W."] },
        { h: "4. Momentum", ul: ["p = mv; impulse = FΔt = Δp.", "Collisions conserve momentum; elastic collisions also conserve kinetic energy."] },
        { h: "5. Heat", tbl: [["Quantity", "Formula", "Water value"], ["Sensible heat", "Q = mcΔT", "c = 4.187 kJ/kg·K"], ["Melting", "Q = mL_f", "L_f = 335 kJ/kg"], ["Boiling", "Q = mL_v", "L_v = 2257 kJ/kg"]] },
        { h: "6. Waves and sound", ul: ["v = fλ.", "Sound in air ≈ 343 m/s at 20 °C.", "Intensity level β = 10 log(I/I₀)."] },
        { h: "7. Electricity", tex: [R`V=IR,\quad P=VI=I^2R`], ul: ["Series resistors add; parallel use reciprocals.", "Energy cost = kW × hours × rate."] },
      ],
    },
    {
      id: "chem", icon: "⚗️", title: "Chemistry for Civil Engineers", sub: "The chemistry behind cement, corrosion, water and the environment",
      basedOn: ["OpenStax Chemistry"],
      sections: [
        { h: "1. Moles and stoichiometry", ul: ["n = m/M; 1 mol = 6.022 × 10²³ particles.", "Balance equations before using mole ratios.", "Limiting reactant sets the product amount."] },
        { h: "2. Gases", tex: [R`PV=nRT,\quad R=8.314\;\text{J/(mol K)}`], ul: ["Use kelvin.", "One mole at STP occupies 22.4 L."] },
        { h: "3. Solutions and pH", ul: ["Molarity = mol solute / L solution.", "ppm ≈ mg/L for water.", "pH = −log[H⁺]; each unit is a factor of 10."] },
        { h: "4. Cement chemistry", tbl: [["Compound", "Short form", "Role"], ["Tricalcium silicate", "C₃S", "Early strength, heat"], ["Dicalcium silicate", "C₂S", "Long-term strength"], ["Tricalcium aluminate", "C₃A", "Fast set, sulfate attack risk"], ["Tetracalcium aluminoferrite", "C₄AF", "Colour, little strength"]],
          p: "Hydration forms calcium silicate hydrate (C-S-H), the glue of concrete, and calcium hydroxide." },
        { h: "5. Corrosion of steel", ul: ["Anode: Fe → Fe²⁺ + 2e⁻.", "Chlorides and carbonation break the passive film.", "Rust expands 2–6×, cracking the cover.", "Protection: cover, low w/c, coatings, cathodic protection."] },
        { h: "6. Water chemistry", ul: ["Hardness from Ca²⁺ and Mg²⁺, expressed as mg/L CaCO₃.", "Alkalinity buffers pH.", "Chlorine disinfects; keep a residual in the pipes."] },
      ],
    },
    {
      id: "mechanics", icon: "🏗️", title: "Mechanics Primer: Statics to Strength", sub: "The open-textbook path from forces to stresses",
      basedOn: ["Engineering LibreTexts", "Open Textbook Library"],
      sections: [
        { h: "1. Free-body diagrams", p: "Every mechanics problem starts with a free-body diagram: isolate the body, show every force and support reaction, and label dimensions.",
          ul: ["Pin: 2 reactions. Roller: 1. Fixed: 2 forces + 1 moment.", "Two-force members carry axial force only."] },
        { h: "2. Equilibrium", tex: [R`\Sigma F_x=0,\quad \Sigma F_y=0,\quad \Sigma M=0`], ul: ["Take moments where unknowns meet.", "Check with a spare equation."] },
        { h: "3. Section properties", tbl: [["Shape", "Area", "I about centroid"], ["Rectangle b × h", "bh", "bh³/12"], ["Circle d", "πd²/4", "πd⁴/64"], ["Triangle b × h", "bh/2", "bh³/36"]], tex: [R`I=\bar{I}+Ad^2`] },
        { h: "4. Stress and strain", tex: [R`\sigma=\frac{P}{A},\quad \varepsilon=\frac{\delta}{L},\quad \sigma=E\varepsilon,\quad \delta=\frac{PL}{AE}`] },
        { h: "5. Beams", tex: [R`\sigma=\frac{Mc}{I},\quad \tau=\frac{VQ}{Ib}`], ul: ["Simply supported UDL: Mmax = wL²/8, δmax = 5wL⁴/(384EI).", "Max moment where shear = 0."] },
        { h: "6. Torsion and columns", tex: [R`\tau=\frac{Tr}{J},\quad P_{cr}=\frac{\pi^2EI}{(KL)^2}`] },
        { h: "7. Study path", ul: ["Statics → Strength → Structural Analysis → RC and Steel Design.", "Do not move on until FBDs feel automatic."] },
      ],
    },
    {
      id: "cecore", icon: "🗺️", title: "CE Core Course Map", sub: "What each core civil engineering course covers and the order to study them",
      basedOn: ["MIT OpenCourseWare", "NPTEL"],
      sections: [
        { h: "1. Year-by-year map", tbl: [["Stage", "Courses", "Builds toward"], ["Foundation", "Math, Physics, Chemistry, Drawing", "All CE courses"], ["Mechanics", "Statics, Dynamics, Strength", "Structural design"], ["Core CE", "Fluids, Surveying, Soil Mechanics, Materials", "Board exam parts 1–2"], ["Design", "Structural Analysis, RCD, Steel, Foundation, Highway", "Board exam part 3, practice"], ["Practice", "Construction, Estimating, Laws, Thesis", "Licensure and work"]] },
        { h: "2. Structures track", ul: ["Strength of materials → Structural analysis (determinate, then indeterminate).", "Then concrete, steel and timber design.", "Earthquake and wind loads last."] },
        { h: "3. Water track", ul: ["Fluid mechanics → Hydraulics → Hydrology → Water resources.", "Key tools: Bernoulli, Manning, rational method."] },
        { h: "4. Geotechnical track", ul: ["Soil properties → Effective stress → Consolidation → Shear strength.", "Then bearing capacity, retaining walls, slopes, piles."] },
        { h: "5. Transportation track", ul: ["Surveying and curves → Highway geometry → Traffic → Pavements."] },
        { h: "6. A 12-week review rhythm", ul: ["Weeks 1–4: Math, Surveying, Transportation.", "Weeks 5–8: Hydraulics, Geotechnical.", "Weeks 9–12: Structural, Construction.", "Every Saturday: a timed mock exam.", "Every Sunday: redo all wrong answers."] },
      ],
    },
    {
      id: "prc", icon: "🇵🇭", title: "PRC Civil Engineer Licensure Exam Guide", sub: "How the CE board exam works and how to prepare",
      basedOn: ["Professional Regulation Commission (PRC)"],
      sections: [
        { h: "1. The exam at a glance", ul: ["Given by the PRC Board of Civil Engineering, usually twice a year.", "Three subjects over two days. Since March 2026: Day 1, 8 AM–2 PM Structural; Day 2, 8 AM–1 PM Math group and 2–6 PM Hydraulics & Geotechnical (PRC Board of CE Res. No. 01, s. 2026).", "Application is online through the PRC LERIS system."] },
        { h: "2. Subjects and weights", tbl: [["Subject (in exam order)", "Weight"], ["Day 1: Principles of Structural Analysis and Design", "35%"], ["Day 2 AM: Applied Mathematics, Surveying, Transportation & Highway Engineering, Construction Management & Methods", "35%"], ["Day 2 PM: Hydraulics and Principles of Geotechnical Engineering", "30%"]] },
        { h: "3. Passing rule", p: "You pass with a general weighted average of at least 70%, with no grade below 50% in any subject. Always confirm the current rules in the PRC resolution for your exam." },
        { h: "4. Usual requirements", ul: ["PSA birth certificate (and marriage certificate if your name changed).", "Transcript of Records with 'For Board Examination Purposes', with your photo and Special Order if required.", "Recent ID photos in the PRC format.", "Valid ID and payment of fees.", "Requirements change; check the PRC website before applying."] },
        { h: "5. On exam day", ul: ["Bring pencils (No. 2), one non-programmable calculator, and permit.", "Programmable calculators and phones are not allowed.", "Answer every item; there is no penalty for guessing.", "Budget about 1.5–2 minutes per problem."] },
        { h: "6. After passing", ul: ["Oath-taking and registration to get your PRC ID and certificate.", "Renew your license every 3 years with CPD units (RA 10912)."] },
      ],
    },
    {
      id: "ncees", icon: "🇺🇸", title: "FE & PE Civil Exam Guide", sub: "The US route for Filipino civil engineers",
      basedOn: ["NCEES"],
      sections: [
        { h: "1. Path to a US PE license", ul: ["Pass the FE Civil exam (Fundamentals of Engineering).", "Gain about 4 years of qualifying experience.", "Pass the PE Civil exam (Principles and Practice).", "Apply to a US state board."] },
        { h: "2. FE Civil", ul: ["Computer-based, 110 questions, about 6 hours including breaks.", "Only the NCEES FE Reference Handbook is allowed (on screen).", "Taken at Pearson VUE centres, including international sites."] },
        { h: "3. PE Civil", ul: ["Computer-based, 80 questions over about 9 hours.", "Breadth topics plus one depth area: Construction, Geotechnical, Structural, Transportation, or Water Resources & Environmental.", "Design standards listed by NCEES may be used."] },
        { h: "4. FE topic areas", tbl: [["Area", "Examples"], ["Math & statistics", "Calculus, probability"], ["Mechanics", "Statics, dynamics, mechanics of materials"], ["Civil core", "Structures, geotech, hydraulics, transportation, surveying"], ["Practice", "Ethics, economics, construction"]] },
        { h: "5. Tips", ul: ["Learn the Reference Handbook layout; speed in finding formulas matters.", "Use the NCEES-approved calculator models.", "Practise with timed, computer-based questions."] },
      ],
    },
    {
      id: "phivolcs", icon: "🌋", title: "Earthquake & Volcano Hazards for Engineers", sub: "Using Philippine hazard information in design and planning",
      basedOn: ["PHIVOLCS", "HazardHunterPH"],
      sections: [
        { h: "1. Why it matters", p: "The Philippines lies on the Pacific Ring of Fire, with many active faults, trenches and volcanoes. Engineers must check hazards at every site before design." },
        { h: "2. Key faults and trenches", ul: ["Valley Fault System (West and East Valley Faults) in Metro Manila.", "Philippine Fault Zone from Luzon to Mindanao.", "Manila Trench, Philippine Trench, Cotabato Trench."] },
        { h: "3. Earthquake intensity (PEIS)", tbl: [["Intensity", "Description"], ["I–III", "Scarcely to weakly felt"], ["IV–V", "Moderately strong to strong; objects fall"], ["VI–VII", "Very strong to destructive; damage to weak buildings"], ["VIII–X", "Very destructive to completely devastating"]] },
        { h: "4. Site checks before design", ul: ["Distance to the nearest active fault (near-source factors in NSCP).", "Keep at least 5 m on each side of a fault trace free of buildings.", "Liquefaction, landslide and tsunami susceptibility.", "Soil profile type from boreholes."] },
        { h: "5. Volcano alert levels", tbl: [["Level", "Meaning"], ["0", "Normal"], ["1", "Low-level unrest"], ["2", "Increasing unrest"], ["3", "Magmatic unrest, eruption possible"], ["4", "Hazardous eruption imminent"], ["5", "Hazardous eruption in progress"]] },
        { h: "6. Using hazard maps", ul: ["Look up the site on official hazard map tools.", "Save the hazard report in the project file.", "Treat maps as screening; confirm with site investigation."] },
      ],
    },
    {
      id: "dpwh", icon: "🛣️", title: "DPWH Standards Quick Guide", sub: "Standard Specifications items and design basics for public works",
      basedOn: ["DPWH", "US FHWA HDS-5 (culverts)"],
      sections: [
        { h: "1. Key documents", ul: ["DPWH Standard Specifications for Highways, Bridges and Airports (the 'Blue Book').", "Design Guidelines, Criteria and Standards (DGCS).", "Minimum Testing Requirements for materials.", "Department Orders that update standards."] },
        { h: "2. Common pay items", tbl: [["Item", "Work"], ["100", "Clearing and grubbing"], ["102–104", "Excavation and embankment"], ["200–201", "Aggregate subbase and base course"], ["301–302", "Bituminous prime and tack coats"], ["310", "Bituminous concrete surface course"], ["311", "Portland cement concrete pavement"], ["400s", "Bridges: piling, reinforcing steel, structural concrete"], ["500s", "Drainage: pipe culverts, riprap"]] },
        { h: "3. Concrete classes", tbl: [["Class", "Typical use", "f′c at 28 days"], ["A", "Structures, reinforced concrete", "20.7 MPa"], ["B", "Mass concrete, non-reinforced", "16.5 MPa"], ["C", "Thin sections, precast", "20.7 MPa"], ["P", "Prestressed concrete", "37.7 MPa"]],
          p: "PCC pavement is specified by flexural strength, commonly 3.8 MPa (550 psi). Check the current edition for exact values." },
        { h: "4. Culvert design basics", ul: ["Check inlet control and outlet control; use the higher headwater.", "Limit headwater to protect the road and nearby property.", "Provide outlet protection against scour."] },
        { h: "5. Quality control", ul: ["Test at the frequencies in the Minimum Testing Requirements.", "Keep test results and inspection reports for each pay item.", "Non-conforming work is not paid until corrected."] },
      ],
    },
    {
      id: "eurocodes", icon: "🇪🇺", title: "Eurocodes at a Glance", sub: "The European design codes and how they compare with NSCP and ACI",
      basedOn: ["Eurocodes (European Commission JRC)"],
      sections: [
        { h: "1. The ten Eurocodes", tbl: [["Code", "Topic"], ["EN 1990", "Basis of structural design"], ["EN 1991", "Actions (loads)"], ["EN 1992", "Concrete"], ["EN 1993", "Steel"], ["EN 1994", "Composite steel-concrete"], ["EN 1995", "Timber"], ["EN 1996", "Masonry"], ["EN 1997", "Geotechnical"], ["EN 1998", "Earthquake"], ["EN 1999", "Aluminium"]] },
        { h: "2. Limit states and load factors", tex: [R`E_d=1.35G_k+1.5Q_k`], ul: ["Ultimate (ULS) and serviceability (SLS) limit states.", "Each country sets Nationally Determined Parameters in its National Annex."] },
        { h: "3. Material factors", ul: ["Concrete γc = 1.5; steel reinforcement γs = 1.15.", "Concrete class C30/37 means 30 MPa cylinder / 37 MPa cube strength."], tex: [R`f_{cd}=\alpha_{cc}\frac{f_{ck}}{\gamma_c}`] },
        { h: "4. Compared with NSCP/ACI", tbl: [["Idea", "Eurocode", "NSCP / ACI"], ["Safety", "Reduce material strength (γM)", "Reduce member strength (φ)"], ["Dead + live", "1.35G + 1.5Q", "1.2D + 1.6L"], ["Concrete strength", "Characteristic fck", "Specified f′c"]] },
      ],
    },
    {
      id: "laws", icon: "⚖️", title: "Philippine Laws Every CE Should Know", sub: "Short summaries of the laws behind practice, building, safety and the environment",
      basedOn: ["Official Gazette of the Philippines"],
      sections: [
        { h: "1. Profession", tbl: [["Law", "What it does"], ["RA 544 (amended by RA 1582)", "Civil Engineering Law: licensing and practice"], ["RA 10912", "Continuing Professional Development (CPD)"], ["Code of Ethics", "Public safety first; honesty; fair competition"]] },
        { h: "2. Building and construction", tbl: [["Law", "What it does"], ["PD 1096", "National Building Code: permits, occupancy, standards"], ["RA 9514", "Fire Code: fire safety, FSIC from BFP"], ["BP 344", "Accessibility for persons with disabilities"], ["RA 4566", "Contractors' License Law (PCAB)"], ["Civil Code Art. 1723", "15-year liability for collapse from design or construction defects"]] },
        { h: "3. Procurement and safety", tbl: [["Law", "What it does"], ["RA 12009 (replaced RA 9184)", "Government procurement, competitive bidding"], ["RA 11058", "Occupational safety and health; DOLE D.O. 13 for construction"]] },
        { h: "4. Environment and disasters", tbl: [["Law", "What it does"], ["PD 1586", "EIS System; Environmental Compliance Certificate"], ["RA 8749", "Clean Air Act"], ["RA 9275", "Clean Water Act"], ["RA 9003", "Ecological Solid Waste Management Act"], ["RA 6969", "Toxic substances and hazardous waste"], ["RA 10121", "Disaster Risk Reduction and Management Act"]] },
        { h: "5. Exam tip", p: "Board questions usually ask the law number, its title, the agency in charge, or a key number (like the 15-year liability or the 70% passing average). Make flashcards for these." },
      ],
    },
  ];
})();
