# Get the job :: Get the interview

## The AI engineer job
### level
important
### overview
"AI engineer" is a young name, and each company means something else. Before you apply, learn to read an offer: what will you do from Monday to Friday?

This also tells you what they will ask in the interview.
### course
#### Four jobs that sound the same
| Name | Daily work | They ask about |
|---|---|---|
| AI engineer | build products with existing models: RAG, agents, evaluation | LLMs, search, APIs, costs |
| Machine learning engineer | train models and keep them running | ML, training, data, servers |
| Data scientist | answer questions with data | statistics, experiments, SQL |
| Research engineer | build and test new models | maths, PyTorch, papers |

The borders are not clean. Read the tasks, and not the title.
#### Your steps, and the words in the offer
- **Steps 1 to 4** → "machine learning basics", "PyTorch", "model evaluation"
- **Step 5** → "LLM", "function calling", "structured output", "fine-tuning"
- **Step 6** → "RAG", "vector database", "semantic search"
- **Step 7** → "agents", "MCP", "tool use", "evals"
- **Step 8** → "FastAPI", "Docker", "production", "monitoring"

#### An offer is a list of wishes
Companies often write more than they expect. Separate **must** ("you have", "required") from **nice** ("a plus", "ideally"). If you have most of the **must** list, apply. For the rest, know one good sentence: what it is, and how you would learn it.

