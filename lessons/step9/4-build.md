# Get the job :: build

## Write your CV for this job
### level
important
### overview
Now you write it: one page, for one type of job. Take a real offer that you like, and keep it open next to you.
### course
#### In one afternoon
1. **Collect (30 min):** everything you did, without order: projects, jobs, languages, clubs.
2. **Choose (20 min):** mark in the offer what they need. Keep only what answers it.
3. **Write (60 min):** each project in two lines: verb, what, number, tools, link.
4. **Cut (20 min):** one page. Remove each word that everybody writes: motivated, dynamic, passionate.
5. **Test (10 min):** give it to a friend for 30 seconds, take it away, and ask: "What can I do?"

#### A simple form
```text
Lina Haddad
AI engineer (internship from September), Casablanca
lina@example.com · github.com/example · demo: rules.example.com

I build search and assistants on top of language models, and I measure them.

PROJECTS
Rules search: answers questions about 1,200 pages of school rules, with the page.
  86% right on 50 real questions. Python, pgvector, FastAPI, Docker.
Neural network from zero: detects tumors, 96% on new data, only NumPy.
```
One column and normal letters. Some companies read the CV with a program first, and tables or pictures can confuse it. Copy the text out of your PDF: is the order still right?
#### What not to write
Your age, photo or family are not needed in many countries, and in some they are unusual. Look at what is normal where you apply. Never write a passport number or your full address.
### solved
Your CV has 740 words and 6 projects. It should have about 400 words. What do you cut?
```begin
# words now. Write how many you keep in each part:
now = {"intro": 60, "projects": 380, "work": 150, "school": 90, "tools": 60}
after = {"intro": 0, "projects": 0, "work": 0, "school": 0, "tools": 0}
print(sum(now.values()), "->", sum(after.values()))
```
### plan
1. **Projects:** the two that fit the offer get two lines each. Two others get one line. Two go out.
2. **Tools:** remove those that you cannot explain for two minutes.
3. **Old things:** one line for the school before.
### solution
```python
# words before, words after
parts = {"intro": (60, 30), "projects": (380, 200), "work": (150, 100), "school": (90, 40), "tools": (60, 30)}
# the two totals
print("before:", sum(a for a, _ in parts.values()), " after:", sum(b for _, b in parts.values()))
```
```output
before: 740  after: 400
```
### practice
`check_cv(text, wanted)`: `wanted` is a list of words of the offer. Return a list of problems, in this order:

- `too long` if there are more than 450 words
- `no email` if there is no word like `name@site.com`
- `no link` if there is neither `github.com/` nor `https://` (capitals do not matter)
- `few numbers` if fewer than 3 lines contain a digit. Lines with an `@` do not count
- `remove: WORD` for each of `motivated`, `dynamic`, `passionate`, `hardworking` that is there (whole words, in this order, capitals do not matter)
- `not mentioned: WORD` for each wanted word that is not in the text (whole words, capitals do not matter, in the order of `wanted`)

