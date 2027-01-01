# Get the job :: Talk in the interview

## The steps of the interviews
### level
important
### overview
An interview for an AI engineer is usually not one talk but several **rounds**. Each round has another question behind it.

If you know this question, you know what to prepare.
### course
#### A typical way
| Round | Time | The real question |
|---|---|---|
| First talk | 20–30 min | Do you fit, and can you explain what you did? |
| Technical talk | 45–60 min | Do you understand what you used? |
| Live coding | 45–60 min | How do you think, and do you test your code? |
| Task at home | some hours | Can you finish something, and measure it? |
| System design | 45–60 min | Can you put the parts together, and choose? |
| Talk with the team | 30–60 min | Do we want to work with you every day? |

Small companies have two or three rounds, big ones often four or five. For an internship it is usually shorter. The order changes, so ask: **"What are the next steps, and what should I prepare?"** This is a normal question.
#### What is special for AI jobs
- They ask how you **measured** your system. "It worked well" is the weakest answer.
- They ask when you would **not** use an LLM or an agent.
- They ask about cost, speed, and wrong answers.

#### May I use AI in the interview?
Some companies forbid it, and some want to see how you work with it. **Ask before.** If it is allowed: say loudly what you ask it, read the answer, and test it. If it is forbidden: do not. Cheating in an interview is easy to notice, because you cannot explain the next question.
#### Many rounds, small chances
**Example: the chance to get an offer**
```python
rounds = {"first talk": 0.6, "technical": 0.5, "coding": 0.6, "team": 0.8}
chance = 1
for name, p in rounds.items():
    chance *= p
    print(f"after {name:11} {chance:.0%}")
print("at least one offer in 8 processes:", f"{1 - (1 - chance) ** 8:.0%}")
```
```output
after first talk  60%
after technical   30%
after coding      18%
after team        14%
at least one offer in 8 processes: 71%
```
**Explanation:**
- We multiply the chances: 0.6 × 0.5 × 0.6 × 0.8 = 0.144, so 14%.
- `(1 - chance) ** 8` is the chance to have 8 times no.
- 1 minus this is the chance to have at least one yes: 71%.
The numbers are invented. But look: good in each round, and still only one chance of seven. So one "no" is normal, and several processes at the same time are better than one.
#### The day itself
- Try camera, sound and internet 15 minutes before.
- Water, paper, and your CV on the table.
- If you did not understand the question, ask. It is part of the job.
- At the end, ask two real questions: "How do you measure if the assistant is good?" "What went wrong in the last months?"

