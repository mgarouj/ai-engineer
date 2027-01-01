# Your own AI product :: Serving AI

## Choosing a model: quality, speed, cost
### level
important
### overview
There are hundreds of models. The biggest one is not always the right one: it is slower and more expensive.

Choose with **your** tasks: the cheapest and fastest model that is good enough.
### course
#### Four questions
1. **Quality:** how many of *my* test cases does it solve? (Not only a public ranking.)
2. **Speed:** time to the first token, and tokens per second.
3. **Cost:** euros per question, and not only per token.
4. **Conditions:** license, private data, languages (Arabic? Darija?), size of the context.
#### By API, or on your own machine?
| | API of a company | Open model on your GPU |
|---|---|---|
| Start | minutes | days |
| Price | for each token | for the machine, also at night |
| Data | leaves your server | stays with you |
| Biggest models | yes | difficult |
| Good for | few or changing requests | many regular requests, private data |

#### Which ones are never useful?
A model is **dominated** if another one is at least as good in everything, and better in something. Remove those first:

**Example: remove the bad models**
```python
models = {
    "small": (0.71, 0.4, 0.2),
    "medium": (0.86, 0.9, 1.1),
    "old": (0.80, 1.5, 2.0),
    "large": (0.92, 2.6, 9.0),
}

def dominates(a, b):
    good = a[0] >= b[0] and a[1] <= b[1] and a[2] <= b[2]
    return good and a != b

for name, m in models.items():
    winner = [n for n, o in models.items() if dominates(o, m)]
    print(f"{name:7} {m}", f"<- worse than {winner[0]}" if winner else "")
```
```output
small   (0.71, 0.4, 0.2)
medium  (0.86, 0.9, 1.1)
old     (0.8, 1.5, 2.0) <- worse than medium
large   (0.92, 2.6, 9.0)
```
**Explanation:**
- Each model has three numbers: quality, seconds and price. More quality is better. Less time and less price is better.
- `a != b` is there so that a model does not beat itself.
- medium beats old in everything: 0.86 > 0.80, 0.9 < 1.5 and 1.1 < 2.0. So we can forget old.
Between the others, there is no "best" one. It depends on your limits.
#### Two models together
Send easy questions to the small one, and difficult ones to the large one. Or: the small one tries first, and if a check fails, the large one repeats. This is a **cascade**.
### solved
The small model costs 0.2 and is accepted by the check in 75% of the cases. Else the large one (9.0) answers too. What is the average cost for 1,000 questions, against only the large one?
```begin
small, large, accepted = 0.2, 9.0, 0.75

# write your code here
```
### plan
1. **Everybody pays the small one:** 0.2.
2. **25% pay the large one too:** 0.25 × 9.0 = 2.25.
3. **Sum:** 2.45, against 9.0. It is 3.7 times cheaper.
4. **Condition:** the check must be good. If it accepts bad answers, you save money and lose users.
### solution
```python
# the two costs, and how often the small model is enough
small, large, accepted = 0.2, 9.0, 0.75
# the small one always answers, the large one only in 25% of the cases
cascade = small + (1 - accepted) * large
# 2.45 against 9.0
print(round(cascade, 2), f"-> {large / cascade:.1f} times cheaper than only the large one")
```
```output
2.45 -> 3.7 times cheaper than only the large one
```
### practice
`models` is a dict name → `{"quality", "seconds", "cost"}`.

1. `useful(models)`: the sorted names of the models that are **not** dominated. Two models with exactly the same numbers do not dominate each other.
2. `choose(models, min_quality, max_seconds)`: the cheapest model that respects both limits (equal is good). If two have the same cost: the better quality, then the name. If none: `None`.
3. `cascade(models, first, second, accepted)`: a dict with the average `cost` and `seconds` if `first` always answers, and `second` answers too when the check does not accept (`accepted` = part of the accepted answers).
```starter
def useful(models):
    pass

def choose(models, min_quality, max_seconds):
    pass

def cascade(models, first, second, accepted):
    pass


models = {
    "small": {"quality": 0.71, "seconds": 0.4, "cost": 0.2},
    "medium": {"quality": 0.86, "seconds": 0.9, "cost": 1.1},
    "old": {"quality": 0.80, "seconds": 1.5, "cost": 2.0},
}
print(useful(models), choose(models, 0.8, 2))
```
```tests
import math
def m(q, s, c): return {"quality": q, "seconds": s, "cost": c}
M = {"small": m(.71, .4, .2), "medium": m(.86, .9, 1.1), "old": m(.8, 1.5, 2.0), "large": m(.92, 2.6, 9.0), "twin": m(.86, .9, 1.1), "slow": m(.92, 2.7, 9.0)}
r = useful(M); assert r is not None, "useful returns nothing yet."
assert list(r) == ["large", "medium", "small", "twin"], f"old is worse than medium, slow is worse than large (only in time), and medium and twin are equal, so both stay. You have {r}."
c = choose(M, .8, 2); assert c is not None, "choose returns nothing for a quality of 0.8 and 2 seconds."
assert c == "medium" and choose(M, .92, 2.6) == "large" and choose(M, .5, 1) == "small", f"The limits are included, and medium comes before twin by name. You have {c}."
assert choose(M, .99, 9) is None and choose({}, 0, 9) is None, "If no model respects the limits, return None."
assert choose({"a": m(.8, 1, 1), "b": m(.9, 1, 1)}, .5, 2) == "b", "With the same cost, take the better quality."
k = cascade(M, "small", "large", .75); assert k is not None, "cascade returns nothing yet."
assert math.isclose(k["cost"], 2.45) and math.isclose(k["seconds"], 1.05), f"Cost: 0.2 + 0.25 × 9 = 2.45. Seconds: 0.4 + 0.25 × 2.6 = 1.05. You have {k}."
assert math.isclose(cascade(M, "small", "large", 1)["cost"], .2), "If everything is accepted, only the first model is paid."
```
### hints
- `any(dominates(other, mine) for other in models.values())`. A model does not dominate itself, because nothing is strictly better.
- `min(good, key=lambda n: (cost, -quality, n), default=None)`.
- `first + (1 - accepted) * second`, for the cost and for the time.
### quiz
? How do you choose a model?
+ test it on your own tasks
- take the first one of a public ranking
- take the biggest one
@ Four questions
> The cheapest and fastest model that is good enough is the right one.
? When is a model dominated?
+ another one is as good in everything, and better in something
- it is small
- it is not the most expensive
@ Which ones are never useful?
> Remove such a model first.
? What is a cascade?
+ the small model tries first, and the large one repeats if a check fails
- two models write the same answer together
- the model is trained two times
@ Two models together
> So you pay the large one only when you need it.
### summary
The right model is the cheapest and fastest one that is good enough for your tasks.
#### What to remember
- Test on your own tasks, and not only with public lists.
- Remove each model that is worse than another one in everything.
- Cascade: the small model tries first, and the large one helps only if a check fails.

