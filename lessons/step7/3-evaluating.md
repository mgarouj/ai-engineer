# Agent Smith :: Evaluating agents

## Tracing each step
### level
important
### overview
An agent worked 25 steps and gave a wrong answer. Where did it go wrong? Without notes, you cannot know.

A **trace** saves each step: what the model saw, what it chose, what the tool returned, how long it took, and what it cost.
### course
#### One line for each step
The format **JSONL** is simple: one JSON object per line. You can add a line at any time, and if the program crashes, the lines before are safe.

**Example: write and read a trace**
```python
import json

steps = [
    {"run": "a1", "step": 1, "tool": "read", "args": {"path": "cart.py"}, "seconds": 0.8, "tokens": 900, "ok": True},
    {"run": "a1", "step": 2, "tool": "test", "args": {}, "seconds": 3.1, "tokens": 1400, "ok": False},
    {"run": "a1", "step": 3, "tool": "edit", "args": {"path": "cart.py"}, "seconds": 1.0, "tokens": 2100, "ok": True},
]
with open("trace.jsonl", "a") as f:
    for s in steps:
        f.write(json.dumps(s) + "\n")

for line in open("trace.jsonl"):
    s = json.loads(line)
    print(f"{s['step']}  {s['tool']:5} {'ok ' if s['ok'] else 'BAD'} {s['seconds']:4} s  {s['tokens']:5} tokens  {s['args']}")
```
```output
1  read  ok   0.8 s    900 tokens  {'path': 'cart.py'}
2  test  BAD  3.1 s   1400 tokens  {}
3  edit  ok   1.0 s   2100 tokens  {'path': 'cart.py'}
```
**Explanation:**
- `"a"` adds at the end of the file. We write one JSON on each line.
- Then we read the file line by line, and `json.loads` gives the dict again.
- `:5` and `:4` keep the columns aligned.
- We see directly that step 2 is the bad one.
#### What to save
- the exact **prompt** (or a hash, and the text in another file), the model and its settings
- the tool, the arguments, the result (cut), the error
- time and tokens
- a `run` id that is the same for all the steps of one task
#### Spans
A step contains smaller parts: model call 0.7 s, tool 0.1 s. A part with a start, an end and a parent is a **span**. The standard OpenTelemetry uses this idea, and tools like Langfuse, Phoenix or Jaeger can show such traces as a tree.
#### Secrets
A trace contains everything: keys, emails, private files. Remove the secrets **before** you write them, and decide how many days you keep the file.
### solved
Look at the three steps above. Which step takes the most time? Which one would you look at first?
```begin
# name, seconds, tokens, did it work?
rows = [("read", 0.8, 900, True), ("test", 3.1, 1400, False), ("edit", 1.0, 2100, True)]

# write your code here
```
### plan
1. **Time:** the test, with 3.1 of 4.9 seconds.
2. **First look:** also the test, because it failed. What was the error text? Did the model see it?
3. **Tokens:** they grow (900, 1,400, 2,100), because the history grows. Normal.
### solution
```python
# name, seconds, tokens, did it work?
rows = [("read", 0.8, 900, True), ("test", 3.1, 1400, False), ("edit", 1.0, 2100, True)]
# the total time
total = sum(r[1] for r in rows)
# take each step
for name, sec, tok, ok in rows:
    # its part of the time, and a mark on the step that failed
    print(f"{name:5} {sec / total:4.0%} {'' if ok else '<- look here first'}")
```
```output
read   16%
test   63% <- look here first
edit   20%
```
### practice
1. Class `Trace(path, clock)`: 
   - `step(run, tool, args)` is used with `with`. It writes **one** line at the end with `run`, `step` (1, 2, 3… for each run), `tool`, `args`, `seconds` (with `clock()`), `ok`, `error`. If the block raises an exception, `ok` is False, `error` is like `ValueError: text`, and the exception **continues**. Else `error` is `None`.
   - `with trace.step(...) as info:` the block can put more fields in the dict `info`, like `info["tokens"] = 900`.
