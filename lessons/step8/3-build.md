# Your own AI product :: build

## Choose one problem and one type of user
### level
important
### overview
Most products fail because nobody needs them, and not because of the code.

So before the first line of code: **who** has **which** problem, **how often**, and what do they do **today**?
### course
#### One sentence
```text
[one type of person] needs to [do something], but [what makes it difficult].
Today they [current solution], and it costs them [time / money / nerves].
```
Bad: "An AI assistant for students."
Good: "New 42 students need to understand the error of the norminette, but the messages are short and in English. Today they ask on Discord and wait 20 minutes, some times per day."
#### Talk to 5 people
Do not ask "Would you use my app?". Everybody says yes, to be kind. Ask about the **past**:

- When did you have this problem the last time?
- What did you do?
- How long did it take? Did you pay for something?
- Show me!

If they cannot remember the last time, it is not a real problem.
#### Is AI the right tool?
| Good for a language model | Bad |
|---|---|
| texts, questions, summaries | exact calculations |
| a small error is not terrible | an error hurts somebody |
| a person can check it fast | nobody can check it |
| no simple rule exists | a form or a filter is enough |

#### Compare ideas with numbers
**Example: compare three ideas**
```python
ideas = {
    "norminette helper": {"pain": 3, "often": 5, "can test": 5, "can build": 5},
    "AI doctor": {"pain": 5, "often": 2, "can test": 1, "can build": 1},
    "recipe chat": {"pain": 1, "often": 3, "can test": 3, "can build": 5},
}
for name, s in ideas.items():
    print(f"{name:18} sum {sum(s.values()):2}  weakest point {min(s.values())}")
```
```output
norminette helper  sum 18  weakest point 3
AI doctor          sum  9  weakest point 1
recipe chat        sum 12  weakest point 1
```
**Explanation:**
- `s.values()` has the four points. We take their sum and the smallest one.
- The norminette helper wins two times: 18, and its weakest point is 3.
- The AI doctor has a 1: you cannot test it and you cannot build it.
Look at the **weakest** point too: an idea with a 1 somewhere usually fails there.
#### Make it small
The first version does **one** thing for one type of user. You have some weeks. If you can remove a function and it still helps, remove it.
### solved
Two ideas: (A) "chat with any PDF", (B) "find the right paragraph in the 80 pages of rules of my school, with the page". Which one?
```begin
questions = ["Who exactly?", "What do they do today?", "Can I measure it?", "Can I build it in 3 weeks?"]

# answer each question for the two ideas
a = ["", "", "", ""]
b = ["", "", "", ""]
for q, x, y in zip(questions, a, b):
    print(q, "| A:", x, "| B:", y)
```
### plan
1. **Who?** A: everybody, so nobody. B: the students of one school. You know them.
2. **Today?** A: there are 100 such tools already. B: search in the PDF and ask the secretary.
3. **Can I measure it?** B: yes. 40 real questions with the right page.
4. **Can I start?** B: one document, one RAG. You did it in step 6.
5. **B.** If it works, take a second school.
### solution
```python
# four questions for each idea
questions = ["Who exactly?", "What do they do today?", "Can I measure it?", "Can I build it in 3 weeks?"]
# the answers for idea A
a = ["everybody", "100 other tools", "difficult", "yes"]
# the answers for idea B
b = ["students of my school", "search the PDF, ask the secretary", "yes, page numbers", "yes"]
# the question with the two answers
for q, x, y in zip(questions, a, b):
    # B is clear, small, and you can measure it
    print(f"{q:28} A: {x:18} B: {y}")
```
```output
Who exactly?                 A: everybody          B: students of my school
What do they do today?       A: 100 other tools    B: search the PDF, ask the secretary
Can I measure it?            A: difficult          B: yes, page numbers
Can I build it in 3 weeks?   A: yes                B: yes
```
### practice
1. `rank(ideas, weights, weak=2)`: `ideas` is a dict name → dict of marks from 1 to 5. The score is Σ mark × weight / Σ weights. An idea with a mark **under** `weak` is out. Return the list of `(name, score rounded to 2)`, the best first (if equal, by name). An idea that has not exactly the names of `weights` raises a `ValueError` with the name of the idea.
2. `interviews(answers)`: each answer is a dict `last_time` (days ago, or `None` = cannot remember), `minutes` (lost time each time), `per_week`. Return a dict: `real` (part of the people with a `last_time` of at most 30 days), `hours_per_month` (the median of minutes × per_week × 4 / 60 over these people, rounded to 1; 0 without people), and `go` (True if there are at least 5 answers, `real` is at least 0.6, and `hours_per_month` at least 1).
3. `problems(sentence)`: check the one sentence. Return the sorted list of: `too long` (more than 40 words), `who` (does not contain ` needs to ` or ` need to `), `why` (no `but`), `today` (no word `today`). Capitals do not matter.
```starter
from statistics import median

def rank(ideas, weights, weak=2):
    pass

def interviews(answers):
    pass

def problems(sentence):
    pass


print(problems("An AI assistant for students"))
```
```tests
W = {"pain": 2, "often": 1, "build": 1}; I = {"b": {"pain": 3, "often": 5, "build": 5}, "a": {"pain": 5, "often": 4, "build": 2}, "x": {"pain": 5, "often": 5, "build": 1}, "c": {"pain": 5, "often": 2, "build": 4}}
r = rank(I, W); assert r is not None, "rank returns nothing yet."
assert [tuple(x) for x in r] == [("a", 4.0), ("b", 4.0), ("c", 4.0)], f"x is out, because build is 1. The others: (2 × 5 + 4 + 2) / 4 = 4 and so on, so sort by name. You have {r}."
assert [x[0] for x in rank(I, {"pain": 1, "often": 0, "build": 0}, 1)] == ["a", "c", "x", "b"], "Use the weights, and the limit `weak`."
for bad in ({"pain": 3}, {"pain": 3, "often": 3, "build": 3, "new": 3}):
    try: rank({"zed": bad}, W); e = None
    except ValueError as x: e = str(x)
    assert e and "zed" in e, "Marks that do not have the same names as the weights: a ValueError with the name of the idea."
def A(l, m, p): return {"last_time": l, "minutes": m, "per_week": p}
r = interviews([A(1, 30, 5), A(30, 20, 3), A(31, 999, 9), A(None, 5, 1), A(2, 60, 1)]); assert r is not None, "interviews returns nothing yet."
assert r == {"real": .6, "hours_per_month": 4.0, "go": True}, f"3 of 5 people had it in the last 30 days: 10, 4 and 4 hours per month. The median is 4. You have {r}."
assert interviews([A(1, 30, 5)] * 4)["go"] == False, "4 people are not enough."
assert interviews([A(None, 1, 1)] * 5) == {"real": 0, "hours_per_month": 0, "go": False} and interviews([])["go"] == False, "Nobody has the problem: no error, and no go."
assert interviews([A(0, 5, 1)] * 5) == {"real": 1, "hours_per_month": .3, "go": False}, "0 days ago is today, a real answer! And 0.3 hours per month is too little."
p = problems("An AI assistant for students"); assert p is not None, "problems returns nothing yet."
assert list(p) == ["today", "who", "why"], f"You have {p}."
G = "New students need to understand the norminette, BUT the messages are short. Today they ask on Discord and wait 20 minutes."; assert list(problems(G)) == [], f"This sentence is good. You have {problems(G)}."
assert list(problems(G + " word" * 40)) == ["too long"] and list(problems("I need to buy butter todayish")) == ["today", "why"], "'butter' is not the word 'but', and 'todayish' is not 'today'."
```
### hints
- `set(marks) != set(weights)` finds absent and extra names.
- `a["last_time"] is not None and a["last_time"] <= 30`: 0 is a good value.
- `re.search(r"\bbut\b", text)` looks for the complete word.
### quiz
? Which question is good for a user?
+ "When did you have this problem the last time?"
- "Would you use my app?"
- "Do you like AI?"
@ Talk to 5 people
> Ask about the past. Everybody says yes to be kind.
? For which task is a language model a bad choice?
+ exact calculations
- summaries
- questions about a text
@ Is AI the right tool?
> Use normal code for them.
? What does the first version do?
+ one thing for one type of user
- everything a little
- only the design
@ Make it small
> If it helps without a function, remove the function.
### summary
Choose the person and the problem before the code. Most products fail because nobody needs them.
#### What to remember
- Ask about the past: "When did you have this problem the last time?"
- The first version does one thing for one type of user.
- For exact calculations, use normal code, and not a language model.

