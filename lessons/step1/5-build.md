# ft_linear_regression :: build

## Read and plot the dataset
### level
important
### overview
First task of the project: load the data that comes with the subject, check it, and look at it.

These pages guide you, but they do not give you the final program. At your evaluation you must explain every line, so write it yourself.
### course
#### Prepare the folder
```text
01-ft_linear_regression/project/
    data.csv        from the subject
    model.py        functions that both programs use
    train.py
    predict.py
```
Create the venv, install `numpy` and `matplotlib`, and add a `.gitignore`.
#### Questions to answer before any training
1. How many rows are there? Are some values missing or impossible, like a negative price?
2. What are the smallest and the biggest values?
3. On the chart, do the points look like a line? Does it go up or down?
4. Is there a point far from all the others?
#### What can go wrong
Your evaluator will try to break your program: no file, an empty file, a text in place of a number. Decide what happens in each case, and show a clear message, never a long error.
### solved
Check a small dataset and count the bad rows, without crashing.
```begin
rows = [("60000", "7700"), ("abc", "5000"), ("20000", "-10"), ("90000", "6350")]
good, bad = [], 0

# write your code here
```
### plan
1. **What is a bad row?** A value that is not a number, or a negative one.
2. **Test each row alone,** so one bad row does not stop the others.
3. **Tell the user** how many rows were ignored. Never hide it.
### solution
```python
# the rows, as text like in a file
rows = [("60000", "7700"), ("abc", "5000"), ("20000", "-10"), ("90000", "6350")]

# the good rows, and a counter of the bad ones
good, bad = [], 0
# take the rows one by one
for km, price in rows:
    # try this, it can fail
    try:
        # text into numbers
        km, price = float(km), float(price)
    # the text is not a number
    except ValueError:
        # count a bad row
        bad += 1
        # go to the next row
        continue
    # is one of the numbers negative?
    if km < 0 or price < 0:
        # count a bad row
        bad += 1
        # go to the next row
        continue
    # this row is good, keep it
    good.append((km, price))

# the good rows
print(good)
# how many were bad
print(f"{bad} rows ignored")
```
```output
[(60000.0, 7700.0), (90000.0, 6350.0)]
2 rows ignored
```
**New syntax**

- `good, bad = [], 0` creates two variables on one line: an empty list and the number 0.
- `continue` leaves this row and goes to the next one, like in C.
- `good.append((km, price))` has two pairs of parentheses. The inside pair makes a tuple, so the list gets **one** element with two values.
### practice
Write `load_data(path)` for your project. It returns `(kms, prices)`, two lists of floats.

If the file does not exist, or if it has no valid row, raise a `ValueError` with a clear message. Ignore the bad rows.
```starter
import csv

def load_data(path):
    pass


print(load_data("cars.csv"))
```
```tests
def put(name, text):
    with open(name, "w") as f: f.write(text)
    return name
r = load_data("cars.csv")
assert r is not None and len(r[0]) == len(r[1]) == 10, "cars.csv has 10 good rows."
r = load_data(put("a.csv", "km,price\n1,2\nabc,5\n3,-4\n5,6\n"))
assert [list(v) for v in r] == [[1.0, 5.0], [2.0, 6.0]], f"Bad rows must be ignored. You returned {r}."
for name in ["nothing-here.csv", put("b.csv", "km,price\n"), put("c.csv", "km,price\nx,y\n"), put("d.csv", "")]:
    try: load_data(name)
    except ValueError as e: assert str(e), "Give a message to your ValueError."
    else: raise AssertionError("A missing file, or a file with no valid row, must raise a ValueError.")
r = load_data(put("e.csv", "km,price\n1,2\n7\n"))
assert [list(v) for v in r] == [[1.0], [2.0]], "A row with a missing column must be ignored too."
```
### hints
- Catch `FileNotFoundError`, then raise your own `ValueError`.
- With `DictReader`, a missing column gives `None`. `float(None)` raises a `TypeError`, so catch both errors.
- After the loop, test whether your list is empty.
### quiz
? What do you do before any training?
+ look for missing or impossible values, and draw the points
- choose the learning rate
- save the thetas
@ Questions to answer before any training
> A chart shows a strange point in one second.
? Your evaluator gives an empty file. What should your program do?
+ show a clear message
- show the long Python error
- train with invented cars
@ What can go wrong
> Decide what happens in each bad case.
? What is `model.py` for in this project?
+ the functions that both programs use
- the data of the cars
- the chart
@ Prepare the folder
> So you write the hypothesis one time only.
### summary
Before any training, load the data, check it, and look at it. Many problems are visible on the first chart.
#### What to remember
- Look for missing values, impossible values and strange points.
- Decide what the program does with a missing, empty or broken file.
- Put the functions that the two programs share in one file.

