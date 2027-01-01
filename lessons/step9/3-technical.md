# Get the job :: Technical rounds

## Live coding: text and data
### level
very important
### overview
In live coding, somebody watches while you solve a small problem in 30 to 45 minutes. They look less at the last line and more at your way: do you ask, do you test, do you stay calm?

For AI jobs the problems are often about texts, tokens, search and lists.
### course
#### Six steps, always the same
1. **Repeat** the problem in your words. Ask about empty input, size, and equal values.
2. **One example** by hand, with the result.
3. **Say the simple way first,** and how slow it is: "Compare all pairs, O(n²)."
4. **Write** it, and speak while you write.
5. **Test** with your example, and with a strange case.
6. **Better?** Now talk about speed, and only then change it.

A simple program that works is better than a clever one that is half finished.
#### Tools that solve many problems
| You need | Use |
|---|---|
| seen before? count? | `set`, `dict`, `Counter` |
| the k biggest | `heapq.nlargest` |
| the longest or shortest part of a list | two positions that move (sliding window) |
| remove the oldest | `OrderedDict`, `deque` |
| find in a sorted list | `bisect` |

#### An example: the sliding window
The longest part of a list of tokens without a double token:

**Example: the longest part without a double**
```python
def longest_unique(tokens):
    last, start, best = {}, 0, 0
    for i, token in enumerate(tokens):
        if token in last and last[token] >= start:
            start = last[token] + 1
        last[token] = i
        best = max(best, i - start + 1)
    return best

print(longest_unique("the cat saw the dog".split()))
print(longest_unique([]), longest_unique(["a", "a"]))
```
```output
4
0 1
```
**Explanation:**
- `last` remembers the last place of each token, and `start` is the start of the part.
- When we see "the" again, `start` jumps to the place after the first "the".
- So the best part is "cat saw the dog": 4 tokens.
- An empty list gives 0, and two times the same token gives 1.
The slow way looks at all parts of the list. This one looks at each token one time: O(n).
#### If you are stuck
Say it: "I see that I need to know the last position of each token, but I do not know yet how to move the start." Then the other person can help with a hint. Taking a hint well is a good sign. Ten minutes of silence are not.
### solved
"You have a text of tokens and a limit. Give the k most frequent words. If two are equal, the one that came first." Solve it with a loud voice.
```begin
from collections import Counter

def most_frequent(text, k):
    pass          # write your code here, in place of pass


# try it
print(most_frequent("b a b c a", 2), most_frequent("", 3), most_frequent("a", 0))
```
### plan
1. **Questions:** are capitals different? What if there are fewer than k words?
2. **Example:** `b a b c a`, k = 2 → `b, a` (both 2 times, b came first).
3. **Simple way:** count with a dict, sort by the count. O(n log n).
4. **Equal counts:** Python keeps the order of a dict, and the sort is stable. So the first one stays first.
5. **Test:** the example, an empty text, k = 0.
### solution
```python
# the tools that we need
from collections import Counter

# k is how many words we want
def most_frequent(text, k):
    # small letters, cut into words, and count
    count = Counter(text.lower().split())
    # from the most to the fewest. sorted keeps the order of equal words, so the first
    # one stays first
    return sorted(count, key=lambda w: -count[w])[:k]

# a normal case, an empty text, and k = 0
print(most_frequent("b a b c a", 2), most_frequent("", 3), most_frequent("a", 0))
```
```output
['b', 'a'] [] []
```
### practice
Take a clock: 40 minutes for all three.

