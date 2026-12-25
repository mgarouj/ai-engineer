/* Diagrams for step 1. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const hi = (xs, ...is) => xs.map((v, i) => is.includes(i) ? on(v) : v);
const fmt = (n, d = 2) => (+n.toFixed(d)).toString();
const CARS = [[20, 9.1], [35, 8.45], [48, 8], [60, 7.7], [75, 6.9], [90, 6.35], [110, 5.7], [130, 4.8], [150, 4.3], [180, 3]];
const CARPLOT = { x: [0, 200], y: [0, 12], xl: "Mileage (thousand km)", yl: "Price (thousands)" };
const mse = (a, b) => CARS.reduce((s, [x, y]) => s + (a + b * x - y) ** 2, 0) / CARS.length;
const errors = (a, b) => CARS.map(([x, y]) => [x, y, x, a + b * x]);

Object.assign(DIAGRAMS, {
/* ---------- Python ---------- */
"Variables and types": { frames: [
  { rows: [{ label: "memory", cells: [dim(" "), dim(" "), dim(" ")] }], text: "Memory is empty. No variable exists yet." },
  { rows: [{ label: "price →", cells: [on("8000"), op("int")] }], text: "price = 8000. Python puts 8000 in memory and the name price points to it." },
  { rows: [{ label: "price →", cells: ["8000", op("int")] }, { label: "name →", cells: [on('"Clio"'), op("str")] }], text: 'name = "Clio". A second value, with another type.' },
  { rows: [{ label: "", cells: [dim("8000"), op("int")] }, { label: "price →", cells: [on("6800.0"), op("float")] }, { label: "name →", cells: ['"Clio"', op("str")] }], text: "price = 6800.0. The name now points to a new value, with a new type. The old value is forgotten." },
] },
"Lists, tuples, dicts, sets": { frames: [
  { rows: [{ label: "position", cells: [op("  0  "), op("  1  "), op("  2  ")] }, { label: "list", cells: ["9100", "8450", "7700"] }], text: "A list keeps the order. Each value has a position that starts at 0." },
  { rows: [{ label: "list", cells: ["9100", on("8450"), "7700"] }], text: "prices[1] goes directly to position 1." },
  { rows: [{ label: "list", cells: ["9100", "8450", "7700", on("6900")] }], text: "prices.append(6900) adds a value at the end." },
  { rows: [{ label: "tuple", cells: [two("60000"), two("7700")] }], text: "A tuple looks the same, but it is closed: you cannot change it." },
  { rows: [{ label: "dict", cells: ['"km"', op("→"), "60000"] }, { label: "", cells: [on('"price"'), op("→"), on("7700")] }], text: 'A dict goes from a key to a value: car["price"] gives 7700.' },
  { rows: [{ label: "you add", cells: ["red", "blue", dim("red")] }, { label: "set", cells: ["red", "blue"] }], text: "A set refuses duplicates. The second red changes nothing." },
] },
"Loops and comprehensions": { speed: 1500, frames: () => {
  const xs = [9000, 7000, 8000]; let total = 0;
  const f = [{ rows: [{ label: "prices", cells: xs }, { label: "total", cells: ["0"] }], text: "Before the loop: total = 0." }];
  xs.forEach((x, i) => { total += x; f.push({ rows: [{ label: "prices", cells: hi(xs, i) }, { label: "total", cells: [on(total)] }], text: `Turn ${i + 1}: price is ${x}, so total becomes ${total}.` }); });
  f.push({ rows: [{ label: "prices", cells: xs }, { label: "total", cells: [total] }, { label: "average", cells: [on(total / 3)] }], text: "After the loop, one time only: 24000 / 3 = 8000." });
  return f; } },