## Write the training program with gradient descent
### level
very important
### overview
This is the main program. It reads the data, finds theta0 and theta1, and saves them.

You already wrote all the pieces in the lessons. Now you put them together.
### course
#### The plan of train.py
1. Load the data (`load_data`).
2. Scale the mileage.
3. Start with both thetas at 0 and do gradient descent.
4. Convert the thetas back to normal km.
5. Save them.
#### What the subject wants to see
- Use the formula of the subject, with tmp0 and tmp1 updated **at the same time**.
- `np.polyfit` does everything alone, so it is not allowed. But you can use it **once, for yourself**, to check your result.
#### How to find a bug
Print the cost every 100 epochs.

- It goes up: the sign or the learning rate is wrong.
- It does not move: the rate is too small, or you never update the thetas.
- It goes down but the line is far from the points: look at the conversion back to km.
### solved
Check that a gradient formula is right, by comparing it with small steps.
```begin
import numpy as np

x = np.array([0.0, 1.0, 2.0])
y = np.array([1.0, 3.0, 4.0])
t0, t1, h = 0.7, -0.4, 1e-6

# write your code here
```
### plan
1. **The formula says** a slope. A small step in the cost also gives a slope. Both must be almost equal.
2. **The cost here** is half of the MSE, because the subject removes the 2 of the derivative.
3. **Test at a random place,** not at the bottom, where everything is 0.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the inputs
x = np.array([0.0, 1.0, 2.0])
# the right answers
y = np.array([1.0, 3.0, 4.0])
# the cost for any pair of parameters
cost = lambda t0, t1: ((t0 + t1 * x - y) ** 2).mean() / 2

# a point to test, and a very small step
t0, t1, h = 0.7, -0.4, 1e-6
# the errors at this point
e = t0 + t1 * x - y
# the formula for theta0, then the same slope with a small step
print("theta0:", e.mean(), (cost(t0 + h, t1) - cost(t0, t1)) / h)
# the formula for theta1, then the same slope with a small step
print("theta1:", (e * x).mean(), (cost(t0, t1 + h) - cost(t0, t1)) / h)
```
```output
theta0: -2.3666666666666667 -2.3666661652654852
theta1: -3.633333333333333 -3.6333324997528393
```
**New syntax:** `cost = lambda t0, t1: ...` is a small function on one line, without `def` and without `return`. It is like the arrow function of TypeScript: `(t0, t1) => ...`.
### practice
Write `train(kms, prices)`. It receives two **lists**, as they come from `load_data`, and returns `(theta0, theta1)` for normal km.

One more difficult case: when all the cars have the same mileage, the std is 0 and you cannot divide. Then return the average price and a slope of 0.
```starter
import numpy as np

def train(kms, prices, rate=0.1, epochs=1000):
    pass


