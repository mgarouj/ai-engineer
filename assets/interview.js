/* The page "Practice the interview". The questions are in lessons/interview.md.
   interview.html#rag-and-search opens one topic. Only you can judge what you said, so you tick the points yourself. */
const ALL = INTERVIEW.flatMap((t) => t.questions.map((q) => ({ ...q, topic: t.name, key: `${t.name}::${q.q}` })));
const LAST = STEPS.length - 1; // the colors of the step "Get the job"
// A mock interview: one question from each line.
const MOCK = [["About you"], ["Language models", "Prompts and structured output"], ["RAG and search"], ["Agents"], ["Evaluation"],
  ["Machine learning", "Deep learning", "Python and code"], ["Production and safety", "Using AI at work"], ["System design"]];
const LIMIT = 120, LONG = 300; // seconds for one answer, and for a system design

let points = readPoints(), topic = "", now = null, mock = null, clock = 0, began = 0, shownPoints = false;
const lessonOf = (name) => { for (const [i, s] of STEPS.entries()) { const c = s.all.find((c) => c.name === name); if (c) return lessonURL(i, c); } };
const inTopic = () => ALL.filter((q) => !topic || q.topic === topic);
const part = (list) => list.reduce((sum, q) => sum + (points[q.key]?.[0] || 0), 0) / list.length;
const percent = (x) => Math.round(100 * x) + "%";
const time = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// New questions first, then the ones with the fewest points, then the oldest.
function nextQuestion() {
  const list = inTopic().filter((q) => q !== now), rank = (q) => points[q.key] ? [1, points[q.key][0], points[q.key][2]] : [0, 0, 0];
  return list.map((q) => [rank(q), q]).sort(([a], [b]) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2])[0][1];
}

function drawMenu() {
  const link = (name, list) => `<a href="#${slug(name)}" ${!mock && topic === (list ? name : "") ? 'aria-current="true"' : ""}>${esc(name)}<small>${percent(part(list || ALL))}</small></a>`;
  $("menu").innerHTML = link("All topics") + INTERVIEW.map((t) => link(t.name, ALL.filter((q) => q.topic === t.name))).join("");
  const here = $("menu").querySelector("[aria-current]"); // on a phone the topics are one long line
  if (here) $("menu").scrollLeft = here.offsetLeft - 12;
  $("modes").innerHTML = `<button class="btn" data-mode-of="practice" aria-pressed="${!mock}">Practice</button><button class="btn" data-mode-of="mock" aria-pressed="${!!mock}">Mock interview: ${MOCK.length} questions</button>`;
}

function tick() {
  const s = Math.round((Date.now() - began) / 1000), limit = now.topic === "System design" ? LONG : LIMIT, box = document.querySelector(".clock");
  if (box) box.textContent = s > limit ? `${time(s)}, finish your sentence` : `${time(s)} of ${time(limit)}`;
}
function stopClock() { clearInterval(clock); clock = 0; }

function ask(q, focus) {
  now = q; shownPoints = false; began = Date.now();
  stopClock();
  $("card").innerHTML = `<section class="part task">
    <p class="where"><span>${mock ? `Question ${mock.done.length + 1} of ${MOCK.length}, ` : ""}${esc(q.topic)}</span><span class="clock"></span></p>
    <h2 tabindex="-1">${q.q}</h2>
    <label for="say">Your answer (say it, and write some words if you like)</label>
    <textarea class="say" id="say" spellcheck="false"></textarea>
    <div class="row"><button class="btn main" data-do="points">Show the points</button>${mock ? "" : '<button class="btn" data-do="next">Another question</button>'}</div></section>`;
  tick(); clock = setInterval(tick, 1000);
  drawMenu();
  if (focus) { const h = document.querySelector("#card h2"); h.focus({ preventScroll: true }); $("card").scrollIntoView({ block: "nearest" }); }
}

