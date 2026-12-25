/* Diagrams for step 2. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const hi = (xs, ...is) => xs.map((v, i) => is.includes(i) ? on(v) : v);
const fmt = (n, d = 2) => (+n.toFixed(d)).toString();
const sig = (z) => 1 / (1 + Math.exp(-z));
const bell = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));
/* the same "random" numbers at each visit */
const noise = (n, seed) => { let s = seed; const u = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: n }, () => (u() + u() + u() + u() - 2) * 1.7); };
const cloud = (n, x, y, sx, sy, seed) => { const r = noise(2 * n, seed); return Array.from({ length: n }, (_, i) => [x + sx * r[2 * i], y + sy * r[2 * i + 1]]); };
const YES = cloud(16, 1.1, 1, 0.55, 0.55, 11), NO = cloud(16, -1, -0.9, 0.55, 0.55, 23);
const HOURS = [[1, 0], [2, 0], [2.6, 0], [3.4, 0], [4.4, 1], [4, 0], [5, 1], [6, 1], [7, 1], [8, 1]];

Object.assign(DIAGRAMS, {
/* ---------- Statistics ---------- */
"Count, min, max": { speed: 1500, frames: () => {
  const v = [46, "—", 43, 77, 24, 63]; let n = 0, lo = null, hiV = null;
  const f = [{ rows: [{ label: "grades", cells: v.map((x) => x === "—" ? dim(x) : x) }, { label: "count, min, max", cells: [0, "none", "none"] }], text: "One hole in the list. We have not seen any value yet." }];
  v.forEach((x, i) => {
    if (x === "—") return f.push({ rows: [{ label: "grades", cells: hi(v, i) }, { label: "count, min, max", cells: [n, lo, hiV] }], text: "A missing value. Skip it: nothing changes, and it does not count." });
    n++; const a = lo === null || x < lo, b = hiV === null || x > hiV; if (a) lo = x; if (b) hiV = x;
    f.push({ rows: [{ label: "grades", cells: hi(v, i) }, { label: "count, min, max", cells: [on(n), a ? on(lo) : lo, b ? on(hiV) : hiV] }], text: n === 1 ? `${x} is the first value, so it is the min and the max.` : a ? `${x} is smaller than the min. It becomes the new min.` : b ? `${x} is bigger than the max. It becomes the new max.` : `${x} is between them. Only the count changes.` });
  });
  return f; } },
"Percentiles and quartiles": { frames: [
  { rows: [{ label: "values", cells: [7, 1, 3, 9, 5] }], text: "Five values in any order." },
  { rows: [{ label: "sorted", cells: [1, 3, 5, 7, 9] }, { label: "position", cells: [op("0"), op("1"), op("2"), op("3"), op("4")] }], text: "Always sort first. The positions go from 0 to n − 1 = 4." },
  { rows: [{ label: "sorted", cells: [1, 3, on(5), 7, 9] }], text: "50%: position 4 × 0.5 = 2. The median is 5." },
  { rows: [{ label: "sorted", cells: [1, on(3), 5, on(7), 9] }], text: "25%: position 1, so 3. 75%: position 3, so 7." },
  { rows: [{ label: "sorted", cells: [10, 20, 30, 40] }], text: "With four values, 25% is at position 3 × 0.25 = 0.75. There is no value there." },
  { rows: [{ label: "sorted", cells: [on(10), on(20), 30, 40] }, { label: "25%", cells: ["10 + 0.75 × 10", op("="), on("17.5")] }], text: "Go 75% of the way from 10 to 20: 17.5." },
] },
"Outliers": { plot: { x: [0, 100], y: [0, 4], xl: "Grade", yl: "" }, sliders: [{ k: "v", label: "Move one grade", min: 0, max: 100, step: 1, val: 58 }],
  draw: ({ v }) => {
    const base = [48, 50, 51, 52, 53, 55, 56], s = [...base, v].sort((a, b) => a - b);
    const q = (p) => { const k = 7 * p, i = Math.floor(k); return s[i] + (k - i) * ((s[i + 1] ?? s[i]) - s[i]); };
    const a = q(0.25), b = q(0.75), lo = a - 1.5 * (b - a), up = b + 1.5 * (b - a), out = v < lo || v > up, mean = s.reduce((t, x) => t + x, 0) / 8;
    return { bars: [[a, b, 1.2, "on"]], pts: base.map((x) => [x, 2]), hot: [[v, 2]], segs: [[lo, 0, lo, 3.2], [up, 0, up, 3.2]], tags: [[Math.max(1, lo - 14), 3.5, fmt(lo, 1)], [up + 1, 3.5, fmt(up, 1)]],
      text: `The box is the middle half, and the dashed lines are the limits. ${v} is ${out ? "an outlier" : "a normal value"}. Mean ${fmt(mean, 1)}, median ${fmt(q(0.5), 1)}: the mean follows this grade, and the median almost does not move.` }; } },
"Probability basics": { frames: () => {
  const g = ["G", "G", "G", "H", "R", "S", "R", "H", "S", "R"], fly = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0];
  const row = (f) => ({ label: "house", cells: g.map((v, i) => f(i, v)) }), row2 = (f) => ({ label: "flies well", cells: fly.map((v, i) => f(i, v ? "yes" : "no")) });
  return [{ rows: [row((i, v) => v), row2((i, v) => v)], text: "10 students. We know their house, and if they fly well." },
    { rows: [row((i, v) => v === "G" ? on(v) : v), row2((i, v) => dim(v))], text: "P(G) = 3 of 10 = 0.3." },
    { rows: [row((i, v) => fly[i] ? v : dim(v)), row2((i, v) => fly[i] ? two(v) : dim(v))], text: "Now somebody tells you: this student flies well. Forget all the others. 4 students are left." },
    { rows: [row((i, v) => fly[i] ? v === "G" ? on(v) : v : dim(v)), row2((i, v) => fly[i] ? two(v) : dim(v))], text: "P(G | flies well) = 3 of 4 = 0.75. The information changed the probability." },
    { rows: [row((i, v) => v === "G" ? two(v) : dim(v)), row2((i, v) => g[i] === "G" ? on(v) : dim(v))], text: "The other direction: P(flies well | G) = 3 of 3 = 1. It is not the same number." }]; } },
"Distribution": { plot: { x: [0, 20], y: [0, 1.1], xl: "Grade", yl: "How common" }, sliders: [{ k: "m", label: "Mean", min: 6, max: 14, step: 1, val: 10 }, { k: "s", label: "Std", min: 1, max: 4, step: 0.5, val: 2 }],
  draw: ({ m, s }) => ({ fn: (x) => bell(x, m, s), bars: Array.from({ length: 20 }, (_, i) => [i, i + 1, bell(i + 0.5, m, s), Math.abs(i + 0.5 - m) < s ? "on" : ""]), segs: [[m, 0, m, 1.05]],
    text: `The mean moves the bell, and the std makes it wide. The colored part is less than 1 std from the mean, from ${fmt(m - s, 1)} to ${fmt(m + s, 1)}. About 68% of the values are there.` }) },
"Correlation": { plot: { x: [-3, 3], y: [-3, 3], xl: "Course A", yl: "Course B" }, sliders: [{ k: "r", label: "Correlation", min: -1, max: 1, step: 0.1, val: 0.8 }],
  draw: ({ r }) => { const c = cloud(40, 0, 0, 1, 1, 7); return { pts: c.map(([a, b]) => [a, r * a + Math.sqrt(1 - r * r) * b]), fn2: (x) => r * x, text: Math.abs(r) > 0.95 ? "All the points are on a line. If you know A, you know B. One of the two courses is enough." : Math.abs(r) > 0.5 ? `Strong connection: when A goes up, B usually goes ${r > 0 ? "up" : "down"}.` : Math.abs(r) > 0.15 ? "Weak connection. You can almost not see the direction." : "No straight-line connection: A tells you nothing about B." }; } },
/* ---------- Data exploration ---------- */
"Histogram": { plot: { x: [0, 100], y: [0, 30], xl: "Grade", yl: "Number of students" }, sliders: [{ k: "n", label: "Number of bins", min: 2, max: 50, step: 1, val: 12 }],
  draw: ({ n }) => { const d = [...noise(60, 5).map((v) => 35 + 8 * v), ...noise(60, 9).map((v) => 68 + 8 * v)], w = 100 / n, c = Array(n).fill(0); d.forEach((v) => c[Math.min(n - 1, Math.max(0, Math.floor(v / w)))]++);
    const k = 30 / Math.max(30, ...c); return { bars: c.map((h, i) => [i * w, (i + 1) * w, h * k, "on"]), text: `${n} bins. ${n < 6 ? "Too few: you cannot see that there are two groups." : n < 28 ? "Good: two bells, so two groups are mixed here." : "Too many: you see mostly noise."}${k < 1 ? " (The bars are drawn smaller to fit.)" : ""}` }; } },
"Scatter plot": { plot: { x: [-3, 3], y: [-3, 3], xl: "Course A", yl: "Course B" }, frames: [
  { hot: [[1.2, 0.8]], text: "One point is one student: the grade in A on x, the grade in B on y." },
  { pts: cloud(36, 0, 0, 1, 1, 31), text: "A cloud: A and B are not connected." },
  { pts: noise(30, 3).map((x) => [x, -0.9 * x]), text: "A line: the two courses say the same thing. Keep only one." },
  { pts: cloud(18, -1.2, -1, 0.5, 0.5, 13), rings: cloud(18, 1.2, 1, 0.5, 0.5, 17), text: "Two groups, one per house. This pair is excellent for a classifier." },
] },
"Pair plot": { frames: () => {
  const c = ["Potions", "Runes", "Flying"], head = { label: "", cells: c.map((x) => op(x.padEnd(7, " "))) };
  const g = (f) => [head, ...c.map((y, i) => ({ label: y, cells: c.map((x, j) => f(i, j)) }))], t = (i, j) => i === j ? "histogr." : "scatter ";
  return [{ rows: g((i, j) => dim(t(i, j))), text: "3 courses, so 3 rows and 3 columns: 9 charts." },
    { rows: g((i, j) => i === j ? on(t(i, j)) : dim(t(i, j))), text: "On the diagonal, a course meets itself: draw its histogram." },
    { rows: g((i, j) => i === 1 && j === 0 ? on(t(i, j)) : dim(t(i, j))), text: "Row Runes, column Potions: Potions on x and Runes on y." },
    { rows: g((i, j) => (i === 1 && j === 0) || (i === 0 && j === 1) ? on(t(i, j)) : dim(t(i, j))), text: "The chart on the other side of the diagonal is the same pair, turned around." },
    { rows: g((i, j) => i > j ? on(t(i, j)) : dim(t(i, j))), text: "So only 3 scatter plots are really different." }]; } },
"Missing values": { frames: [
  { rows: [{ label: "train", cells: [10, on("hole"), 14, 12] }, { label: "test", cells: [on("hole"), 18] }], text: "Two holes: one in the training data and one in the test data." },
  { rows: [{ label: "train", cells: [10, on("hole"), 14, 12] }, { label: "mean", cells: [on("nan")] }], text: "Without care, one hole destroys the calculation: the mean becomes nan." },
  { rows: [{ label: "train", cells: [two(10), dim("hole"), two(14), two(12)] }, { label: "median", cells: [on(12)] }], text: "Compute the median with the real values of the training data only." },
  { rows: [{ label: "train", cells: [10, on(12), 14, 12] }, { label: "median", cells: [12] }], text: "Put it in the hole of the training data." },
  { rows: [{ label: "test", cells: [on(12), 18] }, { label: "median", cells: [12] }], text: "Use the same saved number for the test data. Do not compute a new one." },
] },
"Encoding categories": { frames: () => {
  const h = ["Ravenclaw ", "Gryffindor", "Slytherin "], col = ["G", "H", "R", "S"], hit = [2, 0, 3];
  const g = (n) => [{ label: "", cells: [op("house     "), ...col.map((c) => op(` ${c} `))] }, ...h.map((x, i) => ({ label: `student ${i}`, cells: [i === n ? two(x) : x, ...col.map((c, j) => i > n ? dim("·") : j === hit[i] ? on(1) : 0)] }))];
  return [{ rows: [{ label: "wrong", cells: ["G = 0", "H = 1", "R = 2", "S = 3"] }], text: "These numbers say that S is bigger than G, and that H is between G and R. This is false." },
    { rows: g(-1), text: "One-hot: make one column per house." }, { rows: g(0), text: "Ravenclaw: 1 in the column R, and 0 elsewhere." }, { rows: g(1), text: "Gryffindor: 1 in the column G." }, { rows: g(2), text: "Slytherin: 1 in the column S. Each row has exactly one 1." }]; } },
"Standardization": { plot: { x: [-4, 14], y: [0, 1.15], xl: "Value", yl: "How common" }, speed: 2300, frames: [
  { fn: (x) => bell(x, 9, 2), segs: [[9, 0, 9, 1.05]], tags: [[9.2, 1.08, "mean 9"]], text: "One course: mean 9, std 2." },
  { fn: (x) => bell(x, 9, 2), fn2: (x) => bell(x, 5, 0.6), text: "Another course, dashed: mean 5, std 0.6. The scales are different, so gradient descent has a problem." },
  { fn: (x) => bell(x, 0, 2), fn2: (x) => bell(x, 0, 0.6), segs: [[0, 0, 0, 1.05]], text: "Subtract the mean of each course: both are now around 0." },
  { fn: (x) => bell(x, 0, 1), fn2: (x) => bell(x, 0, 1), segs: [[0, 0, 0, 1.05]], tags: [[0.2, 1.08, "mean 0, std 1"]], text: "Divide by the std of each course: both have the same scale. The shape did not change." },
] },
"Feature selection": { frames: () => {
  const c = ["Potions  ", "Runes    ", "Flying   ", "History  ", "Astronomy"], s = ["2.54", "2.91", "1.15", "0.10", "2.88"];
  const r = (f, g) => [{ label: "course", cells: c.map(f) }, { label: "separates", cells: s.map(g || f) }];
  return [{ rows: r((v) => v), text: "Five courses, and a number that says how well each one separates the houses." },
    { rows: r((v, i) => i === 3 ? on(v) : v), text: "History is almost 0: the four houses have the same grades. Remove it." },
    { rows: r((v, i) => i === 3 ? dim(v) : i === 1 || i === 4 ? on(v) : v), text: "Runes and Astronomy have a correlation of −1. They say the same thing." },
    { rows: r((v, i) => i > 2 ? dim(v) : v), text: "Keep the better one, Runes." },
    { rows: r((v, i) => i > 2 ? dim(v) : two(v)), text: "Three courses are left. Each one brings something new." }]; } },
/* ---------- Classification ---------- */
"Regression vs classification": { plot: { x: [0, 10], y: [-0.5, 1.5], xl: "Hours of study", yl: "Passed (1) or not (0)" }, frames: [
  { pts: HOURS, text: "Each student has 1 (passed) or 0 (did not pass). There is nothing between." },
  { pts: HOURS, fn: (x) => -0.23 + 0.17 * x, text: "A line, like in your last project." },
  { pts: HOURS, fn: (x) => -0.23 + 0.17 * x, hot: [[0.4, -0.16], [9.4, 1.37]], text: "The line goes under 0 and over 1. These cannot be probabilities." },
  { pts: HOURS, fn: (x) => sig(2.2 * (x - 4.2)), text: "This S shape stays between 0 and 1. It is the sigmoid, your next lesson." },
] },
"Sigmoid function": { plot: { x: [-8, 8], y: [0, 1], xl: "z", yl: "Probability" }, sliders: [{ k: "z", label: "z", min: -8, max: 8, step: 0.5, val: 1 }],
  draw: ({ z }) => ({ fn: sig, hot: [[z, sig(z)]], segs: [[z, 0, z, sig(z)], [-8, sig(z), z, sig(z)]], text: `sigmoid(${z}) = ${fmt(sig(z), 3)}. ${z === 0 ? "The model does not know: one chance of two." : Math.abs(z) > 4 ? `Almost ${z > 0 ? 1 : 0}: the model is very sure.` : z > 0 ? "More than 0.5, so the answer is yes." : "Less than 0.5, so the answer is no."}` }) },
"Logistic regression": { plot: { x: [0, 10], y: [-0.1, 1.1], xl: "Hours of study", yl: "Probability to pass" }, speed: 700, frames: () => {
  const f = []; let a = 0, b = 0; const D = HOURS.map(([x, y]) => [(x - 4.3) / 2, y]), cost = () => -D.reduce((s, [x, y]) => { const p = sig(a + b * x); return s + (y ? Math.log(p) : Math.log(1 - p)); }, 0) / D.length;
  for (let s = 0; s <= 60; s++) {
    if (s < 6 || s % 6 === 0) { const A = a, B = b; f.push({ pts: HOURS, fn: (x) => sig(A + B * (x - 4.3) / 2), text: `Step ${s}: log loss ${fmt(cost(), 3)}. ${s === 0 ? "All the thetas are 0, so the model says 0.5 for everybody." : s < 6 ? "The curve starts to turn in the good direction." : "The curve separates the two groups better and better."}` }); }
    let g = 0, h = 0; for (const [x, y] of D) { const e = sig(a + b * x) - y; g += e / D.length; h += e * x / D.length; } a -= 0.8 * g; b -= 0.8 * h;
  }
  return f; } },
"Decision boundary": { plot: { x: [-3, 3], y: [-3, 3], xl: "Potions", yl: "Runes" }, sliders: [{ k: "t", label: "theta0", min: -4, max: 4, step: 0.5, val: 3 }, { k: "w", label: "theta1", min: -2, max: 2, step: 0.25, val: -0.5 }],
  draw: ({ t, w }) => { const z = ([x, y]) => t + w * x + y, bad = YES.filter((p) => z(p) < 0).length + NO.filter((p) => z(p) >= 0).length;
    return { pts: NO, rings: YES, fn: (x) => -(t + w * x), text: `The line is where the probability is 0.5 (theta2 is 1). Above it, the model says "ring". ${bad === 0 ? "No mistake. You found a good boundary." : `${bad} mistakes. Move the line between the two groups.`}` }; } },
"Log loss": { plot: { x: [0, 1], y: [0, 5], xl: "Probability given to yes", yl: "Cost" }, sliders: [{ k: "p", label: "The model says", min: 0.01, max: 0.99, step: 0.01, val: 0.7 }],
  draw: ({ p }) => ({ fn: (x) => x > 0 ? -Math.log(x) : NaN, fn2: (x) => x < 1 ? -Math.log(1 - x) : NaN, hot: [[p, -Math.log(p)]], rings: [[p, -Math.log(1 - p)]], text: `If the truth is yes (full line), the cost is ${fmt(-Math.log(p))}. If the truth is no (dashed line), the cost is ${fmt(-Math.log(1 - p))}. ${p > 0.9 || p < 0.1 ? "The model is very sure, so being wrong is very expensive." : "The model has some doubt, so a mistake is not too expensive."}` }) },
"Batch, stochastic and mini-batch gradient descent": { speed: 1500, frames: () => {
  const s = ["A", "B", "C", "D", "E", "F", "G", "H"], o = ["D", "H", "A", "F", "B", "G", "E", "C"], f = [];
  f.push({ rows: [{ label: "batch", cells: s.map(on) }, { label: "steps", cells: [1] }], text: "Batch: look at all the 8 students, then take one step. One epoch = 1 step." });
  f.push({ rows: [{ label: "file", cells: s }, { label: "shuffled", cells: o.map(two) }], text: "For the two other methods, shuffle the students first." });
  for (let i = 0; i < 3; i++) f.push({ rows: [{ label: "stochastic", cells: o.map((v, j) => j === i ? on(v) : j < i ? dim(v) : v) }, { label: "steps", cells: [i + 1] }], text: `Stochastic: one student, then one step. This is step ${i + 1}. One epoch = 8 steps.` });
  for (let i = 0; i < 3; i++) f.push({ rows: [{ label: "mini-batch", cells: o.map((v, j) => Math.floor(j / 3) === i ? on(v) : j < i * 3 ? dim(v) : v) }, { label: "steps", cells: [i + 1] }], text: i < 2 ? `Mini-batch with groups of 3: this is step ${i + 1}.` : "The last group has only 2 students. This is normal. One epoch = 3 steps." });
  return f; } },
"One-vs-all": { frames: () => {
  const n = ["Gryffindor?", "Hufflepuff?", "Ravenclaw? ", "Slytherin? "], p = ["0.12", "0.03", "0.91", "0.34"];
  const g = (k, win) => n.map((x, i) => ({ label: x, cells: [win ? (i === 2 ? on(p[i]) : dim(p[i])) : i < k ? p[i] : i === k ? on(p[i]) : dim(" ?  ")] }));
  return [{ rows: g(-1), text: "One new student, and four models. Each model knows only one question." },
    { rows: g(0), text: "Is it a Gryffindor? The first model says 0.12." }, { rows: g(1), text: "Is it a Hufflepuff? 0.03." }, { rows: g(2), text: "Is it a Ravenclaw? 0.91." }, { rows: g(3), text: "Is it a Slytherin? 0.34. The four numbers do not add up to 1, and this is normal." },
    { rows: g(0, true), text: "Take the highest: Ravenclaw." }]; } },
/* ---------- Evaluating a model ---------- */
"Train, validation and test split": { frames: () => {
  const o = [7, 2, 9, 0, 4, 8, 1, 5, 3, 6];
  return [{ rows: [{ label: "students", cells: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }], text: "10 students, perhaps sorted by house in the file." },
    { rows: [{ label: "shuffled", cells: o.map(two) }], text: "Shuffle first, so that each part is a good mix." },
    { rows: [{ label: "train", cells: o.slice(0, 6).map(on) }, { label: "validation", cells: o.slice(6, 8).map(dim) }, { label: "test", cells: o.slice(8).map(dim) }], text: "60% to learn the thetas." },
    { rows: [{ label: "train", cells: o.slice(0, 6) }, { label: "validation", cells: o.slice(6, 8).map(on) }, { label: "test", cells: o.slice(8).map(dim) }], text: "20% to choose: which features, which learning rate. You can look many times." },
    { rows: [{ label: "train", cells: o.slice(0, 6) }, { label: "validation", cells: o.slice(6, 8) }, { label: "test", cells: o.slice(8).map(on) }], text: "20% for the final grade. Look only once, at the end." }]; } },
"Data leakage": { flow: [["Split", "first of all"], ["Learn mean, std", "train part only"], ["Prepare both", "same numbers"], ["Train", "train part"], ["Measure", "test part"]], frames: [
  [0, "Cut the data before you do anything else."], [1, "Compute the mean and the std on the train part. If you use the test part here, it is a leak."], [2, "Use these numbers on both parts."], [3, "The model learns only from the train part."], [4, "Now the test part is really new, and the result is honest."]] },
"Accuracy": { plot: { x: [0, 100], y: [0, 1], xl: "Sick people, of 100", yl: "Accuracy" }, sliders: [{ k: "n", label: "Sick people", min: 1, max: 50, step: 1, val: 5 }],
  draw: ({ n }) => ({ bars: [[0, n, 1, ""], [n, 100, 1, "on"]], hot: [[n, 1 - n / 100]], text: `A lazy model says "healthy" to everybody. It is right for ${100 - n} people of 100, so its accuracy is ${fmt(1 - n / 100)}. And it finds 0 of the ${n} sick people.` }) },
"Confusion matrix": { speed: 1600, frames: () => {
  const L = ["G", "R", "S"], real = [0, 0, 1, 2, 2, 1], guess = [0, 1, 1, 0, 0, 1], M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], f = [];
  const t = (r, c) => [{ label: "real / guess", cells: L.map((x) => op(` ${x} `)) }, ...M.map((row, i) => ({ label: L[i], cells: row.map((v, j) => i === r && j === c ? on(v) : i === j ? two(v) : v) }))];
  f.push({ rows: t(-1, -1), text: "Rows: the real house. Columns: the guess. The diagonal is for the right answers." });
  real.forEach((r, i) => { const c = guess[i]; M[r][c]++; f.push({ rows: t(r, c), text: `Student ${i + 1}: real ${L[r]}, guess ${L[c]}. ${r === c ? "Right: it goes on the diagonal." : "A mistake: it goes outside of the diagonal."}` }); });
  f.push({ rows: t(2, 0), text: "The biggest number outside of the diagonal: the model calls S students G. Look for a course that separates these two." });
  return f; } },
