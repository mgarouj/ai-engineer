# Agent Smith :: Using AI in your work

## From AI concepts to daily use
### level
important
### overview
You now know how models and agents work inside. So you can also **use** AI tools better than somebody who only writes wishes in a chat.

Each strange thing that an AI tool does has a reason that you already learned. This lesson connects the two.
### course
#### The concept, and what you do with it
| You learned | So in your work |
|---|---|
| Tokens | Long texts cost time and money. Give the part, not the whole book. |
| Context window | The tool forgets nothing by accident: it is either in the context, or it is not. |
| Pretraining | It knows public things until a date. New versions and your own project are unknown: paste them. |
| Hallucination | It writes what is probable. Ask for the source, and check it. |
| Temperature | Ask two times and you get two answers. One good answer is not a proof. |
| Few-shot examples | Show one example of the form that you want. It is better than ten adjectives. |
| JSON Schema | If a program reads the answer, ask for a fixed form. |
| RAG | Give the documents first, then ask. "Answer only from this text." |
| Agent loop | Give it a command that says right or wrong. Then it can correct itself. |
| Prompt injection | A web page or a file can contain orders. Do not give all permissions. |
| Evaluation set | Keep 10 real tasks. Try each new model on them. |

#### Three kinds of tools
- **Chat:** you copy, and you paste. Good for questions and ideas.
- **Completion in the editor:** it finishes your line. Good for code that you already have in your head.
- **Coding agent:** it reads files, changes them and runs commands. Good for tasks with a check, like a test.

#### Which one for which task?
Ask two questions. **How do I check the result?** And **what happens if it is wrong?**

**Example: does AI save time?**
```python
tasks = [
    ("regex for dates", 20, 3, 0.8),
    ("rename in 40 files", 60, 5, 0.9),
    ("choose the database", 90, 80, 0.5),
]
for name, alone, check, right in tasks:
    with_ai = 2 + check + (1 - right) * alone
    print(f"{name:22} alone {alone:3} min   with AI {with_ai:5.1f} min")
```
```output
regex for dates        alone  20 min   with AI   9.0 min
rename in 40 files     alone  60 min   with AI  13.0 min
choose the database    alone  90 min   with AI 127.0 min
```
**Explanation:**
- With AI: 2 minutes to ask + the time to check + the chance of an error × the time alone.
- For the regex: 2 + 3 + 0.2 × 20 = 9 minutes, and not 20.
- For the database, checking takes 80 minutes. So it is slower with AI: 127.
The numbers are invented, but the rule is real: AI helps when **checking is much faster than doing**.
#### What stays your work
Choosing the problem, deciding between two ways, and saying "this is good, I answer for it". Your name is on the commit, and not the name of the tool.
### solved
A friend says: "The AI is stupid. I asked how to use version 5 of a library, and it gave me functions that do not exist." Which concept explains it, and what should they do?
```begin
question = "How do I open a file with version 5?"
page = "Version 5: open_file(path) is removed. Use load(path, mode='text')."

# write the prompt that the friend should send
prompt = f"""
"""
print(prompt)
```
### plan
1. **What happened:** version 5 is perhaps newer than the training of the model.
2. **Concept:** pretraining stops at a date, and a language model writes what is probable. So it mixes version 4 with invented names. This is hallucination.
3. **Repair:** paste the page of the documentation of version 5, and say "use only these functions". This is RAG by hand.
4. **Check:** run the code. A function that does not exist gives an error at once.
### solution
```python
# the question of the friend
question = "How do I open a file with version 5?"
# a piece of the real page of version 5
page = "Version 5: open_file(path) is removed. Use load(path, mode='text')."
# the rule, the page, and then the question
prompt = f"""Answer only from the text. If it is not there, say so.

<text>
{page}
</text>

Question: {question}"""
# the model reads the new page, not its old memory
print(prompt)
```
```output
Answer only from the text. If it is not there, say so.

<text>
Version 5: open_file(path) is removed. Use load(path, mode='text').
</text>

Question: How do I open a file with version 5?
```
### practice
1. `tokens(text)`: a quick estimate: the number of characters divided by 4, rounded **up**.
2. `choose_files(files, task, window, answer=1000)`: `files` is a list of `(name, text)`, the most important first. The task, the files and `answer` tokens for the reply must fit in `window`. Go through the list, and take each file that still fits (a file that is too big is skipped, and the next can fit). Return the list of the names.
3. `advice(case)`: `case` is a dict of True or False. Return the list of advice, in this order:
   - `new_version` → `paste the documentation`
   - `private_data` → `remove the private data`
   - `exact_numbers` → `let it write code and run it`
   - `can_check` is False or absent → `do it yourself or find a check`
```starter
def tokens(text):
    pass

def choose_files(files, task, window, answer=1000):
    pass

def advice(case):
    pass


print(tokens("Hello, how are you?"))
print(choose_files([("a.py", "x" * 4000), ("b.py", "x" * 9000), ("c.py", "x" * 400)], "Fix it", 2200))
print(advice({"new_version": True, "can_check": True}))
```
```tests
assert tokens("abcde") is not None, "tokens returns nothing yet."
assert [tokens("x" * n) for n in (0, 1, 4, 5, 400)] == [0, 1, 1, 2, 100], f"Round up: 5 characters are 2 tokens. You have {[tokens('x' * n) for n in (0, 1, 4, 5, 400)]}."
F = [("a", "x" * 400), ("b", "x" * 4000), ("c", "x" * 200), ("d", "x" * 4)]
r = choose_files(F, "x" * 40, 1160); assert r is not None, "choose_files returns nothing yet."
assert list(r) == ["a", "c"], f"Task 10 + answer 1000 + a 100 = 1110. b is too big, c (50) fits exactly, d not any more. You have {r}."
assert list(choose_files(F, "x" * 40, 1160, 0)) == ["a", "b", "c"], "With answer=0 there is space for b too."
assert list(choose_files(F, "x" * 40, 500)) == [], "If not even the answer fits, take no file."
r = advice({"exact_numbers": True, "new_version": True, "private_data": True}); assert r is not None, "advice returns nothing yet."
assert list(r) == ["paste the documentation", "remove the private data", "let it write code and run it", "do it yourself or find a check"], f"Keep the order of the text, and an absent can_check counts as False. You have {r}."
assert list(advice({"can_check": True, "private_data": False})) == [], "Nothing is a problem here, so the list is empty."
```
### hints
- Round up without a library: `(len(text) + 3) // 4`.
- `left = window - answer - tokens(task)`, and after each file that you take: `left -= size`.
- `case.get("new_version")` gives `None` if the key is absent, and `None` counts as False.
### quiz
? When does AI help the most?
+ checking is much faster than doing
- doing is faster than checking
- you cannot check the result
@ Which one for which task?
> Always ask: how do I check, and what if it is wrong?
? You use a very new library. What do you give to the AI tool?
+ the documentation, in the message
- nothing, it knows everything
- only the name
@ The concept, and what you do with it
> Its training stopped at a date.
? Who answers for the code of a commit?
+ you
- the tool
- nobody
@ What stays your work
> Your name is on the commit.
### summary
You know how a model works inside, so you can explain the strange things of an AI tool, and avoid them.
#### What to remember
- It helps the most when checking is much faster than doing.
- It does not know new things. Put the documentation in the message.
- Your name is on the commit, so you answer for the code.