"Functions and arguments": { flow: [["predict(60000)", "the call"], ["mileage = 60000", "the argument"], ["10000 − 0.04 × 60000", "the body"], ["return 7600", "the result"], ["price = 7600", "back to the caller"]], frames: [
  [0, "Your program meets a call. It stops here and jumps into the function."],
  [1, "The value 60000 goes into the variable mileage. This variable lives only inside the function."],
  [2, "The body of the function runs."],
  [3, "return ends the function and sends the result back."],
  [4, "Your program continues where it stopped, with the result."]] },
"Type hints": { flow: [["You write", "average(\"hello\")"], ["Editor or mypy", "reads the hints"], ["Warning", "expected list[float]"], ["Python runs", "ignores the hints"]], frames: [
  [0, "You call the function with a text by mistake."],
  [1, "Your editor compares the call with the hint: values: list[float]."],
  [2, "It warns you now, before you run anything. This is the use of type hints."],
  [3, "Python itself does not check them. Without the editor, you would find the mistake much later."]] },
"Modules and imports": { flow: [["train.py", "you run this"], ["import model", "find the file"], ["model.py", "runs once"], ["predict", "is ready to use"]], frames: [
  [0, "You start train.py. Its __name__ is \"__main__\"."],
  [1, "The line \"from model import predict\" asks for another file."],
  [2, "Python runs model.py from top to bottom, only once. Its __name__ is \"model\", so its main() does not start."],
  [3, "The function predict now exists inside train.py."]] },
"venv and pip": { frames: [
  { rows: [{ label: "your Mac", cells: ["Python", dim("no numpy")] }], text: "At the beginning, there is only the Python of your computer." },
  { rows: [{ label: "your Mac", cells: ["Python"] }, { label: "project A", cells: [on(".venv")] }], text: "python3 -m venv .venv makes a private folder for project A." },
  { rows: [{ label: "your Mac", cells: ["Python"] }, { label: "project A", cells: [".venv", on("numpy 1.26")] }], text: "With the venv active, pip install puts numpy only in this folder." },
  { rows: [{ label: "your Mac", cells: ["Python"] }, { label: "project A", cells: [".venv", "numpy 1.26"] }, { label: "project B", cells: [".venv", on("numpy 2.1")] }], text: "Project B has its own venv, with another version. They never disturb each other." },
] },
"Reading files and CSV": { frames: [
  { rows: [{ label: "in the file", cells: ["60000,7700\\n"] }], text: "One line of the file is one text, with an invisible new line at the end." },
  { rows: [{ label: "strip()", cells: [on("60000,7700")] }], text: "strip() removes the new line." },
  { rows: [{ label: 'split(",")', cells: [on('"60000"'), on('"7700"')] }], text: "split cuts at the comma. You have two values, but they are still texts." },
  { rows: [{ label: "float()", cells: [on("60000.0"), on("7700.0")] }], text: "float() turns each one into a number. Now you can do maths." },
  { rows: [{ label: "kms", cells: ["20000.0", on("60000.0")] }, { label: "prices", cells: ["9100.0", on("7700.0")] }], text: "Add each number to its list, then continue with the next line." },
] },
"Exceptions": { flow: [["try", "float(\"abc\")"], ["ValueError", "it fails here"], ["except ValueError", "show a message"], ["continue", "the program lives"]], frames: [
  [0, "Python tries the line inside the try block."],
  [1, "\"abc\" is not a number. An exception starts, and the rest of the try block is skipped."],
  [2, "Python looks for an except with the same type, and runs it."],
  [3, "The program continues after the block. Without the except, it would stop with an error."]] },
