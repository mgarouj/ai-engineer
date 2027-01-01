# Agent Smith :: build

## Write the agent loop
### level
very important
### overview
Now you build Agent Smith. The heart is the loop: model → tool → result → model, until the work is done or a limit says stop.

Write it so that you can test it **without** a real model.
### course
#### The files of the project
```text
smith/
├── agent.py       the loop (this lesson)
├── model.py       talks with the server of the model
├── tools.py       read, write, edit, search, run
├── sandbox.py     runs the code in a container
├── trace.py       one JSON line for each step
└── bench.py       MBPP, SWE-bench, the report
```
Read your subject first: it can fix the names, the format of the results, and the allowed libraries.
#### Give the parts from outside
The loop does not create the model or the tools. It **receives** them. So a test can give a script in place of a model:

**Example: a loop that you can test**
```python
from fake_llm import Script

def loop(task, model, tools, max_steps):
    messages = [{"role": "user", "content": task}]
    for step in range(1, max_steps + 1):
        reply = model(messages)
        messages.append({"role": "assistant", "content": reply})
        if reply["tool"] == "finish":
            return "finished", step, reply["args"]["text"]
        result = tools[reply["tool"]](**reply["args"])
        messages.append({"role": "tool", "content": result})
    return "too many steps", max_steps, None

model = Script({"tool": "read", "args": {"path": "a.py"}}, {"tool": "finish", "args": {"text": "It is good."}})
print(loop("Check a.py", model, {"read": lambda path: "x = 1"}, 5))
```
```output
('finished', 2, 'It is good.')
```
**Explanation:**
- The model and the tools come from outside, as arguments.
- The function gives three things: why it stopped, the number of steps and the answer.
- Here `Script` plays the model. Step 1 reads the file, and step 2 finishes.
#### "finish" is a tool too
A tool `finish` is clearer than guessing from the text that the model is done. And your code can **refuse** it: "The tests do not pass yet. Continue."
#### The system message
Keep it short and exact: who are you, what are your tools for, how do you work (look first, change little, test after each change), when do you finish. Then improve it with your **traces**, and not with ideas.
### solved
The model calls `finish`, but the tests fail. What does the loop do, and how many times?
```begin
# the results of the tests after each "finish"
checks = [(False, "test_total: expected 5, got 4"), (True, "")]

# write your code here
```
### plan
1. **Do not believe it.** Run the check after `finish`.
2. **If it fails,** the result of the tool `finish` is: "Not finished: test_total fails: expected 5, got 4". The loop continues.
3. **A limit:** after 3 refusals, stop with the reason `not verified`. Else it can turn in circles.
4. **The report** then says `failed`, and not `finished`.
### solution
```python
# the results of the tests, one for each "finish"
checks = iter([(False, "test_total: expected 5, got 4"), (True, "")])
# how many times we refused
refused = 0
# at most 3 tries
for attempt in range(1, 4):
    # run the tests
    good, why = next(checks)
    # do they pass?
    if good:
        # then the work is really finished
        print("attempt", attempt, "finished")
        # leave the loop
        break
    # count one refusal
    refused += 1
    # give the reason back to the model, and it works again
    print("attempt", attempt, "refused:", why)
```
```output
attempt 1 refused: test_total: expected 5, got 4
attempt 2 finished
```
### practice
Write `solve(task, model, tools, verify, max_steps=20, max_refused=3)`.

- `messages` starts with the task (`user`). `model(messages)` returns `{"tool", "args"}`. Add it as `assistant`.
- A normal tool: add its result as text in a `tool` message. Unknown tool: `Error: unknown tool NAME`. Exception: `Error: MESSAGE`.
- A reply without `tool`, or that is not a dict: add `{"role": "tool", "content": "Error: call one tool."}`, and continue.
- `finish`: call `verify()`, which returns `(good, why)`. Good → stop with `finished`. Else add `Not finished: WHY`. After `max_refused` refusals, stop with `not verified`.
- After `max_steps` calls of the model: `too many steps`.
- If the **model** raises an exception: stop with `model error`.
- Return `{"reason", "steps", "answer", "messages"}`. `steps` counts the calls of the model that worked. `answer` is `args["text"]` of the good finish (or `None`).
```starter
def solve(task, model, tools, verify, max_steps=20, max_refused=3):
    pass


from fake_llm import Script
model = Script({"tool": "finish", "args": {"text": "done"}})
print(solve("Say done", model, {}, verify=lambda: (True, "")))
```
```tests
from fake_llm import Script
c = lambda t, **a: {"tool": t, "args": a}
def bad(): raise OSError("disk")
T = {"up": lambda x: x.upper(), "num": lambda: 5, "bad": bad}
V = iter([(False, "t1 fails"), (True, "")]); m = Script(c("up", x="a"), c("num"), c("bad"), c("fly"), "hello", {"args": {}}, c("finish", text="1"), c("finish", text="2"))
r = solve("T", m, T, lambda: next(V)); assert r is not None, "solve returns nothing yet."
assert (r["reason"], r["steps"], r["answer"]) == ("finished", 8, "2"), f"You have {r['reason']!r}, {r['steps']} steps and the answer {r['answer']!r}."
t = [x["content"] for x in r["messages"] if x["role"] == "tool"]; assert t[:7] == ["A", "5", "Error: disk", "Error: unknown tool fly", "Error: call one tool.", "Error: call one tool.", "Not finished: t1 fails"], f"The results for the model are {t}."
assert r["messages"][0] == {"role": "user", "content": "T"} and r["messages"][1] == {"role": "assistant", "content": c("up", x="a")}, "The first messages are the task and the first reply."
r = solve("T", Script(*[c("finish", text="x")] * 9), T, lambda: (False, "no"), 20, 2); assert (r["reason"], r["steps"], r["answer"]) == ("not verified", 2, None), f"After 2 refusals: stop. You have {r['reason']!r} after {r['steps']} steps, answer {r['answer']!r}."
r = solve("T", Script(*[c("num")] * 9), T, None, 4); assert (r["reason"], r["steps"], r["answer"]) == ("too many steps", 4, None), f"You have {r['reason']!r} after {r['steps']} steps."
r = solve("T", Script(c("num")), T, None); assert (r["reason"], r["steps"]) == ("model error", 1) and len(r["messages"]) == 3, f"The model raises an exception at the second call: keep the work, and stop with 'model error'. You have {r['reason']!r}, {r['steps']}."
assert solve("T", Script({"tool": "num"}, c("finish")), T, lambda: (True, ""))["reason"] == "finished", "`args` can be absent, and `text` too."
```
### hints
- `try: reply = model(messages)` `except Exception: …` must not be around the tools.
- `args = reply.get("args") or {}`.
- A small function `add(text)` for the tool messages keeps the loop short.
### quiz
? Why does the loop receive the model from outside?
+ a test can give a script in its place
- the model is too big
- Python needs it
@ Give the parts from outside
> So you can test without a real model.
? What is the advantage of a tool `finish`?
+ your code can refuse it
- the model writes less
- it is the last tool in the list
@ "finish" is a tool too
> "The tests do not pass yet. Continue."
? How do you improve the system message?
+ with your traces
- with many new rules
- with capital letters
@ The system message
> Look at what really went wrong.
### summary
Model, tool, result, model, until the work is done or a limit says stop.
#### What to remember
- Give the model to the loop from outside. So a test can use a script in its place.
- A tool `finish` lets your code refuse the end when the tests do not pass.
- Improve the system message with your traces, and not with ideas.

