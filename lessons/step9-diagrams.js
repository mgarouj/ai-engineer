/* Diagrams for step 9. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const row = (label, ...cells) => ({ label, cells });

Object.assign(DIAGRAMS, {
/* ---------- Get the interview ---------- */
"Find and apply": { plot: { x: [0, 4], y: [0, 40], xl: "step", yl: "applications" }, sliders: [{ k: "cv", label: "first talks, in %", min: 5, max: 50, step: 5, val: 15 }, { k: "talk", label: "talks that go on, in %", min: 10, max: 90, step: 10, val: 50 }], draw: ({ cv, talk }) => { const a = 40 * cv / 100, b = a * talk / 100, c = b / 3; return {
  bars: [[0.1, 0.9, 40], [1.1, 1.9, a, "on"], [2.1, 2.9, b, "on"], [3.1, 3.9, c, "on"]], tags: [[0.15, 37, "sent"], [1.12, a + 1.2, "talk"], [2.12, b + 1.2, "technical"], [3.12, c + 1.2, "offer"]],
  text: `40 applications: ${a.toFixed(0)} first talks, ${b.toFixed(1)} technical rounds, and ${c.toFixed(1)} offers (one of three technical rounds goes well; invented numbers). Which slider would help you most?` }; } },
/* ---------- Technical rounds ---------- */
"Live coding: text and data": { speed: 2300, frames: (() => {
  const t = ["the", "cat", "saw", "the", "dog"], mk = (a, b, text) => ({ rows: [row("tokens", ...t.map((w, i) => i >= a && i <= b ? on(w) : w)), row("longest", String(Math.max(3, b - a + 1) * (b >= 2) || b + 1))], text });
  return [mk(0, 0, "The longest part without a double token. Start with one token."), mk(0, 1, "cat is new: the window grows."), mk(0, 2, "saw is new too: length 3."), mk(1, 3, "the is a double. The start jumps after the first one: cat, saw, the."), mk(1, 4, "dog is new: length 4. We looked at each token only one time.")];
})() },
"Live coding: models from zero": { plot: { x: [0, 10], y: [0, 10], xl: "x", yl: "y" }, speed: 2400, frames: (() => {
  const p = [[1, 2], [2, 1], [2, 3], [3, 2], [7, 8], [8, 7], [8, 9], [9, 8]], out = []; let c = [[1, 6], [4, 3]];
  const T = ["k-means: 8 points and 2 centers at a random place.", "Each point goes to its nearest center, and each center moves to the mean of its points.", "Again: now some points belong to the other center.", "The centers do not move much any more.", "Nothing changes any more: finished."];
  for (const text of T) {
    const g = p.map((q) => { const d = c.map((m) => (q[0] - m[0]) ** 2 + (q[1] - m[1]) ** 2); return d.indexOf(Math.min(...d)); });
    out.push({ pts: p.filter((_, i) => !g[i]), rings: p.filter((_, i) => g[i]), hot: c.map((m) => [...m]), text });
    c = c.map((m, k) => { const q = p.filter((_, i) => g[i] === k); return q.length ? [0, 1].map((j) => q.reduce((s, v) => s + v[j], 0) / q.length) : m; });
  }
  return out;
})() },
});
})();
