# RAG against the machine :: Semantic search

## Text embeddings
### level
important
### overview
BM25 compares words. But "How can I get my money back?" and "refunds" have no common word, and the same subject.

A **text embedding** changes a full text into one vector, so that texts with a near **meaning** have near vectors.
### course
#### One vector for a full text
In step 5, each token had an embedding. Here, a model reads the full text and gives **one** list of numbers for it, often 384 to 3,072 numbers.

**Example 1: one vector for each text**
```python
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("mini")
texts = ["How can I get my money back?", "Refunds take 5 working days.", "The server listens on port 8080."]
vectors = model.encode(texts, normalize_embeddings=True)
print(vectors.shape)
print((vectors @ vectors.T).round(2))
```
```output
(3, 96)
[[ 1.    0.46 -0.01]
 [ 0.46  1.   -0.02]
 [-0.01 -0.02  1.  ]]
```
**Explanation:**
- `encode` gives one row for each text: 3 texts, 96 numbers.
- `normalize_embeddings=True` gives each vector the length 1, so `@` gives the cosine.
- "money back" and "refunds" are near: 0.46. Only the meaning is the same, because they share no word.
- The server text is far from both: about 0.
The first two texts are near, and the third is far.

**About `mini`:** the page cannot load a real embedding model. `mini` is a small imitation: it has a list of words with the same meaning, about shops and some other subjects. It has the same function names as the real library `sentence-transformers`, but a real model understands much more. On your computer, for example: `SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")`.
#### How does a real one learn?
It sees pairs of texts that go together, for example a question and its answer. Training pulls the two vectors together, and pushes them away from the other texts.
#### Search with vectors
**Example 2: search by meaning**
```python
from pathlib import Path
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("mini")
files = sorted(Path("shop/docs").glob("*.md"))
table = model.encode([f.read_text() for f in files], normalize_embeddings=True)

for question in ["Do you ship abroad?", "My package disappeared", "reimburse a purchase"]:
    q = model.encode(question, normalize_embeddings=True)
    scores = table @ q
    print(question, "->", [(files[i].name, round(float(scores[i]), 2)) for i in scores.argsort()[::-1][:2]])
```
```output
Do you ship abroad? -> [('faq.md', 0.45), ('shipping.md', 0.2)]
My package disappeared -> [('shipping.md', 0.46), ('refunds.md', 0.33)]
reimburse a purchase -> [('refunds.md', 0.56), ('orders.md', 0.41)]
```
**Explanation:**
- We make the vectors of the documents one time.
- For each question, we make one vector and compare it with all the documents.
- "abroad" is not in faq.md, but the meaning is near, so it is found.
- "disappeared" finds the lost parcels in shipping.md.
#### Rules
- Use the **same model** for the documents and for the questions. Vectors of two models cannot be compared.
- If you change the model, calculate all the vectors again.
- Each model has a maximum length. What is after it is **ignored**, without an error. So the size of your chunks must fit.
- Some models want a small prefix, like `query: ` and `passage: `. Read the page of the model.
- For Arabic or French questions on English documents, take a model that knows several languages.
### solved
A very simple text embedding: the mean of the vectors of its words. Calculate it for "good food" and "nice meal", and compare.
```text
good (0.9, 0.1)   nice (0.8, 0.2)   food (0.1, 0.9)   meal (0.2, 0.9)   car (-0.8, 0.1)
```
```begin
import numpy as np

words = {"good": (0.9, 0.1), "nice": (0.8, 0.2), "food": (0.1, 0.9), "meal": (0.2, 0.9), "car": (-0.8, 0.1)}

# write your code here
```
### plan
1. **good food:** the mean of (0.9, 0.1) and (0.1, 0.9) = (0.5, 0.5).
2. **nice meal:** (0.5, 0.55).
3. **Cosine:** (0.25 + 0.275) / (0.707 × 0.743) = 0.999. Almost the same direction, and no common word.
4. **Weak point:** a mean forgets the order: "dog bites man" = "man bites dog". Real models use a transformer, so they see the order.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the vector of each word
words = {"good": (0.9, 0.1), "nice": (0.8, 0.2), "food": (0.1, 0.9), "meal": (0.2, 0.9), "car": (-0.8, 0.1)}
# the mean of the vectors of the words
embed = lambda text: np.mean([words[w] for w in text.split()], axis=0)
# the cosine: dot product divided by the two lengths
cosine = lambda a, b: a @ b / np.linalg.norm(a) / np.linalg.norm(b)
# near 1 for the same meaning, lower for the other text
print(round(cosine(embed("good food"), embed("nice meal")), 3), round(cosine(embed("good food"), embed("good car")), 3))
```
```output
0.999 0.949
```
### practice
`model.encode(list)` is slow in real life, so do not calculate twice. Write the class `Embedder`:

- `Embedder(model, batch=32)`.
- `encode(texts)`: an array (number of texts, size), one line per text, in the same order, each with a length of 1. Call `model.encode(list_of_texts)` with at most `batch` texts each time. Never ask the model for a text that it already did, also if the same text is two times in the list.
- A text that is empty (or only spaces) gives a line of zeros, without asking the model. An empty list gives an array with 0 lines.
- `.size` is the number of numbers per vector (`None` before the first call to the model).
```starter
import numpy as np

class Embedder:
    def __init__(self, model, batch=32):
        pass

    def encode(self, texts):
        pass


from sentence_transformers import SentenceTransformer
e = Embedder(SentenceTransformer("mini"))
v = e.encode(["cat", "kitten", "server"])
if v is not None:
    print((v @ v.T).round(2))
```
```tests
import numpy as np
class M:
    def __init__(s): s.calls = []
    def encode(s, t, **k):
        assert isinstance(t, list), "Give a list to model.encode."
        s.calls.append(list(t)); return np.array([[len(x), x.count("a"), 1.0] for x in t], np.float32) * 3