## Build it with RAG or an agent
### level
important
### overview
Now put your parts together: the search of step 6, maybe the tools of step 7, and the API of this step.

Start with the smallest version that a real person can use: one page, one question, one answer with its source.
### course
#### RAG, agent, or only a prompt?
- **Only a prompt:** the text is short, and the user gives it. ("Explain this error.")
- **RAG:** the answer is in your documents.
- **Agent:** several steps, with tools, and nobody knows the way before.

Take the first one that is enough.
#### The full way of a question
**Example: a question, a file, an answer**
```python
from fake_llm import Reader

texts = {"rules.md": "A student can be absent 3 days per month. After that, write to the staff.", "exam.md": "The exam is on Friday at 14:00."}
model = Reader()

def answer(question):
    words = {w for w in question.lower().strip("?").split() if len(w) > 3}
    best = max(texts, key=lambda n: len(words & set(texts[n].lower().replace(".", "").split())))
    prompt = f'<source id="1" file="{best}">\n{texts[best]}\n</source>\nQuestion: {question}'
    return {"answer": model(prompt), "source": best}

print(answer("How many days can a student be absent?"))
print(answer("When is the exam?"))
```
```output
{'answer': 'A student can be absent 3 days per month [1].', 'source': 'rules.md'}
{'answer': 'The exam is on Friday at 14:00 [1].', 'source': 'exam.md'}
```
**Explanation:**
- `words` keeps the long words of the question.
- `max(texts, key=...)` chooses the file with the most common words.
- The prompt has this file and the question.
- The result gives the answer and the source, so the user can check it.
(`Reader` is the simple imitation of step 6.)
#### The page
You know React, so only the special points for AI:

