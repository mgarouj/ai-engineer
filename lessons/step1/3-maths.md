# ft_linear_regression :: Maths

## Linear function: slope and intercept
### level
important
### overview
A **linear function** draws a straight line: `y = a + b * x`.

- `a` is the **intercept**: the value of y when x is 0. It moves the line up or down.
- `b` is the **slope**: how much y changes when x grows by 1. It turns the line.

Your first model is exactly this: `price = theta0 + theta1 * mileage`.
### course
#### Read the slope as a sentence
`price = 10000 - 0.04 * km` says: "a car with 0 km costs 10000, and each km removes 0.04 from the price".

- positive slope: the line goes up
- negative slope: the line goes down
- slope 0: the line is flat, x changes nothing

**Example: what the slope means**
```python
def price(km):
    return 10000 - 0.04 * km

print(price(0))
print(round(price(1) - price(0), 4))
print(round(price(50001) - price(50000), 4))
```
```output
10000.0
-0.04
-0.04
```
**Explanation:**
- With 0 km, the price is 10000. This is the intercept.
- One more km changes the price by -0.04. This is the slope.
- It is the same between 50000 and 50001: a line has the same slope everywhere.
- `round(..., 4)` keeps 4 numbers after the point.
#### Find the line from two points
The slope is "how much y changed" divided by "how much x changed":
```text
b = (y2 - y1) / (x2 - x1)
a = y1 - b * x1
```
Two points give exactly one line. Your data has many points that are **not** perfectly on one line. That is why you need machine learning: to find the line that is the closest to all of them.
### solved
A line goes through (2, 7) and (6, 15). Find its slope and intercept, then the value of y for x = 10.
```begin
x1, y1 = 2, 7
x2, y2 = 6, 15

# write your code here
```
### plan
1. **Slope:** y goes from 7 to 15, a change of 8. x goes from 2 to 6, a change of 4. So b = 8 / 4 = 2.
2. **Intercept:** go back from x = 2 to x = 0. y loses 2 for each step, so a = 7 − 2 × 2 = 3.
3. **Check with the other point:** 3 + 2 × 6 = 15. Correct.
4. **Answer:** 3 + 2 × 10 = 23.
### solution
```python
# the first point
x1, y1 = 2, 7
# the second point
x2, y2 = 6, 15

# slope: how much y goes up, divided by how much x goes up
b = (y2 - y1) / (x2 - x1)
# intercept: put the first point into the line and find a
a = y1 - b * x1

# print the two numbers
print("slope", b, "intercept", a)
# use the line for x = 10
print("y for x = 10:", a + b * 10)
```
```output
slope 2.0 intercept 3.0
y for x = 10: 23.0
```
### practice
Write `line_from(p1, p2)`. It receives two points as tuples and returns `(a, b)`: the intercept, then the slope.

If both points have the same x, the line is vertical and has no slope. Return `None` in that case.
```starter
def line_from(p1, p2):
    pass


print(line_from((0, 10000), (50000, 8000)))
```
```tests
r = line_from((0, 10000), (50000, 8000))
assert r is not None, "line_from returns nothing yet."
assert abs(r[0] - 10000) < 1e-6 and abs(r[1] + 0.04) < 1e-9, f"You returned {r}. It should be (10000, -0.04), the intercept first."
r = line_from((2, 7), (6, 15))
assert abs(r[0] - 3) < 1e-9 and abs(r[1] - 2) < 1e-9, f"For (2, 7) and (6, 15) you returned {r}. It should be (3, 2)."
assert line_from((1, 2), (1, 5)) is None, "The same x twice must give None."
```
### hints
- Take the values out first: `x1, y1 = p1`.
- Test for `x1 == x2` before you divide.
### quiz
? `price = 10000 - 0.04 * km`. What does -0.04 mean?
+ each km removes 0.04 from the price
- a car with 0 km costs 0.04
- the price goes down by 4% per km
@ Read the slope as a sentence
> It is the slope: how much y changes when x grows by 1.
? The slope is 0. How does the line look?
+ flat
- vertical
- it goes down
@ Read the slope as a sentence
> x changes nothing, so y stays the same.
? A line passes through (0, 5) and (2, 9). What is its slope?
+ 2
- 4
- 5
@ Find the line from two points
> y changed by 4 and x changed by 2: 4 / 2 = 2.
### summary
A linear function draws a straight line: `y = a + b * x`. Your first model is exactly this line.
#### What to remember
- `a`, the intercept, is y when x is 0. It moves the line up or down.
- `b`, the slope, is how much y changes when x grows by 1. It turns the line.
- From two points: slope = change of y / change of x.

## Mean, variance, standard deviation
### level
important
### overview
Three numbers that describe a list of values:

- **mean:** the center
- **variance:** the average of the squared distances to the mean
- **standard deviation** (std): the square root of the variance. It says how far a normal value is from the mean, in the same unit as the data.

You need them to scale your data before training, and to measure how good your model is.
### course
#### The same mean, very different data
**Example 1: compare two groups of data**
```python
import numpy as np

a = np.array([9, 10, 11])
b = np.array([0, 10, 20])
print(a.mean(), b.mean())
print(a.std(), b.std())
```
```output
10.0 10.0
0.816496580927726 8.16496580927726
```
**Explanation:**
- The two arrays have the same mean: 10.
- In `a`, the values are near 10, so the std is small: 0.8.
- In `b`, they are far from 10, so the std is 10 times bigger: 8.2.
Both have a mean of 10, but the values of `b` are far from it. The std shows that.
#### Compute the variance step by step
1. Find the mean.
2. Subtract the mean from each value.
3. Square each result.
4. Take the average of these squares.

