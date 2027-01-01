# RAG against the machine :: Search

## Why RAG exists
### level
very important
### overview
A language model does not know your files, your company, or the news of today. If you ask, it can invent an answer.

**RAG** (retrieval-augmented generation) repairs this: **search** the good texts first, put them in the prompt, and then ask the model to answer **from these texts**.
### course
#### An open-book exam
Without RAG, the model answers from memory. With RAG, it has the right page in front of it. It only has to read.
#### The parts
1. **Before** (one time): cut the documents into pieces, and make an index.
2. **For each question:** find the best pieces, put them in the prompt, generate the answer, show the sources.
#### The project of this step
In these lessons, you search in `shop/`: a small invented web shop, with 8 documents and 6 code files.

**Example 1: look at the files of the shop**
```python
from pathlib import Path

for f in sorted(Path("shop").rglob("*.*")):
    print(f"{str(f):24} {len(f.read_text()):5} characters")
print()
print(Path("shop/docs/shipping.md").read_text())
```
```output
shop/docs/accounts.md      496 characters
shop/docs/api.md           453 characters
shop/docs/faq.md           399 characters
shop/docs/install.md       537 characters
shop/docs/orders.md        561 characters
shop/docs/payments.md      491 characters
shop/docs/refunds.md       329 characters
shop/docs/shipping.md      329 characters
shop/questions.json       2966 characters
shop/src/auth.py           858 characters
shop/src/cart.py           819 characters
shop/src/emails.py         536 characters
shop/src/payments.py      1002 characters
shop/src/shipping.py       631 characters
shop/src/stock.py          654 characters

# Shipping

## Price

Shipping costs 5 euros. It is free for orders over 60 euros. For islands, add 8 euros.

## Time

A normal parcel needs 3 to 5 days. An express parcel arrives the next day if the order is paid before 14:00.

## Lost parcels

A parcel is lost if there is no news for 10 days. Then we send a new one for free.
```
**Explanation:**
- `rglob("*.*")` finds all the files, also inside the folders.
- `{str(f):24}` writes the name on 24 places, so the numbers are aligned.
- Then we print one document, to see its form: a big title, small titles and short texts.
#### The smallest RAG
**Example 2: search, then build the prompt**
```python
from pathlib import Path

def search(question):
    words = set(question.lower().replace("?", "").split())
    files = Path("shop/docs").glob("*.md")
    return max(files, key=lambda f: len(words & set(f.read_text().lower().split())))

question = "What is the price of shipping for islands?"
best = search(question)
prompt = f"""Answer with the text below only. If the answer is not there, say "I do not know".

<text source="{best.name}">
{best.read_text()}
</text>

Question: {question}"""
print(prompt[:420], "...")
```
```output
Answer with the text below only. If the answer is not there, say "I do not know".

<text source="shipping.md">
# Shipping

## Price

Shipping costs 5 euros. It is free for orders over 60 euros. For islands, add 8 euros.

## Time

A normal parcel needs 3 to 5 days. An express parcel arrives the next day if the order is paid before 14:00.

## Lost parcels

A parcel is lost if there is no news for 10 days. Then we send  ...
```
**Explanation:**
- `words & set(...)` keeps the words that are in the question and in the file. We count them.
- `max(files, key=...)` gives the file with the most common words: shipping.md.
- The prompt has three parts: the rule, the text that we found, and the question.
- `[:420]` prints only the start.
A language model can now answer "8 euros more", and we know from where. This search is very simple. Most of this step is about making it better.
#### Why not put everything in the prompt?
- It may not fit in the context window. A big project has millions of tokens.
- You pay for each token, for each question.
- With too much text around it, the model can miss the good line.
#### RAG or fine-tuning?
| Need | Solution |
|---|---|
| facts, documents, news | RAG |
| facts that change often | RAG |
| "where did you read this?" | RAG |
| a style, a format | fine-tuning, or examples in the prompt |

### solved
A company has 3,000 pages, with 500 tokens each. One question needs 4 pages. Compare the tokens "everything" and "RAG", for 1,000 questions, with a price of 1 euro per million tokens.
```begin
pages, size, questions = 3000, 500, 1000
price = 1 / 1_000_000          # euros for one token

# write your code here
```
### plan
1. **Everything:** 3,000 × 500 = 1,500,000 tokens for **one** question. Most models cannot even read that.
2. **RAG:** 4 × 500 = 2,000 tokens for one question.
3. **For 1,000 questions:** 1,500 euros against 2 euros.
4. **The condition:** the 4 pages must be the right ones. So the quality of the search decides everything.
### solution
```python
# the numbers of the text, and the price of one token
pages, size, questions, price = 3000, 500, 1000, 1 / 1_000_000
# all the pages for each question
print("everything:", pages * size * questions * price, "euros")
# only 4 pages for each question
print("RAG:       ", 4 * size * questions * price, "euros")
```
```output
everything: 1500.0 euros
RAG:        2.0 euros
```
### practice
1. `search(question, texts, k)`: `texts` is a dict name → text. The score of a text is the number of **different** words of the question that are in it. Words are made of letters and digits, and capitals do not matter. Return the `k` best names with a score of 1 or more. If two are equal, sort by name.
2. `make_prompt(question, texts, names)`: the first line is `Use only these texts. If the answer is not there, say: I do not know.` Then for each name one block `<text source="NAME">`, the text, `</text>`, and at the end the line `Question: ...`. Each part on its own line.
3. `rag(question, texts, k, model)`: search, make the prompt, call `model(prompt)`. Return `(answer, names)`. If the search finds nothing, return `("I do not know.", [])` without calling the model.
```starter
import re

def search(question, texts, k):
    pass

def make_prompt(question, texts, names):
    pass

def rag(question, texts, k, model):
    pass


texts = {"cats.md": "Cats sleep 15 hours per day.", "dogs.md": "Dogs need a walk every day."}
print(rag("How many hours do cats sleep?", texts, 1, lambda prompt: "15 hours"))
```
```tests
T = {"c": "Cats sleep 15 hours per day. Cats, cats!", "d": "Dogs need a walk every day.", "b": "Birds sleep in a tree.", "e": "concatenate"}
r = search("How many hours do cats sleep?", T, 2); assert r is not None, "search returns nothing yet."
assert list(r) == ["c", "b"], f"The text c has 3 words of the question (hours, cats, sleep), b has 1 (sleep). You have {r}."
assert list(search("CATS cats?", T, 5)) == ["c"], "Capitals and signs do not matter, and 'concatenate' is not the word 'cats'. A text with a score of 0 must not be there."
assert list(search("a day", {"z": "day", "a": "a day", "y": "day"}, 3)) == ["a", "y", "z"], "If two scores are equal, sort by name."
assert list(search("cats", {"m": "cats cats cats", "a": "cats"}, 2)) == ["a", "m"], "Count each word of the question one time, even if the text repeats it."
p = make_prompt("Why?", T, ["c", "d"]); assert p is not None, "make_prompt returns nothing yet."
w = 'Use only these texts. If the answer is not there, say: I do not know.\n<text source="c">\n' + T["c"] + '\n</text>\n<text source="d">\n' + T["d"] + "\n</text>\nQuestion: Why?"
assert p.strip() == w, f"The prompt should be:\n{w}\n\nYou have:\n{p}"
got = []; a = rag("How many hours do cats sleep?", T, 1, lambda p: got.append(p) or "15"); assert a is not None, "rag returns nothing yet."
assert tuple(a) == ("15", ["c"]), f"rag should return the answer and the sources: ('15', ['c']). You have {a}."
assert got == [make_prompt("How many hours do cats sleep?", T, ["c"])], "The model should receive your prompt with the best text."
got.clear(); a = rag("zzz", T, 1, lambda p: got.append(p) or "x"); assert tuple(a) == ("I do not know.", []) and not got, "If the search finds nothing, do not call the model."
```
### hints
- `set(re.findall(r"\w+", text.lower()))` gives the words of a text.
- To sort by score (big first) and then by name: `sorted(names, key=lambda n: (-score[n], n))`.
- Make a list of lines for the prompt, then `"\n".join(lines)`.
### quiz
? What does the model do in RAG?
+ it reads the right page, and answers from it
- it learns all your files by heart
- it searches on the web alone
@ An open-book exam
> It is like an exam with an open book.
? Why not put all the documents in the prompt?
+ it is expensive, and it may not fit
- the model cannot read documents
- the answer would be too short
@ Why not put everything in the prompt?
> And with too much text, the model can miss the good line.
? Your facts change every week. What do you choose?
+ RAG
- fine-tuning
- a higher temperature
@ RAG or fine-tuning?
> Fine-tuning is better for a style or a format.
### summary
The model does not know your documents. So search the good texts first, and let the model answer from them.
#### What to remember
- It is like an exam with an open book.
- All the documents in the prompt is too expensive, and the model can miss the good line.
- Facts that change: RAG. A style or a format: fine-tuning.