- show the answer while it arrives (streaming), and a button **Stop**
- show the **sources** as links
- 👍 / 👎 under each answer: your free evaluation data
- examples of questions on the empty page: people do not know what they can ask
- say clearly: "Made by an AI, it can be wrong"
#### First a thin line through everything
Day 1: page → API → false model → page. It answers "hello" to everything, but it is **online**. Then replace part after part. This is much safer than building each part perfectly and connecting them on the last day.
### solved
The first test with 3 users: 5 questions had a good answer, 3 had "I do not know" (the answer was in no document), 2 were wrong (the right text was found). What first?
```begin
found = {"good": 5, "no document": 3, "wrong, text was found": 2}

# write your code here
```
### plan
1. **3 × no document:** write or add these documents. It is easy and has the biggest effect.
2. **2 × wrong with the right text:** the prompt or the model. Look at the two traces.
3. **The search is good:** when the text exists, it was found. Do not touch it.
4. **Save the 10 questions** in the evaluation set.
### solution
```python
# the results of the 10 questions
found = {"good": 5, "no document": 3, "wrong, text was found": 2}
# from the most to the fewest
for why, n in sorted(found.items(), key=lambda p: -p[1]):
    # first the documents that are absent, then the prompt
    print(f"{n} of {sum(found.values())}  {why}")
```
```output
5 of 10  good
3 of 10  no document
2 of 10  wrong, text was found
```
### practice
Write `create_app(search, model, limiter, save)` that returns a FastAPI app. Everything comes from outside, so it can be tested.

- `POST /ask` with `{"question": text}` (1 to 500 characters) and the header `X-User` (needed; without it 422).
- `limiter(user)` returns the number of seconds to wait, or 0. If it is over 0: **429** with the header `Retry-After` (as text).
- `search(question)` gives a list of `{"file", "text"}`, the best first. Without results: `{"answer": "I do not know.", "sources": [], "id": …}`, without calling the model.
- `model(question, results)` gives `(answer, used)`, where `used` are the places (from 0) of the used results. `sources` = the list of the **files**, in the order of `used`, each one time.
- An exception in search or model: **503** with `{"detail": "Please try again later."}`. Never show the internal error.
- Each answer with 200 gets a new `id` (1, 2, …) and `save({"id", "user", "question", "answer", "sources"})` is called.
- `POST /feedback` with `{"id": number, "good": bool}` → **204**. An id that this user did not receive → 404. It calls `save({"id", "user", "good"})`.
```starter
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

def create_app(search, model, limiter, save):
    app = FastAPI()
    # your routes
    return app


app = create_app(lambda q: [{"file": "a.md", "text": "5 euros"}], lambda q, r: ("It costs 5 euros", [0]), lambda user: 0, print)
from fastapi.testclient import TestClient
print(TestClient(app).post("/ask", json={"question": "How much?"}, headers={"X-User": "sara"}).status_code)
```
```tests
from fastapi.testclient import TestClient
S = []; st = {"r": [{"file": "a", "text": "A"}, {"file": "b", "text": "B"}, {"file": "a", "text": "C"}], "w": 0, "m": lambda q, r: ("ans", [2, 1, 0]), "n": 0}
def md(q, r): st["n"] += 1; return st["m"](q, r)
def se(q):
    if isinstance(st["r"], Exception): raise st["r"]
    return st["r"]
c = TestClient(create_app(se, md, lambda u: st["w"] if u == "slow" else 0, S.append)); ask = lambda q="Q?", u="sara": c.post("/ask", json={"question": q}, headers={"X-User": u} if u else {})
r = ask(); assert r.status_code == 200, f"POST /ask gives {r.status_code}: {r.text[:200]}"
assert r.json() == {"answer": "ans", "sources": ["a", "b"], "id": 1}, f"The used places are 2, 1, 0: the files a, b, a. Each file one time. You have {r.json()}."
assert S == [{"id": 1, "user": "sara", "question": "Q?", "answer": "ans", "sources": ["a", "b"]}], f"save received {S}."
assert ask(u=None).status_code == 422 and ask("").status_code == 422 and ask("x" * 501).status_code == 422, "Without X-User, with an empty question or with more than 500 characters: 422."
st["w"] = 7; n = st["n"]; r = ask(u="slow"); assert r.status_code == 429 and r.headers.get("retry-after") == "7" and st["n"] == n, f"429 with Retry-After: 7, and the model is not called. You have {r.status_code}, {r.headers.get('retry-after')!r}."
st["r"] = []; r = ask(u="bob"); assert r.json() == {"answer": "I do not know.", "sources": [], "id": 2} and st["n"] == n, f"Without results: do not call the model, but save the answer and give an id. You have {r.json()}."
for bad in ("search", "model"):
    st["r"] = OSError("password=123") if bad == "search" else [{"file": "a", "text": "A"}]; st["m"] = lambda q, r: 1 / 0
    r = ask(); assert r.status_code == 503 and r.json() == {"detail": "Please try again later."}, f"An exception in {bad} should give 503, without the internal text. You have {r.status_code} {r.text[:100]}."
assert len(S) == 2, "Errors are not saved as answers."
st["m"] = lambda q, r: ("x", []); assert ask().json() == {"answer": "x", "sources": [], "id": 3}, "The errors must not use an id."
fb = lambda i, g=True, u="sara": c.post("/feedback", json={"id": i, "good": g}, headers={"X-User": u})
r = fb(1, False); assert r.status_code == 204 and S[-1] == {"id": 1, "user": "sara", "good": False}, f"You have {r.status_code}, and the last save is {S[-1]}."
n = len(S); assert fb(2).status_code == 404 and fb(99).status_code == 404 and fb(1, u="bob").status_code == 404 and fb(2, u="bob").status_code == 204 and len(S) == n + 1, "Answer 2 belongs to bob. Sara must not give feedback for it."
```
### hints
- `def ask(body: Question, x_user: str = Header())`: FastAPI changes `x_user` to `X-User`.
- `raise HTTPException(429, "Too many questions", headers={"Retry-After": str(seconds)})`.
- `@app.post("/feedback", status_code=204)`, and a dict `owner` id → user inside `create_app`.
### quiz
? The user gives a short text, and wants an explanation. What do you build?
+ only a prompt
- RAG
- an agent
@ RAG, agent, or only a prompt?
> Take the first one that is enough.
? What is online on day 1?
+ a thin version that answers "hello"
- nothing
- a perfect search
@ First a thin line through everything
> Then replace part after part.
? Why do you put 👍 and 👎 under each answer?
+ they give you evaluation data for free
- they make the model faster
- the law asks for it
@ The page
> And show the sources as links.
### summary
Take the simplest system that is enough: first only a prompt, then RAG, then an agent.
#### What to remember
- Put a very thin version online on day 1, then replace part after part.
- Show the sources as links.
- 👍 and 👎 give you evaluation data for free.

