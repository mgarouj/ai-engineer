# ft_linear_regression :: Machine learning basics

## What a model is
### level
important
### overview
A **model** is a function that makes a guess, with some numbers inside that can be adjusted. **Training** means finding good values for these numbers from examples.

In normal programming, you write the rules. In machine learning, you give examples and the program finds the rule.
### course
#### Two ways to give a price to a car
**Example: a rule by hand and a model**
```python
def price_by_hand(km):
    if km < 50000:
        return 9000
    return 6000

def price_by_model(km, theta0, theta1):
    return theta0 + theta1 * km

print(price_by_hand(60000))
print(price_by_model(60000, 9900, -0.037))
```
```output
6000
7680.0
```
**Explanation:**
- By hand: 60000 is not less than 50000, so the answer is 6000.
- With the model: 9900 - 0.037 × 60000 = 9900 - 2220 = 7680.
- `theta0` and `theta1` are the two numbers that the training will find.
The second one is better when you have many examples: nobody has to choose 50000, 9000 or 6000.
#### Two moments in the life of a model
- **Training:** slow, done once. It reads the data and saves the numbers it found.
- **Prediction** (also called inference): fast, done many times. It loads the numbers and makes a guess.

This is why the project asks for **two programs**. Big models like ChatGPT work the same way: months of training, then predictions for everybody.
#### The kinds of learning
| Kind | What it gets | Example |
|---|---|---|
| Supervised | examples with the right answer | a price from a mileage |
| Unsupervised | examples without answers | groups of similar clients |
| Reinforcement | rewards and penalties | a program that learns a game |

Your project is **supervised**. The answer is a number, so it is called **regression**. When the answer is a category, like "sick" or "healthy", it is called **classification**. That is the next project.
### solved
Three different models guess the price of two cars. Which one is the best? The real prices are 9000 and 5000.

Model A guesses 8000 and 6000. Model B guesses 9100 and 4900. Model C guesses 9000 and 9000.
```begin
real = [9000, 5000]
models = {"A": [8000, 6000], "B": [9100, 4900], "C": [9000, 9000]}

# write your code here
```
### plan
1. **I need one number per model** to compare them. "It looks better" is not enough.
2. **How far is each guess?** Take the distance without the sign, then the average.
3. **A:** (1000 + 1000) / 2 = 1000. **B:** (100 + 100) / 2 = 100. **C:** (0 + 4000) / 2 = 2000.
4. **B is the best.** Model C has one perfect guess, but it is the worst model.
### solution
```python
# the real prices
real = [9000, 5000]
# the guesses of each model
models = {"A": [8000, 6000], "B": [9100, 4900], "C": [9000, 9000]}

# take each model with its guesses
for name, guesses in models.items():
    # how far each guess is, without the sign
    distance = [abs(g - r) for g, r in zip(guesses, real)]
    # the average distance: the smallest is the best model
    print(name, sum(distance) / len(distance))
```
```output
A 1000.0
B 100.0
C 2000.0
```
**New syntax**

- `models.items()` gives the pairs of a dict: the key and the value. So `name` is `"A"`, and `guesses` is `[8000, 6000]`.
- `[abs(g - r) for g, r in zip(guesses, real)]`: `zip` gives one guess with one real value, and `abs` removes the minus sign.
### practice
For each problem, write the kind: `"regression"`, `"classification"` or `"unsupervised"`.
```starter
answers = {
    "temperature tomorrow, in degrees": "",
    "is this email spam or not": "",
    "make groups of similar songs, with no names given": "",
    "the price of a house": "",
    "which digit is in this image, from 0 to 9": "",
}
```
```tests
right = ["regression", "classification", "unsupervised", "regression", "classification"]
why = ["A temperature is a number on a scale.", "There are two categories: spam or not spam.", "Nobody gives the right answers here.", "A price is a number on a scale.", "The digits are 10 categories here. A 9 is not better than a 3."]
for (question, a), r, w in zip(answers.items(), right, why):
    assert a, f'Write an answer for "{question}".'
    assert a.strip().lower() == r, f'"{question}" is not {a}. {w}'
```
### hints
- Ask first: do the examples come with the right answer? If not, it is unsupervised.
- Then ask: is the answer a number on a scale, or a category?
### quiz
? What is different from normal programming?
+ the program finds the rule from examples
- there is no code
- the rules are written in English
@ Two ways to give a price to a car
> You choose the form of the model, and the training finds the numbers.
? Why does the project ask for two programs?
+ training is slow and done once, prediction is fast and done often
- one is for Mac and one is for Linux
- the second one trains again for each car
@ Two moments in the life of a model
> The first saves the numbers, and the second loads them.
? You predict if a person is "sick" or "healthy". What kind of problem is it?
+ classification
- regression
- reinforcement
@ The kinds of learning
> The answer is a category. For a number, like a price, it is regression.
### summary
A model is a function with numbers inside. The training finds good values for these numbers from examples.
#### What to remember
- Normal program: you write the rule. Machine learning: you give examples, and the program finds the rule.
- Training is slow and done once. Prediction is fast and done often.
- The answer is a number: regression. The answer is a category: classification.

## Features and target
### level
important
### overview
- A **feature** is something you know and give to the model. We call it **X**.
- The **target** is what you want to guess. We call it **y**.

In your project there is one feature, the mileage, and the target is the price.
### course
#### X is a table, y is a column
Each row is one example. X has one column per feature. By convention X is a capital letter because it is a table, and y is small because it is one column.

**Example 1: separate the features and the target**
```python
import pandas as pd

df = pd.DataFrame({"km": [60000, 20000, 150000], "age": [4, 1, 9], "price": [7700, 9100, 4300]})

X = df[["km", "age"]].to_numpy()
y = df["price"].to_numpy()
print(X.shape, y.shape)
```
```output
(3, 2) (3,)
```
**Explanation:**
- X has 3 cars and 2 features, so the shape is (3, 2).
- y has one price for each car, so the shape is (3,).
**New syntax:** `df["price"]` takes **one** column. `df[["km", "age"]]` takes **several**: the inside brackets make a list of names, and the outside brackets take these columns. `.to_numpy()` changes the result to a NumPy array.
The first number of both shapes must be the same: one target for each example.
#### A good feature
- It is **connected** to the target. The mileage says something about the price. The color of the seller's shirt does not.
- You **know it at the moment of the guess**. "The date when the car was sold" is useless if you want a price before the sale.
- It is **not the answer itself**. If one feature is "price in dollars" and the target is "price in euros", the model learns nothing useful.

The second and third mistakes are called **data leakage**. The model looks perfect during the training, and fails in real life.
#### Is a feature connected? Measure it
The **correlation** goes from −1 to 1. Near 0 means no straight-line connection. Near −1 or 1 means a strong one.

