/* Diagrams for step 8. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const row = (label, ...cells) => ({ label, cells });
const bars = (p, hot = -1) => p.map((v, i) => [i + 0.1, i + 0.9, v, i === hot ? "on" : ""]);
const names = (words, p, up = 0.03) => words.map((w, i) => [i + 0.12, p[i] + up, w]);

Object.assign(DIAGRAMS, {
/* ---------- Serving AI ---------- */
"Choosing a model: quality, speed, cost": { plot: { x: [0, 10], y: [60, 100], xl: "cost of 1,000 questions (euros)", yl: "right answers in %" }, sliders: [{ k: "q", label: "quality that you need", min: 65, max: 95, step: 1, val: 80 }], draw: ({ q }) => { const M = [[0.2, 71, "small"], [1.1, 86, "medium"], [2, 80, "old"], [9, 92, "large"]], g = M.filter((m) => m[1] >= q).sort((a, b) => a[0] - b[0])[0]; return {
  segs: [[0, q, 10, q]], pts: M.filter((m) => m !== g).map((m) => [m[0], m[1]]), hot: g ? [[g[0], g[1]]] : [], tags: M.map((m) => [m[0] + (m[0] > 8 ? -0.9 : 0.2), m[1] + 1.8, m[2]]),
  text: g ? `You need ${q}%. The cheapest model that is good enough: ${g[2]}. "old" is never the best choice: medium is better and cheaper.` : `No model reaches ${q}%. Improve the prompt or the search, or make the task smaller.` }; } },
"Streaming responses": { sliders: [{ k: "t", label: "seconds", min: 0, max: 5, step: 0.5, val: 1.5 }], plot: { x: [0, 5], y: [0, 180], xl: "seconds", yl: "tokens on the screen" }, draw: ({ t }) => { const f = (x) => Math.max(0, Math.min(160, (x - 0.5) * 40)); return {
  fn: f, fn2: (x) => x < 4.5 ? 0 : 160, hot: [[t, f(t)]], text: `After ${t} s: with streaming the user reads ${Math.round(f(t))} tokens, without it ${t < 4.5 ? "they look at an empty page" : "the full text arrives at once"}. The end is at the same time, but the waiting feels very different.` }; } },
"Background jobs and queues": { speed: 2400, frames: [
  { rows: [row("user", on("read my book")), row("server", "ok, your number is 17")], text: "The work takes 5 minutes. The server answers at once with a number." },
  { rows: [row("queue", "15", "16", on("17")), row("worker A", "14"), row("worker B", "13")], text: "The job waits in the queue. Two workers take one job after the other." },
  { rows: [row("queue", dim("(empty)")), row("worker A", on("17: 40%")), row("user", "GET /jobs/17", op("→"), "working")], text: "The page asks from time to time: is it ready?" },
  { rows: [row("worker A", two("crash!")), row("queue", on("17"), "try 2")], text: "A worker dies. After some time without news, the job goes back to the queue." },
  { rows: [row("worker B", "17: 100%"), row("user", "GET /jobs/17", op("→"), on("done"))], text: "Another worker finishes it. The user has seen nothing of the problem." },
] },
"Rate limiting": { plot: { x: [0, 10], y: [0, 6], xl: "seconds", yl: "tokens in the bucket" }, sliders: [{ k: "e", label: "one request each … seconds", min: 0.5, max: 3, step: 0.5, val: 0.5 }], draw: ({ e }) => { let t = 5, last = 0, no = 0, n = 0; const segs = [], pts = []; for (let x = 0; x <= 10 + 1e-9; x += e) { const up = Math.min(5, t + (x - last)); segs.push([last, t, x, up]); if (up >= 1) { t = up - 1; } else { t = up; no++; pts.push([x, up]); } segs.push([x, up, x, t]); last = x; n++; } return {
  segs, pts, text: `The bucket has 5 tokens and gets 1 per second. Each request takes one. ${n} requests in 10 seconds: ${no ? `${no} are refused with 429 (the points).` : "all are served."}` }; } },