2. `hide(value)`: return a copy where the value of each dict key that contains `key`, `token`, `secret` or `password` (capitals do not matter) is `"***"`. It works in dicts and lists inside. But `tokens` with a number is not a secret: hide only **texts**. `Trace` uses it for the full line.
3. `slowest(path, n)`: the `n` slowest steps as `(run, step, tool)`, the slowest first. Ignore a broken line.
```starter
import json
from contextlib import contextmanager

def hide(value):
    pass

class Trace:
    def __init__(self, path, clock):
        pass

def slowest(path, n):
    pass


print(hide({"tool": "login", "args": {"password": "abc", "user": "sara"}, "tokens": 12}))
```
```tests
import json, os
r = hide({"a": [{"API_Key": "x", "n": 1}], "tokens": 5, "my_token": "t", "Password": 7, "k": "v"}); assert r is not None, "hide returns nothing yet."
assert r == {"a": [{"API_Key": "***", "n": 1}], "tokens": 5, "my_token": "***", "Password": 7, "k": "v"}, f"You have {r}."
d = {"secret": {"x": 1}, "l": ["key"]}; assert hide(d) == {"secret": {"x": 1}, "l": ["key"]} and d["secret"] == {"x": 1}, "Hide only texts under such a name, and return a copy."
assert hasattr(Trace, "step"), "Trace needs the method step."
if os.path.exists("tr.jsonl"): os.remove("tr.jsonl")
t = [0.0]; T = Trace("tr.jsonl", lambda: t[0])
with T.step("a", "read", {"path": "x"}) as info: t[0] += 2; info["tokens"] = 900
assert os.path.exists("tr.jsonl"), "The line must be in the file directly after the step."
try:
    with T.step("a", "test", {"api_key": "zzz"}) as info: t[0] += 5; raise ValueError("bad price")
    e = None
except ValueError as x: e = str(x)
assert e == "bad price", "The exception must continue to the caller."
with T.step("b", "read", {}): t[0] += 1
L = [json.loads(x) for x in open("tr.jsonl")]
assert L[0] == {"run": "a", "step": 1, "tool": "read", "args": {"path": "x"}, "seconds": 2.0, "ok": True, "error": None, "tokens": 900}, f"The first line is {L[0]}."
assert L[1]["ok"] is False and L[1]["error"] == "ValueError: bad price" and L[1]["step"] == 2 and L[1]["seconds"] == 5, f"The second line is {L[1]}."
assert L[1]["args"] == {"api_key": "***"}, "Hide the secrets in the file."
assert L[2]["step"] == 1 and L[2]["run"] == "b", "Each run counts its own steps from 1."
open("tr.jsonl", "a").write('{"run": "c", "st\n\n')
s = slowest("tr.jsonl", 2); assert s is not None, "slowest returns nothing yet."
assert [tuple(x) for x in s] == [("a", 2, "test"), ("a", 1, "read")], f"You have {s}. A broken or empty line must not stop it."
```
### hints
- `@contextmanager` on `step`: before `yield info` the start, after it the end. Use `try / except / finally`, with `raise` in the `except`.
- `hide` calls itself for the values of dicts and the elements of lists.
- `json.loads` raises a `ValueError` for a broken line: `continue`.
### quiz
? What is the advantage of JSONL?
+ if the program crashes, the lines before are safe
- it is smaller than all the other formats
- it hides the secrets
@ One line for each step
> There is one JSON object per line.
? What connects all the steps of one task?
+ the same `run` id
- the same time
- the same tool
@ What to save
> Then you can follow one task from start to end.
? When do you remove the secrets from a trace?
+ before you write it
- after one month
- never
@ Secrets
> A trace contains everything: keys, emails and files.
### summary
Save each step of the agent: what it saw, what it chose, what came back, the time and the cost.
#### What to remember
- JSONL: one JSON object for each line. If the program crashes, the lines before are safe.
- All the steps of one task have the same `run` id.
- Remove the secrets **before** you write.

## Retries and error handling
### level
important
### overview
Networks fail. Servers are busy. A model writes broken JSON. This is normal, and it happens every day.

Some errors disappear if you **wait and try again**. Others never disappear. The art is to know which is which.
### course
#### Try again or not?
| Error | Try again? |
|---|---|
| timeout, no connection | yes |
| 429 (too many requests) | yes, after the time in `Retry-After` |
| 500, 502, 503 | yes |
| 400 (bad request), 401 (wrong key), 404 | no: the same request gives the same error |
| the tool says "no such file" | no: give the error to the model |

#### Wait longer each time
If 1,000 clients try again after exactly 1 second, the server falls again. So double the time each time (**exponential backoff**), and add some luck (**jitter**):

**Example: wait longer each time**
```python
import random

rng = random.Random(0)
for attempt in range(5):
    top = min(30, 1 * 2 ** attempt)
    print(f"after error {attempt + 1}: wait between 0 and {top:2} s, for example {rng.uniform(0, top):.1f}")
```
```output
after error 1: wait between 0 and  1 s, for example 0.8
after error 2: wait between 0 and  2 s, for example 1.5
after error 3: wait between 0 and  4 s, for example 1.7
after error 4: wait between 0 and  8 s, for example 2.1
after error 5: wait between 0 and 16 s, for example 8.2
```
**Explanation:**
- `2 ** attempt` gives 1, 2, 4, 8, 16. `min(30, ...)` never goes over 30.
- `rng.uniform(0, top)` takes a random time between 0 and the limit.
- So many clients do not come back at the same moment.
#### Two times the same action?
You send "pay 5 euros". The answer is lost. Was it done or not? If you try again, maybe you pay 2 times. Solution: send a unique number with the action (**idempotency key**). The server sees the same number, and does not do it again.
#### Errors for the model
The model can repair its own errors if the text is good: what was wrong, where, and what is allowed. `Error: the argument "days" must be a number, you gave "three"`.
#### Give up clearly
After the last try, raise an error that says what happened. The worst solution is `except: pass`: the agent continues with nothing, and nobody knows it.
### solved
A request fails with a probability of 10%, each time independently. What is the probability that 3 tries in a row fail? And with 1,000 requests, how many fail with 1 try and with 3?
```begin
fail = 0.10
requests = 1000

# write your code here
```
### plan
1. **One try:** 0.1.
2. **Three tries:** 0.1 × 0.1 × 0.1 = 0.001.
3. **1,000 requests:** 100 errors with 1 try, about 1 error with 3.
4. **Be careful:** if the server is really down, the tries are not independent, and all of them fail.
### solution
```python
# 1, 2 and 3 tries
for tries in (1, 2, 3):
    # all the tries must fail: 0.1 × 0.1 × 0.1
    print(tries, "tries:", round(1000 * 0.1 ** tries, 1), "of 1000 fail")
```
```output
1 tries: 100.0 of 1000 fail
2 tries: 10.0 of 1000 fail
3 tries: 1.0 of 1000 fail
```
### practice
1. `retry(function, tries, sleep, luck, base=1, top=30)`: call `function()`.
   - A `Temporary` error: wait and try again, at most `tries` calls. Every other exception goes out directly.
   - The time before the next call: `error.after` if it is not `None`, else `luck(0, min(top, base * 2 ** n))` with n = 0 for the first wait. Call `sleep(time)`.
   - After the last try: raise the last error, without another `sleep`.