## Give it tools to read, write and run code
### level
important
### overview
An agent that programs needs few tools: **list**, **search**, **read**, **edit**, **create** and **run the tests**. Good versions of these six are better than thirty tools.
### course
#### Read with numbers
Line numbers help the model to speak about places. And read only a part of a big file:

**Example 1: show a part of a big file**
```python
text = "\n".join(f"value_{i} = {i}" for i in range(1, 500))

def show(text, first=1, count=4):
    lines = text.split("\n")
    part = lines[first - 1:first - 1 + count]
    body = "\n".join(f"{n:4} | {line}" for n, line in enumerate(part, first))
    rest = len(lines) - (first - 1 + len(part))
    return body + (f"\n[{rest} more lines. Next: first={first + count}]" if rest > 0 else "")

print(show(text, 200))
```
```output
 200 | value_200 = 200
 201 | value_201 = 201
 202 | value_202 = 202
 203 | value_203 = 203
[296 more lines. Next: first=204]
```
**Explanation:**
- `first - 1` is there because lists start at 0, and lines start at 1.
- `{n:4} | ` writes the number of each line.
- The last line says how many lines are left and where to continue. So the model knows what to ask next.
#### Edit by exact text
As in the lesson "Tool design": give the old text and the new text. The old text must be there exactly one time. After the edit, show the new lines, so the model sees the result.
#### Check at once
After an edit of a Python file, test the syntax directly, and say it in the result:

**Example 2: test the syntax after an edit**
```python
import ast

def syntax(text):
    try:
        ast.parse(text)
        return "ok"
    except SyntaxError as e:
        return f"syntax error on line {e.lineno}: {e.msg}"

print(syntax("def f(:\n    pass"))
```
```output
syntax error on line 1: invalid syntax
```
**Explanation:**
- `ast.parse` reads the code, but it does not run it.
- If the code is broken, it raises a `SyntaxError` with the line and the message.
- Here the parenthesis is not closed, so we get an error on line 1.
The model repairs it in the next step, and not five steps later.
#### Search
`search("def total")` → file, line number, text. At most 50 results. It is much cheaper than reading all the files.
#### Undo
Work in a copy of the project (`git worktree`, or a simple copy of the folder). At the end, the difference (`git diff`) is your result, and if something goes wrong, you throw the copy away.
### solved
The file has `x = 1` on the lines 3 and 9. The agent wants to change line 9 to `x = 2`. How does it write the edit?
```begin
text = "def start():\n    x = 1\n\ndef reset():\n    x = 1\n"
print(text)

# only the x in reset must change. Write the old text and the new text:
old = ""
new = ""
print(text.count(old), "place(s)")
print(text.replace(old, new))
```
### plan
1. **`x = 1` alone** is there 2 times: error.
2. **Add the line before:** if line 8 is `def reset():`, then the old text is `def reset():\n    x = 1`.
3. **This is there 1 time:** good.
4. **The new text** must contain the line `def reset():` again, else it disappears!
### solution
```python
# the file, with the same line two times
text = "def start():\n    x = 1\n\ndef reset():\n    x = 1\n"
# take the line above too, so the text is there only one time
old, new = "def reset():\n    x = 1", "def reset():\n    x = 2"
# 2 places for the short text, 1 for the long one
print(text.count("x = 1"), text.count(old))
# only the second function changed
print(text.replace(old, new))
```
```output
2 1
def start():
    x = 1

def reset():
    x = 2
```
### practice
Write the class `Workspace(root)`. All the names are paths inside `root`. A path outside raises a `PermissionError`. Files are UTF-8.