print(train([20000, 60000, 90000, 150000], [9100, 7700, 6350, 4300]))
```
```tests
import numpy as np
assert "polyfit" not in code and "lstsq" not in code and "sklearn" not in code, "Write the gradient descent yourself."
k, p = [20000, 60000, 90000, 150000], [9100, 7700, 6350, 4300]
r = train(k, p)
assert r is not None, "train returns nothing yet."
s, i = np.polyfit(k, p, 1)
assert np.all(np.isfinite(r)), "The result is nan or inf. Did you scale the km?"
assert abs(r[1] - s) < 1e-4 and abs(r[0] - i) < 5, f"The result should be about ({i:.0f}, {s:.4f}), but it is ({r[0]:.0f}, {r[1]:.4f})."
r = train([5, 5, 5], [10, 20, 30])
assert np.all(np.isfinite(r)) and abs(r[0] + r[1] * 5 - 20) < 1e-6 and r[1] == 0, "With the same km everywhere, return the average price and 0."
```
### hints
- Turn the lists into arrays first: `np.array(kms, dtype=float)`.
- Test `if std == 0` before you scale.
- The rest is the `train_cars` exercise from the feature scaling lesson.
### quiz
? What comes just after the gradient descent?
+ convert the thetas back to normal km
- scale the mileage
- load the data again
@ The plan of train.py
> Then save them.
? Why is `np.polyfit` not allowed?
+ it does everything alone
- it is too slow
- it gives a wrong line
@ What the subject wants to see
> But you can use it once, for yourself, to check your result.
? The cost goes down, but the line is far from the points. Where do you look?
+ at the conversion back to km
- at the name of the file
- at the number of epochs
@ How to find a bug
> The training worked, so the mistake is after it.
### summary
The program puts all the pieces in order: read, scale, train, convert the thetas back, save.
#### What to remember
- The two thetas start at 0, and change at the same time.
- Print the cost sometimes: it must go down.
- If the cost goes down but the line is wrong, look at the conversion back to km.
- Write the algorithm yourself. Use `np.polyfit` only to check.

## Save theta0 and theta1 to a file
### level
important
### overview
The training and the prediction are two separate programs. The file is the only thing that connects them.
### course
#### What to save
Only the two thetas for normal km. If you save the scaled ones, you must also save the mean and the std. Converting before is simpler and safer.
#### Difficult cases
- No file yet: the prediction must use 0 and 0.
- A damaged file: show a message, do not crash.
- `nan`: never save it. It means that the training failed.

**Example: is it a normal number?**
```python
import math
print(math.isfinite(7680.5), math.isfinite(float("nan")), math.isfinite(float("inf")))
```
```output
True False False
```
**Explanation:**
- 7680.5 is a normal number, so the answer is True.
- `nan` and `inf` are not, so False. Do this test before you save your thetas.
`nan` means "not a number", for example the result of an impossible calculation. `inf` means a number without limit. `math.isfinite(x)` is True only for a normal number.
### solved
Read a settings file that may be damaged.
```begin
import json

def read_settings(path):
    pass          # write your code here, in place of pass


# try it
with open("bad.json", "w") as f:
    f.write("{oops")            # a damaged file
print(read_settings("missing.json"))
print(read_settings("bad.json"))
```
### plan
1. **Two different problems:** the file is missing, or its content is not valid JSON.
2. **Missing** is normal, so use the default value.
3. **Damaged** is not normal, so tell the user.
### solution
```python
# to read and write JSON
import json

# path is the name of the file
def read_settings(path):
    # try this, it can fail
    try:
        # open the file to read it
        with open(path) as f:
            # JSON text becomes a Python dict
            return json.load(f)
    # the file does not exist
    except FileNotFoundError:
        # use the default settings
        return {"level": 1}
    # the file exists, but it is not good JSON
    except json.JSONDecodeError:
        # tell the user
        print(f"{path} is damaged. I use the default settings.")
        # use the default settings too
        return {"level": 1}

# make a damaged file for the test
with open("bad.json", "w") as f:
    # this is not JSON
    f.write("{oops")
# a file that does not exist
print(read_settings("missing.json"))
# the damaged file
print(read_settings("bad.json"))
```
```output
{'level': 1}
bad.json is damaged. I use the default settings.
{'level': 1}
```
### practice
Write the final version of `save_thetas` and `load_thetas`.

- `save_thetas` raises a `ValueError` if a theta is `nan` or infinite, and then it does not touch the file
- `load_thetas` returns `(0.0, 0.0)` when the file is missing
- `load_thetas` raises a `ValueError` when the file is damaged, or when a theta is missing
```starter
import json
import math

def save_thetas(path, theta0, theta1):
    pass


def load_thetas(path):
    pass


save_thetas("thetas.json", 9900.0, -0.037)
print(load_thetas("thetas.json"))
```
```tests
r = load_thetas("not-there.json")
assert r is not None and tuple(r) == (0, 0), f"With no file, return (0.0, 0.0). You returned {r}."
save_thetas("t.json", 5.5, -2.0)
assert tuple(load_thetas("t.json")) == (5.5, -2.0), f"load_thetas gives {load_thetas('t.json')} after saving 5.5 and -2.0."
for bad in (float("nan"), float("inf")):
    try: save_thetas("t.json", bad, 1.0)
    except ValueError: pass
    else: raise AssertionError("Saving nan or inf must raise a ValueError.")