"Precision and recall": { plot: { x: [0, 1], y: [0, 3], xl: "Probability from the model", yl: "" }, sliders: [{ k: "l", label: "Limit", min: 0.05, max: 0.95, step: 0.05, val: 0.5 }],
  draw: ({ l }) => { const yes = [0.95, 0.88, 0.81, 0.72, 0.58, 0.42, 0.33], no = [0.04, 0.12, 0.18, 0.27, 0.38, 0.47, 0.53, 0.68, 0.77], tp = yes.filter((p) => p >= l).length, fp = no.filter((p) => p >= l).length;
    return { bars: [[l, 1, 3, "on"]].map(([a, b, h]) => [a, b, h, ""]), rings: yes.map((p) => [p, 2]), pts: no.map((p) => [p, 1]), segs: [[l, 0, l, 3]], text: `Rings are the real yes, and points are the real no. Everything on the right of the limit is called yes: ${tp + fp} cases, and ${tp} are right. Precision ${tp + fp ? fmt(tp / (tp + fp)) : "0"}, recall ${fmt(tp / 7)}.` }; } },
"F1 score": { plot: { x: [0, 1], y: [0, 1], xl: "Recall", yl: "Score" }, sliders: [{ k: "p", label: "Precision", min: 0.05, max: 1, step: 0.05, val: 0.9 }, { k: "r", label: "Recall", min: 0.05, max: 1, step: 0.05, val: 0.2 }],
  draw: ({ p, r }) => { const f = 2 * p * r / (p + r); return { fn: (x) => x > 0 ? 2 * p * x / (p + x) : 0, fn2: (x) => (p + x) / 2, hot: [[r, f]], rings: [[r, (p + r) / 2]], text: `F1 (full line) is ${fmt(f)}. The normal average (dashed line) is ${fmt((p + r) / 2)}. ${Math.abs(p - r) > 0.4 ? "One of the two numbers is low, and F1 does not hide it." : "The two numbers are close, so F1 and the average are almost the same."}` }; } },