### solved
You have an interview in 5 days: technical talk and live coding. You have 2 hours per day. What is your plan?
```begin
# Write your plan, one work for each day:
days = ["", "", "", "", ""]
for i, work in enumerate(days, 1):
    print(f"day {i}: {work}")
```
### plan
1. **Day 1:** read the offer, their product, their blog. Guess 10 questions.
2. **Day 2:** your two projects: say the story with a loud voice, and prepare the "why" of each decision.
3. **Day 3:** live coding, 2 tasks with a clock, speaking while you write.
4. **Day 4:** the practice page, only the weak topics.
5. **Day 5:** one mock interview, then stop early. Sleep helps more than the last hour.
### solution
```python
# one work for each day
days = ["company and offer", "my two projects", "live coding with a clock", "weak topics", "mock interview, sleep"]
# the first day is 1
for i, work in enumerate(days, 1):
    # print the plan
    print(f"day {i}: {work}")
```
```output
day 1: company and offer
day 2: my two projects
day 3: live coding with a clock
day 4: weak topics
day 5: mock interview, sleep
```
### practice
1. `chances(rounds)`: `rounds` is a list of `(name, p)`. Return the list of the chances to pass this round **and** all before, rounded to 3.
2. `processes(p, goal)`: `p` is the chance of an offer in one process. How many processes do you need, so that the chance of at least one offer is at least `goal`? If `p` is 0, return `None`.
3. `best_round(rounds, plus=0.1)`: in which round does practice help most? Try to make **one** round better by `plus` (not over 1.0), and return the name of the round with the biggest chance at the end. If two differ by less than 0.000000001, take the first.
```starter
def chances(rounds):
    pass

def processes(p, goal):
    pass

def best_round(rounds, plus=0.1):
    pass


rounds = [("talk", 0.6), ("technical", 0.5), ("team", 0.8)]
print(chances(rounds))
print(processes(0.2, 0.9))
print(best_round(rounds))
```
```tests
r = chances([("a", 0.5), ("b", 0.5), ("c", 0.3)]); assert r is not None, "chances returns nothing yet."
assert list(r) == [0.5, 0.25, 0.075], f"Multiply. You have {r}."
assert processes(0.5, 0.75) == 2, f"Two processes with 50% give exactly 75%. You have {processes(0.5, 0.75)}."
assert processes(0.2, 0.9) == 11 and processes(1, 0.9) == 1, f"With 20% you need 11 processes for 90%. You have {processes(0.2, 0.9)}."
assert processes(0, 0.5) is None, "Without a chance, no number is enough. Be careful with a loop without end."
r = best_round([("a", 0.9), ("b", 0.3), ("c", 0.6)]); assert r == "b", f"0.1 more helps most where the chance is the smallest: 0.3 to 0.4 is one third more. You have {r!r}."
assert best_round([("a", 0.95), ("b", 0.95)]) == "a" and best_round([("a", 1.0), ("b", 0.95)]) == "b", "A chance cannot be over 1.0. If equal, take the first."
```
### hints
- The chance of **no** offer in n processes is `(1 - p) ** n`. Count n up until `1 - (1 - p) ** n >= goal`. A tiny `+ 1e-12` protects you from rounding.
- In `best_round`, calculate the product for each changed round, and keep the best one. Replace it only if the new one is more than `1e-9` bigger.
### quiz
? Which answer is the weakest?
+ "It worked well."
- "43 of 50 questions were right."
- "Here I would not use an agent."
@ What is special for AI jobs
> They want to know how you measured.
? You want to use AI in the live coding. What do you do?
+ ask before
- use it in secret
- never speak about it
@ May I use AI in the interview?
> Some companies forbid it, and some want to see it.
? You did not understand the question. What do you do?
+ ask
- answer something else
- say nothing
@ The day itself
> To ask is a part of the job.
### summary
There are several rounds, and each one has its own question behind it. Prepare for this question.
#### What to remember
- Say how you measured. "It worked well" is the weakest answer.
- Ask before you use AI in a live coding.
- If you do not understand, ask. It is a part of the job.

## Explain a concept clearly
### level
very important
### overview
"What is attention?" You know it. But in the interview you speak for four minutes, jump between things, and stop in the middle.

A good answer is short and has a fixed form. You can train it like a sport.
### course
#### The form: what, why, how, limit
1. **What:** one sentence, without other difficult words.
2. **Why:** which problem does it solve?
3. **How:** the idea with one small example.
4. **Limit:** when does it not work, or what does it cost?

Then **stop**. They will ask if they want more. This takes about one minute.
#### An example
```text
What:   RAG means: before the model answers, we search fitting texts and give them to it.
Why:    The model does not know our private documents, and it invents things when it does not know.
How:    We cut the documents into parts, and search the best 5 for the question.
        For "How many holidays do I have?" it finds the page about holidays, and answers from it.
Limit:  If the search does not find the right page, the answer is wrong too. So I measure the search alone first.
```
#### How long is one minute?
Most people speak about 130 words in one minute:

