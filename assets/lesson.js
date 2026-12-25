/* Shows one lesson. The address says which: lesson.html#1/variables-and-types
   lesson.html#guide shows the page "Before you start". */
let shown = 0; // the step of this lesson: it gives the colors and the drawing
const PARTS = [["overview", "Overview"], ["diagram", "Diagram"], ["course", "Course"], ["solved", "Solved exercise"], ["practice", "Your turn"], ["real", "On your computer"]];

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
  document.title = "Before you start";
  $("panel").innerHTML = `<div><p>What the course does, and what you do on your computer</p><h1 style="--w:9">Before you start</h1></div>${ART[0]}`;
  $("menu").innerHTML = GUIDE.map((g, i) => `<a href="#" data-jump="${i}">${esc(g.name)}</a>`).join("");
  $("lesson").innerHTML = GUIDE.map((g, i) => `<section class="part" id="part-${i}" tabindex="-1"><h2>${esc(g.name)}</h2>${blocksHTML(g.blocks)}</section>`).join("")
    + `<div class="end"><a class="btn main" href="${lessonURL(0, first)}">Next: ${esc(first.name)}</a></div>`;
  connect($("lesson"));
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
  if (!lesson) {
    document.title = "Lesson not found";
    $("panel").innerHTML = `<div><h1>${item ? esc(item.name) : "Lesson not found"}</h1></div>${ART[shown]}`;
    $("menu").innerHTML = "";
    root.innerHTML = `<p>${item ? "This lesson is not written yet." : "This link does not match a lesson."} Go back to the roadmap and choose another one.</p>`;
    return;
  }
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
      : id === "solved" ? blocksHTML(lesson.solved) + `<h3>How to think about it</h3>${blocksHTML(lesson.plan)}<details><summary>Show the solution</summary>${blocksHTML(lesson.solution)}</details>`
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