2. `kind(status)`: `"ok"` for 200 to 299, `"again"` for 408, 409, 429 and 500 or more, else `"stop"`.
3. `once(function)`: return a function `f(key, *args)`. For a key that already worked, return the saved result without calling again. If the call raised an exception, nothing is saved.
```starter
class Temporary(Exception):
    def __init__(self, text, after=None):
        super().__init__(text)
        self.after = after

def retry(function, tries, sleep, luck, base=1, top=30):
    pass

def kind(status):
    pass

def once(function):
    pass


answers = iter([Temporary("busy"), "hello"])
def call():
    x = next(answers)
    if isinstance(x, Exception):
        raise x
    return x

print(retry(call, 3, sleep=lambda s: print("wait", s), luck=lambda a, b: b))
```
```tests
def F(*a):
    it = iter(a)
    def f():
        f.n += 1; x = next(it)
        if isinstance(x, Exception): raise x
        return x
    f.n = 0; return f
W = []; sl = W.append; mx = lambda a, b: (a, b)[1]
f = F(Temporary("1"), Temporary("2"), "ok"); r = retry(f, 5, sl, mx); assert r is not None, "retry returns nothing yet."
assert r == "ok" and W == [1, 2], f"Two errors: wait 1 and then 2. You waited {W}."
W.clear(); f = F(*[Temporary(str(i)) for i in range(9)])
try: retry(f, 4, sl, mx, 10, 30); e = None
except Temporary as x: e = str(x)
assert e == "3" and f.n == 4 and W == [10, 20, 30], f"With 4 tries: 4 calls, 3 waits (10, 20, and 40 becomes 30), and then the LAST error. You have the error {e!r}, {f.n} calls, and waits {W}."
W.clear(); assert retry(F(Temporary("x", 7), Temporary("y", 0), Temporary("z"), "ok"), 5, sl, mx) == "ok" and W == [7, 0, 4], f"`after` decides if it is there, also if it is 0. You waited {W}."
W.clear(); f = F(KeyError("k"), "ok")
try: retry(f, 5, sl, mx); e = None
except KeyError: e = 1
assert e and f.n == 1 and not W, "Another exception goes out directly, without a second try."
g = []; retry(F(Temporary("1"), None), 2, sl, lambda a, b: g.append((a, b)) or .5); assert g == [(0, 1)] and W == [.5], "Use luck(0, limit) for the time."
K = [kind(s) for s in (200, 204, 429, 408, 409, 500, 503, 400, 401, 404, 302)]; assert K[0] is not None, "kind returns nothing yet."
assert K == ["ok", "ok"] + ["again"] * 5 + ["stop"] * 4, f"You have {K}."
n = []; h = F(Temporary("x"), None, 5); o = once(lambda a: n.append(a) or h()); assert o is not None, "once returns nothing yet."
try: o("k", 1)
except Temporary: pass
assert o("k", 1) is None and o("k", 1) is None and len(n) == 2, "After an error, try really again. After a success, use the saved result, also if it is None."
assert o("k2", 1) == 5 and len(n) == 3, "Another key is another action."
```
### hints
- `for n in range(tries)`: in the `except Temporary as e`, first `if n == tries - 1: raise`.
- `e.after if e.after is not None else …`, because 0 is a good value.
- In `once`: `if key not in saved: saved[key] = function(*args)`.
### quiz
? For which error do you try again?
+ 503, the server is busy
- 401, the key is wrong
- 404, not found
@ Try again or not?
> With a wrong key, the same request gives the same error.
? How long do you wait between two tries?
+ longer each time, with some luck
- always 1 second
- not at all
@ Wait longer each time
> If all the clients come back together, the server falls again.
? You send "pay 5 euros", and the answer is lost. What protects you from paying two times?
+ an idempotency key
- a longer wait
- a second server
@ Two times the same action?
> The server sees the same number, and does not do it again.
### summary
Some errors disappear if you wait, and others never do. Try again only for the first type.
#### What to remember
- Try again: 429, 500, 503, a network that fails. Do not try again: 400, 401.
- Wait longer each time, with a little luck in the time.
- An idempotency key protects you from doing the same action two times.

## Success rate
### level
important
### overview
An agent does not do the same thing each time. It solves a task today, and fails tomorrow with the same prompt.

So one try says almost nothing. Run many tasks, several times, and calculate the **success rate** with its uncertainty.
### course
#### How sure is the number?
7 of 10 is 70%. But with 10 other tasks it can be 50% or 90%. The **Wilson interval** gives the zone where the true value probably is (95%):

**Example 1: how sure is 70%?**
```python
import math

def zone(good, n, z=1.96):
    p = good / n
    middle = (p + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return middle - half, middle + half

for good, n in ((7, 10), (70, 100), (700, 1000)):
    low, high = zone(good, n)
    print(f"{good:3} of {n:4}: 70%, but maybe from {low:.0%} to {high:.0%}")
```
```output
  7 of   10: 70%, but maybe from 40% to 89%
 70 of  100: 70%, but maybe from 60% to 78%
700 of 1000: 70%, but maybe from 67% to 73%
```
**Explanation:**
- `zone` uses the Wilson formula. 1.96 is the number for 95%.
- 7 of 10: the true value can be between 40% and 89%. We know almost nothing.
- 700 of 1000: between 67% and 73%. Now we know it well.
With 10 tasks, "from 60% to 70%" is no progress that you can prove.
#### Once, or always?
Let each task run k times. Two different questions:

- **pass@k:** is it solved **at least one time** in k tries? Good if a test can choose the right try.
- **pass^k:** is it solved **every** time? This is what a user needs: an agent that works each time.

