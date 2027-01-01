# dslr :: Classification

## Regression vs classification
### level
important
### overview
- **Regression** answers with a number on a scale: a price, a temperature.
- **Classification** answers with a category: spam or not spam, one of four houses.

Your last project was a regression. `dslr` is a classification, so three things change: the output, the error, and the way to measure the quality.
### course
#### What changes and what stays
| | Regression | Classification |
|---|---|---|
| Output | any number | a probability, then a category |
| Error | mean squared error | log loss |
| Quality | R², RMSE | accuracy, precision, recall |
| Training | gradient descent | gradient descent |

The training loop is almost the same. You already know the most difficult part.
#### Two or more categories
- **Binary:** two answers, yes or no.
- **Multiclass:** more than two, but only one is right. Your project has four houses.
#### Why not use a line?
You could write yes = 1 and no = 0, and train a normal line. Look at what happens with one extreme student:

**Example: why a line is not enough**
```python
import numpy as np

hours = np.array([1, 2, 3, 6, 7, 8])
passed = np.array([0, 0, 0, 1, 1, 1])
b, a = np.polyfit(hours, passed, 1)
print("guess for 5 h:", round(a + b * 5, 2), "| for 20 h:", round(a + b * 20, 2))

hours = np.append(hours, 40)
passed = np.append(passed, 1)
b, a = np.polyfit(hours, passed, 1)
print("guess for 5 h:", round(a + b * 5, 2), "| for 6 h:", round(a + b * 6, 2))
```
```output
guess for 5 h: 0.59 | for 20 h: 3.3
guess for 5 h: 0.48 | for 6 h: 0.5
```
**Explanation:**
- `np.polyfit(..., 1)` finds the best line. It gives the slope first, then the start.
- For 20 hours, the line says 3.3. A probability cannot be more than 1.
- After one student with 40 hours, the guess for 5 hours falls from 0.59 to 0.48. The answer changes from yes to no.
Two problems. The line gives 3.3 for 20 hours, and this is not a probability. And one normal student, who studied 40 hours and passed, moved the line: the student with 6 hours, who passed, is now only at 0.5. We need another shape, and that is the next lesson.
### solved
For each question, choose regression or classification: the age of a person in a photo, the language of a text, the number of clients tomorrow.
```begin
answers = {
    "age in a photo": "",
    "language of a text": "",
    "clients tomorrow": "",
}
print(answers)
```
### plan
1. **Ask: does "between" make sense?** Between 20 and 30 years there is 25. So age is a number on a scale: regression.
2. **Language:** there is nothing between French and Arabic. Classification.
3. **Number of clients:** 100 is between 90 and 110. Regression.
### solution
```python
# a number is regression, a category is classification
answers = {
    "age in a photo": "regression",
    "language of a text": "classification",
    "clients tomorrow": "regression",
}
# take each question with its answer
for question, kind in answers.items():
    # print it
    print(question, "->", kind)
```
```output
age in a photo -> regression
language of a text -> classification
clients tomorrow -> regression
```
### practice
Before any machine learning, write a simple classifier by hand. Look at the pair plot lesson again, and write `guess_house(potions, runes)` with only `if`.

It must be right for at least 90% of the students. The means can help you:

| House | Potions | Runes |
|---|---|---|
| Gryffindor | 45 | 12 |
| Hufflepuff | 41 | 5 |
| Ravenclaw | 72 | 12 |
| Slytherin | 74 | 5 |
```starter
import pandas as pd

def guess_house(potions, runes):
    pass


df = pd.read_csv("students.csv").dropna()
guesses = [guess_house(p, r) for p, r in zip(df["Potions"], df["Runes"])]
print("correct:", (df["House"] == guesses).mean())
```
```tests
import pandas as pd
t = pd.read_csv("students.csv").dropna()
g = [guess_house(p, r) for p, r in zip(t["Potions"], t["Runes"])]
assert any(g), "guess_house returns nothing yet."
wrong = set(map(str, g)) - set(t["House"])
assert not wrong, f"Unknown house: {wrong}. Check the spelling."
score = (t["House"] == g).mean()
assert score >= .9, f"You have {score:.0%}. You need 90%. Choose limits near the middle, between two groups."
```
### hints
- Which houses have a high grade in Potions? And in Runes?
- A good limit is in the middle of two means. For Potions, that is about 58.
- Four cases: high and high, high and low, low and high, low and low.
### quiz
? What stays almost the same in a classification?
+ the training with gradient descent
- the cost function
- the way to measure the quality
@ What changes and what stays
> The output, the error and the quality measure change.
? Your project has four houses, and one is right. What is it called?
+ multiclass
- binary
- regression
@ Two or more categories
> Binary means only two answers.
? Why is a line bad for yes = 1 and no = 0?
+ it goes over 1 and under 0
- it cannot be drawn
- it needs more than two features
@ Why not use a line?
> 3.3 is not a probability. And one extreme student moves the full line.
### summary
Regression answers with a number. Classification answers with a category.
#### What to remember
- Gradient descent stays almost the same. The output, the cost and the quality measure change.
- Two categories: binary. More than two: multiclass.
- A straight line is bad for yes or no, because it goes under 0 and over 1.

## Sigmoid function
### level
very important
### overview
The **sigmoid** takes any number and gives a number between 0 and 1. Very negative becomes almost 0, very positive becomes almost 1, and 0 becomes 0.5.

It changes the output of a line into a probability.
### course
#### Why do we need it?
You want to know if a student is in a house: yes or no. A line can give 3.7, or −12. What does "−12" mean as an answer? Nothing. You want a number that you can read as a chance: 0.95 means "almost sure", and 0.5 means "I do not know".

