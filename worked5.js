// CivilHub — worked examples, diagrams and Filipino text for the Surveying, Highway and
// Transportation update (data8.js). Loaded after gradw.js (uses WORKED, DIAGRAMS, FIL_W, FIL_D, svg, arrow, f).

(function () {
  const addW = (id, list) => { WORKED[id] = (WORKED[id] || []).concat(list); };
  const addD = (id, d) => { DIAGRAMS[id] = (DIAGRAMS[id] || []).concat([d]); };

  // ---------- Surveying ----------
  addW("surveying", [
    { t: "Trigonometric leveling to a hilltop",
      p: "From station A (elevation 120.50 m, height of instrument 1.50 m) the vertical angle to a 2.00-m target at B is +8°30′. The horizontal distance AB is 850 m. Find the elevation of B, including curvature and refraction.",
      s: [["Vertical difference along the line of sight.", f`V = D\tan\alpha = 850\tan 8^\circ 30' = 127.03\ m`],
        ["Curvature and refraction (K = 0.85 km).", f`h_{cr} = 0.0675(0.85)^2 = 0.049\ m`],
        ["Elevation of B.", f`E_B = 120.50 + 1.50 + 127.03 + 0.049 - 2.00 = 247.08\ m`]],
      a: "Elevation of B ≈ 247.08 m" },
    { t: "Weighted mean of level routes",
      p: "The elevation of a new benchmark was run over three routes: 105.12 m (2 km), 105.18 m (4 km) and 105.20 m (6 km). Find its most probable elevation.",
      s: [["Weights are inversely proportional to route length.", f`w = \tfrac{1}{2} : \tfrac{1}{4} : \tfrac{1}{6} = 6 : 3 : 2`],
        ["Weighted mean.", f`\bar{E} = \frac{6(105.12) + 3(105.18) + 2(105.20)}{6 + 3 + 2} = \frac{1156.66}{11}`],
        ["Compute.", f`\bar{E} = 105.151\ m`]],
      a: "Most probable elevation ≈ 105.15 m" },
  ]);
  addD("surveying", { title: "Trigonometric leveling",
    caption: "The instrument at A reads a vertical angle α to a target at B. V = D tan α; add the height of instrument, subtract the target height, and add the curvature-and-refraction correction for long sights.",
    svg: svg(`${arrow}<line x1="20" y1="170" x2="340" y2="170"/>
      <line x1="50" y1="170" x2="50" y2="140"/><circle cx="50" cy="140" r="4" class="fillA"/>
      <line class="acc" x1="50" y1="140" x2="300" y2="55" stroke-width="2"/>
      <line x1="50" y1="140" x2="300" y2="140" stroke-dasharray="4 3"/>
      <line x1="300" y1="170" x2="300" y2="45"/><rect x="296" y="45" width="8" height="12" class="fillA"/>
      <path d="M95 140 A45 45 0 0 0 92 125" fill="none"/><text x="100" y="134">α</text>
      <line x1="315" y1="140" x2="315" y2="58" marker-end="url(#ah)"/><text x="320" y="100">V</text>
      <text x="160" y="158">D (horizontal)</text><text x="22" y="160">h.i.</text><text x="270" y="40">target</text>
      <text x="40" y="188">A</text><text x="296" y="188">B</text>`, 200) });

  // ---------- Highway ----------
  addW("transpo", [
    { t: "Minimum radius for a design speed",
      p: "A highway has a design speed of 80 kph, maximum superelevation e = 0.08 and side friction f = 0.14. Find the minimum radius of a horizontal curve.",
      s: [["Use the curve equilibrium equation.", f`R_{min} = \frac{V^2}{127(e + f)}`],
        ["Substitute.", f`R_{min} = \frac{80^2}{127(0.08 + 0.14)} = \frac{6400}{27.94}`],
        ["Compute and round up.", f`R_{min} = 229.1\ m \rightarrow \text{use } 230\ m`]],
      a: "R(min) ≈ 229 m (use 230 m)" },
    { t: "Length of a crest vertical curve",
      p: "A +3% grade meets a −2% grade at a crest. The stopping sight distance is 160 m. Find the minimum length of the vertical curve.",
      s: [["Algebraic difference of grades.", f`A = |g_1 - g_2| = |3 - (-2)| = 5\%`],
        ["Assume S < L.", f`L = \frac{A S^2}{658} = \frac{5(160)^2}{658} = 194.5\ m`],
        ["Check the assumption: S = 160 m < L = 194.5 m, so it holds.", f`L_{min} = 194.5\ m`]],
      a: "L(min) ≈ 195 m" },
  ]);
  addD("transpo", { title: "Crest vertical curve and sight distance",
    caption: "On a crest, the driver's eye (1.08 m) must see an object (0.60 m) a distance S ahead over the hump. A = |g1 − g2|; when S < L, L = AS²/658.",
    svg: svg(`<line x1="20" y1="170" x2="340" y2="170" stroke-dasharray="4 3"/>
      <line x1="30" y1="150" x2="180" y2="60" stroke-dasharray="4 3"/><line x1="180" y1="60" x2="330" y2="130" stroke-dasharray="4 3"/>
      <path class="acc" fill="none" stroke-width="2.5" d="M30 150 L90 114 Q180 60 270 102 L330 130"/>
      <circle cx="90" cy="114" r="3"/><circle cx="270" cy="102" r="3"/><text x="70" y="132">PVC</text><text x="262" y="120">PVT</text>
      <text x="172" y="52">PVI</text><text x="40" y="128">g₁ = +</text><text x="290" y="100">g₂ = −</text>
      <rect x="66" y="112" width="12" height="8" class="fillA"/><line x1="72" y1="110" x2="246" y2="98" stroke-dasharray="2 2"/>
      <rect x="246" y="96" width="6" height="8" class="fillA"/><text x="150" y="88">line of sight</text><text x="160" y="186">L (horizontal)</text>`, 200) });

  // ---------- Transportation ----------
  addW("transpo", [
    { t: "Webster signal timing",
      p: "A two-phase signal: phase 1 critical flow 600 veh/h with saturation flow 1,800 veh/h; phase 2 critical flow 450 veh/h with saturation flow 1,500 veh/h. Lost time is 4 s per phase. Find the optimum cycle and the effective green times.",
      s: [["Flow ratios.", f`y_1 = \frac{600}{1800} = 0.333, \quad y_2 = \frac{450}{1500} = 0.300, \quad Y = 0.633`],
        ["Lost time and optimum cycle.", f`L = 2(4) = 8\ s, \quad C_o = \frac{1.5(8) + 5}{1 - 0.633} = 46.4\ s \rightarrow 47\ s`],
        ["Split the effective green (47 − 8 = 39 s).", f`g_1 = \frac{0.333}{0.633}(39) = 20.5\ s, \quad g_2 = \frac{0.300}{0.633}(39) = 18.5\ s`]],
      a: "Cycle 47 s; g₁ ≈ 20.5 s, g₂ ≈ 18.5 s" },
    { t: "Toll booth queue (M/M/1)",
      p: "Vehicles arrive at a toll booth at 360 veh/h (Poisson). The booth serves one vehicle every 8 s on average (exponential). Find the average number of vehicles in the system and in the queue, and the average time in the system and in the queue.",
      s: [["Service rate and intensity.", f`\mu = \frac{3600}{8} = 450\ veh/h, \quad \rho = \frac{360}{450} = 0.80`],
        ["Vehicles in the system and in the queue.", f`\bar{n} = \frac{0.8}{0.2} = 4, \quad \bar{q} = \frac{0.8^2}{0.2} = 3.2`],
        ["Times.", f`\bar{t} = \frac{1}{450 - 360} = \frac{1}{90}\ h = 40\ s, \quad \bar{w} = \frac{360}{450(90)}\ h = 32\ s`]],
      a: "4 vehicles in system, 3.2 waiting; 40 s in system, 32 s waiting" },
  ]);

  // ---------- Filipino ----------
  Object.assign(FIL_W, {
    "Trigonometric leveling to a hilltop": { t: "Trigonometric leveling papunta sa tuktok ng burol",
      p: "Mula sa istasyon A (elevation 120.50 m, taas ng instrumento 1.50 m), ang vertical angle papunta sa 2.00-m na target sa B ay +8°30′. Ang horizontal distance AB ay 850 m. Hanapin ang elevation ng B, kasama ang curvature at refraction.",
      s: ["Vertical na pagitan sa line of sight.", "Curvature at refraction (K = 0.85 km).", "Elevation ng B."], a: "Elevation ng B ≈ 247.08 m" },
    "Weighted mean of level routes": { t: "Weighted mean ng mga level route",
      p: "Ang elevation ng bagong benchmark ay kinuha sa tatlong ruta: 105.12 m (2 km), 105.18 m (4 km) at 105.20 m (6 km). Hanapin ang pinaka-probable na elevation.",
      s: ["Ang weight ay inversely proportional sa haba ng ruta.", "Weighted mean.", "I-compute."], a: "Pinaka-probable na elevation ≈ 105.15 m" },
    "Minimum radius for a design speed": { t: "Minimum radius para sa design speed",
      p: "Ang highway ay may design speed na 80 kph, maximum superelevation e = 0.08 at side friction f = 0.14. Hanapin ang minimum radius ng horizontal curve.",
      s: ["Gamitin ang equilibrium equation ng kurba.", "I-substitute.", "I-compute at i-round up."], a: "R(min) ≈ 229 m (gamitin ang 230 m)" },
    "Length of a crest vertical curve": { t: "Haba ng crest vertical curve",
      p: "Ang +3% na grade ay sumalubong sa −2% na grade sa crest. Ang stopping sight distance ay 160 m. Hanapin ang minimum na haba ng vertical curve.",
      s: ["Algebraic difference ng grades.", "Ipagpalagay na S < L.", "Suriin: S = 160 m < L = 194.5 m, kaya tama."], a: "L(min) ≈ 195 m" },
    "Webster signal timing": { t: "Signal timing gamit ang Webster",
      p: "Two-phase na signal: phase 1 critical flow 600 veh/h, saturation flow 1,800 veh/h; phase 2 critical flow 450 veh/h, saturation flow 1,500 veh/h. Lost time 4 s bawat phase. Hanapin ang optimum cycle at effective green.",
      s: ["Flow ratios.", "Lost time at optimum cycle.", "Hatiin ang effective green (47 − 8 = 39 s)."], a: "Cycle 47 s; g₁ ≈ 20.5 s, g₂ ≈ 18.5 s" },
    "Toll booth queue (M/M/1)": { t: "Pila sa toll booth (M/M/1)",
      p: "Dumarating ang sasakyan sa toll booth nang 360 veh/h (Poisson). Isang sasakyan bawat 8 s ang naseserbisyuhan (exponential). Hanapin ang average na bilang ng sasakyan sa system at sa pila, at ang average na oras sa system at sa pila.",
      s: ["Service rate at intensity.", "Sasakyan sa system at sa pila.", "Mga oras."], a: "4 sa system, 3.2 naghihintay; 40 s sa system, 32 s naghihintay" },
  });
  Object.assign(FIL_D, {
    "Trigonometric leveling": { t: "Trigonometric leveling",
      c: "Ang instrumento sa A ay bumabasa ng vertical angle α papunta sa target sa B. V = D tan α; idagdag ang taas ng instrumento, ibawas ang taas ng target, at idagdag ang curvature-and-refraction correction sa mahahabang sight." },
    "Crest vertical curve and sight distance": { t: "Crest vertical curve at sight distance",
      c: "Sa crest, dapat makita ng mata ng driver (1.08 m) ang bagay (0.60 m) na S ang layo sa ibabaw ng umbok. A = |g1 − g2|; kapag S < L, L = AS²/658." },
  });
  addD("transpo", { title: "Fundamental diagram of traffic flow",
    caption: "Flow q = k·v. Under Greenshields, flow rises with density k to the capacity q_max at k_j/2 (speed v_f/2), then falls to zero at jam density k_j.",
    svg: svg(`${arrow}<line x1="40" y1="170" x2="340" y2="170" marker-end="url(#ah)"/><line x1="40" y1="170" x2="40" y2="20" marker-end="url(#ah)"/>
      <path class="acc" fill="none" stroke-width="2.5" d="M40 170 Q180 -50 320 170"/>
      <line x1="180" y1="60" x2="180" y2="170" stroke-dasharray="4 3"/><line x1="40" y1="60" x2="180" y2="60" stroke-dasharray="4 3"/>
      <circle cx="180" cy="60" r="4" class="fillA"/><text x="186" y="54">capacity q_max</text>
      <text x="150" y="188">k_j / 2</text><text x="306" y="188">k_j</text><text x="300" y="164">jam</text>
      <text x="8" y="64">q_max</text><text x="330" y="164">k</text><text x="46" y="28">q</text>
      <text x="80" y="120">uncongested</text><text x="236" y="120">congested</text>`, 200) });
  FIL_D["Fundamental diagram of traffic flow"] = { t: "Fundamental diagram ng traffic flow",
    c: "Flow q = k·v. Sa Greenshields, tumataas ang flow habang dumarami ang density k hanggang capacity q_max sa k_j/2 (speed v_f/2), tapos bumababa hanggang zero sa jam density k_j." };

  if (window.splitHighwayLate) splitHighwayLate();
})();