"Classes and objects": { frames: [
  { rows: [{ label: "class Car", cells: ["km", "price", two("is_cheap()")] }], text: "The class is the plan. No car exists yet." },
  { rows: [{ label: "class Car", cells: ["km", "price", two("is_cheap()")] }, { label: "a", cells: [on("60000"), on("7700")] }], text: "a = Car(60000, 7700). __init__ fills the new object." },
  { rows: [{ label: "class Car", cells: ["km", "price", two("is_cheap()")] }, { label: "a", cells: ["60000", "7700"] }, { label: "b", cells: [on("150000"), on("4300")] }], text: "b is another object. It has its own values." },
  { rows: [{ label: "class Car", cells: ["km", "price", on("is_cheap()")] }, { label: "a", cells: ["60000", "7700"] }, { label: "b = self", cells: ["150000", on("4300")] }], text: "b.is_cheap() uses the shared method, and self is b. So it reads 4300 and answers True." },
] },
/* ---------- Data tools ---------- */
"Jupyter notebooks": { frames: [
  { rows: [{ label: "cell 1", cells: ["x = 10"] }, { label: "cell 2", cells: ["x = x * 2"] }, { label: "cell 3", cells: ["x = x + 1"] }, { label: "memory", cells: [dim("empty")] }], text: "Three cells. Nothing has run yet." },
  ...[[0, 10], [1, 20], [2, 21], [1, 42]].map(([c, v], i) => ({ rows: [...["x = 10", "x = x * 2", "x = x + 1"].map((t, j) => ({ label: `cell ${j + 1}`, cells: [j === c ? on(t) : t] })), { label: "memory", cells: [two("x = " + v)] }], text: ["Run cell 1: x is 10.", "Run cell 2: x is 20.", "Run cell 3: x is 21.", "Run cell 2 again: x is 42. The page did not change, but the memory did."][i] })),
] },
"NumPy arrays and shapes": { frames: () => {
  const T = [[60000, 7700, 4], [20000, 9100, 1], [150000, 4300, 9]], names = ["car 0", "car 1", "car 2"];
  const head = { label: "", cells: [op("   km   "), op("  price "), op("  age ")] };
  const g = (f) => [head, ...T.map((r, i) => ({ label: names[i], cells: r.map((v, j) => f(i, j) ? on(v) : v) }))];
  return [{ rows: g(() => 0), text: "shape (3, 3): 3 rows and 3 columns. One row is one car." },
    { rows: g((i) => i === 0), text: "cars[0] is the first row: one full car." },
    { rows: g((i, j) => i === 0 && j === 1), text: "cars[0, 1] is row 0, column 1: one number." },
    { rows: g((i, j) => j === 1), text: "cars[:, 1] is every row, column 1: all the prices." },
    { rows: g((i, j) => i < 2 && j < 2), text: "cars[:2, :2] is the first two rows and the first two columns." }]; } },
"Vectorized operations": { speed: 1100, frames: () => {
  const x = [2, 6, 15], y = x.map((v) => 10 - v / 2), f = [];
  x.forEach((v, i) => f.push({ rows: [{ label: "loop", cells: hi(x, i) }, { label: "result", cells: y.map((r, j) => j < i ? r : j === i ? on(r) : dim("·")) }], text: `With a loop, Python works on one value at a time: step ${i + 1}.` }));
  f.push({ rows: [{ label: "NumPy", cells: x }, { label: "result", cells: y.map(() => dim("·")) }], text: "With NumPy, you write 10 - x / 2 for the whole array." });
  f.push({ rows: [{ label: "NumPy", cells: x.map(on) }, { label: "result", cells: y.map(on) }], text: "One instruction, all the results. The loop still exists, but in fast C code." });
  return f; } },