"Overfitting and underfitting": { plot: { x: [0, 10], y: [0, 10], xl: "x", yl: "y" }, speed: 3200, frames: () => {
  const P = [[1, 2.4], [2, 5.1], [3, 5.6], [4, 7.6], [5, 7.2], [6, 7.9], [7, 6.4], [8, 5.9], [9, 3.2]], N = [[1.5, 3.7], [3.5, 6.6], [5.5, 7.6], [7.5, 5.9], [8.5, 4.6]];
  const through = (x) => P.reduce((s, [a, b], i) => s + b * P.reduce((t, [c], j) => i === j ? t : t * (x - c) / (a - c), 1), 0), good = (x) => 7.7 - 0.31 * (x - 5.2) ** 2;
  return [{ pts: P, text: "The training data: a simple curve, with some noise." }, { pts: P, fn: () => 5.7, text: "Underfitting: too simple. It is far from the points, even in the training data." },
    { pts: P, fn: through, text: "Overfitting: it passes through every point. The training error is 0. But look at its shape near the sides." },
    { pts: P, rings: N, fn: through, text: "New data arrives (rings). The complicated curve misses several of them." }, { pts: P, rings: N, fn: good, text: "The good model: not perfect on the training data, but close to the new data too." }]; } },
"Regularization (L1, L2)": { plot: { x: [-1, 5], y: [0, 10], xl: "theta1", yl: "Cost" }, sliders: [{ k: "l", label: "lambda", min: 0, max: 5, step: 0.25, val: 0 }],
  draw: ({ l }) => { const best = 3 / (1 + l); return { fn: (t) => (t - 3) ** 2 + 0.5 + l * t * t, fn2: (t) => l * t * t, hot: [[best, (best - 3) ** 2 + 0.5 + l * best * best]], text: `The dashed line is the price for a big theta. The full line is the total cost. The best theta1 is now ${fmt(best)}. ${l === 0 ? "Without a price, it is 3." : l < 2 ? "It becomes smaller." : "The price is high, so the model uses this feature very little."}` }; } },
