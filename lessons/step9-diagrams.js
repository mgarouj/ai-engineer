/* Diagrams for step 9. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const row = (label, ...cells) => ({ label, cells });

Object.assign(DIAGRAMS, {
/* ---------- Get the interview ---------- */
"The AI engineer job": { speed: 2700, frames: [
  { rows: [row("title", two("AI engineer"))], text: "The title says little. Read the tasks." },
  { rows: [row("task", "assistant for our documents"), row("means", on("RAG"), on("evaluation"), on("private data"))], text: "\"Documents\" means step 6. Now you know what they will ask." },
  { rows: [row("must", on("Python"), on("LLM APIs"), on("Git")), row("nice", "Go", "Kubernetes")], text: "The must list decides. You have 3 of 3." },
  { rows: [row("must", on("have")), row("nice", dim("no problem")), row("so", on("apply"))], text: "Few people have everything. For the rest, prepare one good sentence." },
] },
"CV and GitHub": { speed: 2700, frames: [
  { rows: [row("weak", two("Worked on a RAG chatbot using Python"))], text: "What did it do? For whom? Was it good? Nobody knows." },
  { rows: [row("verb", on("Built")), row("what", "a search over 1,200 pages of rules")], text: "Start with a verb, and say what it does." },
  { rows: [row("verb", "Built"), row("what", "a search over 1,200 pages of rules"), row("number", on("86% of 50 questions right"))], text: "A small honest number is worth more than ten adjectives." },
  { rows: [row("verb", "Built"), row("what", "a search over 1,200 pages of rules"), row("number", "86% of 50 questions right"), row("proof", on("link"), on("Python, pgvector"))], text: "The link comes last. Now the reader can believe you." },
] },
"Find and apply": { plot: { x: [0, 4], y: [0, 40], xl: "step", yl: "applications" }, sliders: [{ k: "cv", label: "first talks, in %", min: 5, max: 50, step: 5, val: 15 }, { k: "talk", label: "talks that go on, in %", min: 10, max: 90, step: 10, val: 50 }], draw: ({ cv, talk }) => { const a = 40 * cv / 100, b = a * talk / 100, c = b / 3; return {
  bars: [[0.1, 0.9, 40], [1.1, 1.9, a, "on"], [2.1, 2.9, b, "on"], [3.1, 3.9, c, "on"]], tags: [[0.15, 37, "sent"], [1.12, a + 1.2, "talk"], [2.12, b + 1.2, "technical"], [3.12, c + 1.2, "offer"]],
  text: `40 applications: ${a.toFixed(0)} first talks, ${b.toFixed(1)} technical rounds, and ${c.toFixed(1)} offers (one of three technical rounds goes well; invented numbers). Which slider would help you most?` }; } },
/* ---------- Talk in the interview ---------- */
"The steps of the interviews": { flow: [["First talk", "do you fit?"], ["Technical talk", "do you understand it?"], ["Live coding", "how do you think?"], ["Task at home", "can you finish?"], ["System design", "can you choose?"], ["Team", "daily work together"]], frames: [
  [0, "Tell your story in two minutes, and one project."], [1, "For each tool: why this one? What goes wrong with it?"], [2, "Speak while you write, and test with an example."], [3, "Few functions, but measured and explained."], [4, "Ask, start simple, calculate, measure."], [5, "They also want to know how it is to work with you. And you look at them too."]] },
"Explain a concept clearly": { flow: [["What", "one sentence"], ["Why", "which problem?"], ["How", "one example"], ["Limit", "when not?"], ["Stop", "wait for the question"]], frames: [
  [0, "RAG: we search fitting texts, and give them to the model."], [1, "It does not know our documents, and else it invents."], [2, "\"How many holidays do I have?\" It finds the page about holidays."], [3, "Wrong page, wrong answer. So I measure the search first."], [4, "One minute is over. Stop, and let them ask."]] },
