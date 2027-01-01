# Call Me Maybe :: Generating text

## Logits
### level
very important
### overview
A language model does not give a text. It gives one score for **each** token of its vocabulary. These scores are the **logits**: "how good is this token as the next one?"

Your program chooses a token, adds it to the text, and asks again. Everything in this project happens at this moment.
### course
#### Read them
**Example 1: the shape of the logits**
```python
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")

ids = tokenizer("The capital of Morocco is", return_tensors="pt").input_ids
logits = model(ids).logits
print("tokens:", ids.shape, " logits:", logits.shape)
```
```output
tokens: torch.Size([1, 9])  logits: torch.Size([1, 9, 420])
```
**Explanation:**
- There is 1 text with 9 tokens.
- After each token, the model gives 420 scores: one for each token of the vocabulary.
The shape is (texts, tokens, vocabulary). The model gives a guess after **each** token, because it learns like that. To continue the text, you only need the last line: `logits[0, -1]`.
#### From scores to probabilities
A logit can be negative or bigger than 1. Softmax changes them into probabilities:

**Example 2: from logits to probabilities**
```python
import numpy as np
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")

def top(text, k=5):
    ids = tokenizer(text, return_tensors="pt").input_ids
    z = model(ids).logits[0, -1].numpy()
    p = np.exp(z - z.max())
    p = p / p.sum()
    print(repr(text))
    for i in np.argsort(-p)[:k]:
        print(f"   {tokenizer.decode([i])!r:12} logit {z[i]:6.2f}   probability {p[i]:.3f}")

top("The capital of Morocco is")
top("The weather in Paris is")
```
```output
'The capital of Morocco is'
   ' R'         logit  18.98   probability 0.999
   ' N'         logit  10.93   probability 0.000
   ' M'         logit   9.81   probability 0.000
   ' A'         logit   9.48   probability 0.000
   ' L'         logit   9.05   probability 0.000
'The weather in Paris is'
   ' s'         logit  12.26   probability 0.398
   ' cold'      logit  11.76   probability 0.241
   ' '          logit  11.71   probability 0.230
   ' wi'        logit  10.49   probability 0.068
   ' c'         logit  10.39   probability 0.062
```
**Explanation:**
- `[0, -1]` takes the scores after the last token. They are for the next token.
- " R" has the biggest logit, 18.98, and its probability is 0.999. It is the start of Rabat.
- For the weather, the best token has only 0.398: the model is not sure.
For the capital, the model is almost sure. For the weather, several answers are possible, and it shares the probability.
#### Two useful rules
- If you add the same number to all the logits, the probabilities do not change. Only the **differences** count.
- If you put a logit to −∞, its probability becomes exactly 0. The others grow, and the sum stays 1. This is how you forbid a token.
### solved
A vocabulary has 3 tokens: `yes`, `no`, `maybe`, with the logits 2, 1 and 3. You forbid `maybe`. What are the probabilities before and after?
```begin
import numpy as np

names = ["yes", "no", "maybe"]
z = np.array([2.0, 1.0, 3.0])

def softmax(z):
    pass          # write your code here, in place of pass


# try it, then forbid "maybe" and try again
print(softmax(z))
```
### plan
1. **Before:** e² = 7.39, e¹ = 2.72, e³ = 20.09. The sum is 30.19. So 0.245, 0.090, 0.665.
2. **After:** maybe → −∞, and e^(−∞) = 0. The sum is 10.11. So 0.731, 0.269, 0.
3. **Look at yes / no:** 7.39 / 2.72 = 2.72 before and after. The model still prefers yes, exactly as much as before.
### solution
```python
# NumPy, for the arrays
import numpy as np

# scores into probabilities
def softmax(z):
    # e to the power of each score
    e = np.exp(z - z.max())
    # divide by the sum
    return e / e.sum()

# the logits of yes, no, maybe
z = np.array([2.0, 1.0, 3.0])
# before
print(softmax(z).round(3))
# minus infinity gives a probability of 0
z[2] = -np.inf
# after: maybe is 0, and the two others share its part
print(softmax(z).round(3))
```
```output
[0.245 0.09  0.665]
[0.731 0.269 0.   ]
```
### practice
1. `probabilities(logits)`: softmax of a 1D array. It must work with big numbers and with `-inf`.
2. `best(logits, words, k)`: the `k` best tokens, the best first, as a list of `(word, probability)`.
3. `forbid(logits, bad)`: a **new** array where the places of the list `bad` are −∞. If everything becomes forbidden, raise a `ValueError`.
```starter
import numpy as np

def probabilities(logits):
    pass

def best(logits, words, k):
    pass

def forbid(logits, bad):
    pass


words = ["yes", "no", "maybe"]
z = np.array([2.0, 1.0, 3.0])
print(best(z, words, 2))
```
```tests
import numpy as np
z = np.array([2.0, 1.0, 3.0]); r = probabilities(z)
assert r is not None, "probabilities returns nothing yet."
assert np.allclose(r, [.24472847, .09003057, .66524096]), f"The probabilities of 2, 1, 3 should be 0.245, 0.090, 0.665. You have {r}."
assert np.allclose(probabilities(np.array([1000.0, 1000.0, 0.0])), [.5, .5, 0]), "With big logits, subtract the maximum before exp."
assert np.allclose(probabilities(np.array([2.0, 1.0, -np.inf])), [.7310586, .2689414, 0]), "A logit of -inf should give the probability 0."
b = best(z, ["yes", "no", "maybe"], 2); assert b is not None, "best returns nothing yet."
assert [x[0] for x in b] == ["maybe", "yes"], f"The 2 best are maybe, then yes. You have {b}."
assert np.isclose(b[0][1], .66524096), "The second value of each pair is the probability, not the logit."
c = z.copy(); f = forbid(z, [2]); assert f is not None, "forbid returns nothing yet."
assert np.array_equal(z, c), "Do not change the array that you received. Make a copy."
assert np.isneginf(f[2]) and f[0] == 2 and f[1] == 1, "Only the forbidden places become -inf."
i = forbid(np.array([1, 2, 3]), [0]); assert np.isneginf(i[0]), "If the logits are integers, -inf does not fit. Copy them as float."
try: forbid(z, [0, 1, 2]); ok = False
except ValueError: ok = True
assert ok, "If no token is left, raise a ValueError. Softmax would give nan."
```
### hints
- `e = np.exp(z - z.max())`, and `np.exp(-np.inf)` is 0.
- `np.argsort(-p)[:k]` gives the places of the k best.
- `new = np.array(logits, dtype=float)` makes a copy with decimals.
### quiz
? Which line of the logits do you use to continue the text?
+ the last one
- the first one
- the mean of all the lines
@ Read them
> `logits[0, -1]` has the scores of the next token.
? How do you forbid a token?
+ put its logit to −∞
- put its logit to 0
- remove it from the prompt
@ Two useful rules
> After softmax, its probability is exactly 0.
? What does softmax do with the logits?
+ it makes probabilities with a sum of 1
- it chooses the token
- it sorts them
@ From scores to probabilities
> A logit can be negative or bigger than 1. A probability cannot.
### summary
The model gives one score for each token of its vocabulary. Your program chooses the next token from these scores.
#### What to remember
- To continue the text, use the last line: `logits[0, -1]`.
- Softmax changes the logits into probabilities.
- Put a logit to −∞, and this token can never be chosen.