**Example: compare yourself with a job offer**
```python
must = {"python", "rag", "docker", "sql"}
nice = {"kubernetes", "go"}
me = {"python", "rag", "docker", "react", "typescript"}
print("must:", len(must & me), "of", len(must), " absent:", must - me)
print("extra that I bring:", me - must - nice)
```
```output
must: 3 of 4  absent: {'sql'}
extra that I bring: {'react', 'typescript'}
```
**Explanation:**
- `must & me` keeps what is in both: python, rag and docker. This is 3 of 4.
- `must - me` keeps what you do not have: sql.
- `me - must - nice` shows what you have more than they ask.
- You have most of the must list, so apply.
#### What you bring from web development
Many AI products are 20% model and 80% normal software: API, login, database, page, tests. If you know web tools, this is not "something else". Say it: "I can bring an AI function from the notebook to the user."
### solved
An offer says: "Junior AI engineer. You build our document assistant. Required: Python, experience with LLM APIs, Git. A plus: Kubernetes, fine-tuning, German." You know Python, Git, and you built the projects of this course. Do you apply? What will they ask?
```begin
offer = "Junior AI engineer. You build our document assistant. Required: Python, LLM APIs, Git."

# Do you apply? Which topics do you prepare?
apply = ""
prepare = []
print(apply, prepare)
```
### plan
1. **Must:** Python yes, Git yes, LLM APIs yes (steps 5 to 8). 3 of 3.
2. **Nice:** fine-tuning a little (LoRA in step 5). Kubernetes and German no. This is no problem.
3. **Apply:** yes.
4. **They will ask:** "document assistant" means RAG. So chunking, wrong sources, evaluation, private documents.
### solution
```python
# the text of the offer
offer = "Junior AI engineer. You build our document assistant. Required: Python, LLM APIs, Git."
# a word of the offer → the topics to prepare
topics = {"document": ["RAG", "citing sources", "privacy"], "chatbot": ["guardrails", "memory"], "agent": ["tools", "stop conditions"]}
# take each word
for word, prepare in topics.items():
    # is it in the offer?
    if word in offer.lower():
        # then prepare these topics
        print("prepare:", ", ".join(prepare))
```
```output
prepare: RAG, citing sources, privacy
```
### practice
1. `read_offer(text)`: the text has lines. After a line `Required:` come lines `- skill`, and after a line `Nice to have:` too. Return a dict `must` and `nice`: lists of the skills in small letters, without spaces at the ends. Any other line that does not start with `- ` ends the list. A `- ` line outside of a list is ignored.
2. `match(offer, me)`: `offer` is this dict, `me` a list of skills (capitals do not matter). Return a dict: `score` (part of the must skills that you have, rounded to 2; 1.0 without must skills), `missing` (must skills that you do not have, in the order of the offer), and `apply` (True if the score is at least 0.6).
```starter
def read_offer(text):
    pass

def match(offer, me):
    pass


text = """Junior AI engineer
Required:
- Python
- RAG
Nice to have:
- Go"""
offer = read_offer(text)
print(offer)
print(match(offer or {"must": [], "nice": []}, ["python"]))
```
```tests
T = "Hello\n- a team\nRequired:\n- Python \n-  LLM APIs\nWe are nice:\n- fruit\nNice to have:\n- Go\n\n- Rust"
r = read_offer(T); assert r is not None, "read_offer returns nothing yet."
assert {k: list(v) for k, v in r.items()} == {"must": ["python", "llm apis"], "nice": ["go"]}, f"'We are nice:' and an empty line end a list. You have {r}."
O = {"must": ["python", "rag", "docker", "sql", "git"], "nice": ["go"]}
r = match(O, ["Git", "PYTHON", "Docker", "Go"]); assert r is not None, "match returns nothing yet."
assert r["score"] == 0.6 and list(r["missing"]) == ["rag", "sql"] and r["apply"] is True, f"3 of 5 is exactly 0.6: apply. You have {r}."
r = match({"must": ["a", "b", "c"], "nice": []}, ["a"]); assert r["score"] == 0.33 and r["apply"] is False, f"1 of 3. You have {r}."
assert match({"must": [], "nice": ["x"]}, []) == {"score": 1.0, "missing": [], "apply": True}, "Without must skills the score is 1.0."
```
### hints
- Keep a variable for the list that is open: `now = None`, and set it to `"must"` or `"nice"` when you see the title.
- `line[2:].strip().lower()` is the skill.
- Change `me` into a set of small letters first.
### quiz
? What does an AI engineer mostly do?
+ build products with existing models
- train new models from zero
- only write reports
@ Four jobs that sound the same
> But read the tasks of the offer, and not the title.
? You have most of the "must" list, but not all of it. What do you do?
+ apply
- wait one year
- say that you know everything
@ An offer is a list of wishes
> An offer is often a list of wishes.
? Why does your web experience help?
+ many AI products are mostly normal software
- React trains models
- it does not help
@ What you bring from web development
> API, login, database, page and tests.
### summary
An AI engineer mostly builds products with existing models. But each company means something else, so read the tasks of the offer.
#### What to remember
- Look at the work of each day, and not at the title.
- You have most of the "must" list: apply.
- Your web experience counts, because an AI product is mostly normal software.

## CV and GitHub
### level
very important
### overview
A person looks at your CV for less than a minute. In this time they must find: what you can do, where the proof is, and how to reach you.

For your first AI job, the **projects** are the proof.
### course
#### One line that works
```text
weak:    Worked on a RAG chatbot using Python, LangChain, FAISS, Docker.
strong:  Built a search over 1,200 pages of school rules that answers with the page number.
         86% right answers on 50 test questions. Python, pgvector, FastAPI. [link]
```
The strong line has four things: **a verb**, **what it does for somebody**, **a number**, **the tools**. And a link.
#### Which numbers?
You measured them in the projects: recall@5, part of right answers, seconds per answer, cost per 1,000 questions, size of the data. A small honest number ("50 questions") is better than a big invented one. You **will** be asked how you measured it.

**Example: what does one question change?**
```python
right, total = 43, 50
print(f"{right} of {total} questions = {right / total:.0%}")
print("one question more or less changes it by", f"{1 / total:.0%}")
```
```output
43 of 50 questions = 86%
one question more or less changes it by 2%
```
**Explanation:**
- 43 / 50 = 86%.
- 1 / 50 = 2%, so one question moves the result by 2%.
- So 86% and 88% are almost the same result. Say it honestly.
#### The order on the page
1. Name, city, email, links (GitHub, demo)
2. Two sentences: what you do, and what you search
3. Two to four projects, the best first
4. Work and internships, also if they are not about AI
5. School, languages, tools (only those that you can explain)