The sigmoid presses every number between 0 and 1, and keeps the order: a bigger z always gives a bigger probability. And its curve is smooth, so gradient descent can use it.
#### The formula
```text
sigmoid(z) = 1 / (1 + e^(-z))
```
`e` is a constant, about 2.718. In NumPy, `e^x` is `np.exp(x)`.

**Example 1: from any number to a probability**
```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

for z in [-10, -2, 0, 2, 10]:
    print(z, round(float(sigmoid(z)), 4))
```
```output
-10 0.0
-2 0.1192
0 0.5
2 0.8808
10 1.0
```
**Explanation:**
- -10 gives almost 0, and 10 gives almost 1.
- 0 gives exactly 0.5: the model does not know.
- -2 and 2 give 0.12 and 0.88. Together they make 1.
#### Three facts to remember
- `sigmoid(0) = 0.5`: the model does not know.
- It is symmetric: `sigmoid(-z) = 1 − sigmoid(z)`.
- It never reaches 0 or 1 exactly. The model is never 100% sure.
#### See the curve
**Example 2: the S of the sigmoid**
```python
import numpy as np
import matplotlib.pyplot as plt

z = np.linspace(-8, 8, 200)
plt.plot(z, 1 / (1 + np.exp(-z)))
plt.axhline(0.5, color="gray", linestyle="dashed")
plt.xlabel("z")
plt.ylabel("sigmoid(z)")
plt.show()
```
```output
picture: sigmoid-function-2.png | the S of the sigmoid
```
**Explanation:**
- The curve starts near 0, goes up in the middle and ends near 1.
- `plt.axhline(0.5)` draws the horizontal line at 0.5. The curve crosses it at z = 0.
#### A technical problem
`np.exp(1000)` is too big for the computer: it becomes `inf`, and NumPy shows a warning. The simplest solution is to keep z between −500 and 500 with `np.clip(z, -500, 500)`. The result does not change, because at 500 the sigmoid is already 1.
#### When do you use it?
| Situation | Use |
|---|---|
| the answer is yes or no | sigmoid on the output |
| several "yes" are possible, for example a photo with a cat **and** a dog | one sigmoid for each label |
| only one class from many | softmax (step 3) |
| the layers in the middle of a network | ReLU (step 3), because the sigmoid is almost flat for big numbers and the learning becomes slow |
### solved
A model gives z = 1.5 for a student. What is the probability? What z would give the opposite probability?
```begin
import math

def sigmoid(z):
    pass          # write your code here, in place of pass


# try it
print(round(sigmoid(1.5), 3), round(sigmoid(-1.5), 3))
```
### plan
1. **e^(−1.5)** is about 0.223.
2. **1 / (1 + 0.223)** is about 0.818. So the model says 82%.
3. **The opposite** is 1 − 0.818 = 0.182. The sigmoid is symmetric, so z is −1.5.
### solution
```python
# the maths functions of Python
import math

# a function that receives any number
def sigmoid(z):
    # the formula: the result is always between 0 and 1
    return 1 / (1 + math.exp(-z))

# z and −z give two probabilities with a total of 1
print(round(sigmoid(1.5), 3), round(sigmoid(-1.5), 3))
```
```output
0.818 0.182
```
### practice
Write two functions that work with one number and with NumPy arrays:

- `sigmoid(z)`: it must not give a warning or `nan`, even for z = −10000
- `logit(p)`: the opposite. It finds z from the probability: `log(p / (1 − p))`
```starter
import numpy as np

def sigmoid(z):
    pass


def logit(p):
    pass


print(sigmoid(np.array([-2.0, 0.0, 2.0])))
print(logit(0.5))
```
```tests
import numpy as np, warnings
r = sigmoid(np.array([-2.0, 0, 2]))
assert r is not None, "sigmoid returns nothing yet."
assert np.allclose(r, [0.11920292, 0.5, 0.88079708]), f"You returned {r}. Check the sign in the exponent."
assert abs(sigmoid(0) - .5) < 1e-12, "It must work with one number too."
with warnings.catch_warnings():
    warnings.simplefilter("error")
    try: big = sigmoid(np.array([-10000.0, 10000.0]))
    except RuntimeWarning: raise AssertionError("There is an overflow warning for z = -10000. Use np.clip.")
assert np.allclose(big, [0, 1]), "A very big z must give almost 1, and a very negative one almost 0."
l = logit(np.array([.5, .9]))
assert l is not None and np.allclose(l, [0, 2.19722458]), f"logit([0.5, 0.9]) should be about [0, 2.197], but it is {l}."
```
### hints
- `np.clip(z, -500, 500)` before the formula.
- `np.log` is the natural logarithm, the one that you need here.
### quiz
? What is `sigmoid(0)`?
+ 0.5
- 0
- 1
@ Three facts to remember
> The model does not know: one chance out of two.
? Can the sigmoid give exactly 1?
+ no, only very near to 1
- yes, for every positive z
- yes, for z = 1
@ Three facts to remember
> In the formula, the model is never 100% sure.
? `np.exp(1000)` becomes `inf`. What is the simple solution?
+ keep z between −500 and 500
- use another file
- change the learning rate to 0
@ A technical problem
> The result does not change: at 500, the sigmoid is already 1 for the computer.
### summary
The sigmoid changes any number into a number between 0 and 1. So a score becomes a probability.
#### What to remember
- `sigmoid(z) = 1 / (1 + e^(-z))`.
- `sigmoid(0)` is 0.5. A big z goes near 1, and a very negative z goes near 0.
- Keep z between −500 and 500 to have no overflow.