## Greedy decoding
### level
good to know
### overview
**Greedy decoding** is the simplest way to write: always take the token with the best score. Then add it to the text, and repeat.

The same question always gives the same answer.
### course
#### The loop
**Example: write one token, then start again**
```python
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")

ids = tokenizer.encode("The capital of Peru is")
for step in range(6):
    logits = model(torch.tensor([ids])).logits[0, -1]
    new = int(logits.argmax())
    ids.append(new)
    print(repr(tokenizer.decode([new])), "->", tokenizer.decode(ids))
```
```output
' L' -> The capital of Peru is L
'i' -> The capital of Peru is Li
'ma' -> The capital of Peru is Lima
'.' -> The capital of Peru is Lima.
' The' -> The capital of Peru is Lima. The
' capital' -> The capital of Peru is Lima. The capital
```
**Explanation:**
- `argmax` takes the token with the biggest score.
- We add it to the text, and we give the longer text to the model again.
- After three steps we have "Lima". The model does not know that it should stop, so it continues.
This loop is inside every chat model. The text appears word by word on the screen because it is really made like that. In the library, one call does it: `model.generate(ids, max_new_tokens=6)`.
#### Good and bad sides
- **Good:** always the same result, so it is easy to test. For data, code and function calls, it is the right choice.
- **Bad:** in long texts, it often repeats itself.
- **Bad:** it takes the best token *now*. It never sees that another choice was better for the full sentence.
#### When greedy misses the best sentence
```text
start  →  "nice" 0.5   →  "dog" 0.4      0.5 × 0.4 = 0.20
start  →  "big"  0.4   →  "house" 0.9    0.4 × 0.9 = 0.36
```
Greedy takes "nice", and loses the best sentence. **Beam search** keeps the 2 or 5 best texts at each step. It was used a lot for translation. Chat models usually do not use it.
#### Speed: the KV cache
At each step, this loop calculates all the tokens again. Real programs save the keys and values of the old tokens (the **KV cache**) and calculate only the new one.
### solved
With this table of probabilities, what does greedy write from `<start>`? Is it the most probable text of 2 words?
```text
<start>: the 0.6, a 0.4
the:     cat 0.3, dog 0.3, sun 0.4
a:       cat 0.9, dog 0.1
```
```begin
table = {"<start>": {"the": 0.6, "a": 0.4}, "the": {"cat": 0.3, "dog": 0.3, "sun": 0.4}, "a": {"cat": 0.9, "dog": 0.1}}
word, text, p = "<start>", [], 1.0

# write your code here
```
### plan
1. **First step:** the best is `the`, 0.6.
2. **Second step:** after `the`, the best is `sun`, 0.4. The text is "the sun", with 0.6 × 0.4 = 0.24.
3. **The other way:** "a cat" has 0.4 × 0.9 = 0.36.
4. **Answer:** greedy writes "the sun", but "a cat" is more probable.
### solution
```python
# the probabilities of the next word
table = {"<start>": {"the": 0.6, "a": 0.4}, "the": {"cat": 0.3, "dog": 0.3, "sun": 0.4}, "a": {"cat": 0.9, "dog": 0.1}}

# the start, no text yet, and a probability of 1
word, text, p = "<start>", [], 1.0
# stop when the table has no next word
while word in table:
    # the most probable next word
    choice = max(table[word], key=table[word].get)
    # multiply the probabilities
    p *= table[word][choice]
    # add the word to the text
    text.append(choice)
    # and continue from it
    word = choice
# the text of greedy
print(text, round(p, 2))

# the probability of all the texts of 2 words
all_texts = {(a, b): pa * pb for a, pa in table["<start>"].items() for b, pb in table[a].items()}
# another text is better: greedy did not see it
print(max(all_texts, key=all_texts.get), round(max(all_texts.values()), 2))
```
```output
['the', 'sun'] 0.24
('a', 'cat') 0.36
```
### practice
1. `greedy(next_logits, ids, limit)`: `next_logits(ids)` returns a list of scores, one for each token. Add the best token, at most `limit` times. Return only the **new** tokens. Do not change `ids`.
2. `beam(table, start, length, width)`: `table` is like in the exercise above. Keep the `width` most probable texts at each step. Return the best text with `length` words (without the start), as a tuple `(list of words, probability)`.
```starter
def greedy(next_logits, ids, limit):
    pass

def beam(table, start, length, width):
    pass


table = {"<start>": {"the": 0.6, "a": 0.4}, "the": {"cat": 0.3, "dog": 0.3, "sun": 0.4}, "a": {"cat": 0.9, "dog": 0.1}}
print(beam(table, "<start>", 2, 1))
print(beam(table, "<start>", 2, 2))
```
```tests
import math
seen = []
def nl(ids): seen.append(list(ids)); return [-5 + (i == (ids[-1] * 2 + 1) % 7) - i / 100 for i in range(7)]
start = [3, 1]; r = greedy(nl, start, 4)
assert r is not None, "greedy returns nothing yet."
assert start == [3, 1], "Do not change the list ids. Make a copy."
assert list(r) == [3, 0, 1, 3], f"The new tokens should be [3, 0, 1, 3], but you have {r}. Return only the new ones."
assert seen[1] == [3, 1, 3], "At each step, next_logits must receive the full text: the old tokens and the new ones."
assert len(seen) == 4, f"For 4 new tokens, ask the model 4 times. You asked {len(seen)} times."
assert list(greedy(nl, [1], 0)) == [], "With limit 0, there is no new token."
T = {"<start>": {"the": .6, "a": .4}, "the": {"cat": .3, "dog": .3, "sun": .4}, "a": {"cat": .9, "dog": .1}}
b = beam(T, "<start>", 2, 1); assert b is not None, "beam returns nothing yet."
assert list(b[0]) == ["the", "sun"] and math.isclose(b[1], .24), f"With a width of 1, beam search is greedy: 'the sun', 0.24. You have {b}."
b = beam(T, "<start>", 2, 2); assert list(b[0]) == ["a", "cat"] and math.isclose(b[1], .36), f"With a width of 2, it should find 'a cat', 0.36. You have {b}."
U = {"s": {"a": .5, "b": .3, "c": .2}, "a": {"x": .1, "y": .1}, "b": {"x": .2, "y": .1}, "c": {"x": 1.0}, "x": {"z": 1.0}, "y": {"z": .5}}
assert list(beam(U, "s", 3, 2)[0]) == ["b", "x", "z"], "Keep only `width` texts after each step. Here the path of c must be lost with a width of 2."
assert list(beam(U, "s", 3, 3)[0]) == ["c", "x", "z"], "With a width of 3, the path of c is kept, and it is the best."
```
### hints
- `new = max(range(len(scores)), key=lambda i: scores[i])`.
- For `beam`, start with `texts = [([], 1.0)]`. The last word is `words[-1]`, or `start` if the list is empty.
- At each step, make all the longer texts, sort by probability, and keep `[:width]`.
### quiz
? Which token does greedy decoding take?
+ always the one with the best score
- one at random
- the shortest one
@ The loop
> So the same question always gives the same answer.
? For which work is greedy a good choice?
+ function calls and JSON
- funny stories
- a list of new ideas
@ Good and bad sides
> It is easy to test, because the result is always the same.
? Why can greedy miss the best sentence?
+ it takes the best token now, and does not look further
- it is too slow
- it knows only short words
@ When greedy misses the best sentence
> A smaller first choice can lead to a better full sentence.
### summary
Always take the token with the best score, add it to the text, and repeat.
#### What to remember
- The same question always gives the same answer, so it is easy to test.
- Good for JSON, function calls and exact answers.
- It does not look further than one token, so it can miss a better sentence.

