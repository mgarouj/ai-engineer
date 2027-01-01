# RAG against the machine :: build

## Split the code and docs into chunks
### level
important
### overview
Now you build the project. The first part reads a folder and cuts all the files into chunks.

Each chunk knows its file, its start and its end. Read the limits in your subject (size, format of the output): the subject is always right.
### course
#### The plan of the project
```text
rag/
├── chunks.py      this lesson
├── index.py       build, save, load
├── search.py      the best sources for a question
├── answer.py      the prompt and the model
├── measure.py     recall@k
└── __main__.py    the commands: index, search, answer, evaluate
```
Each file does one thing, so you can test it alone.
#### Which files?
A real project contains images, build folders and lock files. Choose by a list of endings, and skip some folders:

**Example: choose the files**
```python
from pathlib import Path

SKIP = {".git", "node_modules", "__pycache__", ".venv", "dist"}

def files(folder):
    for f in sorted(Path(folder).rglob("*")):
        if f.is_file() and f.suffix in {".py", ".md"} and not SKIP & set(f.parts):
            yield f

for f in files("shop"):
    print(f.as_posix())
```
```output
shop/docs/accounts.md
shop/docs/api.md
shop/docs/faq.md
shop/docs/install.md
shop/docs/orders.md
shop/docs/payments.md
shop/docs/refunds.md
shop/docs/shipping.md
shop/src/auth.py
shop/src/cart.py
shop/src/emails.py
shop/src/payments.py
shop/src/shipping.py
shop/src/stock.py
```
**Explanation:**
- `f.suffix` is the end of the name. We keep only `.py` and `.md`.
- `SKIP & set(f.parts)` is not empty when a folder of the path is in the list. Then we jump over the file.
- `yield` gives one file, and then it continues with the next one.
- `as_posix()` writes the path with `/`.
#### Read them safely
- Always `encoding="utf-8"`. A strange file must not stop everything: catch `UnicodeDecodeError` and continue.
- Do not change the text (no `strip`, no replacement of new lines), or your places are wrong. In Python, `open(..., newline="")` keeps `\r\n`.
#### Structure first, size after
1. Cut by functions (code) or by titles (documents).
2. A part that is too long: cut it again, with an overlap.
3. Parts that are very small: maybe join them with the neighbour. A chunk "# Shipping" alone helps nobody.
### solved
The limit is 100. A document has parts of 12, 30, 45, 160 and 20 characters. Join small neighbours up to the limit, and cut what is too long (without overlap).
```begin
def pack(parts, limit):
    pass          # write your code here, in place of pass


# try it
print(pack([12, 30, 45, 160, 20], 100))
```
### plan
1. **12 + 30 + 45 = 87:** one chunk. With 160 it would be too long, so close it.
2. **160:** alone it is too long: 100 + 60.
3. **20:** joined with the 60 before? Here I keep it simple: a part that was cut is closed. So 20 is alone.
4. **Chunks:** 87, 100, 60, 20.
### solution
```python
# parts are sizes, limit is the maximum
def pack(parts, limit):
    # the finished chunks, and the size of the open one
    chunks, open_size = [], 0
    # take each part
    for size in parts:
        # is it too much for the open chunk?
        if open_size and open_size + size > limit:
            # close it
            chunks.append(open_size)
            # start a new one
            open_size = 0
        # is the part alone too long?
        if size > limit:
            # cut it into full pieces, and add the rest
            chunks += [limit] * (size // limit) + ([size % limit] if size % limit else [])
        # in the other cases
        else:
            # join it to the open chunk
            open_size += size
    # close the last one, if it is not empty
    return chunks + ([open_size] if open_size else [])

# 12 + 30 + 45 = 87, then 160 is cut
print(pack([12, 30, 45, 160, 20], 100))
```
```output
[87, 100, 60, 20]
```
### practice
Write `split_project(folder, size, overlap)`: a list of dicts `{"file", "start", "end", "text"}`.

- Files `.py` and `.md` in all the folders under `folder`, but nothing in a folder `node_modules` or that starts with a point (like `.git`). `file` is the path **inside** `folder`, with `/`. Sort by file, then by start.
- Cut before each line that starts with `def `, `async def `, `class ` or `@` (code), or with `#` signs and a space (documents). Two such lines that follow each other directly in the code (`@decorator` and `def`) stay together.
- Join neighbours while they fit in `size`. Cut a part that is longer than `size` in windows with `overlap`, and close it.
- A chunk with only white space is not returned. A file that is not UTF-8 is skipped. `text` is exactly the text of the file at this place.
```starter
import re
from pathlib import Path

def split_project(folder, size, overlap):
    pass


chunks = split_project("shop", 400, 80)
for c in (chunks or [])[:8]:
    print(c["file"], c["start"], c["end"], repr(c["text"][:40]))
```
```tests
import os
from pathlib import Path
def w(p, t, **k): os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "wb").write(t if isinstance(t, bytes) else t.encode())
w("p1/a.md", "# A\nx\n## B\n" + "y" * 20 + "\n# C\nz\n"); w("p1/src/b.py", "import os\n\n@cache\ndef f():\n    return 1\n\ndef g():\n    pass\n"); w("p1/node_modules/c.py", "x = 1"); w("p1/.git/d.py", "x = 1"); w("p1/e.txt", "no"); w("p1/bad.py", b"\xff\xfe\x00"); w("p1/empty.md", "  \n\n")
r = split_project("p1", 30, 5); assert r is not None, "split_project returns nothing yet."
f = [c["file"] for c in r]; assert "src/b.py" in f, f"`file` should be the path inside the folder: 'src/b.py'. You have {sorted(set(f))}."
assert set(f) == {"a.md", "src/b.py"}, f"Only a.md and src/b.py give chunks. node_modules, .git, .txt, broken and empty files are skipped. You have {sorted(set(f))}."
assert f == sorted(f), "Sort by file."
t = [c["text"] for c in r if c["file"] == "a.md"]; assert t == ["# A\nx\n", "## B\n" + "y" * 20 + "\n", "# C\nz\n"], f"a.md: the first two parts have 6 + 26 = 32 characters, more than 30. The last two have 32 too. You have {t}."
t = [c["text"] for c in r if c["file"] == "src/b.py"]; assert t == ["import os\n\n", "@cache\ndef f():\n    return 1\n\n", "def g():\n    pass\n"], f"@cache stays with its function. You have {t}."
t = [c["text"] for c in split_project("p1", 1000, 5) if c["file"] == "a.md"]; assert len(t) == 1, "With a big limit, the small parts of a file become one chunk."
w("p2/long.md", "# T\n" + "abcdefghij" * 10 + "\n# E\nend"); r = split_project("p2", 40, 10)
assert [(c["start"], c["end"]) for c in r] == [(0, 40), (30, 70), (60, 100), (90, 105), (105, 112)], f"The long part has 105 characters: windows of 40 with an overlap of 10, then the last part alone. You have {[(c['start'], c['end']) for c in r]}."
for n, o in ((200, 40), (2000, 200)):
    r = split_project("shop", n, o); cov = {}
    for c in r:
        x = Path("shop", c["file"]).read_text(); assert x[c["start"]:c["end"]] == c["text"], "`text` must be exactly the text at this place."
        assert len(c["text"]) <= n, f"A chunk has {len(c['text'])} characters, but the limit is {n}."
        cov.setdefault(c["file"], set()).update(range(c["start"], c["end"]))
    for a, s in cov.items():
        x = Path("shop", a).read_text(); assert all(i in s or x[i].isspace() for i in range(len(x))), f"A part of {a} is in no chunk."
    assert len(cov) == 14, "All the 14 files of the shop should be there."
```
### hints
- `re.compile(r"^(?=def |async def |class |@)", re.M)` finds the places **before** these lines. After a line with `@`, do not cut before the next one.
- `path.relative_to(folder).as_posix()` gives the name, and `.parts` its folders.
- First make the list of the borders, then the parts, then `pack` with places in place of sizes.
### quiz
? Why do you not use `strip` on the text of a file?
+ the start and the end would be wrong
- it is too slow
- it deletes the file
@ Read them safely
> The places must be those of the original file.
? What do you do first?
+ cut by functions or titles
- cut by size
- join the small parts
@ Structure first, size after
> Structure first, and size after.
? Which files do you read?
+ those with an ending from your list
- all the files, also the images
- only the biggest ones
@ Which files?
> And skip folders like `.git` and `node_modules`.
### summary
Read the folder, choose the files, and cut each one by its structure.
#### What to remember
- Structure first, and then the maximum size.
- Do not change the text before you count, or the start and the end are wrong.
- Read only the endings of your list, and skip `.git` and `node_modules`.