**Example 2: how strong is the connection?**
```python
import pandas as pd
df = pd.read_csv("cars.csv")
print(df.corr())
```
```output
             km     price
km     1.000000 -0.998964
price -0.998964  1.000000
```
**Explanation:**
- The table compares each column with each other column. A column with itself always gives 1.
- Between km and price we see -0.999. It is very near -1: when the km go up, the price goes down, almost on a straight line.
### solved
You want to guess the exam grade of a student **before** the exam. You have these columns: hours of study, student number, final grade, exam room, grade of the last exam, time when the exam was finished. Which ones are features?
```begin
columns = ["hours of study", "student number", "final grade", "exam room",
           "grade of the last exam", "time when the exam was finished"]
target = ""
features = []

# write your code here
```
### plan
1. **Target:** the final grade. So it cannot be a feature.
2. **Remove what I do not know before the exam:** the time when it was finished.
3. **Remove what has no connection:** the student number and the room.
4. **What is left:** hours of study and the grade of the last exam.
### solution
```python
# what we want to guess
target = "final grade"
# the columns that we know before the exam
features = ["hours of study", "grade of the last exam"]
# X is the usual name of the features
print("X:", features)
# y is the usual name of the target
print("y:", target)
```
```output
X: ['hours of study', 'grade of the last exam']
y: final grade
```
### practice
Prepare `X` and `y` to guess the **price before the sale**. Use only the good features, in the same order as in the table.
```starter
import pandas as pd

df = pd.DataFrame({
    "id": [1, 2, 3, 4],
    "km": [60000, 20000, 150000, 90000],
    "age": [4, 1, 9, 6],
    "days_to_sell": [12, 3, 40, 20],
    "price": [7700, 9100, 4300, 6350],
})

# X = ...
# y = ...
```
```tests
import numpy as np
assert "X" in globals() and "y" in globals(), "Create X and y."
X_, y_ = np.asarray(X), np.asarray(y)
assert y_.shape == (4,) and np.array_equal(y_, [7700, 9100, 4300, 6350]), "y must be the price column, with the shape (4,)."
assert X_.ndim == 2, "X must be a table. Use two brackets."
have = X_.T.tolist()
assert [7700, 9100, 4300, 6350] not in have, "The price is the target. It cannot be in X."
assert [1, 2, 3, 4] not in have, "The id has no connection with the price."
assert [12, 3, 40, 20] not in have, "Before the sale, you do not know how many days it will take."
assert have == [[60000, 20000, 150000, 90000], [4, 1, 9, 6]], "X should have two columns: km, then age."
```
### hints
- For each column ask: is it connected to the price? Do I know it before the sale?
- `df[["a", "b"]]` takes two columns and keeps a table.
### quiz
? `X` has the shape (50, 3). What must be the shape of `y`?
+ `(50,)`
- `(3,)`
- `(50, 3)`
@ X is a table, y is a column
> One target for each example.
? You predict a price before the sale. Why is "date of the sale" a bad feature?
+ you do not know it at the moment of the guess
- it is not a number
- it changes too slowly
@ A good feature
> This mistake is a data leakage: perfect in training, and bad in real life.
? The correlation between a feature and the target is -0.95. What does it say?
+ a strong connection: one goes up, the other goes down
- no connection
- the feature is wrong
@ Is a feature connected? Measure it
> Near 0 means no straight-line connection. Near −1 or 1 means a strong one.
### summary
Features are what you know (X). The target is what you want to guess (y).
#### What to remember
- `X` has the shape (examples, features), and `y` has one value for each example.
- Use only features that you know at the moment of the guess. Else it is a data leakage.
- A correlation near −1 or 1 is a strong connection, and near 0 there is no straight line.

## Hypothesis function
### level
important
### overview
The **hypothesis** is the formula that your model uses to make a guess. The name means: "I suppose that the answer has this shape".

For your project, the subject gives it to you: `estimatePrice(mileage) = theta0 + (theta1 * mileage)`.
### course
#### You choose the shape, training finds the numbers
Choosing a line is a decision. The model can only find lines, even if the data is a curve.

**Example 1: a line cannot follow a curve**
```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 10, 30)
plt.scatter(x, x ** 2, label="data (a curve)")
plt.plot(x, -14 + 10 * x, color="red", label="the best line")
plt.legend()
plt.show()
```
```output
picture: hypothesis-function-1.png | a line cannot follow a curve
```
**Explanation:**
- `x ** 2` gives points on a curve.
- The red line is the best line for these points, but it is far from them in many places.
- More training does not help: the model has the wrong shape.
No line can be good here. When the shape is too simple for the data, it is called **underfitting**. Look at your data first, then choose.
#### As a function in code
**Example 2: before and after the training**
```python
def estimate_price(mileage, theta0, theta1):
    return theta0 + theta1 * mileage

print(estimate_price(60000, 0, 0))
print(estimate_price(60000, 9900, -0.037))
```
```output
0
7680.0
```
**Explanation:**
- With the two thetas at 0, the guess is 0 + 0 × 60000 = 0.
- After the training: 9900 - 0.037 × 60000 = 7680.
- The formula is the same. Only the two numbers changed.
Before the training, both thetas are 0, so every guess is 0. The subject asks for exactly this behaviour.
#### Names you will meet
The guess is written **ŷ** ("y hat") in books, and `y_pred` in code. The real value is **y**, or `y_true`. The same formula also appears as `y = wx + b`: w (weight) is theta1, and b (bias) is theta0.
### solved
Two hypotheses for the same data: H1 is `10 + 2x` and H2 is `5 + 3x`. The data is (1, 8), (2, 11), (4, 17). Which one fits?
```begin
data = [(1, 8), (2, 11), (4, 17)]

def h1(x):
    pass          # write your code here, in place of pass


def h2(x):
    pass          # write your code here, in place of pass


# try it
for name, h in [("H1", h1), ("H2", h2)]:
    print(name, [h(x) - y for x, y in data])
```
### plan
1. **Try each point in each formula.**
2. **H1:** 12, 14, 18. The real values are 8, 11, 17. Wrong everywhere.
3. **H2:** 8, 11, 17. Perfect.
4. **In real life** no formula is perfect, so I will need a number that says "how wrong". That is the cost function, in two lessons.
### solution
```python
# pairs (x, y)
data = [(1, 8), (2, 11), (4, 17)]

# the first hypothesis
def h1(x): return 10 + 2 * x
# the second hypothesis
def h2(x): return 5 + 3 * x

# take each hypothesis with its name
for name, h in [("H1", h1), ("H2", h2)]:
    # guess − real for each point: 0 everywhere means a perfect line
    print(name, [h(x) - y for x, y in data])
```
```output
H1 [4, 3, 1]
H2 [0, 0, 0]
```
**New syntax:** a function is a value, like a number. Here the list keeps the functions `h1` and `h2`. Without parentheses, `h1` is the function itself; with parentheses, `h1(3)` runs it. It is the same idea as a pointer to a function in C.

A very short function can be on one line: `def h1(x): return 10 + 2 * x`.
### practice
Write `estimate_price(mileage, theta0, theta1)`. It must work with one number **and** with a NumPy array of mileages.

Then create `guesses`: the estimates for the three mileages in `kms`, with theta0 = 9900 and theta1 = −0.037.
```starter
import numpy as np

kms = np.array([20000, 90000, 150000])

def estimate_price(mileage, theta0, theta1):
    pass

guesses = None
print(guesses)
```
```tests
import numpy as np
assert estimate_price(1000, 0, 0) == 0, "With both thetas at 0, the estimate is 0."
r = estimate_price(60000, 9900, -0.037)
assert r is not None and abs(r - 7680) < 1e-6, f"estimate_price(60000, 9900, -0.037) should be 7680, but it is {r}."
assert guesses is not None, "Create guesses with your function."
assert np.allclose(guesses, [9160, 6570, 4350]), f"guesses should be [9160 6570 4350], but it is {guesses}."
```
### hints
- The formula is one line. NumPy does the rest.
- Call your function with `kms` to make `guesses`.
### quiz
? Your data is a curve, and your model is a line. What happens?
+ no line can be good: this is underfitting
- the training bends the line
- the error becomes 0 with more epochs
@ You choose the shape, training finds the numbers
> You choose the shape. The training finds only the numbers.
? Both thetas are 0. What does the model guess for 60000 km?
+ 0
- 60000
- an error
@ As a function in code
> 0 + 0 × 60000 = 0. The subject asks for this before the training.
? What does ŷ mean?
+ the guess of the model
- the real value
- the error
@ Names you will meet
> In code it is `y_pred`. The real value is `y`.
### summary
The hypothesis is the formula that makes the guess. You choose its form, and the training finds its numbers.
#### What to remember
- In your project: `price = theta0 + theta1 * mileage`.
- `ŷ` (in code `y_pred`) is the guess, and `y` is the real value.
- If the form is too simple for the data, no training can repair it: this is underfitting.

