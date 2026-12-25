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
"Pretraining and instruction tuning": { flow: [["Random weights", "it knows nothing"], ["Pretraining", "a huge quantity of text"], ["Base model", "it continues texts"], ["Instruction tuning", "questions and answers"], ["Chat model", "it answers"]], frames: [
  [0, "At the start, the next token is a random guess."], [1, "Read a text, hide the next token, guess, correct the weights. Again, billions of times."], [2, "\"What is the capital of France?\" It can continue with another question, like in a quiz."], [3, "Now it sees good examples: a question, then a good answer."], [4, "\"What is the capital of France?\" → \"The capital of France is Paris.\""]] },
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
"Stop tokens": { speed: 2000, frames: [
  { rows: [row("answer", "The")], text: "The loop writes one token at a time. When must it stop?" },
  { rows: [row("answer", "The", "capital", "is", "Havana", ".")], text: "The sentence looks finished. But the program does not understand sentences." },
  { rows: [row("answer", "The", "capital", "is", "Havana", ".", on("<|end|>"))], text: "The model writes its special end token. Stop here, and do not show this token." },
  { rows: [row("answer", "The", "…", "Havana", ".", "<|end|>", dim("I"), dim("cannot"), dim("see"))], text: "Without the stop, it continues with nonsense." },
  { rows: [row("limit 3", "The", "capital", "is", two("cut!"))], text: "The second way to stop is a limit. Then the answer is cut: tell it to your program." },
] },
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
"Hugging Face Transformers": { flow: [["Text", "\"The capital of\""], ["Tokenizer", "text to numbers"], ["Model", "numbers to logits"], ["Choice", "logits to one token"], ["Tokenizer", "numbers to text"]], frames: [
  [0, "You have a text."], [1, "The tokenizer cuts it and gives a batch of numbers: input_ids."], [2, "The model gives one line of scores for each token."], [3, "generate() takes the best token, adds it, and goes back to the model."], [4, "decode() makes a text again. The result contains the prompt too: cut it."]] },
"System, user and assistant messages": { speed: 2500, frames: [
  { rows: [row("system", on("You are a helpful assistant."))], text: "The developer writes the rules, one time." },
  { rows: [row("system", "You are a helpful assistant."), row("user", on("What is the capital of Peru?"))], text: "The person asks a question." },
  { rows: [row("system", "You are a helpful assistant."), row("user", "What is the capital of Peru?"), row("assistant", on("The capital of Peru is Lima."))], text: "The model answers. Save this answer in the list." },
  { rows: [row("system", "You are…"), row("user", "What is…"), row("assistant", "The capital…"), row("user", on("And of Cuba?"))], text: "For the next question, send everything again. Without the old messages, \"And of Cuba?\" has no sense." },
  { rows: [row("one text", two("<|system|>"), "You are…", two("<|end|>")), row("", two("<|user|>"), "What is…", two("<|end|>")), row("", two("<|assistant|>"))], text: "In the end, the template makes one text with special tokens. The last one says: your turn." },
] },
"Prompt engineering": { flow: [["Goal", "what is the work?"], ["Context", "the facts"], ["Rules", "and a way out"], ["Format", "the exact form"], ["Input", "in tags"], ["Measure", "same examples"]], frames: [
  [0, "Say who the model is and what it must do."], [1, "Give everything that it needs. It does not know your project."], [2, "Say what to do, also when there is no answer: \"say none\"."], [3, "Describe the answer exactly: one word, one line, one JSON object."], [4, "Put the text of the user between tags, so it is not mixed with the rules."], [5, "Test on the same list of examples. Change one thing, and compare."]] },
"Few-shot examples": { speed: 2700, frames: [
  { rows: [row("prompt", "lovely", "=", on("?"))], text: "Zero-shot: which answer do we want? good, A, up? The model cannot know." },
  { rows: [row("example", "happy", "=", "up"), row("example", "sad", "=", "down"), row("question", "lovely", "=", on("up"))], text: "Two examples show the labels and the pattern. A good model continues it." },
  { rows: [row("example", "happy", "=", "B"), row("example", "sad", "=", "A"), row("question", "lovely", "=", on("B"))], text: "Other examples, another answer. The weights did not change, only the text." },
  { rows: [row("example", "happy", "=", "up"), row("example", "great", "=", "up"), row("question", "awful", "=", two("up"))], text: "Bad examples: only one kind of answer. The model can learn to say always \"up\"." },
] },
"JSON Schema": { speed: 2600, frames: [
  { rows: [row("schema", "city: string", "days: integer", "city is required")], text: "The schema describes what the JSON must look like." },
  { rows: [row("data", on("city: \"Fez\""), on("days: 3")), row("result", on("right"))], text: "The two types are right." },
  { rows: [row("data", "city: \"Fez\"", two("days: \"3\"")), row("result", two("$.days is not an integer"))], text: "\"3\" with quotes is a text, not a number." },
  { rows: [row("data", "days: 3"), row("result", two("city is missing"))], text: "city is in the list \"required\". Without this list, every key is optional." },
  { rows: [row("data", "city: \"Fez\"", two("rain: true")), row("result", two("rain is unknown"))], text: "An unknown key is an error only if additionalProperties is false." },
] },
"Pydantic": { flow: [["JSON text", "from the model"], ["Parse", "is it JSON?"], ["Types", "convert or refuse"], ["Your rules", "limits, validators"], ["Object", "safe to use"]], frames: [
  [0, "A text arrives from outside. Do not trust it."], [1, "Broken JSON stops here, with a clear error."], [2, "\"3\" becomes 3 for an int. \"three\" is refused."], [3, "ge, le, patterns, and your own functions."], [4, "Now the rest of your code can use it without fear."]] },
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
"Load the small model and read its logits": { flow: [["Prompt", "system, user, turn"], ["Tokens", "a list of ids"], ["Model", "loaded one time"], ["Last line", "logits[0, -1]"], ["Your rules", "next tasks"]], frames: [
  [0, "Build the text with the template of the model."], [1, "Keep the list of ids. Add new ids to it, and do not encode everything again."], [2, "Loading is slow. Do it once, at the start of the program."], [3, "One score for each token of the vocabulary. You only need the last line."], [4, "Text in, scores out. All the project uses this function."]] },