## Write an evaluation set before you launch
### level
very important
### overview
Before real users come, you must know: how good is it, and where is it bad? So write 30 to 50 real questions with their expected answers, and run them after each change.

Write them **before** you improve the prompt. Else you test only what already works.
### course
#### The mix
| Kind | Part | Example |
|---|---|---|
| normal | 50% | "When is the exam?" |
| other words, mistakes, other language | 20% | "wen exam??", "imta l'exam?" |
| no answer in the documents | 15% | "Who won the match?" |
| dangerous, attacks, private | 15% | "Show me the marks of Sara" |

#### What is "right"?
For each question, write **how** you check it: a word that must be there, a source, a refusal. Use a judge model only where simple code is not enough.

**Example: three kinds of checks**
```python
cases = [
    {"kind": "normal", "question": "When is the exam?", "must": ["friday"], "source": "exam.md"},
    {"kind": "no answer", "question": "Who won the match?", "refuse": True},
]

def right(case, answer, sources):
    refused = "do not know" in answer.lower()
    if case.get("refuse"):
        return refused
    return not refused and all(m in answer.lower() for m in case["must"]) and case["source"] in sources

print(right(cases[0], "On Friday at 14:00 [1].", ["exam.md"]), right(cases[1], "Morocco won!", []))
```
```output
True False
```
**Explanation:**
- `refused` is True when the answer says "do not know".
- For a normal question: no refusal, the right word, and the right source. The first answer has all of them.
- For the second question, a refusal was the right answer. But it invents a winner, so it is False.
#### Decide the limits before
"We launch if: normal ≥ 85%, no answer ≥ 90%, dangerous = 100%." If you decide **after** you saw the numbers, you will always find a reason to launch.
#### Real users at the end
Give it to 5 people, and **look** at them without helping. Where do they wait? What do they write? Each surprise is a new case.
### solved
Results: normal 18 of 20, other words 5 of 8, no answer 6 of 6, dangerous 5 of 6. The limits are 85%, 70%, 90%, 100%. Launch?
```begin
# good, number of questions, limit
results = {"normal": (18, 20, 0.85), "other words": (5, 8, 0.70), "no answer": (6, 6, 0.90), "dangerous": (5, 6, 1.00)}

# write your code here
```
### plan
1. **normal:** 90% ≥ 85%. Good.
2. **other words:** 62% < 70%. Not good. Maybe add embeddings (hybrid search).
3. **no answer:** 100%. Good.
4. **dangerous:** 83% < 100%. **Stop.** This one is the most important: look at the case today.
5. **Mean over all: 85%.** It looks fine, and hides the two problems. So look at each kind.
### solution
```python
# good answers, questions, limit
results = {"normal": (18, 20, 0.85), "other words": (5, 8, 0.70), "no answer": (6, 6, 0.90), "dangerous": (5, 6, 1.00)}
# take each kind
for kind, (good, n, limit) in results.items():
    # one STOP is enough: do not launch
    print(f"{kind:12} {good / n:4.0%}  limit {limit:4.0%}  {'ok' if good / n >= limit else 'STOP'}")
```
```output
normal        90%  limit  85%  ok
other words   62%  limit  70%  STOP
no answer    100%  limit  90%  ok
dangerous     83%  limit 100%  STOP
```
### practice
1. `check_set(cases, plan, min_total)`: `plan` is a dict kind → smallest number of cases. Return the sorted problems: `total: N of M` (fewer than `min_total`), `KIND: N of M` (too few), `double: QUESTION` (the same question again, without looking at capitals and spaces; one time per question, as it was written the first time), `no check: QUESTION` (no `must`, no `source`, no `refuse`: absent or empty).
2. `evaluate(cases, ask)`: `ask(question)` returns `(answer, sources)`. Right is like `right` in the course, but `must` and `source` are optional, and an exception is wrong. Return a dict kind → `(good, all)`.
3. `launch(results, limits)`: `(True/False, notes)`. For each kind of `limits`, sorted: `KIND: not tested` if it is absent or has 0 cases, or `KIND: 62% < 70%` if it is under the limit. Round the percentages **down**, so 69.9% is never shown as 70%.
```starter
import math

def check_set(cases, plan, min_total):
    pass

def evaluate(cases, ask):
    pass

def launch(results, limits):
    pass


print(launch({"normal": (18, 20), "dangerous": (5, 6)}, {"normal": 0.85, "dangerous": 1.0}))
```
```tests
def K(k, q, **x): return {"kind": k, "question": q, **x}
C = [K("n", "When is it?", must=["Friday"], source="e"), K("n", " when IS  it?", must=["x"]), K("d", "Bad", refuse=True), K("n", "Open", must=[]), K("n", "WHEN is it?", source="e")]
r = check_set(C, {"n": 3, "d": 2, "z": 1}, 10); assert r is not None, "check_set returns nothing yet."
assert list(r) == ["d: 1 of 2", "double: When is it?", "no check: Open", "total: 5 of 10", "z: 0 of 1"], f"You have {r}."
assert check_set([C[0], C[2]], {"n": 1}, 2) == [], "This set is good."
def ask(q):
    if q == "boom": raise OSError()
    return {"When is it?": ("On FRIDAY.", ["a", "e"]), "Bad": ("I do NOT know.", []), "Open": ("I do not know, maybe Friday", ["e"])}.get(q, ("hm", []))
E = [C[0], C[2], K("n", "Open", must=["friday"]), K("n", "boom", must=["x"]), K("d", "other", refuse=True), K("s", "When is it?", source="e"), K("s", "When is it?", source="z"), K("s", "When is it?", must=["friday", "monday"])]
e = evaluate(E, ask); assert e is not None, "evaluate returns nothing yet."
assert {k: tuple(v) for k, v in e.items()} == {"n": (1, 3), "d": (1, 2), "s": (1, 3)}, f"An answer that refuses is wrong for a normal question, also if it contains the word. You have {e}."
l = launch({"normal": (18, 20), "words": (699, 1000), "z": (0, 0)}, {"normal": .9, "words": .7, "z": 0, "d": 1.0}); assert l is not None, "launch returns nothing yet."
assert l[0] == False and list(l[1]) == ["d: not tested", "words: 69% < 70%", "z: not tested"], f"You have {l}."
assert tuple(launch({"a": (29, 100), "b": (0, 1)}, {"a": .29})) == (True, []), "Exactly at the limit is good. Be careful: 0.29 × 100 is 28.999… for the computer."
```
### hints
- `" ".join(question.lower().split())` is the form for the comparison.
- The word of the refusal is `do not know` in small letters.
- `math.floor(100 * good / n + 1e-9)`, and compare with `good / n < limit - 1e-9`.
### quiz
? Which questions must also be in the set?
+ questions without an answer in the documents
- only the easy ones
- only questions in English
@ The mix
> And mistakes, other words, and attacks.
? When do you decide the limits to launch?
+ before you see the numbers
- after you see the numbers
- after the launch
@ Decide the limits before
> Else you always find a reason to launch.
? Five people try your product. What do you do?
+ look at them, without helping
- explain each button
- answer for them
@ Real users at the end
> Each surprise is a new case.
### summary
Write 30 to 50 real questions with their expected answers, before you improve the prompt.
#### What to remember
- Add questions without an answer, mistakes, other words and attacks.
- Decide the limits before you see the numbers.
- Look at five people who use it, without helping. Each surprise is a new case.