## Chunking
### level
very important
### overview
A document is too long to search it as one block. So we cut it into pieces, the **chunks**. The search finds chunks, and only chunks go in the prompt.

The size of the chunks changes the quality a lot.
### course
#### Too big or too small?
- **Too big:** one chunk speaks about many things. The search is not precise, and you fill the prompt with useless text.
- **Too small:** the sentence is there, but not its context. "It works for 1 hour." What works for 1 hour?
- A usual start: 200 to 500 tokens (about 800 to 2,000 characters). Then **measure**.
#### The simple way: a fixed size
**Example 1: cut every 130 characters**
```python
from pathlib import Path

def cut(text, size):
    return [(i, min(i + size, len(text))) for i in range(0, len(text), size)]

text = Path("shop/docs/shipping.md").read_text()
for start, end in cut(text, 130):
    print(f"[{start}:{end}]", repr(text[start:end]))
```
```output
[0:130] '# Shipping\n\n## Price\n\nShipping costs 5 euros. It is free for orders over 60 euros. For islands, add 8 euros.\n\n## Time\n\nA normal pa'
[130:260] 'rcel needs 3 to 5 days. An express parcel arrives the next day if the order is paid before 14:00.\n\n## Lost parcels\n\nA parcel is lo'
[260:329] 'st if there is no news for 10 days. Then we send a new one for free.\n'
```
**Explanation:**
- `range(0, len(text), size)` gives the starts: 0, 130, 260.
- `min(i + size, len(text))` stops the last chunk at the end of the text.
- `repr` shows the line ends as `\n`.
- The word parcel is cut in two: `pa` and `rcel`.
Look at the borders: words and sentences are broken.
#### Better: cut at natural places
Go to the limit, then go **back** to the last good place: a title, an empty line, the end of a sentence, or at least a space.

**Example 2: cut at a good place**
```python
from pathlib import Path

def cut(text, size):
    chunks, start = [], 0
    while start < len(text):
        end = min(start + size, len(text))
        if end < len(text):
            for mark in ("\n\n", ". ", " "):
                place = text.rfind(mark, start + size // 2, end)
                if place != -1:
                    end = place + len(mark)
                    break
        chunks.append((start, end))
        start = end
    return chunks

text = Path("shop/docs/shipping.md").read_text()
for start, end in cut(text, 130):
    print(f"[{start}:{end}]", repr(text[start:end]))
```
```output
[0:119] '# Shipping\n\n## Price\n\nShipping costs 5 euros. It is free for orders over 60 euros. For islands, add 8 euros.\n\n## Time\n\n'
[119:246] 'A normal parcel needs 3 to 5 days. An express parcel arrives the next day if the order is paid before 14:00.\n\n## Lost parcels\n\n'
[246:329] 'A parcel is lost if there is no news for 10 days. Then we send a new one for free.\n'
```
**Explanation:**
- First we go to the limit: 130 characters.
- `rfind` looks for the last empty line, then for the end of a sentence, then for a space. `-1` means: not found.
- We do not search in the first half, because the chunk would be too small.
- Now each chunk starts and ends at a clean place: 119 and 246, not 130 and 260.
#### Keep the place
Save for each chunk: the **file**, the **start** and the **end**. You need them to show the source, and to measure the search. A good check: `text[start:end]` must give exactly the chunk.
### solved
A text has 1,000 characters. The chunks have at most 300 characters, without overlap. How many chunks are there, and what is the size of the last one? And for a text of 900?
```begin
import math

length, size = 1000, 300

# write your code here
```
### plan
1. **Starts:** 0, 300, 600, 900. The next would be 1,200: outside.
2. **1,000 characters:** 4 chunks, and the last has 100.
3. **900 characters:** the starts are 0, 300, 600. 900 is outside, because the last character has the number 899. So 3 chunks, all full.
4. **Formula:** divide and round **up**.
### solution
```python
# the maths functions of Python
import math

# four lengths, also the strange ones
for length in (1000, 900, 1, 0):
    # each chunk starts 300 after the last one, and min() stops at the end of the text
    chunks = [(i, min(i + 300, length)) for i in range(0, length, 300)]
    # the number with the formula, then the real chunks
    print(length, math.ceil(length / 300), chunks)
```
```output
1000 4 [(0, 300), (300, 600), (600, 900), (900, 1000)]
900 3 [(0, 300), (300, 600), (600, 900)]
1 1 [(0, 1)]
0 0 []
```
### practice
Write `split(text, size)`: a list of `(start, end)`.