## FastAPI
### level
important
### overview
Your Python code must be a service that your React app can call. **FastAPI** makes a web API from normal Python functions with types.

If you know NestJS, you will see the same ideas: routes, validation, dependencies.
### course
#### A route
**Example 1: a route that checks its data**
```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()

class Question(BaseModel):
    text: str = Field(min_length=1, max_length=500)

class Answer(BaseModel):
    text: str
    words: int

@app.post("/ask")
def ask(question: Question) -> Answer:
    return Answer(text=question.text.upper(), words=len(question.text.split()))

client = TestClient(app)
good = client.post("/ask", json={"text": "hello world"})
print(good.status_code, good.json())
bad = client.post("/ask", json={"text": ""})
print(bad.status_code, bad.json()["detail"][0]["msg"])
```
```output
200 {'text': 'HELLO WORLD', 'words': 2}
422 String should have at least 1 character
```
**Explanation:**
- `@app.post("/ask")` says: this function answers a POST request on `/ask`.
- `Question` describes the body. FastAPI reads the JSON and checks it.
- The first request is good: 200, with the answer as JSON.
- The second one has an empty text: 422, with the reason.
A wrong body gets the code **422** automatically: your function is not even called. `TestClient` calls the app directly, without a real server.
#### Compare with NestJS
| NestJS | FastAPI |
|---|---|
| `@Post("ask")` in a controller | `@app.post("/ask")` on a function |
| DTO + class-validator | Pydantic model |
| provider / injection | `Depends(...)` |
| Swagger module | `/docs`, already there |

#### Give the model as a dependency
Do not load the model inside the route: it takes seconds. Load it one time at the start. And with `Depends`, a test can replace it:

**Example 2: give the model to the route**
```python
from fastapi import Depends, FastAPI, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()

def get_model():
    raise RuntimeError("no real model in this page")

@app.get("/ask")
def ask(q: str, model=Depends(get_model)):
    try:
        return {"answer": model(q)}
    except TimeoutError:
        raise HTTPException(503, "The model does not answer. Try again in a minute.")

app.dependency_overrides[get_model] = lambda: (lambda q: "answer to " + q)
print(TestClient(app).get("/ask", params={"q": "hi"}).json())
```
```output
{'answer': 'answer to hi'}
```
**Explanation:**
- `Depends(get_model)` says: call `get_model` and give me its result.
- `dependency_overrides` replaces it with a small function, so we can test without a real model.
- `params={"q": "hi"}` puts `?q=hi` in the address.
- If the model is too slow, the user gets a 503 with a clear message.
#### `def` or `async def`?
A call to a model takes seconds. With `async def`, use only libraries with `await` (like `httpx.AsyncClient`). If you call something slow **without** `await` inside `async def`, the full server waits! In a normal `def`, FastAPI uses another thread, so it is safe.
#### Start it
```text
pip install "fastapi[standard]"
fastapi dev main.py          # for you, restarts after each change
fastapi run main.py          # for real use
```
### solved
Which status code?
```text
1. the text is absent in the body      2. the key of the user is wrong      3. the document 99 does not exist
4. the user asked 100 times in a minute      5. the server of the model does not answer
```
```begin
# Write the number of the status:
status = {
    "the text is absent": 0,
    "wrong key": 0,
    "no document 99": 0,
    "too many requests": 0,
    "the model does not answer": 0,
}
print(status)
```
### plan
1. **4xx = the error of the client,** 5xx = the error of the server.
2. **1:** 422, automatically. **2:** 401. **3:** 404. **4:** 429.
3. **5:** the client did nothing wrong, so 503 (or 504 for a timeout).
4. **Why is it important?** The client tries again after 429 and 503, but not after 422.
### solution
```python
# the case, and its status
for case, status in {"absent text": 422, "wrong key": 401, "no document 99": 404, "too many requests": 429, "model is down": 503}.items():
    # 400 to 499: the client must change something. 500 and more: the server has the
    # problem
    print(f"{status} {case:20} {'client' if status < 500 else 'server'}")
```
```output
422 absent text          client
401 wrong key            client
404 no document 99       client
429 too many requests    client
503 model is down        server
```
### practice
Complete the app. Do not change the name of `get_model`.

- `GET /health` → `{"status": "ok"}`.
- `POST /ask` with the body `{"question": text, "max_words": number}`. `question`: 3 to 300 characters after the spaces at the ends are removed. `max_words`: 1 to 200, and 50 if it is absent.
  - The model is `model(question)`, and gives a text. Return `{"answer": …, "cut": true/false}`: at most `max_words` words (joined with one space), and `cut` says if words were removed. If nothing is cut, the text stays exactly the same.
  - `TimeoutError` of the model → 503. `ValueError` → 400 with its message as `detail`.
- `GET /answers/{number}`: the answers of this app are saved with the numbers 1, 2, 3… Return `{"question", "answer"}`, or 404. Errors are not saved.
```starter
from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()

def get_model():
    return lambda question: "I am only an example. " * 3


# write your routes here
```
```tests
from fastapi.testclient import TestClient
assert "get_model" in globals() and "app" in globals(), "Keep the names app and get_model."
def boom(e):
    def f(q): raise e
    return f
c = TestClient(app)
def use(f): app.dependency_overrides[get_model] = lambda: f
r = c.get("/health"); assert r.status_code == 200, f"GET /health does not work yet: the code is {r.status_code}."
assert r.json() == {"status": "ok"}, f"You have {r.json()}."
got = []; use(lambda q: got.append(q) or "one  two three"); r = c.post("/ask", json={"question": "  hello  "}); assert r.status_code == 200, f"POST /ask gives the code {r.status_code}: {r.text[:200]}. Use Depends(get_model)."
assert r.json() == {"answer": "one  two three", "cut": False}, f"Nothing is cut, so the text does not change. You have {r.json()}."
assert got == ["hello"], f"Give the question without the spaces at the ends. The model received {got}."
r = c.post("/ask", json={"question": "hello", "max_words": 2}); assert r.json() == {"answer": "one two", "cut": True}, f"With max_words = 2: 'one two', and cut is true. You have {r.json()}."
assert c.post("/ask", json={"question": "hello", "max_words": 3}).json()["cut"] is False, "Exactly 3 words fit in max_words = 3."
n = len(got)
for b in ({}, {"question": "a"}, {"question": "  a      "}, {"question": "x" * 301}, {"question": "hello", "max_words": 0}, {"question": "hello", "max_words": 201}, {"question": "hello", "max_words": "many"}): assert c.post("/ask", json=b).status_code == 422, f"The body {str(b)[:60]} should give 422."
assert len(got) == n, "The model must not be called for a wrong body."
use(lambda q: " ".join(["w"] * 60)); assert len(c.post("/ask", json={"question": "hello"}).json()["answer"].split()) == 50, "Without max_words, the limit is 50."
use(boom(TimeoutError())); assert c.post("/ask", json={"question": "hello"}).status_code == 503, "A TimeoutError of the model should give 503."
use(boom(ValueError("bad words"))); r = c.post("/ask", json={"question": "hello"}); assert r.status_code == 400 and r.json()["detail"] == "bad words", f"A ValueError should give 400 with its message. You have {r.status_code}."
r = c.get("/answers/2"); assert r.status_code == 200 and r.json() == {"question": "hello", "answer": "one two"}, f"Answer 2 is 'one two'. You have {r.status_code} {r.text[:100]}."
assert c.get("/answers/5").status_code == 404 and c.get("/answers/0").status_code == 404 and c.get("/answers/-1").status_code == 404 and c.get("/answers/4").status_code == 200, "Only 4 answers were good. 0, -1 and 5 should give 404."
assert c.get("/answers/abc").status_code == 422, "The number has the type int, so 'abc' gives 422."
```
### hints
- `Field(min_length=3, max_length=300)` counts the spaces too. With `Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=300)]` from pydantic, they are removed first.
- `answers = []` outside of the functions, and `if not 1 <= number <= len(answers): raise HTTPException(404)`.
- Return simple dicts: FastAPI makes the JSON.
### real
**In this page:** the real FastAPI, but without a network. `TestClient` calls your app directly.