"Broadcasting": { frames: [
  { rows: [{ label: "table (3, 2)", cells: [1, 10] }, { label: "", cells: [2, 20] }, { label: "", cells: [3, 30] }, { label: "means (2,)", cells: [on(2), on(20)] }], text: "table - means. The shapes are different: (3, 2) and (2,)." },
  { rows: [{ label: "table", cells: [1, 10, op("−"), on(2), on(20)] }, { label: "", cells: [2, 20, op("−"), dim(2), dim(20)] }, { label: "", cells: [3, 30, op("−"), dim(2), dim(20)] }], text: "Aligned on the right, 2 and 2 match. NumPy repeats the row 3 times." },
  { rows: [{ label: "result (3, 2)", cells: [on(-1), on(-10)] }, { label: "", cells: [on(0), on(0)] }, { label: "", cells: [on(1), on(10)] }], text: "Now it subtracts position by position." },
  { rows: [{ label: "guess (3, 1)", cells: [1] }, { label: "", cells: [2] }, { label: "", cells: [3] }, { label: "real (3,)", cells: [1, 2, 3] }], text: "The trap: (3, 1) and (3,). Both are repeated." },
  { rows: [{ label: "result (3, 3)", cells: [0, on(-1), on(-2)] }, { label: "", cells: [on(1), 0, on(-1)] }, { label: "", cells: [on(2), on(1), 0] }], text: "You wanted 3 numbers and you have 9. No error appears, so always check the shapes." },
] },
"Pandas DataFrame": { frames: () => {
  const T = [[20000, 9100], [60000, 7700], [110000, 5700], [150000, 4300]];
  const g = (f) => [{ label: "", cells: [op("   km   "), op("  price ")] }, ...T.map((r, i) => ({ label: `row ${i}`, cells: r.map((v, j) => f(i, j) || v) }))];
  return [{ rows: g(() => 0), text: "df is a table with names on the columns." },
    { rows: g((i, j) => j === 0 && on(T[i][0])), text: 'df["km"] takes one column.' },
    { rows: g((i, j) => j === 0 && (T[i][0] > 100000 ? on(T[i][0]) : dim(T[i][0]))), text: 'df["km"] > 100000 gives True or False for each row.' },
    { rows: g((i, j) => T[i][0] > 100000 ? two(T[i][j]) : dim(T[i][j])), text: 'df[df["km"] > 100000] keeps only the True rows.' },
    { rows: [...g((i, j) => T[i][0] > 100000 && j === 1 ? on(T[i][j]) : dim(T[i][j])), { label: "mean", cells: [on(5000)] }], text: 'Then ["price"].mean() takes the price column of these rows: (5700 + 4300) / 2 = 5000.' }]; } },
"Matplotlib: scatter and line plots": { plot: CARPLOT, frames: [
  { text: "An empty chart. The mileage goes on x and the price goes on y." },
  { hot: [CARS[0]], tags: [[26, 9.9, "20 thousand km, price 9.1"]], text: "One car is one point." },
  { pts: CARS, text: "plt.scatter draws all the cars. You can already see that the price goes down." },
  { pts: CARS, fn: (x) => 10 - 0.037 * x, text: "plt.plot adds the line of the model on the same chart." },
] },
/* ---------- Maths ---------- */
"Linear function: slope and intercept": { plot: { x: [0, 10], y: [-10, 20], xl: "x", yl: "y" },
  sliders: [{ k: "a", label: "a (intercept)", min: -10, max: 20, step: 1, val: 3 }, { k: "b", label: "b (slope)", min: -3, max: 3, step: 0.5, val: 1 }],
  draw: ({ a, b }) => ({ fn: (x) => a + b * x, hot: [[0, a]], segs: [[4, a + 4 * b, 5, a + 4 * b], [5, a + 4 * b, 5, a + 5 * b]], text: `y = ${a} + ${b}x. The big point is the intercept, ${a}. When x grows by 1, y changes by ${b}.` }) },
"Mean, variance, standard deviation": { plot: { x: [0, 10], y: [0, 4], xl: "Value", yl: "" },
  sliders: [{ k: "s", label: "Spread", min: 0.2, max: 2.2, step: 0.2, val: 1 }],
  draw: ({ s }) => { const p = [-2, -1, -0.5, 0.5, 1, 2].map((v) => 5 + v * s), sd = Math.sqrt(p.reduce((t, v) => t + (v - 5) ** 2, 0) / 6);
    return { pts: p.map((v) => [v, 2]), segs: [[5, 0.4, 5, 3.6], [5 - sd, 1.2, 5 + sd, 1.2]], tags: [[5.1, 3.5, "mean 5"], [5 + sd + 0.1, 1.15, "1 std"]], text: `The mean stays at 5. The variance is ${fmt(sd * sd)} and the std is ${fmt(sd)}. More spread means a bigger std.` }; } },