- No chunk has more than `size` characters. No chunk is empty.
- The chunks follow each other: they start at 0, end at the end of the text, without a hole and without overlap.
- Prefer to cut **after an empty line** (`"\n\n"`), else after a new line, else after a space, else exactly at `size`. Take the last such place inside the limit. (Here there is no rule about the first half.)
- If the rest fits in one chunk, it is the last one.
```starter
def split(text, size):
    pass


text = "First title\n\nOne sentence here.\nAnd one more.\n\nSecond title"
for start, end in split(text, 30) or []:
    print(start, end, repr(text[start:end]))
```
```tests
from pathlib import Path
r = split("abcdef", 10); assert r is not None, "split returns nothing yet."
assert [tuple(x) for x in r] == [(0, 6)], "A text that fits is one chunk: (0, 6)."
assert split("", 10) == [], "An empty text has no chunks."
def parts(t, n): return [t[a:b] for a, b in split(t, n)]
assert parts("abcdefghij", 4) == ["abcd", "efgh", "ij"], f"Without spaces, cut exactly at the size. You have {parts('abcdefghij', 4)}."
assert parts("one two three four", 9) == ["one two ", "three ", "four"], f"Cut after the last space that is inside the limit. You have {parts('one two three four', 9)}."
t = "First title\n\nOne sentence here.\nAnd one more.\n\nSecond title"
assert parts(t, 30) == ["First title\n\n", "One sentence here.\n", "And one more.\n\nSecond title"], f"An empty line is better than a new line, and a new line is better than a space. You have {parts(t, 30)}."
assert parts("aa bb\ncc dd ee", 11) == ["aa bb\n", "cc dd ee"], "A new line is better than a space, even if the space is later."
assert parts("abcd efgh", 5) == ["abcd ", "efgh"], "The space can be the last character of a chunk: 'abcd ' has exactly 5."
for f in Path("shop").rglob("*.*"):
    x = f.read_text()
    for n in (50, 217, 1000):
        s = split(x, n); assert "".join(x[a:b] for a, b in s) == x, f"{f} with the size {n}: the chunks together should give the full text, without a hole."
        assert all(0 < b - a <= n for a, b in s), f"{f}: each chunk must have from 1 to {n} characters."
```
### hints
- The loop: `while start < len(text)`. If `len(text) - start <= size`, add the last chunk and stop.
- `text.rfind(mark, start, start + size)` finds the last place where the mark is **completely** inside. The end of the chunk is `place + len(mark)`.
- Try the three marks in order, with a `break` at the first one that is found.
### quiz
? What is wrong with chunks that are too big?
+ the search is not precise
- they lose their context
- they cannot be saved
@ Too big or too small?
> One chunk speaks about many things. Too small chunks lose their context.
? Where is a good place to cut?
+ at a title or an empty line
- after exactly 400 letters
- in the middle of a sentence
@ Better: cut at natural places
> Go to the limit, then go back to the last good place.
? What do you save with each chunk?
+ the file, the start and the end
- only the text
- the question
@ Keep the place
> You need them to show the source, and to measure the search.
### summary
Cut the documents into small pieces. The search finds pieces, and only these pieces go in the prompt.
#### What to remember
- Too big: the search is not precise. Too small: the context is lost.
- Cut at a good place, like a title or an empty line.
- Save the file, the start and the end with each chunk.

## Chunk overlap
### level
important
### overview
A cut can fall in the middle of an idea. Then no chunk contains the full answer.

**Overlap** repeats the end of a chunk at the start of the next one. So a sentence near the border is complete in one of the two.
### course
#### See the problem
**Example 1: with and without overlap**
```python
text = "The link in the email works for 1 hour. After that, ask for a new one."
size = 32
for overlap in (0, 14):
    print("overlap", overlap)
    start = 0
    while True:
        end = min(start + size, len(text))
        piece = text[start:end]
        print("   ", repr(piece), "<- complete" if "works for 1 hour" in piece else "")
        if end == len(text):
            break
        start = end - overlap
```
```output
overlap 0
    'The link in the email works for '
    '1 hour. After that, ask for a ne'
    'w one.'
overlap 14
    'The link in the email works for '
    'ail works for 1 hour. After that' <- complete
    'ur. After that, ask for a new on'
    'k for a new one.'
```
**Explanation:**
- `start = end - overlap` goes back a little before the next chunk starts.
- With 0, the sentence "works for 1 hour" is cut in two, and no chunk has all of it.
- With 14, the second chunk has all of it. So the search can find it.
Without overlap, "works for 1 hour" is cut into two pieces.
#### How much?
- A usual value is 10 to 20% of the size.
- The answer is always complete if the overlap is **at least** as long as the answer.
- More overlap means more chunks: more memory, more work, and more texts that say the same thing.

With a size S and an overlap O, each step advances by S − O. The overlap must be **smaller** than the size, or the loop never ends!
#### Two chunks, the same text
With overlap, the search often returns two neighbours. Do not send the common part two times to the model: join them.

**Example 2: join two neighbours**
```python
chunks = [("faq.md", 0, 200), ("faq.md", 160, 360), ("api.md", 0, 200)]
joined = []
for name, start, end in sorted(chunks):
    if joined and joined[-1][0] == name and start <= joined[-1][2]:
        joined[-1] = (name, joined[-1][1], max(end, joined[-1][2]))
    else:
        joined.append((name, start, end))
print(joined)
```
```output
[('api.md', 0, 200), ('faq.md', 0, 360)]
```
**Explanation:**
- `joined[-1]` is the last chunk that we kept. We compare the new one with it.
- The two parts of faq.md touch each other: 160 is before 200. So they become one part, from 0 to 360.
- api.md is another file, so it stays alone.
### solved
A text has 1,000 characters, the size is 300 and the overlap 60. Give all the chunks. How much text is saved twice?
```begin
def windows(length, size, overlap):
    pass          # write your code here, in place of pass
```
### plan
1. **Step:** 300 − 60 = 240. The starts are 0, 240, 480, 720.
2. **Ends:** 300, 540, 780, 1,000. The last chunk ends at 1,000, so stop.
3. **Do not start again at 960:** this piece of 40 characters is already in the last chunk.
4. **Twice:** 3 borders × 60 = 180 characters. In total 1,180 in place of 1,000.
### solution
```python
# length of the text, size of a chunk, overlap
def windows(length, size, overlap):
    # the chunks, and the first start
    out, start = [], 0
    # repeat until the end
    while True:
        # the end of the chunk, but not after the end of the text
        end = min(start + size, length)
        # keep the chunk
        out.append((start, end))
        # is the text finished?
        if end == length:
            # then give the chunks back
            return out
        # the next one starts a little before the end of this one
        start = end - overlap

# the numbers of the exercise
w = windows(1000, 300, 60)
# the sum of the sizes minus the text = what is saved twice
print(w, sum(b - a for a, b in w) - 1000)
```
```output
[(0, 300), (240, 540), (480, 780), (720, 1000)] 180
```
### practice
1. `windows(length, size, overlap)`: like the solution, but a length of 0 gives an empty list, and an overlap that is negative, or not smaller than the size, raises a `ValueError`.
2. `join(chunks)`: a list of `(file, start, end)` in any order. Join the chunks of the same file that overlap or touch. Return the list sorted by file and start.
3. `smallest_overlap(length, size, start, end)`: the smallest overlap (0 or more) such that the answer `[start, end)` is complete in at least one window. If it is not possible, return `None`.
```starter
def windows(length, size, overlap):
    pass

def join(chunks):
    pass

def smallest_overlap(length, size, start, end):
    pass


print(windows(1000, 300, 60))
print(smallest_overlap(1000, 300, 280, 330))
```
```tests
r = windows(1000, 300, 60); assert r is not None, "windows returns nothing yet."
assert [tuple(x) for x in r] == [(0, 300), (240, 540), (480, 780), (720, 1000)], f"You have {r}."
assert windows(900, 300, 0) == [(0, 300), (300, 600), (600, 900)] and windows(100, 300, 60) == [(0, 100)], "900 with a size of 300 gives 3 windows, and a short text gives only one."
assert windows(0, 300, 60) == [], "A length of 0 gives an empty list."
for o in (300, 301, -1):
    try: windows(1000, 300, o); ok = False
    except ValueError: ok = True
    assert ok, f"The overlap {o} with a size of 300 should raise a ValueError."
C = [("b", 0, 50), ("a", 160, 360), ("a", 0, 200), ("a", 400, 500), ("a", 360, 380), ("b", 10, 20)]; K = list(C)
r = join(C); assert r is not None, "join returns nothing yet."
assert [tuple(x) for x in r] == [("a", 0, 380), ("a", 400, 500), ("b", 0, 50)], f"(a, 0, 200), (a, 160, 360) and (a, 360, 380) become (a, 0, 380). A small chunk inside a big one changes nothing. You have {r}."
assert C == K and join([]) == [], "Do not change the list that you received."
r = smallest_overlap(1000, 300, 280, 330); assert r is not None, "smallest_overlap returns nothing for (1000, 300, 280, 330)."
def ok(L, S, o, a, b): return any(x <= a and b <= y for x, y in windows(L, S, o))
for L, S, a, b in [(1000, 300, 280, 330), (1000, 300, 0, 100), (1000, 300, 590, 640), (500, 100, 150, 250), (1000, 300, 899, 1000)]:
    want = next((o for o in range(S) if ok(L, S, o, a, b)), None)
    assert smallest_overlap(L, S, a, b) == want, f"For a length of {L}, a size of {S} and the answer [{a}, {b}), the result should be {want}, but you have {smallest_overlap(L, S, a, b)}."
assert smallest_overlap(1000, 100, 100, 250) is None, "An answer longer than a window is never complete: None."
```
### hints
- In `windows`, first test the errors, then the length 0, then the loop.
- In `join`, sort first. A list of tuples is sorted by file, then by start.
- For `smallest_overlap`, simply try 0, 1, 2, … up to `size - 1`, and stop at the first one that works.
### quiz
? What does the overlap repair?
+ an answer that is cut at a border
- a document with mistakes
- a slow search
@ See the problem
> The sentence near the border is complete in one of the two chunks.
? The size is 400 and the overlap is 50. How far does each step go?
+ 350
- 400
- 450
@ How much?
> Each step advances by size − overlap.
? The overlap is as big as the size. What happens?
+ the loop never ends
- there is no overlap
- the chunks are perfect
@ How much?
> Each step advances by 0.
### summary
Repeat the end of a chunk at the start of the next one. So an idea near the border is complete in one of the two.
#### What to remember
- Step = size − overlap. 400 and 50 give a step of 350.
- The overlap must be smaller than the size, or the loop never ends.
- Too much overlap makes many copies, and a bigger index.