assert tuple(load_thetas("t.json")) == (5.5, -2.0), "A refused save must not change the file. Test the values before you open it."
for text in ("{oops", '{"theta0": 1}', "", "[]"):
    with open("t.json", "w") as f: f.write(text)
    try: load_thetas("t.json")
    except ValueError: pass
    except Exception as e: raise AssertionError(f"With the content {text!r}, raise a ValueError, not a {type(e).__name__}.")
    else: raise AssertionError(f"With the content {text!r}, raise a ValueError.")
```
### hints
- `math.isfinite(x)` is False for `nan` and for infinite numbers.
- `json.JSONDecodeError` is already a kind of `ValueError`.
- A missing key raises a `KeyError`, and `[]["theta0"]` raises a `TypeError`. Catch both, and raise a `ValueError`.
### quiz
? Which thetas are the simplest to save?
+ the ones for normal km
- the scaled ones alone
- all the thetas of every epoch
@ What to save
> With the scaled ones, you must also save the mean and the std.
? The file does not exist yet. Which thetas does the prediction use?
+ 0 and 0
- 1 and 1
- random ones
@ Difficult cases
> The subject wants a guess of 0 before the training.
? theta1 is `nan` after the training. What do you do?
+ do not save it, the training failed
- save it as 0
- save it, the prediction will repair it
@ Difficult cases
> `math.isfinite` finds this problem.
### summary
The file is the only connection between the training program and the prediction program.
#### What to remember
- Save the thetas for normal km: then the prediction needs nothing else.
- If there is no file yet, use 0 and 0.
- Never save `nan` or `inf`. Test with `math.isfinite`.

## Write the program that asks for a mileage and gives a price
### level
important
### overview
The second program: ask for a mileage, load the thetas, print the estimated price. It is short, but people will use it, so it must accept bad input without crashing.
### course
#### Ask the user
`input()` waits for the user and always returns a **text**. On this page, a box appears under the code: write there what the user would type.

**Example 1: ask the user**
```python
name = input("Your name? ")
print("Hello", name)
```
```output
Your name? 60000
Hello 60000
```
**Explanation:**
- `input` shows the question and waits. What the user types goes in `name`.
- In this output the user typed 60000. Python accepts it, because every answer is a text.
#### Ask again until the answer is good
**Example 2: repeat until we get a number**
```python
while True:
    text = input("Mileage: ")
    try:
        km = float(text)
        break
    except ValueError:
        print("Please type a number.")
print("Thank you:", km)
```
```output
Mileage: 60000
Thank you: 60000.0
```
**Explanation:**
- `float(text)` works with 60000, so Python goes to `break` and leaves the loop.
- With a word like `abc`, it goes to `except`, prints the message and asks again.
- The result is 60000.0, because `float` makes a number with a point.
**New syntax:** `while True` repeats without end. Only `break` can leave it. If `float(text)` fails, Python jumps to `except`, so it never reaches `break`, and the question comes again.
Try it with two lines in the box: `abc`, then `60000`.
#### Decide before you code
- What if the mileage is negative?
- What if the estimated price is negative, for a car with 500000 km?
- What if the user presses Ctrl+C or Ctrl+D? In Python, these are `KeyboardInterrupt` and `EOFError`.
- `float("nan")` and `float("inf")` work without an error! Refuse them.
### solved
Ask for an age between 0 and 120, and ask again while the answer is wrong.
```begin
def ask_age():
    pass          # write your code here, in place of pass


# try it
print("You are", ask_age())
```
### plan
1. **Two kinds of wrong answers:** not a number, and a number out of the limits.
2. **A loop without a known number of turns:** `while True`, and `return` when it is good.
3. **Put it in a function,** so the main program stays simple.
### solution
```python
# a function that returns only a good age
def ask_age():
    # repeat until we return
    while True:
        # try this, it can fail
        try:
            # ask, and change the text into a whole number
            age = int(input("Age: "))
        # the text was not a number
        except ValueError:
            # explain what we want
            print("Please type a whole number.")
            # ask again
            continue
        # is it a possible age?
        if 0 <= age <= 120:
            # yes: leave the loop and the function
            return age
        # no: explain, and the loop asks again
        print("The age must be between 0 and 120.")