## Logistic regression
### level
very important
### overview
**Logistic regression** = a line + a sigmoid. First compute `z = theta0 + theta1 × x1 + theta2 × x2 + ...`, then the probability `sigmoid(z)`.

In spite of its name, it is a **classification** model. It is the main algorithm of `dslr`, and also one neuron of a neural network.
### course
#### Why not linear regression?
You could write "no" as 0 and "yes" as 1, and draw a line. But the line does not stop at 1: it can answer 1.8 or −0.4. And one student with a very high grade pulls the whole line, so other students get a wrong answer.

Logistic regression repairs both problems. The sigmoid keeps the answer between 0 and 1, and a student who is already very far on the right side almost does not change the model.
#### By hand, one time
A student has Potions 0.8 and Runes −0.4. The parameters are −1, 2 and 0.5.
```text
z = -1  +  2 × 0.8  +  0.5 × (-0.4)
  = -1  +  1.6      -  0.2
  = 0.4

sigmoid(0.4) = 0.6     60% "yes", so the answer is yes
```
The Potions grade pushed to "yes" with 1.6. The Runes grade pushed a little to "no". The next program does the same calculation.
#### From grades to a probability
**Example 1: the answer for one student**
```python
import numpy as np

theta = np.array([-1.0, 2.0, 0.5])
student = np.array([1.0, 0.8, -0.4])

z = theta @ student
p = 1 / (1 + np.exp(-z))
print("z", z, "probability", round(p, 3))
print("answer:", "yes" if p >= 0.5 else "no")
```
```output
z 0.4000000000000001 probability 0.599
answer: yes
```
**Explanation:**
- z = -1 × 1 + 2 × 0.8 + 0.5 × (-0.4) = -1 + 1.6 - 0.2 = 0.4.
- The sigmoid changes 0.4 into a probability: 0.599.
- It is more than 0.5, so the answer is yes.
Each theta says how much a feature pushes. Positive: a bigger grade means more "yes". Negative: more "no". Near 0: the feature does not matter.
#### The training
The gradient has the **same shape** as in linear regression. Only the guess is different, because it goes through the sigmoid.
```text
error    = sigmoid(X @ theta) - y
gradient = X.T @ error / m
theta    = theta - rate × gradient
```
`X.T @ error` does "error times feature, then sum" for every feature at once. It is the vector version of what you wrote with tmp0 and tmp1.

**Example 2: train the classifier**
```python
import numpy as np

x = np.array([-2.0, -1.0, -0.5, 0.5, 1.0, 2.0])
y = np.array([0, 0, 0, 1, 1, 1])
X = np.column_stack([np.ones(len(x)), x])

theta = np.zeros(2)
for step in range(1000):
    p = 1 / (1 + np.exp(-(X @ theta)))
    theta -= 0.5 * X.T @ (p - y) / len(y)

print("theta", theta.round(2))
print("probabilities", (1 / (1 + np.exp(-(X @ theta)))).round(2))
```
```output
theta [0.   7.68]
probabilities [0.   0.   0.02 0.98 1.   1.  ]
```
**Explanation:**
- `np.ones(len(x))` adds the column of 1 for the start.
- `p - y` is the error of each example. We do 1000 small steps.
- The three negative x get a probability near 0, and the three positive ones get almost 1. This is right.
#### Two details
- y must be 0 or 1. Never text, and never 1 to 4.
- Standardize the features first, as always with gradient descent.
#### When do you use it?
- **As the first model** for each yes/no question: will the client leave? is this mail spam? is this payment a fraud? It is fast, and it shows you if the problem is easy.
- **When you must explain the answer.** You can show the parameters, and say which feature pushed to "yes".
- **Not** when the border between the two groups is a complicated curve. Its border is always straight. Then use trees or a neural network.
### solved
Do one step by hand. One student: x = 2, y = 1. Start with both thetas at 0 and a rate of 1.
```begin
import math

x, y = 2, 1

# write your code here
```
### plan
1. **z** = 0 + 0 × 2 = 0, so p = 0.5. The model does not know yet.
2. **Error** = 0.5 − 1 = −0.5. The probability is too low.
3. **Gradient:** −0.5 for theta0, and −0.5 × 2 = −1 for theta1.
4. **Move:** theta0 = 0.5 and theta1 = 1.
5. **Check:** the new z is 0.5 + 1 × 2 = 2.5, so p = 0.92. Much closer to 1.
### solution
```python
# the maths functions of Python
import math

# the two thetas start at 0
t0 = t1 = 0
# the student
x, y = 2, 1
# three steps, to see the progress
for step in range(3):
    # the probability that the model gives now
    p = 1 / (1 + math.exp(-(t0 + t1 * x)))
    # how wrong it is
    error = p - y
    # print the probability
    print(f"step {step}: p = {p:.3f}")
    # move the thetas in the opposite direction, with a rate of 1
    t0, t1 = t0 - error, t1 - error * x
```
```output
step 0: p = 0.500
step 1: p = 0.924
step 2: p = 0.947
```
### practice
Write the two functions of a logistic regression. `X` already has the column of ones.

- `predict_proba(X, theta)` returns the probabilities
- `train(X, y, rate, steps)` starts with zeros and returns the thetas