## Chunking code vs chunking text
### level
good to know
### overview
Code is not a text. A function that is cut in two pieces has no sense: in one piece you have the name, in the other the `return`.

So cut documents by **titles and paragraphs**, and code by **functions and classes**.
### course
#### Python can read Python
The module `ast` gives you the structure of a file: each function and each class, with its first and last line.

**Example 1: the structure of a Python file**
```python
import ast
from pathlib import Path

source = Path("shop/src/auth.py").read_text()
for node in ast.parse(source).body:
    print(f"lines {node.lineno:2} to {node.end_lineno:2}  {type(node).__name__:12} {getattr(node, 'name', '')}")
```
```output
lines  1 to  1  Expr
lines  2 to  2  Import
lines  3 to  3  ImportFrom
lines  5 to  5  Assign
lines  6 to  6  Assign
lines  7 to  7  Assign
lines 10 to 21  FunctionDef  login
lines 24 to 28  FunctionDef  make_reset_link
lines 31 to 32  FunctionDef  can_change_prices
```
**Explanation:**
- `ast.parse(source).body` gives the parts of the file, in order.
- `lineno` and `end_lineno` are the first and the last line of a part.
- `getattr(node, 'name', '')` gives the name, or an empty text if there is none.
- We see three functions. Each one can be one chunk.
#### Text: keep the title with its paragraph
In a document, the title gives the subject: "It works for 1 hour" is under "Password". Put the path of the titles in the chunk:

**Example 2: cut a document at its titles**
```python
import re
from pathlib import Path

text = Path("shop/docs/accounts.md").read_text()
starts = [m.start() for m in re.finditer(r"^#+ ", text, re.M)] + [len(text)]
for a, b in zip(starts, starts[1:]):
    part = text[a:b].strip()
    print(repr("Accounts > " + part.split("\n")[0].lstrip("# ")), len(part), "characters")
```
```output
'Accounts > Accounts' 10 characters
'Accounts > Password' 199 characters
'Accounts > Delete an account' 178 characters
'Accounts > Roles' 102 characters
```
**Explanation:**
- `r"^#+ "` finds a line that starts with one or more `#`. `re.M` makes `^` work on each line.
- `zip(starts, starts[1:])` gives the start of a part and the start of the next one.
- Now each chunk carries its path: Accounts > Password.
#### What to put in a chunk of code
- the name of the file, and of the class: a method `add` alone says nothing
- the docstring and the comments: they contain the words that people use
- the function complete, if it is not too long
#### Other cases
- **A function that is too long:** cut it, but repeat its first line (the signature).
- **A file with an error:** `ast.parse` raises a `SyntaxError`. Use the cut by lines as a second solution. Your program must not stop.
- **Other languages:** the library tree-sitter does the same thing for many languages. LangChain has cutters by type of file.
### solved
Get the text of the function `is_lost` of `shop/src/shipping.py`, with its place in characters.
```begin
import ast
from pathlib import Path

source = Path("shop/src/shipping.py").read_text()

# write your code here
```
### plan
1. **Find the node:** in `ast.parse(source).body`, the one with this name.
2. **From lines to characters:** `lineno` starts at 1. The start is the sum of the lengths of all the lines before.
3. **Keep the end of lines:** `splitlines(keepends=True)`, or each line loses one character and the places are wrong.
4. **Check:** `source[start:end]` must start with `def is_lost`.
### solution
```python
# to read Python code as a tree
import ast
# the tools that we need
from pathlib import Path

# read the file
source = Path("shop/src/shipping.py").read_text()
# its lines, with the line ends
lines = source.splitlines(keepends=True)
# read the code as a tree, and find the function by its name
node = next(n for n in ast.parse(source).body if getattr(n, "name", "") == "is_lost")
# the characters of all the lines before it
start = sum(len(l) for l in lines[:node.lineno - 1])
# the characters up to its last line
end = sum(len(l) for l in lines[:node.end_lineno])
# print the place
print(start, end)
# check: this is exactly the function
print(source[start:end])
```
```output
309 439
def is_lost(last_news, now):
    """A parcel without news for 10 days is lost."""
    return now - last_news > timedelta(days=10)
```
### practice
1. `split_code(source)`: a list of `(name, start, end)`, in characters. One chunk for each function and class at the first level. The code between them (imports, constants) makes chunks with the name `""`. Together, the chunks cover the full file, in order, without a hole. A part between two functions that contains only white space is added to the chunk **before** it. Decorators (`@something`) belong to their function.
2. `split_text(text)`: a list of `(title, start, end)` for a Markdown text: one chunk per title of any level. The text before the first title has the title `""`. A line in a block of code between two lines of ` ``` ` is not a title.
3. `split_file(name, text)`: `.py` → `split_code`, but if the code has an error, return one chunk `("", 0, len(text))`. All the other files → `split_text`.
```starter
import ast, re

def split_code(source):
    pass

def split_text(text):
    pass

def split_file(name, text):
    pass