1. `pip install "fastapi[standard]"`
2. Put your app in `main.py`, and write `fastapi dev main.py`.
3. Open `http://127.0.0.1:8000/docs`. FastAPI made this page from your types. Send a good request there, and then a wrong one to see the code 422.
4. In a second terminal, call it like a real client: `curl http://127.0.0.1:8000/health`
### quiz
? The body of a request is wrong. What does FastAPI do?
+ it answers 422, and does not call your function
- it calls your function with `None`
- it stops the server
@ A route
> The check comes from the types of your Pydantic model.
? Why do you give the model with `Depends`?
+ a test can replace it
- the model answers better
- it loads the model for each request
@ Give the model as a dependency
> And you load the real one only one time, at the start.
? You call something slow without `await` inside `async def`. What happens?
+ the full server waits
- only this user waits
- nothing
@ `def` or `async def`?
> In a normal `def`, FastAPI uses another thread.
### summary
FastAPI makes a web API from Python functions with types. The types check the requests for you.
#### What to remember
- A wrong body gives 422, and your function is not called.
- `Depends` gives the model to the function, so a test can replace it. Load the model one time.
- In `async def`, never do something slow without `await`. Else the full server waits.

## Streaming responses
### level
important
### overview
A long answer takes 10 seconds. If the user sees nothing during this time, they leave.

With **streaming**, you send each piece as soon as it exists. The text appears word by word, like in ChatGPT.
### course
#### A generator
In Python, `yield` gives one piece and continues later. This is exactly what we need:

**Example: send the answer piece by piece**
```python
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from fastapi.testclient import TestClient

app = FastAPI()

def words():
    for w in ("The ", "price ", "is ", "5 ", "euros."):
        yield w

@app.get("/ask")
def ask():
    return StreamingResponse(words(), media_type="text/plain")

print(TestClient(app).get("/ask").text)
```
```output
The price is 5 euros.
```
**Explanation:**
- `yield` gives one word, and then the function continues.
- `StreamingResponse` sends each word when it is ready.
- The test reads everything at the end, so we see the full sentence. A browser would see word after word.
#### Server-sent events (SSE)
Plain text cannot say "this is the end" or "there was an error". **SSE** is a simple format for messages. Each message has lines `data: …` and ends with an **empty line**:
```text
data: {"text": "The "}

data: {"text": "price "}

event: done
data: {"tokens": 5}

```
Put JSON in `data`, because a new line inside the text would break the format.
#### In React
```text
const response = await fetch("/ask", { method: "POST", body: JSON.stringify({ question }) });
const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
let rest = "";
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  rest += value;
  const parts = rest.split("\n\n");
  rest = parts.pop();                    // maybe not complete: wait for more
  for (const part of parts) show(part);
}
```
The network cuts the text at **any** place, also in the middle of a message. So keep the rest for the next time.
#### What becomes more difficult
- **Errors in the middle:** the code 200 is already sent. So send an event `error`.
- **The user leaves:** stop the model, or you pay for tokens that nobody reads.
- **Checks of the full answer** (forbidden words, citations) come too late. Check sentence by sentence, or do not stream this kind of answer.
- **Nginx** can collect everything before it sends. Turn it off with the header `X-Accel-Buffering: no`.
### solved
The first token comes after 0.6 s, and then 40 tokens per second. The answer has 300 tokens. When does the user see something, with and without streaming? And the total time?
```begin
first, speed, tokens = 0.6, 40, 300

# write your code here
```
### plan
1. **Total:** 0.6 + 300 / 40 = 8.1 s, the same in both cases.
2. **Without streaming:** the user sees nothing for 8.1 s.
3. **With streaming:** the first word after 0.6 s. A person reads about 4 to 5 words per second, so the text is always faster than the reader.
### solution
```python
# first token, tokens per second, length of the answer
first, speed, tokens = 0.6, 40, 300
# the wait, then 300 tokens at 40 per second
total = first + tokens / speed
# the user waits 8.1 seconds without a word
print("without streaming: first word after", total, "s")
# the same total time, but the user reads after 0.6 seconds
print("with streaming:    first word after", first, "s, everything after", total, "s")
```
```output
without streaming: first word after 8.1 s
with streaming:    first word after 0.6 s, everything after 8.1 s
```
### practice
1. `to_sse(tokens)`: a **generator**. For each text of `tokens`: `data: {"text": …}` + empty line, with `json.dumps`. At the end: `event: done` and `data: {"tokens": N}`. If the iteration raises an exception: `event: error` and `data: {"message": "…"}` with the text of the exception, and then stop (no `done`). Give each piece directly, and do not collect.
2. Class `Reader`: `feed(piece)` gets a piece of text, cut at any place. It returns the list of the messages that are now **complete**, as `(event, data)`: `event` is `message` if there is no line `event:`, and `data` is read from JSON. Ignore messages without `data` and lines that start with `:` (comments).
```starter
import json

def to_sse(tokens):
    pass

class Reader:
    def feed(self, piece):
        pass


stream = to_sse(["The ", "price\n"])
if stream:
    reader = Reader()
    for piece in stream:
        print(repr(piece), reader.feed(piece))
```
```tests
import json
g = to_sse(["The ", "a\nb", "é"]); assert g is not None, "to_sse returns nothing yet."
assert not isinstance(g, (list, str)), "to_sse should be a generator: use yield."
t = "".join(g); assert t.split("\n\n")[-1] == "" and [json.loads(x.split("data: ", 1)[1]) for x in t.split("\n\n")[:-1]] == [{"text": "The "}, {"text": "a\nb"}, {"text": "é"}, {"tokens": 3}], f"You have {t!r}."
assert t.startswith('data: {"text": "The "}\n\n') and "event: done\ndata: " in t, f"You have {t!r}."
seen = []
def slow():
    for w in "abc": seen.append(w); yield w
g = to_sse(slow()); next(g); assert seen == ["a"], f"Send each piece directly. After the first piece, {len(seen)} tokens were already read."
def bad(): yield "x"; raise OSError("no GPU")
t = "".join(to_sse(bad())); assert 'event: error\ndata: {"message": "no GPU"}\n\n' in t and "done" not in t and t.startswith('data: {"text": "x"}'), f"After an error: an event error, and no done. You have {t!r}."
r = Reader(); assert r.feed('data: {"text": "a') is not None, "feed returns nothing yet."
r = Reader(); F = [r.feed(p) for p in ('data: {"text": "a', '"}\n', '\ndata: {"text": "b"}\n\nevent: do', 'ne\ndata: {"tokens": 2}\n\n')]
assert [[tuple(x) for x in f] for f in F] == [[], [], [("message", {"text": "a"}), ("message", {"text": "b"})][:2], [("done", {"tokens": 2})]], f"A message is complete only after the empty line. You have {F}."
r = Reader(); full = "".join(to_sse(["x\ny", "", "z"])); A = [m for ch in full for m in r.feed(ch)]; assert [x[0] for x in A] == ["message"] * 3 + ["done"] and A[0][1] == {"text": "x\ny"}, f"Your reader should work character by character too. You have {A}."
r = Reader(); assert r.feed(": hello\n\nevent: ping\n\n") == [] and [tuple(x) for x in r.feed(': c\ndata: {"text": "k"}\n\n')] == [("message", {"text": "k"})], "Ignore comments, and messages without data."
```
### hints
- A small function `message(data, event=None)` builds the text of one message.
- `self.rest += piece`, then `*full, self.rest = self.rest.split("\n\n")`.
- For the error: `try: for t in tokens: yield …` `except Exception as e: yield …; return`.
### quiz
? What does `yield` do?
+ it gives one piece, and continues later
- it ends the function
- it sends an email
@ A generator
> This is exactly what a stream needs.
? How does one SSE message end?
+ with an empty line
- with a point
- with the word END
@ Server-sent events (SSE)
> Each message has lines that start with `data:`.
? Your React code receives half of a message. What do you do?
+ keep the rest for the next time
- throw it away
- ask the question again
@ In React
> The network cuts the text at any place.
### summary
Send each piece of the answer as soon as it exists. The total time is the same, but the user sees something at once.
#### What to remember
- `yield` gives one piece, and continues later.
- SSE: lines that start with `data:`, and an empty line at the end of each message.
- The network cuts anywhere. The client must keep the half message for the next time.