## Give a good task to a coding agent
### level
important
### overview
A coding agent does not know what is in your head. "Fix the login" can mean twenty things, and it will choose one.

A good task has four parts: the **goal**, the **place**, the **limits**, and **how to check** that it is finished.
### course
#### The four parts
```text
Goal:       A user who types the wrong password 5 times must wait 10 minutes.
Files:      The login is in src/auth/. Look at rate_limit.py, it already counts requests.
Limits:     No new library. Do not change the table "users".
Done when:  tests/test_login.py passes, with a new test for the 6th try.
```
This is prompt engineering, and nothing magic: you write what a good colleague would ask you anyway.
#### "Done when" is the strongest line
An agent is a loop. With a check it can see its own error and try again. Without a check it stops when the text **sounds** finished.

| Weak | Strong |
|---|---|
| make it faster | `python bench.py` prints less than 200 ms |
| it should look good | the page is not wider than the phone (375 px) |
| fix the bug | this input gives 4, and it should give 5 |

#### Describe the problem, and not only your idea
"Add a cache to `get_user`" is an order. Perhaps the real problem is a missing index in the database. Better: "The page `/users` needs 4 seconds. I think it is `get_user`. First find the reason, and show me the numbers."
#### Show an example
One example says more than a long description:
```text
Write the error messages like this one:
  "The file cars.csv has no column 'km'. Columns: id, mileage, price."
```
#### Say what it may not do
Deleting data, sending messages, a push, new costs: say it before, and also block it with the **permissions** of the tool. A sentence is a wish. A permission is a wall.
### solved
Make this task better: "Write tests for my project."
```begin
# Complete the better task:
task = {
    "Goal": "",
    "Files": "",
    "Limits": "",
    "Done when": "",
}
for name, text in task.items():
    print(name, ":", text)
```
### plan
1. **Goal:** which behavior is important? For example the price calculation, because an error there costs money.
2. **Place:** `src/price.py`, and the style of the existing `tests/test_cart.py`.
3. **Limits:** do not change `src/`. If a test finds an error, report it, and do not "repair" the test.
4. **Done when:** `pytest tests/test_price.py` runs, with the cases 0, negative, and a discount of 100%.
### solution
```python
# the four parts of a good task
task = {
    "Goal": "Tests for the price calculation: normal, 0, negative, discount of 100%.",
    "Files": "src/price.py. Take the style of tests/test_cart.py.",
    "Limits": "Do not change src/. If a test finds an error, tell me.",
    "Done when": "pytest tests/test_price.py runs, and each case has its own test.",
}
# print them, with the names in one column
print("\n".join(f"{name + ':':11} {text}" for name, text in task.items()))
```
```output
Goal:       Tests for the price calculation: normal, 0, negative, discount of 100%.
Files:      src/price.py. Take the style of tests/test_cart.py.
Limits:     Do not change src/. If a test finds an error, tell me.
Done when:  pytest tests/test_price.py runs, and each case has its own test.
```
### practice
A task is a text. Each part is on its own line and starts with its name: `Goal:`, `Files:`, `Limits:`, `Done when:`.

1. `parts(text)`: return a dict with the parts that are there: name → text without spaces at the ends. A line that starts with no name belongs to the part before it (put one space between). Lines before the first part are ignored. Capitals must be exact.
2. `problems(text)`: return a list, in this order:
   - `missing: NAME` for each of the four parts that is absent or empty (in the order above)
   - `vague: WORD` for each of the words `better`, `faster`, `nice`, `clean` in the part `Done when`, if this part contains **no digit** and no `` ` `` sign. Whole words, capitals do not matter, in this order.
```starter
NAMES = ["Goal", "Files", "Limits", "Done when"]

def parts(text):
    pass

def problems(text):
    pass


task = """Goal: The page /users is slow.
Done when: it is faster"""
print(parts(task))
print(problems(task))
```
```tests
T = "Hello!\nGoal:  Wait after 5 tries.\n  Only for 10 minutes.\nFiles: src/auth: login.py\nLimits:\nDone when: `pytest` is nice"
r = parts(T); assert r is not None, "parts returns nothing yet."
assert r.get("Goal") == "Wait after 5 tries. Only for 10 minutes.", f"The second line belongs to Goal, with one space between. You have {r.get('Goal')!r}."
assert r.get("Files") == "src/auth: login.py", f"Cut only at the first ':'. You have {r.get('Files')!r}."
assert set(r) == {"Goal", "Files", "Limits", "Done when"} and r["Limits"] == "", f"'Hello!' is before the first part. Limits is there, but empty. You have {r}."
assert parts("goal: x") == {}, "Capitals must be exact."
r = problems(T); assert r is not None, "problems returns nothing yet."
assert list(r) == ["missing: Limits"], f"Limits is empty. 'nice' is not a problem, because there is a command between ` signs. You have {r}."
r = problems("Done when: Cleaner, FASTER and better."); assert list(r) == ["missing: Goal", "missing: Files", "missing: Limits", "vague: better", "vague: faster"], f"'Cleaner' is not the word 'clean'. You have {r}."
assert list(problems("Goal: g\nFiles: f\nLimits: l\nDone when: faster than 200 ms")) == [], "With a number, faster is fine."
```
### hints
- For each line, look for a name: `next((n for n in NAMES if line.startswith(n + ":")), None)`.
- `line.split(":", 1)[1].strip()` keeps the other `:` of the line.
- Whole words: `re.findall(r"[a-z]+", text.lower())`, and then `word in list`.
### quiz
? Which end condition is strong?
+ `python bench.py` prints less than 200 ms
- make it faster
- it should be good
@ "Done when" is the strongest line
> The agent can check it, and try again.
? The page is slow. What do you write?
+ the problem, and "first find the reason"
- "add a cache"
- "make it modern"
@ Describe the problem, and not only your idea
> Your idea can be wrong. Describe the problem too.
? The agent must never push. What is the strongest way?
+ block it with the permissions
- write it in the message
- write it in capital letters
@ Say what it may not do
> A sentence is a wish. A permission is a wall.
### summary
The agent does not know what is in your head. Write the goal, the place, the limits, and how to check.
#### What to remember
- The best end condition is a command that the agent can run.
- Describe the problem, and ask for the reason first. Your own idea can be wrong.
- A sentence is a wish. For what must never happen, use the permissions.

## Keep the context clean
### level
important
### overview
A chat of three hours is not a better colleague. The history is full of old files, wrong ideas and failed tries, and the model reads **all of it** at each new message.

You built context management for an agent. Now use the same idea for yourself.
### course
#### What you see when the context is bad
- The tool repeats an idea that you already refused.
- It forgets a rule from the beginning.
- It mixes two tasks.
- It becomes slower and more expensive.

#### Five habits
1. **One task, one conversation.** The new task starts empty.
2. **Correct two times, then start again.** After two wrong tries, the errors are in the context and pull the next answer in their direction. Take what you learned, and write a better first message.
3. **Give the place, not the whole project.** "Look at `src/cart.py`, function `total`" is better than 40 files.
4. **Long outputs outside.** Give the 20 lines of the error, and not the 3,000 lines of the log.
5. **Write a handover.** Before you stop, let the tool write the state in a file: goal, what is done, what failed, what is next.

#### Why "start again" is cheap
**Example: one long chat or three short ones**
```python
def read(messages, size=800):
    return sum(size * n for n in range(1, messages + 1))