source = "import os\n\nLIMIT = 5\n\ndef a():\n    return 1\n\n\nclass B:\n    pass\n"
for name, start, end in split_code(source) or []:
    print(repr(name), repr(source[start:end]))
```
```tests
from pathlib import Path
s = "import os\n\nLIMIT = 5\n\ndef a():\n    return 1\n\n\nclass B:\n    pass\n"
def show(x, r): return [(n, x[a:b]) for n, a, b in r]
r = split_code(s); assert r is not None, "split_code returns nothing yet."
assert show(s, r) == [("", "import os\n\nLIMIT = 5\n\n"), ("a", "def a():\n    return 1\n\n\n"), ("B", "class B:\n    pass\n")], f"You have {show(s, r)}. The empty lines after a function belong to this function."
s = "@cache\n@slow(3)\ndef f(x):\n    def g():\n        pass\n    return g\nX = 1\nasync def h():\n    pass"
assert show(s, split_code(s)) == [("f", "@cache\n@slow(3)\ndef f(x):\n    def g():\n        pass\n    return g\n"), ("", "X = 1\n"), ("h", "async def h():\n    pass")], f"Decorators belong to the function, a function inside a function is not a chunk, and async def counts too. You have {show(s, split_code(s))}."
assert split_code("") == [], "An empty file has no chunks."
s = "# été\nx = 'é'\ndef k():\n    return 'à'\n"; assert show(s, split_code(s))[1] == ("k", "def k():\n    return 'à'\n"), "With accents, the places must still be right. Count characters, not bytes."
t = "Hello\n# One\ntext\n## Two\n```\n# not a title\n```\nend\n#no\n"
r = split_text(t); assert r is not None, "split_text returns nothing yet."
assert show(t, r) == [("", "Hello\n"), ("One", "# One\ntext\n"), ("Two", "## Two\n```\n# not a title\n```\nend\n#no\n")], f"You have {show(t, r)}. A title is one or more # and then a space, and not inside a block of code."
assert split_file("a.py", "def (:") == [("", 0, 6)], "A Python file with an error should give one chunk with everything."
assert split_file("a.md", "# T\nx") == [("T", 0, 5)] and split_file("notes.txt", "x") == [("", 0, 1)], "Other files use split_text."
for f in Path("shop").rglob("*.*"):
    x = f.read_text(); c = split_file(f.name, x)
    assert "".join(x[a:b] for _, a, b in c) == x and all(b > a for _, a, b in c), f"{f}: the chunks together should give the full file, without a hole and without empty chunks."
assert "verify_signature" in [n for n, _, _ in split_file("p.py", Path("shop/src/payments.py").read_text())], "The name of each function should be there."
```
### hints
- The first line of a function with decorators is the smallest `lineno` of the node and of its `decorator_list`.
- Make a list of borders: the start of each function and the end of each function. The rest between them has the name `""`, or is joined with the chunk before if `.strip()` is empty.
- For the text, go line by line with a place `i`, and change a variable `inside` at each line that starts with ` ``` `.
### quiz
? Which module of Python gives you the functions of a file?
+ `ast`
- `json`
- `re`
@ Python can read Python
> You get each function and each class, with its first and last line.
? "It works for 1 hour" is a bad chunk alone. What do you add?
+ the title above it
- the next document
- the number of words
@ Text: keep the title with its paragraph
> The title gives the subject, for example "Password".
? A Python file has an error, and `ast.parse` stops. What do you do?
+ cut this file by lines
- stop the program
- delete the file
@ Other cases
> Always have a second solution.
### summary
Cut each type of file by its structure: documents by titles and paragraphs, code by functions and classes.
#### What to remember
- `ast` gives the first and the last line of each function in Python.
- Add the title above a paragraph to its chunk, so it has a subject.
- If a file has an error, cut it by lines.

## Inverted index
### level
good to know
### overview
To find a word in a million texts, you do not read a million texts. A book has an index at the end: word → pages. The **inverted index** is the same: word → list of the texts that contain it.

All the search engines start with it.
### course
#### Build it one time
**Example 1: which word is in which text?**
```python
import re
from collections import defaultdict

texts = ["The cat sleeps", "The dog eats", "A cat and a dog"]

index = defaultdict(set)
for number, text in enumerate(texts):
    for word in re.findall(r"\w+", text.lower()):
        index[word].add(number)

print(dict(index))
print("cat AND dog:", index["cat"] & index["dog"])
print("cat OR dog: ", index["cat"] | index["dog"])
```
```output
{'the': {0, 1}, 'cat': {0, 2}, 'sleeps': {0}, 'dog': {1, 2}, 'eats': {1}, 'a': {2}, 'and': {2}}
cat AND dog: {2}
cat OR dog:  {0, 1, 2}
```
**Explanation:**
- `defaultdict(set)` makes an empty set the first time that we use a word.
- `re.findall(r"\w+", ...)` gives all the words.
- cat is in the texts 0 and 2, and dog is in 1 and 2.
- `&` keeps what is in both: text 2. `|` takes all of them: 0, 1 and 2.
The question "cat" opens **one** line of the index. The size of the other texts does not matter.
#### Which words? The most important choice
The same function must prepare the texts **and** the questions. Usual steps:

- small letters: `Password` = `password`
- cut the names of code: `verify_signature` → `verify`, `signature`; `CartFull` → `cart`, `full`
- keep the full name too: a person can search exactly `RETRY_HOURS`
- sometimes remove the ends: `refunds`, `refunded` → `refund` (this is **stemming**)

**Example 2: cut the names of the code**
```python
import re

def words(text):
    out = []
    for token in re.findall(r"\w+", text):
        parts = re.findall(r"[A-Z]?[a-z]+|[A-Z]+(?![a-z])|\d+", token)
        out.append(token.lower())
        if len(parts) > 1:
            out += [p.lower() for p in parts]
    return out

print(words("raise CartFull(MAX_PRODUCTS)"))
```
```output
['raise', 'cartfull', 'cart', 'full', 'max_products', 'max', 'products']
```
**Explanation:**
- `CartFull` gives three words: cartfull, cart and full.
- The pattern looks for a part with one big letter, a part in big letters, or a number.
- `len(parts) > 1` adds the parts only when there is more than one.
- Now a question with the word "cart" can find this line.
#### Count, too
For a good order of the results, save also **how many times** the word is in each text: word → {text: count}. The next lessons use these counts.
### solved
Which texts contain "retry" and "payment", but not "card"? Use an index.
```text
0: retry the payment      1: payment by card, retry      2: retry later      3: the payment will retry
```
```begin
from collections import defaultdict

texts = ["retry the payment", "payment by card, retry", "retry later", "the payment will retry"]

# write your code here
```
### plan
1. **Three lines of the index:** retry = {0, 1, 2, 3}, payment = {0, 1, 3}, card = {1}.
2. **AND** is the intersection: {0, 1, 3}.
3. **NOT** is the difference: {0, 1, 3} − {1} = {0, 3}.
4. **No text was read again.** Only sets.
### solution
```python
# the tools that we need
from collections import defaultdict

# the four texts
texts = ["retry the payment", "payment by card, retry", "retry later", "the payment will retry"]
# a new word gets an empty set
index = defaultdict(set)
# each text with its number
for i, t in enumerate(texts):
    # without commas, word by word
    for w in t.replace(",", "").split():
        # this word is in text number i
        index[w].add(i)
# in retry AND in payment, but NOT in card
print(sorted(index["retry"] & index["payment"] - index["card"]))
```
```output
[0, 3]
```
### practice
1. `words(text)`: like the function of the course: each token in small letters, and then its parts if there are 2 or more. `verify_signature` gives `verify_signature`, `verify`, `signature`.
2. Class `Index`:
   - `add(name, text)`: add a text. If the name exists already, the new text **replaces** the old one.
   - `remove(name)`: remove it (no error if it does not exist).
   - `find(query)`: the sorted names of the texts that contain **all** the words of the query. A query without words gives `[]`.
   - `counts(word)`: a dict name → how many times this word is in the text (compare in small letters).
