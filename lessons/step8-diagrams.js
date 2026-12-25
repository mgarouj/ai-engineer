/* Diagrams for step 8. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const f2 = (v) => v.toFixed(2);
const row = (label, ...cells) => ({ label, cells });
const bars = (p, hot = -1) => p.map((v, i) => [i + 0.1, i + 0.9, v, i === hot ? "on" : ""]);
const names = (words, p, up = 0.03) => words.map((w, i) => [i + 0.12, p[i] + up, w]);

Object.assign(DIAGRAMS, {
/* ---------- Serving AI ---------- */
"Choosing a model: quality, speed, cost": { plot: { x: [0, 10], y: [60, 100], xl: "cost of 1,000 questions (euros)", yl: "right answers in %" }, sliders: [{ k: "q", label: "quality that you need", min: 65, max: 95, step: 1, val: 80 }], draw: ({ q }) => { const M = [[0.2, 71, "small"], [1.1, 86, "medium"], [2, 80, "old"], [9, 92, "large"]], g = M.filter((m) => m[1] >= q).sort((a, b) => a[0] - b[0])[0]; return {
  segs: [[0, q, 10, q]], pts: M.filter((m) => m !== g).map((m) => [m[0], m[1]]), hot: g ? [[g[0], g[1]]] : [], tags: M.map((m) => [m[0] + (m[0] > 8 ? -0.9 : 0.2), m[1] + 1.8, m[2]]),
  text: g ? `You need ${q}%. The cheapest model that is good enough: ${g[2]}. "old" is never the best choice: medium is better and cheaper.` : `No model reaches ${q}%. Improve the prompt or the search, or make the task smaller.` }; } },
"FastAPI": { flow: [["Request", "POST /ask + JSON"], ["Route", "@app.post(\"/ask\")"], ["Pydantic", "is the body right?"], ["Your function", "with the model"], ["Response", "200 + JSON"]], frames: [
  [0, "Your React app sends JSON."], [1, "FastAPI finds the function for this address."], [2, "The types say what is right. If not: 422, and your function is not called."], [3, "Depends gives you the model, that was loaded at the start."], [4, "The result becomes JSON. The page /docs is made from the same types."]] },
"Streaming responses": { sliders: [{ k: "t", label: "seconds", min: 0, max: 5, step: 0.5, val: 1.5 }], plot: { x: [0, 5], y: [0, 180], xl: "seconds", yl: "tokens on the screen" }, draw: ({ t }) => { const f = (x) => Math.max(0, Math.min(160, (x - 0.5) * 40)); return {
  fn: f, fn2: (x) => x < 4.5 ? 0 : 160, hot: [[t, f(t)]], text: `After ${t} s: with streaming the user reads ${Math.round(f(t))} tokens, without it ${t < 4.5 ? "they look at an empty page" : "the full text arrives at once"}. The end is at the same time, but the waiting feels very different.` }; } },