One page. Export it as PDF, and read the PDF again.
#### Your GitHub
Most people open one repository only. So pin the two best ones, and make sure that:

- the first screen of the README says what it does, with a picture or a link
- it starts with the commands that you wrote (try them in an empty folder)
- there is no key and no private file in the history
- there is a part "What does not work yet"

#### AI and your CV
A model can correct your English and make lines shorter. But if it writes the content, your CV looks like all the others, and it can invent a number. Each line must be true, and you must be able to talk about it for five minutes.
### solved
Improve this line: "Responsible for the implementation of a machine learning model for the detection of plant diseases."
```begin
line = ""          # write the better line
print(len(line.split()), "words")
print(line)
```
### plan
1. **Verb:** "Trained" in place of "Responsible for the implementation of".
2. **For whom, what:** finds the disease of a leaf from a photo.
3. **Number:** 94% on 800 photos that the model never saw (your own number!).
4. **Interesting detail:** what was difficult? Few photos of some classes.
### solution
```python
# what it does, how good it is, how you did it
line = ("Trained an image classifier that finds 8 plant diseases from a photo: 94% right on 800 new photos. "
        "Balanced rare classes with augmentation. PyTorch, OpenCV.")
# short enough for one or two lines
print(len(line.split()), "words")
# look at the line
print(line)
```
```output
25 words
Trained an image classifier that finds 8 plant diseases from a photo: 94% right on 800 new photos. Balanced rare classes with augmentation. PyTorch, OpenCV.
```
### practice
1. `check_line(line)`: return a list of problems, in this order: `no verb` (the first word, in small letters, is not in `VERBS`), `no number` (no digit), `too long` (more than 35 words), `empty words: …` (all words of `EMPTY` that are in the line, whole words, in the order of `EMPTY`, joined with `, `).
2. `sort_projects(projects)`: each project is a dict `name`, `link` (True/False), `number` (True/False), `topics` (set). The function also gets `wanted`, the set of topics of the offer. The best project first: more topics in common, then with a link, then with a number, then by name. Return the names, at most 4.
```starter
VERBS = {"built", "trained", "measured", "wrote", "reduced", "designed", "tested", "led", "created"}
EMPTY = ["responsible", "passionate", "various", "cutting-edge", "etc"]

def check_line(line):
    pass

def sort_projects(projects, wanted):
    pass


print(check_line("Responsible for various AI projects, etc."))
```
```tests
r = check_line("Built a search over 1,200 pages."); assert r is not None, "check_line returns nothing yet."
assert list(r) == [], f"This line is good. You have {r}."
r = check_line("Responsible for Various cutting-edge AI projects, etc."); assert list(r) == ["no verb", "no number", "empty words: responsible, various, cutting-edge, etc"], f"You have {r}."
r = check_line("Trained " + "x " * 35 + "2"); assert list(r) == ["too long"], f"37 words are too long. You have {r}."
assert list(check_line("Tested " + "x " * 33 + "2")) == [], "35 words are still fine."
assert list(check_line("Built 3 fetching etcetera tools")) == [], "'etc' must be a whole word."
P = lambda n, l, k, *t: {"name": n, "link": l, "number": k, "topics": set(t)}
A = [P("a", False, False, "cv"), P("b", True, False, "rag"), P("c", False, True, "rag"), P("d", False, False, "rag", "agents"), P("e", True, True, "rag"), P("f", True, True)]
r = sort_projects(A, {"rag", "agents"}); assert r is not None, "sort_projects returns nothing yet."
assert list(r) == ["d", "e", "b", "c"], f"d has 2 topics. Then e (link and number), b (link), c (number). At most 4. You have {r}."
```
### hints
- Words: `re.findall(r"[a-z]+(?:-[a-z]+)*", line.lower())` keeps `cutting-edge` together.
- `if found: problems.append("empty words: " + ", ".join(found))`.
- Sort key: `(-len(p["topics"] & wanted), not p["link"], not p["number"], p["name"])`.
### quiz
? Which line is strong?
+ "Built a search over 1,200 pages, right in 43 of 50 questions"
- "Worked on a chatbot"
- "I love AI"
@ One line that works
> A verb, what it does for somebody, a number, and the tools.
? You tested with only 50 questions. What do you write?
+ the honest number, with the 50
- a bigger number
- nothing about it
@ Which numbers?
> They will ask how you measured it.
? How many repositories do you pin?
+ the two best ones
- all of them
- none
@ Your GitHub
> Most people open only one.
### summary
A person reads your CV in less than a minute. Your projects are the proof of what you can do.
#### What to remember
- A strong line: a verb, what it does for somebody, a number, and the tools.
- Write the honest number, with how you measured it.
- Pin your two best repositories, with a good README.