- `read(path, first=1, count=100)`: like in the course (`f"{n:4} | {line}"`, and the last line `[N more lines. Next: first=M]`). If the file ends with a new line, this does not count as one more line. If `first` is after the end: `Error: the file has N lines.`
- `create(path, text)`: write a **new** file (make the folders). If it exists: `Error: PATH exists. Use edit.` Else return `created PATH`.
- `edit(path, old, new)`: exactly one place, else `Error: the old text is there N times.` and nothing changes. An empty `old` is an error too (N = 0). Return `edited PATH`, and for a `.py` file with a problem, add `. Syntax error on line N`.
- `search(text, limit=50)`: lines `path:number: line` (the line without spaces around it) for each line that contains `text`, sorted by path, then by number. Skip files that are not UTF-8. If there are more, the last line is `[N more]`. Nothing: `no result`.
- A file that does not exist (read, edit): `Error: no file PATH.`
```starter
import ast
from pathlib import Path

class Workspace:
    pass


w = Workspace() if not hasattr(Workspace, "read") else Workspace("demo")
if hasattr(w, "create"):
    print(w.create("src/a.py", "def f():\n    return 1\n"))
    print(w.edit("src/a.py", "return 1", "return 2"))
    print(w.read("src/a.py"))
```
```tests
import shutil, os
from pathlib import Path
shutil.rmtree("ws", ignore_errors=True); os.makedirs("ws/b"); open("ws/n.txt", "w").write("\n".join(f"L{i}" for i in range(1, 11)) + "\n"); open("ws/b/x.bin", "wb").write(b"\xff\xfeL1"); open("ws/b/m.py", "w").write("x = 1\n\n  y = L1\n")
assert all(hasattr(Workspace, m) for m in ("read", "create", "edit", "search")), "Workspace needs read, create, edit and search."
w = Workspace("ws"); r = w.read("n.txt", 3, 2); assert r is not None, "read returns nothing yet."
assert r == "   3 | L3\n   4 | L4\n[6 more lines. Next: first=5]", f"You have:\n{r}"
assert w.read("n.txt", 9, 5) == "   9 | L9\n  10 | L10", f"The file has 10 lines, and the new line at the end is not line 11. You have:\n{w.read('n.txt', 9, 5)}"
assert w.read("n.txt", 11) == "Error: the file has 10 lines." and w.read("no.txt") == "Error: no file no.txt." and w.edit("no.txt", "a", "b") == "Error: no file no.txt.", "Useful errors for the model, as texts."
def no(f, *a):
    try: f(*a); return False
    except PermissionError: return True
assert no(w.read, "../lesson.txt") and no(w.create, "/tmp/zz.txt", "x") and no(w.edit, "b/../../x", "a", "b"), "A path outside of the root should raise a PermissionError."
r = w.create("c/d/new.py", "a = 1\nb = 1\n"); assert r == "created c/d/new.py" and Path("ws/c/d/new.py").read_text() == "a = 1\nb = 1\n", f"You have {r!r}."
assert w.create("c/d/new.py", "x") == "Error: c/d/new.py exists. Use edit." and "a = 1" in Path("ws/c/d/new.py").read_text(), "create must not destroy a file."
assert w.edit("c/d/new.py", "= 1", "= 2") == "Error: the old text is there 2 times." and w.edit("c/d/new.py", "zzz", "") == "Error: the old text is there 0 times." and w.edit("c/d/new.py", "", "x").startswith("Error") and Path("ws/c/d/new.py").read_text() == "a = 1\nb = 1\n", "Change nothing if the old text is not there exactly one time."
assert w.edit("c/d/new.py", "b = 1", "b = \\1") .startswith("edited c/d/new.py") and "b = \\1" in Path("ws/c/d/new.py").read_text(), "Replace exact text, without regular expressions."
assert w.edit("c/d/new.py", "b = \\1", "b = (") == "edited c/d/new.py. Syntax error on line 2", f"Say it directly when the Python file is broken."
assert w.edit("n.txt", "L10", "L(") == "edited n.txt", "Only .py files are checked."
r = w.search("L1"); assert r == "b/m.py:3: y = L1\nn.txt:1: L1", f"You have:\n{r}"
assert w.search("L", 2) == "b/m.py:3: y = L1\nn.txt:1: L1\n[9 more]" and w.search("zebra") == "no result", f"You have:\n{w.search('L', 2)}"
```
### hints
- `text.splitlines()` does not count the last new line as a line.
- One function `_path(name)` checks the place, and one `_open(name)` returns the text or `None`.
- For the search: `for f in sorted(root.rglob("*"))`, then `f.relative_to(root).as_posix()`. Sort by this text.
### quiz
? How often must the old text be in the file for an edit?
+ exactly one time
- two times
- it does not matter
@ Edit by exact text
> Else the wrong place can change.
? When do you check the syntax of a changed file?
+ directly after the edit
- at the end of the task
- never, the tests do it
@ Check at once
> Then the model repairs it in the next step.
? Where does the agent work?
+ in a copy of the project
- in the original
- in the prompt
@ Undo
> If something goes wrong, you throw the copy away.
### summary
Six good tools are enough: list, search, read, edit, create, run the tests.
#### What to remember
- For an edit, the old text must be in the file exactly one time.
- Check the syntax directly after each edit.
- Let the agent work in a copy of the project.

## Run all code inside a sandbox
### level
good to know
### overview
Each piece of code that the agent wrote runs in the container, and never directly on your computer. Also the tests: the agent can change them!

This part starts the container, waits, stops it, and gives back a clean result.
### course
#### The result
**Example: one form for all the results**
```python
from dataclasses import dataclass, asdict

@dataclass
class Result:
    status: str
    output: str
    seconds: float

print(asdict(Result("error", "ValueError: bad price", 0.4)))
```
```output
{'status': 'error', 'output': 'ValueError: bad price', 'seconds': 0.4}
```
**Explanation:**
- `@dataclass` writes the `__init__` for you, from the list of fields.
- `status` always has one of five words, so the program can decide what to do.
- `asdict` changes the object into a dict, and you can save it as JSON.
#### On your computer
```text
import subprocess, uuid

name = f"smith-{uuid.uuid4().hex[:8]}"
command = docker_command(name, "python:3.13-slim", folder, ["python", "main.py"])
try:
    r = subprocess.run(command, capture_output=True, text=True, timeout=10)
except subprocess.TimeoutExpired:
    subprocess.run(["docker", "kill", name], capture_output=True)      # important!
```
#### Test it without Docker
Give the function `run` from outside. In the program it is `subprocess.run`, and in the test it is a false one. So you can test all the cases in milliseconds: slow, killed, no Docker.
#### Two kinds of errors
- **The code of the agent is wrong:** give the output to the model. It repairs it.
- **Your sandbox is broken** (Docker is not started: end code 125): the model cannot repair this! Stop, and tell the person.

End codes of `docker run`: 125 = Docker itself has a problem, 126 = the command cannot run, 127 = the command was not found.
#### Always clean up
A container that continues in the background eats your CPU. Use `--rm`, a unique name, and `docker kill` in every bad case.
### solved
What is the status?
```text
1. end code 1, "AssertionError"      2. TimeoutExpired      3. end code 137      4. end code 125, "Cannot connect to the Docker daemon"
```
```begin
def status(code):
    pass          # write your code here, in place of pass


# try it
print([status(c) for c in (0, 1, 137, 125)])
```
### plan
1. **1:** Python ended with an exception: `error`. For the model.
2. **Timeout:** `too slow`, and kill the container. For the model: "maybe an endless loop".
3. **137:** 128 + 9: `killed`, probably memory. For the model.
4. **125:** `sandbox error`. For the person.
### solution
```python
# code is the end code of the program
def status(code):
    # 0 is good, 137 was killed, 125 to 127 are errors of Docker, everything else is
    # an error of the code
    return {0: "ok", 137: "killed", 125: "sandbox error", 126: "sandbox error", 127: "sandbox error"}.get(code, "error")

# check the four cases
print([status(c) for c in (0, 1, 137, 125)])
```
```output
['ok', 'error', 'killed', 'sandbox error']
```
### practice
Write `run_python(files, main, run, make_folder, limit=10, max_output=2000)`.