## Build and save the search index
### level
good to know
### overview
Reading and counting all the files is slow, so do it one time. The command `index` builds the index and saves it. The command `search` only loads it.
### course
#### What to save
- the chunks (or only their places, and read the files again)
- for BM25: word → places and counts, the lengths, the mean
- for vectors: a NumPy file `.npy`, in the same order as the chunks
- the **settings**: size, overlap, name of the embedding model, version

Without the settings, you can load an old index with a new program and get strange results without an error.

**Example 1: save the index as text**
```python
import json

index = {"version": 1, "settings": {"size": 400}, "words": {"refund": [[3, 2], [7, 1]]}, "lengths": [50, 61]}
text = json.dumps(index)
again = json.loads(text)
print(again == index, len(text), "characters")
print(json.loads(json.dumps({1: "a"})), "<- be careful: the keys of JSON are always texts")
```
```output
True 101 characters
{'1': 'a'} <- be careful: the keys of JSON are always texts
```
**Explanation:**
- `dumps` makes a text and `loads` reads it again. `==` says that nothing is lost.
- We also save the settings, to know how the index was made.
- In the last line, the key 1 became `'1'`: JSON changes numbers into texts when they are keys.
Cut the names in the code into words too: `loadUserData` becomes load, user, data. Use the same function for the questions, or the words will not match.
#### JSON, pickle, SQLite?
- **JSON:** easy to read, safe, a bit big.
- **pickle:** easy, but loading a pickle file **executes** what is in it. Never load one from somebody else.
- **SQLite:** good if the index is big: you read only the lines that you need. It even has a BM25 search (FTS5).
#### Save without breaking
If the program stops in the middle of the writing, the file is broken. Write to a temporary file, and then rename it. The rename is one single action.

**Example 2: write the file safely**
```python
import json, os

def save(data, path):
    with open(path + ".tmp", "w", encoding="utf-8") as f:
        json.dump(data, f)
    os.replace(path + ".tmp", path)

save({"a": 1}, "index.json")
print(open("index.json").read(), os.path.exists("index.json.tmp"))
```
```output
{"a": 1} False
```
**Explanation:**
- We write everything in `index.json.tmp` first.
- `os.replace` gives it the real name in one action.
- If the program stops in the middle, the old file is still good.
- The last False says that the temporary file is gone.
#### Show the progress
For thousands of files, show a bar (`tqdm`) and the time at the end. Your subject can give a maximum time.
### solved
How big is the index of the words for a project of 2,000 chunks with 80 different words each, if one entry `[1234, 2], ` in JSON has about 11 characters?
```begin
chunks, words, characters = 2000, 80, 11

# write your code here
```
### plan
1. **Entries:** each different word of each chunk gives one: 2,000 × 80 = 160,000.
2. **Size:** 160,000 × 11 = 1.8 million characters, about 1.8 MB.
3. **The words themselves:** each word is written one time only. Small.
4. **Result:** no problem. JSON is enough for this project.
### solution
```python
# chunks × different words in each
entries = 2000 * 80
# 11 characters for each entry, in millions of bytes
print(entries, "entries,", entries * 11 / 1e6, "MB")
```
```output
160000 entries, 1.76 MB
```
### practice
Write the class `Index`:

- `Index.build(chunks, settings)`: `chunks` like in the last lesson, `settings` a dict. For the words use `words(text)` below. Attributes: `chunks`, `settings`, `lengths` (words per chunk), `table`: word → dict {number of the chunk: count}.
- `save(path)`: JSON, with a temporary file and a rename. No other file stays in the folder.
- `Index.load(path, settings)`: the same object as before, with **integer** numbers of chunks. If the saved settings are different from `settings`, or if the file is broken or is not an index, raise a `ValueError` with a text that says to build the index again. If the file does not exist, a `FileNotFoundError`.
```starter
import json, os, re

def words(text):
    return re.findall(r"[a-z]+|\d+", text.lower())

class Index:
    pass


chunks = [{"file": "a.md", "start": 0, "end": 8, "text": "red car"}, {"file": "a.md", "start": 8, "end": 20, "text": "car, car, tree"}]
if hasattr(Index, "build"):
    index = Index.build(chunks, {"size": 400})
    print(index.table)
```
```tests
import json, os
assert all(hasattr(Index, m) for m in ("build", "save", "load")), "Index needs build, save and load."
C = [{"file": "a", "start": 0, "end": 8, "text": "Red car é"}, {"file": "b", "start": 8, "end": 20, "text": "car, CAR, tree 7"}]
x = Index.build(C, {"size": 9}); assert x is not None, "build returns nothing yet."
assert x.table == {"red": {0: 1}, "car": {0: 1, 1: 2}, "tree": {1: 1}, "7": {1: 1}}, f"You have the table {x.table}."
assert list(x.lengths) == [2, 4] and x.chunks == C and x.settings == {"size": 9}, f"lengths should be [2, 4], and chunks and settings are saved in the object. You have {x.lengths}."
os.makedirs("ix", exist_ok=True); x.save("ix/i.json"); assert os.listdir("ix") == ["i.json"], f"After save, the folder should contain only i.json. It has {os.listdir('ix')}."
y = Index.load("ix/i.json", {"size": 9}); assert isinstance(y, Index), "load should return an Index."
assert y.table == x.table, f"After load, the table should be the same, with integers as numbers of chunks. You have {y.table}."
assert y.chunks == C and list(y.lengths) == [2, 4] and y.settings == {"size": 9}, "chunks, lengths and settings should be the same after load."
def err(p, s):
    try: Index.load(p, s); return None
    except Exception as e: return type(e).__name__, str(e).lower()
e = err("ix/i.json", {"size": 10}); assert e and e[0] == "ValueError" and ("again" in e[1] or "build" in e[1]), f"With other settings, raise a ValueError that says to build the index again. You have {e}."
for t in ("", "{", "[]", "{}", '"x"', open("ix/i.json").read()[:-20]):
    open("ix/bad.json", "w").write(t); e = err("ix/bad.json", {"size": 9}); assert e and e[0] in ("ValueError", "JSONDecodeError") and ("again" in e[1] or "build" in e[1]), f"The broken file {t[:12]!r} should give a ValueError that says to build the index again. You have {e}."
assert err("ix/zzz.json", {})[0] == "FileNotFoundError", "A missing file should give a FileNotFoundError."
class Boom:
    pass
z = Index.build(C, {"size": Boom()})
try: z.save("ix/i.json")
except TypeError: pass
assert Index.load("ix/i.json", {"size": 9}).table == x.table, "If the saving fails, the old file must stay good. Write first to a temporary file."
```
### hints
- `build` and `load` are `@classmethod` functions: `self = cls()`, fill it, `return self`.
- After `json.loads`, the inner keys are texts: `{w: {int(i): c for i, c in d.items()} for w, d in table.items()}`.
- One `try` around the reading: `except (ValueError, KeyError, TypeError, AttributeError) as e: raise ValueError("... build it again") from e`.
### quiz
? Why do you save the settings with the index?
+ to not use an old index with a new program
- to make the file bigger
- to hide the words
@ What to save
> Else you get strange results without an error.
? What is the danger of a pickle file from another person?
+ loading it runs what is in it
- it is always empty
- it cannot be deleted
@ JSON, pickle, SQLite?
> JSON is safe.
? How do you save without a broken file?
+ write a temporary file, then rename it
- write two times
- close the program quickly
@ Save without breaking
> The rename is one single action.
### summary
Do the slow work one time: `index` builds and saves, and `search` only loads.
#### What to remember
- Save the settings with the index, and compare them when you load it.
- Write a temporary file, then rename it. So you never have a broken file.
- JSON is safer than pickle, because a pickle file can run code.

## Return the best sources for a question
### level
important
### overview
The command `search` receives a question and a number k. It returns the k best places: file, start, end.

The result must be clean: no double text, always the same format, and ready for the program that measures it.
### course
#### A fixed format
Another program reads your result. So give it a fixed form, for example with Pydantic:

**Example 1: give the result a fixed form**
```python
from pydantic import BaseModel, Field

class Source(BaseModel):
    file: str
    start: int = Field(ge=0)
    end: int = Field(gt=0)

class Result(BaseModel):
    question: str
    sources: list[Source]

result = Result(question="Which port?", sources=[Source(file="docs/install.md", start=0, end=400)])
print(result.model_dump_json(indent=1))
```
```output
{
 "question": "Which port?",
 "sources": [
  {
   "file": "docs/install.md",
   "start": 0,
   "end": 400
  }
 ]
}
```
**Explanation:**
- `Source` has a file and two places. `ge=0` means 0 or more, and `gt=0` means more than 0.
- `list[Source]` is a list of these objects.
- `model_dump_json(indent=1)` writes all of it as JSON.
#### Prepare the question like the texts
Use the **same** function `words` for both. If the index has "verify" and "signature", the question `verify_signature` must be cut in the same way.
#### Help the search
Look at your failures, and try things one by one:

- Add the name of the file and the titles to the words of the chunk: `docs/refunds.md` contains the word "refunds"!
- Remove very common words from the question ("how", "the", "does").
- Stemming: `refunded` → `refund`.
- Different settings (k1, b) for code and for documents.

**Example 2: add the name of the file**
```python
import re

def words(text):
    return re.findall(r"[a-z]+|\d+", text.lower())

def with_name(chunk):
    return words(chunk["file"]) + words(chunk["text"])

print(with_name({"file": "docs/refunds.md", "text": "We give the money back."}))
```
```output
['docs', 'refunds', 'md', 'we', 'give', 'the', 'money', 'back']
```
**Explanation:**
- `words` makes small letters and takes the words and the numbers.
- We put the words of the name before the words of the text.
- The text does not have the word refunds, but the name has it. So the search can find it now.
#### Double results
With an overlap, two neighbours can say almost the same. For the k places, more **different** places give a better chance. A simple rule: skip a chunk if more than half of it is already covered by a better one.
### solved
The best chunks are: A = faq 0–400, B = faq 300–700, C = faq 100–420, D = api 0–400. Which ones stay with the rule "skip if more than half is covered by one chosen chunk"?
```begin
chunks = {"A": ("faq", 0, 400), "B": ("faq", 300, 700), "C": ("faq", 100, 420), "D": ("api", 0, 400)}

# write your code here
```
### plan
1. **A** is chosen.
2. **B:** common with A = 100 of 400 = 25%. Chosen.
3. **C:** common with A = 300 of 320 = 94%. Skipped.
4. **D:** another file. Chosen.
### solution
```python
# file, start, end. The best first
chunks = {"A": ("faq", 0, 400), "B": ("faq", 300, 700), "C": ("faq", 100, 420), "D": ("api", 0, 400)}
# the names that stay
chosen = []
# f is the file, a the start, b the end
for name, (f, a, b) in chunks.items():
    # for each chosen one: another file, or at most half is covered
    if all(f != g or min(b, y) - max(a, x) <= (b - a) / 2 for g, x, y in (chunks[c] for c in chosen)):
        # keep it
        chosen.append(name)
# C is not there: A covers most of it
print(chosen)
```
```output
['A', 'B', 'D']
```
### practice
Write `search(chunks, question, k, folder=None)` with BM25 (k1 = 1.5, b = 0.75).