**Example: how long is your answer?**
```python
answer = """RAG means that before the model answers we search fitting texts and give them to it.
The model does not know our private documents, so without this it invents. We cut the documents into parts,
and search the best five for the question. If the search is wrong, the answer is wrong, so I measure the search first."""
words = len(answer.split())
print(words, "words =", round(words / 130 * 60), "seconds")
```
```output
58 words = 27 seconds
```
**Explanation:**
- `split()` cuts the text into words, and `len` counts them: 58.
- 58 / 130 × 60 = 27 seconds.
- This is a good length for a first answer.
#### If you do not know it
Say it directly, and show how you think: "I never used it. I think it is a kind of quantization, because the name contains 4-bit. I would first look at the memory and the quality on my evaluation set." This is much better than inventing. They want to know what you do on a day when you do not know something, and this will be most days.
#### If the question is too open
"Tell me about embeddings." Ask back, or choose: "Do you mean how they are trained, or how I use them in a search? I start with the search."
### solved
Answer in one minute: "What is overfitting?"
```begin
# Write your answer, then say it with a loud voice:
answer = {
    "what": "",
    "why": "",
    "how": "",
    "limit": "",
}
text = " ".join(answer.values())
print(text)
print(round(len(text.split()) / 130 * 60), "seconds")
```
### plan
1. **What:** the model learns the training data by heart, and it is bad on new data.
2. **Why it matters:** the numbers look great during the training, and the product fails.
3. **How do I see it:** training loss goes down, validation loss goes up. Example: a student who learns the answers, but not the idea.
4. **What to do, and its limit:** more data, regularization, stop early. Too much of it, and the model learns nothing (underfitting).
### solution
```python
# four short parts
answer = {
    "what": "The model learns the training data by heart, so it is bad on new data.",
    "why": "The training numbers look great, but users only bring new data.",
    "how": "I see it when the validation loss goes up while the training loss still goes down.",
    "limit": "More data or regularization helps, but too much regularization makes the model too simple.",
}
# join them into one text
text = " ".join(answer.values())
# read it with a loud voice
print(text)
# people say about 130 words in one minute
print(round(len(text.split()) / 130 * 60), "seconds")
```
```output
The model learns the training data by heart, so it is bad on new data. The training numbers look great, but users only bring new data. I see it when the validation loss goes up while the training loss still goes down. More data or regularization helps, but too much regularization makes the model too simple.
26 seconds
```
### practice
1. `seconds(text, speed=130)`: the time to say the text, with `speed` words per minute, rounded to a whole number.
2. `check(answer, hard)`: `answer` is a dict that can have `what`, `why`, `how`, `limit`. `hard` is a set of difficult words (small letters). Return a list of problems, in this order: `missing: PART` for each absent or empty part (in the order what, why, how, limit), `hard word: WORD` for each difficult word in the part `what` (in the order of the text, each one time), `no example` if `how` is there but contains neither `example` nor `like` as a word, and `too long` if all parts together need more than 75 seconds.
```starter
import re

def seconds(text, speed=130):
    pass

def check(answer, hard):
    pass


print(seconds("one two three four five six seven"))
print(check({"what": "Embeddings are latent vectors.", "how": "Like points on a map."}, {"latent"}))
```
```tests
assert seconds("a") is not None, "seconds returns nothing yet."
assert seconds("w " * 130) == 60 and seconds("w " * 13) == 6 and seconds("") == 0 and seconds("w " * 100, 200) == 30, "130 words are 60 seconds."
r = check({"what": "A Latent, latent manifold is a space.", "why": "", "how": "Take a map, for example."}, {"latent", "manifold", "tensor"}); assert r is not None, "check returns nothing yet."
assert list(r) == ["missing: why", "missing: limit", "hard word: latent", "hard word: manifold"], f"An empty part is missing. Each hard word counts one time. You have {r}."
G = {"what": "x", "why": "x", "how": "Unlikely things and examples", "limit": "x"}
assert list(check(G, set())) == ["no example"], f"'Unlikely' and 'examples' are not the words 'like' and 'example'. You have {check(G, set())}."
G["how"] = "Like " + "w " * 160; assert list(check(G, set())) == ["too long"], f"164 words need 76 seconds. You have {check(G, set())}."
G["how"] = "Like " + "w " * 155; assert list(check(G, set())) == [], "159 words need 73 seconds: fine."
assert "no example" not in check({"what": "x"}, set()), "If how is absent, say only that it is missing."
```
### hints
- `round(len(text.split()) / speed * 60)`.
- Words: `re.findall(r"[a-z]+", text.lower())`.
- `answer.get(part, "").strip()` is empty for an absent part and for an empty one.
### quiz
? What is the form of a good answer?
+ what, why, how, limit
- history, formula, joke
- how, how, how
@ The form: what, why, how, limit
> Then stop. They ask if they want more.
? How many words are about one minute?
+ 130
- 30
- 500
@ How long is one minute?
> Most people speak at about this speed.
? You do not know the concept. What do you say?
+ "I never used it", and how you would find out
- an invented answer
- nothing
@ If you do not know it
> They want to see how you think.
### summary
A good answer is short and has a form: what, why, how, limit. Then stop.
#### What to remember
- About 130 words are one minute.
- Give one small example.
- If you do not know: say it, and say how you would find out.

## Tell the story of a project
### level
important
### overview
"Tell me about a project." This question comes almost always, and it is the best one for you: you choose the subject.