- `files` is a dict name → text. `make_folder(files)` writes them and returns the path of a new folder. `main` must be in `files`, else a `ValueError` (before anything else).
- Command: `docker_command(name, folder, main)` is given. `name` = `smith-` + 8 characters from `uuid`. Each run has another name.
- Call `run(command, capture_output=True, text=True, timeout=limit)`. It returns an object with `returncode`, `stdout`, `stderr`, or raises `subprocess.TimeoutExpired`.
- Statuses as above (`ok`, `error`, `too slow`, `killed`, `sandbox error`). A `FileNotFoundError` of `run` (no Docker on the computer) is a `sandbox error` too.
- After a timeout, call `run(["docker", "kill", name], capture_output=True, text=True, timeout=10)`. If this fails with an exception, ignore it.
- Return a dict: `status`, and `output` = stdout, then stderr (a new line between them, only if both have text), without spaces at the ends, cut like in the lesson "Time and memory limits" (`cut` is given). For `too slow`, the output is `stopped after 10 s`.
```starter
import subprocess, uuid

def docker_command(name, folder, main):
    return ["docker", "run", "--rm", "--name", name, "--network", "none", "--memory", "256m", "-v", f"{folder}:/work:ro", "-w", "/work", "python:3.13-slim", "python", main]

def cut(text, limit):
    if len(text) <= limit:
        return text
    head = limit // 4
    return text[:head] + f"\n[{len(text) - limit} characters removed]\n" + text[len(text) - (limit - head):]

def run_python(files, main, run, make_folder, limit=10, max_output=2000):
    pass


class Done:
    returncode, stdout, stderr = 0, "5\n", ""

print(run_python({"a.py": "print(2 + 3)"}, "a.py", run=lambda command, **k: Done(), make_folder=lambda files: "/tmp/x"))
```
```tests
import subprocess
class D:
    def __init__(s, c, o="", e=""): s.returncode, s.stdout, s.stderr = c, o, e
L = []; mk = []
def R(x, kill=None):
    L.clear()
    def run(cmd, **k):
        L.append((cmd, k)); y = kill if cmd[1] == "kill" else x
        if isinstance(y, BaseException): raise y
        return y
    return run
F = {"m.py": "1", "h.py": "2"}; mf = lambda f: mk.append(f) or "/tmp/q"
r = run_python(F, "m.py", R(D(0, "5\n")), mf); assert r is not None, "run_python returns nothing yet."
assert r == {"status": "ok", "output": "5"} and mk == [F], f"You have {r}."
cmd, k = L[0]; n1 = cmd[cmd.index("--name") + 1]; assert cmd == docker_command(n1, "/tmp/q", "m.py") and k == {"capture_output": True, "text": True, "timeout": 10}, f"The command or the options are not right: {cmd}, {k}."
assert n1.startswith("smith-") and len(n1) == 14, f"The name should be smith- and 8 characters. You have {n1!r}."
r = run_python(F, "m.py", R(D(1, "start\n", "ValueError: x\n")), mf, 3); assert r == {"status": "error", "output": "start\n\nValueError: x"} or r == {"status": "error", "output": "start\nValueError: x"}, f"You have {r}."
assert L[0][1]["timeout"] == 3 and L[0][0][4] != n1, "Use the limit, and a new name for each run."
S = {137: "killed", 125: "sandbox error", 126: "sandbox error", 127: "sandbox error", 2: "error"}
for c, s in S.items(): assert run_python(F, "m.py", R(D(c)), mf)["status"] == s, f"The end code {c} should be {s!r}."
T = subprocess.TimeoutExpired("docker", 3); r = run_python(F, "m.py", R(T, D(0)), mf, 3); assert r == {"status": "too slow", "output": "stopped after 3 s"}, f"You have {r}."
assert len(L) == 2 and L[1][0] == ["docker", "kill", L[0][0][4]], f"After a timeout, kill the container with the same name. The commands were {[x[0][:3] for x in L]}."
assert run_python(F, "m.py", R(T, T), mf, 3)["status"] == "too slow", "If the kill fails too, the result is still 'too slow'."
r = run_python(F, "m.py", R(FileNotFoundError("docker")), mf); assert r["status"] == "sandbox error" and "docker" in r["output"], f"Without Docker: 'sandbox error', and the output says it. You have {r}."
assert run_python(F, "m.py", R(D(0, "a" * 100)), mf, max_output=40)["output"] == "a" * 10 + "\n[60 characters removed]\n" + "a" * 30, "Cut a long output."
mk.clear()
try: run_python(F, "zz.py", R(D(0)), mf); ok = False
except ValueError: ok = True
assert ok and not mk and not L, "If main is not in files, raise a ValueError before you create the folder."
```
### hints
- `uuid.uuid4().hex[:8]`.
- `"\n".join(t for t in (r.stdout.strip(), r.stderr.strip()) if t)`.
- The inner `try: run(["docker", "kill", name], …)` `except Exception: pass` is one of the few places where "ignore" is right.
### quiz
? Docker is not started, and the end code is 125. What do you do?
+ stop, and tell the person
- give the error to the model
- run the code without Docker
@ Two kinds of errors
> The model cannot repair this.
? How do you test this part without Docker?
+ give a false `run` function
- you cannot test it
- install a second Docker
@ Test it without Docker
> So you test all the cases in milliseconds.
? Why does each container have a unique name?
+ you can stop exactly this one
- it looks nicer
- Docker is faster
@ Always clean up
> Use `--rm`, and `docker kill` in every bad case.
### summary
All the code that the agent wrote runs in the container, and also the tests. Never directly on your computer.
#### What to remember
- Give each container its own name, and stop it in every bad case.
- If Docker is not started, stop and tell the person. The model cannot repair it.
- Test this part with a false `run` function.

## Solve short Python problems (MBPP)
### level
important
### overview
The first real test of your agent: many short problems. For each one: write a function, run the tests, read the error, try again.