1. `top_k(scores, k)`: `scores` is a list of `(id, score)`. The same id can be there several times: use its **best** score. Return the k best ids. If equal, the smaller id first.
2. A class `LRU(size)`, a cache that forgets what was not used for the longest time. `get(key)` returns the value or `None`. `put(key, value)` saves it. Both make the key "just used". With more than `size` keys, the oldest one is removed. Both must be O(1), so do not search in a list.
3. `shortest_part(tokens, wanted)`: the shortest part of the list `tokens` that contains **all** words of the set `wanted`. Return `(start, end)`, with `end` not included. If several are equally short, the first. If there is none, `None`. If `wanted` is empty, `(0, 0)`.
```starter
from collections import OrderedDict

def top_k(scores, k):
    pass

class LRU:
    def __init__(self, size):
        self.size = size

    def get(self, key):
        pass

    def put(self, key, value):
        pass

def shortest_part(tokens, wanted):
    pass


print(top_k([("b", 0.9), ("a", 0.9), ("b", 0.2), ("c", 0.5)], 2))
print(shortest_part("a x b a c b".split(), {"a", "b", "c"}))
```
```tests
r = top_k([("b", 0.2), ("a", 0.9), ("b", 0.9), ("c", 0.95), ("a", 0.1)], 2); assert r is not None, "top_k returns nothing yet."
assert list(r) == ["c", "a"], f"The best score of a and b is 0.9 for both, and a is smaller. You have {r}."
assert list(top_k([("a", 1)], 5)) == ["a"] and list(top_k([], 3)) == [] and list(top_k([("a", -2), ("b", -1)], 1)) == ["b"], "k can be too big, the list can be empty, and scores can be negative."
c = LRU(2); c.put("a", 1); c.put("b", 2); assert c.get("a") == 1, f"get('a') should be 1. You have {c.get('a')!r}."
c.put("c", 3); assert c.get("b") is None and c.get("a") == 1 and c.get("c") == 3, "a was used after b, so b is the oldest and must go."
c.put("a", 9); c.put("d", 4); assert c.get("a") == 9 and c.get("c") is None, "A put of an old key changes the value and makes it just used. So c must go."
c = LRU(1); c.put("x", 0); assert c.get("x") == 0, "The value 0 is a real value, and not an absent one."
import time; c = LRU(20000); s = time.time()
for i in range(20000): c.put(i, i)
for i in range(20000): c.get(i)
assert time.time() - s < 3, "Too slow: do not search through a list at each call."
r = shortest_part("a x b a c b".split(), {"a", "b", "c"}); assert r is not None, "shortest_part returns nothing yet."
assert tuple(r) == (2, 5), f"'b a c' and 'a c b' both have 3 tokens. The first one starts at 2. You have {r}."
assert shortest_part(["a"], {"a", "b"}) is None and tuple(shortest_part(["x", "a"], {"a"})) == (1, 2) and tuple(shortest_part([], set())) == (0, 0), "Look at the special cases in the text."
import random; g = random.Random(1)
for _ in range(60):
    t = [g.choice("abcd") for _ in range(12)]; w = set("abc"); b = min(((e - s, s, e) for s in range(12) for e in range(s, 13) if w <= set(t[s:e])), default=None); r = shortest_part(t, w)
    assert (r and tuple(r)) == (b and b[1:]), f"For {t} the shortest part is {b and b[1:]}. You have {r}."
```
### hints
- `top_k`: first a dict id → best score. Then `sorted(best, key=lambda i: (-best[i], i))[:k]`.
- `LRU`: `OrderedDict` has `move_to_end(key)` and `popitem(last=False)` (removes the oldest).
- `shortest_part`: move the end to the right until all words are inside. Then move the start to the right as long as all are still inside. Count the words with a dict.
### quiz
? What do you do first?
+ repeat the problem, and ask questions
- write the fastest solution
- stay silent and think
@ Six steps, always the same
> Ask about empty input, size and equal values.
? You need the 5 biggest numbers of a long list. What do you use?
+ `heapq.nlargest`
- `Counter`
- `deque`
@ Tools that solve many problems
> It does not sort the full list.
? You are stuck. What do you do?
+ say what you know, and what is missing
- stay silent for ten minutes
- delete everything
@ If you are stuck
> Taking a hint well is a good sign.
### summary
They look at the way you work, and not only at the last line. So speak while you think.
#### What to remember
- Repeat the problem, and ask about empty input, size and equal values.
- Write the simple solution first, test it, then make it better.
- Useful tools: `dict`, `Counter`, `heapq.nlargest`.
- If you are stuck, say what you know and what is missing.

## Live coding: models from zero
### level
important
### overview
The other type of live coding: "Write softmax." "Write k-means." "Write one step of attention." With NumPy, and without a library that does it for you.

You wrote all of this in steps 1 to 5. Now you do it with a clock.
### course
#### What they ask often
- Softmax and cross-entropy, **stable** for big numbers
- One step of gradient descent for a linear or logistic regression
- k-means, or k nearest neighbours
- Attention, with a mask
- Cosine similarity of one vector with many
- Sampling with temperature, top-k or top-p

#### Shapes first
Write the shape next to each line as a comment. It finds most errors before you run anything:

**Example: attention with the shapes**
```python
import numpy as np

def attention(q, k, v):                                    # q: (n, d)   k: (m, d)   v: (m, e)
    scores = q @ k.T / np.sqrt(q.shape[-1])                # (n, m)
    scores = scores - scores.max(axis=-1, keepdims=True)   # stable
    weights = np.exp(scores)
    weights = weights / weights.sum(axis=-1, keepdims=True)  # each row has the sum 1
    return weights @ v                                     # (n, e)

rng = np.random.default_rng(0)
print(attention(rng.normal(size=(2, 4)), rng.normal(size=(3, 4)), rng.normal(size=(3, 5))).shape)
```
```output
(2, 5)
```
**Explanation:**
- q is (2, 4) and k is (3, 4). So `q @ k.T` gives the scores: (2, 3).
- We take away the biggest score, so `np.exp` never gets a number that is too big.
- Each row of the weights has the sum 1.
- (2, 3) @ (3, 5) = (2, 5): one new vector for each question.
#### Say the traps before they ask
- `exp(1000)` is infinite → subtract the maximum first.
- `log(0)` → calculate the log directly from the scores, and not from the softmax.
- An empty group in k-means → keep the old center.
- `axis` forgotten → the sum goes over everything.