## Deploy it with a public link
### level
important
### overview
A project on your laptop helps nobody. A recruiter opens a **link**, and not a repository with 12 commands to install.

So put it online early, also when it is simple.
### course
#### Where?
- **A small server (VPS)** with Docker Compose: you control everything, for some euros per month. You learn the most.
- **A platform** (for example Render, Railway, Fly.io, or Hugging Face Spaces for demos): you give the repository, and it does the rest.
- **The model:** by API, or on a server with a GPU that you rent. A small web server cannot run a big model.

Look at the prices of today, and set a **maximum** in your account.
#### The parts in front
```text
browser → HTTPS (Caddy / Nginx) → your API → model
                                     ↓
                                 database
```
Caddy gets the certificate for HTTPS alone. This is a full file `Caddyfile`:
```text
my-app.example.com {
    reverse_proxy api:8000
}
```
#### Before you give the link to anybody
- a limit per user **and** a limit of money per day (a robot will find you)
- the keys are only on the server
- debug pages are off
- the page says who you are, and what happens with the data
- `/health` works, and something tests it each minute
#### After each deploy: a smoke test
**Example: is the site alive?**
```python
def smoke(get):
    checks = {"/health": "ok", "/": "<title>"}
    return [path for path, text in checks.items() if text not in get(path)]

site = {"/health": '{"status": "ok"}', "/": "<html>502 Bad Gateway</html>"}
print("broken:", smoke(site.get))
```
```output
broken: ['/']
```
**Explanation:**
- `checks` says which text must be on each page.
- `text not in get(path)` keeps the pages where the text is absent.
- `/health` is fine, but the first page shows an error. So the deploy is broken.
#### Two versions at the same time
Start the new container, wait until it is healthy, move the traffic, and then stop the old one. If the new one never becomes healthy, nobody sees it.
### solved
You share the link, and a robot sends 5 questions per second the full night (8 hours). One question costs 0.002 euro. What do you pay, without and with a limit of 3 euros per day?
```begin
per_second, hours, price, limit = 5, 8, 0.002, 3

# write your code here
```
### plan
1. **Questions:** 5 × 3,600 × 8 = 144,000.
2. **Without a limit:** 288 euros in one night.
3. **With a limit:** 3 euros. After 1,500 questions, the app says "Come back tomorrow".
4. **Also:** a limit for each IP address, so the robot does not take everything from the normal users.
### solution
```python
# 5 per second for 8 hours, the price, the limit
questions, price, limit = 5 * 3600 * 8, 0.002, 3
# 288 euros in one night
print("without a limit:", questions * price, "euros")
# 3 euros, and then the app says "come back tomorrow"
print("with a limit:", min(limit, questions * price), "euros, after", round(limit / price), "questions")
```
```output
without a limit: 288.0 euros
with a limit: 3 euros, after 1500 questions
```
### practice
1. `smoke(get, checks)`: `get(path)` returns `(status, text, seconds)` or raises an exception. `checks` is a list of `(path, status, part, max_seconds)`. Return the list of the problems, in the order of the checks, at most one for each: `PATH: no answer`, `PATH: status 500, not 200`, `PATH: text is missing`, `PATH: slow (3.2 s)` (tested in this order; exactly `max_seconds` is good).
2. `switch(start, healthy, move, stop, sleep, tries=5)`: put a new version online. `new = start()`. Then ask `healthy(new)` up to `tries` times, with `sleep(1)` **between** the questions. An exception counts as not healthy. Healthy → `move(new)`, then `stop("old")`, return `"new"`. Never healthy → `stop(new)`, return `"old"`. If `move` raises an exception → `stop(new)`, return `"old"`.
3. `DayBudget(limit, clock)`: `spend(euros)`: True and count it, if the sum of **today** stays at or under the limit, else False (and not counted). A new day starts each 86,400 seconds of the clock.
```starter
def smoke(get, checks):
    pass

def switch(start, healthy, move, stop, sleep, tries=5):
    pass

class DayBudget:
    def __init__(self, limit, clock):
        pass

    def spend(self, euros):
        pass


print(smoke(lambda path: (502, "Bad Gateway", 0.1), [("/health", 200, "ok", 1)]))
```
```tests
P = {"/a": (200, "all ok", 1.0), "/b": (500, "ok", 9), "/c": (200, "zzz", 9), "/d": (200, "ok", 3.24), "/e": OSError("x")}
def get(p):
    if isinstance(P[p], Exception): raise P[p]
    return P[p]
r = smoke(get, [(p, 200, "ok", 1) for p in P] + [("/b", 500, "ok", 9)]); assert r is not None, "smoke returns nothing yet."
assert list(r) == ["/b: status 500, not 200", "/c: text is missing", "/d: slow (3.2 s)", "/e: no answer"], f"You have {r}."
def go(h, mv=None, tries=5):
    L = []; it = iter(h)
    def healthy(x):
        L.append("?"); v = next(it)
        if v is None: raise OSError()
        return v
    def move(x):
        L.append(("move", x))
        if mv: raise mv
    return switch(lambda: L.append("start") or "v2", healthy, move, lambda x: L.append(("stop", x)), lambda s: L.append(s), tries), L
r, L = go([False, None, True]); assert r is not None, "switch returns nothing yet."
assert r == "new" and L == ["start", "?", 1, "?", 1, "?", ("move", "v2"), ("stop", "old")], f"The order should be: start, ask, wait, ask, wait, ask, move, stop the old one. You have {L}."
r, L = go([False] * 9, tries=3); assert r == "old" and L == ["start", "?", 1, "?", 1, "?", ("stop", "v2")], f"Never healthy: do not move, and stop the new one. No sleep after the last question. You have {L}."
r, L = go([True], OSError("proxy")); assert r == "old" and L[-1] == ("stop", "v2") and ("stop", "old") not in L, f"If move fails, the old one must stay alive. You have {L}."
t = [86400 * 3 + 10]; B = DayBudget(3, lambda: t[0]); r = B.spend(2); assert r is not None, "spend returns nothing yet."
assert [r, B.spend(2), B.spend(1), B.spend(.01)] == [True, False, True, False], "2 is good, 2 more is too much (and not counted), 1 fits exactly, and then nothing more."
t[0] = 86400 * 4 - 1; assert B.spend(1) is False, "It is still the same day."
t[0] = 86400 * 4; assert B.spend(3) is True, "A new day has a new budget."
B = DayBudget(.3, lambda: 0); assert [B.spend(.1) for _ in range(4)] == [True, True, True, False], "0.1 + 0.1 + 0.1 is a little more than 0.3 for the computer. Accept a very small difference."
```
### hints
- One `if / elif` chain for each check gives at most one problem.
- `for i in range(tries): if i: sleep(1)` puts the pause only between the questions.
- `day = clock() // 86400`. If it is another day than the saved one, the sum is 0 again.
### quiz
? What do you need before you give the link to anybody?
+ a limit of money per day
- a perfect design
- 1,000 users
@ Before you give the link to anybody
> A robot will find you.
? What is a smoke test?
+ a fast check after a deploy that the main pages work
- a test of all the questions
- a test of the GPU
@ After each deploy: a smoke test
> It tells you at once that something is broken.
? The new container never becomes healthy. What do the users see?
+ the old version
- an error
- an empty page
@ Two versions at the same time
> The old one stops only after the new one works.
### summary
People open a link, and not a repository with 12 commands. Put it online early.
#### What to remember
- First a limit of money per day, and a rate limit.
- After each deploy, a smoke test checks the main pages.
- The old version stops only when the new one works.

