/* Diagrams for step 4. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const fmt = (n, d = 2) => (+n.toFixed(d)).toString();
const make = (h, w, f) => Array.from({ length: h }, (_, r) => Array.from({ length: w }, (_, c) => f(r, c)));
const map = (m, f) => m.map((row, r) => row.map((v, c) => f(v, r, c)));
const blank = (m) => map(m, () => "");
/* the result of a small filter; places after `n` stay empty */
const conv = (a, k, s = 1) => make(Math.floor((a.length - k.length) / s) + 1, Math.floor((a[0].length - k[0].length) / s) + 1, (r, c) => k.reduce((t, row, i) => t + row.reduce((u, w, j) => u + w * a[r * s + i][c * s + j], 0), 0));
const first = (m, n) => map(m, (v, r, c) => r * m[0].length + c < n ? v : "");
const border = (a) => make(a.length + 2, a[0].length + 2, (r, c) => (a[r - 1] || [])[c - 1] ?? 0);

/* a small leaf, 10 x 10: 0 background, 1 leaf, 2 spot */
const LEAF = ["0000000000", "0000111000", "0001111100", "0011111110", "0112211110", "0112211110", "0111111100", "0011112100", "0001111000", "0000000000"].map((r) => [...r].map(Number));
const COLOR = [[168, 166, 172], [74, 132, 50], [178, 96, 44]];
const rgb = (c) => `rgb(${c.map((v) => Math.round(Math.max(0, Math.min(255, v)))).join(",")})`;
const photo = (m, f = (c) => c) => map(m, (v) => rgb(f(COLOR[v])));
const mirror = (m) => m.map((r) => [...r].reverse());
const turned = (m) => make(m[0].length, m.length, (r, c) => m[m.length - 1 - c][r]);
const zoomed = (m) => make(10, 10, (r, c) => m[2 + Math.floor(r * 0.6)][1 + Math.floor(c * 0.6)]);
const pic = (t, m, f) => ({ t, v: photo(m, f), rgb: 1, small: 1 });
const grayPic = (t, m, f) => ({ t, v: map(m, f), gray: 1, small: 1 });

const IMG = [[1, 2, 0, 1], [0, 1, 3, 1], [2, 1, 1, 0], [1, 0, 2, 2]], K = [[1, 0], [0, 1]], OUT = conv(IMG, K);
const EDGE = make(5, 5, (r, c) => c < 3 ? 1 : 9), VERT = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
const FIVE = [[1, 0, 2, 1, 0], [0, 1, 1, 0, 2], [2, 1, 0, 1, 1], [1, 0, 1, 2, 0], [0, 2, 1, 0, 1]], ONES = make(3, 3, () => 1);
const POOL = [[1, 3, 2, 0], [4, 2, 1, 1], [0, 0, 5, 6], [1, 2, 7, 8]], BIG = [[4, 2], [2, 8]];

