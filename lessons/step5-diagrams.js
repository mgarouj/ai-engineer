/* Diagrams for step 5. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const soft = (z, T = 1) => { const m = Math.max(...z), e = z.map((v) => Math.exp((v - m) / T)), s = e.reduce((a, b) => a + b, 0); return e.map((v) => v / s); };
const f2 = (v) => v.toFixed(2);
const make = (h, w, f) => Array.from({ length: h }, (_, r) => Array.from({ length: w }, (_, c) => f(r, c)));
const row = (label, ...cells) => ({ label, cells });
const bars = (p, hot = -1) => p.map((v, i) => [i + 0.1, i + 0.9, v, i === hot ? "on" : ""]);
const names = (words, p) => words.map((w, i) => [i + 0.12, p[i] + 0.03, w]);          // above each bar

Object.assign(DIAGRAMS, {
/* ---------- How language models work ---------- */
"Tokens and tokenization (BPE)": { speed: 2400, frames: [
  { rows: [row("lowest", "l", "o", "w", "e", "s", "t"), row("newest", "n", "e", "w", "e", "s", "t")], text: "BPE starts with letters. Which two neighbours are together most often?" },
  { rows: [row("lowest", "l", "o", "w", on("es"), "t"), row("newest", "n", "e", "w", on("es"), "t")], text: "e and s: join them everywhere. Now \"es\" is one piece." },
  { rows: [row("lowest", "l", "o", "w", on("est")), row("newest", "n", "e", "w", on("est"))], text: "Next, es and t become \"est\"." },
  { rows: [row("lowest", on("low"), "est"), row("newest", "n", "e", "w", "est")], text: "After more texts with the word low: l, o, w become \"low\"." },
  { rows: [row("pieces", "low", "est"), row("numbers", on(812), on(305))], text: "At the end, each piece has a number. The model reads only these numbers." },
] },
"Embeddings": { plot: { x: [-5, 9], y: [-1, 9], xl: "first number", yl: "second number" }, speed: 2500, frames: [
  { hot: [[4, 3]], segs: [[0, 0, 4, 3]], tags: [[4.2, 3.2, "cat"]], text: "Each word is a list of numbers. With 2 numbers, we can draw it: an arrow from 0." },
  { hot: [[4, 3]], pts: [[8, 7]], segs: [[0, 0, 4, 3], [0, 0, 8, 7]], tags: [[4.2, 2.4, "cat"], [7.4, 7.5, "dog"]], text: "dog has almost the same direction as cat: the cosine is 0.997." },
  { hot: [[4, 3]], pts: [[8, 7], [-3, 4], [-4, 2]], segs: [[0, 0, 4, 3], [0, 0, 8, 7], [0, 0, -3, 4], [0, 0, -4, 2]], tags: [[4.2, 2.4, "cat"], [7.4, 7.5, "dog"], [-3.4, 4.5, "car"], [-4.8, 1.2, "bus"]], text: "car and bus are together, in another zone. Near means: used in the same way." },
] },
"Positional encoding": { plot: { x: [0, 20], y: [-1.2, 1.2], xl: "position in the text", yl: "number to add" }, sliders: [{ k: "p", label: "position", min: 0, max: 20, step: 1, val: 3 }], draw: ({ p }) => ({
  fn: (x) => Math.sin(x), fn2: (x) => Math.sin(x / 4), hot: [[p, Math.sin(p)], [p, Math.sin(p / 4)]],
  text: `Position ${p} receives ${f2(Math.sin(p))} from the fast wave and ${f2(Math.sin(p / 4))} from the slow one. Together, the waves give a different line of numbers for each place.` }) },
