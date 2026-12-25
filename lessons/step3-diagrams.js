/* Diagrams for step 3. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const hi = (xs, ...is) => xs.map((v, i) => is.includes(i) ? on(v) : v);
const fmt = (n, d = 2) => (+n.toFixed(d)).toString();
const sig = (z) => 1 / (1 + Math.exp(-z));
const bell = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));
const until = (n, f) => (x) => x <= n ? f(x) : NaN;
/* the same "random" numbers at each visit */
const noise = (n, seed) => { let s = seed; const u = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: n }, () => (u() + u() + u() + u() - 2) * 1.7); };
const trainLoss = (x) => 0.66 * Math.exp(-x / 11) + 0.03, valLoss = (x) => 0.6 * Math.exp(-x / 10) + 0.12 + 0.00022 * Math.max(0, x - 20) ** 2;

Object.assign(DIAGRAMS, {
/* ---------- Neural networks ---------- */
"Neuron: weights and bias": { frames: [
  { rows: [{ label: "inputs x", cells: [2, 3] }, { label: "weights w", cells: ["0.5", "-1"] }, { label: "bias b", cells: [4] }], text: "Two inputs. Each one has its weight. The neuron also has one bias." },
  { rows: [{ label: "inputs x", cells: [on(2), 3] }, { label: "weights w", cells: [on("0.5"), "-1"] }, { label: "products", cells: [on(1)] }], text: "First input times first weight: 2 × 0.5 = 1." },
  { rows: [{ label: "inputs x", cells: [2, on(3)] }, { label: "weights w", cells: ["0.5", on("-1")] }, { label: "products", cells: [1, on(-3)] }], text: "Second one: 3 × (−1) = −3. This input says no." },
  { rows: [{ label: "products", cells: [two(1), op("+"), two(-3), op("="), on(-2)] }], text: "Add the products." },
  { rows: [{ label: "z", cells: [-2, op("+"), two(4), op("="), on(2)] }], text: "Add the bias. z = 2 is more than 0, so this neuron says yes. Without the bias, it would say no." },
] },
"Activation functions: sigmoid, tanh, ReLU": { plot: { x: [-5, 5], y: [-1.25, 2.75], xl: "z", yl: "Output" }, speed: 3200, frames: [
  { fn: (z) => z / 2, text: "No activation: a straight line. Many layers of lines are still only one line." },
  { fn: sig, fn2: (z) => sig(z) * (1 - sig(z)), text: "Sigmoid: from 0 to 1. The dashed line is its slope. It is never more than 0.25, and almost 0 on the two sides." },
  { fn: Math.tanh, fn2: (z) => 1 - Math.tanh(z) ** 2, text: "Tanh: from −1 to 1, with the center at 0. Its slope goes up to 1, but it is also almost 0 on the two sides." },
  { fn: (z) => Math.max(0, z), fn2: (z) => z > 0 ? 1 : 0, text: "ReLU: 0 on the left, z on the right. Its slope is 1 for every positive z, so the learning does not slow down." },
  { fn: (x) => Math.max(0, x) - 2 * Math.max(0, x - 1) + Math.max(0, x - 2), text: "Three ReLU neurons together make a hat. With more neurons, you can follow any curve." },
] },
"Layers: input, hidden, output": { net: { sizes: [4, 6, 6, 2] }, speed: 2600, frames: [
  { at: 0, text: "Input layer: 4 numbers, the features of one tumor. No calculation here." },
  { edge: 0, text: "Each line is one weight: 4 × 6 = 24 weights. Every neuron sees all the inputs." },
  { at: 1, text: "First hidden layer: 6 neurons, so 6 new numbers. There are also 6 biases." },
  { edge: 1, text: "6 × 6 = 36 weights to the next layer." },
  { at: 2, text: "Second hidden layer: it combines the features that the first one made." },
  { edge: 2, text: "6 × 2 = 12 weights." },
  { at: 3, text: "Output layer: one score per class. Total: 72 weights + 14 biases = 86 parameters." },
] },
"Weight initialization": { plot: { x: [0, 10], y: [0, 4], xl: "Layer", yl: "Size of the signal" }, sliders: [{ k: "s", label: "Std of the weights", min: 0.05, max: 0.25, step: 0.01, val: 0.09 }],
  draw: ({ s }) => { const r = s / Math.sqrt(2 / 100); return { fn: (l) => r ** l, segs: [[0, 1, 10, 1]], pts: Array.from({ length: 11 }, (_, l) => [l, r ** l]).filter((p) => p[1] <= 4),
    text: `100 neurons per layer. He gives sqrt(2 / 100) = 0.14. With ${fmt(s)}, the signal after 10 layers is about ${fmt(r ** 10, 3)} times its first size. ${r < 0.9 ? "It disappears." : r > 1.1 ? "It explodes." : "Good: it stays near 1."}` }; } },
"Feedforward": { net: { sizes: [2, 2, 1], names: ["x1, x2", "hidden (ReLU)", "output"] }, speed: 2400, frames: [
  { at: 0, vals: [[1, 0]], text: "The XOR network of this lesson. The input is 1 and 0." },
  { edge: 0, vals: [[1, 0]], text: "Multiply by the weights: all of them are 1. The second hidden neuron has a bias of −1." },
  { at: 1, vals: [[1, 0], [1, 0]], text: "relu(1 + 0) = 1, and relu(1 + 0 − 1) = 0." },
  { edge: 1, vals: [[1, 0], [1, 0]], text: "The output weights are 1 and −2." },
  { at: 2, vals: [[1, 0], [1, 0], [1]], text: "1 × 1 + 0 × (−2) = 1. Exactly one input is 1, so the answer is yes." },
  { at: 0, vals: [[1, 1]], text: "Now the input is 1 and 1." },
  { at: 1, vals: [[1, 1], [2, 1]], text: "relu(2) = 2, and relu(2 − 1) = 1. The second neuron sees that both are 1." },
  { at: 2, vals: [[1, 1], [2, 1], [0]], text: "2 × 1 + 1 × (−2) = 0. The answer is no. One neuron alone cannot do this." },
] },
"Softmax": { plot: { x: [0, 3], y: [0, 1], xl: "Class 0, class 1, class 2", yl: "Probability" }, sliders: [{ k: "a", label: "Score 0", min: -3, max: 5, step: 0.5, val: 2 }, { k: "b", label: "Score 1", min: -3, max: 5, step: 0.5, val: 1 }, { k: "c", label: "Score 2", min: -3, max: 5, step: 0.5, val: -1 }],
  draw: ({ a, b, c }) => { const e = [a, b, c].map(Math.exp), t = e[0] + e[1] + e[2], p = e.map((v) => v / t), best = p.indexOf(Math.max(...p));
    return { bars: p.map((v, i) => [i + 0.15, i + 0.85, v, i === best ? "on" : ""]), tags: p.map((v, i) => [i + 0.38, Math.min(0.93, v + 0.03), fmt(v)]), text: `Class ${best} has the highest score, so it has the highest probability. The sum of the three is always 1: if one goes up, the others go down.` }; } },
"Cross-entropy loss": { plot: { x: [0, 1], y: [0, 5], xl: "Probability given to the right class", yl: "Loss" }, sliders: [{ k: "p", label: "Probability", min: 0.01, max: 1, step: 0.01, val: 0.5 }],
  draw: ({ p }) => { const l = Math.max(0, -Math.log(p)); return { fn: (x) => x > 0 ? -Math.log(x) : NaN, hot: [[p, l]], segs: [[p, 0, p, l], [0, l, p, l]], text: `−log(${fmt(p)}) = ${fmt(l)}. ${p > 0.8 ? "Sure and right: almost no cost." : p > 0.4 ? "The network has some doubt." : p > 0.1 ? "It prefers a wrong class." : "Sure and wrong: a very big cost."}` }; } },
/* ---------- Training ---------- */
"Chain rule": { speed: 2400, frames: () => {
  const h = { label: "", cells: ["w", "z = w·x", "e = z − y", "L = e²"].map(op) }, v = { label: "values", cells: [3, 6, -4, 16] };
  const g = (...c) => ({ label: "slope of L", cells: c });
  return [
    { rows: [h, { label: "values", cells: [on(3), "", "", ""] }], text: "x = 2, y = 10, and the weight is 3." },
    { rows: [h, { label: "values", cells: [3, on(6), "", ""] }], text: "Forward: z = 3 × 2 = 6." },
    { rows: [h, { label: "values", cells: [3, 6, on(-4), ""] }], text: "e = 6 − 10 = −4." },
    { rows: [h, { label: "values", cells: [3, 6, -4, on(16)] }], text: "L = (−4)² = 16." },
    { rows: [h, v, g("", "", "", on(1))], text: "Now backward. The slope of L for L is 1." },
    { rows: [h, v, g("", "", on(-8), 1)], text: "The slope of e² is 2e = −8. So 1 × (−8) = −8." },
    { rows: [h, v, g("", on(-8), -8, 1)], text: "The slope of z − y is 1. So −8 × 1 = −8." },
    { rows: [h, v, g(on(-16), -8, -8, 1)], text: "The slope of w·x is x = 2. So −8 × 2 = −16. If w goes up, the loss goes down." },
  ]; } },
"Computational graph": { speed: 2400, frames: () => {
  const h = { label: "L = a·b + c", cells: ["a", "b", "c", "d = a·b", "L = d + c"].map(op) }, v = { label: "value", cells: [2, 3, 4, 6, 10] };
  const g = (...c) => ({ label: "grad", cells: c });
  return [
    { rows: [h, { label: "value", cells: [2, 3, 4, "", ""] }], text: "Three values. Nothing is computed yet." },
    { rows: [h, { label: "value", cells: [two(2), two(3), 4, on(6), ""] }], text: "Forward: d = 2 × 3 = 6. It remembers its parents, a and b." },
    { rows: [h, { label: "value", cells: [2, 3, two(4), two(6), on(10)] }], text: "L = 6 + 4 = 10. Its parents are d and c." },
    { rows: [h, v, g(0, 0, 0, 0, on(1))], text: "Backward: start with 1 at the end." },
    { rows: [h, v, g(0, 0, on(1), on(1), two(1))], text: "An addition copies the gradient to its two parents." },
    { rows: [h, v, g(on(3), 0, 1, two(1), 1)], text: "A multiplication exchanges the values: a receives b × 1 = 3." },
    { rows: [h, v, g(3, on(2), 1, two(1), 1)], text: "And b receives a × 1 = 2. Every slope is known, in one pass." },
  ]; } },
"Backpropagation": { net: { sizes: [4, 5, 5, 2] }, speed: 2400, frames: [
  { edge: "all", text: "1. Forward: the features go to the right. Keep the output A of each layer." },
  { at: 3, text: "2. The end: compare with the truth. The gradient of the scores is (P − Y) / n." },
  { edge: 2, back: true, text: "3. Gradient of the last weights: A.T @ G. Then send G back through the same weights: G @ W.T." },
  { at: 2, text: "4. Multiply by the slope of the ReLU. The neurons that gave 0 receive 0." },
  { edge: 1, back: true, text: "5. The same two formulas again, for these weights." },
  { at: 1, text: "6. The slope of the ReLU again." },
  { edge: 0, back: true, text: "7. The first weights. Now every weight has its gradient." },
  { edge: "all", text: "8. Update all the weights together, and start again with the next batch." },
] },
"Batch size": { plot: { x: [-9, 11], y: [0, 1.1], xl: "Direction that the batch gives (the right one is 1)", yl: "How common" }, sliders: [{ k: "e", label: "Batch size = 2 to the power", min: 0, max: 8, step: 1, val: 4 }],
  draw: ({ e }) => { const n = 2 ** e, s = 4 / Math.sqrt(n); return { fn: (x) => bell(x, 1, s), segs: [[1, 0, 1, 1.05]], text: `Batch of ${n}: ${Math.ceil(455 / n)} steps per epoch with 455 examples, and a noise of ${fmt(s)}. ${n < 8 ? "The direction is often wrong." : n < 128 ? "A good balance." : "Precise, but few updates."}` }; } },
"Vanishing and exploding gradients": { plot: { x: [0, 10], y: [0, 3], xl: "Layer (the gradient starts on the right)", yl: "Size of the gradient" }, sliders: [{ k: "f", label: "Factor at each layer", min: 0.2, max: 1.4, step: 0.05, val: 0.6 }],
  draw: ({ f }) => ({ bars: Array.from({ length: 10 }, (_, i) => [i + 0.1, i + 0.9, Math.min(3, f ** (9 - i)), i === 0 ? "on" : ""]), text: `Each layer multiplies the gradient by ${fmt(f)}. The first layer receives ${f ** 9 < 0.001 ? (f ** 9).toExponential(1) : fmt(f ** 9, 3)}. ${f < 0.8 ? "Vanishing: it almost does not learn." : f > 1.15 ? "Exploding: the steps are too big." : "Good: all the layers learn."}` }) },
"Momentum": { plot: { x: [-6, 11], y: [-1.6, 1.6], xl: "Flat direction", yl: "Steep direction" }, sliders: [{ k: "b", label: "Beta", min: 0, max: 0.95, step: 0.05, val: 0 }, { k: "n", label: "Number of steps", min: 1, max: 60, step: 1, val: 25 }],
  draw: ({ b, n }) => { let w = [10, 1], v = [0, 0]; const p = [w]; for (let i = 0; i < n; i++) { v = [b * v[0] + w[0], b * v[1] + 50 * w[1]]; w = [w[0] - 0.03 * v[0], w[1] - 0.03 * v[1]]; p.push(w); }
    const d = Math.hypot(...w); return { segs: p.slice(1).map((q, i) => [...p[i], ...q]), pts: p.slice(0, -1), rings: [[0, 0]], hot: [w], text: `The ring is the minimum. After ${n} steps the distance is ${fmt(d)}. ${b === 0 ? "Without momentum, the flat direction is slow." : b < 0.85 ? "The speed grows in the flat direction." : "A lot of speed: the ball can go past the minimum and come back."}` }; } },
"RMSprop": { speed: 2600, frames: () => {
  const h = { label: "", cells: ["gradient", "gradient²", "sqrt(s)", "step"].map(op) };
  return [
    { rows: [h, { label: "weight A", cells: [on("1000"), "", "", ""] }, { label: "weight B", cells: [on("0.001"), "", "", ""] }], text: "Two weights with very different gradients." },
    { rows: [h, { label: "weight A", cells: ["1000", "", "", on("10")] }, { label: "weight B", cells: ["0.001", "", "", on("0.00001")] }], text: "Normal gradient descent, rate 0.01: A jumps by 10 and B does not move. No rate is good for both." },
    { rows: [h, { label: "weight A", cells: ["1000", on("1000000"), "", ""] }, { label: "weight B", cells: ["0.001", on("0.000001"), "", ""] }], text: "RMSprop: keep a moving average s of the squares." },
    { rows: [h, { label: "weight A", cells: ["1000", "1000000", on("1000"), ""] }, { label: "weight B", cells: ["0.001", "0.000001", on("0.001"), ""] }], text: "The square root gives the usual size of each gradient." },
    { rows: [h, { label: "weight A", cells: ["1000", "1000000", "1000", on("0.01")] }, { label: "weight B", cells: ["0.001", "0.000001", "0.001", on("0.01")] }], text: "Divide the gradient by its usual size. Now the two weights move by the same amount: 0.01." },
  ]; } },
"Adam": { plot: { x: [1, 40], y: [0, 1.2], xl: "Step", yl: "Average of a gradient that is always 1" }, sliders: [{ k: "t", label: "Step", min: 1, max: 40, step: 1, val: 1 }],
  draw: ({ t }) => { const m = 1 - 0.9 ** t; return { fn: () => 1, fn2: (x) => 1 - 0.9 ** x, hot: [[t, 1]], pts: [[t, m]], segs: [[t, m, t, 1]], text: `The real average is 1. Without the correction (dashed), m is only ${fmt(m)}. Adam divides by 1 − 0.9^${t} = ${fmt(m)} and gets 1. ${t > 25 ? "Now the correction does almost nothing." : "At the start, the correction is important."}` }; } },
"Learning curves": { plot: { x: [0, 50], y: [0, 1], xl: "Epoch", yl: "Loss (dashed: validation)" }, speed: 3000, frames: [
  { fn: (x) => 0.6 * Math.exp(-x / 9) + 0.07, fn2: (x) => 0.6 * Math.exp(-x / 9) + 0.12, text: "Good: the two lines go down together and stay near each other." },
  { fn: (x) => 0.12 * Math.exp(-x / 9) + 0.55, fn2: (x) => 0.12 * Math.exp(-x / 9) + 0.58, text: "Underfitting: both stay high. Use a bigger network, more epochs or better features." },
  { fn: trainLoss, fn2: valLoss, text: "Overfitting: the training continues to go down, but the validation goes up again." },
  { fn: (x) => 0.45 + 0.25 * Math.sin(x * 1.3) * Math.cos(x * 0.45), fn2: (x) => 0.5 + 0.28 * Math.sin(x * 1.3 + 0.4) * Math.cos(x * 0.45), text: "Jumps: the learning rate is too big. Divide it by 3 or by 10." },
] },
"Early stopping": { plot: { x: [0, 11], y: [0.25, 0.65], xl: "Epoch", yl: "Validation loss" }, speed: 1500, frames: () => {
  const L = [0.6, 0.45, 0.47, 0.4, 0.38, 0.39, 0.41, 0.4]; let best = Infinity, at = 0, wait = 0;
  return L.map((v, i) => { const better = v < best; if (better) { best = v; at = i + 1; wait = 0; } else wait++;
    return { pts: L.slice(0, i + 1).map((y, k) => [k + 1, y]), hot: [[at, best]], segs: [[0, best, 11, best]], text: better ? `Epoch ${i + 1}: ${v} is the best. Copy the weights. The counter is 0.` : `Epoch ${i + 1}: ${v} is not better than ${best}. The counter is ${wait} of 3.${wait === 3 ? ` Stop, and put back the weights of epoch ${at}.` : ""}` }; }); } },
"Dropout": { net: { sizes: [3, 6, 6, 2] }, speed: 2400, frames: [
  { edge: "all", text: "The full network. In this example, p = 0.5 in the hidden layers." },
  { edge: "all", off: { "1,1": 1, "1,3": 1, "1,4": 1, "2,0": 1, "2,2": 1, "2,5": 1 }, text: "Training, step 1: some neurons are off. The others are multiplied by 2." },
  { edge: "all", off: { "1,0": 1, "1,1": 1, "1,5": 1, "2,1": 1, "2,3": 1, "2,4": 1 }, text: "Step 2: other neurons are off. No neuron can count on one particular neighbour." },
  { edge: "all", off: { "1,2": 1, "1,3": 1, "2,0": 1, "2,3": 1, "2,4": 1, "2,5": 1 }, text: "Step 3: it is random, so the number can change too." },
  { edge: "all", text: "Prediction: all the neurons work, and nothing is multiplied. In PyTorch: model.eval()." },
] },
/* ---------- PyTorch ---------- */
"Tensors": { frames: [
  { rows: [{ label: "x", cells: [1, 2, 3] }, { label: "", cells: [4, 5, 6] }], text: "A tensor with the shape (2, 3): 2 rows and 3 columns. Exactly like a NumPy array." },
  { rows: [{ label: "x", cells: [on(1), two(2), 3] }, { label: "", cells: [on(4), two(5), 6] }, { label: "mean dim=0", cells: [on("2.5"), two("3.5"), "4.5"] }], text: "dim=0 goes down: one result per column. Use it for the mean of each feature." },
  { rows: [{ label: "x", cells: [on(1), on(2), on(3), op("→"), on(6)] }, { label: "sum dim=1", cells: [4, 5, 6, op("→"), 15] }], text: "dim=1 goes to the right: one result per row. Use it for softmax and argmax." },
  { rows: [{ label: "features", cells: [two("float32")] }, { label: "class numbers", cells: [two("int64")] }, { label: "NumPy gives", cells: [on("float64")] }], text: "Be careful with the types. Turn float64 into float32 with .float()." },
  { rows: [{ label: "NumPy array", cells: ["values"] }, { label: "tensor", cells: ["values", on("device"), on("grad")] }], text: "What a tensor has more: it can be on a GPU, and it can have a gradient." },
] },
"Autograd": { flow: [["w = 3", "requires_grad"], ["w × 2", "6"], ["− 10", "−4"], ["square", "loss = 16"]], frames: [
  [0, "You ask for the slope of w with requires_grad=True."], [1, "Forward: PyTorch computes 6, and remembers that it was a multiplication."], [2, "It computes −4, and remembers the subtraction."], [3, "The loss is 16. Now you call loss.backward()."], [3, "Backward: the slope of the square is 2 × (−4) = −8."], [2, "The subtraction copies it: −8."], [1, "The multiplication by 2: −8 × 2 = −16."], [0, "w.grad is −16. The next backward() adds to it, so reset it before the next step."]] },
"nn.Module": { flow: [["x", "(32, 4)"], ["Linear", "4 → 16"], ["ReLU", "no weights"], ["Dropout", "training only"], ["Linear", "16 → 2"], ["scores", "(32, 2)"]], frames: [
  [0, "A batch of 32 examples with 4 features goes into model(x)."], [1, "The first layer: 4 × 16 weights + 16 biases = 80 parameters. The shape becomes (32, 16)."], [2, "ReLU has nothing to learn. The shape stays the same."], [3, "Dropout works only after model.train(). After model.eval() it does nothing."], [4, "The last layer: 16 × 2 + 2 = 34 parameters."], [5, "Raw scores, with no softmax. CrossEntropyLoss does it for you."]] },
"Dataset and DataLoader": { speed: 2200, frames: () => {
  const d = ["e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9"], o = [4, 9, 0, 7, 2, 5, 1, 8, 3, 6], sh = o.map((i) => d[i]);
  const row = (a, b) => ({ label: "shuffled", cells: sh.map((v, i) => i >= a && i < b ? on(v) : i < a ? dim(v) : v) });
  return [{ rows: [{ label: "Dataset", cells: d }], text: "The Dataset has 10 examples. data[3] gives e3, with its label." },
    { rows: [{ label: "Dataset", cells: d.map(dim) }, { label: "shuffled", cells: sh.map(two) }], text: "At the start of an epoch, the DataLoader makes a random order." },
    { rows: [row(0, 4), { label: "batch 1", cells: sh.slice(0, 4).map(two) }], text: "It asks for 4 examples and puts them in one tensor with the shape (4, features)." },
    { rows: [row(4, 8), { label: "batch 2", cells: sh.slice(4, 8).map(two) }], text: "The next 4." },
    { rows: [row(8, 10), { label: "batch 3", cells: sh.slice(8).map(two) }], text: "Only 2 are left: a small batch. With drop_last=True, it is not used." },
    { rows: [{ label: "epoch 2", cells: [7, 2, 5, 0, 8, 6, 9, 3, 1, 4].map((i) => two(d[i])) }], text: "At the next epoch, there is a new order." }]; } },
"Training loop": { speed: 1700, flow: [["zero_grad", "forget"], ["model(X)", "forward"], ["loss", "how wrong?"], ["backward", "gradients"], ["step", "update"]], frames: [
  [0, "Batch 1. Put the old gradients back to zero."], [1, "The model gives the scores of the batch."], [2, "The loss compares the scores with the right classes."], [3, "Autograd computes the gradient of every weight."], [4, "The optimizer changes the weights a little. The loss goes down."], [0, "Batch 2. The same five lines."], [1, "Forward."], [2, "Loss."], [3, "Backward."], [4, "Step. After all the batches, one epoch is finished: measure the validation with eval() and no_grad()."]] },
"Saving and loading a model": { flow: [["Trained model", "good weights"], ["state_dict", "names and values"], ["checkpoint.pth", "+ sizes, mean, std"], ["Build again", "the same sizes"], ["load_state_dict", "put the weights in"], ["eval()", "ready"]], frames: [
  [0, "The training is finished. The weights are only in the memory."], [1, "state_dict() gives a dictionary: one tensor for each name."], [2, "Save it with the sizes, the mean and the std, in one file."], [3, "In another program: read the sizes and build an empty model."], [4, "Copy the weights from the file into it."], [5, "Turn the dropout off with eval(). Now you can predict."]] },
"Training on a GPU": { speed: 2500, frames: [
  { rows: [{ label: "CPU", cells: ["model", "batch 1", "batch 2"] }, { label: "GPU", cells: [dim("empty")] }], text: "At the start, everything is in the memory of the computer." },
  { rows: [{ label: "CPU", cells: [dim("model"), "batch 1", "batch 2"] }, { label: "GPU", cells: [on("model")] }], text: "model.to(device): the weights go to the GPU. You do this one time." },
  { rows: [{ label: "CPU", cells: [on("batch 1"), "batch 2"] }, { label: "GPU", cells: [two("model")] }], text: "If you forget to move the batch, you get the error: expected all tensors to be on the same device." },
  { rows: [{ label: "CPU", cells: [dim("batch 1"), "batch 2"] }, { label: "GPU", cells: [two("model"), on("batch 1"), op("→"), on("loss")] }], text: "X = X.to(device): now they are together, and the GPU does the calculation." },
  { rows: [{ label: "CPU", cells: [dim("batch 1"), on("batch 2"), two("loss.item()")] }, { label: "GPU", cells: ["model"] }], text: "Bring back only a number with .item(). Then move the next batch." },
] },
/* ---------- Project ---------- */
"Split the dataset into training and validation": { speed: 2300, frames: () => {
  const a = ["M", "B", "B", "M", "B", "B", "M", "B", "B", "M", "B", "B", "M", "B", "B"];
  return [{ rows: [{ label: "all", cells: a }], text: "15 tumors: 5 malignant (M) and 10 benign (B)." },
    { rows: [{ label: "malignant", cells: Array(5).fill(two("M")) }, { label: "benign", cells: Array(10).fill("B") }], text: "Make one group per class, and shuffle each group." },
    { rows: [{ label: "malignant", cells: [on("M"), ...Array(4).fill("M")] }, { label: "benign", cells: [on("B"), on("B"), ...Array(8).fill("B")] }], text: "Take 20% of each group for the validation: 1 M and 2 B." },
    { rows: [{ label: "training", cells: ["B", "M", "B", "B", "M", "B", "B", "M", "B", "B", "M", "B"] }, { label: "validation", cells: [on("B"), on("M"), on("B")] }], text: "Shuffle again. The two parts have the same proportion: one third of M." }]; } },
"Write feedforward and backpropagation": { net: { sizes: [4, 5, 5, 2], names: ["A[0] = X", "A[1]", "A[2]", "P"] }, speed: 2300, frames: [
  { at: 0, text: "forward(X): start with A = [X]." },
  { edge: 0, text: "Z = A[0] @ W[0] + b[0], then ReLU." }, { edge: 1, text: "The loop continues with W[1]." }, { edge: 2, text: "The last layer: softmax in place of ReLU." },
  { at: 3, text: "backward(y): G = (P − Y) / n." },
  { edge: 2, back: true, text: "i = 2: dW[2] = A[2].T @ G and db[2] = G.sum(axis=0)." }, { at: 2, text: "Go back: G = (G @ W[2].T) * (A[2] > 0)." },
  { edge: 1, back: true, text: "i = 1: the same two formulas with A[1]." }, { edge: 0, back: true, text: "i = 0: dW[0] = A[0].T @ G. This is the last one, so do not go back any more." },
] },
"Train with at least two hidden layers": (() => {
  const r = noise(160, 41), P = Array.from({ length: 80 }, (_, i) => [r[2 * i], r[2 * i + 1]]).filter(([a, b]) => Math.abs(a) < 2.9 && Math.abs(b) < 2.9), bad = ([s, a]) => a > 1.33 - s * s;
  const f = { rings: P.filter(bad), pts: P.filter((p) => !bad(p)) }, miss = (g) => P.filter((p) => bad(p) !== (p[1] > g(p[0]))).length, line = (x) => 0.1 * x + 0.2, mid = (x) => 0.75 - 0.35 * x * x;
  return { plot: { x: [-3, 3], y: [-3, 3], xl: "Spots (standardized)", yl: "Radius (standardized)" }, speed: 2800, frames: [
    { ...f, text: "Rings: malignant. Points: benign. The malignant ones are above, but also on the left and on the right." },
    { ...f, fn: line, text: `A model with one straight boundary makes ${miss(line)} mistakes of ${P.length}. No line can do well here.` },
    { ...f, fn: mid, text: `With hidden layers, the boundary can bend. During the training: ${miss(mid)} mistakes.` },
    { ...f, fn: (x) => 1.33 - x * x, text: "Later, it has the right shape. (This is an ideal picture. The file also has some noise, so do not expect 100% every time.)" }] }; })(),
"Plot loss and accuracy curves": { plot: { x: [0, 50], y: [0, 0.8], xl: "Epoch", yl: "Loss (dashed: validation)" }, speed: 1500, frames: [
  ...[6, 14, 20].map((n) => ({ fn: until(n, trainLoss), fn2: until(n, valLoss), text: `Epoch ${n}: add one point to each line after every epoch. The two lines go down.` })),
  { fn: until(35, trainLoss), fn2: until(35, valLoss), text: "Epoch 35: the validation goes up again. The network starts to learn the examples by heart." },
  { fn: trainLoss, fn2: valLoss, segs: [[28, 0, 28, 0.8]], hot: [[28, valLoss(28)]], text: "At the end: mark the best epoch. These are the weights that you should keep." },
] },
"Save the network and predict from it": { flow: [["train", "program 2"], ["network.json", "W, b, mean, std"], ["load", "program 3"], ["Standardize", "saved numbers"], ["forward", "probabilities"], ["Evaluate", "binary cross-entropy"]], frames: [
  [0, "The training program finishes."], [1, "It writes the weights, the biases, the mean and the std in a file."], [2, "The prediction program starts later. It knows only this file."], [3, "It prepares the new data with the mean and the std of the file."], [4, "It uses the same forward as in the training."], [5, "It compares with the real diagnosis and prints the result."]] },
"Rebuild the same network in PyTorch to compare": { speed: 2500, frames: [
  { rows: [{ label: "your W", cells: [on(1), 2, 3] }, { label: "(2 × 3)", cells: [on(4), 5, 6] }], text: "Your W: one row per input and one column per neuron. The first neuron is the first column." },
  { rows: [{ label: "weight", cells: [on(1), on(4)] }, { label: "(3 × 2)", cells: [2, 5] }, { label: "", cells: [3, 6] }], text: "PyTorch: one row per neuron. The same numbers, turned around: W.T." },
  { rows: [{ label: "your scores", cells: [two("9"), two("12"), two("15")] }, { label: "PyTorch", cells: [two("9"), two("12"), two("15")] }], text: "For the input [1, 2], the two versions give the same scores." },
  { rows: [{ label: "scores", cells: [on("same")] }, { label: "loss", cells: [on("same")] }, { label: "gradients", cells: ["check"] }, { label: "one step", cells: ["check"] }], text: "Compare in this order. The first difference shows where the bug is." },
  { rows: [{ label: "scores", cells: [on("same")] }, { label: "loss", cells: [on("same")] }, { label: "gradients", cells: [on("same")] }, { label: "one step", cells: [on("same")] }], text: "Everything is the same, up to about 6 digits. Your backpropagation is right." },
] },
});
})();
