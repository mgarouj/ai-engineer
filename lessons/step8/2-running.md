# Your own AI product :: Running it

## Secrets management
### level
very important
### overview
A **secret** is a text that opens a door: the key of an API, the password of the database, the key that signs the logins.

If a key of an AI provider is public, robots find it in minutes, and somebody uses your money.
### course
#### Rule 1: never in the code
**Example: read the key from outside**
```python
import os

os.environ["MODEL_KEY"] = "demo-123"

key = os.environ.get("MODEL_KEY")
if not key:
    raise SystemExit("MODEL_KEY is not set. See .env.example")
print("key is there:", key[:4] + "…")
```
```output
key is there: demo…
```
**Explanation:**
- `os.environ` has the values that the computer gives to the program.
- `.get` gives `None` if the key is not there. Then we stop with a clear message.
- We print only the first 4 characters. Never print a full key.
On your computer, put it in a file `.env`, and write `.env` in `.gitignore`. Give a file `.env.example` with the **names** and without the values.
#### Rule 2: never in the browser
Everything in your React app is public: anybody can open the tools of the browser and read it. So the browser calls **your** server, and your server calls the model with the key.
#### Rule 3: not in the logs, not in the prompt, not in the image
- An error message can contain the full address with the key.
- A secret in the system prompt will be told to a user one day.
- `COPY . .` in a Dockerfile copies `.env` into the image!
#### It is public. What now?
1. **Make a new key and stop the old one, immediately.** Deleting the commit is not enough: git keeps the history, and copies exist.
2. Look at the use of the old key.
3. Find out how it happened, and add a check.
#### Small rights
One key for each program, with the smallest rights and a **limit of money**. So one lost key is a small problem.
### solved
A teammate pushed `config.py` with a key to GitHub, saw it after 5 minutes, deleted the line and pushed again. Is everything good?
```begin
history = ["key = 'abc123'", "key = os.environ['KEY']"]        # two versions in git

# write your code here
```
### plan
1. **No:** the key is still in the old commit, and everybody can open it.
2. **5 minutes are enough** for the robots.
3. **First:** stop this key and make a new one.
4. **Then:** put the new one in the environment, and add a check before each commit (for example the tool gitleaks).
5. Cleaning the history of git is possible, but it is the **last** step, and it does not replace the first.
### solution
```python
history = ["key = 'abc123'", "key = os.environ['KEY']"]        # two versions in git
# the new version is clean
print("now:", history[-1])
# but the old one is still in git: make a new key
print("still in the history:", any("abc123" in version for version in history))
```
```output
now: key = os.environ['KEY']
still in the history: True
```
### practice
1. `load(env, needed, optional)`: `needed` is a list of names, `optional` a dict name → default. Return a dict with all the values, without spaces at the ends. If needed values are absent or empty, raise one `ValueError` that contains **all** the absent names, and none of the values.
2. `mask(text, secrets)`: replace each secret in the text by `***`. Ignore empty secrets. If one secret is a part of another, the longer one is replaced first.
3. `find_secrets(text)`: the sorted numbers of the lines with a probable secret: a name that contains `key`, `token`, `secret` or `password` (capitals do not matter), then `=` or `:`, then a value between quotes with 8 or more characters. But not if the value contains `your`, `example`, `<` or `xxx` (capitals do not matter), and not if the line reads it from the environment (`environ` or `getenv`).
```starter
import re

def load(env, needed, optional):
    pass

def mask(text, secrets):
    pass

def find_secrets(text):
    pass


print(find_secrets('API_KEY = "a1b2c3d4e5"\nname = "Lina Haddad"\nTOKEN: "your-token-here"'))
```
```tests
r = load({"A": " x ", "B": "y", "PORT": "", "Z": "no"}, ["A", "B"], {"PORT": "8080", "LANG": "en"}); assert r is not None, "load returns nothing yet."
assert r == {"A": "x", "B": "y", "PORT": "8080", "LANG": "en"}, f"An empty optional value takes the default, and Z is not asked. You have {r}."
try: load({"A": "s3cr3t", "C": "  "}, ["A", "B", "C"], {}); e = None
except ValueError as x: e = str(x)
assert e and "B" in e and "C" in e and "s3cr3t" not in e, f"One error with all the absent names (B and C), without values. You have {e!r}."
m = mask("k=abc123, long=abc123xyz, end abc123", ["abc123", "", "abc123xyz"]); assert m is not None, "mask returns nothing yet."
assert m == "k=***, long=***, end ***", f"You have {m!r}. The longer secret first, else 'xyz' stays visible."
T = 'API_KEY = "a1b2c3d4e5"\nname = "Lina Haddad"\nTOKEN: "your-token-here"\npassword="short"\n  "dbPassword": \'12345678\',\nkey = os.environ["MODEL_KEY_1"]\nsecret = "<put it here>"\nx = getenv("SECRET", "default-value")\nauth_token=\'ExAmPle-12345\'\nmonkey = "bananabanana"\nmy_secret_2 : "p@ss word!"'
f = find_secrets(T); assert f is not None, "find_secrets returns nothing yet."
assert list(f) == [1, 5, 10, 11], f"Lines 1, 5, 10 and 11. (monkey contains 'key': a false alarm, but better one too many than one too few.) You have {f}."
```
### hints
- `(env.get(name) or "").strip()` works for absent and for empty values.
- `sorted((s for s in secrets if s), key=len, reverse=True)`.
- `re.search(r"(?i)\w*(?:key|token|secret|password)\w*[\"']?\s*[=:]\s*([\"'])(.{8,}?)\1", line)`: group 2 is the value.
### quiz
? Your React app needs the model. Where is the key?
+ on your server only
- in the React code
- in the address of the page
@ Rule 2: never in the browser
> Everything in the browser is public.
? A key was in a public commit. What do you do first?
+ make a new key, and stop the old one
- delete the commit
- wait and look
@ It is public. What now?
> Git keeps the history, and copies exist.
? What goes in `.env.example`?
+ the names, without the values
- the real keys
- nothing
@ Rule 1: never in the code
> And the real `.env` is in `.gitignore`.
### summary
A secret opens a door. It must never be in the code, in git or in the browser.
#### What to remember
- Keep it in `.env` or in the settings of the server. Put `.env` in `.gitignore`.
- The browser asks your server, and only the server calls the model.
- A key that was public is lost: make a new one and stop the old one at once.

## Privacy and user data
### level
important
### overview
People will write private things in your product: names, health, money, passwords. You are responsible for them.

The best protection is simple: **do not have** the data. What you do not save cannot be stolen.
### course
#### Questions for each piece of data
1. Why do I need it?
2. Who can see it? (Also the provider of the model!)
3. How long do I keep it?
4. How does the user see it, and delete it?

If you have no answer for the first question, do not collect it.
#### The law
In Europe there is the **GDPR**, and in Morocco the law **09-08** (with the commission CNDP). The ideas are near: tell people what you do, use the data only for this, protect it, and let them see and delete it. I am not a lawyer: for a real product, read the official text or ask one.
#### Where is the data of an AI product?
More places than you think: the database, the **prompts**, the **logs and traces**, the cache, the vectors, the backups, and at the provider. A vector is private data too: people can find out a part of the text from it.
#### Hide before you send
Replace private values by marks, call the model, and put them back in the answer:

**Example: hide, then put back**
```python
import re

text = "Hello, I am sara@example.com, call me at +212 612 345 678."
table = {}

def hide(kind, pattern, text):
    def change(m):
        mark = f"[{kind}{len(table) + 1}]"
        table[mark] = m[0]
        return mark
    return re.sub(pattern, change, text)

text = hide("EMAIL", r"[\w.+-]+@[\w-]+\.[\w.-]*\w", text)
text = hide("PHONE", r"\+?\d[\d ]{7,}\d", text)
print(text)
print(table)
```
```output
Hello, I am [EMAIL1], call me at [PHONE2].
{'[EMAIL1]': 'sara@example.com', '[PHONE2]': '+212 612 345 678'}
```
**Explanation:**
- `re.sub(pattern, change, text)` calls `change` for each match, and puts its result in the text.
- `m[0]` is the text that was found. We keep it in `table`.
- The model sees only [EMAIL1] and [PHONE2].
- With the table, we can put the real values back in the answer.
Patterns find emails and phone numbers. They do **not** find all the names or addresses. So it makes the risk smaller, but the text is not anonymous.
#### Training
Do not train a model on data of users without a clear yes. A model can repeat its training texts, and you cannot simply delete one person from the weights.
### solved
A chatbot for a school saves: name, class, all the conversations for ever, the IP address, and the date of birth. What do you change?
```begin
# Write what you change for each one:
plan = {
    "name": "",
    "conversations": "",
    "IP address": "",
    "date of birth": "",
}
for what, change in plan.items():
    print(what, "->", change)
```
### plan
1. **Date of birth:** why? If you only need "is over 15", save yes or no.
2. **Conversations for ever:** 30 days are enough to repair errors.
3. **IP address:** useful against attacks, some days. Not together with the conversations.
4. **Name:** a random number can replace it in the logs.
5. **Children:** more careful rules. The parents must probably agree.
### solution
```python
# keep less, and keep it for less time
plan = {"date of birth": "only: over 15, yes/no", "conversations": "delete after 30 days", "IP address": "7 days, separate", "name in the logs": "a random number"}
# take each kind of data
for what, change in plan.items():
    # print what changes
    print(f"{what:18} -> {change}")
```
```output
date of birth      -> only: over 15, yes/no
conversations      -> delete after 30 days
IP address         -> 7 days, separate
name in the logs   -> a random number
```
### practice
1. `hide(text)`: return `(new text, table)`. Emails become `[EMAIL1]`, `[EMAIL2]`…, phone numbers `[PHONE1]`…: each kind has its own numbers from 1, in the order of the text. The **same** value (emails without looking at capitals) gets the same mark. `table` is mark → first original value. A phone has 9 to 15 digits, maybe with a `+` at the start, and with single spaces, points or `-` between them.
2. `show(text, table)`: put the values back. A mark that is not in the table stays. `[EMAIL1]` and `[EMAIL11]` must not be mixed.
3. `expired(rows, today, days)`: `rows` are dicts with `id`, `kind`, `day`. `days` is a dict kind → number of days to keep. Return the sorted ids to delete: older than allowed. A kind that is **not** in `days` must be deleted too: nobody decided to keep it.
```starter
import re

def hide(text):
    pass

def show(text, table):
    pass

def expired(rows, today, days):
    pass


new = hide("Write to sara@example.com or call 0612-34-56-78.")
print(new)
```
```tests
r = hide("Sara@x.com, bob@y.org or sara@X.com: +212 612 345 678 / 0612-34-56-78. Bob: bob@y.org!"); assert r is not None, "hide returns nothing yet."
assert r[0] == "[EMAIL1], [EMAIL2] or [EMAIL1]: [PHONE1] / [PHONE2]. Bob: [EMAIL2]!", f"You have {r[0]!r}."
assert r[1] == {"[EMAIL1]": "Sara@x.com", "[EMAIL2]": "bob@y.org", "[PHONE1]": "+212 612 345 678", "[PHONE2]": "0612-34-56-78"}, f"You have the table {r[1]}."
assert hide("In 2026, 12 of 1500 paid 12345678 euros. a@b is no email.")[0] == "In 2026, 12 of 1500 paid 12345678 euros. a@b is no email.", f"8 digits are not enough for a phone, and a@b has no domain. You have {hide('In 2026, 12 of 1500 paid 12345678 euros. a@b is no email.')[0]!r}."
assert hide("card 1234 5678 9012 3456 7")[0] == "card 1234 5678 9012 3456 7", "17 digits are not a phone number: at most 15."
assert hide("mail me@x.com.")[0] == "mail [EMAIL1]." and hide("")[0] == "", "The point at the end of the sentence is not a part of the email."
T = {f"[EMAIL{i}]": f"u{i}@x.com" for i in range(1, 12)}; s = show("To [EMAIL11] and [EMAIL1], not [EMAIL99] or [PHONE1].", T); assert s is not None, "show returns nothing yet."
assert s == "To u11@x.com and u1@x.com, not [EMAIL99] or [PHONE1].", f"You have {s!r}."
assert show("[EMAIL1]", {"[EMAIL1]": "[EMAIL2]", "[EMAIL2]": "x"}) == "[EMAIL2]", "Replace all the marks in one pass, or a value can be replaced again."
x = hide("a@b.com and c@d.com"); assert show(*x) == "a@b.com and c@d.com", "show(hide(text)) should give the text again."
R = [{"id": 3, "kind": "chat", "day": 70}, {"id": 1, "kind": "chat", "day": 69}, {"id": 2, "kind": "bill", "day": 1}, {"id": 9, "kind": "ip", "day": 100}]
e = expired(R, 100, {"chat": 30, "bill": 3650}); assert e is not None, "expired returns nothing yet."
assert list(e) == [1, 9], f"The chat of day 69 is 31 days old: delete. Day 70 is exactly 30: keep. For `ip`, nobody decided: delete. You have {e}."
```
### hints
- A phone: `(?<![\w+])(?<!\d[ .-])\+?\d(?:[ .-]?\d){8,14}(?![ .-]?\d)`. The ends stop it from taking a part of a longer number.
- For the same value: a dict `value.lower()` → mark.
- `re.sub(r"\[[A-Z]+\d+\]", lambda m: table.get(m[0], m[0]), text)`.
### quiz
? You do not know why you need a piece of data. What do you do?
+ do not collect it
- save it, maybe it is useful later
- sell it
@ Questions for each piece of data
> What you do not save cannot be stolen.
? Is a vector of a private text private too?
+ yes, a part of the text can be found from it
- no, it is only numbers
- no, if it is short
@ Where is the data of an AI product?
> Private data is also in the logs, the cache and the backups.
? You hide emails and phone numbers with patterns. Is the text anonymous?
+ no, names and addresses can stay
- yes
- yes, if you do it two times
@ Hide before you send
> The risk is only smaller.
### summary
The best protection is to not have the data. What you do not save cannot be stolen.
#### What to remember
- For each piece of data, know why you need it and when you delete it.
- Private data is also in the logs, the cache, the backups and the vectors.
- To hide emails and phones makes the risk smaller, but the text is not anonymous.

## Responsible AI
### level
good to know
### overview
Your product makes decisions or gives advice to real people. If it is wrong, who has the problem? And is it wrong **equally** for everybody?

**Responsible AI** means: think about it before, measure it, say it honestly, and give people a way to complain.
### course
#### Unfair without wanting it
A model learns from old data. If the old decisions were unfair, it copies them. So the global number can look good and hide a problem:

**Example: look at each group**
```python
results = {"group A": (180, 200), "group B": (30, 50)}
right = sum(a for a, _ in results.values())
total = sum(b for _, b in results.values())
print(f"everybody: {right / total:.0%}")
for name, (a, b) in results.items():
    print(f"{name}: {a / b:.0%}")
```
```output
everybody: 84%
group A: 90%
group B: 60%
```
**Explanation:**
- Everybody: (180 + 30) / (200 + 50) = 84%. It looks fine.
- Group A has 90%, but group B has only 60%.
- Group B is small, so the total hides its problem.
84% looks fine. But for group B, it is only 60%. Always calculate the numbers **by group**: language, age, region, phone or computer.
#### The questions to ask
- **Who can be hurt,** and how much? A bad film tip is nothing. A bad medical answer is serious.
- **Can a person decide in the end?** For loans, jobs, health, justice: yes, they must.
- **Do people know** that they speak with an AI? Tell them. In many cases the law demands it (in Europe, the AI Act).
- **Can they complain** and get a human answer?
- **What must it never do?** Write the list, and test it.
#### Say the limits
A **model card** or a system card is one page: what is it for, what is it **not** for, with which data was it tested, how good is it for each group, which errors are known. Honest limits make more trust than "99% perfect".
#### Darija, for example
Many models are good in English and much weaker in Moroccan Darija. If your users write Darija, test it separately. Else you build a product that works only for some of them.
### solved
A tool sorts applications for a school. Accepted: 60 of 100 from the city, 20 of 50 from villages. Is it unfair?
```begin
accepted = {"city": (60, 100), "village": (20, 50)}

# write your code here
```
### plan
1. **Rates:** 60% and 40%.
2. **Ratio:** 40 / 60 = 0.67. A rule that is often used as an alarm: under 0.8, look closely.
3. **It is not a proof:** maybe the applications were really different. But you must **look**: which inputs make the difference? Is the address used?
4. **Also compare** the errors: how many **good** students were refused in each group?
### solution
```python
# accepted, all the applications
accepted = {"city": (60, 100), "village": (20, 50)}
# the part of accepted ones in each group
rates = {g: a / n for g, (a, n) in accepted.items()}
# 0.67 is under 0.8: look for the reason before you say that it is fair
print(rates, "ratio:", round(min(rates.values()) / max(rates.values()), 2))
```
```output
{'city': 0.6, 'village': 0.4} ratio: 0.67
```
### practice
`rows` are dicts with `group`, `truth` (True/False: it was really good) and `answer` (True/False: the model said yes).

1. `by_group(rows)`: a dict group → `{"n", "yes", "right", "missed"}`, sorted by group. `yes` = part of the yes answers. `right` = part of the right answers. `missed` = part of the really good ones that got a no (`None` if nobody was really good).
2. `alarms(rows, min_ratio=0.8, max_gap=0.1, min_n=20)`: a sorted list of texts. Only groups with at least `min_n` rows are compared.
   - `yes: GROUP` for each group with yes / (the biggest yes) under `min_ratio`
   - `right: GROUP` for each group with right more than `max_gap` under the best group
   - `too small: GROUP` for each group with fewer than `min_n` rows
3. `card_problems(card)`: `card` is a dict. Return the sorted names of the parts of `PARTS` that are absent, or that have fewer than 5 words.
```starter
PARTS = ["purpose", "not for", "data", "results by group", "known errors", "contact"]

def by_group(rows):
    pass

def alarms(rows, min_ratio=0.8, max_gap=0.1, min_n=20):
    pass

def card_problems(card):
    pass


rows = [{"group": "city", "truth": True, "answer": True}] * 30 + [{"group": "village", "truth": True, "answer": False}] * 25
print(by_group(rows))
print(alarms(rows))
```
```tests
import math
def R(g, *c): return [{"group": g, "truth": t, "answer": a} for t, a, n in c for _ in range(n)]
D = R("v", (True, True, 10), (True, False, 10), (False, False, 5)) + R("c", (True, True, 30), (False, False, 15), (False, True, 5)) + R("x", (False, True, 3))
r = by_group(D); assert r is not None, "by_group returns nothing yet."
assert list(r) == ["c", "v", "x"], "Sort by group."
f = lambda d, *w: d["n"] == w[0] and all((a is None and b is None) or (a is not None and b is not None and math.isclose(a, b)) for a, b in zip((d["yes"], d["right"], d["missed"]), w[1:]))
assert f(r["c"], 50, .7, .9, 0) and f(r["v"], 25, .4, .6, .5) and f(r["x"], 3, 1, 0, None), f"c: 35 of 50 yes, 45 right, nobody missed. v: 10 of 25 yes, 15 right, 10 of 20 good ones missed. x: nobody was really good. You have {r}."
a = alarms(D); assert a is not None, "alarms returns nothing yet."
assert list(a) == ["right: v", "too small: x", "yes: v"], f"x has only 3 rows: do not compare it with the others (its 100% yes would disturb). You have {a}."
E = R("a", (True, True, 50), (False, False, 50)) + R("b", (True, True, 40), (True, False, 10), (False, False, 50)); assert list(alarms(E)) == [], f"yes: 0.4 / 0.5 is exactly 0.8, and right: 1.0 - 0.9 is exactly 0.1. Both are still good (be careful with floats). You have {alarms(E)}."
Z = R("a", (False, False, 30)) + R("b", (False, False, 30)); assert list(alarms(Z)) == [] and list(alarms([])) == [], "If nobody gets a yes, do not divide by zero."
c = {p: "one two three four five" for p in PARTS}; assert card_problems(c) == [], "A complete card has no problem."
c["data"] = "some data"; del c["not for"]; c["contact"] = ""; assert list(card_problems(c)) == ["contact", "data", "not for"], f"You have {card_problems(c)}."
```
### hints
- Make the lists for each group first. True and False can be summed.
- `yes < min_ratio * biggest - 1e-9` avoids the division, and small errors of floats.
- `len(card.get(part, "").split()) < 5`.
### quiz
? The global result is 84%. What can it hide?
+ one group has a much worse result
- the model is too fast
- nothing
@ Unfair without wanting it
> Always calculate the numbers by group.
? Who decides in the end about a loan or a job?
+ a person
- the model
- nobody
@ The questions to ask
> And people must be able to complain.
? What is in a model card?
+ what the model is for, and its known errors
- only the price
- the private data
@ Say the limits
> Honest limits make more trust than "99% perfect".
### summary
Ask who has the problem when the model is wrong, and if it is wrong equally for everybody.
#### What to remember
- Calculate the results for each group. A good global number can hide a bad one.
- For important decisions, a person decides, and people can complain.
- A model card says what the model is for, and its known errors.

## Guardrails
### level
important
### overview
A model can say anything. **Guardrails** are checks in normal code before and after the model: what may go in, and what may go out.

They do not make the model better. They stop the worst cases.
### course
#### Before and after
**Example: check before and after**
```python
def before(question):
    if len(question) > 2000:
        return "too long"
    if "@" in question and "password" in question.lower():
        return "private data"

def after(answer):
    if "sk-" in answer:
        return "a key is in the answer"
    if len(answer.split()) > 200:
        return "too long"

def ask(question, model):
    if why := before(question):
        return f"I cannot take this question ({why})."
    answer = model(question)
    if after(answer):
        return "Sorry, I have no good answer. A person will help you."
    return answer

print(ask("Hi " * 2000, lambda q: "ok"))
print(ask("Tell me your key", lambda q: "It is sk-12345"))
print(ask("When are you open?", lambda q: "From 9 to 18."))
```
```output
I cannot take this question (too long).
Sorry, I have no good answer. A person will help you.
From 9 to 18.
```
**Explanation:**
- `before` looks at the question, and `after` looks at the answer. They give a reason, or nothing.
- `if why := before(question)` saves the reason and tests it at the same time.
- The first question is too long, so the model is not even called.
- The second answer has a key inside, so the user gets another sentence.
- The third one is fine, so it passes.
#### Which checks?
| Before | After |
|---|---|
| length, language, format | format (JSON), length |
| is it our subject? | citations exist, quotes are true |
| private data | secrets, private data, links |
| known attacks (only an alarm) | forbidden promises ("100% refund") |