#### Test with a case that you know
Softmax of equal numbers gives equal parts. Cross-entropy of a model that knows nothing about 4 classes is ln 4 = 1.386. Say this in the interview: it shows that you check your work.
### solved
"Write the cross-entropy for a batch, from logits. It must work for logits like 1000."
```begin
import numpy as np

def cross_entropy(z, y):
    pass          # write your code here, in place of pass


# try it
print(round(cross_entropy(np.zeros((2, 4)), np.array([0, 3])), 3))
print(cross_entropy(np.array([[1000.0, 0.0]]), np.array([0])))
```
### plan
1. **Shapes:** logits (n, c), labels (n,). The result is one number.
2. **Formula:** −log softmax of the right class = −(z_right − log Σ e^z).
3. **Stable:** log Σ e^z = m + log Σ e^(z − m), with m the maximum.
4. **Test:** equal logits with 4 classes → 1.386. Logits [1000, 0] with label 0 → 0.
### solution
```python
# NumPy, for the arrays
import numpy as np

# z: the logits, one row for each example. y: the right classes
def cross_entropy(z, y):
    # the biggest logit of each row
    m = z.max(axis=1, keepdims=True)
    # the log of the sum, without e^1000
    log_sum = m[:, 0] + np.log(np.exp(z - m).sum(axis=1))
    # minus the logit of the right class, then the mean
    return float(np.mean(log_sum - z[np.arange(len(z)), y]))

# with equal logits it must be log(4) = 1.386
print(round(cross_entropy(np.zeros((2, 4)), np.array([0, 3])), 3))
# with 1000 it gives 0, not nan
print(cross_entropy(np.array([[1000.0, 0.0]]), np.array([0])))
```
```output
1.386
0.0
```
### practice
Take a clock: 40 minutes for all three. Only NumPy.

1. `k_means(x, centers, steps)`: `x` has the shape (n, d), `centers` (k, d). In each step: give each point to the nearest center (if equal, the first), then each center becomes the mean of its points. A center without points stays. Return `(centers, labels)`: the centers after all steps, and the labels that belong to **these** centers.
2. `top_p(logits, p)`: return the probabilities after top-p. Softmax first. Then keep the smallest number of the most probable tokens whose sum is at least `p`. The others become 0, and the rest is divided by its sum. If two are equal, the smaller index first.
3. `nearest(query, vectors, k)`: the indices of the k vectors with the highest cosine similarity, the best first (if equal, the smaller index). A vector with only zeros has the similarity 0.
```starter
import numpy as np

def k_means(x, centers, steps):
    pass

def top_p(logits, p):
    pass

def nearest(query, vectors, k):
    pass


x = np.array([[0.0, 0.0], [0.0, 1.0], [9.0, 9.0], [9.0, 8.0]])
print(k_means(x, np.array([[0.0, 0.0], [5.0, 5.0]]), 3))
print(top_p(np.log(np.array([0.5, 0.3, 0.2])), 0.7))
```
```tests
import numpy as np
x = np.array([[0.0], [2.0], [10.0], [12.0]]); c = np.array([[0.0], [3.0], [100.0]]); K = c.copy()
r = k_means(x, c, 1); assert r is not None, "k_means returns nothing yet."
assert np.allclose(r[0], [[0], [8], [100]]) and list(r[1]) == [0, 0, 1, 1], f"After one step the centers are 0, 8 and 100 (no point, so it stays). With these new centers, the point 2 belongs to center 0. You have {r}."
assert np.array_equal(c, K), "Do not change the centers that you received."
r = k_means(x, c, 5); assert np.allclose(r[0], [[1], [11], [100]]), f"After 5 steps the centers are 1, 11 and 100. You have {r[0]}."
r = k_means(x, c, 0); assert np.allclose(r[0], K) and list(r[1]) == [0, 1, 1, 1], "With 0 steps, the centers stay, and there are still labels."
r = top_p(np.log(np.array([0.2, 0.5, 0.3])), 0.6); assert r is not None, "top_p returns nothing yet."
assert np.allclose(r, [0, 0.625, 0.375]), f"0.5 is not enough for 0.6, so 0.3 is also kept. Then divide by 0.8. You have {r}."
assert np.allclose(top_p(np.array([1000.0, 0.0, 1000.0]), 0.4), [1, 0, 0]), f"Two equal tokens with 50%: the first is enough for 0.4. Logits of 1000 must not give nan. You have {top_p(np.array([1000.0, 0.0, 1000.0]), 0.4)}."
assert np.allclose(top_p(np.zeros(4), 1.0), 0.25), "With p = 1, everything stays."
V = np.array([[0.0, 0.0], [2.0, 0.0], [1.0, 1.0], [-1.0, 0.0], [5.0, 0.0]])
r = nearest(np.array([3.0, 0.0]), V, 4); assert r is not None, "nearest returns nothing yet."
assert [int(i) for i in r] == [1, 4, 2, 0], f"The length does not count, so 1 and 4 are equal. The zero vector has 0 and is better than the opposite one. You have {r}."
```
### hints
- All distances: `((x[:, None] - centers[None]) ** 2).sum(axis=2)` has the shape (n, k). `argmin(axis=1)` takes the first one.
- `np.argsort(-p, kind="stable")` keeps the smaller index first. In top-p, a token stays if the sum **before** it is under `p`.
- Rounding: compare with `p - 1e-12`. For the cosine: divide by `np.where(n == 0, 1, n)`.
### quiz
? What do you write next to each line?
+ the shape
- the time
- your name
@ Shapes first
> It finds most errors before you run anything.
? How do you avoid `exp(1000)`?
+ subtract the maximum first
- use a longer list
- round the numbers
@ Say the traps before they ask
> exp(1000) is infinite for the computer.
? A model knows nothing about 4 classes. What is its cross-entropy?
+ ln 4 = 1.386
- 0
- 4
@ Test with a case that you know
> Use a case that you know as a test.
### summary
Write a small piece of a model with NumPy. The shapes are your best help.
#### What to remember
- Write the shape next to each line.
- Subtract the maximum before `exp`.
- Test with a case that you know: 4 classes and no knowledge give ln 4 = 1.386.