# use the function
print("You are", ask_age())
```
```output
Age: ten
Please type a whole number.
Age: 200
The age must be between 0 and 120.
Age: 25
You are 25
```
**New syntax:** `0 <= age <= 120` checks two limits at once. In C you must write `0 <= age && age <= 120`. And here `return` leaves the loop and the function together.
To run it, type for example `ten`, `200` and `25` in the box, one per line.
### practice
Write the full program. Use `theta0 = 9900` and `theta1 = -0.037`.

- Ask for the mileage. Ask again if the answer is not a number or is negative.
- Print the result like this: `Estimated price: 7680.00`
- A price below 0 must be shown as `0.00`.

Write test answers in the box before you press Run.
```starter
theta0 = 9900
theta1 = -0.037

# write your program here
# mileage = input("Mileage: ")
```
```tests
assert "Estimated price: 7680.00" in run("60000"), 'For 60000, print exactly "Estimated price: 7680.00".'
assert "Estimated price: 9900.00" in run("0"), "0 is a valid mileage."
assert "Estimated price: 7680.00" in run("abc", "60000"), 'After "abc", ask again.'
assert "Estimated price: 7680.00" in run("-5", "", "60000"), "After a negative number or an empty answer, ask again."
assert "Estimated price: 0.00" in run("400000"), "A negative price must be shown as 0.00."
assert "Estimated price: 7680.00" in run("nan", "60000"), 'float("nan") works without an error. Refuse it, and ask again.'
```
### hints
- Use `while True` with `try`, `except ValueError` and `break`.
- `max(0, price)` gives 0 when the price is negative.
- `nan` compared with anything is False. So test what is **good**: `if km >= 0:` accepts, everything else is refused. Also refuse `inf` with `math.isfinite`.
### quiz
? What type does `input()` return?
+ always text
- a number if the user types a number
- `None`
@ Ask the user
> Convert it with `float()`, inside a `try`.
? The user types `abc`. What should the program do?
+ show a message and ask again
- stop with an error
- use 0
@ Ask again until the answer is good
> `float("abc")` gives a `ValueError`. Catch it, and stay in the loop.
? Why must you also test for `nan` and `inf`?
+ `float("nan")` works without an error
- `input()` refuses them
- they are negative
@ Decide before you code
> They pass through `float()`, so you must refuse them yourself.
### summary
Ask for a mileage, load the thetas, and print the price. The difficult part is to never crash.
#### What to remember
- `input()` always gives text. Convert it with `float()` inside a `try`.
- After a bad input, show a message and ask again.
- `float("nan")` and `float("inf")` give no error, so refuse them yourself.

## Bonus: draw the regression line over the data
### level
good to know
### overview
The bonus shows your result: the points and the line that your program found, on the same chart. In your evaluation, this is the best proof that your training works.
### course
#### What a good chart has
- the cars as points, and the model as a line
- a name with the unit on each axis
- a legend, and a title that says something useful, for example the equation of the line

Look at the line. Does it pass through the middle of the points? Are there about as many points above as below?
#### Show the errors too
A small vertical line between each point and the model makes the error visible. The training makes the squares of these lines as small as possible.

**Example: show each error on the chart**
```python
import numpy as np
import matplotlib.pyplot as plt

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([2.5, 3.5, 6.5, 7.0])
line = 0.7 + 1.65 * x

plt.vlines(x, line, y, color="gray", linestyle="dashed")
plt.scatter(x, y)
plt.plot(x, line, color="red")
plt.show()
```
```output
picture: bonus-draw-the-regression-line-over-the-1.png | show each error on the chart
```
**Explanation:**
- `line` is the guess of the model for each x.
- `plt.vlines(x, line, y)` draws a vertical line from the guess to the real value. This is the error.
- `linestyle="dashed"` makes these lines dashed.
### solved
Draw a line that covers the whole chart, even when the points are not in order.
```begin
import numpy as np
import matplotlib.pyplot as plt

x = np.array([3.0, 1.0, 4.0, 2.0])
y = np.array([6.5, 2.5, 7.0, 3.5])
t0, t1 = 0.7, 1.65          # the line is t0 + t1 * x