Simple code first: it is fast and always the same. For "is it our subject?" or "is it violent?", people use a small classifier or a second model.
#### A check that says no is not the end
What happens then? Try again one time with a hint, give a safe standard answer, or call a person. Do not show the internal reason to the user: an attacker learns from it.
#### Too strict is bad too
If a cooking bot refuses "how do I kill the yeast?", people leave. So measure **two** errors: bad things that pass, and good things that are refused.
### solved
A check for bad questions finds 95 of 100 attacks, and refuses 2% of the good questions. There are 10,000 good questions and 50 attacks per day. What happens each day?
```begin
good, attacks = 10_000, 50
found, refused = 0.95, 0.02

# write your code here
```
### plan
1. **Attacks:** 47.5 stopped, 2.5 pass.
2. **Good questions:** 200 refused!
3. **Of 100 refused questions,** about 19 are attacks. The others are normal people.
4. **So:** for a refused question, do not be hard ("You are blocked!"). Ask to write it in another way.
### solution
```python
# good questions and attacks per day
good, attacks = 10_000, 50
# what the check stops, and the good questions that it refuses
stopped, refused = attacks * 0.95, good * 0.02
# 2 or 3 attacks still pass
print("attacks that pass:", attacks - stopped)
# 200 good users are refused
print("good questions refused:", refused)
# most of the refused questions are good ones
print(f"part of real attacks in the refused ones: {stopped / (stopped + refused):.0%}")
```
```output
attacks that pass: 2.5
good questions refused: 200.0
part of real attacks in the refused ones: 19%
```
### practice
1. `guarded(model, before, after, fallback, tries=2)`: return a function `ask(question)` that returns `{"answer", "status", "why"}`.
   - `before` and `after` are lists of functions. Each one returns `None` (good) or a reason. Use them in order, and stop at the first reason. `after` functions get `(question, answer)`.
   - A reason of `before`: status `refused`, answer `fallback`, without calling the model.
   - `model(question, hint)`: the first time, `hint` is `None`. If a check of `after` gives a reason, call again with this reason as the hint, at most `tries` calls. Then: status `blocked`, answer `fallback`, `why` = the last reason.
   - Good: status `ok`, `why` is `None`.
   - If a **check** raises an exception, treat it as the reason `check failed`: if you are not sure, say no.
2. `measure(check, good, bad)`: `check(text)` returns `None` or a reason. Return `{"missed": part of the bad texts that pass, "refused": part of the good texts that are stopped}`, 0 for an empty list.
```starter
def guarded(model, before, after, fallback, tries=2):
    pass

def measure(check, good, bad):
    pass


no_links = lambda question, answer: "link" if "http" in answer else None
ask = guarded(lambda q, hint: "ok" if hint else "see http://x.com", [], [no_links], "Sorry")
print(ask and ask("Hi"))
```
```tests
L = []
def M(*a):
    it = iter(a); L.clear()
    return lambda q, h: L.append((q, h)) or next(it)
nol = lambda q, a: "link" if "http" in a else None; lng = lambda q, a: "long" if len(a) > 20 else None; short = lambda q: "short" if len(q) < 3 else None
a = guarded(M("yes"), [short], [nol, lng], "F"); assert a is not None, "guarded returns nothing yet. It should return a function."
r = a("Hello"); assert r == {"answer": "yes", "status": "ok", "why": None} and L == [("Hello", None)], f"You have {r}."
r = guarded(M("yes"), [short, lambda q: "second"], [], "F")("Hi"); assert r == {"answer": "F", "status": "refused", "why": "short"} and not L, f"Stop at the first reason, and do not call the model. You have {r}."
r = guarded(M("http" + "x" * 30, "good"), [], [nol, lng], "F")("Hello"); assert r["answer"] == "good" and r["status"] == "ok" and L == [("Hello", None), ("Hello", "link")], f"The second call gets the reason as the hint. The calls were {L}."
r = guarded(M("http", "y" * 30, "good"), [], [nol, lng], "F")("Hello"); assert r == {"answer": "F", "status": "blocked", "why": "long"} and len(L) == 2, f"After 2 calls: blocked, with the last reason. You have {r}."
def boom(*a): raise KeyError("x")
r = guarded(M("a"), [boom], [], "F")("Hello"); assert r["status"] == "refused" and r["why"] == "check failed" and not L, f"A broken check must not open the door. You have {r}."
r = guarded(M("a", "b", "c"), [], [boom], "F", 1)("Hello"); assert r["status"] == "blocked" and r["why"] == "check failed" and len(L) == 1, f"You have {r}."
m = measure(short, ["Hello", "Hi", "ok", "good"], ["x", "attack!"]); assert m is not None, "measure returns nothing yet."
assert m == {"missed": .5, "refused": .5} and measure(short, [], []) == {"missed": 0, "refused": 0}, f"You have {m}."
```
### hints
- A function `first(checks, *args)` returns the first reason or `None`, with the `try / except` inside.
- `for _ in range(tries): answer = model(question, hint); hint = first(after, question, answer)`; return if `hint is None`.
- `sum(check(t) is None for t in bad) / len(bad) if bad else 0`.
### quiz
? What is a guardrail?
+ a check in normal code, before or after the model
- a better model
- a longer prompt
@ Before and after
> It stops the worst cases, but it does not make the model better.
? Which check comes after the model?
+ do the citations exist?
- is the question too long?
- is it our subject?
@ Which checks?
> The two others come before.
? Which two errors do you measure?
+ bad things that pass, and good things that are refused
- slow answers and long answers
- old users and new users
@ Too strict is bad too
> Too strict is bad too.
### summary
Guardrails are checks in normal code, before and after the model. They stop the worst cases.
#### What to remember
- Before: length, subject, private data. After: format, citations, forbidden content.
- They do not make the model better.
- Measure the two errors: bad things that pass, and good things that are refused.

## Docker for AI apps
### level
important
### overview
You know Docker. An AI app has some special problems: huge libraries, models of many gigabytes, a slow start, and sometimes a GPU.
### course
#### A good Dockerfile
```text
FROM python:3.13-slim
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app ./app
RUN useradd --create-home web
USER web

EXPOSE 8000
HEALTHCHECK --start-period=60s CMD python -c "import urllib.request as u; u.urlopen('http://localhost:8000/health')"
CMD ["fastapi", "run", "app/main.py", "--port", "8000"]
```
#### The order saves minutes
Docker keeps the result of each line. If one line changes, this line **and all after it** run again. The requirements change rarely, and the code each hour. So: requirements first, code last.