- The words of a chunk are `words(file) + words(text)`. From the question, remove the words in `STOP` (but if nothing is left, keep all).
- Return at most `k` dicts `{"file", "start", "end", "score"}`, the best first, with a score over 0. If two are equal: by file, then by start.
- Skip a chunk if **more than half** of it is covered by one chunk that is already chosen.
- With `folder` (like `"docs"`), only the files under this folder are results. The IDF and the mean stay calculated on **all** the chunks.
- `k` under 1 raises a `ValueError`.
```starter
import math, re
from collections import Counter

STOP = set("a an the is are do does did how what which who where when why i you it of to in on for and or".split())

def words(text):
    return re.findall(r"[a-z]+|\d+", text.lower())

def search(chunks, question, k, folder=None):
    pass


from pathlib import Path
chunks = [{"file": f"docs/{f.name}", "start": 0, "end": len(f.read_text()), "text": f.read_text()} for f in Path("shop/docs").glob("*.md")]
print(search(chunks, "How long are refunds possible?", 2))
```
```tests
import math
def c(f, a, t): return {"file": f, "start": a, "end": a + len(t), "text": t}
C = [c("docs/a.md", 0, "red car " * 5), c("docs/a.md", 10, "red car " * 5), c("docs/b.md", 0, "the blue tree and a red sky over the sea"), c("src/car.py", 0, "def drive(): pass"), c("src/z.py", 0, "x = 1")]
r = search(C, "Where is the car?", 5); assert r is not None, "search returns nothing yet."
assert [x["file"] for x in r] == ["docs/a.md", "src/car.py"], f"The second chunk of a.md is covered by the first at 75%, so skip it. src/car.py has the word in its name. You have {[(x['file'], x['start']) for x in r]}."
assert set(r[0]) == {"file", "start", "end", "score"} and (r[0]["start"], r[0]["end"]) == (0, 40), f"Each result has file, start, end and score. You have {r[0]}."
W = [words(x["file"]) + words(x["text"]) for x in C]; m = sum(map(len, W)) / 5; n = sum("car" in w for w in W)
sc = lambda w: math.log(1 + (5 - n + .5) / (n + .5)) * w.count("car") * 2.5 / (w.count("car") + 1.5 * (.25 + .75 * len(w) / m))
assert math.isclose(r[0]["score"], sc(W[0])) and math.isclose(r[1]["score"], sc(W[3])), f"The scores should be {sc(W[0]):.3f} and {sc(W[3]):.3f}, but you have {[round(x['score'], 3) for x in r]}."
s = search(C, "Where is the car?", 5, "src"); assert [x["file"] for x in s] == ["src/car.py"] and math.isclose(s[0]["score"], sc(W[3])), "With folder='src', the score of a chunk does not change: count the words in all the chunks."
assert search(C, "car", 5, "sr") == [], "The folder 'sr' does not exist. 'src/car.py' is not in it."
assert len(search(C, "car", 1)) == 1 and search(C, "zebra", 3) == [] and search(C, "?", 3) == [], "At most k results, and an empty list if nothing is found."
assert search(C, "the", 3) and search(C, "the", 3)[0]["file"] == "docs/b.md", "If the question has only words of STOP, keep them."
T = [c("b", 0, "k"), c("a", 9, "k"), c("a", 0, "k")]; assert [(x["file"], x["start"]) for x in search(T, "k", 5)] == [("a", 0), ("a", 9), ("b", 0)], "If scores are equal: by file, then by start."
H = [c("a", 0, "k" + " " * 9), c("a", 5, "k" + " " * 9)]; assert len(search(H, "k", 5)) == 2, "Exactly half is covered: keep it. Skip only if it is more than half."
try: search(C, "car", 0); ok = False
except ValueError: ok = True
assert ok, "k = 0 should raise a ValueError."
```
### hints
- Calculate all the scores, sort with `key=lambda i: (-score[i], file, start)`, and then choose one after the other.
- The covered part: `min(ends) − max(starts)`, only in the same file.
- `file.startswith(folder + "/")` and not only `startswith(folder)`.
### quiz
? How do you prepare the question?
+ with the same function as the texts
- with no change
- in capital letters
@ Prepare the question like the texts
> `verify_signature` must be cut in the same way in both.
? Two results are neighbours and almost the same. What do you do?
+ skip the worse one
- keep both
- remove both
@ Double results
> More different places give a better chance.
? What helps to find `docs/refunds.md` for a question about refunds?
+ add the name of the file to its words
- rename all the files
- add more spaces
@ Help the search
> The name contains the word already.
### summary
Question in, and the k best places out: file, start, end.
#### What to remember
- Prepare the question with the same function as the texts.
- Skip results that are almost the same place.
- Add the name of the file to its words.
- Always give the same format, and the same order for equal scores.

## Generate an answer from those sources
### level
important
### overview
Now the parts meet: question → search → prompt → model → checked answer with sources.