**Example 2: calculate the std by hand**
```python
import numpy as np

x = np.array([2.0, 4.0, 9.0])
mean = x.sum() / len(x)
distance = x - mean
squared = distance ** 2
variance = squared.sum() / len(x)
std = variance ** 0.5
print(mean, distance, squared, variance, std)
```
```output
5.0 [-3. -1.  4.] [ 9.  1. 16.] 8.666666666666666 2.943920288775949
```
**Explanation:**
- The mean is (2 + 4 + 9) / 3 = 5. The distances are -3, -1 and 4.
- The squares are 9, 1 and 16. Their average is 26 / 3 = 8.67: this is the variance.
- The std is the square root of the variance: 2.94.
**New syntax:** `variance ** 0.5` is the square root. The power 2 makes the square, and the power 0.5 does the opposite.
#### Why square?
Without the square, the distances always add up to 0: the positive ones cancel the negative ones. The square makes everything positive, and it gives more importance to values that are far away.
#### Divide by n or by n − 1?
Divide by n when you have all the data. Divide by n − 1 when your data is a small sample of something bigger. NumPy uses n and Pandas uses n − 1, so `np.std(x)` and `df.std()` give slightly different numbers. This is normal.
### solved
Find the std of [4, 8] by hand, then with code.
```begin
values = [4, 8]

# write your code here
```
### plan
1. **Mean:** (4 + 8) / 2 = 6.
2. **Distances:** −2 and 2.
3. **Squares:** 4 and 4. Their average is 4, so the variance is 4.
4. **Square root:** 2. This makes sense: both values are at a distance of 2 from 6.
### solution
```python
# the two values
values = [4, 8]

# the mean
mean = sum(values) / len(values)
# the mean of the squared distances to the mean
variance = sum((v - mean) ** 2 for v in values) / len(values)
# power 0.5 is the square root
std = variance ** 0.5
# print the three results
print(mean, variance, std)
```
```output
6.0 4.0 2.0
```
**New syntax:** `sum((v - mean) ** 2 for v in values)` is a comprehension inside `sum`, without the brackets. Read it: "for each `v` in values, calculate `(v - mean) ** 2`, and add everything".
### practice
Write `mean`, `variance` and `std` without NumPy and without the `statistics` module. Divide by n.

At 42 you often have to write these yourself, and you will need them again in the next project, `dslr`.
```starter
def mean(values):
    pass


def variance(values):
    pass


def std(values):
    pass


print(mean([2, 4, 9]), variance([2, 4, 9]), std([2, 4, 9]))
```
```tests
assert "import" not in code, "Do not import anything here."
assert mean([2, 4, 9]) == 5, f"mean([2, 4, 9]) should be 5, but it is {mean([2, 4, 9])}."
v = variance([2, 4, 9])
assert v is not None and abs(v - 26/3) < 1e-9, f"variance([2, 4, 9]) should be about 8.667, but it is {v}."
assert abs(std([4, 8]) - 2) < 1e-9, "std([4, 8]) should be 2."
assert std([7, 7, 7]) == 0, "When all values are equal, the std is 0."
```
### hints
- `variance` can call your `mean`. Call it once, before the loop.
- `std` can call your `variance`. The square root is `** 0.5`.
### quiz
? Two lists have the same mean. What do you know?
+ only that they have the same center
- that they have the same std
- that they have the same values
@ The same mean, very different data
> The std says how far the values are from the mean.
? Why do we square the distances to the mean?
+ else they always add up to 0
- to make the result smaller
- to get the same unit as the data
@ Why square?
> The positive and the negative distances cancel each other.
? `np.std(x)` and `df.std()` give slightly different numbers. Why?
+ NumPy divides by n, and Pandas by n − 1
- Pandas ignores the first row
- one of them has a bug
@ Divide by n or by n − 1?
> This is normal. n − 1 is for a small sample of something bigger.
### summary
The mean is the center of the values. The std says how far from this center a normal value is.
#### What to remember
- Variance = the average of the squared distances to the mean. Std = the square root of the variance.
- The std has the same unit as the data, so it is easier to read than the variance.
- Two lists can have the same mean and a very different std.
- NumPy divides by n, and Pandas by n − 1. So their std is a little different.

## Vectors and dot product
### level
very important
### overview
A **vector** is a list of numbers seen as one object. One car can be a vector: [mileage, age, doors].

The **dot product** multiplies two vectors position by position, then adds everything. It gives **one number**. It is the most used operation in AI: every neuron does one.
### course
#### Why do we need it?
Often you have many numbers, and you need **one** decision. But the numbers do not have the same importance. The dot product does exactly this: each number is multiplied by its importance, then everything is added.

Take a flat. You give points to three things, and each thing has an importance (a **weight**):
```text
             points   importance
size            8   ×     3        =  24
light           6   ×     1        =   6
noise           5   ×    -2        = -10
                             total =  20
```
A negative importance means: more of this is bad. Another flat gets another total, and you choose the biggest one. A model does the same thing, but it **learns** the importance of each number from examples.
#### Compute it
```text
[1, 2, 3] · [4, 5, 6]  =  1×4 + 2×5 + 3×6  =  32
```
**Example 1: the dot product in two ways**
```python
import numpy as np

a = np.array([1, 2, 3])
b = np.array([4, 5, 6])
print((a * b).sum())
print(a @ b)
```
```output
32
32
```
**Explanation:**
- `a * b` gives [4, 10, 18], and the sum is 32.
- `a @ b` does the two steps at once: 32 again.
Both vectors must have the same length.
#### Why it matters: a prediction is a dot product
Put a 1 in front of the mileage. Then the prediction is one dot product:
```text
theta0 + theta1 × km  =  [theta0, theta1] · [1, km]
```
With more features, the code does not change. Only the vectors get longer.