```starter
import re

def words(text):
    pass

class Index:
    def add(self, name, text):
        pass

    def remove(self, name):
        pass

    def find(self, query):
        pass

    def counts(self, word):
        pass


index = Index()
index.add("a", "def verify_signature(body):")
index.add("b", "The signature is wrong")
print(index.find("signature"))
```
```tests
r = words("raise CartFull(MAX_PRODUCTS)"); assert r is not None, "words returns nothing yet."
assert list(r) == ["raise", "cartfull", "cart", "full", "max_products", "max", "products"], f"You have {r}."
assert list(words("HTTPServer v2 été")) == ["httpserver", "http", "server", "v2", "v", "2", "été"] or list(words("HTTPServer v2"))[:3] == ["httpserver", "http", "server"], f"HTTPServer should give httpserver, http, server. You have {words('HTTPServer v2')}."
i = Index(); i.add("a", "def verify_signature(body): signature"); i.add("b", "The signature is wrong"); i.add("c", "body and Signature, signature SIGNATURE")
r = i.find("signature"); assert r is not None, "find returns nothing yet."
assert list(r) == ["a", "b", "c"], f"All three texts contain signature. You have {r}."
assert list(i.find("Signature body")) == ["a", "c"], "All the words of the query must be in the text."
assert list(i.find("verify_signature")) == ["a"], "Search for a full name of the code."
assert list(i.find("nothing signature")) == [] and list(i.find("?!")) == [] and list(i.find("")) == [], "A word that is nowhere gives an empty list, and a query without words too."
assert i.counts("signature") == {"a": 2, "b": 1, "c": 3}, f"counts('signature') should be a: 2, b: 1, c: 3. You have {i.counts('signature')}."
assert i.counts("BODY") == {"a": 1, "c": 1} and i.counts("zzz") == {}, "counts should not depend on capitals, and give an empty dict for an unknown word."
i.counts("a")["a"] = 99; i.add("b", "New text"); assert list(i.find("signature")) == ["a", "c"] and list(i.find("new")) == ["b"], "If a name is added again, the old text must disappear."
i.remove("a"); i.remove("zzz"); assert list(i.find("body")) == ["c"] and "a" not in i.counts("signature"), "After remove, the text must not be found any more."
j = Index(); assert list(j.find("new")) == [], "Two indexes must not share their data."
```
### hints
- Save two dicts in `__init__`: word → {name: count}, and name → set of its words. The second makes `remove` easy.
- `add` can start with `self.remove(name)`.
- `find`: take the set of names for each word, then `set.intersection(*sets)`.
### quiz
? What does an inverted index save?
+ for each word, the texts that contain it
- for each text, its title
- the words in the opposite order
@ Build it one time
> Like the index at the end of a book.
? Which texts go through the function that prepares the words?
+ the documents and the questions
- only the documents
- only the questions
@ Which words? The most important choice
> Else the words do not match.
? What is stemming?
+ `refunded` becomes `refund`
- `Password` becomes `password`
- `the` is removed
@ Which words? The most important choice
> It cuts the ends of the words.
### summary
For each word, save the list of the texts that contain it. Then a search does not read all the texts.
#### What to remember
- It is like the index at the end of a book.
- Prepare the words of the documents and of the question with the **same** function.
- Stemming cuts the ends of words: `refunded` becomes `refund`.

## TF-IDF
### level
good to know
### overview
Not all the words have the same value. "the" is in every text, so it says nothing. "webhook" is in one text only, so it says a lot.

**TF-IDF** multiplies two things: how often the word is in **this** text (TF), and how rare it is in **all** the texts (IDF).
### course
#### The two parts
- **TF** (term frequency): the number of times in the text, divided by the number of words of the text.
- **IDF** (inverse document frequency): `log(N / n)`, with N texts, and n texts that contain the word.

A word that is in all the texts has log(1) = 0: it does not count at all.

**Example 1: rare words count more**
```python
import math

N = 1000
for word, n in [("the", 1000), ("order", 200), ("refund", 20), ("webhook", 1)]:
    print(f"{word:8} in {n:4} texts   IDF = {math.log(N / n):.2f}")
```
```output
the      in 1000 texts   IDF = 0.00
order    in  200 texts   IDF = 1.61
refund   in   20 texts   IDF = 3.91
webhook  in    1 texts   IDF = 6.91
```
**Explanation:**
- the is in all the texts: log(1000 / 1000) = 0, so it counts for nothing.
- refund is in 20 texts: log(50) = 3.91.
- webhook is in only one text, so it has the biggest number: 6.91.
Why a logarithm? A word that is 100 times rarer is more useful, but not 100 times more useful.
#### On the shop
**Example 2: the best words of each file**
```python
import math, re
from collections import Counter
from pathlib import Path

texts = {f.name: Counter(re.findall(r"[a-z]+", f.read_text().lower())) for f in Path("shop").rglob("*.*") if f.suffix in (".md", ".py")}
found_in = Counter(w for counts in texts.values() for w in counts)

for name in ("refunds.md", "auth.py", "api.md"):
    counts = texts[name]
    total = sum(counts.values())
    best = sorted(counts, key=lambda w: -counts[w] / total * math.log(len(texts) / found_in[w]))
    print(f"{name:12}", best[:6])
```
```output
refunds.md   ['refunded', 'be', 'money', 'product', 'cannot', 'refunds']
auth.py      ['user', 'reset', 'until', 'password', 'tries', 'hash']
api.md       ['page', 'key', 'header', 'pages', 'request', 'api']
```
**Explanation:**
- `Counter` counts the words of one file.
- `found_in[w]` says in how many files the word is.
- For each word: (its count / all the words) × IDF.
- `-` sorts from big to small, and `[:6]` keeps the 6 best.
Without reading them, the best words tell you the subject of each file.
#### From words to a search
The score of a text for a question is the sum of the TF-IDF of the words of the question. Or make one vector per text and compare with the cosine. scikit-learn does it:

**Example 3: the same with scikit-learn**
```python
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer

files = sorted(f for f in Path("shop").rglob("*.*") if f.suffix in (".md", ".py"))
tool = TfidfVectorizer()
table = tool.fit_transform(f.read_text() for f in files)
scores = (table @ tool.transform(["how long is the link to reset a password valid"]).T).toarray().ravel()
for i in scores.argsort()[::-1][:3]:
    print(f"{scores[i]:.3f}", files[i].name)
```
```output
0.294 accounts.md
0.137 refunds.md
0.121 api.md
```
**Explanation:**
- `fit_transform` learns the words and makes one vector for each file.
- `transform` makes the vector of the question, with the same words.
- `table @ question.T` compares all the files at the same time.
- `argsort()[::-1][:3]` gives the three best. accounts.md is first, and it is the right file.
scikit-learn uses a slightly different formula, so its numbers are not the same as yours.
### solved
Calculate the score of the question "red car" for each text, with TF = count / length.
```text
A: red car red      B: the car      C: the blue sky
```
```begin
import math

def score(question, name):
    pass          # write your code here, in place of pass
```
### plan
1. **N = 3.** red is in 1 text: log(3) = 1.099. car is in 2 texts: log(1.5) = 0.405.
2. **A:** red 2/3 × 1.099 = 0.732, car 1/3 × 0.405 = 0.135. Together 0.868.
3. **B:** car 1/2 × 0.405 = 0.203.
4. **C:** no word: 0. The order is A, B, C.
### solution
```python
# the maths functions of Python
import math

# each text as a list of words
texts = {"A": "red car red".split(), "B": "the car".split(), "C": "the blue sky".split()}

# the score of one text for a question
def score(question, name):
    # the sum starts at 0
    total = 0
    # take each word of the question
    for word in question.split():
        # in how many texts is it?
        n = sum(word in t for t in texts.values())
        # a word that is nowhere counts nothing
        if n:
            # TF × IDF: often here, and rare in the others
            total += texts[name].count(word) / len(texts[name]) * math.log(len(texts) / n)
    # give the score back
    return total

# take each text
for name in texts:
    # the best score is the best text
    print(name, round(score("red car", name), 3))
```
```output
A 0.868
B 0.203
C 0.0
```
### practice
`texts` is a dict name → list of words.

1. `idf(texts)`: a dict word → `log(N / n)` for all the words.
2. `rank(question, texts)`: `question` is a list of words. Return the list of `(name, score)`, the best first, only with a score over 0. If two are equal, sort by name. Unknown words count 0. An empty text has the score 0.
3. `keywords(name, texts, k)`: the `k` words of this text with the biggest TF-IDF (if two are equal, by alphabet).
```starter
import math

def idf(texts):
    pass

def rank(question, texts):
    pass

def keywords(name, texts, k):
    pass


texts = {"A": "red car red".split(), "B": "the car".split(), "C": "the blue sky".split()}
print(rank(["red", "car"], texts))
```
```tests
import math
T = {"A": "red car red".split(), "B": "the car".split(), "C": "the blue sky".split()}
r = idf(T); assert r is not None, "idf returns nothing yet."
assert set(r) == {"red", "car", "the", "blue", "sky"} and math.isclose(r["red"], math.log(3)) and math.isclose(r["car"], math.log(1.5)), f"red is in 1 text of 3 (even if it is there two times), and car in 2. You have {r}."
r = rank(["red", "car"], T); assert r is not None, "rank returns nothing yet."
assert [x[0] for x in r] == ["A", "B"], f"The order is A, then B. C has the score 0, so it is not there. You have {r}."
assert math.isclose(r[0][1], 2 / 3 * math.log(3) + 1 / 3 * math.log(1.5)), f"The score of A should be 0.868, but you have {r[0][1]}."
assert rank(["zebra"], T) == [] and rank([], T) == [], "An unknown word should not give an error."
U = {"b": ["x", "y"], "a": ["x", "z"], "e": [], "f": ["w"]}; assert [x[0] for x in rank(["x"], U)] == ["a", "b"], "If two scores are equal, sort by name. And an empty text must not divide by zero."
assert rank(["k"], {"a": ["k"], "b": ["k", "m"]}) == [], "A word that is in all the texts has the IDF 0."
k = keywords("C", T, 2); assert k is not None, "keywords returns nothing yet."
assert list(k) == ["blue", "sky"], f"The keywords of C are blue and sky. You have {k}."
assert list(keywords("A", T, 10)) == ["red", "car"], "Each word one time only, the best first."
```
### hints
- `Counter(w for words in texts.values() for w in set(words))` counts in how many texts each word is.
- Calculate `idf(texts)` one time in `rank`, and not for each word.
- `sorted(set(words), key=lambda w: (-score(w), w))[:k]`.
### quiz
? A word is in all the texts. What is its IDF?
+ 0
- 1
- very big
@ The two parts
> log(N / n) = log(1) = 0. This word says nothing.
? Which word gets a high score?
+ often in this text, and rare in the others
- often in all the texts
- never in this text
@ The two parts
> TF is about this text, and IDF is about all the texts.
? How do you get the score of a text for a question?
+ add the TF-IDF of the words of the question
- count all the words of the text
- take its rarest word
@ From words to a search
> You can also compare two vectors with the cosine.
### summary
A word is important when it is often in this text, and rare in the others.
#### What to remember
- TF: how often in this text. IDF: log(N / n), how rare in all the texts.
- A word that is in every text has an IDF of 0.
- Score of a text = the sum of the TF-IDF of the words of the question.

## BM25
### level
important
### overview
**BM25** is TF-IDF with two repairs. It is more than 30 years old, and it is still very hard to beat when the question has the same words as the text.

It is the base of the search in Elasticsearch and in many RAG projects.
### course
#### Repair 1: enough is enough
If a word is there 20 times, the text is not 20 times better than with 1 time. In BM25, each new time counts less, and the value never goes over a limit:

`tf part = count × (k1 + 1) / (count + k1)`

**Example 1: a repeated word counts less and less**
```python
k1 = 1.5
for count in (0, 1, 2, 5, 20, 1000):
    print(count, round(count * (k1 + 1) / (count + k1), 2))
```
```output
0 0.0
1 1.0
2 1.43
5 1.92
20 2.33
1000 2.5
```
**Explanation:**
- For count = 1: 1 × 2.5 / 2.5 = 1. For count = 2: 2 × 2.5 / 3.5 = 1.43.
- From 20 to 1000, it almost does not change: 2.33, then 2.5.
- So nobody can win by writing the same word 1000 times.
#### Repair 2: long texts
A long text contains many words by chance. BM25 compares its length with the mean length, with a setting b from 0 (ignore the length) to 1:

`score = Σ idf × count × (k1 + 1) / (count + k1 × (1 − b + b × length / mean))`