"Tell the story of a project": { plot: { x: [0, 5], y: [0, 50], xl: "part of the story", yl: "seconds" }, speed: 2700, frames: (() => {
  const s = [20, 30, 40, 20, 10], n = ["problem", "I did", "difficult", "result", "next"], t = ["Who had which problem? Not the name of the subject.", "The solution in two sentences, and your own part.", "The heart: one error or decision, and how you found the way.", "A number, and how you measured it.", "What you would do differently. Then stop: two minutes are over."];
  return t.map((text, i) => ({ bars: s.slice(0, i + 1).map((v, k) => [k + 0.1, k + 0.9, v, k === i ? "on" : ""]), tags: s.slice(0, i + 1).map((v, k) => [k + 0.12, v + 1.5, n[k]]), text }));
})() },
"Questions about you": { speed: 2700, frames: [
  { rows: [row("Situation", on("I was late with my part")), row("Action", dim("?")), row("Result", dim("?")), row("Lesson", dim("?"))], text: "One or two sentences. Not more." },
  { rows: [row("Situation", "I was late with my part"), row("Action", on("showed what was done"), on("we cut one function")), row("Result", dim("?")), row("Lesson", dim("?"))], text: "The biggest part: what did you do, step by step?" },
  { rows: [row("Situation", "I was late with my part"), row("Action", "showed what was done", "we cut one function"), row("Result", on("2 days late, passed")), row("Lesson", on("say it on the first day"))], text: "The lesson makes a mistake into a good answer." },
  { rows: [row("one story", "mistake", "deadline", "team"), row("question 1", on("a mistake?")), row("question 2", on("a deadline?"))], text: "One story fits several questions. Five stories are enough." },
] },
/* ---------- Technical rounds ---------- */
"Live coding: text and data": { speed: 2300, frames: (() => {
  const t = ["the", "cat", "saw", "the", "dog"], mk = (a, b, text) => ({ rows: [row("tokens", ...t.map((w, i) => i >= a && i <= b ? on(w) : w)), row("longest", String(Math.max(3, b - a + 1) * (b >= 2) || b + 1))], text });
  return [mk(0, 0, "The longest part without a double token. Start with one token."), mk(0, 1, "cat is new: the window grows."), mk(0, 2, "saw is new too: length 3."), mk(1, 3, "the is a double. The start jumps after the first one: cat, saw, the."), mk(1, 4, "dog is new: length 4. We looked at each token only one time.")];
})() },
"Live coding: models from zero": { plot: { x: [0, 10], y: [0, 10], xl: "x", yl: "y" }, speed: 2400, frames: (() => {
  const p = [[1, 2], [2, 1], [2, 3], [3, 2], [7, 8], [8, 7], [8, 9], [9, 8]], out = []; let c = [[1, 6], [4, 3]];
  const T = ["k-means: 8 points and 2 centers at a random place.", "Each point goes to its nearest center, and each center moves to the mean of its points.", "Again: now some points belong to the other center.", "The centers do not move much any more.", "Nothing changes any more: finished."];
  for (const text of T) {
    const g = p.map((q) => { const d = c.map((m) => (q[0] - m[0]) ** 2 + (q[1] - m[1]) ** 2); return d.indexOf(Math.min(...d)); });
    out.push({ pts: p.filter((_, i) => !g[i]), rings: p.filter((_, i) => g[i]), hot: c.map((m) => [...m]), text });
    c = c.map((m, k) => { const q = p.filter((_, i) => g[i] === k); return q.length ? [0, 1].map((j) => q.reduce((s, v) => s + v[j], 0) / q.length) : m; });
  }
  return out;
})() },
"AI system design": { flow: [["Questions", "who, how many?"], ["Numbers", "quality, time, cost"], ["Simple system", "boxes and arrows"], ["One detail", "the search"], ["Evaluation", "how do I know?"], ["What goes wrong", "attack, slow, private"]], frames: [
  [0, "5 minutes. Do not draw anything before you know what a bad answer costs."], [1, "\"90% right, first words in 2 seconds, under 1 cent.\""], [2, "The smallest system that goes from the user to the answer."], [3, "Now go deep in one part, usually the most risky one."], [4, "Many people forget it. Do it without being asked."], [5, "What does the user see when the model is down?"]] },