"Vectors and dot product": { speed: 1500, frames: () => {
  const a = [1, 2, 3], b = [4, 5, 6]; let t = 0;
  const f = [{ rows: [{ label: "a", cells: a }, { label: "b", cells: b }, { label: "total", cells: ["0"] }], text: "Two vectors with the same length." }];
  a.forEach((v, i) => { t += v * b[i]; f.push({ rows: [{ label: "a", cells: hi(a, i) }, { label: "b", cells: hi(b, i) }, { label: "total", cells: [on(t)] }], text: `${v} × ${b[i]} = ${v * b[i]}. The total is now ${t}.` }); });
  f.push({ rows: [{ label: "a · b", cells: [on(32)] }], text: "Many numbers go in, one number comes out." });
  return f; } },
"Matrix multiplication": { speed: 2200, frames: () => {
  const A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]], R = [["·", "·"], ["·", "·"]], f = [];
  const rows = (r, c) => [0, 1].map((i) => ({ cells: [...A[i].map((v) => i === r ? on(v) : v), op("@"), ...B[i].map((v, j) => j === c ? on(v) : v), op("="), ...R[i].map((v, j) => i === r && j === c ? on(v) : v === "·" ? dim(v) : v)] }));
  f.push({ rows: rows(-1, -1), text: "(2, 2) @ (2, 2) gives (2, 2): four dot products to do." });
  for (const r of [0, 1]) for (const c of [0, 1]) { R[r][c] = A[r][0] * B[0][c] + A[r][1] * B[1][c]; f.push({ rows: rows(r, c), text: `Row ${r} with column ${c}: ${A[r][0]} × ${B[0][c]} + ${A[r][1]} × ${B[1][c]} = ${R[r][c]}.` }); }
  return f; } },
"Derivative": { plot: { x: [-1, 7], y: [0, 18], xl: "x", yl: "f(x)" }, sliders: [{ k: "x", label: "Move x", min: -0.5, max: 6.5, step: 0.5, val: 1 }],
  draw: ({ x }) => { const f = (v) => v * v - 6 * v + 10, d = 2 * x - 6; return { fn: f, fn2: (v) => f(x) + d * (v - x), hot: [[x, f(x)]], text: `At x = ${x}, the slope is ${d}. ${d < 0 ? "Negative: the curve goes down, so move right to go lower." : d > 0 ? "Positive: the curve goes up, so move left to go lower." : "Zero: flat. This is the bottom."}` }; } },
"Partial derivative": { frames: [
  { rows: [{ label: "f(a, b)", cells: ["a²", op("+"), "3ab"] }], text: "f(a, b) = a² + 3ab. Two variables, so two partial derivatives." },
  { rows: [{ label: "change a", cells: [on("a²"), op("+"), on("3ab")] }, { label: "freeze b", cells: [two("b is a constant")] }], text: "For a: imagine that b is a fixed number, like 5." },
  { rows: [{ label: "∂f/∂a", cells: [on("2a"), op("+"), on("3b")] }], text: "a² gives 2a, and 3ab gives 3b." },
  { rows: [{ label: "freeze a", cells: [two("a is a constant")] }, { label: "change b", cells: [dim("a²"), op("+"), on("3ab")] }], text: "For b: a² has no b inside, so it does not change." },
  { rows: [{ label: "∂f/∂b", cells: [dim("0"), op("+"), on("3a")] }], text: "a² gives 0, and 3ab gives 3a." },
] },
"Gradient": { plot: { x: [-4, 4], y: [-4, 4], xl: "a", yl: "b" }, speed: 900, frames: () => {
  const f = []; let p = [3.4, 2.4]; const path = [p];
  for (let i = 0; i < 10; i++) {
    const g = [2 * p[0], 2 * p[1]];
    f.push({ pts: path.slice(0, -1), hot: [p], segs: path.slice(1).map((q, j) => [...path[j], ...q]), tags: [[0.15, -0.2, "bottom"]], text: `Seen from above, for f = a² + b². At (${fmt(p[0])}, ${fmt(p[1])}) the gradient is [${fmt(g[0])}, ${fmt(g[1])}]. We go the opposite way. Height: ${fmt(p[0] ** 2 + p[1] ** 2)}.` });
    p = [p[0] - 0.15 * g[0], p[1] - 0.15 * g[1]]; path.push(p);
  }
  return f; } },
