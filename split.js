// CivilHub — splits the old "Transportation & Highway Engineering" subject (id "transpo") into two
// subjects: "Highway Engineering" (id "highway") and "Transportation Engineering" (id "transpo").
// Loaded after tq17.js and before calc.js/app.js, so every list built from SUBJECTS and QUIZ sees both.
// splitHighwayLate() moves worked examples and diagrams; worked5.js calls it after the last worked file.

(function () {
  const HW_TOPICS = new Set([
    "Horizontal curves", "Vertical curves", "Superelevation", "Sight distance", "Flexible pavement design", "Rigid pavement design",
    "Highway capacity & level of service", "Road safety audit", "Design speed, design vehicle & cross-section elements",
    "Passing sight distance", "Sight distance on horizontal curves", "Sag curves (headlight & comfort criteria)",
    "Curve widening & transition curves", "Highway route location & alignment", "Earthwork shrinkage, swell & road quantities",
  ]);
  // Highway-side formulas, notes and untagged quiz questions are picked by keyword; the rest stay in Transportation.
  const HW_WORDS = /curv|superelevation|sight distance|radius|tangent|ordinate|high\/low point|widening|shrinkage|swell|earthwork|camber|cross-section|crest|sag|pavement|passing|20-m arc/i;

  const tr = SUBJECTS.find((s) => s.id === "transpo");
  if (!tr || SUBJECTS.some((s) => s.id === "highway")) return;
  const oldFormulas = tr.formulas.slice();
  const hasFil = typeof FIL !== "undefined";
  const fil = (hasFil && FIL.transpo) || { d: "", n: [] };

  const hw = {
    id: "highway", group: "transpo", name: "Highway Engineering", icon: "⛕", color: "#d946ef",
    desc: "Geometric design of roads: horizontal and vertical curves, superelevation, sight distance, cross-sections and pavements.",
    topics: tr.topics.filter((tp) => HW_TOPICS.has(tp)),
    notes: [], formulas: oldFormulas.filter((fm) => HW_WORDS.test(fm.name)),
  };
  const hwFil = { d: "Geometric design ng kalsada: horizontal at vertical curves, superelevation, sight distance, cross-section at pavement.", n: [] };
  const trNotes = [], trFil = [];
  tr.notes.forEach((n, i) => {
    if (HW_WORDS.test(n)) { hw.notes.push(n); hwFil.n.push(fil.n[i] || ""); }
    else { trNotes.push(n); trFil.push(fil.n[i] || ""); }
  });

  tr.name = "Transportation Engineering";
  tr.icon = "🚌"; tr.color = "#0ea5e9";
  tr.desc = "Traffic flow, traffic studies, signals and intersections, queuing, parking, public transit and pedestrians.";
  tr.topics = tr.topics.filter((tp) => !HW_TOPICS.has(tp));
  tr.formulas = oldFormulas.filter((fm) => !HW_WORDS.test(fm.name));
  tr.notes = trNotes;
  if (hasFil) {
    FIL.transpo = { d: "Traffic flow, traffic studies, signals at intersections, queuing, parking, public transit at pedestrians.", n: trFil };
    FIL.highway = hwFil;
  }
  SUBJECTS.splice(SUBJECTS.indexOf(tr), 0, hw);

  const grp = GROUPS.find((g) => g.id === "transpo");
  if (grp) grp.name = "Highway & Transportation Engineering";
  // Licensure exam outlines: wherever Transportation is listed, list Highway too.
  (typeof EXAMS !== "undefined" ? EXAMS : []).forEach((ex) => (ex.parts || ex.sections || []).forEach((p) => {
    if (Array.isArray(p.subjects) && p.subjects.includes("transpo") && !p.subjects.includes("highway")) p.subjects.splice(p.subjects.indexOf("transpo"), 0, "highway");
  }));

  if (typeof BOOKS !== "undefined") BOOKS.push(
    { subject: "highway", title: "A Policy on Geometric Design of Highways and Streets (Green Book)", author: "AASHTO", note: "Geometric design standard" },
    { subject: "highway", title: "Traffic and Highway Engineering", author: "Garber & Hoel", note: "Standard textbook" });

  QUIZ.forEach((q) => {
    if (q.s !== "transpo") return;
    if (q.t ? HW_TOPICS.has(q.t) : HW_WORDS.test(q.q)) q.s = "highway";
  });

  // ---------- one-time move of this device's saved progress ----------
  try {
    const KEY = "civilhub:hwsplit";
    if (!localStorage.getItem(KEY)) {
      const get = (k) => { try { return JSON.parse(localStorage.getItem("civilhub:" + k)); } catch { return null; } };
      const put = (k, v) => localStorage.setItem("civilhub:" + k, JSON.stringify(v));
      ["done", "tgrade"].forEach((k) => {
        const o = get(k); if (!o || typeof o !== "object") return;
        Object.keys(o).forEach((key) => { const [s, tp] = key.split("|"); if (s === "transpo" && HW_TOPICS.has(tp)) { o["highway|" + tp] = o[key]; delete o[key]; } });
        put(k, o);
      });
      // Formula keys are "<subject>-<index>"; the indexes changed, so map old to new.
      const map = {};
      oldFormulas.forEach((fm, i) => {
        const inHw = hw.formulas.indexOf(fm);
        map["transpo-" + i] = inHw >= 0 ? "highway-" + inHw : "transpo-" + tr.formulas.indexOf(fm);
      });
      const remap = (o, prefix) => {
        const out = {};
        Object.keys(o).forEach((key) => {
          const bare = key.startsWith(prefix) ? key.slice(prefix.length) : null;
          out[bare !== null && map[bare] ? prefix + map[bare] : key] = o[key];
        });
        return out;
      };
      const stars = get("stars"); if (stars && typeof stars === "object") put("stars", remap(stars, ""));
      const cards = get("cards"); if (cards && typeof cards === "object") put("cards", remap(cards, "f:"));
      localStorage.setItem(KEY, "1");
    }
  } catch { /* storage unavailable */ }

  window.splitHighwayLate = () => {
    const isHw = (title) => HW_WORDS.test(title) || /radius|stopping/i.test(title);
    [[typeof WORKED !== "undefined" ? WORKED : null, "t"], [typeof DIAGRAMS !== "undefined" ? DIAGRAMS : null, "title"]].forEach(([obj, field]) => {
      if (!obj || !obj.transpo) return;
      obj.highway = (obj.highway || []).concat(obj.transpo.filter((x) => isHw(x[field])));
      obj.transpo = obj.transpo.filter((x) => !isHw(x[field]));
    });
  };
})();