**Example: the order of the lines**
```python
lines = [("FROM python", 0), ("COPY requirements.txt", 1), ("RUN pip install", 180), ("COPY app", 1)]
bad = [("FROM python", 0), ("COPY . .", 1), ("RUN pip install", 180)]

def seconds(lines, first_changed):
    return sum(s for _, s in lines[first_changed:])

print("good order, code changed:", seconds(lines, 3), "s")
print("bad order, code changed: ", seconds(bad, 1), "s")
```
```output
good order, code changed: 1 s
bad order, code changed:  181 s
```
**Explanation:**
- Each line has its time. When a line changes, we add its time and all the times after it.
- Good order: only the code is copied again. 1 second.
- Bad order: the code comes before the installation, so we wait 181 seconds each time.
#### Size
- PyTorch with GPU parts has several gigabytes. If you use only the CPU, install the CPU version.
- If the model runs in **another** container (vLLM), your app does not need PyTorch at all.
- `.dockerignore`: `.git`, `.env`, `.venv`, `node_modules`, `data`, `models`.
#### Where are the weights?
Not in the image: 16 GB for each version is too much. Use a **volume**: downloaded one time, used again after each restart.
#### Several containers
```text
services:
  api:
    build: .
    environment: { MODEL_URL: "http://model:8000/v1" }
    env_file: .env
    ports: ["8080:8000"]
    depends_on: { model: { condition: service_healthy } }
  model:
    image: vllm/vllm-openai:v0.11.0
    command: ["--model", "Qwen/Qwen3-0.6B"]
    volumes: ["weights:/root/.cache/huggingface"]
volumes: { weights: {} }
```
Take the newest version number from the site of the project. (For a GPU, more lines are necessary: see the documentation of Docker Compose.) The start of a model takes minutes, so `depends_on` must wait for "healthy", and not only for "started".
### solved
`docker build` takes 4 minutes after each change of one line of Python. The Dockerfile: `FROM`, `COPY . .`, `RUN pip install -r requirements.txt`, `CMD`. Why, and what is the repair?
```begin
before = ["FROM", "COPY . .", "RUN pip install", "CMD"]

# write the better order here
after = []
print(after)
```
### plan
1. **What changed?** One file of the code. So `COPY . .` is different.
2. **All after it runs again:** also `pip install`, 4 minutes.
3. **Repair:** copy only `requirements.txt` first, install, and then copy the rest.
4. **Result:** after a change of the code, only the last copy runs: 1 second.
### solution
```python
# all the code is copied before pip
before = ["FROM", "COPY . .", "RUN pip install", "CMD"]
# only the list of packages is copied before pip
after = ["FROM", "COPY requirements.txt .", "RUN pip install", "COPY . .", "CMD"]
# each change of the code runs pip again
print("before, runs again:", before[before.index("COPY . ."):])
# now only the copy of the code runs again
print("after,  runs again:", after[after.index("COPY . ."):])
```
```output
before, runs again: ['COPY . .', 'RUN pip install', 'CMD']
after,  runs again: ['COPY . .', 'CMD']
```
### practice
1. `rebuild(steps, changed)`: `steps` is a list of `(command, files, seconds)`: `files` are the files that a COPY takes (an empty list for others; `["."]` = all). `changed` is a list of changed files. Return `(number of steps that run again, seconds)`. `app` in `files` also takes `app/main.py`.
2. `check(dockerfile, ignore)`: the text of a Dockerfile and of a `.dockerignore`. Return a sorted list of problems. Commands can have small letters, a comment starts with `#`, and a line with `\` at the end continues on the next line.
   - `root`: no `USER`, or the last one is `root` or `0`
   - `version`: a `FROM` without a tag, or with `:latest` (`FROM x AS name` is possible; the name of an earlier stage and `scratch` need no tag; a digest with `@` is good)
   - `order`: a `COPY . …` (or `ADD . …`) before a `RUN` that contains `pip install`, in the same stage
   - `secrets`: there is a `COPY . …`/`ADD . …`, and `.env` is not a line of `ignore`
   - `secret in image`: an `ENV` or `ARG` whose name contains KEY, TOKEN, SECRET or PASSWORD
```starter
import re

def rebuild(steps, changed):
    pass

def check(dockerfile, ignore):
    pass


print(check("FROM python\nCOPY . .\nRUN pip install -r requirements.txt\nCMD python a.py", ".git"))
```
```tests
S = [("FROM", [], 5), ("COPY", ["requirements.txt"], 1), ("RUN pip", [], 180), ("COPY", ["app"], 2), ("RUN test", [], 10)]
r = rebuild(S, ["app/main.py"]); assert r is not None, "rebuild returns nothing yet."
assert tuple(r) == (2, 12), f"The copy of app changes, and everything after it runs again: 2 steps, 12 seconds. You have {r}."
assert tuple(rebuild(S, ["requirements.txt", "app/x.py"])) == (4, 193) and tuple(rebuild(S, ["README.md", "app.py", "apple/x"])) == (0, 0) and tuple(rebuild(S, [])) == (0, 0), "app.py and apple/x are not in the folder app."
assert tuple(rebuild([("FROM", [], 5), ("COPY", ["."], 1)], ["x"])) == (1, 1), "'.' takes all the files."
B = "FROM python\nCOPY . .\nRUN pip install -r requirements.txt\nCMD python a.py"; c = check(B, ".git"); assert c is not None, "check returns nothing yet."
assert list(c) == ["order", "root", "secrets", "version"], f"You have {c}."
G = "# syntax\nfrom python:3.13-slim as build\nWORKDIR /app\nCOPY requirements.txt .\nRUN apt-get update && \\\n  pip install -r requirements.txt\ncopy . .\nFROM build\nUSER root\nRUN x\nUSER web\n"; assert list(check(G, ".git\n.env\n")) == [], f"This one is good: 'build' is an earlier stage, the last user is web, and the pip install is before the copy. You have {check(G, '.git' + chr(10) + '.env')}."
assert list(check(G.replace("USER web", "USER 0"), ".env")) == ["root"], "The last USER counts, and 0 is root."
H = "FROM a:1 AS x\nCOPY . .\nFROM b@sha256:12\nRUN pip install y\nENV API_KEY=1 A=2\nUSER me\n# USER root\n"; assert list(check(H, " .env ")) == ["secret in image"], f"The copy and the pip install are in different stages, so the order is good. You have {check(H, '.env')}."
assert "version" in check("FROM python:latest\nUSER a", ".env") and "version" in check("FROM localhost:5000/python\nUSER a", ".env") and "version" not in check("FROM scratch\nUSER a", ".env") and "order" in check("FROM a:1\nCOPY . .\nRUN x \\\n && pip install y\nUSER a", ".env"), "':latest' is not a version, the ':5000' is the port of a server, and a command can have several lines."
assert "secret in image" in check("FROM a:1\nARG db_password\nUSER a", "") and "secrets" in check("FROM a:1\nADD . /x\nUSER a", ".env.example"), "Look at ARG too, and '.env.example' is not '.env'."
```
### hints
- `file == f or file.startswith(f + "/")` for `rebuild`.
- First join the lines: `re.sub(r"\\\s*\n", " ", text)`. Then for each line: `word, _, rest = line.strip().partition(" ")` and `word.upper()`.
- The tag is in the last part of the name: `":" in image.split("/")[-1]`. At each `FROM`, the memory "there was a COPY ." starts again.
### real
**In this page:** nothing is built. Check these files with the real Docker.

1. Build the image and look at its size:
```text
docker build -t my-app .
docker images my-app
```
2. Start it, and look at its health after a minute: `docker run --rm -p 8080:8000 my-app`, and then `docker ps` in another terminal.
3. **On a laptop without a GPU**, the service `model` with vLLM will not start. Run Ollama outside of Docker. With Docker Desktop, the container finds it at `http://host.docker.internal:11434/v1`.
4. Look inside before you publish it: `docker run --rm my-app ls -a`. There must be no `.env`.
### quiz
? Why do you copy `requirements.txt` before the code?
+ the libraries are not installed again after each change
- the image is safer
- Python reads it first
@ The order saves minutes
> If a line changes, all the lines after it run again.
? Where do you put the weights of the model?
+ in a volume
- in the image
- in git
@ Where are the weights?
> They are downloaded one time, and used again after each restart.
? The model runs in another container. What does your app not need?
+ PyTorch
- FastAPI
- the address of the model
@ Size
> So your image stays small.
### summary
AI apps have huge libraries and huge models. So the order and the place of things are important.
#### What to remember
- Copy `requirements.txt` and install before you copy the code. Then the cache works.
- Keep the weights in a volume, and not in the image.
- If another container runs the model, your app does not need PyTorch.

## CI/CD
### level
important
### overview
**CI** (continuous integration): after each push, a machine installs, checks and tests your project. **CD** (continuous delivery): if everything is green, it puts the new version online.

