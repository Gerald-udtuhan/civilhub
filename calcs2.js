// CivilHub — more CE calculators: consolidation settlement, rational method, rebar weight & count,
// CHB wall estimate, traverse closure, steel tension member, principal stresses, section properties.
// Loaded after notes.js (uses CALCS, rows, fmt, rad from app.js).

CALCS.push(
  {
    title: "Consolidation Settlement (clay layer)", desc: "Primary settlement of a normally or over-consolidated clay layer.",
    inputs: [{ id: "H", label: "Clay layer thickness H (m)", v: 4 }, { id: "e0", label: "Initial void ratio e₀", v: 0.9 },
      { id: "Cc", label: "Compression index Cc", v: 0.3 }, { id: "Cs", label: "Swelling index Cs", v: 0.05 },
      { id: "s0", label: "σ′₀ at mid-layer (kPa)", v: 80 }, { id: "ds", label: "Stress increase Δσ (kPa)", v: 60 }, { id: "sc", label: "Preconsolidation σ′c (kPa)", v: 80 }],
    run({ H, e0, Cc, Cs, s0, ds, sc }) {
      const s1 = s0 + ds, k = (H * 1000) / (1 + e0);
      let S, kind;
      if (sc <= s0) { S = k * Cc * Math.log10(s1 / s0); kind = "Normally consolidated"; }
      else if (s1 <= sc) { S = k * Cs * Math.log10(s1 / s0); kind = "Over-consolidated (σ′₀ + Δσ ≤ σ′c)"; }
      else { S = k * (Cs * Math.log10(sc / s0) + Cc * Math.log10(s1 / sc)); kind = "Over-consolidated (passes σ′c)"; }
      return rows([["Case", kind], ["Final stress σ′₀ + Δσ", fmt(s1) + " kPa"], ["OCR", fmt(sc / s0, 2)], ["Primary settlement", fmt(S, 1) + " mm", "ok"]])
        + `<p class="meta">Uses Δσ at the middle of the layer. Split thick layers into sub-layers for better accuracy.</p>`;
    },
  },
  {
    title: "Rational Method — Peak Runoff", desc: "Peak discharge for small catchments and drain sizing.",
    inputs: [{ id: "C", label: "Runoff coefficient C", v: 0.7 }, { id: "i", label: "Rainfall intensity i (mm/h)", v: 120 }, { id: "A", label: "Catchment area A (hectares)", v: 5 }],
    run({ C, i, A }) {
      const Q = (C * i * A) / 360;
      return rows([["Peak discharge Q", fmt(Q, 3) + " m³/s", "ok"], ["In litres per second", fmt(Q * 1000, 0) + " L/s"]])
        + `<p class="meta">Q = CiA/360 with A in hectares. Use i for a duration equal to the time of concentration (from PAGASA IDF curves). Best for areas up to about 80 ha.</p>`;
    },
  },
  {
    title: "Rebar Weight & Number of Bars", desc: "Weight per metre, total weight and commercial bars to buy.",
    inputs: [{ id: "d", label: "Bar diameter (mm)", options: [["10", "10 mm"], ["12", "12 mm"], ["16", "16 mm"], ["20", "20 mm"], ["25", "25 mm"], ["28", "28 mm"], ["32", "32 mm"]] },
      { id: "L", label: "Total required length (m)", v: 250 }, { id: "c", label: "Commercial length (m)", options: [["6", "6 m"], ["7.5", "7.5 m"], ["9", "9 m"], ["12", "12 m"]] },
      { id: "w", label: "Waste & laps allowance (%)", v: 5 }],
    run({ d, L, c, w }) {
      const kgm = (d * d) / 162, Lt = L * (1 + w / 100), n = Math.ceil(Lt / c);
      return rows([["Unit weight (d²/162)", fmt(kgm, 3) + " kg/m"], ["Length with allowance", fmt(Lt, 1) + " m"],
        ["Bars to buy", `${n} pcs × ${c} m`, "ok"], ["Total weight", fmt(n * c * kgm, 1) + " kg"]]);
    },
  },
  {
    title: "CHB Wall Estimate", desc: "Concrete hollow blocks, mortar and plaster for a wall (Fajardo factors).",
    inputs: [{ id: "A", label: "Net wall area (m², openings removed)", v: 30 },
      { id: "t", label: "Block size", options: [["4", '4" (100 mm)'], ["6", '6" (150 mm)']] },
      { id: "faces", label: "Plastered faces", options: [["2", "Both faces"], ["1", "One face"], ["0", "None"]] }],
    run({ A, t, faces }) {
      const blocks = Math.ceil(A * 12.5 * 1.05);
      const mortar = { 4: [0.522, 0.0435], 6: [1.018, 0.0844] }[t];       // class B per m² of wall: cement bags, sand m³
      const plasterBags = 0.192 * A * faces, plasterSand = 0.016 * A * faces; // class B, 16 mm plaster per m² per face
      return rows([["CHB (12.5 /m² + 5% breakage)", blocks + " pcs", "ok"],
        ["Mortar cement (Class B)", fmt(mortar[0] * A, 1) + " bags"], ["Mortar sand", fmt(mortar[1] * A, 2) + " m³"],
        ["Plaster cement", fmt(plasterBags, 1) + " bags"], ["Plaster sand", fmt(plasterSand, 2) + " m³"],
        ["Total cement (40 kg)", Math.ceil(mortar[0] * A + plasterBags) + " bags", "ok"]])
        + `<p class="meta">Factors from Fajardo, Simplified Construction Estimate (Class B mix, 40 kg bags). Add filling of cells for walls with vertical bars.</p>`;
    },
  },
  {
    title: "Traverse Closure (Latitudes & Departures)", desc: "Enter each course as length and azimuth from north; get the error of closure.",
    inputs: [{ id: "data", label: "Courses: length,azimuth° per line (e.g. 100,45)", v: "100,0\n150,90\n100.02,180\n149.97,270", text: true }],
    run({ data }) {
      const legs = String(data).split(/\n|;/).map((s) => s.split(",").map(Number)).filter((p) => p.length === 2 && p.every(Number.isFinite));
      if (legs.length < 3) return rows([["Input", "Enter at least 3 courses as length,azimuth", "warn"]]);
      let lat = 0, dep = 0, per = 0;
      legs.forEach(([L, az]) => { lat += L * Math.cos(rad(az)); dep += L * Math.sin(rad(az)); per += L; });
      const clean = (v) => (Math.abs(v) < 5e-4 ? 0 : v); // hide floating-point noise
      lat = clean(lat); dep = clean(dep);
      const e = Math.hypot(lat, dep), rec = e ? per / e : Infinity;
      return rows([["Courses", legs.length], ["ΣLatitude", fmt(lat, 3) + " m"], ["ΣDeparture", fmt(dep, 3) + " m"], ["Perimeter", fmt(per, 2) + " m"],
        ["Linear error of closure", fmt(e, 3) + " m"], ["Relative precision", e ? `1 : ${fmt(rec, 0)}` : "perfect", rec >= 5000 ? "ok" : "warn"]])
        + `<p class="meta">Azimuth measured clockwise from north. Ordinary land surveys usually need 1:5000 or better; adjust with the compass rule.</p>`;
    },
  },
  {
    title: "Steel Tension Member (LRFD)", desc: "Yielding of the gross section and rupture of the net section (NSCP 2015 / AISC 360).",
    inputs: [{ id: "Ag", label: "Gross area Ag (mm²)", v: 2000 }, { id: "An", label: "Net area An (mm²)", v: 1700 }, { id: "U", label: "Shear lag factor U", v: 0.85 },
      { id: "Fy", label: "Fy (MPa)", v: 248 }, { id: "Fu", label: "Fu (MPa)", v: 400 }, { id: "Pu", label: "Factored load Pu (kN)", v: 350 }],
    run({ Ag, An, U, Fy, Fu, Pu }) {
      const y = (0.9 * Fy * Ag) / 1000, r = (0.75 * Fu * U * An) / 1000, cap = Math.min(y, r);
      return rows([["Yielding φPn = 0.90FyAg", fmt(y) + " kN"], ["Rupture φPn = 0.75FuAe", fmt(r) + " kN"],
        ["Governs", y <= r ? "Yielding" : "Rupture"], ["Design strength", fmt(cap) + " kN"], ["Pu ≤ φPn?", Pu <= cap ? "Yes — OK" : "No — increase section", Pu <= cap ? "ok" : "warn"]])
        + `<p class="meta">Also check block shear at the connection and slenderness L/r ≤ 300.</p>`;
    },
  },
  {
    title: "Principal Stresses (Mohr's Circle)", desc: "Principal stresses, maximum shear and the principal plane angle for plane stress.",
    inputs: [{ id: "sx", label: "σx (MPa, tension +)", v: 80 }, { id: "sy", label: "σy (MPa)", v: -40 }, { id: "txy", label: "τxy (MPa)", v: 30 }],
    run({ sx, sy, txy }) {
      const c = (sx + sy) / 2, R = Math.hypot((sx - sy) / 2, txy), th = (0.5 * Math.atan2(2 * txy, sx - sy) * 180) / Math.PI;
      return rows([["Centre (σx + σy)/2", fmt(c) + " MPa"], ["Radius R", fmt(R) + " MPa"], ["σ₁", fmt(c + R) + " MPa", "ok"], ["σ₂", fmt(c - R) + " MPa", "ok"],
        ["τmax (in-plane)", fmt(R) + " MPa"], ["Principal angle θp", fmt(th, 2) + "°"]]);
    },
  },
  {
    title: "Section Properties (rectangle / circle)", desc: "Area, moment of inertia, section modulus, plastic modulus and radius of gyration.",
    inputs: [{ id: "shape", label: "Shape", options: [["rect", "Rectangle b × h"], ["circ", "Solid circle (diameter = b)"]] },
      { id: "b", label: "b (mm)", v: 300 }, { id: "h", label: "h (mm, rectangle only)", v: 500 }],
    run({ shape, b, h }) {
      let A, I, S, Z;
      if (shape === "rect") { A = b * h; I = (b * h ** 3) / 12; S = (b * h * h) / 6; Z = (b * h * h) / 4; }
      else { A = (Math.PI * b * b) / 4; I = (Math.PI * b ** 4) / 64; S = (Math.PI * b ** 3) / 32; Z = b ** 3 / 6; }
      return rows([["Area A", fmt(A, 0) + " mm²"], ["I (about centroid)", fmt(I / 1e6, 2) + " × 10⁶ mm⁴"], ["Elastic modulus S", fmt(S / 1e3, 1) + " × 10³ mm³"],
        ["Plastic modulus Z", fmt(Z / 1e3, 1) + " × 10³ mm³"], ["Shape factor Z/S", fmt(Z / S, 3)], ["Radius of gyration r", fmt(Math.sqrt(I / A), 1) + " mm"]]);
    },
  },
);