Object.assign(DIAGRAMS, {
/* ---------- Images ---------- */
"Pixels, channels and color spaces": { speed: 2800, frames: [
  { grids: [pic("photo, 10 × 10", LEAF)], text: "A photo is a table of pixels. Here 10 rows and 10 columns." },
  { grids: [pic("photo", LEAF), "=", grayPic("red", LEAF, (v) => COLOR[v][0]), grayPic("green", LEAF, (v) => COLOR[v][1]), grayPic("blue", LEAF, (v) => COLOR[v][2])], text: "Each pixel has 3 numbers: red, green and blue. So a photo is 3 tables, the channels. Light means a big number." },
  { rows: [{ label: "leaf pixel", cells: [74, on(132), 50] }, { label: "spot pixel", cells: [on(178), 96, 44] }], text: "In a green pixel, the second number is the biggest. In a brown one, it is the red." },
  { rows: [{ label: "in the light", cells: [74, 132, 50] }, { label: "in the shadow", cells: [dim(37), dim(66), dim(25)] }, { label: "hue", cells: [on("same"), on("same")] }], text: "In the shadow, all 3 numbers change. In HSV, the hue stays the same, so it is easier to find a color." },
] },
"OpenCV basics": { flow: [["Read the file", "imread gives BGR"], ["Check", "None if the file is missing"], ["Convert", "BGR to RGB"], ["Work", "cut, draw, transform"], ["Show or save", "imwrite wants BGR"]], frames: [
  [0, "cv2.imread reads the photo as a NumPy array. The order of the channels is blue, green, red."], [1, "A wrong path gives no error, only None. Test it at once."], [2, "cvtColor puts the channels in the usual order. Now Matplotlib shows the right colors."], [3, "To cut, write image[y, x]: first the row. But to draw, OpenCV wants (x, y)."], [4, "Convert back to BGR before imwrite."]] },
"Resize and normalize": { speed: 2700, frames: [
  { grids: [{ t: "4 × 6", v: photo(make(4, 6, (r, c) => LEAF[r + 3][c + 2])), rgb: 1 }], text: "This photo is wider than it is high. The network wants squares of one size." },
  { grids: [{ t: "6 × 6", v: make(6, 6, (r, c) => r === 0 || r === 5 ? "rgb(0,0,0)" : rgb(COLOR[LEAF[r + 2][c + 2]])), rgb: 1 }], text: "Add a border above and below. The leaf keeps its shape." },
  { grids: [{ t: "6 × 6", v: make(6, 6, (r, c) => r === 0 || r === 5 ? "rgb(0,0,0)" : rgb(COLOR[LEAF[r + 2][c + 2]])), rgb: 1 }, "→", { t: "3 × 3", v: make(3, 3, (r, c) => { const p = [0, 1].flatMap((i) => [0, 1].map((j) => { const R = r * 2 + i; return R === 0 || R === 5 ? [0, 0, 0] : COLOR[LEAF[R + 2][c * 2 + j + 2]]; })); return rgb([0, 1, 2].map((k) => p.reduce((s, q) => s + q[k], 0) / 4)); }), rgb: 1 }], text: "Resize: each new pixel is the mean of a small zone. The details become weaker." },
  { rows: [{ label: "0 to 255", cells: [0, 51, 153, 255] }, { label: "÷ 255", cells: [on(0), on(0.2), on(0.6), on(1)] }], text: "Divide by 255. Now the numbers go from 0 to 1." },
  { rows: [{ label: "0 to 1", cells: [0, 0.2, 0.6, 1] }, { label: "(x − 0.5) / 0.25", cells: [0, 0.2, 0.6, 1].map((v) => on(fmt((v - 0.5) / 0.25))) }], text: "Subtract the mean and divide by the std of the training photos, for each channel. Here 0.5 and 0.25." },
] },
"Blur, mask and contours": { speed: 2600, frames: (() => {
  const dirt = map(LEAF, (v, r, c) => v ? 1 : (r === 1 && c === 8) || (r === 8 && c === 1) ? 1 : 0);
  const edge = map(LEAF, (v, r, c) => v && [[0, 1], [1, 0], [0, -1], [-1, 0]].some(([a, b]) => !LEAF[r + a][c + b]) ? 1 : 0);
  const bw = (t, m) => grayPic(t, m, (v) => v ? 245 : 15);
  return [
    { grids: [pic("photo", LEAF)], text: "We want to know which pixels are the leaf." },
    { grids: [pic("photo", LEAF), "→", grayPic("saturation", LEAF, (v) => [20, 160, 190][v])], text: "Saturation: how strong is the color? The gray background has almost none." },
    { grids: [grayPic("saturation", LEAF, (v) => [20, 160, 190][v]), "→", bw("mask", dirt)], text: "Threshold: more than the limit is white, the rest is black. Two small errors stay. A blur before this step removes many of them." },
    { grids: [bw("mask", dirt), "→", bw("biggest zone", LEAF)], text: "Find the contours, and keep only the biggest zone." },
    { grids: [{ t: "contour", v: map(LEAF, (v, r, c) => edge[r][c] ? "var(--a)" : rgb(COLOR[v])), rgb: 1, small: 1 }], text: "The contour is the line around the leaf. From it, you get the area and the box." },
  ];
})() },
"Image as a tensor": { speed: 2600, frames: [
  { rows: [{ label: "OpenCV", cells: ["height 64", "width 64", on("channels 3")] }], text: "In NumPy and OpenCV, the channels come last." },
  { rows: [{ label: "OpenCV", cells: ["height 64", "width 64", on("channels 3")] }, { label: "PyTorch", cells: [on("channels 3"), "height 64", "width 64"] }], text: "PyTorch wants the channels first. permute(2, 0, 1) moves the axes." },
  { rows: [{ label: "reshape", cells: [dim("destroys"), dim("the image")] }, { label: "permute", cells: [on("moves"), on("the axes")] }], text: "reshape can give the same shape, but the pixels go to wrong places. Always use permute." },
  { rows: [{ label: "one image", cells: [3, 64, 64] }, { label: "batch", cells: [on(16), 3, 64, 64] }], text: "stack puts 16 images together. The first axis is now the number of images." },
  { rows: [{ label: "uint8", cells: ["0 to 255"] }, { label: "float32", cells: [on("0 to 1")] }], text: "Last step: float, divided by 255. Now the network can use it." },
] },

/* ---------- Convolutional networks ---------- */
"Convolution and filters": { speed: 2300, frames: [
  { grids: [{ t: "image", v: IMG }, { t: "filter", v: K }], text: "A small filter of 2 × 2. We will move it over the image." },
  ...[[0, 0], [0, 1], [0, 2], [1, 0]].map(([r, c], i) => ({ grids: [{ t: "image", v: IMG, hot: [r, c, 2, 2] }, { t: "filter", v: K }, "→", { t: "result", v: first(OUT, i + 1), hot: [r, c, 1, 1] }], text: `${i ? "" : "Multiply each pair, then add: "}${IMG[r][c]}×1 + ${IMG[r][c + 1]}×0 + ${IMG[r + 1][c]}×0 + ${IMG[r + 1][c + 1]}×1 = ${OUT[r][c]}${i === 0 ? "." : i === 3 ? ". At the end of the row, go down one row." : ". Move one step to the right, with the same weights."}` })),
  { grids: [{ t: "image", v: IMG }, { t: "filter", v: K }, "→", { t: "result", v: OUT }], text: "The complete result: 3 × 3. The filter had only 4 weights for all the places." },
  { grids: [{ t: "image", v: EDGE }, { t: "filter", v: VERT }, "→", { t: "result", v: conv(EDGE, VERT) }], text: "Another filter: right minus left. It gives 0 on the flat zone and 24 on the border. It is a detector of vertical borders." },
] },
"Stride and padding": { speed: 2700, frames: (() => {
  const P = border(FIVE), A = conv(FIVE, ONES), B = conv(P, ONES), C = conv(P, ONES, 2);
  return [
    { grids: [{ t: "5 × 5", v: FIVE, hot: [0, 0, 3, 3] }, "→", { t: "3 × 3", v: A, hot: [0, 0, 1, 1] }], text: "No padding, stride 1: the filter has only 3 places in each direction. The result is smaller." },
    { grids: [{ t: "5 × 5 with a border of 0", v: P, hot: [0, 0, 3, 3] }], text: "padding = 1 adds a line of zeros around the image. Now the filter can also be on the border." },
    { grids: [{ t: "with a border", v: P, hot: [0, 0, 3, 3] }, "→", { t: "5 × 5", v: B, hot: [0, 0, 1, 1] }], text: "The result has the same size as the image: (5 + 2 − 3) / 1 + 1 = 5." },
    { grids: [{ t: "stride 2: jump 2 pixels", v: P, hot: [0, 2, 3, 3] }, "→", { t: "3 × 3", v: C, hot: [0, 1, 1, 1] }], text: "stride = 2: the filter jumps 2 pixels. (5 + 2 − 3) / 2 + 1 = 3. The result is about 2 times smaller." },
  ];
})() },
"Feature maps": { speed: 2800, frames: (() => {
  const near = (r, c, a, b) => (LEAF[r + a] || [])[c + b] ?? 0;
  const map1 = map(LEAF, (v, r, c) => (v > 0) !== (near(r, c, 0, 1) > 0) ? 240 : 20), map2 = map(LEAF, (v) => v === 2 ? 240 : 20), map3 = map(LEAF, (v) => v === 1 ? 200 : 20);
  const show = (t, m) => ({ t, v: m, gray: 1, small: 1 });
  return [
    { grids: [pic("photo", LEAF)], text: "One photo with 3 channels goes into the layer." },
    { grids: [pic("photo", LEAF), "→", show("map 1", map1)], text: "Filter 1 finds vertical borders. Its result is an image: a feature map." },
    { grids: [pic("photo", LEAF), "→", show("map 1", map1), show("map 2", map2)], text: "Filter 2 finds brown. Its map is light where the spots are." },
    { grids: [pic("photo", LEAF), "→", show("map 1", map1), show("map 2", map2), show("map 3", map3)], text: "Filter 3 finds green. Three filters give three maps." },
    { rows: [{ label: "layer 1", cells: ["3 channels", op("→"), on("16 maps")] }, { label: "layer 2", cells: [on("16 channels"), op("→"), "32 maps"] }], text: "The maps of one layer are the channels of the next one. So the next filters can combine them: brown and round means a spot." },
  ];
})() },
"Pooling": { speed: 2200, frames: [
  { grids: [{ t: "map, 4 × 4", v: POOL }], text: "Max pooling cuts the map into squares of 2 × 2." },
  ...[[0, 0], [0, 1], [1, 0], [1, 1]].map(([r, c], i) => ({ grids: [{ t: "map", v: POOL, hot: [r * 2, c * 2, 2, 2] }, "→", { t: "max", v: first(BIG, i + 1), hot: [r, c, 1, 1] }], text: ["Keep only the biggest number: 4.", "Next square, no overlap: 2.", "Next one: 2.", "Last one: 8. From 16 numbers to 4."][i] })),
  { grids: [{ t: "one map", v: POOL }, "→", { t: "mean", v: [[fmt(POOL.flat().reduce((a, b) => a + b) / 16, 1)]] }], text: "Global average pooling: the mean of the whole map. One number per map, for any size of photo." },
] },
"CNN architecture": { flow: [["Photo", "3 × 32 × 32"], ["Block 1", "8 × 16 × 16"], ["Block 2", "16 × 8 × 8"], ["Block 3", "32 × 4 × 4"], ["Flatten", "512 numbers"], ["Linear", "4 scores"]], frames: [
  [0, "One photo: 3 channels of 32 × 32 pixels."], [1, "Convolution, batch norm, ReLU, pooling. 8 maps, 2 times smaller. They show borders and colors."], [2, "16 maps of 8 × 8. They show simple shapes, like circles."], [3, "32 maps of 4 × 4. They show parts of the object, like a spot with a ring."], [4, "Put all the numbers in one line: 32 × 4 × 4 = 512."], [5, "One score per class. The biggest one is the answer."]] },
"Batch normalization": { plot: { x: [-6, 14], y: [0, 1.15], xl: "Values of one channel", yl: "How many" }, speed: 3000, frames: (() => {
  const bell = (m, s) => (x) => Math.exp(-((x - m) ** 2) / (2 * s * s));
  return [
    { fn: bell(6, 3), text: "The values of one channel, over the full batch. The mean is 6 and the std is 3." },
    { fn: bell(0, 3), text: "Subtract the mean. The center is now 0." },
    { fn: bell(0, 1), text: "Divide by the std. The std is now 1." },
    { fn: bell(1, 1.5), text: "Multiply by weight and add bias. The network learns these two numbers. Here 1.5 and 1." },
    { fn: bell(0, 1), text: "For a prediction, use the saved mean and std, not those of the batch. This is why you call model.eval()." },
  ];
})() },
"Residual connections (ResNet)": { speed: 2600, frames: [
  { rows: [{ label: "x", cells: [2, 5, 1] }, { label: "F(x)", cells: [dim(0), dim(0), dim(0)] }, { label: "output", cells: [on(0), on(0), on(0)] }], text: "A normal block at the start: its weights are almost 0. The information of x is lost." },
  { rows: [{ label: "x", cells: [two(2), two(5), two(1)] }, { label: "F(x)", cells: [dim(0), dim(0), dim(0)] }, { label: "F(x) + x", cells: [on(2), on(5), on(1)] }], text: "A residual block: add x at the end. Even if F gives 0, x passes." },
  { rows: [{ label: "x", cells: [two(2), two(5), two(1)] }, { label: "F(x)", cells: ["0.5", "-1", 0] }, { label: "F(x) + x", cells: [on("2.5"), on(4), on(1)] }], text: "So F only learns the small change." },
  { rows: [{ label: "normal", cells: ["0.5", "0.5", "0.5", op("→"), on("0.125")] }], text: "Backward, in a normal network: the slopes multiply. 0.5 × 0.5 × 0.5: after 3 layers, the gradient is 8 times smaller." },
  { rows: [{ label: "residual", cells: ["1.5", "1.5", "1.5", op("→"), on(fmt(1.5 ** 3))] }], text: "With + x, each slope gets + 1: here 1.5 × 1.5 × 1.5. The gradient does not disappear, even after many layers." },
] },

/* ---------- Working with real data ---------- */
"Class imbalance": { speed: 2700, frames: [
  { rows: [{ label: "healthy", cells: [on(60)] }, { label: "Black rot", cells: [36] }, { label: "scab", cells: [28] }, { label: "rust", cells: [dim(16)] }], text: "140 photos. Rust is only 11% of them." },
  { rows: [{ label: "class", cells: ["healthy", "rot", "scab", "rust"].map(op) }, { label: "recall", cells: ["1.00", "0.94", "0.93", on("0.00")] }], text: "A bad model never says rust. Its accuracy is still 86%, but the recall of rust is 0." },
  { rows: [{ label: "healthy", cells: [60] }, { label: "Black rot", cells: [36, op("+"), two(24)] }, { label: "scab", cells: [28, op("+"), two(32)] }, { label: "rust", cells: [16, op("+"), two(44)] }], text: "Solution 1: add copies or new versions, until each class has 60." },
  { rows: [{ label: "class", cells: ["healthy", "rot", "scab", "rust"].map(op) }, { label: "weight", cells: [60, 36, 28, 16].map((n) => on(fmt(140 / (4 * n)))) }], text: "Solution 2: weights in the loss. An error on rust costs almost 4 times more than an error on healthy." },
] },
"Data augmentation": { speed: 2300, frames: [
  { grids: [pic("rust", LEAF)], text: "One photo with its label: rust." },
  { grids: [pic("rust", LEAF), "→", pic("rust", mirror(LEAF))], text: "Mirror. For the network, this is a new photo. The label stays." },
  { grids: [pic("rust", LEAF), "→", pic("rust", turned(LEAF))], text: "Turn. A leaf has no fixed direction." },
  { grids: [pic("rust", LEAF), "→", pic("rust", LEAF, (c) => c.map((v) => v * 1.3)), pic("rust", LEAF, (c) => c.map((v) => v * 0.65))], text: "More light, less light. Like another hour of the day." },
  { grids: [pic("rust", LEAF), "→", pic("rust", zoomed(LEAF))], text: "Zoom. Be careful: if the spots go out of the photo, the label is wrong." },
  { grids: [pic("rust", LEAF), "→", pic("still rust?", LEAF, (c) => [c[1], c[0], c[2]])], text: "Bad idea: exchange the colors. The color of the spots is the sign of the disease." },
] },
"Experiment tracking": { speed: 2500, frames: (() => {
  const head = { label: "run", cells: ["rate", "augment", "accuracy"].map(op) };
  const run = (n, a, b, c, best) => ({ label: `${n}`, cells: [a, b, best ? on(c) : c] });
  return [
    { rows: [head, run(1, "0.01", "no", "0.82")], text: "Run 1. Save the settings and the result in one line." },
    { rows: [head, run(1, "0.01", "no", "0.82"), run(2, two("0.003"), "no", "0.86")], text: "Run 2 changes only the rate. The score goes up, so we know why." },
    { rows: [head, run(1, "0.01", "no", "0.82"), run(2, "0.003", "no", "0.86"), run(3, "0.003", two("yes"), "0.93")], text: "Run 3 changes only the augmentation." },
    { rows: [head, run(1, "0.01", "no", "0.82"), run(2, "0.003", "no", "0.86"), run(3, "0.003", "yes", "0.93", 1)], text: "After 50 runs, the file tells you which one was the best, and how to do it again." },
  ];
})() },
"Transfer learning": { flow: [["First layers", "borders, colors"], ["Middle layers", "circles, lines"], ["Last maps", "shapes"], ["Old last layer", "6 kinds of drawings"], ["New last layer", "4 kinds of leaves"]], frames: [
  [0, "This network was already trained on another task. Its first layers find borders and colors."], [1, "The next ones find circles and lines."], [2, "All of this is useful for the leaves too. So we freeze it: no more changes."], [3, "Only the last layer knows the old classes. We throw it away."], [4, "A new last layer: 132 weights, at random. We train only these, with few photos."]] },
"Fine-tuning a pretrained model": { speed: 2800, frames: [
  { rows: [{ label: "block 1", cells: [dim("frozen")] }, { label: "block 2", cells: [dim("frozen")] }, { label: "block 3", cells: [dim("frozen")] }, { label: "new layer", cells: [on("rate 0.02")] }], text: "Phase 1: only the new layer learns. Its weights are random, so its first gradients are big." },
  { rows: [{ label: "block 1", cells: [dim("frozen")] }, { label: "block 2", cells: [dim("frozen")] }, { label: "block 3", cells: [two("rate 0.0003")] }, { label: "new layer", cells: [on("rate 0.003")] }], text: "Phase 2: unfreeze the last block. It gets a very small rate." },
  { rows: [{ label: "block 1", cells: [two("rate 0.0003")] }, { label: "block 2", cells: [two("rate 0.0003")] }, { label: "block 3", cells: [two("rate 0.0003")] }, { label: "new layer", cells: [on("rate 0.003")] }], text: "With more photos, unfreeze everything. The old knowledge changes only a little." },
  { rows: [{ label: "block 1", cells: ["rate 0.1"] }, { label: "block 2", cells: ["rate 0.1"] }, { label: "block 3", cells: ["rate 0.1"] }, { label: "result", cells: [on("knowledge lost")] }], text: "With a big rate, the old weights are destroyed. Then the pretrained network was useless." },
] },
"Grad-CAM: see what the model looks at": { speed: 2800, frames: (() => {
  const a = [[4, 0], [0, 0]], b = [[0, 0], [0, 3]];
  const heat = map(LEAF, (v, r, c) => Math.max(0, 1 - Math.hypot(r - 4.5, c - 3.5) / 3.6)), tint = map(LEAF, (v, r, c) => `color-mix(in srgb,var(--a) ${Math.round(75 * heat[r][c])}%,${rgb(COLOR[v])})`);
  return [
    { grids: [{ t: "map 1", v: a }, { t: "map 2", v: b }], text: "Forward: keep the last maps. They still know where things are." },
    { rows: [{ label: "map 1", cells: ["mean gradient", on("0.5")] }, { label: "map 2", cells: ["mean gradient", on("-1")] }], text: "Backward from the score of one class. Map 1 pushes for this class, map 2 against it." },
    { grids: [{ t: "0.5 × map 1", v: map(a, (v) => v * 0.5) }, "+", { t: "−1 × map 2", v: map(b, (v) => v && -v) }, "=", { t: "sum", v: [[2, 0], [0, -3]] }], text: "Multiply each map by its weight, and add." },
    { grids: [{ t: "sum", v: [[2, 0], [0, -3]] }, "→", { t: "ReLU, then ÷ 2", v: [[1, 0], [0, 0]], hot: [0, 0, 1, 1] }], text: "ReLU removes what is against the class. Divide by the maximum." },
    { grids: [pic("photo", LEAF), "→", { t: "heatmap on the photo", v: tint, rgb: 1, small: 1 }], text: "Make it as big as the photo. The model looked at the spot, not at the background. Good." },
  ];
})() },

/* ---------- Build ---------- */
"Show how many images each class has": { flow: [["Folder", "leaves/"], ["Sub-folders", "one per class"], ["Files", "png and jpg only"], ["Count", "one number per class"], ["Chart", "biggest first"]], frames: [
  [0, "The program receives the path of the dataset."], [1, "Each folder inside is a class. Its name is the label."], [2, "Keep only the images. Ignore text files."], [3, "60, 36, 28 and 16. Now you see the problem: the classes are not balanced."], [4, "Draw the bars from the biggest class to the smallest one."]] },
"Balance the dataset with augmentation": { speed: 2700, frames: [
  { rows: [{ label: "healthy", cells: [60] }, { label: "Black rot", cells: [36] }, { label: "scab", cells: [28] }, { label: "rust", cells: [16] }], text: "The original photos." },
  { rows: [{ label: "", cells: [op("training"), op("validation")] }, { label: "healthy", cells: [48, two(12)] }, { label: "Black rot", cells: [29, two(7)] }, { label: "scab", cells: [22, two(6)] }, { label: "rust", cells: [13, two(3)] }], text: "First, put 20% of each class away, for the validation. Do not touch them any more." },
  { rows: [{ label: "", cells: [op("training"), op(""), op("new")] }, { label: "healthy", cells: [48, op("+"), 0] }, { label: "Black rot", cells: [29, op("+"), on(19)] }, { label: "scab", cells: [22, op("+"), on(26)] }, { label: "rust", cells: [13, op("+"), on(35)] }], text: "Then make new versions of the training photos, until each class has 48." },
  { rows: [{ label: "training", cells: ["001.png"] }, { label: "validation", cells: [on("001_flip.png")] }], text: "In the other order, the same leaf can be in the two parts. The network already knows it, and your score is false." },
] },
"Extract features from the leaves": { speed: 2700, frames: [
  { grids: [pic("photo", LEAF)], text: "The question: can we describe this leaf with some numbers?" },
  { grids: [pic("photo", LEAF), "→", grayPic("mask", LEAF, (v) => v ? 245 : 15)], text: "First the mask. Everything else is calculated inside it." },
  { grids: [{ t: "box", v: map(LEAF, (v, r, c) => (r === 1 || r === 8) && c >= 1 && c <= 8 || (c === 1 || c === 8) && r >= 1 && r <= 8 ? "var(--a)" : rgb(COLOR[v])), rgb: 1, small: 1 }], text: "The box around the leaf gives the width and the height." },
  { grids: [pic("photo", LEAF), "→", grayPic("brown", LEAF, (v) => v === 2 ? 245 : v ? 90 : 15)], text: `Brown pixels: ${LEAF.flat().filter((v) => v === 2).length} of ${LEAF.flat().filter((v) => v).length} leaf pixels, so ${Math.round(100 * LEAF.flat().filter((v) => v === 2).length / LEAF.flat().filter((v) => v).length)}%.` },
  { rows: [{ label: "healthy", cells: ["brown 0%", "dark 0%"] }, { label: "rust", cells: [on("brown 6%"), "dark 0%"] }, { label: "scab", cells: ["brown 1%", on("dark 7%")] }], text: "One feature is not enough. Rust is brown, but the spots of scab are dark green." },
] },
"Train the classifier": { plot: { x: [0, 30], y: [0.3, 1.02], xl: "Epoch", yl: "Accuracy" }, speed: 3000, frames: (() => {
  const tr = (x) => 1 - 0.6 * Math.exp(-x / 5), va = (x) => 0.92 - 0.5 * Math.exp(-x / 5) + 0.035 * Math.sin(x * 1.1) - 0.00028 * Math.max(0, x - 15) ** 2;
  let best = 0; for (let x = 1; x <= 30; x++) if (va(x) > va(best)) best = x;
  const upto = (n, f) => (x) => x <= n ? f(x) : NaN;
  return [
    { fn: upto(4, va), hot: [[4, va(4)]], text: "The line is the validation accuracy. It is better than before, so copy the weights." },
    { fn: upto(best, va), hot: [[best, va(best)]], text: `Epoch ${best}: the best score until now. Copy the weights again.` },
    { fn: va, hot: [[best, va(best)]], pts: [[30, va(30)]], text: "The training continues, but the score does not get better." },
    { fn: va, fn2: tr, hot: [[best, va(best)]], text: "The dashed line is the training accuracy. It still goes up: this is overfitting." },
    { fn: va, fn2: tr, hot: [[best, va(best)]], text: `At the end, load the weights of epoch ${best}, and save them with the names of the classes and the size.` },
  ];
})() },
"Predict the disease of one leaf": { flow: [["Read", "BGR to RGB"], ["Prepare", "same size, ÷ 255"], ["Shape", "1 × 3 × 32 × 32"], ["Network", "eval mode"], ["Softmax", "probabilities"], ["Answer", "rust, 94%"]], frames: [
  [0, "Read the photo and put the channels in the right order."], [1, "Do exactly the same preparation as in the training."], [2, "The network wants a batch, so make a batch of one photo."], [3, "Load the weights from the file, and switch to evaluation mode."], [4, "Change the 4 scores into 4 probabilities."], [5, "Take the biggest one, and read its name in the file of the model."]] },
"Pass 90% accuracy on validation images": { flow: [["Train", "one run"], ["Compare", "training and validation"], ["Find the problem", "underfit or overfit?"], ["Change one thing", "and write it down"], ["Over 90%?", "if not, go back"], ["Final test", "new photos, one time"]], frames: [
  [0, "Start with a simple network and a short training."], [1, "Training 99% and validation 80%? Or both at 70%?"], [2, "A big gap means overfitting. Two low scores mean that the network did not learn enough."], [3, "More augmentation, more epochs or a smaller rate. Only one change per run."], [4, "Repeat until the validation accuracy is good, with several seeds."], [5, "At the end, test on photos that you never used. This is your honest score."]] },
});
})();