Here the loop is simple, so it is the best place to find the errors of your system.
### course
#### The loop for one problem
**Example: try, test, and try again**
```python
from fake_llm import Script

model = Script("def biggest(a):\n    return a[0]", "def biggest(a):\n    return max(a)")
tests = ["assert biggest([1, 5, 2]) == 5"]

prompt = "Write a Python function that gives the biggest number of a list.\nIt must pass:\n" + tests[0]
for attempt in (1, 2, 3):
    program = model(prompt)
    names = {}
    exec(program, names)
    try:
        for t in tests:
            exec(t, names)
        print("solved at attempt", attempt)
        break
    except AssertionError:
        print("attempt", attempt, "failed")
        prompt += f"\n\nYour program:\n{program}\n\nThis test fails:\n{tests[0]}"
```
```output
attempt 1 failed
solved at attempt 2
```
**Explanation:**
- The first program gives the first number. 1 is not 5, so the test fails.
- We add the bad program and the failed test to the prompt.
- The second program uses `max`, and it passes.
- `break` stops the loop at the first success.
(`exec` is acceptable here, because both programs are written in this page. Yours must use the sandbox.)
#### What to say after an error
- the program that failed
- the first test that fails, and the error
- if possible the **real** value: "expected 5, got 1". It helps more than only "AssertionError".
#### Honest numbers
The model sees the public tests. A bad program can pass them by accident, or even cheat: `if a == [1, 5, 2]: return 5`. So keep some **hidden** tests for the final score, and never show them.
#### Typical errors at the start
- the text around the code is in the program (use `read_code`)
- the name of the function is not the name in the tests
- the program waits for `input()`
- one endless loop blocks everything (time limit!)
### solved
100 problems. At the first attempt 60 are solved. Each next attempt solves 30% of the rest. What is the score after 1, 2, 3, 4 attempts, and what do you choose?
```begin
problems, first, next_rate = 100, 0.60, 0.30

# write your code here
```
### plan
1. **1:** 60.
2. **2:** 60 + 0.3 × 40 = 72.
3. **3:** 72 + 0.3 × 28 = 80.4.
4. **4:** 80.4 + 0.3 × 19.6 = 86.3.
5. **Each attempt gives less** and costs the same. In reality, the difficult problems stay difficult, so the gain falls faster. Usually 3 to 5.
### solution
```python
# nothing solved yet
solved = 0
# 60% first, then 30% three times
for attempt, rate in enumerate([0.6, 0.3, 0.3, 0.3], 1):
    # each attempt works only on what remains
    solved += rate * (100 - solved)
    # each new attempt helps less and costs the same
    print(attempt, round(solved, 1))
```
```output
1 60.0
2 72.0
3 80.4
4 86.3
```
### practice
Write `solve_task(task, model, execute, tries=3)`.

- `task` has `prompt` and `test_list`. `execute(program, tests)` returns a list with one entry per test: `None` (good) or an error text.
- The first prompt is `first_prompt(task)` (given). `model(prompt)` gives an answer. The program is `read_code(answer)` (given).
- If the program is empty, do not execute it: the error is `no code`, and the program in the next prompt is `(empty)`.
- The next prompt: **the first prompt**, and then only the **last** failure:
  `\n\nYour last program:\nPROGRAM\n\nIt fails:\nTEST\nERROR\n\nWrite the full program again.` with the first test that fails. For `no code`, TEST is an empty text.
- If the model writes **exactly** the same program again (after a failure), do not execute it. It counts as a try, and the next prompt ends with one more line: `This is the same program as before. Change it.`
- Return `{"solved", "tries", "program", "error"}`: `error` is the last error text or `None`.
```starter
import re

def read_code(answer):
    blocks = re.findall(r"```(?:python)?\n(.*?)```", answer, re.S)
    return (blocks[-1] if blocks else answer).strip()

def first_prompt(task):
    return task["prompt"] + "\nIt must pass:\n" + "\n".join(task["test_list"])

def solve_task(task, model, execute, tries=3):
    pass


task = {"prompt": "Give the biggest number of a list.", "test_list": ["assert biggest([1, 5]) == 5"]}

def execute(program, tests):                      # only for this page: in your project, use the sandbox
    results = []
    for t in tests:
        names = {}
        try:
            exec(program, names)
            exec(t, names)
            results.append(None)
        except Exception as e:
            results.append(f"{type(e).__name__}: {e}")
    return results

from fake_llm import Script
print(solve_task(task, Script("def biggest(a): return a[0]", "def biggest(a): return max(a)"), execute))
```
```tests
from fake_llm import Script
K = {"prompt": "P", "test_list": ["t1", "t2"]}; X = []
def ex(p, t): X.append((p, list(t))); return {"good": [None, None], "half": [None, "E2"], "bad": ["E1", "E2"]}[p]
m = Script("Hi\n```python\nbad\n```", "half", "good"); r = solve_task(K, m, ex); assert r is not None, "solve_task returns nothing yet."
assert r == {"solved": True, "tries": 3, "program": "good", "error": None}, f"You have {r}."
f = first_prompt(K); assert m.seen[0] == f, "The first prompt is first_prompt(task)."
assert m.seen[1] == f + "\n\nYour last program:\nbad\n\nIt fails:\nt1\nE1\n\nWrite the full program again.", f"The second prompt is:\n{m.seen[1]}"
assert m.seen[2] == f + "\n\nYour last program:\nhalf\n\nIt fails:\nt2\nE2\n\nWrite the full program again.", f"Only the last failure, with the first test that fails (t2). The third prompt is:\n{m.seen[2]}"
assert X[0] == ("bad", ["t1", "t2"]), "Execute the program without the text around it, with all the tests."
X.clear(); m = Script("bad", "bad", "good"); r = solve_task(K, m, ex); assert r["solved"] and r["tries"] == 3 and [x[0] for x in X] == ["bad", "good"], f"The same program again: do not execute it, but count the try. You executed {[x[0] for x in X]}."
assert m.seen[2] == m.seen[1] + "\nThis is the same program as before. Change it.", f"The prompt after a repeated program is:\n{m.seen[2]}"
X.clear(); m = Script("```python\n```", "half"); r = solve_task(K, m, ex, 2); assert r == {"solved": False, "tries": 2, "program": "half", "error": "E2"} and len(X) == 1, f"An empty program is not executed. You have {r}."
assert m.seen[1] == f + "\n\nYour last program:\n(empty)\n\nIt fails:\n\nno code\n\nWrite the full program again.", f"The prompt after an empty program is:\n{m.seen[1]!r}"
r = solve_task(K, Script("bad", "bad"), ex, 2); assert (r["solved"], r["tries"], r["error"]) == (False, 2, "E1"), f"If the last try is a repeated program, the error is still the old one. You have {r}."
```
### hints
- Keep `test, error, last` in variables. The function `next_prompt()` is made from them.
- `next(((t, e) for t, e in zip(tests, results) if e is not None), None)` gives the first failure.
- An error text can be empty (`""`), so compare with `None`.
### real
**In this page:** a few invented tasks, and a model with prepared answers. The percentage that you see here means nothing for a real model.