## Parameters (theta0, theta1)
### level
important
### overview
**Parameters** are the numbers inside the model that training changes. Here there are two: theta0 and theta1. They are what the model "knows".

A big language model has billions of parameters. The idea is exactly the same.
### course
#### What each one does
- **theta0** is the price for 0 km. It moves the line up and down.
- **theta1** is how much the price changes per km. It turns the line. For cars it should be negative.

Use the sliders in the diagram above and try to pass through the points by hand. That is the job your training program will do alone.
#### Parameters and hyperparameters
| | Who chooses | Examples |
|---|---|---|
| Parameter | the training | theta0, theta1 |
| Hyperparameter | you, before the training | learning rate, number of epochs |
#### Save and load them
The training program writes them in a file, and the prediction program reads them. JSON is simple for this.

**Example: save the thetas, then read them**
```python
import json

with open("theta.json", "w") as f:
    json.dump({"theta0": 9900, "theta1": -0.037}, f)

with open("theta.json") as f:
    data = json.load(f)
print(data["theta0"] + data["theta1"] * 60000)
```
```output
7680.0
```
**Explanation:**
- `json.dump` writes the dict in the file, and `json.load` reads it back.
- `data["theta0"]` is 9900 again. So the price is 9900 - 0.037 × 60000 = 7680.
**New syntax:** `json.dump(data, f)` writes a dict in the file `f`. `json.load(f)` reads the file and gives the dict back. The numbers stay numbers, so you do not need `float()`.
### solved
Somebody gives you theta0 = 12000 and theta1 = −0.05. What do they mean? At which mileage does the model say that a car is worth nothing?
```begin
theta0, theta1 = 12000, -0.05

# write your code here
```
### plan
1. **theta0:** a car with 0 km costs 12000.
2. **theta1:** each km removes 0.05. That is 500 for every 10000 km.
3. **Worth nothing** means 12000 − 0.05 × km = 0, so km = 12000 / 0.05 = 240000.
4. **What about after that?** The model gives a negative price, which is nonsense. A model is only good near the data it has seen.
### solution
```python
# the price at 0 km, and the change for one km
theta0, theta1 = 12000, -0.05

# what 10000 km cost
print("for 10000 km:", theta1 * 10000)
# the place where theta0 + theta1 × km is 0
print("zero at:", -theta0 / theta1)
# after this place the price is negative, and that makes no sense
print("at 300000 km:", theta0 + theta1 * 300000)
```
```output
for 10000 km: -500.0
zero at: 240000.0
at 300000 km: -3000.0
```
### practice
Write two functions:

- `save(path, theta0, theta1)` writes both values in a JSON file
- `load(path)` returns `(theta0, theta1)`. If the file does not exist, it returns `(0, 0)`.

The second rule is important: the prediction program must work before any training.
```starter
import json

def save(path, theta0, theta1):
    pass


def load(path):
    pass


print(load("nothing.json"))
save("theta.json", 9900, -0.037)
print(load("theta.json"))
```
```tests
import os
r = load("does-not-exist.json")
assert r is not None and tuple(r) == (0, 0), f"With no file, load must return (0, 0). It returned {r}."
save("check.json", 5.5, -2)
assert os.path.exists("check.json"), "save must create the file given in path."
assert tuple(load("check.json")) == (5.5, -2), f"After save(5.5, -2), load returned {load('check.json')}."
save("check.json", 1, 2)
assert tuple(load("check.json")) == (1, 2), "Saving again must replace the old values."
```
### hints
- Look at the JSON example in the course.
- In `load`, use `try` and `except FileNotFoundError`.
### quiz
? What does theta0 do to the line?
+ it moves the line up or down
- it turns the line
- it makes the line shorter
@ What each one does
> It is the price for 0 km. theta1 turns the line.
? Which one is a hyperparameter?
+ the learning rate
- theta1
- the price of a car
@ Parameters and hyperparameters
> You choose it before the training. The training finds the parameters.
? Why do we save the thetas in a file?
+ so that the prediction program can use them later
- to make the training faster
- because JSON improves the precision
@ Save and load them
> The memory of the training program disappears when it ends.
### summary
Parameters are the numbers that the training changes. They are everything that the model knows.
#### What to remember
- theta0 moves the line up or down, and theta1 turns it.
- A hyperparameter, like the learning rate, is different: **you** choose it before the training.
- Save the parameters in a file, or they disappear when the program ends.

## Cost function: mean squared error
### level
very important
### overview
The **cost function** gives one number that says how wrong the model is. Smaller is better, and 0 is perfect.

The most common one for regression is the **mean squared error** (MSE): the average of the squared errors. Training means one thing only: make this number small.
### course
#### Why do we need it?
You have two models. Model A is wrong by 100, −200 and 50. Model B is wrong by 0, 10 and −400. Which one is better? You cannot say it by looking. You need **one number** for each model, and then you compare.

The computer needs this number even more than you. It cannot see that a line "looks good". It can only make a number smaller.

**Example 1: why we square the errors**
```python
import numpy as np

errors_a = np.array([100, -200, 50])
errors_b = np.array([0, 10, -400])
print("mean of the errors:", errors_a.mean().round(1), errors_b.mean().round(1))
print("MSE:               ", (errors_a ** 2).mean().round(), (errors_b ** 2).mean().round())
```
```output
mean of the errors: -16.7 -130.0
MSE:                17500.0 53367.0
```
**Explanation:**
- Model A has the errors 100, -200 and 50. Their mean is only -16.7, because the minus hides a part of the others.
- With the squares, nothing is hidden: (10000 + 40000 + 2500) / 3 = 17500.
- Model B has one very big error, -400. Its square is 160000, so the MSE is much bigger.
Model A has the smaller MSE, so it is better. The big mistake of model B costs a lot.
#### Build it step by step
```text
error  = guess - real            for each car
square = error × error
MSE    = average of the squares
```
**Example 2: calculate the MSE step by step**
```python
import numpy as np

km = np.array([20000, 90000, 150000])
real = np.array([9100, 6350, 4300])

guess = 9900 - 0.037 * km
error = guess - real
print("errors ", error)
print("squares", error ** 2)
print("MSE    ", (error ** 2).mean())
```
```output
errors  [ 60. 220.  50.]
squares [ 3600. 48400.  2500.]
MSE     18166.666666666668
```
**Explanation:**
- First guess: 9900 - 0.037 × 20000 = 9160. The real price is 9100, so the error is 60.
- The square of 60 is 3600, and the square of 220 is 48400. The big error counts much more.
- The MSE is the mean of the three squares: 54500 / 3 = 18166.67.
#### Why square the errors?
- Without it, +100 and −100 cancel each other, and a bad model looks perfect.
- One big error costs more than many small ones: an error of 10 costs 100, and an error of 20 costs 400.
- The curve is smooth, so it has a derivative everywhere. You need this for the training.
#### A number you can read
The MSE is in "price squared", which means nothing to a person. Its square root, the **RMSE**, is in the same unit as the price.

