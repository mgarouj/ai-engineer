/* Shows one lesson. The address says which: lesson.html#1/variables-and-types
   lesson.html#guide shows the page "Before you start". */
let shown = 0; // the step of this lesson: it gives the colors and the drawing
const PARTS = [["overview", "Overview"], ["diagram", "Diagram"], ["course", "Course"], ["solved", "Exercise"], ["steps", "Small steps"], ["practice", "Your turn"], ["real", "On your computer"], ["quiz", "Quiz"], ["summary", "Summary"]];

function blocksHTML(blocks) { // a block is { h: html } or { c: code }
  return (blocks || []).map((b) => b.h ?? `<div data-code="${esc(b.c)}"></div>`).join("");
}

function connect(root) { // makes the code boxes and the menu work
  root.querySelectorAll("[data-code]").forEach((el) => { const c = el.dataset.code; el.removeAttribute("data-code"); mountCode(el, { code: c }); });
  document.querySelectorAll("[data-jump]").forEach((a) => { a.onclick = (e) => { e.preventDefault(); const p = $("part-" + a.dataset.jump); p.scrollIntoView(); p.focus({ preventScroll: true }); follow(); }; });
}

function drawGuide() {
  const first = STEPS[0].all[0];
  shown = 0;
  document.body.dataset.step = 1;
  onLook();
  say("");
  $("level").innerHTML = "";
  document.title = "Before you start";
  $("panel").innerHTML = `<div><p>What the course does, and what you do on your computer</p><h1 style="--w:9">Before you start</h1></div>${ART[0]}`;
  $("menu").innerHTML = GUIDE.map((g, i) => `<a href="#" data-jump="${i}">${esc(g.name)}</a>`).join("");
  $("lesson").innerHTML = GUIDE.map((g, i) => `<section class="part" id="part-${i}" tabindex="-1"><h2>${esc(g.name)}</h2>${blocksHTML(g.blocks)}</section>`).join("")
    + `<div class="end"><a class="btn main" href="${lessonURL(0, first)}">Next: ${esc(first.name)}</a></div>`;
  connect($("lesson"));
}

/* The questions at the end. A wrong answer gives a link to the title of the course that explains it. */
function mountQuiz(box, quiz) {
  const titles = $("part-course").querySelectorAll("h3"), first = []; // first[i]: was the first try of question i right?
  const mix = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const link = (i) => `<a href="#" data-see="${i}">${titles[quiz[i].see].innerHTML}</a>`;
  box.innerHTML = `<p>Choose an answer. If it is wrong, you get a link to the part that you should read again.</p>${quiz.map((q, i) => `<div class="ask" role="group" aria-labelledby="ask-${i}" id="q-${i}" tabindex="-1">
    <p class="q" id="ask-${i}">${i + 1}. ${q.q}</p>${mix([[q.right, 1], ...q.wrong.map((w) => [w, 0])]).map(([t, ok]) => `<button class="opt" data-ok="${ok}"><span>${t}</span></button>`).join("")}<p class="reply" role="status"></p></div>`).join("")}<div class="result" role="status"></div>`;
  box.onclick = (e) => {
    const opt = e.target.closest(".opt"), see = e.target.closest("[data-see]");
    if (see) { e.preventDefault(); return lookAgain(+see.dataset.see); }
    if (e.target.closest("[data-again]")) { mountQuiz(box, quiz); return box.querySelector(".ask").focus(); }
    if (!opt || opt.ariaDisabled) return;
    const ask = opt.closest(".ask"), i = +ask.id.slice(2), ok = opt.dataset.ok === "1", reply = ask.querySelector(".reply");
    first[i] ??= ok;
    opt.classList.add(ok ? "ok" : "no");
    opt.ariaDisabled = "true"; // not "disabled": the words of a used answer can still be clicked for Arabic
    reply.className = "reply " + (ok ? "ok" : "no");
    reply.innerHTML = ok ? `<b>Right.</b> ${quiz[i].why}` : `<b>Not right.</b> Read this part again: ${link(i)}. Then try another answer.`;
    if (!ok) return;
    ask.querySelectorAll(".opt").forEach((b) => { b.ariaDisabled = "true"; });
    if (box.querySelectorAll(".opt.ok").length < quiz.length) return;
    const missed = [...new Map(quiz.map((q, n) => [q.see, n]).filter(([, n]) => !first[n])).values()];
    box.querySelector(".result").innerHTML = `<p><b>${quiz.length - first.filter((x) => !x).length} of ${quiz.length} right on the first try.</b> ${missed.length ? "Read again:" : "You missed nothing in these questions."}</p>
      ${missed.length ? `<ul>${missed.map((n) => `<li>${link(n)}</li>`).join("")}</ul>` : ""}<button class="btn" data-again>Start the quiz again</button>`;
  };
  function lookAgain(i) {
    document.querySelectorAll(".again").forEach((x) => x.classList.remove("again"));
    document.querySelectorAll(".return").forEach((x) => x.remove());
    const h = titles[quiz[i].see];
    h.classList.add("again");
    h.tabIndex = -1;
    h.insertAdjacentHTML("afterend", `<p class="return"><a href="#">Back to question ${i + 1}</a></p>`);
    h.nextElementSibling.onclick = (e) => { e.preventDefault(); const q = $("q-" + i); q.scrollIntoView({ block: "center" }); q.focus({ preventScroll: true }); follow(); };
    h.scrollIntoView();
    h.focus({ preventScroll: true });
    follow();
  }
}