Prepare **two** stories: two minutes each, and then the difficult questions that follow.
### course
#### The form of the story
| Part | Time | Content |
|---|---|---|
| Problem | 20 s | who had which problem |
| What I did | 30 s | the solution in two sentences, and what was **your** part |
| Difficult moment | 40 s | one decision or error, and how you found the way |
| Result | 20 s | a number, and how you measured it |
| Next time | 10 s | what you would change |

The difficult moment is the heart. Everybody has a result. The way you think is only visible here.
#### An example
```text
Problem:   New students wait on Discord to understand one rule of the school.
I did:     I built a search that answers from the rules and shows the page. Alone, in three weeks.
Difficult: The first version found only 60% of the right pages. I looked at 20 errors: the students use
           other words than the rules. So I added embeddings to the word search.
Result:    Recall@5 went from 0.60 to 0.90 on 50 real questions.
Next time: I would write the test questions on the first day, and not in the second week.
```
#### Questions that always follow
- Why this tool, and not another one?
- What was the biggest error?
- What happens with 100 times more users?
- Which part did you do, and which part your team?
- How do you know that it is good?

For each tool in your project, prepare one sentence: "I took A and not B, because …". "The tutorial used it" is honest, but then say what you would check today.
#### 42 projects as stories
The project of the subject was the same for everybody. So do not tell the subject. Tell **your** difficult moment: "My gradient was right, but the loss jumped. The mileage was not normalized."
#### Team, and AI help
Say "I" for your part, and "we" for the team. If an AI wrote much of the code, say it simply, and show that you understand and checked it. An exact answer to the next question is the proof.
### solved
A student says: "I did a RAG. I used Python and pgvector and Docker. It was difficult but in the end it worked very well." Repair this story.
```begin
# Write the better story:
story = {
    "Problem": "",
    "I did": "",
    "Difficult": "",
    "Result": "",
    "Next time": "",
}
for part, text in story.items():
    print(part, ":", text)
```
### plan
1. **Problem:** absent. Who needs it?
2. **Tools:** they are at the beginning, but nobody asked. They come later.
3. **"Difficult":** what exactly? Choose **one** moment.
4. **"Very well":** a number, and how it was measured.
### solution
```python
# five parts, and the difficult one is the most interesting
story = [
    ("Problem", "Our club has 300 pages of notes, and nobody finds anything."),
    ("I did", "I built a search with answers and sources."),
    ("Difficult", "It answered old rules. The date was not in the parts, so I added it, and filtered by year."),
    ("Result", "44 of 50 test questions are right. Before the change it was 31."),
    ("Next time", "I would talk with three users before I start."),
]
# take each part
for part, text in story:
    # print the story
    print(f"{part + ':':11}{text}")
```
```output
Problem:   Our club has 300 pages of notes, and nobody finds anything.
I did:     I built a search with answers and sources.
Difficult: It answered old rules. The date was not in the parts, so I added it, and filtered by year.
Result:    44 of 50 test questions are right. Before the change it was 31.
Next time: I would talk with three users before I start.
```
### practice
The parts are `problem`, `did`, `difficult`, `result`, `next`.

