# Call Me Maybe :: How language models work

## Tokens and tokenization (BPE)
### level
very important
### overview
A language model does not read letters or words. It reads numbers. A **tokenizer** cuts the text into small pieces, the **tokens**, and gives a number to each piece.

**BPE** (byte pair encoding) is the usual way to choose the pieces: it joins the two neighbours that are most often together, again and again.
### course
#### Why not letters? Why not words?
- **Letters:** a small list of pieces, but the texts become very long.
- **Words:** short texts, but the list never ends. What about a new name, or a typing mistake?
- **Tokens:** a frequent word is one piece. A rare word is cut into several pieces. Nothing is unknown.
#### A real tokenizer
In this step you use a real, very small language model. It was trained for this course, on invented sentences. Its name here is `tiny`. The names of the functions are the same as in the real library, Hugging Face Transformers.

**Example 1: cut three texts into tokens**
```python
from transformers import AutoTokenizer

tokenizer = AutoTokenizer.from_pretrained("tiny")
for text in ["What is the capital of France?", "Reverse the word 'zebra'", "12 + 345"]:
    print(tokenizer.tokenize(text))
    print(tokenizer.encode(text))
```
```output
['What', ' is', ' the', ' capital', ' of', ' F', 'r', 'an', 'ce', '?']
[155, 110, 115, 132, 123, 408, 86, 158, 260, 35]
['Reverse', ' the', ' w', 'ord', " '", 'z', 'e', 'b', 'r', 'a', "'"]
[413, 115, 125, 331, 277, 94, 73, 70, 86, 69, 11]
['1', '2', ' ', '+', ' 3', '4', '5']
[21, 22, 4, 15, 242, 24, 25]
```
**Explanation:**
- `tokenize` shows the pieces, and `encode` shows their numbers.
- "What" is a common word, so it is one token. "France" is cut in 4 pieces.
- `' the'` has the number 115 in the first text and in the second one. The same token always has the same number.
Look at three things. The space belongs to the start of a token: `" the"` is one piece. The rare word "zebra" is cut. Each digit is one token here.
#### How BPE learns
Start with letters. Count all the pairs of neighbours. Join the pair that comes most often. Repeat.

**Example 2: build tokens by hand**
```python
from collections import Counter

words = {"low": 5, "lower": 2, "newest": 6, "widest": 3}
parts = {w: list(w) for w in words}

for step in range(4):
    pairs = Counter()
    for word, count in words.items():
        p = parts[word]
        for pair in zip(p, p[1:]):
            pairs[pair] += count
    best = max(pairs, key=pairs.get)
    print("join", best, "seen", pairs[best], "times")
    for word, p in parts.items():
        i, new = 0, []
        while i < len(p):
            if tuple(p[i:i + 2]) == best:
                new.append(p[i] + p[i + 1])
                i += 2
            else:
                new.append(p[i])
                i += 1
        parts[word] = new
print(parts)
```
```output
join ('e', 's') seen 9 times
join ('es', 't') seen 9 times
join ('l', 'o') seen 7 times
join ('lo', 'w') seen 7 times
{'low': ['low'], 'lower': ['low', 'e', 'r'], 'newest': ['n', 'e', 'w', 'est'], 'widest': ['w', 'i', 'd', 'est']}
```
**Explanation:**
- "newest" comes 6 times and "widest" 3 times, so the pair e + s is seen 9 times. We join it first.
- Then `es` + `t` makes `est`. After 4 steps, `low` is one piece.
- `zip(p, p[1:])` gives each letter with the next one.
- `i += 2` jumps over the two pieces that we joined.
The list of joins is saved, **in order**. To cut a new text, the tokenizer applies the same joins in the same order.
#### Why you must care
- You pay for a model by token, and its memory is measured in tokens.
- `"yes"` and `" yes"` are two different tokens.
- In this project, you choose the allowed tokens one by one. A token can contain several signs of JSON, for example `{"` or `"}}`.
### solved
Write `count_pairs(parts)`. It receives a list of words, and each word is a list of pieces. It returns how many times each pair of neighbours appears.
```begin
from collections import Counter

def count_pairs(parts):
    pass          # write your code here, in place of pass


# try it
print(count_pairs([["l", "o", "w"], ["l", "o", "g"]]))
```
### plan
1. **What is a pair?** Two pieces next to each other in the **same** word. The end of one word and the start of the next one are not neighbours.
2. **How to get the neighbours?** `zip(p, p[1:])` puts each piece with the next one.
3. **How to count?** A `Counter` starts at 0 for each new pair.
### solution
```python
# the tools that we need
from collections import Counter

# parts is a list of words, each word is a list of pieces
def count_pairs(parts):
    # a counter, it starts empty
    pairs = Counter()
    # take each word
    for p in parts:
        # each piece with the next one
        pairs.update(zip(p, p[1:]))
    # give the counter back
    return pairs

# ("l", "o") appears 2 times
print(count_pairs([["l", "o", "w"], ["l", "o", "g"]]))
```
```output
Counter({('l', 'o'): 2, ('o', 'w'): 1, ('o', 'g'): 1})
```
### practice
1. `join(pieces, pair)`: returns a new list where each place with this pair is joined into one piece. Read from left to right. A piece can be used only once.
2. `learn(words, n)`: `words` is a dict word → count. Return the list of the first `n` joins, in order. If two pairs have the same count, take the one that you saw first (reading the words in the order of the dict, from left to right). Stop early if there is no pair left.
3. `cut(word, joins)`: cut a word: start with letters, then apply each join in order.
```starter
from collections import Counter

def join(pieces, pair):
    pass

def learn(words, n):
    pass

def cut(word, joins):
    pass


print(join(["a", "b", "a", "b"], ("a", "b")))
```
```tests
r = join(["a", "b", "c", "a", "b"], ("a", "b"))
assert r is not None, "join returns nothing yet."
assert list(r) == ["ab", "c", "ab"], f"join should give ['ab', 'c', 'ab'], but it gives {r}."
assert join(["a", "a", "a"], ("a", "a")) == ["aa", "a"], "With ['a', 'a', 'a'] and the pair ('a', 'a'), the result is ['aa', 'a']: a piece can be used only once."
p = ["x", "y"]; join(p, ("x", "y")); assert p == ["x", "y"], "join should make a new list, and not change the old one."
assert join(["a"], ("a", "b")) == ["a"] and join([], ("a", "b")) == [], "A word with one piece, or none, stays the same."
W = {"low": 5, "lower": 2, "newest": 6, "widest": 3}
r = learn(W, 4)
assert r is not None, "learn returns nothing yet."
assert [tuple(x) for x in r] == [("e", "s"), ("es", "t"), ("l", "o"), ("lo", "w")], f"For the words of the course, the first 4 joins are es, est, lo, low. You have {r}."
assert [tuple(x) for x in learn({"ab": 1}, 10)] == [("a", "b")], "When no pair is left, stop early."
J = learn(W, 4)
assert cut("lowest", J) == ["low", "est"], f"cut('lowest') should give ['low', 'est'], a word that was never in the text. You have {cut('lowest', J)}."
assert cut("", J) == [] and cut("xyz", J) == ["x", "y", "z"], "An unknown word is cut into letters. An empty word gives an empty list."
```
### hints
- Use `while i < len(pieces)`, because you sometimes move by 2.
- In `learn`, add `count` for each pair, not 1. `max(pairs, key=pairs.get)` returns the first one if two are equal.
- `cut` is a loop: `for pair in joins: pieces = join(pieces, pair)`.
### quiz
? What does a tokenizer do with a rare word?
+ it cuts it into several pieces
- it removes it
- it stops with an error
@ Why not letters? Why not words?
> A frequent word is one piece. Nothing is unknown.
? Which pair does BPE join first?
+ the pair that comes most often
- the pair with the shortest letters
- the first pair of the text
@ How BPE learns
> Then it counts again, and repeats.
? Are `"yes"` and `" yes"` the same token?
+ no, the space is a part of the token
- yes, always
- yes, if the model is big
@ Why you must care
> The space belongs to the start of a token.
### summary
A language model reads numbers, and not words. The tokenizer cuts the text into tokens and gives a number to each one.
#### What to remember
- A frequent word is one token. A rare word is cut into several pieces.
- BPE joins the pair of neighbours that comes most often, again and again.
- The space is a part of the token: `"yes"` and `" yes"` are different.

## Embeddings
### level
very important
### overview
A token number has no meaning: token 200 is not "bigger" than token 100. So the model has a table: for each token, one line of numbers. This line is the **embedding** of the token.

The numbers are weights. Training puts tokens that are used in the same way near each other.
### course
#### Why do we need it?
A network can only multiply and add numbers. So a word must become numbers. The simple idea is one number per word: cat = 1, dog = 2, car = 3. But then the model believes that dog is between cat and car, and that car is 3 times cat. This is false.

With **several** numbers per word, each number can describe one thing. Here is an invented table that you can read. In a real model, nobody chooses the numbers:

| Word | animal | in the house | machine |
|---|---|---|---|
| cat | 0.9 | 0.8 | 0.0 |
| dog | 0.9 | 0.7 | 0.0 |
| car | 0.0 | 0.1 | 0.9 |


**Example 1: compare three words**
```python
import numpy as np

cat, dog, car = np.array([0.9, 0.8, 0.0]), np.array([0.9, 0.7, 0.0]), np.array([0.0, 0.1, 0.9])
print("cat and dog:", (cat @ dog).round(2))
print("cat and car:", (cat @ car).round(2))
```
```output
cat and dog: 1.37
cat and car: 0.08
```
**Explanation:**
- Cat and dog have almost the same numbers, so their dot product is big: 0.9 × 0.9 + 0.8 × 0.7 = 1.37.
- Cat and car have big numbers at different places, so it is small: 0.08.
Now "cat" is near "dog" and far from "car". The computer can **calculate** with the meaning.
#### A table with one line per token
**Example 2: from tokens to vectors**
```python
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")

table = model.get_input_embeddings().weight
print(table.shape)

ids = tokenizer.encode("Hello world")
print(ids)
print(table[ids].shape)
```
```output
torch.Size([420, 64])
[44, 185, 224, 125, 176, 80, 72]
torch.Size([7, 64])
```
**Explanation:**
- The table has 420 rows, one for each token, and 64 numbers in each row.
- "Hello world" is cut in 7 tokens.
- `table[ids]` takes the 7 rows of these tokens, so we get (7, 64).
To find an embedding, there is no calculation: we only take the line of the table. In PyTorch this layer is `nn.Embedding(420, 64)`.
#### Near means "used in the same way"
To compare two embeddings, use the **cosine**: 1 is the same direction, 0 means no relation.