## Background jobs and queues
### level
important
### overview
"Analyze this book of 400 pages" takes 5 minutes. No browser waits so long, and if the connection breaks, everything is lost.

So the server answers at once: "I have it, your number is 17". A **worker** does the job in the background, and the client asks for the state later.
### course
#### The way
```text
POST /jobs           -> 202 {"id": 17}
GET  /jobs/17        -> {"state": "working", "progress": 0.4}
GET  /jobs/17        -> {"state": "done", "result": "..."}
```
Between the API and the worker, there is a **queue**: a list where the first in is the first out.

**Example: two workers and one queue**
```python
import asyncio

async def worker(queue, results):
    while True:
        number, text = await queue.get()
        await asyncio.sleep(0.01)
        results[number] = len(text.split())
        queue.task_done()

async def main():
    queue, results = asyncio.Queue(), {}
    workers = [asyncio.create_task(worker(queue, results)) for _ in range(2)]
    for i, text in enumerate(["one two", "a b c", "hello"], 1):
        queue.put_nowait((i, text))
    await queue.join()
    for w in workers:
        w.cancel()
    print(results)

asyncio.run(main())
```
```output
{1: 2, 2: 3, 3: 1}
```
**Explanation:**
- `put_nowait` puts the work in the queue, and `await queue.get()` takes the next one.
- Two workers take work at the same time. `task_done` says: this one is finished.
- `queue.join()` waits for all of them, and then `cancel` stops the workers.
- The results have the number of words of each text: 2, 3 and 1.
#### In real products
A queue in the memory of the program is lost at each restart. So use Redis, PostgreSQL or RabbitMQ, with a library: Celery, RQ, Dramatiq, Arq. (In NestJS you maybe used BullMQ: the same idea.) FastAPI also has `BackgroundTasks`, good for very small things like sending one email.
#### What can go wrong
- **The worker dies in the middle.** After some time without news, give the job to another worker. So a job can run **two times**: make it safe (see "idempotency" in Retries).
- **A job always fails.** After 3 tries, put it on a list of bad jobs, for a person. Else it blocks the queue for ever.
- **The queue grows and grows.** Say "too busy" (503) in place of accepting 10,000 jobs.
### solved
One job takes 20 seconds. There are 12 new jobs per minute. How many workers do you need? And what happens with 3?
```begin
seconds, per_minute = 20, 12

# write your code here
```
### plan
1. **One worker:** 60 / 20 = 3 jobs per minute.
2. **Needed:** 12 / 3 = 4 workers, and they are busy 100% of the time.
3. **With 3:** 9 are done per minute, and 12 come. The queue grows by 3 each minute: after 1 hour, 180 jobs wait.
4. **In practice, take 5 or 6:** jobs do not arrive regularly.
### solution
```python
# the time of one job, and the new jobs
seconds, per_minute = 20, 12
# three choices
for workers in (3, 4, 6):
    # jobs that the workers finish in one minute
    done = workers * 60 / seconds
    # 4 workers are busy 100%, so take a little more. With 3, the queue grows for ever
    print(workers, "workers:", f"busy {min(1, per_minute / done):.0%}", f"queue after 1 hour: {max(0, per_minute - done) * 60:.0f}")
```
```output
3 workers: busy 100% queue after 1 hour: 180
4 workers: busy 100% queue after 1 hour: 0
6 workers: busy 67% queue after 1 hour: 0
```
### practice
Write the class `Jobs(clock, tries=3, timeout=60, max_waiting=100)`.