1. `timing(story, speed=130)`: `story` is a dict part → text. Return a dict part → seconds (rounded) for the parts that are there, and the key `total`: the seconds of all the words together (rounded one time at the end).
2. `review(story, speed=130)`: return a list of problems, in this order: `missing: PART` (in the order above), `no number in the result` (if `result` is there without a digit), `too long` (total over 150 seconds), `difficult is too short` (if it is there and has less than 20% of all words), `only we` (if the whole story contains the word `we` and never the word `I`; whole words, `We` counts too).
```starter
import re
PARTS = ["problem", "did", "difficult", "result", "next"]

def timing(story, speed=130):
    pass

def review(story, speed=130):
    pass


story = {"problem": "Nobody finds the rules.", "did": "We built a search.", "result": "It works well."}
print(timing(story))
print(review(story))
```
```tests
r = timing({"problem": "w " * 13, "result": "w " * 2}); assert r is not None, "timing returns nothing yet."
assert r == {"problem": 6, "result": 1, "total": 7}, f"13 words = 6 s, 2 words = 0.9 s, together 15 words = 6.9 s. You have {r}."
r = review({"problem": "Nobody finds rules", "did": "We built a search, we did", "result": "It works"}); assert r is not None, "review returns nothing yet."
assert list(r) == ["missing: difficult", "missing: next", "no number in the result", "only we"], f"You have {r}."
S = {"problem": "a b c d", "did": "I built it", "difficult": "x y z", "result": "31 to 44", "next": "talk first now"}
assert list(review(S)) == ["difficult is too short"], f"3 of 16 words are 19%. You have {review(S)}."
S["difficult"] = "x y z we"; assert list(review(S)) == [], f"4 of 17 words are enough, and 'I' is there. You have {review(S)}."
S["difficult"] = "w " * 320; assert list(review(S)) == ["too long"], f"333 words need 154 seconds. You have {review(S)}."
assert "only we" not in review({"problem": "Answers went away"}), "'went' and 'away' are not the word 'we'."
```
### hints
- `len(text.split())` for the words. For `total`, add the words first and round one time.
- `re.search(r"\bI\b", text)` finds the word I, and `re.search(r"\bwe\b", text, re.I)` finds we and We.
- `story.get(part, "").strip()` for absent and empty parts.
### quiz
? What is the heart of the story?
+ the difficult moment
- the list of tools
- the date
@ The form of the story
> There, they see the way you think.
? How do you tell a 42 project?
+ with your own difficult moment
- by reading the subject
- with the grade only
@ 42 projects as stories
> The subject was the same for everybody.
? When do you say "I"?
+ for your own part
- for the work of the team
- never
@ Team, and AI help
> Say "we" for the team.
### summary
Prepare two projects, two minutes for each. The difficult moment is the heart of the story.
#### What to remember
- Order: the problem, what you built, the difficult moment, the result with a number.
- Say "I" for your part, and "we" for the team.
- For a 42 project, tell **your** problem, because the subject is the same for everybody.

## Questions about you
### level
important
### overview
"Tell me about a conflict." "When did you fail?" These questions are not small talk. They want to see how you behave when something is difficult.

You do not need 30 answers. You need five true stories that fit many questions.
### course
#### The form: situation, action, result, lesson
- **Situation:** one or two sentences.
- **Action:** what **you** did, step by step. This is the biggest part.
- **Result:** what happened, if possible with a number.
- **Lesson:** what you do differently since then.

