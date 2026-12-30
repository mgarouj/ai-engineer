/* Python in the browser (Pyodide), in a worker so an endless loop can be stopped. */
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.29.0/full/";
const RUN_LIMIT = 20; // seconds

const RUNNER = `
import sys, io, json, traceback, builtins, base64, warnings
warnings.filterwarnings("ignore")
CARS = """km,price
20000,9100
35000,8450
48000,8000
60000,7700
75000,6900
90000,6350
110000,5700
130000,4800
150000,4300
180000,3000
"""

def _students():
    """An invented class of 200 students, always the same. Some grades are missing on purpose."""
    import random
    r = random.Random(42)
    middle = {"Gryffindor": (45, 12, 78), "Hufflepuff": (43, 5, 56), "Ravenclaw": (72, 12, 54), "Slytherin": (74, 5, 57)}
    rows = ["Index,House,Hand,Potions,Runes,Flying,History,Astronomy"]
    for i in range(200):
        house = r.choice(list(middle))
        p, u, f = middle[house]
        runes = round(r.gauss(u, 1.4), 2)
        grades = [round(r.gauss(p, 6.5), 1), runes, round(r.gauss(f, 8), 1), round(r.gauss(50, 10), 1), round(100 - 5 * runes, 2)]
        cells = ["" if r.random() < 0.03 else str(g) for g in grades]
        rows.append(",".join([str(i), house, r.choice(["Right", "Right", "Left"])] + cells))
    return "\\n".join(rows) + "\\n"
STUDENTS = _students()

def _tumors():
    """300 invented tumors, always the same. M = malignant, B = benign. Not medical data."""
    import random
    r = random.Random(7)
    rows = ["id,diagnosis,radius,texture,edge,spots"]
    for i in range(300):
        a, t, e, s = (r.gauss(0, 1) for _ in range(4))
        bad = 1.5 * a + 0.9 * e + 1.5 * (s * s - 1) - 0.5 + r.gauss(0, 0.35) > 0
        rows.append(f"{1000 + i},{'M' if bad else 'B'},{14 + 3 * a:.2f},{19 + 4 * t:.2f},{0.1 + 0.02 * e:.4f},{8 + 2 * s:.2f}")
    return "\\n".join(rows) + "\\n"
TUMORS = _tumors()

def _install(files):
    """Write the imitation of PyTorch where Python can import it."""
    import os
    for path, text in json.loads(files).items():
        os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
        with open(path, "w") as f: f.write(text)

def _prepare(code):
    """Things that must be ready before the clock starts: the leaf photos of step 4, asyncio and FastAPI for step 8."""
    if "leaf" in code or "leaves" in code:
        import leaf_maker; leaf_maker.write_files()
    if "shop/" in code or '"shop"' in code:
        import shop_maker; shop_maker.write_files()
    if "asyncio" in code or "fastapi" in code:
        import page_async; page_async.install(web="fastapi" in code)

def _imports(code):
    """Names of the modules that the code imports."""
    import re
    found = []
    for a, b in re.findall(r"^[ \\t]*(?:from[ \\t]+([\\w.]+)[ \\t]+import|import[ \\t]+(.+))", code, re.M):
        found += [a] if a else [n.split("#")[0].split(" as ")[0].strip() for n in b.split(",")]
    return [n.split(".")[0] for n in found]

def _explain(e):
    where = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "your code"]
    line = e.lineno if isinstance(e, SyntaxError) and e.filename == "your code" else (where[-1] if where else None)
    return type(e).__name__ + ": " + (e.msg if isinstance(e, SyntaxError) else str(e)) + (f"  (line {line})" if line else "")

def _execute(code, lines):
    """Run code in a clean place. Returns (names, printed text, error)."""
    feed, out = iter(lines), io.StringIO()
    def ask(prompt=""):
        print(prompt, end="")
        try: value = next(feed)
        except StopIteration: raise EOFError("your program asked for more input than it received") from None
        print(value)
        return value
    names, old, old_input, error = {"__name__": "__main__"}, sys.stdout, builtins.input, None
    sys.stdout, builtins.input = out, ask
    try:
        exec(compile(code, "your code", "exec"), names)
    except SystemExit: pass
    except BaseException as e: error = _explain(e)
    finally: sys.stdout, builtins.input = old, old_input
    return names, out.getvalue(), error

def _run(code, tests, lines):
    with open("cars.csv", "w") as f: f.write(CARS)
    with open("students.csv", "w") as f: f.write(STUDENTS)
    with open("tumors.csv", "w") as f: f.write(TUMORS)
    _prepare(code + (tests or ""))
    if "matplotlib" in sys.modules:
        import matplotlib.pyplot as plt; plt.close("all")
    names, output, error = _execute(code, lines)
    result = {"out": output[:20000], "err": error, "img": [], "fail": None}
    if tests and not error:
        def run(*given):
            _, text, problem = _execute(code, [str(g) for g in given])
            assert problem is None, "Your program stopped with " + str(problem)
            return text
        scope = dict(names, output=output, code=code, run=run)
        hidden, sys.stdout = sys.stdout, io.StringIO()
        try: exec(compile(tests, "checks", "exec"), scope)
        except AssertionError as e: result["fail"] = str(e) or "One check did not pass."
        except NameError as e: result["fail"] = f"{e}. Check the name asked for in the exercise."
        except BaseException as e: result["fail"] = "Your code runs, but a check stopped with " + _explain(e)
        finally: sys.stdout = hidden
    if "matplotlib" in sys.modules:
        import matplotlib.pyplot as plt
        for n in plt.get_fignums():
            b = io.BytesIO(); plt.figure(n).savefig(b, format="png", dpi=110, bbox_inches="tight")
            result["img"].append(base64.b64encode(b.getvalue()).decode())
    return json.dumps(result)
`;