m = M(); e = Embedder(m, 2); r = e.encode(["aa", "b", "", "aa", "cccc", "  "]); assert r is not None, "encode returns nothing yet."
r = np.asarray(r); assert r.shape == (6, 3), f"6 texts and vectors of 3 numbers: the shape should be (6, 3), but it is {r.shape}."
def w(x): v = np.array([len(x), x.count("a"), 1.0]); return v / np.linalg.norm(v)
assert np.allclose(np.linalg.norm(r[[0, 1, 3, 4]], axis=1), 1), "Each vector should have a length of 1. Divide by the norm."
assert np.allclose(r[0], w("aa")) and np.allclose(r[3], w("aa")) and np.allclose(r[4], w("cccc")) and np.allclose(r[1], w("b")), "The lines are not in the order of the texts."
assert np.all(r[2] == 0) and np.all(r[5] == 0), "An empty text should give a line of zeros."
asked = [t for c in m.calls for t in c]; assert sorted(asked) == ["aa", "b", "cccc"], f"The model should receive each text one time, and no empty text. It received {asked}."
assert all(len(c) <= 2 for c in m.calls) and len(m.calls) == 2, f"With batch=2 and 3 new texts, there should be 2 calls. You made {len(m.calls)}."
e.encode(["b", "aa"]); assert len(m.calls) == 2, "These texts are already known. Do not call the model again."
r = np.asarray(e.encode(["b", "new"])); assert m.calls[-1] == ["new"] and np.allclose(r[0], w("b")) and np.allclose(r[1], w("new")), "Only the new text goes to the model, and the order stays right."
assert e.size == 3 and Embedder(M()).size is None, "size is None at the start, and then the length of a vector."
assert len(e.encode([])) == 0 and len(Embedder(M()).encode([])) == 0, "An empty list gives an array with 0 lines."
r[0] = 5; assert np.allclose(np.asarray(e.encode(["b"]))[0], w("b")), "Somebody changed the result, and your saved copy changed too."
z = np.asarray(Embedder(M()).encode(["a", " "])); assert z.shape == (2, 3), "The zeros must have the same size as the other vectors."
```
### hints
- A dict text → vector is your memory. `new = [t for t in dict.fromkeys(texts) if t.strip() and t not in memory]` removes the doubles and keeps the order.
- `for i in range(0, len(new), batch): part = new[i:i + batch]`.
- Build the result with `np.array([memory[t] if t in memory else zeros for t in texts])`: this makes a copy.
### real
**In this page:** `mini` is not a trained model. It is a list of words with the same meaning, written for these lessons. It is good to see how the search works, and it says nothing about the quality of a real model.

1. `pip install sentence-transformers`
2. Run this. The first time, it downloads a small model:
```text
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
texts = ["How do I get my money back?", "Refunds take 5 days.", "The cat sleeps."]
vectors = model.encode(texts)
print(vectors.shape)
print(model.similarity(vectors, vectors))
```
You should see `(3, 384)`, and the first two sentences nearer to each other than to the cat. No word is the same in these two sentences: this is what `mini` can only imitate.
3. This model is for English, and it cuts long texts. For French or Arabic, look for a **multilingual** model.
### quiz
? What does a text embedding give?
+ one vector for the full text
- one vector for each letter
- a shorter text
@ One vector for a full text
> Texts with a near meaning have near vectors.
? You change the embedding model. What do you do with the old vectors?
+ calculate all of them again
- keep them
- divide them by 2
@ Rules
> Vectors of two models cannot be compared.
? A chunk is longer than the maximum of the model. What happens?
+ the end is ignored, without an error
- the model stops with an error
- the model cuts it in two vectors
@ Rules
> So the size of your chunks must fit.
### summary
A text becomes one vector. Texts with a near meaning have near vectors, even without a common word.
#### What to remember
- Use the same model for the documents and for the questions.
- If you change the model, calculate all the vectors again.
- A text that is too long is cut without an error. So look at the maximum of the model.

## Cosine similarity
### level
very important
### overview
To find the nearest vectors, you need a measure. The usual one is the **cosine**: it compares the **directions** of two arrows, and ignores their lengths.

1 = the same direction, 0 = no relation, −1 = the opposite.
### course
#### Why do we need it?
You have the embedding of a question, and the embeddings of 10,000 texts. Which text is about the same thing? You must compare lists of numbers, and get one score for each text.

Why the direction, and not the length? The direction says **what** the text is about. The length can change for other reasons, for example because the text is long. A short and a long text about shipping must both be near a question about shipping.
#### By hand, one time
Take a = [3, 4] and b = [4, 3].
```text
dot product     3×4 + 4×3          = 24
length of a     √(3×3 + 4×4) = √25 = 5
length of b     √(4×4 + 3×3) = √25 = 5

cosine          24 / (5 × 5)       = 0.96
```
0.96 is near 1, so the two arrows have almost the same direction. If b is 10 times longer, [40, 30], the dot product is 240 and the length is 50. The cosine is still 0.96.
#### Three measures
**Example 1: compare three measures**
```python
import numpy as np

q = np.array([1.0, 1.0])
texts = {"short, same subject": np.array([2.0, 2.0]), "long, same subject": np.array([9.0, 9.0]), "other subject": np.array([2.0, 0.1])}
print(f"{'':22} dot  cosine  distance")
for name, v in texts.items():
    cosine = q @ v / (np.linalg.norm(q) * np.linalg.norm(v))
    print(f"{name:22} {q @ v:4.1f}  {cosine:5.2f}  {np.linalg.norm(q - v):6.2f}")
```
```output
                       dot  cosine  distance
short, same subject     4.0   1.00    1.41
long, same subject     18.0   1.00   11.31
other subject           2.1   0.74    1.35
```
**Explanation:**
- The long text has the same direction as the question, so its cosine is 1, like the short one.
- The dot product gives more to the long text: 18 and not 4.
- The distance says that the long text is far (11.31), and that the bad one is the nearest (1.35).
- Only the cosine gives the right order here.
- **Dot product:** a long arrow wins, even with a bad direction.
- **Distance:** the "long, same subject" is the farthest, and that is not what we want.
- **Cosine:** the two texts about the same subject have 1.
#### The trick: length 1
If you divide each vector by its length **one time**, when you save it, then:

- the dot product **is** the cosine: only multiplications, very fast
- the distance gives the same order: `distance² = 2 − 2 × cosine`

**Example 2: the 5 best of 20,000**
```python
import numpy as np

rng = np.random.default_rng(0)
table = rng.normal(size=(20000, 384)).astype(np.float32)
table /= np.linalg.norm(table, axis=1, keepdims=True)
q = table[77] + 0.02 * rng.normal(size=384)
q /= np.linalg.norm(q)

scores = table @ q
best = np.argpartition(-scores, 5)[:5]
best = best[np.argsort(-scores[best])]
print(best, scores[best].round(2))
```
```output
[   77  9722    44  7637 19013] [0.93 0.2  0.17 0.17 0.17]
```
**Explanation:**
- The question is row 77 with a little noise, so row 77 must win.
- `table @ q` calculates the 20,000 cosines at the same time.
- `argpartition(-scores, 5)[:5]` gives the 5 best, but not in order. The next line puts them in order.
- Row 77 has 0.93. The others are only random, at about 0.2.
`argpartition` finds the k best without sorting 20,000 numbers.
#### What is a good score?
There is no general limit. With some models, two unrelated texts have 0.7, with others 0.1. Compare the scores **between them**, and choose a limit by looking at your own examples.
#### When do you use it?
| Use it | Do not use it |
|---|---|
| to find the texts that answer a question | when the size matters: for a price or a distance in km, 10 and 1000 have the same direction |
| to find two questions that say the same thing | to know if a text is **true**: near means "same subject", not "right" |
| to recommend a product that looks like another one | to compare vectors from two different models: their numbers have no relation |

The second line on the right is important. "Shipping is free" and "Shipping is not free" are very near. The cosine does not see the contradiction.
### solved
Two vectors with a length of 1 have a cosine of 0.8. What is the distance between them?
```begin
import numpy as np

a = np.array([1.0, 0.0])
b = np.array([0.8, 0.6])          # both have a length of 1, and their cosine is 0.8

# write your code here
```
### plan
1. **Start:** |a − b|² = |a|² + |b|² − 2 a·b.
2. **Lengths of 1:** = 1 + 1 − 2 × 0.8 = 0.4.
3. **Root:** 0.632.
4. **So:** if the cosine grows, the distance becomes smaller. The order of the results is the same.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the first vector, with length 1
a = np.array([1.0, 0.0])
# the second vector, also with length 1
b = np.array([0.8, 0.6])
# the cosine, the real distance, and the distance from the formula √(2 − 2 × cosine)
print(a @ b, np.linalg.norm(a - b), np.sqrt(2 - 2 * 0.8))
```
```output
0.8 0.6324555320336759 0.6324555320336758
```
### practice
Without a loop on the lines of the table:

1. `normalize(table)`: a new table where each line has a length of 1. A line of zeros stays zeros. It works for one vector too.
2. `nearest(q, table, k)`: the places of the `k` lines with the best cosine, the best first (a NumPy array). `q` and `table` are **not** normalized. If `k` is bigger than the table, return all.
3. `duplicates(table, limit)`: all the pairs `(i, j)` with `i < j` and a cosine of `limit` or more, sorted. It finds texts that say the same thing.
```starter
import numpy as np

def normalize(table):
    pass

def nearest(q, table, k):
    pass

def duplicates(table, limit):
    pass


table = np.array([[2.0, 2], [9, 9], [2, 0.1], [0, 0]])
print(nearest(np.array([1.0, 1.0]), table, 2))
```
```tests
import numpy as np, time
T = np.array([[3.0, 4], [0, 0], [-6, 8]]); C = T.copy(); r = normalize(T)
assert r is not None, "normalize returns nothing yet."
assert np.allclose(r, [[.6, .8], [0, 0], [-.6, .8]]), f"You have {r}. A line of zeros should stay zeros, not nan."
assert np.array_equal(T, C), "Make a new table. Do not change the one that you received."
assert np.allclose(normalize(np.array([3, 4])), [.6, .8]), "One vector alone (with integers) should work too."
g = np.random.default_rng(0); X = g.normal(size=(500, 8)) * g.uniform(.1, 9, size=(500, 1)); q = g.normal(size=8) * 5
c = X @ q / np.linalg.norm(X, axis=1) / np.linalg.norm(q); n = nearest(q, X, 7); assert n is not None, "nearest returns nothing yet."
assert list(n) != list(np.argsort(-(X @ q))[:7]), "This is the order of the dot product: long vectors win. Normalize first."
assert list(n) == list(np.argsort(-c)[:7]), f"The 7 nearest lines should be {np.argsort(-c)[:7].tolist()}, the best first. You have {list(n)}."
assert list(nearest(q, X, 500)) == list(np.argsort(-c)) and len(nearest(q, X, 9999)) == 500, "If k is as big as the table, or bigger, return all the lines in order."
assert len(nearest(q, X, 1)) == 1, "k = 1 should give one place."
D = np.array([[1.0, 0], [2, 0], [0, 1], [5, .1], [-1, 0]]); d = duplicates(D, .99); assert d is not None, "duplicates returns nothing yet."
assert [tuple(int(v) for v in p) for p in d] == [(0, 1), (0, 3), (1, 3)], f"The pairs should be (0, 1), (0, 3), (1, 3). A line is not a duplicate of itself, and each pair is there one time. You have {d}."
assert list(duplicates(D[:1], .5)) == [], "One line alone has no pairs."
Y = g.normal(size=(1500, 64)); a = time.time(); duplicates(Y, .9); assert time.time() - a < 3, "This is slow. Calculate all the cosines with one multiplication: n @ n.T."
```
### hints
- `length = np.linalg.norm(table, axis=-1, keepdims=True)`, then `table / np.where(length == 0, 1, length)`.
- `argpartition(-scores, k)` gives an error if `k` is as big as the table. In this case, use `argsort`.
- `np.triu(s >= limit, 1)` keeps only `i < j`, and `np.argwhere` gives the places in order.
### quiz
? What does the cosine compare?
+ the directions of the two vectors
- their lengths
- the number of words
@ Three measures
> 1 is the same direction, and 0 is no relation.
? Each vector has a length of 1. What is the fast way to get the cosine?
+ the dot product
- the sum of the vector
- sorting the vector
@ The trick: length 1
> Divide by the length one time, when you save.
? Is a cosine of 0.7 a good score?
+ it depends on the model
- yes, always
- no, never
@ What is a good score?
> Compare the scores between them, and look at your own examples.
### summary
The cosine compares the directions of two vectors, and ignores their lengths.
#### What to remember
- 1: same direction. 0: no relation. −1: opposite.
- Cosine = dot product / (length × length). If the lengths are 1, only the dot product is left.
- A good score depends on the model. Compare scores with each other.

## Approximate nearest neighbours (HNSW)
### level
good to know
### overview
To compare a question with 10 million vectors one by one is slow. An **approximate** search looks at only some hundreds of them, and finds *almost* always the best ones.

The most used method is **HNSW**: a graph where each vector is linked to its neighbours. You walk from friend to friend, always nearer.
### course
#### Walk in a graph
Imagine that you look for a person in a city. You ask somebody: "who among your friends lives nearest to this address?" Then you ask this friend. After some steps, you arrive.

**Example: go from friend to friend**
```python
import numpy as np

rng = np.random.default_rng(1)
points = rng.random((2000, 2))
distances = ((points[:, None] - points[None]) ** 2).sum(2)
near = distances.argsort(1)[:, 1:9]

target = np.array([0.9, 0.9])
here = int(((points - 0.05) ** 2).sum(1).argmin())
looked = 0
while True:
    d = ((points[near[here]] - target) ** 2).sum(1)
    looked += len(d)
    best = near[here][d.argmin()]
    if ((points[best] - target) ** 2).sum() >= ((points[here] - target) ** 2).sum():
        break
    here = int(best)
exact = int(((points - target) ** 2).sum(1).argmin())
print("found:", here, " exact:", exact, " looked at", looked, "distances of 2000")
```
```output
found: 237  exact: 237  looked at 360 distances of 2000
```
**Explanation:**
- `near` has the 8 nearest points of each point. `1:9` leaves out the point itself.
- We start in the other corner. At each step, we go to the friend that is the nearest to the target.
- When no friend is nearer, we stop.
- We found the same point as the exact search, and we calculated only 360 distances, not 2000.
#### The H: levels
With only near friends, a long way needs many steps. HNSW has several levels. The top level has few points with **long** links, like a highway. You go near the target, go down one level, and continue with shorter links.
#### Do not stop too early
The walk can stop at a point that is good, but not the best (a local minimum). So HNSW keeps a **list** of the best candidates, and not only one point. The size of this list is `ef`:

| Setting | Bigger means |
|---|---|
| `M` (links per point) | better results, more memory |
| `ef_construction` | a better graph, slower to build |
| `ef_search` | better results, slower search |

#### Measure it
The quality is the **recall**: how many of the real 10 best did it find? 95 to 99% is usual.
#### Do you need it?
Up to about 100,000 vectors, the exact search with NumPy often takes only some milliseconds. For your project, start with the exact search.
### solved
The exact 5 nearest are 4, 8, 15, 16, 23. The approximate search gives 8, 4, 42, 15, 7. What is the recall? Does the order count?
```begin
exact, found = [4, 8, 15, 16, 23], [8, 4, 42, 15, 7]

# write your code here
```
### plan
1. **Common:** 4, 8 and 15. So 3.
2. **Recall:** 3 of 5 = 0.6.
3. **The order does not count** here: we compare two sets.
4. **For many questions,** take the mean of the recalls.
### solution
```python
# the exact result, and the fast result
exact, found = [4, 8, 15, 16, 23], [8, 4, 42, 15, 7]
# 3 of the 5 are found. A set has no order, so the order does not count
print(len(set(exact) & set(found)) / len(exact))
```
```output
0.6
```
### practice
1. `build(points, m)`: the graph: a list of sets. Link each point to its `m` nearest (without itself), and each link goes in the **two** directions. So a point can have more than `m` links.
2. `search(points, graph, q, start, ef)`: the search with a list.
   - `seen` contains the start. `results` is the list of the best points found, at most `ef`.
   - Take the nearest point that is **not opened yet** among the results. Look at all its neighbours that are not in `seen`, and add them to the results. Keep the `ef` nearest.
   - Stop when all the results are opened.
   - Return `(results, number of distances calculated)`, the results from the nearest to the farthest. The start counts as one distance.