## AI system design
### level
important
### overview
"Design an assistant that answers questions of our customers." You get 45 minutes, a white board, and no right solution.

They look at how you ask, choose, calculate and measure. Not at how many tools you can name.
### course
#### The road through 45 minutes
| Minutes | What |
|---|---|
| 5 | **Questions:** who uses it, how many, which data, what is a bad answer? |
| 3 | **Goal as numbers:** 90% right, first words in 2 seconds, under 1 cent per question |
| 10 | **The simplest system** from the user to the answer. Draw boxes and arrows |
| 10 | **One part in detail:** usually the search or the tools |
| 8 | **Evaluation:** test questions, what you measure offline and with real users |
| 6 | **What goes wrong:** wrong answer, attack, slow model, private data |
| 3 | **Cost,** and what you would do later |

#### Start simple, and say why you add something
"First: keyword search and one call of the model. If the evaluation shows that people use other words than the documents, I add embeddings." This is stronger than starting with five agents.
#### Calculate
Numbers make you credible. Round them, and say what you assume:

**Example: the price and the busy hour**
```python
questions = 20_000
tokens_in, tokens_out = 3_000, 300
price_in, price_out = 0.50, 2.00
cost = questions * (tokens_in * price_in + tokens_out * price_out) / 1e6
print(f"{cost:.0f} per day, {100 * cost / questions:.2f} cents per question")

busy_hour = 0.15 * questions / 3600
seconds = 6
print(f"{busy_hour:.2f} questions per second, about {busy_hour * seconds:.0f} at the same time")
```
```output
42 per day, 0.21 cents per question
0.83 questions per second, about 5 at the same time
```
**Explanation:**
- One question: 3000 × 0.5 + 300 × 2 = 2100. × 20,000 questions, / 1,000,000 = 42 per day.
- In the busy hour, we have 15% of the questions: 3000 in 3600 seconds = 0.83 per second.
- One answer takes 6 seconds, so about 5 questions run at the same time.
Questions at the same time = arriving per second × seconds of one answer. This formula helps in almost each design.
#### Words that they want to hear, with a reason
- **Permissions before the search:** a user may only find documents that they can open.
- **"I do not know"** is an allowed answer, with a way to a person.
- **Smaller model first,** big model only for difficult questions.
- **Streaming,** because the first words count for the feeling.
- **Log the version** of the prompt, the model and the index with each answer.