1. `pip install datasets`
2. Load the real tasks:
```text
from datasets import load_dataset

tasks = load_dataset("google-research-datasets/mbpp", "sanitized", split="test")
print(len(tasks))
print(tasks[0]["prompt"])
print(tasks[0]["test_list"])
```
You should see 257 tasks. The version `sanitized` was checked by people. In the version `full`, the text is in the field `text` and not in `prompt`.
3. Start with 10 tasks. Always use the **same** 10, or you cannot compare two versions of your agent.
4. Every program that the model writes runs in Docker, never directly on your computer.
### quiz
? What helps the model the most after an error?
+ "expected 5, got 1"
- "wrong"
- "try harder"
@ What to say after an error
> Give the program, the first test that fails, and the real value.
? Why do you keep hidden tests?
+ a bad program can pass the public ones
- they are faster
- the subject has no tests
@ Honest numbers
> The model sees the public tests, so it can even cheat.
? One program never ends, and everything waits. What is missing?
+ a time limit
- a better prompt
- a second model
@ Typical errors at the start
> One endless loop must not block the others.
### summary
Write a function, run the tests, read the error, try again. It is the best place to find the errors of your system.
#### What to remember
- Give the model the first test that fails, with the expected and the real value.
- Keep hidden tests, because a bad program can pass the public ones.
- Put a time limit for each program.

## Try real GitHub issues (SWE-bench)
### level
good to know
### overview
Now a real project: thousands of files, and an issue written by a person. Nobody tells you where the error is.