This code goes directly into your project.
```starter
import numpy as np

def predict_proba(X, theta):
    pass


def train(X, y, rate=0.5, steps=1000):
    pass


X = np.array([[1, -2.0], [1, -1.0], [1, 1.0], [1, 2.0]])
y = np.array([0, 0, 1, 1])
theta = train(X, y)
print(theta)
if theta is not None:
    print(predict_proba(X, theta))
```
```tests
import numpy as np
assert "sklearn" not in code, "Write it yourself, without sklearn."
X_ = np.array([[1, -2.0, 1], [1, -1, 0], [1, 1, 3], [1, 2, 1]]); y_ = np.array([0, 0, 1, 1])
p = predict_proba(X_, np.array([0.0, 1, 0]))
assert p is not None and np.allclose(p, [0.11920292, 0.26894142, 0.73105858, 0.88079708]), f"predict_proba is not right yet. It gives {p}."
t = train(X_, y_, 1.0, 1)
assert t is not None, "train returns nothing yet."
assert np.allclose(t, [0, .75, .375]), f"After one step with a rate of 1, theta should be [0, 0.75, 0.375], but it is {t}. Did you divide by the number of students?"
t = train(X_, y_, .5, 2000)
assert np.array_equal(predict_proba(X_, t) > .5, [False, False, True, True]), "After the training, the four answers should be right."
```
### hints
- `theta = np.zeros(X.shape[1])` makes one theta per column.
- In the loop: probabilities, then `error = p - y`, then the gradient, then the update.
- `X.T @ error / len(y)` is the full gradient.
### quiz
? What is logistic regression?
+ a line, then a sigmoid
- a line, then the mean squared error
- four lines
@ From grades to a probability
> In spite of its name, it is a classification model.
? The theta of a feature is near 0. What does it say?
+ this feature almost does not matter
- this feature means "yes"
- the training failed
@ From grades to a probability
> Positive pushes to yes, and negative pushes to no.
? What is different in the gradient, compared with linear regression?
+ only the guess, it goes through the sigmoid
- everything
- the learning rate disappears
@ The training
> The form stays `X.T @ error / m`.
? Which values can y have?
+ 0 or 1
- the names of the houses
- 1 to 4
@ Two details
> One model answers only yes or no.
### summary
Logistic regression is a line and then a sigmoid. It answers a yes or no question with a probability.
#### What to remember
- `z = X @ theta`, then `p = sigmoid(z)`.
- It is a classification model, in spite of its name.
- A positive theta pushes to yes, a negative one pushes to no, and near 0 the feature almost does not matter.
- The gradient has the same form as in linear regression: `X.T @ (p - y) / m`.

## Decision boundary
### level
important
### overview
The model gives a probability, but you want an answer. The **decision boundary** is the place where the model changes its mind: there, the probability is exactly 0.5.

For logistic regression, it is always a **straight line**.
### course
#### Where is it?
`sigmoid(z) = 0.5` happens when z = 0. So with two features, the boundary is all the points where:
```text
theta0 + theta1 × x1 + theta2 × x2 = 0
```
To draw it, choose x1 and find x2:
```text
x2 = -(theta0 + theta1 × x1) / theta2
```
#### Draw it
**Example: draw the border**
```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("students.csv")[["House", "Potions", "Runes"]].dropna()
Z = df[["Potions", "Runes"]].to_numpy()
Z = (Z - Z.mean(axis=0)) / Z.std(axis=0)
y = (df["House"] == "Gryffindor").to_numpy(int)
X = np.column_stack([np.ones(len(Z)), Z])

theta = np.zeros(3)
for _ in range(3000):
    p = 1 / (1 + np.exp(-(X @ theta)))
    theta -= 0.5 * X.T @ (p - y) / len(y)

x1 = np.array([-2.2, 2.2])
plt.scatter(*Z[y == 0].T, s=12, label="other houses")
plt.scatter(*Z[y == 1].T, s=12, color="red", label="Gryffindor")
plt.plot(x1, -(theta[0] + theta[1] * x1) / theta[2], color="black")
plt.ylim(-2.5, 2.5)
plt.xlabel("Potions (standardized)")
plt.ylabel("Runes (standardized)")
plt.legend()
plt.show()
```
```output
picture: decision-boundary-1.png | draw the border
```
**Explanation:**
- We train a classifier for Gryffindor with two courses.
- On the black line, z is 0, so the probability is 0.5. We write `theta0 + theta1·x1 + theta2·x2 = 0` and we find x2.
- `*Z[y == 1].T` gives the two columns of the Gryffindor students to `scatter`, as x and y.
On one side of the line the answer is yes, and on the other side it is no.
#### You can move the limit
0.5 is only a habit. For a serious disease, you prefer to warn too often: use 0.2. To send an email to the spam folder, you want to be sure: use 0.9.
#### When a straight line is not enough
If one group is inside a circle of another group, no straight line can separate them. You then need new features, like x², or a neural network. That is your next project.
### solved
A model has theta = [−3, 1, 1]. Where is the boundary? Which answer does it give for (1, 1) and (3, 2)?
```begin
import numpy as np

theta = np.array([-3, 1, 1])

# write your code here
```
### plan
1. **Boundary:** −3 + x1 + x2 = 0, so x1 + x2 = 3.
2. **Point (1, 1):** z = −3 + 2 = −1. Negative, so p is less than 0.5: no.
3. **Point (3, 2):** z = −3 + 5 = 2. Positive: yes.
4. **I did not need the sigmoid.** For a limit of 0.5, the sign of z is enough.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the start value, then one weight for each feature
theta = np.array([-3, 1, 1])
# the points to test
for x1, x2 in [(1, 1), (3, 2), (1, 2)]:
    # the 1 is for the start value
    z = theta @ [1, x1, x2]
    # above 0 is yes, below 0 is no, and 0 is the boundary
    print((x1, x2), "z =", z, "yes" if z > 0 else "no" if z < 0 else "exactly on the boundary")