"Model serving (vLLM)": { speed: 2700, frames: [
  { rows: [row("place 1", on("A"), on("A"), dim("–"), dim("–"), dim("–"), dim("–")), row("place 2", two("B"), two("B"), two("B"), two("B"), two("B"), two("B")), row("waits", "C", "D")], text: "The old way: A and B start together. A is finished after 2 steps, but its place stays empty until B is finished." },
  { rows: [row("place 1", on("A"), on("A"), "C", "C", "C", on("D")), row("place 2", two("B"), two("B"), two("B"), two("B"), two("B"), two("B"))], text: "Continuous batching: C takes the free place in the next step. The GPU never waits." },
  { rows: [row("GPU 24 GB", on("weights 16"), two("KV cache 5.6"), dim("reserve 2.4"))], text: "The memory: first the weights. What is left is for the KV cache of the users." },
  { rows: [row("one user", "4096 tokens", op("="), "0.54 GB"), row("so", "5.6 / 0.54", op("="), on("10 users"))], text: "The cache decides how many people can be served at the same time." },
] },
/* ---------- Running it ---------- */
"Responsible AI": { plot: { x: [0, 3], y: [0, 1.15], xl: "group", yl: "right answers" }, sliders: [{ k: "b", label: "users of group B in %", min: 5, max: 95, step: 5, val: 20 }], draw: ({ b }) => { const all = 0.9 * (1 - b / 100) + 0.6 * b / 100, p = [all, 0.9, 0.6]; return {
  bars: bars(p, 2), tags: names(["everybody", "group A", "group B"], p), text: `Group B gets only 60% right answers. If it is ${b}% of the users, the total number is ${Math.round(all * 100)}%. ${b <= 25 ? "It looks good, and hides the problem." : "Now the problem is easier to see."} Always measure by group.` }; } },
"Docker for AI apps": { speed: 2700, frames: [
  { rows: [row("1", "FROM python"), row("2", two("COPY . .")), row("3", two("RUN pip install"), "180 s")], text: "You change one line of your code. Line 2 is different, so line 3 runs again: 3 minutes, each time." },
  { rows: [row("1", "FROM python"), row("2", "COPY requirements.txt ."), row("3", "RUN pip install"), row("4", on("COPY . ."), "1 s")], text: "The good order: what changes rarely is first. Now only the last line runs again." },
  { rows: [row("image", "app + libraries"), row("volume", on("weights: 16 GB"))], text: "The weights are not in the image. They are in a volume, and are downloaded only one time." },
] },
"Monitoring quality": { plot: { x: [0, 30], y: [0, 0.3], xl: "day", yl: "part of bad answers" }, sliders: [{ k: "n", label: "answers per day", min: 20, max: 1000, step: 20, val: 200 }], draw: ({ n }) => { const d = Array.from({ length: 30 }, (_, i) => Math.max(0, (i < 18 ? 0.08 : 0.08 + 0.012 * (i - 17)) + Math.sin(i * i * 1.7 + 1) * 1.1 * Math.sqrt(0.08 * 0.92 / n))), L = 0.08 + 3 * Math.sqrt(0.08 * 0.92 / n), f = d.findIndex((v) => v >= L); return {
  pts: d.map((v, i) => [i + 0.5, Math.min(0.3, v)]).filter((_, i) => i !== f), hot: f < 0 ? [] : [[f + 0.5, d[f]]], segs: [[0, L, 30, L]], tags: [[0.5, Math.min(0.28, L + 0.01), "alarm"]],
  text: `From day 19, something becomes slowly worse (invented numbers). With ${n} answers per day, ${f < 0 ? "the alarm does not see it: luck is too big." : `the alarm rings on day ${f + 1}.`} More answers: luck is smaller, and you see it earlier.` }; } },
/* ---------- build ---------- */
"Write an evaluation set before you launch": { plot: { x: [0, 4], y: [0, 1.2], xl: "kind of question", yl: "right" }, speed: 3000, frames: (() => {
  const p = [0.9, 0.62, 1, 0.83], q = [0.9, 0.75, 1, 1], w = ["normal", "other words", "no answer", "dangerous"], L = [[0, 0.85, 1, 0.85], [1, 0.7, 2, 0.7], [2, 0.9, 3, 0.9], [3, 1, 4, 1]];
  return [{ bars: bars([0.85, 0, 0, 0]), tags: [[0.12, 0.88, "all: 85%"]], text: "The mean is 85%. It looks good. Launch?" }, { bars: bars(p), segs: L, tags: names(w, [0, 0, 0, 0], 0.06), text: "Look at each kind. The lines are the limits that you wrote before." }, { bars: bars(p, 3), segs: L, tags: names(w, [0, 0, 0, 0], 0.06), text: "One dangerous question was answered. The limit is 100%, so: no launch today." }, { bars: bars(q), segs: L, tags: names(w, [0, 0, 0, 0], 0.06), text: "After the repair, each kind is over its limit. Now you can launch." }];
})() },
});
})();