**Example 2: one time or every time**
```python
p = 0.8
for k in (1, 3, 8):
    print(f"k = {k}: at least one {1 - (1 - p) ** k:.0%}, every time {p ** k:.0%}")
```
```output
k = 1: at least one 80%, every time 80%
k = 3: at least one 99%, every time 51%
k = 8: at least one 100%, every time 17%
```
**Explanation:**
- At least one: 1 - the chance that all of them fail. For k = 3: 1 - 0.2³ = 99%.
- Every time: 0.8³ = 51%.
- With 8 tries, "at least one" is almost 100%, but "every time" is only 17%.
An agent with 80% is right 8 times one after the other only in 17% of the cases.
#### Who decides "success"?
The final **state**, checked by program: the tests pass, the file exists, the row is in the database. Not the sentence "I did it!" of the agent.
### solved
Task 1: 3 of 3 good. Task 2: 1 of 3. Task 3: 0 of 3. Calculate the success rate, and the measured pass@3 and pass^3.
```begin
runs = {"task 1": [1, 1, 1], "task 2": [0, 1, 0], "task 3": [0, 0, 0]}

# write your code here
```
### plan
1. **Rate:** 4 good of 9 tries = 44%.
2. **pass@3:** tasks with at least one success: 1 and 2. So 2/3 = 67%.
3. **pass^3:** tasks with 3 successes: only task 1. So 1/3 = 33%.
4. **The same agent** has 67%, 44% or 33%. So always say which number it is.
### solution
```python
# 1 is good, 0 is bad
runs = {"task 1": [1, 1, 1], "task 2": [0, 1, 0], "task 3": [0, 0, 0]}
# all the tries in one list
tries = [x for r in runs.values() for x in r]
# the mean of all, then "at least one time good", then "always good"
print(round(sum(tries) / len(tries), 2), round(sum(any(r) for r in runs.values()) / 3, 2), round(sum(all(r) for r in runs.values()) / 3, 2))
```
```output
0.44 0.67 0.33
```
### practice
`rows` is a list of dicts `{"task", "kind", "ok"}`, one for each try. The tries of one task are not always together.

1. `rates(rows)`: a dict with `rate` (good tries / all tries), `once` (part of the tasks with at least one success) and `always` (part of the tasks where all tries are good).
2. `by_kind(rows)`: a dict kind → `(good, number of tries, low, high)`, with the Wilson interval, rounded to 2 decimals. The kinds are sorted from the **worst** rate to the best (if equal, by name).
3. `flaky(rows)`: the sorted names of the tasks that are sometimes good and sometimes bad.
4. `needed(p, k)`: the smallest success rate for one try (rounded **up** to 2 decimals) so that k tries in a row all work with a probability of at least `p`.
```starter
import math

def rates(rows):
    pass

def by_kind(rows):
    pass

def flaky(rows):
    pass

def needed(p, k):
    pass


rows = [{"task": "a", "kind": "easy", "ok": True}, {"task": "a", "kind": "easy", "ok": False}, {"task": "b", "kind": "hard", "ok": False}]
print(rates(rows), by_kind(rows), flaky(rows))
```
```tests
import math
def R(*x): return [{"task": t, "kind": k, "ok": o} for t, k, o in x]
D = R(("a", "x", True), ("b", "x", False), ("a", "x", True), ("c", "y", False), ("b", "x", True), ("c", "y", False), ("d", "z", True)); r = rates(D); assert r is not None, "rates returns nothing yet."
assert math.isclose(r["rate"], 4 / 7) and math.isclose(r["once"], 3 / 4) and math.isclose(r["always"], 2 / 4), f"4 of 7 tries are good. a, b and d are solved at least once, a and d always. You have {r}."
b = by_kind(D); assert b is not None, "by_kind returns nothing yet."
assert list(b) == ["y", "x", "z"], f"From the worst (y: 0%) to the best (z: 100%). You have {list(b)}."
assert b["x"][:2] == (3, 4) and all(abs(u - v) < .011 for u, v in zip(b["x"][2:], (.30, .95))), f"x: 3 of 4, from 0.30 to 0.95. You have {b['x']}."
assert b["y"][2] == 0 and b["z"][3] == 1 and abs(b["y"][3] - .66) < .011, f"With 0 of 2, the true value can still be 66%. You have {b['y']}."
assert list(flaky(D)) == ["b"], f"Only b is sometimes good and sometimes bad. You have {flaky(D)}."
n = needed(.9, 10); assert n is not None, "needed returns nothing yet."
assert n == .99 and needed(.8, 1) == .8 and needed(.5, 2) == .71 and needed(.25, 2) == .5, f"0.99^10 = 0.904, and 0.98^10 = 0.817: so 0.99. You have {n}, {needed(.8, 1)}, {needed(.5, 2)}, {needed(.25, 2)}."
```
### hints
- Group first: `groups = {}`, then `groups.setdefault(row["task"], []).append(row["ok"])`.
- `max(0, …)` and `min(1, …)` protect the interval from small errors of floats.
- `p ** (1 / k)` is the exact value. To round up: `math.ceil(x * 100 - 1e-9) / 100`.
### quiz
? Your agent goes from 60% to 70% on 10 tasks. What do you know?
+ almost nothing, it can be luck
- it is better
- it is perfect
@ How sure is the number?
> With 10 tasks, the uncertainty is very big.
? What does a user need?
+ the agent works every time
- it works at least one time in 8
- it works on Monday
@ Once, or always?
> This is pass^k. With 80%, 8 times one after the other is only 17%.
? What decides that a task is solved?
+ the final state, checked by program
- the last sentence of the agent
- the number of steps
@ Who decides "success"?
> For example: the tests pass, or the file exists.
### summary
An agent does not give the same result each time. So run many tasks several times, and count.
#### What to remember
- The final state decides if a task is solved, and a program checks it.
- Always give the uncertainty. With 10 tasks, a small change says nothing.
- pass@k: one time of k is enough. pass^k: it must work every time.

## Benchmarks: MBPP and SWE-bench
### level
good to know
### overview
A **benchmark** is a public list of tasks with a judge. Everybody uses the same tasks, so results can be compared.