one = read(60)
three = 3 * (read(20) + 500 * 20)
print(f"one chat with 60 messages:    {one:,} tokens")
print(f"three chats with 20 messages: {three:,} tokens")
```
```output
one chat with 60 messages:    1,464,000 tokens
three chats with 20 messages: 534,000 tokens
```
**Explanation:**
- For each new message, the model reads all the messages before it again.
- So 60 messages read 1,464,000 tokens.
- Three chats with 20 messages read only 534,000, also with the 500 tokens of the handover each time.
The number of tokens grows with the square of the length. Many tools have a cache that makes old text cheaper, but the model must still pay attention to all of it.
#### A handover that works
```text
Goal: refunds in the shop (see docs/refund.md)
Done: table "refunds", POST /refunds, 6 tests
Failed: sending the email inside the request (timeout). Do not try again.
Next: put the email in the queue (jobs/email.py)
Check: pytest tests/test_refund.py
```
The line **Failed** is the one that people forget. Without it, the next conversation makes the same error.
#### Summaries lose things
Some tools summarize automatically when the window is full. It is useful, but a small rule from the beginning can disappear. Put rules that must always be there in the instruction file of the project (next lesson).
### solved
You asked an agent to repair a test. It changed the wrong function, you corrected it, it changed it back and broke another test. What do you do now?
```begin
# Write the message that you send in a new conversation:
message = """
"""
print(message)
```
### plan
1. **Do not write a third correction.** The context contains two wrong ideas now.
2. **Go back** to the last good commit.
3. **What did I learn?** The error is in `round_price`, and `total` must not change.
4. **New conversation,** with this in the first message.
### solution
```python
# only the things that you learned
learned = {"place": "round_price in src/price.py", "must not change": "total", "failed": "rounding inside total"}
# the goal in one line
print("Goal: tests/test_price.py passes.")
# where to work
print(f"Files: {learned['place']}")
# what to avoid, so the new agent does not make the same mistake
print(f"Limits: do not change {learned['must not change']}. Already tried and wrong: {learned['failed']}.")
```
```output
Goal: tests/test_price.py passes.
Files: round_price in src/price.py
Limits: do not change total. Already tried and wrong: rounding inside total.
```
### practice
1. `read_tokens(sizes)`: `sizes` is the list of the tokens of each message. For each message, the model reads this message and all the ones before. Return the total.
2. `sessions(sizes, limit, handover)`: go through the messages. A conversation is closed **before** a message that would make its tokens bigger than `limit`. Each new conversation (not the first) starts with `handover` tokens, and they count for the limit. A message that is alone too big still goes into its own conversation. Return a list of lists: the messages of each conversation (without the handover).
3. `handover(notes)`: `notes` is a list of `(kind, text)`, with the kinds `goal`, `done`, `failed`, `next`. Return a text with one line per kind, in this order: `Goal: a; b`. Only the **last** goal counts. The same text two times in one kind is written one time. If a kind has nothing, its line is `Failed: nothing`.
```starter
def read_tokens(sizes):
    pass

def sessions(sizes, limit, handover):
    pass

def handover(notes):
    pass


print(read_tokens([100, 100, 100]))
print(sessions([400, 300, 500, 200], 1000, 100))
print(handover([("goal", "refunds"), ("done", "table"), ("next", "email")]))
```
```tests
assert read_tokens([5]) is not None, "read_tokens returns nothing yet."
assert read_tokens([10, 20, 30]) == 100 and read_tokens([]) == 0, f"10 + 30 + 60 = 100. You have {read_tokens([10, 20, 30])}."
r = sessions([400, 600, 500, 300, 200], 1000, 100); assert r is not None, "sessions returns nothing yet."
assert [list(x) for x in r] == [[400, 600], [500, 300], [200]], f"400 + 600 is exactly 1000, so it fits. Then 100 + 500 + 300 = 900, and 200 more is too much. You have {r}."
assert [list(x) for x in sessions([2000, 50, 3000], 1000, 100)] == [[2000], [50], [3000]], f"A message that is too big is alone. No empty conversation. You have {sessions([2000, 50, 3000], 1000, 100)}."
assert list(sessions([], 1000, 100)) == [], "Without messages there is no conversation."
r = handover([("goal", "a"), ("done", "x"), ("goal", "b"), ("done", "y"), ("done", "x"), ("next", "z")]); assert r is not None, "handover returns nothing yet."
assert r == "Goal: b\nDone: x; y\nFailed: nothing\nNext: z", f"You have:\n{r}"
assert handover([]) == "Goal: nothing\nDone: nothing\nFailed: nothing\nNext: nothing", "Without notes, each line says nothing."
```
### hints
- In `read_tokens`, keep a sum of everything before: `history += size`, then `total += history`.
- In `sessions`: close the conversation only if it already has a message.
- `dict.fromkeys(texts)` removes the doubles and keeps the order.
### quiz
? The tool gave two wrong answers. What do you do?
+ start a new conversation with a better message
- write "no" again
- add 40 files
@ Five habits
> The errors in the context pull the next answer in their direction.
? Which line of a handover do people forget?
+ what failed
- the goal
- what is next
@ A handover that works
> Without it, the next conversation makes the same error.
? Where do you put a rule that must always be there?
+ in the instruction file of the project
- in the first message
- in the summary
@ Summaries lose things
> An automatic summary can lose a small rule.
### summary
The model reads the full conversation again for each message. Old errors make the next answers worse.
#### What to remember
- One task, one conversation.
- After two wrong answers, start again with a better message.
- In a handover, write the goal, what is done, what **failed**, and the next step.

## Project instructions and skills
### level
important
### overview
If you explain the same thing in each new conversation, write it in a file one time. The coding agent reads it at the start.

There are three places: **instructions** (always read), **skills** (read when needed) and **tools** (things that it can do).
### course
#### The instruction file
Many coding agents read a file `AGENTS.md` in the folder of the project. Some tools use another name, so look in the documentation of yours. It is a README for the agent:
```text
# Shop
- Install: `uv sync`. Tests: `uv run pytest -q`. Run them after each change.
- Prices are integers in cents. Never use float.
- `src/generated/` is made by a script. Do not edit it.
- Commit messages: one line in English, with a verb first.
```
**What goes in:** commands, rules that the code does not show, traps. **What stays out:** things that the agent sees itself in the code, and long explanations. This file is in the context of **every** task, so each line costs always.

A second file in a subfolder is for this folder only. Usually the file nearest to the changed code counts more.
#### Skills: read only when needed
A **skill** is a folder with a file `SKILL.md`: the way to do one kind of task. The agent sees only the name and the description. If the task fits, it reads the rest.
```text
---
name: new-migration
description: How to change the database. Use when a table or a column is added, removed or renamed.
---
1. Write the migration in `db/migrations/`, with the next number.
2. Run it on a copy: `make db-copy && make migrate`.
3. Write the way back too, and test it.
```
The description decides everything. "Helps with databases" is too vague. Write **when** to use it.
#### Compare the cost
**Example: everything or only what you need**
```python
rules, skill_bodies, descriptions = 600, [2500, 1800, 3000, 2200], 4 * 60
print("everything in one file:", rules + sum(skill_bodies), "tokens in every task")
print("with skills:           ", rules + descriptions, "tokens, and + 2500 if one is needed")
```
```output
everything in one file: 10100 tokens in every task
with skills:            840 tokens, and + 2500 if one is needed
```
**Explanation:**
- In one file: 600 + 2500 + 1800 + 3000 + 2200 = 10100 tokens, in every task.
- With skills: 600 + the four short descriptions (4 × 60) = 840.
- The full text of a skill is read only when the task needs it.
It is the same idea as RAG: do not give everything. Find the part that fits.
#### Tools with MCP
You know MCP from this step. In daily work it connects your agent to the database, the issues or the browser. Each server adds the descriptions of its tools to the context, and new dangers (prompt injection). Connect what you use, and give reading rights first.
#### Rules that must never fail
"Never push to main" in a text is a wish: the model can forget it. A protected branch, a permission or a test in the CI cannot be forgotten.
### solved
Your `AGENTS.md` has 900 lines, and the agent still uses `float` for prices. What do you change?
```begin
lines = {"commands": 12, "real rules": 15, "copy of the README": 300, "recipes": 420, "obvious things": 153}
keep = []          # what stays in the file?
print(sum(lines[k] for k in keep), "lines")
```
### plan
1. **Why:** the important rule is one of 900 lines. The attention goes everywhere.
2. **Cut:** remove what the code already shows. Move the long recipes (release, migration) into skills.
3. **Keep:** about one page. The rule about prices is at the top.
4. **Make it hard:** a test or a type `Cents` finds each `float`. Then the agent sees the error in its loop, and corrects itself.
### solution
```python
# how many lines each part has
lines = {"commands": 12, "real rules": 15, "copy of the README": 300, "recipes": 420, "obvious things": 153}
# what an agent needs each time
keep = ["commands", "real rules"]
# 900 lines before
print("before:", sum(lines.values()), "lines")
# 27 lines after
print("after: ", sum(lines[k] for k in keep), "lines, and the recipes are skills")
```
```output
before: 900 lines
after:  27 lines, and the recipes are skills
```
### practice
1. `read_skill(text)`: the text starts with a line `---`, then lines `key: value`, then a line `---`, then the body. Return a dict `name`, `description`, `body` (without empty space at the ends). Raise a `ValueError` if: the first line is not `---`, the second `---` is absent, `name` or `description` is absent or empty, or the name has something else than `a-z`, `0-9` and `-`, or more than 64 characters.
2. `menu(skills)`: from a list of these dicts, return the text that the agent always sees: one line `- name: description` per skill, sorted by name.
3. `instructions_for(path, files)`: `files` is a list of paths like `AGENTS.md` or `src/api/AGENTS.md`. Return the ones that count for `path`: those in the folder of the file or in a folder above it, from the root to the nearest.
```starter
def read_skill(text):
    pass

