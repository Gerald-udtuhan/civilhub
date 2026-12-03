// CivilHub — worked examples, diagrams and Filipino text for Engineering Economics and Quantity Surveying.
// Loaded after filw.js.

(function () {
  const addW = (id, list) => { WORKED[id] = (WORKED[id] || []).concat(list); };
  const addD = (id, d) => { DIAGRAMS[id] = (DIAGRAMS[id] || []).concat([d]); };

  addW("econ", [
    { t: "Loan amortisation", p: "A ₱500,000 loan is paid in equal yearly payments for 10 years at 8%. Find the payment.",
      s: [["Capital recovery: solve P = A(P/A, i, n) for A.", f`A = P\left[\frac{i}{1 - (1+i)^{-n}}\right] = 500\,000\left[\frac{0.08}{1 - 1.08^{-10}}\right]`], ["1.08^(−10) = 0.46319.", f`A = 500\,000\left(\frac{0.08}{0.53681}\right) = 500\,000(0.14903)`]], a: "A = ₱74,515 a year" },
    { t: "SYD depreciation schedule", p: "Equipment costs ₱100,000, salvage ₱10,000, life 4 years. Find yearly SYD depreciation and book value after year 2.",
      s: [["Sum of the years' digits.", f`SYD = \frac{4(5)}{2} = 10`], ["Depreciation each year.", f`d_1 = \tfrac{4}{10}(90\,000) = 36\,000,\ d_2 = 27\,000,\ d_3 = 18\,000,\ d_4 = 9\,000`], ["Book value after year 2.", f`BV_2 = 100\,000 - 36\,000 - 27\,000`]], a: "BV₂ = ₱37,000" },
  ]);
  addW("qs", [
    { t: "Rebar take-off for a slab", p: "A 4 m × 5 m slab has 12 mm bars at 200 mm both ways (bars run the full length, no laps). Find the total weight.",
      s: [["Bars along the 5 m direction, spaced across 4 m.", f`n_1 = \frac{4}{0.2} + 1 = 21\ \text{bars} \times 5\ m = 105\ m`], ["Bars along the 4 m direction, spaced across 5 m.", f`n_2 = \frac{5}{0.2} + 1 = 26\ \text{bars} \times 4\ m = 104\ m`], ["Weight at 12²/162 = 0.889 kg/m.", f`W = (105 + 104)(0.889) = 185.8\ kg`]], a: "≈ 186 kg of 12 mm bars (≈ 20 pcs of 12 m bars), plus laps and waste" },
    { t: "DPWH cost build-up", p: "Direct cost of an item is ₱800,000. OCM is 12% and profit 10% of the direct cost, then 12% VAT. Find the total and the unit cost for 400 m².",
      s: [["OCM and profit.", f`OCM = 96\,000,\ \ \text{Profit} = 80\,000`], ["Add VAT on the subtotal.", f`(800\,000 + 96\,000 + 80\,000)(1.12) = 976\,000(1.12) = 1\,093\,120`], ["Unit cost.", f`\frac{1\,093\,120}{400} = 2\,732.80`]], a: "Total ₱1,093,120; ₱2,732.80 per m²" },
  ]);

  addD("econ", { title: "Cash-flow diagram", caption: "Time runs left to right. Arrows down are payments (P now, A each year); arrows up are receipts. Move every amount to one date before adding.",
    svg: svg(`${arrow}<line x1="30" y1="100" x2="340" y2="100"/>${[0, 1, 2, 3, 4, 5].map((k) => `<line x1="${40 + k * 56}" y1="96" x2="${40 + k * 56}" y2="104"/><text x="${36 + k * 56}" y="122">${k}</text>`).join("")}
      <line x1="40" y1="100" x2="40" y2="170" marker-end="url(#ah)" class="acc" stroke-width="2"/><text x="46" y="170">P</text>
      ${[1, 2, 3, 4, 5].map((k) => `<line x1="${40 + k * 56}" y1="100" x2="${40 + k * 56}" y2="40" marker-end="url(#ah)"/>`).join("")}<text x="150" y="30">A each year (receipts)</text><text x="300" y="140">years</text>`, 185) });
  addD("qs", { title: "How a DPWH estimate is built up", caption: "Direct cost (materials, labor, equipment) plus OCM and profit gives the subtotal; 12% VAT on top gives the total contract price.",
    svg: svg(`${[["Direct cost (materials, labor, equipment)", 120, "fillA"], ["+ OCM (overhead, contingency, misc.)", 40, ""], ["+ Profit", 34, "fillA"], ["+ 12% VAT", 30, ""]].reduce((a, [n, h, c]) => ({ y: a.y - h, s: a.s + `<rect x="30" y="${a.y - h}" width="300" height="${h}" class="${c}"/><text x="42" y="${a.y - h / 2 + 4}">${n}</text>` }), { y: 236, s: "" }).s}
      <text x="30" y="8">Total contract price</text>`, 240) });

  Object.assign(FIL_W, {
    "Loan amortisation": { t: "Amortisasyon ng utang", p: "Ang ₱500,000 na utang ay binabayaran nang pantay bawat taon sa loob ng 10 taon sa 8%. Hanapin ang bayad.", s: ["Capital recovery: i-solve ang A mula sa P = A(P/A, i, n).", "1.08^(−10) = 0.46319."], a: "A = ₱74,515 bawat taon" },
    "SYD depreciation schedule": { t: "SYD depreciation schedule", p: "Ang kagamitan ay ₱100,000, salvage ₱10,000, buhay 4 na taon. Hanapin ang SYD depreciation bawat taon at ang book value pagkatapos ng ikalawang taon.", s: ["Suma ng digits ng mga taon.", "Depreciation bawat taon.", "Book value pagkatapos ng taon 2."], a: "BV₂ = ₱37,000" },
    "Rebar take-off for a slab": { t: "Rebar take-off para sa slab", p: "Ang 4 m × 5 m na slab ay may 12 mm na bars bawat 200 mm sa dalawang direksyon (buong haba, walang lap). Hanapin ang kabuuang bigat.", s: ["Bars sa direksyong 5 m, nakahanay sa lapad na 4 m.", "Bars sa direksyong 4 m, nakahanay sa haba na 5 m.", "Bigat sa 12²/162 = 0.889 kg/m."], a: "≈ 186 kg na 12 mm bars (≈ 20 piraso ng 12 m), dagdagan ng laps at sayang" },
    "DPWH cost build-up": { t: "DPWH cost build-up", p: "Ang direct cost ng isang item ay ₱800,000. Ang OCM ay 12% at profit 10% ng direct cost, saka 12% VAT. Hanapin ang kabuuan at unit cost para sa 400 m².", s: ["OCM at profit.", "Idagdag ang VAT sa subtotal.", "Unit cost."], a: "Kabuuan ₱1,093,120; ₱2,732.80 bawat m²" },
  });
  Object.assign(FIL_D, {
    "Cash-flow diagram": { t: "Cash-flow diagram", c: "Kaliwa pakanan ang oras. Pababa ang arrow ng bayad (P ngayon, A bawat taon); pataas ang natatanggap. Ilipat muna ang lahat sa iisang petsa bago pagsamahin." },
    "How a DPWH estimate is built up": { t: "Paano binubuo ang DPWH estimate", c: "Ang direct cost (materyales, labor, equipment) dagdag ang OCM at profit ang subtotal; dagdagan ng 12% VAT para sa kabuuang contract price." },
  });
})();