**Example 3: go back to the unit of the price**
```python
mse = 18166.67
print("RMSE:", round(mse ** 0.5), "so the model is wrong by about this amount")
```
```output
RMSE: 135 so the model is wrong by about this amount
```
**Explanation:**
- `mse ** 0.5` is the square root.
- The root of 18166.67 is about 135. So the guesses are wrong by about 135 euros.
#### The shape of the cost
If you try many values of theta1 and draw the cost of each one, you get a **bowl**. There is only one bottom. For linear regression this is always true, so you cannot get stuck in a wrong place.
#### When do you use this one?
The cost depends on the question that the model answers:

| The model gives | Cost function | Example |
|---|---|---|
| a number | mean squared error | the price of a car |
| yes or no | log loss (step 2) | is this student in this house? |
| one class from many | cross-entropy (step 3) | which disease? which next word? |

Do not confuse the cost with the score that you show to people. The **cost** is for the training: it must be smooth. The **score** is for you: R², or the percentage of right answers.
### solved
The real values are [3, 5]. Model A guesses [4, 4] and model B guesses [3, 7]. Which one has the smaller MSE?
```begin
def mse(guess, real):
    pass          # write your code here, in place of pass


# try it
print("A", mse([4, 4], [3, 5]))
print("B", mse([3, 7], [3, 5]))
```
### plan
1. **Model A:** errors 1 and −1. Squares 1 and 1. The mean is 1.
2. **Model B:** errors 0 and 2. Squares 0 and 4. The mean is 2.
3. **A wins,** even though B has one perfect guess. The square punishes the big error.
### solution
```python
# a function that receives the guesses and the real values
def mse(guess, real):
    # the sum starts at 0
    total = 0
    # take each guess with its real value
    for g, r in zip(guess, real):
        # the error, squared, goes into the sum
        total += (g - r) ** 2
    # divide by the number of values
    return total / len(real)

# the errors are 1 and −1
print("A", mse([4, 4], [3, 5]))
# the errors are 0 and 2: one big error costs more
print("B", mse([3, 7], [3, 5]))
```
```output
A 1.0
B 2.0
```
### practice
Write `cost(x, y, theta0, theta1)`, the MSE of your model for NumPy arrays.

Then find the best `theta1` in this list: `[1.0, 1.5, 2.0, 2.5, 3.0]`, with theta0 = 1. Do it with a loop, and put the answer in `best`.
```starter
import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([3.6, 5.9, 8.4, 11.1])
choices = [1.0, 1.5, 2.0, 2.5, 3.0]

def cost(x, y, theta0, theta1):
    pass

best = None
print(best)
```
```tests
import numpy as np
c = cost(np.array([1.0, 2]), np.array([3.0, 5]), 0, 0)
assert c is not None and abs(c - 17) < 1e-9, f"For x=[1, 2], y=[3, 5] and thetas at 0, the cost should be 17, but it is {c}."
assert abs(cost(np.array([1.0, 2]), np.array([3.0, 5]), 1, 2)) < 1e-12, "A perfect line has a cost of 0."
assert best == 2.5, f"best should be 2.5, but it is {best}. Print the cost of each choice."
assert "for" in code or "min(" in code, "Use a loop to try every choice."
```
### hints
- One line is enough for the cost: predictions, minus y, squared, mean.
- In the loop, remember the smallest cost so far and its theta1.
### quiz
? What is the MSE?
+ the average of the squared errors
- the square of the biggest error
- the average of the errors
@ Build it step by step
> One number for all the cars. 0 is perfect.
? One error is 20 and another one is 10. How much more does the 20 cost?
+ 4 times more
- 2 times more
- 10 times more
@ Why square the errors?
> 20² = 400 and 10² = 100. Big errors cost a lot.
? Why do people often show the RMSE and not the MSE?
+ it has the same unit as the price
- it is always under 1
- it does not need the real prices
@ A number you can read
> The MSE is in "price squared", and this means nothing to a person.
? What is the shape of the cost for linear regression?
+ a bowl with only one bottom
- a line that always goes down
- many valleys
@ The shape of the cost
> So gradient descent cannot get stuck in a wrong place.
### summary
The cost is one number that says how wrong the model is. To train means to make this number small.
#### What to remember
- MSE = the average of (guess − real)².
- An error 2 times bigger costs 4 times more.
- RMSE = the square root of the MSE. It has the unit of the target, so people can read it.
- For linear regression, the cost is a bowl with only one bottom.

## Gradient descent
### level
very important
### overview
**Gradient descent** finds the bottom of the cost bowl. Start anywhere, look at the slope, take a small step down, and repeat.

This is how your model learns, and also how every neural network learns. If you understand one lesson very well, choose this one.
### course
#### Why do we need it?
For a simple line, there is a formula that gives the best parameters directly. For a neural network, no such formula exists. Gradient descent works for both, so you learn it on the easy case. It is the same algorithm that trains the big language models, only with billions of parameters.
#### The algorithm
1. Start with theta0 = 0 and theta1 = 0.
2. Make a guess for every car and compute the errors.
3. Compute the gradient: the average error, and the average of error × x.
4. Move both parameters a little in the opposite direction.
5. Go back to step 2, many times.
#### The formula of the subject
```text
tmp0 = learningRate × (1/m) × Σ (guess - price)
tmp1 = learningRate × (1/m) × Σ (guess - price) × mileage

theta0 = theta0 - tmp0
theta1 = theta1 - tmp1
```
Σ means "the sum over all cars", and m is the number of cars. So `(1/m) × Σ` is just an average.
#### In code
**Example 1: find the line 1 + 2x**
```python
import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([3.0, 5.0, 7.0, 9.0])

t0 = t1 = 0.0
rate = 0.1
for step in range(200):
    error = t0 + t1 * x - y
    d0 = error.mean()
    d1 = (error * x).mean()
    t0 -= rate * d0
    t1 -= rate * d1
    if step % 40 == 0:
        print(step, round(t0, 3), round(t1, 3), "cost", round((error ** 2).mean(), 5))
print("result:", round(t0, 2), round(t1, 2))
```
```output
0 0.6 1.75 cost 41.0
40 0.846 2.053 cost 0.0041
80 0.916 2.029 cost 0.00123
120 0.954 2.016 cost 0.00037
160 0.975 2.009 cost 0.00011
result: 0.99 2.0
```
**Explanation:**
- `d0` and `d1` are the two slopes of the cost. Each theta takes a small step in the opposite direction.
- First step: the mean error is -6, so `t0` becomes 0 + 0.1 × 6 = 0.6.
- `step % 40 == 0` is True one time every 40 steps, so we do not print 200 lines.
- The cost goes from 41 to almost 0, and the result is near 1 and 2: the hidden rule.
**New syntax**

- `t0 -= rate * d0` means `t0 = t0 - rate * d0`.
- `step % 40 == 0` is True for 0, 40, 80... The sign `%` gives what is left after the division. So the program prints one time every 40 steps.
Nobody told the program "1 + 2x". It found it from four examples.
#### Update both at the same time
Compute both derivatives **first**, then change both thetas. If you change theta0 and then use the new value to compute the step of theta1, you have a bug. It is hard to see, because the result is only a little wrong. This is why the subject uses tmp0 and tmp1.
#### One step by hand
Two cars only: x = 1 costs 3, and x = 2 costs 5. We start with `t0 = 0` and `t1 = 0`, and the learning rate is 0.1.
```text
1. guesses        0 and 0
2. errors         0 - 3 = -3      0 - 5 = -5
3. d0             (-3 + -5) / 2          = -4
   d1             (-3 × 1 + -5 × 2) / 2  = -6.5
4. new t0         0 - 0.1 × -4    = 0.4
   new t1         0 - 0.1 × -6.5  = 0.65
```
The guesses were too low, so both parameters went up. Check that the cost is smaller:

**Example 2: check one step**
```python
import numpy as np

x, y = np.array([1, 2]), np.array([3, 5])

def cost(t0, t1):
    return ((t0 + t1 * x - y) ** 2).mean()

print("before:", cost(0, 0))
print("after: ", round(cost(0.4, 0.65), 2))
```
```output
before: 17.0
after:  7.35
```
**Explanation:**
- With 0 and 0, the guesses are 0. The errors are -3 and -5, so the cost is (9 + 25) / 2 = 17.
- After one step, the cost is 7.35. It is smaller, so the step was in the good direction.
One step is not enough, but the direction is right. The program only does this again and again.
#### When do you use it?
| Model | Gradient descent? |
|---|---|
| linear and logistic regression | yes |
| every neural network, and the language models | yes |
| decision trees, random forests | no, they learn by asking questions about the features |

You need three things: parameters that are numbers, a cost, and the slope of this cost. If you have them, gradient descent can work.
### solved
Do one step by hand. The data is one point: x = 2, y = 10. Start with t0 = 0 and t1 = 0, and a learning rate of 0.1.
```begin
x, y = 2, 10
rate = 0.1

# write your code here
```
### plan
1. **Guess:** 0 + 0 × 2 = 0.
2. **Error:** 0 − 10 = −10. The guess is too low.
3. **Gradient:** for t0 it is −10. For t1 it is −10 × 2 = −20.
4. **Move:** t0 = 0 − 0.1 × (−10) = 1, and t1 = 0 − 0.1 × (−20) = 2.
5. **Check:** the new guess is 1 + 2 × 2 = 5. It was 0, and the goal is 10. We are closer.
### solution
```python
# the only point of the data
x, y = 2, 10
# the two parameters start at 0
t0 = t1 = 0
# the learning rate
rate = 0.1

# four steps
for step in range(4):
    # the guess of the model now
    guess = t0 + t1 * x
    # how wrong it is
    error = guess - y
    # look at the progress
    print(f"step {step}: guess {guess:.2f}, error {error:.2f}")
    # the two slopes: the second one is multiplied by x
    d0, d1 = error, error * x
    # move the two parameters in the opposite direction
    t0, t1 = t0 - rate * d0, t1 - rate * d1
```
```output
step 0: guess 0.00, error -10.00
step 1: guess 5.00, error -5.00
step 2: guess 7.50, error -2.50
step 3: guess 8.75, error -1.25
```
**New syntax:** `t0, t1 = new0, new1` changes both at the same time. Python first calculates **everything on the right**, with the old values. Then it saves the two results. So you do not need tmp0 and tmp1.
The error is divided by 2 at each step.
### practice
Write `train(x, y, rate, steps)`. Start both thetas at 0, do gradient descent, and return `(theta0, theta1)`.

This function goes directly into your project. Take your time.
```starter
import numpy as np

def train(x, y, rate, steps):
    pass


x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([5.0, 4.0, 3.0, 2.0])
print(train(x, y, 0.1, 1000))
```
```tests
import numpy as np
x, y = np.array([0.0, 1, 2, 3]), np.array([5.0, 4, 3, 2])
r = train(x, y, 0.1, 1)
assert r is not None, "train returns nothing yet."
assert abs(r[0] - .35) < 1e-9, f"After one step, theta0 should be 0.35, but it is {r[0]}."
assert abs(r[1] - .4) < 1e-9, f"After one step, theta1 should be 0.4, but it is {r[1]}. Do you compute both derivatives before changing the thetas?"
r = train(x, y, 0.1, 2000)
assert abs(r[0] - 5) < 1e-3 and abs(r[1] + 1) < 1e-3, f"After 2000 steps you should be near (5, -1), but you are at {r}."
```
### hints
- The body of the loop has five lines: error, two derivatives, two updates.
- The minus sign is important. With a plus, the cost goes up.
- Put `return` after the loop, not inside it.
### quiz
? In which direction do you move the parameters?
+ the opposite of the gradient
- the direction of the gradient
- always to 0
@ The algorithm
> The gradient points up, and you want to go down.
? What does `(1/m) × Σ` mean in the formula?
+ an average over all the cars
- the sum of the thetas
- the learning rate
@ The formula of the subject
> Σ is the sum over the cars, and m is the number of cars.
? Why does the subject use tmp0 and tmp1?
+ to change both thetas at the same time
- to save memory
- to keep the old prices
@ Update both at the same time
> If theta0 changes first, the step of theta1 is computed with a wrong value.
### summary
Look at the slope of the cost, take a small step down, and repeat. This is how almost every model learns.
#### What to remember
- New theta = theta − learning rate × gradient.
- The minus is there because the gradient points up, and you want to go down.
- Calculate all the gradients first, then change all the thetas at the same time.

## Learning rate
### level
very important
### overview
The **learning rate** is the size of the steps in gradient descent. You choose it, so it is a hyperparameter.

- too small: the training is correct but very slow
- too big: the steps jump over the bottom, and the error grows until it explodes
### course
#### Watch the three cases
**Example 1: three learning rates**
```python
def descend(rate, steps=8):
    x = 10.0
    path = [x]
    for _ in range(steps):
        x = x - rate * 2 * x
        path.append(round(x, 2))
    return path

print("small 0.01", descend(0.01))
print("good  0.3 ", descend(0.3))
print("big   1.1 ", descend(1.1))
```
```output
small 0.01 [10.0, 9.8, 9.6, 9.41, 9.22, 9.04, 8.86, 8.68, 8.51]
good  0.3  [10.0, 4.0, 1.6, 0.64, 0.26, 0.1, 0.04, 0.02, 0.01]
big   1.1  [10.0, -12.0, 14.4, -17.28, 20.74, -24.88, 29.86, -35.83, 43.0]
```
**Explanation:**
- With 0.01, x goes from 10 to 8.51 in 8 steps. It works, but it is very slow.
- With 0.3, x is almost 0 after 8 steps. This is a good rate.
- With 1.1, each step jumps over the bottom and lands farther: 10, -12, 14.4. The training explodes.
**New syntax:** in `for _ in range(steps)`, the name `_` says: "I do not use this value, I only want to repeat". `path[-1]` would be the last value of the list.
With 1.1, the value changes sign at each step and moves further away.
#### How to recognize the problem
| What you see | Reason | What to do |
|---|---|---|
| the cost goes down very slowly | too small | multiply it by 3 |
| the cost goes up, or you see `nan` or `inf` | too big | divide it by 10 |
| the cost goes down, then becomes flat | it is good | stop there |
#### How to choose
Try values that grow by about 3 each time: 0.001, 0.003, 0.01, 0.03, 0.1, 0.3. Take the biggest one that still goes down smoothly.
#### Your project has a trap
With the mileage in km, x is around 100000. The gradient for theta1 is then gigantic, and even a rate of 0.01 explodes at once. Do not fix this with a tiny learning rate. The right answer is **feature scaling**, two lessons from here.