## Temperature, top-k, top-p
### level
very important
### overview
Sometimes you want variety: a story, ideas, a natural conversation. Then you do not take the best token, but you **draw** one at random, with the probabilities of the model.

Three settings control the risk:

- **temperature**: makes the choice more careful or more free
- **top-k**: keep only the k best tokens
- **top-p**: keep the best tokens until their sum reaches p
### course
#### Temperature
Divide the logits by T **before** the softmax.

- T = 1: the probabilities of the model.
- T < 1: the best tokens become stronger. Near 0, it is greedy.
- T > 1: everything becomes more equal, and more strange.

**Example 1: change the temperature**
```python
import numpy as np

words = ["sunny", "cold", "rainy", "purple"]
z = np.array([3.0, 2.0, 1.0, -2.0])
for T in (0.3, 1, 2):
    e = np.exp(z / T - (z / T).max())
    p = e / e.sum()
    print(f"T = {T}:", "  ".join(f"{w} {v:.2f}" for w, v in zip(words, p)))
```
```output
T = 0.3: sunny 0.96  cold 0.03  rainy 0.00  purple 0.00
T = 1: sunny 0.66  cold 0.24  rainy 0.09  purple 0.00
T = 2: sunny 0.49  cold 0.29  rainy 0.18  purple 0.04
```
**Explanation:**
- We divide the scores by T before the softmax.
- With 0.3, sunny takes 96%. With 1, it has 66%.
- With 2, even purple has a small chance: 4%.
#### The problem of the tail
A real vocabulary has 100,000 tokens or more. Each strange token has a very small probability, but together they can have 5%. In a text of 200 tokens, you will take one of them, and the text goes in a bad direction.

**Top-k** cuts after k tokens. **Top-p** is smarter: if the model is sure, it keeps 1 or 2 tokens. If many tokens are good, it keeps many.
#### On our model
**Example 2: five settings on the same start**
```python
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")
ids = tokenizer("The weather in", return_tensors="pt").input_ids

torch.manual_seed(1)
for settings in ({"do_sample": False}, {"do_sample": True}, {"do_sample": True, "temperature": 0.3}, {"do_sample": True, "temperature": 4.0}, {"do_sample": True, "temperature": 4.0, "top_k": 3}):
    print(settings)
    for _ in range(3):
        out = model.generate(ids, max_new_tokens=12, **settings)
        print("   ", repr(tokenizer.decode(out[0])))
```
```output
{'do_sample': False}
    'The weather in Oslo is sunny today. The'
    'The weather in Oslo is sunny today. The'
    'The weather in Oslo is sunny today. The'
{'do_sample': True}
    'The weather in Madrid is sunny today. The'
    'The weather in Berlin is rainy today. The capital of'
    'The weather in Dublin is rainy today. 9 plus 0'
{'do_sample': True, 'temperature': 0.3}
    'The weather in Osaka is sunny today'
    'The weather in Vienna is sunny today.'
    'The weather in Havana is sunny today'
{'do_sample': True, 'temperature': 4.0}
    'The weather insad is good% todaylovelysweamazing plusersday^'
    'The weather inrok4appyNumb isunny mna'
    'The weather inMus"}}painHere 2sweain you wrid'
{'do_sample': True, 'temperature': 4.0, 'top_k': 3}
    'The weather in Lima is rainy today. The weather in'
    'The weather in Boston is hot today.'
    'The weather in London is sunnyLis. '
```
**Explanation:**
- `do_sample=False` always takes the best token, so the three texts are the same.
- `do_sample=True` takes a token at random, so the city changes.
- `**settings` gives each pair of the dict as an argument.
- `top_k=3` keeps only the 3 best tokens, so a high temperature is less dangerous.
#### Which settings?
| Work | Setting |
|---|---|
| function calls, JSON, extraction | greedy |
| questions and answers | T from 0 to 0.7 |
| ideas, stories | T from 0.7 to 1, top-p 0.9 |