The model is only **one** step. The code around it decides what happens if something is wrong.
### course
#### The full way
**Example: the full way of a question**
```python
from pathlib import Path
from fake_llm import Reader

files = {f.as_posix()[5:]: f.read_text() for f in Path("shop/docs").glob("*.md")}
model = Reader()

def search(question, k):
    words = {w for w in question.lower().strip("?").split() if len(w) > 3}
    return sorted(files, key=lambda f: -len(words & set(files[f].lower().split())))[:k]

def answer(question):
    names = search(question, 2)
    blocks = "\n".join(f'<source id="{i}" file="{n}">\n{files[n]}\n</source>' for i, n in enumerate(names, 1))
    return model(f"Use only the sources.\n{blocks}\nQuestion: {question}"), names

for q in ("How many characters must a password have?", "Which port does the server use?", "Who won the football match?"):
    print(q, "->", *answer(q))
```
```output
How many characters must a password have? -> A password has at least 12 characters [2]. ['docs/refunds.md', 'docs/accounts.md']
Which port does the server use? -> The server listens on port 8080 [1]. ['docs/install.md', 'docs/api.md']
Who won the football match? -> I do not know. ['docs/install.md', 'docs/orders.md']
```
**Explanation:**
- `search` counts the common words with more than 3 letters, and gives 2 files.
- `answer` puts the files in the prompt with their numbers, and asks the program.
- For the password, the good source is number 2: accounts.md.
- Nothing speaks about football, so it says "I do not know".
Remember: `Reader` copies a sentence. With a real model, you get real sentences, and also real errors. Use temperature 0, so you can repeat a result and compare it.
#### What can go wrong?
| Problem | What the code does |
|---|---|
| nothing found | "I do not know", without the model |
| the texts are too long | fewer texts, the best first |
| the model does not answer in time | try again, then a clear error |
| no citation, or a wrong number | ask one more time, then show a warning |
| the model says "I do not know" | show it, with no sources |

#### Save everything for each answer
Question, sources, prompt, answer, time, tokens. If a user says "this is wrong", you can see: was it the **search** (the good text was not in the prompt), or the **model** (it was there, but the answer is wrong)? The repair is not the same.
### solved
These four answers were wrong. Where is the error: in the search or in the model?
```text
1. the good text is not in the 5 sources      2. the good text is number 3, the answer uses number 1
3. the good text is number 1, but cut in the middle      4. there is no good text in the documents, the answer is invented
```
```begin
# Write for each answer 1 to 4: search, model or something else? You do not need code.
# 
# 2. 
# 3. 
# 4.
```
### plan
1. **Search:** the model had no chance.
2. **Model:** the text was there. A better prompt, fewer sources, or a better model.
3. **Chunks:** the search found it, but the cut destroyed it. More overlap, or a cut by titles.
4. **Model** (it must refuse) and maybe the documents: write the missing page!
### solution
```python
# the case, and the place of the error
cases = [("not in the sources", "search"), ("there, but not used", "model"), ("cut in the middle", "chunks"), ("does not exist", "model must refuse")]
# take each case
for case, place in cases:
    # print the two together
    print(f"{case:22} -> {place}")
```
```output
not in the sources     -> search
there, but not used    -> model
cut in the middle      -> chunks
does not exist         -> model must refuse
```
### practice
Write `answer(question, search, texts, model, k=5, limit=2000)`.

- `search(question, k)` gives a list of dicts `file, start, end` (the best first). `texts` is a dict file → text.
- Take the sources that fit in `limit` characters, in order (skip those that do not fit). Prompt: `make_prompt(question, parts)` is given.
- Call the model. The answer is **good** if it is `NO` (`"I do not know."`), or if it has at least one citation and all its numbers exist. If it is not good, call the model one more time with the same prompt and the line `Cite the sources with their numbers, like [1].` at the end (after a new line).
- If the model raises a `TimeoutError`, this counts as a call that is not good. After 2 calls, stop.
- Return a dict: `answer`, `sources` (only the **cited** ones, dicts of the search, in the order of their numbers), `ok` (True or False), `calls`. If it is not ok, `answer` is the last text of the model (or `""`) and `sources` is empty. If no source fits or is found: `NO`, `[]`, `True`, 0.
```starter
import re

NO = "I do not know."

def make_prompt(question, parts):
    blocks = "\n".join(f'<source id="{i}">\n{p}\n</source>' for i, p in enumerate(parts, 1))
    return f"Use only the sources. If the answer is not there, write: {NO}\n{blocks}\nQuestion: {question}"

def answer(question, search, texts, model, k=5, limit=2000):
    pass


from fake_llm import Reader
texts = {"a.md": "The server listens on port 8080. It is fast.", "b.md": "Cats sleep a lot."}
found = lambda q, k: [{"file": "b.md", "start": 0, "end": 17}, {"file": "a.md", "start": 0, "end": 32}]
print(answer("Which port does the server use?", found, texts, Reader()))
```
```tests
X = {"a": "0123456789" * 3, "b": "abcdefghij"}; F = [{"file": "a", "start": 0, "end": 10}, {"file": "a", "start": 0, "end": 30}, {"file": "b", "start": 2, "end": 7}]
ks = []
def se(q, k): ks.append((q, k)); return F[:k]
def M(*outs):
    o = list(outs); got = []
    def m(p):
        got.append(p); x = o.pop(0)
        if isinstance(x, type): raise x()
        return x
    m.got = got; return m
m = M("Yes [2], and [1, 2]."); r = answer("Q?", se, X, m, 3, 20); assert r is not None, "answer returns nothing yet."
assert ks == [("Q?", 3)], "Call search(question, k) one time."
assert m.got == [make_prompt("Q?", ["0123456789", "cdefg"])], f"With a limit of 20: the source of 10 fits, the one of 30 does not, the one of 5 fits. The prompt should have the texts '0123456789' and 'cdefg'. You sent:\n{m.got[0]}"
assert r == {"answer": "Yes [2], and [1, 2].", "sources": [F[0], F[2]], "ok": True, "calls": 1}, f"The number [2] is the second source of the PROMPT: the one of file b. You have {r}."
m = M("Yes.", "Yes [2]."); r = answer("Q?", se, X, m, 3, 20); assert r["ok"] and r["calls"] == 2 and r["sources"] == [F[2]], f"The first answer has no citation: ask again. Only the cited source is returned. You have {r}."
assert m.got[1] == m.got[0] + "\nCite the sources with their numbers, like [1].", "The second prompt is the first one, a new line, and the sentence about the citations."
m = M("Yes [7].", "Yes [1, 7]."); r = answer("Q?", se, X, m, 3, 20); assert r == {"answer": "Yes [1, 7].", "sources": [], "ok": False, "calls": 2}, f"Source 7 does not exist: not ok after 2 calls. You have {r}."
m = M(TimeoutError, "Yes [1]."); assert answer("Q?", se, X, m, 1)["ok"], "After a TimeoutError, try one more time."
r = answer("Q?", se, X, M(TimeoutError, TimeoutError), 1); assert r == {"answer": "", "sources": [], "ok": False, "calls": 2}, f"Two timeouts: an empty answer, and ok is False. You have {r}."
r = answer("Q?", se, X, M(NO), 3); assert r == {"answer": NO, "sources": [], "ok": True, "calls": 1}, f"'I do not know.' is a good answer, without sources. You have {r}."
for s, l in ((lambda q, k: [], 100), (se, 3)): assert answer("Q?", s, X, M(), 3, l) == {"answer": NO, "sources": [], "ok": True, "calls": 0}, "Without a source, do not call the model."
```
### hints
- Keep a list `used` of the sources that are in the prompt. Citation `[n]` is `used[n - 1]`.
- A small function `good(text)` returns the set of the numbers, or `None` if it is not good.
- The loop: `for i in range(2)`, with a `try / except TimeoutError: text = ""`.
### quiz
? The search finds nothing. What does the code do?
+ it says "I do not know", without the model
- it asks the model to guess
- it stops with an error
@ What can go wrong?
> The model has no source to read.
? An answer is wrong. What do you look at first?
+ if the good text was in the prompt
- the length of the answer
- the name of the user
@ Save everything for each answer
> Then you know if the problem is the search or the model.
? Why do you use a temperature of 0?
+ to repeat a result, and compare
- to get more ideas
- to write faster
@ The full way
> The same prompt then gives the same answer, almost always.
### summary
Question, search, prompt, model, check, answer. The model is only one step of this chain.
#### What to remember
- Nothing found: say "I do not know", without the model.
- A wrong answer: look first if the good text was in the prompt.
- Temperature 0 helps to repeat and compare.