And the IDF: `log(1 + (N − n + 0.5) / (n + 0.5))`. The usual settings are k1 = 1.5 (or 1.2) and b = 0.75.
#### On the shop
**Example 2: BM25 on the shop**
```python
import math, re
from collections import Counter
from pathlib import Path

files = sorted(f for f in Path("shop").rglob("*.*") if f.suffix in (".md", ".py"))
docs = [Counter(re.findall(r"[a-z]+|\d+", f.read_text().lower())) for f in files]
N, mean = len(docs), sum(sum(d.values()) for d in docs) / len(docs)
found_in = Counter(w for d in docs for w in d)

def bm25(question, d, k1=1.5, b=0.75):
    total = 0
    for w in re.findall(r"[a-z]+|\d+", question.lower()):
        idf = math.log(1 + (N - found_in[w] + 0.5) / (found_in[w] + 0.5))
        total += idf * d[w] * (k1 + 1) / (d[w] + k1 * (1 - b + b * sum(d.values()) / mean))
    return total

for question in ["What happens when a card is refused?", "Which function checks the signature?", "Do you ship abroad?"]:
    best = sorted(range(N), key=lambda i: -bm25(question, docs[i]))[:3]
    print(question, [(files[i].name, round(bm25(question, docs[i]), 2)) for i in best])
```
```output
What happens when a card is refused? [('payments.md', 6.34), ('refunds.md', 4.43), ('faq.md', 3.22)]
Which function checks the signature? [('payments.py', 2.88), ('payments.md', 2.06), ('orders.md', 0.23)]
Do you ship abroad? [('faq.md', 4.46), ('install.md', 2.08), ('payments.md', 1.83)]
```
**Explanation:**
- `docs` has the count of the words of each file, and `mean` is the mean length.
- For each word of the question, we add IDF × the part of the count.
- `b * length / mean` takes points from long files.
- We print the three best files with their scores. The good file is first for the three questions.
Look at the last question. The good file is `faq.md` ("Do you send to other countries?"). BM25 finds it only thanks to the small words "do" and "you". The words "ship" and "abroad" are nowhere.
#### Strong and weak sides
- **Strong:** exact words, names of functions, codes of errors, numbers. Fast, without a GPU, and easy to explain.
- **Weak:** other words with the same meaning. Another language. Typing mistakes.

The next lessons repair the weak side.
#### A library
On your computer: `pip install rank-bm25` or `bm25s` (much faster). Check which ones your subject allows.
### solved
There are 10 texts with a mean of 100 words. The word "token" is in 2 of them. Text A has 50 words and "token" 1 time. Text B has 200 words and "token" 3 times. Which is better, with k1 = 1.5 and b = 0.75?
```begin
import math

def score(count, length, mean, N, n, k1=1.5, b=0.75):
    pass          # write your code here, in place of pass


# try it
print("A", round(score(1, 50, 100, 10, 2), 3))
print("B", round(score(3, 200, 100, 10, 2), 3))
```
### plan
1. **IDF:** log(1 + (10 − 2 + 0.5) / 2.5) = log(4.4) = 1.482. It is the same for the two.
2. **A:** the length factor is 0.25 + 0.75 × 0.5 = 0.625. So 2.5 / (1 + 1.5 × 0.625) = 1.290.
3. **B:** the length factor is 0.25 + 0.75 × 2 = 1.75. So 3 × 2.5 / (3 + 1.5 × 1.75) = 1.333.
4. **Result:** A 1.912, B 1.975. B wins, but only just: 3 times more words, in a text that is 4 times longer.
### solution
```python
# the maths functions of Python
import math

# count: the word in the text. N: all the texts. n: the texts with the word
def score(count, length, mean, N, n, k1=1.5, b=0.75):
    # a rare word is worth more
    idf = math.log(1 + (N - n + 0.5) / (n + 0.5))
    # more words help less and less, and a long text is punished
    return idf * count * (k1 + 1) / (count + k1 * (1 - b + b * length / mean))

# the short text
print("A", round(score(1, 50, 100, 10, 2), 3))
# the long text wins only a little
print("B", round(score(3, 200, 100, 10, 2), 3))
```
```output
A 1.912
B 1.975
```
### practice
Write the class `BM25`:

- `BM25(texts, k1=1.5, b=0.75)`: `texts` is a list of lists of words. Do the slow work here, only one time.
- `scores(question)`: a list with one score per text. `question` is a list of words. A word that is two times in the question counts two times.
- `top(question, k)`: the list of `(place, score)` of the `k` best texts with a score over 0. If two are equal, the smaller place is first.
- An empty list of texts, and empty texts, must work.
```starter
import math
from collections import Counter

class BM25:
    def __init__(self, texts, k1=1.5, b=0.75):
        pass

    def scores(self, question):
        pass

    def top(self, question, k):
        pass


search = BM25([["red", "car"], ["blue", "car", "car"], ["green", "tree"]])
print(search.top(["blue", "car"], 2))
```
```tests
import math, time, random
T = [["red", "car"], ["blue", "car", "car"], ["green", "tree"], []]
s = BM25(T); r = s.scores(["blue", "car"]); assert r is not None, "scores returns nothing yet."
def ref(T, q, k1=1.5, b=.75):
    N = len(T); m = sum(map(len, T)) / N; o = []
    for t in T:
        x = 0
        for w in q:
            n = sum(w in u for u in T); c = t.count(w); x += math.log(1 + (N - n + .5) / (n + .5)) * c * (k1 + 1) / (c + k1 * (1 - b + b * len(t) / m)) if c else 0
        o.append(x)
    return o
near = lambda a, b: len(a) == len(b) and all(math.isclose(x, y, abs_tol=1e-9) for x, y in zip(a, b))
assert near(r, ref(T, ["blue", "car"])), f"The scores should be {[round(x, 3) for x in ref(T, ['blue', 'car'])]}, but you have {[round(float(x), 3) for x in r]}."
assert near(BM25(T, 1.2, 0).scores(["car"]), ref(T, ["car"], 1.2, 0)), "Use the settings k1 and b that you receive."
assert near(s.scores(["car", "car"]), [2 * x for x in s.scores(["car"])]), "A word that is two times in the question counts two times."
assert near(s.scores(["zebra"]), [0, 0, 0, 0]) and near(s.scores([]), [0, 0, 0, 0]), "Unknown words give 0."
t = s.top(["blue", "car"], 5); assert t is not None, "top returns nothing yet."
assert [x[0] for x in t] == [1, 0], f"Text 1 is the best, then text 0. The others have 0, so they are not there. You have {t}."
assert [x[0] for x in BM25([["a"], ["a"], ["b"]]).top(["a"], 5)] == [0, 1], "If two scores are equal, the smaller place is first."
e = BM25([]); assert list(e.scores(["a"])) == [] and list(e.top(["a"], 3)) == [], "An empty list of texts must work."
g = random.Random(0); V = [f"w{i}" for i in range(3000)]; B = BM25([[g.choice(V) for _ in range(60)] for _ in range(3000)])
a = time.time(); [B.top([g.choice(V), g.choice(V)], 5) for _ in range(100)]; d = time.time() - a
assert d < 6, f"100 questions on 3000 texts took {d:.1f} s. Count the words in __init__, and not at each question. An inverted index is the best."
```
### hints
- In `__init__`: a `Counter` per text, the lengths, the mean, and in how many texts each word is.
- Faster: an index word → list of `(place, count)`. Then you visit only the texts that contain the word.
- The mean of an empty list is a division by zero: use `or 1`.
### quiz
? A word is there 20 times and not 1 time. How much better is the text in BM25?
+ a little, there is a limit
- 20 times
- not at all
@ Repair 1: enough is enough
> Each new time counts less.
? What does the setting b do?
+ it says how much the length of the text counts
- it chooses the number of results
- it removes the small words
@ Repair 2: long texts
> A long text contains many words by chance.
? For which question is BM25 weak?
+ one with other words for the same idea
- one with the exact name of a function
- one with the code of an error
@ Strong and weak sides
> It compares words, and not the meaning.
### summary
BM25 is TF-IDF with two repairs. It is simple, fast, and still very hard to beat for exact words.
#### What to remember
- A word that comes 20 times counts only a little more than one time. `k1` decides this limit.
- `b` says how much the length of the text counts.
- It compares words, and not the meaning. Other words for the same idea are not found.