"Attention": { speed: 2700, frames: [
  { rows: [row("tokens", "The", "cat", "sleeps", "because", on("it"))], text: "The model reads \"it\". What is \"it\"? The token looks at all the tokens before it." },
  { rows: [row("tokens", "The", "cat", "sleeps", "because", "it"), row("scores", 0.2, 3.1, 0.9, 0.1, 1.2)], text: "Step 1: one score for each token. A big score means: this one is important for me." },
  { rows: [row("tokens", "The", "cat", "sleeps", "because", "it"), row("weights", ...soft([0.2, 3.1, 0.9, 0.1, 1.2]).map((v, i) => i === 1 ? on(f2(v)) : f2(v)))], text: "Step 2: softmax. The weights are between 0 and 1, and their sum is 1." },
  { rows: [row("weights", ...soft([0.2, 3.1, 0.9, 0.1, 1.2]).map(f2)), row("new it", on("a lot of cat"), "a little of the others")], text: "Step 3: add the vectors with these weights. Now \"it\" contains information about the cat." },
  { grids: [{ t: "who looks (line) at whom (column)", v: make(5, 5, (r, c) => { if (c > r) return 0; const s = [[1], [1, 2], [0.5, 2.5, 1], [0.2, 1, 2, 1], [0.2, 3.1, 0.9, 0.1, 1.2]][r]; return +soft(s)[c].toFixed(2); }), heat: true }], text: "All the tokens do it at the same time. The top right is 0: nobody can look at the future." },
] },
"Queries, keys and values": { speed: 2700, frames: [
  { rows: [row("token", on("it")), row("query", "2", "0")], text: "The query: what am I looking for?" },
  { rows: [row("query", "2", "0"), row("key of cat", on("2"), on("0")), row("key of because", "0", "2")], text: "Each token has a key: what do I offer? Compare the query with each key." },
  { rows: [row("cat", "2×2 + 0×0", op("="), on("4")), row("because", "2×0 + 0×2", op("="), "0")], text: "A dot product gives the scores: 4 and 0." },
  { rows: [row("÷ √2", on("2.83"), "0"), row("softmax", on("0.94"), "0.06")], text: "Divide by √d, then softmax. Here d = 2." },
  { rows: [row("value of cat", "10"), row("value of because", "50"), row("result", "0.94 × 10 + 0.06 × 50", op("="), on("12.2"))], text: "The keys only choose. The answer is made of the values." },
] },
"Multi-head attention": { speed: 2600, frames: [
  { rows: [row("one token", 3, 1, 4, 1, 5, 9, 2, 6)], text: "A token with 8 numbers." },
  { rows: [row("head 1", on(3), on(1), on(4), on(1)), row("head 2", two(5), two(9), two(2), two(6))], text: "Cut it into 2 heads of 4 numbers. The number of tokens does not change." },
  { rows: [row("head 1 looks at", "The", on("cat"), "sleeps"), row("head 2 looks at", "The", "cat", two("sleeps"))], text: "Each head does its own attention. Two heads can look at two different things." },
  { rows: [row("join", on(2), on(7), on(1), on(8), two(2), two(8), two(1), two(8))], text: "Put the results next to each other: 8 numbers again. A last layer mixes them." },
] },
"Transformer block": { flow: [["x", "10 tokens × 64"], ["norm", "each token alone"], ["attention", "tokens talk together"], ["+ x", "residual"], ["norm", "again"], ["MLP", "each token thinks"], ["+ x", "residual"]], frames: [
  [0, "The block receives one vector for each token."], [1, "The normalization keeps the numbers in a good size."], [2, "Attention: each token takes information from the others."], [3, "Add the old x. Nothing is lost, and the gradient has a direct way back."], [4, "Normalize again."], [5, "The MLP works on each token alone. It has most of the weights."], [6, "Add again. The shape is the same as at the start, so the next block can follow."]] },