function showPoints() {
  if (shownPoints) return;
  shownPoints = true; stopClock();
  document.querySelector("#card .task .row").remove();
  $("card").insertAdjacentHTML("beforeend", `<section class="points" tabindex="-1">
    <h3>Which points did you say?</h3>
    ${now.points.map((p, i) => `<label class="point"><input type="checkbox" data-point="${i}"><span>${p}</span></label>`).join("")}
    <h3>A good answer</h3><p>${now.answer}</p>
    <h3>They may ask next</h3><p>${now.more}</p>
    <h3>Read it again</h3><p class="links">${now.lessons.map((n) => `<a href="${lessonOf(n)}">${esc(n)}</a>`).join("")}</p>
    <div class="row end"><span id="sum"></span><button class="btn main" data-do="save"></button></div></section>`);
  countPoints();
  const box = document.querySelector(".points");
  box.focus({ preventScroll: true }); box.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
}
const said = () => document.querySelectorAll("[data-point]:checked").length;
function countPoints() {
  $("sum").textContent = `You said ${said()} of ${now.points.length} points.`;
  document.querySelector("[data-do=save]").textContent = mock && mock.done.length === MOCK.length - 1 ? "Save and see the result" : "Save and next question";
}

function savePoint() {
  const share = said() / now.points.length;
  points = readPoints(); // another tab can have saved something
  points[now.key] = [share, (points[now.key]?.[1] || 0) + 1, Date.now()];
  savePoints(points);
  if (!mock) return ask(nextQuestion(), true);
  mock.done.push([now, share]);
  if (mock.done.length < MOCK.length) ask(mock.list[mock.done.length], true); else result();
}

function startMock() {
  const any = (list) => list[Math.floor(Math.random() * list.length)];
  mock = { done: [], list: MOCK.map((names, i) => i ? any(ALL.filter((q) => names.includes(q.topic))) : ALL.find((q) => q.topic === "About you")) };
  ask(mock.list[0], true);
}

function result() {
  const total = mock.done.reduce((s, [, x]) => s + x, 0) / mock.done.length;
  const weak = mock.done.filter(([, x]) => x < .6).sort((a, b) => a[1] - b[1]);
  $("card").innerHTML = `<section class="part task"><h2 tabindex="-1">You said ${percent(total)} of the points</h2>
    <p>${weak.length ? `Repeat ${weak.length === 1 ? "one question" : weak.length + " questions"}. Read the lesson first, and then say the answer again.` : "Every answer had most of its points. Now do it with a person."}</p>
    <div class="row"><button class="btn main" data-do="mock">New mock interview</button></div></section>
    <section class="points"><h3>All answers</h3><ul class="result">${mock.done.map(([q, x]) => `<li><b>${percent(x)}, ${esc(q.topic)}</b>${q.q}${x < .6 ? `<p class="links">${q.lessons.map((n) => `<a href="${lessonOf(n)}">${esc(n)}</a>`).join("")}</p>` : ""}</li>`).join("")}</ul></section>`;
  drawMenu();
  document.querySelector("#card h2").focus({ preventScroll: true }); $("card").scrollIntoView({ block: "nearest" });
}

function openTopic(focus) {
  const name = decodeURIComponent(location.hash.slice(1));
  topic = INTERVIEW.find((t) => slug(t.name) === name)?.name || "";
  mock = null; now = null;
  ask(nextQuestion(), focus);
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b?.dataset.do === "points") showPoints();
  else if (b?.dataset.do === "next") ask(nextQuestion(), true);
  else if (b?.dataset.do === "save") savePoint();
  else if (b?.dataset.do === "mock" || b?.dataset.modeOf === "mock") startMock();
  else if (b?.dataset.modeOf === "practice") openTopic(true);
});
document.addEventListener("change", (e) => { if (e.target.dataset.point) countPoints(); });
$("menu").addEventListener("click", (e) => { const a = e.target.closest("a"); if (a && a.hash === location.hash) { e.preventDefault(); openTopic(true); } });
addEventListener("hashchange", () => openTopic(true));
addEventListener("storage", (e) => { if (e.key === KEY) { read(load()); drawTheme(); } else if (e.key === POINTS) { points = readPoints(); drawMenu(); } });

onLook = () => { document.body.style.cssText = posterCSS(LAST, look, mode); };
$("panel").innerHTML = `<div><p>${ALL.length} questions in ${INTERVIEW.length} topics</p><h1 style="--w:10">Practice the interview</h1></div>${ART[LAST]}`;
drawTheme();
openTopic(false);
