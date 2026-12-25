/* Diagrams for step 6. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const f2 = (v) => v.toFixed(2);
const row = (label, ...cells) => ({ label, cells });
const bars = (p, hot = -1) => p.map((v, i) => [i + 0.1, i + 0.9, v, i === hot ? "on" : ""]);
const names = (words, p, up = 0.03) => words.map((w, i) => [i + 0.12, p[i] + up, w]);

Object.assign(DIAGRAMS, {
/* ---------- Search ---------- */
"Why RAG exists": { flow: [["Question", "Can I return my shoes?"], ["Search", "in your documents"], ["Sources", "the best 3 pieces"], ["Prompt", "question + sources"], ["Model", "reads and answers"]], frames: [
  [0, "The model was never trained on the rules of your shop. Alone, it can only invent."], [1, "So first, your program searches. This part is normal code."], [2, "It finds the pieces of text that probably contain the answer."], [3, "Put them in the prompt, with the question."], [4, "Now the model does not need to remember. It reads, and answers with the source."]] },
"Chunk overlap": { speed: 2500, frames: [
  { rows: [row("text", 1, 2, 3, on(4), on(5), 6, 7, 8)], text: "Eight sentences. The answer is in the sentences 4 and 5 together." },
  { rows: [row("chunk 1", 1, 2, 3, two(4)), row("chunk 2", two(5), 6, 7, 8)], text: "Pieces of 4 without overlap: the answer is cut into two halves." },
  { rows: [row("chunk 1", 1, 2, 3, 4), row("chunk 2", dim(3), on(4), on(5), 6), row("chunk 3", dim(5), dim(6), 7, 8)], text: "With an overlap of 2, each piece repeats the end of the last one. Now chunk 2 has the full answer." },
  { rows: [row("price", "8 sentences", op("→"), two("12 saved"))], text: "But you save more text, and the same sentence can be found two times." },
] },
"Inverted index": { speed: 2500, frames: [
  { rows: [row("doc 1", "red", "shoes"), row("doc 2", "blue", "shoes"), row("doc 3", "red", "hat")], text: "Three documents. To find \"red\", must we read all of them each time?" },
  { rows: [row("red", on(1), on(3)), row("shoes", 1, 2), row("blue", 2), row("hat", 3)], text: "Turn it around one time: for each word, the list of its documents." },
  { rows: [row("red", on(1), on(3)), row("shoes", on(1), on(2))], text: "The question \"red shoes\": take only these two lists." },
  { rows: [row("result", on("doc 1: 2 words"), "doc 2: 1", "doc 3: 1")], text: "Document 1 is in both lists. The other documents were never opened." },
] },
"BM25": { plot: { x: [0, 12], y: [0, 4], xl: "how often the word is in the document", yl: "points" }, sliders: [{ k: "k1", label: "k1", min: 0, max: 3, step: 0.1, val: 1.5 }, { k: "len", label: "length (1 = normal)", min: 0.2, max: 3, step: 0.1, val: 1 }], draw: ({ k1, len }) => { const K = (l) => k1 * (0.25 + 0.75 * l), g = (l) => (x) => x === 0 ? 0 : x * (k1 + 1) / (x + K(l)); return {
  fn: g(len), fn2: g(1), text: `The first times count a lot, the next ones less and less. ${k1 === 0 ? "With k1 = 0, only \"yes or no\" counts." : len > 1.05 ? "This document is long, so the same number of words gives fewer points than in a normal one." : len < 0.95 ? "This document is short, so each word is worth more." : "The document has a normal length: the two lines are the same."}` }; } },
/* ---------- Semantic search ---------- */
"Text embeddings": { plot: { x: [-1, 9], y: [-1, 8], xl: "first number", yl: "second number" }, speed: 2600, frames: [
  { hot: [[6, 2]], tags: [[4.4, 2.5, "refund"]], text: "An embedding model changes a full text into a list of numbers: one point." },
  { hot: [[6, 2]], pts: [[6.8, 1.4]], tags: [[4.4, 2.5, "refund"], [4.4, 0.6, "get my money back"]], text: "\"get my money back\" has no common word with \"refund\". But the point is very near." },
  { hot: [[6, 2]], pts: [[6.8, 1.4], [1.5, 6]], tags: [[4.4, 2.5, "refund"], [4.4, 0.6, "get my money back"], [1.7, 6.4, "opening hours"]], text: "\"opening hours\" is far away. So the distance says how different two texts are." },
] },
"Cosine similarity": { plot: { x: [-5, 5], y: [-5, 5], xl: "first number", yl: "second number" }, sliders: [{ k: "a", label: "angle", min: 0, max: 180, step: 5, val: 30 }, { k: "l", label: "length of b", min: 0.5, max: 4.5, step: 0.5, val: 4 }], draw: ({ a, l }) => { const r = a * Math.PI / 180, x = l * Math.cos(r), y = l * Math.sin(r), c = Math.cos(r); return {
  segs: [[0, 0, 4, 0], [0, 0, x, y]], hot: [[4, 0]], pts: [[x, y]], tags: [[4.1, 0.4, "a"], [x + 0.1, y + 0.4 > 4.8 ? 4.6 : y + 0.4, "b"]],
  text: `The cosine is ${f2(Math.abs(c) < 0.005 ? 0 : c)}. ${c > 0.8 ? "Almost the same direction: a similar meaning." : c > 0.2 ? "A little similar." : c > -0.2 ? "Nothing in common." : "Opposite directions."} Change the length: the cosine stays the same.` }; } },