def menu(skills):
    pass

def instructions_for(path, files):
    pass


text = """---
name: new-migration
description: How to change the database.
---
1. Write the migration."""
print(read_skill(text))
print(instructions_for("src/api/users.py", ["AGENTS.md", "src/web/AGENTS.md", "src/AGENTS.md"]))
```
```tests
G = "---\nname: pdf-2\ndescription: Read a PDF. Use when: a file ends with .pdf\n---\n\nStep 1\n---\nStep 2\n"
r = read_skill(G); assert r is not None, "read_skill returns nothing yet."
assert r == {"name": "pdf-2", "description": "Read a PDF. Use when: a file ends with .pdf", "body": "Step 1\n---\nStep 2"}, f"The description can contain ':', and the body can contain '---'. You have {r}."
def bad(t):
    try: read_skill(t); return False
    except ValueError: return True
B = {"no --- at the start": "name: a\n---\nx", "no second ---": "---\nname: a\ndescription: b\nx", "no description": "---\nname: a\n---\nx", "empty name": "---\nname:\ndescription: b\n---\nx", "capital in the name": "---\nname: Pdf\ndescription: b\n---\nx", "space in the name": "---\nname: a b\ndescription: b\n---\nx", "name too long": "---\nname: " + "a" * 65 + "\ndescription: b\n---\nx"}
for why, t in B.items(): assert bad(t), f"This should raise a ValueError: {why}."
assert read_skill("---\nname: " + "a" * 64 + "\ndescription: b\n---\n")["body"] == "", "64 characters are allowed, and the body can be empty."
r = menu([{"name": "b", "description": "B.", "body": "secret"}, {"name": "a", "description": "A.", "body": ""}]); assert r == "- a: A.\n- b: B.", f"You have {r!r}."
r = instructions_for("src/api/users.py", ["src/api/AGENTS.md", "docs/AGENTS.md", "AGENTS.md", "src/ap/AGENTS.md", "src/AGENTS.md", "src/api/v2/AGENTS.md"]); assert r is not None, "instructions_for returns nothing yet."
assert list(r) == ["AGENTS.md", "src/AGENTS.md", "src/api/AGENTS.md"], f"From the root to the nearest. src/ap is another folder than src/api. You have {r}."
assert list(instructions_for("main.py", ["src/AGENTS.md"])) == [], "A file in a subfolder does not count for a file above it."
```
### hints
- `lines = text.split("\n")`, then `end = lines.index("---", 1)`: `index` raises a `ValueError` by itself if it finds nothing.
- `re.fullmatch(r"[a-z0-9-]{1,64}", name)` checks the whole name.
- With `PurePosixPath` from `pathlib`: `PurePosixPath(f).parent in PurePosixPath(path).parents`. Sort by the number of parts.
### real
**In this page:** you only read the files. A real coding agent uses them.

1. Take one of your projects and write an `AGENTS.md` with at most 20 lines: commands, two real rules, one trap.
2. Start your coding agent, and ask: "Which commands do you use to test this project?" The answer shows if it read the file.
3. The form of these files is described on [agents.md](https://agents.md/) and [agentskills.io](https://agentskills.io/). The names of the folders are different from tool to tool, so check yours.
4. Each time you correct the agent for the second time with the same sentence, add this sentence to the file. Each month, remove what is not needed any more.
### quiz
? What goes in the file `AGENTS.md`?
+ commands and rules that the code does not show
- the full code
- a long history of the project
@ The instruction file
> It is in the context of every task, so each line costs.
? What does the agent see of a skill at the start?
+ the name and the description
- the full text
- nothing
@ Skills: read only when needed
> So write in the description when to use it.
? "Never push to main" must never fail. What do you do?
+ protect the branch
- write it two times
- put it in a skill
@ Rules that must never fail
> The model can forget a text.
### summary
Write one time what you explain again and again. The agent reads it in each new conversation.
#### What to remember
- **Instructions** (`AGENTS.md`): always read, so keep them short. **Skills:** read only when needed. **Tools:** what it can do.
- The description of a skill must say when to use it.
- A rule that must never fail needs a real protection, like a protected branch.

## Plan first, then small steps
### level
important
### overview
A coding agent can write 1,000 lines in some minutes. If the direction was wrong, you now have 1,000 lines to read and to throw away.

So work in four phases: **look, plan, build, check**. And save after each small step.
### course
#### The four phases
1. **Look:** "Read how the login works. Do not change anything." You see if it understood your project.
2. **Plan:** "Write a plan with the files that you will change, and a check for each step." Now correct the plan: one sentence here saves 500 lines later.
3. **Build:** one step, then the check, then a commit.
4. **Check:** read the diff, run everything, try the real program.

For a small thing (one line, one name) go directly to phase 3. A plan is for work where you do not know all the files.
#### Good questions about a plan
- Which step is the most dangerous? Do it **first**, and not at the end.
- What will not be done?
- Is there something in the project that already does this?
- How do we go back?

#### A commit is a save point
After each good step: commit. If the next step is bad, throw it away without fear. And small commits find errors fast: with 100 commits, a search in the middle needs only 7 tests.

**Example: find the bad commit**
```python
import math
for commits in (8, 100, 1000):
    print(f"{commits:5} commits: at most {math.ceil(math.log2(commits))} tests to find the bad one")