These are starting points. Test on your own examples.
### solved
The probabilities are A 0.5, B 0.3, C 0.15, D 0.05. What stays with top-p = 0.8? And with 0.9?
```begin
import numpy as np

names, p = ["A", "B", "C", "D"], np.array([0.5, 0.3, 0.15, 0.05])

# write your code here
```
### plan
1. **Sort** from big to small: A, B, C, D.
2. **Add:** A 0.5, B 0.8, C 0.95, D 1.
3. **Rule:** keep the smallest group with a sum **at least** p. For 0.8: A and B. For 0.9: A, B are not enough, so C stays too.
4. **Divide by the new sum:** for 0.8: A = 0.5 / 0.8 = 0.625, B = 0.375.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the names, and the probabilities from big to small
names, p = ["A", "B", "C", "D"], np.array([0.5, 0.3, 0.15, 0.05])
# the two limits
for limit in (0.8, 0.9):
    before = np.cumsum(p) - p                 # the sum of the better tokens
    keep = before < limit - 1e-9              # small margin: 0.5 + 0.3 is not exactly 0.8 in a computer
    # the others get 0
    q = np.where(keep, p, 0)
    # divide by the new sum, so the total is 1 again
    print(limit, dict(zip(names, (q / q.sum()).round(3).tolist())))
```
```output
0.8 {'A': 0.625, 'B': 0.375, 'C': 0.0, 'D': 0.0}
0.9 {'A': 0.526, 'B': 0.316, 'C': 0.158, 'D': 0.0}
```
### practice
1. `heat(logits, T)`: the probabilities with the temperature T.
2. `top_k(p, k)`: keep the k best probabilities, put the others to 0, and make the sum 1 again.
3. `top_p(p, limit)`: like in the exercise above, but `p` is **not sorted**. The best token always stays.
4. `draw(p, r)`: `r` is a random number from 0 to 1 (1 is not included). Return the place of the token: go through the list and add the probabilities; the first place where the sum is **bigger** than `r`.
```starter
import numpy as np

def heat(logits, T):
    pass

def top_k(p, k):
    pass

def top_p(p, limit):
    pass

def draw(p, r):
    pass


print(top_p(np.array([0.05, 0.5, 0.15, 0.3]), 0.8))
```
```tests
import numpy as np
z = np.array([3.0, 2.0, 1.0, -2.0])
r = heat(z, 2); assert r is not None, "heat returns nothing yet."
w = np.exp(z / 2); assert np.allclose(r, w / w.sum()), "Divide the logits by T, and then do the softmax."
assert np.allclose(heat(z, .001), [1, 0, 0, 0]), "With a very small T, the best token should have 1. Subtract the maximum before exp."
p = np.array([.05, .5, .15, .3]); c = p.copy()
r = top_k(p, 2); assert r is not None, "top_k returns nothing yet."
assert np.allclose(r, [0, .625, 0, .375]), f"top_k with 2 should keep 0.5 and 0.3, and give 0.625 and 0.375. You have {r}."
assert np.allclose(top_k(p, 10), p), "If k is bigger than the list, keep everything."
r = top_p(p, .8); assert r is not None, "top_p returns nothing yet."
assert np.allclose(r, [0, .625, 0, .375]), f"top_p with 0.8 should keep 0.5 and 0.3. You have {r}. Is it a rounding problem? Use a small margin."
assert np.allclose(top_p(p, .9), np.array([0, .5, .15, .3]) / .95), "For 0.9, the three best tokens stay. p is not sorted: put the result back in the right places."
assert np.allclose(top_p(p, .1), [0, 1, 0, 0]), "The best token always stays, even if it is bigger than the limit."
assert np.allclose(top_p(p, 1), p), "With a limit of 1, everything stays."
assert np.array_equal(p, c), "Do not change p."
r = draw(p, 0.0); assert r is not None, "draw returns nothing yet."
got = [int(draw(p, x)) for x in (0.0, .04, .06, .54, .56, .69, .71, .999)]
assert got == [0, 0, 1, 1, 2, 2, 3, 3], f"With 0.05, 0.5, 0.15, 0.3, the numbers 0, .04, .06, .54, .56, .69, .71, .999 should give 0 0 1 1 2 2 3 3. You have {got}."
assert int(draw(np.array([0.0, 1.0]), 0.0)) == 1, "A token with the probability 0 must never be drawn, even with r = 0."
```
### hints
- `order = np.argsort(-p)` gives the places from the best to the worst.
- For top-p: `sums = np.cumsum(p[order])`, `keep = order[sums - p[order] < limit - 1e-9]`. Then `q = np.zeros(len(p)); q[keep] = p[keep]`.
- `draw` can be a loop, or `np.searchsorted(np.cumsum(p), r, side="right")`.
### quiz
? What does a temperature near 0 do?
+ almost the same as greedy
- all the tokens become equal
- the text becomes strange
@ Temperature
> The best tokens become much stronger.
? What does top-p keep?
+ the best tokens until their sum reaches p
- exactly p tokens
- the tokens that start with p
@ The problem of the tail
> If the model is sure, it keeps only 1 or 2 tokens.
? You want the arguments of a function as JSON. Which setting do you use?
+ greedy
- T = 1 with top-p 0.9
- T = 2
@ Which settings?
> You do not want variety here.
### summary
For variety, draw the next token at random with the probabilities of the model. Three settings control the risk.
#### What to remember
- **Temperature:** near 0 is almost greedy, and high is more free.
- **top-k:** keep the k best tokens. **top-p:** keep the best tokens until their sum reaches p.
- For a story, take some variety. For data and JSON, use greedy.

## Stop tokens
### level
good to know
### overview
The loop does not know when the answer is finished. The model tells it with a special token, the **end token**. When it comes, stop.

Without a stop, the model continues: it writes a new question, and answers itself.
### course
#### The end token of our model
**Example 1: with and without a stop**
```python
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")
print(tokenizer.eos_token, tokenizer.eos_token_id)

