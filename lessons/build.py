#!/usr/bin/env python3
"""Turn the lesson files (step1/*.md) into step1.js, which the pages load.

Edit a .md file, then run:  python3 lessons/build.py

File:    first line "# project :: group", then lessons.
Lesson:  "## Concept name" exactly as on the roadmap, then parts:
         ### level (very important, important or good to know: the small icon at the top of the page),
         ### overview, ### course,
         ### solved (the exercise, with ```begin: the code at the start, without the answer), ### plan, ### solution (both are hidden at first),
         ### steps (only before a hard practice), ### practice (with ```starter and ```tests), ### hints (a list),
         ### real (only when the page uses an imitation), ### quiz,
         ### summary (the end of the page: the main idea in one or two sentences, then "#### What to remember" and a short list)
Steps:   small exercises. Each one is "#### title", text, then ```starter, ```tests and ```answer.
         Never put the answer of the practice in them: use other data.
Quiz:    "? question", then "+ right answer" (one), "- wrong answer" (two or more),
         "@ a #### title of the course" to read again after a wrong answer, "> why" for the right one
Example: "**Example 1: what it does**", ```python (clean, no comments), ```output (what it prints, and for a chart
         a line "picture: file in assets/outputs | what it shows"), then "**Explanation:**" and a list: the shapes, each strange name or option, and one line of the output calculated by hand
Picture: a ```picture block. First line "file in assets/pictures | what the picture shows".
         Then one line for each mark: "x y width height side | text". The numbers are pixels of the file.
         side (above, below, left or right) is where the number of the mark goes.

guide.md is the page "Before you start". Each "## " in it is one part.
interview.md has the questions of the page "Practice the interview". The format is at its top.
"""
import html, json, re, struct, sys
from itertools import groupby
from pathlib import Path

HERE = Path(__file__).parent
LEVELS = ["good to know", "important", "very important"]
PARTS = ["level", "overview", "course", "solved", "plan", "solution", "steps", "practice", "hints", "real", "quiz", "summary"]

def inline(t):
    codes = []
    def keep(m):
        codes.append(f"<code>{html.escape(m[1])}</code>")
        return f"\0{len(codes) - 1}\0"
    t = html.escape(re.sub(r"`([^`]+)`", keep, t), quote=False)     # code first: ** inside code is not bold
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*([^\s*](?:[^*]*[^\s*])?)\*(?![\w*])", r"<em>\1</em>", t)
    t = re.sub(r"\[([^\]]+)\]\((https://[^)\s]+)\)", r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)
    t = re.sub(r"\[([^\]]+)\]\(([a-z]+\.html(?:#[^)\s]*)?)\)", r'<a href="\2">\1</a>', t)
    return re.sub(r"\0(\d+)\0", lambda m: codes[int(m[1])], t)

def kind_of(line):
    if not line.strip(): return "gap"
    if line.startswith("#### "): return "title"
    if line.startswith("- "): return "ul"
    if re.match(r"\d+\. ", line): return "ol"
    return "table" if line.startswith("|") else "p"

def prose(text):
    """Lines of the same kind that follow each other make one element. No empty line is needed between kinds."""
    out = []
    for kind, group in groupby(text.strip().split("\n"), kind_of):
        lines = list(group)
        if kind == "title": out += [f"<h3>{inline(l[5:])}</h3>" for l in lines]
        elif kind == "ul": out.append("<ul>" + "".join(f"<li>{inline(l[2:])}</li>" for l in lines) + "</ul>")
        elif kind == "ol": out.append(f'<ol start="{int(lines[0].split(".")[0])}">'.replace(' start="1"', "") + "".join("<li>" + inline(l.split(". ", 1)[1]) + "</li>" for l in lines) + "</ol>")
        elif kind == "table":
            rows = [[c.strip() for c in l.strip("|").split("|")] for l in lines if not re.match(r"^\|[-| ]+\|$", l)]
            row = lambda r, tag: "<tr>" + "".join(f"<{tag}>{inline(c)}</{tag}>" for c in r) + "</tr>"
            out.append('<div class="scroll"><table>' + row(rows[0], "th") + "".join(row(r, "td") for r in rows[1:]) + "</table></div>")
        elif kind == "p": out.append(f"<p>{inline(' '.join(lines))}</p>")
    return "".join(out)