const WORKER = `
importScripts(${JSON.stringify(PYODIDE + "pyodide.js")});
const ready = loadPyodide({ indexURL: ${JSON.stringify(PYODIDE)}, env: { MPLBACKEND: "AGG", HOME: "/home/pyodide" } }).then((py) => { py.runPython(${JSON.stringify(RUNNER)}); py.globals.get("_install")(${JSON.stringify(JSON.stringify(TORCH_FILES))}); return py; });
onmessage = async ({ data }) => {
  try {
    const py = await ready;
    // Not loadPackagesFromImports: in this version it picks "numpy-tests" in place of "numpy".
    const all = data.code + "\\n" + (data.tests || "");
    const wanted = new Set(py.globals.get("_imports")(all).toJs());
    if (["torch", "pretrained", "transformers", "sentence_transformers", "fake_llm"].some((n) => wanted.has(n)) || /leaf|leaves/.test(all)) wanted.add("numpy");
    if (wanted.has("leaf_tools")) wanted.add("cv2");
    if (wanted.has("fastapi")) wanted.add("httpx");
    const names = Object.values(py.lockfile.packages).filter((p) => !p.name.endsWith("-tests") && p.imports.some((i) => wanted.has(i))).map((p) => p.name);
    if (names.length) await py.loadPackage(names, { messageCallback() {} });
    py.globals.get("_prepare")(all);
    postMessage({ id: data.id, started: true });
    postMessage({ id: data.id, result: JSON.parse(py.globals.get("_run")(data.code, data.tests || "", py.toPy(data.lines))) });
  } catch (e) { postMessage({ id: data.id, broken: String(e.message || e) }); }
};`;

let worker = null, job = null, jobs = 0;
function stopPython(reason) {
  worker?.terminate(); worker = null;
  if (job) { clearTimeout(job.timer); const j = job; job = null; j.resolve({ out: "", err: reason, img: [], fail: null }); }
}
function runPython(code, { tests = "", lines = [], onState = () => {} } = {}) {
  if (job) stopPython("Stopped, because you started another program.");
  return new Promise((resolve) => {
    const id = ++jobs;
    job = { id, resolve, timer: 0 };
    onState(worker ? "Running…" : "Starting Python. The first time takes a few seconds…");
    if (!worker) {
      worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: "text/javascript" })));
      worker.onerror = () => stopPython("Python could not start. Check your internet connection, then run again.");
    }
    worker.onmessage = ({ data }) => {
      if (!job || data.id !== job.id) return;
      if (data.started) {
        onState("Running…");
        job.timer = setTimeout(() => stopPython(`Stopped after ${RUN_LIMIT} seconds. Look for a loop that never ends.`), RUN_LIMIT * 1000);
      } else if (data.broken) stopPython("Python could not load what it needs. Check your internet connection, then run again. (" + data.broken.slice(0, 160) + ")");
      else { clearTimeout(job.timer); job = null; resolve(data.result); }
    };
    worker.postMessage({ id, code, tests, lines });
  });
}

/* ---------- Editor ---------- */
const WORDS = "False None True and as assert break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with yield".split(" ");
const TOKEN = new RegExp(`(#[^\\n]*)|([fr]?"""[\\s\\S]*?"""|[fr]?"(?:\\\\.|[^"\\\\\\n])*"|[fr]?'(?:\\\\.|[^'\\\\\\n])*')|\\b(${WORDS.join("|")})\\b`, "g");
function paintCode(src) {
  let html = "", at = 0;
  for (const m of src.matchAll(TOKEN)) {
    html += esc(src.slice(at, m.index)) + `<span class="t-${m[1] ? "c" : m[2] ? "s" : "k"}">${esc(m[0])}</span>`;
    at = m.index + m[0].length;
  }
  return html + esc(src.slice(at)) + "\n";
}