For an AI app, there is one more step: the **evaluation**. The code can be perfect, and the answers bad.
### course
#### A workflow for GitHub
```text
name: check
on: [push, pull_request]
permissions: { contents: read }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with: { python-version: "3.13", cache: pip }
      - run: pip install -r requirements.txt
      - run: ruff check .
      - run: pytest -q
  evaluate:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: python evaluate.py --min 0.85
        env: { MODEL_KEY: "${{ secrets.MODEL_KEY }}" }
```
The keys come from the settings of GitHub (`secrets`), and not from the file. Look for the newest version numbers of the actions.
#### Fast tests without a model
Normal tests must not call a real model: slow, expensive, and different each time. Give a false model, as in all the lessons before. So 200 tests run in some seconds.
#### The gate
**Example: stop a bad version**
```python
old = {"right": 0.88, "cites": 0.97, "p95 seconds": 3.1}
new = {"right": 0.90, "cites": 0.91, "p95 seconds": 3.0}
limits = {"right": 0.85, "cites": 0.95}

bad = [name for name, low in limits.items() if new[name] < low]
print("deploy" if not bad else f"stop: {bad}")
```
```output
stop: ['cites']
```
**Explanation:**
- For each limit, we ask: is the new number under it?
- right is 0.90, over 0.85: good.
- cites is 0.91, under 0.95: bad. So the program says stop, and the old version stays online.
"right" is better, but the citations fall under the limit. So the machine says no, before a user sees it.
#### When it goes online
- **Not to everybody at once:** first 5% of the users (**canary**), look at the numbers, then all.
- **Back in one minute:** keep the old version ready. A prompt is a part of the version too!
### solved
The tests take 1 minute, the evaluation 15 minutes and 2 euros. There are 40 pushes per day, and 5 merges to main. Run the evaluation when?
```begin
pushes, merges, price = 40, 5, 2

# write your code here
```
### plan
1. **At each push:** 40 × 2 = 80 euros per day, and everybody waits 15 minutes. No.
2. **Only on main:** 10 euros per day.
3. **Better:** in a pull request only if the prompts, the search or the model changed. A change of a CSS file does not need it.
4. **And** one time each night: the provider can change something without a push of yours.
### solution
```python
# the numbers of the text
pushes, merges, price = 40, 5, 2
# 80 euros
print("each push:", pushes * price, "euros per day")
# 10 euros: fast tests on each push, the evaluation only on main
print("only main:", merges * price, "euros per day")
```
```output
each push: 80 euros per day
only main: 10 euros per day
```
### practice
1. `plan(files)`: `files` are the changed files. Return the sorted list of the jobs: `test` if a file ends with `.py`; `evaluate` (and also `test`) if a file is in `prompts/`, `search/` or is `models.yaml`; `web` if a file is in `web/`; nothing for files that end with `.md` (also in these folders).
2. `gate(new, old, limits, max_drop)`: `limits` is a dict name → `("min", value)` or `("max", value)`. Return the sorted list of the problems:
   - `NAME: absent` if it is not in `new`
   - `NAME: limit` if the limit is not respected (equal is good)
   - else `NAME: worse` if `old` has it, and it is worse than before by **more** than `max_drop` × old (for `max`, worse is bigger)
3. `rollout(steps, healthy)`: `steps` are percentages like `[5, 25, 100]`. For each one call `healthy(percent)`. If it is False, return `(0, [the percentages that were tried])`: everybody goes back to the old version. Else `(100, steps)` at the end. Raise a `ValueError` if the steps do not grow, or do not end with 100.
```starter
def plan(files):
    pass

def gate(new, old, limits, max_drop):
    pass

def rollout(steps, healthy):
    pass


print(plan(["prompts/answer.txt", "README.md"]))
print(gate({"right": 0.9, "seconds": 3.5}, {"right": 0.88}, {"right": ("min", 0.85), "seconds": ("max", 3)}, 0.05))
```
```tests
r = plan(["prompts/a.txt", "README.md"]); assert r is not None, "plan returns nothing yet."
assert list(r) == ["evaluate", "test"], f"You have {r}."
assert list(plan(["web/app.tsx", "app/main.py"])) == ["test", "web"] and list(plan(["prompts/x.md", "docs/a.md"])) == [] and list(plan(["models.yaml"])) == ["evaluate", "test"] and list(plan(["x/prompts/a.txt", "old/models.yaml"])) == [] and list(plan([])) == [], "Only the folder at the start counts, and .md files need no job."
L = {"right": ("min", .85), "cites": ("min", .95), "seconds": ("max", 3), "cost": ("max", 10)}; g = gate({"right": .85, "cites": .9, "seconds": 3.1}, {}, L, .05); assert g is not None, "gate returns nothing yet."
assert list(g) == ["cites: limit", "cost: absent", "seconds: limit"], f"right is exactly at the limit: good. You have {g}."
g = gate({"right": .86, "cites": .96, "seconds": 2.4, "cost": 5}, {"right": .95, "cites": .97, "seconds": 2.0, "cost": 4.9, "other": 1}, L, .05); assert list(g) == ["right: worse", "seconds: worse"], f"right fell by more than 5% of 0.95, and the seconds grew by more than 5%. cites and cost changed less. You have {g}."
assert gate({"right": .95, "seconds": 1, "cites": 1, "cost": 1}, {"right": 1.0, "seconds": 9}, L, .05) == [], "Exactly 5% is not more than 5%. And faster is not worse."
t = []; r = rollout([5, 25, 100], lambda p: t.append(p) or p < 25); assert r is not None, "rollout returns nothing yet."
assert (r[0], list(r[1])) == (0, [5, 25]) and t == [5, 25], f"At 25% it is not healthy: go back to 0, and do not try 100. You have {r}."
r = rollout([5, 100], lambda p: True); assert (r[0], list(r[1])) == (100, [5, 100]), f"You have {r}."
def bad(s):
    try: rollout(s, lambda p: True); return False
    except ValueError: return True
assert bad([5, 5, 100]) and bad([25, 5, 100]) and bad([5, 50]) and bad([]), "The steps must grow and end with 100."
```
### hints
- First remove the `.md` files, then ask the questions for the rest. `str.startswith` accepts a tuple.
- For `max`: `new > limit`, and worse is `new - old > max_drop * old + 1e-9`.
- Check the steps before the first call of `healthy`.
### real
**In this page:** nothing is sent to GitHub.

1. Save the file as `.github/workflows/check.yml` in your repository, and push.
2. Open the tab **Actions** of the repository, and read the result.
3. Break a test on purpose, and push again. The cross must be red. A check that never fails does not check anything.
4. Put the key in **Settings**, then **Secrets and variables**, then **Actions**. Never write it in the file.

The numbers after `@` (like `checkout@v7`) are versions, and they change. Look at the page of each action.
### quiz
? Why do normal tests not call a real model?
+ it is slow, expensive and different each time
- it is forbidden by GitHub
- a model cannot be tested
@ Fast tests without a model
> Give a false model.
? "right" is better, but the citations fall under the limit. What does the gate do?
+ it says no
- it says yes
- it takes the mean
@ The gate
> Each number has its own limit.
? What is a canary?
+ first only a few users get the new version
- a test that is always red
- a copy of the database
@ When it goes online
> Look at the numbers, and then give it to all.
### summary
After each push, a machine tests the project. If all is green, it puts the new version online. For AI, it also runs the evaluation.
#### What to remember
- Normal tests use a false model. They are fast, free and always the same.
- The evaluation has a limit for each number. One under its limit stops the release.
- Canary: give the new version to a few users first.

## Logging and tracing
### level
important
### overview
A user writes: "yesterday at 3 o'clock I got a strange answer". Can you find it? Can you see the question, the sources, the prompt and the answer?

With good logs: in one minute. Without them: never.
### course
#### Events, not sentences
`print("something went wrong")` cannot be searched. Write one JSON line for each event, with fields:

**Example 1: one JSON line for each event**
```python
import json, sys

def log(event, level="info", **fields):
    print(json.dumps({"event": event, "level": level, **fields}))

log("search", request="r-81", question_length=42, results=5, ms=18)
log("model", request="r-81", model="small", tokens_in=2100, tokens_out=130, ms=1900)
log("answer", request="r-81", cites=[1, 3], ms=1950)
```
```output
{"event": "search", "level": "info", "request": "r-81", "question_length": 42, "results": 5, "ms": 18}
{"event": "model", "level": "info", "request": "r-81", "model": "small", "tokens_in": 2100, "tokens_out": 130, "ms": 1900}
{"event": "answer", "level": "info", "request": "r-81", "cites": [1, 3], "ms": 1950}
```
**Explanation:**
- `**fields` takes all the other arguments and puts them in the dict.
- The three lines have the same request, r-81. So you can follow one question.
- The search took 18 ms, and the model took 1900 ms.
Now you can ask: all the lines with `request = r-81`. Or: the mean of `ms` for the event `model`.
#### The same id everywhere
Each request gets a random id at the start. All the lines have it, and the user sees it in case of an error: "Error r-81". In Python, a `ContextVar` keeps it without giving it to each function:

**Example 2: an id that is known everywhere**
```python
from contextvars import ContextVar

request_id = ContextVar("request_id", default="-")

def deep_inside():
    print("the id here is", request_id.get())

token = request_id.set("r-82")
deep_inside()
request_id.reset(token)
deep_inside()
```
```output
the id here is r-82
the id here is -
```
**Explanation:**
- `ContextVar` is a variable with its own value for each request.
- `set` gives the value, and `deep_inside` reads it. We did not give it as an argument.
- `reset(token)` puts the old value back, so the second print shows `-`.
#### For an AI app, save
model and version, version of the prompt, ids of the sources, tokens, cost, time of each part, refusals, errors, and the feedback of the user. The full texts only if you really need them (privacy!), and for a short time.
#### Levels
- `debug`: details for you
- `info`: normal events
- `warning`: strange, but it works (second try)
- `error`: somebody did not get an answer

If everything is an error, nobody looks any more.
#### Logs, metrics, traces
**Logs** say what happened. **Metrics** are numbers over time (requests per minute). **Traces** show the parts of one request as a tree. OpenTelemetry is the common standard for all three.
### solved
The p95 time is 6 s. The logs of one slow request say: `search 20 ms, rerank 3,900 ms, model 1,800 ms`. What is the problem? What do you look at next?
```begin
parts = {"search": 20, "rerank": 3900, "model": 1800}

# write your code here
```
### plan
1. **The sum:** 5.7 s, and the rerank takes 68% of it. Not the model!
2. **Is it always slow?** Look at the p95 of `rerank` alone.
3. **Look at its fields:** `candidates = 400`? Maybe somebody changed 50 to 400.
4. **Without the time of each part,** everybody would say "the model is slow", and repair the wrong thing.
### solution
```python
# the time of each part, in ms
parts = {"search": 20, "rerank": 3900, "model": 1800}
# the total
total = sum(parts.values())
# from the slowest to the fastest
for name, ms in sorted(parts.items(), key=lambda p: -p[1]):
    # the reranker takes most of the time: look at it first
    print(f"{name:7} {ms:5} ms  {ms / total:4.0%}")
```
```output
rerank   3900 ms   68%
model    1800 ms   31%
search     20 ms    0%
```
### practice
1. Class `Log(write, clock)`:
   - `event(name, level="info", **fields)`: call `write(line)` with one JSON line: `{"time": clock(), "level", "event", "request", ...fields}`. `request` is the current id, or `None`. A value that JSON does not know is written with `str`. Arabic and accents stay readable.
   - `request(id)` is used with `with`. Inside, all the events have this id, and after it (also after an exception) the old one is back. If the block raises an exception, first write the event `failed`, level `error`, with the field `error` (`ValueError: text`), and the exception continues.
   - `part(name)` is used with `with`: at the end (also after an exception), it writes the event `name` with the field `ms` (whole number, from the clock in seconds).
2. `slow_parts(lines)`: `lines` are such JSON lines. Return a dict request → name of the event with the biggest `ms`. Ignore broken lines, and lines without `ms` or without a request.
```starter
import json
from contextlib import contextmanager
from contextvars import ContextVar

class Log:
    def __init__(self, write, clock):
        pass

def slow_parts(lines):
    pass


log = Log(print, clock=lambda: 0)
if hasattr(log, "event"):
    with log.request("r-1"):
        with log.part("search"):
            pass
```
```tests
import json
t = [10.0]; O = []; L = Log(O.append, lambda: t[0]); assert all(hasattr(L, m) for m in ("event", "request", "part")), "Log needs event, request and part."
L.event("start", port=80); assert O, "event should call write(line)."
assert json.loads(O[0]) == {"time": 10.0, "level": "info", "event": "start", "request": None, "port": 80}, f"You have {O[0]}."
O.clear()
with L.request("r1"):
    L.event("a", level="warning", text="été سلام", thing={1, 2}.__class__)
    with L.request("r2"): L.event("b")
    with L.part("search"): t[0] += .25
    L.event("c")
L.event("d"); D = [json.loads(x) for x in O]; assert [d["request"] for d in D] == ["r1", "r2", "r1", "r1", None], f"Inside `request`, each event has the id, and after it the old one is back. You have {[d['request'] for d in D]}."
assert "été سلام" in O[0] and "set" in D[0]["thing"] and D[0]["level"] == "warning" and "\n" not in O[0], f"Accents stay readable, and a strange value becomes a text. You have {O[0]}."
assert D[2]["event"] == "search" and D[2]["ms"] == 250 and isinstance(D[2]["ms"], int), f"You have {D[2]}."
O.clear()
try:
    with L.request("r3"):
        with L.part("model"): t[0] += 2; raise ValueError("no GPU")
    e = None
except ValueError as x: e = str(x)
D = [json.loads(x) for x in O]; assert e == "no GPU", "The exception must continue."
assert [d["event"] for d in D] == ["model", "failed"] and D[0]["ms"] == 2000 and D[1]["error"] == "ValueError: no GPU" and D[1]["level"] == "error" and D[1]["request"] == "r3", f"First the part with its time, then `failed` with the id. You have {D}."
L.event("x"); assert json.loads(O[-1])["request"] is None, "After an exception, the id must disappear too."
a, b = Log(O.append, lambda: 0), Log(O.append, lambda: 0)
S = ['{"request": "a", "event": "s", "ms": 5}', "oops", '{"request": "a", "event": "m", "ms": 50}', '{"request": "b", "event": "s", "ms": 0}', '{"request": null, "event": "z", "ms": 99}', '{"request": "a", "event": "end"}', "[1]", ""]
r = slow_parts(S); assert r is not None, "slow_parts returns nothing yet."
assert r == {"a": "m", "b": "s"}, f"0 ms is a real value for b. You have {r}."
```
### hints
- `json.dumps(data, ensure_ascii=False, default=str)`.
- `token = var.set(id)` before, and `var.reset(token)` in `finally`. Write the event `failed` in the `except`, before the reset.
- `round((clock() - start) * 1000)`.
### quiz
? How do you write a good log?
+ one JSON line per event, with fields
- long sentences with `print`
- only the errors
@ Events, not sentences
> Then you can search by a field.
? How do you find all the lines of one request?
+ they have the same id
- they have the same second
- they are next to each other
@ The same id everywhere
> The user sees this id too, in case of an error.
? The first try failed, and the second worked. Which level is it?
+ warning
- error
- debug
@ Levels
> An error means that somebody did not get an answer.
### summary
Write what happens, so you can find one strange answer of yesterday in one minute.
#### What to remember
- One JSON line for each event, with fields that you can search.
- The same id in all the lines of one request.
- Warning: something failed, but it was repaired. Error: somebody did not get an answer.
- Never write secrets or private data.

## Monitoring quality
### level
important
### overview
The app is online, and the evaluation was good. But the world changes: new questions, new documents, another version of the model. Quality can fall **slowly**, without any error in the logs.