"Context window": { speed: 2300, frames: [
  { rows: [row("window: 100", on("system 15"), "old 30", "25", "20", "new 10"), row("answer", two("20"))], text: "All together: 120 tokens. The window has only 100, and the answer needs 20 of them." },
  { rows: [row("keep", on("system 15"), on("new 10"))], text: "The system message always stays. Then start with the newest message." },
  { rows: [row("keep", on("system 15"), on("20"), on("new 10"))], text: "Go back in time. 15 + 20 + 10 = 45: it fits." },
  { rows: [row("keep", on("system 15"), on("25"), on("20"), on("new 10")), row("lost", dim("old 30"))], text: "70 with the next one. The oldest does not fit in 80, so the model will never see it." },
] },
"Hallucination": { plot: { x: [0, 5], y: [0, 1.1], xl: "next word", yl: "probability" }, speed: 3000, frames: [
  { bars: bars([0.02, 0.95, 0.01, 0.01, 0.01], 1), tags: names(["Rome", "Paris", "Lima", "Oslo", "no idea"], [0.02, 0.95, 0.01, 0.01, 0.01]), text: "First an easy question, the capital of France. The model is sure, and it is right." },
  { bars: bars([0.24, 0.21, 0.27, 0.25, 0.03]), tags: names(["Rome", "Paris", "Lima", "Oslo", "no idea"], [0.24, 0.21, 0.27, 0.25, 0.03]), text: "Atlantis does not exist. All the cities are possible, and \"no idea\" was almost never in the training." },
  { bars: bars([0.24, 0.21, 0.27, 0.25, 0.03], 2), tags: names(["Rome", "Paris", "Lima", "Oslo", "no idea"], [0.24, 0.21, 0.27, 0.25, 0.03]), text: "It must take one: Lima. The sentence looks perfect, and it is false. Probable is not true." },
] },
/* ---------- Generating text ---------- */
"Logits": { plot: { x: [0, 4], y: [0, 1.1], xl: "token", yl: "probability" }, sliders: [{ k: "a", label: "logit of yes", min: -3, max: 5, step: 0.5, val: 2 }, { k: "b", label: "logit of no", min: -3, max: 5, step: 0.5, val: 1 }], draw: ({ a, b }) => { const p = soft([a, b, 0.5, -1]); return {
  bars: bars(p, p.indexOf(Math.max(...p))), tags: names(["yes", "no", "maybe", "car"], p), text: `Softmax changes the scores into probabilities: yes ${f2(p[0])}, no ${f2(p[1])}, maybe ${f2(p[2])}, car ${f2(p[3])}. If one grows, the others become smaller, because the sum is always 1.` }; } },
"Greedy decoding": { speed: 2400, frames: [
  { rows: [row("text", "The", "capital", "of", "Peru", "is"), row("next", on("Lima 0.93"), "Rome 0.03", "a 0.01")], text: "The model gives a score to each token. Take the best one." },
  { rows: [row("text", "The", "capital", "of", "Peru", "is", on("Lima")), row("next", on(". 0.98"), "and 0.01", "! 0.01")], text: "Add it to the text, and ask again with the longer text." },
  { rows: [row("text", "The", "capital", "of", "Peru", "is", "Lima", on("."))], text: "And again. The model writes only one token each time." },
  { rows: [row("greedy", "the 0.6", "sun 0.4", op("="), "0.24"), row("better", "a 0.4", "cat 0.9", op("="), on("0.36"))], text: "The best token now is not always the start of the best sentence." },
] },
"Temperature, top-k, top-p": { plot: { x: [0, 5], y: [0, 1.1], xl: "next token", yl: "probability" }, sliders: [{ k: "T", label: "temperature", min: 0.2, max: 3, step: 0.1, val: 1 }, { k: "k", label: "top-k", min: 1, max: 5, step: 1, val: 5 }], draw: ({ T, k }) => { let p = soft([3, 2, 1.4, 0.4, -1], T).map((v, i) => i < k ? v : 0); const s = p.reduce((a, b) => a + b, 0); p = p.map((v) => v / s); return {
  bars: bars(p, 0), tags: names(["sunny", "cold", "rainy", "windy", "purple"], p), text: `${T < 0.7 ? "Low temperature: almost always the best token." : T > 1.6 ? "High temperature: strange tokens become possible." : "Near 1: the probabilities of the model."} ${k < 5 ? `Top-k = ${k}: the other tokens are impossible.` : "All the tokens are possible."}` }; } },