"Cross-validation": { speed: 1500, frames: () => {
  const s = ["0.97", "0.95", "0.98", "0.96", "0.99"], f = [];
  for (let t = 0; t < 5; t++) f.push({ rows: [{ label: `turn ${t + 1}`, cells: [0, 1, 2, 3, 4].map((i) => i === t ? on("test ") : "train") }, { label: "scores", cells: s.map((v, i) => i <= t ? two(v) : dim(" ?  ")) }], text: `Turn ${t + 1}: train on 4 parts, and test on part ${t + 1}.` });
  f.push({ rows: [{ label: "scores", cells: s.map(two) }, { label: "mean", cells: [on("0.97")] }], text: "The mean of the 5 scores is more solid than one single test. Every student was tested once." });
  return f; } },
"scikit-learn basics": { flow: [["Raw data", "with holes"], ["SimpleImputer", "fills the holes"], ["StandardScaler", "same scale"], ["LogisticRegression", "learns"], ["predict", "gives a house"]], frames: [
  [0, "You give the raw table to the pipeline."], [1, "fit: it learns the medians on the train part and fills the holes."], [2, "fit: it learns the mean and the std, and then scales."], [3, "fit: it learns the thetas."], [4, "predict: new data goes through the same steps, with the numbers that were learned."]] },