```text
Question:  Tell me about a mistake.
Situation: In a team project I was responsible for the parser, and I was one week late.
Action:    I said nothing for three days. Then I showed the team what was done and what was not,
           and we cut one function. I worked on the rest with another student.
Result:    We finished two days late, and passed.
Lesson:    Now I say it on the first day when something becomes late.
```
#### A real mistake
"I work too much" is not a mistake, and everybody hears it. Take a real one that is not terrible, where you changed something after it.
#### Five stories, many questions
**Example: one story for many questions**
```python
stories = {
    "late parser": {"mistake", "deadline", "team"},
    "learned PyTorch alone": {"learning", "motivation"},
    "evaluation with angry student": {"conflict", "feedback"},
}
question = "conflict"
print([name for name, themes in stories.items() if question in themes])
```
```output
['evaluation with angry student']
```
**Explanation:**
- Each story has a set of themes.
- We keep the stories that have the theme conflict: only one here.
- With five stories, look if a theme is missing.
The usual themes: mistake, conflict, deadline, learning something new, feedback, a decision without enough information, a thing that you are proud of.
#### "Why us?" and "Why AI?"
Say one thing that is true only for this company: a product that you tried, an article of their team. For "Why AI?", tell a moment: "My first model predicted a price from 24 lines of code. I wanted to know what is behind the bigger ones."
#### Money and contract
Look at typical salaries in your city before. If they ask early: "What range do you have for this role?" is polite. You do not need to answer at once to an offer. Ask for it in writing, and for two or three days.
#### Your questions to them
Prepare four, and ask two. How do you know that a new version is better? Who will help me in the first month? What does a good first half year look like?
### solved
They ask: "Tell me about a time when you disagreed with somebody." You have only the story "In a group project, I wanted React and the other person wanted plain HTML." Make it good.
```begin
# Write the better story:
answer = {
    "Situation": "",
    "Action": "",
    "Result": "",
    "Lesson": "",
}
for part, text in answer.items():
    print(part, ":", text)
```
### plan
1. **Not:** "In the end I was right."
2. **Situation:** two weeks, three pages, the other person did not know React.
3. **Action:** I asked for their reason. We wrote down what the page must do. I saw that three pages do not need React.
4. **Result:** plain HTML, finished in 9 days.
5. **Lesson:** first the needs, then the tool.
### solution
```python
# four parts, and the other person is not "stupid"
answer = {
    "Situation": "Two of us, two weeks, three small pages. I wanted React, my partner wanted plain HTML.",
    "Action": "I asked why. They had never used React. We listed what the pages must do, and I saw that HTML was enough.",
    "Result": "We finished in 9 days.",
    "Lesson": "Since then I write down the needs before I talk about tools.",
}
# take each part
for part, text in answer.items():
    # print the answer
    print(f"{part + ':':11}{text}")
```
```output
Situation: Two of us, two weeks, three small pages. I wanted React, my partner wanted plain HTML.
Action:    I asked why. They had never used React. We listed what the pages must do, and I saw that HTML was enough.
Result:    We finished in 9 days.
Lesson:    Since then I write down the needs before I talk about tools.
```
### practice
1. `best_story(stories, themes, used=())`: `stories` is a dict name → set of themes. `themes` is a set of the themes in the question. Return the name of the story with the most themes in common that is not in `used`. If equal, the story with **fewer** themes in total (you save the others), then by name. Without a common theme: `None`.
2. `not_covered(stories, themes)`: the sorted themes for which you have no story.
3. `smallest_set(stories, themes)`: the smallest list of stories that covers all `themes`. Return the names sorted. If several sets have the same size, the first one by alphabet. If it is impossible: `None`.
```starter
from itertools import combinations

def best_story(stories, themes, used=()):
    pass

def not_covered(stories, themes):
    pass

def smallest_set(stories, themes):
    pass


S = {"late parser": {"mistake", "deadline", "team"}, "PyTorch alone": {"learning"}, "angry student": {"conflict", "team"}}
print(best_story(S, {"team"}))
print(not_covered(S, {"mistake", "feedback"}))
print(smallest_set(S, {"team", "learning"}))
```
```tests
S = {"a": {"x", "y", "z"}, "b": {"x"}, "c": {"z", "w"}, "d": {"x"}, "e": {"y", "w", "x", "q"}}
assert best_story(S, {"x"}) is not None, "best_story returns nothing yet."
assert best_story(S, {"x"}) == "b", f"a, b, d and e fit. b and d have the fewest themes, and b is first by name. You have {best_story(S, {'x'})!r}."
assert best_story(S, {"x"}, ["b"]) == "d" and best_story(S, {"x", "z"}) == "a", "Do not take a used story. Two common themes are better than one."
assert best_story(S, {"k"}) is None and best_story(S, {"q"}, {"e"}) is None, "Without a story that fits: None."
r = not_covered(S, {"q", "k", "b2"}); assert r is not None and list(r) == ["b2", "k"], f"You have {r}."
r = smallest_set(S, {"x", "y", "z", "w"}); assert r is not None, "smallest_set returns nothing yet."
assert list(r) == ["a", "c"], f"One story is not enough. ['a', 'c'] and others have two: take the first by alphabet. You have {r}."
assert list(smallest_set(S, {"x"})) == ["a"] and smallest_set(S, {"x", "k"}) is None and list(smallest_set(S, set())) == [], "One theme: the first story by alphabet. An impossible theme: None. No themes: an empty list."
```
### hints
- `min(fitting, key=lambda n: (-len(stories[n] & themes), len(stories[n]), n))`.
- `set().union(*stories.values())` are all the themes that you have.
- Try the sizes 0, 1, 2 …: `for size in range(len(stories) + 1): for names in combinations(sorted(stories), size)`. The first one that covers everything is the answer.
### quiz
? Which part of the story is the biggest?
+ the action, what you did
- the situation
- the introduction
@ The form: situation, action, result, lesson
> Then the result, and what you learned.
? They ask about a mistake. What is a good answer?
+ a real one, and what you changed after it
- "I work too much"
- "I never make mistakes"
@ A real mistake
> Take a mistake that is not terrible.
? They give you an offer. When must you answer?
+ after some days, ask for it in writing
- at once
- never
@ Money and contract
> Two or three days are normal.
### summary
Prepare five true stories. They fit many questions.
#### What to remember
- Order: situation, action, result, lesson. The action is the biggest part.
- For a mistake, choose a real one, and say what you changed after it.
- You can ask for some days before you answer an offer.