/* ---------- Machine learning basics ---------- */
"What a model is": { flow: [["Examples", "mileage and price"], ["Training", "slow, one time"], ["theta0, theta1", "saved in a file"], ["Prediction", "fast, many times"], ["A price", "for a new car"]], frames: [
  [0, "You collect examples where the answer is known."],
  [1, "The training program looks for the numbers that make the best guesses."],
  [2, "What it learned is only two numbers. The examples are not needed anymore."],
  [3, "The prediction program loads these numbers and receives a new mileage."],
  [4, "It gives a price for a car that it has never seen."]] },
"Features and target": { frames: () => {
  const T = [[60000, 4, 7700], [20000, 1, 9100], [150000, 9, 4300]];
  const g = (f) => [{ label: "", cells: [op("   km   "), op("  age "), op("  price ")] }, ...T.map((r, i) => ({ label: `car ${i}`, cells: r.map((v, j) => f(j, v)) }))];
  return [{ rows: g((j, v) => v), text: "Each row is one example, each column is one kind of information." },
    { rows: g((j, v) => j < 2 ? on(v) : dim(v)), text: "X, the features: what you know before the guess. Shape (3, 2)." },
    { rows: g((j, v) => j === 2 ? on(v) : dim(v)), text: "y, the target: what you want to guess. Shape (3,)." }]; } },
"Hypothesis function": { flow: [["mileage", "60000"], ["× theta1", "× −0.037"], ["+ theta0", "+ 9900"], ["estimate", "7680"]], frames: [
  [0, "The mileage goes into the model."], [1, "Multiply it by theta1: 60000 × −0.037 = −2220."], [2, "Add theta0: 9900 − 2220 = 7680."], [3, "This is the estimated price. The formula never changes, only the two thetas do."]] },
"Parameters (theta0, theta1)": { plot: CARPLOT, sliders: [{ k: "a", label: "theta0", min: 0, max: 12, step: 0.2, val: 4 }, { k: "b", label: "theta1", min: -0.06, max: 0.02, step: 0.002, val: 0 }],
  draw: ({ a, b }) => { const c = mse(a, b); return { pts: CARS, fn: (x) => a + b * x, text: `Try to pass through the points. Your cost is ${fmt(c, 3)}. ${c < 0.05 ? "Excellent, you did the job of the training by hand." : c < 1 ? "Close. Try small changes." : "Still far from the points."}` }; } },
"Cost function: mean squared error": { plot: CARPLOT, sliders: [{ k: "b", label: "theta1", min: -0.08, max: 0.02, step: 0.004, val: -0.012 }],
  draw: ({ b }) => ({ pts: CARS, segs: errors(10, b), fn: (x) => 10 + b * x, text: `The vertical lines are the errors. Square each one and take the average: the cost is ${fmt(mse(10, b), 3)}. Find the theta1 with the smallest cost.` }) },