/* ---------- Project ---------- */
"Rebuild the describe function by hand": { flow: [["Read the CSV", "all texts"], ["Find columns", "numeric only"], ["Remove holes", "empty texts"], ["Sort", "once per column"], ["Compute", "8 numbers"], ["Print", "straight columns"]], frames: [
  [0, "Read every row. For now, each value is a text."], [1, "Keep a column only if all its real values are numbers."], [2, "Ignore the empty texts. The count is what is left."], [3, "A sorted list gives you the min, the max and the percentiles."], [4, "Use your own functions for each number."], [5, "Print the table, and compare it with describe() of Pandas."]] },
"Draw the histogram, scatter plot and pair plot": { plot: { x: [0, 100], y: [0, 1.15], xl: "Grade", yl: "How common" }, speed: 2600, frames: [
  { fn: (x) => bell(x, 50, 12), fn2: (x) => bell(x, 52, 12), text: "Two houses in one course. They have the same place and the same shape: this course is homogeneous." },
  { fn: (x) => bell(x, 40, 12), fn2: (x) => bell(x, 60, 12), text: "Here they are a little different, but they share a big part." },
  { fn: (x) => bell(x, 28, 8), fn2: (x) => bell(x, 72, 8), text: "Here they are far from each other. This course separates the two houses." },
] },
"Choose your features and explain why": { flow: [["A course", "one at a time"], ["Same for all?", "look at the histogram"], ["A copy?", "look at the correlation"], ["Keep it", "write the reason"], ["Test without it", "still needed?"]], frames: [
  [0, "Take the courses one by one."], [1, "If the four houses have the same distribution, remove it."], [2, "If it is similar to a course that you already keep, remove it."], [3, "Keep it, and write why in your notes."], [4, "Later, train without it. If nothing changes, you do not need it."]] },