**Example 3: find the nearest words**
```python
import numpy as np
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
table = AutoModelForCausalLM.from_pretrained("tiny").get_input_embeddings().weight.numpy()
table = table / np.linalg.norm(table, axis=1, keepdims=True)

for word in ["awful", "lovely", " 7", "add_numbers"]:
    i = tokenizer.encode(word)[0]
    near = np.argsort(-(table @ table[i]))[1:6]
    print(repr(word), "is near", tokenizer.convert_ids_to_tokens(near))
```
```output
'awful' is near ['poor', 'fun', 'great', 'broken', 'nasty']
'lovely' is near ['joyful', 'cruel', 'perfect', 'broken', 'angry']
' 7' is near [' 8', ' 4', ' 6', ' 3', ' 9']
'add_numbers' is near ['multiply_numbers', 'get_weather', 'reverse_text', 'square_root', '",']
```
**Explanation:**
- We divide each row by its length. Now a dot product is a cosine.
- `np.argsort` sorts from small to big. The minus turns it around, so the nearest comes first.
- `[1:6]` leaves out the first one, because it is the word itself.
- The neighbours of 7 are other numbers, and the neighbours of a function are other functions.
Nobody told the model that these words are related. It saw them in the same places of the sentences, so their lines moved to the same zone. Look at "awful": some of its neighbours are happy words! They are used in the same places, even if the meaning is the opposite.

This model is tiny and saw few sentences. So not every neighbour makes sense.
#### Famous example, and its limit
In big models, directions can have a meaning: *king − man + woman* arrives near *queen*. It works for some words, not for all.
#### When do you use it?
- **Inside each language model:** it is the first layer. Each token becomes a line of numbers.
- **To search by meaning:** the question "how do I send it back?" finds a page about "returns", without a common word. You build this in step 6.
- **To recommend:** films, products or songs with near embeddings are for the same people.
- **To make groups:** put 10,000 messages of clients in groups by subject.

Not only words have embeddings. A sentence, an image, a user or a product can have one too.
### solved
Four words have embeddings with 2 numbers. Which word is the nearest to "cat"?
```text
cat  (4, 3)      dog  (8, 7)      car  (-3, 4)      bus  (-4, 2)
```
```begin
import numpy as np

words = {"cat": (4, 3), "dog": (8, 7), "car": (-3, 4), "bus": (-4, 2)}

def cosine(a, b):
    pass          # write your code here, in place of pass


# try it
for w in words:
    print(w, round(cosine(words["cat"], words[w]), 3))
```
### plan
1. **Which distance?** The cosine: `a · b / (|a| |b|)`. The length of an arrow does not matter, only its direction.
2. **cat and dog:** 4 × 8 + 3 × 7 = 53. The lengths are 5 and 10.63. 53 / 53.15 = 0.997.
3. **cat and car:** 4 × (−3) + 3 × 4 = 0, so the cosine is 0: no relation.
4. **cat and bus:** −16 + 6 = −10, so it is negative. The answer is dog.
### solution
```python
# NumPy, for the arrays
import numpy as np

# two numbers for each word
words = {"cat": (4, 3), "dog": (8, 7), "car": (-3, 4), "bus": (-4, 2)}

# compare the directions of two vectors
def cosine(a, b):
    # tuples into arrays
    a, b = np.array(a), np.array(b)
    # dot product divided by the two lengths
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

# take each word
for w in words:
    # the biggest number (after cat itself) is the nearest: dog
    print(w, round(cosine(words["cat"], words[w]), 3))
```
```output
cat 1.0
dog 0.997
car 0.0
bus -0.447
```
### practice
1. `cosine(a, b)`: the cosine of two vectors. If one of them contains only zeros, return `0.0`.
2. `nearest(word, table, k)`: `table` is a dict word → vector. Return the `k` nearest words, the best first, **without** the word itself.
3. `analogy(a, b, c, table)`: calculate `b - a + c` and return the nearest word, without a, b and c.
```starter
import numpy as np

def cosine(a, b):
    pass

def nearest(word, table, k):
    pass

def analogy(a, b, c, table):
    pass


table = {"man": [1, 0, 0], "woman": [1, 1, 0], "king": [1, 0, 2], "queen": [1, 1, 2], "apple": [-2, 0, 0.5]}
print(analogy("man", "king", "woman", table))
```
```tests
import numpy as np
r = cosine([4, 3], [8, 7])
assert r is not None, "cosine returns nothing yet."
assert np.isclose(r, 53 / (5 * np.sqrt(113))), f"cosine([4, 3], [8, 7]) should be 0.997, but it is {r}."
assert np.isclose(cosine([1, 0], [-3, 0]), -1), "Two opposite arrows have a cosine of -1. Did you forget to divide by the lengths?"
z = cosine([0, 0], [1, 2]); assert z == 0 and not np.isnan(z), "With a vector of zeros, return 0.0 and do not divide by zero."
T = {"cat": [4, 3], "dog": [8, 7], "car": [-3, 4], "bus": [-4, 2], "big cat": [40, 30.5]}
r = nearest("cat", T, 2)
assert r is not None, "nearest returns nothing yet."
assert list(r) == ["big cat", "dog"], f"The 2 nearest words of cat are 'big cat' then 'dog', but you have {r}. The length must not matter."
assert "cat" not in nearest("cat", T, 10) and len(nearest("cat", T, 10)) == 4, "The word itself must not be in the result."
A = {"man": [1, 0, 0], "woman": [1, 1, 0], "king": [1, 0, 2], "queen": [1, 1, 2], "apple": [-2, 0, .5]}
assert analogy("man", "king", "woman", A) == "queen", f"king - man + woman should give queen, but you have {analogy('man', 'king', 'woman', A)}."
B = {"a": [0, 1], "b": [1, 1], "c": [1, 0], "d": [2, 0.5], "e": [-1, 0]}
assert analogy("a", "b", "c", B) == "d", "Do not return a, b or c: they are often the nearest, but they are not an answer."
```
### hints
- Calculate the two lengths first. If one is 0, return 0.0.
- `sorted(others, key=lambda w: cosine(table[word], table[w]), reverse=True)[:k]`.
- For `analogy`, make the target vector with NumPy arrays, because lists cannot be subtracted.
### quiz
? How does the model find the embedding of a token?
+ it takes one line of a table
- it computes the mean of its letters
- it asks the tokenizer
@ A table with one line per token
> There is no calculation. The numbers of the table are weights.
? Two embeddings have a cosine near 1. What does it mean?
+ they are used in the same way
- they have the same number of letters
- they are opposites, always
@ Near means "used in the same way"
> Near means "used in the same places".
? Why can "awful" be near happy words?
+ they are used in the same places of a sentence
- the table is broken
- they have the same meaning
@ Near means "used in the same way"
> Even opposite words can be near each other.
### summary
An embedding is a list of numbers for one token. Tokens that are used in the same way have near lists.
#### What to remember
- It is one line of a big table, and the training finds the numbers.
- The cosine says how near two embeddings are.
- Near means "used in the same places", and not "same meaning". Even opposite words can be near.

## Positional encoding
### level
good to know
### overview
"The dog bites the man" and "The man bites the dog" have the same tokens. The order changes everything. But attention, the heart of the model, sees a **set** of tokens, without order.

So we add the position to each embedding. This is the **positional encoding**.
### course
#### Without positions, the order is lost
Add the embeddings of a sentence. If you change the order, the sum is the same:

**Example 1: the order is lost**
```python
import numpy as np

rng = np.random.default_rng(0)
table = {w: rng.normal(size=4).round(1) for w in ["dog", "bites", "man"]}
a = sum(table[w] for w in ["dog", "bites", "man"])
b = sum(table[w] for w in ["man", "bites", "dog"])
print(a, b, np.allclose(a, b))
```
```output
[-1.1 -1.   1.3  1. ] [-1.1 -1.   1.3  1. ] True
```
**Explanation:**
- "dog bites man" and "man bites dog" have opposite meanings.
- But the sum of their vectors is the same, so `allclose` says True.
- This is why we must add the position.
Attention is smarter than a sum, but it has the same problem.
#### Solution 1: learn the positions
A second table, with one line for each **position**: 0, 1, 2… The model adds the two lines: `x = token_table[id] + position_table[place]`. GPT-2 does this, and our tiny model too. The limit: the model has no line for a position after the end of the table.
#### Solution 2: waves
The first transformer (2017) used sine and cosine with different speeds. No training is needed:
`P[pos, 2i] = sin(pos / 10000^(2i/d))` and `P[pos, 2i+1] = cos(pos / 10000^(2i/d))`