```starter
import numpy as np

def build(points, m):
    pass

def search(points, graph, q, start, ef):
    pass


points = np.random.default_rng(0).random((500, 2))
graph = build(points, 6)
print(search(points, graph, np.array([0.5, 0.5]), 0, 10))
```
```tests
import numpy as np
P = np.array([[0.0], [1], [2.1], [3.3], [10]]); g = build(P, 1); assert g is not None, "build returns nothing yet."
assert [sorted(int(x) for x in s) for s in g] == [[1], [0, 2], [1, 3], [2, 4], [3]], f"With m = 1 on the points 0, 1, 2.1, 3.3 and 10, each point is linked to its nearest, in both directions. You have {[sorted(s) for s in g]}."
r = search(P, g, np.array([9.0]), 0, 1); assert r is not None and len(r) == 2, "search should return two things: the places, and the number of distances."
assert [int(x) for x in r[0]] == [4], f"From 0, the walk goes 0, 1, 2, 3, 4 to find the point 10, the nearest of 9. You have {r[0]}."
assert r[1] == 5, f"5 distances are calculated here: the start and 4 new points. You have {r[1]}. Do not calculate a point two times."
R = np.random.default_rng(3); X = R.random((600, 2)); G = build(X, 6); Q = R.random((40, 2))
assert all(i not in G[i] and len(G[i]) >= 6 for i in range(600)), "Each point needs at least m neighbours, without itself."
assert all(i in G[j] for i in range(600) for j in G[i]), "Each link should go in the two directions."
rec, work = {}, {}
for ef in (10, 40):
    a = []; b = []
    for q in Q:
        f, n = search(X, G, q, 0, ef); f = [int(x) for x in f]; d = ((X - q) ** 2).sum(1); e = d.argsort()[:10]
        assert len(f) == ef and list(d[f]) == sorted(d[f]), "The results should have `ef` points, from the nearest to the farthest."
        a.append(len(set(f[:10]) & set(e.tolist())) / 10); b.append(n)
    rec[ef], work[ef] = np.mean(a), np.mean(b)
assert rec[40] > .97, f"With ef = 40, the recall should be over 0.97, but you have {rec[40]:.2f}."
assert work[10] < work[40] < 450, f"You calculated {work[40]:.0f} distances of 600 on average. Look only at the neighbours that are not in `seen`."
```
### hints
- `np.argsort(distances[i])` starts with the point itself. Remove `i` before you take the `m` first.
- `results` can be a list of `(distance, place)`. After you add the neighbours: `results = sorted(results)[:ef]`.
- `next(((d, i) for d, i in results if i not in opened), None)` gives the next point to open. `None` means stop.
### quiz
? How does HNSW search?
+ it walks from neighbour to neighbour
- it compares with all the vectors
- it sorts the texts by date
@ Walk in a graph
> So it looks at only some hundreds of vectors.
? `ef_search` is bigger. What changes?
+ better results, but slower
- faster, but worse results
- less memory
@ Do not stop too early
> It is the size of the list of candidates.
? You have 5,000 vectors. What is a good start?
+ the exact search with NumPy
- an HNSW index with many levels
- a cluster of servers
@ Do you need it?
> Up to about 100,000 vectors, it takes only some milliseconds.
### summary
With millions of vectors, do not compare with all of them. Walk in a graph from neighbour to neighbour.
#### What to remember
- It is much faster, and it finds almost always the best ones.
- A bigger `ef_search`: better results, but slower.
- Up to about 100,000 vectors, the exact search with NumPy is enough.

## Vector database
### level
important
### overview
A **vector database** saves vectors with their texts and other information, and finds the nearest ones. It also does the usual work of a database: add, replace, delete, filter, save on the disk.

Examples: Chroma, Qdrant, Milvus, Weaviate, and PostgreSQL with pgvector.
### course
#### What is inside?
One line for each chunk:

| id | vector | text | metadata |
|---|---|---|---|
| `faq.md:0` | 0.12, −0.40, … | "Can I pay when…" | file, start, end, date, language |

**Metadata** is the information about the text. You need it to show the source, and to filter.
#### The four operations
**Example: a small vector database**
```python
import numpy as np
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("mini")

class Store:
    def __init__(self):
        self.rows = {}
    def upsert(self, id, text, **meta):
        self.rows[id] = (model.encode(text, normalize_embeddings=True), text, meta)
    def delete(self, id):
        self.rows.pop(id, None)
    def query(self, question, k=3, **where):
        q = model.encode(question, normalize_embeddings=True)
        ok = [(float(v @ q), id, text) for id, (v, text, meta) in self.rows.items()
              if all(meta.get(name) == value for name, value in where.items())]
        return sorted(ok, reverse=True)[:k]

store = Store()
store.upsert("1", "Refunds take 5 days", lang="en")
store.upsert("2", "Parcels arrive in 3 days", lang="en")
store.upsert("3", "Le colis arrive en 3 jours", lang="fr")
print(store.query("when is my delivery?", k=1))
print(store.query("money back", k=5, lang="en"))
```
```output
[(0.49162423610687256, '1', 'Refunds take 5 days')]
[(0.5229204893112183, '1', 'Refunds take 5 days'), (0.17123788595199585, '2', 'Parcels arrive in 3 days')]
```
**Explanation:**
- `upsert` adds a text, or replaces it if the id exists.
- `**meta` keeps extra information, like the language.
- `query` keeps only the rows with the right information, and then it sorts them by cosine.
- The first answer is not the right one: text 2 speaks about the delivery. Our small model does not see it, so always test your search.
#### Filter before, or after?
You want the 5 best **French** texts.

- **After:** take the 5 best, then remove the others. Maybe nothing is left!
- **Before:** search only in the French texts. This is right. Good databases do it.
#### A stable id
Give each chunk an id that does not change, for example `file:number`. When a file changes, delete all its old chunks and add the new ones. If you forget it, your answers will come from old texts.
#### Do you need a server?
For some thousands of chunks, a NumPy file and a JSON file are enough. For your 42 project, look at what the subject asks.
### solved
A file had 5 chunks, `a:0` to `a:4`. The new version has 3 chunks. You do an upsert of `a:0`, `a:1`, `a:2`. What is wrong?
```begin
import hashlib

rows = {f"a:{i}": ("a", f"old {i}") for i in range(5)}          # id -> (file, text)
hashes = {"a": "x"}

def update(file, chunks):
    pass          # write your code here, in place of pass


# try it
print(update("a", ["new 0", "new 1", "new 2"]), sorted(rows))
print(update("a", ["new 0", "new 1", "new 2"]))
```
### plan
1. **After the upsert:** `a:0` to `a:2` are new, and `a:3` and `a:4` are still the old ones.
2. **Problem:** the search can find a text that is not in the file any more.
3. **Solution:** delete by file first (`where file = a`), then add.
4. **Even better:** do nothing if the file did not change. Save a **hash** of its content, and compare.
### solution
```python
# to calculate a fingerprint of a text
import hashlib

# five old chunks: id → (file, text)
rows = {f"a:{i}": ("a", f"old {i}") for i in range(5)}
# the fingerprint of the file, from the last time
hashes = {"a": "x"}

# file is the name, chunks are the new texts
def update(file, chunks):
    # the fingerprint of the new content
    new = hashlib.sha256("\n".join(chunks).encode()).hexdigest()
    # is it the same as before?
    if hashes.get(file) == new:
        # then there is no work
        return "no change"
    # all the ids of this file
    for id in [i for i, (f, _) in rows.items() if f == file]:
        # delete the old chunks, also a:3 and a:4
        del rows[id]
    # write the new ones
    rows.update({f"{file}:{i}": (file, c) for i, c in enumerate(chunks)})
    # remember the new fingerprint
    hashes[file] = new
    # say what we did
    return f"{len(chunks)} chunks"

# the first time: 3 chunks, and no old ones
print(update("a", ["new 0", "new 1", "new 2"]), sorted(rows))
# the second time: no change
print(update("a", ["new 0", "new 1", "new 2"]))
```
```output
3 chunks ['a:0', 'a:1', 'a:2']
no change
```
### practice
Write a class `VectorStore` that saves on the disk:

- `upsert(id, vector, text, meta)`: normalize the vector. `meta` is a dict.
- `delete(where)`: delete all the rows whose meta contains all the pairs of `where`. Return how many. An empty `where` raises a `ValueError` (too dangerous).
- `query(vector, k, where=None)`: list of `(id, score)`, with the cosine, the best first. **Filter before** you take the k best. If two are equal, sort by id.
- `save(path)` and `VectorStore.load(path)`: the loaded store gives the same results. Use JSON.
- `len(store)` gives the number of rows. A vector with another size than the first raises a `ValueError`.
```starter
import json
import numpy as np

class VectorStore:
    pass


store = VectorStore()
if hasattr(store, "upsert"):
    store.upsert("a", [1, 0], "text a", {"lang": "en"})
    store.upsert("b", [3, 3], "text b", {"lang": "fr"})
    print(store.query([1, 0.1], 2, {"lang": "fr"}))
```
```tests
import math, json
assert all(hasattr(VectorStore, m) for m in ("upsert", "delete", "query", "save", "load")), "VectorStore needs the methods upsert, delete, query, save and load."
s = VectorStore(); V = [2, 0]
s.upsert("a", V, "A", {"f": "x", "lang": "en"}); s.upsert("b", [3, 3], "B", {"f": "x", "lang": "fr"}); s.upsert("c", [0, 9], "C", {"f": "y", "lang": "fr"}); s.upsert("d", [5, 0.1], "D", {"f": "y", "lang": "en"})
assert len(s) == 4, "len(store) should be 4."
r = s.query([1, 0], 2); assert r is not None, "query returns nothing yet."
assert [x[0] for x in r] == ["a", "d"] and math.isclose(r[0][1], 1, abs_tol=1e-6), f"The 2 nearest of (1, 0) are a (cosine 1), then d. You have {r}."
assert [x[0] for x in s.query([1, 0], 1, {"lang": "fr"})] == ["b"], "Filter first, and then take the k best: the best French row is b."
assert [x[0] for x in s.query([10, 0], 9, {"lang": "fr", "f": "y"})] == ["c"], "With two conditions, the two must be true."
assert s.query([1, 0], 3, {"nothing": 1}) == [] and VectorStore().query([1, 0], 3) == [], "No row, no result: an empty list, without an error."
s.upsert("a", [0, 1], "A2", {"f": "x"}); assert len(s) == 4 and [x[0] for x in s.query([0, 1], 2)] == ["a", "c"], "upsert with a known id should replace the row. And a and c are equal: sort by id."
for bad in ([1, 2, 3], [1]):
    try: s.upsert("z", bad, "", {}); ok = False
    except ValueError: ok = True
    assert ok and len(s) == 4, "A vector with another size: raise a ValueError, and add nothing."
s.save("store.json"); json.load(open("store.json")); t = VectorStore.load("store.json")
f = lambda st: [(i, round(x, 5)) for i, x in st.query([1, 2], 4)]
assert isinstance(t, VectorStore) and len(t) == 4 and f(t) == f(s), "After save and load, the results should be the same."
assert [x[0] for x in t.query([1, 0], 5, {"lang": "fr"})] == ["b", "c"], "The metadata should be saved too."
n = t.delete({"f": "y"}); assert n == 2 and len(t) == 2 and len(s) == 4, "delete should remove the 2 rows of the file y, return 2, and not touch the other store."
assert t.delete({"f": "y"}) == 0, "Nothing to delete: 0."
try: t.delete({}); ok = False
except ValueError: ok = True
assert ok and len(t) == 2, "delete with an empty where should raise a ValueError. Else one mistake deletes everything."
s.upsert("q", [0, 0], "", {}); assert [i for i, x in s.query([1, 0], 9)][-1] is not None and not any(math.isnan(x) for _, x in s.query([1, 0], 9)), "A vector of zeros should not give nan."
```
### hints
- Save the vectors as lists of `float`: JSON does not know NumPy arrays.
- One function for the filter: `all(meta.get(k) == v for k, v in where.items())`.
- `load` is a `@staticmethod` or a `@classmethod`: make an empty store, and fill its rows.
### quiz
? What is the metadata of a chunk?
+ information like the file, the date and the language
- the vector
- the answer of the model
@ What is inside?
> You need it to show the source, and to filter.
? You want the 5 best French texts. When do you filter?
+ before the search
- after the search
- never
@ Filter before, or after?
> If you filter after, maybe nothing is left.
? A file changes. What do you do with its old chunks?
+ delete them, and add the new ones
- keep both
- change only their date
@ A stable id
> Else your answers come from old texts.
### summary
It saves each vector with its text and its metadata, and finds the nearest ones.
#### What to remember
- Metadata (file, date, language) is for the filters and for the sources.
- Filter **before** the search, or maybe nothing is left.
- When a file changes, delete its old chunks before you add the new ones.

## pgvector
### level
good to know
### overview
**pgvector** is an extension for PostgreSQL. It adds a type `vector` and the search of the nearest ones. So your users, your orders and your vectors are in the **same** database.

If you already use PostgreSQL, it is often the best first choice.
### course
#### The SQL
```text
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
    id         bigserial PRIMARY KEY,
    file       text NOT NULL,
    content    text NOT NULL,
    embedding  vector(384) NOT NULL
);

SELECT file, content, 1 - (embedding <=> $1) AS similarity
FROM chunks
WHERE file LIKE 'docs/%'
ORDER BY embedding <=> $1
LIMIT 5;
```
#### The operators
| Operator | Meaning |
|---|---|
| `<=>` | cosine distance = 1 − cosine |
| `<->` | normal distance (L2) |
| `<#>` | dot product × −1 |

They are all **distances**: small = near. This is why `ORDER BY` goes from small to big, and why the dot product has a minus sign.
#### Try the idea here
The page has no PostgreSQL, but it has SQLite. We can add our own function `cosine_distance`, and the rest of the SQL is almost the same:

**Example: search with SQL**
```python
import json, sqlite3
import numpy as np
from pathlib import Path
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("mini")

def cosine_distance(a, b):
    a, b = np.array(json.loads(a)), np.array(json.loads(b))
    return float(1 - a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))

db = sqlite3.connect(":memory:")
db.create_function("cosine_distance", 2, cosine_distance)
db.execute("CREATE TABLE chunks (id INTEGER PRIMARY KEY, file TEXT, content TEXT, embedding TEXT)")
for f in sorted(Path("shop/docs").glob("*.md")):
    for part in f.read_text().split("\n\n"):
        db.execute("INSERT INTO chunks (file, content, embedding) VALUES (?, ?, ?)", (f.name, part, json.dumps(model.encode(part).tolist())))

q = json.dumps(model.encode("my package is lost").tolist())
for row in db.execute("SELECT file, content, 1 - cosine_distance(embedding, ?) AS similarity FROM chunks ORDER BY similarity DESC LIMIT 3", (q,)):
    print(row)
```
```output
('shipping.md', '## Lost parcels', 0.9530025536932232)
('shipping.md', 'A parcel is lost if there is no news for 10 days. Then we send a new one for free.\n', 0.6113343257100828)
('shipping.md', 'A normal parcel needs 3 to 5 days. An express parcel arrives the next day if the order is paid before 14:00.', 0.3995631255185115)
```
**Explanation:**
- `create_function` gives our Python function to SQLite.
- The vector is saved as a JSON text, because SQLite has no type for vectors.
- `?` is a place for a value. It is safer than putting the text in the SQL yourself.
- 1 - distance gives the similarity, and `LIMIT 3` keeps the three best.
#### The index
Without an index, PostgreSQL compares with **all** the rows: exact, and good for small tables. For big ones:
```text
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);
SET hnsw.ef_search = 100;
```
The operator of the index must be the operator of your query. An index `vector_cosine_ops` does nothing for a query with `<->`.
#### Never build SQL with +
Give the values as **parameters** (`$1`, `%s` or `?`). If you put the text of a user in the SQL yourself, the user can write SQL too. This is called SQL injection.
### solved
A colleague wrote `ORDER BY 1 - (embedding <=> $1) DESC LIMIT 5`. The results are right, but it is slow, even with the index. Why?
```begin
slow = """
SELECT file, 1 - (embedding <=> $1) AS similarity
FROM chunks
ORDER BY 1 - (embedding <=> $1) DESC
LIMIT 5
"""

# write the better query here
good = """
"""
print(good)
```
### plan
1. **The results are right:** the similarity from big to small is the same order as the distance from small to big.
2. **The index knows only one form:** `ORDER BY embedding <=> $1`, from small to big. With a calculation around it, PostgreSQL cannot use the index and reads all the rows.
3. **Repair:** sort by the distance, and calculate the similarity only in the `SELECT`.
4. **Check** with `EXPLAIN ANALYZE`: you want to see "Index Scan" and not "Seq Scan".
### solution
```python
# ORDER BY with the distance alone, small to big: only this form uses the index
good = """
SELECT file, 1 - (embedding <=> $1) AS similarity
FROM chunks
ORDER BY embedding <=> $1
LIMIT 5
"""
# look at it
print(good)
```
```output

SELECT file, 1 - (embedding <=> $1) AS similarity
FROM chunks
ORDER BY embedding <=> $1
LIMIT 5
```
### practice
1. `to_vector(numbers)`: the text that pgvector reads: `[1,2.5,-3]`, without spaces. Raise a `ValueError` if a number is NaN or infinite, or if the list is empty.
2. `distance(a, b, operator)`: calculate `<=>`, `<->` or `<#>`. Another operator raises a `ValueError`.
3. `search_sql(k, operator="<=>", folder=None)`: return `(sql, more)`. The SQL selects `file, content` from `chunks`, sorts by the distance to `$1`, and has `LIMIT $2`. With a folder, add `WHERE file LIKE $3`. `more` is the list of the parameters **after** the vector: `[k]`, or `[k, "docs/%"]` for the folder `docs`. The operator must be one of the three, else a `ValueError`. Never put the folder or `k` in the SQL text.
```starter
import math

def to_vector(numbers):
    pass

def distance(a, b, operator):
    pass

def search_sql(k, operator="<=>", folder=None):
    pass


print(to_vector([1, 2.5, -3]))
print(search_sql(5, folder="docs"))
```
```tests
import math, re
import numpy as np
r = to_vector([1, 2.5, -3]); assert r is not None, "to_vector returns nothing yet."
assert isinstance(r, str) and " " not in r and r[0] == "[" and r[-1] == "]" and [float(x) for x in r[1:-1].split(",")] == [1, 2.5, -3], f"It should be '[1,2.5,-3]', but you have {r!r}."
assert [float(x) for x in to_vector(np.array([.1, 1e-7], np.float64))[1:-1].split(",")] == [.1, 1e-7], "A NumPy array should work too, without 'np.float64(...)' in the text."
for bad in ([], [1, float("nan")], [float("inf")]):
    try: to_vector(bad); ok = False
    except ValueError: ok = True
    assert ok, f"to_vector({bad}) should raise a ValueError."
a, b = [3, 4], [4, 3]; d = distance(a, b, "<=>"); assert d is not None, "distance returns nothing yet."
assert math.isclose(d, 1 - 24 / 25, abs_tol=1e-9), f"<=> is 1 - cosine: 0.04 here. You have {d}."
assert math.isclose(distance(a, b, "<->"), math.sqrt(2)) and math.isclose(distance(a, b, "<#>"), -24), "<-> is the normal distance (1.414), and <#> is the dot product with a minus sign (-24)."
def bad(f, *x, **k):
    try: f(*x, **k); return False
    except ValueError: return True
assert bad(distance, a, b, "<+>") and bad(search_sql, 5, "; DROP TABLE chunks"), "An unknown operator should raise a ValueError."
r = search_sql(5); assert r is not None and len(r) == 2, "search_sql should return the SQL and the list of the other parameters."
n = lambda s: re.sub(r"\s+", " ", s).strip().rstrip(";").lower()
assert re.fullmatch(r"select file, ?content from chunks order by embedding <=> \$1(::vector)?( asc)? limit \$2", n(r[0])) and list(r[1]) == [5], f"The SQL should be: SELECT file, content FROM chunks ORDER BY embedding <=> $1 LIMIT $2. You have {n(r[0])!r} and {r[1]}."
s, p = search_sql(3, "<->", "docs' OR 1=1"); assert "or 1=1" not in s.lower(), "The folder comes from a user. It must be a parameter, never a part of the SQL text."
assert re.fullmatch(r"select file, ?content from chunks where file like \$3 order by embedding <-> \$1(::vector)?( asc)? limit \$2", n(s)) and list(p) == [3, "docs' OR 1=1/%"], f"With a folder: WHERE file LIKE $3 before ORDER BY, and the parameters [k, 'docs/%']. You have {n(s)!r} and {p}."
```
### hints
- `",".join(repr(float(x)) for x in numbers)` writes normal numbers. `math.isfinite(x)` finds NaN and infinity.
- The operator **is** a part of the SQL text, because it cannot be a parameter. So first check that it is in a fixed list.
- Make the SQL with a list of parts, and add the `WHERE` part only if there is a folder.
### real
**In this page:** SQLite, and a function that compares with every line. It gives the same order, but it has no HNSW index.

1. Start a PostgreSQL that already contains pgvector:
```text
docker run --rm --name vectors -e POSTGRES_PASSWORD=secret -p 5432:5432 -d pgvector/pgvector:pg18
docker exec -it vectors psql -U postgres
```
2. In `psql`, write:
```text
CREATE EXTENSION vector;
CREATE TABLE items (id bigserial PRIMARY KEY, embedding vector(3));
INSERT INTO items (embedding) VALUES ('[1,2,3]'), ('[4,5,6]'), ('[-1,0,1]');
SELECT id, embedding <=> '[1,2,2]' AS distance FROM items ORDER BY distance;
```
The first line of the result must be the id 1.
3. Leave with `\q`, and stop it with `docker stop vectors`. Because of `--rm`, the data is lost. In a project, add a volume.
### quiz
? Why is `ORDER BY` with `<=>` from small to big?
+ it is a distance, so small means near
- SQL knows only this order
- the vectors are sorted by date
@ The operators
> It is 1 − cosine.
? The index is `vector_cosine_ops`, and the query uses `<->`. What happens?
+ the index is not used
- the query is faster
- the table is deleted
@ The index
> The operator of the index must be the one of the query.
? How do you put the text of a user in a query?
+ as a parameter
- with a `+`
- with an f-string
@ Never build SQL with +
> Else the user can write SQL too. This is SQL injection.
### summary
pgvector adds vectors to PostgreSQL. So your users, orders and vectors are in one database.
#### What to remember
- `<=>` is the cosine distance: small means near, so order from small to big.
- The index and the query must use the same type of distance.
- Give the text of a user as a parameter, never inside the SQL text.

## Hybrid search
### level
important
### overview
BM25 is good for exact words, and embeddings are good for the meaning. They make **different** errors. So use the two, and put the results together. This is **hybrid search**.

The problem: their scores cannot be compared. A solution: use only the **ranks**.
### course
#### Two scores, two worlds
BM25 gives 6.3 or 14.2, the cosine gives 0.4 or 0.8. If you add them, BM25 decides everything.
#### Reciprocal rank fusion (RRF)
Forget the scores. Look only at the place in each list, and add `1 / (k + place)`, with k = 60:

**Example 1: join two rankings**
```python
bm25 = ["payments.md", "faq.md", "api.md"]
dense = ["refunds.md", "payments.md", "faq.md"]

scores = {}
for ranking in (bm25, dense):
    for place, name in enumerate(ranking, 1):
        scores[name] = scores.get(name, 0) + 1 / (60 + place)
for name in sorted(scores, key=scores.get, reverse=True):
    print(f"{name:12} {scores[name]:.4f}")
```
```output
payments.md  0.0325
faq.md       0.0320
refunds.md   0.0164
api.md       0.0159
```
**Explanation:**
- `enumerate(ranking, 1)` gives the places, and it starts at 1.
- payments.md is first and second: 1/61 + 1/62 = 0.0325.
- refunds.md is first, but only in one list: 1/61 = 0.0164.
- So a file that is good in the two lists goes to the top.
A text that is good in **both** lists goes to the top. It is simple, it has almost no settings, and it works well.
#### Measure on the shop
The file `shop/questions.json` contains 24 questions with the place of the right answer. We count how often the right chunk is in the first results:

**Example 2: compare three searches on 24 questions**
```python
import json, math, re
from collections import Counter
from pathlib import Path
from sentence_transformers import SentenceTransformer

chunks = []
for f in sorted(Path("shop").rglob("*.*")):
    if f.suffix in (".md", ".py"):
        text = f.read_text()
        chunks += [(str(f.relative_to("shop")), i, min(i + 400, len(text)), text[i:i + 400]) for i in range(0, max(len(text) - 100, 1), 300)]

words = lambda t: re.findall(r"[a-z]+|\d+", t.lower())
docs = [Counter(words(c[3])) for c in chunks]
N, mean, found_in = len(docs), sum(sum(d.values()) for d in docs) / len(docs), Counter(w for d in docs for w in d)
model = SentenceTransformer("mini")
table = model.encode([c[3] for c in chunks], normalize_embeddings=True)

def bm25(q):
    s = [sum(math.log(1 + (N - found_in[w] + 0.5) / (found_in[w] + 0.5)) * d[w] * 2.5 / (d[w] + 1.5 * (0.25 + 0.75 * sum(d.values()) / mean)) for w in words(q)) for d in docs]
    return sorted(range(N), key=lambda i: -s[i])

def dense(q):
    return list((-(table @ model.encode(q, normalize_embeddings=True))).argsort())

def hybrid(q):
    s = Counter()
    for ranking in (bm25(q), dense(q)):
        for place, i in enumerate(ranking, 1):
            s[i] += 1 / (60 + place)
    return [i for i, _ in s.most_common()]

questions = json.loads(Path("shop/questions.json").read_text())
print(len(chunks), "chunks,", len(questions), "questions. The right chunk is in the first...")
for name, method in (("bm25", bm25), ("dense", dense), ("hybrid", hybrid)):
    good = {1: 0, 3: 0, 5: 0}
    for q in questions:
        for place, i in enumerate(method(q["question"]), 1):
            file, a, b, _ = chunks[i]
            if file == q["file"] and a <= q["start"] and q["end"] <= b:
                for k in good: good[k] += place <= k
                break
    print(f"{name:7}", good)
```
```output
29 chunks, 24 questions. The right chunk is in the first...
bm25    {1: 13, 3: 20, 5: 20}
dense   {1: 14, 3: 20, 5: 22}
hybrid  {1: 16, 3: 21, 5: 23}
```
**Explanation:**
- First we cut the files in chunks of 400 characters. A new one starts every 300, so they overlap.
- `bm25`, `dense` and `hybrid` each give the chunks in order, from the best to the worst.
- For each question, we look for the place of the right chunk. `good[k]` counts if it is in the first k.
- Hybrid is the best: the right chunk is first for 16 questions, and in the first 5 for 23.
These numbers are for this small invented project, with an imitation of an embedding model. On your data, measure again.
#### Another way: scores with weights
Put each list of scores between 0 and 1 (min-max), then `0.5 × a + 0.5 × b`. You can change the weights, but one strange score can spoil the scale. RRF is a safer start.
### solved
List 1: A, B, C. List 2: C, A, D. Calculate RRF with k = 60. What is the order?
```begin
lists = [["A", "B", "C"], ["C", "A", "D"]]

# write your code here
```
### plan
1. **A:** 1/61 + 1/62 = 0.03252.
2. **C:** 1/63 + 1/61 = 0.03227.
3. **B:** 1/62 = 0.01613. **D:** 1/63 = 0.01587.
4. **Order:** A, C, B, D. The two that are in both lists are first.
### solution
```python
# the two result lists
lists = [["A", "B", "C"], ["C", "A", "D"]]
# the points of each text
score = {}
# take each list
for ranking in lists:
    # place starts at 1
    for place, x in enumerate(ranking, 1):
        # a good place gives more points, and the points of the two lists are added
        score[x] = score.get(x, 0) + 1 / (60 + place)
# from the most to the fewest points
print({x: round(s, 5) for x, s in sorted(score.items(), key=lambda p: -p[1])})
```
```output
{'A': 0.03252, 'C': 0.03227, 'B': 0.01613, 'D': 0.01587}
```
### practice
1. `rrf(rankings, k=60, weights=None)`: `rankings` is a list of lists of names. Return the list of `(name, score)`, the best first (if two are equal, by name). `weights` gives a number for each ranking (all 1 by default). If a name is two times in one ranking, only its first place counts.
2. `scale(scores)`: a dict name → score. Put the scores between 0 and 1: the smallest becomes 0, the biggest 1. If all are equal, each one becomes 0.
3. `mix(a, b, weight)`: two dicts of scores. Scale them, then `weight × a + (1 − weight) × b`. A name that is absent in one dict has 0 there. Return the list like in `rrf`.
```starter
def rrf(rankings, k=60, weights=None):
    pass

def scale(scores):
    pass

def mix(a, b, weight):
    pass


print(rrf([["A", "B", "C"], ["C", "A", "D"]]))
```
```tests
import math
r = rrf([["A", "B", "C"], ["C", "A", "D"]]); assert r is not None, "rrf returns nothing yet."
assert [x[0] for x in r] == ["A", "C", "B", "D"], f"The order should be A, C, B, D. You have {r}."
assert math.isclose(r[0][1], 1 / 61 + 1 / 62), f"The score of A should be 1/61 + 1/62. The first place is 1, not 0. You have {r[0][1]}."
assert math.isclose(dict(rrf([["A"], ["A"]], k=1))["A"], 1), "Use the setting k that you receive."
assert [x[0] for x in rrf([["A", "B"], ["B", "A"]])] == ["A", "B"], "If two scores are equal, sort by name."
assert [x[0] for x in rrf([["A", "B"], ["B", "A"]], weights=[1, 2])] == ["B", "A"], "The second ranking has a weight of 2, so B is first."
d = dict(rrf([["A", "A", "B", "A"]])); assert math.isclose(d["A"], 1 / 61) and math.isclose(d["B"], 1 / 63), "A is there three times, and only its first place counts. The places of the others do not change."
assert rrf([]) == [] and rrf([[], []]) == [], "Without results, return an empty list."
s = scale({"x": 2, "y": 10, "z": 6}); assert s is not None, "scale returns nothing yet."
assert s == {"x": 0, "y": 1, "z": .5}, f"2, 10 and 6 become 0, 1 and 0.5. You have {s}."
assert scale({"x": 3, "y": 3}) == {"x": 0, "y": 0} and scale({}) == {}, "If all are equal, or if there is nothing, do not divide by zero."
m = mix({"x": 2, "y": 10}, {"y": .1, "z": .9, "w": .5}, .5); assert m is not None, "mix returns nothing yet."
assert [x[0] for x in m] == ["y", "z", "w", "x"] and all(math.isclose(a, b) for a, b in zip([x[1] for x in m], [.5, .5, .25, 0])), f"You have {m}."
assert mix({"x": 2, "y": 10}, {"z": 1, "y": 0}, 1)[0][0] == "y", "With a weight of 1, only the first dict counts."
```
### hints
- `list(dict.fromkeys(ranking))` would change the places of the next names. Use `enumerate` on the full list and a set `seen`.
- `sorted(score.items(), key=lambda p: (-p[1], p[0]))`.
- In `mix`: `names = set(a) | set(b)`, and `a.get(name, 0)` after the scale.
### quiz
? Why can you not simply add the two scores?
+ the numbers of BM25 are much bigger
- one of them is always 0
- they are texts
@ Two scores, two worlds
> BM25 would decide everything.
? What does RRF use?
+ only the place in each list
- the scores
- the length of the texts
@ Reciprocal rank fusion (RRF)
> A text that is good in both lists goes to the top.
? Hybrid search is better on the shop. What do you do for your own data?
+ measure again
- nothing, it is always better
- use only BM25
@ Measure on the shop
> These numbers are for this small project.
### summary
Use BM25 for the exact words and embeddings for the meaning, then put the two lists together.
#### What to remember
- You cannot add the scores, because they have different scales.
- RRF uses only the place in each list: add `1 / (60 + place)`.
- It is not always better. Measure on your own data.

## Reranking
### level
important
### overview
Search in two steps:

1. A **fast** search takes 50 good candidates from a million texts.
2. A **slow and precise** model reads each candidate together with the question, and gives a new order.