"Background jobs and queues": { speed: 2400, frames: [
  { rows: [row("user", on("read my book")), row("server", "ok, your number is 17")], text: "The work takes 5 minutes. The server answers at once with a number." },
  { rows: [row("queue", "15", "16", on("17")), row("worker A", "14"), row("worker B", "13")], text: "The job waits in the queue. Two workers take one job after the other." },
  { rows: [row("queue", dim("(empty)")), row("worker A", on("17: 40%")), row("user", "GET /jobs/17", op("→"), "working")], text: "The page asks from time to time: is it ready?" },
  { rows: [row("worker A", two("crash!")), row("queue", on("17"), "try 2")], text: "A worker dies. After some time without news, the job goes back to the queue." },
  { rows: [row("worker B", "17: 100%"), row("user", "GET /jobs/17", op("→"), on("done"))], text: "Another worker finishes it. The user has seen nothing of the problem." },
] },
"Caching answers": { speed: 2500, frames: [
  { rows: [row("Sara", "Opening hours?"), row("cache", dim("empty")), row("model", on("From 9 to 18"), "3 s", "0.01 euro")], text: "The first time, the model must answer. Save the answer with its key." },
  { rows: [row("Omar", "opening HOURS"), row("cache", on("From 9 to 18"), "0.01 s", "0 euro")], text: "The same question, written a little differently. The key is the same: the answer is there at once." },
  { rows: [row("Omar", "Where is my order?"), row("key", "Where is my order?", on("+ omar"))], text: "A personal answer needs the user in the key. Else Sara sees the order of Omar!" },
  { rows: [row("new prices", "version 2"), row("key", "question", on("+ version 2")), row("old answer", dim("never found again"))], text: "The documents changed? With the version in the key, old answers disappear." },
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
"Secrets management": { speed: 2600, frames: [
  { rows: [row("config.py", two("KEY = \"abc123\"")), row("GitHub", two("everybody can read it"))], text: "A key in the code. After the push, robots find it in minutes." },
  { rows: [row("commit 1", two("KEY = \"abc123\"")), row("commit 2", dim("(removed)"))], text: "You delete the line. But the first commit still has it, for ever." },
  { rows: [row("first", on("stop the old key, make a new one"))], text: "The only good reaction: make this key useless, immediately." },
  { rows: [row("code", "os.environ[\"KEY\"]"), row(".env", on("KEY=…"), "in .gitignore"), row(".env.example", "KEY=")], text: "Then: the code has only the name. The value is on the server, outside of git." },
] },
"Privacy and user data": { flow: [["User", "I am sara@x.com…"], ["Hide", "I am [EMAIL1]…"], ["Model", "sees only marks"], ["Show", "put the values back"], ["Delete", "after 30 days"]], frames: [
  [0, "People write private things in your product."], [1, "Your server replaces emails and phone numbers, and keeps the table."], [2, "The provider of the model does not receive the real values. (Names and stories can still be there.)"], [3, "In the answer, the marks become the real values again."], [4, "What you do not keep cannot be stolen."]] },
"Responsible AI": { plot: { x: [0, 3], y: [0, 1.15], xl: "group", yl: "right answers" }, sliders: [{ k: "b", label: "users of group B in %", min: 5, max: 95, step: 5, val: 20 }], draw: ({ b }) => { const all = 0.9 * (1 - b / 100) + 0.6 * b / 100, p = [all, 0.9, 0.6]; return {
  bars: bars(p, 2), tags: names(["everybody", "group A", "group B"], p), text: `Group B gets only 60% right answers. If it is ${b}% of the users, the total number is ${Math.round(all * 100)}%. ${b <= 25 ? "It looks good, and hides the problem." : "Now the problem is easier to see."} Always measure by group.` }; } },
"Guardrails": { flow: [["Question", "from the user"], ["Check before", "length, subject, private?"], ["Model", "writes"], ["Check after", "secrets, sources, promises?"], ["Answer", "or a safe text"]], frames: [
  [0, "Anything can come in."], [1, "Simple code first: fast, and always the same."], [2, "The model can always make a mistake."], [3, "A bad answer stops here. Try one more time with the reason."], [4, "Still bad? Give a safe standard answer, or call a person."]] },
"Docker for AI apps": { speed: 2700, frames: [
  { rows: [row("1", "FROM python"), row("2", two("COPY . .")), row("3", two("RUN pip install"), "180 s")], text: "You change one line of your code. Line 2 is different, so line 3 runs again: 3 minutes, each time." },
  { rows: [row("1", "FROM python"), row("2", "COPY requirements.txt ."), row("3", "RUN pip install"), row("4", on("COPY . ."), "1 s")], text: "The good order: what changes rarely is first. Now only the last line runs again." },
  { rows: [row("image", "app + libraries"), row("volume", on("weights: 16 GB"))], text: "The weights are not in the image. They are in a volume, and are downloaded only one time." },
] },
"CI/CD": { flow: [["Push", "new code"], ["Tests", "1 minute, false model"], ["Evaluation", "real model, 50 cases"], ["Gate", "limits respected?"], ["5%", "of the users"], ["100%", "or back"]], frames: [
  [0, "Everything starts with a push."], [1, "The normal tests are fast and cost nothing."], [2, "Only for changes of prompts, search or model: ask the real model."], [3, "One number under its limit: stop. No user sees this version."], [4, "First only a few users. Look at errors and times."], [5, "Everything is good: all users. Else back to the old version in one minute."]] },
"Logging and tracing": { speed: 2600, frames: [
  { rows: [row("user", "\"I got a strange answer. Error r-81\"")], text: "Each request has an id. The user can tell you this id." },
  { rows: [row("r-81", "search", "20 ms"), row("r-81", "rerank", two("3900 ms")), row("r-81", "model", "1800 ms")], text: "Search it in the logs: all the parts of this one request, with their times." },
  { rows: [row("rerank", "candidates:", two("400")), row("normal", "candidates:", on("50"))], text: "The fields say why: somebody changed 50 to 400. Without the times, everybody would say \"the model is slow\"." },
] },
"Monitoring quality": { plot: { x: [0, 30], y: [0, 0.3], xl: "day", yl: "part of bad answers" }, sliders: [{ k: "n", label: "answers per day", min: 20, max: 1000, step: 20, val: 200 }], draw: ({ n }) => { const d = Array.from({ length: 30 }, (_, i) => Math.max(0, (i < 18 ? 0.08 : 0.08 + 0.012 * (i - 17)) + Math.sin(i * i * 1.7 + 1) * 1.1 * Math.sqrt(0.08 * 0.92 / n))), L = 0.08 + 3 * Math.sqrt(0.08 * 0.92 / n), f = d.findIndex((v) => v >= L); return {
  pts: d.map((v, i) => [i + 0.5, Math.min(0.3, v)]).filter((_, i) => i !== f), hot: f < 0 ? [] : [[f + 0.5, d[f]]], segs: [[0, L, 30, L]], tags: [[0.5, Math.min(0.28, L + 0.01), "alarm"]],
  text: `From day 19, something becomes slowly worse (invented numbers). With ${n} answers per day, ${f < 0 ? "the alarm does not see it: luck is too big." : `the alarm rings on day ${f + 1}.`} More answers: luck is smaller, and you see it earlier.` }; } },
/* ---------- build ---------- */
"Choose one problem and one type of user": { speed: 2700, frames: [
  { rows: [row("idea", two("An AI assistant for students"))], text: "For whom? For what? Nobody can say if it works." },
  { rows: [row("who", on("new 42 students")), row("problem", on("the messages of the norminette")), row("today", "ask on Discord, wait 20 minutes")], text: "One type of person, one problem, and what they do today." },
  { rows: [row("ask", dim("Would you use it?"), on("When did it happen last?"))], text: "Ask 5 people about the past. Everybody says yes to be kind." },
  { rows: [row("pain", "3"), row("often", "5"), row("can test", "5"), row("can build", "5")], text: "Compare your ideas with marks. An idea with a 1 somewhere usually fails there." },
] },
"Build it with RAG or an agent": { flow: [["Page", "React"], ["API", "FastAPI: limits, checks"], ["Search", "your documents"], ["Model", "API or vLLM"], ["Answer", "with sources, 👍 👎"]], frames: [
  [0, "One question, and a button. On the empty page: three examples."], [1, "The keys are only here, and never in the browser."], [2, "From step 6: chunks, BM25, embeddings."], [3, "Day 1: a false model is enough. First connect everything, then make each part better."], [4, "Each click on 👎 is a new case for your evaluation."]] },
"Write an evaluation set before you launch": { plot: { x: [0, 4], y: [0, 1.2], xl: "kind of question", yl: "right" }, speed: 3000, frames: (() => {
  const p = [0.9, 0.62, 1, 0.83], q = [0.9, 0.75, 1, 1], w = ["normal", "other words", "no answer", "dangerous"], L = [[0, 0.85, 1, 0.85], [1, 0.7, 2, 0.7], [2, 0.9, 3, 0.9], [3, 1, 4, 1]];
  return [{ bars: bars([0.85, 0, 0, 0]), tags: [[0.12, 0.88, "all: 85%"]], text: "The mean is 85%. It looks good. Launch?" }, { bars: bars(p), segs: L, tags: names(w, [0, 0, 0, 0], 0.06), text: "Look at each kind. The lines are the limits that you wrote before." }, { bars: bars(p, 3), segs: L, tags: names(w, [0, 0, 0, 0], 0.06), text: "One dangerous question was answered. The limit is 100%, so: no launch today." }, { bars: bars(q), segs: L, tags: names(w, [0, 0, 0, 0], 0.06), text: "After the repair, each kind is over its limit. Now you can launch." }];
})() },
"Deploy it with a public link": { flow: [["New version", "starts next to the old"], ["/health", "ask until it says ok"], ["Move", "the users go to the new one"], ["Smoke test", "3 quick questions"], ["Stop the old", "or go back"]], frames: [
  [0, "The old version still serves everybody."], [1, "Loading a model takes time. Ask each second."], [2, "Only a healthy version gets users."], [3, "Does the page open? Does one real question work?"], [4, "Everything is good: stop the old one. If not, the old one is still there."]] },
"Write a clear README and record a short demo": { speed: 2700, frames: [
  { rows: [row("first line", two("A powerful AI-based RAG application"))], text: "The reader has one minute. This sentence says nothing." },
  { rows: [row("first line", on("Students find the right rule in seconds"))], text: "Who, and what can they do now?" },
  { rows: [row("proof", "50 questions", on("86% right"), "recall@5: 0.90"), row("link", on("https://rules.example.com"))], text: "Then the link and your real numbers. Few people measure, so this makes the difference." },
  { rows: [row("demo", "problem 10 s", on("product 40 s"), "limit 20 s", "numbers 20 s")], text: "The video: at most 90 seconds. Also show what it cannot do." },
] },
});
})();