```
```output
(1, 1) z = -1 no
(3, 2) z = 2 yes
(1, 2) z = 0 exactly on the boundary
```
### practice
Write two functions:

- `boundary_x2(theta, x1)`: the x2 of the boundary for this x1. `theta` has 3 values. If theta2 is 0, return `None`.
- `decide(p, limit)`: for an array of probabilities, return an array with 1 where p is at least `limit`, and 0 elsewhere
```starter
import numpy as np

def boundary_x2(theta, x1):
    pass


def decide(p, limit=0.5):
    pass


print(boundary_x2([-3, 1, 1], 1))
print(decide(np.array([0.1, 0.5, 0.9])))
```
```tests
import numpy as np
r = boundary_x2([-3, 1, 1], 1)
assert r is not None, "boundary_x2 returns nothing yet."
assert r == 2, f"On the boundary, -3 + 1 + x2 = 0, so x2 = 2. You returned {r}."
assert abs(boundary_x2([1, 2, -4], 3) - 1.75) < 1e-9, "Check the division by theta2 and the sign."
assert boundary_x2([1, 2, 0], 3) is None, "When theta2 is 0, return None."
d = decide(np.array([.1, .5, .9]))
assert d is not None and np.asarray(d).tolist() == [0, 1, 1], f"decide should give [0, 1, 1], but it gives {d}. Exactly 0.5 is a yes."
assert np.asarray(decide(np.array([.1, .3, .9]), .2)).tolist() == [0, 1, 1], "Use the limit that is received."
```
### hints
- Write the equation on paper and move x2 alone to one side.
- `(p >= limit).astype(int)` changes True and False into 1 and 0.
### quiz
? What is the probability exactly on the boundary?
+ 0.5
- 0
- 1
@ Where is it?
> There z = 0, and the model changes its mind.
? A test looks for a serious disease. Which limit do you prefer?
+ 0.2
- 0.5
- 0.9
@ You can move the limit
> You prefer to warn too often than to miss a sick person.
? One group is inside a circle of another group. Can a straight line separate them?
+ no, you need new features or a neural network
- yes, with more epochs
- yes, with a limit of 0.9
@ When a straight line is not enough
> Logistic regression always has a straight boundary.
### summary
The decision boundary is the place where the model changes its answer. There, z = 0 and the probability is 0.5.
#### What to remember
- For logistic regression, it is always straight.
- You can choose another limit than 0.5. For a serious disease, take a lower one, to miss fewer people.
- If no straight line separates the groups, you need new features or a neural network.

## Log loss
### level
important
### overview
**Log loss** (also called binary cross-entropy) is the cost function of logistic regression. It punishes a model that is **sure and wrong** very hard.

It takes the place of the mean squared error that you used in step 1.
### course
#### The idea
Look at the probability that the model gave to the **right** answer. Take `−log` of it.

**Example 1: a bad surprise costs a lot**
```python
import math

for p in [0.99, 0.9, 0.5, 0.1, 0.01]:
    print(f"gave {p} to the right answer: cost {-math.log(p):.2f}")
```
```output
gave 0.99 to the right answer: cost 0.01
gave 0.9 to the right answer: cost 0.11
gave 0.5 to the right answer: cost 0.69
gave 0.1 to the right answer: cost 2.30
gave 0.01 to the right answer: cost 4.61
```
**Explanation:**
- The model gave 0.99 to the right answer: it was sure and right, so it costs 0.01.
- It gave 0.01 to the right answer: it was sure and wrong, so it costs 4.61.
- `math.log` is the logarithm. It is negative for a number under 1, and the minus makes the cost positive.
With 0.99, the cost is almost 0. With 0.01, it is 4.6. If the model gives 0 to the right answer, the cost is infinite.
#### The formula
```text
cost = - average( y × log(p) + (1 - y) × log(1 - p) )
```
It looks difficult, but y is 0 or 1, so one half always disappears:

- y = 1: only `log(p)` is left
- y = 0: only `log(1 − p)` is left

**Example 2: the log loss of three students**
```python
import numpy as np

y = np.array([1, 0, 1])
p = np.array([0.9, 0.2, 0.6])
each = -(y * np.log(p) + (1 - y) * np.log(1 - p))
print("each student:", each.round(3))
print("log loss:", round(each.mean(), 3))
```
```output
each student: [0.105 0.223 0.511]
log loss: 0.28
```
**Explanation:**
- For the first student, y is 1, so the cost is -log(0.9) = 0.105.
- For the second one, y is 0, so the cost is -log(1 - 0.2) = 0.223.
- The log loss is the mean of the three costs: 0.28.
#### Why not the mean squared error?
With a sigmoid inside, the MSE has flat areas where the gradient is almost 0. A model that is very wrong would learn very slowly. Log loss is a clean bowl, and its gradient is simple: `X.T @ (p − y) / m`. This is the formula you already use.
#### Never compute log(0)
If p is exactly 0 or 1, the logarithm is infinite. Keep p a little away from both:

**Example 3: never exactly 0 or 1**
```python
import numpy as np

p = np.array([0.0, 0.5, 1.0])
print(np.clip(p, 1e-15, 1 - 1e-15))
```
```output
[1.e-15 5.e-01 1.e+00]
```
**Explanation:**
- `np.clip(p, low, high)` keeps every value between the two limits.
- 0 becomes `1.e-15`, a very small number. 1 becomes a little less than 1, but the screen shows `1.e+00`.
### solved
Two models look at two students with y = [1, 1]. Model A gives [0.6, 0.6]. Model B gives [0.99, 0.05]. Which one has the smaller log loss?
```begin
import math