# write your code here
```
### plan
1. **The problem:** `plt.plot` connects the points in the order it receives them. For a perfect line it still looks right, but it stops at the last point.
2. **Better:** a line needs only two points. Take the smallest and the biggest x.
3. **Compute y** for these two with the model.
### solution
```python
# NumPy, for the arrays
import numpy as np
# to draw charts
import matplotlib.pyplot as plt

# the inputs, not in order
x = np.array([3.0, 1.0, 4.0, 2.0])
# the values of the points
y = np.array([6.5, 2.5, 7.0, 3.5])

# only the two ends are needed for a line
ends = np.array([x.min(), x.max()])
# draw the points
plt.scatter(x, y)
# calculate the line at the two ends, and draw it
plt.plot(ends, 0.7 + 1.65 * ends, color="red")
# show the chart
plt.show()
```
```output
picture: bonus-draw-the-regression-line-over-the-solution.png | Bonus: draw the regression line over the data
```
### practice
Write `draw(kms, prices, theta0, theta1)`. Draw the points and the line, name both axes, and add a title. The line must go from the smallest to the biggest mileage.
```starter
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

def draw(kms, prices, theta0, theta1):
    pass


df = pd.read_csv("cars.csv")
draw(df["km"].to_numpy(), df["price"].to_numpy(), 9956.6, -0.0393)
plt.show()
```
```tests
import numpy as np, matplotlib.pyplot as plt
plt.close("all")
a, b = np.array([3.0, 1.0, 2.0]), np.array([9.0, 5.0, 7.0])
draw(a, b, 3, 2)
assert plt.get_fignums(), "draw does not make a chart yet."
ax = plt.gca()
assert ax.collections and len(ax.collections[-1].get_offsets()) == 3 or any(len(c.get_offsets()) == 3 for c in ax.collections if hasattr(c, "get_offsets")), "Draw the cars with plt.scatter."
assert ax.lines, "Draw the model with plt.plot."
x, y = map(np.asarray, ax.lines[0].get_data())
assert np.allclose(y, 3 + 2 * x), "The line must use theta0 and theta1 from the arguments."
assert x.min() == 1 and x.max() == 3, "The line must go from the smallest to the biggest mileage."
assert ax.get_xlabel() and ax.get_ylabel() and ax.get_title(), "Add both axis names and a title."
```
### hints
- Build the two ends as in the exercise above.
- `plt.xlabel`, `plt.ylabel` and `plt.title`.
### quiz
? How do the data and the model look on a good chart?
+ points for the cars, a line for the model
- a line for the cars, points for the model
- two lines
@ What a good chart has
> Add the unit on each axis, and a legend.
? What does a small vertical line between a point and the model show?
+ the error for this car
- the slope
- the mileage
@ Show the errors too
> The training makes the squares of these lines as small as possible.
? Almost all the points are above the line. What does this say?
+ the line is not in the middle, so the model is not good yet
- the model is perfect
- the axes have no names
@ What a good chart has
> There should be about as many points above as below.
### summary
Put the cars and the line of the model on one chart. It is the clearest proof that the training works.
#### What to remember
- Points for the data, and a line for the model.
- The vertical distance between a point and the line is the error for this car.
- A good line has about as many points above as below.

## Bonus: calculate the precision of your model
### level
good to know
### overview
A third program reads the data and the thetas, and says how good the model is. Then your project is finished.
### course
#### Which numbers to show
- **R²:** the quality on a scale where 1 is perfect
- **RMSE:** the usual error, in the unit of the price
- **MAE** (mean absolute error): the average distance, without squares. A very bad guess changes it less than it changes the RMSE.

**Example: MAE and RMSE**
```python
import numpy as np

