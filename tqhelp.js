// CivilHub — helper for topic quiz questions (tq*.js). Loaded after quizgen.js.
// TQ(subjectId, topic, [[question, rightAnswer, wrong1, wrong2, wrong3, explanation], ...])
// The right answer is written first; a fixed-seed shuffle spreads it over A–D.
(function () {
  let seed = 6090;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  window.TQ = (s, t, list) => {
    list.forEach(([q, right, w1, w2, w3, e]) => {
      const c = [right, w1, w2, w3];
      for (let i = 3; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
      QUIZ.push({ s, t, q, c, a: c.indexOf(right), e });
    });
  };
})();
