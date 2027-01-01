# dslr :: Evaluating a model

## Train, validation and test split
### level
very important
### overview
A student who has seen the exam questions before gets 20/20. This proves nothing. A model is the same: you must test it on data that it has **never seen**.

So you cut your data into parts **before** the training.
### course
#### The three parts
| Part | Size | Used for |
|---|---|---|
| Train | 60 to 80% | learn the thetas |
| Validation | 10 to 20% | choose: which features, which learning rate |
| Test | 10 to 20% | the final grade, only once |

Why two parts for testing? If you try 50 versions and keep the best on the validation, you chose it a little by luck. The test part has not been used for any choice, so it tells the truth.
#### Shuffle, then cut
**Example: 80% to train, 20% to test**
```python
import numpy as np

rng = np.random.default_rng(0)
n = 10
order = rng.permutation(n)
cut = int(n * 0.8)
print("train:", order[:cut])
print("test: ", order[cut:])
```
```output
train: [4 6 2 7 3 5 9 0]
test:  [8 1]
```
**Explanation:**
- `permutation` mixes the 10 positions.
- `cut` is 10 × 0.8 = 8. So 8 students go to the training and 2 to the test.
If the file is sorted by house and you do not shuffle, the test part could contain only one house.
#### The seed
`default_rng(0)` always gives the same "random" order. The number 0 is the **seed**. With a fixed seed you can run your program again and get the same result. This is important to compare two versions.
#### In dslr
The subject gives you a file for the training, and another one for the final prediction, without the houses. You cannot measure your quality on that one. So cut the **training** file to test yourself.
### solved
You have 100 patients and 10 of them are sick. You take 20 for the test at random. What can go wrong?
```begin
import numpy as np

rng = np.random.default_rng(0)
y = np.array([1] * 10 + [0] * 90)          # 1 is a sick patient

# write your code here
```
### plan
1. **On average** there will be 2 sick people in the test.
2. **By bad luck** there can be 0. Then I cannot know if the model finds sick people.
3. **Solution:** cut each group separately. 20% of the sick and 20% of the healthy. This is called a **stratified** split.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start, so the result is always the same
rng = np.random.default_rng(0)
# 10 sick patients (1) and 90 healthy ones (0)
y = np.array([1] * 10 + [0] * 90)