"Train one classifier per house": { flow: [["Features", "one table"], ["Gryffindor?", "thetas 1"], ["Hufflepuff?", "thetas 2"], ["Ravenclaw?", "thetas 3"], ["Slytherin?", "thetas 4"], ["Save", "one file"]], frames: [
  [0, "Fill, standardize, and add the column of ones. Do it only once."], [1, "y is 1 for Gryffindor, 0 for the others. Train."], [2, "The same table, with a new y. Train again."], [3, "Third model."], [4, "Fourth model."], [5, "Save the four lists of thetas, with the features, the mean, the std and the values for the holes."]] },
"Predict houses and save them to a CSV": { flow: [["Load the model", "one file"], ["Load students", "no houses"], ["Prepare", "saved numbers"], ["4 probabilities", "per student"], ["Highest", "one house"], ["houses.csv", "one line each"]], frames: [
  [0, "Everything that the training learned is in this file."], [1, "Read the new students. Some have holes."], [2, "Fill and standardize with the saved numbers, not with new ones."], [3, "Ask the four models."], [4, "Take the house with the highest probability."], [5, "Write one line for every student, in the same order."]] },
"Reach 98% accuracy": { flow: [["Measure", "cross-validation"], ["Find mistakes", "which students?"], ["Which houses?", "confusion matrix"], ["Change one thing", "a feature first"], ["Measure again", "better?"]], frames: [
  [0, "Measure on students that the training has not seen."], [1, "Print the students that are wrong."], [2, "See which two houses the model mixes."], [3, "Add a course that separates these two. Change only one thing at a time."], [4, "Better? Keep it. Not better? Go back, and try another idea."]] },
});
})();