**Example 2: a price from several features**
```python
import numpy as np

theta = np.array([10000, -0.04, -150])
car = np.array([1, 60000, 4])
print(theta @ car)
```
```output
7000.0
```
**Explanation:**
- Each number of `theta` meets the number of `car` at the same position.
- 10000 × 1 + (-0.04 × 60000) + (-150 × 4) = 10000 - 2400 - 600 = 7000.
#### Length and direction
The length of a vector is the square root of its dot product with itself. The sign of a dot product tells if two vectors go in the same direction (positive), are perpendicular (0), or go in opposite directions (negative).

**Example 3: the length and the direction**
```python
import numpy as np

v = np.array([3, 4])
print(np.sqrt(v @ v), np.linalg.norm(v))
print(np.array([1, 0]) @ np.array([0, 1]))
print(np.array([1, 0]) @ np.array([-2, 0]))
```
```output
5.0 5.0
0
-2
```
**Explanation:**
- The length of [3, 4] is the square root of 9 + 16 = 25, so 5. The two ways give the same number.
- [1, 0] and [0, 1] make a right angle, so the dot product is 0.
- [1, 0] and [-2, 0] go in opposite directions, so it is negative.
**New syntax:** `np.sqrt(...)` is the square root. `np.linalg` is the part of NumPy for vectors and matrices, and `np.linalg.norm(v)` gives the length of `v` directly.
#### When do you use it?
| Where | What the dot product means |
|---|---|
| linear regression | the prediction: features · parameters |
| a neuron | inputs · weights: how much of its pattern is there? |
| search in documents | question · text: do they talk about the same thing? |
| attention, in language models | how much one word must look at another word |

You see two uses. **Weights and inputs** give a decision. **Two things of the same kind** give a similarity: a big result means that they look like each other.
### solved
You buy 3 apples at 2, 1 bread at 5 and 4 eggs at 0.5. Find the total with a dot product.
```begin
import numpy as np

quantity = np.array([3, 1, 4])
price = np.array([2, 5, 0.5])

# write your code here
```
### plan
1. **Find the two vectors:** the quantities [3, 1, 4] and the prices [2, 5, 0.5]. The order must be the same in both.
2. **Multiply position by position:** 6, 5, 2.
3. **Add:** 13.
### solution
```python
# NumPy, for the arrays
import numpy as np

# how many of each thing
quantity = np.array([3, 1, 4])
# the price of each thing
price = np.array([2, 5, 0.5])
# @ multiplies the pairs and adds them: 3×2 + 1×5 + 4×0.5
print(quantity @ price)
```
```output
13.0
```
### practice
Write `dot(a, b)` with a loop, without NumPy. If the lengths are different, raise a `ValueError`.

Then use **your** function to write `predict(theta, features)`. It adds the 1 in front of the features and returns the prediction.
```starter
def dot(a, b):
    pass


def predict(theta, features):
    pass


print(dot([1, 2, 3], [4, 5, 6]))
print(predict([10000, -0.04], [50000]))
```
```tests
assert "numpy" not in code, "Write it without NumPy."
assert dot([1, 2, 3], [4, 5, 6]) == 32, f"dot([1, 2, 3], [4, 5, 6]) should be 32, but it is {dot([1, 2, 3], [4, 5, 6])}."
try: dot([1, 2], [1])
except ValueError: pass
else: raise AssertionError("Different lengths must raise a ValueError.")
r = predict([10000, -0.04], [50000])
assert r is not None and abs(r - 8000) < 1e-6, f"predict should give 8000, but it gives {r}."
f = [2, 3]; assert predict([1, 10, 100], f) == 321, "It must work with more than one feature."
assert f == [2, 3], "Do not change the features list of the caller. Build a new list."
```
### hints
- An accumulator that starts at 0, and `zip(a, b)`.
- `[1] + features` builds a new list with the 1 in front.
### quiz
? What is `[1, 2] · [3, 4]`?
+ 11
- [3, 8]
- 10
@ Compute it
> 1 × 3 + 2 × 4 = 11. A dot product is one number.
? Why do we put a 1 in front of the mileage?
+ so that theta0 is multiplied by 1
- to count the cars
- to make the mileage smaller
@ Why it matters: a prediction is a dot product
> Then the full prediction is one dot product.
? The dot product of two vectors is 0. What does it mean?
+ they are perpendicular
- they are the same
- they go in opposite directions
@ Length and direction
> Positive: same direction. Negative: opposite directions.
### summary
A vector is a list of numbers seen as one object. The dot product of two vectors gives one number, and it is the basic operation of AI.
#### What to remember
- Multiply position by position, then add everything: `[1, 2] · [3, 4]` = 3 + 8 = 11.
- A prediction is a dot product: the features with the parameters. The extra 1 is there for theta0.
- Positive: same direction. 0: perpendicular. Negative: opposite directions.

## Matrix multiplication
### level
very important
### overview
A **matrix** is a table of numbers. **Matrix multiplication** does many dot products at once: each row of the first matrix with each column of the second.

With it, you can predict the price of all the cars in one operation. GPUs exist mostly to do this very fast.
### course
#### Why do we need it?
One prediction is one dot product. For 1000 cars you need 1000 dot products. A matrix multiplication does them all in one line, and a GPU can do them at the same time.