"Gradient descent": { plot: { x: [-1, 7], y: [0, 18], xl: "theta1", yl: "Cost" }, speed: 1000, frames: () => {
  const c = (t) => (t - 3) ** 2 + 1, f = []; let t = 6.6; const path = [];
  for (let i = 0; i < 12; i++) {
    const d = 2 * (t - 3);
    f.push({ fn: c, pts: [...path], hot: [[t, c(t)]], segs: [[t, 0, t, c(t)]], text: `Step ${i}: theta1 = ${fmt(t)}, cost = ${fmt(c(t))}, slope = ${fmt(d)}. ${i < 11 ? `New theta1 = ${fmt(t)} − 0.2 × ${fmt(d)}.` : "The slope is almost 0, so the steps become tiny. We are at the bottom."}` });
    path.push([t, c(t)]); t -= 0.2 * d;
  }
  return f; } },
"Learning rate": { plot: { x: [-10, 10], y: [0, 100], xl: "theta", yl: "Cost" }, sliders: [{ k: "r", label: "Learning rate", min: 0.02, max: 1.1, step: 0.04, val: 0.1 }],
  draw: ({ r }) => { const p = [[8, 64]]; for (let i = 0; i < 10; i++) { const t = p.at(-1)[0] * (1 - 2 * r); p.push([t, t * t]); }
    const shown = p.filter(([a, b]) => Math.abs(a) <= 10 && b <= 100), last = Math.abs(p.at(-1)[0]);
    return { fn: (x) => x * x, pts: shown.slice(1), hot: [p[0]], segs: p.slice(1).map((q, i) => [...p[i], ...q]), text: `10 steps from the big point. ${r > 1 ? "Too big: each step goes further from the bottom. It explodes." : last > 1.5 ? r < 0.5 ? "Too small: after 10 steps it is still far from the bottom." : "Too big: it jumps from one side to the other, and goes down slowly." : "Good: it arrives near the bottom."}` }; } },
"Epochs and convergence": { plot: CARPLOT, speed: 450, frames: () => {
  const m = 89.8, s = 48.7, f = []; let a = 0, b = 0;
  for (let e = 0; e <= 40; e++) {
    const t1 = b / s, t0 = a - t1 * m;
    if (e < 12 || e % 4 === 0) f.push({ pts: CARS, fn: (x) => t0 + t1 * x, text: `Epoch ${e}: cost ${fmt(mse(t0, t1), 3)}. ${e < 5 ? "Big changes at the beginning." : e < 24 ? "The changes become smaller." : "Almost nothing moves. The model has converged."}` });
    let g0 = 0, g1 = 0; for (const [x, y] of CARS) { const z = (x - m) / s, r = a + b * z - y; g0 += r / CARS.length; g1 += r * z / CARS.length; }
    a -= 0.18 * g0; b -= 0.18 * g1;
  }
  return f; } },
"Feature scaling (normalization)": { frames: [
  { rows: [{ label: "km", cells: [20000, 90000, 150000] }, { label: "gradient", cells: [two("gigantic")] }], text: "The mileage is a big number. It multiplies the error, so the gradient is gigantic and the training explodes." },
  { rows: [{ label: "km", cells: [20000, 90000, 150000] }, { label: "− mean", cells: [on(-66667), on(3333), on(63333)] }], text: "Step 1: subtract the mean, 86667. The center is now 0." },
  { rows: [{ label: "− mean", cells: [-66667, 3333, 63333] }, { label: "÷ std", cells: [on("-1.25"), on("0.06"), on("1.19")] }], text: "Step 2: divide by the std, 53125. All the values are now small." },
  { rows: [{ label: "training", cells: [on("t0 = 6583"), on("t1 = -1965")] }], text: "Step 3: train with these small numbers. A normal learning rate works." },
  { rows: [{ label: "theta1", cells: ["t1 / std", op("="), on("-0.037")] }, { label: "theta0", cells: ["t0 - theta1 × mean", op("="), on("9789")] }], text: "Step 4: convert the thetas back, so you can use a normal mileage again." },
] },
"R² score": { plot: CARPLOT, sliders: [{ k: "b", label: "Turn the line", min: -0.08, max: 0.02, step: 0.004, val: -0.02 }],
  draw: ({ b }) => { const mx = CARS.reduce((s, c) => s + c[0], 0) / 10, my = CARS.reduce((s, c) => s + c[1], 0) / 10, a = my - b * mx;
    const r = 1 - mse(a, b) / (CARS.reduce((s, c) => s + (c[1] - my) ** 2, 0) / 10);
    return { pts: CARS, fn: (x) => a + b * x, fn2: () => my, segs: errors(a, b), text: `The dashed flat line always answers the average. R² of your line: ${fmt(r)}. ${r > 0.95 ? "Very good." : r > 0.02 ? "Better than the average." : r > -0.02 ? "The same as the average." : "Worse than the average."}` }; } },