ids = tokenizer("<|system|>You are a helpful assistant.<|end|><|user|>What is the capital of Cuba?<|end|><|assistant|>", return_tensors="pt").input_ids
for stop in (tokenizer.eos_token_id, None):
    out = model.generate(ids, max_new_tokens=25, eos_token_id=stop)
    print(stop, repr(tokenizer.decode(out[0][ids.shape[1]:])))
```
```output
<|end|> 0
0 'The capital of Cuba is Havana.<|end|>'
None 'The capital of Cuba is Havana.<|end|><|assistant|>Sure! Here is the call: {"name'
```
**Explanation:**
- The end token is `<|end|>`, and its number is 0.
- With the stop, the text finishes after the right answer.
- With `None`, the model continues until 25 tokens, and it writes things without sense.
Without the stop, the text after `<|end|>` has no sense: in the training, nothing came after it.

Each model has its own end token: `</s>`, `<|endoftext|>`, `<|im_end|>`… Take it from the tokenizer, do not write it by hand.
#### Three reasons to stop
1. **The end token** arrived: the answer is complete.
2. **max_new_tokens** is reached: the answer is **cut**. In an API, look at `finish_reason`: `"length"` means cut, `"stop"` means complete.
3. **A stop text** that you choose, for example `"\n\n"` or `"Question:"`.
#### The trap: a stop text can be in two tokens
Suppose you want to stop at `"END"`. The model can write `"E"` and then `"ND"`. If you compare each token alone, you never see it. So look for the stop text in the **full** new text.

**Example 2: a stop text cut in two**
```python
pieces = ["The", " end", " E", "ND", " more"]
text = ""
for p in pieces:
    text += p
    print(repr(p), "alone:", "END" in p, "  full text:", "END" in text)
```
```output
'The' alone: False   full text: False
' end' alone: False   full text: False
' E' alone: False   full text: False
'ND' alone: False   full text: True
' more' alone: False   full text: True
```
**Explanation:**
- The word END arrives in two pieces: " E" and "ND".
- Each piece alone does not contain END, so we always see False.
- The full text contains it after "ND", so there we see True.
### solved
Write `finish(text, stops)`: cut the text before the first stop text that appears. If there is no stop text, return the text.
```begin
def finish(text, stops):
    pass          # write your code here, in place of pass


# try it
print(repr(finish("Paris.\nQuestion: and Rome?\n\nOK", ["\n\n", "\nQuestion:"])))
```
### plan
1. **Several stops can appear.** The one that comes **first in the text** counts, not the first of the list.
2. **Find the places:** `text.find(s)` gives −1 if it is absent.
3. **Keep the smallest place** that is not −1, and cut there.
### solution
```python
# text is what the model wrote
def finish(text, stops):
    # the place of each stop text that is there
    places = [text.find(s) for s in stops if s in text]
    # cut at the first one, or return the full text
    return text[:min(places)] if places else text

# the result is Paris.
print(repr(finish("Paris.\nQuestion: and Rome?\n\nOK", ["\n\n", "\nQuestion:"])))
```
```output
'Paris.'
```
### practice
Write `generate(next_token, decode, end_id, limit, stops=())`.

- `next_token(new_ids)` receives the list of the new tokens and returns the next one.
- `decode(ids)` gives the text of a list of tokens.
- Return a tuple `(text, reason)`:
  - the end token arrives → `"stop"`, and the end token is not in the text
  - a stop text appears → `"stop"`, and the text is cut before it
  - `limit` tokens were made → `"length"`
- If a stop text appears with the last allowed token, the reason is `"stop"`.
```starter
def generate(next_token, decode, end_id, limit, stops=()):
    pass


words = ["<end>", "The", " cat", " E", "ND", " sleeps"]
script = [1, 2, 5, 0]
print(generate(lambda ids: script[len(ids)], lambda ids: "".join(words[i] for i in ids), 0, 10))
```
```tests
W = ["<end>", "The", " cat", " E", "ND", " sleeps", "\n"]
dec = lambda ids: "".join(W[i] for i in ids)
def play(script, limit, stops=()):
    calls = []
    def nt(ids):
        calls.append(list(ids)); assert len(ids) < len(script), "You ask for more tokens after the end."
        assert list(ids) == script[:len(ids)], "next_token must receive the list of the new tokens."
        return script[len(ids)]
    return generate(nt, dec, 0, limit, stops), len(calls)