A neural network is almost only this: one matrix multiplication for each layer. If you understand the shapes here, the code of a network is easy to read.
#### By hand, one time
Take a row on the left and a column on the right. Multiply the pairs, then add.
```text
[1  2]     [5  6]     [1×5 + 2×7   1×6 + 2×8]     [19  22]
[3  4]  @  [7  8]  =  [3×5 + 4×7   3×6 + 4×8]  =  [43  50]
```
Do it on paper one time, then check with NumPy:

**Example 1: multiply two small matrices**
```python
import numpy as np

A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print(A @ B)
```
```output
[[19 22]
 [43 50]]
```
**Explanation:**
- Each number is a row of A with a column of B.
- First number: 1 × 5 + 2 × 7 = 19. Next to it: 1 × 6 + 2 × 8 = 22.
#### The rule for shapes
```text
(n, k) @ (k, m)  ->  (n, m)
```
The two numbers in the middle must be equal. They disappear, and the outside numbers stay.

**Example 2: follow the shapes**
```python
import numpy as np

A = np.array([[1, 2],
              [3, 4],
              [5, 6]])
B = np.array([[10, 0],
              [0, 100]])
print(A @ B)
print((A @ B).shape)
```
```output
[[ 10 200]
 [ 30 400]
 [ 50 600]]
(3, 2)
```
**Explanation:**
- (3, 2) @ (2, 2): the two numbers in the middle are equal, so it works. The result is (3, 2).
- First row: 1 × 10 + 2 × 0 = 10, and 1 × 0 + 2 × 100 = 200.
Position [row, column] of the result is (row of A) · (column of B).
#### @ is not *
**Example 3: two signs, two results**
```python
import numpy as np

A = np.array([[1, 2], [3, 4]])
print(A * A)
print(A @ A)
```
```output
[[ 1  4]
 [ 9 16]]
[[ 7 10]
 [15 22]]
```
**Explanation:**
- `A * A` works position by position: 1, 4, 9, 16.
- `A @ A` uses rows with columns. First number: 1 × 1 + 2 × 3 = 7.
The order also matters: in general, `A @ B` is not the same as `B @ A`.
#### Transpose
`.T` turns rows into columns. You use it to make shapes match.

**Example 4: turn a table**
```python
import numpy as np

A = np.array([[1, 2, 3], [4, 5, 6]])
print(A.shape, A.T.shape)
print(A.T)
```
```output
(2, 3) (3, 2)
[[1 4]
 [2 5]
 [3 6]]
```
**Explanation:**
- The shape (2, 3) becomes (3, 2).
- The first row [1, 2, 3] is now the first column.
#### Predict all cars at once
Each row of X is one car, with the 1 in front.

**Example 5: predict all the prices at once**
```python
import numpy as np

km = np.array([20000, 60000, 150000])
X = np.column_stack([np.ones(3), km])
theta = np.array([10000, -0.04])
print(X)
print(X @ theta)
```
```output
[[1.0e+00 2.0e+04]
 [1.0e+00 6.0e+04]
 [1.0e+00 1.5e+05]]
[9200. 7600. 4000.]
```
**Explanation:**
- `np.ones(3)` gives three times 1. `column_stack` puts this column next to the km.
- `6.0e+04` is another way to write 60000: 6 with 4 zeros.
- Second car: 1 × 10000 + 60000 × (-0.04) = 7600.
**New syntax**

- `np.ones(3)` gives `[1. 1. 1.]`.
- `np.column_stack([a, b])` puts simple rows side by side, as **columns** of a table. Here the first column is full of 1, and the second one is the km.
#### When do you use it?
| You write | It gives | Where |
|---|---|---|
| `X @ theta` | one prediction for each example | regression |
| `X @ W + b` | the output of a layer, for each example | neural networks |
| `X.T @ error` | the gradient: one number for each parameter | training |
| `Q @ K.T` | a score for each pair of words | attention |
#### When the shapes do not match
You will often see the error `matmul: Input operand 1 has a mismatch`. Do not try things at random. Do this:

1. Print the two shapes.
2. Say what each number means, for example (examples, features) and (features, neurons).
3. The two numbers in the middle must be **the same thing**, here the features. If not, you need `.T`, or a column of 1 is absent.
### solved
Compute by hand [[1, 2], [3, 4]] @ [[5, 6], [7, 8]].
```begin
A = [[1, 2], [3, 4]]
B = [[5, 6], [7, 8]]

# write your code here
```
### plan
1. **Shapes:** (2, 2) @ (2, 2) gives (2, 2), so I need 4 dot products.
2. **Top left:** row [1, 2] with column [5, 7] = 5 + 14 = 19.
3. **Top right:** row [1, 2] with column [6, 8] = 6 + 16 = 22.
4. **Bottom:** row [3, 4] with each column: 15 + 28 = 43, and 18 + 32 = 50.
### solution
```python
# the first matrix
A = [[1, 2], [3, 4]]
# the second matrix
B = [[5, 6], [7, 8]]

# the rows of the result go here
result = []
# take each row of A
for row in A:
    # one row of the result
    line = []
    # take each column of B
    for col in range(len(B[0])):
        # the sum for one place of the result
        total = 0
        # walk on the row and on the column together
        for k in range(len(B)):
            # multiply the pair and add it
            total += row[k] * B[k][col]
        # this place is finished
        line.append(total)
    # this row is finished
    result.append(line)
# print the result
print(result)
```
```output
[[19, 22], [43, 50]]
```
Read `B[k][col]` as "row `k` of B, then position `col` in this row". B is a normal list of lists here, so you need two pairs of brackets. `len(B)` is the number of rows, and `len(B[0])` is the number of columns.
Three loops: each row, each column, and the dot product inside.
### practice
Use NumPy here. `X` has the features of 3 houses: surface and number of rooms. Write `predict_all(X, theta)`:

- add a column of ones in front of X
- return the predictions for all the houses, with the shape (3,)

`theta` has 3 values: the start price, the price per m², the price per room.
```starter
import numpy as np

def predict_all(X, theta):
    pass


X = np.array([[50, 2], [80, 3], [120, 5]])
theta = np.array([1000, 20, 100])
print(predict_all(X, theta))
```
```tests
import numpy as np
r = predict_all(np.array([[50, 2], [80, 3], [120, 5]]), np.array([1000, 20, 100]))
assert r is not None, "predict_all returns nothing yet."
assert np.shape(r) == (3,), f"The shape should be (3,), but it is {np.shape(r)}."
assert np.allclose(r, [2200, 2900, 3900]), f"The predictions should be [2200 2900 3900], but they are {r}."
assert np.allclose(predict_all(np.array([[1, 1]]), np.array([1, 2, 3])), [6]), "It must work with any number of houses. Use X.shape[0]."
```
### hints
- `np.ones(X.shape[0])` makes one 1 per house.
- `np.column_stack([ones, X])` puts the column in front.
- Check the shapes: (3, 3) @ (3,) gives (3,).
### quiz
? What is the shape of (5, 3) @ (3, 2)?
+ (5, 2)
- (3, 3)
- it is not possible
@ The rule for shapes
> The two numbers in the middle are equal and disappear. The outside numbers stay.
? What is the difference between `A * B` and `A @ B`?
+ `*` works position by position, `@` takes rows with columns
- there is none
- `@` is only for vectors
@ @ is not *
> The two results are different, even for the same matrices.
? `A` has the shape (2, 3). What is the shape of `A.T`?
+ (3, 2)
- (2, 3)
- (6,)
@ Transpose
> `.T` turns the rows into columns.
? What is one row of `X` in `X @ theta`?
+ one car, with a 1 in front
- one feature of all the cars
- one theta
@ Predict all cars at once
> So one multiplication gives the price of every car.
### summary
It does many dot products at once: each row of the first matrix with each column of the second one.
#### What to remember
- (5, **3**) @ (**3**, 2) gives (5, 2). The two middle numbers must be equal, and they disappear.
- `*` works position by position. `@` is the matrix multiplication.
- `A.T` exchanges the rows and the columns.
- `X @ theta` gives the prediction for all the examples in one operation.

## Derivative
### level
very important
### overview
The **derivative** tells how fast a function changes at one point. It is the **slope of the curve** at that point.

This is the key idea of machine learning. If you know the slope of the error, you know in which direction to move to make the error smaller.
### course
#### Why do we need it?
Think of a machine with one button that you can turn. The machine shows one number: the error. You want a small error. Which way do you turn the button?

You could try every position. That is slow. The derivative answers at once: it says if the error goes up or down when you turn a little to the right, and how fast.

In a model, the button is a parameter. Here the good value of `t` is 2:

**Example 1: the slope of the cost**
```python
def cost(t):
    pairs = [(1, 2), (2, 4), (3, 6)]
    return sum((t * x - y) ** 2 for x, y in pairs) / 3

h = 0.0001
for t in [1, 2, 3]:
    slope = (cost(t + h) - cost(t)) / h
    print("t =", t, " cost", round(cost(t), 2), " slope", round(slope, 2))
```
```output
t = 1  cost 4.67  slope -9.33
t = 2  cost 0.0  slope 0.0
t = 3  cost 4.67  slope 9.33
```
**Explanation:**
- At t = 1 the slope is negative: the cost goes down when t grows. So make t bigger.
- At t = 3 it is positive: make t smaller.
- At t = 2 the slope and the cost are 0. This is the best value.
**New syntax:** `sum((t * x - y) ** 2 for x, y in pairs)` is a loop inside `sum`. Each pair is taken apart in `x` and `y`, the square is calculated, and `sum` adds all the squares. `round(value, 2)` keeps 2 decimals.
At `t = 1` the slope is negative: turn to the right, and the cost goes down. At `t = 3` it is positive: go back to the left. At `t = 2` it is almost 0: stop.
#### From a line to a curve
A line has the same slope everywhere. On a curve, the slope is different at each point. To find it, take two points that are very close and compute the slope between them:
```text
slope at x  ≈  ( f(x + h) - f(x) ) / h      with h very small
```
**Example 2: a smaller and smaller step**
```python
def f(x):
    return x ** 2

for h in [1, 0.1, 0.01, 0.001]:
    slope = (f(3 + h) - f(3)) / h
    print(h, slope)
```
```output
1 7.0
0.1 6.100000000000012
0.01 6.009999999999849
0.001 6.000999999999479
```
**Explanation:**
- We calculate the slope of x² near 3, with a step `h`.
- With h = 1 we get 7. With h = 0.001 we get almost 6.
- The long numbers like 6.100000000000012 come from the small mistakes of the computer with decimals.
When h becomes smaller, the result goes to 6. So the derivative of x² at x = 3 is 6.
#### The rules
You do not need h every time. These rules give the exact answer. `f'` is read "f prime" and means the derivative of f.
| Function | Derivative | In words |
|---|---|---|
| `5` | `0` | a constant does not change |
| `x` | `1` | |
| `x²` | `2x` | the power comes down and loses 1 |
| `x³` | `3x²` | |
| `4 · x²` | `4 · 2x` | a number in front stays |
| `x² + x` | `2x + 1` | do each part, then add |
#### The chain rule
For a function inside another one: the derivative of the outside, **times** the derivative of the inside. For `(3x + 1)²`: outside gives `2 · (3x + 1)`, inside gives `3`. The result is `6 · (3x + 1)`.
#### What the sign tells you
- **Positive:** the function goes up when x grows. To go down, move left.
- **Negative:** the function goes down when x grows. To go down, move right.
- **Zero:** flat. You may be at the bottom.