- `add(data)`: return the number of the job (1, 2, …). If `max_waiting` jobs are already waiting, raise an `OverflowError`.
- `take()`: a worker takes the oldest waiting job: return `(number, data)`, or `None`. The state becomes `working`. **First**, each job that works since more than `timeout` seconds is treated like a failure with the error `timeout`.
- `done(number, result)` and `failed(number, error)`: only for a job that is `working`, else nothing happens (an old worker can be late).
- After a failure: if the job was taken less than `tries` times, it waits again, at the **end** of the queue. Else its state is `failed`.
- `state(number)`: a dict `{"state": "waiting" / "working" / "done" / "failed", "result", "error", "tries"}`. `result` and `error` are `None` if there is none; `error` is the last error, and `None` when the job is done. Unknown number: `KeyError`.
```starter
from collections import deque

class Jobs:
    def __init__(self, clock, tries=3, timeout=60, max_waiting=100):
        pass

    def add(self, data):
        pass

    def take(self):
        pass

    def done(self, number, result):
        pass

    def failed(self, number, error):
        pass

    def state(self, number):
        pass


jobs = Jobs(clock=lambda: 0)
jobs.add("book.pdf")
print(jobs.take(), jobs.state(1))
```
```tests
t = [0]; J = Jobs(lambda: t[0], 2, 60, 3); r = J.add("a"); assert r is not None, "add returns nothing yet."
assert [r, J.add("b"), J.add("c")] == [1, 2, 3] and J.state(1) == {"state": "waiting", "result": None, "error": None, "tries": 0}, f"You have {J.state(1)}."
try: J.add("d"); ok = False
except OverflowError: ok = True
assert ok, "3 jobs are waiting and max_waiting is 3: raise an OverflowError."
assert tuple(J.take()) == (1, "a") and J.state(1)["state"] == "working" and J.state(1)["tries"] == 1, "The oldest job is first."
assert J.add("d") == 4, "One job works now, so there is a place again. The refused job must not use a number."
J.done(1, None); assert J.state(1) == {"state": "done", "result": None, "error": None, "tries": 1}, f"You have {J.state(1)}."
J.take(); J.failed(2, "net"); assert J.state(2) == {"state": "waiting", "result": None, "error": "net", "tries": 1}, f"After the first failure, the job waits again. You have {J.state(2)}."
assert [J.take()[0] for _ in range(3)] == [3, 4, 2], "A failed job goes to the END of the queue."
J.failed(2, "net2"); assert J.state(2)["state"] == "failed" and J.state(2)["error"] == "net2" and J.take() is None, "After 2 tries, the state is failed, and nobody takes it again."
J.done(2, "late"); assert J.state(2)["state"] == "failed", "A late result must not change a job that is not working."
t[0] = 60; assert J.take() is None and J.state(3)["state"] == "working", "Exactly 60 seconds is not too long."
t[0] = 61; x = J.take(); assert x is not None and x[0] == 3 and J.state(3)["tries"] == 2 and J.state(4)["error"] == "timeout", f"After more than 60 seconds, jobs 3 and 4 wait again, and 3 is taken. You have {x}, {J.state(4)}."
J.done(3, 7); assert J.state(3) == {"state": "done", "result": 7, "error": None, "tries": 2}, f"When it is done, the old error disappears. You have {J.state(3)}."
J.take(); t[0] = 200; assert J.take() is None and J.state(4)["state"] == "failed" and J.state(4)["error"] == "timeout", "A timeout counts as a try: after 2, the job is failed."
try: J.state(99); ok = False
except KeyError: ok = True
assert ok, "An unknown number should give a KeyError."
```
### hints
- One dict per job (`data`, `state`, `result`, `error`, `tries`, `since`), and a `deque` with the numbers of the waiting jobs.
- `failed` does the work, and `take` calls it for the old jobs.
- `state` returns only the four keys, and not your internal dict.
### real
**In this page:** a queue in the memory of one program.
**In real life:** a separate server keeps the jobs, and other programs do the work. If one of them stops, the jobs are still there.

1. Start Redis, and install a simple queue: `docker run --rm -d -p 6379:6379 redis` and `pip install rq`
2. In `work.py`:
```text
import time

def slow_answer(question):
    time.sleep(5)
    return f"Answer to: {question}"
```
3. In `send.py`:
```text
from redis import Redis
from rq import Queue
from work import slow_answer

job = Queue(connection=Redis()).enqueue(slow_answer, "What is RAG?")
print(job.id)
```
4. Run `python send.py` two times: it ends immediately, and nobody works yet. Then write `rq worker` in another terminal, in the same folder. The two jobs were waiting, and now they are done.

RQ works on Linux and macOS. On Windows, use WSL.
### quiz
? A job takes 5 minutes. What does the server answer?
+ at once, with the number of the job
- after 5 minutes, with the result
- an error
@ The way
> The client asks for the state later.
? Why must a job be safe to run two times?
+ a worker can die in the middle, and another one starts again
- each user clicks two times
- the queue always copies the jobs
@ What can go wrong
> This is the idea of idempotency.
? A job always fails. What do you do after 3 tries?
+ put it on a list of bad jobs
- try for ever
- delete all the queue
@ What can go wrong
> Else it blocks the others for ever.
### summary
For long work, answer at once with a number. A worker does the job later, and the client asks for the state.
#### What to remember
- States: waiting, working, done, failed.
- A job can run two times, so this must not break anything.
- After some failed tries, put the job on a list of bad jobs.

## Caching answers
### level
important
### overview
Many users ask the same questions. Why pay the model 500 times for "What are your opening hours?"

A **cache** saves the answer, and gives it again in 1 millisecond, for free.
### course
#### The key
What makes two requests "the same"? Everything that can change the answer:

**Example: the key of an answer**
```python
import hashlib, json

def key(question, model, prompt_version, documents_version):
    question = " ".join(question.lower().split()).rstrip("?! ")
    return hashlib.sha256(json.dumps([question, model, prompt_version, documents_version]).encode()).hexdigest()[:10]

print(key("What are your  opening hours?", "small", 3, "2026-12-01"))
print(key("what are your opening hours", "small", 3, "2026-12-01"))
print(key("what are your opening hours", "small", 4, "2026-12-01"))
```
```output
2c1848c1b9
2c1848c1b9
2c5ef784f5
```
**Explanation:**
- We write the question in small letters, with one space between the words and no `?` at the end.
- So the two first questions have the same key, and the second one can use the saved answer.
- In the third line, the version of the prompt is 4. So the key is different.
If the version of the prompt or of the documents is not in the key, you give old answers after a change.
#### How long?
- **TTL** (time to live): after 1 hour, for example, the answer is too old.
- **Size:** if the cache is full, remove the one that nobody used for the longest time (**LRU**).
#### Very dangerous: two users
"Where is my order?" has a different answer for each user. If you save it with a common key, Sara sees the order of Omar. So: put the user in the key, or do not cache personal answers at all.
#### Semantic cache
"opening hours?" and "when are you open?" have the same meaning. With embeddings you can find a similar old question. But similar is not equal: "Can I return shoes?" and "Can I return **used** shoes?" are very near, and have opposite answers. Use a very high limit, and measure the errors.
#### Other caches
- **Prompt cache** of the model server: the start of the prompt is not calculated again. The answer is still new.
- **Embedding cache:** the vector of a text never changes for the same model. Very safe.
### solved
An answer costs 0.01 euro and takes 3 s. From the cache: 0 euro and 0.01 s. 40% of 10,000 questions are in the cache. How much do you save, and what is the mean time?
```begin
n, hits, cost, slow, fast = 10_000, 0.4, 0.01, 3, 0.01

# write your code here
```
### plan
1. **From the cache:** 4,000 questions. Saved: 40 euros of 100.
2. **Mean time:** 0.4 × 0.01 + 0.6 × 3 = 1.8 s.
3. **But p95 is still 3 s:** the slow questions stay slow.
### solution
```python
# the numbers of the text
n, hits, cost, slow, fast = 10_000, 0.4, 0.01, 3, 0.01
# the questions from the cache cost nothing
print("saved:", n * hits * cost, "euros")
# 40% are fast and 60% are slow
print("mean time:", round(hits * fast + (1 - hits) * slow, 3), "s")
```
```output
saved: 40.0 euros
mean time: 1.804 s
```
### practice
Write the class `AnswerCache(clock, ttl, size)`.