def picture(text):
    """A screenshot with numbered marks, and the text of each mark under it."""
    head, *lines = text.strip().split("\n")
    name, alt = head.split(" | ")
    file = HERE.parent / "assets/pictures" / name
    if not file.exists(): sys.exit(f"no picture: {file}")
    w, h = struct.unpack(">II", file.read_bytes()[16:24])     # a PNG file has its size here
    marks, items = "", ""
    for n, line in enumerate(lines, 1):
        place, says = line.split(" | ", 1)
        x, y, wide, high, side = place.split()
        if side not in ("above", "below", "left", "right"): sys.exit(f"{name}: unknown side {side}")
        pos = ";".join(f"{k}:{round(100 * int(v) / size, 2)}%" for k, v, size in (("left", x, w), ("top", y, h), ("width", wide, w), ("height", high, h)))
        marks += f'<span class="mark {side}" style="{pos}"><b>{n}</b></span>'
        items += f"<li><b>{n}</b><span>{inline(says)}</span></li>"
    return f'<figure class="picture"><div><img src="assets/pictures/{name}" width="{w}" height="{h}" alt="{html.escape(alt)}"><span aria-hidden="true">{marks}</span></div><ol>{items}</ol></figure>'

def protect(text):
    """An output can contain lines that start with ##. Put a mark before them, so they are not read as titles."""
    return re.sub(r"^```output\n.*?^```", lambda m: re.sub(r"^(?=##)", "\1", m[0], flags=re.M), text, flags=re.S | re.M)

def output(text):
    """What an example prints. A line "picture: file | what it shows" is a chart from assets/outputs."""
    lines = text.replace("\1", "").rstrip().split("\n")
    printed = "\n".join(l for l in lines if not l.startswith("picture: "))
    inside = f"<pre>{html.escape(printed)}</pre>" if printed.strip() else ""
    for l in lines:
        if not l.startswith("picture: "): continue
        name, alt = l[9:].split(" | ", 1)
        file = HERE.parent / "assets/outputs" / name
        if not file.exists(): sys.exit(f"no picture: {file}")
        w, h = struct.unpack(">II", file.read_bytes()[16:24])
        inside += f'<img src="assets/outputs/{name}" width="{w}" height="{h}" alt="{html.escape(alt)}" loading="lazy">'
    return f'<p class="label">Output</p><div class="code result-of"><div class="out">{inside}</div></div>'

def blocks(text, lesson):
    out = []
    for i, bit in enumerate(re.split(r"^```(\w+)\n(.*?)^```\s*$", text, flags=re.S | re.M)):
        kind = i % 3
        if kind == 0 and bit.strip(): out.append({"h": prose(bit)})
        elif kind == 1: lang = bit
        elif kind == 2:
            if lang in ("begin", "starter", "tests", "answer"): lesson[lang] = bit.rstrip("\n") + "\n"
            elif lang == "picture": out.append({"h": picture(bit)})
            elif lang == "output": out.append({"h": output(bit)})
            elif lang == "text": out.append({"h": f'<div class="code"><div class="out" style="border:0"><pre>{html.escape(bit.rstrip())}</pre></div></div>'})
            else: out.append({"c": bit.rstrip("\n")})
    return out

def steps(text, where):
    out = []
    for bit in re.split(r"^#### ", text, flags=re.M)[1:]:
        title, body = bit.split("\n", 1)
        step = {"name": inline(title.strip())}
        step["text"] = blocks(body, step)
        if not {"starter", "tests", "answer"} <= step.keys(): sys.exit(f"{where}: the step {title} needs starter, tests and answer")
        out.append(step)
    return out

def quiz(text, lesson, where):
    titles = re.findall(r"<h3>(.*?)</h3>", "".join(b.get("h", "") for b in lesson["course"]))
    out = []
    for bit in re.split(r"^\? ", text, flags=re.M)[1:]:
        ask, *lines = bit.strip().split("\n")
        get = lambda sign: [inline(l[2:].strip()) for l in lines if l.startswith(sign + " ")]
        right, wrong, see, why = get("+"), get("-"), get("@"), get(">")
        if not (len(right) == len(see) == len(why) == 1 and len(wrong) >= 2): sys.exit(f"{where}: a part of the quiz is absent in: {ask}")
        if see[0] not in titles: sys.exit(f"{where}: the course has no title: {see[0]}")
        if len({*right, *wrong}) != 1 + len(wrong): sys.exit(f"{where}: the same answer twice in: {ask}")
        out.append({"q": inline(ask), "right": right[0], "wrong": wrong, "see": titles.index(see[0]), "why": why[0]})
    return out

