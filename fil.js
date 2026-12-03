// CivilHub — Filipino translations of subject descriptions and key notes.
// Shown when the language is set to FIL. Technical terms stay in English, as in PH classrooms
// and the board exam. Notes are in the same order as the English notes of each subject.

const FIL = {
  math: { d: "Algebra, trigonometry, calculus at differential equations — ang wika ng engineering.", n: [
    "Laging i-check ang units at ang domain ng function bago mag-solve.",
    "Maxima/minima: gawing f'(x) = 0; kapag f''(x) < 0 → maximum, kapag f''(x) > 0 → minimum.",
    "Separable DE: ilagay lahat ng y kasama ng dy at lahat ng x kasama ng dx, saka i-integrate ang magkabilang panig.",
    "Arithmetic progression: pare-pareho ang difference d. Geometric progression: pare-pareho ang ratio r.",
    "Gumamit ng radians sa calculus (ang derivative ng sin x ay cos x kapag radians lang).",
  ] },
  statics: { d: "Forces, moments, equilibrium, trusses, friction, centroids at moments of inertia.", n: [
    "Laging gumuhit muna ng Free Body Diagram (FBD) — karamihan ng mali ay galing sa maling FBD.",
    "Ang two-force members ay may force lang sa linyang nagdudugtong sa dalawang pin.",
    "Method of joints: magsimula sa joint na may hindi hihigit sa 2 unknowns. Method of sections: putulin sa hindi hihigit sa 3 unknown members.",
    "Zero-force members: sa joint na may 2 non-collinear members at walang load, parehong zero ang force.",
    "Friction: kapag impending motion, F = μsN; kapag gumagalaw na, F = μkN.",
  ] },
  dynamics: { d: "Kinematics at kinetics ng particles at rigid bodies.", n: [
    "Ang constant-acceleration formulas ay gamitin lang kung talagang constant ang acceleration.",
    "Projectile: constant ang horizontal velocity; ang vertical motion ay may a = −g.",
    "Gumamit ng work-energy kapag speed at distance ang hinahanap; impulse-momentum kapag speed at time.",
    "Gamitin ang g = 9.81 m/s² maliban kung iba ang sinabi ng problem.",
  ] },
  strength: { d: "Stress, strain, deformation, torsion, bending, shear at columns.", n: [
    "Ang slope ng shear diagram = load intensity; ang slope ng moment diagram = shear.",
    "Nangyayari ang maximum moment kung saan zero ang shear (o nagpapalit ng sign).",
    "Statically indeterminate na axial problems: gamitin ang equilibrium + compatibility ng deformation.",
    "Mohr's circle: nasa σ_avg ang center, at ang radius = maximum in-plane shear.",
  ] },
  structural: { d: "Beams, frames, trusses, deflections at indeterminate structures.", n: [
    "Degree ng indeterminacy ng beam = r − 3 − (bilang ng conditions mula sa internal hinges).",
    "Moment distribution: kunin ang fixed-end moments at distribution factors (DF = k/Σk); 1/2 ang carry-over factor para sa prismatic members.",
    "Influence lines (Müller-Breslau): tanggalin ang restraint at maglagay ng unit displacement — ang deflected shape ang influence line.",
    "Stiffness ng member: 4EI/L (fixed ang far end), 3EI/L (pinned ang far end).",
  ] },
  rcd: { d: "USD/strength design ayon sa NSCP 2015 (batay sa ACI 318-14): beams, slabs, columns at footings.", n: [
    "Units: f'c at fy sa MPa, dimensions sa mm, moments sa kN·m (×10⁶ para maging N·mm).",
    "Tension-controlled kung εt ≥ 0.005 → φ = 0.90. Compression-controlled kung εt ≤ fy/Es → φ = 0.65 (tied) / 0.75 (spiral).",
    "Laging i-check na ρmin ≤ ρ at tension-controlled ang section.",
    "Es = 200,000 MPa; εcu = 0.003.",
    "I-verify ang lahat ng code values sa mismong NSCP 2015 — study aid lang ang app na ito, hindi code reference.",
  ] },
  steel: { d: "LRFD design ng tension members, compression members, beams at connections (NSCP / AISC).", n: [
    "LRFD: φRn ≥ Ru. ASD: Rn/Ω ≥ Ra.",
    "Net area: ibawas ang hole diameter = bolt diameter + 3 mm (2 mm + 1 mm para sa damage, ayon sa karaniwang practice).",
    "Hindi dapat lumampas sa 200 ang slenderness KL/r ng compression members (recommended).",
    "Kayang abutin ng compact sections ang plastic moment Mp = Fy·Zx.",
  ] },
  fluids: { d: "Fluid properties, hydrostatics, buoyancy, at daloy sa pipes at open channels.", n: [
    "γw = 9.81 kN/m³; ρw = 1000 kg/m³.",
    "Absolute pressure = gauge pressure + atmospheric pressure (101.325 kPa).",
    "Pipes in series: pareho ang Q, nagdaragdag ang head losses. Pipes in parallel: pareho ang head loss, nagdaragdag ang flows.",
    "Laminar ang flow kung Re < 2000 (f = 64/Re); turbulent kung Re > 4000.",
    "Stable ang lumulutang na bagay kung nasa itaas ng center of gravity ang metacenter (GM > 0).",
  ] },
  geotech: { d: "Soil mechanics at foundation engineering.", n: [
    "Kabisaduhin ang Se = Gs·w — konektado ito sa halos lahat ng phase-relationship problem.",
    "Ang effective stress ang kumokontrol sa behavior ng lupa: σ' = σ − u.",
    "Normally consolidated clay: OCR = 1. Overconsolidated: OCR > 1.",
    "Mas maliit ang Rankine active pressure kaysa at-rest, at mas maliit ang at-rest kaysa passive (Ka < K0 < Kp).",
    "Karaniwang 3 ang factor of safety para sa bearing capacity.",
  ] },
  surveying: { d: "Pagsukat ng distances, elevations, angles, areas at volumes.", n: [
    "Ang errors ay random o systematic; ang mistakes ay blunders. Bumababa ang probable error habang dumarami ang observations.",
    "Bearing: anggulo mula N o S papuntang E o W (≤ 90°). Azimuth: sinusukat clockwise mula north (o south), 0–360°.",
    "Check ng closed traverse: ΣLatitude = 0 at ΣDeparture = 0.",
    "Leveling: Elevation = BM + BS − FS. HI = Elev + BS.",
  ] },
  transpo: { d: "Geometric design, traffic engineering at pavement design.", n: [
    "Sa Pilipinas, kadalasang 20-m arc ang gamit para sa degree of curve.",
    "Ang crest curves ay kontrolado ng sight distance; ang sag curves ng headlight sight distance at comfort.",
    "Pangunahing traffic relation: flow = density × speed.",
    "Ang space mean speed ay ≤ time mean speed.",
  ] },
  hydro: { d: "Ulan, runoff, groundwater at water supply.", n: [
    "Ang rational method ay para sa maliliit na catchment (karaniwang < 80 ha / ~200 acres).",
    "Mas mahusay ang Thiessen polygon at isohyetal methods kaysa arithmetic mean kapag hindi pantay ang pagkakalat ng rain gauges.",
    "Return period T at probability: P = 1/T.",
  ] },
  construction: { d: "Materials, quantity estimates, scheduling (CPM/PERT) at engineering economy.", n: [
    "Karaniwang proportions ng concrete sa PH kada m³ (40-kg bags): Class AA 1:1.5:3 → 12 bags; Class A 1:2:4 → 9 bags; Class B 1:2.5:5 → 7.5 bags; Class C 1:3:6 → 6 bags (≈0.5 m³ buhangin, 1.0 m³ graba bawat isa).",
    "CHB: mga 12.5 piraso bawat m² ng pader (40×20 cm ang mukha).",
    "Critical path = pinakamahabang path; zero ang total float ng mga activity rito.",
    "Laging kumpirmahin ang local factors sa instructor mo o sa estimating standards ng kompanya ninyo.",
  ] },
  env: { d: "Water treatment, wastewater, BOD at solid waste.", n: [
    "Ang BOD₅ ay ang oxygen na nagamit sa loob ng 5 araw sa 20 °C.",
    "Ang overflow rate ang nagtatakda ng removal efficiency sa isang ideal settling tank.",
    "Para sa PH law topics, tingnan ang Clean Water Act (RA 9275) at Ecological Solid Waste Management Act (RA 9003).",
  ] },
  physics: { d: "Mechanics, init, waves, kuryente, magnetism at optics.", n: [
    "Gumamit ng SI units mula umpisa hanggang dulo: N, m, kg, s, J, W.",
    "Ang series resistors ay direktang pinagsasama; ang parallel resistors ay pinagsasama bilang reciprocals.",
    "Heat capacity ng tubig c ≈ 4.186 kJ/kg·°C.",
    "Simple harmonic motion: hindi nakadepende sa amplitude ang period (sa maliliit na oscillation).",
  ] },
  chem: { d: "Stoichiometry, gases, solutions, acids at bases, corrosion, at chemistry ng construction materials.", n: [
    "Napaka-alkaline ng bagong concrete (pH ≈ 12.5–13.5), kaya protektado ang bakal laban sa kalawang.",
    "Sinisira ng carbonation (CO₂) at chlorides ang protective layer ng rebar at nagsisimula ang corrosion.",
    "Pangunahing compounds ng Portland cement: C₃S, C₂S, C₃A, C₄AF. Ang C₃S ang nagbibigay ng early strength.",
    "Kailangan ng corrosion ang parehong moisture at oxygen.",
  ] },
  stats: { d: "Descriptive statistics, probability distributions, estimation, hypothesis testing at regression.", n: [
    "Gumamit ng n − 1 para sa sample standard deviation at n para sa population.",
    "Mga 68% / 95% / 99.7% ng normal data ay nasa loob ng 1σ / 2σ / 3σ mula sa mean.",
    "Nasa pagitan ng −1 at 1 ang correlation r; ang r² ang bahagi ng variation na naipapaliwanag.",
  ] },
  numerical: { d: "Roots of equations, linear systems, interpolation, numerical calculus at ODEs.", n: [
    "Mabilis mag-converge ang Newton-Raphson pero kailangan ng magandang starting value at f'(x) ≠ 0.",
    "Laging nagco-converge ang bisection kung magkasalungat ang sign ng f(a) at f(b).",
    "Kailangan ng even na bilang ng intervals ang Simpson's 1/3 rule.",
  ] },
  materials: { d: "Cement, aggregates, concrete mix design, bakal, aspalto, kahoy at laboratory tests.", n: [
    "Mas mababang water-cement ratio → mas mataas na strength at durability (Abrams' law), pero mas mababang workability.",
    "Sinusukat ng slump test ang workability/consistency ng bagong concrete.",
    "Standard cylinder: 150 × 300 mm, tine-test sa 28 araw.",
    "Ang PH rebar ay gawa ayon sa PNS 49 — tingnan ang kasalukuyang edition para sa grade designations (hal. ang lumang Grade 33/40/60 = 230/275/415 MPa).",
  ] },
  timber: { d: "Allowable stress design ng wood beams, columns at connections (NSCP 2015 Chapter 6, batay sa NDS).", n: [
    "Mas mahina ang kahoy kapag perpendicular sa grain kaysa kapag parallel dito.",
    "Binabago ng moisture content at load duration ang allowable stresses — gamitin ang adjustment factors.",
    "Mas maliit ang dressed (S4S) dimensions kaysa nominal sizes — actual dimensions ang gamitin sa design.",
    "Hindi dapat lumampas sa 50 ang slenderness le/d ng solid columns.",
  ] },
  prestressed: { d: "Pre-tensioned at post-tensioned members: stresses, losses, strength at load balancing.", n: [
    "Karaniwang strand: fpu = 1860 MPa (Grade 270).",
    "Madalas na 15–25% ng initial prestress ang total prestress losses.",
    "Losses: elastic shortening, creep, shrinkage, steel relaxation, anchorage slip, friction (post-tensioned).",
    "Sign convention sa ibaba: positive ang compression sa top fiber.",
  ] },
  earthquake: { d: "Structural dynamics at seismic design ayon sa NSCP 2015 Section 208.", n: [
    "Sakop ng NSCP Zone 4 (Z = 0.4) ang karamihan ng Pilipinas; ang Zone 2 (Z = 0.2) ay Palawan (maliban sa Busuanga), Sulu at Tawi-Tawi.",
    "Importance factor I: 1.50 para sa essential facilities, 1.25 hazardous facilities, 1.00 standard occupancy.",
    "Soil profile types mula SA (hard rock) hanggang SF (special soils na kailangan ng site-specific study).",
    "Gamitin ang PHIVOLCS fault maps para malaman ang layo sa pinakamalapit na active fault (near-source factors Na, Nv).",
  ] },
  bridge: { d: "Mga uri ng tulay, AASHTO LRFD loads, superstructure at substructure design (NSCP Vol. 2 / DPWH).", n: [
    "HL-93 = design truck (o design tandem) + design lane load, sabay na inilalagay.",
    "Ang dynamic load allowance IM = 33% ay para sa truck/tandem lang, hindi sa lane load.",
    "Multiple presence factors: 1.20 (1 lane), 1.00 (2), 0.85 (3), 0.65 (higit sa 3).",
    "Sa Pilipinas, AASHTO LRFD ang gamit ng DPWH kasama ang DPWH Bridge Seismic Design Specifications.",
  ] },
  matrix: { d: "Stiffness method para sa trusses, beams at frames; panimula sa finite elements at software.", n: [
    "Symmetric ang global stiffness matrix at singular hangga't hindi pa nilalagyan ng supports.",
    "Laging i-check ang equilibrium ng mga nakuhang reactions.",
    "Ang software (ETABS, SAP2000, STAAD, atbp.) ay gumagamit ng parehong stiffness method — alamin ang theory para ma-check ang output.",
    "Iisa ang sinosolve ng bawat FEM program: [K]{u} = {F} — stiffness × displacement = force.",
    "Mas tumpak ang resulta kapag mas pino ang mesh — i-check na hindi na nagbabago ang sagot habang pinipino mo.",
    "Laging i-hand-check ang mahahalagang resulta (reactions, max moment) — kasing-galing lang ng model ang software.",
    "Garbage in, garbage out: maling supports o units ang pinakakaraniwang pagkakamali sa modelling.",
  ] },
  geology: { d: "Minerals, bato, geologic structures, lindol, landslides at site investigation.", n: [
    "Nasa pagitan ng Philippine Sea Plate at Eurasian Plate ang Pilipinas — napaka-aktibo sa lindol.",
    "Dumaraan sa Metro Manila ang West Valley Fault; nagbibigay ang PHIVOLCS ng fault maps para sa design.",
    "RQD > 90% excellent, 75–90% good, 50–75% fair, 25–50% poor, < 25% very poor.",
  ] },
  foundation: { d: "Shallow at deep foundations, stresses sa lupa, settlement, retaining walls at slopes.", n: [
    "Factor of safety: bearing capacity ≈ 3; overturning ≥ 2.0; sliding ≥ 1.5.",
    "Panatilihin ang resultant sa middle third (e ≤ B/6) para walang tension sa ilalim ng footing.",
    "Pile capacity = end bearing + skin friction.",
  ] },
  waterres: { d: "Water supply, dams at reservoirs, irrigation, drainage, flood control at hydropower.", n: [
    "Mga check sa gravity dam: overturning, sliding, at stresses sa base (isama ang uplift).",
    "Duty = area na napapatubigan bawat unit discharge; delta = kabuuang lalim ng tubig na inilagay.",
    "Karaniwang 1.5–3 beses ng average daily demand ang peak hourly demand.",
  ] },
  coastal: { d: "Alon, tides, coastal protection, breakwaters at port planning.", n: [
    "Deep water: lalim > L/2. Shallow water: lalim < L/20.",
    "Malaking panganib sa Pilipinas ang storm surge (hal. Bagyong Yolanda/Haiyan, 2013).",
    "Bumabagsak (break) ang alon kapag umabot ang taas nito sa mga 0.78 ng lalim ng tubig.",
  ] },
  pavement: { d: "Traffic loading, flexible at rigid pavement design, asphalt mixes at pavement evaluation.", n: [
    "Standard axle: 80 kN (18 kip) single axle.",
    "Lumalaki ang damage nang halos 4th power ng axle load — mabilis sirain ng overloaded trucks ang kalsada.",
    "Karaniwang PCCP (rigid) roads ang ginagawa ng DPWH; tingnan ang DPWH standard specifications.",
  ] },
  railairport: { d: "Track geometry, cant, turnouts, airport planning, oryentasyon at haba ng runway.", n: [
    "Standard gauge = 1435 mm (LRT, MRT, NSCR). 1067 mm ang gamit ng mga lumang linya ng PNR.",
    "Dapat naka-orient ang runway para katanggap-tanggap ang crosswind nang hindi bababa sa 95% ng oras (ICAO).",
    "Runway designation = magnetic heading ÷ 10, ni-round (hal. 06/24).",
  ] },
  geomatics: { d: "Modernong surveying: datums, projections, GNSS, total stations, drones, remote sensing at GIS.", n: [
    "Nasa UTM zones 50, 51 at 52 ang Pilipinas.",
    "Ang NAMRIA ang namamahala sa Philippine geodetic network (PRS92 / PGRS).",
    "Vector data = points, lines, polygons. Raster data = grid cells (hal. satellite images, DEMs).",
  ] },
  methods: { d: "Earthwork, productivity ng equipment, concrete works, formwork, safety at quality control.", n: [
    "Magkakaiba ang bank (nasa lugar), loose (pagkahukay) at compacted na volumes.",
    "Panatilihing basa ang concrete (moist-curing) nang hindi bababa sa 7 araw (mas matagal sa ibang uri ng cement).",
    "Bilang ng trucks na kailangan ≈ truck cycle time ÷ loading time.",
  ] },
  bldgsys: { d: "Plumbing, fire protection, electrical, HVAC at code requirements ng mga gusali.", n: [
    "Sa PH, sinusunod ng plumbing ang National Plumbing Code; ang electrical ay ang Philippine Electrical Code (PEC).",
    "Hinihingi ng BP 344 ang ramps (max slope 1:12), accessible toilets at parking para sa persons with disabilities.",
    "1 ton of refrigeration (TR) = 3.517 kW.",
  ] },
  mgmt: { d: "Management functions, project control, earned value, feasibility studies at pagsisimula ng negosyo.", n: [
    "CPI < 1 → over budget. SPI < 1 → behind schedule.",
    "Sakop ng feasibility study ang market, technical, financial, at social/environmental na aspeto.",
  ] },
  envpro: { d: "Air pollution, dispersion, ingay, landfills, hazardous waste at ang proseso ng EIA.", n: [
    "Maaaring kailanganin ng mga proyekto sa Pilipinas ang Environmental Compliance Certificate (ECC) mula sa DENR-EMB.",
    "Logarithmic ang pagdaragdag ng decibels: dalawang magkaparehong source = +3 dB.",
    "Hinihingi ng RA 9003 ang segregation at source at ipinagbabawal ang open dumpsites.",
    "Ang RA 8749 (Philippine Clean Air Act of 1999) ang nagtatakda ng emission at ambient standards, ipinapatupad ng DENR-EMB.",
    "Mahusay kumalat ang usok kapag unstable ang hangin (maaraw na hapon); naiipit ang polusyon kapag stable (maaliwalas na gabi).",
    "Control devices: cyclones, bag filters, electrostatic precipitators, wet scrubbers.",
  ] },
  laws: { d: "Mga batas sa Pilipinas para sa civil engineers, professional ethics, building codes at contracts.", n: [
    "Ang RA 544 ang nagre-regulate sa practice ng civil engineering at sa CE licensure exam.",
    "Government procurement: pinalitan ang RA 9184 ng New Government Procurement Act (RA 12009) noong 2024.",
    "Liquidated damages sa delay ng government contracts: 1/10 ng 1% ng halaga ng hindi pa natatapos na bahagi, bawat araw ng delay.",
    "Article 1723 ng Civil Code: mananagot ang engineer/contractor kung gumuho ang gusali sa loob ng 15 taon dahil sa depekto.",
  ] },
  cadbim: { d: "Technical drawing, projections, pagbasa ng plano, AutoCAD at Building Information Modelling.", n: [
    "Third-angle projection: nasa itaas ng front view ang top view. First-angle: nasa ibaba.",
    "Laging tingnan ang scale ng bawat sheet bago magsukat.",
    "BIM = 3D model na may data (quantities, schedules, clash detection), hindi lang drawings.",
  ] },
  computing: { d: "Spreadsheets, programming (Python/MATLAB), structural software at data tools para sa engineers.", n: [
    "Isulat ang calculations para ma-check ng iba: lagyan ng label ang inputs, units at sources.",
    "Huwag basta magtiwala sa output ng software — i-check gamit ang hand calculations.",
    "Libreng tools: Python, Octave, QGIS, FreeCAD.",
  ] },
  thermo: { d: "Enerhiya, ang mga batas ng thermodynamics, at paglipat ng init sa pader, bubong at materials.", n: [
    "First law: conserved ang enerhiya — ang init na pumasok minus ang work na lumabas ay katumbas ng pagbabago ng internal energy.",
    "Second law: walang makina na 100% efficient; ang Carnot efficiency ang pinakamataas na limit.",
    "Laging absolute temperature (K) ang gamitin sa Carnot at gas-law equations.",
    "Parang resistors in series ang mga layer ng pader: pagsamahin ang kanilang thermal resistances.",
    "Nagkakaroon ng thermal stress σ = EαΔT ang mga restrained member — kaya may joints sa slabs, tulay at riles.",
  ] },
  tunnel: { d: "Rock classification, mga paraan ng paggawa ng tunnel, ground support at underground structures.", n: [
    "Ang RMR (Bieniawski) ay suma ng 6 na rating: UCS, RQD, joint spacing, joint condition, groundwater, joint orientation.",
    "Q = (RQD/Jn)(Jr/Ja)(Jw/SRF) — kapag mas mataas ang Q, mas maganda ang bato at mas kaunti ang kailangang support.",
    "Ginagamit ng NATM ang bato mismo bilang bahagi ng support: shotcrete + bolts, habang mino-monitor ang deformation.",
    "Bagay ang EPB TBMs sa malambot na clay; ang slurry TBMs sa permeable na buhangin at graba sa ilalim ng tubig.",
    "Sumusunod sa Gaussian (normal) curve ang surface settlement sa ibabaw ng tunnel.",
    "Ang Metro Manila Subway ang unang underground metro ng bansa — magandang local case study.",
  ] },
  dams: { d: "Mga uri ng dam, forces sa gravity dams, stability checks, spillways at dam safety.", n: [
    "Tumatama ang uplift sa base; kapag walang drains, triangle ito mula γh sa heel hanggang γh' sa toe.",
    "Panatilihin ang resultant sa middle third ng base para walang tension sa heel.",
    "Karaniwang safety factors: overturning ≥ 1.5–2.0, sliding ≥ 1.5 (i-check ang code mo).",
    "Kadalasang bumibigay ang embankment dams dahil sa overtopping o internal erosion (piping).",
    "Ang Angat, Magat, San Roque at Pantabangan ay malalaking dam sa Pilipinas na magandang pag-aralan.",
  ] },
  offshore: { d: "Alon at loads sa marine structures: wharves, piers, breakwaters, jetties at offshore platforms.", n: [
    "Deep water: lalim > L/2. Shallow water: lalim < L/20.",
    "Morison equation = drag (velocity²) + inertia (acceleration) sa isang slender pile.",
    "Galing sa Hudson's formula ang bigat ng rubble-mound armour — lumalaki ito kasabay ng H³.",
    "Gumamit ng mas makapal na concrete cover, mababang w/c ratio at cathodic protection sa dagat.",
  ] },
  its: { d: "Traffic flow theory, signal timing, intelligent transport systems at matalino at sustainable na mobility.", n: [
    "Pangunahing relasyon: flow = density × speed (q = kv).",
    "Greenshields: bumababa nang linear ang speed habang tumataas ang density; max flow sa kalahati ng jam density.",
    "Ang Webster's optimum cycle ang nagpapaliit ng average delay sa fixed-time signal.",
    "Mga halimbawa ng ITS: adaptive signals, RFID toll (hal. Autosweep/Easytrip), real-time bus tracking.",
    "Ang EDSA Busway ay halimbawa sa Pilipinas ng corridor na parang bus rapid transit.",
  ] },
  sustain: { d: "Pagdidisenyo para sa mababang carbon, enerhiya at paggamit ng tubig; green rating systems.", n: [
    "Ang BERDE ang green rating system ng Pilipinas (PHILGBC); ginagamit din dito ang LEED (US) at EDGE (IFC).",
    "Ang Philippine Green Building Code (2015) ay referral code ng National Building Code.",
    "Malaking bahagi ng CO₂ sa mundo ay galing sa cement — gumamit ng SCMs (fly ash, slag) para mabawasan ito.",
    "Embodied carbon = Σ quantity × emission factor ng bawat material.",
  ] },
  drr: { d: "Hazards, vulnerability at risk; pagdidisenyo at pagpaplano para sa bagyo, baha, lindol at landslide.", n: [
    "Risk = Hazard × Exposure × Vulnerability (bawasan ang kahit isa para bumaba ang risk).",
    "Ang '100-year flood' ay may 1% na tsansang mangyari bawat taon — puwede itong mangyari nang dalawang taon nang sunod.",
    "Gamitin ang data ng PHIVOLCS (lindol, bulkan, tsunami), PAGASA (panahon) at MGB (landslide/flood maps).",
    "Nagbibigay ang HazardHunterPH at GeoRiskPH ng hazard maps para sa kahit anong lugar sa Pilipinas.",
  ] },
  research: { d: "Pagpaplano, paggawa at pagsusulat ng research project o thesis sa civil engineering.", n: [
    "Karaniwang chapters ng thesis sa PH: 1 Introduction, 2 Review of Literature, 3 Methodology, 4 Results & Discussion, 5 Conclusions & Recommendations.",
    "Gumawa ng objectives na nasusukat — dapat masagot ang bawat isa sa Chapter 4.",
    "Gumamit ng standard test methods (ASTM, AASHTO, PNS) at i-cite ang mga ito.",
    "Gumamit ng control mix o baseline para may mapagkumparahan ang resulta.",
    "Gumamit ng t-test / ANOVA para ipakitang significant ang pagkakaiba, hindi lang basta magkaiba.",
  ] },
  wind: { d: "Basic wind speed, velocity pressure, at design wind pressures sa mga gusali at istruktura.", n: [
    "Sinusunod ng NSCP 2015 Section 207 ang ASCE 7-10: ang V ay 3-second gust sa 10 m, exposure C.",
    "Umaabot sa mga 290–320 kph ang basic wind speeds sa mga silangang lugar na madalas bagyuhin — tingnan ang NSCP map para sa site mo.",
    "Kd = 0.85 para sa mga gusali (MWFRS at C&C).",
    "Internal pressure GCpi = ±0.18 para sa enclosed, ±0.55 para sa partially enclosed na gusali.",
    "Sa bubong at mga sulok ang pinakamalakas na suction — doon natatanggal ang yero kapag may bagyo.",
  ] },
  lateral: { d: "Paano kinakaya ng gusali ang lindol at hangin: moment frames, shear walls, braced frames at diaphragms.", n: [
    "Lateral load path: diaphragm (slab) → vertical elements (walls/frames) → foundation.",
    "Mas maraming load ang napupunta sa mas matigas na pader: hinahati ang force ayon sa rigidity.",
    "Dapat simetriko ang pagkakalagay ng shear walls para maiwasan ang torsion.",
    "Drift limit ng NSCP 2015: 0.025h kung T < 0.7 s, 0.020h kung T ≥ 0.7 s (inelastic drift).",
    "Ang soft storey (bukas na ground floor para sa parking) ay karaniwang sanhi ng pagguho sa lindol.",
  ] },
  masonry: { d: "Concrete hollow blocks, reinforced masonry walls, at kung paano ito i-estimate at i-design.", n: [
    "400 × 200 mm ang mukha ng standard CHB, at 100, 150 o 200 mm ang kapal — mga 12.5 blocks bawat m².",
    "Karaniwang 150 mm pataas ang load-bearing CHB walls, at may grout kung saan may bakal.",
    "Karaniwang reinforcement: 10 mm na vertical bars @ 400–600 mm at horizontal bars bawat 2–3 courses.",
    "Infill ang CHB walls sa RC frames: itali ang mga ito sa columns at beams para hindi bumagsak kapag lumindol.",
  ] },
  slabs: { d: "Design ng one-way at two-way slabs, hagdan, at isolated/combined footings (NSCP/ACI).", n: [
    "One-way kung long side / short side > 2; kung hindi, two-way action.",
    "Minimum na kapal ng one-way slab (fy = 420 MPa): simply supported L/20, one end continuous L/24, both ends continuous L/28, cantilever L/10.",
    "Shrinkage & temperature steel: 0.0018bh para sa fy = 420 MPa; spacing ≤ 5h o 450 mm.",
    "Sine-size ang footings gamit ang service loads, saka dine-design gamit ang factored loads.",
    "I-check ang punching (two-way) shear sa d/2 mula sa mukha ng column — kadalasan ito ang kumokontrol sa kapal ng footing.",
  ] },
  groundimp: { d: "Pagpapatibay ng mahinang lupa: compaction, preloading, drains, stone columns, grouting at stabilisation.", n: [
    "Karaniwang hinihingi ng specifications ang ≥ 95% relative compaction (ng modified o standard Proctor).",
    "I-compact sa optimum moisture content o bahagyang mas basa para sa pinakamagandang resulta.",
    "Pinaiikli ng PVDs ang drainage path, kaya natatapos ang consolidation sa loob ng ilang buwan imbes na ilang taon.",
    "Pinasisiksik ng stone columns ang maluwag na buhangin at pinalalabas ang pore pressure — panlaban sa liquefaction.",
    "Malaki ang pag-asa ng reclamation projects sa Manila Bay sa PVDs at surcharge.",
  ] },
  pipes: { d: "Pipes in series at parallel, Hardy Cross network analysis, pumps at water distribution systems.", n: [
    "Series: pareho ang Q sa bawat pipe; nagdaragdag ang head losses.",
    "Parallel: pareho ang head loss sa bawat pipe; nagdaragdag ang flows.",
    "Hardy Cross: manghula ng flows na sumusunod sa continuity, saka itama ang bawat loop hanggang Σh ≈ 0.",
    "Gamitin ang Hazen-Williams C ≈ 130–150 para sa bagong PVC/HDPE, ≈ 100 para sa lumang cast iron.",
    "Panatilihin ang residual pressure sa distribution lines sa Pilipinas sa mga 7–10 m (≈ 70–100 kPa) o higit pa.",
  ] },
};

// Language helpers used by the subject pages and cards
function sDesc(s) { return (getLang() === "fil" && FIL[s.id] && FIL[s.id].d) || s.desc; }
function sNotes(s) {
  const fil = getLang() === "fil" && FIL[s.id] ? FIL[s.id].n : [];
  return s.notes.map((n, i) => fil[i] || n);
}