- `get(question, user=None, **settings)`: the answer, or `None`. The settings (`model`, `prompt`…) are a part of the key, in any order. The question is compared without capitals, double spaces, spaces at the ends and `?`, `!`, `.` at the end.
- `put(question, answer, user=None, **settings)`: save it. An answer for a user is never seen by another user, or without a user. An empty answer (`""`, `None`) is not saved.
- An entry is valid while its age is **less** than `ttl` (counted from `put`). Old entries are removed when you find them.
- If there are more than `size` entries, remove the least recently **used** one (`put` and a successful `get` are uses).
- `forget(user)`: remove all the entries of this user, and return the number.
- `hit_rate()`: successful `get` / all `get`, and 0 without any `get`. `len(cache)` = number of entries.
```starter
import json

class AnswerCache:
    def __init__(self, clock, ttl, size):
        pass

    def get(self, question, user=None, **settings):
        pass

    def put(self, question, answer, user=None, **settings):
        pass


cache = AnswerCache(clock=lambda: 0, ttl=60, size=2)
cache.put("When are you open?", "From 9 to 18", model="small")
print(cache.get("when are  you open", model="small"), cache.get("when are you open", model="large"))
```
```tests
t = [0]; C = AnswerCache(lambda: t[0], 60, 3); C.put("When are you open?", "9-18", model="s", prompt=1); r = C.get("  when ARE  you open!? ", prompt=1, model="s"); assert r is not None, "get does not find the answer of the same question yet. Capitals, spaces and the signs at the end do not matter."
assert r == "9-18" and C.get("when are you open", model="s", prompt=2) is None and C.get("when are you open", model="s") is None, "Other settings, another key."
C.put("my order", "O", user="omar"); assert C.get("my order", user="sara") is None and C.get("my order") is None and C.get("my order", user="omar") == "O", "An answer for omar is only for omar!"
t[0] = 59; assert C.get("when are you open", model="s", prompt=1) == "9-18", "59 seconds are less than 60."
t[0] = 60; assert C.get("when are you open", model="s", prompt=1) is None, "After 60 seconds the answer is too old. A get does not make it younger."
C = AnswerCache(lambda: t[0], 100, 2); C.put("a", "A"); C.put("b", "B"); C.get("a"); C.put("c", "C"); assert (C.get("a"), C.get("b"), C.get("c")) == ("A", None, "C") and len(C) == 2, "The size is 2. `a` was used after `b`, so `b` must go."
C.put("a", "A2"); assert len(C) == 2 and C.get("a") == "A2", "The same key again replaces the answer, and removes nothing else."
C = AnswerCache(lambda: 0, 9, 9); assert C.hit_rate() == 0, "Without any get, the rate is 0."
C.put("a", ""); C.put("b", None); assert len(C) == 0, "Do not save empty answers."
C.put("a", "1", user="x"); C.put("b", "2", user="x"); C.put("a", "3"); C.put("a", "4", user="xx"); C.get("a"); C.get("zzz"); C.get("a", user="x"); C.get("q"); assert C.hit_rate() == .5, f"2 of 4 were found: 0.5. You have {C.hit_rate()}."
assert C.forget("x") == 2 and C.get("a", user="x") is None and C.get("a") == "3" and C.get("a", user="xx") == "4" and C.forget("x") == 0, "forget removes only the entries of this user."
C = AnswerCache(lambda: 0, 9, 9); C.put("a", "1", user="None"); assert C.get("a") is None, "The user with the name 'None' is not the same as no user."
```
### hints
- The key can be a tuple: `(user, question, json.dumps(settings, sort_keys=True))`.
- A dict keeps its order. For LRU: `entry = self.d.pop(key)` and `self.d[key] = entry` moves it to the end. The first one is `next(iter(self.d))`.
- Each entry is `(answer, time)`. The time stays the same when you move it.
### quiz
? What must be in the key of the cache?
+ everything that can change the answer
- only the question
- only the time
@ The key
> For example the versions of the prompt and of the documents.
? "Where is my order?" is saved with a common key. What is the danger?
+ one user sees the order of another
- the cache is too fast
- the answer is too short
@ Very dangerous: two users
> Put the user in the key, or do not cache personal answers.
? What is the danger of a semantic cache?
+ near questions can have opposite answers
- it needs no memory
- it works only in English
@ Semantic cache
> "Can I return shoes?" and "Can I return used shoes?" are very near.
### summary
Save an answer and give it again. It is fast and free, but a bad key gives a wrong answer.
#### What to remember
- Put in the key everything that can change the answer: question, model, prompt, documents.
- Personal answers: put the user in the key, or do not save them.
- A semantic cache is dangerous, because near questions can have opposite answers.

## Rate limiting
### level
good to know
### overview
One user (or one bug) sends 10,000 requests in a minute. Your bill explodes, and nobody else gets an answer.

A **rate limit** says: at most N requests per minute for each user. After that: code 429, "please wait".
### course
#### The token bucket
Each user has a bucket with, for example, 5 tokens. A request takes one. The bucket fills again slowly, 1 token per second. If it is empty: wait.