In every case, to go down you move in the **opposite** direction of the derivative.
#### When do you use it?
- **In your first projects**, you write the derivative by hand: for the regression, for `dslr`, and for your neural network.
- **Later**, PyTorch calculates it for you. You still need the idea to understand why a training is slow, why it explodes, or why it stops.
- **To check your code:** calculate the slope with a small `h`, and compare it with your formula. If the two numbers are different, your formula has a bug.
### solved
Find the derivative of `f(x) = x² − 6x + 10`. For which x is f the smallest?
```begin
def f(x):
    pass          # write your code here, in place of pass


def df(x):          # the derivative
    pass          # write your code here, in place of pass


# try it
for x in [2, 3, 4]:
    print(x, f(x), df(x))
```
### plan
1. **Each part alone:** x² gives 2x, −6x gives −6, and 10 gives 0. So f'(x) = 2x − 6.
2. **The bottom of the curve is flat,** so the derivative is 0 there: 2x − 6 = 0, so x = 3.
3. **Check the sides:** f'(2) = −2, so it goes down before 3. f'(4) = 2, so it goes up after 3. So 3 is really the bottom.
### solution
```python
# the function
def f(x):
    # its formula
    return x ** 2 - 6 * x + 10

# its derivative
def df(x):
    # x² gives 2x, −6x gives −6, and 10 gives 0
    return 2 * x - 6

# three values around the lowest point
for x in [2, 3, 4]:
    # at x = 3 the derivative is 0: this is the smallest place
    print(x, f(x), df(x))

# a very small step
h = 1e-6
# how much f changes, divided by the step: it must be near df(4) = 2
print("check with a small step:", (f(4 + h) - f(4)) / h)
```
```output
2 2 -2
3 1 0
4 2 2
check with a small step: 2.0000010003684565
```
Keep the last line in mind. Comparing your formula with a small step is the best way to find a mistake in a derivative.
### practice
Write two functions:

- `slope(f, x)`: the approximate derivative of **any** function f at x, with a very small h
- `df(x)`: the exact derivative of `f(x) = 3x² + 2x + 7`, found with the rules on paper
```starter
def f(x):
    return 3 * x ** 2 + 2 * x + 7


def slope(f, x):
    h = 1e-6
    pass


def df(x):
    pass


print(slope(f, 2), df(2))
```
```tests
s = slope(lambda x: x ** 2, 3)
assert s is not None and abs(s - 6) < 1e-3, f"slope of x squared at 3 should be about 6, but it is {s}."
assert abs(slope(lambda x: 5 * x, 10) - 5) < 1e-3, "slope of 5x should be 5 everywhere."
assert df(0) == 2, f"df(0) should be 2, but it is {df(0)}."
assert df(2) == 14 and df(-1) == -4, "df is not right yet. Do each part of f alone."
```
### hints
- A function can be an argument: inside `slope`, just write `f(x + h)`.
- 3x² gives 3 · 2x. 2x gives 2. 7 gives 0.
### quiz
? What does the derivative tell you at one point of a curve?
+ the slope of the curve at this point
- the height of the curve
- the lowest point of the curve
@ From a line to a curve
> On a curve, the slope is different at each point.
? What is the derivative of `4x²`?
+ `8x`
- `4x`
- `8x²`
@ The rules
> The number in front stays, and x² gives 2x.
? What is the derivative of `(3x + 1)²`?
+ `6 · (3x + 1)`
- `2 · (3x + 1)`
- `3 · (3x + 1)`
@ The chain rule
> Outside: 2 · (3x + 1). Times inside: 3.
? The derivative is positive. Where do you go to make the function smaller?
+ to the left
- to the right
- nowhere, you are at the bottom
@ What the sign tells you
> To go down, always move in the opposite direction of the derivative.
### summary
The derivative is the slope of a curve at one point. It tells you in which direction the function goes up.
#### What to remember
- The derivative of `x²` is `2x`. A constant gives 0.
- Chain rule: the slope of the outside times the slope of the inside.
- Positive slope: go left to go down. Negative slope: go right. So always move against the derivative.

## Partial derivative
### level
important
### overview
The error of your model depends on **two** numbers: theta0 and theta1. A **partial derivative** answers: "if I change only one of them and freeze the other, how fast does the result change?"

So there is one partial derivative for each parameter.
### course
#### Freeze the others
Take `f(a, b) = a² + 3ab`.

- For **a**: treat b as a constant, like the number 5. a² gives 2a, and 3ab gives 3b. Result: `2a + 3b`.
- For **b**: treat a as a constant. a² gives 0, and 3ab gives 3a. Result: `3a`.

We write it with a round d: ∂f/∂a. The rules are the same as for a normal derivative.