## Measure recall@5 on code and docs
### level
important
### overview
Now measure. Run all the questions of your dataset, and see how often the right place is in the first 5.

Look at code and documents **separately**: they often need different settings.
### course
#### The report
**Example: a report with the errors**
```python
import json, re
from collections import defaultdict
from pathlib import Path

texts = {f.relative_to("shop").as_posix(): f.read_text() for f in Path("shop").rglob("*.*") if f.suffix in (".md", ".py")}
chunks = [(n, i, min(i + 300, len(t))) for n, t in texts.items() for i in range(0, max(len(t) - 60, 1), 240)]
words = lambda t: set(re.findall(r"[a-z]+|\d+", t.lower()))

def search(question, k):
    q = words(question)
    return sorted(chunks, key=lambda c: -len(q & words(texts[c[0]][c[1]:c[2]])))[:k]

results = defaultdict(list)
for item in json.loads(Path("shop/questions.json").read_text()):
    good = any(f == item["file"] and a <= item["start"] and item["end"] <= b for f, a, b in search(item["question"], 5))
    results["code" if item["file"].endswith(".py") else "docs"].append(good)
    if not good:
        print("missed:", item["file"], "-", item["question"])
for kind, r in results.items():
    print(f"{kind}: recall@5 = {sum(r) / len(r):.2f}  ({sum(r)} of {len(r)})")
```
```output
missed: docs/refunds.md - Which items can never be returned?
missed: src/cart.py - Which exception is raised when the cart is full?
missed: src/shipping.py - Which function says that a package has disappeared?
missed: src/auth.py - Which function blocks a user after too many wrong logins?
missed: src/auth.py - How is the link to reset a password made?
missed: src/stock.py - What does reserve do when there are not enough products?
missed: src/emails.py - How long does the program wait before it sends an email again?
docs: recall@5 = 0.92  (11 of 12)
code: recall@5 = 0.50  (6 of 12)
```
**Explanation:**
- `any(...)` is True if one of the 5 chunks has the full answer.
- The results go in two lists: one for the code and one for the documents.
- We print the questions that were missed. They show you what to repair.
- This search is very simple. Yours must be better.
#### Read the failures
For each missed question, write **why**: other words? the answer is cut? another chunk with the same words is better? Then count the reasons, and repair the biggest one first.
#### One change at a time
Change the size **or** the overlap **or** the words. Measure after each change, and write it in a table in your README:

| Date | Change | Docs | Code |
|---|---|---|---|
| Monday | size 300 | 0.71 | 0.67 |
| Tuesday | + name of the file | 0.79 | 0.75 |

(These numbers are only an example.)
#### Small datasets
With 12 questions, one question is 8%. So 0.75 against 0.83 is **one** question: it can be luck. Take more questions before you decide.
### solved
Your recall@5 is 0.92 on 12 documents questions, and 0.58 on 12 code questions. The target is 0.8 for both. How many code questions more must be found?
```begin
import math

total, now, target = 12, 0.58, 0.8

# write your code here
```
### plan
1. **Now:** 0.58 × 12 = 7 found.
2. **Target:** 0.8 × 12 = 9.6, so 10 questions.
3. **Difference:** 3 more.
4. **Where to look:** at the 5 missed code questions. The documents are already good, so do not touch their settings.
### solution
```python
# the maths functions of Python
import math

# number of questions, recall now, recall that we want
total, now, target = 12, 0.58, 0.8
# the questions that we need (rounded up), minus the questions that we have
print(math.ceil(target * total) - round(now * total), "more questions")
```
```output
3 more questions
```
### practice
Write `measure(search, dataset, k, share=0.5)`.