"Finite-state machine": { speed: 1900, frames: (() => {
  const S = ["start", "sign", "whole", "point", "decimal"], f = (read, at, text) => ({ rows: [row("text", ...(read ? [...read] : ["(empty)"])), row("state", ...S.map((s) => s === at ? on(s) : dim(s)))], text });
  return [f("", "start", "A machine for numbers. It is always in one state. Now nothing is read."), f("-", "sign", "The sign \"-\" goes to the state sign. Here, a digit must follow. The text is not finished."), f("-4", "whole", "A digit. -4 is a complete number: we could stop here."), f("-4.", "point", "A point. \"-4.\" is not a number yet: not finished."), f("-4.5", "decimal", "A digit after the point: complete again."),
    { rows: [row("text", "-", "4", ".", "5", two(".")), row("state", ...S.map(dim), two("wrong"))], text: "A second point? The state decimal has no rule for it. The text is wrong, and nothing can save it." }];
})() },
"Constrained decoding": { plot: { x: [0, 5], y: [0, 1.1], xl: "first token of the answer", yl: "probability" }, speed: 2900, frames: (() => {
  const t = (p) => names(["Sure", "Here", "{\"", "The", "'"], p), z = [3.4, 1.8, 2.3, 0.6, 0.1];
  return [{ bars: bars(soft(z), 0), tags: t(soft(z)), text: "We want JSON. But the best token of the model is \"Sure\"." }, { bars: bars(soft(z).map((v, i) => i === 2 ? v : 0), 2), tags: t(soft(z).map((v, i) => i === 2 ? v : 0)), text: "The rule: a JSON object starts with {. Give −∞ to the logits of all the other tokens." }, { bars: bars([0, 0, 1, 0, 0], 2), tags: t([0, 0, 1, 0, 0]), text: "After softmax, only the good token is left, with a probability of 1. Do the same for each token." }];
})() },
/* ---------- Using models ---------- */
"Function calling": { flow: [["Question", "What is 412 + 78?"], ["Model", "chooses a function"], ["Call", "add_numbers(412, 78)"], ["Your code", "checks and runs"], ["Result", "490"], ["Model", "writes the answer"]], frames: [
  [0, "You send the question with the list of the functions."], [1, "The model does not calculate. It finds the right function and the numbers."], [2, "It writes this as JSON. It is only a text: nothing happened yet."], [3, "Your code checks the name and the arguments, and calls the real function."], [4, "Send the result back as a message."], [5, "\"412 + 78 is 490.\" Python made the sum, the model made the sentence."]] },
"Quantization": { plot: { x: [-1.5, 1.5], y: [-1.5, 1.5], xl: "real weight", yl: "saved weight" }, sliders: [{ k: "bits", label: "bits", min: 2, max: 8, step: 1, val: 3 }], draw: ({ bits }) => { const b = 2 ** (bits - 1) - 1, s = 1.4 / b; return {
  fn: (x) => Math.max(-b, Math.min(b, Math.round(x / s))) * s, fn2: (x) => x, text: `${bits} bits: ${2 * b + 1} different values. The biggest error is ${(s / 2).toFixed(3)}. ${bits < 4 ? "The steps are big: the model can lose its knowledge." : bits < 7 ? "The steps are small, and the model needs much less memory." : "The stairs are almost a line."}` }; } },
"LoRA fine-tuning": { speed: 2700, frames: [
  { rows: [row("W", dim("1000 × 1000"), op("="), "1,000,000 weights")], text: "One big table of the model. Freeze it: it will not change." },
  { rows: [row("W", dim("1000 × 1000"), op("="), "1,000,000 frozen"), row("A × B", on("1000 × 8"), on("8 × 1000"), op("="), on("16,000 learn"))], text: "Add two small tables next to it. Only these two learn." },
  { rows: [row("start", "x W", op("+"), dim("0")), row("why?", "B is full of zeros")], text: "At the start, B is zero. So the model gives exactly the same answers as before." },
  { rows: [row("after", "x W", op("+"), on("x A B"))], text: "Training changes A and B. Together they add a small correction." },
  { rows: [row("merge", on("W + A B"), op("="), "one table again")], text: "At the end, add the correction to W. The model is as fast as before." },
] },
/* ---------- build ---------- */
"Block every token that breaks the JSON": { speed: 2500, frames: [
  { rows: [row("form", "{\"name\": \"add\", …\"a\": ", on("number"), ", \"b\": ", on("number"), "}}")], text: "A call has fixed parts, and holes with a type." },
  { rows: [row("text", "…\"a\": ", on("3")), row("allowed", "digit", ".", ","), row("blocked", two("\""), two("x"), two("}"))], text: "In a hole for a number: digits, a point, or the comma after it. A quote is blocked." },
  { rows: [row("text", "…\"a\": ", "3", on(".")), row("allowed", "digit"), row("blocked", two(","), two("."), two("}"))], text: "After the point, only a digit is possible. \"3.\" is not a number." },
  { rows: [row("text", "…\"a\": ", "3.5", on(", \"b\": ")), row("allowed", "digit", "-")], text: "A fixed part has only one way. You can write it without the model." },
  { rows: [row("text", "…\"a\": ", "3.5", ", \"b\": ", "4", on("}}")), row("state", on("complete"))], text: "The call is complete. Stop: nothing more is allowed." },
] },
});
})();