## Find and apply
### level
important
### overview
Applying is a process with numbers, like a training. You try, you measure, you change one thing.

Many applications get no answer. This is normal, and it says little about you.
### course
#### Three ways, from weak to strong
1. **The form on the website:** easy, and hundreds of others do it too.
2. **A short message to a person of the team:** you show that you looked at their product.
3. **Somebody who knows you:** a friend from 42, a meeting, a project where you helped. This is the strongest one, so tell people what you are looking for.

#### A message that is read
```text
Hello Sara,
your team builds the search for legal documents. I built a smaller one: 1,200 pages
of school rules, answers with the page, 86% right on 50 questions: [link].
I am looking for an internship of 6 months from September. Is your team the right place to ask?
Lina
```
Five sentences: why them, one proof, what you want, one question. No long story of your life.
#### Look at the numbers
**Example: where do you lose people?**
```python
steps = [("applications", 40), ("first talk", 6), ("technical round", 3), ("offer", 1)]
for (name, n), (after, m) in zip(steps, steps[1:]):
    print(f"{name:16} {n:3} -> {after:16} {m:3}   {m / n:.0%}")
```
```output
applications      40 -> first talk         6   15%
first talk         6 -> technical round    3   50%
technical round    3 -> offer              1   33%
```
**Explanation:**
- `zip(steps, steps[1:])` gives each step with the next one.
- 6 / 40 = 15% go to the first talk, and 3 / 6 = 50% go on after it.
- In this example, the first step is the weakest. So you would work on the CV first.
The numbers are invented. Your own numbers show where to work:

- few first talks → change the CV, the message, or the kind of offers
- many first talks, few technical rounds → practice speaking about yourself and your projects
- the technical round stops you → practice the questions and live coding

#### A rhythm
Better 5 good applications each week than 50 on one evening. Write each one in a table: company, date, link, the version of your CV, answer. After 10 days without an answer, write **one** friendly message.
#### Be careful with strange offers
A real company does not ask for money, for your bank data before a contract, or for a week of free work on its product.
### solved
Lina sent 30 applications and got 1 first talk. Omar sent 30 and got 9 first talks, but no technical round. What should each one change?
```begin
# sent, first talks, technical rounds
people = {"Lina": (30, 1, 0), "Omar": (30, 9, 0)}

# write your code here
```
### plan
1. **Lina:** 1 of 30 = 3%. People do not see her value on the paper. Change the first screen of the CV and the choice of the offers.
2. **Omar:** 9 of 30 = 30%. His CV works. 0 of 9 after the talk: he should practice the first two minutes and his project story.
3. **Both:** change **one** thing, and look again after 15 applications.
### solution
```python
# name, sent, first talks, technical rounds
for name, sent, talks, rounds in [("Lina", 30, 1, 0), ("Omar", 30, 9, 0)]:
    # first talks divided by applications
    rate = talks / sent
    # few talks: change the CV. Many talks but no round: practise the first talk
    print(name, f"{rate:.0%}", "-> CV and offers" if rate < 0.1 else "-> the talk" if rounds == 0 else "-> technical")
```
```output
Lina 3% -> CV and offers
Omar 30% -> the talk
```
### practice
An application is a dict: `company`, `sent` (number of the day), `state`: `"sent"`, `"talk"`, `"technical"`, `"offer"` or `"no"`, and `reached`: the highest state that it had (also if it is `"no"` now).