**Example 2: a vector for each position**
```python
import numpy as np
import matplotlib.pyplot as plt

def positions(n, d):
    pos = np.arange(n)[:, None]
    speed = 10000 ** (np.arange(0, d, 2) / d)
    P = np.zeros((n, d))
    P[:, 0::2] = np.sin(pos / speed)
    P[:, 1::2] = np.cos(pos / speed)
    return P

P = positions(50, 32)
figure, (left, right) = plt.subplots(1, 2, figsize=(11, 3.6))
left.imshow(P, aspect="auto", cmap="coolwarm")
left.set(title="one line for each position", xlabel="number in the vector", ylabel="position")
right.plot(P @ P[20])
right.set(title="dot product with position 20", xlabel="position")
plt.show()
```
```output
picture: positional-encoding-2.png | a vector for each position
```
**Explanation:**
- `0::2` takes the columns 0, 2, 4... for the sine. `1::2` takes 1, 3, 5... for the cosine.
- On the left, each row is the vector of one position. All the rows are different.
- On the right, the top is at 20: a position is most similar to itself, then to its neighbours.
It is like the hands of a clock: the first numbers turn fast, the last ones slowly. Together, they give a different line for each place. On the right: the near positions are the most similar.
#### Today: RoPE
Most new models (Llama, Qwen, Mistral) use **RoPE**. It turns the vectors by an angle that depends on the position. The result of attention then depends on the **distance** between two tokens. You do not have to write it, but you will see this name.
### solved
Calculate by hand the encoding of positions 0 and 1 with `d = 4`.
```begin
import math

d = 4
positions = [0, 1]

# write your code here
```
### plan
1. **How many speeds?** One for each pair (sin, cos). With d = 4, there are 2 pairs.
2. **The speeds:** for i = 0, 10000^0 = 1. For i = 1, 10000^(2/4) = 100.
3. **Position 0:** sin(0) = 0 and cos(0) = 1, so 0, 1, 0, 1.
4. **Position 1:** sin(1) = 0.841, cos(1) = 0.540, sin(0.01) = 0.01, cos(0.01) ≈ 1.
### solution
```python
# the maths functions of Python
import math

# the two positions
for pos in (0, 1):
    # the 4 numbers of this position
    line = []
    # a fast and a slow wave
    for speed in (1, 100):
        # one sin and one cos for each wave
        line += [math.sin(pos / speed), math.cos(pos / speed)]
    # round and print
    print(pos, [round(v, 3) for v in line])
```
```output
0 [0.0, 1.0, 0.0, 1.0]
1 [0.841, 0.54, 0.01, 1.0]
```
### practice
1. `encode_position(pos, d)`: the list of the `d` numbers for one position, with the formula of the course. `d` is even.
2. `add_positions(x)`: `x` is an array (tokens, d). Return `x` plus the encoding of each place. Do not change `x`.
3. `same_without_order(a, b)`: `a` and `b` are two lists of tokens. Return True if a model **without** positions cannot see a difference between them: the same tokens, the same number of times.
```starter
import numpy as np

def encode_position(pos, d):
    pass

def add_positions(x):
    pass

def same_without_order(a, b):
    pass


print(encode_position(1, 4))
```
```tests
import numpy as np
def want(p, d): return [f(p / 10000 ** (2 * i / d)) for i in range(d // 2) for f in (np.sin, np.cos)]
r = encode_position(0, 4)
assert r is not None, "encode_position returns nothing yet."
assert len(r) == 4 and np.allclose(r, [0, 1, 0, 1]), f"Position 0 with d = 4 should be 0, 1, 0, 1. You have {r}."
r = encode_position(1, 4); assert np.allclose(r, want(1, 4)), f"Position 1 with d = 4 should be 0.841, 0.540, 0.01, 1. You have {np.round(r, 3).tolist()}."
assert np.allclose(encode_position(17, 10), want(17, 10)), "It works for d = 4, but not for d = 10. The speed is 10000 ** (2 * i / d)."
x = np.random.default_rng(1).normal(size=(5, 6)); c = x.copy(); r = add_positions(x)
assert r is not None, "add_positions returns nothing yet."
assert np.allclose(x, c), "Do not change x. Make a new array."
assert np.shape(r) == (5, 6) and np.allclose(np.asarray(r) - x, [want(p, 6) for p in range(5)]), "Line 0 receives the encoding of position 0, line 1 of position 1, and so on."
z = add_positions(np.zeros((3, 4), dtype=int)); assert np.allclose(z, [want(p, 4) for p in range(3)]), "If x contains integers, the result must still have decimals."
assert same_without_order(["dog", "bites", "man"], ["man", "bites", "dog"]) is True, "The same tokens in another order look the same without positions."
assert same_without_order(["a", "a", "b"], ["a", "b", "b"]) is False, "The number of times is important: a a b is not a b b."
```
### hints
- A loop on `range(d // 2)`: calculate `speed`, then append the sin and the cos.
- `np.array([encode_position(p, d) for p in range(len(x))])` gives a table of the same shape as `x`.
- `sorted(a) == sorted(b)`.
### quiz
? What is lost without positions?
+ the order of the words
- the meaning of each word
- the number of tokens
@ Without positions, the order is lost
> Attention sees a set of tokens, without order.
? What is the limit of a learned table of positions?
+ there is no line after the end of the table
- it works only in English
- it needs sine and cosine
@ Solution 1: learn the positions
> So the text cannot be longer than the table.
? What does RoPE do?
+ it turns the vectors by an angle that depends on the position
- it removes the positions
- it cuts the text into lines
@ Today: RoPE
> Then attention depends on the distance between two tokens.
### summary
Attention does not see the order of the tokens. So we add the position to each token.
#### What to remember
- Without positions, "the dog bites the man" and "the man bites the dog" are the same.
- A learned table of positions has a last line, so the text cannot be longer.
- RoPE turns the vectors by an angle. Then the distance between two tokens counts.

## Attention
### level
very important
### overview
**Attention** lets each token look at the other tokens and take information from them.

For each token, the model gives a weight to every token. The weights are between 0 and 1, and their sum is 1. The result is a mean of the tokens with these weights.
### course
#### Why?
"The cat did not eat because **it** was sick." To understand *it*, look at *cat*. In "I need the money from the **bank**", the word *money* tells you that it is not the side of a river.

An embedding is the same in each sentence. After attention, it depends on the sentence.
#### Three steps
1. **Score:** compare the token with each token (dot product).
2. **Softmax:** change the scores into weights with a sum of 1.
3. **Mix:** add the vectors, each one multiplied by its weight.

**Example 1: attention by hand**
```python
import numpy as np

words = ["money", "bank", "river"]
x = np.array([[2.0, 0.0], [1.0, 1.0], [0.0, 2.0]])

def softmax(z):
    e = np.exp(z - z.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

sentence = x[:2]
scores = sentence @ sentence.T
weights = softmax(scores)
print(weights.round(2))
print("bank before:", x[1], " after:", (weights @ sentence)[1].round(2))
```
```output
[[0.88 0.12]
 [0.5  0.5 ]]
bank before: [1. 1.]  after: [1.5 0.5]
```
**Explanation:**
- `sentence @ sentence.T` gives a score for each pair of words.
- `softmax` changes each row into weights that add up to 1. For bank, they are 0.5 and 0.5.
- New bank: 0.5 × [2, 0] + 0.5 × [1, 1] = [1.5, 0.5]. It is now nearer to finance.
In "money bank", the vector of *bank* moves in the direction of finance.
#### A real map
Each line is a token, and shows where it looks:

**Example 2: where each token looks**
```python
import matplotlib.pyplot as plt
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")
ids = tokenizer("The capital of France is Paris.", return_tensors="pt").input_ids
names = tokenizer.convert_ids_to_tokens(ids[0].tolist())
maps = model(ids, output_attentions=True).attentions

figure, axes = plt.subplots(1, 4, figsize=(14, 3.8))
for layer, ax in enumerate(axes):
    ax.imshow(maps[layer][0].mean(0).numpy(), cmap="magma")
    ax.set_title(f"layer {layer + 1}")
    ax.set_xticks(range(len(names)), names, rotation=90)
    ax.set_yticks(range(len(names)), names)
plt.tight_layout()
plt.show()
```
```output
picture: attention-2.png | where each token looks
```
**Explanation:**
- `output_attentions=True` asks the model to give its weights too.
- `.mean(0)` takes the mean of the heads, so we have one picture for each layer.
- A light square means: this token looks a lot at that token.
The top right is black. A language model must guess the next token, so it is not allowed to look at the future. This is the **causal mask**: before the softmax, the scores of the future become −∞, and their weight becomes 0.
#### By hand, for one word
Take the word *bank* in "money bank", with the numbers of the first program: money = [2, 0] and bank = [1, 1].
```text
1. scores     bank · money = 1×2 + 1×0 = 2
              bank · bank  = 1×1 + 1×1 = 2

2. weights    the scores are equal, so 0.5 and 0.5

3. mix        0.5 × [2, 0] + 0.5 × [1, 1] = [1.5, 0.5]
```
Before, *bank* was [1, 1]: half finance, half nature. Now it is [1.5, 0.5]: much more finance. The word *money* gave its meaning to *bank*. With *river* in its place, the result goes in the other direction.
#### What was there before?
Older networks read a text word by word, and kept everything in one small memory. At the end of a long text, the start was almost lost. And they had to wait for word 1 before they could read word 2.

With attention, word 500 can look **directly** at word 3. And all the words are calculated at the same time, which is perfect for a GPU. This is why the models became so big and so good after 2017.
#### When do you need this knowledge?
You will almost never write attention in your work. But it explains many things that you will see:

- **Long prompts are slow and expensive:** each token looks at all the tokens before it.
- **The order and the words of your prompt matter:** the model can use only what is there to look at.
- **The model can miss a line** in a very long text: its attention is divided between too many tokens.
### solved
Three tokens give the scores 2, 1 and 0. The third token is in the future. What are the weights with the mask?
```begin
import numpy as np

scores = np.array([2.0, 1.0, 0.0])
allowed = np.array([True, True, False])

# write your code here
```
### plan
1. **Mask first:** 2, 1, −∞.
2. **Exponential:** e² = 7.389, e¹ = 2.718, e^(−∞) = 0.
3. **Divide by the sum,** 10.107: 0.731, 0.269, 0.
4. **Check:** the sum is 1, and the future has exactly 0. If you put 0 *after* the softmax, the sum would not be 1.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the scores
scores = np.array([2.0, 1.0, 0.0])
# False means that the token is in the future
allowed = np.array([True, True, False])
# a forbidden token gets minus infinity
scores = np.where(allowed, scores, -np.inf)
# e to the power of each score
e = np.exp(scores - scores.max())
# divide by the sum: the future gets exactly 0
print((e / e.sum()).round(3))
```
```output
[0.731 0.269 0.   ]
```
### practice
1. `softmax(z)`: on the last axis, for an array with 1 or 2 axes. Big scores like 1000 must work.
2. `attention(x, causal)`: `x` is (tokens, d). The scores are `x @ x.T`. If `causal` is True, hide the future. Return `(weights, result)`.
```starter
import numpy as np