function drawLesson() {
  if (location.hash === "#guide") return drawGuide();
  const [stepNo, name] = decodeURIComponent(location.hash.slice(1)).split("/");
  const si = stepNo - 1, step = STEPS[si], i = step ? step.all.findIndex((c) => slug(c.name) === name) : -1;
  const item = step?.all[i], lesson = item && LESSONS[item.key];
  const root = $("lesson");
  shown = step ? si : 0;
  document.body.dataset.step = shown + 1;
  onLook();
  say("");
  $("level").innerHTML = "";
  if (!lesson) {
    document.title = "Lesson not found";
    $("panel").innerHTML = `<div><h1>${item ? esc(item.name) : "Lesson not found"}</h1></div>${ART[shown]}`;
    $("menu").innerHTML = "";
    root.innerHTML = `<p>${item ? "This lesson is not written yet." : "This link does not match a lesson."} Go back to the roadmap and choose another one.</p>`;
    return;
  }
  $("level").innerHTML = `<i data-level="${lesson.level}"><b></b><b></b><b></b></i>${["Good to know", "Important", "Very important"][lesson.level - 1]}`;
  const isTask = step.build.includes(item), group = step.groups.find((g) => g.items.includes(item));
  const diagram = DIAGRAMS[item.name], link = (n) => step.all[n] && LESSONS[step.all[n].key] && step.all[n];
  const prev = link(i - 1), next = link(i + 1);
  const parts = PARTS.filter(([id]) => id === "diagram" ? diagram : lesson[id]);
  const label = (id, text) => isTask && id === "course" ? "How to do it" : isTask && id === "practice" ? "Build it" : text;
  document.title = item.name;
  const words = item.name.split(/[\s-]+/).map((w) => w.length);
  $("panel").innerHTML = `<div><p>${esc(step.n)}, ${isTask ? "project task" : esc(group.name) + ", lesson"} ${item.num}</p><h1 style="--w:${Math.max(9, ...words)}">${esc(item.name)}</h1></div>${ART[si]}`;
  $("menu").innerHTML = `${parts.map(([id, t]) => `<a href="#" data-jump="${id}">${label(id, t)}</a>`).join("")}`;
  root.innerHTML = `
    ${parts.map(([id, t]) => `<section class="part ${id === "practice" ? "task" : id}" id="part-${id}" tabindex="-1"><h2>${label(id, t)}</h2>${
      id === "diagram" ? '<div class="dia"></div>'
      : id === "solved" ? blocksHTML(lesson.solved) + `<p>Write it yourself first. If you cannot find it, open the help, and then the solution.</p><div class="try"></div><details><summary>Help: how to think about it</summary>${blocksHTML(lesson.plan)}</details><details><summary>Show the solution</summary>${blocksHTML(lesson.solution)}</details>`
      : id === "steps" ? "<p>Each step uses one idea of the next exercise. Try it first, then compare with the answer.</p>" + lesson.steps.map((s, n) => `<h3>${n + 1}. ${s.name}</h3>${blocksHTML(s.text)}<div class="step"></div><details><summary>Show the answer</summary>${blocksHTML([{ c: s.answer.trimEnd() }])}</details>`).join("")
      : id === "quiz" ? '<div class="quiz"></div>'
      : id === "practice" ? blocksHTML(lesson.practice) + '<div class="answer"></div>' + (lesson.hints || []).map((h, n) => `<details><summary>Hint ${n + 1}</summary><p>${h}</p></details>`).join("")
      : blocksHTML(lesson[id])}</section>`).join("")}
    <div class="end"><button class="btn" id="mark"></button>${prev ? `<a class="btn" href="${lessonURL(si, prev)}">Back: ${esc(prev.name)}</a>` : ""}${next ? `<a class="btn main" href="${lessonURL(si, next)}">Next: ${esc(next.name)}</a>` : '<a class="btn main" href="index.html">Back to the roadmap</a>'}</div>`;

  const mark = $("mark");
  const paintMark = () => { mark.textContent = done[item.key] ? "✓ Done. Undo" : "Mark as done"; };
  const setDone = (yes) => { read(load()); if (yes) done[item.key] = true; else delete done[item.key]; save(); paintMark(); };
  mark.onclick = () => setDone(!done[item.key]);
  paintMark();
  if (diagram) mountDiagram(root.querySelector(".dia"), diagram);
  connect(root);
  if (lesson.quiz) mountQuiz(root.querySelector(".quiz"), lesson.quiz);
  if (lesson.solved) mountCode(root.querySelector(".try"), { code: lesson.begin, storeKey: `ai-lesson::${item.key}::exercise` });
  root.querySelectorAll(".step").forEach((el, n) => { const s = lesson.steps[n]; mountCode(el, { code: s.starter, tests: s.tests, storeKey: `ai-lesson::${item.key}::step ${n + 1}` }); });
  if (lesson.practice) mountCode(root.querySelector(".answer"), { code: lesson.starter, tests: lesson.tests, storeKey: "ai-lesson::" + item.key, onPass: () => { setDone(true); say("This lesson is now ticked on your roadmap."); } });
}
// The menu on the left can be hidden. The browser remembers it for the next lessons.
const MENU = "ai-lesson-menu";
let menuOpen = true;
try { menuOpen = localStorage.getItem(MENU) !== "hidden"; } catch {}
function drawMenu() {
  $("menu").hidden = !menuOpen;
  document.querySelector(".book").classList.toggle("wide", !menuOpen);
  $("toggle").textContent = menuOpen ? "Hide menu" : "Show menu";
  $("toggle").setAttribute("aria-expanded", menuOpen);
}
$("toggle").onclick = () => {
  menuOpen = !menuOpen;
  try { localStorage.setItem(MENU, menuOpen ? "open" : "hidden"); } catch {}
  drawMenu();
};
drawMenu();

// Show in the menu which part is on the screen.
function follow() {
  const parts = [...document.querySelectorAll(".part")], atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const now = scrollY < 40 ? parts[0] : atEnd ? parts.at(-1) : parts.findLast((p) => p.getBoundingClientRect().top < innerHeight * .35) || parts[0];
  document.querySelectorAll("[data-jump]").forEach((a) => a.toggleAttribute("aria-current", "part-" + a.dataset.jump === now?.id));
}
addEventListener("scroll", follow, { passive: true });
addEventListener("resize", follow);
onLook = () => { document.body.style.cssText = posterCSS(shown, look, mode); };
addEventListener("hashchange", () => { stopPython("Stopped."); drawLesson(); scrollTo(0, 0); follow(); });
addEventListener("storage", (e) => { if (e.key === KEY) { read(load()); drawTheme(); } });
drawTheme();
drawLesson();
follow();