**MBPP** has short Python exercises. **SWE-bench** has real bugs from real GitHub projects.
### course
#### MBPP
974 small tasks ("Mostly Basic Python Problems"). Each one has a text, a solution, and three `assert` lines. This one is invented, in the same form:

**Example: test a solution**
```python
task = {
    "task_id": 1,
    "prompt": "Write a function to find the longest word of a list.",
    "test_list": ["assert longest(['a', 'bbb', 'cc']) == 'bbb'", "assert longest(['x']) == 'x'"],
}
solution = "def longest(words):\n    return max(words, key=len)"

names = {}
exec(solution, names)
for test in task["test_list"]:
    exec(test, names)
print("all the tests pass")
```
```output
all the tests pass
```
**Explanation:**
- `exec(solution, names)` runs the text, and puts the function in `names`.
- Then we run each `assert` with the same names.
- An `assert` that is wrong raises an error. There is no error here, so the last line is printed.
The name of the function is only in the tests. So the model must see at least one test. And never run unknown code like this on your computer: use the sandbox.
#### SWE-bench
Each task is: a project at an exact commit, and the text of a real issue. The agent must change the code. Then the judge runs the tests of the project:

- **FAIL_TO_PASS:** tests that failed before, and must pass now. The bug is repaired.
- **PASS_TO_PASS:** tests that passed before, and must still pass. Nothing else is broken.

Both lists must be completely good, else the task counts 0.
#### Read the numbers with care
- **The model has seen the answers.** The tasks are public, so they can be in the training data.
- **The judge has errors.** Some tests refuse good solutions. In February 2026, OpenAI stopped using "SWE-bench Verified" for these two reasons.
- **The agent counts, not only the model.** The same model with better tools gets another number.
- **The conditions:** how many tries, how many steps, which price?