def softmax(z):
    pass

def attention(x, causal):
    pass


x = np.array([[2.0, 0.0], [1.0, 1.0], [0.0, 2.0]])
print(attention(x, True))
```
```tests
import numpy as np, warnings
r = softmax(np.array([2.0, 1.0, 0.0]))
assert r is not None, "softmax returns nothing yet."
assert np.allclose(r, [0.66524096, 0.24472847, 0.09003057]), f"softmax of 2, 1, 0 should be 0.665, 0.245, 0.090. You have {r}."
b = softmax(np.array([1000.0, 1000.0])); assert np.allclose(b, [.5, .5]), "With big scores, exp gives infinity. Subtract the maximum first."
m = softmax(np.array([[0.0, 0.0], [0.0, 1000.0]])); assert np.allclose(m, [[.5, .5], [0, 1]]), "With a table, each line must have the sum 1. Use axis=-1 and keepdims=True."
x = np.random.default_rng(3).normal(size=(5, 3)); o = attention(x, False)
assert o is not None and len(o) == 2, "attention should return two things: the weights and the result."
s = x @ x.T; e = np.exp(s); w = e / e.sum(1, keepdims=True)
assert np.allclose(o[0], w), "Without the mask, the weights should be the softmax of x @ x.T."
assert np.allclose(o[1], w @ x), "The result is the weights multiplied by x."
w2, r2 = attention(x, True)
assert np.allclose(np.triu(w2, 1), 0), "With causal=True, a token must not see the next ones: these weights are 0."
assert np.allclose(np.sum(w2, 1), 1), "Each line must have the sum 1. Put the mask BEFORE the softmax."
e = np.tril(np.exp(s)); assert np.allclose(w2, e / e.sum(1, keepdims=True)) and np.allclose(r2, (e / e.sum(1, keepdims=True)) @ x), "The weights with the mask are not right. The diagonal is allowed: a token can look at itself."
```
### hints
- `z - z.max(axis=-1, keepdims=True)` does not change the result, but it avoids infinity.
- `np.triu(np.ones((n, n), bool), 1)` is True for the future.
- `scores = np.where(future, -np.inf, scores)`.
### quiz
? What are the three steps of attention?
+ score, softmax, mix
- cut, sort, join
- add, divide, round
@ Three steps
> The scores become weights with a sum of 1, and then you mix the vectors.
? What does the causal mask forbid?
+ to look at the future tokens
- to look at the first token
- to use long texts
@ A real map
> The model must guess the next token, so it cannot see it.
? What changes for the word "bank" after attention?
+ its vector depends on the sentence
- it becomes another token
- nothing changes
@ Why?
> The embedding alone is the same in each sentence.
### summary
Each token looks at the other tokens, and takes information from those that are important for it.
#### What to remember
- Three steps: score, softmax, mix.
- The weights of one token have a sum of 1.
- The causal mask hides the future tokens.
- After attention, the vector of a word depends on its sentence.

## Queries, keys and values
### level
very important
### overview
In the last lesson, one vector had three jobs. A real model makes three vectors from each token:

- **query (Q):** what am I looking for?
- **key (K):** what do I offer?
- **value (V):** what do I give, if somebody looks at me?
### course
#### Why three vectors, and not one?
With one vector for each word, the score of the pair (it, cat) is the same as the score of (cat, it). A dot product does not have a direction. But in a sentence, *it* needs *cat* very much, and *cat* does not need *it*.

With a query and a key, the two scores can be different:

**Example 1: two different questions**
```python
import numpy as np

x = np.array([[1.0, 0.0], [1.0, 2.0]])
print("one vector:\n", x @ x.T)

q = np.array([[0.0, 1.0], [3.0, 0.0]])
k = np.array([[2.0, 0.0], [0.0, 1.0]])
print("query and key:\n", q @ k.T)
```
```output
one vector:
 [[1. 1.]
 [1. 5.]]
query and key:
 [[0. 1.]
 [6. 0.]]
```
**Explanation:**
- With one vector, "cat with it" and "it with cat" have the same score: 1.
- With a query and a key, *it* gives 6 to cat: 3 × 2 + 0 × 0. But cat gives only 1 to it: 0 × 0 + 1 × 1.
In the second table, the line of *it* gives 6 to *cat*. In the other direction, the line of *cat* gives only 1 to *it*. Each word now has its own question.

The **value** is the third job: what is good to **find** a word is not always what is good to **give**.
#### Think of a library
You arrive with a question (the query). Each book has a label on its back (the key). You compare your question with the labels. Then you read the pages (the value) of the best books. The label is not the content.
#### Three tables of weights
Three linear layers make Q, K and V from the same x. Training finds their numbers. Then:

`attention = softmax(Q Kᵀ / √d) V`

**Example 2: the full formula in PyTorch**
```python
import torch
import torch.nn.functional as F
from torch import nn

torch.manual_seed(0)
x = torch.randn(5, 16)
to_q, to_k, to_v = (nn.Linear(16, 8, bias=False) for _ in range(3))

q, k, v = to_q(x), to_k(x), to_v(x)
scores = q @ k.t() / 8 ** 0.5
future = torch.arange(5).reshape(5, 1) < torch.arange(5).reshape(1, 5)
scores = scores + future.float() * -1e9
weights = F.softmax(scores, dim=1)
print("Q, K, V:", q.shape, k.shape, v.shape)
print("scores:", scores.shape, " result:", (weights @ v).shape)
```
```output
Q, K, V: torch.Size([5, 8]) torch.Size([5, 8]) torch.Size([5, 8])
scores: torch.Size([5, 5])  result: torch.Size([5, 8])
```
**Explanation:**
- Three layers make Q, K and V. Each token now has 8 numbers in each one.
- `/ 8 ** 0.5` divides by the square root of 8.
- `future` is True for the tokens that come later. We add -1000000000 to their score, so softmax gives them 0.
- At the end, each of the 5 tokens has a new vector with 8 numbers.
Follow the shapes. `(5, 8) @ (8, 5)` gives `(5, 5)`: one score for each pair of tokens. Then `(5, 5) @ (5, 8)` gives `(5, 8)`: one new vector for each token.
#### Why divide by √d?
A dot product of long vectors gives big numbers. With big scores, softmax puts almost everything on one token, and the gradient becomes almost 0. Dividing by √d keeps the scores near 1:

**Example 3: why we divide**
```python
import numpy as np

rng = np.random.default_rng(0)
for d in (4, 64, 1024):
    dots = (rng.normal(size=(5000, d)) * rng.normal(size=(5000, d))).sum(1)
    print(d, "std of the scores:", dots.std().round(1), " after the division:", (dots / d ** 0.5).std().round(2))
```
```output
4 std of the scores: 2.0  after the division: 1.0
64 std of the scores: 8.0  after the division: 1.0
1024 std of the scores: 32.1  after the division: 1.0
```
**Explanation:**
- The scores are bigger when the vectors are longer: the std goes from 2 to 32.
- After the division by √d, the std is always 1.
- So softmax works in the same way for small and big models.
#### Price
For n tokens there are n × n scores. A text that is 2 times longer costs 4 times more. This is why long texts are expensive.
#### When do you need it?
- **To read the code of a model.** You will see `q_proj`, `k_proj` and `v_proj` in almost every language model. Now you know what they are.
- **To understand LoRA** (later in this step): it often changes only the tables of Q and V.
- **To understand the speed of a chat.** The program keeps the K and V of the old tokens, and does not calculate them again. This is the "KV cache". It makes the answers fast, and it needs a lot of GPU memory.
- **In interviews:** "explain query, key and value" is a very common question. Answer with the example of the library.
### solved
One query and three pairs (key, value), with d = 4. Calculate the result.
```text
q = 2 0 0 0      k1 = 2 0 0 0  v1 = 10      k2 = 0 2 0 0  v2 = 20      k3 = 2 0 0 0  v3 = 30
```
```begin
import numpy as np

q = np.array([2, 0, 0, 0])
K = np.array([[2, 0, 0, 0], [0, 2, 0, 0], [2, 0, 0, 0]])
V = np.array([10, 20, 30])

# write your code here
```
### plan
1. **Scores:** q · k1 = 4, q · k2 = 0, q · k3 = 4.
2. **Divide by √4 = 2:** 2, 0, 2.
3. **Softmax:** e² = 7.389, 1, 7.389. The sum is 15.778. The weights are 0.468, 0.063, 0.468.
4. **Mix the values:** 0.468 × 10 + 0.063 × 20 + 0.468 × 30 = 20. The keys choose, but only the values are in the answer.
### solution
```python
# NumPy, for the arrays
import numpy as np

# what we search
q = np.array([2, 0, 0, 0])
# one key for each row
K = np.array([[2, 0, 0, 0], [0, 2, 0, 0], [2, 0, 0, 0]])
# one value for each key
V = np.array([10, 20, 30])
# compare q with each key, and divide by the root of d = 4
scores = K @ q / np.sqrt(4)
# softmax: scores into weights
w = np.exp(scores) / np.exp(scores).sum()
# the weights, then the mix of the values
print(w.round(3), w @ V)
```
```output
[0.468 0.063 0.468] 20.0
```
### practice
1. `attend(Q, K, V, mask=None)`: Q is (n, d), K is (m, d), V is (m, p). Return `(weights, result)` with the formula of the course. `mask` is an array (n, m) of booleans: False means "it is forbidden to look here".
2. `look_up(question, keys, values)`: the same idea as a dict, but soft: one query (d,), return one vector (p,).
```starter
import numpy as np

def attend(Q, K, V, mask=None):
    pass

def look_up(question, keys, values):
    pass