#### Typical tasks to practice
Assistant for customers. Search over all documents of a company. Agent that repairs simple bugs. Summaries of long calls. Recognizing bad content. For each one, make the whole road one time with a clock.
### solved
"Design a system that summarizes 2,000 recorded calls per day for a support team." First 10 minutes.
```begin
calls, minutes, words_per_minute = 2_000, 8, 130
one_call = 30          # seconds for one call, all steps

# write your code here
```
### plan
1. **Questions:** which language? How long are the calls? Who reads the summary, and when? Is personal data inside?
2. **Assume:** 8 minutes per call, needed the same evening. So no streaming and no live system: jobs in a queue.
3. **Simple system:** audio → text → model with a fixed form (problem, solution, open points) → database.
4. **Check:** JSON Schema. Each point has the time in the call as its source.
5. **Measure:** 50 calls with summaries from people. Is each open point there? Is something invented?
6. **Danger:** card numbers in the text. Remove them before the model.
### solution
```python
# calls per day, minutes of one call, words in one minute
calls, minutes, words_per_minute = 2_000, 8, 130
# one word is about 1.3 tokens
tokens = calls * minutes * words_per_minute * 1.3
# the tokens per day
print(f"{tokens / 1e6:.1f} million tokens per day")
one_call = 30                                   # seconds for one call, all steps
# all the seconds, in hours, divided by 4 hours
print(f"{calls * one_call / 3600 / 4:.1f} jobs at the same time, to finish in 4 hours")
```
```output
2.7 million tokens per day
4.2 jobs at the same time, to finish in 4 hours
```
### practice
1. `cost_per_day(questions, tokens_in, tokens_out, price_in, price_out, cached=0.0)`: prices are per million tokens. `cached` is the part of the questions whose answer comes from a cache and costs nothing. Round to 2.
2. `at_once(questions, busy, seconds)`: `busy` is the part of the questions of a day that comes in the busiest hour. Return how many answers run at the same time, rounded **up** (10.0 stays 10).
3. `index_size(documents, words, chunk, overlap, dim)`: each document has `words` words. It is cut into parts of `chunk` words, and each next part starts `chunk - overlap` words later, until the end of the document is inside a part. Each number of a vector needs 4 bytes. Return `(number of parts, size in GB rounded to 2)`, with 1 GB = 10⁹ bytes.
4. `route(easy, cheap, big, checked=0.0)`: all questions go first to the cheap model. The part `easy` is finished there. The others go to the big model too. A check costs `checked` for each question. Return the mean price of one question, rounded to 4.
```starter
import math

def cost_per_day(questions, tokens_in, tokens_out, price_in, price_out, cached=0.0):
    pass

def at_once(questions, busy, seconds):
    pass

def index_size(documents, words, chunk, overlap, dim):
    pass

def route(easy, cheap, big, checked=0.0):
    pass


print(cost_per_day(20_000, 3_000, 300, 0.5, 2.0))
print(at_once(20_000, 0.15, 6))
print(index_size(100_000, 1_000, 300, 50, 1024))
```
```tests
assert cost_per_day(1, 1, 1, 1, 1) is not None, "cost_per_day returns nothing yet."
assert cost_per_day(20_000, 3_000, 300, 0.5, 2.0) == 42.0 and cost_per_day(20_000, 3_000, 300, 0.5, 2.0, 0.25) == 31.5, f"Without a cache 42.0, with 25% cached 31.5. You have {cost_per_day(20_000, 3_000, 300, 0.5, 2.0)} and {cost_per_day(20_000, 3_000, 300, 0.5, 2.0, 0.25)}."
assert at_once(20_000, 0.15, 6) == 5 and at_once(36_000, 0.1, 10) == 10 and at_once(36_000, 0.1, 10.5) == 11, f"0.83 per second × 6 seconds = 5. You have {at_once(20_000, 0.15, 6)}, {at_once(36_000, 0.1, 10)}, {at_once(36_000, 0.1, 10.5)}."
r = index_size(100_000, 1_000, 300, 50, 1024); assert r is not None, "index_size returns nothing yet."
assert tuple(r) == (400_000, 1.64), f"Parts start at 0, 250, 500, 750: the one from 750 contains the end. 4 per document. You have {r}."
assert index_size(10, 300, 300, 50, 8)[0] == 10 and index_size(10, 301, 300, 50, 8)[0] == 20 and index_size(10, 100, 300, 50, 8)[0] == 10, "A document with 300 words is one part, and with 301 words it is two. A short one is still one part."
assert route(0.7, 0.001, 0.02) == 0.007 and route(0.7, 0.001, 0.02, 0.002) == 0.009 and route(1, 0.001, 0.02) == 0.001, f"0.001 + 0.3 × 0.02 = 0.007. You have {route(0.7, 0.001, 0.02)}."
```
### hints
- `at_once`: `questions * busy / 3600 * seconds`. Use `math.ceil(x - 1e-9)`, so that a small rounding error does not add one.
- Parts of one document: 1, plus `ceil((words - chunk) / (chunk - overlap))` if it is longer than one part.
- `route`: `cheap + checked + (1 - easy) * big`.
### quiz
? What do you do in the first 5 minutes?
+ ask who uses it, and which data there is
- name many tools
- write the code
@ The road through 45 minutes
> Then say the goal as numbers.
? What do you draw first?
+ the simplest system
- five agents
- the biggest model
@ Start simple, and say why you add something
> Then say why you add something.
? When do you check the permissions of the user?
+ before the search
- after the answer
- never
@ Words that they want to hear, with a reason
> A user may only find documents that they can open.
### summary
There is no one right solution. They look at how you ask, choose, calculate and measure.
#### What to remember
- First ask: who uses it, which data, how many requests?
- Draw the simplest system, then add a part only with a reason.
- Check the permissions of the user before the search.
- Say how you measure the quality, the time and the cost.

## Find the problem in an AI system
### level
important
### overview
"Our assistant gives wrong answers since Monday. What do you do?" This question shows quickly who has already run a system.