A = [0.6, 0.6]
B = [0.99, 0.05]

# write your code here
```
### plan
1. **Model A:** −log(0.6) = 0.51 for both. Average: 0.51.
2. **Model B:** −log(0.99) = 0.01, and −log(0.05) = 3.0. Average: 1.5.
3. **A wins.** B is excellent for one student, but it was sure and wrong for the other. This costs a lot.
### solution
```python
# the maths functions of Python
import math

# take each model with its probabilities
for name, probabilities in [("A", [0.6, 0.6]), ("B", [0.99, 0.05])]:
    # the cost of each student: −log of the probability of the right answer
    costs = [-math.log(p) for p in probabilities]
    # one answer that is sure and wrong makes the average big
    print(name, [round(c, 2) for c in costs], "average", round(sum(costs) / 2, 2))
```
```output
A [0.51, 0.51] average 0.51
B [0.01, 3.0] average 1.5
```
### practice
Write `log_loss(y, p)` for NumPy arrays. It must never give `inf` or `nan`, even if p contains 0 or 1. Use a limit of `1e-15`.

Then answer: what is the log loss of a model that **always says 0.5**? Put it in `lazy`.
```starter
import numpy as np

def log_loss(y, p):
    pass


lazy = None
print(log_loss(np.array([1, 0, 1]), np.array([0.9, 0.2, 0.6])))
print(lazy)
```
```tests
import numpy as np
assert "sklearn" not in code, "Write it yourself, without sklearn."
r = log_loss(np.array([1, 0, 1]), np.array([.9, .2, .6]))
assert r is not None, "log_loss returns nothing yet."
assert abs(r - 0.27977656) < 1e-6, f"It should be about 0.280, but it is {r}."
r = log_loss(np.array([1, 0]), np.array([0.0, 1.0]))
assert np.isfinite(r) and r > 30, f"Sure and wrong must cost a lot (about 34.5), but not inf or nan. You have {r}."
assert abs(log_loss(np.array([1, 0]), np.array([1.0, 0.0]))) < 1e-9, "A perfect model has a cost of almost 0."
assert lazy is not None and abs(lazy - np.log(2)) < 1e-3, f"lazy should be -log(0.5), about 0.693, but it is {lazy}."
```
### hints
- First line: `p = np.clip(p, 1e-15, 1 - 1e-15)`.
- For `lazy`, call your function with any y and p = 0.5 everywhere.
- Remember this 0.693: a model with a higher log loss is worse than no model.
### quiz
? Which answer costs the most?
+ sure and wrong
- not sure and wrong
- sure and right
@ The idea
> With 0.01 for the right answer, the cost is 4.6.
? y is 1. Which part of the formula is left?
+ `log(p)`
- `log(1 − p)`
- both parts
@ The formula
> One half always disappears, because y is 0 or 1.
? Why do we keep p a little away from 0 and 1?
+ the logarithm of 0 is infinite
- to make the training faster
- because a probability cannot be small
@ Never compute log(0)
> `np.clip(p, 1e-15, 1 - 1e-15)` does it.
### summary
The log loss is the cost of a classifier. It punishes very hard an answer that is sure and wrong.
#### What to remember
- Look at the probability of the **right** answer, and take −log of it.
- Sure and right costs almost 0. A 50/50 answer costs 0.693.
- Keep p a little away from 0 and 1, because log(0) is infinite.

## Batch, stochastic and mini-batch gradient descent
### level
important
### overview
How many students do you look at before each step?

- **Batch:** all of them. Each step is good but slow.
- **Stochastic** (SGD): only one. Very fast steps, but they go in all directions.
- **Mini-batch:** a small group, for example 32. The best of both, and what everybody uses for neural networks.
### course
#### The same loop, with other groups
An **epoch** is one pass over all the data. With 200 students:

| Method | Group | Steps in one epoch |
|---|---|---|
| Batch | 200 | 1 |
| Mini-batch | 32 | 7 |
| Stochastic | 1 | 200 |
#### Shuffle first
If the file is sorted by house, one group contains only one house, and the model learns something false for a moment. So mix the students at the start of **each** epoch.

**Example 1: mix, then cut in groups of 4**
```python
import numpy as np

rng = np.random.default_rng(0)
order = rng.permutation(10)
print("order:", order)
for start in range(0, 10, 4):
    print("group:", order[start:start + 4])
```
```output
order: [4 6 2 7 3 5 9 0 8 1]
group: [4 6 2 7]
group: [3 5 9 0]
group: [8 1]
```
**Explanation:**
- `permutation(10)` gives the numbers 0 to 9 in a random order.
- `range(0, 10, 4)` gives 0, 4, 8: the start of each group.
- 10 students in groups of 4: two full groups, and one with 2.
The last group is smaller. This is normal, and Python does not complain.
#### Compare them
**Example 2: three sizes of groups**
```python
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
x = rng.normal(0, 1, 200)
y = (x + rng.normal(0, 0.7, 200) > 0).astype(int)
X = np.column_stack([np.ones(200), x])
sig = lambda z: 1 / (1 + np.exp(-z))

for size, name in [(200, "batch"), (32, "mini-batch"), (1, "stochastic")]:
    theta, costs = np.zeros(2), []
    for epoch in range(3):
        order = rng.permutation(200)
        for s in range(0, 200, size):
            g = order[s:s + size]
            theta -= 0.3 * X[g].T @ (sig(X[g] @ theta) - y[g]) / len(g)
            p = sig(X @ theta)
            costs.append(-np.mean(y * np.log(p) + (1 - y) * np.log(1 - p)))
    plt.plot(np.linspace(0, 3, len(costs)), costs, label=name)