**Example: a bucket of tokens**
```python
class Bucket:
    def __init__(self, size, per_second):
        self.size, self.speed = size, per_second
        self.tokens, self.last = size, 0

    def allow(self, now):
        self.tokens = min(self.size, self.tokens + (now - self.last) * self.speed)
        self.last = now
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False

bucket = Bucket(size=3, per_second=1)
print([(t, bucket.allow(t)) for t in (0, 0, 0, 0, 0.5, 1.0, 5, 5, 5, 5)])
```
```output
[(0, True), (0, True), (0, True), (0, False), (0.5, False), (1.0, True), (5, True), (5, True), (5, True), (5, False)]
```
**Explanation:**
- `(now - last) * speed` gives the new tokens since the last request. `min` never goes over the size.
- At time 0, three requests pass and the fourth one is refused.
- At 0.5, there is only half a token: False. At 1.0, there is a full one: True.
- At 5, the bucket is full again: three requests pass.
Short groups of requests are possible (the size), but in the long run only 1 per second. No timer is needed: we calculate the new tokens when a request comes.
#### For AI: count tokens, not only requests
One request with 100,000 tokens is more expensive than 100 small ones. So also limit the **language tokens** or the euros per day.
#### A kind answer
```text
HTTP/1.1 429 Too Many Requests
Retry-After: 12

{"detail": "You can ask 20 questions per minute. Try again in 12 seconds."}
```
#### Who is "a user"?
By key or by login. Only by IP address, a school with 500 students looks like one user. And if you have several servers, the counters must be in a common place (Redis), else each server allows N.
#### The other side
You are also a client: the API of the model has limits for you. Respect `Retry-After`, and send important requests first.
### solved
A bucket has the size 10 and fills with 2 tokens per second. It is full. 15 requests come together, and each refused one tries again exactly 1 second later. When is everybody served?
```begin
size, fill, requests = 10, 2, 15

# write your code here
```
### plan
1. **Second 0:** 10 are served, 5 wait. The bucket has 0.
2. **Second 1:** 2 new tokens. 2 are served, 3 wait.
3. **Second 2:** 2 more, 1 waits.
4. **Second 3:** the last one. So after 3 seconds.
### solution
```python
# the full bucket, all the requests, second 0
tokens, waiting, second = 10, 15, 0
# until everybody is served
while True:
    # one token for each request
    served = min(tokens, waiting)
    # take the tokens, and the served ones leave
    tokens, waiting = tokens - served, waiting - served
    # look at this second
    print(f"second {second}: {served} served, {waiting} wait")
    # is nobody waiting?
    if waiting == 0:
        # then stop
        break
    # one second later there are 2 new tokens, but never more than 10
    second, tokens = second + 1, min(10, tokens + 2)
```
```output
second 0: 10 served, 5 wait
second 1: 2 served, 3 wait
second 2: 2 served, 1 wait
second 3: 1 served, 0 wait
```
### practice
Write the class `Limiter(clock, size, per_second)`: one bucket for each user, full at the start.

- `check(user, cost=1)`: return `(True, 0)` and take `cost` tokens, or `(False, seconds)`: how long to wait until `cost` tokens are there, rounded **up** to a whole second. A refused request takes nothing.
- If `cost` is bigger than `size`, it can never work: raise a `ValueError`. Also for a cost that is 0 or negative.
- `left(user)`: the number of whole tokens now (an unknown user has `size`).
- `clean()`: remove the buckets that are full again (they are the same as unknown users), and return how many buckets stay. Without this, the memory grows for ever.
- If the clock goes back, nothing is added or removed.
```starter
import math

class Limiter:
    def __init__(self, clock, size, per_second):
        pass

    def check(self, user, cost=1):
        pass

    def left(self, user):
        pass

    def clean(self):
        pass


now = [0]
limiter = Limiter(lambda: now[0], size=2, per_second=0.5)
print([limiter.check("sara") for _ in range(3)])
```
```tests
t = [100]; L = Limiter(lambda: t[0], 3, .5); r = L.check("a"); assert r is not None, "check returns nothing yet."
assert tuple(r) == (True, 0) and L.left("a") == 2 and L.left("new") == 3, f"The bucket is full at the start: 3 - 1 = 2. You have {r}, {L.left('a')}."
L.check("a", 2); assert tuple(L.check("a")) == (False, 2), f"The bucket is empty. One token needs 2 seconds. You have {L.check('a')}."
assert tuple(L.check("b")) == (True, 0), "Each user has a bucket."
t[0] = 101; assert tuple(L.check("a")) == (False, 1) and L.left("a") == 0, f"After 1 second there is half a token: wait 1 more second. You have {L.check('a')}."
t[0] = 102; assert tuple(L.check("a")) == (True, 0), "After 2 seconds there is 1 token. The refused requests must not take or destroy anything."
t[0] = 105; assert tuple(L.check("a", 2)) == (False, 1) and tuple(L.check("a", 1)) == (True, 0), f"There are 1.5 tokens. For 2 tokens, wait 1 second."
t[0] = 1000; assert L.left("a") == 3, "The bucket never has more than its size."
t[0] = 900; L.check("a"); assert L.left("a") == 2, "The clock went back: do not remove tokens for it."
def bad(c):
    try: L.check("a", c); return False
    except ValueError: return True
assert bad(4) and bad(0) and bad(-1), "A cost over the size can never work, and 0 or negative is an error: ValueError."
t = [0]; L = Limiter(lambda: t[0], 2, 1); [L.check(f"u{i}") for i in range(50)]; L.check("big", 2); assert L.clean() == 51, "Nobody is full yet, so all 51 buckets stay."
t[0] = 1; assert L.clean() == 1, "After 1 second, the 50 users are full again. Only `big` stays."
L = Limiter(lambda: 0, 10, .1); L.check("a", 10); assert tuple(L.check("a", 3)) == (False, 30), f"3 tokens at 0.1 per second are 30 seconds. Small errors of floats can give 31: subtract a very small number before you round up. You have {L.check('a', 3)}."
```
### hints
- A dict user → `[tokens, time]`. A function `_fill(user)` calculates the tokens now: `max(0, now - last)`.
- `math.ceil((cost - tokens) / per_second - 1e-9)`.
- `clean`: fill each bucket, and keep those with less than `size`.
### quiz
? The bucket of a user is empty. What happens to the request?
+ it must wait, with the code 429
- it is accepted
- the user is deleted
@ The token bucket
> The bucket fills again slowly.
? Why do you also count the language tokens?
+ one very long request can cost more than 100 small ones
- the number of requests is always wrong
- the law asks for it
@ For AI: count tokens, not only requests
> Limit the tokens or the euros per day.
? Why is a limit only by IP address bad?
+ a full school can look like one user
- an IP address is secret
- it is too slow
@ Who is "a user"?
> Use the key or the login.
### summary
Each user can send only a number of requests in a given time. It protects your money and the other users.
#### What to remember
- Token bucket: each request takes one, and the bucket fills again slowly.
- When it is empty: code 429, and how long to wait.
- Count also the language tokens, and limit by user, not only by IP address.

## Model serving (vLLM)
### level
good to know
### overview
You have an open model and a GPU. A simple program answers one user after the other. With 50 users, the last one waits for minutes.

**vLLM** is a server that answers many users at the same time on one GPU. The 42 subject of RAG or your product can use it.
### course
#### Start it
```text
pip install vllm
vllm serve Qwen/Qwen3-0.6B --max-model-len 8192 --gpu-memory-utilization 0.85
```
It has the same interface as the API of OpenAI (`/v1/chat/completions`), so many libraries can use it if you change only the address:
```text
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="not-needed")
answer = client.chat.completions.create(
    model="Qwen/Qwen3-0.6B",
    messages=[{"role": "user", "content": "Hello!"}],
)
print(answer.choices[0].message.content)
```
#### Why is it fast? 1: the KV cache
For each new token, the model needs the keys and values (K, V) of **all** the tokens before. Do not calculate them again: save them. But this memory is big:

`2 (K and V) × layers × KV heads × size of a head × bytes`, for **each token**.

