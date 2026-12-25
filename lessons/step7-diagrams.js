/* Diagrams for step 7. The formats are explained at the top of diagram.js. */
(() => {
const on = (v) => [v, "on"], two = (v) => [v, "two"], dim = (v) => [v, "dim"], op = (v) => [v, "op"];
const row = (label, ...cells) => ({ label, cells });
const bars = (p, hot = -1) => p.map((v, i) => [i + 0.1, i + 0.9, v, i === hot ? "on" : ""]);
const names = (words, p, up = 0.03) => words.map((w, i) => [i + 0.12, p[i] + up, w]);

Object.assign(DIAGRAMS, {
/* ---------- How agents work ---------- */
"Agent vs workflow": { speed: 2700, frames: [
  { rows: [row("workflow", "read", op("→"), "translate", op("→"), "save")], text: "A workflow: you wrote the way. It is the same each time." },
  { rows: [row("agent", "goal", op("→"), on("the model chooses"), op("→"), "read? search? write?")], text: "An agent: you give the goal and the tools. The model chooses the next step." },
  { rows: [row("task 1", "read", "write", "test"), row("task 2", "search", "read", "search", "write", "test", "write", "test")], text: "So each task can have another way, and nobody knows the number of steps before." },
  { rows: [row("workflow", on("cheap"), on("easy to test")), row("agent", on("flexible"), two("expensive"), two("surprises"))], text: "If you can draw the way before, take a workflow." },
] },
"Agent loop": { flow: [["Messages", "task + everything until now"], ["Model", "chooses a tool"], ["Tool", "your code runs it"], ["Result", "add it to the messages"], ["Finished?", "no: back to the start"]], frames: [
  [0, "At the start there is only the task."], [1, "The model writes: call read_file with a.py."], [2, "The model cannot do anything itself. Your program does it."], [3, "The text of the file becomes a new message."], [4, "Not finished: send the longer list again."], [1, "The model sees the file, and chooses the next tool."], [2, "This time: write_file."], [3, "The result: saved."], [4, "The model calls no tool and writes its answer. Finished."]] },
"Stop conditions": { sliders: [{ k: "s", label: "steps", min: 0, max: 30, step: 1, val: 8 }, { k: "c", label: "cost of a step (cents)", min: 1, max: 10, step: 1, val: 3 }], plot: { x: [0, 3], y: [0, 1.25], xl: "limit", yl: "how much is used" }, draw: ({ s, c }) => { const p = [s / 20, s * c / 100, s * 12 / 300], v = p.map((x) => Math.min(1, x)), i = p.findIndex((x) => x >= 1); return {
  bars: bars(v, i), segs: [[0, 1, 3, 1]], tags: names(["steps: 20", "money: 1 euro", "time: 5 min"], v), text: i < 0 ? "Nothing is full, so the agent can continue. It also stops when the work is finished." : `Stop: the limit ${["of steps", "of money", "of time"][i]} is reached. Save the reason, and give back what is done.` }; } },
"Model Context Protocol (MCP)": { flow: [["Your agent", "the host"], ["Client", "one for each server"], ["tools/list", "what can you do?"], ["tools/call", "do this"], ["Server", "files, database, GitHub…"], ["Result", "text for the model"]], frames: [
  [0, "Your program has the model and the conversation."], [1, "The client speaks MCP: messages in JSON."], [2, "The server answers with names, descriptions and schemas."], [3, "The model chose a tool: send its name and the arguments."], [4, "Anybody can write a server, in any language."], [5, "One standard: a new server works without new code in your agent. But it can also send bad texts: be careful."]] },
"Context management": { speed: 2700, frames: [
  { rows: [row("window", "task", "file A", "file B", "test 1", "test 2"), row("used", on("90 of 100"))], text: "Each step adds text. Soon the window is full." },
  { rows: [row("window", "task", dim("file A: 300 lines"), "file B", dim("test 1"), "test 2"), row("used", "60 of 100")], text: "First, cut the old results of tools. The agent can read a file again." },
  { rows: [row("window", "task", on("summary: A is good, bug in B"), "test 2"), row("used", "30 of 100")], text: "Then write a summary of the old steps: what is done, what was found, what is next." },
  { rows: [row("always keep", on("rules"), on("task"), on("last messages"))], text: "The task must never disappear. Else the agent works well, but on something else." },
] },
"Subagents": { speed: 2700, frames: [
  { rows: [row("main agent", "task", "plan"), row("subagent", dim("not started"))], text: "The main agent has a question: where in 50 files is the price calculated?" },
  { rows: [row("main agent", "task", "plan", on("ask_subagent")), row("subagent", on("brief"))], text: "It calls a tool. The subagent starts with empty messages: it sees only the brief." },
  { rows: [row("main agent", "task", "plan", "ask_subagent"), row("subagent", "brief", two("file 1"), two("file 2"), two("..."), two("file 50"))], text: "The subagent reads everything. Its context becomes full, and not the one of the main agent." },
  { rows: [row("main agent", "task", "plan", "ask_subagent", on("price.py, line 40")), row("subagent", dim("thrown away"))], text: "One line comes back. The 50 files are gone, and the main agent continues with a clean context." },
] },
/* ---------- Using AI in your work ---------- */
"Keep the context clean": { plot: { x: [0, 60], y: [0, 1500], xl: "messages", yl: "thousand tokens read" }, sliders: [{ k: "n", label: "new chat after", min: 10, max: 60, step: 10, val: 60 }], draw: ({ n }) => { const t = (m) => { const k = Math.floor(m / n), r = m % n, one = (x, first) => 0.8 * x * (x + 1) / 2 + (first ? 0 : 0.5 * x); let s = 0; for (let i = 0; i < k; i++) s += one(n, i === 0); return s + one(r, k === 0); }; return {
  fn2: (x) => 0.8 * x * (x + 1) / 2, fn: t, hot: [[60, t(60)]],
  text: `60 messages with 800 tokens each. One long chat reads 1,464,000 tokens (dashed). A new chat after ${n} messages, with a handover of 500 tokens: ${Math.round(t(60)).toLocaleString("en-US")},000 tokens.` }; } },
/* ---------- Safety ---------- */
"Time and memory limits": { plot: { x: [0, 12], y: [0, 300], xl: "seconds", yl: "memory (MB)" }, sliders: [{ k: "g", label: "MB more each second", min: 5, max: 80, step: 5, val: 30 }], draw: ({ g }) => { const m = 226 / g, t = Math.min(10, m); return {
  fn: (x) => x <= t ? 30 + g * x : NaN, segs: [[0, 256, 12, 256], [10, 0, 10, 300]], hot: [[t, 30 + g * t]], tags: [[0.3, 272, "limit: 256 MB"], [7.4, 20, "limit: 10 s"]],
  text: m < 10 ? `The program takes ${g} MB more each second. After ${m.toFixed(1)} s it reaches the memory limit: killed, code 137.` : `With ${g} MB per second it stays under the memory limit. But it never ends, so the time limit stops it after 10 s.` }; } },
/* ---------- Evaluating ---------- */
"Retries and error handling": { plot: { x: [0, 6], y: [0, 40], xl: "try", yl: "seconds to wait" }, sliders: [{ k: "n", label: "failures", min: 1, max: 6, step: 1, val: 3 }], draw: ({ n }) => { const w = Array.from({ length: n }, (_, i) => 2 ** i); return {
  bars: bars(w, n - 1), tags: w.map((v, i) => [i + 0.25, v + 1.2, `${v} s`]), text: `After ${n} ${n === 1 ? "failure" : "failures"}: wait ${2 ** (n - 1)} s, ${w.reduce((a, b) => a + b)} s in total. Double each time, and add a little chance, so not everybody comes back in the same second. Only for errors that can disappear: 429 and 503, but not 400.` }; } },
"Success rate": { plot: { x: [0, 100], y: [0, 2], xl: "success rate in %", yl: "" }, sliders: [{ k: "n", label: "tasks", min: 10, max: 500, step: 10, val: 20 }, { k: "r", label: "solved in %", min: 10, max: 90, step: 10, val: 70 }], draw: ({ n, r }) => { const p = r / 100, z = 1.96, d = 1 + z * z / n, m = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d, a = 100 * (m - h), b = 100 * (m + h); return {
  segs: [[a, 1, b, 1], [a, 0.85, a, 1.15], [b, 0.85, b, 1.15]], hot: [[r, 1]], tags: [[Math.max(1, a - 4), 1.3, `${a.toFixed(0)}%`], [Math.min(92, b - 1), 1.3, `${b.toFixed(0)}%`]],
  text: `${Math.round(n * p)} of ${n} are solved. The real rate is probably between ${a.toFixed(0)}% and ${b.toFixed(0)}%. ${b - a > 25 ? "This is a very wide interval: do not compare two agents with so few tasks." : b - a > 12 ? "Still wide." : "Now small differences can be seen."}` }; } },
"Token and cost budget": { plot: { x: [0, 30], y: [0, 500], xl: "step", yl: "input tokens in total (thousands)" }, sliders: [{ k: "s", label: "steps", min: 1, max: 30, step: 1, val: 10 }, { k: "a", label: "new tokens each step", min: 200, max: 1000, step: 100, val: 500 }], draw: ({ s, a }) => { const f = (n) => (n * 2000 + a * n * (n - 1) / 2) / 1000; return {
  fn: f, fn2: (n) => n * 2, hot: [[s, f(s)]], text: `${s} steps read ${Math.round(f(s))},000 tokens in total. Each step sends all the old messages again, so the curve goes up faster and faster. Without the history, it would be ${2 * s},000. Twice the steps cost much more than twice.` }; } },
"Regression tests for prompts": { speed: 2700, frames: [
  { rows: [row("prompt v1", on("A"), on("B"), on("C"), two("D"))], text: "Four cases. Version 1 does not solve D." },
  { rows: [row("prompt v2", on("A"), two("B"), on("C"), on("D"))], text: "You change one sentence for D. D works now. But B is broken!" },
  { rows: [row("v1", "3 of 4"), row("v2", "3 of 4")], text: "The number is the same. Only the comparison case by case shows it." },
  { rows: [row("prompt v3", on("A"), on("B"), on("C"), on("D"))], text: "So keep all the old cases, and run them after each change of the prompt or the model." },
] },
});
})();