plt.xlabel("Epoch")
plt.ylabel("Log loss")
plt.legend()
plt.show()
```
```output
picture: batch-stochastic-and-mini-batch-gradient-2.png | three sizes of groups
```
**Explanation:**
- `size` is the number of students for one step: 200, 32 or 1.
- After each step, we keep the log loss, and we draw one line for each size.
- `order[s:s + size]` takes the next group of the mixed students.
In 3 epochs, batch has done only 3 steps. Stochastic arrives fast, but its line shakes and never becomes calm.
#### What to use in dslr
The dataset is small, so batch is fine. Check the bonus part of your subject: other versions of gradient descent can appear there.
### solved
You have 1000 students, groups of 64, and 5 epochs. How many steps? How big is the last group?
```begin
import math

n, size, epochs = 1000, 64, 5

# write your code here
```
### plan
1. **One epoch:** 1000 / 64 = 15.6. The last group is not full but it counts, so round up: 16 steps.
2. **5 epochs:** 80 steps.
3. **The last group:** 1000 − 15 × 64 = 40 students.
### solution
```python
# the maths functions of Python
import math

# the numbers of the text
n, size, epochs = 1000, 64, 5
# ceil rounds up, because the last group can be small
steps = math.ceil(n / size)
# steps for one epoch
print("steps in one epoch:", steps)
# steps for all the epochs
print("total:", steps * epochs)
# what remains after the full groups
print("last group:", n - (steps - 1) * size)
```
```output
steps in one epoch: 16
total: 80
last group: 40
```
### practice
Write `batches(n, size, rng)`. It returns a list of arrays of positions. Together they contain every number from 0 to n − 1 exactly once, in a **random** order. Each group has `size` numbers, except perhaps the last one.

Then write `train(X, y, size, rate, epochs, rng)`: mini-batch logistic regression that starts with zeros. Take new groups at each epoch.
```starter
import numpy as np

def batches(n, size, rng):
    pass


def train(X, y, size, rate, epochs, rng):
    pass


rng = np.random.default_rng(0)
print(batches(10, 4, rng))
```
```tests
import numpy as np
b = batches(10, 4, np.random.default_rng(0))
assert b is not None, "batches returns nothing yet."
assert [len(g) for g in b] == [4, 4, 2], f"With 10 students and groups of 4, the sizes should be [4, 4, 2], not {[len(g) for g in b]}."
flat = np.concatenate(b).tolist()
assert sorted(flat) == list(range(10)), "Every student must appear exactly once."
big = np.concatenate(batches(100, 7, np.random.default_rng(3))).tolist()
assert big != list(range(100)), "Shuffle the students."
r = np.random.default_rng(5); x = r.normal(0, 1, 300); y_ = (x > .2).astype(int); X_ = np.column_stack([np.ones(300), x])
t = train(X_, y_, 32, .5, 40, np.random.default_rng(0))
assert t is not None, "train returns nothing yet."
assert np.shape(t) == (2,), "Return one theta per column."
acc = ((X_ @ t > 0) == y_).mean()
assert acc > .95, f"After the training, more than 95% should be right, but you have {acc:.0%}."
one = train(X_, y_, 300, .5, 1, np.random.default_rng(0))
assert np.allclose(one, .5 * X_.T @ (y_ - .5) / 300), "With one group of everybody and one epoch, the result must be one normal step. Divide by the size of the group."
```
### hints
- `order = rng.permutation(n)`, then cut it with `order[s:s + size]`.
- Two loops in `train`: epochs, then the groups.
- For one group `g`, use `X[g]` and `y[g]` in place of `X` and `y`.
### quiz
? You have 200 students and groups of 50. How many steps are in one epoch?
+ 4
- 50
- 1
@ The same loop, with other groups
> 200 / 50 = 4. An epoch is one pass over all the data.
? Why do we shuffle at the start of each epoch?
+ so that each group is a good mix
- to use fewer students
- to make the file smaller
@ Shuffle first
> If the file is sorted, one group can contain only one house.
? What is typical for the stochastic version?
+ fast steps, but they shake
- one slow and calm step per epoch
- it never uses all the data
@ Compare them
> One student is not a good picture of the whole class.
### summary
The three ways differ in only one thing: how many examples you look at before each step.
#### What to remember
- **Batch:** all. Clean steps, but slow.
- **Stochastic:** one. Fast steps, but they shake.
- **Mini-batch:** a small group, like 32. The usual choice.
- Steps in one epoch = examples / size of the group. Shuffle at the start of each epoch.

## One-vs-all
### level
important
### overview
Logistic regression answers yes or no. You have **four** houses. The solution: train **four** models. Each one answers only one question: "is it my house, or not?"

To predict, ask all four, and choose the one with the highest probability. This is **one-vs-all**, and `dslr` asks for it.
### course
#### Four targets from one column
**Example 1: one question for each house**
```python
import numpy as np

houses = np.array(["Ravenclaw", "Gryffindor", "Slytherin", "Ravenclaw"])
for house in ["Gryffindor", "Hufflepuff", "Ravenclaw", "Slytherin"]:
    print(f"{house:11}", (houses == house).astype(int))
```
```output
Gryffindor  [0 1 0 0]
Hufflepuff  [0 0 0 0]
Ravenclaw   [1 0 0 1]
Slytherin   [0 0 1 0]
```
**Explanation:**
- `houses == house` asks: is this student in this house?
- Ravenclaw gives [1 0 0 1], because the first and the last students are in it.
- Nobody is in Hufflepuff here, so it has only 0.
The features stay the same for all the models. Only y changes.
#### Choose the winner
**Example 2: take the highest probability**
```python
import numpy as np