**Example: the memory of one user**
```python
def kv_bytes(layers, kv_heads, head_size, bytes_each=2):
    return 2 * layers * kv_heads * head_size * bytes_each

one = kv_bytes(layers=32, kv_heads=8, head_size=128)
print(one, "bytes per token,", round(one * 8192 / 1e9, 2), "GB for one user with 8192 tokens")
```
```output
131072 bytes per token, 1.07 GB for one user with 8192 tokens
```
**Explanation:**
- 2 × 32 layers × 8 heads × 128 numbers × 2 bytes = 131072 bytes for each token.
- × 8192 tokens = 1.07 GB for one user.
- So with many users, the memory is full before the processor is busy.
vLLM keeps this memory in small pages (**PagedAttention**), like the memory of your operating system. So almost nothing is lost.
#### Why is it fast? 2: continuous batching
A GPU can calculate many texts together. In the old way, a group starts together and waits for the longest one. In **continuous batching**, when one text is finished, the next user takes its place at once, in the middle of the work.
#### The memory of the GPU
Weights + KV cache + a reserve. If the weights take 16 GB of 24 GB, about 5 GB are left for the users. Then there are three ways: a smaller context, a quantized model, or a second GPU.
#### When not?
For some requests per hour, a GPU that is always on is expensive. Then an API is cheaper. On a laptop without a big GPU: llama.cpp or Ollama.
### solved
A GPU has 24 GB. The model has 8 billion weights with 2 bytes each. vLLM may use 90%. One token needs 131,072 bytes of KV cache. How many users with 4,096 tokens fit at the same time?
```begin
memory, part = 24e9, 0.9
weights, bytes_each = 8e9, 2
one_token, tokens = 131072, 4096

# write your code here
```
### plan
1. **Usable:** 0.9 × 24 = 21.6 GB.
2. **Weights:** 8 × 2 = 16 GB. Left: 5.6 GB.
3. **One user:** 4,096 × 131,072 bytes = 0.537 GB.
4. **Users:** 5.6 / 0.537 = 10.4, so 10. With weights of 4 bits (4 GB), it would be 32.
### solution
```python
# the memory that vLLM may use, and the memory of one user
usable, one_user = 0.9 * 24e9, 4096 * 131072
# 16 bits, then 4 bits
for bytes_each in (2, 0.5):
    # what remains after the weights, divided by one user
    print(bytes_each * 8, "bits:", int((usable - 8e9 * bytes_each) / one_user), "users")
```
```output
16 bits: 10 users
4.0 bits: 32 users
```
### practice
1. `users(gpu_gb, share, weights, bits, layers, kv_heads, head_size, context)`: how many users with a full context fit (KV with 2 bytes, 1 GB = 10⁹ bytes)? Never under 0.
2. `static(lengths, size)`: the old way. `lengths` = number of tokens of each answer, in the order of arrival. Groups of `size` start together, and the next group starts when the **longest** one is finished. One step makes one token for each text. Return the list of the steps at which each answer is finished.
3. `continuous(lengths, size)`: a place that becomes free is used by the next one directly in the next step. Return the same kind of list.
```starter
def users(gpu_gb, share, weights, bits, layers, kv_heads, head_size, context):
    pass

def static(lengths, size):
    pass

def continuous(lengths, size):
    pass


print(users(24, 0.9, 8e9, 16, 32, 8, 128, 4096))
print(static([2, 10, 3, 3], 2), continuous([2, 10, 3, 3], 2))
```
```tests
r = users(24, .9, 8e9, 16, 32, 8, 128, 4096); assert r is not None, "users returns nothing yet."
assert r == 10 and users(24, .9, 8e9, 4, 32, 8, 128, 4096) == 32, f"With 16 bits: 10 users, with 4 bits: 32. You have {r} and {users(24, .9, 8e9, 4, 32, 8, 128, 4096)}."
assert users(12, .9, 8e9, 16, 32, 8, 128, 4096) == 0, "If the weights do not fit, the result is 0, and not negative."
s = static([2, 10, 3, 3], 2); assert s is not None, "static returns nothing yet."
assert list(s) == [2, 10, 13, 13], f"The first group is finished at 2 and 10. The second starts after step 10. You have {s}."
c = continuous([2, 10, 3, 3], 2); assert c is not None, "continuous returns nothing yet."
assert list(c) == [2, 10, 5, 8], f"The third text takes the place of the first after step 2, and is finished at 5. Then the fourth, at 8. You have {c}."
assert list(static([5], 4)) == [5] and list(continuous([5, 1], 4)) == [5, 1] and static([], 2) == [] and continuous([], 2) == [], "Fewer texts than places, and an empty list, must work."
import random; g = random.Random(1)
for _ in range(20):
    L = [g.randint(1, 30) for _ in range(g.randint(1, 25))]; k = g.randint(1, 5); f = [0] * k; w = []
    for x in L: i = f.index(min(f)); f[i] += x; w.append(f[i])
    assert list(continuous(L, k)) == w, f"For {L} with {k} places, the result should be {w}, but you have {continuous(L, k)}."
    o, e = [], 0
    for i in range(0, len(L), k): o += [e + x for x in L[i:i + k]]; e += max(L[i:i + k])
    assert list(static(L, k)) == o, f"For {L} with groups of {k}, the result should be {o}, but you have {static(L, k)}."
```
### hints
- `weights * bits / 8` is the size of the weights in bytes.
- For `static`: keep the start of the group. After each group: `start += max(group)`.
- For `continuous`: a list with the time when each place becomes free. The next text takes the smallest one.
### real
**In this page:** nothing of vLLM runs, only a calculation of its ideas.
**vLLM is made for Linux and a GPU.** It is normal if you cannot start it on your laptop.

| You have | Use |
|---|---|
| a normal laptop | Ollama |
| a Mac with an Apple chip | Ollama, or the project vLLM-Metal |
| Linux with an NVIDIA GPU | vLLM |
| no GPU, but you want to try vLLM | rent a GPU for one hour |

The good news: both have the same kind of API. Your code changes in two places only:
```text
client = OpenAI(base_url="http://localhost:8000/v1",  api_key="not-used")   # vLLM
client = OpenAI(base_url="http://localhost:11434/v1", api_key="not-used")   # Ollama
```
The other place is the name of the model: `Qwen/Qwen3-0.6B` for vLLM, and `qwen3:0.6b` for Ollama. So put both in environment variables. If you rent a GPU, **stop it** when you finish: you pay for each hour, also when nobody uses it.
### quiz
? What is in the KV cache?
+ the keys and values of the tokens before
- the answers of old users
- the weights of the model
@ Why is it fast? 1: the KV cache
> So the model does not calculate them again.
? What does continuous batching do?
+ a new user takes a place as soon as one text is finished
- all the users wait for the longest text
- it cuts long texts
@ Why is it fast? 2: continuous batching
> So the GPU always has work.
? You have three requests per hour. What is cheaper?
+ an API
- your own GPU, always on
- two GPUs
@ When not?
> You pay for a GPU also when nobody uses it.
### summary
vLLM answers many users at the same time on one GPU.
#### What to remember
- The KV cache keeps the keys and values of the old tokens, so they are not calculated again.
- Continuous batching: a new user takes a place as soon as another one is finished.
- With few requests, an API is cheaper than your own GPU.