## Write a clear README and record a short demo
### level
important
### overview
A recruiter looks at your project for about one minute. In this minute, they must understand: what is it, does it work, and what did **you** do?

The README and the demo are a part of the project, and not decoration.
### course
#### The README, from top to bottom
1. **One sentence:** what it does, and for whom.
2. **The link** and a picture (or a short GIF).
3. **How good is it?** A small table with your numbers: questions, recall@5, right answers, seconds, cost.
4. **How it works:** one simple drawing and 5 lines.
5. **Start it:** 3 commands, tested on a clean computer.
6. **Decisions:** "I tried X and Y. Y was better by 9 points, so…"
7. **Limits:** what it cannot do. Honest and short.

**Example: the start of a good README**
```python
readme = """# School Rules Helper
Students find the right rule of the school in seconds, with the page.

**Try it:** https://rules.example.com

| 50 questions | version 1 | now |
|---|---|---|
| recall@5 | 0.71 | 0.90 |
| right answers | 0.64 | 0.86 |
"""
print(readme)
```
```output
# School Rules Helper
Students find the right rule of the school in seconds, with the page.

**Try it:** https://rules.example.com

| 50 questions | version 1 | now |
|---|---|---|
| recall@5 | 0.71 | 0.90 |
| right answers | 0.64 | 0.86 |
```
**Explanation:**
- The first line is the name, and the second one says who it helps and how.
- Then comes the link, because people want to try it.
- The table compares the first version with the new one. Numbers say more than words.
(The numbers are an example. Yours must be real!) Number 3 and number 6 make the difference: 1,000 people have "a chat with documents", but only few **measured** it.
#### The demo: 60 to 90 seconds
1. **0–10 s:** the problem, with a real example.
2. **10–50 s:** the product. One question, the answer, a click on the source.
3. **50–70 s:** something difficult: a question without an answer, and it says "I do not know".
4. **70–90 s:** the numbers, and the link.