error = np.array([100.0, -100.0, 100.0, 900.0])
print("MAE ", np.abs(error).mean())
print("RMSE", np.sqrt((error ** 2).mean()))
```
```output
MAE  300.0
RMSE 458.257569495584
```
**Explanation:**
- MAE: (100 + 100 + 100 + 900) / 4 = 300.
- RMSE: the 900 is squared, so it counts more, and the result is 458.
- The RMSE is much bigger than the MAE. This tells you that a few errors are very big.
Read `np.sqrt((error ** 2).mean())` from the inside to the outside: square each error, take the mean, then the square root. `np.abs(error)` removes the minus sign of each value.
The RMSE is much bigger here because of the error of 900. When the two numbers are far apart, look for a strange point in your data.
#### Prepare your evaluation
Can you answer these without looking at your code?

1. Why do you scale the mileage, and how do you come back to km?
2. Why must theta0 and theta1 be updated at the same time?
3. What happens if the learning rate is 10 times bigger?
4. Why do we square the errors?
5. What does an R² of 0.7 mean?

If one is difficult, open its lesson again. You can also explain it aloud to a friend: if they understand, you know it.
### solved
Compare two models with MAE and RMSE. Model A has the errors [10, 10, 10, 10]. Model B has [0, 0, 0, 40].
```begin
import numpy as np

errors = {"A": [10, 10, 10, 10], "B": [0, 0, 0, 40]}

# write your code here
```
### plan
1. **MAE:** both have 40 / 4 = 10. The same!
2. **RMSE of A:** the square root of 100 = 10.
3. **RMSE of B:** the square root of (1600 / 4) = 20.
4. **Conclusion:** the RMSE sees that B makes one big error. Which model is better depends on your problem.
### solution
```python
# NumPy, for the arrays
import numpy as np

# take each model with its errors
for name, e in [("A", [10, 10, 10, 10]), ("B", [0, 0, 0, 40])]:
    # a list becomes an array, for the maths
    e = np.array(e, dtype=float)
    # MAE: mean without the signs. RMSE: root of the mean of the squares
    print(name, "MAE", np.abs(e).mean(), "RMSE", np.sqrt((e ** 2).mean()))
```
```output
A MAE 10.0 RMSE 10.0
B MAE 10.0 RMSE 20.0
```
### practice
Write `evaluate(kms, prices, theta0, theta1)`. It returns a dict with the keys `"r2"`, `"rmse"` and `"mae"`.

When all the prices are equal, R² cannot be computed, because you would divide by 0. Return `None` for `"r2"` in that case.
```starter
import numpy as np

def evaluate(kms, prices, theta0, theta1):
    pass


print(evaluate([1, 2, 3], [1, 2, 6], 0, 1))
```
```tests
r = evaluate([1, 2, 3], [1, 2, 6], 0, 1)
assert isinstance(r, dict) and set(r) == {"r2", "rmse", "mae"}, "Return a dict with r2, rmse and mae."
assert abs(r["mae"] - 1) < 1e-9, f"mae should be 1, but it is {r['mae']}."
assert abs(r["rmse"] - 3 ** .5) < 1e-9, f"rmse should be about 1.732, but it is {r['rmse']}."
assert abs(r["r2"] - (1 - 9 / 14)) < 1e-9, f"r2 should be about 0.357, but it is {r['r2']}."
p = evaluate([1, 2], [3, 5], 1, 2)
assert p["r2"] == 1 and p["rmse"] == 0 and p["mae"] == 0, "A perfect model has r2 = 1 and no error."
assert evaluate([1, 2], [5, 5], 0, 1)["r2"] is None, "When all prices are equal, r2 must be None."
```
### hints
- Turn the lists into arrays first.
- One line for the errors, then one line for each of the three numbers.
- Compute the "lazy" sum first, and test whether it is 0.
### quiz
? The RMSE is much bigger than the MAE. What do you look for?
+ a strange point with a big error
- a missing file
- a smaller learning rate
@ Which numbers to show
> The square gives a lot of weight to one very bad guess.
? Which number is the average distance, without squares?
+ the MAE
- the RMSE
- R²
@ Which numbers to show
> A very bad guess changes the MAE less than the RMSE.
? What does an R² of 0.7 mean?
+ the model explains 70% of the changes in the price
- 70% of the prices are right
- the price is wrong by 0.7
@ Prepare your evaluation
> Compare it with the lazy model that always says the average.
### summary
Some numbers together say how good the model is. Each one answers another question.
#### What to remember
- **MAE:** the average distance, in the unit of the price.
- **RMSE:** like the MAE, but big errors count much more.
- **R²:** how much better you are than the average price.
- An RMSE much bigger than the MAE says that some guesses are very bad.
