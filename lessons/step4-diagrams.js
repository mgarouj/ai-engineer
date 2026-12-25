/* Diagrams for step 4. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const fmt = (n, d = 2) => (+n.toFixed(d)).toString();
const make = (h, w, f) => Array.from({ length: h }, (_, r) => Array.from({ length: w }, (_, c) => f(r, c)));
const map = (m, f) => m.map((row, r) => row.map((v, c) => f(v, r, c)));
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
"Data augmentation": { speed: 2300, frames: [
  { grids: [pic("rust", LEAF)], text: "One photo with its label: rust." },
  { grids: [pic("rust", LEAF), "→", pic("rust", mirror(LEAF))], text: "Mirror. For the network, this is a new photo. The label stays." },
  { grids: [pic("rust", LEAF), "→", pic("rust", turned(LEAF))], text: "Turn. A leaf has no fixed direction." },
  { grids: [pic("rust", LEAF), "→", pic("rust", LEAF, (c) => c.map((v) => v * 1.3)), pic("rust", LEAF, (c) => c.map((v) => v * 0.65))], text: "More light, less light. Like another hour of the day." },
  { grids: [pic("rust", LEAF), "→", pic("rust", zoomed(LEAF))], text: "Zoom. Be careful: if the spots go out of the photo, the label is wrong." },
  { grids: [pic("rust", LEAF), "→", pic("still rust?", LEAF, (c) => [c[1], c[0], c[2]])], text: "Bad idea: exchange the colors. The color of the spots is the sign of the disease." },
] },
"Transfer learning": { flow: [["First layers", "borders, colors"], ["Middle layers", "circles, lines"], ["Last maps", "shapes"], ["Old last layer", "6 kinds of drawings"], ["New last layer", "4 kinds of leaves"]], frames: [
  [0, "This network was already trained on another task. Its first layers find borders and colors."], [1, "The next ones find circles and lines."], [2, "All of this is useful for the leaves too. So we freeze it: no more changes."], [3, "Only the last layer knows the old classes. We throw it away."], [4, "A new last layer: 132 weights, at random. We train only these, with few photos."]] },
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
"Extract features from the leaves": { speed: 2700, frames: [
  { grids: [pic("photo", LEAF)], text: "The question: can we describe this leaf with some numbers?" },
  { grids: [pic("photo", LEAF), "→", grayPic("mask", LEAF, (v) => v ? 245 : 15)], text: "First the mask. Everything else is calculated inside it." },
  { grids: [{ t: "box", v: map(LEAF, (v, r, c) => (r === 1 || r === 8) && c >= 1 && c <= 8 || (c === 1 || c === 8) && r >= 1 && r <= 8 ? "var(--a)" : rgb(COLOR[v])), rgb: 1, small: 1 }], text: "The box around the leaf gives the width and the height." },
  { grids: [pic("photo", LEAF), "→", grayPic("brown", LEAF, (v) => v === 2 ? 245 : v ? 90 : 15)], text: `Brown pixels: ${LEAF.flat().filter((v) => v === 2).length} of ${LEAF.flat().filter((v) => v).length} leaf pixels, so ${Math.round(100 * LEAF.flat().filter((v) => v === 2).length / LEAF.flat().filter((v) => v).length)}%.` },
  { rows: [{ label: "healthy", cells: ["brown 0%", "dark 0%"] }, { label: "rust", cells: [on("brown 6%"), "dark 0%"] }, { label: "scab", cells: ["brown 1%", on("dark 7%")] }], text: "One feature is not enough. Rust is brown, but the spots of scab are dark green." },
] },
});
})();
