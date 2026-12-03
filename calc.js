// CivilHub — Scientific calculator + solution paper + on-screen keyboard.
// Loaded before app.js; uses app.js globals ($, $$, esc, store) only at runtime.

/* Language: English is the main language; Filipino is optional. t(english, filipino) */
const getLang = () => { try { return JSON.parse(localStorage.getItem("civilhub:lang")) || "en"; } catch { return "en"; } };
const t = (en, fil) => (getLang() === "fil" && fil ? fil : en);

/* ======================= CALCULATOR ENGINE ======================= */
const CALC = { tokens: [], result: "0", ans: 0, shift: false, deg: true, justEvaluated: false, lastLine: "" };

// Multi-character tokens expand into simple lexemes for the parser.
const EXPAND = { "×10^": ["×", "10", "^"], "e^(": ["e", "^", "("], "10^(": ["10", "^", "("] };
const FUNCS = ["sin(", "cos(", "tan(", "sin⁻¹(", "cos⁻¹(", "tan⁻¹(", "ln(", "log(", "√("];

function lex(tokens) {
  const out = [];
  let num = "";
  const flush = () => { if (num) { out.push({ t: "num", v: parseFloat(num) }); num = ""; } };
  for (const raw of tokens) {
    for (const tk of EXPAND[raw] || [raw]) {
      if (/^[0-9.]$/.test(tk)) { num += tk; continue; }
      if (/^\d+$/.test(tk)) { flush(); out.push({ t: "num", v: +tk }); continue; }
      flush();
      if (FUNCS.includes(tk)) out.push({ t: "fn", v: tk.slice(0, -1) });
      else if (tk === "π") out.push({ t: "num", v: Math.PI });
      else if (tk === "e") out.push({ t: "num", v: Math.E });
      else if (tk === "Ans") out.push({ t: "num", v: CALC.ans });
      else if (tk === "(") out.push({ t: "lp" });
      else if (tk === ")") out.push({ t: "rp" });
      else if (["²", "!", "%"].includes(tk)) out.push({ t: "post", v: tk });
      else out.push({ t: "op", v: tk });
    }
  }
  flush();
  return out;
}