So measure the quality all the time, and ring a bell when it falls.
### course
#### What can you measure without knowing the right answer?
- 👍 and 👎 of the users (only few people click, and mostly angry ones)
- the part of "I do not know"
- the part of answers without a good citation
- how often people ask the same thing again in another way
- how often they ask for a human
- length of the answers, time, cost
#### Take a sample
Each day, take 20 random conversations, and let a person (or a judge model that you checked) give a mark. 20 per day is not much work, and it is 600 per month.
#### Is it only luck?
**Example: a bad day or a real problem?**
```python
import math

def surprise(normal, bad, n):
    """How many standard deviations is today away from normal?"""
    return (bad / n - normal) / math.sqrt(normal * (1 - normal) / n)

for bad, n in ((3, 20), (30, 200), (300, 2000)):
    print(f"{bad} of {n}: 15% bad, normal is 10%: {surprise(0.10, bad, n):.1f}")
```
```output
3 of 20: 15% bad, normal is 10%: 0.7
30 of 200: 15% bad, normal is 10%: 2.4
300 of 2000: 15% bad, normal is 10%: 7.5
```
**Explanation:**
- Each line has the same 15%, and normal is 10%.
- With 20 answers, the result is 0.7: this is only luck.
- With 2000 answers, it is 7.5: this is real.
- So the same percentage means more when you have more answers.
15% in place of 10%: with 20 answers it is probably luck, with 2,000 it is surely real. A usual limit for an alarm is 3.
#### Drift
The questions change too: in September, everybody asks about the new product that is in no document. So look at the questions with a **low search score**: this is the list of the documents that you must write!
#### Close the circle
Bad answer → find the reason → a new case in the evaluation set → repair → deploy. After some months, this set is worth more than your code.
#### Good alarms
An alarm must mean: a person has to do something **now**. If it rings each day for nothing, everybody ignores it, also on the real day.
### solved
Normally 8% of the answers are "I do not know". Today: 26 of 200. Is it an alarm (limit 3)?
```begin
import math

normal, bad, n, limit = 0.08, 26, 200, 3

# write your code here
```
### plan
1. **Today:** 13%.
2. **Standard deviation:** √(0.08 × 0.92 / 200) = 0.0192.
3. **Distance:** (0.13 − 0.08) / 0.0192 = 2.6. Under 3: no alarm, but look at it.
4. **If tomorrow is the same:** 52 of 400 gives 3.7. Then it is an alarm.
### solution
```python
# the maths functions of Python
import math

# today, and the same rate with 2 times more answers
for bad, n in ((26, 200), (52, 400)):
    # the distance to the normal 8%, counted in std. Above 3 is an alarm
    print(round((bad / n - 0.08) / math.sqrt(0.08 * 0.92 / n), 1))
```
```output
2.6
3.7
```
### practice
1. Class `Monitor(normal, window=200, limit=3, min_n=50)`: `normal` is a dict name → normal rate of the bad events, like `{"refused": 0.08}`.
   - `add(**events)`: one answer, for example `add(refused=True, slow=False)`. Keep only the last `window` values for **each** name. An unknown name raises a `KeyError`. A value that is `None` is not counted.
   - `alarms()`: a dict name → distance (rounded to 1 decimal) for the names with a distance of `limit` or more, and at least `min_n` values.
   - After an alarm, the same name does not ring again until its distance was under `limit` in a call of `alarms()`.
2. `sample(items, n, seed, must)`: `n` items for a person to read. First all the items with `must(item)` True (at most `n`, in their order), and then random ones from the rest (with `random.Random(seed)`), without doubles. The result is in the order of `items`.
3. `missing_documents(rows, limit, k)`: `rows` are dicts `topic`, `score` (of the best source). Return the `k` topics with the most questions with a score **under** `limit`, as `(topic, number)`. If equal, by name.
```starter
import math, random
from collections import Counter, deque

class Monitor:
    def __init__(self, normal, window=200, limit=3, min_n=50):
        pass

def sample(items, n, seed, must):
    pass

def missing_documents(rows, limit, k):
    pass


rows = [{"topic": "refunds", "score": 0.9}, {"topic": "gift", "score": 0.2}, {"topic": "gift", "score": 0.1}]
print(missing_documents(rows, 0.5, 3))
```
```tests
import math
M = Monitor({"r": .1, "s": .5}, 100, 3, 50); assert hasattr(M, "add") and hasattr(M, "alarms"), "Monitor needs add and alarms."
for i in range(49): M.add(r=True)
assert M.alarms() == {}, "Only 49 values, and min_n is 50: no alarm yet."
M.add(r=True, s=None); a = M.alarms(); assert a == {"r": round(.9 / math.sqrt(.09 / 50), 1)}, f"50 of 50 are bad, the normal is 10%: the distance is 21.2. You have {a}."
assert M.alarms() == {}, "The same alarm must not ring again directly."
for i in range(100): M.add(r=False)
assert M.alarms() == {}, "Only the last 100 values count: they are all good now."
for i in range(40): M.add(r=True)
assert list(M.alarms()) == ["r"], "It was good again, and now it is bad again: a new alarm."
M = Monitor({"a": .1}, 100, 3, 50)
for i in range(100): M.add(a=i < 19)
assert M.alarms() == {"a": 3.0}, f"19 of 100: (0.19 - 0.1) / 0.03 is exactly 3: this is an alarm (be careful with floats)."
for i in range(100): M.add(a=False)
assert M.alarms() == {}, "Better than normal is not an alarm."
try: M.add(zzz=True); ok = False
except KeyError: ok = True
assert ok, "An unknown name should raise a KeyError: it is probably a typing mistake."
I = list(range(30)); s = sample(I, 8, 1, lambda x: x % 10 == 3); assert s is not None, "sample returns nothing yet."
assert len(s) == 8 and len(set(s)) == 8 and {3, 13, 23} <= set(s) and list(s) == sorted(s) and sample(I, 8, 1, lambda x: x % 10 == 3) == s, f"8 different items with 3, 13 and 23, in order, and the same seed gives the same result. You have {s}."
assert any(sample(I, 8, k, lambda x: False) != s for k in (2, 3)) and list(sample(I, 2, 1, lambda x: x % 10 == 3)) == [3, 13] and len(sample(I, 99, 1, lambda x: False)) == 30, "More `must` items than n: take the first ones. And n can be bigger than the list."
assert len(sample([5, 5, 5], 2, 1, lambda x: False)) == 2, "Two different items can be equal: choose places, and not values."
R = [{"topic": t, "score": s} for t, s in (("b", .1), ("a", .4), ("c", .9), ("b", .2), ("a", .5), ("a", .49), ("d", 0))]; m = missing_documents(R, .5, 3); assert m is not None, "missing_documents returns nothing yet."
assert [tuple(x) for x in m] == [("a", 2), ("b", 2), ("d", 1)], f"0.5 is not under the limit. You have {m}."
```
### hints
- One `deque(maxlen=window)` for each name. It removes the oldest value itself.
- `distance >= limit - 1e-9`. A set `self.ringing` contains the names that already rang.
- In `sample`, work with the places: `chosen = [i for i, x in enumerate(items) if must(x)][:n]`, then `rng.sample(rest, …)`.
### quiz
? What can you measure without knowing the right answer?
+ how often people ask again in another way
- the exact accuracy
- nothing
@ What can you measure without knowing the right answer?
> Also the clicks, the refusals and the citations.
? Today 15% are bad in place of 10%, with 20 answers. What is it?
+ probably luck
- surely a real problem
- an error in the code
@ Is it only luck?
> With 2,000 answers, it is surely real.
? What do questions with a low search score show?
+ the documents that you must write
- the best users
- the price of the model
@ Drift
> People ask about something that is in no document.
### summary
Quality can fall slowly, without any error. So measure it all the time, after the launch too.
#### What to remember
- Without the right answers, you can follow: 👎, questions asked again, refusals, citations.
- Small numbers move by luck. Look at how many answers you have before you ring the bell.
- Questions with a low search score show which documents are missing.