**Example 2: the cost explodes**
```python
import numpy as np

km = np.array([20000.0, 90000.0, 150000.0])
price = np.array([9100.0, 6350.0, 4300.0])
t0 = t1 = 0.0
for step in range(4):
    error = t0 + t1 * km - price
    print(step, "cost", (error ** 2).mean())
    t0, t1 = t0 - 0.01 * error.mean(), t1 - 0.01 * (error * km).mean()
```
```output
0 cost 47207500.0
1 cost 2.245550688551158e+23
2 cost 2.3977490780377982e+39
3 cost 2.5602631330226297e+55
```
**Explanation:**
- `e+23` means: move the point 23 places to the right. It is a gigantic number.
- The cost must go down. Here it grows at each step, because the km are too big for this learning rate.
### solved
Test several learning rates on the same data, and keep the one with the smallest cost after 50 steps.
```begin
import numpy as np

x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([5.0, 4.0, 3.0, 2.0])

def final_cost(rate, steps=50):
    pass          # write your code here, in place of pass


# try it
for rate in [0.001, 0.01, 0.1, 0.3, 0.6]:
    print(rate, final_cost(rate))
```
### plan
1. **Make the training a function** of the rate, so I can call it many times.
2. **Return the final cost,** because this is what I compare.
3. **A rate that explodes** gives a huge number, so it loses automatically.
4. **Use the same number of steps** for all of them, or the comparison is not fair.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the inputs
x = np.array([0.0, 1.0, 2.0, 3.0])
# the right answers
y = np.array([5.0, 4.0, 3.0, 2.0])

# train with this rate, and return the cost at the end
def final_cost(rate, steps=50):
    # start again from 0 for each rate
    t0 = t1 = 0.0
    # repeat the training step
    for _ in range(steps):
        # the errors of all the points
        e = t0 + t1 * x - y
        # move the two parameters
        t0, t1 = t0 - rate * e.mean(), t1 - rate * (e * x).mean()
    # the mean squared error after the training
    return ((t0 + t1 * x - y) ** 2).mean()

# the rates to compare
for rate in [0.001, 0.01, 0.1, 0.3, 0.6]:
    # the best rate gives the smallest cost
    print(rate, final_cost(rate))
```
```output
0.001 11.153241075272422
0.01 5.499867558809424
0.1 0.35613907454910293
0.3 0.0006364818373434116
0.6 1.0497006473308568e+19
```
### practice
Write `judge(costs)`. It receives the list of costs seen during a training, and returns:

- `"too big"` if the last cost is higher than the first one
- `"too small"` if the last cost is still more than half of the first one
- `"good"` in the other cases
```starter
def judge(costs):
    pass


print(judge([100, 250, 900]))
print(judge([100, 99, 98]))
print(judge([100, 30, 4, 1]))
```
```tests
assert judge([100, 250, 900]) == "too big", 'judge([100, 250, 900]) should be "too big".'
assert judge([100, 99, 98]) == "too small", 'judge([100, 99, 98]) should be "too small".'
assert judge([100, 30, 4, 1]) == "good", 'judge([100, 30, 4, 1]) should be "good".'
assert judge([10, 50, 3]) == "good", "Compare the last cost with the first one. The ones in the middle do not matter."
assert judge([10, 5]) == "good", "Exactly half is not more than half."
```
### hints
- Compare `costs[-1]` with `costs[0]`.
- The order of the tests matters: check "too big" first.
### quiz
? The cost goes up, and then you see `nan`. What is wrong?
+ the learning rate is too big
- the learning rate is too small
- there are not enough epochs
@ How to recognize the problem
> The steps jump over the bottom. Divide the rate by 10.
? The cost goes down, but very slowly. What do you try?
+ a rate 3 times bigger
- a rate 10 times smaller
- other data
@ How to recognize the problem
> The steps are too small.
? With the mileage in km, even a rate of 0.01 explodes. What is the right repair?
+ scale the mileage
- use a tiny learning rate
- remove the cars with a big mileage
@ Your project has a trap
> The mileage is around 100000, so the gradient is gigantic.
### summary
The learning rate is the size of each step. It is the first number to check when a training goes wrong.
#### What to remember
- Too small: the cost goes down, but very slowly.
- Too big: the cost goes up, and then you see `nan`. Divide the rate by 10.
- If every rate fails, the features are probably not on a small scale.

## Epochs and convergence
### level
good to know
### overview
An **epoch** is one pass over all the data. In your project, each step of gradient descent uses all the cars, so one step is one epoch.

**Convergence** is the moment when more training changes almost nothing. You are at the bottom of the bowl.
### course
#### The cost falls fast, then slowly
**Example 1: draw the cost of each epoch**
```python
import numpy as np
import matplotlib.pyplot as plt

x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([5.2, 3.9, 3.1, 1.8])
t0 = t1 = 0.0
costs = []
for epoch in range(100):
    e = t0 + t1 * x - y
    costs.append((e ** 2).mean())
    t0, t1 = t0 - 0.1 * e.mean(), t1 - 0.1 * (e * x).mean()

plt.plot(costs)
plt.xlabel("Epoch")
plt.ylabel("Cost")
plt.show()
print("first", round(costs[0], 3), "last", round(costs[-1], 5))
```
```output
first 13.775 last 0.03232
picture: epochs-and-convergence-1.png | draw the cost of each epoch
```
**Explanation:**
- `costs.append(...)` keeps the cost of each epoch, and `plt.plot(costs)` draws them.
- The curve falls fast at the start, then it becomes flat.
- The cost goes from 13.775 to 0.032.
This chart is the **learning curve**. Always draw it: it is the best tool to see if the training works.

Look at the last cost. It is not 0, and it never will be, because the points are not perfectly on a line. This is normal.
#### When to stop
- **A fixed number of epochs.** Simple. Take enough, then check that the curve is flat at the end.
- **Stop when it does not improve.** Compare the cost with the one before. If the difference is tiny, stop.

**Example 2: stop when nothing changes**
```python
costs = [10.0, 4.0, 2.0, 1.9, 1.8999999]
tolerance = 1e-4
for i in range(1, len(costs)):
    change = costs[i - 1] - costs[i]
    print(i, change)
    if abs(change) < tolerance:
        print("converged at", i)
        break
```
```output
1 6.0
2 2.0
3 0.10000000000000009
4 9.999999983634211e-08
converged at 4
```
**Explanation:**
- `change` is the old cost minus the new one: 10 - 4 = 6, then 2, then 0.1.
- `9.99e-08` is 0.0000000999. It is smaller than the tolerance 0.0001.
- So `break` stops the loop at 4: the training has converged.
**New syntax**

- `range(1, len(costs))` starts at 1, because the first cost has nothing before it.
- `costs[i - 1]` is the value just before `costs[i]`.
- `1e-4` is 0.0001.
- `break` stops the loop immediately, like in C.
### solved
A training starts with a cost of 1000 and each epoch divides it by 2. How many epochs do you need to go below 1?
```begin
cost = 1000

# write your code here
```
### plan
1. **Follow it:** 1000, 500, 250... I could count by hand.
2. **I do not know the number of turns before,** so I need a `while`, not a `for`.
3. **Condition:** continue while the cost is 1 or more.
4. **Check:** 2¹⁰ = 1024, so 10 divisions are enough. The answer must be 10.
### solution
```python
# the cost at the start
cost = 1000
# no epoch yet
epochs = 0
# continue while the cost is not below 1
while cost >= 1:
    # one epoch divides the cost by 2
    cost = cost / 2
    # count it
    epochs += 1
# how many epochs, and the last cost
print(epochs, cost)
```
```output
10 0.9765625
```
### practice
Improve your training so that it stops alone. Write `train(x, y, rate, max_epochs, tolerance)`.

- at each epoch, compute the cost before the update
- if the cost changed by less than `tolerance` since the epoch before, stop
- return `(theta0, theta1, costs)`, where `costs` is the list of all the costs
```starter
import numpy as np

def train(x, y, rate, max_epochs=10000, tolerance=1e-9):
    pass


x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([5.0, 4.0, 3.0, 2.0])
result = train(x, y, 0.1)
if result:
    t0, t1, costs = result
    print(t0, t1, len(costs), "epochs")