```
```output
    8 commits: at most 3 tests to find the bad one
  100 commits: at most 7 tests to find the bad one
 1000 commits: at most 10 tests to find the bad one
```
**Explanation:**
- Each test cuts the list in half: 8, 4, 2, 1. This is 3 tests.
- `math.log2` counts these cuts, and `ceil` rounds up.
- For 1000 commits, 10 tests are enough.
`git bisect` does this search for you.
#### Work on a branch
Never let an agent work with changes that are not saved. First `git status`: it must be clean. A branch or a **worktree** (a second folder of the same repository) keeps its work away from yours.
### solved
You want to change the login of your app from passwords to links by email. How do you give this to an agent?
```begin
# Write the small steps: (step, how you check it, how dangerous it is)
plan = [
    ("", "", ""),
]
for step in plan:
    print(step)
```
### plan
1. **Look:** where are passwords used? Result: 9 files, and one is the mobile app.
2. **Plan:** (a) table for the links, (b) send the email, (c) page for the link, (d) remove the password. Each one has a test.
3. **Your correction:** (d) comes one month later, because the old mobile app still needs the password. The agent could not know it.
4. **Dangerous first:** (b), because sending emails depends on another company.
5. **Build** b, a, c, with one commit for each.
### solution
```python
# each step has its own check and its own danger
plan = [
    ("send an email with a link", "test with a false mail server", "high"),
    ("table for the links", "migration forward and back", "low"),
    ("page for the link", "an old link is refused", "medium"),
]
# the number starts at 1
for i, (step, check, danger) in enumerate(plan, 1):
    # print the plan
    print(f"{i}. {step:28} check: {check:32} danger: {danger}")
```
```output
1. send an email with a link    check: test with a false mail server    danger: high
2. table for the links          check: migration forward and back       danger: low
3. page for the link            check: an old link is refused           danger: medium
```
### practice
1. `order(steps)`: each step is a dict `name`, `danger` (1 to 3), `needs` (list of names). Return the names in the order of the work: always take, from the steps that are ready (all needs are done), the one with the biggest danger. If equal, the first in the list. A circle or an unknown need raises a `ValueError`.
2. `review(steps)`: each step also has `check` (text) and `files` (list). Return a list of texts, in the order of the steps: `NAME: no check` if the check is empty, and `NAME: too big` if there are more than 5 files (first `no check`, then `too big`).
3. `first_bad(n, works)`: commits have the numbers 0 to n-1. `works(i)` says if commit `i` is good. Commit 0 is good, the last is bad, and after the first bad one all are bad. Return the number of the first bad commit, with at most `ceil(log2(n))` calls of `works`.
```starter
def order(steps):
    pass

def review(steps):
    pass

def first_bad(n, works):
    pass


print(first_bad(100, lambda i: i < 62))
```
```tests
import math
S = lambda n, d, *needs: {"name": n, "danger": d, "needs": list(needs)}
P = [S("a", 1), S("b", 2, "a"), S("c", 3, "b"), S("d", 2), S("e", 2)]
r = order(P); assert r is not None, "order returns nothing yet."
assert list(r) == ["d", "e", "a", "b", "c"], f"At the start, a, d and e are ready. d and e have more danger than a. You have {r}."
def bad(p):
    try: order(p); return False
    except ValueError: return True