The good answer is an order of checks, and not a list of tools.
### course
#### The order
1. **Is it true?** Look at 20 real cases. "Everything is bad" is often one type of question.
2. **What changed on Monday?** New documents, a prompt, a model, a library, a new type of user.
3. **Which part?** Cut the system in the middle, and look at what goes through.
4. **Repair one thing,** measure, and keep the case as a test.

#### Cut a RAG in the middle
```text
question -> [ search ] -> sources -> [ model ] -> answer
                             ^
                      look here first
```
| Right text in the sources? | Answer right? | So the problem is |
|---|---|---|
| no | no | the **search** (or the document is absent) |
| yes | no | the **answer**: prompt, model, too much text |
| no | yes | luck, or the model knew it. Be careful |
| yes | yes | no problem |


**Example: who made the error?**
```python
cases = [(False, False), (False, False), (True, False), (True, True), (False, False)]
search = sum(not found and not right for found, right in cases)
answer = sum(found and not right for found, right in cases)
print("search:", search, " answer:", answer)
```
```output
search: 3  answer: 1
```
**Explanation:**
- Each pair says: was the right page found? Was the answer right?
- Not found and wrong: the search has the problem. There are 3.
- Found, but wrong: the answer has the problem. There is 1.
Here you repair the search first. A better prompt cannot find an absent page.
#### Cut an agent in the middle
Read the trace of one failed run from the start, and find the **first** wrong step. All the errors after it are only results of it. Typical first errors: the tool was not described well, the result was too long, the check was absent.
#### Other symptoms
- **Slow:** look at the times of each part before you change the model.
- **Expensive:** tokens per question. Often the history grows, or the system repeats a failed call.
- **Good in the test, bad in the product:** the test questions are not like the real ones.
- **Sometimes good, sometimes bad:** temperature, or two versions at the same time.

#### Say what you do for the user now
Before the long search: back to the old version, or a message "answers can be wrong today". Interviewers like this sentence, because at work it is the first thing.
### solved
Since Monday, the share of bad answers went from 8% to 20%. On Monday: 300 new documents in the index, and a new version of the prompt. How do you find the reason in one hour?
```begin
right = {("old prompt", "old documents"): 0.92, ("new prompt", "old documents"): 0.93,
         ("old prompt", "new documents"): 0.80, ("new prompt", "new documents"): 0.81}

# write your code here
```
### plan
1. **Now:** put the old prompt back. It is one minute, and changes nothing else.
2. **Measure:** the evaluation set with 4 versions: old/new prompt × old/new documents.
3. **Read:** only the combination with the new documents is bad. So it is not the prompt.
4. **Look at the cases:** the new documents are old rules without a date. They come before the right ones.
5. **Repair:** the date as a field, and a filter. Three of these questions go into the evaluation set.
### solution
```python
# the four combinations, measured on the same questions
right = {("old prompt", "old documents"): 0.92, ("new prompt", "old documents"): 0.93,
         ("old prompt", "new documents"): 0.80, ("new prompt", "new documents"): 0.81}
# change only the prompt
prompt = right["new prompt", "old documents"] - right["old prompt", "old documents"]
# change only the documents
documents = right["old prompt", "new documents"] - right["old prompt", "old documents"]
# the documents are the problem
print(f"effect of the prompt: {prompt:+.2f}   effect of the documents: {documents:+.2f}")
```
```output
effect of the prompt: +0.01   effect of the documents: -0.12
```
### practice
1. `sort_cases(cases)`: each case is a dict `wanted` (id of the right document, or `None` if no document has the answer), `sources` (list of the ids that were found), `right` (True/False). Return a dict with the numbers for: `ok`, `search` (wrong, and the wanted one is not in the sources), `answer` (wrong, and the wanted one is there), `should refuse` (wrong, and wanted is `None`). A right answer is always `ok`.
2. `first_wrong(trace)`: a trace is a list of steps with `ok`: True, False or `None` (nobody checked it). Return `(from, to)`: the first step that can be the wrong one, and the first step that is surely wrong. All steps after the last True **before** the first False are suspicious. Without a False: `None`.
3. `reason(results)`: `results` is a dict: tuple of versions → part of right answers, like `{("old", "old"): 0.9, ("new", "old"): 0.9, …}`. All tuples have the same length n, and each entry is `"old"` or `"new"`. Look only at the versions where **exactly one** entry is new, and compare with all old. Return the index with the biggest loss, or `None` if no loss is bigger than 0.02.
```starter
def sort_cases(cases):
    pass

def first_wrong(trace):
    pass

def reason(results):
    pass


print(sort_cases([{"wanted": "a", "sources": ["b"], "right": False}]))
print(first_wrong([{"ok": True}, {"ok": None}, {"ok": False}]))
```
```tests
C = lambda w, s, r: {"wanted": w, "sources": s, "right": r}
r = sort_cases([C("a", ["b"], False), C("a", ["b", "a"], False), C(None, ["b"], False), C("a", [], True), C(None, [], True), C("c", [], False)]); assert r is not None, "sort_cases returns nothing yet."
assert r == {"ok": 2, "search": 2, "answer": 1, "should refuse": 1}, f"You have {r}."
assert sort_cases([]) == {"ok": 0, "search": 0, "answer": 0, "should refuse": 0}, "All four names are always there."
S = lambda *v: [{"ok": x} for x in v]
r = first_wrong(S(True, None, True, None, None, False, True, False)); assert r is not None, "first_wrong returns nothing yet."
assert tuple(r) == (3, 5), f"Step 2 was still good, step 5 is wrong. So look at steps 3 to 5. You have {r}."
assert tuple(first_wrong(S(None, False))) == (0, 1) and tuple(first_wrong(S(False))) == (0, 0) and tuple(first_wrong(S(True, False))) == (1, 1) and first_wrong(S(True, None)) is None, "Look at the special cases: no True before, the first step wrong, no False."
o, n = "old", "new"
r = reason({(o, o, o): 0.92, (n, o, o): 0.91, (o, n, o): 0.8, (o, o, n): 0.85, (n, n, n): 0.5}); assert r == 1, f"Only the second part is new: the loss is 0.12. You have {r!r}."
assert reason({(o, o): 0.9, (n, o): 0.89, (o, n): 0.95, (n, n): 0.2}) is None, "0.01 less is not enough, and (new, new) does not say which part it was."
```
### hints
- In `sort_cases`, check in this order: right, wanted is `None`, wanted in the sources.
- `first_wrong`: find the first False. Then go back from it while the step before is not True.
- `versions.count("new") == 1`, and `versions.index("new")` is the place.
### quiz
? "The answers are wrong since Monday." What do you look at first?
+ 20 real cases
- a new model
- the price
@ The order
> Is it true, and is it one type of question? Then: what changed?
? The right text is in the sources, but the answer is wrong. Where is the problem?
+ in the prompt or the model
- in the search
- in the documents
@ Cut a RAG in the middle
> The search did its work.
? An agent fails. Which step do you look for in the trace?
+ the first wrong one
- the last one
- the longest one
@ Cut an agent in the middle
> The errors after it are only its results.
### summary
Follow an order of checks, and do not guess. Cut the system in parts, and find the first part that is wrong.
#### What to remember
- Look at 20 real cases first. Then ask: what changed?
- The right text is in the sources: the problem is the prompt or the model. It is not there: the problem is the search.
- For an agent, find the first wrong step in the trace.