1. `funnel(apps)`: return a dict with the number of applications that reached **at least** each state: `sent`, `talk`, `technical`, `offer`.
2. `weakest(counts, small=5)`: from this dict, return the step with the lowest rate, as a text `"sent -> talk"`. Look only at steps where the first number is at least `small`. If equal, the first step. Without a step: `None`.
3. `remind(apps, today, wait=10)`: names of the companies where the state is still `"sent"`, at least `wait` days have passed, and `reminded` is absent or False. The oldest first (if equal, by name).
```starter
STATES = ["sent", "talk", "technical", "offer"]

def funnel(apps):
    pass

def weakest(counts, small=5):
    pass

def remind(apps, today, wait=10):
    pass


apps = [{"company": "Blue", "sent": 1, "state": "no", "reached": "talk"}, {"company": "Red", "sent": 3, "state": "sent", "reached": "sent"}]
print(funnel(apps))
print(remind(apps, 20))
```
```tests
A = lambda c, d, s, r, **k: {"company": c, "sent": d, "state": s, "reached": r, **k}
L = [A("e", 5, "sent", "sent"), A("b", 1, "no", "technical"), A("c", 1, "sent", "sent"), A("a", 1, "sent", "sent"), A("d", 1, "sent", "sent", reminded=True), A("f", 6, "sent", "sent"), A("g", 2, "offer", "offer"), A("h", 2, "no", "sent")]
r = funnel(L); assert r is not None, "funnel returns nothing yet."
assert r == {"sent": 8, "talk": 2, "technical": 2, "offer": 1}, f"An application with an offer also had a talk. You have {r}."
r = weakest({"sent": 40, "talk": 10, "technical": 8, "offer": 1}); assert r == "technical -> offer", f"1 of 8 is the lowest rate. You have {r!r}."
assert weakest({"sent": 40, "talk": 10, "technical": 4, "offer": 0}) == "sent -> talk", "4 technical rounds are too few to judge. 10 of 40 = 25% is lower than 4 of 10."
assert weakest({"sent": 4, "talk": 0, "technical": 0, "offer": 0}) is None, "With 4 applications you cannot say anything yet."
assert weakest({"sent": 20, "talk": 10, "technical": 5, "offer": 3}) == "sent -> talk", "If equal, take the first step."
r = remind(L, 15); assert r is not None, "remind returns nothing yet."
assert list(r) == ["a", "c", "e"], f"e was sent exactly 10 days ago, f only 9. d has a reminder already. You have {r}."
```
### hints
- `STATES.index(app["reached"]) >= i` says if it reached the state number `i`.
- For the steps: `zip(STATES, STATES[1:])`.
- `min(steps, key=...)` returns the first one if two are equal.
### quiz
? Which way is usually the strongest?
+ somebody who knows you
- the form on the website
- the same email to 100 companies
@ Three ways, from weak to strong
> So tell people what you are looking for.
? You get many first talks, but few technical rounds. What do you practice?
+ speaking about yourself and your projects
- the design of your CV
- nothing
@ Look at the numbers
> Your own numbers show where to work.
? A company wants money from you before the contract. What do you do?
+ stop, this is not a real offer
- pay quickly
- send your bank data
@ Be careful with strange offers
> A real company does not ask for this.
### summary
Applying is like a training: try, measure, change one thing.
#### What to remember
- The strongest way is usually somebody who knows you.
- Your numbers show where to work: no answer, the CV. Lost after the first talk, the way you speak about yourself.
- A company that wants money from you is not a real offer.