r, n = play([1, 2, 5, 0, 1, 1], 10)
assert r is not None, "generate returns nothing yet."
assert tuple(r) == ("The cat sleeps", "stop"), f"The end token should stop the text, and not be in it. You have {r}."
assert n == 4, "Stop at once when the end token arrives."
r, n = play([1, 2, 5, 5, 5], 3); assert tuple(r) == ("The cat sleeps", "length"), f"After `limit` tokens, the reason is 'length'. You have {r}."
r, n = play([1, 2, 3, 4, 5, 5], 10, ("END",)); assert tuple(r) == ("The cat ", "stop"), f"'END' comes in two tokens, ' E' and 'ND'. Look in the full text, and cut before it. You have {r}."
assert n == 4, "Stop at once when the stop text appears."
r, n = play([1, 2, 3, 4], 4, ("END",)); assert tuple(r) == ("The cat ", "stop"), "The stop text came with the last allowed token: the reason is 'stop'."
r, n = play([1, 3, 4, 6], 9, ("\n", " END", "ND")); assert tuple(r) == ("The", "stop"), "Two stop texts can appear with the same token. Cut at the first place in the text."
r, n = play([0], 5); assert tuple(r) == ("", "stop"), "The end token can come first: the text is empty."
```
### hints
- A loop `for _ in range(limit)`, with a `return` inside. After the loop: `return decode(ids), "length"`.
- First test the end token, then add the token, then look for the stop texts.
- `places = [text.find(s) for s in stops if s in text]`.
### quiz
? What happens if you do not stop at the end token?
+ the model continues with text that has no sense
- the model stops alone
- the answer is deleted
@ The end token of our model
> In the training, nothing came after it.
? `finish_reason` is `"length"`. What does it mean?
+ the answer is cut
- the answer is complete
- the prompt was empty
@ Three reasons to stop
> `max_new_tokens` was reached. `"stop"` means complete.
? Where do you look for a stop text like `"END"`?
+ in the full new text
- in each token alone
- in the prompt
@ The trap: a stop text can be in two tokens
> It can be in two tokens: `"E"` and `"ND"`.
### summary
The model says that it is finished with a special token. Your loop must look for it and stop.
#### What to remember
- Without a stop, the model continues with text that has no sense.
- `finish_reason`: `"stop"` means complete, and `"length"` means that the answer is cut.
- Look for a stop text in the full new text, because it can be in two tokens.

## Finite-state machine
### level
good to know
### overview
A **finite-state machine** (FSM) is a list of states, and rules to go from one to the next. It is always in exactly one state. Each new sign chooses the next state. If there is no rule for this sign, the text is wrong.

It answers the question of this project: "after this text, what is allowed?"
### course
#### A door
```text
state      sign     next state
closed     open     opened
opened     close    closed
closed     lock     locked
locked     unlock   closed
```
In the state "opened", the sign "lock" has no rule: it is an error. A regular expression is also a machine like this.
#### A machine for numbers
JSON numbers look like `7`, `-12`, `3.5`. But `-`, `3.` and `007` are wrong.

**Example: is it a number?**
```python
def kind(c):
    return "digit" if c in "123456789" else {"0": "zero", "-": "minus", ".": "point"}.get(c, "other")

RULES = {
    "start":   {"minus": "sign", "zero": "zero", "digit": "whole"},
    "sign":    {"zero": "zero", "digit": "whole"},
    "zero":    {"point": "point"},
    "whole":   {"zero": "whole", "digit": "whole", "point": "point"},
    "point":   {"zero": "decimal", "digit": "decimal"},
    "decimal": {"zero": "decimal", "digit": "decimal"},
}
FINAL = {"zero", "whole", "decimal"}

def read(text):
    state = "start"
    for c in text:
        state = RULES[state].get(kind(c))
        if state is None:
            return "wrong"
    return "complete" if state in FINAL else "not finished"

for t in ["7", "-12", "3.5", "-", "3.", "007", "1a"]:
    print(f"{t!r:7} {read(t)}")
```
```output
'7'     complete
'-12'   complete
'3.5'   complete
'-'     not finished
'3.'    not finished
'007'   wrong
'1a'    wrong
```
**Explanation:**
- We read one character at a time. `RULES` says where we can go from each state.
- `3.5` goes start, whole, point, decimal. It ends in a good state: complete.
- `3.` stops at the point: it can still become a number, so it is not finished.
- `007`: after a 0 at the start, another 0 is not allowed. So it is wrong.
There are **three** answers, and this is very important:

- **complete:** you can stop here.
- **not finished:** nothing is wrong, but something is missing.
- **wrong:** nothing that you add can save it.

When you write token by token, "not finished" is good, and "wrong" is forbidden.
#### The limit
A machine has a fixed number of states. It cannot count without a limit. JSON can have objects in objects, `{{{…}}}`, so you also need a counter, or a **stack** (a list where you put and take at the end).
### solved
Make a machine for a word in quotes, like `"cat"`: a quote, letters (zero or more), a quote, and then nothing.
```begin
def read_word(text):
    pass          # write your code here, in place of pass


# try it
for t in ['"cat"', '"ca', '', '""', '"a"b', 'cat']:
    print(f"{t!r:8} {read_word(t)}")