# the positions of the test patients
test = []
# do the same for each group
for label in (0, 1):
    # mix the positions of this group
    positions = rng.permutation(np.where(y == label)[0])
    # take one fifth of them for the test
    test.extend(positions[:len(positions) // 5])
# 20 patients, and exactly 2 are sick
print("in the test:", len(test), "| sick:", y[test].sum())
```
```output
in the test: 20 | sick: 2
```
### practice
Write `split(X, y, test_part, seed)`. It returns `(X_train, X_test, y_train, y_test)`.

- shuffle with the seed: the same seed gives the same split
- X and y must stay together
- the test size is `int(n * test_part)`
```starter
import numpy as np

def split(X, y, test_part=0.2, seed=0):
    pass


X = np.arange(20).reshape(10, 2)
y = np.arange(10)
print(split(X, y))
```
```tests
import numpy as np
assert "sklearn" not in code, "Write it yourself, without sklearn."
A = np.arange(200).reshape(100, 2); b = np.arange(100)
r = split(A, b, .2, 0)
assert r is not None and len(r) == 4, "Return four arrays: X_train, X_test, y_train, y_test."
a1, a2, b1, b2 = map(np.asarray, r)
assert (len(a1), len(a2), len(b1), len(b2)) == (80, 20, 80, 20), f"The sizes should be 80, 20, 80, 20, but they are {(len(a1), len(a2), len(b1), len(b2))}. Check the order too."
assert np.array_equal(a1[:, 0], b1 * 2) and np.array_equal(a2[:, 0], b2 * 2), "A student and their label were separated. Use the same order for X and y."
assert sorted([*b1, *b2]) == list(range(100)), "Every student must be in exactly one part."
assert b2.tolist() != list(range(80, 100)) and b2.tolist() != list(range(20)), "Shuffle before you cut."
assert np.array_equal(split(A, b, .2, 0)[3], b2), "The same seed must give the same split."
assert not np.array_equal(split(A, b, .2, 1)[3], b2), "Another seed must give another split."
```
### hints
- `order = np.random.default_rng(seed).permutation(len(X))`.
- Cut `order` into two parts, then use `X[part]` and `y[part]`.
### quiz
? What is the validation part for?
+ to choose the features and the learning rate
- to learn the thetas
- to give the final grade
@ The three parts
> The test part is for the final grade, only once.
? The file is sorted by house, and you cut without shuffling. What can happen?
+ the test part has only one house
- the training becomes slower
- nothing
@ Shuffle, then cut
> Shuffle, and then cut.
? What does a fixed seed give you?
+ the same "random" order each time
- a better accuracy
- a different order each time
@ The seed
> So you can compare two versions fairly.
### summary
Test a model only on data that it has never seen. So cut the data before the training.
#### What to remember
- **Train:** to learn. **Validation:** to choose the settings. **Test:** the final grade, one time.
- Shuffle before you cut.
- A fixed seed gives the same split each time, so you can compare two versions.

## Data leakage
### level
very important
### overview
**Data leakage** happens when information from the test data, or from the future, enters the training. The model looks excellent on your computer, and fails in real life.

It is one of the most common mistakes, even for professionals. No error message warns you.
### course
#### Three ways to make this mistake
1. **Prepare before you split.** You compute the mean and std with all the data, so the test data has already influenced the training.
2. **The answer is hidden in a feature.** For example a column "medicine for the disease" when you want to guess the disease.
3. **The same person in both parts.** If a row appears twice, one copy can be in the train and the other in the test.
#### The right order
```text
1. split
2. learn the preparation on the TRAIN part (mean, std, values for the holes)
3. use it on the train part and on the test part
4. train on the train part
5. measure on the test part
```
#### See it with pure noise
Here the labels are random, so nobody can do better than about 50%. But if we choose the "best" features with all the data, the result looks good:

**Example: a good score that is false**
```python
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(60, 2000))
y = rng.integers(0, 2, 60)

def accuracy(choose_on):
    link = np.abs(X[choose_on][y[choose_on] == 1].mean(0) - X[choose_on][y[choose_on] == 0].mean(0))
    best = np.argsort(link)[-20:]
    A = X[:40][:, best]
    c1, c0 = A[y[:40] == 1].mean(0), A[y[:40] == 0].mean(0)
    T = X[40:][:, best]
    guess = ((T - c1) ** 2).sum(1) < ((T - c0) ** 2).sum(1)
    return (guess == y[40:]).mean()

print("features chosen with ALL the data:", accuracy(np.arange(60)))
print("features chosen with the train part:", accuracy(np.arange(40)))
```
```output
features chosen with ALL the data: 0.95
features chosen with the train part: 0.55
```
**Explanation:**
- The labels are random: the true score can only be about 0.5.
- In the first line, the 20 features were chosen with all the students, also the ones of the test. The score is 0.95, and it is false.
- In the second line, they were chosen with the training part only. We see 0.55: the truth.
- `np.argsort(link)[-20:]` gives the positions of the 20 biggest values.
The first number is a lie. The test students helped to choose the features.
#### A good reflex
If your result is too beautiful, for example 100% on the first try, do not celebrate. Look for a leak.
### solved
A hospital model guesses if a patient has cancer, with 99.9% accuracy. One of the features is the name of the hospital department. Where is the leak?
```begin
# When do you know each column: "before" or "after" the diagnosis?
features = {"age": "", "blood test": "", "department": ""}

# write your code here
```
### plan
1. **Ask for each feature: when do we know it?**
2. **The department** is known after the diagnosis: patients with cancer go to the cancer department.
3. **So the feature contains the answer.** For a new patient, before the diagnosis, it does not exist.
4. **Remove it,** and expect a lower but honest result.
### solution
```python
# when do we know each column?
features = {"age": "before", "blood test": "before", "department": "after"}
# keep only what we know before the answer
print([name for name, when in features.items() if when == "before"])
```
```output
['age', 'blood test']
```
### practice
This code has a leak. Correct `prepare(train, test)`. It receives two NumPy tables with `np.nan` in the holes, and returns both tables filled and standardized.

Learn the medians, means and stds on the **train** part only. Fill the holes first, then compute the mean and the std on the filled train part.
```starter
import numpy as np

def prepare(train, test):
    everything = np.vstack([train, test])
    middle = np.nanmedian(everything, axis=0)
    train = np.where(np.isnan(train), middle, train)
    test = np.where(np.isnan(test), middle, test)
    everything = np.vstack([train, test])
    mean, std = everything.mean(axis=0), everything.std(axis=0)
    return (train - mean) / std, (test - mean) / std


train = np.array([[1.0], [2.0], [np.nan], [3.0]])
test = np.array([[100.0], [np.nan]])
print(prepare(train, test))
```
```tests
import numpy as np
A = np.array([[1.0], [2.0], [np.nan], [3.0]]); s = np.sqrt(.5)
r1 = prepare(A, np.array([[100.0], [np.nan]])); r2 = prepare(A, np.array([[-7.0]]))
assert r1 is not None and len(r1) == 2, "Return both tables."
assert np.allclose(r1[0], r2[0]), "The prepared train part changes when the test part changes. So there is still a leak."
assert np.allclose(r1[0], [[-1 / s], [0], [0], [1 / s]]), f"The prepared train part is not right: {r1[0].ravel()}."
assert np.allclose(r1[1], [[98 / s], [0]]), f"Prepare the test part with the median, mean and std of the train part. You have {r1[1].ravel()}."
```
### hints
- `everything` is the problem. It should not exist.
- The median, the mean and the std come only from `train`.
### quiz
? When do you compute the mean and the std?
+ after the split, on the train part
- before the split, on all the data
- after the split, on the test part
@ The right order
> Else the test data has already influenced the training.
? You predict a disease, and one column is "medicine for this disease". What is the problem?
+ the answer is hidden in a feature
- the column has too many texts
- there is no problem
@ Three ways to make this mistake
> In real life, you do not know this column before the answer.
? You get 100% on the first try. What do you do?
+ look for a leak
- stop, the model is ready
- train longer
@ A good reflex
> A result that is too beautiful is often false.
### summary
A leak is information that the model will not have in real life. The score looks excellent, and the model fails later.
#### What to remember
- Split first. Then calculate the mean, the std and the medians on the train part only.
- Remove each feature that contains the answer, or that you know only after it.
- A result that is too good is a reason to look for a leak.

## Accuracy
### level
important
### overview
**Accuracy** is the part of the answers that are right. 98 right answers of 100 = 0.98.

It is the number that `dslr` uses to judge you. It is simple, but it can also hide a very bad model.
### course
#### One line of code
**Example 1: count the right answers**
```python
import numpy as np

real = np.array(["G", "R", "S", "R", "H"])
guess = np.array(["G", "R", "S", "G", "H"])
print(real == guess)
print("accuracy:", (real == guess).mean())
```
```output
[ True  True  True False  True]
accuracy: 0.8
```
**Explanation:**
- `real == guess` compares position by position. Only the fourth one is wrong.
- The mean counts True as 1: 4 / 5 = 0.8.
#### When it lies
100 patients, 5 are sick. This "model" always says healthy:

**Example 2: a good accuracy that means nothing**
```python
import numpy as np

real = np.array([1] * 5 + [0] * 95)
guess = np.zeros(100, dtype=int)
print("accuracy:", (real == guess).mean())
print("sick people found:", ((real == 1) & (guess == 1)).sum())
```
```output
accuracy: 0.95
sick people found: 0
```
**Explanation:**
- `np.zeros(100)` says healthy for the 100 patients. It is right for 95 of them: 0.95.
- We count the patients who are sick **and** found: 0.
95% accuracy, and it finds nobody. When one category is very common, accuracy is not enough. The next lessons give better tools.
#### Always compare with the lazy model
The lazy model always answers the most common category. If it has 95%, your 96% is not impressive. In your project the four houses have similar sizes, so the lazy model has only about 30%.
#### Do not trust a small test
With 10 test students, one mistake changes the accuracy by 10%. With 1000 students, by 0.1%.
### solved
You need 98% accuracy on 400 students. How many mistakes can you make?
```begin
n = 400

# write your code here
```
### plan
1. **Right answers needed:** 400 × 0.98 = 392.
2. **Mistakes allowed:** 400 − 392 = 8.
3. **So it is strict:** the ninth mistake is one too many. Look at each wrong student, one by one.
### solution
```python
# the number of students
n = 400
# try 8 and 9 mistakes
for mistakes in (8, 9):
    # the part of right answers
    accuracy = (n - mistakes) / n
    # is it at least 98%?
    print(mistakes, "mistakes:", accuracy, accuracy >= 0.98)
```
```output
8 mistakes: 0.98 True
9 mistakes: 0.9775 False
```
### practice
Write two functions, with normal Python lists:

- `accuracy(real, guess)`: raise a `ValueError` if the lengths are different or if the lists are empty
- `baseline(real)`: the accuracy of the lazy model
```starter
def accuracy(real, guess):
    pass


def baseline(real):
    pass


real = ["G", "R", "R", "S"]
print(accuracy(real, ["G", "R", "S", "S"]), baseline(real))
```
```tests
assert "sklearn" not in code, "Write it yourself, without sklearn."
r = accuracy(["G", "R", "R", "S"], ["G", "R", "S", "S"])
assert r is not None, "accuracy returns nothing yet."
assert r == .75, f"3 of 4 are right, so 0.75. You returned {r}."
for a, b in ((["G"], ["G", "R"]), ([], [])):
    try: accuracy(a, b)
    except ValueError: pass
    except ZeroDivisionError: raise AssertionError("For empty lists, raise a ValueError, not a ZeroDivisionError.")
    else: raise AssertionError("Different lengths or empty lists must raise a ValueError.")
assert baseline(["G", "R", "R", "S"]) == .5, "The most common house is R, 2 times of 4. So the lazy model has 0.5."
assert baseline(["a"]) == 1, "With one category, the lazy model is always right."
```
### hints
- `zip(real, guess)` stops at the shorter list without a warning. So test the lengths first.
- For `baseline`: count each category, and take the biggest count.
### quiz
? 5 patients of 100 are sick, and the model always says healthy. What is its accuracy?
+ 95%, but it is useless
- 5%
- 50%
@ When it lies
> When one category is very common, accuracy hides the problem.
? What does the lazy model do?
+ it always answers the most common category
- it answers at random
- it never answers
@ Always compare with the lazy model
> Your model must be clearly better than this one.
? You test with 10 students. How much does one mistake change the accuracy?
+ 10%
- 1%
- 0.1%
@ Do not trust a small test
> Do not trust a small test.
### summary
Accuracy = right answers / all answers. It is simple, but it can hide a bad model.
#### What to remember
- When one category is very common, a model that always says it has a high accuracy and is useless.
- Always compare with this lazy model.
- A small test part gives a number that you cannot trust.

## Confusion matrix
### level
important
### overview
Accuracy says **how many** mistakes. The **confusion matrix** says **which** ones: how many Ravenclaw were called Gryffindor, for example.

It is a table. The rows are the real categories, and the columns are the guesses. The right answers are on the diagonal.
### course
#### Read one
**Example: who is called what?**
```python
import pandas as pd

real = ["G", "G", "G", "R", "R", "S", "S", "S"]
guess = ["G", "G", "R", "R", "R", "S", "S", "G"]
print(pd.crosstab(pd.Series(real, name="real"), pd.Series(guess, name="guess")))
```
```output
guess  G  R  S
real
G      2  1  0
R      0  2  0
S      1  0  2
```
**Explanation:**
- Each row is the real house, and each column is the guess.
- The numbers from the top left to the bottom right are the right answers: 2, 2 and 2.
- All the other numbers are mistakes. Here there are two.
Read the row G: 2 are right, and 1 was called R. The column G shows everybody who was called G: 2 real ones, and 1 student from S.
#### With two categories, the cells have names
| | Guess: yes | Guess: no |
|---|---|---|
| **Real: yes** | true positive (TP) | false negative (FN) |
| **Real: no** | false positive (FP) | true negative (TN) |

The second word is what the model **said**. The first word tells if it was right. So a false positive means: the model said "yes", and it was false.
#### Which mistake is worse?
It depends on the problem. For a disease, a false negative is terrible: a sick person goes home. For spam, a false positive is worse: an important email is lost.
#### How to use it in your project
Look for the biggest number outside of the diagonal. It tells you which two houses your model mixes. Then look in the pair plot for a course that separates these two.
### solved
real = [1, 1, 1, 0, 0, 0, 0], guess = [1, 0, 1, 0, 1, 0, 0]. Find TP, FN, FP and TN.
```begin
from collections import Counter

real = [1, 1, 1, 0, 0, 0, 0]
guess = [1, 0, 1, 0, 1, 0, 0]

# write your code here
```
### plan
1. **Look at each pair** (real, guess).
2. **(1, 1)** appears 2 times: TP = 2. **(1, 0)** 1 time: FN = 1.
3. **(0, 1)** 1 time: FP = 1. **(0, 0)** 3 times: TN = 3.
4. **Check:** 2 + 1 + 1 + 3 = 7, the number of cases.
### solution
```python
# the tools that we need
from collections import Counter

# the real answers
real = [1, 1, 1, 0, 0, 0, 0]
# the answers of the model
guess = [1, 0, 1, 0, 1, 0, 0]
# count each pair (real, guess)
pairs = Counter(zip(real, guess))
# read the four counters
print("TP", pairs[1, 1], "FN", pairs[1, 0], "FP", pairs[0, 1], "TN", pairs[0, 0])
```
```output
TP 2 FN 1 FP 1 TN 3
```
### practice
Write two functions:

- `confusion(real, guess, labels)`: the matrix as a list of lists. Rows are the real labels, columns are the guesses, both in the order of `labels`.
- `worst_mix(matrix, labels)`: the pair `(real, guess)` of the most common mistake. If there is no mistake, return `None`.
```starter
def confusion(real, guess, labels):
    pass


def worst_mix(matrix, labels):
    pass


m = confusion(["G", "G", "R", "S", "S"], ["G", "R", "R", "G", "G"], ["G", "R", "S"])
print(m)
if m:
    print(worst_mix(m, ["G", "R", "S"]))
```
```tests
L = ["G", "R", "S"]
m = confusion(["G", "G", "R", "S", "S"], ["G", "R", "R", "G", "G"], L)
assert m is not None, "confusion returns nothing yet."
m = [list(map(int, r)) for r in m]
assert m != [[1, 0, 2], [1, 1, 0], [0, 0, 0]], "Rows and columns are exchanged. The rows are the real labels."
assert m == [[1, 1, 0], [0, 1, 0], [2, 0, 0]], f"You returned {m}. It should be [[1, 1, 0], [0, 1, 0], [2, 0, 0]]."
assert tuple(worst_mix(m, L)) == ("S", "G"), "The most common mistake is S called G, 2 times."
assert worst_mix([[5, 0], [0, 9]], ["a", "b"]) is None, "With no mistake, return None. Do not count the diagonal."
```
### hints
- Start with a table of zeros: `[[0] * n for _ in range(n)]`. Do not write `[[0] * n] * n`, because all the rows would be the same list.
- `labels.index(x)` gives the position of a label.
### quiz
? Where are the right answers?
+ on the diagonal
- in the first row
- outside of the diagonal
@ Read one
> There, the real category and the guess are the same.
? What is a false positive?
+ the model said yes, and it was wrong
- the model said no, and it was wrong
- the model said yes, and it was right
@ With two categories, the cells have names
> The second word is what the model said.
? How does the matrix help you to improve `dslr`?
+ it shows which two houses are mixed
- it gives the best learning rate
- it removes the holes
@ How to use it in your project
> Then look for a course that separates these two.
### summary
The confusion matrix shows which categories the model mixes. The rows are the real ones, and the columns are the guesses.
#### What to remember
- The right answers are on the diagonal.
- False positive: the model said yes, and it was wrong. False negative: it said no, and it was wrong.
- Find the two categories that are mixed most, then look for a feature that separates them.

## Precision and recall
### level
very important
### overview
Two questions about the "yes" answers of a model:

- **Precision:** when the model says yes, how often is it right?
- **Recall:** of all the real yes, how many did the model find?

They tell you much more than accuracy, above all when one category is rare.
### course
#### Why is accuracy not enough?
1000 people take a test, and 10 of them are sick. A lazy model says "not sick" to everybody:

**Example 1: the lazy model**
```python
people, sick = 1000, 10
right = people - sick
print("accuracy:", right / people)
print("sick people that it found:", 0, "of", sick)
```
```output
accuracy: 0.99
sick people that it found: 0 of 10
```
**Explanation:**
- It says "not sick" to everybody, so it is right for the 990 healthy people: 990 / 1000 = 0.99.
- But it finds 0 of the 10 sick people.
The accuracy is 99%, and the model is useless. It never finds what you look for. Precision and recall look only at the "yes", so they show the problem immediately.
#### The formulas
```text
precision = TP / (TP + FP)      of all the "yes" that the model said
recall    = TP / (TP + FN)      of all the real "yes"
```
**Example 2: calculate the two numbers**
```python
TP, FP, FN = 8, 2, 12
print("precision:", TP / (TP + FP))
print("recall:   ", TP / (TP + FN))
```
```output
precision: 0.8
recall:    0.4
```
**Explanation:**
- Precision: 8 / (8 + 2) = 0.8. When the model says yes, it is right 8 times of 10.
- Recall: 8 / (8 + 12) = 0.4. It finds 8 of the 20 real cases.
This model is careful. When it says yes, you can trust it (80%). But it misses more than half of the cases (40%).
#### A fishing net
A net with big holes catches only big fish: everything in it is good (high precision), but many fish escape (low recall). A very fine net catches all the fish (high recall), and also shoes and bottles (low precision).
#### You can exchange one for the other
Move the limit of the probability:

**Example 3: move the limit**
```python
import numpy as np

real = np.array([1, 1, 1, 1, 0, 0, 0, 0])
p = np.array([0.95, 0.8, 0.6, 0.3, 0.7, 0.4, 0.2, 0.1])
for limit in (0.25, 0.5, 0.75):
    yes = p >= limit
    tp = (yes & (real == 1)).sum()
    print(f"limit {limit}: precision {tp / yes.sum():.2f}, recall {tp / 4:.2f}")
```
```output
limit 0.25: precision 0.67, recall 1.00
limit 0.5: precision 0.75, recall 0.75
limit 0.75: precision 1.00, recall 0.50
```
**Explanation:**
- With 0.25, the model says yes 6 times. It finds the 4 real cases, but 2 answers are wrong: 4 / 6 = 0.67.
- With 0.75, it says yes only 2 times. The two are right, but it misses 2 cases: 2 / 4 = 0.5.
A higher limit gives more precision and less recall.
#### With four houses
Compute both for each house. "Yes" means "it is this house", and "no" means one of the three others.
#### Which one do you need?
Ask one question: **which mistake costs more?**

| Project | The worst mistake | Look at |
|---|---|---|
| find a disease | to miss a sick person | recall |
| block spam | to hide an important mail | precision |
| search documents for a RAG | to miss the page with the answer | recall first |
| an agent that deletes files | to delete a good file | precision |
| both mistakes are bad | | F1, the next lesson |

Never show only one of the two. It is easy to have 100% recall: say "yes" to everything. So a good recall means nothing if you do not see the precision next to it.
### solved
A spam filter receives 100 emails. 20 are spam. It puts 15 in the spam folder, and 12 of these are really spam. Find the precision and the recall.
```begin
spam, called_spam, both = 20, 15, 12

# write your code here
```
### plan
1. **TP = 12:** spam, and called spam.
2. **FP = 15 − 12 = 3:** good emails in the spam folder.
3. **FN = 20 − 12 = 8:** spam that was not found.
4. **Precision** = 12 / 15 = 0.8. **Recall** = 12 / 20 = 0.6.
### solution
```python
# the three numbers of the text
spam, called_spam, both = 20, 15, 12
# the right ones among the emails that the filter called spam
print("precision", both / called_spam)
# the right ones among the real spam emails
print("recall   ", both / spam)
```
```output
precision 0.8
recall    0.6
```
### practice
Write `precision_recall(real, guess, label)`. `label` is the category that counts as "yes". Return `(precision, recall)`.

If the model never says yes, the precision is 0. If the label never appears in `real`, the recall is 0.
```starter
def precision_recall(real, guess, label):
    pass


real = ["G", "G", "G", "R", "S"]
guess = ["G", "R", "G", "G", "S"]
print(precision_recall(real, guess, "G"))
```
```tests
assert "sklearn" not in code, "Write it yourself, without sklearn."
a, b = ["G", "G", "G", "G", "R", "S"], ["G", "R", "G", "R", "G", "S"]
r = precision_recall(a, b, "G")
assert r is not None, "precision_recall returns nothing yet."
assert abs(r[0] - 2 / 3) < 1e-9, f"The model said G 3 times and was right 2 times, so the precision is 0.667. You returned {r[0]}. Is the precision first?"
assert abs(r[1] - .5) < 1e-9, f"There are 4 real G and 2 were found, so the recall is 0.5. You returned {r[1]}."
assert tuple(precision_recall(a, b, "R")) == (0, 0), "R was never guessed correctly."
assert tuple(precision_recall(a, b, "H")) == (0, 0), "A label that never appears must give (0, 0), not an error."
assert tuple(precision_recall(a, b, "S")) == (1, 1), "S is perfect here."
```
### hints
- Count three things with `zip(real, guess)`: TP, all the guesses equal to the label, all the real ones equal to the label.
- `x / y if y else 0` protects the division.
### quiz
? What does the recall say?
+ how many of the real yes were found
- how often a "yes" is right
- how many answers are right
@ The formulas
> The precision looks at the "yes" of the model. The recall looks at the real yes.
? TP = 8, FP = 2, FN = 12. What is the precision?
+ 0.8
- 0.4
- 0.6
@ The formulas
> 8 / (8 + 2) = 0.8. The recall is 8 / 20 = 0.4.
? You use a higher limit for "yes". What happens in general?
+ more precision, less recall
- less precision, more recall
- both go up
@ You can exchange one for the other
> The model says yes only when it is very sure.
### summary
They look at the "yes" answers in two ways: can I trust a yes, and did I find all the real yes?
#### What to remember
- Precision = TP / (TP + FP): when it says yes, how often is it right?
- Recall = TP / (TP + FN): how many of the real yes did it find?
- A higher limit usually gives more precision and less recall.

## F1 score
### level
important
### overview
The **F1 score** joins precision and recall into one number. It is high only when **both** are high.

It is useful to compare two models when accuracy lies.
### course
#### The formula
```text
F1 = 2 × precision × recall / (precision + recall)
```
#### Why not a normal average?
Take a model that always says yes: the recall is 1, and the precision can be 0.01.

**Example: F1 is hard to trick**
```python
precision, recall = 0.01, 1.0
print("average:", (precision + recall) / 2)
print("F1:     ", round(2 * precision * recall / (precision + recall), 3))
```
```output
average: 0.505
F1:      0.02
```
**Explanation:**
- The normal average is (0.01 + 1) / 2 = 0.505. It looks acceptable.
- F1 is 2 × 0.01 × 1 / 1.01 = 0.02. One bad number is enough to make F1 bad.
The average says 0.5, "not too bad". F1 says 0.02, which is the truth. This kind of average is called the **harmonic mean**, and it stays near the smaller number.
#### For many categories
Compute F1 for each house, then take the average. This is the **macro F1**. Each house has the same importance, even a small one.
#### Which number should I look at?
| Situation | Look at |
|---|---|
| Categories with similar sizes | accuracy |
| One rare category | precision, recall and F1 |
| Missing a case is terrible | recall |
| A false alarm is terrible | precision |
### solved
Model A: precision 0.9 and recall 0.5. Model B: precision 0.7 and recall 0.7. Which one has the better F1?
```begin
def f1(p, r):
    pass          # write your code here, in place of pass


# try it
print("A", round(f1(0.9, 0.5), 3))
print("B", round(f1(0.7, 0.7), 3))
```
### plan
1. **A:** 2 × 0.9 × 0.5 / 1.4 = 0.643.
2. **B:** 2 × 0.7 × 0.7 / 1.4 = 0.7.
3. **B wins,** although both have the same normal average, 0.7. F1 likes balance.
### solution
```python
# p is the precision, r is the recall
def f1(p, r):
    # the formula of F1: a low value pulls it down
    return 2 * p * r / (p + r)

# model A
print("A", round(f1(0.9, 0.5), 3))
# model B
print("B", round(f1(0.7, 0.7), 3))
```
```output
A 0.643
B 0.7
```
### practice
Write two functions:

- `f1(real, guess, label)`: the F1 for one label. If it cannot be computed, return 0.
- `macro_f1(real, guess)`: the average of the F1 of all the labels that appear in `real`
```starter
def f1(real, guess, label):
    pass


def macro_f1(real, guess):
    pass


real = ["G", "G", "G", "R", "S"]
guess = ["G", "R", "G", "G", "S"]
print(f1(real, guess, "G"), macro_f1(real, guess))
```
```tests
assert "sklearn" not in code, "Write it yourself, without sklearn."
a, b = ["G", "G", "G", "G", "R", "S"], ["G", "R", "G", "R", "G", "S"]
r = f1(a, b, "G")
assert r is not None, "f1 returns nothing yet."
assert abs(r - 4 / 7) < 1e-9, f"With a precision of 2/3 and a recall of 1/2, F1 is about 0.571. You returned {r}."
assert f1(a, b, "R") == 0, "R was never found, so F1 is 0. Be careful with the division by 0."
m = macro_f1(a, b)
assert m is not None and abs(m - (4 / 7 + 0 + 1) / 3) < 1e-9, f"Take the average for G, R and S: about 0.524. You returned {m}."
assert macro_f1(["x", "y"], ["x", "y"]) == 1, "A perfect model has 1."
```
### hints
- There is a shorter formula: `2 × TP / (number of guesses + number of real)`. It gives the same result.
- `set(real)` gives each label once.
### quiz
? The precision is 0.01 and the recall is 1. What is F1?
+ about 0.02
- about 0.5
- 1
@ Why not a normal average?
> F1 stays near the smaller number.
? How do you compute the macro F1?
+ F1 for each house, then the average
- F1 of the biggest house
- the sum of all the F1
@ For many categories
> Each house has the same importance, even a small one.
? Missing a case is terrible. Which number do you look at first?
+ recall
- precision
- accuracy
@ Which number should I look at?
> If a false alarm is terrible, look at the precision.
### summary
F1 puts precision and recall together in one number. It is high only when the two are high.
#### What to remember
- F1 = 2 × precision × recall / (precision + recall).
- It stays near the smaller of the two.
- Macro F1: calculate F1 for each category, then take the average. Each category counts the same.

## Overfitting and underfitting
### level
very important
### overview
- **Overfitting:** the model learns the training data by heart, with its noise. Excellent on the train part, bad on new data.
- **Underfitting:** the model is too simple. Bad everywhere.

You want the middle: a model that understands the rule and forgets the noise.
### course
#### Why is this so important?
Think of two students before an exam. The first one learns the answers of the old exams by heart. This student gets 20/20 on the old exams, and 6/20 on the new one. The second one understands the method. This one gets 16/20 on both.

You want the second student. A model is useful only for data that it has **never seen**: you already know the answers of the training data. So a perfect score on the training data is not good news. It is a reason to check.
#### See the three cases
**Example: too simple, good, too complex**
```python
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(3)
x = np.sort(rng.uniform(-1, 1, 14))
y = np.sin(3 * x) + rng.normal(0, 0.2, 14)
line = np.linspace(x.min(), x.max(), 200)

fig, axes = plt.subplots(1, 3, figsize=(12, 3.5))
for ax, degree in zip(axes, (1, 3, 12)):
    ax.scatter(x, y, s=15)
    ax.plot(line, np.polyval(np.polyfit(x, y, degree), line), color="red")
    ax.set_ylim(-2, 2)
    ax.set_title(f"degree {degree}")
plt.show()
```
```output
picture: overfitting-and-underfitting-1.png | too simple, good, too complex
```
**Explanation:**
- `degree` is the number of curves that the line may take.
- `polyfit` finds the curve, and `polyval` calculates its height at each place.
- `set_ylim(-2, 2)` uses the same height for the three charts, so you can compare them.
Degree 1 is too simple. Degree 3 follows the shape. Degree 12 passes through almost all the points, and does crazy things between them.
#### How to know which one you have
Compare the error on the train part and on the validation part.

| Train | Validation | Diagnosis |
|---|---|---|
| bad | bad | underfitting |
| good | bad | overfitting |
| good | good | keep it |
#### What to do
- **Underfitting:** add better features, use a stronger model, or train longer.
- **Overfitting:** get more data, remove features, stop earlier, or use regularization, which is the next lesson.
#### Read the numbers
| Train | Validation | What it means | What to do first |
|---|---|---|---|
| 60% | 58% | underfitting: it did not even learn the training data | a stronger model, better features |
| 99% | 70% | overfitting: a big space between the two | more data, or a simpler model |
| 88% | 86% | good: the two are high and near each other | keep it |
#### When do you check it?
After **every** training, in every project. The first thing to look at is the space between the two scores.

It comes most often when you have few examples and a big model. This is why networks for images need so many photos, and why the next steps give you so many tools against it: early stopping, dropout, data augmentation.
### solved
Three models have these accuracies (train, validation). A: 0.62, 0.61. B: 0.99, 0.72. C: 0.93, 0.92. Give a diagnosis for each one.
```begin
models = {"A": (0.62, 0.61), "B": (0.99, 0.72), "C": (0.93, 0.92)}

# write your code here
```
### plan
1. **First look at the train result.** Is it bad? Then it is underfitting: A.
2. **Then look at the gap.** B loses 27 points on new data: overfitting.
3. **C** is good in both, with a gap of 1 point. Keep it.
4. **Note:** B has the best train result, and it is not the best model.
### solution
```python
# training accuracy, validation accuracy
models = {"A": (0.62, 0.61), "B": (0.99, 0.72), "C": (0.93, 0.92)}
# take each model
for name, (train, val) in models.items():
    # a big gap means overfitting
    print(name, "gap", round(train - val, 2))
# the validation accuracy decides, not the training
print("best on new data:", max(models, key=lambda m: models[m][1]))
```
```output
A gap 0.01
B gap 0.27
C gap 0.01
best on new data: C
```
### practice
Find the best degree for a curve. `best_degree(x, y, x_val, y_val, degrees)`:

- for each degree, train on `x, y` with `np.polyfit`
- compute the mean squared error on the **validation** data
- return the degree with the smallest one
```starter
import numpy as np

def best_degree(x, y, x_val, y_val, degrees):
    pass


rng = np.random.default_rng(3)
x, x_val = rng.uniform(-1, 1, 14), rng.uniform(-1, 1, 40)
y = np.sin(3 * x) + rng.normal(0, 0.2, 14)
y_val = np.sin(3 * x_val) + rng.normal(0, 0.2, 40)
print(best_degree(x, y, x_val, y_val, range(1, 13)))
```
```tests
import numpy as np
def mk(seed, f):
    r = np.random.default_rng(seed); a, b = r.uniform(-1, 1, 15), r.uniform(-1, 1, 60)
    return a, f(a) + r.normal(0, .15, 15), b, f(b) + r.normal(0, .15, 60)
for seed, f in ((1, lambda v: 2 * v), (2, lambda v: 3 * v ** 2), (3, lambda v: np.sin(3 * v))):
    a, b, c, d = mk(seed, f)
    e = {k: ((np.polyval(np.polyfit(a, b, k), c) - d) ** 2).mean() for k in range(1, 12)}
    t = {k: ((np.polyval(np.polyfit(a, b, k), a) - b) ** 2).mean() for k in range(1, 12)}
    r = best_degree(a, b, c, d, range(1, 12))
    assert r is not None, "best_degree returns nothing yet."
    assert r != min(t, key=t.get), "You chose with the training error. The most complex model always wins there. Use the validation data."
    assert r == min(e, key=e.get), f"You returned {r}, but another degree has a smaller validation error."
```
### hints
- `c = np.polyfit(x, y, degree)` trains, and `np.polyval(c, x_val)` predicts.
- Remember the smallest error and its degree in the loop.
### quiz
? The error is small on the train part and big on the validation part. What is it?
+ overfitting
- underfitting
- a good model
@ How to know which one you have
> The model learned the noise by heart.
? The error is big on both parts. What is it?
+ underfitting
- overfitting
- a leak
@ How to know which one you have
> The model is too simple, or it did not train enough.
? What helps against overfitting?
+ more data, or fewer features
- a stronger model
- a longer training
@ What to do
> The two others help against underfitting.
### summary
Overfitting: the model learns the examples by heart. Underfitting: the model is too simple. You want the middle.
#### What to remember
- Good on train and bad on validation: overfitting. Try more data, fewer features or regularization.
- Bad on the two: underfitting. Try better features, a stronger model or more training.
- To know which one it is, always compare the two errors.

## Regularization (L1, L2)
### level
important
### overview
**Regularization** adds a price for big thetas. The model must now do two things: make few errors **and** keep its numbers small.

Small thetas give a calmer model, so there is less overfitting.
### course
#### The new cost
```text
L2:  cost = error + (lambda / 2m) × sum of theta²
L1:  cost = error + (lambda / m)  × sum of |theta|
```
`lambda` is a hyperparameter: it says how expensive big thetas are. With 0 there is no regularization. Too much, and the model learns nothing.
#### The difference
- **L2** (Ridge) makes all the thetas smaller, but almost never exactly 0.
- **L1** (Lasso) pushes the useless ones to exactly 0. So it also selects the features.
#### The change in your code
For L2, the gradient gets one more part:
```text
gradient = X.T @ error / m  +  lambda / m × theta
```
Do **not** do this for theta0. It only moves the model up and down, so it should stay free.

**Example: keep theta small**
```python
import numpy as np

x = np.array([-2.0, -1.0, 1.0, 2.0])
y = np.array([0, 0, 1, 1])
X = np.column_stack([np.ones(4), x])

for lam in (0, 0.1, 1, 10):
    theta = np.zeros(2)
    for _ in range(5000):
        p = 1 / (1 + np.exp(-(X @ theta)))
        g = X.T @ (p - y) / 4
        g[1:] += lam / 4 * theta[1:]
        theta -= 0.3 * g
    print("lambda", lam, "theta1", round(theta[1], 3))
```
```output
lambda 0 theta1 6.63
lambda 0.1 theta1 2.277
lambda 1 theta1 1.007
lambda 10 theta1 0.241
```
**Explanation:**
- `lam` is the strength of the penalty. `g[1:]` changes only theta1, and not theta0.
- With 0, theta1 goes up to 6.63. With 10, it stays at 0.241.
- A bigger lambda gives smaller thetas, so a calmer model.
Without regularization, theta1 never stops growing here: the data is perfectly separated, so the model always wants to be more sure.
#### How to choose lambda
Try 0, 0.01, 0.1, 1, 10. Take the best on the **validation** part. Always standardize first, or the price is not fair between the columns.
### solved
theta = [5, 3, −4], m = 10 and lambda = 2. Compute what L2 adds to the cost and to the gradient.
```begin
import numpy as np

theta = np.array([5.0, 3.0, -4.0])
m, lam = 10, 2

# write your code here
```
### plan
1. **Skip theta0,** the 5.
2. **Sum of the squares:** 9 + 16 = 25.
3. **Cost:** 2 / 20 × 25 = 2.5.
4. **Gradient:** 2 / 10 × theta = [0, 0.6, −0.8]. The first one is 0, because theta0 is free.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the thetas, the first one is the start value
theta = np.array([5.0, 3.0, -4.0])
# number of examples, and lambda
m, lam = 10, 2
# theta[1:] jumps over the start value
print("cost +", lam / (2 * m) * (theta[1:] ** 2).sum())
# the formula for the gradient
extra = lam / m * theta
# the start value gets nothing
extra[0] = 0
# print what we add
print("gradient +", extra)
```
```output
cost + 2.5
gradient + [ 0.   0.6 -0.8]
```
### practice
Write `gradient(X, y, theta, lam)` for logistic regression with L2. `X` has the column of ones, and theta0 is not regularized.

Do not change the `theta` that you receive.
```starter
import numpy as np

def gradient(X, y, theta, lam):
    pass


X = np.array([[1, 2.0], [1, -1.0]])
y = np.array([1, 0])
print(gradient(X, y, np.array([0.5, 1.0]), 1))
```
```tests
import numpy as np
r = np.random.default_rng(0); A = np.column_stack([np.ones(6), r.normal(size=(6, 2))]); b = np.array([0, 1, 1, 0, 1, 0]); t = np.array([.5, -1, 2.0])
def cost(q, lam):
    p = 1 / (1 + np.exp(-(A @ q)))
    return -np.mean(b * np.log(p) + (1 - b) * np.log(1 - p)) + lam / 12 * (q[1:] ** 2).sum()
g = gradient(A, b, t, 0)
assert g is not None, "gradient returns nothing yet."
num = lambda lam: np.array([(cost(t + h, lam) - cost(t - h, lam)) / 2e-6 for h in np.eye(3) * 1e-6])
assert np.allclose(g, num(0), atol=1e-5), "With lam = 0, it must be the normal gradient of logistic regression."
g = gradient(A, b, t, 3)
assert abs(g[0] - num(3)[0]) < 1e-5, "theta0 must not be regularized."
assert np.allclose(g, num(3), atol=1e-5), f"With lam = 3 it should be {num(3).round(3)}, but it is {np.round(g, 3)}. Add lam / m × theta."
assert t.tolist() == [.5, -1, 2], "You changed theta. Work on a copy."
```
### hints
- First the normal gradient, in a variable `g`.
- Then `g[1:] += lam / len(y) * theta[1:]`.
### quiz
? What does regularization add to the cost?
+ a price for big thetas
- a price for each student
- more features
@ The new cost
> Small thetas give a calmer model.
? Which one can put useless thetas to exactly 0?
+ L1
- L2
- both, always
@ The difference
> So L1 also selects the features.
? Where do you choose lambda?
+ on the validation part
- on the test part
- on the train part
@ How to choose lambda
> Try 0, 0.01, 0.1, 1 and 10, and take the best.
### summary
Regularization makes big thetas expensive. So the model stays calm, and overfits less.
#### What to remember
- New cost = error + lambda × size of the thetas.
- **L2** makes all the thetas smaller. **L1** can put useless ones to exactly 0.
- Choose lambda on the validation part. Too big a lambda gives underfitting.

## Cross-validation
### level
important
### overview
With only one split, you can be lucky or unlucky. **Cross-validation** makes several splits and takes the average.

In **k-fold** cross-validation, you cut the data into k parts. Each part is the test once, while the others are the training.
### course
#### The k turns
**Example: five turns**
```python
import numpy as np

order = np.random.default_rng(0).permutation(10)
folds = np.array_split(order, 5)
for i in range(5):
    test = folds[i]
    train = np.concatenate([folds[j] for j in range(5) if j != i])
    print("turn", i, "test", test, "train", train)
```
```output
turn 0 test [4 6] train [2 7 3 5 9 0 8 1]
turn 1 test [2 7] train [4 6 3 5 9 0 8 1]
turn 2 test [3 5] train [4 6 2 7 9 0 8 1]
turn 3 test [9 0] train [4 6 2 7 3 5 8 1]
turn 4 test [8 1] train [4 6 2 7 3 5 9 0]
```
**Explanation:**
- `array_split(order, 5)` cuts the 10 students in 5 groups of 2.
- In turn 0, students 4 and 6 are the test, and the 8 others are the training.
- `np.concatenate` joins the 4 other groups in one array.
Every student is in the test exactly once. So every student is used, and none is ever judged by a model that has seen them.
#### Read the result
Give the mean **and** the std of the k results. `0.98 ± 0.01` is a solid model. `0.90 ± 0.12` depends on luck.
#### Rules
- Usually k = 5 or 10.
- Prepare the data **inside** each turn (mean, std, values for the holes), with the train part only. Otherwise it is a leak.
- You train k models, so it takes k times longer. After that, train the final model on all the data.
### solved
You have 150 students and k = 5. How big are the parts? How many models do you train to compare 4 values of lambda?
```begin
n, k, lambdas = 150, 5, 4

# write your code here
```
### plan
1. **One part:** 150 / 5 = 30 for the test, so 120 for the training.
2. **For one lambda:** 5 models.
3. **For 4 values:** 20 models. Then 1 more for the final one, with the best lambda and all the data.
### solution
```python
# students, parts, values to test
n, k, lambdas = 150, 5, 4
# one part is the test, the others are the training
print("test", n // k, "train", n - n // k)
# k models for each value, then one final model
print("models", k * lambdas, "+ 1 final")
```
```output
test 30 train 120
models 20 + 1 final
```
### practice
Write `cross_validate(X, y, k, train_and_score, seed)`.

- shuffle the positions with the seed, then cut them with `np.array_split`
- at each turn, call `train_and_score(X_train, y_train, X_test, y_test)`, which returns a score
- return `(mean, std)` of the k scores
```starter
import numpy as np

def cross_validate(X, y, k, train_and_score, seed=0):
    pass


def lazy(X_train, y_train, X_test, y_test):
    """Always answers the most common label of the training part."""
    labels, counts = np.unique(y_train, return_counts=True)
    return (y_test == labels[counts.argmax()]).mean()


X = np.arange(20).reshape(10, 2)
y = np.array([0, 0, 0, 0, 0, 0, 0, 1, 1, 1])
print(cross_validate(X, y, 5, lazy))
```
```tests
import numpy as np
A, b, seen, sizes = np.arange(23) * 10, np.arange(23), [], []
def spy(X1, y1, X2, y2):
    assert np.array_equal(X1, y1 * 10) and np.array_equal(X2, y2 * 10), "A student and their label were separated."
    assert not set(y1) & set(y2), "A student is in the train and in the test in the same turn."
    assert len(y1) + len(y2) == 23, "In each turn, all the other parts must be in the training."
    seen.extend(y2.tolist()); sizes.append(len(y2)); return len(sizes)
r = cross_validate(A, b, 4, spy, 0)
assert r is not None, "cross_validate returns nothing yet."
assert len(sizes) == 4, f"With k = 4 there are 4 turns, but there were {len(sizes)}."
assert sorted(seen) == list(range(23)), "Every student must be in the test exactly once."
assert seen != list(range(23)), "Shuffle the students first."
assert np.allclose(r, [2.5, np.std([1, 2, 3, 4])]), f"Return the mean and the std of the scores. You returned {r}."
```
### hints
- The loop of the course is almost the full answer.
- Collect the scores in a list, then `np.mean(scores), np.std(scores)`.
### quiz
? With 5 folds, how many times is one student in the test?
+ 1
- 5
- 4
@ The k turns
> Each fold is the test once, and in the training the other times.
? Which model is more solid?
+ 0.90 ± 0.01
- 0.90 ± 0.12
- they are the same
@ Read the result
> A big std means that the result depends on luck.
? Where do you compute the mean and the std for the scaling?
+ inside each turn, on its train part
- one time, on all the data
- on the test fold
@ Rules
> Otherwise it is a leak.
### summary
One split can be lucky. Make several splits, test on each one, and take the average.
#### What to remember
- k-fold: cut the data into k parts. Each part is the test one time.
- Look at the average **and** the std. A big std means that the result depends on luck.
- Calculate the scaling again in each turn, on its train part only.

## scikit-learn basics
### level
important
### overview
**scikit-learn** is the standard library for classic machine learning. Everything you wrote by hand is already there: scaling, splitting, logistic regression, scores.

In `dslr` you must write the algorithm yourself. But you can use scikit-learn **to check** your result, and you will use it in every real job.
### course
#### Always the same three words
| Method | What it does |
|---|---|
| `fit(X, y)` | learns from the data |
| `predict(X)` | gives answers |
| `transform(X)` | changes the data, for example a scaler |

The first run on this page takes longer, because the library is big.

**Example 1: a classifier in a few lines**
```python
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

df = pd.read_csv("students.csv").dropna()
X = df[["Potions", "Runes", "Flying"]]
y = df["House"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)
print("accuracy:", model.score(X_test, y_test))
print(model.predict(X_test[:3]))
```
```output
accuracy: 0.9787234042553191
['Ravenclaw' 'Hufflepuff' 'Gryffindor']
```
**Explanation:**
- `train_test_split` keeps 25% for the test. `stratify=y` keeps the same mix of houses in the two parts.
- `fit` trains the model, and `score` gives the accuracy: about 98%.
- `predict(X_test[:3])` gives the house of the first 3 students of the test.
It accepts the names of the houses directly, and it handles the four categories alone.
#### The pipeline: no more leaks
A **pipeline** connects the steps. When you call `fit`, each step learns on the train part only. When you call `predict`, it uses what it has learned.

**Example 2: all the steps in one object**
```python
import pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import cross_val_score, cross_val_predict
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("students.csv")
X, y = df[["Potions", "Runes", "Flying"]], df["House"]
model = make_pipeline(SimpleImputer(strategy="median"), StandardScaler(), LogisticRegression())
scores = cross_val_score(model, X, y, cv=5)
print(scores.round(3), "mean", scores.mean().round(3))
print(confusion_matrix(y, cross_val_predict(model, X, y, cv=5)))
```
```output
[1.    1.    0.925 1.    0.975] mean 0.98
[[49  0  1  0]
 [ 1 42  0  0]
 [ 0  0 54  1]
 [ 0  0  1 51]]
```
**Explanation:**
- `SimpleImputer` fills the holes with the median, `StandardScaler` scales, and then the model is trained.
- `cv=5` means 5 turns, so we get 5 scores. Their mean is 0.98.
- In the matrix, the numbers from the top left to the bottom right are the right answers. Only 4 students are wrong.
#### Use it to check your own code
If your logistic regression has 60% and scikit-learn has 98% with the same features, you have a bug. If both have 60%, the problem is in your features.
### solved
Compare useful features with useless ones, using scikit-learn.
```begin
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("students.csv").dropna()

def score(columns):
    pass          # write your code here, in place of pass


# try it
for columns in (["History"], ["Potions"], ["Potions", "Runes"], ["Potions", "Runes", "Flying"]):
    print(columns, score(columns))
```
### plan
1. **One function** that takes a list of columns and returns the score, so I can call it many times.
2. **Cross-validation,** because one split can be lucky.
3. **I expect** a very bad score for History alone, near the 25 to 30% of the lazy model.
### solution
```python
# Pandas, for the tables
import pandas as pd
# the tools that we need
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# read the file, and remove the rows with a hole
df = pd.read_csv("students.csv").dropna()

# give a score to a list of columns
def score(columns):
    # standardize, then classify
    model = make_pipeline(StandardScaler(), LogisticRegression())
    # 5 trainings on 5 different parts, then the mean accuracy
    return cross_val_score(model, df[columns], df["House"], cv=5).mean().round(3)

# four groups of columns to compare
for columns in (["History"], ["Potions"], ["Potions", "Runes"], ["Potions", "Runes", "Flying"]):
    # print the score of each group
    print(columns, score(columns))
```
```output
['History'] 0.301
['Potions'] 0.613
['Potions', 'Runes'] 0.989
['Potions', 'Runes', 'Flying'] 0.984
```
### practice
Write `build_model()`. It returns a pipeline that is **not trained yet**: fill the holes with the median, standardize, then a logistic regression.

Then compute `result`: the accuracy on the test part. Use `Potions`, `Runes` and `Flying`, and keep the students with holes. Split with `test_size=0.25`, `random_state=1` and `stratify=y`.
```starter
import pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

def build_model():
    pass


df = pd.read_csv("students.csv")
result = None
print(result)
```
```tests
import numpy as np, pandas as pd
from sklearn.model_selection import train_test_split as _s
m = build_model()
assert m is not None, "build_model returns nothing yet."
kinds = [type(s[1]).__name__ for s in getattr(m, "steps", [])]
assert kinds == ["SimpleImputer", "StandardScaler", "LogisticRegression"], f"The steps should be SimpleImputer, StandardScaler, LogisticRegression. You have {kinds}."
assert m.steps[0][1].strategy == "median", 'Fill the holes with the median: strategy="median".'
assert not hasattr(m.steps[-1][1], "coef_"), "build_model must return a model that is not trained yet."
t = pd.read_csv("students.csv"); a, b, c, d = _s(t[["Potions", "Runes", "Flying"]], t["House"], test_size=.25, random_state=1, stratify=t["House"])
want = m.fit(a, c).score(b, d)
assert result is not None, "Compute result."
assert abs(result - want) < .021, f"result should be about {want:.3f}, but it is {result}. Is it the test part? Did you keep the rows with holes?"
```
### hints
- `make_pipeline(step1, step2, step3)` with three new objects.
- `fit` on the train part, then `score` on the test part.
### quiz
? What does `fit` do?
+ it learns from the data
- it gives answers
- it draws the result
@ Always the same three words
> `predict` gives the answers.
? What is the big advantage of a pipeline?
+ each step learns on the train part only
- it finds the best features alone
- it removes the need for a test
@ The pipeline: no more leaks
> So it protects you from leaks.
? Your code has 60%, and scikit-learn has 98% with the same features. What do you conclude?
+ there is a bug in your code
- your features are bad
- scikit-learn cheats
@ Use it to check your own code
> If both have 60%, the problem is in the features.
### summary
scikit-learn has all the classic tools, and they all work in the same way: `fit` learns, `predict` answers.
#### What to remember
- `transform` changes the data, for example with `StandardScaler`.
- A pipeline joins the steps, and protects you from leaks.
- In `dslr`, use it only to compare. If it is much better with the same features, your code has a bug.