"Find the problem in an AI system": { speed: 2700, frames: [
  { rows: [row("system", "question", op("→"), "search", op("→"), "sources", op("→"), "model", op("→"), two("wrong answer"))], text: "A wrong answer. Do not change the prompt yet." },
  { rows: [row("system", "question", op("→"), "search", op("→"), on("sources ?"), op("→"), "model", op("→"), "answer")], text: "Cut in the middle: was the right text in the sources?" },
  { rows: [row("not there", two("search"), "chunks, words, absent document"), row("there", "model", "prompt, too much text")], text: "One look, and half of the system is not guilty." },
  { rows: [row("20 errors", on("search: 14"), "answer: 4", "should refuse: 2")], text: "Count the types. The biggest one is repaired first." },
] },
"Take-home task": { flow: [["10 questions", "by hand"], ["Simple system", "end to end"], ["Evaluation", "20 questions"], ["Biggest error", "repair, measure"], ["README", "decisions, limits"], ["Empty folder", "does it start?"]], frames: [
  [0, "Read the documents first. What would a user ask?"], [1, "After two hours, a question gives an answer. Perhaps a bad one."], [2, "Now you have a number, before you improve anything."], [3, "One repair, and the table shows before and after."], [4, "Why this size, why this model? And what does not work?"], [5, "The first thing that they do is to start it. So you do it before them."]] },
/* ---------- build ---------- */
"Write your CV for this job": { speed: 2600, frames: [
  { rows: [row("collect", "11 projects", "4 jobs", "9 tools")], text: "First everything, without order." },
  { rows: [row("offer", on("RAG"), on("Python"), on("evaluation")), row("fits", on("rules search"), on("network from zero"))], text: "The offer decides what stays." },
  { rows: [row("page", "name, links", on("2 projects, 2 lines each"), "jobs", "school, tools")], text: "One page. The proof is in the upper half." },
  { rows: [row("test", "30 seconds", op("→"), on("\"What can I do?\""))], text: "A friend reads it for 30 seconds. If the answer is right, it is ready." },
] },
"Prepare two projects to show": { speed: 2600, frames: [
  { rows: [row("1", on("near the job"), "RAG, agent, product"), row("2", on("shows the base"), "neural network from zero")], text: "Two projects are enough, if they are ready." },
  { rows: [row("decision", "chunks of 300"), row("why", on("paragraphs have 250 words")), row("checked", on("0.88, and 0.80 with 600"))], text: "One line for each decision. This answers most of the why questions." },
  { rows: [row("demo", "video", "3 tested questions", two("1 that fails"))], text: "Show one case that does not work, and explain it. This builds trust." },
] },
"Practice the questions on every topic": { flow: [["Question", "read it"], ["Speak", "1 to 2 minutes"], ["Points", "tick honestly"], ["Good answer", "in your words"], ["Weak?", "open the lesson"]], frames: [
  [0, "A new question, or an old one with few points."], [1, "With a loud voice. Reading alone trains only reading."], [2, "Half said is not said."], [3, "Say it again, but do not learn the sentence by heart."], [4, "The page brings weak questions back first."], [0, "The next one. 20 minutes per day are enough."]] },
"Do a mock interview with a person": { speed: 2600, frames: [
  { rows: [row("5 min", on("about yourself")), row("10 min", "one project"), row("15 min", "5 questions"), row("5 min", "your questions"), row("10 min", "feedback")], text: "Today, yesterday, tomorrow: who you are in two minutes." },
  { rows: [row("5 min", "about yourself"), row("10 min", on("one project")), row("15 min", on("5 questions")), row("5 min", "your questions"), row("10 min", "feedback")], text: "The other person asks \"why?\" again and again. Stay in the role." },
  { rows: [row("5 min", "about yourself"), row("10 min", "one project"), row("15 min", "5 questions"), row("5 min", "your questions"), row("10 min", on("feedback"))], text: "One thing to keep, one thing to change, one moment that was not clear." },
] },
"Apply and learn from each answer": { flow: [["Apply", "5 per week"], ["Interview", "real questions"], ["Write down", "in the first hour"], ["Learn", "only the weak ones"], ["Offer", "read it calmly"]], frames: [
  [0, "Almost nobody feels ready. Apply."], [1, "Each interview is also practice."], [2, "Which questions? Where did you stop?"], [3, "Often asked and weak: this comes first."], [0, "Change one thing, and try again."], [4, "One yes is enough."]] },
});
})();