## Take-home task
### level
good to know
### overview
Some companies give you a task for home: "Here are 50 documents. Build a system that answers questions about them. You have some days."

Most people build many functions. The good ones build few, **measure** them, and explain their decisions.
### course
#### What they look at
1. Does it start with the commands of the README, on another computer?
2. Is there an evaluation, and are the numbers honest?
3. Are the decisions explained: why this chunk size, why this model?
4. Is the code easy to read, and are there some tests?
5. Is there a list of what is missing?

#### A plan for 6 hours
**Example: a plan with the hours**
```python
plan = [("read the task, 10 questions by hand", 0.5), ("simplest system from end to end", 1.5), ("evaluation set and script", 1.0),
        ("repair the biggest error, measure again", 1.5), ("README", 1.0), ("start it in an empty folder", 0.5)]
start = 0
for work, hours in plan:
    print(f"{start:4.1f} - {start + hours:3.1f} h  {work}")
    start += hours
```
```output
 0.0 - 0.5 h  read the task, 10 questions by hand
 0.5 - 2.0 h  simplest system from end to end
 2.0 - 3.0 h  evaluation set and script
 3.0 - 4.5 h  repair the biggest error, measure again
 4.5 - 5.5 h  README
 5.5 - 6.0 h  start it in an empty folder
```
**Explanation:**
- `start` keeps the time, and we add the hours of each part.
- `:4.1f` writes one decimal, on 4 places.
- The system takes only 1.5 hours. The evaluation and the README have their own time.
Stop at the time that they said. If you worked longer, write it honestly.
#### The README for the reader
```text
1. What it does, and how to start it (3 commands)
2. Results: a table, before and after
3. Decisions: chunks of 300 words, because the paragraphs are about 250. Tried 600: recall@5 fell from 0.88 to 0.80
4. What does not work: questions over two documents
5. With one more week: reranking, more test questions
6. Help: which parts an AI wrote, if they ask for it or allow it
```
#### A small evaluation is enough
20 questions with the right document. Write them **before** you improve the system, and also 3 questions without an answer in the documents. With so few questions, one more right answer changes the result by 5%. Say this too.
#### Protect yourself
A task of 4 to 8 hours is normal. If it looks like real work for their product, or needs a week, ask: "Is there a shorter version, or can we talk about a project that I already have?"
### solved
You have one hour left. The system works, recall@5 is 0.70, there is no README and no evaluation of the answers. What do you do?
```begin
# Write your plan: (work, minutes)
hour = [
    ("", 0),
]
print(sum(minutes for work, minutes in hour), "minutes")
```
### plan
1. **Not** a new search method. If it breaks, you have nothing.
2. **First 30 minutes:** README with the start commands, the number 0.70, and three examples of errors.
3. **20 minutes:** judge 20 answers by hand: right or wrong. Write the number.
4. **Last 10 minutes:** clone it into an empty folder and start it.
### solution
```python
# what helps the reader the most comes first
hour = [("README: start, number, 3 errors", 30), ("judge 20 answers by hand", 20), ("clone and start in an empty folder", 10)]
# it must be 60
print(sum(m for _, m in hour), "minutes")
# take each work
for work, m in hour:
    # print the plan
    print(f"{m:3} min  {work}")
```
```output
60 minutes
 30 min  README: start, number, 3 errors
 20 min  judge 20 answers by hand
 10 min  clone and start in an empty folder
```
### practice
Write the evaluation that you can use in each take-home task.