When it works, put the text of your own CV in it.
```starter
import re

def check_cv(text, wanted):
    pass


cv = """Lina Haddad
lina@example.com
I am a motivated developer.
Built a search over 1,200 pages."""
for problem in check_cv(cv, ["Python", "search"]) or []:
    print(problem)
```
```tests
G = "Lina\nlina@example.com 2\nGitHub.com/lina\nBuilt 3 things in Python\nTrained 2 models\n96% right, RAG"
r = check_cv(G, ["python", "RAG"]); assert r is not None, "check_cv returns nothing yet."
assert list(r) == [], f"This CV is fine for the rules. You have {r}."
r = check_cv("Lina\na@b\nDynamic and Motivated\n1 thing\nstorage", ["Python", "rag"]); assert list(r) == ["no email", "no link", "few numbers", "remove: motivated", "remove: dynamic", "not mentioned: Python", "not mentioned: rag"], f"a@b has no point after the @. 'storage' contains 'rag', but it is not the word. You have {r}."
n = len(G.split()); assert list(check_cv(G + " w" * (451 - n), [])) == ["too long"] and list(check_cv(G + " w" * (450 - n), [])) == [], "Too long is over 450 words. 450 words are still fine."
assert "few numbers" in check_cv("a@b.co 1\nhttps://x.y\n1\n2", []), "The line with the @ does not count."
assert "not mentioned: C++" not in check_cv(G + "\nC++ and Go", ["C++"]), "C++ is there. Be careful with \\b and signs like +."
```
### hints
- Email: `re.search(r"\S+@\S+\.\w+", text)`.
- For whole words with signs like `C++`: `re.search(r"(?<!\w)" + re.escape(word) + r"(?!\w)", text, re.I)`.
- Lines: `[l for l in text.split("\n") if "@" not in l and re.search(r"\d", l)]`.
### quiz
? Which words do you cut?
+ motivated, dynamic, passionate
- the names of the tools
- your numbers
@ In one afternoon
> Everybody writes them, and they prove nothing.
? Why do you use one column and normal letters?
+ a program sometimes reads the CV first
- it is cheaper to print
- it looks longer
@ A simple form
> Tables and pictures can confuse it.
? What do you never write in a CV?
+ your passport number
- your email
- your city
@ What not to write
> And your full address is not needed.
### summary
One page, for one type of job, with a real offer open next to you.
#### What to remember
- Use the words of the offer, if they are true for you.
- Cut the words that prove nothing, like "motivated".
- One column and normal letters, because a program can read it first.
- Never write your passport number.

## Prepare two projects to show
### level
important
### overview
Choose the two projects that you will talk about in **every** interview. Make them ready: they start, they have numbers, and you know the reason for each decision.
### course
#### Which two?
- One that is near the job: RAG, an agent, your product.
- One that shows that you understand the base: the multilayer perceptron from zero is perfect.

#### Make the repository ready
1. Clone it into an empty folder, and follow your own README. Repair what does not work.
2. First screen: what it does, a picture, the result.
3. Search for keys in the whole history, and not only in the last version. A key that was public one time must be replaced.
4. Remove dead files. Give the important functions a short test.

#### Write the page of decisions
For each project, one page only for you:
```text
Decision            Why                              What else was possible      How I checked
chunks of 300       paragraphs are about 250 words   600, by title              recall@5: 0.88 and 0.80
pgvector            one database is enough           own vector database         20 ms with 40,000 parts
small model         answers in 2 s                   big model: 6 s, +3% right  50 questions
```
This page answers most of the "why" questions.
#### A demo that cannot fail
Internet and models fail on the wrong day. Prepare a video of 60 seconds, and three questions that you tested this morning. Also show **one** case that does not work, and explain it. This builds trust.
### solved
In the interview they ask: "Why pgvector and not a special vector database?" You took it because a tutorial used it. What do you say?
```begin
answer = ""          # write what you say
print(answer)
```
### plan
1. **Honest start:** "At the beginning because I knew Postgres."
2. **Then the reason that you know today:** 40,000 parts, one database to run, filters by user in the same query.
3. **The border:** "With many millions of vectors or much writing, I would measure again."
### solution
```python
# the truth, then a number, then the limit of your choice
answer = ["At the beginning, because I already knew Postgres.",
          "For 40,000 parts it needs 20 ms, and I can filter by user in the same query.",
          "With many millions of vectors I would measure again."]
# say it as one answer
print(" ".join(answer))
```
```output
At the beginning, because I already knew Postgres. For 40,000 parts it needs 20 ms, and I can filter by user in the same query. With many millions of vectors I would measure again.
```
### practice
`ready(project)`: a project is a dict:

- `files`: dict path → text
- `decisions`: list of dicts `what`, `why`, `checked`

Return a dict: `score` (points, 0 to 5) and `todo` (list of texts, in this order). One point for each:

1. `README.md` is there and has at least 30 words. Else: `write the README`
2. the README has a code block (three `` ` `` signs in a row). Else: `add the start commands`
3. the README has a number with `%` or a number like `0.88`. Else: `add a result`
4. no file contains a key: `sk-` or `key-` followed by at least 16 letters or digits. Else: `remove the key in PATH` for each such file (sorted)
5. at least 3 decisions, and each has a `why` and a `checked` that are not empty. Else: `explain your decisions`
```starter
import re

def ready(project):
    pass


print(ready({"files": {"README.md": "My project"}, "decisions": []}))
```
```tests
D = [{"what": "a", "why": "b", "checked": "c"}] * 3; W = "word " * 30
r = ready({"files": {"README.md": W + "```text\nrun\n``` 86%"}, "decisions": D}); assert r is not None, "ready returns nothing yet."
assert r == {"score": 5, "todo": []}, f"Everything is there. You have {r}."
r = ready({"files": {"b.py": "k='sk-" + "a1" * 8 + "'", "a.env": "key-" + "Z" * 20, "c.py": "sk-short"}, "decisions": D[:2]}); assert r["score"] == 0 and list(r["todo"]) == ["write the README", "add the start commands", "add a result", "remove the key in a.env", "remove the key in b.py", "explain your decisions"], f"You have {r}."
r = ready({"files": {"README.md": W + "recall 0.88 version 3"}, "decisions": D + [{"what": "x", "why": "y", "checked": " "}]}); assert r["score"] == 3 and list(r["todo"]) == ["add the start commands", "explain your decisions"], f"0.88 is a result. One decision was not checked. You have {r}."
assert "add a result" in ready({"files": {"README.md": W + "version 3 of 2027"}, "decisions": D})["todo"], "3 and 2027 are not results."
```
### hints
- Result: `re.search(r"\d\s?%|\b0\.\d+", readme)`.
- Key: `re.search(r"\b(?:sk|key)-[A-Za-z0-9]{16,}", text)`.
- `(d.get("why") or "").strip()` is empty for an absent and for an empty reason.
### quiz
? Which two projects do you choose?
+ one near the job, and one that shows the base
- the two newest ones
- the two with the most code
@ Which two?
> For example a RAG, and the network from zero.
? Where do you search for keys?
+ in the full history of git
- only in the last version
- only in the README
@ Make the repository ready
> A key that was public one time must be replaced.
? Internet does not work on the day. What saves you?
+ a video of the demo
- a new project
- an excuse
@ A demo that cannot fail
> Prepare 60 seconds, and three tested questions.
### summary
Two projects that start, that have numbers, and where you know the reason for each decision.
#### What to remember
- One near the job, and one that shows that you know the base.
- Search for keys in the full history of git.
- Keep a video of the demo, for the day without internet.

## Practice the questions on every topic
### level
important
### overview
The page [Practice the interview](interview.html) has 120 questions in 12 topics. Here you make a plan with it: 20 minutes each day, for two weeks.
### course
#### How to use the page
1. Read the question. **Speak** your answer with a loud voice, or write it. One to two minutes.
2. Only then open the points of a good answer.
3. Tick honestly what you said. Half said is not said.
4. Read the good answer, and say it again in your words.
5. If you missed much, open the lesson.

Reading the answers without speaking feels good, but it trains only reading.
#### Weak first
The page shows new questions first, and then those with the fewest points. In **Mock interview**, you get 8 mixed questions with a clock.
#### Record yourself
Use the recorder of your phone for three answers per week. Listen: is the first sentence already the answer? How often do you say "ehm"? It is not nice, and it works.
#### Two weeks
**Example: two weeks of practice**
```python
topics = ["language models", "prompts", "RAG", "agents", "evaluation", "machine learning", "deep learning", "Python", "production",
          "system design", "using AI", "about you"]
for day in range(1, 15):
    if day % 7 == 0:
        print(f"day {day:2}: mock interview")
    else:
        i = day - 1 - day // 7
        print(f"day {day:2}: {topics[i]}")
```
```output
day  1: language models
day  2: prompts
day  3: RAG
day  4: agents
day  5: evaluation
day  6: machine learning
day  7: mock interview
day  8: deep learning
day  9: Python
day 10: production
day 11: system design
day 12: using AI
day 13: about you
day 14: mock interview
```
**Explanation:**
- `day % 7 == 0` is True on the days 7 and 14: these are for the mock interview.
- `day // 7` is the number of mock interviews before. We subtract it, so no topic is lost.
- 12 topics and 2 interviews make 14 days.
#### The answers are not a law
Technology changes, and for many questions there are several good answers. Learn the **points**, and not the sentences. If you know a better reason, use yours.
### solved
Your points: RAG 80%, agents 45%, evaluation 50%, deep learning 40%. The offer is for a RAG and agent team. What do you practice first?
```begin
known = {"RAG": 0.80, "agents": 0.45, "evaluation": 0.50, "deep learning": 0.40}

# write your code here
```
### plan
1. **Not only the lowest:** deep learning has 40%, but this team asks little about it.
2. **Weight:** how often will it be asked? Agents and evaluation: often.
3. **So:** gap × weight. Agents first, then evaluation, then RAG or deep learning.
### solution
```python
# how good you are, from 0 to 1
known = {"RAG": 0.80, "agents": 0.45, "evaluation": 0.50, "deep learning": 0.40}
# how important the topic is for this offer
weight = {"RAG": 3, "agents": 3, "evaluation": 3, "deep learning": 1}
# what is absent × how important it is, the biggest first
for t in sorted(known, key=lambda t: -(1 - known[t]) * weight[t]):
    # start at the top of the list
    print(f"{t:14} {(1 - known[t]) * weight[t]:.2f}")
```
```output
agents         1.65
evaluation     1.50
deep learning  0.60
RAG            0.60
```
### practice
1. `next_topics(known, weight, n=3)`: `known` is a dict topic → part of the points (0 to 1). A topic in `weight` without an entry in `known` was never practiced (0). Return the n topics with the biggest `(1 - known) × weight`, the biggest first (if equal, by name). Topics that are not in `weight` have the weight 1.
2. `schedule(topics, days)`: return a list of `days` texts. Each 7th day (day 7, 14, …) is `mock interview`. The other days take the topics in order, and start again from the first at the end.
```starter
def next_topics(known, weight, n=3):
    pass

def schedule(topics, days):
    pass


print(next_topics({"RAG": 0.8, "agents": 0.45}, {"RAG": 3, "agents": 3, "Python": 2}))
print(schedule(["RAG", "agents"], 8))
```
```tests
r = next_topics({"a": 0.5, "b": 0.5, "c": 1.0, "d": 0.0}, {"a": 2, "b": 2, "e": 1.5, "c": 9}, 4); assert r is not None, "next_topics returns nothing yet."
assert list(r) == ["e", "a", "b", "d"], f"e was never practiced: 1.5. a, b and d have 1.0. c is known. You have {r}."
assert list(next_topics({}, {}, 2)) == [], "Without topics, the list is empty."
r = schedule(["x", "y", "z"], 9); assert r is not None, "schedule returns nothing yet."
assert list(r) == ["x", "y", "z", "x", "y", "z", "mock interview", "x", "y"], f"The mock interview does not use a topic. You have {r}."
assert list(schedule(["x", "y"], 8))[7] == "x" and list(schedule(["x"], 0)) == [], "After day 7, continue with the next topic."
```
### hints
- All topics: `set(known) | set(weight)`.
- The rounding of `1 - 0.9` is not exact. Use `round(..., 9)` in the sort key.
- `cycle` from `itertools` gives the topics again and again: `next(it)`.
### quiz
? What do you do before you open the good answer?
+ speak your own answer
- read all the points
- go to the next question
@ How to use the page
> Reading alone trains only reading.
? Which questions come first on the page?
+ new ones, and then the weak ones
- the easy ones
- always the same ones
@ Weak first
> So you work where it helps the most.
? What do you learn by heart?
+ the points, not the sentences
- each sentence
- nothing
@ The answers are not a law
> If you know a better reason, use yours.
### summary
Practice 20 minutes each day for two weeks, and say your answers aloud.
#### What to remember
- Speak first, and then open the good answer.
- Learn the points, and not the sentences.
- Repeat the weak questions more often.

## Do a mock interview with a person
### level
important
### overview
A page cannot look at you with a strange face. A person can. Do **at least two** mock interviews before the first real one, and also be the interviewer one time.
### course
#### Who?
A friend from 42, somebody who already works, a group on Discord. The person does not need to know AI: the points of the practice page tell them what to listen for.
#### 45 minutes
| Minutes | What |
|---|---|
| 5 | Tell me about yourself |
| 10 | One project, with questions "why?" |
| 15 | 5 questions from the practice page |
| 5 | Your questions to the company |
| 10 | Feedback |

Stay in the role until the end. No "wait, I start again": in the real one you cannot do it either.
#### Good feedback
The interviewer writes during the talk, and says after it:

- **one thing to keep:** "Your first sentence was always the answer."
- **one thing to change:** "When you did not know it, you spoke very fast."
- **one moment** where they did not understand you

Marks from 1 to 4 for four things: clear, correct, honest when you do not know, questions back.
#### Being the interviewer
You see quickly how long two minutes of a bad answer are. You learn more from this side than you think.
#### The first two minutes
"Tell me about yourself" is the start of almost every interview. Today, yesterday, tomorrow:
```text
Today:      I am a student at 42, and I build assistants on top of language models.
Yesterday:  I came from web development. My last project searches 1,200 pages of rules, and I measured it.
Tomorrow:   I am looking for a team where I can put such systems in front of real users. That is why I am here.
```
### solved
The feedback of three mock interviews: clear 2, 2, 3; correct 3, 3, 4; honest 4, 4, 4; questions back 1, 1, 1. What do you train?
```begin
marks = {"clear": [2, 2, 3], "correct": [3, 3, 4], "honest": [4, 4, 4], "questions back": [1, 1, 1]}

# write your code here
```
### plan
1. **Means:** clear 2.3, correct 3.3, honest 4, questions 1.
2. **Which one moves?** Clear and correct become better. Questions back does not move at all.
3. **So:** train the questions back. Before each answer, ask one question or say one assumption. Only this, in the next mock interview.
### solution
```python
# the marks of the three interviews
marks = {"clear": [2, 2, 3], "correct": [3, 3, 4], "honest": [4, 4, 4], "questions back": [1, 1, 1]}
# take each quality
for name, m in marks.items():
    # the mean, and the change from the first to the last. "Questions back" is the
    # lowest, and it does not move
    print(f"{name:15} mean {sum(m) / len(m):.1f}   change {m[-1] - m[0]:+d}")
```
```output
clear           mean 2.3   change +1
correct         mean 3.3   change +1
honest          mean 4.0   change +0
questions back  mean 1.0   change +0
```
### practice
1. `summary(interviews)`: a list of dicts name → mark (1 to 4), in the order of time. A name can be absent in some. Return a dict name → `(mean rounded to 1, last mark - first mark)`.
2. `train_next(interviews)`: the name with the lowest mean (not rounded). If equal, the one with the smaller change. If also equal, by name. Without interviews: `None`.
3. `fair(speaking)`: `speaking` is a list of `(who, seconds)`, with `"me"` and `"other"`. Return the part of the time that you spoke, rounded to 2, and the length of your longest turn (turns of `"me"` that follow each other count together): `(part, longest)`. Without time: `(0, 0)`.
```starter
def summary(interviews):
    pass

def train_next(interviews):
    pass

def fair(speaking):
    pass


marks = [{"clear": 2, "correct": 3}, {"clear": 3, "correct": 3}]
print(summary(marks))
print(train_next(marks))
print(fair([("other", 20), ("me", 90), ("me", 30), ("other", 10), ("me", 50)]))
```
```tests
I = [{"a": 2, "b": 1}, {"a": 2, "c": 2}, {"a": 3, "b": 4, "c": 2}]
r = summary(I); assert r is not None, "summary returns nothing yet."
assert {k: tuple(v) for k, v in r.items()} == {"a": (2.3, 1), "b": (2.5, 3), "c": (2.0, 0)}, f"b has only two marks. You have {r}."
assert train_next(I) == "c" and train_next([]) is None, f"c has the lowest mean. You have {train_next(I)!r}."
assert train_next([{"x": 1, "y": 2, "b": 2}, {"x": 3, "y": 2, "b": 2}]) == "b", "All means are 2. y and b do not change, x went up. So b is first."
r = fair([("other", 20), ("me", 90), ("me", 30), ("other", 10), ("me", 50)]); assert r is not None, "fair returns nothing yet."
assert tuple(r) == (0.85, 120), f"170 of 200 seconds. The two turns of 90 and 30 are one. You have {r}."
assert tuple(fair([])) == (0, 0) and tuple(fair([("other", 5)])) == (0, 0), "Without time, or without your time: (0, 0)."
```
### hints
- Collect the marks: `marks.setdefault(name, []).append(mark)`.
- `min(marks, key=lambda n: (mean, change, n))`.
- Keep a `run` for the turn: add if it is you, else set it back to 0. After each step: `longest = max(longest, run)`.
### quiz
? Must the person know AI?
+ no, the page tells them what to listen for
- yes, always
- yes, they must work in AI
@ Who?
> A friend is enough.
? You made a mistake in the middle. What do you do?
+ continue
- start again
- stop the interview
@ 45 minutes
> In the real one, you cannot start again.
? What does good feedback have?
+ one thing to keep, and one thing to change
- only "it was good"
- a list of 50 mistakes
@ Good feedback
> And one moment that they did not understand.
### summary
A person shows you what a page cannot. Do at least two before the first real interview.
#### What to remember
- A friend is enough. They do not need to know AI.
- After a mistake, continue.
- Good feedback: one thing to keep, one thing to change, and one moment that was not clear.

## Apply and learn from each answer
### level
important
### overview
The last step of the course is outside of the course: you apply. Also if you feel that you are not ready. Almost nobody feels ready.

Each interview gives you a list of real questions. No page has a better one.
### course
#### In the hour after the interview
Write down, before you forget:

1. each question that they asked
2. where you were strong, and where you stopped
3. what they told you about their work
4. what is next, and when

Then put the questions where you stopped into your own list, and learn only these.
#### A short message on the same day
```text
Hello Sara, thank you for the talk today. The part about wrong sources was interesting:
I tried a filter by date in my project after it, and 3 more questions are right.
I look forward to the next step. Lina
```
#### If the answer is no
Ask one time, politely: "What should I learn to be a better fit?" Some answer, and this is gold. Then look at your numbers from the lesson "Find and apply", and change **one** thing.

A no is about one job on one day. It is not a mark for you.
#### If the answer is yes
Read the contract calmly. Compare: what will I learn, who helps me, how do they measure quality, money, place. For the first job, the people from whom you learn count a lot.
#### Stay awake
**Example: hours in one week**
```python
week = {"build something small": 3, "read one paper or article": 1, "practice questions": 1, "help somebody": 1}
print(sum(week.values()), "hours per week")
```
```output
6 hours per week
```
**Explanation:**
- `week.values()` gives the hours: 3, 1, 1 and 1.
- The sum is 6 hours. This is less than one hour each day.
- Half of it is for building, because you learn the most there.
Tools change every month. The base stays: data, evaluation, clear thinking. You have it now.
### solved
After 4 interviews your list shows: "How do you evaluate?" 4 times (weak 3 times), "Python generators" 1 time (weak), "Tell me about yourself" 4 times (good). What do you do this week?
```begin
# asked, weak
log = {"evaluation": (4, 3), "generators": (1, 1), "about yourself": (4, 0)}

# write your code here
```
### plan
1. **Often and weak:** evaluation. 3 weak answers.
2. **Rare and weak:** generators, 15 minutes are enough.
3. **Good:** leave it.
4. **So:** one evening for evaluation: write your own story with numbers, and say it 5 times.
### solution
```python
# asked, weak
log = {"evaluation": (4, 3), "generators": (1, 1), "about yourself": (4, 0)}
# the most weak answers first
for q, (asked, weak) in sorted(log.items(), key=lambda x: -x[1][1]):
    # start with evaluation
    print(f"{q:16} asked {asked}, weak {weak}")
```
```output
evaluation       asked 4, weak 3
generators       asked 1, weak 1
about yourself   asked 4, weak 0
```
### practice
1. `learn_next(interviews, n=3)`: each interview is a list of `(question, good)`. Return the n questions with the most weak answers (at least 1), the most first. If equal, the one that was asked more often, then by name. A question whose **last two** answers were good is learned: leave it out.
2. `decide(offers, weights)`: `offers` is a dict name → dict of marks (1 to 5). The value of an offer is Σ mark × weight. An offer with a mark of 1 in a thing with the biggest weight is out. Return the name of the best offer (if equal, by name), or `None`.
```starter
def learn_next(interviews, n=3):
    pass

def decide(offers, weights):
    pass


log = [[("evaluation", False), ("yourself", True)], [("evaluation", False), ("generators", False)]]
print(learn_next(log))
print(decide({"Blue": {"learning": 5, "money": 2}, "Red": {"learning": 2, "money": 5}}, {"learning": 3, "money": 1}))
```
```tests
L = [[("a", False), ("b", False), ("c", True)], [("a", False), ("b", True), ("d", False)], [("a", True), ("b", True), ("d", True), ("e", False)], [("a", False), ("c", True)]]
r = learn_next(L, 5); assert r is not None, "learn_next returns nothing yet."
assert list(r) == ["a", "d", "e"], f"a: 3 weak. b: the last two were good, so it is learned. c was never weak. d was asked 2 times, e 1 time. You have {r}."
assert list(learn_next(L, 1)) == ["a"] and list(learn_next([], 3)) == [], "Return at most n questions."
O = {"b": {"x": 3, "y": 3}, "a": {"x": 3, "y": 3}, "c": {"x": 1, "y": 5}, "d": {"x": 5, "y": 1}}
assert decide(O, {"x": 1, "y": 3}) is not None, "decide returns nothing yet."
assert decide(O, {"x": 1, "y": 3}) == "c", f"c: 1 + 15 = 16. y is the most important, and d has a 1 there. You have {decide(O, {'x': 1, 'y': 3})!r}."
assert decide(O, {"x": 2, "y": 2}) == "a", "x and y are both the most important, so c and d are out. a and b are equal."
assert decide({"c": {"x": 1}}, {"x": 1}) is None and decide({}, {"x": 1}) is None, "No offer is left: None."
```
### hints
- Collect all answers of each question in order: `answers.setdefault(q, []).append(good)`.
- Learned: `len(a) >= 2 and a[-1] and a[-2]`. Weak: `a.count(False)`.
- `top = max(weights.values())`, and an offer is out if `any(marks[k] == 1 for k, w in weights.items() if w == top)`.
### quiz
? When do you write down the questions of the interview?
+ in the hour after it
- after one month
- never
@ In the hour after the interview
> Then learn the ones where you stopped.
? The answer is no. What do you ask?
+ "What should I learn to be a better fit?"
- "Why are you wrong?"
- nothing, never
@ If the answer is no
> Ask one time, politely.
? What counts a lot in the first job?
+ the people from whom you learn
- the size of the office
- the name of the title
@ If the answer is yes
> And read the contract calmly.
### summary
Apply before you feel ready. Each interview gives you real questions to learn from.
#### What to remember
- Write down the questions in the hour after it.
- After a no, ask one time, politely: "What should I learn to be a better fit?"
- In the first job, the people who teach you count a lot.