**Example: change only one value**
```python
def f(a, b):
    return a ** 2 + 3 * a * b

h = 1e-6
a, b = 2, 5
print("for a:", (f(a + h, b) - f(a, b)) / h, "formula:", 2 * a + 3 * b)
print("for b:", (f(a, b + h) - f(a, b)) / h, "formula:", 3 * a)
```
```output
for a: 19.00000100363286 formula: 19
for b: 5.999999999062311 formula: 6
```
**Explanation:**
- For a, we add `h` to `a` and we do not touch `b`. The formula gives 2 × 2 + 3 × 5 = 19.
- For b, the formula gives 3 × 2 = 6.
- The small step gives almost the same numbers, so the formulas are right.
**New syntax:** `1e-6` is a short way to write a very small number: 1 divided by 10 six times, so 0.000001. In the same way, `1e6` is 1000000.
Look at the code: only **one** of the two values gets the small h.
#### The one you need for your project
For one car, the squared error is `(theta0 + theta1 · x − y)²`. Use the chain rule. The outside gives `2 · (theta0 + theta1 · x − y)`, which is `2 · error`. The inside depends on the parameter:

- for theta0, the inside changes by 1, so the result is `2 · error`
- for theta1, the inside changes by x, so the result is `2 · error · x`

Remember this result: **error**, and **error times x**. You will write it in your training program.
### solved
Find both partial derivatives of `f(a, b) = a²b + 4b` at a = 3, b = 2.
```begin
def f(a, b):
    return a ** 2 * b + 4 * b

a, b = 3, 2

# write your code here
```
### plan
1. **For a, freeze b:** a²b gives 2ab, and 4b has no a, so it gives 0. Result: 2ab = 12.
2. **For b, freeze a:** a²b gives a², and 4b gives 4. Result: a² + 4 = 13.
3. **Check** both with a small step.
### solution
```python
# the function with two variables
def f(a, b):
    # its formula
    return a ** 2 * b + 4 * b

# the point, and a very small step
a, b, h = 3, 2, 1e-6
# move only a: the formula 2ab, then the check
print(2 * a * b, (f(a + h, b) - f(a, b)) / h)
# move only b: the formula a² + 4, then the check
print(a ** 2 + 4, (f(a, b + h) - f(a, b)) / h)
```
```output
12 12.000002001855137
13 13.000000002705292
```
### practice
The squared error of one car is `cost = (t0 + t1 * x - y) ** 2`.

Write `d_t0` and `d_t1`: the exact partial derivatives for t0 and for t1.
```starter
def cost(t0, t1, x, y):
    return (t0 + t1 * x - y) ** 2


def d_t0(t0, t1, x, y):
    pass


def d_t1(t0, t1, x, y):
    pass


print(d_t0(1, 2, 3, 5), d_t1(1, 2, 3, 5))
```
```tests
h = 1e-6
for t0, t1, x, y in [(1, 2, 3, 5), (0, 0, 2, 4), (-1, .5, 4, 3)]:
    a, b = d_t0(t0, t1, x, y), d_t1(t0, t1, x, y)
    assert a is not None and b is not None, "Return a value from both functions."
    na = (cost(t0 + h, t1, x, y) - cost(t0 - h, t1, x, y)) / (2 * h)
    nb = (cost(t0, t1 + h, x, y) - cost(t0, t1 - h, x, y)) / (2 * h)
    assert abs(a - na) < 1e-3, f"d_t0({t0}, {t1}, {x}, {y}) should be {na:.3f}, but it is {a}."
    assert abs(b - nb) < 1e-3, f"d_t1({t0}, {t1}, {x}, {y}) should be {nb:.3f}, but it is {b}."
```
### hints
- Compute `error = t0 + t1 * x - y` first, in both functions.
- The outside of the square gives `2 * error`.
- For t1, multiply by what is in front of t1 in the formula.
### quiz
? You compute the partial derivative for a. What do you do with b?
+ treat it as a constant
- put it at 0
- change it by the same amount
@ Freeze the others
> Freeze all the others, and look at one parameter only.
? `f(a, b) = a² + 3ab`. What is the partial derivative for b?
+ `3a`
- `2a + 3b`
- `3b`
@ Freeze the others
> a² has no b, so it gives 0. 3ab gives 3a.
? The slope for theta0 is 2 · error. What is it for theta1?
+ 2 · error · x
- 2 · error too
- 2 · x
@ The one you need for your project
> The inside changes by x when theta1 changes.
### summary
With many parameters, change only one and freeze the others. The slope that you get is the partial derivative for this one.
#### What to remember
- There is one partial derivative for each parameter.
- All the other parameters are constants for this calculation.
- For the line: the slope for theta1 has an extra `x`, because theta1 is multiplied by x.

## Gradient
### level
very important
### overview
The **gradient** is the list of all the partial derivatives. It is an arrow that points in the direction where the function goes **up** the fastest.

So the opposite of the gradient is the fastest way **down**. This is all you need to train a model.
### course
#### Why do we need it?
A model has many parameters, and you must choose a good value for each one. Can you try all the values? Count them, with 100 values per parameter:

| Parameters | Combinations to try |
|---|---|
| 1 | 100 |
| 2 | 10,000 |
| 5 | 10,000,000,000 |
| a language model | impossible |

The gradient replaces this search. In one calculation, it says for **every** parameter: go up or go down, and how strongly.
#### Read a gradient
You have two parameters, and the gradient is `[-4, 0.5]`. Read each number alone:

- `-4`, the first parameter: the error goes down if this parameter goes **up**. The number is big, so it matters a lot now.
- `0.5`, the second parameter: the error goes down if this parameter goes **down**. The number is small, so it matters less.
#### A list of slopes
For `f(a, b) = a² + b²`, the gradient is `[2a, 2b]`.