Most of the work is to **find the place**. The change itself often has only a few lines.
### course
#### A good way to work
1. **Read** the issue. What is the wrong behavior? Which words are names in the code?
2. **Search** these names. Read the files around them.
3. **Reproduce:** write a small program that shows the error. If you cannot show it, you cannot know that you repaired it.
4. **Change** as little as possible.
5. **Run** your small program again, and then the tests of the project near this place.
#### Find the names in the issue
**Example 1: find the names in an issue**
```python
import re

issue = """`Cart.total()` gives a wrong price with a promo code.
File "src/cart.py", line 27, in total
TypeError: unsupported operand"""
print(re.findall(r'File "([^"]+)", line (\d+)', issue))
print(re.findall(r"`([^`]+)`", issue))
```
```output
[('src/cart.py', '27')]
['Cart.total()']
```
**Explanation:**
- The first pattern takes the file and the line from the error message.
- The second one takes what is between two backticks: the name of the function.
- Now the agent knows where to start: cart.py, line 27.
A traceback in the issue is gold: it gives the file and the line.
#### The result is a patch
The judge does not want a story. It wants the difference of the files:

**Example 2: show only the difference**
```python
import difflib

old = ["def total(price, percent):\n", "    return price * percent / 100\n"]
new = ["def total(price, percent):\n", "    return price * (100 - percent) / 100\n"]
print("".join(difflib.unified_diff(old, new, "a/src/cart.py", "b/src/cart.py")))
```
```output
--- a/src/cart.py
+++ b/src/cart.py
@@ -1,2 +1,2 @@
 def total(price, percent):
-    return price * percent / 100
+    return price * (100 - percent) / 100
```
**Explanation:**
- `unified_diff` compares two lists of lines.
- The line with `-` is the old one, and the line with `+` is the new one.
- The first line has no sign, because it did not change.
In your project, `git diff` writes it for you. A line with `-` disappears, a line with `+` is new, `@@ -1,2 +1,2 @@` gives the places.
#### Check before you send it
- Is the patch empty? (Very frequent!)
- Did the agent change the **tests** to make them green?
- Are there forgotten files, like `reproduce.py`?
- Can it be applied to a clean copy?
#### Start small
One task needs a large image and many minutes. Begin with 3 to 5 easy tasks, read every trace, repair your tools, and only then run more.
### solved
The patch changes `src/cart.py` (3 lines), `tests/test_cart.py` (2 lines) and adds `reproduce.py`. Is it good to send?
```begin
changed = {"src/cart.py": "changed", "tests/test_cart.py": "changed", "reproduce.py": "new"}

# write your code here
```
### plan
1. **src/cart.py:** good, small.
2. **tests/test_cart.py:** suspicious. New tests are good, but a changed old test can hide the bug. The judge uses its own tests anyway. Remove it from the patch.
3. **reproduce.py:** a tool of the agent, not a part of the repair. Remove it.
4. **Send** only src/cart.py, after one more run of the tests.
### solution
```python
# the files, and what happened to them
changed = {"src/cart.py": "changed", "tests/test_cart.py": "changed", "reproduce.py": "new"}
# no new file for the reproduction, and no change of the tests
keep = [f for f, how in changed.items() if how == "changed" and not f.startswith("tests/")]
# only the repair is sent
print(keep)
```
```output
['src/cart.py']
```
### practice
1. `read_patch(patch)`: a dict file → `{"added": n, "removed": n, "new": bool}`. A file starts with the lines `--- a/NAME` (or `--- /dev/null` for a new file) and `+++ b/NAME` (for a deleted file: `+++ /dev/null`, use the name of the `---` line). Count the lines that start with `+` and `-` **inside** the parts `@@` only: use the numbers of `@@ -a,b +c,d @@` (`b` old lines and `d` new lines; without a number it is 1) to know where a part ends. So a removed line `-- x` (written `--- x`) is counted right.
2. `review(patch, max_lines=50)`: a sorted list of problems: `empty` (nothing changed), `tests changed: FILE` (an **old** file whose name is `test_*.py` or `*_test.py`, or in a folder `tests`), `new file: FILE` (not in a tests folder), `too big: N lines` (added + removed over `max_lines`).
3. `hints_from(issue)`: the list of the places to look at, each one time, in this order: first the files of the traceback, **the last one first** (`path:line`), then the texts between simple backticks, in their order (without `()` at the end; ignore those with a space).
```starter
import re

def read_patch(patch):
    pass

def review(patch, max_lines=50):
    pass

def hints_from(issue):
    pass


patch = """--- a/src/cart.py
+++ b/src/cart.py
@@ -1,2 +1,2 @@
 def total(price, percent):
-    return price * percent / 100
+    return price * (100 - percent) / 100
"""
print(read_patch(patch), review(patch))
```
```tests
A = "diff --git a/src/c.py b/src/c.py\nindex 1..2 100644\n--- a/src/c.py\n+++ b/src/c.py\n@@ -1,3 +1,3 @@ def x\n a\n--- x\n+++ y\n b\n@@ -9 +9,2 @@\n-o\n+n\n+m\n\\ No newline at end of file\n"
N = "--- /dev/null\n+++ b/fix.py\n@@ -0,0 +1,2 @@\n+a\n+b\n"; O = "--- a/tests/test_c.py\n+++ b/tests/test_c.py\n@@ -1 +1 @@\n-a\n+b\n"; X = "--- a/old.py\n+++ /dev/null\n@@ -1,2 +0,0 @@\n-a\n-b\n"; E = "--- a/e.py\n+++ b/e.py\n@@ -1,3 +1,3 @@\n a\n\n-b\n+c\n"
r = read_patch(A); assert r is not None, "read_patch returns nothing yet."
assert r == {"src/c.py": {"added": 3, "removed": 2, "new": False}}, f"Inside the first part, '--- x' is a removed line '-- x' and '+++ y' is an added line. Added 3, removed 2. You have {r}."
r = read_patch(N + O + X); assert r == {"fix.py": {"added": 2, "removed": 0, "new": True}, "tests/test_c.py": {"added": 1, "removed": 1, "new": False}, "old.py": {"added": 0, "removed": 2, "new": False}}, f"You have {r}."
assert read_patch(E) == {"e.py": {"added": 1, "removed": 1, "new": False}}, "Some tools write an empty line without the space at the start. It is a normal line."
assert read_patch("") == {}, "An empty patch has no files."
v = review(A + N + O + X, 8); assert v is not None, "review returns nothing yet."
assert list(v) == ["new file: fix.py", "tests changed: tests/test_c.py", "too big: 11 lines"], f"You have {v}."
assert list(review("")) == ["empty"] and list(review(A)) == [] and list(review("  \n")) == ["empty"], "An empty patch is a problem, and a small good one has none."
P = lambda n, new: (f"--- {'/dev/null' if new else 'a/' + n}\n+++ b/{n}\n@@ -{'0,0' if new else '1'} +1 @@\n" + ("" if new else "-a\n") + "+b\n")
assert list(review(P("tests/test_new.py", True))) == [] and list(review(P("src/x_test.py", False))) == ["tests changed: src/x_test.py"] and list(review(P("src/contest.py", False))) == [], "A new test is good. src/x_test.py is a test, and contest.py is not."
I = "`Cart.total()` is wrong, see `a b` and `Cart.total`, `x`.\n  File \"app.py\", line 3, in <module>\n  File \"src/cart.py\", line 27, in total\n  File \"app.py\", line 3, in f\nTypeError"
h = hints_from(I); assert h is not None, "hints_from returns nothing yet."
assert list(h) == ["app.py:3", "src/cart.py:27", "Cart.total", "x"], f"You have {h}."
assert list(hints_from("no idea")) == [], "An issue without names gives an empty list."
```
### hints
- Go through the lines with two counters: `old_left` and `new_left`. While one of them is over 0, you are inside a part: `+` uses new, `-` uses old, `\` uses nothing, everything else uses both.
- `re.match(r"@@ -\d+(?:,(\d+))? \+\d+(?:,(\d+))? @@", line)`: a group is `None` if the number is absent.
- `dict.fromkeys(list)` removes the doubles and keeps the first place.
### real
**In this page:** two small files. A real task has thousands of them.

**Before you start, look at your computer.** The authors recommend 120 GB of free disk, 16 GB of memory and 8 cores. On a Mac with an Apple chip, you must build the images yourself, and it is still experimental.

1. Follow the installation in the README of `SWE-bench/SWE-bench`. The command changed with version 5, so do not copy an old article.
2. First, check the judge with **one** task and its official solution:
```text
swebench eval verified --gold -i sympy__sympy-20590 \
  --run-id first-check --task-repo ./swe-bench-tasks
```
If the official solution does not pass, the problem is your installation, and not your agent.
3. Then give your own patch for this one task. Use a **new** `--run-id` each time: the old results are kept, and with the same name you would read them again.
4. A high score is not a proof: these projects are public, and a model can have seen the solutions in its training.
### quiz
? What do you do before you change the code?
+ write a small program that shows the error
- change the tests
- write the report
@ A good way to work
> If you cannot show it, you cannot know that you repaired it.
? Where do you find the file and the line quickly?
+ in the traceback of the issue
- in the README
- in the name of the project
@ Find the names in the issue
> A traceback is gold.
? What do you check before you send the patch?
+ it is not empty, and the tests are not changed
- it is long
- it has many comments
@ Check before you send it
> An empty patch is a very frequent error.
### summary
In a real project, the difficult part is to find the place. The change is often only a few lines.
#### What to remember
- First write a small program that shows the error.
- The traceback gives you the file and the line.
- Before you send: the patch is not empty, and the tests are not changed.

## Report success rate, steps and cost
### level
important
### overview
The last part: a table that says honestly what your agent can do. How many tasks are solved, with how many steps, how much time, and how much money? And **why** do the others fail?
### course
#### The summary
**Example: the final numbers**
```python
rows = [
    {"task": 1, "solved": True, "steps": 3, "cost": 0.002, "reason": "finished"},
    {"task": 2, "solved": False, "steps": 20, "cost": 0.031, "reason": "too many steps"},
    {"task": 3, "solved": True, "steps": 5, "cost": 0.004, "reason": "finished"},
    {"task": 4, "solved": False, "steps": 2, "cost": 0.001, "reason": "finished"},
]
solved = [r for r in rows if r["solved"]]
print(f"solved: {len(solved)} of {len(rows)}")
print(f"cost: {sum(r['cost'] for r in rows):.3f}, for each solved task {sum(r['cost'] for r in rows) / len(solved):.4f}")
print("reasons:", [r["reason"] for r in rows if not r["solved"]])
```
```output
solved: 2 of 4
cost: 0.038, for each solved task 0.0190
reasons: ['too many steps', 'finished']
```
**Explanation:**
- `solved` keeps only the rows with True: 2 of 4.
- The total cost is 0.038. We divide it by the 2 solved tasks: 0.019.
- For the others, we print the reason. "finished" is the dangerous one: the agent thought that it was right.
Look at task 4: the agent said "finished", but it was wrong. This is the most dangerous kind: **it was sure and wrong**.
#### Read the failures by hand
Take 10 failed traces and give each one a name: wrong file, wrong idea, broken edit, test not run, too slow, circle. Then count. If 6 of 10 are "broken edit", you know what to do tomorrow.
#### Always write the conditions
Model and version, prompt version, date, limits (steps, tries, tokens), number of runs, which tasks. Without them, nobody can repeat your number.
#### Be honest
- Never remove tasks "because they are strange", without saying it.
- Say if you tested on the same tasks that you used to improve the prompts.
- Give the interval, and not only 71.4%.
### solved
Version 1: 50 tasks, 30 solved, cost 1.50. Version 2: 34 solved, cost 3.40. Is version 2 better?
```begin
tasks = 50
versions = {"v1": (30, 1.50), "v2": (34, 3.40)}          # solved, cost

# write your code here
```
### plan
1. **Rate:** 60% → 68%.
2. **Cost per solved task:** 0.05 → 0.10. Double.
3. **Sure?** With 50 tasks, the intervals are about 46–72% and 54–79%. They have a large common part. So not sure.
4. **Answer:** maybe better, and surely more expensive. Compare task by task, and run more tasks.
### solution
```python
# name, solved tasks, cost
for name, solved, cost in (("v1", 30, 1.50), ("v2", 34, 3.40)):
    # the success rate, and the total cost divided by the solved tasks
    print(name, f"{solved / 50:.0%}", f"{cost / solved:.2f} for each solved task")
```
```output
v1 60% 0.05 for each solved task
v2 68% 0.10 for each solved task
```
### practice
`rows` are dicts with `task`, `solved`, `steps`, `cost`, `reason`.

1. `summary(rows)`: a dict with `tasks`, `solved` (number), `rate`, `steps` (the **median** of the solved tasks, or `None`), `cost` (total), `cost_per_solved` (total cost of **all** the tasks / solved, or `None`), `sure_and_wrong` (not solved, but the reason is `finished`), and `reasons` (a dict reason → number, only for the tasks that are not solved, the most frequent first; if equal, by name).
2. `changes(old, new)`: compare by task. Return `(better, worse)`: the sorted lists of the tasks that are solved only in new, and only in old. Only tasks that are in **both**.
3. `report(rows, title)`: a Markdown text, exactly:
```text
# TITLE

- solved: 2 of 4 (50%)
- steps (median): 4
- cost: 0.038 (0.019 for each solved task)

| reason | tasks |
|---|---|
| finished | 1 |
| too many steps | 1 |
```
Without solved tasks: `- steps (median): -` and only `- cost: 0.038`. Without failures, no table (and no empty line before it). The median is written with `:g`, the costs with 3 decimals.
```starter
from statistics import median

def summary(rows):
    pass

def changes(old, new):
    pass

def report(rows, title):
    pass


rows = [
    {"task": 1, "solved": True, "steps": 3, "cost": 0.002, "reason": "finished"},
    {"task": 2, "solved": False, "steps": 20, "cost": 0.031, "reason": "too many steps"},
    {"task": 3, "solved": True, "steps": 5, "cost": 0.004, "reason": "finished"},
    {"task": 4, "solved": False, "steps": 2, "cost": 0.001, "reason": "finished"},
]
print(summary(rows))
print(report(rows, "MBPP, version 1"))
```
```tests
import math
def w(t, s, n, c, r): return {"task": t, "solved": s, "steps": n, "cost": c, "reason": r}
D = [w(1, True, 3, .002, "finished"), w(2, False, 20, .031, "too many steps"), w(3, True, 5, .004, "finished"), w(4, False, 2, .001, "finished"), w(5, False, 20, .002, "too many steps"), w(6, False, 9, 0, "circle"), w(7, True, 6, 0, "finished")]
s = summary(D); assert s is not None, "summary returns nothing yet."
assert (s["tasks"], s["solved"], s["steps"], s["sure_and_wrong"]) == (7, 3, 5, 1) and math.isclose(s["rate"], 3 / 7), f"7 tasks, 3 solved, the median of 3, 5, 6 is 5, and task 4 was sure and wrong. You have {s}."
assert math.isclose(s["cost"], .04) and math.isclose(s["cost_per_solved"], .04 / 3), f"The failed tasks cost money too: 0.040 / 3. You have {s['cost_per_solved']}."
assert list(s["reasons"].items()) == [("too many steps", 2), ("circle", 1), ("finished", 1)], f"You have {s['reasons']}."
z = summary(D[1:2]); assert z["steps"] is None and z["cost_per_solved"] is None and z["rate"] == 0, "Without a solved task: None, and no division by zero."
c = changes(D, [w(2, True, 1, 0, ""), w(1, False, 1, 0, ""), w(3, True, 1, 0, ""), w(99, True, 1, 0, ""), w(6, True, 1, 0, "")]); assert c is not None, "changes returns nothing yet."
assert ([*c[0]], [*c[1]]) == ([2, 6], [1]), f"Task 99 is only in new, and 4, 5, 7 only in old: ignore them. You have {c}."
t = report(D[:4], "T 1"); assert t is not None, "report returns nothing yet."
e = "# T 1\n\n- solved: 2 of 4 (50%)\n- steps (median): 4\n- cost: 0.038 (0.019 for each solved task)\n\n| reason | tasks |\n|---|---|\n| finished | 1 |\n| too many steps | 1 |"
assert t.strip() == e, f"It should be:\n{e}\n\nYou have:\n{t}"
assert report(D[1:2], "X").strip() == "# X\n\n- solved: 0 of 1 (0%)\n- steps (median): -\n- cost: 0.031\n\n| reason | tasks |\n|---|---|\n| too many steps | 1 |", f"You have:\n{report(D[1:2], 'X')}"
assert report([D[0], D[2], D[6], D[0] | {"steps": 4}], "Y").strip() == "# Y\n\n- solved: 4 of 4 (100%)\n- steps (median): 4.5\n- cost: 0.008 (0.002 for each solved task)", f"You have:\n{report([D[0], D[2], D[6], D[0] | {'steps': 4}], 'Y')}"
```
### hints
- A `Counter` of the reasons, then `dict(sorted(count.items(), key=lambda p: (-p[1], p[0])))`.
- `{r["task"]: r["solved"] for r in old}` makes the comparison easy.
- `report` can use `summary`. Build a list of lines, and join them at the end.
### quiz
? Which failure is the most dangerous?
+ the agent said "finished", and it was wrong
- the agent stopped at the limit
- the agent asked a question
@ The summary
> It was sure and wrong.
? How do you find what to repair first?
+ give each failure a name, then count
- change the model
- look at the best results
@ Read the failures by hand
> Repair the most frequent reason.
? What do you write next to the success rate?
+ the model, the limits and the tasks
- only the date
- your name
@ Always write the conditions
> Without the conditions, nobody can repeat your number.
### summary
Say honestly what your agent can do: tasks solved, steps, time, money, and why the others fail.
#### What to remember
- Give a name to each failure, count them, and repair the most frequent one.
- The worst failure: it said "finished", and it was wrong.
- Write the model, the limits and the tasks next to the number.