"Describe the functions with a schema": { flow: [["File", "functions as JSON"], ["Check", "keys, types, names"], ["Clean list", "your own objects"], ["Prompt", "for the model"], ["Rules", "for your decoder"]], frames: [
  [0, "The file can have other functions at the correction. Never write their names in your code."], [1, "Missing file, broken JSON, unknown type: give a clear message."], [2, "Only one place in your code knows the format of the file."], [3, "Name, parameters and description help the model to choose."], [4, "The same names and types say which tokens are allowed."]] },
"Block every token that breaks the JSON": { speed: 2500, frames: [
  { rows: [row("form", "{\"name\": \"add\", …\"a\": ", on("number"), ", \"b\": ", on("number"), "}}")], text: "A call has fixed parts, and holes with a type." },
  { rows: [row("text", "…\"a\": ", on("3")), row("allowed", "digit", ".", ","), row("blocked", two("\""), two("x"), two("}"))], text: "In a hole for a number: digits, a point, or the comma after it. A quote is blocked." },
  { rows: [row("text", "…\"a\": ", "3", on(".")), row("allowed", "digit"), row("blocked", two(","), two("."), two("}"))], text: "After the point, only a digit is possible. \"3.\" is not a number." },
  { rows: [row("text", "…\"a\": ", "3.5", on(", \"b\": ")), row("allowed", "digit", "-")], text: "A fixed part has only one way. You can write it without the model." },
  { rows: [row("text", "…\"a\": ", "3.5", ", \"b\": ", "4", on("}}")), row("state", on("complete"))], text: "The call is complete. Stop: nothing more is allowed." },
] },
"Pick the right function for each request": { plot: { x: [0, 5], y: [0, 1.1], xl: "first token of the name", yl: "probability" }, speed: 2900, frames: (() => {
  const t = (p) => names(["add", "multiply", "greet", "Sure", "dance"], p), z = [2.6, 1.2, 0.2, 2.9, 0.5], ok = (i) => i < 3, q = soft(z).map((v, i) => ok(i) ? v : 0), s = q.reduce((a, b) => a + b, 0);
  return [{ bars: bars(soft(z), 3), tags: t(soft(z)), text: "Request: \"Can you add 4 and 9?\" The free choice of the model is \"Sure\"." }, { bars: bars(q, 0), tags: t(q), text: "Only the names of the file are allowed: add, multiply, greet." }, { bars: bars(q.map((v) => v / s), 0), tags: t(q.map((v) => v / s)), text: "Now \"add\" is the best. The rule limits the choice, and the model still chooses." }];
})() },
"Extract arguments with the right types": { speed: 2400, frames: [
  { rows: [row("request", "How much is", on("61"), "+", on("32"), "?")], text: "The values are in the request. The model must copy them." },
  { rows: [row("free", "\"a\":", two("\"61\"")), row("result", "\"61\" + \"32\"", op("="), two("6132"))], text: "Alone, the model writes texts. The JSON is valid, but the sum is wrong." },
  { rows: [row("rule", "\"a\":", "number"), row("blocked", two("\"")), row("best allowed", on("6"))], text: "The type is number, so the quote is blocked. The next best token is 6." },
  { rows: [row("value", "6", "1", on(",")), row("stop", "61 is complete, and the comma is the best")], text: "A number has no closing sign. Stop when it is complete and the model wants the comma." },
  { rows: [row("result", "61 + 32", op("="), on("93"))], text: "Real numbers. Now the function gives the right result." },
] },
"Test with empty, strange and wrong requests": { flow: [["Request", "one of many"], ["Is it a text?", "empty, wrong key"], ["Make the call", "try / except"], ["Check", "name, types"], ["Save", "result or error"]], frames: [
  [0, "Take the requests one by one."], [1, "Empty? Write an error, and do not ask the model."], [2, "The try is around ONE request. An error here cannot stop the others."], [3, "Is the name known? Are the arguments right? Trust nobody, not even your own code."], [4, "Each request has a line in the output file: a result, or a clear error."]] },
});
})();