```
### plan
1. **Which states?** `start` (nothing read), `inside` (the first quote is read), `end` (the second quote is read).
2. **Rules:** start + quote → inside. inside + letter → inside. inside + quote → end. From `end`, nothing is allowed.
3. **Final state:** only `end`.
4. **Test the borders:** the empty text, `"`, `""`, `"a"b`.
### solution
```python
# text is what we read
def read_word(text):
    # the machine starts here
    state = "start"
    # read letter by letter
    for c in text:
        # the first quote opens the word
        if state == "start" and c == '"': state = "inside"
        # the second quote closes it
        elif state == "inside" and c == '"': state = "end"
        # a letter keeps us inside
        elif state == "inside" and c.isalpha(): state = "inside"
        # everything else is an error, also a letter after the end
        else: return "wrong"
    # did we reach the end?
    return "complete" if state == "end" else "not finished"

# six texts to test
for t in ['"cat"', '"ca', '', '""', '"a"b', 'cat']:
    # {t!r} shows the text with its quotes
    print(f"{t!r:8} {read_word(t)}")
```
```output
'"cat"'  complete
'"ca'    not finished
''       not finished
'""'     complete
'"a"b'   wrong
'cat'    wrong
```
### practice
1. `read_signs(rules, final, start, signs)`: a general machine. `rules` is a dict state → dict sign → next state. Return `"complete"`, `"not finished"` or `"wrong"`. A state can have no rules at all.
2. `allowed(rules, state)`: the sorted list of the signs that are allowed in this state.
3. `read_string(text)`: a JSON text in quotes. Every sign is allowed inside, but `\` starts an escape: the next sign must be `"`, `\`, `n` or `t`. A real new line inside is wrong. Same three answers.
```starter
def read_signs(rules, final, start, signs):
    pass

def allowed(rules, state):
    pass

def read_string(text):
    pass


door = {"closed": {"open": "opened", "lock": "locked"}, "opened": {"close": "closed"}, "locked": {"unlock": "closed"}}
print(read_signs(door, {"closed", "locked"}, "closed", ["open", "close", "lock"]))
print(read_string('"say \\"hi\\""'))
```
```tests
D = {"closed": {"open": "opened", "lock": "locked"}, "opened": {"close": "closed"}, "locked": {"unlock": "closed"}}
r = read_signs(D, {"closed", "locked"}, "closed", ["open", "close", "lock"])
assert r is not None, "read_signs returns nothing yet."
assert r == "complete", f"The door ends in the state 'locked', which is final: 'complete'. You have {r!r}."
assert read_signs(D, {"closed"}, "closed", ["open"]) == "not finished", "'opened' is not a final state here: 'not finished'."
assert read_signs(D, {"closed"}, "closed", ["open", "lock", "close"]) == "wrong", "An open door cannot be locked: 'wrong', and the next signs cannot save it."
assert read_signs(D, {"closed"}, "closed", []) == "complete", "With no sign, the machine stays in the start state. Here it is final."
assert read_signs({"a": {"x": "b"}}, {"b"}, "a", ["x", "x"]) == "wrong", "The state 'b' has no rules: every sign is wrong there, but there should be no KeyError."
a = allowed(D, "closed"); assert a is not None and list(a) == ["lock", "open"], f"In 'closed', the signs lock and open are allowed. You have {a}."
assert list(allowed({"a": {"x": "b"}}, "b")) == [], "A state without rules allows nothing: an empty list."
C = {'"cat"': "complete", '"ca': "not finished", "": "not finished", '""': "complete", '"a"b': "wrong", "cat": "wrong", '"a b, {1}"': "complete", '"say \\"hi\\""': "complete", '"a\\': "not finished", '"a\\"': "not finished", '"a\\\\"': "complete", '"a\\x"': "wrong", '"a\nb"': "wrong", '"\\n"': "complete"}
for t, w in C.items():
    g = read_string(t); assert g is not None, "read_string returns nothing yet."
    assert g == w, f"read_string of {t!r} should be {w!r}, but you have {g!r}."
```
### hints
- `rules.get(state, {})` avoids the KeyError.
- `read_string` has 4 states: start, inside, escape, end.
- In the state `escape`, a good sign goes back to `inside`. The end of the text in `escape` is "not finished".
### quiz
? There is no rule for this sign in this state. What does it mean?
+ the text is wrong
- the machine starts again
- the sign is ignored
@ A door
> Each new sign must have a rule that gives the next state.
? In a machine for numbers, what is `3.`?
+ not finished
- complete
- wrong
@ A machine for numbers
> Nothing is wrong, but a digit is missing.
? Why do you need a stack for JSON?
+ objects can be inside objects
- JSON has too many letters
- a machine cannot read quotes
@ The limit
> A machine with fixed states cannot count without a limit.
### summary
A machine with states and rules. It is always in one state, and each new sign chooses the next one.
#### What to remember
- No rule for a sign: the text is wrong.
- The end is good only in a final state. `3.` is not wrong, but it is not finished.
- It tells you what is allowed next. For objects inside objects, you also need a stack.

## Constrained decoding
### level
important
### overview
You cannot be sure that a model follows an order like "answer only with JSON". But **you** choose the tokens. So before each choice, forbid every token that breaks the format. This is **constrained decoding**.

The result is always valid, even with a very small model.
### course
#### The problem
**Example 1: three questions, three formats**
```python
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")

def ask(question):
    messages = [{"role": "system", "content": "Answer with a function call."}, {"role": "user", "content": question}]
    ids = tokenizer.apply_chat_template(messages, add_generation_prompt=True, return_tensors="pt")
    return tokenizer.decode(model.generate(ids, max_new_tokens=50)[0][ids.shape[1]:], skip_special_tokens=True)

for q in ["What is 12 plus 30?", "Can you add 12 and 30?", "How much is 12 + 30?"]:
    print(q, "->", ask(q))
```
```output
What is 12 plus 30? -> {"name": "add_numbers", "arguments": {"a": 12, "b": 30}}
Can you add 12 and 30? -> Sure! Here is the call: {"name": "add_numbers", "arguments": {"a": 12, "b": 30}}
How much is 12 + 30? -> {"name": "add_numbers", "arguments": {"a": "12", "b": "30"}}
```
**Explanation:**
- The three questions ask for the same sum.
- The first answer is good JSON. The second one starts with a sentence. In the third one, the numbers are texts.
- A program that reads only good JSON fails on the second one.
Three questions with the same meaning, and three formats. The second one is not JSON. The third one gives texts, not numbers. Your program needs one format.
#### The loop with a filter
Only one line is new, compared with greedy decoding:
```text
repeat:
    logits = model(text)
    logits[every token that is not allowed] = -infinity      <- new
    token = the best one
    text = text + token
```
#### Which tokens are allowed?
Here the answer must be one of three words. A token is allowed if `text + token` is still the start of a good answer:

**Example 2: only some tokens are allowed**
```python
import numpy as np
import torch
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")
vocabulary = [tokenizer.decode([i]) for i in range(len(tokenizer))]

def choose(prompt, answers):
    ids, text = tokenizer.encode(prompt), ""
    while text not in answers:
        logits = model(torch.tensor([ids])).logits[0, -1].numpy()
        ok = [i for i, t in enumerate(vocabulary) if any(a.startswith(text + t) for a in answers)]
        best = max(ok, key=lambda i: logits[i])
        print(f"   {len(ok):3} of {len(vocabulary)} tokens are allowed, the best is {vocabulary[best]!r}")
        ids.append(best)
        text += vocabulary[best]
    return text

print(choose("The capital of Italy is", [" Paris", " Rome", " Madrid"]))
print(choose("The capital of Italy is", [" Paris", " Madrid"]))
```
```output
     4 of 420 tokens are allowed, the best is ' R'
     1 of 420 tokens are allowed, the best is 'o'
     2 of 420 tokens are allowed, the best is 'me'
 Rome
     3 of 420 tokens are allowed, the best is ' M'
     2 of 420 tokens are allowed, the best is 'ad'
     2 of 420 tokens are allowed, the best is 'ri'
     1 of 420 tokens are allowed, the best is 'd'
 Madrid
```
**Explanation:**
- `vocabulary` has the text of each token.
- `ok` keeps the tokens that still lead to one of our answers. `startswith` checks it.
- From 420 tokens, only 4 are allowed at the start. The model chooses the best of these.
- Without Rome in the list, it must say Madrid, and this is wrong.
Look at the second result. Rome is forbidden, so the model must give a wrong answer. **The constraint decides the form, not the truth.** The good answer must be one of the allowed ones.
#### Tokens are not letters
A token like `"}}` closes a text and two objects at once. So test the **full token**, not only its first letter. That is why the test is `text + token`.
#### Who does this in real life?
Libraries like Outlines, llguidance and XGrammar, and servers like vLLM, do it very fast. In your 42 project, you write it yourself. Check in the subject which libraries are allowed.
### solved
The allowed answers are `true` and `false`. The text is `t`. The vocabulary is `t`, `r`, `ru`, `rue`, `rues`, `e`, `false`. Which tokens are allowed?
```begin
answers = ["true", "false"]
vocabulary = ["t", "r", "ru", "rue", "rues", "e", "false"]

def allowed(text):
    pass          # write your code here, in place of pass


# try it
print("start:", allowed(""))
print("after t:", allowed("t"))
```
### plan
1. **Test each token with the text:** `tt` no, `tr` yes, `tru` yes, `true` yes, `trues` no, `te` no, `tfalse` no.
2. **Result:** r, ru, rue. Three tokens are possible, and the model chooses the way.
3. **The trap:** `rues` starts well, but the full token goes too far.
### solution
```python
# the only allowed answers
answers = ["true", "false"]
# the tokens of the model
vocabulary = ["t", "r", "ru", "rue", "rues", "e", "false"]

# text is what is written so far
def allowed(text):
    # keep a token if one answer can still start like this
    return [t for t in vocabulary if any(a.startswith(text + t) for a in answers)]

# at the start
print("start:", allowed(""))
# after t: "r", "ru" and "rue" are possible
print("after t:", allowed("t"))
```
```output
start: ['t', 'false']
after t: ['r', 'ru', 'rue']
```
### practice
Write the general loop. `state(text)` is a function that returns `"wrong"`, `"not finished"` or `"complete"`, like in the last lesson.

1. `allowed(text, vocabulary, state)`: the list of the **places** (numbers) of the tokens that do not make the text wrong. An empty token `""` is never allowed: the loop would not advance.
2. `constrained(next_logits, vocabulary, state, limit)`: start with an empty text. `next_logits(text)` returns a list of scores. Add the best allowed token until the state is `"complete"`, and return the text. If no token is allowed, or if the text is not complete after `limit` tokens, raise a `ValueError`.
```starter
def allowed(text, vocabulary, state):
    pass

def constrained(next_logits, vocabulary, state, limit):
    pass


def yes_no(text):
    if text in ("yes", "no"): return "complete"
    return "not finished" if "yes".startswith(text) or "no".startswith(text) else "wrong"

words = ["maybe", "y", "es", "n", "o", "yess", ""]
print(constrained(lambda text: [9, 5, 1, 4, 1, 8, 7], words, yes_no, 10))
```
```tests
import re
def st(t):
    if t in ("yes", "no"): return "complete"
    return "not finished" if "yes".startswith(t) or "no".startswith(t) else "wrong"
W = ["maybe", "y", "es", "n", "o", "yess", "", "no"]
r = allowed("", W, st); assert r is not None, "allowed returns nothing yet."
assert list(r) == [1, 3, 7], f"At the start, y, n and no are allowed: the places 1, 3 and 7. You have {r}. The empty token is not allowed."
assert list(allowed("y", W, st)) == [2], "After 'y', only 'es' is allowed."
r = constrained(lambda t: [9, 5, 1, 4, 1, 8, 7, 2], W, st, 10); assert r is not None, "constrained returns nothing yet."
assert r == "yes", f"The best allowed tokens are 'y' and 'es', so the text is 'yes'. You have {r!r}."
assert constrained(lambda t: [9, 1, 1, 1, 1, 8, 7, 2], W, st, 10) == "no", "'no' has the best score of the allowed tokens."
seen = []
def nl(t): seen.append(t); return [0, 5, 1, 4, 1, 8, 7, 2]
constrained(nl, W, st, 10); assert seen == ["", "y"], "next_logits must receive the text at each step, and the loop stops as soon as the text is complete."
neg = constrained(lambda t: [-1, -9, -9, -8, -9, -1, -1, -20], W, st, 10); assert neg == "no", "The scores can all be negative. Compare only the allowed tokens."
def num(t): return "complete" if re.fullmatch(r"\d\.\d", t) else "not finished" if re.fullmatch(r"\d?|\d\.", t) else "wrong"
assert constrained(lambda t: [3, 2, 1], ["7", ".", "x"], num, 5) == "7.7", "It must work with every machine, for example a number like 7.7."
for W2, lim, why in ((["a", "b"], 10, "no token is allowed"), (["y", "e", "s"], 2, "the limit is reached before the end")):
    try: constrained(lambda t: [1, 1, 1], W2, st, lim); ok = False
    except ValueError: ok = True
    assert ok, f"Raise a ValueError when {why}."
assert constrained(lambda t: [1, 1, 1], ["y", "e", "s"], st, 3) == "yes", "The last allowed token can complete the text: this is not an error."
```
### hints
- `[i for i, t in enumerate(vocabulary) if t and state(text + t) != "wrong"]`.
- `best = max(places, key=lambda i: scores[i])`.
- Test `state(text) == "complete"` after each new token, inside the loop. After the loop, raise the error.
### quiz
? What do you do before each choice?
+ forbid every token that breaks the format
- ask the model to be careful
- write the prompt again
@ The loop with a filter
> Put their logits to −∞, then take the best one.
? When is a token allowed?
+ when `text + token` is still the start of a good answer
- when it is a letter
- when its score is positive
@ Which tokens are allowed?
> Test the full token, not only its first letter.
? The right answer is not in your list of allowed answers. What does the model give?
+ a wrong answer in the right form
- the right answer
- nothing
@ Which tokens are allowed?
> The constraint decides the form, and not the truth.
### summary
Before each choice, forbid every token that breaks the format. Then the result always has the right form.
#### What to remember
- Put the logits of the forbidden tokens to −∞, then take the best one.
- A token is allowed if `text + token` is still the start of a good answer.
- It guarantees the form, and never the truth.