"Approximate nearest neighbours (HNSW)": { plot: { x: [0, 10], y: [0, 8], xl: "first number", yl: "second number" }, speed: 2500, frames: (() => {
  const P = [[1, 1], [2, 4], [3, 6.5], [4, 2], [5, 4.5], [6, 6.8], [7, 3], [8, 5.2], [8.8, 6.6], [9.2, 2]], q = [8.3, 6], far = [[1, 1, 5, 4.5], [5, 4.5, 9.2, 2], [5, 4.5, 8, 5.2]];
  const near = [[1, 1, 2, 4], [2, 4, 3, 6.5], [4, 2, 5, 4.5], [5, 4.5, 6, 6.8], [7, 3, 8, 5.2], [8, 5.2, 8.8, 6.6], [7, 3, 9.2, 2], [6, 6.8, 8.8, 6.6]], t = [[q[0] - 1.3, 7.4, "question"]];
  return [{ pts: P, hot: [q], tags: t, text: "Which point is the nearest to the question? To compare with all of them is slow, if there are millions." },
    { pts: P, hot: [q], segs: far, tags: t, text: "HNSW connects the points. The top level has few points and long ways, like a motorway." },
    { pts: P, hot: [q, [1, 1], [5, 4.5]], segs: [far[0]], tags: t, text: "Start anywhere. Go to the neighbour that is nearer to the question." },
    { pts: P, hot: [q, [5, 4.5], [8, 5.2]], segs: [far[2]], tags: t, text: "Again. No neighbour is better here: go down to the level with the short ways." },
    { pts: P, hot: [q, [8, 5.2], [8.8, 6.6]], segs: near, tags: t, text: "Look at the near points only. Found, after some steps. It is almost always the best one, but not always." }];
})() },
"Hybrid search": { speed: 2700, frames: [
  { rows: [row("BM25", "A", on("B"), "C"), row("vectors", "D", "A", on("B"))], text: "Two searches, two lists. The scores (12.4 and 0.83) cannot be compared." },
  { rows: [row("place of B", "2 in BM25", "3 in vectors")], text: "So forget the scores. Use only the places." },
  { rows: [row("A", "1/61 + 1/62", op("="), on("0.0325")), row("B", "1/62 + 1/63", op("="), "0.0320"), row("D", "0 + 1/61", op("="), "0.0164")], text: "RRF: each list gives 1 / (60 + place). Add them." },
  { rows: [row("result", on("A"), on("B"), "D", "C")], text: "The documents that both searches like are at the top." },
] },
/* ---------- Answering ---------- */
"Recall@k": { sliders: [{ k: "k", label: "k", min: 1, max: 10, step: 1, val: 3 }], plot: { x: [0, 10], y: [0, 1.15], xl: "k: how many results we look at", yl: "recall@k" }, draw: ({ k }) => { const place = [1, 1, 2, 3, 3, 4, 6, 9, 99, 99], r = (n) => place.filter((p) => p <= n).length / 10; return {
  bars: Array.from({ length: 10 }, (_, i) => [i + 0.1, i + 0.9, r(i + 1), i + 1 === k ? "on" : ""]), text: `10 questions. For ${r(k) * 10} of them, the right piece is in the first ${k}: recall@${k} = ${f2(r(k))}. ${k === 10 ? "Two pieces were never found. More results do not help: the search must become better." : "With more results it grows, but the model must read more."}` }; } },
"Precision@k and MRR": { speed: 2700, frames: [
  { rows: [row("question 1", two("no"), on("yes"), two("no"), on("yes"), two("no"))], text: "Five results. Two of them are useful." },
  { rows: [row("precision@5", "2 of 5", op("="), on("0.40"))], text: "Precision: how many of the results are good? The rest is noise for the model." },
  { rows: [row("first good", two("no"), on("yes"), op("→"), "place 2", op("→"), on("1 / 2"))], text: "For MRR, look only at the first good one. Place 2 gives 1/2." },
  { rows: [row("question 1", "place 2", on("0.50")), row("question 2", "place 1", on("1.00")), row("question 3", "not found", two("0.00")), row("MRR", "1.50 / 3", op("="), on("0.50"))], text: "The mean over all the questions is the MRR." },
] },
"Latency and cost": { plot: { x: [0, 4], y: [0, 5], xl: "part of the system", yl: "seconds" }, sliders: [{ k: "n", label: "tokens of the sources", min: 500, max: 8000, step: 500, val: 2000 }, { k: "o", label: "tokens of the answer", min: 50, max: 300, step: 25, val: 150 }], draw: ({ n, o }) => { const p = [0.03, 0.2, n / 5000, o / 70]; return {
  bars: bars(p, p.indexOf(Math.max(...p))), tags: names(["search", "rerank", "read", "write"], p, 0.12), text: `In total ${f2(p.reduce((a, b) => a + b))} s, with invented speeds. Reading ${n} tokens is fast, and writing ${o} is slow. But you pay for both: ${(n * 0.2 / 1000 + o * 0.8 / 1000).toFixed(2)} euros for 1,000 questions, if a million tokens cost 0.20 and 0.80.` }; } },
});
})();