K = np.array([[2, 0, 0, 0], [0, 2, 0, 0], [2, 0, 0, 0]])
V = np.array([[10], [20], [30]])
print(look_up(np.array([2, 0, 0, 0]), K, V))
```
```tests
import numpy as np
g = np.random.default_rng(5); Q, K, V = g.normal(size=(3, 16)), g.normal(size=(5, 16)), g.normal(size=(5, 2))
o = attend(Q, K, V)
assert o is not None and len(o) == 2, "attend should return two things: the weights and the result."
s = Q @ K.T / 4; w = np.exp(s); w /= w.sum(1, keepdims=True)
assert np.shape(o[0]) == (3, 5), f"The weights should be (3, 5): one line per query, one column per key. You have {np.shape(o[0])}."
assert not np.allclose(o[0], np.exp(s * 4) / np.exp(s * 4).sum(1, keepdims=True)), "You forgot to divide the scores by √d."
assert np.allclose(o[0], w), "The weights are not right. Use softmax(Q @ K.T / √d), with d the size of a key (16 here), and the sum of each line is 1."
assert np.allclose(o[1], w @ V), "The result is weights @ V."
M = np.array([[1, 0, 1, 1, 0], [0, 0, 1, 0, 0], [1, 1, 1, 1, 1]], bool); e = np.where(M, np.exp(s), 0); e /= e.sum(1, keepdims=True)
a, b = attend(Q, K, V, M); assert np.allclose(a, e), "With the mask, the forbidden places need the weight 0, and the sum of the line stays 1."
assert np.allclose(b, e @ V), "With the mask, the weights are right, but the result is not."
r = look_up(np.array([2, 0, 0, 0]), np.array([[2, 0, 0, 0], [0, 2, 0, 0], [2, 0, 0, 0]]), np.array([[10, 1], [20, 1], [30, 1]]))
assert r is not None, "look_up returns nothing yet."
assert np.shape(r) == (2,) and np.allclose(r, [20, 1]), f"look_up should give the vector [20, 1] with the shape (2,). You have {r}."
```
### hints
- `d = K.shape[-1]`.
- `if mask is not None: scores = np.where(mask, scores, -np.inf)`.
- In `look_up`, make a table with one line: `question[None, :]`. Then take line 0 of the result.
### quiz
? In the library, what is the key?
+ the label on the back of the book
- your question
- the pages of the book
@ Think of a library
> The query is your question, and the value is the content.
? Q and K have the shape (5, 8). What is the shape of `Q @ K.T`?
+ (5, 5)
- (8, 8)
- (5, 8)
@ Three tables of weights
> One score for each pair of tokens.
? A text is 2 times longer. How many more scores are there?
+ 4 times
- 2 times
- the same number
@ Price
> For n tokens there are n × n scores.
### summary
Each token makes three vectors: a question (Q), a label (K) and a content (V).
#### What to remember
- `softmax(Q @ K.T / √d) @ V` is the full formula of attention.
- Q and K give the weights, and V gives what is mixed.
- n tokens give n × n scores, so a text 2 times longer has 4 times more scores.

## Multi-head attention
### level
important
### overview
One attention gives one point of view. But a token needs several: who is the subject? What is the number before? Where is the end of the quote?

**Multi-head attention** makes several small attentions at the same time, the **heads**, and puts their results together.
### course
#### Cut, attend, join
With 64 numbers per token and 4 heads, each head works with 16 numbers:

1. Calculate Q, K, V: `(tokens, 64)`.
2. Cut into heads: `(4, tokens, 16)`.
3. Each head does its own attention.
4. Join again: `(tokens, 64)`.
5. One last linear layer mixes the results of the heads.

The price is almost the same as one big attention, because each head is small.

**Example 1: four heads in one layer**
```python
import torch
import torch.nn.functional as F
from torch import nn

class MultiHead(nn.Module):
    def __init__(self, size, heads):
        super().__init__()
        assert size % heads == 0
        self.heads, self.each = heads, size // heads
        self.q, self.k, self.v, self.out = (nn.Linear(size, size, bias=False) for _ in range(4))

    def split(self, x):
        return x.reshape(len(x), self.heads, self.each).permute(1, 0, 2)

    def forward(self, x):
        n = len(x)
        q, k, v = self.split(self.q(x)), self.split(self.k(x)), self.split(self.v(x))
        scores = q @ k.transpose(1, 2) / self.each ** 0.5
        weights = F.softmax(scores, dim=2)
        mixed = weights @ v
        return self.out(mixed.permute(1, 0, 2).reshape(n, -1))

torch.manual_seed(0)
layer = MultiHead(64, 4)
x = torch.randn(10, 64)
print(x.shape, "->", layer(x).shape)
print("weights:", sum(p.numel() for p in layer.parameters()))
```
```output
torch.Size([10, 64]) -> torch.Size([10, 64])
weights: 16384
```
**Explanation:**
- `64 // 4` gives 16 numbers for each head.
- `split` cuts the vector in 4 parts, and each head works alone with its part.
- `transpose(1, 2)` turns K around, as `K.T` does for one head.
- The shape stays (10, 64). There are 4 layers of 64 × 64, so 16384 weights.
This example has no causal mask, to stay short.
#### The heads of a real model look at different things
**Example 2: four heads, four pictures**
```python
import matplotlib.pyplot as plt
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")
ids = tokenizer("Say hello to Lina", return_tensors="pt").input_ids
names = tokenizer.convert_ids_to_tokens(ids[0].tolist())
layer = model(ids, output_attentions=True).attentions[1][0]

figure, axes = plt.subplots(1, 4, figsize=(13, 3.6))
for h, ax in enumerate(axes):
    ax.imshow(layer[h].numpy(), cmap="magma", vmin=0, vmax=1)
    ax.set_title(f"head {h + 1}")
    ax.set_xticks(range(len(names)), names, rotation=90)
    ax.set_yticks(range(len(names)), names)
plt.tight_layout()
plt.show()
```
```output
picture: multi-head-attention-2.png | four heads, four pictures
```
**Explanation:**
- `.attentions[1]` is layer 2, and `[0]` is our sentence.
- Each picture is one head. They are different, so each head looks at other tokens.
- `vmin=0, vmax=1` uses the same scale of colors for all of them.
Nobody chose the job of each head. Often you cannot explain in words what a head does.
### solved
x has the shape (3, 4): 3 tokens, 4 numbers. Cut it into 2 heads. What is in head 0 for token 1?
```text
0  1  2  3
4  5  6  7
8  9 10 11
```
```begin
import numpy as np

x = np.arange(12).reshape(3, 4)

# write your code here
```
### plan
1. **Size of a head:** 4 / 2 = 2 numbers.
2. **Head 0** takes the columns 0 and 1. **Head 1** takes 2 and 3.
3. **Token 1** is the line 4 5 6 7. In head 0, it is 4 5.
4. **In code:** first `reshape(3, 2, 2)` (token, head, number), then move the heads to the front. A direct `reshape(2, 3, 2)` runs without an error, but it mixes the tokens!
### solution
```python
# NumPy, for the arrays
import numpy as np

# 3 tokens with 4 numbers
x = np.arange(12).reshape(3, 4)
# cut each token into 2 heads of 2 numbers, then put the heads first
right = x.reshape(3, 2, 2).transpose(1, 0, 2)
# a reshape alone mixes the tokens
wrong = x.reshape(2, 3, 2)
# the first half of token 1: 4 and 5
print("head 0, token 1:", right[0, 1])
# here the numbers come from another place
print("the trap:       ", wrong[0, 1])
```
```output
head 0, token 1: [4 5]
the trap:        [2 3]
```
### practice
1. `split_heads(x, heads)`: (n, size) → (heads, n, size / heads). If `size` cannot be divided by `heads`, raise a `ValueError`.
2. `join_heads(h)`: the inverse.
3. `multi_head(Q, K, V, heads)`: cut the three tables, do the attention with √(size of a head) in each head, and join. No mask, and no last linear layer.
```starter
import numpy as np

def split_heads(x, heads):
    pass

def join_heads(h):
    pass

def multi_head(Q, K, V, heads):
    pass


print(split_heads(np.arange(12).reshape(3, 4), 2))
```
```tests
import numpy as np
x = np.arange(24).reshape(3, 8); r = split_heads(x, 4)
assert r is not None, "split_heads returns nothing yet."
assert np.shape(r) == (4, 3, 2), f"3 tokens of 8 numbers, 4 heads: the shape should be (4, 3, 2), but it is {np.shape(r)}."
assert np.array_equal(r[0], [[0, 1], [8, 9], [16, 17]]), "The shape is right, but the tokens are mixed. First reshape to (n, heads, each), then move the axes."
try: split_heads(x, 3); ok = False
except ValueError: ok = True
assert ok, "8 numbers cannot be cut into 3 heads: raise a ValueError."
j = join_heads(np.asarray(split_heads(x, 4))); assert j is not None, "join_heads returns nothing yet."
assert np.array_equal(j, x), "join_heads(split_heads(x)) should give x again. Move the axes back before the reshape."
g = np.random.default_rng(2); Q, K, V = (g.normal(size=(5, 8)) for _ in range(3))
def one(q, k, v):
    e = np.exp(q @ k.T / np.sqrt(k.shape[1])); return e / e.sum(1, keepdims=True) @ v
want = np.concatenate([one(Q[:, i:i + 4], K[:, i:i + 4], V[:, i:i + 4]) for i in (0, 4)], 1)
m = multi_head(Q, K, V, 2); assert m is not None, "multi_head returns nothing yet."
assert np.shape(m) == (5, 8), f"The result should be (5, 8), but it is {np.shape(m)}."
assert not np.allclose(m, one(Q, K, V)), "This is one big attention. Each head must do its own softmax."
assert np.allclose(m, want), "The heads are not right. Divide by √4 here, the size of one head, and not by √8."
assert np.allclose(multi_head(Q, K, V, 1), one(Q, K, V)), "With 1 head, it should be the normal attention."
```
### hints
- `n, size = x.shape`, then `x.reshape(n, heads, size // heads).transpose(1, 0, 2)`.
- `h.transpose(1, 0, 2).reshape(n, -1)`.
- With 3 axes, `q @ k.transpose(0, 2, 1)` does all the heads at once.
### quiz
? There are 64 numbers per token and 4 heads. How many numbers does each head use?
+ 16
- 64
- 4
@ Cut, attend, join
> 64 / 4 = 16. So the price is almost the same as one big attention.
? Why do we use several heads?
+ each one can look at something else
- one head cannot use softmax
- to have a shorter text
@ Cut, attend, join
> One attention gives only one point of view.
? Who chooses the job of each head?
+ nobody, the training finds it
- the developer
- the tokenizer
@ The heads of a real model look at different things
> Often you cannot explain in words what a head does.
### summary
Make several small attentions at the same time. Each head can look at something else.
#### What to remember
- The numbers are shared: 64 numbers and 4 heads give 16 for each head.
- The results are put side by side, and then mixed with one more table.
- Nobody chooses the job of a head. The training finds it.