/* box: element to fill. opts: code, tests, storeKey (remember what was typed), onPass */
function mountCode(box, { code, tests, storeKey, onPass }) {
  let text = code;
  if (storeKey) try { text = localStorage.getItem(storeKey) ?? code; } catch {}
  box.className = "code";
  box.innerHTML = `<div class="edit"><div class="nums" aria-hidden="true"></div><div class="typed"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Python code"></textarea></div></div>
    <div class="run"><label class="stdin" hidden>What you type into the program, one answer per line<textarea rows="2"></textarea></label>
    <button class="btn ${tests ? "" : "main"}" data-c="run">Run</button>${tests ? '<button class="btn main" data-c="check">Check my answer</button>' : ""}<button class="btn" data-c="stop" hidden>Stop</button><button class="btn" data-c="undo">Reset code</button><span class="state" role="status"></span></div><div class="out" hidden></div>`;
  const area = box.querySelector(".edit textarea"), pre = box.querySelector("pre"), nums = box.querySelector(".nums"), state = box.querySelector(".state"), out = box.querySelector(".out");
  const stdin = box.querySelector(".stdin"), btn = (n) => box.querySelector(`[data-c=${n}]`);
  let ghost = "", ghostAt = 0; // the gray end of the word, and its place
  const paint = () => {
    const v = area.value;
    pre.innerHTML = ghost ? paintCode(v.slice(0, ghostAt)).slice(0, -1) + `<span class="ghost">${ghost}</span>` + paintCode(v.slice(ghostAt)) : paintCode(v);
    nums.textContent = area.value.split("\n").map((_, i) => i + 1).join("\n");
    stdin.hidden = !/\binput\(/.test(area.value);
    btn("undo").hidden = area.value === code;
  };
  area.value = text; paint();
  const hideGhost = () => { if (ghost) { ghost = ""; paint(); } };
  const touch = matchMedia("(hover:none)"); // no Tab key on a phone
  area.addEventListener("blur", hideGhost);
  document.addEventListener("selectionchange", () => { if (ghost && (area.selectionStart !== ghostAt || area.selectionEnd !== ghostAt)) hideGhost(); });
  area.addEventListener("input", (e) => {
    ghostAt = area.selectionStart;
    ghost = /^(insertText|deleteContentBackward)$/.test(e.inputType) && !touch.matches ? suggest(area.value.slice(0, ghostAt), area.value.slice(ghostAt)) : "";
    paint(); if (storeKey) try { localStorage.setItem(storeKey, area.value); } catch {} });
  const type = (s) => { if (!document.execCommand("insertText", false, s)) { area.setRangeText(s, area.selectionStart, area.selectionEnd, "end"); area.dispatchEvent(new Event("input")); } };
  const swap = (from, to, text) => { area.setSelectionRange(from, to); if (text) type(text); else if (from < to) document.execCommand("delete"); }; // Undo still works after it
  const picked = () => { // the whole lines that the selection touches
    const v = area.value, s = area.selectionStart, e = area.selectionEnd, from = v.slice(0, s).lastIndexOf("\n") + 1;
    const end = v.indexOf("\n", e > s && v[e - 1] === "\n" ? e - 1 : e), to = end < 0 ? v.length : end;
    return { v, s, e, from, to, rows: v.slice(from, to).split("\n") };
  };
  function editRows(change) { // change(row) gives [column, how many characters to remove, text to add], or nothing
    const { s, e, from, to, rows } = picked();
    let at = from, ds = 0, de = 0;
    const text = rows.map((row) => {
      const [col, cut, add] = change(row) || [0, 0, ""], p = at + col;
      if (s >= p) ds += add.length - Math.min(cut, s - p);
      if (e >= p) de += add.length - Math.min(cut, e - p);
      at += row.length + 1;
      return row.slice(0, col) + add + row.slice(col + cut);
    }).join("\n");
    if (text !== rows.join("\n")) swap(from, to, text);
    area.setSelectionRange(s + ds, e + de);
  }
  const indent = () => editRows((row) => row && [0, 0, "    "]);
  const outdent = () => editRows((row) => [0, row.match(/^ {0,4}/)[0].length, ""]);
  function comment() {
    const { rows } = picked(), full = rows.filter((x) => x.trim());
    if (full.length && full.every((x) => /^\s*#/.test(x))) return editRows((row) => row.trim() && [row.indexOf("#"), row.match(/# ?/)[0].length, ""]);
    const col = Math.min(...(full.length ? full : rows).map((x) => x.match(/^\s*/)[0].length));
    editRows((row) => (row.trim() || !full.length) && [col, 0, "# "]);
  }
  function removeRows() {
    const { v, from, to } = picked(), last = to === v.length;
    swap(last ? Math.max(0, from - 1) : from, last ? to : to + 1, "");
  }
  function moveRows(up) {
    const { v, s, e, from, to, rows } = picked(), block = rows.join("\n");
    if (up ? !from : to === v.length) return;
    const a = up ? v.slice(0, from - 1).lastIndexOf("\n") + 1 : from, end = v.indexOf("\n", to + 1), b = up ? to : end < 0 ? v.length : end;
    const other = up ? v.slice(a, from - 1) : v.slice(to + 1, b), by = (other.length + 1) * (up ? -1 : 1);
    swap(a, b, up ? block + "\n" + other : other + "\n" + block);
    area.setSelectionRange(s + by, e + by);
  }
  function copyRows(up) {
    const { s, e, from, to, rows } = picked(), block = rows.join("\n"), by = up ? 0 : block.length + 1;
    swap(to, to, "\n" + block);
    area.setSelectionRange(s + by, e + by);
  }
  function shortcut(e) { // the same keys as in VS Code
    const cmd = e.metaKey || e.ctrlKey, up = e.key === "ArrowUp";
    if (cmd && !e.altKey && e.key === "/") return comment;
    if (cmd && e.shiftKey && !e.altKey && (e.key.toLowerCase() === "k" || e.code === "KeyK")) return removeRows;
    if (cmd && !e.shiftKey && e.key === "]") return indent;
    if (cmd && !e.shiftKey && e.key === "[") return outdent;
    if (e.altKey && !cmd && (up || e.key === "ArrowDown")) return () => (e.shiftKey ? copyRows : moveRows)(up);
    if (e.key === "Tab" && !tabMoves && !cmd && !e.altKey) {
      const { v, s, e: end, rows } = picked();
      if (e.shiftKey) return rows.some((x) => x.startsWith(" ")) && outdent; // nothing to remove: Shift+Tab leaves the editor
      if (v.slice(s, end).includes("\n")) return indent;
    }
  }
  let tabMoves = false; // after Escape, Tab leaves the editor (keyboard users)
  area.addEventListener("keydown", (e) => {
    const before = area.value.slice(0, area.selectionStart), line = before.slice(before.lastIndexOf("\n") + 1);
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") { e.preventDefault(); return btn("run").click(); }
    if (ghost && e.key === "Escape") return hideGhost();
    if (ghost && e.key === "Tab" && !e.shiftKey) { e.preventDefault(); type(ghost); return hideGhost(); }
    if (e.key === "Escape") { tabMoves = true; return; }
    const act = shortcut(e);
    if (act) { e.preventDefault(); act(); return; }
    if (e.key === "Tab" && !e.shiftKey && !tabMoves) { e.preventDefault(); type("    "); }
    else if (e.key === "Enter") { e.preventDefault(); type("\n" + line.match(/^ */)[0] + (/:\s*(#.*)?$/.test(line) ? "    " : "")); }
    else if (e.key === "Backspace" && area.selectionStart === area.selectionEnd && /^ +$/.test(line) && line.length % 4 === 0) {
      e.preventDefault(); area.setSelectionRange(area.selectionStart - 4, area.selectionEnd); document.execCommand("delete");
    }
    if (e.key !== "Tab") tabMoves = false;
  });
  async function go(withTests) {
    btn("stop").hidden = false;
    const typed = stdin.hidden ? "" : stdin.querySelector("textarea").value;
    const r = await runPython(area.value, { tests: withTests ? tests : "", lines: typed ? typed.replace(/\n$/, "").split("\n") : [], onState: (s) => { state.textContent = s; } });
    btn("stop").hidden = true; state.textContent = ""; out.hidden = false;
    const passed = withTests && !r.err && !r.fail;
    out.innerHTML = (withTests ? `<p class="verdict ${passed ? "ok" : "no"}">${passed ? "Correct. All checks passed." : r.err ? "Your code stopped with an error." : "Not yet. " + esc(r.fail)}</p>` : "")
      + (r.out ? `<pre>${esc(r.out)}</pre>` : "") + (r.err ? `<pre class="err">${esc(r.err)}</pre>` : "")
      + r.img.map((b) => `<img alt="Chart drawn by your code" src="data:image/png;base64,${b}">`).join("")
      + (!r.out && !r.err && !r.img.length && !withTests ? "<pre>The program ran and printed nothing. Use print() to show a result.</pre>" : "");
    if (passed) onPass?.();
  }
  btn("run").onclick = () => go(false);
  if (tests) btn("check").onclick = () => go(true);
  btn("stop").onclick = () => stopPython("You stopped the program.");
  btn("undo").onclick = () => { area.value = code; area.dispatchEvent(new Event("input")); area.focus(); };
}