So use a benchmark to compare **your** versions, and make some private tasks of your own.
#### Do not cheat by accident
The agent must not see the hidden tests or the solution. In a git project, the future commits must not be there either!
### solved
After the patch: FAIL_TO_PASS is 2 of 2, PASS_TO_PASS is 48 of 49. Resolved? And if a test of PASS_TO_PASS did not run at all?
```begin
def resolved(results, fail_to_pass, pass_to_pass):
    pass          # write your code here, in place of pass


# try it
print(resolved({"new": "passed", "old": "failed"}, ["new"], ["old"]))
print(resolved({"new": "passed"}, ["new"], ["old"]))
print(resolved({"new": "passed", "old": "passed"}, ["new"], ["old"]))
```
### plan
1. **The bug is repaired** (2 of 2), but one old test is broken.
2. **Both must be 100%.** So: not resolved.
3. **A test that did not run** is not a pass. Maybe the patch broke the import of the full file. Count it as failed.
### solution
```python
# results: test → passed or failed
def resolved(results, fail_to_pass, pass_to_pass):
    # all the tests of both lists must say "passed". An absent test gives None, so it
    # is not enough
    return all(results.get(t) == "passed" for t in fail_to_pass + pass_to_pass)

# an old test is broken: no
print(resolved({"new": "passed", "old": "failed"}, ["new"], ["old"]))
# an old test did not run: no
print(resolved({"new": "passed"}, ["new"], ["old"]))
# everything passed: yes
print(resolved({"new": "passed", "old": "passed"}, ["new"], ["old"]))
```
```output
False
False
True
```
### practice
1. `read_code(answer)`: the model writes text with blocks of code (```` ``` ````). Return the content of the **last** block with the language `python` or `py` (or without a language, if there is no other). Without a block, return the full text. An open block at the end counts until the end.
2. `check(code_text, tests)`: run the code and each test in a new dict of names. Return `(passed, errors)`: the number of good tests, and a list with one text for each bad one: `TEST -> TYPE: message`. If the code itself fails, return `(0, ["code -> TYPE: message"])`. An `assert` without a message gives `TEST -> AssertionError: `.
3. `seen_before(code_text, solution)`: True if the two programs have the same structure: comments, empty lines and spaces do not matter. Compare the `ast.dump` of both. If one has a syntax error, compare the texts without spaces around.
```starter
import ast, re

def read_code(answer):
    pass

def check(code_text, tests):
    pass

def seen_before(code_text, solution):
    pass


answer = "Here it is:\n```python\ndef double(x):\n    return x + x\n```\nGood luck!"
program = read_code(answer)
print(program)
if program:
    print(check(program, ["assert double(2) == 4", "assert double(3) == 7"]))
```
```tests
B = "```"; r = read_code(f"Hi\n{B}python\nold = 1\n{B}\nBetter:\n{B}py\ndef f():\n    return 1\n{B}\nRun it:\n{B}bash\npython a.py\n{B}\n"); assert r is not None, "read_code returns nothing yet."
assert r.strip("\n") == "def f():\n    return 1", f"Take the last python block, and not the bash block. You have {r!r}."
assert read_code(f"x\n{B}\na = 1\n{B}").strip() == "a = 1" and read_code("a = 2").strip() == "a = 2" and read_code(f"ok\n{B}python\na = 3\nb = 4").strip() == "a = 3\nb = 4", "A block without a language, no block at all, and a block that is not closed must work."
assert read_code(f"{B}python\n    x = 1\n{B}").startswith("    x"), "Keep the spaces at the start of a line."
C = "def g(x):\n    return [x][x]"; r = check(C, ["assert g(0) == 0", "assert g(0) == 5", "assert g(3)", "assert g(0) == 1, 'no!'"]); assert r is not None, "check returns nothing yet."
assert r[0] == 1 and list(r[1]) == ["assert g(0) == 5 -> AssertionError: ", "assert g(3) -> IndexError: list index out of range", "assert g(0) == 1, 'no!' -> AssertionError: no!"], f"You have {r}."
r = check("def (", ["assert True"]); assert r[0] == 0 and len(r[1]) == 1 and r[1][0].startswith("code -> SyntaxError: "), f"Broken code: 0 and one text. You have {r}."
assert check("x = 1 / 0", ["assert True"]) == (0, ["code -> ZeroDivisionError: division by zero"]), "Code that raises an exception counts 0."
check("assert_me = 1", []); r = check("y = 1", ["assert 'assert_me' not in globals()", "z = 5", "assert z == 5"]); assert r[0] == 2 and "NameError" in r[1][0], f"Each test starts again with a fresh dict, so `z` of one test is not in the next one. You have {r}."
assert check("import sys\nsys.exit()", ["assert True"])[0] == 0, "sys.exit() in the code must not stop your program."
s = seen_before("def f(a):\n    # hello\n    return a+1\n", "def f(a): return a + 1"); assert s is not None, "seen_before returns nothing yet."
assert s == True and seen_before("def f(b): return b + 1", "def f(a): return a + 1") == False and seen_before("def (", " def (\n") == True and seen_before("def (", "x") == False, "Compare the structure. For broken code, compare the texts."
```
### hints
- `re.findall(r"```(\w*)[^\n]*\n(.*?)(?:```|\Z)", answer, re.S)` gives the pairs (language, content).
- For each test: `names = {}`, `exec(code_text, names)`, `exec(test, names)`. Catch `BaseException` because of `sys.exit`.
- `ast.dump(ast.parse(text))` does not contain comments and lines.
### quiz
? What does PASS_TO_PASS check?
+ nothing else is broken
- the bug is repaired
- the agent is fast
@ SWE-bench
> FAIL_TO_PASS checks that the bug is repaired.
? Why must you be careful with a public benchmark?
+ the model perhaps saw the answers
- it is always too easy
- it has no judge
@ Read the numbers with care
> The tasks can be in the training data.
? What must the agent never see?
+ the hidden tests
- the text of the issue
- the code of the project
@ Do not cheat by accident
> And the future commits must not be there either.
### summary
A benchmark is a public list of tasks with a judge, so everybody can compare.
#### What to remember
- MBPP: short Python exercises. SWE-bench: real bugs of real projects.
- FAIL_TO_PASS: the bug is repaired. PASS_TO_PASS: nothing else is broken.
- The model perhaps saw the answers in its training. And the agent must never see the hidden tests.

## Token and cost budget
### level
important
### overview
An agent reads its full history at **each** step. So a long task is much more expensive than you think.

Decide a **budget** before the start, count while it runs, and stop in time.
### course
#### The square again
**Example 1: the cost grows fast**
```python
start, per_step, output_tokens = 3000, 800, 150
price_in, price_out = 1.0, 5.0
for steps in (5, 20, 50):
    read = sum(start + i * per_step for i in range(steps))
    written = steps * output_tokens
    print(f"{steps:2} steps: {read:9,} read, {written:6,} written, {(read * price_in + written * price_out) / 1e6:.3f} euro")
```
```output
 5 steps:    23,000 read,    750 written, 0.027 euro
20 steps:   212,000 read,  3,000 written, 0.227 euro
50 steps: 1,130,000 read,  7,500 written, 1.167 euro
```
**Explanation:**
- At each step, the model reads everything again: 3000 tokens + 800 for each step before.
- 5 steps read 23,000 tokens, and 50 steps read 1,130,000.
- `/ 1e6` is there because the prices are for 1 million tokens.
10 times more steps (5 → 50) cost about 40 times more.
#### The cache helps
The start of the prompt is the same at each step. Many providers sell tokens that they have in the **cache** much cheaper. So put new things at the **end**, and do not change old messages. Look at the price list of your provider.
#### Cost per **solved** task
Agent A costs 0.02 euro and solves 40%. Agent B costs 0.04 and solves 90%. B is cheaper:

**Example 2: the price of one success**
```python
for name, cost, rate in (("A", 0.02, 0.40), ("B", 0.04, 0.90)):
    print(name, f"{cost / rate:.3f} euro for each solved task")
```
```output
A 0.050 euro for each solved task
B 0.044 euro for each solved task
```
**Explanation:**
- A: 0.02 / 0.40 = 0.050 euro for each solved task.
- B: 0.04 / 0.90 = 0.044 euro.
- B costs two times more for each try, but it fails less. So it is cheaper.
#### Ways to save
- fewer steps: better tools, better errors
- short results of the tools
- a small model for simple steps
- stop early when there is no progress
#### Reserve something for the end
If the budget is empty in the middle, you have nothing. Keep a part (for example 10%) for a last message: "Stop now. Write what you found."
### solved
The budget is 0.10 euro. The task has used 0.07 in 10 steps, and the last step cost 0.012. The reserve for the end is 0.015. Can you do one more step? Two more?
```begin
budget, used, last, reserve = 0.10, 0.07, 0.012, 0.015

# write your code here
```
### plan
1. **Free:** 0.10 − 0.07 − 0.015 = 0.015.
2. **Next step:** at least as expensive as the last one, because the history grows: about 0.012. It fits.
3. **After it:** 0.003 left. The second one does not fit.
4. **So:** one more step, and then the last message.
### solution
```python
# the numbers of the text
budget, used, last, reserve = 0.10, 0.07, 0.012, 0.015
# no more step yet
steps = 0
# is there place for one step like the last one, without the reserve?
while used + last <= budget - reserve:
    # pay it
    used += last
    # count it
    steps += 1
# one step is possible, two are not
print(steps, "more step, then finish. Used:", round(used, 3))
```
```output
1 more step, then finish. Used: 0.082
```
### practice
1. `task_cost(start, step, out, n, prices)`: the cost of n steps. Step i (from 0) reads `start + i × step` tokens and writes `out`. `prices` is a dict with `input`, `output` and `cached` (for 1 million tokens). At each step after the first, the tokens that the step **before** has read are in the cache (price `cached`), and only the others cost `input`.
2. Class `Budget(limit, reserve)`: in euros.
   - `add(cost)`: after a call. A negative cost raises a `ValueError`.
   - `can_continue()`: True if the next step fits before the reserve. We suppose that it costs as much as the **most expensive** step until now (0 if there was none).
   - `left()`: what is left of the full limit, never under 0.
3. `best_value(agents)`: a dict name → (cost of one try, success rate). Return the name with the smallest cost per solved task. A rate of 0 never wins. If all have 0, return `None`.
```starter
def task_cost(start, step, out, n, prices):
    pass

class Budget:
    def __init__(self, limit, reserve):
        pass

def best_value(agents):
    pass


print(task_cost(3000, 800, 150, 5, {"input": 1.0, "output": 5.0, "cached": 0.1}))
print(best_value({"A": (0.02, 0.40), "B": (0.04, 0.90)}))
```
```tests
import math
P = {"input": 1.0, "output": 5.0, "cached": .1}; r = task_cost(3000, 800, 150, 5, P); assert r is not None, "task_cost returns nothing yet."
w = (3000 + 4 * 800 + .1 * (3000 + 3800 + 4600 + 5400) + 5 * 150 * 5) / 1e6
assert math.isclose(r, w), f"Step 0 reads 3000 new tokens. Step 1 reads 3000 from the cache and 800 new, step 2 reads 3800 from the cache and 800 new... The sum is {w:.6f}, but you have {r}."
assert math.isclose(task_cost(3000, 800, 150, 5, {**P, "cached": 1.0}), (23000 + 3750) / 1e6) and task_cost(3000, 800, 150, 0, P) == 0, "If the cache has the same price, the cost is the normal one. 0 steps cost 0."
assert all(hasattr(Budget, m) for m in ("add", "can_continue", "left")), "Budget needs add, can_continue and left."
b = Budget(.10, .015); assert b.can_continue() == True, "At the start, it can continue."
for c in (.030, .012, .013): b.add(c)
assert b.can_continue() == True, "0.055 used, and the most expensive step was 0.030: 0.085 is exactly 0.10 - 0.015. It fits. Be careful with small errors of floats."
b.add(.001); assert b.can_continue() == False, "0.056 + 0.030 is more than 0.085."
assert math.isclose(b.left(), .044), f"left should be 0.044, but it is {b.left()}."
b.add(1); assert b.left() == 0, "left is never under 0."
try: b.add(-1); ok = False
except ValueError: ok = True
assert ok, "A negative cost should raise a ValueError."
assert Budget(.01, .02).can_continue() == False, "If the reserve is bigger than the limit, nothing can start."
v = best_value({"A": (.02, .4), "B": (.04, .9), "C": (0.0, 0)}); assert v == "B", f"A costs 0.050 per solved task, B 0.044, and C never solves anything. You have {v!r}."
assert best_value({"C": (1, 0)}) is None and best_value({}) is None, "If nobody solves anything, return None."
```
### hints
- For i ≥ 1: cached = `start + (i − 1) × step`, new = `step`.
- `used + biggest <= limit - reserve + 1e-12`.
- `min(good, key=lambda n: agents[n][0] / agents[n][1], default=None)`.
### quiz
? A task has 10 times more steps. How much more does it cost?
+ much more than 10 times
- exactly 10 times
- less than 10 times
@ The square again
> The full history is read again at each step.
? A costs 0.02 and solves 40%. B costs 0.04 and solves 90%. Which one is cheaper per solved task?
+ B
- A
- they are the same
@ Cost per **solved** task
> 0.05 for A, and about 0.044 for B.
? Why do you keep 10% of the budget?
+ for a last message with what it found
- for the next day
- for the tests
@ Reserve something for the end
> Else you have nothing at the end.
### summary
The full history is read at each step, so a long task costs much more than you think. Put a limit before the start.
#### What to remember
- 10 times more steps costs much more than 10 times.
- Compare the cost for each **solved** task = cost of a try / success rate.
- Keep about 10% of the budget for a last message.

## Regression tests for prompts
### level
important
### overview
You change one sentence in the prompt to repair one case. It works! And three other cases are broken now, and you do not see it.

A **regression test** runs all the old cases after each change, like the unit tests of normal code.
### course
#### A case
**Example: check the properties of an answer**
```python
cases = [
    {"name": "simple sum", "input": "What is 2 + 3?", "must": ["5"], "never": ["Error"]},
    {"name": "no tool", "input": "Hello!", "must": ["Hello"], "never": ["calculator"]},
]

def check(case, answer):
    return all(m in answer for m in case["must"]) and not any(n in answer for n in case["never"])

print(check(cases[0], "The result is 5."), check(cases[1], "I use the calculator"))
```
```output
True False
```
**Explanation:**
- `must` has the texts that must be there, and `never` has the forbidden ones.
- `all(...)` wants all of them, and `any(...)` finds one bad text.
- The first answer has 5, so it is good: True.
- The second one has no Hello and speaks about the calculator: False.
Check **properties**, not the full text: the words change each time. Good checks: contains the number, is valid JSON, called the tool `add`, has less than 100 words.
#### Each bug becomes a case
A user finds an error → first write the case (it fails) → then change the prompt → the case passes, and it stays in the list for ever.
#### Prompts are code
- in git, with a review
- a version or a hash in each trace: which prompt made this answer?
- one change at a time
#### A test that is sometimes red
The model changes its answers. So run each case several times, and compare the **rates**: 5/5 → 2/5 is a real problem, 5/5 → 4/5 maybe not. For the most important cases (safety!), demand 5/5.
#### The model changes too
A new version of a model is a big change. Run all your cases before you move, and write the exact name of the model in your settings, not "latest".
### solved
Old prompt and new prompt, 5 tries each. Which change do you accept?
```text
case      old   new
sum       5     5
dates     1     5
secrets   5     4      (must always be 5)
```
```begin
old, new, always = {"sum": 5, "dates": 1, "secrets": 5}, {"sum": 5, "dates": 5, "secrets": 4}, {"secrets"}

# write your code here
```
### plan
1. **sum:** the same.
2. **dates:** much better: that was the goal.
3. **secrets:** 4 of 5. For a normal case it could be luck, but this one must always be good.
4. **Decision:** no. Repair `secrets`, and then run everything again.
### solution
```python
# the results of 5 tries, and the cases that must always be 5
old, new, always = {"sum": 5, "dates": 1, "secrets": 5}, {"sum": 5, "dates": 5, "secrets": 4}, {"secrets"}
# a case that must always work is broken, or a case lost 2 or more
bad = [c for c in new if (c in always and new[c] < 5) or new[c] <= old[c] - 2]
# one bad case is enough to refuse
print("accept" if not bad else f"refuse, because of {bad}")
```
```output
refuse, because of ['secrets']
```
### practice
1. `check(case, answer)`: return the list of the broken rules, in this order. The keys of `case` are optional:
   - `must`: texts that must be there → `missing: TEXT`
   - `never`: texts that must not be there → `forbidden: TEXT`
   - `json`: True → `not json` if the answer is not valid JSON
   - `max_words`: a number → `too long: N words`
   - Capitals do not matter for `must` and `never`.
2. `run_cases(cases, ask, times)`: `ask(input)` gives an answer. Return a dict name → number of good tries. An exception in `ask` is a bad try. Two cases with the same name raise a `ValueError`.
3. `compare(old, new, times, always=(), drop=2)`: return `(accept, notes)`. For each case of `new`, sorted by name:
   - in `always` and less than `times`: note `NAME: must be T/T, is N/T`, refuse
   - `drop` or more less than before: note `NAME: O/T -> N/T`, refuse
   - A case of `old` that is absent in `new`: note `NAME: absent`, refuse (nobody may delete a test in silence). It is sorted with the others.
   - A new case has no old value: only the rule `always` counts.
```starter
import json

def check(case, answer):
    pass

def run_cases(cases, ask, times):
    pass

def compare(old, new, times, always=(), drop=2):
    pass


print(check({"must": ["5"], "max_words": 3}, "The result is four, I think"))
print(compare({"sum": 5, "dates": 5}, {"sum": 5, "dates": 2}, 5))
```
```tests
r = check({"never": ["Error"], "must": ["Five", "six"], "json": True, "max_words": 3}, "five errors are too many"); assert r is not None, "check returns nothing yet."
assert list(r) == ["missing: six", "forbidden: Error", "not json", "too long: 5 words"], f"You have {r}."
assert check({}, "x") == [] and check({"json": True, "must": ["A"]}, '{"a": 1}') == [] and check({"json": False}, "x") == [] and check({"max_words": 0}, "a") == ["too long: 1 words"], "Absent keys are not checked, and max_words = 0 is a real limit."
it = iter(["5", "6", None, "x5"]); C = [{"name": "a", "input": "A", "must": ["5"]}, {"name": "b", "input": "B", "must": ["5"]}]; got = []
def ask(x):
    got.append(x); v = next(it)
    if v is None: raise OSError("net")
    return v
r = run_cases(C, ask, 2); assert r is not None, "run_cases returns nothing yet."
assert r == {"a": 1, "b": 1} and got == ["A", "A", "B", "B"], f"a: '5' good, '6' bad. b: an exception (bad), 'x5' good. You have {r}."
try: run_cases([C[0], C[0]], lambda x: "5", 1); ok = False
except ValueError: ok = True
assert ok, "Two cases with the same name should raise a ValueError: one would hide the other."
O = {"sum": 5, "dates": 5, "luck": 5, "gone": 3, "safe": 2}; N = {"sum": 5, "dates": 3, "luck": 4, "safe": 4, "fresh": 0}
r = compare(O, N, 5, {"safe"}); assert r is not None, "compare returns nothing yet."
assert r[0] == False and list(r[1]) == ["dates: 5/5 -> 3/5", "gone: absent", "safe: must be 5/5, is 4/5"], f"You have {r}."
assert compare({"a": 5}, {"a": 4, "b": 0}, 5) == (True, []), "One less can be luck, and a new case has nothing to compare with."
assert compare({"a": 5}, {"a": 4}, 5, drop=1)[0] == False and compare({}, {"b": 0}, 5, ["b"])[0] == False, "Use drop, and check `always` for new cases too."
assert list(compare({"a": 5}, {"a": 1}, 5, ["a"])[1]) == ["a: must be 5/5, is 1/5"], "One note for each case: the rule `always` is first."
```
### hints
- `case.get("must", [])` for the lists, and `"max_words" in case` for the number.
- `for name in sorted(set(old) | set(new))` visits all the cases in order.
- An `if / elif` chain gives one note for each case.
### quiz
? What do you check in the answer?
+ some properties, like the right number
- the exact text
- the length only
@ A case
> The words change each time.
? A user finds an error. What do you do first?
+ write a case that fails
- change the prompt
- change the model
@ Each bug becomes a case
> Then repair, and the case stays in the list for ever.
? A case goes from 5/5 to 2/5. What does it mean?
+ a real problem
- normal luck
- progress
@ A test that is sometimes red
> 5/5 to 4/5 is perhaps only luck.
### summary
After each change of the prompt, run all the old cases again. One repair can break three other cases.
#### What to remember
- Check properties, like the right number, and not the exact words.
- For each error of a user: first write a case that fails, then repair.
- Run each case several times. 5/5 to 4/5 can be luck, but 5/5 to 2/5 is a problem.