// ---- Surveying / Highway / Transportation update ----
CALCS.push(
  {
    title: "Trigonometric Leveling", desc: "Elevation of a far point from a vertical angle, with curvature and refraction.",
    inputs: [{ id: "EA", label: "Elevation of instrument station A (m)", v: 120.5 }, { id: "hi", label: "Height of instrument (m)", v: 1.5 },
      { id: "D", label: "Horizontal distance AB (m)", v: 850 }, { id: "a", label: "Vertical angle α (degrees, + up)", v: 8.5 }, { id: "ht", label: "Target / rod height at B (m)", v: 2 }],
    run({ EA, hi, D, a, ht }) {
      const V = D * Math.tan(rad(a)), hcr = 0.0675 * (D / 1000) ** 2, EB = EA + hi + V + hcr - ht;
      return rows([["V = D tan α", fmt(V, 3) + " m"], ["Curvature & refraction 0.0675K²", fmt(hcr, 4) + " m"], ["Elevation of B", fmt(EB, 3) + " m", "ok"]]);
    },
  },
  {
    title: "Vertical Curve Length (crest / sag)", desc: "Minimum length from sight distance (AASHTO metric).",
    inputs: [{ id: "type", label: "Curve type", options: [["crest", "Crest (SSD)"], ["sag", "Sag (headlight)"]] },
      { id: "g1", label: "Grade in g₁ (%)", v: 3 }, { id: "g2", label: "Grade out g₂ (%)", v: -2 }, { id: "S", label: "Sight distance S (m)", v: 160 },
      { id: "V", label: "Design speed V (kph, for sag comfort)", v: 80 }],
    run({ type, g1, g2, S, V }) {
      const A = Math.abs(g1 - g2);
      if (!A) return rows([["Grades", "g₁ = g₂ — no vertical curve needed", "warn"]]);
      let L1, L2, note;
      if (type === "crest") { L1 = (A * S * S) / 658; L2 = 2 * S - 658 / A; note = "Crest: eye 1.08 m, object 0.60 m."; }
      else { L1 = (A * S * S) / (120 + 3.5 * S); L2 = 2 * S - (120 + 3.5 * S) / A; note = "Sag: headlight 0.60 m, 1° upward beam."; }
      const L = L1 >= S ? L1 : Math.max(L2, 0), use = L1 >= S ? "S < L" : "S > L";
      const out = [["A = |g₁ − g₂|", fmt(A, 2) + " %"], ["Case that holds", use], ["Minimum length L", fmt(L, 1) + " m", "ok"], ["K = L/A", fmt(L / A, 1) + " m per %"]];
      if (type === "sag") out.push(["Comfort minimum AV²/395", fmt((A * V * V) / 395, 1) + " m"]);
      return rows(out) + `<p class="meta">${note} Use the larger of the sight-distance and comfort lengths, rounded up.</p>`;
    },
  },
  {
    title: "Webster Signal Timing", desc: "Optimum cycle and effective green from critical flows (one line per phase: flow,saturation flow).",
    inputs: [{ id: "data", label: "Phases: q,s per line (veh/h)", v: "600,1800\n450,1500", text: true }, { id: "l", label: "Lost time per phase (s)", v: 4 }, { id: "R", label: "All-red time per cycle (s)", v: 0 }],
    run({ data, l, R }) {
      const ph = String(data).split(/\n|;/).map((s) => s.split(",").map(Number)).filter((p) => p.length === 2 && p.every((x) => Number.isFinite(x) && x > 0));
      if (ph.length < 2) return rows([["Input", "Enter at least 2 phases as flow,saturation", "warn"]]);
      const y = ph.map(([q, s]) => q / s), Y = y.reduce((a, b) => a + b, 0), L = ph.length * l + R;
      if (Y >= 1) return rows([["Y = Σy", fmt(Y, 3)], ["Result", "Y ≥ 1 — demand is more than capacity; add lanes or phases", "warn"]]);
      const Co = (1.5 * L + 5) / (1 - Y), C = Math.ceil(Co), G = C - L;
      return rows([["Y = Σ(q/s)", fmt(Y, 3)], ["Total lost time L", fmt(L, 1) + " s"], ["Optimum cycle Cₒ", fmt(Co, 1) + " s"], ["Use cycle", C + " s", "ok"],
        ...y.map((yi, i) => [`Effective green, phase ${i + 1}`, fmt((yi / Y) * G, 1) + " s"])]);
    },
  },
  {
    title: "Queue at a Toll Booth (M/M/1)", desc: "Single server, random arrivals and service.",
    inputs: [{ id: "lam", label: "Arrival rate λ (veh/h)", v: 360 }, { id: "mu", label: "Service rate μ (veh/h)", v: 450 }],
    run({ lam, mu }) {
      if (lam >= mu) return rows([["ρ = λ/μ", fmt(lam / mu, 3)], ["Result", "λ ≥ μ — the queue grows without limit", "warn"]]);
      const r = lam / mu;
      return rows([["Traffic intensity ρ", fmt(r, 3)], ["Vehicles in system ρ/(1−ρ)", fmt(r / (1 - r), 2), "ok"], ["Vehicles waiting ρ²/(1−ρ)", fmt((r * r) / (1 - r), 2)],
        ["Time in system 1/(μ−λ)", fmt(3600 / (mu - lam), 1) + " s"], ["Waiting time λ/[μ(μ−λ)]", fmt((3600 * lam) / (mu * (mu - lam)), 1) + " s", "ok"], ["Probability of no vehicle", fmt(1 - r, 3)]]);
    },
  },
);