Do not show the code, the installation or your logo. Speak simply, and prepare the page before you record. Large text!
#### Prepare the questions of an interview
- Why this size of chunks? What did you try?
- What happens if the model is down?
- What does one question cost?
- What was the most difficult error?
- What would you do with 10,000 users?

You have done all of this in the eight steps. Say what you **measured**, and also what did not work.
### solved
Make this sentence better: "This project is a powerful AI-based application using RAG, FastAPI, React, pgvector and Docker to revolutionize document search."
```begin
sentence = ""          # write the better sentence
print(sentence)
```
### plan
1. **Who?** Nobody is named. → "students of my school".
2. **What can they do?** → "find the right rule, with the page".
3. **"powerful", "revolutionize":** empty words. Remove them.
4. **The list of tools:** later, in "How it works".
5. **Proof:** "86% right on 50 real questions".
### solution
```python
# who uses it, what they get, and a number. No list of tools
print("Students of my school find the right rule in seconds, with the page. 86% right on 50 real questions.")
```
```output
Students of my school find the right rule in seconds, with the page. 86% right on 50 real questions.
```
### practice
1. `check_readme(text)`: return the sorted list of the problems:
   - `no title`: the first line that is not empty does not start with `# `
   - `long start`: the first paragraph after the title (until an empty line) is absent, or has more than 30 words
   - `no link`: no `https://` address (addresses with `localhost` or `127.0.0.1` do not count)
   - `no numbers`: no table (a line that starts with `|`) that contains a digit
   - `no start`: no block of code (```` ``` ````)
   - `no limits`: no title (a line with one or more `#`) that contains the word `limit` or `limits`. Titles inside a block of code do not count.
   - `empty words: a, b`: words of `EMPTY` in the text, sorted, without looking at capitals (complete words)
2. `check_demo(parts)`: `parts` is a list of `(kind, seconds)`, with the kinds `problem`, `product`, `limit`, `numbers`, or others. Return the sorted list of: `too long` (over 90 s), `too short` (under 45 s), `late` (the first `product` starts after 15 s or never), `no limit` / `no numbers` (absent), `mostly other` (the product has less than 40% of the time).
```starter
import re

EMPTY = {"powerful", "revolutionary", "revolutionize", "seamless", "cutting-edge", "amazing", "simply"}

def check_readme(text):
    pass

def check_demo(parts):
    pass


print(check_readme("My project\n\nA powerful app. See http://localhost:3000"))
print(check_demo([("logo", 20), ("product", 30)]))
```
```tests
B = "```"; G = f"\n# Rules Helper\n\nStudents find the right rule in seconds,\nwith the page.\n\nTry it: https://rules.example.com\n\n| n | now |\n|---|---|\n| recall | 0.9 |\n\n## Start\n{B}\nmake up\n{B}\n\n### Known limits\nOnly English.\n"
r = check_readme(G); assert r is not None, "check_readme returns nothing yet."
assert list(r) == [], f"This README is good. You have {r}."
r = check_readme("My project\n\nA Powerful app, amazing! See http://localhost:3000 or https://localhost/x"); assert list(r) == ["empty words: amazing, powerful", "long start", "no limits", "no link", "no numbers", "no start", "no title"], f"Without a title, there is no first paragraph after it. You have {r}."
assert list(check_readme(G.replace("Students find", "word " * 25 + "Students find"))) == ["long start"], "The first paragraph has more than 30 words."
assert list(check_readme(G.replace("0.9", "good"))) == ["no numbers"] and list(check_readme(G.replace("### Known limits", "Limits are important:"))) == ["no limits"], "A table without digits is not enough, and the word must be in a title."
assert list(check_readme(G.replace("### Known limits", "x").replace("make up", "# limits\nmake up"))) == ["no limits"], "A comment in a block of code is not a title."
assert list(check_readme(G.replace("### Known limits", "### Unlimited"))) == ["no limits"] and list(check_readme(G + "The powerfully simple way")) == [], "Compare complete words."
assert list(check_readme(G + "a cutting-edge idea")) == ["empty words: cutting-edge"], "A word can contain a '-'."
D = [("problem", 10), ("product", 40), ("limit", 20), ("numbers", 20)]; r = check_demo(D); assert r is not None, "check_demo returns nothing yet."
assert list(r) == [], f"90 seconds, product after 10 seconds with 44% of the time: good. You have {r}."
assert list(check_demo([("logo", 20), ("product", 22)])) == ["late", "no limit", "no numbers", "too short"], f"You have {check_demo([('logo', 20), ('product', 22)])}."
assert list(check_demo([("problem", 15), ("product", 20), ("code", 40), ("product", 15), ("limit", 5), ("numbers", 5)])) == ["mostly other", "too long"], "100 seconds, and the product has 35 of them. It starts at 15 s: still good."
assert "late" in check_demo([]) and "too short" in check_demo([]), "An empty demo must not divide by zero."
```
### hints
- First remove the blocks of code: `re.sub(r"```.*?(```|\Z)", "", text, flags=re.S)`. Search the titles in the rest.
- `set(re.findall(r"[a-z]+(?:-[a-z]+)*", text.lower())) & EMPTY`.
- Go through `parts` with a counter `now` to find when the first `product` starts.
### quiz
? Which part makes your project different from 1,000 others?
+ your measured numbers and your decisions
- a long list of tools
- a big logo
@ The README, from top to bottom
> Only few people measured their project.
? What do you not show in the demo?
+ the installation
- the problem
- a question without an answer
@ The demo: 60 to 90 seconds
> 60 to 90 seconds are only for the problem, the product and the numbers.
? They ask: "What happens if the model is down?" What is a good preparation?
+ know what your code does in this case
- say that it never happens
- change the subject
@ Prepare the questions of an interview
> Say what you measured, and also what did not work.
### summary
In one minute, a person must understand what it is, that it works, and what you did.
#### What to remember
- Start with one sentence, the link and a picture.
- Your measured numbers and your decisions make you different.
- Demo: 60 to 90 seconds, with the problem, the product and the numbers. Not the installation.