assert bad([S("a", 1, "b"), S("b", 1, "a")]) and bad([S("a", 1, "x")]), "A circle and an unknown need should raise a ValueError."
assert P[1]["needs"] == ["a"] and len(P) == 5, "Do not change the steps that you received."
r = review([{"name": "a", "check": "", "files": ["f"] * 6}, {"name": "b", "check": "pytest", "files": ["f"] * 5}, {"name": "c", "check": "  ", "files": []}]); assert r is not None, "review returns nothing yet."
assert list(r) == ["a: no check", "a: too big", "c: no check"], f"5 files are still fine, and a check with only spaces is empty. You have {r}."
for n in (2, 3, 100, 1000):
    for f in {1, n // 2 or 1, n - 1}:
        c = []; r = first_bad(n, lambda i: c.append(i) or i < f); assert r == f, f"With {n} commits, the first bad one is {f}. You have {r}."
        assert len(c) <= math.ceil(math.log2(n)), f"With {n} commits, {math.ceil(math.log2(n))} calls are enough. You made {len(c)}."
```
### hints
- `ready = [s for s in left if all(n in done for n in s["needs"])]`. `max(ready, key=...)` returns the first one if two are equal.
- If `ready` is empty and `left` is not: `ValueError`.
- For the search: `good, bad = 0, n - 1`. While `bad - good > 1`, test the middle. Commits 0 and n-1 are known, so do not test them.
### quiz
? Why do you correct the plan before the code?
+ one sentence here saves 500 lines later
- the plan is shorter to read aloud
- the agent cannot change code
@ The four phases
> If the direction is wrong, all the lines are wrong.
? Which step do you do first?
+ the most dangerous one
- the easiest one
- the last one
@ Good questions about a plan
> If it does not work, you know it early.
? What do you do after each good step?
+ a commit
- a new plan
- a new branch
@ A commit is a save point
> It is a save point. If the next step is bad, throw it away.
### summary
Look, plan, build, check. A mistake in the plan is cheap, and a mistake in 1,000 lines is not.
#### What to remember
- Correct the plan before there is any code.
- Do the most dangerous step first.
- Commit after each good step. It is your save point.

## Give work to subagents
### level
important
### overview
Many coding agents can start **subagents**: helpers with their own context, which give back only a report. You built one in the lesson "Subagents".

This lesson is about the decision: **when** do you use them, and **what** do you write to them?
### course
#### Good work for a subagent
- **Search:** "Where in this project do we send emails?" It reads 50 files, and you get 5 lines.
- **A second look:** a fresh context reviews your diff. It does not know your excuses.
- **Independent parts:** three libraries to compare, five pages to check.
- **Much output:** run the long tests, and report only the failures.

#### Bad work for a subagent
- A small task. Explaining it takes longer than doing it.
- A task that needs everything you discussed in the last hour.
- Two parts that change the **same files**. They write over each other.
- Steps that wait for each other. Then nothing runs at the same time.

#### Reading is easy to share, writing is not
Two subagents that read cannot disturb each other. For writing, each one needs its own files, or its own copy of the project (a git worktree). Then you must merge the results.

**Example: who writes the same file?**
```python
tasks = {"search A": set(), "search B": set(), "new page": {"page.py", "routes.py"}, "new form": {"form.py", "routes.py"}}
names = list(tasks)
for i, a in enumerate(names):
    for b in names[i + 1:]:
        same = tasks[a] & tasks[b]
        if same:
            print(f"not at the same time: {a} and {b}, both write {same}")
```
```output
not at the same time: new page and new form, both write {'routes.py'}
```
**Explanation:**
- Each task has the set of the files that it writes. An empty set means: it only reads.
- `names[i + 1:]` compares each pair one time.
- The new page and the new form both write routes.py, so they cannot work at the same time.
#### The message to a subagent
It knows nothing about your conversation. Write it like a letter to a person who starts today:
```text
Goal:    Find every place where we send an email. I want to move them all into one queue.
Know:    Python project, code in src/. We use the library "mailer", but old code uses smtplib.
Limits:  Read only. Do not look at tests/.
Answer:  A list: file:line, and which library. At most 20 lines. Say what you did not check.
```
The line "I want to move them all" gives the **reason**. With it, the helper also reports the strange cases that you did not think of.
#### The report is not a proof
A subagent can be wrong, like each model. Look at one or two of its results yourself. If it says "all tests pass", ask for the command and the output.
### solved
You must (a) find out why the build is slow, (b) add a field to the form, (c) add the same field to the API, (d) compare two chart libraries. Which work goes to subagents?
```begin
# Write "subagent" or "main agent" for each work:
work = {
    "slow build": "",
    "field in form": "",
    "field in API": "",
    "chart libraries": "",
}
print(work)
```
### plan
1. **(a) and (d)** read much, return little, and are independent: two subagents, at the same time.
2. **(b) and (c)** belong together: the field must have the same name and the same rules. One context makes both.
3. **So:** start (a) and (d), and work on (b) and (c) yourself while they run.
4. **At the end:** a fresh subagent reviews the diff of (b) and (c).
### solution
```python
# name, only reading?, independent?
work = [("slow build", True, True), ("field in form", False, False), ("field in API", False, False), ("chart libraries", True, True)]
# take each work
for name, reads_only, independent in work:
    # both must be true for a subagent. The two fields belong together, so one agent
    # does them
    print(f"{name:16}", "subagent" if reads_only and independent else "main agent")
```
```output
slow build       subagent
field in form    main agent
field in API     main agent
chart libraries  subagent
```
### practice
1. `who(task)`: `task` is a dict. Return `"main"` or `"subagent"`. It is `"main"` if `minutes` is under 5, or `needs_history` is True. Else it is `"subagent"` if `reads_only` or `own_files` is True, and `"main"` if not.
2. `waves(tasks)`: `tasks` is a list of dicts `name`, `reads` (set of files), `writes` (set of files). Two tasks are in **conflict** if one writes a file that the other reads or writes. Each task goes into the first wave that is **after** every earlier task of the list with which it is in conflict. Return the list of the waves (lists of names).
3. `brief(goal, answer, know=(), limits=())`: return the text with the lines `Goal: …`, `Know: …`, `Limits: …`, `Answer: …`. Several entries are joined with `; `. The lines Know and Limits are absent if they are empty. An empty goal or answer raises a `ValueError`.
```starter
def who(task):
    pass

def waves(tasks):
    pass

def brief(goal, answer, know=(), limits=()):
    pass


print(who({"minutes": 20, "reads_only": True}))
print(brief("Find the emails", "file:line, at most 20 lines", limits=["read only"]))
```
```tests
assert who({"minutes": 5, "reads_only": True}) is not None, "who returns nothing yet."
C = [({"minutes": 5, "reads_only": True}, "subagent"), ({"minutes": 4, "reads_only": True}, "main"), ({"minutes": 60, "own_files": True}, "subagent"), ({"minutes": 60, "own_files": True, "needs_history": True}, "main"), ({"minutes": 60}, "main")]
for t, w in C: assert who(t) == w, f"who({t}) should be {w!r}. You have {who(t)!r}."
T = lambda n, r="", w="": {"name": n, "reads": set(r.split()), "writes": set(w.split())}
r = waves([T("a", "x y"), T("b", "x"), T("c", "", "z")]); assert r is not None, "waves returns nothing yet."
assert [list(w) for w in r] == [["a", "b", "c"]], f"Two tasks that only read x are not in conflict. You have {r}."
r = waves([T("a", "", "x"), T("b", "x", "y"), T("c", "q"), T("d", "", "x"), T("e", "y")]); assert [list(w) for w in r] == [["a", "c"], ["b"], ["d", "e"]], f"b reads what a writes. d writes what b reads. e reads what b writes. You have {r}."
assert list(waves([])) == [], "Without tasks there is no wave."
r = brief("G", "A", ["k1", "k2"], ["l"]); assert r == "Goal: G\nKnow: k1; k2\nLimits: l\nAnswer: A", f"You have {r!r}."
assert brief("G", "A") == "Goal: G\nAnswer: A", "Empty parts have no line."
for a in (("", "A"), ("G", " ")):
    try: brief(*a); ok = False
    except ValueError: ok = True
    assert ok, "An empty goal or an empty answer should raise a ValueError."
```
### hints
- Conflict of a and b: `a["writes"] & (b["reads"] | b["writes"]) or b["writes"] & a["reads"]`.
- Keep the number of the wave of each task: `max((wave[t] + 1 for each earlier t in conflict), default=0)`.
- `if not goal.strip(): raise ValueError(...)`.
### real
**In this page:** you only planned the work. Now do it with your coding agent.

1. Look in its documentation for "subagents" or "parallel agents". The name and the way to start them are different in each tool. Often you can simply write: "Use a subagent for this search."
2. First try: "Use a subagent to find every place where this project reads an environment variable. Read only. Report file and line."
3. Second try: after a change, "Use a fresh subagent to review the diff. Do not tell it what I think of it."
4. Compare the use of tokens with and without the subagent, if your tool shows it. Many small subagents are often the most expensive way.
### quiz
? Which work is good for a subagent?
+ find all the places where emails are sent
- change one word
- a task that needs the full conversation
@ Good work for a subagent
> It reads 50 files, and you get 5 lines.
? Two subagents must write at the same time. What do they need?
+ their own files, or their own copy
- the same file
- the same name
@ Reading is easy to share, writing is not
> Else they write over each other.
? Why do you give the reason of the task?
+ the helper also reports strange cases
- the text looks longer
- the model needs a story
@ The message to a subagent
> It knows nothing about your conversation.
### summary
Use a helper when it must read a lot and you need only a short answer.
#### What to remember
- Good work: search in many files, or independent parts.
- The helper knows nothing. Write the goal, the reason, the place and the form of the report.
- Two helpers that write need their own files, or their own copy.

## Check what the AI wrote
### level
very important
### overview
Code from an AI looks good. The names are clear, the comments are polite, and it can still be wrong. The danger is exactly this: it **looks** finished.

The one who commits it is responsible. So you need a fast and honest way to check.
### course
#### The order of the check
1. **Run it.** The real program, and not only the tests.
2. **Read the diff.** Start with the tests: what do they really check?
3. **Ask "what if":** empty, zero, two times, very big, no network.
4. **Explain it.** If you cannot say why a line is there, do not commit it.

#### Typical errors
| What you see | Why it happens |
|---|---|
| A function or a library that does not exist | hallucination: the name is probable |
| The test was changed, not the code | the goal was "make the tests pass" |
| `except Exception: pass` | the error is hidden, and the output looks good |
| A second function that does the same as an old one | it did not see the old one |
| Changes in files that you did not name | the task had no limits |
| Old way to use a library | the training stopped before the new version |

#### Libraries that do not exist
Before you install a library that an AI names, look at it: does it exist, who makes it, how old is it, how many people use it? Attackers publish bad libraries under names that models often invent.

**Example: which libraries does the code use?**
```python
import ast

text = "import numpy as np\nfrom fast_json_magic import loads\nimport os.path"
names = set()
for node in ast.walk(ast.parse(text)):
    if isinstance(node, ast.Import):
        names |= {a.name.split(".")[0] for a in node.names}
    elif isinstance(node, ast.ImportFrom) and node.level == 0:
        names.add(node.module.split(".")[0])
print("look at each one:", sorted(names))
```
```output
look at each one: ['fast_json_magic', 'numpy', 'os']
```
**Explanation:**
- `ast.walk` goes through all the parts of the code.
- `import os.path` and `from x import y` are two different forms, so there are two cases.
- `split(".")[0]` keeps the first name: os.
- You do not know fast_json_magic? Then look at it before you install it.
#### Private data
What you paste into a tool leaves your computer, except if the model runs locally. Never paste passwords, keys or data of customers. At work, ask which tools are allowed. In a file `.env`, the agent does not need the values, only the names.
#### More risk, more control
A script for one day: run it and look at the result. Payment, login, deleting, data of people: read each line, write the tests yourself, and let a person review it.
### solved
An agent says: "All tests pass now." The diff shows this. Do you accept it?
```text
- assert total([10, 20], discount=0.1) == 27
+ assert total([10, 20], discount=0.1) is not None
```
```begin
def total(prices, discount):
    return sum(prices) + sum(prices) * discount

# write the old test and the new test here. Which one finds the error?
```
### plan
1. **What changed?** The test, and not the code.
2. **What does the new test check?** That there is a result. 999 would pass too.
3. **So** the error is still there, and now nobody sees it.
4. **Do:** put the old test back, and write: "Do not change the tests. The expected value 27 is right: 30 minus 10%."
### solution
```python
# the price after the discount
def total(prices, discount):
    return sum(prices) + sum(prices) * discount      # the error: plus in place of minus

# it passes, because 33 is not None
print("weak test:", total([10, 20], 0.1) is not None)
# it fails, and shows the error
print("real test:", total([10, 20], 0.1) == 27)
```
```output
weak test: True
real test: False
```
### practice
1. `new_libraries(code, known)`: return the sorted list of the libraries (first part of the name, like `os` for `os.path`) that the code imports and that are not in the set `known`. Relative imports (`from . import x`) do not count.
2. `test_changes(before, after)`: two versions of a test file. Return a dict `removed`: sorted names of the functions `test_…` that are absent in `after`, and `weaker`: sorted names of those that are in both, but have **fewer** `assert` than before.
3. `hidden_errors(code)`: the sorted line numbers of each `except` whose body is **only** `pass`.
```starter
import ast

def new_libraries(code, known):
    pass

def test_changes(before, after):
    pass

def hidden_errors(code):
    pass


print(new_libraries("import os, magicjson\nfrom torch.nn import Linear", {"os", "torch"}))
```
```tests
C = "import os.path, zeta as z\nfrom alpha.beta import c\nfrom . import mine\nfrom .x import y\ndef f():\n    import inner\n# import comment\ns = 'import text'"
r = new_libraries(C, {"os"}); assert r is not None, "new_libraries returns nothing yet."
assert list(r) == ["alpha", "inner", "zeta"], f"Look inside functions too, but not in comments, texts and relative imports. You have {r}."
B = "def test_a():\n    assert 1\n    assert 2\ndef test_b():\n    for i in x:\n        assert i\ndef test_c():\n    assert 1\ndef helper():\n    assert 1\ndef test_d():\n    assert 1"
A = "def test_a():\n    assert 1\ndef test_c():\n    assert 1\n    assert 3\ndef test_d():\n    print('assert')\ndef test_new():\n    pass"
r = test_changes(B, A); assert r is not None, "test_changes returns nothing yet."
assert {k: list(v) for k, v in r.items()} == {"removed": ["test_b"], "weaker": ["test_a", "test_d"]}, f"helper is not a test, and test_c became stronger. You have {r}."
E = "try:\n    f()\nexcept ValueError:\n    pass\ntry:\n    g()\nexcept Exception as e:\n    print(e)\nexcept:\n    pass"
r = hidden_errors(E); assert r is not None, "hidden_errors returns nothing yet."
assert list(r) == [3, 9], f"The except of line 7 prints the error, so it is fine. You have {r}."
```
### hints
- `ast.walk(tree)` goes through everything, also inside functions. `ImportFrom` has `level` 0 if it is not relative.
- Functions: `{n.name: n for n in ast.walk(tree) if isinstance(n, ast.FunctionDef) and n.name.startswith("test_")}`. Count the `ast.Assert` with `ast.walk(function)`.
- An except is an `ast.ExceptHandler`: look if `body` has exactly one element, an `ast.Pass`. Its line is `lineno`.
### quiz
? What do you do first with the new code?
+ run the real program
- commit it
- read only the comments
@ The order of the check
> Then read the diff, starting with the tests.
? The AI names a library that you do not know. What do you do before installing?
+ look if it exists, and who makes it
- install it at once
- change its name
@ Libraries that do not exist
> Attackers publish bad libraries under names that models invent.
? What may you never paste into a tool?
+ passwords, keys and data of customers
- the text of an error
- a question
@ Private data
> What you paste leaves your computer.
### summary
Code from an AI looks finished, also when it is wrong. You are responsible, so check it.
#### What to remember
- Run the real program first. Then read the diff, starting with the tests.
- Before you install an unknown library, look if it is real and who makes it.
- Never paste passwords, keys or data of customers.

## Learn with AI and keep your skills
### level
important
### overview
An AI can be the best teacher that you ever had: it has time at 3 in the morning. Or it does the exercise for you, and you learn nothing.

The difference is one question: **who does the thinking?**
### course
#### What a study found
In January 2026, researchers of an AI company published a [small study](https://arxiv.org/abs/2601.20245): developers learned a new Python library, with or without AI. The group with AI got about 17% less in the test after it. Their questions about finding errors were the weakest, and they were not clearly faster.

Not everybody in the AI group was weak: people who asked for **explanations** learned well. People who asked only for the code did not. It is one small study, so do not take the number as a law.
#### The ladder of help
Go up one step only when the step before was not enough:

1. **Alone:** 15 to 20 minutes, with paper.
2. **Question about the idea:** "What does the gradient mean here?"
3. **Hint:** "Do not give me code. Ask me one question that helps."
4. **Look at my code:** "Say in which line the error is, but not how to repair it."
5. **Solution with explanation.** Then close it, and write it again from zero.

#### Sentences that make a teacher
```text
I learn backpropagation. Do not write code for me.
Ask me one question at a time, from easy to difficult.
If my answer is wrong, give a small example that shows it, and let me try again.
At the end, tell me which two things I should repeat.
```
Another good one: "I explain it to you now. Say only where I am wrong or not exact."
#### At 42
Your subject and your campus have rules about AI. Read this chapter **first**: it always wins. The evaluation is by people: you must explain each line. And in an exam there is no AI at all. So write your projects in a way that you could do again alone.
#### At work it is different, but not completely
There you use AI for speed, and this is right. But keep one skill sharp: finding an error alone. You need it exactly when the AI does not find it either.
#### Remember with spaces
What you repeat after 1, 3, 7, 14 and 30 days stays:

**Example: when to repeat**
```python
from datetime import date, timedelta

start = date(2027, 1, 4)
for days in (1, 3, 7, 14, 30):
    print("repeat on", (start + timedelta(days=days)).strftime("%d %B"))
```
```output
repeat on 05 January
repeat on 07 January
repeat on 11 January
repeat on 18 January
repeat on 03 February
```
**Explanation:**
- `timedelta(days=...)` adds days to a date.
- `strftime("%d %B")` writes the day and the name of the month.
- The dates are far from each other at the end, because you forget more slowly each time.
The page [Practice the interview](interview.html) works in this way: weak questions come back first.
### solved
You are stuck in your multilayer perceptron: the loss does not go down. You have an AI chat open. What do you write?
```begin
# Write the message that you send to the AI:
message = """
"""
print(message)
```
### plan
1. **Not:** "Here is my code, repair it." You get a working file, and no idea why.
2. **First alone:** test one small thing. Does the gradient agree with the numeric one? You know this check from step 3.
3. **Then a question about the idea:** "My loss stays at 0.69 with two classes. What does this number say?"
4. **The answer:** 0.69 = ln 2: the network always says 50%. Now you search the reason yourself: perhaps all weights start with 0.
### solution
```python
# the maths functions of Python
import math
# two classes without any learning: 0.69. Give this number to the AI with your own try
print("loss if the network always says 50%:", round(-math.log(0.5), 2))
# the same for three classes: compare it with your loss
print("loss if it always says 33% (three classes):", round(-math.log(1 / 3), 2))
```
```output
loss if the network always says 50%: 0.69
loss if it always says 33% (three classes): 1.1
```
### practice
1. `help_level(minutes, tries, exam=False)`: `minutes` = time alone, `tries` = number of your own different tries. Return: `"none"` in an exam. `"alone"` if minutes are under 15 or there is no try. `"hint"` with 1 or 2 tries. `"look at my code"` with 3 or 4. `"solution"` from 5.
2. `teacher_prompt(subject, code=False)`: return a text of three lines: `I learn SUBJECT.`, then `Do not write code for me.` (or `Small examples of code are fine.` if `code` is True), then `Ask me one question at a time.`
3. `plan_reviews(cards, today)`: `cards` is a dict name → `(day, streak)`: the day of the last review (a number) and how many times it was right in a row. The next review is after 1, 3, 7, 14 or 30 days for the streaks 0, 1, 2, 3 and 4 or more. Return the names that are due today or before, the most late first. If equal, by name.
```starter
def help_level(minutes, tries, exam=False):
    pass

def teacher_prompt(subject, code=False):
    pass

def plan_reviews(cards, today):
    pass


print(help_level(20, 1))
print(plan_reviews({"softmax": (10, 0), "adam": (3, 2), "dropout": (10, 1)}, 11))
```
```tests
assert help_level(20, 1) is not None, "help_level returns nothing yet."
C = [((99, 9, True), "none"), ((14, 9), "alone"), ((60, 0), "alone"), ((15, 1), "hint"), ((15, 2), "hint"), ((15, 3), "look at my code"), ((15, 4), "look at my code"), ((15, 5), "solution")]
for a, w in C: assert help_level(*a) == w, f"help_level{a} should be {w!r}. You have {help_level(*a)!r}."
r = teacher_prompt("attention"); assert r == "I learn attention.\nDo not write code for me.\nAsk me one question at a time.", f"You have {r!r}."
assert teacher_prompt("a", True).split("\n")[1] == "Small examples of code are fine.", "With code=True the second line is different."
K = {"new": (10, 0), "b": (4, 2), "a": (4, 2), "old": (0, 3), "strong": (0, 9), "later": (10, 1)}
r = plan_reviews(K, 14); assert r is not None, "plan_reviews returns nothing yet."
assert list(r) == ["a", "b", "new", "later", "old"], f"a and b were due on day 11, new too, later on day 13, old on day 14, strong on day 30. You have {r}."
assert "strong" in plan_reviews(K, 30) and list(plan_reviews({}, 5)) == [], "A streak of 9 waits 30 days, like a streak of 4."
```
### hints
- Write the cases of `help_level` from the strongest to the weakest: first the exam, then alone.
- `days = [1, 3, 7, 14, 30][min(streak, 4)]`, and the review is due on `day + days`.
- Sort by a tuple: `sorted(names, key=lambda n: (due[n], n))`.
### quiz
? You are blocked in an exercise. What do you do first?
+ try alone for 15 to 20 minutes
- ask for the solution
- stop learning
@ The ladder of help
> Then a question about the idea, and then a hint.
? What do you read first at 42 about AI?
+ the rules of your subject and your campus
- the price of the tools
- the code of a friend
@ At 42
> They always win, and you must explain each line.
? How do you remember for a long time?
+ repeat after 1, 3, 7, 14 and 30 days
- read it 10 times today
- never repeat
@ Remember with spaces
> Repeat with spaces.
### summary
Use AI as a teacher, and not as a person who does your exercises. Who does the thinking learns.
#### What to remember
- Try alone for 15 to 20 minutes. Then ask about the idea, and then for a hint.
- At 42, read the rules of your subject and your campus first. You must explain each line.
- Repeat after 1, 3, 7, 14 and 30 days.