The second step is **reranking**.
### course
#### Why is it more precise?
- **Embeddings (bi-encoder):** the text becomes a vector *before* the question is known. The vector must be good for all the possible questions.
- **Reranker (cross-encoder):** the model reads the question **and** the text together, word by word. It can see that "after 14:00" is not "before 14:00". But it must run one time for each pair, so it cannot read a million texts.
```text
from sentence_transformers import CrossEncoder

model = CrossEncoder("cross-encoder/ms-marco-MiniLM-L6-v2")
scores = model.predict([(question, text) for text in candidates])
```
This code is for your computer. The page has no reranker.
#### The time
**Example 1: how long does it take?**
```python
candidates, pair_ms = 50, 4
print("rerank 50 texts:", candidates * pair_ms, "ms")
print("rerank 1,000,000 texts:", 1_000_000 * pair_ms / 1000 / 60, "minutes")
```
```output
rerank 50 texts: 200 ms
rerank 1,000,000 texts: 66.66666666666667 minutes
```
**Explanation:**
- 50 texts × 4 ms = 200 ms. This is fine.
- 1,000,000 texts × 4 ms = 4000 seconds, so more than one hour.
- So we rerank only the first 50 results of a fast search.
#### An example with a simple reranker
Ours gives points if the words of the question are **near each other** in the text:

**Example 2: are the words near each other?**
```python
import re

def closeness(question, text):
    q = set(re.findall(r"\w+", question.lower())) - {"the", "a", "is", "of", "how"}
    words = re.findall(r"\w+", text.lower())
    best = 0
    for i in range(len(words)):
        best = max(best, len(q & set(words[i:i + 6])))
    return best / max(len(q), 1)

texts = ["The link is short. A password has 12 characters. The time to reset is long.",
         "The link to reset a password works for 1 hour."]
for t in texts:
    print(round(closeness("reset password link", t), 2), t)
```
```output
0.67 The link is short. A password has 12 characters. The time to reset is long.
1.0 The link to reset a password works for 1 hour.
```
**Explanation:**
- We take the question without the small words: reset, password, link.
- We move a window of 6 words over the text, and we count the words of the question inside.
- In the first text, a window never has more than 2 of the 3: 0.67.
- In the second one, all three are together: 1.0.
The two texts contain the same words, so BM25 almost cannot choose. The second is clearly better.
#### Rules
- The reranker can only sort what the first step found. If the good text is not in the 50, it is lost. So the first step needs a good **recall**, and the second a good **precision**.
- Keep 3 to 10 texts for the prompt.
- Measure: is the gain worth the time?
#### Different texts, too
The 5 best texts can say the same thing 5 times. **MMR** chooses one after the other: near the question, but far from the texts already chosen.
### solved
The first step finds the right text in the first 5 for 60% of the questions, and in the first 50 for 92%. What can a perfect reranker on 50 candidates reach for the first 5? And on 5 candidates?
```begin
found_at = {5: 0.60, 50: 0.92}

# write your code here
```
### plan
1. **On 50:** in 92% of the cases, the text is there, and a perfect reranker puts it first. So at most 92%.
2. **On 5:** it only changes the order inside the 5. The recall@5 stays 60%.
3. **Conclusion:** give more candidates than you keep.
4. **The 8% that are left** need a better first step: chunks, hybrid search, better questions.
### solution
```python
# candidates → how often the right text is among them
found_at = {5: 0.60, 50: 0.92}
# take the two cases
for candidates, recall in found_at.items():
    # a reranker can only change the order: it cannot find an absent text
    print(f"{candidates:2} candidates: at most {recall:.0%} in the first 5 after reranking")
```
```output
 5 candidates: at most 60% in the first 5 after reranking
50 candidates: at most 92% in the first 5 after reranking
```
### practice
1. `rerank(question, candidates, score, k, limit=None)`: `score(question, text)` is the slow function. Return the `k` best texts, the best first. If two are equal, keep the order of the first step. Call `score` one time per **different** text. With a `limit`, remove the texts with a score under it.
2. `mmr(q, table, k, weight)`: `q` and the lines of `table` have a length of 1. Choose `k` places, one after the other. Each time, take the biggest `weight × cos(q, text) − (1 − weight) × (biggest cosine with a text already chosen)`. For the first one, the second part is 0. If two are equal, take the smaller place.
```starter
import numpy as np

def rerank(question, candidates, score, k, limit=None):
    pass

def mmr(q, table, k, weight):
    pass


print(rerank("cat", ["a dog", "a cat", "cat cat"], lambda q, t: t.count(q), 2))
```
```tests
import numpy as np
calls = []
def sc(q, t): calls.append(t); assert q == "q", "Give the question first, then the text."; return {"a": 1, "b": 5, "c": 5, "d": 0, "e": 3}[t]
C = ["a", "b", "a", "c", "d", "e"]; r = rerank("q", C, sc, 3); assert r is not None, "rerank returns nothing yet."
assert list(r) == ["b", "c", "e"], f"The scores are b 5, c 5, e 3. b was before c in the first step, so it stays before. You have {r}."
assert sorted(calls) == ["a", "b", "c", "d", "e"], f"score is slow: call it one time for each different text. You called it with {calls}."
assert list(rerank("q", C, sc, 10)) == ["b", "c", "e", "a", "d"], "A text that is there two times should be there one time in the result."
assert list(rerank("q", C, sc, 10, 3)) == ["b", "c", "e"], "With limit=3, keep the scores of 3 or more."
assert list(rerank("q", C, sc, 10, 0)) == ["b", "c", "e", "a", "d"], "limit=0 is a real limit, not 'no limit'. The score 0 is not under 0."
assert list(rerank("q", [], sc, 3)) == [], "Without candidates, return an empty list."
n = lambda v: np.array(v, float) / np.linalg.norm(v); q = n([1, 0, 0]); T = np.array([n([1, .1, 0]), n([1, .12, 0]), n([1, 0, .9]), n([0, 1, 0])])
m = mmr(q, T, 3, .5); assert m is not None, "mmr returns nothing yet."
def ref(q, T, k, w):
    ch = []
    while len(ch) < min(k, len(T)):
        s = [-9 if i in ch else w * (q @ T[i]) - (1 - w) * (max(T[i] @ T[j] for j in ch) if ch else 0) for i in range(len(T))]; ch.append(int(np.argmax(np.round(s, 12))))
    return ch
assert [int(x) for x in m] == ref(q, T, 3, .5), f"With a weight of 0.5, the choice should be {ref(q, T, 3, .5)}: text 1 says the same thing as text 0. You have {list(m)}."
assert [int(x) for x in mmr(q, T, 4, 1)] == [0, 1, 2, 3], "With a weight of 1, only the question counts: 0, 1, 2, 3."
g = np.random.default_rng(1); X = g.normal(size=(30, 5)); X /= np.linalg.norm(X, axis=1, keepdims=True)
assert [int(x) for x in mmr(X[3], X, 10, .7)] == ref(X[3], X, 10, .7), "The choice is not right on a bigger example. Compare with ALL the texts already chosen, and take the biggest cosine."
assert len(mmr(q, T, 99, .5)) == 4, "If k is bigger than the table, return all the places, one time each."
```
### hints
- `different = list(dict.fromkeys(candidates))` removes the doubles and keeps the order. `sorted` keeps the order of equal elements.
- Write `if limit is not None`, because 0 is also False.
- In `mmr`, a loop: calculate the value of each place that is not chosen, and take the best with `max(..., key=...)`.
### quiz
? Why is a reranker more precise?
+ it reads the question and the text together
- it has more memory
- it uses only exact words
@ Why is it more precise?
> An embedding is made before the question is known.
? The good text is not in the 50 candidates. What can the reranker do?
+ nothing, the text is lost
- find it in the index
- write it again
@ Rules
> So the first step needs a good recall.
? The 5 best texts say the same thing. What helps?
+ MMR
- a bigger k1
- a longer prompt
@ Different texts, too
> It chooses texts that are near the question, but different from each other.
### summary
A fast search takes many candidates. Then a slow and precise model puts them in a better order.
#### What to remember
- The reranker reads the question and the text together, so it is more precise.
- It cannot find a text that the first search lost. So the first step needs a good recall.
- MMR chooses texts that are near the question, but not copies of each other.