```
```tests
import numpy as np
x, y = np.array([0.0, 1, 2, 3]), np.array([5.0, 4, 3, 2])
r = train(x, y, 0.1, 10000, 1e-9)
assert r is not None and len(r) == 3, "Return three things: theta0, theta1 and costs."
t0, t1, c = r
assert abs(c[0] - 13.5) < 1e-9, f"The first cost, with both thetas at 0, should be 13.5, but it is {c[0]}."
assert abs(t0 - 5) < 1e-2 and abs(t1 + 1) < 1e-2, f"The result should be near (5, -1), but it is ({t0}, {t1})."
assert len(c) < 2000, f"The training should stop alone, but it did {len(c)} epochs."
assert len(train(x, y, 0.1, 5, 1e-9)[2]) == 5, "It must never do more than max_epochs."
assert len(train(x, y, 0.1, 10000, 1e-3)[2]) < len(c), "A bigger tolerance should stop earlier."
```
### hints
- Append the cost to `costs`, then compare `costs[-1]` with `costs[-2]`.
- At the first epoch there is no cost before. Test `len(costs) > 1` first.
- `break` leaves the loop.
### quiz
? The cost becomes flat, but it is not 0. Is this a problem?
+ no, the points are not perfectly on a line
- yes, the training must continue until 0
- yes, the learning rate is negative
@ The cost falls fast, then slowly
> The best line still has some error.
? What is the learning curve?
+ the cost at each epoch
- the price for each mileage
- the learning rate at each step
@ The cost falls fast, then slowly
> Always draw it. It is the best tool to see if the training works.
? What is a good moment to stop?
+ when the cost almost does not change any more
- after the first epoch
- when theta0 is 0
@ When to stop
> This is the convergence: you are at the bottom.
### summary
One epoch is one pass over all the data. Convergence is the moment when more training changes almost nothing.
#### What to remember
- Draw the cost at each epoch: this is the learning curve.
- Stop when the curve is flat.
- A flat cost that is not 0 is normal: real points are never perfectly on a line.

## Feature scaling (normalization)
### level
very important
### overview
**Feature scaling** puts the features on a small, similar scale, for example from 0 to 1. The information is the same, only the unit changes.

Without it, gradient descent explodes on your car data, because the mileage is around 100000. This is **the** difficult point of the project.
### course
#### Why do we need it?
A car has 60000 km and 4 years. The two numbers do not have the same size at all. In the gradient, the error is multiplied by the feature. So the gradient of the km is thousands of times bigger than the gradient of the age:

**Example 1: two features with different sizes**
```python
import numpy as np

km = np.array([20000.0, 90000.0, 150000.0])
age = np.array([1.0, 6.0, 9.0])
error = np.array([-900.0, -600.0, -400.0])

def scale(v):
    return (v - v.mean()) / v.std()

print("before:", (error * km).mean().round(), (error * age).mean().round())
print("after: ", (error * scale(km)).mean().round(), (error * scale(age)).mean().round())
```
```output
before: -44000000.0 -2700.0
after:  205.0 205.0
```
**Explanation:**
- Before: the gradient of the km is -44 million, and the one of the age is only -2700.
- `scale` subtracts the mean and divides by the std.
- After: the two gradients are 205. Now one learning rate is good for both.
There is only **one** learning rate for both. If it is good for the km, the age almost does not move. If it is good for the age, the km explodes. After the scaling, one learning rate is good for both.
#### Two common ways
| Name | Formula | Result |
|---|---|---|
| Min-max | `(x - min) / (max - min)` | between 0 and 1 |
| Standardization | `(x - mean) / std` | mean 0, std 1 |

**Example 2: two ways to scale**
```python
import numpy as np

km = np.array([20000.0, 90000.0, 150000.0])
print((km - km.min()) / (km.max() - km.min()))
print((km - km.mean()) / km.std())
```
```output
[0.         0.53846154 1.        ]
[-1.25491161  0.06274558  1.19216603]
```
**Explanation:**
- First way: the smallest value becomes 0 and the biggest becomes 1. For 90000: (90000 - 20000) / 130000 = 0.54.
- Second way: the values are around 0. Negative means under the mean, and positive means over it.
#### Now the training works
**Example 3: train with the scaled km**
```python
import numpy as np

km = np.array([20000.0, 90000.0, 150000.0])
price = np.array([9100.0, 6350.0, 4300.0])
x = (km - km.mean()) / km.std()

t0 = t1 = 0.0
for _ in range(500):
    e = t0 + t1 * x - price
    t0, t1 = t0 - 0.1 * e.mean(), t1 - 0.1 * (e * x).mean()
print("thetas for the scaled x:", round(t0, 2), round(t1, 2))
```
```output
thetas for the scaled x: 6583.33 -1964.98
```
**Explanation:**
- `x` is now around 0, so a learning rate of 0.1 works.
- 6583.33 is the mean price: it is the guess for a car with the mean km.
- -1964.98 is the change of the price for one std of km.
#### The trap: come back to km
These thetas are for the **scaled** x. If you use them with a mileage in km, the price is absurd. The subject wants `theta0 + theta1 * mileage`, with a normal mileage. So convert the thetas. Replace x by its formula:
```text
price = t0 + t1 × (km - mean) / std
      = (t0 - t1 × mean / std)  +  (t1 / std) × km

theta1 = t1 / std
theta0 = t0 - theta1 × mean
```
**Example 4: go back to real km**
```python
mean, std = 86666.67, 53124.59
t0, t1 = 6583.33, -1964.98
theta1 = t1 / std
theta0 = t0 - theta1 * mean
print(theta0, theta1)
print("price at 90000 km:", theta0 + theta1 * 90000)
```
```output
9788.969294658085 -0.036988144284972366
price at 90000 km: 6460.036309010573
```
**Explanation:**
- `theta1 = t1 / std` gives the change for 1 km: -1964.98 / 53124.59 = -0.037.
- `theta0` moves back to 0 km: 9789.
- Now you can use the real km: for 90000 km, the price is 6460.
#### When do you use it?
| Model | Scale the features? |
|---|---|
| everything trained with gradient descent | yes |
| neural networks, images too | yes: the pixels go from 0–255 to small numbers |
| models that compare distances, like k-nearest neighbours | yes, or the biggest feature decides alone |
| decision trees and random forests | no, they look at one feature at a time |

**Which one of the two?** Take standardization if you do not know. Take min-max when the limits are clear, like pixels from 0 to 255.
#### The rule that people forget
Calculate the mean and the std on the **training data** only, and save them. For a new car, use the **same** two numbers. Do not calculate new ones: with one car, the std is 0.
### solved
Scale [10, 20, 40] with min-max. Then scale a new value, 30, in the same way.
```begin
data = [10, 20, 40]

def scale(v):
    pass          # write your code here, in place of pass


# try it
print([round(scale(v), 2) for v in data])
print(round(scale(30), 2))
```
### plan
1. **min = 10, max = 40,** so the size is 30.
2. **Formula:** (10−10)/30 = 0, (20−10)/30 = 0.33, (40−10)/30 = 1.
3. **For the new value,** use the **same** min and max: (30−10)/30 = 0.67. Never compute them again with the new data, or the model receives numbers that have another meaning.
### solution
```python
# the training data
data = [10, 20, 40]
# the smallest and the biggest value of the training data
low, high = min(data), max(data)

# scale one value
def scale(v):
    # how far it is from low, compared with the full distance
    return (v - low) / (high - low)