function evaluate(tokens) {
  const L = lex(tokens);
  let i = 0;
  const peek = () => L[i];
  const toRad = (x) => (CALC.deg ? (x * Math.PI) / 180 : x);
  const fromRad = (x) => (CALC.deg ? (x * 180) / Math.PI : x);
  const fact = (n) => { if (n < 0 || !Number.isInteger(n) || n > 170) throw "Math ERROR"; let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
  const fn = {
    sin: (x) => Math.sin(toRad(x)), cos: (x) => Math.cos(toRad(x)), tan: (x) => Math.tan(toRad(x)),
    "sin⁻¹": (x) => fromRad(Math.asin(x)), "cos⁻¹": (x) => fromRad(Math.acos(x)), "tan⁻¹": (x) => fromRad(Math.atan(x)),
    ln: Math.log, log: Math.log10, "√": Math.sqrt,
  };
  const startsValue = (tk) => tk && (tk.t === "num" || tk.t === "fn" || tk.t === "lp");

  function expr() {
    let v = term();
    while (peek() && peek().t === "op" && (peek().v === "+" || peek().v === "−")) {
      const op = L[i++].v; const r = term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  function term() {
    let v = unary();
    for (;;) {
      const tk = peek();
      if (tk && tk.t === "op" && (tk.v === "×" || tk.v === "÷")) {
        i++; const r = unary();
        if (tk.v === "÷" && r === 0) throw "Math ERROR";
        v = tk.v === "×" ? v * r : v / r;
      } else if (startsValue(tk)) v *= unary(); // implicit multiplication: 2π, 3(4), 2sin(30)
      else return v;
    }
  }
  function unary() {
    const tk = peek();
    if (tk && tk.t === "op" && (tk.v === "−" || tk.v === "+")) { i++; const v = unary(); return tk.v === "−" ? -v : v; }
    return power();
  }
  function power() {
    const base = postfix();
    if (peek() && peek().t === "op" && peek().v === "^") { i++; return Math.pow(base, unary()); }
    return base;
  }
  function postfix() {
    let v = primary();
    while (peek() && peek().t === "post") {
      const p = L[i++].v;
      v = p === "²" ? v * v : p === "!" ? fact(v) : v / 100;
    }
    return v;
  }
  function primary() {
    const tk = L[i++];
    if (!tk) throw "Syntax ERROR";
    if (tk.t === "num") return tk.v;
    if (tk.t === "lp" || tk.t === "fn") {
      const v = expr();
      if (peek() && peek().t === "rp") i++; // closing paren optional at the end, like a real calculator
      return tk.t === "fn" ? fn[tk.v](v) : v;
    }
    throw "Syntax ERROR";
  }

  if (!L.length) return 0;
  const v = expr();
  if (i < L.length) throw "Syntax ERROR";
  if (!Number.isFinite(v)) throw "Math ERROR";
  return v;
}

function formatNum(v) {
  if (Math.abs(v) < 1e-12) return "0";
  const a = Math.abs(v);
  if (a >= 1e10 || a < 1e-6) {
    const [m, ex] = v.toExponential(6).split("e");
    return `${parseFloat(m)}×10^${parseInt(ex, 10)}`;
  }
  return String(parseFloat(v.toPrecision(10)));
}

function calcPress(key) {
  const c = CALC;
  if (key === "SHIFT") { c.shift = !c.shift; return drawCalc(); }
  if (key === "MODE") { c.deg = !c.deg; c.shift = false; return drawCalc(); }
  if (key === "AC") { c.tokens = []; c.result = "0"; c.justEvaluated = false; c.shift = false; return drawCalc(); }
  if (key === "DEL") { if (c.justEvaluated) c.justEvaluated = false; else c.tokens.pop(); return drawCalc(); }
  if (key === "=") {
    try {
      const v = evaluate(c.tokens);
      c.ans = v; c.result = formatNum(v);
      const ex = c.tokens.join("") || "0";
      const open = (ex.match(/\(/g) || []).length - (ex.match(/\)/g) || []).length;
      c.lastLine = `${ex}${")".repeat(Math.max(0, open))} = ${c.result}`;
    } catch (err) { c.result = typeof err === "string" ? err : "Syntax ERROR"; }
    c.justEvaluated = true; c.shift = false;
    return drawCalc();
  }
  // SHIFT alternates
  const shifted = { "sin(": "sin⁻¹(", "cos(": "cos⁻¹(", "tan(": "tan⁻¹(", "ln(": "e^(", "log(": "10^(", "²": "^" };
  const tk = c.shift && shifted[key] ? shifted[key] : key;
  c.shift = false;
  {
    // After "=", an operator continues from Ans; a number starts fresh.
    if (c.justEvaluated) {
      if (["+", "−", "×", "÷", "^", "²", "!", "%"].includes(tk)) c.tokens = ["Ans"];
      else c.tokens = [];
    }
    c.tokens.push(tk);
  }
  c.justEvaluated = false;
  drawCalc();
}

function drawCalc() {
  const exprEl = $("#lcdExpr"); if (!exprEl) return;
  exprEl.textContent = CALC.tokens.join("") || "";
  exprEl.scrollLeft = exprEl.scrollWidth;
  $("#lcdRes").textContent = CALC.justEvaluated ? CALC.result : (CALC.tokens.length ? "" : "0");
  $("#indShift").classList.toggle("on", CALC.shift);
  $("#indMode").textContent = CALC.deg ? "D" : "R";
  $(".calc-body").classList.toggle("shift-on", CALC.shift);
}

// key: [main label, shift label, value, style]
const CALC_KEYS = [
  [["SHIFT", "", "SHIFT", "k-shift"], ["DRG", "", "MODE", "k-fn"], ["x²", "xʸ", "²", "k-fn"], ["√", "", "√(", "k-fn"], ["xʸ", "", "^", "k-fn"]],
  [["sin", "sin⁻¹", "sin(", "k-fn"], ["cos", "cos⁻¹", "cos(", "k-fn"], ["tan", "tan⁻¹", "tan(", "k-fn"], ["ln", "eˣ", "ln(", "k-fn"], ["log", "10ˣ", "log(", "k-fn"]],
  [["(", "", "(", "k-fn"], [")", "", ")", "k-fn"], ["π", "", "π", "k-fn"], ["e", "", "e", "k-fn"], ["x!", "", "!", "k-fn"]],
  [["7", "", "7"], ["8", "", "8"], ["9", "", "9"], ["DEL", "", "DEL", "k-del"], ["AC", "", "AC", "k-del"]],
  [["4", "", "4"], ["5", "", "5"], ["6", "", "6"], ["×", "", "×"], ["÷", "", "÷"]],
  [["1", "", "1"], ["2", "", "2"], ["3", "", "3"], ["+", "", "+"], ["−", "", "−"]],
  [["0", "", "0"], [".", "", "."], ["×10ˣ", "", "×10^"], ["Ans", "%", "Ans"], ["=", "", "=", "k-eq"]],
];

function calcHTML() {
  return `
  <div class="calc-body">
    <div class="calc-top">
      <div class="calc-brand"><b>CivilCalc</b> <span>CE-100 SCIENTIFIC</span></div>
      <div class="solar"><i></i><i></i><i></i><i></i></div>
    </div>
    <div class="lcd">
      <div class="lcd-ind"><span id="indShift">S</span><span id="indMode">D</span><span class="math-ind">Math▲</span></div>
      <div class="lcd-expr" id="lcdExpr"></div>
      <div class="lcd-res" id="lcdRes">0</div>
    </div>
    <div class="calc-keys">
      ${CALC_KEYS.map((row, r) => `<div class="krow ${r < 3 ? "small" : ""}">${row.map(([lab, sh, val, cls = "k-num"]) =>
        `<div class="kwrap"><span class="kshift">${sh}</span><button class="ckey ${cls}" data-ck="${esc(val)}" data-shift-val="${val === "Ans" ? "%" : ""}">${lab}</button></div>`).join("")}</div>`).join("")}
    </div>
  </div>`;
}

/* ======================= PAPER ======================= */
const PAPER = { mode: "text", ink: "#1e3a8a", blocks: [], active: -1, kbShift: false, drawing: false };
const LINE = 34;      // ruled-line spacing (px)
const PHONE = () => window.matchMedia("(max-width: 860px)").matches;
const marginX = () => (PHONE() ? 40 : 72); // left red margin (px) — narrower on phones

const jitter = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

function charHTML(ch, i, animate) {
  if (ch === "\n") return "<br>";
  if (ch === " ") return `<span class="ch sp${animate ? " write" : ""}"> </span>`;
  const rot = (jitter(i, 1) - 0.5) * 1.6, dy = (jitter(i, 2) - 0.5) * 0.8; // slight wobble, still readable
  return `<span class="ch${animate ? " write" : ""}" style="transform:translateY(${dy.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)">${esc(ch)}</span>`;
}

function blockEl(idx) { return $(`.tblock[data-b="${idx}"]`); }

function renderBlocks() {
  const layer = $("#textLayer"); if (!layer) return;
  layer.innerHTML = PAPER.blocks.map((b, idx) =>
    `<div class="tblock${idx === PAPER.active ? " active" : ""}" data-b="${idx}" style="left:${b.x}px;top:${b.y}px;color:${b.color}">${[...b.text].map((c, i) => charHTML(c, i, false)).join("")}${idx === PAPER.active ? caretHTML() : ""}</div>`).join("");
}
const caretHTML = () => `<span class="pen-caret">✒</span>`;

function savePaper() { store.set("paper", { blocks: PAPER.blocks }); markDirty(true); }

/* ----- Saved pages (history) ----- */
const getPages = () => store.get("pages", []);
const setPages = (p) => { try { store.set("pages", p); return true; } catch { alert(t("Browser storage is full. Delete some old notes.", "Puno na ang storage ng browser. Mag-delete ng ilang lumang notes.")); return false; } };
const fmtDate = (t) => new Date(t).toLocaleString(undefined, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
const pagePreview = (p) => (p.blocks.map((b) => b.text).join(" ").replace(/\s+/g, " ").trim() || "(drawing only)").slice(0, 90);

function markDirty(on) {
  PAPER.dirty = on;
  const el = $("#pageState"); if (!el) return;
  el.textContent = on ? t("● Unsaved changes", "● Hindi pa naka-save") : t("✔ Saved", "✔ Naka-save");
  el.className = "page-state " + (on ? "unsaved" : "saved");
}

function updatePageLabel() {
  const el = $("#pageTitle"); if (!el) return;
  const p = getPages().find((x) => x.id === store.get("paperPageId", null));
  el.textContent = p ? p.title : t("New page (not saved yet)", "Bagong page (hindi pa naka-save)");
  const n = $("#histCount"); if (n) n.textContent = getPages().length;
}

function saveCurrentPage(asNew = false) {
  const pages = getPages();
  let id = asNew ? null : store.get("paperPageId", null);
  let page = pages.find((x) => x.id === id);
  const ink = $("#inkCanvas").toDataURL("image/png");
  const now = Date.now();
  if (!page) {
    const firstLine = (PAPER.blocks[0]?.text || "").split("\n")[0].trim().slice(0, 40);
    const title = prompt(t("Name these notes:", "Pangalan ng notes:"), firstLine || `Notes – ${new Date().toLocaleDateString()}`);
    if (title === null) return;
    page = { id: "p" + now, title: title.trim() || "Untitled notes", created: now };
    pages.push(page);
  }
  Object.assign(page, { updated: now, blocks: JSON.parse(JSON.stringify(PAPER.blocks)), ink });
  if (!setPages(pages)) return;
  store.set("paperPageId", page.id);
  markDirty(false); updatePageLabel(); renderHistory();
}

function confirmLeave() { return !PAPER.dirty || !$("#paper") || confirm(t("This page has unsaved changes. Continue anyway?", "May hindi pa naka-save sa page na ito. Ituloy pa rin?")); }

function openPage(id) {
  const p = getPages().find((x) => x.id === id); if (!p) return;
  if (location.hash === "#scratch" && !confirmLeave()) return;
  if (PAPER.dirty) window.snapPaper?.("open");   // keep unsaved work in My Notes › History
  store.set("paper", { blocks: p.blocks }); store.set("paperInk", p.ink || ""); store.set("paperPageId", p.id);
  if (location.hash === "#scratch") route(); else location.hash = "#scratch";
}

function newPage() {
  if (!confirmLeave()) return;
  if (PAPER.dirty) window.snapPaper?.("new");
  store.set("paper", { blocks: [] }); store.set("paperInk", ""); store.set("paperPageId", null);
  route();
}

function deletePage(id) {
  const p = getPages().find((x) => x.id === id);
  if (!p || !confirm(t(`Delete "${p.title}"? This cannot be undone.`, `I-delete ang "${p.title}"? Hindi na ito maibabalik.`))) return;
  setPages(getPages().filter((x) => x.id !== id));
  if (store.get("paperPageId", null) === id) store.set("paperPageId", null);
  updatePageLabel(); renderHistory();
}

function renamePage(id) {
  const pages = getPages(), p = pages.find((x) => x.id === id); if (!p) return;
  const t = prompt(t("New name:", "Bagong pangalan:"), p.title);
  if (!t || !t.trim()) return;
  p.title = t.trim(); setPages(pages); updatePageLabel(); renderHistory();
}

function historyListHTML() {
  const pages = getPages().sort((a, b) => b.updated - a.updated);
  const cur = store.get("paperPageId", null);
  if (!pages.length) return `<p class="empty">${t("Nothing saved yet. Write on the paper, then press <b>💾 Save</b>.", "Wala pang naka-save. Sumulat sa papel tapos pindutin ang <b>💾 Save</b>.")}</p>`;
  return `<div class="hist-list">${pages.map((p) => `
    <div class="hist-item${p.id === cur ? " current" : ""}">
      <div class="hist-main" data-open="${p.id}">
        <div class="hist-title">${esc(p.title)}${p.id === cur ? ` <span class="pill">${t("open now", "bukas ngayon")}</span>` : ""}</div>
        <div class="hist-prev">${esc(pagePreview(p))}</div>
        <div class="meta">${t("Last saved", "Huling save")}: ${fmtDate(p.updated)} · ${t("Created", "Ginawa")}: ${fmtDate(p.created)}</div>
      </div>
      <div class="hist-actions">
        <button class="tool" data-open="${p.id}">📂 ${t("Open", "Buksan")}</button>
        <button class="tool" data-rename="${p.id}">✎</button>
        <button class="tool danger-ghost" data-del="${p.id}">🗑</button>
      </div>
    </div>`).join("")}</div>`;
}

function bindHistory(root = document) {
  $$("[data-open]", root).forEach((b) => b.onclick = () => openPage(b.dataset.open));
  $$("[data-rename]", root).forEach((b) => b.onclick = () => renamePage(b.dataset.rename));
  $$("[data-del]", root).forEach((b) => b.onclick = () => deletePage(b.dataset.del));
}

function renderHistory() {
  const box = $("#histBox"); if (!box) return;
  box.innerHTML = `<h3 style="margin-top:0">📂 ${t("Saved notes", "Naka-save na notes")}</h3>${historyListHTML()}`;
  bindHistory(box);
}

function setActive(idx) {
  $$(".tblock.active").forEach((el) => { el.classList.remove("active"); el.querySelector(".pen-caret")?.remove(); });
  PAPER.active = idx;
  const el = blockEl(idx);
  if (el) { el.classList.add("active"); el.insertAdjacentHTML("beforeend", caretHTML()); }
}

function nextFreeY() {
  if (!PAPER.blocks.length) return LINE * 2;
  const el = $$(".tblock").reduce((m, e) => Math.max(m, e.offsetTop + e.offsetHeight), 0);
  return Math.ceil(el / LINE) * LINE + 2;
}

function newBlock(x, y) {
  PAPER.blocks.push({ x, y, text: "", color: PAPER.ink });
  renderBlocks();
  setActive(PAPER.blocks.length - 1);
}

function typeChar(ch) {
  if (PAPER.active < 0 || !PAPER.blocks[PAPER.active]) newBlock(marginX() + 10, nextFreeY());
  const b = PAPER.blocks[PAPER.active];
  const i = b.text.length;
  b.text += ch;
  const el = blockEl(PAPER.active);
  el.querySelector(".pen-caret")?.remove();
  el.insertAdjacentHTML("beforeend", charHTML(ch, i, true) + caretHTML());
  savePaper();
}

function backspace() {
  const b = PAPER.blocks[PAPER.active];
  if (!b) return;
  if (!b.text.length) { PAPER.blocks.splice(PAPER.active, 1); PAPER.active = -1; renderBlocks(); savePaper(); return; }
  b.text = b.text.slice(0, -1);
  const el = blockEl(PAPER.active);
  const caret = el.querySelector(".pen-caret");
  const prev = caret?.previousSibling;
  if (prev) prev.remove();
  savePaper();
}

// Write a whole line with a handwriting "animation", one character at a time.
let writeQueue = Promise.resolve();
function writeLine(text) {
  writeQueue = writeQueue.then(async () => {
    if (PAPER.active < 0 || !PAPER.blocks[PAPER.active]) newBlock(marginX() + 10, nextFreeY());
    else if (PAPER.blocks[PAPER.active].text && !PAPER.blocks[PAPER.active].text.endsWith("\n")) typeChar("\n");
    $("#paper").scrollIntoView({ behavior: "smooth", block: "start" });
    for (const ch of text) { typeChar(ch); await new Promise((r) => setTimeout(r, 35 + Math.random() * 40)); }
    typeChar("\n");
  });
}

/* ----- Pen / eraser canvas ----- */
function setupCanvas() {
  const cv = $("#inkCanvas"), paper = $("#paper");
  const dpr = window.devicePixelRatio || 1;
  cv.width = paper.clientWidth * dpr; cv.height = paper.clientHeight * dpr;
  const ctx = cv.getContext("2d");
  ctx.scale(dpr, dpr); ctx.lineCap = "round"; ctx.lineJoin = "round";
  const saved = store.get("paperInk", "");
  if (saved) { const img = new Image(); img.onload = () => ctx.drawImage(img, 0, 0, paper.clientWidth, paper.clientHeight); img.src = saved; }

  let last = null;
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.onpointerdown = (e) => {
    if (PAPER.mode === "text") return;
    cv.setPointerCapture(e.pointerId); last = pos(e);
    ctx.globalCompositeOperation = PAPER.mode === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = PAPER.ink; ctx.lineWidth = PAPER.mode === "eraser" ? 22 : 2.4;
    ctx.beginPath(); ctx.arc(last.x, last.y, ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fillStyle = PAPER.ink;
    if (PAPER.mode === "pen") ctx.fill();
  };
  cv.onpointermove = (e) => {
    if (!last) return;
    const p = pos(e);
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p;
  };
  cv.onpointerup = cv.onpointercancel = () => {
    if (!last) return; last = null;
    try { store.set("paperInk", cv.toDataURL("image/png")); } catch { /* storage full */ }
    markDirty(true);
  };
  return ctx;
}

function setMode(mode) {
  PAPER.mode = mode;
  $$("[data-mode]").forEach((b) => b.classList.toggle("on", b.dataset.mode === mode));
  $("#paper").dataset.mode = mode;
}

/* ======================= DEVICE KEYBOARD ======================= */
// Typing on the paper uses the phone's / computer's own keyboard. A hidden textarea sits at the
// pen position and takes the input; each character is then "written" on the paper.
// One sentinel character stays inside it so the Backspace key still works on phone keyboards.
const SENT = " ";
const SYMBOLS = ["²", "³", "√", "π", "θ", "Δ", "Σ", "°", "±", "≈", "×", "÷", "∫", "∞", "α", "β", "μ", "σ", "≤", "≥"];

function symbarHTML() {
  return `<div class="symbar" id="symbar">${SYMBOLS.map((k) => `<button class="vkey" data-sym="${esc(k)}">${esc(k)}</button>`).join("")}
    <button class="vkey wide" data-sym="Backspace" title="Backspace">⌫</button><button class="vkey wide" data-sym="Enter" title="New line">↵</button></div>`;
}

function handleKey(id) {
  if (id === "Backspace") return backspace();
  if (id === "Enter") return typeChar("\n");
  typeChar(id);
}

// Keep the hidden input at the pen position (so the page does not jump while typing).
function placeInput() {
  const inp = $("#paperInput"); if (!inp) return;
  const b = PAPER.blocks[PAPER.active], el = blockEl(PAPER.active);
  const caret = el?.querySelector(".pen-caret");
  const top = caret ? caret.offsetTop + el.offsetTop : b ? b.y : nextFreeY();
  const left = caret ? caret.offsetLeft + el.offsetLeft : b ? b.x : marginX() + 10;
  inp.style.top = top + "px"; inp.style.left = Math.min(left, $("#paper").clientWidth - 20) + "px";
}

// Focus the hidden input, so the device keyboard opens.
function focusInput() {
  const inp = $("#paperInput"); if (!inp) return;
  placeInput();
  inp.value = SENT;
  inp.focus({ preventScroll: true });
  inp.setSelectionRange(1, 1);
}

function bindPaperInput() {
  const inp = $("#paperInput");
  let composing = false;
  const flush = () => {
    const v = inp.value;
    if (!v.includes(SENT)) backspace();          // sentinel deleted → Backspace
    const add = v.replace(SENT, "");
    for (const ch of add) typeChar(ch === "\r" ? "\n" : ch);
    inp.value = SENT; inp.setSelectionRange(1, 1); placeInput();
  };
  inp.addEventListener("compositionstart", () => { composing = true; });
  inp.addEventListener("compositionend", () => { composing = false; flush(); });
  inp.addEventListener("input", () => { if (!composing) flush(); });
  inp.addEventListener("keydown", (e) => {
    // Desktop: Backspace on an already-empty block, and Enter, handled directly.
    if (e.key === "Enter") { e.preventDefault(); typeChar("\n"); }
  });
}

// Physical keyboard → paper when the hidden input is not focused yet (desktop).
document.addEventListener("keydown", (e) => {
  if (!location.hash.startsWith("#scratch")) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return;
  if (e.key === "Backspace" || e.key === "Enter") { e.preventDefault(); handleKey(e.key); }
  else if (e.key.length === 1) { e.preventDefault(); handleKey(e.key); }
});

/* ======================= VIEW ======================= */
function scratchView() {
  return `<h1>Calculator & Solution Pad</h1>
    <p class="lead">${t("Compute on the calculator, then write your solution on the paper below — just like writing by hand.",
      "Mag-compute sa calculator, tapos isulat ang solution sa papel sa ibaba — parang nagsusulat ka talaga.")}</p>
    <div class="calc-stage">
      ${calcHTML()}
      <div class="calc-side">
        <div class="card">
          <h3>${t("How to use", "Paano gamitin")}</h3>
          <ul class="notes">
            <li><b>SHIFT</b> + sin/cos/tan → inverse (sin⁻¹…); SHIFT + ln → eˣ; SHIFT + log → 10ˣ.</li>
            <li><b>DRG</b> switches Degrees (D) ↔ Radians (R).</li>
            <li>${t("You can type", "Pwede ang")} <i>2π</i>, <i>3(4+1)</i>, <i>2sin(30)</i> — ${t("multiplication is automatic.", "automatic multiply.")}</li>
            <li><b>Ans</b> = ${t("last answer. Pressing an operator right after “=” continues from Ans.", "last answer. Pag pindot ng operator pagkatapos ng “=”, tuloy sa Ans.")}</li>
          </ul>
          <button class="btn" id="toPaper" style="margin-top:10px">📝 ${t("Write to paper", "Isulat sa papel")}</button>
        </div>
      </div>
    </div>

    <div class="page-bar">
      <div><span class="meta">Page:</span> <b id="pageTitle"></b> <span id="pageState" class="page-state"></span></div>
      <div class="page-actions">
        <button class="btn" id="savePage">💾 Save</button>
        <button class="tool" id="saveAsNew">Save as new</button>
        <button class="tool" id="newPage">📄 New page</button>
        <button class="tool" id="toggleHist">📂 History (<span id="histCount">0</span>)</button>
      </div>
    </div>
    <div class="card hist-box hidden" id="histBox"></div>
    <div class="paper-head">
    <div class="paper-tools">
      <button class="tool on" data-mode="text" title="Add text">✏️<span class="tlbl"> Add text</span></button>
      <button class="tool" data-mode="pen" title="Pen">🖊<span class="tlbl"> Pen</span></button>
      <button class="tool" data-mode="eraser" title="Eraser">🧽<span class="tlbl"> Eraser</span></button>
      <span class="inks">
        <button class="ink on" data-ink="#1e3a8a" style="background:#1e3a8a" title="Blue ink"></button>
        <button class="ink" data-ink="#111827" style="background:#111827" title="Black ink"></button>
        <button class="ink" data-ink="#b91c1c" style="background:#b91c1c" title="Red ink"></button>
      </span>
      <button class="tool" id="typeBtn" title="${t("Type", "Mag-type")}">⌨<span class="tlbl"> ${t("Type", "Mag-type")}</span></button>
      <button class="tool danger" id="clearPaper" title="Clear page">🗑<span class="tlbl"> Clear page</span></button>
    </div>
    ${symbarHTML()}
    </div>
    <p class="meta">${t("Tap the paper (or ⌨ Type) — your device keyboard opens. The buttons above add math symbols.", "I-tap ang papel (o ⌨ Mag-type) — lalabas ang keyboard ng device mo. Ang mga button sa itaas ay para sa math symbols.")}</p>
    <div class="paper" id="paper" data-mode="text">
      <canvas id="inkCanvas"></canvas>
      <div class="text-layer" id="textLayer"></div>
      <textarea id="paperInput" class="paper-input" rows="1" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Type on the paper"></textarea>
    </div>`;
}

function initScratch() {
  drawCalc();
  $$(".ckey").forEach((k) => k.addEventListener("click", () => {
    const v = CALC.shift && k.dataset.shiftVal ? k.dataset.shiftVal : k.dataset.ck;
    k.classList.add("pressed"); setTimeout(() => k.classList.remove("pressed"), 110);
    calcPress(v);
  }));
  $("#toPaper").onclick = () => {
    if (!CALC.lastLine) { calcPress("="); }
    if (CALC.lastLine) writeLine(CALC.lastLine);
    setMode("text"); focusInput();   // open the device keyboard to continue writing
  };

  PAPER.blocks = store.get("paper", { blocks: [] }).blocks || [];
  PAPER.active = -1;
  renderBlocks();
  setupCanvas();

  $("#paper").addEventListener("click", (e) => {
    if (PAPER.mode !== "text") return;
    const blk = e.target.closest(".tblock");
    if (e.target.id === "paperInput") return;
    if (blk) { setActive(+blk.dataset.b); focusInput(); return; }
    const r = $("#paper").getBoundingClientRect();
    const x = Math.max(8, e.clientX - r.left);
    const y = Math.max(LINE, Math.floor((e.clientY - r.top) / LINE) * LINE) + 2;
    newBlock(x, y);
    focusInput();
  });

  $$("[data-mode]").forEach((b) => b.onclick = () => setMode(b.dataset.mode));
  $$("[data-ink]").forEach((b) => b.onclick = () => {
    PAPER.ink = b.dataset.ink;
    $$("[data-ink]").forEach((x) => x.classList.toggle("on", x === b));
  });
  $("#typeBtn").onclick = () => {
    setMode("text");
    if (PAPER.active < 0 || !PAPER.blocks[PAPER.active]) newBlock(marginX() + 10, nextFreeY());
    focusInput();
  };
  bindPaperInput();
  $("#clearPaper").onclick = () => {
    if (!confirm(t("Erase everything on this page? A copy stays in My Notes › History.", "Burahin lahat ng nakasulat sa papel? May kopya pa rin sa My Notes › History."))) return;
    window.snapPaper?.("clear");
    PAPER.blocks = []; PAPER.active = -1; savePaper(); store.set("paperInk", "");
    renderBlocks(); const cv = $("#inkCanvas"); cv.getContext("2d").clearRect(0, 0, cv.width, cv.height);
  };
  // Symbol buttons: pointerdown + preventDefault keeps the device keyboard open.
  $$("[data-sym]").forEach((k) => k.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    k.classList.add("pressed"); setTimeout(() => k.classList.remove("pressed"), 130);
    handleKey(k.dataset.sym);
    placeInput();
  }));
  setMode("text");

  // Save / history
  $("#savePage").onclick = () => saveCurrentPage(false);
  $("#saveAsNew").onclick = () => saveCurrentPage(true);
  $("#newPage").onclick = newPage;
  $("#toggleHist").onclick = () => { $("#histBox").classList.toggle("hidden"); renderHistory(); };
  updatePageLabel(); renderHistory();
  const pid = store.get("paperPageId", null);
  markDirty(pid ? false : PAPER.blocks.length > 0);
  if (!pid && !PAPER.blocks.length) $("#pageState").textContent = "";

}