/* ---------- Project ---------- */
"Read and plot the dataset": { flow: [["Open the file", "does it exist?"], ["Read a row", "two texts"], ["Is it valid?", "numbers, 0 or more"], ["Keep it", "add to the lists"], ["Look at it", "scatter chart"]], frames: [
  [0, "Open data.csv. If it is missing, show a clear message."], [1, "Take the rows one by one."], [2, "Turn both values into numbers. A bad row is ignored, and you go to the next one."], [3, "A good row goes into the two lists."], [4, "Draw the points before any training. Your eyes find problems that numbers hide."]] },
"Bonus: draw the regression line over the data": { plot: CARPLOT, frames: [
  { pts: CARS, text: "First, the cars: plt.scatter." },
  { pts: CARS, hot: [[20, 9.17], [180, 2.88]], text: "Compute the price for the smallest and the biggest mileage. Two points are enough for a line." },
  { pts: CARS, hot: [[20, 9.17], [180, 2.88]], segs: [[20, 9.17, 180, 2.88]], text: "Connect them with plt.plot. The line covers all the cars." },
  { pts: CARS, segs: errors(9.957, -0.0393), fn: (x) => 9.957 - 0.0393 * x, text: "The small vertical lines are the errors. After a good training, they are short." },
] },
"Bonus: calculate the precision of your model": { flow: [["data and thetas", "from the two files"], ["guess", "one per car"], ["errors", "guess − real"], ["MAE, RMSE, R²", "three numbers"]], frames: [
  [0, "Load the cars and the thetas."], [1, "Estimate the price of every car."], [2, "Compare each estimate with the real price."], [3, "Summarize all the errors in three numbers that you can explain."]] },
"Write the training program with gradient descent": { flow: [["load_data", "km and prices"], ["scale", "small numbers"], ["gradient descent", "1000 epochs"], ["convert back", "normal km"], ["save", "theta0, theta1"]], frames: [
  [0, "Read the file and refuse bad rows."], [1, "Scale the mileage with its mean and std."], [2, "Guess, compute the errors, move both thetas. Repeat."], [3, "Turn the thetas into thetas for normal km."], [4, "Write them in a file for the prediction program."]] },
"Save theta0 and theta1 to a file": { flow: [["train.py", "learns"], ["thetas.json", "two numbers"], ["predict.py", "guesses"]], frames: [
  [0, "The training program finishes. Its memory will disappear."], [1, "It writes the two numbers in a file first."], [2, "The prediction program starts later, even another day, and reads the file."]] },
"Write the program that asks for a mileage and gives a price": { flow: [["Ask", "input()"], ["Is it a number?", "float()"], ["Is it 0 or more?", "a test"], ["Compute", "theta0 + theta1 × km"], ["Print", "the price"]], frames: [
  [0, "Ask for the mileage."], [1, "If float() fails, show a message and ask again."], [2, "If it is negative, ask again too."], [3, "Now the value is safe. Use the thetas from the file."], [4, "Print the price. Show 0 if it is negative."]] },
});
})();