def build(step):
    lessons = {}
    for f in sorted((HERE / step).glob("*.md")):
        head, *found = re.split(r"^## ", protect(f.read_text()), flags=re.M)
        project, group = head.strip()[2:].split(" :: ")
        for text in found:
            name, body = text.split("\n", 1)
            lesson, bits = {}, re.split(r"^### (\w+)\n", body, flags=re.M)
            for part, content in zip(bits[1::2], bits[2::2]):
                if part not in PARTS: sys.exit(f"{f.name}, {name}: unknown part {part}")
                if part == "level": lesson[part] = LEVELS.index(content.strip()) + 1
                elif part == "quiz": lesson[part] = quiz(content, lesson, f"{f.name}, {name}")
                elif part == "steps": lesson[part] = steps(content, f"{f.name}, {name}")
                else: lesson[part] = [inline(l[2:]) for l in content.strip().split("\n")] if part == "hints" else blocks(content, lesson)
            if "level" not in lesson: sys.exit(f"{f.name}, {name}: the level is absent")
            if "summary" not in lesson: sys.exit(f"{f.name}, {name}: the summary is absent")
            if "solved" in lesson and not {"begin", "plan", "solution"} <= lesson.keys(): sys.exit(f"{f.name}, {name}: the exercise needs begin, plan and solution")
            if "practice" in lesson and not ("starter" in lesson and "tests" in lesson): sys.exit(f"{f.name}, {name}: practice needs starter and tests")
            lessons[f"{project}::{group}::{name.strip()}"] = lesson
    (HERE / f"{step}.js").write_text(f"// Made by build.py from {step}/*.md. Edit those files, not this one.\nObject.assign(LESSONS, " + json.dumps(lessons, ensure_ascii=False, indent=0) + ");\n")
    print(step, len(lessons), "lessons")

for d in sorted(p.name for p in HERE.glob("step*") if p.is_dir()):
    build(d)

parts = [bit.split("\n", 1) for bit in re.split(r"^## ", (HERE / "guide.md").read_text(), flags=re.M)[1:]]
guide = [{"name": name.strip(), "blocks": blocks(body, {})} for name, body in parts]
(HERE / "guide.js").write_text("// Made by build.py from guide.md. Edit that file, not this one.\nconst GUIDE = " + json.dumps(guide, ensure_ascii=False, indent=0) + ";\n")

def questions(text):
    topics = []
    for bit in re.split(r"^## ", text, flags=re.M)[1:]:
        name, *found = re.split(r"^### ", bit, flags=re.M)
        asked = []
        for q in found:
            head, *lines = q.strip().split("\n")
            get = lambda sign: [l[2:].strip() for l in lines if l.startswith(sign + " ")]
            if not (get("@") and get("-") and len(get(">")) == len(get("?")) == 1): sys.exit(f"interview.md: a part is absent in: {head}")
            asked.append({"q": inline(head), "lessons": get("@")[0].split(" | "), "points": [inline(p) for p in get("-")], "answer": inline(get(">")[0]), "more": inline(get("?")[0])})
        topics.append({"name": name.strip(), "questions": asked})
    return topics
topics = questions((HERE / "interview.md").read_text())
(HERE / "interview.js").write_text("// Made by build.py from interview.md. Edit that file, not this one.\nconst INTERVIEW = " + json.dumps(topics, ensure_ascii=False, indent=0) + ";\n")
print("interview", sum(len(t["questions"]) for t in topics), "questions")

# The Python files that the page needs (helpers, and the small imitations of big libraries) become one script,
# because a page opened as a file cannot read .py files.
PACKAGES = ["torch", "transformers", "sentence_transformers"]
files = {str(f.relative_to(HERE)): f.read_text() for f in [*sorted(f for f in HERE.glob("*.py") if f.name != "build.py"), *(f for p in PACKAGES for f in sorted((HERE / p).rglob("*.py")))]}
(HERE / "torch.js").write_text("// Made by build.py from the .py files next to it. Edit those files, not this one.\nconst TORCH_FILES = " + json.dumps(files, ensure_ascii=False) + ";\n")

# The Arabic dictionary (arabic.txt, format at the top of that file) becomes arabic.js.
words, terms = {}, {}
target = words
for n, line in enumerate((HERE / "arabic.txt").read_text().split("\n"), 1):
    if line.startswith("== "): target = terms
    elif line.strip() and not line.startswith("#"):
        if " = " not in line: sys.exit(f"arabic.txt, line {n}: write it as: word = meaning")
        word, meaning = line.split(" = ", 1)
        if word in target: sys.exit(f"arabic.txt, line {n}: {word} is there twice")
        target[word] = meaning.strip()
(HERE / "arabic.js").write_text("// Made by build.py from arabic.txt. Edit that file, not this one.\nconst ARABIC = " + json.dumps({"words": words, "terms": terms}, ensure_ascii=False, indent=0) + ";\n")
print("arabic", len(words), "words", len(terms), "terms")