names = np.array(["Gryffindor", "Hufflepuff", "Ravenclaw", "Slytherin"])
P = np.array([[0.91, 0.02, 0.20, 0.01],
              [0.10, 0.30, 0.15, 0.25]])
print(P.argmax(axis=1))
print(names[P.argmax(axis=1)])
```
```output
[0 1]
['Gryffindor' 'Hufflepuff']
```
**Explanation:**
- `argmax(axis=1)` gives, for each row, the position of the biggest value.
- First student: 0.91 is at position 0, so Gryffindor.
- `names[...]` changes the positions into names.
The second student has no probability above 0.5. We still choose the highest one, Hufflepuff.
#### The four probabilities do not add up to 1
Each model works alone and does not know the others. This is not a problem, because you only compare them. In the next project you will learn **softmax**, which gives probabilities that add up to 1.
#### What to save
For each house: its thetas. And for everybody: the names of the features, the mean, the std, and the values to fill the holes. Without these, the prediction program cannot do the same preparation.
### solved
Three models have these thetas (start, x). Cat: [0, −2]. Dog: [−1, 0]. Bird: [0, 2]. What is the answer for x = 1 and for x = −0.2?
```begin
import numpy as np

names = ["cat", "dog", "bird"]
thetas = np.array([[0, -2], [-1, 0], [0, 2]])

# write your code here
```
### plan
1. **The sigmoid always grows,** so the highest z also has the highest probability. I only need z.
2. **x = 1:** cat −2, dog −1, bird 2. The answer is bird.
3. **x = −0.2:** cat 0.4, dog −1, bird −0.4. The answer is cat.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the three answers
names = ["cat", "dog", "bird"]
# one row for each model: start, x
thetas = np.array([[0, -2], [-1, 0], [0, 2]])
# the two values to test
for x in (1, -0.2):
    # the three scores together
    z = thetas @ np.array([1, x])
    # argmax gives the place of the biggest score
    print("x =", x, "z =", z, "->", names[z.argmax()])
```
```output
x = 1 z = [-2 -1  2] -> bird
x = -0.2 z = [ 0.4 -1.  -0.4] -> cat
```
### practice
Write the full one-vs-all:

- `train_all(X, labels)` returns a dict from each label to its thetas
- `predict_all(X, models)` returns the list of the labels

`X` already has the column of ones, and it is standardized. A function `train_one(X, y)` is given.
```starter
import numpy as np

def train_one(X, y, rate=0.5, steps=1500):
    theta = np.zeros(X.shape[1])
    for _ in range(steps):
        p = 1 / (1 + np.exp(-(X @ theta)))
        theta -= rate * X.T @ (p - y) / len(y)
    return theta


def train_all(X, labels):
    pass


def predict_all(X, models):
    pass


X = np.array([[1, -1.0, -1.0], [1, -1.0, 1.0], [1, 1.0, -1.0], [1, 1.0, 1.0]])
labels = np.array(["a", "b", "c", "d"])
models = train_all(X, labels)
print(models)
if models:
    print(predict_all(X, models))
```
```tests
import numpy as np, pandas as pd
d = pd.read_csv("students.csv")[["House", "Potions", "Runes", "Flying"]].dropna()
Z = d.iloc[:, 1:].to_numpy(float); Z = (Z - Z.mean(0)) / Z.std(0); X_ = np.column_stack([np.ones(len(Z)), Z]); L = d["House"].to_numpy()
m = train_all(X_, L)
assert m is not None, "train_all returns nothing yet."
assert isinstance(m, dict) and set(m) == set(L), "Return a dict with one key per house."
assert np.allclose(m["Ravenclaw"], train_one(X_, (L == "Ravenclaw").astype(int))), "Each model must learn: is it my label (1) or not (0)?"
r = predict_all(X_, m)
assert r is not None and len(r) == len(L), "Return one label per row."
s = (np.array(r) == L).mean()
assert s > .95, f"On the practice class, more than 95% should be right, but you have {s:.0%}."
assert list(predict_all(X_[:3], {"z": np.array([0, 0, 0, 0.0]), "a": np.array([5, 0, 0, 0.0])})) == ["a"] * 3, "Take the label of the highest probability."
```
### hints
- The labels: `np.unique(labels)`. For one label: `y = (labels == label).astype(int)`.
- In `predict_all`: `names = list(models)`, then one column of z per model with `np.column_stack`.
- `argmax(axis=1)` gives the position of the winner in each row.
### quiz
? What changes between the four trainings?
+ only y
- only the features
- the students
@ Four targets from one column
> For each house: 1 if it is this house, else 0.
? The four probabilities are 0.2, 0.4, 0.3 and 0.1. What is the answer?
+ the house with 0.4
- no house, because all are under 0.5
- the two best houses
@ Choose the winner
> Always choose the highest one.
? Why do the four probabilities not add up to 1?
+ each model works alone
- there is a bug
- one house is absent
@ The four probabilities do not add up to 1
> You only compare them, so this is not a problem.
? What must you save with the thetas?
+ the features, the mean, the std and the values for the holes
- only the learning rate
- the full training file
@ What to save
> The prediction must do exactly the same preparation.
### summary
For many categories, train one yes or no model for each category. Then take the one with the highest probability.
#### What to remember
- Four houses = four models. Only y changes: 1 for this house, 0 for the others.
- The probabilities do not add up to 1, because each model works alone.
- Save the thetas and also the features, the mean, the std and the values for the holes.