## Transformer block
### level
important
### overview
A **transformer** is a pile of equal blocks. Each block does two things:

1. **Attention:** the tokens exchange information.
2. **A small network (MLP):** each token thinks alone.

Around each part there is a **normalization** and a **residual connection** (you know it from ResNet).
### course
#### The recipe
`x = x + attention(norm1(x))`
`x = x + mlp(norm2(x))`

The `x +` lets the information and the gradient go straight through all the blocks.

**Example 1: a complete block**
```python
import torch
import torch.nn.functional as F
from torch import nn

class Norm(nn.Module):
    def __init__(self, size):
        super().__init__()
        self.gain, self.bias = nn.Parameter(torch.ones(size)), nn.Parameter(torch.zeros(size))
    def forward(self, x):
        middle = x.mean(-1, keepdim=True)
        spread = ((x - middle) ** 2).mean(-1, keepdim=True)
        return (x - middle) / (spread + 1e-5).sqrt() * self.gain + self.bias

class Block(nn.Module):
    def __init__(self, size, heads):
        super().__init__()
        self.heads = heads
        self.norm1, self.norm2 = Norm(size), Norm(size)
        self.qkv, self.out = nn.Linear(size, 3 * size), nn.Linear(size, size)
        self.mlp = nn.Sequential(nn.Linear(size, 4 * size), nn.ReLU(), nn.Linear(4 * size, size))

    def attention(self, x):
        n, size = x.shape
        q, k, v = (self.qkv(x)[:, i * size:(i + 1) * size].reshape(n, self.heads, -1).permute(1, 0, 2) for i in range(3))
        future = torch.arange(n).reshape(n, 1) < torch.arange(n).reshape(1, n)
        scores = q @ k.transpose(1, 2) / (size // self.heads) ** 0.5 + future.float() * -1e9
        return self.out((F.softmax(scores, dim=2) @ v).permute(1, 0, 2).reshape(n, size))

    def forward(self, x):
        x = x + self.attention(self.norm1(x))
        return x + self.mlp(self.norm2(x))

torch.manual_seed(0)
block = Block(64, 4)
x = torch.randn(10, 64)
print(x.shape, "->", block(x).shape)
print("weights in one block:", sum(p.numel() for p in block.parameters()))
```
```output
torch.Size([10, 64]) -> torch.Size([10, 64])
weights in one block: 49984
```
**Explanation:**
- `Norm` gives each token a mean of 0 and a std of 1. Then `gain` and `bias` can change the scale.
- First part: the tokens exchange information, with the attention.
- Second part: each token works alone, in the small network `mlp`.
- The two `x +` are the residual connections. (10, 64) goes in and comes out.
The shape does not change. So you can put 4 blocks, or 80, one after the other.
#### The full model
1. tokens → embeddings + positions
2. block, block, block…
3. last norm
4. a linear layer: one score for each token of the vocabulary. These scores are the **logits**.

**Example 2: all the tables of the model**
```python
from transformers import AutoModelForCausalLM

model = AutoModelForCausalLM.from_pretrained("tiny")
for name, w in model.state_dict().items():
    if "layers" not in name or "layers.0" in name:
        print(f"{name:26} {list(w.shape)}")
print("all weights:", model.num_parameters())
```
```output
embed.weight               [420, 64]
position.weight            [128, 64]
layers.0.norm1.weight      [64]
layers.0.norm1.bias        [64]
layers.0.query.weight      [64, 64]
layers.0.key.weight        [64, 64]
layers.0.value.weight      [64, 64]
layers.0.out.weight        [64, 64]
layers.0.norm2.weight      [64]
layers.0.norm2.bias        [64]
layers.0.up.weight         [64, 256]
layers.0.up.bias           [256]
layers.0.down.weight       [256, 64]
layers.0.down.bias         [64]
norm.weight                [64]
norm.bias                  [64]
all weights: 234112
```
**Explanation:**
- `embed` has one row for each token, and `position` has one for each of the 128 places.
- The condition shows only layer 0, because all the layers have the same tables.
- The last line counts all the weights of the model.
#### Compare
| Model | Blocks | Numbers per token | Weights |
|---|---|---|---|
| our tiny model | 4 | 64 | 234 thousand |
| GPT-2 small | 12 | 768 | 124 million |
| GPT-3 | 96 | 12,288 | 175 billion |

The recipe is almost the same. The size and the data are not.
### solved
How many weights are in one block with size 64, if Q, K, V and the output have no bias, the MLP grows to 4 × 64 with bias, and there are 2 norms?
```begin
size = 64

# write your code here
```
### plan
1. **Attention:** 4 tables of 64 × 64 = 4 × 4,096 = 16,384.
2. **MLP:** 64 × 256 + 256 = 16,640, then 256 × 64 + 64 = 16,448. Together 33,088.
3. **Norms:** 2 × (64 gains + 64 biases) = 256.
4. **Sum:** 49,728. The MLP has two thirds of the weights!
### solution
```python
# the size of the vector of one token
size = 64
# four tables: Q, K, V and the output
attention = 4 * size * size
# up to 4 × 64 and down again, each with its bias
mlp = (size * 4 * size + 4 * size) + (4 * size * size + size)
# 2 norms, each with a weight and a bias for each number
norms = 2 * 2 * size
# the four parts, and the total
print(attention, mlp, norms, "=", attention + mlp + norms)
```
```output
16384 33088 256 = 49728
```
### practice
1. `layer_norm(x)`: `x` is (n, size). Each line gets a mean of 0 and a std of 1. Add `1e-5` to the variance, before the root. There is no gain and no bias.
2. `run_block(x, attention, mlp)`: the recipe of the course. `attention` and `mlp` are functions that receive and return a table. Do not change `x`.
3. `count_weights(vocabulary, positions, size, blocks)`: the total for a model like ours: a table for the tokens, a table for the positions, the blocks like in the exercise above, and one last norm with gain and bias. The output uses the token table again, so it adds nothing.
```starter
import numpy as np

def layer_norm(x):
    pass

def run_block(x, attention, mlp):
    pass

def count_weights(vocabulary, positions, size, blocks):
    pass


print(count_weights(420, 128, 64, 4), "should be 234112")
```
```tests
import numpy as np
x = np.random.default_rng(0).normal(3, 5, size=(4, 6)); r = layer_norm(x)
assert r is not None, "layer_norm returns nothing yet."
want = (x - x.mean(1, keepdims=True)) / np.sqrt(x.var(1, keepdims=True) + 1e-5)
assert np.allclose(np.mean(r, 1), 0, atol=1e-6), "The mean of each LINE should be 0. In batch norm it was each column, here it is axis=1."
assert np.allclose(r, want), "The lines have the mean 0, but the spread is not right: divide by sqrt(variance + 1e-5)."
assert not np.isnan(layer_norm(np.ones((2, 3)))).any(), "A line with equal numbers should give zeros, not nan."
log = []
def att(z): log.append(("a", z.copy())); return z * 2
def mlp(z): log.append(("m", z.copy())); return z + 1
c = x.copy(); o = run_block(x, att, mlp); assert o is not None, "run_block returns nothing yet."
assert np.allclose(x, c), "Do not change x: write x = x + ..., and not x += ..."
assert [l[0] for l in log] == ["a", "m"], "Call the attention one time, then the mlp one time."
assert np.allclose(log[0][1], want), "The attention must receive layer_norm(x)."
y = x + want * 2; n2 = (y - y.mean(1, keepdims=True)) / np.sqrt(y.var(1, keepdims=True) + 1e-5)
assert np.allclose(log[1][1], n2), "The mlp must receive layer_norm of the NEW x, after the attention was added."
assert np.allclose(o, y + n2 + 1), "Do not forget the two residual connections: x + ..."
r = count_weights(420, 128, 64, 4); assert r is not None, "count_weights returns nothing yet."
assert r == 234112, f"Our tiny model has 234112 weights, but you have {r}."
assert count_weights(1000, 50, 8, 1) == 1000 * 8 + 50 * 8 + 4 * 64 + (8 * 32 + 32) + (32 * 8 + 8) + 32 + 16, "It works for the tiny model, but not for other sizes. Do not write 64 in the formula."
```
### hints
- `x.mean(axis=1, keepdims=True)` and `x.var(axis=1, keepdims=True)`.
- Two lines for `run_block`: `x = x + attention(layer_norm(x))`, then the same with `mlp`.
- One block: `4 * size**2 + (4 * size**2 + 4 * size) + (4 * size**2 + size) + 4 * size`.
### quiz
? What are the two main parts of a block?
+ attention and a small network
- a tokenizer and a softmax
- a convolution and a pooling
@ The recipe
> The tokens exchange information, then each token thinks alone.
? What is the `x +` in `x = x + attention(...)`?
+ a residual connection
- the bias
- the learning rate
@ The recipe
> The information and the gradient go straight through all the blocks.
? What does the last linear layer give?
+ one score for each token of the vocabulary
- one score for each block
- the text of the answer
@ The full model
> These scores are the logits.
### summary
A transformer is a pile of equal blocks. In each block, the tokens exchange information, and then each token thinks alone.
#### What to remember
- Two parts: attention, then a small network (MLP).
- Around each part: a normalization and a residual connection, `x = x + ...`.
- At the end, a linear layer gives one score for each token of the vocabulary.

## Context window
### level
important
### overview
The **context window** is the biggest number of tokens that a model can see at once. The prompt **and** the answer must fit in it.