# the smallest gives 0, the biggest gives 1
print([round(scale(v), 2) for v in data])
# a new value uses the same low and high
print(round(scale(30), 2))
```
```output
[0.0, 0.33, 1.0]
0.67
```
### practice
Write `train_cars(km, price)`. It returns `(theta0, theta1)` for **normal** km.

1. Scale the km with the mean and the std.
2. Do gradient descent (rate 0.1, 1000 epochs).
3. Convert the thetas back to km.
```starter
import numpy as np
import pandas as pd

def train_cars(km, price):
    pass


df = pd.read_csv("cars.csv")
km = df["km"].to_numpy(dtype=float)
price = df["price"].to_numpy(dtype=float)
print(train_cars(km, price))
```
```tests
import numpy as np, pandas as pd
d = pd.read_csv("cars.csv"); a, b = d["km"].to_numpy(float), d["price"].to_numpy(float)
r = train_cars(a, b)
assert r is not None, "train_cars returns nothing yet."
s, i = np.polyfit(a, b, 1)
assert np.all(np.isfinite(r)), "The result is nan or inf. Scale the km before the training."
assert abs(r[1] - s) < 1e-4, f"theta1 should be about {s:.4f}, but it is {r[1]:.4f}. Did you divide by the std at the end?"
assert abs(r[0] - i) < 5, f"theta0 should be about {i:.0f}, but it is {r[0]:.0f}. Use theta0 = t0 - theta1 * mean."
r = train_cars(np.array([1000.0, 2000, 3000]), np.array([10.0, 20, 30]))
assert abs(r[1] - .01) < 1e-5 and abs(r[0]) < 1e-3, "It must work with other data too."
```
### hints
- Keep `mean` and `std` in variables, because you need them again at the end.
- Use the same loop as in the gradient descent lesson, with the scaled x.
- The two last lines are the conversion from the course.
### quiz
? After standardization, what are the mean and the std?
+ mean 0 and std 1
- mean 1 and std 0
- between 0 and 1
@ Two common ways
> `(x - mean) / std`. Min-max is the one that gives values between 0 and 1.
? What does scaling change in your data?
+ only the unit, the information is the same
- it removes the strange values
- it makes the points a perfect line
@ Now the training works
> But the gradient is no longer gigantic, so the training works.
? You trained with the scaled mileage. What must you do before you save the thetas?
+ convert them back to normal km
- multiply them by 100
- nothing
@ The trap: come back to km
> With a normal mileage, the thetas of the scaled x give an absurd price.
### summary
Put the features on a small and similar scale before the training. Else the gradient is gigantic and the training explodes.
#### What to remember
- Min-max: `(x - min) / (max - min)` gives values from 0 to 1.
- Standardization: `(x - mean) / std` gives a mean of 0 and a std of 1.
- Only the unit changes, and not the information.
- After the training, convert the thetas back to normal km. Or save the scale and use it for each new value.

## R² score
### level
important
### overview
**R²** ("R squared") says how good a regression is, on a scale that everybody understands.

- **1:** perfect
- **0:** no better than always answering the average
- **negative:** worse than the average

The bonus of your project asks for a program that measures the precision. R² is a good answer.
### course
#### The idea: compare with a lazy model
The lazy model ignores the mileage and always answers the average price. How much of its error does your model remove?
```text
R² = 1 - (squared errors of my model) / (squared errors of the average)
```
**Example: compare with a lazy model**
```python
import numpy as np

real = np.array([9100.0, 6350.0, 4300.0])
guess = np.array([9160.0, 6570.0, 4350.0])

mine = ((real - guess) ** 2).sum()
lazy = ((real - real.mean()) ** 2).sum()
print("mine", mine, "lazy", lazy)
print("R2", 1 - mine / lazy)
```
```output
mine 54500.0 lazy 11601666.666666668
R2 0.9953023990805918
```
**Explanation:**
- `mine` is the sum of the squares of my errors: 3600 + 48400 + 2500 = 54500.
- `lazy` is the same sum for a model that always says the mean price. It is much bigger.
- R² = 1 - 54500 / 11601667 = 0.995. Near 1 is very good.
#### Why not only the MSE?
An MSE of 50000: is it good? You cannot know without the unit and the size of the prices. R² has no unit, so an R² of 0.95 is always easy to read: the model explains 95% of the changes in the price.
#### Be careful
- A high R² on the training data does not prove that the model is good on **new** data. You will learn how to test this in the next project.
- R² is not a percentage of right answers.
- A low R² is not always your fault. Maybe the price depends on things that are not in the data, like the age or the brand.
### solved
The real values are [1, 2, 3]. A model guesses [1, 2, 6]. Compute R² and explain it.
```begin
real = [1, 2, 3]
guess = [1, 2, 6]

# write your code here
```
### plan
1. **My errors:** 0, 0, 3. The sum of the squares is 9.
2. **The lazy model** answers the average, 2. Its errors: −1, 0, 1. The sum of the squares is 2.
3. **R²** = 1 − 9 / 2 = −3.5.
4. **Meaning:** negative, so this model is worse than always answering 2. One very bad guess is enough.
### solution
```python
# the real values
real = [1, 2, 3]
# the guesses
guess = [1, 2, 6]

# the average of the real values
average = sum(real) / len(real)
# the squared errors of the model
mine = sum((r - g) ** 2 for r, g in zip(real, guess))
# the squared errors if we always guess the average
lazy = sum((r - average) ** 2 for r in real)
# 1 is perfect, 0 is like the average, below 0 is worse
print(1 - mine / lazy)
```
```output
-3.5
```
### practice
Write `r2(real, guess)` for NumPy arrays.

Then compute `score`: the R² on `cars.csv` of the model with theta0 = 10000 and theta1 = −0.038.
```starter
import numpy as np
import pandas as pd

def r2(real, guess):
    pass


df = pd.read_csv("cars.csv")
score = None
print(score)
```
```tests
import numpy as np
a = np.array([1.0, 2, 3])
r = r2(a, a)
assert r is not None and abs(r - 1) < 1e-12, f"A perfect model must have 1. You have {r}."
assert abs(r2(a, np.full(3, 2.0))) < 1e-12, "Always answering the average must give 0."
assert abs(r2(a, np.array([1.0, 2, 6])) + 3.5) < 1e-9, "r2([1, 2, 3], [1, 2, 6]) should be -3.5."
import pandas as pd
d = pd.read_csv("cars.csv"); y = d["price"]; g = 10000 - .038 * d["km"]
want = 1 - ((y - g) ** 2).sum() / ((y - y.mean()) ** 2).sum()
assert score is not None, "Compute score."
assert abs(score - want) < 1e-9, f"score should be about {want:.4f}, but it is {score}. The real prices come first."
```
### hints
- The average in the lazy model is the average of the **real** values.
- Compute the guesses first: `10000 - 0.038 * df["km"]`.
### quiz
? What does an R² of 0 mean?
+ the model is no better than the average price
- the model is perfect
- the model is always wrong
@ The idea: compare with a lazy model
> R² compares your error with the error of a lazy model that always says the average.
? Why is R² easier to read than the MSE?
+ it has no unit
- it is always bigger
- it uses fewer cars
@ Why not only the MSE?
> An MSE of 50000 says nothing without the unit and the size of the prices.
? R² is 0.9 on the training data. What does it prove about new data?
+ nothing yet
- 90% of the new prices will be right
- the model is ready
@ Be careful
> R² is not a percentage of right answers, and you must test on new data.
### summary
R² compares your model with a lazy model that always answers the average. It has no unit, so it is easy to read.
#### What to remember
- 1 is perfect, 0 is no better than the average, and negative is worse than the average.
- It is not a percentage of right answers.
- A good R² on the training data proves nothing about new data.