- `search(question, k)` gives a list of dicts `file, start, end`. It can give more than `k`: use only the first `k`.
- Each item of `dataset` has `question, file, start, end`. It is found if one of the results has at least `share` of the expected characters.
- An item is `code` if its file ends with `.py`, else `docs`.
- If `search` raises an exception for one question, this question is missed, and the program continues.
- Return a dict: `docs` and `code` (recall, or `None` without questions), `all`, and `missed`: a list of dicts `question`, `file`, and `why`: `"error"` (exception), `"other file"` (the right file is not in the results), or `"other place"` (the file is there, but not the place).
```starter
def measure(search, dataset, k, share=0.5):
    pass


dataset = [{"question": "port?", "file": "a.md", "start": 10, "end": 20}]
print(measure(lambda q, k: [{"file": "a.md", "start": 0, "end": 12}], dataset, 5))
```
```tests
import math
def d(q, f, a, b): return {"question": q, "file": f, "start": a, "end": b}
D = [d("1", "a.md", 10, 20), d("2", "a.md", 10, 20), d("3", "b.py", 0, 10), d("4", "b.py", 0, 10), d("5", "c.py", 0, 10)]
A = {"1": [("z.md", 0, 9), ("a.md", 15, 99)], "2": [("a.md", 16, 99), ("a.md", 0, 14)], "3": [("b.py", 0, 5)], "4": [("x.py", 0, 99), ("y.py", 0, 9), ("b.py", 0, 99)]}
def se(q, k): return [dict(zip(("file", "start", "end"), x)) for x in A[q]]
r = measure(se, D, 2); assert r is not None, "measure returns nothing yet."
assert r["docs"] == .5, f"docs: question 1 is found (5 of 10 characters are exactly half), question 2 has 4 in one chunk and 4 in another: not enough. So 0.5. You have {r['docs']}."
assert math.isclose(r["code"], 1 / 3) and math.isclose(r["all"], .4), f"code: 3 is found, 4 only at place 3 (k is 2), and 5 gives an error. So 1/3, and all is 2/5. You have {r['code']} and {r['all']}."
assert [(m["question"], m["file"], m["why"]) for m in r["missed"]] == [("2", "a.md", "other place"), ("4", "b.py", "other file"), ("5", "c.py", "error")], f"You have missed = {r['missed']}."
r = measure(se, D, 3, .4); assert r["docs"] == 1 and math.isclose(r["code"], 2 / 3), "With k = 3 and a share of 0.4, questions 2 and 4 are found too."
r = measure(se, D[:1], 5); assert r["code"] is None and r["all"] == 1 and r["missed"] == [], "Without code questions, code is None."
r = measure(se, [], 5); assert r == {"docs": None, "code": None, "all": None, "missed": []}, f"An empty dataset gives None everywhere. You have {r}."
```
### hints
- Write a function that returns `None` (found) or the reason. The rest is counting.
- `common >= share * (end - start)`, and also `common > 0`.
- `except Exception:` around `search(...)` only, not around your own calculation. Else you hide your own errors.
### quiz
? Why do you measure code and documents separately?
+ they often need different settings
- code has no words
- the subject forbids to mix them
@ The report
> One mean hides the weaker part.
? What do you do with a question that failed?
+ write why it failed
- remove it
- give it another right answer
@ Read the failures
> Count the reasons, and repair the biggest one first.
? With 12 questions, recall goes from 0.75 to 0.83. What does it mean?
+ one more question, so it can be luck
- a big and sure progress
- the dataset is wrong
@ Small datasets
> One question is 8%.
### summary
Run all the questions, and count how often the right place is in the first 5 results.
#### What to remember
- Measure code and documents separately, because one mean hides the weaker part.
- Write why each question failed, count the reasons, and repair the biggest one.
- With few questions, one more right answer can be only luck.

## Compare BM25 with hybrid search
### level
important
### overview
You have two searches: BM25, and the mix with embeddings. Which one do you ship? Do not guess: the same questions, the same k, and compare question by question.
### course
#### The table
**Example 1: BM25 against hybrid**
```python
import json, math, re
from collections import Counter
from pathlib import Path
from sentence_transformers import SentenceTransformer

texts = {f.relative_to("shop").as_posix(): f.read_text() for f in sorted(Path("shop").rglob("*.*")) if f.suffix in (".md", ".py")}
chunks = [(n, i, min(i + 300, len(t))) for n, t in texts.items() for i in range(0, max(len(t) - 80, 1), 220)]
parts = [texts[n][a:b] for n, a, b in chunks]
words = lambda t: re.findall(r"[a-z]+|\d+", t.lower())
docs = [Counter(words(p)) for p in parts]
N, mean, found_in = len(docs), sum(sum(d.values()) for d in docs) / len(docs), Counter(w for d in docs for w in d)
model = SentenceTransformer("mini")
table = model.encode(parts, normalize_embeddings=True)

def bm25(q):
    s = [sum(math.log(1 + (N - found_in[w] + 0.5) / (found_in[w] + 0.5)) * d[w] * 2.5 / (d[w] + 1.5 * (0.25 + 0.75 * sum(d.values()) / mean)) for w in words(q)) for d in docs]
    return sorted(range(N), key=lambda i: -s[i])

def hybrid(q):
    s = Counter()
    for ranking in (bm25(q), (-(table @ model.encode(q, normalize_embeddings=True))).argsort()):
        for place, i in enumerate(ranking, 1):
            s[int(i)] += 1 / (60 + place)
    return [i for i, _ in s.most_common()]

def place(ranking, item):
    return next((p for p, i in enumerate(ranking, 1) if chunks[i][0] == item["file"] and chunks[i][1] <= item["start"] and item["end"] <= chunks[i][2]), 999)

items = json.loads(Path("shop/questions.json").read_text())
A, B = [place(bm25(i["question"]), i) for i in items], [place(hybrid(i["question"]), i) for i in items]
for k in (1, 3, 5):
    print(f"recall@{k}: bm25 {sum(a <= k for a in A)} of 24, hybrid {sum(b <= k for b in B)} of 24")
for item, a, b in zip(items, A, B):
    if (a <= 3) != (b <= 3):
        print("different:", item["question"], a, "->", b)
```
```output
recall@1: bm25 11 of 24, hybrid 13 of 24
recall@3: bm25 19 of 24, hybrid 21 of 24
recall@5: bm25 20 of 24, hybrid 23 of 24
different: How much is the delivery to an island? 7 -> 3
different: What does reserve do when there are not enough products? 11 -> 3
different: Which code runs every minute? 3 -> 4
different: How long does the program wait before it sends an email again? 4 -> 1
```
**Explanation:**
- Each list has the place of the right chunk for the 24 questions. 999 means: not found.
- `sum(a <= k for a in A)` counts the questions where the place is k or better.
- Hybrid is better on the three lines: 13, 21 and 23.
- At the end, we print only the questions where one is in the first 3 and the other is not.
The last lines are the most useful: they show **where** the two are different.
#### Is the difference real?
Look only at the questions where the two are different. If hybrid wins 5 and loses 1, is it luck? Imagine a coin: how often does a coin give 5 or more of 6 on one side? This is the **sign test**:

**Example 2: is it luck?**
```python
from math import comb

def p_value(wins, losses):
    n, big = wins + losses, max(wins, losses)
    if n == 0:
        return 1.0
    return min(1.0, 2 * sum(comb(n, i) for i in range(big, n + 1)) / 2 ** n)

for w, l in [(5, 1), (3, 0), (12, 2), (50, 30)]:
    print(f"{w} wins, {l} losses: p = {p_value(w, l):.3f}")
```
```output
5 wins, 1 losses: p = 0.219
3 wins, 0 losses: p = 0.250
12 wins, 2 losses: p = 0.013
50 wins, 30 losses: p = 0.033
```
**Explanation:**
- `comb(n, i)` counts in how many ways a coin can win i times of n.
- We add the chances of this result and of the stronger ones, and we take it 2 times, for the two sides.
- 5 to 1 gives 0.219: a coin does it often, so it proves nothing.
- 12 to 2 gives 0.013: this is rare, so it is probably not luck.
A small p (often under 0.05) means: it is probably not luck. 5 to 1 looks good, but it is not sure yet.
#### The price of the better one
Hybrid needs an embedding model: more memory, some milliseconds, and a new part that can break. If the gain is very small, the simple search is the better engineering choice. Write your decision and the reason in the README. In the evaluation at 42, you will have to explain it.
### solved
On 200 questions: BM25 finds 150, hybrid 162. They are different on 20 questions: hybrid wins 16 and loses 4. What do you decide?
```begin
from math import comb

n, wins = 20, 16

# write your code here
```
### plan
1. **Recall:** 0.75 → 0.81. A gain of 6 points.
2. **Sign test** for 16 against 4: p = 0.012. Probably not luck.
3. **The 4 losses:** read them. Often they are exact names of functions, and then a bigger weight for BM25 helps.
4. **Decision:** take hybrid, if its time is acceptable.
### solution
```python
# the tools that we need
from math import comb

# the questions with a difference, and the wins of hybrid
n, wins = 20, 16
# the two recalls
print("recall:", 150 / 200, "->", 162 / 200)
# the probability of 16 wins or more (or 16 losses or more) by luck alone. Under 0.05:
# the difference is probably real
print("p =", round(2 * sum(comb(n, i) for i in range(wins, n + 1)) / 2 ** n, 3))
```
```output
recall: 0.75 -> 0.81
p = 0.012
```
### practice
`places` is a list with one entry per question: the place of the right source (1, 2, …), or `None` if it was not found. All the lists are for the same questions, in the same order.

1. `compare(a, b, k)`: a dict with `a` and `b` (recall@k), `wins` (questions that only b found in the first k), `losses` (only a), `p` (the sign test, as in the course). Different lengths raise a `ValueError`.
2. `best(methods, k, cost, gain=0.02)`: `methods` is a dict name → places, `cost` a dict name → milliseconds. Start with the **cheapest**. Then go to the more expensive ones, one after the other, and change only if its recall@k is better than the current choice by **at least** `gain`. Return the name.
3. `table(methods, ks)`: a Markdown table as text: the first line `| method | recall@1 | recall@5 |` (for `ks = (1, 5)`), then `|---|---|---|`, then one line per method with 2 decimals, the best at the **last** k first (if equal, by name).
```starter
from math import comb

def compare(a, b, k):
    pass

def best(methods, k, cost, gain=0.02):
    pass

def table(methods, ks):
    pass


methods = {"bm25": [1, 7, None, 2], "hybrid": [1, 3, 4, 2]}
print(compare(methods["bm25"], methods["hybrid"], 5))
print(table(methods, (1, 5)))
```
```tests
import math
A, B = [1, 7, None, 2, 9, 5], [1, 3, 4, None, 2, 6]; r = compare(A, B, 5); assert r is not None, "compare returns nothing yet."
assert math.isclose(r["a"], .5) and math.isclose(r["b"], 4 / 6), f"a finds the questions 1, 4 and 6 in the first 5, and b finds 1, 2, 3 and 5. You have {r}."
assert (r["wins"], r["losses"]) == (3, 2) and math.isclose(r["p"], 1), f"b wins 3 questions and loses 2. With 3 against 2, p is 1. You have {r}."
r = compare([None] * 6 + [1], [1] * 5 + [None, 1], 3); assert (r["wins"], r["losses"]) == (5, 0) and math.isclose(r["p"], .0625), f"5 wins and 0 losses: p = 2 / 32 = 0.0625. A question that both miss does not count. You have {r}."
assert compare([1], [1], 1)["p"] == 1, "Without any difference, p is 1."
try: compare([1], [1, 2], 5); ok = False
except ValueError: ok = True
assert ok, "Lists of different lengths should raise a ValueError."
M = {"slow": [1] * 90 + [None] * 10, "mid": [1] * 89 + [None] * 11, "fast": [1] * 80 + [None] * 20}; K = {"slow": 300, "mid": 20, "fast": 1}
b = best(M, 5, K); assert b is not None, "best returns nothing yet."
assert b == "mid", f"fast 0.80 → mid 0.89 (+0.09, yes) → slow 0.90 (+0.01 only, no). The result is mid, but you have {b}."
assert best(M, 5, K, .5) == "fast" and best(M, 5, K, .001) == "slow", "The gain decides: with 0.5 stay with fast, with 0.001 go to slow."
assert best({"x": [1] * 82 + [None] * 18, "y": [1] * 80 + [None] * 20}, 5, {"x": 2, "y": 1}) == "x", "A gain of exactly 0.02 is enough. Be careful with floats: 0.82 - 0.80 is a little less than 0.02."
t = table({"b": [1, 4], "a": [2, 5], "c": [1, None]}, (1, 5)); assert t is not None, "table returns nothing yet."
assert t.strip() == "| method | recall@1 | recall@5 |\n|---|---|---|\n| a | 0.00 | 1.00 |\n| b | 0.50 | 1.00 |\n| c | 0.50 | 0.50 |", f"You have:\n{t}"
```
### hints
- `hit = lambda p, k: p is not None and p <= k`.
- For the exact gain, add a very small number: `if new - now >= gain - 1e-9`.
- Sort the methods with `key=lambda n: (-recall(methods[n], ks[-1]), n)`.
### quiz
? How do you compare the two searches?
+ the same questions and the same k
- new questions for each one
- only with the time
@ The table
> And look question by question.
? What does a small p in the sign test say?
+ the difference is probably not luck
- the search is slow
- the two are equal
@ Is the difference real?
> 5 wins and 1 loss look good, but it is not sure yet.
? The gain of hybrid is very small. What do you choose?
+ the simple search
- hybrid, always
- both, one after the other
@ The price of the better one
> Hybrid needs more memory, and it is one more part that can break.
### summary
The same questions, the same k, and look question by question. Then choose with numbers.
#### What to remember
- Count the wins and the losses, and not only the mean.
- The sign test says if the difference is probably not luck.
- If the gain is very small, keep the simple search.