What is outside does not exist for the model. It has no other memory of your conversation.
### course
#### Our model: 128 tokens
**Example: a text that is too long**
```python
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")

for text in ["What is 3 plus 5?", "What is 3 plus 5? " * 30]:
    ids = tokenizer(text, return_tensors="pt").input_ids
    try:
        model(ids)
        print(ids.shape[1], "tokens: it fits")
    except IndexError as e:
        print("Error:", e)
```
```output
6 tokens: it fits
Error: 181 tokens, but the context window of the tiny model has 128.
```
**Explanation:**
- `"..." * 30` repeats the question 30 times.
- The short text has 6 tokens, so it fits.
- The long one has 181, but the model has only 128 places. So we get an error.
Models of today have from 8,000 to more than 1,000,000 tokens. For English, think of 1 token ≈ 4 letters, or 100 tokens ≈ 75 words. For Arabic and for code, you often need more tokens. **Measure with the tokenizer, do not guess.**
#### A chat has no memory
Each time, your program sends **all** the old messages again. The conversation grows, and one day it does not fit. Then you must choose:

- **Cut** the oldest messages, but keep the system message.
- **Summarize** the old messages in a few lines.
- **Search** and send only the useful parts. This is RAG, your next project.
#### Bigger is not always better
- You pay for every token, each time.
- Long texts are slower.
- Models often use the start and the end of a long text better than the middle.
#### Keep room for the answer
If the window is 8,000 and the prompt has 7,990 tokens, the answer stops after 10 tokens. In this project, a cut answer is a broken JSON.
### solved
The window has 100 tokens. You keep 20 for the answer. The system message has 15 tokens, and the messages (from old to new) have 30, 25, 20 and 10. Which ones do you send?
```begin
def choose(system, messages, window, answer):
    pass          # write your code here, in place of pass


# try it
print(choose(15, [30, 25, 20, 10], 100, 20))
```
### plan
1. **Room for the prompt:** 100 − 20 = 80.
2. **The system message always stays:** 80 − 15 = 65.
3. **Start with the newest:** 10 → 55 left, 20 → 35 left, 25 → 10 left.
4. **The next one has 30:** it does not fit, so stop. Do not look for a smaller one before it: a conversation with a hole is confusing.
5. **Send in the right order:** system, 25, 20, 10.
### solution
```python
# the sizes in tokens
def choose(system, messages, window, answer):
    # what remains for the messages
    room = window - answer - system
    # the messages that we send
    kept = []
    # start with the newest one
    for size in reversed(messages):
        # is there no place for it?
        if size > room:
            # then stop: no hole in the conversation
            break
        # keep it
        kept.append(size)
        # less place for the others
        room -= size
    # turn the list around: old to new again
    return kept[::-1]

# 65 places: 10, 20 and 25 fit
print(choose(15, [30, 25, 20, 10], 100, 20))
```
```output
[25, 20, 10]
```
### practice
Write `fit(messages, count, window, answer)`.

- `messages` is a list of dicts `{"role": ..., "content": ...}`, from old to new. The first one can be a `system` message.
- `count(text)` gives the number of tokens of a text.
- Return the list of messages to send: the system message always stays (if there is one), then the newest messages that fit, in the right order. Keep `answer` tokens free. Stop at the first message that does not fit.
- If the **last** message does not fit, raise a `ValueError`.
- Do not change the list `messages`.
```starter
def fit(messages, count, window, answer):
    pass


chat = [
    {"role": "system", "content": "You are helpful."},
    {"role": "user", "content": "Hello!"},
    {"role": "assistant", "content": "Hello, how can I help you today?"},
    {"role": "user", "content": "What is 3 plus 5?"},
]
print(fit(chat, lambda text: len(text.split()), window=20, answer=5))
```
```tests
def M(*s): return [{"role": r, "content": "w " * n} for r, n in s]
c = lambda t: len(t.split())
A = M(("system", 15), ("user", 30), ("assistant", 25), ("user", 20), ("user", 10)); B = [dict(m) for m in A]
r = fit(A, c, 100, 20)
assert r is not None, "fit returns nothing yet."
assert A == B, "Do not change the list that you received."
assert [c(m["content"]) for m in r] == [15, 25, 20, 10], f"The exercise above should keep the sizes 15, 25, 20, 10. You keep {[c(m['content']) for m in r]}."
assert r[0]["role"] == "system", "The system message must be the first one."
assert len(fit(A, c, 1000, 20)) == 5, "If everything fits, keep everything, one time each."
assert [c(m["content"]) for m in fit(M(("user", 5), ("user", 50), ("user", 10)), c, 40, 0)] == [10], "Stop at the first message that does not fit. Do not take an older, smaller one."
assert [c(m["content"]) for m in fit(M(("user", 5), ("user", 10)), c, 15, 0)] == [5, 10], "A prompt that fills the window exactly is allowed, and a chat without a system message too."
for bad in (M(("system", 5), ("user", 90)), M(("user", 101))):
    try: fit(bad, c, 100, 10); ok = False
    except ValueError: ok = True
    assert ok, "If the last message does not fit, raise a ValueError. Without the question, an answer has no sense."
```
### hints
- Separate the system message first: `system = messages[:1] if messages and messages[0]["role"] == "system" else []`.
- `for m in reversed(rest)`, with a `break` when it does not fit.
- If nothing was kept but there were messages, the last one did not fit.
### quiz
? What must fit in the context window?
+ the prompt and the answer
- only the prompt
- only the answer
@ Our model: 128 tokens
> What is outside does not exist for the model.
? How does a chat model know your old messages?
+ your program sends them again each time
- the model saves them in its weights
- the tokenizer keeps them
@ A chat has no memory
> The model has no memory of your conversation.
? The window is almost full with the prompt. What happens to the answer?
+ it is cut
- it is better
- it is written in smaller letters
@ Keep room for the answer
> Keep room for it. A cut answer is a broken JSON.
### summary
The context window is the maximum number of tokens that the model can see at once. What is outside does not exist for it.
#### What to remember
- The prompt **and** the answer must fit in it.
- The model has no memory. Your program sends the old messages again each time.
- Keep room for the answer, or it is cut.

## Pretraining and instruction tuning
### level
important
### overview
A chat model is made in two steps:

1. **Pretraining:** it learns to guess the next token on a huge quantity of text. It knows a lot, but it only continues texts.
2. **Instruction tuning:** it learns from examples of questions and good answers. Now it answers.
### course
#### The question contains its answer
For pretraining, nobody writes labels. The text itself gives them: the next token is the target.

**Example 1: one sentence, many exercises**
```python
from transformers import AutoTokenizer

tokenizer = AutoTokenizer.from_pretrained("tiny")
tokens = tokenizer.tokenize("The capital of France is Paris.")
for i in range(1, len(tokens)):
    print(f"{''.join(tokens[:i]):32} -> {tokens[i]!r}")
```
```output
The                              -> ' capital'
The capital                      -> ' of'
The capital of                   -> ' F'
The capital of F                 -> 'r'
The capital of Fr                -> 'an'
The capital of Fran              -> 'ce'
The capital of France            -> ' is'
The capital of France is         -> ' P'
The capital of France is P       -> 'ar'
The capital of France is Par     -> 'is'
The capital of France is Paris   -> '.'
```
**Explanation:**
- In each row, the text on the left is the question, and the token on the right is the answer.
- "The capital of France is" must give " P", then "ar", then "is".
- `!r` shows the quotes, so you can see the space at the start of a token.
One sentence gives many exercises. The loss is the cross-entropy, that you know from the multilayer perceptron: a classification with as many classes as tokens.
#### A model that only continues
Our tiny model saw plain texts and chats. If we write without the roles of a chat, it continues like a web page:

**Example 2: with and without the roles**
```python
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")

def complete(text):
    ids = tokenizer(text, return_tensors="pt").input_ids
    out = model.generate(ids, max_new_tokens=16)
    return tokenizer.decode(out[0][ids.shape[1]:], skip_special_tokens=True)

question = "What is the capital of France?"
print("plain text:", complete(question))
print("with roles:", complete(f"<|system|>You are a helpful assistant.<|end|><|user|>{question}<|end|><|assistant|>"))
```
```output
plain text:  What is the capital of Ireland? What is the capital of Sene
with roles: The capital of France is Paris.
```
**Explanation:**
- `complete` gives the text to the model and returns only the new tokens.
- Without the roles, the model continues the text with other questions.
- With the roles, it sees that it is the turn of the assistant, so it answers.
The first text is not a mistake. In its training texts, a question was often followed by another question, like in a quiz. The second format was only used with answers, so the model answers.
#### After that: preferences
Many models have a third step. People (or another model) compare two answers, and the model learns to prefer the better one. You will see the names **RLHF** and **DPO**.
#### Words on the model pages
| Name | Meaning |
|---|---|
| base | only pretraining |
| instruct, chat, it | with instruction tuning |
| 0.6B, 7B | 0.6 or 7 billion weights |