**Example 1: the gradient at two places**
```python
import numpy as np

def gradient(p):
    a, b = p
    return np.array([2 * a, 2 * b])

print(gradient([3, 1]))
print(gradient([0, 0]))
```
```output
[6 2]
[0 0]
```
**Explanation:**
- `a, b = p` takes the two values out of the point.
- At (3, 1) the gradient is [2 × 3, 2 × 1] = [6, 2]. It is steeper in the direction of a.
- At (0, 0) it is [0, 0]: we are at the bottom.
#### Imagine a mountain in the fog
You want to go down, but you cannot see. You feel the ground with your foot: which direction goes up? You take a small step in the opposite direction. Then you feel the ground again. That is the full algorithm.

**Example 2: walk down in 5 steps**
```python
import numpy as np

p = np.array([3.0, 1.0])
for step in range(5):
    g = 2 * p
    p = p - 0.2 * g
    print(step, p.round(3), "height", round((p ** 2).sum(), 4))
```
```output
0 [1.8 0.6] height 3.6
1 [1.08 0.36] height 1.296
2 [0.648 0.216] height 0.4666
3 [0.389 0.13 ] height 0.168
4 [0.233 0.078] height 0.0605
```
**Explanation:**
- At the start, p is [3, 1] and the gradient is [6, 2].
- First step: 3 - 0.2 × 6 = 1.8 and 1 - 0.2 × 2 = 0.6.
- The height goes from 3.6 to 0.06, so we come near the bottom.
**New syntax:** `p` keeps the two values together, so one line updates both. `p.round(3)` rounds each value of an array, and `round(x, 4)` rounds one number.
The height becomes smaller at each step.
#### The gradient of your model
For all the cars, take the average of the partial derivatives:
```text
for theta0:  average of (error)
for theta1:  average of (error × x)
```
The 2 from the last lesson is often removed. It only makes the steps bigger, and you choose the size of the steps yourself.
#### When do you use it?
Each time a model learns: linear regression, logistic regression, images, language models. The formula changes, but the plan does not: calculate the gradient, make a small step in the opposite direction, do it again.

You also look at it when a training goes wrong. A gradient of almost 0 means that the model does not learn any more. A gigantic gradient means that the steps are too big.
### solved
Find the gradient of `f(a, b) = (a − 1)² + 2b²` at (4, 1). In which direction do you move to go down?
```begin
def f(a, b):
    return (a - 1) ** 2 + 2 * b ** 2

a, b = 4, 1

# write your code here
```
### plan
1. **For a:** 2(a − 1) = 6.
2. **For b:** 4b = 4.
3. **The gradient** is [6, 4]: going up means a bigger a and a bigger b.
4. **To go down,** do the opposite: make both smaller. With a small step of 0.1: (4 − 0.6, 1 − 0.4) = (3.4, 0.6).
5. **Check:** f(4, 1) = 11 and f(3.4, 0.6) = 5.76 + 0.72 = 6.48. It went down.
### solution
```python
# the function with two variables
def f(a, b):
    # its formula
    return (a - 1) ** 2 + 2 * b ** 2

# the point where we are
a, b = 4, 1
# the two partial derivatives: this is the gradient
ga, gb = 2 * (a - 1), 4 * b
# print it
print("gradient", ga, gb)

# go in the opposite direction, with a small step
a2, b2 = a - 0.1 * ga, b - 0.1 * gb
# f is smaller after the step
print(f(a, b), "->", round(f(a2, b2), 2))
```
```output
gradient 6 4
11 -> 6.48
```
### practice
Write `gradient(x, y, t0, t1)` for your model. `x` and `y` are NumPy arrays. Return a tuple with two numbers:

- the average of `error`
- the average of `error * x`

where `error = t0 + t1 * x - y`. This is the heart of your project.
```starter
import numpy as np

def gradient(x, y, t0, t1):
    pass


x = np.array([1.0, 2.0, 3.0])
y = np.array([2.0, 4.0, 6.0])
print(gradient(x, y, 0, 0))
print(gradient(x, y, 0, 2))
```
```tests
import numpy as np
x, y = np.array([1.0, 2, 3]), np.array([2.0, 4, 6])
g = gradient(x, y, 0, 0)
assert g is not None and len(g) == 2, "Return two numbers."
assert abs(g[0] + 4) < 1e-9, f"The first number should be -4, but it is {g[0]}. Is the error guess minus real?"
assert abs(g[1] + 28/3) < 1e-9, f"The second number should be about -9.333, but it is {g[1]}."
g = gradient(x, y, 0, 2)
assert abs(g[0]) < 1e-9 and abs(g[1]) < 1e-9, "With t0 = 0 and t1 = 2 the line is perfect, so the gradient must be 0."
```
### hints
- `error = t0 + t1 * x - y` works on the whole arrays.
- `.mean()` gives the average.
### quiz
? What is the gradient?
+ the list of all the partial derivatives
- the biggest partial derivative
- the size of the step
@ A list of slopes
> One slope for each parameter.
? Where does the gradient point?
+ in the direction where the function goes up the fastest
- to the bottom of the function
- to zero
@ Imagine a mountain in the fog
> So we take a step in the opposite direction.
? What is the gradient for theta1 over all the cars?
+ the average of error × x
- the average of the errors
- the biggest error
@ The gradient of your model
> For theta0 it is the average of the errors alone.
### summary
The gradient is the list of all the partial derivatives. It points where the function goes up the fastest, so you go the opposite way.
#### What to remember
- One number for each parameter.
- For theta0: the average of the errors. For theta1: the average of error × x.
- At the bottom of the bowl, the gradient is 0.