A question is a dict `text`, `document` (id, or `None` = the documents do not contain the answer) and `words` (list of words that a right answer must contain).

`evaluate(questions, search, answer, k=5)`: `search(text)` returns a list of ids. `answer(text, ids)` receives the first `k` ids and returns a text. Return a dict:

- `recall`: over the questions with a document: the part where it is in the first `k`
- `right`: over the questions with a document: the part where the answer contains **all** words (capitals do not matter)
- `refused`: over the questions without a document: the part where the answer contains `i do not know` (capitals do not matter)
- `errors`: list of `(text, reason)` in the order of the questions. `search`: wrong, and the document was not found. `answer`: wrong, and it was found. `invented`: it should refuse, and did not.

Round the three parts to 2. If there is no question of a kind, the value is `None`. If `answer` raises an exception, take `""` as its answer.
```starter
def evaluate(questions, search, answer, k=5):
    pass


questions = [{"text": "How long is the holiday?", "document": "d1", "words": ["25"]}, {"text": "Who is the king?", "document": None, "words": []}]
print(evaluate(questions, lambda text: ["d1", "d2"], lambda text, ids: "25 days"))
```
```tests
Q = lambda t, d, *w: {"text": t, "document": d, "words": list(w)}
F = {"q1": ["a", "b"], "q2": ["x", "y", "b"], "q3": ["c"], "q4": ["d"], "n1": ["a"], "n2": []}; got = []
A = {"q1": "It is RED and big", "q2": "blue", "q3": "green", "n1": "I DO NOT know.", "n2": "42"}
def ans(t, ids): got.append((t, list(ids))); return A[t]
r = evaluate([Q("q1", "a", "red", "Big"), Q("q2", "b", "red"), Q("n1", None), Q("q3", "c", "green", "dark"), Q("q4", "d", "x"), Q("n2", None)], F.get, ans, 2); assert r is not None, "evaluate returns nothing yet."
assert r["recall"] == 0.75, f"b is on place 3 and k is 2. So 3 of 4 are found. You have {r['recall']}."
assert r["right"] == 0.25, f"Only q1 contains all its words. You have {r['right']}."
assert r["refused"] == 0.5, f"n1 refuses, n2 invents. You have {r['refused']}."
assert [tuple(e) for e in r["errors"]] == [("q2", "search"), ("q3", "answer"), ("q4", "answer"), ("n2", "invented")], f"q4 raises an exception: this counts as an empty answer. You have {r['errors']}."
assert ("q2", ["x", "y"]) in got, "Give only the first k ids to answer."
r = evaluate([Q("q1", "a", "red")], F.get, ans); assert r["refused"] is None and r["recall"] == 1 and list(r["errors"]) == [], "Without questions of a kind, the value is None."
r = evaluate([Q("n2", None)], F.get, ans); assert r["recall"] is None and r["right"] is None, "Without questions with a document, recall and right are None."
```
### hints
- Collect three lists of True and False: `found`, `right`, `refused`. At the end: `round(sum(x) / len(x), 2) if x else None`.
- `all(w.lower() in text.lower() for w in q["words"])`.
- Put only the call of `answer` in the `try`.
### quiz
? What do they look at?
+ an evaluation with honest numbers
- the number of functions
- the most modern tools
@ What they look at
> And that it starts with the commands of the README.
? When do you write the test questions?
+ before you improve the system
- after the last change
- never
@ A small evaluation is enough
> Add also questions without an answer.
? The task needs a full week. What do you do?
+ ask for a shorter version
- work day and night
- say nothing, and stop
@ Protect yourself
> 4 to 8 hours are normal.
### summary
Build a small thing, measure it, and explain your decisions. This is better than many functions.
#### What to remember
- It must start with the commands of the README.
- Write the test questions before you improve the system.
- Say what does not work, and what you would do next.
- 4 to 8 hours are normal. For a full week, ask for a shorter version.