For your project, take the format that the model expects. A small model with the wrong format gives bad answers.
### solved
A model gives these probabilities to the right next tokens: 0.5, 0.25, 0.125. What is the loss? What is the **perplexity**, `e^loss`?
```begin
import math

p = [0.5, 0.25, 0.125]

# write your code here
```
### plan
1. **Loss of one token:** −ln(p). So 0.693, 1.386 and 2.079.
2. **Loss of the text:** the mean, 1.386.
3. **Perplexity:** e^1.386 = 4. The model hesitates as if it had to choose between 4 equal tokens.
4. **Check:** a perfect model has p = 1, a loss of 0 and a perplexity of 1.
### solution
```python
# the maths functions of Python
import math

# the probability of each right token
p = [0.5, 0.25, 0.125]
# the mean of −log
loss = -sum(math.log(x) for x in p) / len(p)
# e^loss: the model hesitates between about 4 tokens
print(round(loss, 3), round(math.exp(loss), 3))
```
```output
1.386 4.0
```
### practice
1. `make_examples(ids, size)`: `ids` is a list of token numbers. Return the list of pairs `(seen, next)`, where `seen` is a list of at most `size` tokens before `next`. For `[1, 2, 3]` and `size=2`: `[([1], 2), ([1, 2], 3)]`.
2. `perplexity(probabilities)`: like in the exercise above.
3. `mask_prompt(prompt, answer)`: for instruction tuning, we only want to learn the answer. Return `(ids, labels)`: `ids` is prompt + answer, and `labels` is the same, but with `-100` for each token of the prompt. PyTorch ignores the label −100.
```starter
import math

def make_examples(ids, size):
    pass

def perplexity(probabilities):
    pass

def mask_prompt(prompt, answer):
    pass


print(make_examples([1, 2, 3, 4], 2))
```
```tests
import math
r = make_examples([1, 2, 3], 2)
assert r is not None, "make_examples returns nothing yet."
assert [(list(a), b) for a, b in r] == [([1], 2), ([1, 2], 3)], f"For [1, 2, 3], the examples are ([1], 2) and ([1, 2], 3). You have {r}."
assert [(list(a), b) for a, b in make_examples([5, 6, 7, 8], 2)] == [([5], 6), ([5, 6], 7), ([6, 7], 8)], "seen has at most `size` tokens: the ones just before next."
assert make_examples([1], 4) == [] and make_examples([], 4) == [], "One token alone gives no example."
r = perplexity([.5, .25, .125]); assert r is not None, "perplexity returns nothing yet."
assert math.isclose(r, 4), f"The perplexity of 0.5, 0.25, 0.125 should be 4, but it is {r}."
assert math.isclose(perplexity([1, 1]), 1), "A perfect model has the perplexity 1."
assert math.isclose(perplexity([.01] * 5000), 100, rel_tol=1e-6), "Do not multiply all the probabilities: with many tokens the product becomes 0. Add the logarithms."
P, A = [1, 2, 3], [4, 0]; r = mask_prompt(P, A)
assert r is not None and len(r) == 2, "mask_prompt should return two lists: ids and labels."
assert list(r[0]) == [1, 2, 3, 4, 0] and list(r[1]) == [-100, -100, -100, 4, 0], f"ids should be [1, 2, 3, 4, 0] and labels [-100, -100, -100, 4, 0]. You have {r}."
assert P == [1, 2, 3] and A == [4, 0], "Do not change the lists that you received."
```
### hints
- `ids[max(0, i - size):i]` gives the tokens before position `i`.
- The loss is the mean of `-math.log(p)`.
- `[-100] * len(prompt) + answer`.
### quiz
? Who writes the labels for pretraining?
+ nobody, the next token is the target
- people, for each sentence
- the user
@ The question contains its answer
> One sentence gives many exercises.
? You ask a base model a question. What can it do?
+ continue with another question
- always give a good answer
- refuse to write
@ A model that only continues
> It only continues texts. Instruction tuning teaches it to answer.
? You want a model that follows your orders. Which name do you look for?
+ instruct
- base
- 7B
@ Words on the model pages
> "chat" and "it" are also used. 7B is only the size.
### summary
First the model learns to continue texts. Then it learns to answer and to follow orders.
#### What to remember
- **Pretraining:** guess the next token, on a huge quantity of text. Nobody writes labels.
- **Instruction tuning:** examples of questions with good answers.
- To talk or to follow orders, choose a model with "instruct", "chat" or "it" in its name.

## Hallucination
### level
very important
### overview
A **hallucination** is an answer that looks right but is false. The model does not lie: it writes the most probable next token. "Probable" and "true" are not the same thing.
### course
#### See it happen
Our tiny model learned 24 capitals, and sums of numbers from 0 to 9. What does it do with other questions?

**Example: it answers even when it does not know**
```python
from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("tiny")
model = AutoModelForCausalLM.from_pretrained("tiny")

def ask(question):
    messages = [{"role": "system", "content": "You are a helpful assistant."}, {"role": "user", "content": question}]
    ids = tokenizer.apply_chat_template(messages, add_generation_prompt=True, return_tensors="pt")
    out = model.generate(ids, max_new_tokens=20)
    return tokenizer.decode(out[0][ids.shape[1]:], skip_special_tokens=True)

for q in ["What is the capital of Japan?", "What is the capital of Atlantis?", "What is 4 plus 5?", "What is 47 plus 85?"]:
    print(q, "->", ask(q))
```
```output
What is the capital of Japan? -> The capital of Japan is Tokyo.
What is the capital of Atlantis? -> The capital of Austria is Vienna.
What is 4 plus 5? -> 4 plus 5 is 9.
What is 47 plus 85? -> 4 plus 8 is 12.
```
**Explanation:**
- Japan and 4 plus 5 were in its training, so the answers are right.
- Atlantis does not exist, but the model still gives a capital, and it even changes the country.
- For 47 plus 85, it answers 4 plus 8: it never learned big numbers.
Atlantis does not exist. But in all its training texts, a question about a capital had an answer. "I do not know" was never an example, so it never says it. The form of the sentence is perfect, and the content is invented.
#### Why it happens
- The answer was not in the training data, or it was rare.
- The model must always choose a next token.
- Training rewards an answer more often than "I do not know".
- The question contains a false idea: "Why did Einstein win **two** Nobel prizes?"
#### What you can do
1. **Give the facts in the prompt,** and ask to use only them (RAG).
2. **Give a way out:** "If the text does not contain the answer, say: I do not know."
3. **Ask for the source,** and check in code that this source exists.
4. **Use tools** for exact things: a calculator for sums, a database for prices. This is function calling.
5. **Check the result** with code when you can.
#### Constrained is not true
In this project you will force the model to write valid JSON. The **shape** will be always right. The **content** can still be false: a wrong function, or a wrong number. You need tests for both.
### solved
A model must give the price of a product, and the source text is `"The lamp costs 25 euros and the table costs 80 euros."` It answers "The lamp costs 35 euros". Write a check that finds this error.
```begin
import re

source = "The lamp costs 25 euros and the table costs 80 euros."

def new_numbers(answer, source):
    pass          # write your code here, in place of pass


# try it
print(new_numbers("The lamp costs 35 euros", source))
print(new_numbers("The lamp costs 25 euros", source))
```
### plan
1. **What can code check?** Not the meaning. But each number of the answer should be in the source.
2. **Find the numbers** with a regular expression: `\d+(?:\.\d+)?`.
3. **Compare the sets:** the numbers of the answer that are not in the source are suspicious.
4. **Limit:** "The lamp costs 80 euros" passes, and it is false. A simple check finds some errors, not all.
### solution
```python
# to search patterns in a text
import re

# the numbers of the answer that are not in the source
def new_numbers(answer, source):
    # find all the numbers of a text, also with a dot
    find = lambda t: set(re.findall(r"\d+(?:\.\d+)?", t))
    # what is in the first set and not in the second
    return sorted(find(answer) - find(source))

# the source
source = "The lamp costs 25 euros and the table costs 80 euros."
# 35 is not in the source
print(new_numbers("The lamp costs 35 euros", source))
# everything is in the source
print(new_numbers("The lamp costs 25 euros", source))
```
```output
['35']
[]
```
### practice
Three small guards against invented answers:

1. `quote_is_real(quote, source)`: True if the quote is in the source. Capital letters and the number of spaces or new lines do not matter. An empty quote is False.
2. `unknown_names(answer, source)`: the words of the answer that start with a capital letter and are not in the source (compare without capitals). Do not count the first word of a sentence. Return a list, in order, each name one time.
3. `safe_answer(answer, source)`: return the answer if there are no unknown names, else `"I do not know."`.
```starter
import re

def quote_is_real(quote, source):
    pass

def unknown_names(answer, source):
    pass

def safe_answer(answer, source):
    pass


source = "Marie Curie was born in Warsaw. She worked in Paris."
print(unknown_names("She was born in Warsaw and lived in London.", source))
```
```tests
S = "Marie Curie was born in Warsaw.\nShe worked   in Paris with Pierre."
r = quote_is_real("was born in Warsaw", S)
assert r is not None, "quote_is_real returns nothing yet."
assert r is True, "This quote is in the source."
assert quote_is_real("WARSAW. she  worked in paris", S) is True, "Capital letters, spaces and new lines do not matter. Put both texts in the same form before you compare."
assert quote_is_real("was born in Paris", S) is False, "'was born in Paris' is not in the source."
assert quote_is_real("", S) is False and quote_is_real("  \n", S) is False, "An empty quote proves nothing: return False."
r = unknown_names("She was born in Warsaw and lived in London.", S)
assert r is not None, "unknown_names returns nothing yet."
assert list(r) == ["London"], f"Only London is not in the source, but you have {r}. The point after a word is not a part of the word."
assert list(unknown_names("Later, she met Albert in Berlin. Then Albert left. Maybe Einstein wrote!", S)) == ["Albert", "Berlin", "Einstein"], "Each name one time, in order, and without the first word of each sentence (Later, Then, Maybe)."
assert list(unknown_names("Marie worked with pierre", S)) == [], "No name is unknown here."
assert list(unknown_names("He saw War there", S)) == ["War"], "'War' is not in the source: it is only a part of 'Warsaw'. Compare full words."
assert safe_answer("She worked in Paris.", S) == "She worked in Paris." and safe_answer("She worked in Rome.", S) == "I do not know.", "safe_answer returns the answer, or exactly: I do not know."
```
### hints
- `" ".join(text.lower().split())` removes the capitals and the extra spaces.
- Cut the answer into sentences with `re.split(r"[.!?]+\s*", answer)`, and into words with `re.findall(r"\w+", sentence)`. Skip the first word.
- Make a set with the words of the source: `set(re.findall(r"\w+", source.lower()))`.
### quiz
? Why does a model invent an answer?
+ it writes the most probable next token
- it wants to lie
- its memory is full
@ Why it happens
> "Probable" and "true" are not the same thing.
? What helps against hallucination?
+ give the facts, and allow "I do not know"
- ask the question in capital letters
- use a higher temperature
@ What you can do
> And check the result with code when you can.
? You force the model to write valid JSON. What can still be wrong?
+ the content
- the brackets
- nothing
@ Constrained is not true
> The shape is always right, but a value can be false.
### summary
The model writes the most probable text, and not the true one. So an answer can look right and be false.
#### What to remember
- Give the facts in the prompt, and allow "I do not know".
- Check the answer with code when you can.
- A right form, like valid JSON, does not prove that the content is true.
