# multilayer-perceptron :: build

## Split the dataset into training and validation
### level
important
### overview
First program of the project: read the dataset and cut it into two files, one for the training and one for the validation.

These pages use `tumors.csv`, 300 invented tumors with 4 features. Your real dataset has more features and other values, so the exploration and the tuning are still your work.
### course
#### Look at the data first
**Example: first look at the tumors**
```python
import pandas as pd

df = pd.read_csv("tumors.csv")
print(df.head())
print(df["diagnosis"].value_counts())
print(df.describe().round(2))
```
```output
     id diagnosis  radius  texture    edge  spots
0  1000         B   13.23    21.05  0.0955   7.37
1  1001         B   13.36    23.45  0.1085  10.07
2  1002         B   15.18    19.74  0.0667   9.71
3  1003         B   15.50    12.23  0.0651   6.22
4  1004         B   14.92    18.82  0.1104   6.72
diagnosis
B    184
M    116
Name: count, dtype: int64
            id  radius  texture    edge   spots
count   300.00  300.00   300.00  300.00  300.00
mean   1149.50   14.31    19.08    0.10    7.87
std      86.75    2.97     4.07    0.02    2.12
min    1000.00    6.38     8.27    0.05    1.11
25%    1074.75   12.28    16.56    0.09    6.52
50%    1149.50   14.52    19.10    0.10    8.02
75%    1224.25   16.29    21.72    0.11    9.26
max    1299.00   21.89    30.18    0.15   12.79
```
**Explanation:**
- `head()` shows 5 rows: an id, the diagnosis and 4 features.
- There are 184 B and 116 M, so the two classes are not equal.
- `describe()` shows the scale of each column.
Three observations: the scales are very different (radius and edge), the classes are not equal, and the id is not a feature.
#### The real file is different
- It has **no line with the names** of the columns. Read the description of the dataset to know them.
- Column 1 is the id, column 2 is the diagnosis (M or B), then come the 30 features.
- Explore it as you did in dslr: histograms, correlations, copies.

Read your subject for the exact rules: the names of the programs, the options, the files.
#### Keep the same proportion
If 39% of the tumors are malignant, each part should have about 39%. This is the **stratified** split of dslr: cut each class separately.
#### Fix the seed
With a seed, the split is always the same. Then you can compare two networks honestly.
#### Do not standardize here
The mean and the std come from the training part only, and you compute them in the training program. So write the original values in the two files.
### solved
Why is it a problem if the split changes every time you start the program?
```begin
import numpy as np

rng = np.random.default_rng(0)
real_quality = 0.95

# write your code here
```
### plan
1. **You change the network,** and the validation accuracy goes from 0.95 to 0.97.
2. **Is the network better?** Or was the second validation part easier? You cannot know.
3. **With 60 examples,** one example is 1.7%. Luck alone can move the score by several points.
4. **So** fix the seed for the comparison. At the end, try some other seeds to see how stable your result is.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start
rng = np.random.default_rng(0)
# the network is really right in 95% of the cases
real_quality = 0.95
# 8 different validation parts of 60 examples
scores = [(rng.random(60) < real_quality).mean() for _ in range(8)]
# the network did not change
print("same network, 8 different validation parts:")
# but the score changes, only by luck
print(np.round(scores, 3))
```
```output
same network, 8 different validation parts:
[0.967 0.9   0.917 0.933 0.917 0.967 0.917 0.983]
```
### practice
Write `split_file(path, train_path, val_path, part=0.2, seed=0)`:

- read the CSV at `path`. Its first line contains the names: write this line in both new files.
- the column `diagnosis` is the class. For **each class**, put `int(n * part)` examples in the validation.
- shuffle with the seed, and mix the classes in the two files too: not all the M first
- do not change the texts of the values
```starter
import csv
import random

def split_file(path, train_path, val_path, part=0.2, seed=0):
    pass


split_file("tumors.csv", "train.csv", "validation.csv")
```
```tests
import csv, os
for f in ("a.csv", "b.csv", "c.csv", "d.csv"):
    if os.path.exists(f): os.remove(f)
split_file("tumors.csv", "a.csv", "b.csv", .2, 0)
assert os.path.exists("a.csv") and os.path.exists("b.csv"), "The two files do not exist yet."
rd = lambda p: list(csv.reader(open(p, newline="")))
full, a, b = rd("tumors.csv"), rd("a.csv"), rd("b.csv")
assert a and b and a[0] == full[0] and b[0] == full[0], "Write the line with the names at the top of the two files."
A, B = a[1:], b[1:]
assert all(len(r) == 6 for r in A + B), "Some lines do not have 6 values. On Windows, open the files with newline=''."
assert len(A) + len(B) == 300, f"The two files should contain 300 examples together, but they contain {len(A) + len(B)}."
assert sorted(A + B) == sorted(full[1:]), "Each example must be in exactly one file, with the same texts as in the original."
m = sum(r[1] == "M" for r in full[1:]); vm = sum(r[1] == "M" for r in B)
assert vm == int(m * .2) and len(B) - vm == int((300 - m) * .2), f"The validation should have {int(m * .2)} M and {int((300 - m) * .2)} B, but it has {vm} and {len(B) - vm}. Cut each class separately."
for n, P in (("training", A), ("validation", B)):
    l = [r[1] for r in P]
    assert l != sorted(l) and l != sorted(l, reverse=True), f"In the {n} file, all the examples of one class come first. Shuffle again at the end."
split_file("tumors.csv", "c.csv", "d.csv", .2, 0)
assert rd("d.csv") == b and rd("c.csv") == a, "The same seed must give the same files."
split_file("tumors.csv", "c.csv", "d.csv", .2, 1)
assert sorted(rd("d.csv")) != sorted(b), "Another seed must give another split."
split_file("tumors.csv", "c.csv", "d.csv", .5, 1)
assert len(rd("d.csv")) - 1 == m // 2 + (300 - m) // 2, "Use the value of part."
```
### hints
- `rng = random.Random(seed)`, then `rng.shuffle(a_list)`.
- Make a dict: class → list of rows. Shuffle each list, then cut it at `int(len(rows) * part)`.
- Shuffle the two final lists before you write them.
### quiz
? 39% of the tumors are malignant. How many should be malignant in the validation part?
+ about 39%
- 50%
- all of them
@ Keep the same proportion
> This is a stratified split: cut each class separately.
? Why do you fix the seed?
+ to compare two networks on the same split
- to get a better score
- to hide the data
@ Fix the seed
> The split is then always the same.
? Which values do you write in the two files?
+ the original ones
- the standardized ones
- only the mean
@ Do not standardize here
> The mean and the std are computed later, on the training part only.
### summary
Cut the data one time, into two files, and never mix them again.
#### What to remember
- Stratified split: cut each class separately, so the two parts have the same mix.
- Fix the seed, to compare networks on the same split.
- Save the original values. The mean and the std come later, from the training part only.

## Write feedforward and backpropagation
### level
very important
### overview
Now the heart of the project: a network with **any number of layers**, that you write only with NumPy.

You already have all the pieces from the lessons. Here you put them in one class.
### course
#### Two methods
- `forward(X)`: from the features to the probabilities. Keep the output of each layer in `self`.
- `backward(y)`: from the error back to the first layer. Keep the gradient of each W and b.
```text
forward:   A[0] = X,  then for each layer:  Z = A[i] @ W[i] + b[i],  A[i+1] = relu(Z) or softmax(Z)
backward:  G = (P - Y) / n,  then for i from the last layer to 0:
               dW[i] = A[i].T @ G
               db[i] = G.sum(axis=0)
               if i > 0:  G = (G @ W[i].T) * (A[i] > 0)
```
With ReLU, `A[i] > 0` is the same as `Z > 0`, so you do not need to keep Z.
#### Why "any number of layers"?
Because the user of your program chooses the sizes. A list and a loop are shorter than W1, W2, W3, and there are fewer mistakes.
#### Work in small steps
1. Write `forward`, and check the shapes and the sum of the probabilities.
2. Write `backward`, and check the shapes.
3. Do the **gradient check**. Do not start the training before it is good.
#### Forbidden and allowed
Your subject says which libraries you can use. The rule in general: NumPy for the matrices is fine, but a library that contains neural networks is not.
### solved
Write a tool that checks the gradients of **any** network, as long as you give it a loss function and a list of arrays.
```begin
import numpy as np

w = np.array([1.0, -2.0, 3.0])

def check_gradients(loss, arrays, gradients, h=1e-5):
    pass          # write your code here, in place of pass


# try it
print("right gradient:", check_gradients(lambda: (w ** 2).sum(), [w], [2 * w]))
print("wrong gradient:", check_gradients(lambda: (w ** 2).sum(), [w], [3 * w]))
```
### plan
1. **Do not touch the inside of the network.** The tool receives `loss()`, a function without parameters, and the arrays.
2. **For each value of each array:** move it a little up, then a little down, measure, and put it back.
3. **Compare** with a relative error: the difference divided by the size. Below 1e-6 is excellent. Above 1e-3 there is a bug.
4. **Test the tool** on something simple, where you know the slope.
### solution
```python
# NumPy, for the arrays
import numpy as np

# loss is a function, arrays are the weights, gradients are your results
def check_gradients(loss, arrays, gradients, h=1e-5):
    # the worst error so far
    worst = 0
    # each array with its gradient
    for array, gradient in zip(arrays, gradients):
        # each place in the array
        for i in np.ndindex(array.shape):
            # remember the value
            keep = array[i]
            # a little bigger
            array[i] = keep + h
            # the loss there
            up = loss()
            # a little smaller
            array[i] = keep - h
            # the loss there
            down = loss()
            # put the old value back
            array[i] = keep
            # the real slope
            real = (up - down) / (2 * h)
            # the difference, compared with the size of the numbers
            worst = max(worst, abs(real - gradient[i]) / max(1e-8, abs(real) + abs(gradient[i])))
    # almost 0 is good
    return worst

# three weights for the test
w = np.array([1.0, -2.0, 3.0])
# the derivative of w² is 2w
print("right gradient:", check_gradients(lambda: (w ** 2).sum(), [w], [2 * w]))
# 3w is wrong, and the tool sees it
print("wrong gradient:", check_gradients(lambda: (w ** 2).sum(), [w], [3 * w]))
```
```output
right gradient: 2.548006250370796e-11
wrong gradient: 0.19999999999685547
```
### practice
Write the class `Network`:

- `Network(sizes, seed=0)` creates `self.W` and `self.b`, two lists with one array per layer. Use the He size and biases of 0.
- `forward(X)` returns the probabilities: ReLU in the hidden layers, softmax at the end. It must work with big scores.
- `backward(y)` uses the values of the last `forward`. y contains the class numbers. It returns `(dW, db)`: two lists in the same order as `self.W` and `self.b`.

Copy the tool of the exercise above to test your class.
```starter
import numpy as np

class Network:
    def __init__(self, sizes, seed=0):
        pass

    def forward(self, X):
        pass

    def backward(self, y):
        pass


net = Network([4, 8, 8, 2])
X = np.random.default_rng(0).normal(size=(5, 4))
print(net.forward(X))
```
```tests
import numpy as np
n = Network([4, 6, 5, 3], 1)
assert hasattr(n, "W") and hasattr(n, "b"), "Create self.W and self.b in __init__."
assert [w.shape for w in n.W] == [(4, 6), (6, 5), (5, 3)], f"The shapes of W should be (4, 6), (6, 5), (5, 3). You have {[np.shape(w) for w in n.W]}."
assert [v.shape for v in n.b] == [(6,), (5,), (3,)] and all((v == 0).all() for v in n.b), "Each b is an array of zeros, with one value per neuron."
assert abs(Network([400, 300, 2]).W[0].std() / np.sqrt(2 / 400) - 1) < .05, "The std of the first weights should be sqrt(2 / inputs)."
rng = np.random.default_rng(5)
X, y = rng.normal(size=(8, 4)), rng.integers(0, 3, 8)
for v in n.b: v += rng.normal(size=v.shape) * .3
P = n.forward(X)
assert P is not None, "forward returns nothing yet."
assert np.shape(P) == (8, 3), f"forward should return the shape (8, 3), but it returns {np.shape(P)}."
assert np.allclose(P.sum(1), 1), "The probabilities of each row should have a sum of 1."
def scores(X):
    A = X
    for i in range(3): A = A @ n.W[i] + n.b[i]; A = np.maximum(0, A) if i < 2 else A
    return A
def loss():
    Z = scores(X); Z = Z - Z.max(1, keepdims=True)
    return -(Z - np.log(np.exp(Z).sum(1, keepdims=True)))[np.arange(8), y].mean()
Z = scores(X); e = np.exp(Z - Z.max(1, keepdims=True))
assert np.allclose(P, e / e.sum(1, keepdims=True)), "The probabilities are wrong. ReLU in the hidden layers only, then softmax on the last scores."
assert np.isfinite(n.forward(X * 1e5)).all(), "With big scores you get nan. Remove the maximum of each row before the exponential."
n.forward(X)
r = n.backward(y)
assert r is not None and len(r) == 2, "backward should return two lists: dW and db."
dW, db = r
assert len(dW) == 3 and len(db) == 3, "There are 3 layers, so dW and db should have 3 arrays each."
for i in (2, 1, 0):
    for name, arr, got in ((f"db[{i}]", n.b[i], db[i]), (f"dW[{i}]", n.W[i], dW[i])):
        assert np.shape(got) == arr.shape, f"{name} should have the shape {arr.shape}, but it has {np.shape(got)}. Is the order of the list right?"
        want = np.zeros_like(arr)
        for k in np.ndindex(arr.shape):
            o = arr[k]; arr[k] = o + 1e-6; a = loss(); arr[k] = o - 1e-6; b = loss(); arr[k] = o
            want[k] = (a - b) / 2e-6
        assert np.allclose(got, want, atol=1e-5), f"{name} is not the real slope of the loss." + (" Start with G = (P - Y) / n." if i == 2 else " The layers after it are right, so look at the step back: (G @ W.T) * (A > 0).")
one = Network([4, 2]); one.forward(X)
assert one.backward(y % 2)[0][0].shape == (4, 2), "The class should also work with only one layer."
```
### hints
- In `forward`: `self.A = [X]`, and add the output of each layer.
- `for i in reversed(range(len(self.W)))` goes from the last layer to the first.
- Make `dW = [None] * len(self.W)` first, then fill `dW[i]`. The order is then right.
### quiz
? What must `forward` keep for `backward`?
+ the output of each layer
- only the last output
- the loss of each epoch
@ Two methods
> Each gradient of W needs the input of its layer.
? Why do you use a list and a loop for the layers?
+ the user chooses how many layers there are
- a loop is faster than NumPy
- a list uses no memory
@ Why "any number of layers"?
> And there are fewer mistakes than with W1, W2, W3.
? What do you do before you start the training?
+ the gradient check
- the learning curves
- the prediction program
@ Work in small steps
> If the gradients are wrong, the training teaches you nothing.
### summary
Write one class that works with any number of layers: a list of weights, and a loop over it.
#### What to remember
- `forward` keeps the output of each layer, and `backward` uses them in the other direction.
- All the gradients first, then the update.
- Do the gradient check before you train. It compares your gradients with very small changes of the weights.

## Train with at least two hidden layers
### level
important
### overview
You have the forward, the backward and the optimizers. Now write the training: many epochs, small batches, and the four numbers that you print after each epoch.
### course
#### What one epoch does
1. Shuffle, and cut into batches.
2. For each batch: forward, backward, update.
3. At the end, compute the loss and the accuracy on **all** the training data and on the validation data.
4. Print them, and save them for the curves.

**Example 1: print one line for each epoch**
```python
for epoch, (a, b) in enumerate([(0.6512, 0.6603), (0.4120, 0.4377), (0.2981, 0.3315)], 1):
    print(f"epoch {epoch:02d}/70 - loss: {a:.4f} - val_loss: {b:.4f}")
```
```output
epoch 01/70 - loss: 0.6512 - val_loss: 0.6603
epoch 02/70 - loss: 0.4120 - val_loss: 0.4377
epoch 03/70 - loss: 0.2981 - val_loss: 0.3315
```
**Explanation:**
- `enumerate(..., 1)` starts to count at 1.
- `:02d` writes the number with 2 places: 01, 02. `:.4f` keeps 4 numbers after the point.
- The losses are invented here, only to show the format.
#### Prepare the features
Standardize with the mean and the std of the **training** part. Without this, the feature "radius" (about 14) is far bigger than "edge" (about 0.1), and the training is very slow.
#### First values to try
| Choice | Start with |
|---|---|
| Hidden layers | 2 layers of 16 to 32 |
| Activation | ReLU |
| Learning rate | 0.05 with SGD, 0.005 with Adam |
| Batch | 16 to 32 |
| Epochs | 50 to 100 |

Change **one** thing at a time, and write the results in a table.
#### Is a network useful here?
Always compare with a simple model:

**Example 2: the score to beat**
```python
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("tumors.csv")
model = make_pipeline(StandardScaler(), LogisticRegression())
print(cross_val_score(model, df.iloc[:, 2:], df["diagnosis"], cv=5).mean().round(3))
```
```output
0.767
```
**Explanation:**
- `df.iloc[:, 2:]` takes all the rows, and the columns from position 2. So the id and the diagnosis are left out.
- `cv=5` gives 5 scores, and we take the mean: 0.767.
- Your network should be better than this simple model.
One straight boundary is not enough for this invented data, so your network has something to win. (scikit-learn is slow to load the first time. In your project, use it only to compare.)
### solved
The training loss is `nan` after 3 epochs. Find the reason with a method, not by luck.
```begin
import numpy as np

rng = np.random.default_rng(0)
X = np.column_stack([rng.normal(14, 3, 100), rng.normal(0.1, 0.02, 100)])
y = (X[:, 0] > 14).astype(float) * 10

# write your code here
```
### plan
1. **Are the features standardized?** Print their mean and std.
2. **Is there a `nan` in the data?** `np.isnan(X).any()`.
3. **Divide the learning rate by 10.** If the `nan` disappears, the steps were too big.
4. **Is the log protected?** `log(0)` is −inf. Use `np.clip`.
5. **Print the size of the gradients** at each epoch. You will see the explosion before the `nan`.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start
rng = np.random.default_rng(0)
# two features: one is near 14, the other near 0.1
X = np.column_stack([rng.normal(14, 3, 100), rng.normal(0.1, 0.02, 100)])
# what we want to guess
y = (X[:, 0] > 14).astype(float) * 10

# the same training on raw data, then on standardized data
for name, table in [("raw", X), ("standardized", (X - X.mean(0)) / X.std(0))]:
    # the weights start at 0
    w = np.zeros(2)
    # 200 steps
    for _ in range(200):
        # one step of gradient descent
        w -= 0.05 * table.T @ (table @ w - y) / 100
    # with raw data the numbers explode
    print(f"{name:13} weights: {w}")
```
```output
raw           weights: [-5.17107179e+195 -3.45955036e+193]
standardized  weights: [ 4.11217836 -0.05905403]
```
### practice
Write `train_network(X, y, X_val, y_val, epochs, seed=0)` with your own network. Use at least two hidden layers. No scikit-learn, no PyTorch.

- X and X_val contain **raw** features. y and y_val contain 0 and 1.
- return `(predict, history)`
- `predict(X)` receives raw features and returns the probabilities, with the shape (examples, 2)
- `history` is a dict with four lists, one value per epoch: `"loss"`, `"val_loss"`, `"accuracy"`, `"val_accuracy"`

The goal: at least 0.93 on the validation part, with 100 epochs. Paste your `Network` and your optimizer here.
```starter
import numpy as np
import pandas as pd

def train_network(X, y, X_val, y_val, epochs, seed=0):
    pass


df = pd.read_csv("tumors.csv")
X = df[["radius", "texture", "edge", "spots"]].to_numpy()
y = (df["diagnosis"] == "M").to_numpy().astype(int)
order = np.random.default_rng(0).permutation(len(X))
train, val = order[60:], order[:60]
result = train_network(X[train], y[train], X[val], y[val], epochs=20)
if result:
    print(result[1]["val_accuracy"][-1])
```
```tests
import numpy as np, pandas as pd, re
assert not re.search(r"sklearn|torch|tensorflow|keras", code), "Use your own network, without scikit-learn or PyTorch."
df = pd.read_csv("tumors.csv")
X = df[["radius", "texture", "edge", "spots"]].to_numpy(); y = (df["diagnosis"] == "M").to_numpy().astype(int)
o = np.random.default_rng(4).permutation(300); a, b = o[60:], o[:60]
keep = X.copy()
r = train_network(X[a], y[a], X[b], y[b], epochs=100)
assert r is not None and len(r) == 2, "Return two things: predict and history."
predict, h = r
assert set(h) >= {"loss", "val_loss", "accuracy", "val_accuracy"}, f"history needs the four lists loss, val_loss, accuracy and val_accuracy. You have {sorted(h)}."
for k in ("loss", "val_loss", "accuracy", "val_accuracy"): assert len(h[k]) == 100, f'history["{k}"] should have 100 values, one per epoch. It has {len(h[k])}.'
P = np.asarray(predict(X[b]))
assert P.shape == (60, 2), f"predict should return the shape (60, 2), but it returns {P.shape}."
assert np.allclose(P.sum(1), 1), "The two probabilities of each row should have a sum of 1."
acc = (P.argmax(1) == y[b]).mean()
assert abs(acc - h["val_accuracy"][-1]) < .02, f"predict gives an accuracy of {acc:.3f} on the validation, but history says {h['val_accuracy'][-1]:.3f}. Does predict standardize the raw features with the training mean?"
assert np.allclose(predict(X[b][:1]), P[:1], atol=1e-6), "The answer for one tumor changes when it is alone. Do not compute a new mean and std in predict."
assert h["loss"][-1] < h["loss"][0], "The training loss did not go down."
ta = (np.asarray(predict(X[a])).argmax(1) == y[a]).mean()
assert ta >= .92, f"The training accuracy is only {ta:.2f}. Train more, or change the learning rate or the sizes."
assert acc >= .93, f"The validation accuracy is {acc:.2f}, and the goal is 0.93. Try other sizes, another learning rate, or a little regularization."
```
### hints
- Compute `mean` and `std` from X at the start. Use them for X, X_val, and inside `predict`.
- `predict` can be a function defined inside `train_network`: it remembers `mean`, `std` and the network.
- `[4, 16, 16, 2]` with your Adam at 0.005 and batches of 32 is a good start.
- For your optimizer, `net.W + net.b` is one list with all the arrays, and `dW + db` is the list of the gradients in the same order.
### quiz
? When do you compute the two losses that you print?
+ at the end of the epoch, on all the data
- after the first batch
- only after the last epoch
@ What one epoch does
> For the training data and for the validation data.
? You forget to standardize the features. What do you see?
+ a very slow training
- a better network
- no change
@ Prepare the features
> "radius" is far bigger than "edge", so one learning rate is not good for both.
? Why do you compare with a logistic regression?
+ to know if the network is useful
- because the subject forbids networks
- to choose the seed
@ Is a network useful here?
> If a simple model is as good, you do not need a network.
### summary
Each epoch: shuffle, go through the small batches, update, then measure on all the data.
#### What to remember
- Print four numbers: loss and accuracy, for the training and for the validation.
- Standardize the features, or the training is very slow.
- Compare with a logistic regression, to know if the network is useful.

## Plot loss and accuracy curves
### level
important
### overview
Two images at the end of the training: the loss and the accuracy. Each one has two lines, training and validation.

They are part of the project, and they are your best tool to decide what to change.
### course
#### One figure, two charts
**Example: two charts in one figure**
```python
import matplotlib.pyplot as plt

fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
axes[0].plot([1, 2, 3, 4], [0.7, 0.4, 0.3, 0.25], label="training")
axes[0].plot([1, 2, 3, 4], [0.7, 0.45, 0.38, 0.36], "--", label="validation")
axes[0].set_xlabel("Epoch")
axes[0].set_ylabel("Loss")
axes[0].legend()
axes[1].plot([1, 2, 3, 4], [0.5, 0.8, 0.9, 0.92], label="training")
axes[1].set_xlabel("Epoch")
axes[1].set_ylabel("Accuracy")
fig.tight_layout()
plt.show()
```
```output
picture: plot-loss-and-accuracy-curves-1.png | two charts in one figure
```
**Explanation:**
- `axes[0]` is the left chart, for the loss. `axes[1]` is the right one, for the accuracy.
- `"--"` draws a dashed line, so you can see the validation next to the training.
- A good loss goes down, and a good accuracy goes up.
#### Make them easy to read
- names on the axes, and a legend
- the same color for "training" in the two charts
- epochs start at 1, not at 0
- mark the best epoch
#### Compare several trainings
A good bonus: draw the validation loss of several networks on the same chart. Save each history in a file (JSON), with a name such as `adam_16x16.json`. Then a small program draws the files that you choose.
#### Read before you change
Use the table of the lesson "Learning curves". Say in one sentence what you see, then what you change.
### solved
The line of the loss jumps a lot, and you do not see the direction. Make a smooth version without hiding the truth.
```begin
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
loss = 0.6 * np.exp(-np.arange(80) / 20) + 0.1 + rng.normal(0, 0.04, 80)

# write your code here
```
### plan
1. **A moving average:** each point becomes a mix of the old average and the new value. You know this formula from Momentum.
2. **Draw both:** the real line very light, the smooth line on top.
3. **Say it in the legend.** A smooth line alone can hide a problem.
### solution
```python
# to draw charts
import matplotlib.pyplot as plt
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start
rng = np.random.default_rng(0)
# a loss that goes down, with noise
loss = 0.6 * np.exp(-np.arange(80) / 20) + 0.1 + rng.normal(0, 0.04, 80)
# the first value stays the same
smooth = [loss[0]]
# take the next values
for v in loss[1:]:
    # 85% of the old smooth value, 15% of the new one
    smooth.append(0.85 * smooth[-1] + 0.15 * v)
# the real values stay visible, but light
plt.plot(loss, color="tab:blue", alpha=0.3, label="real values")
# the smooth line, dark
plt.plot(smooth, color="tab:blue", label="smooth (0.85)")
# names and legend
plt.xlabel("Epoch"); plt.ylabel("Loss"); plt.legend()
# show the chart
plt.show()
```
```output
picture: plot-loss-and-accuracy-curves-solution.png | Plot loss and accuracy curves
```
### practice
Write `plot_history(history)`. `history` has the four lists `"loss"`, `"val_loss"`, `"accuracy"`, `"val_accuracy"`.

- one figure with two charts side by side: the loss on the left, the accuracy on the right
- two lines in each chart: first the training, then the validation. x starts at 1.
- names on all the axes, and a legend in each chart
- in the loss chart, a **vertical** line at the epoch with the smallest validation loss (`axvline`)
```starter
import matplotlib.pyplot as plt

def plot_history(history):
    pass


history = {
    "loss": [0.70, 0.45, 0.30, 0.20, 0.12, 0.08],
    "val_loss": [0.71, 0.50, 0.38, 0.35, 0.37, 0.42],
    "accuracy": [0.55, 0.80, 0.88, 0.93, 0.97, 0.99],
    "val_accuracy": [0.52, 0.76, 0.85, 0.88, 0.88, 0.86],
}
plot_history(history)
plt.show()
```
```tests
import matplotlib.pyplot as plt, numpy as np
plt.close("all")
h = {"loss": [.7, .4, .3, .2, .1], "val_loss": [.71, .5, .33, .36, .4], "accuracy": [.5, .8, .9, .95, .99], "val_accuracy": [.5, .7, .85, .86, .84]}
plot_history(h)
assert plt.get_fignums(), "I do not see any figure."
ax = plt.gcf().axes
assert len(ax) == 2, f"The figure should have 2 charts, but it has {len(ax)}. Use plt.subplots(1, 2)."
def lines(a): return [np.asarray(l.get_ydata(), float) for l in a.lines if len(l.get_xdata()) == 5]
for a, k, n in ((ax[0], "loss", "left"), (ax[1], "accuracy", "right")):
    L = lines(a)
    assert len(L) == 2, f"The {n} chart should have two lines with one point per epoch: training and validation."
    assert np.allclose(L[0], h[k]) and np.allclose(L[1], h["val_" + k]), f'The {n} chart should show "{k}" first, then "val_{k}".'
    x = [l for l in a.lines if len(l.get_xdata()) == 5][0].get_xdata()
    assert list(x) == [1, 2, 3, 4, 5], "The first epoch is number 1: x should be 1, 2, 3, 4, 5."
    assert a.get_xlabel() and a.get_ylabel(), f"Put names on the two axes of the {n} chart."
    assert a.get_legend(), f"The {n} chart needs a legend."
v = [l for l in ax[0].lines if len(l.get_xdata()) == 2 and l.get_xdata()[0] == l.get_xdata()[1]]
assert v, "Add a vertical line with axvline in the loss chart."
assert v[0].get_xdata()[0] == 3, f"The smallest validation loss is at epoch 3, but your line is at {v[0].get_xdata()[0]}."
plt.close("all"); plot_history(h)
```
### hints
- `epochs = range(1, len(history["loss"]) + 1)`.
- A loop avoids writing everything two times: `for ax, key in zip(axes, ["loss", "accuracy"])`.
- The best epoch: `history["val_loss"].index(min(history["val_loss"])) + 1`.
### quiz
? Which lines are on each chart?
+ training and validation
- loss and accuracy
- weights and biases
@ One figure, two charts
> One chart for the loss, and one for the accuracy.
? What makes the charts easy to read?
+ the same color for "training" in both
- a new color for each epoch
- no legend
@ Make them easy to read
> And names on the axes.
? What do you do before you change something in the network?
+ say in one sentence what the curves show
- delete the old curves
- change three things at once
@ Read before you change
> Read first, and then change.
### summary
Make two charts, loss and accuracy, each with two lines: training and validation.
#### What to remember
- Use the same color for the training in the two charts, and write the names of the axes.
- First say in one sentence what you see. Then change one thing.
- The distance between the two lines shows the overfitting.

## Save the network and predict from it
### level
important
### overview
The training program and the prediction program are two different programs. A file connects them: it contains the network and everything that the prediction needs.

The prediction program loads it, reads a dataset, and evaluates the result with the binary cross-entropy.
### course
#### What goes in the file
| In the file | Why |
|---|---|
| the sizes, or all the W and b | to build the same network |
| the activation of each layer | if the user can choose it |
| mean and std of the training | to prepare the new data in the same way |
| the names of the features | if you did not use all of them |

#### Two easy formats
- **JSON:** you can read it. Arrays must become lists: `W.tolist()`.
- **.npz:** made for NumPy, small and exact.

**Example: save the weights in JSON**
```python
import json
import numpy as np

W = np.random.default_rng(0).normal(size=(2, 2))
with open("w.json", "w") as f:
    json.dump({"W": W.tolist()}, f)
with open("w.json") as f:
    again = np.array(json.load(f)["W"])
print("exactly the same:", np.array_equal(W, again))
```
```output
exactly the same: True
```
**Explanation:**
- `W.tolist()` changes the array into lists, because JSON does not know NumPy.
- `np.array(...)` makes an array again from the lists.
- `np.array_equal` compares all the numbers. True: nothing is lost.
Avoid pickle if the file can come from another person: it can run hidden code.
#### Binary cross-entropy
The subject asks for this number to evaluate the predictions. p is the probability of "malignant":
```text
E = - mean( y * log(p) + (1 - y) * log(1 - p) )
```
Protect the log: keep p between 1e-15 and 1 − 1e-15.
#### Which mistakes matter?
For a cancer, a false negative (the tumor is malignant and the network says benign) is much worse than a false positive. Print the confusion matrix too, and be ready to talk about it at the evaluation.
### solved
Your prediction program gives an accuracy of 0.62 on the training file, but the training said 0.97. Where is the bug?
```begin
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(14, 3, (200, 1))
y = (X[:, 0] > 14).astype(int)
w, b = 5.0, 0.0          # learned on standardized data

# write your code here
```
### plan
1. **The same data should give the same score.** So the bug is between the save and the prediction, not in the learning.
2. **Compare one example:** print its probabilities at the end of the training, and in the new program.
3. **If they are different,** compare step by step: the features after the preparation, then the output of layer 1, and so on. The first difference shows the bug.
4. **The usual reasons:** the mean and the std are not saved, the columns are in another order, or an activation is missing.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start
rng = np.random.default_rng(0)
# 200 students with one grade
X = rng.normal(14, 3, (200, 1))
# the right answers
y = (X[:, 0] > 14).astype(int)
# the model, and the mean and std of its training
w, b, mean, std = 5.0, 0.0, X.mean(), X.std()

# the probability of a yes
probability = lambda x: 1 / (1 + np.exp(-(w * x[:, 0] + b)))
# with the same preparation as in the training: right
print("with the saved mean and std:", ((probability((X - mean) / std) > 0.5) == y).mean())
# without it: the same model is wrong half of the time
print("without them:               ", ((probability(X) > 0.5) == y).mean())
```
```output
with the saved mean and std: 1.0
without them:                0.51
```
### practice
A model is a dict: `{"W": [...], "b": [...], "mean": ..., "std": ...}`. `W` and `b` are lists of NumPy arrays (one per layer), and `mean` and `std` are NumPy arrays.

1. `save_model(path, model)` writes everything in one file. No pickle.
2. `load_model(path)` returns the same dict, with NumPy arrays.
3. `evaluate(model, X, y)` receives raw features. It returns `(bce, accuracy)`. Hidden layers: ReLU. End: softmax with 2 classes. y is 1 for malignant.
```starter
import json
import numpy as np

def save_model(path, model):
    pass

def load_model(path):
    pass

def evaluate(model, X, y):
    pass


rng = np.random.default_rng(0)
model = {
    "W": [rng.normal(size=(4, 8)), rng.normal(size=(8, 2))],
    "b": [np.zeros(8), np.zeros(2)],
    "mean": np.array([14.0, 19.0, 0.1, 8.0]),
    "std": np.array([3.0, 4.0, 0.02, 2.0]),
}
save_model("network.json", model)
print(load_model("network.json"))
```
```tests
import numpy as np, os, re
assert "pickle" not in code, "Do not use pickle."
rng = np.random.default_rng(9)
def mk(s): return {"W": [rng.normal(size=(a, b)) for a, b in zip(s, s[1:])], "b": [rng.normal(size=b) for b in s[1:]], "mean": rng.normal(10, 3, s[0]), "std": rng.uniform(1, 3, s[0])}
m = mk([3, 6, 5, 2])
if os.path.exists("net.x"): os.remove("net.x")
if os.path.exists("net.x.npz"): os.remove("net.x.npz")
save_model("net.x", m)
assert os.path.exists("net.x"), "The file does not exist. Use exactly the path that you receive." + (" np.savez adds .npz to the name: give it an open file." if os.path.exists("net.x.npz") else "")
save_model("other.x", mk([3, 4, 2]))
g = load_model("net.x")
assert g is not None, "load_model returns nothing yet."
assert set(g) >= {"W", "b", "mean", "std"}, "The loaded dict needs W, b, mean and std."
assert len(g["W"]) == 3 and len(g["b"]) == 3, "The number of layers changed."
assert all(isinstance(a, np.ndarray) for a in [*g["W"], *g["b"], g["mean"], g["std"]]), "After the loading, everything should be a NumPy array, not a list."
assert all(np.array_equal(a, b) for k in ("W", "b") for a, b in zip(g[k], m[k])) and np.array_equal(g["mean"], m["mean"]) and np.array_equal(g["std"], m["std"]), "The values changed. Save all the digits."
X = rng.normal(10, 4, (40, 3)); y = rng.integers(0, 2, 40)
A = (X - m["mean"]) / m["std"]
for i in range(3): A = A @ m["W"][i] + m["b"][i]; A = np.maximum(0, A) if i < 2 else A
p = 1 / (1 + np.exp(-(A[:, 1] - A[:, 0]))); q = np.clip(p, 1e-15, 1 - 1e-15)
want = -(y * np.log(q) + (1 - y) * np.log(1 - q)).mean(), ((p > .5) == y).mean()
r = evaluate(m, X, y)
assert r is not None and len(r) == 2, "evaluate should return two numbers: bce and accuracy."
assert abs(r[1] - want[1]) < 1e-9, f"The accuracy should be {want[1]:.3f}, but it is {r[1]:.3f}. Did you standardize with the mean and the std of the model?"
assert abs(r[0] - want[0]) < 1e-6, f"The binary cross-entropy should be {want[0]:.4f}, but it is {r[0]:.4f}. p is the probability of class 1."
m["W"][-1] = m["W"][-1] * 1e4
assert np.isfinite(evaluate(m, X, y)[0]), "With a very sure network, the result is not a normal number. Use np.clip before the log, and remove the maximum before the exponential."
```
### hints
- `[w.tolist() for w in model["W"]]` for the lists of arrays, and `np.array(...)` in the other direction.
- In `evaluate`: standardize, then your forward loop, then softmax.
- `p = np.clip(P[:, 1], 1e-15, 1 - 1e-15)`.
### quiz
? Why do you save the mean and the std of the training?
+ to prepare the new data in the same way
- to train again
- to make the file bigger
@ What goes in the file
> The weights know only features that are prepared like this.
? Why do we keep p between 1e-15 and 1 − 1e-15?
+ log(0) is infinite
- the subject wants small numbers
- to round the result
@ Binary cross-entropy
> Protect the logarithm.
? Which mistake is the worst for a cancer?
+ a false negative
- a false positive
- they are the same
@ Which mistakes matter?
> The tumor is malignant, and the network says benign.
### summary
The file must contain everything that the prediction needs: the weights, the sizes, the mean and the std.
#### What to remember
- Prepare the new data with the **saved** mean and std.
- Keep p away from 0 and 1 before the logarithm.
- For a cancer, the worst mistake is a false negative, so look at the recall too.

## Rebuild the same network in PyTorch to compare
### level
important
### overview
The last task is the best proof that you understood: build the same network in PyTorch, put **your** weights in it, and check that the two give the same answers.

Then you know that your code is right, and you know what PyTorch does inside.

**Reminder:** this page uses a small imitation of PyTorch. Run your final comparison with the real one on your computer.
### course
#### What is the same, what is different
| Yours | PyTorch |
|---|---|
| `X @ W + b` | `nn.Linear` |
| W: (inputs, neurons) | weight: (neurons, inputs) |
| `np.maximum(0, Z)` | `nn.ReLU()` |
| softmax + cross-entropy | `nn.CrossEntropyLoss()`, on the raw scores |
| your `backward` | `loss.backward()` |
| your Adam | `torch.optim.Adam` |
| float64 | float32 |

Because of float32, the results are the same only up to about 6 digits.
#### Turn W around
**Example: put our weights in PyTorch**
```python
import numpy as np
import torch
from torch import nn

W = np.arange(6.0).reshape(2, 3)
layer = nn.Linear(2, 3)
with torch.no_grad():
    layer.weight.copy_(torch.tensor(W.T))
    layer.bias.copy_(torch.zeros(3))
x = np.array([[1.0, 2.0]])
print("NumPy:  ", x @ W)
print("PyTorch:", layer(torch.tensor(x).float()))
```
```output
NumPy:   [[ 6.  9. 12.]]
PyTorch: tensor([[ 6.,  9., 12.]], grad_fn=<AddBackward0>)
```
**Explanation:**
- PyTorch stores the weights as (outputs, inputs), so we give `W.T` and not `W`.
- `torch.no_grad()` says: I change the weights by hand, do not follow this for the gradients.
- `copy_` writes the numbers inside the layer. The `_` at the end means: change it in place.
- The two lines show 6, 9, 12, so the two networks are the same.
#### Compare in this order
1. The same **scores** for the same weights.
2. The same **loss**.
3. The same **gradients**.
4. The same weights after one step.
5. Only then, compare two full trainings. They will not be identical, because the shuffling is different, but the curves should look alike.

If step 3 fails, the bug is in your backward. You do not need to look anywhere else.
#### Measure the time and the code
Count the lines and the seconds of the two versions. It is an interesting thing to show at the evaluation.
### solved
Compare the gradients of one layer: your formula, and the one of PyTorch.
```begin
import numpy as np
import torch
from torch import nn

rng = np.random.default_rng(0)
X, y, W = rng.normal(size=(6, 3)), np.array([0, 1, 1, 0, 1, 0]), rng.normal(size=(3, 2))

# write your code here
```
### plan
1. **Same weights:** copy W and b with the transpose.
2. **Your gradient:** `X.T @ (P - Y) / n`.
3. **PyTorch:** loss, `backward()`, then `layer.weight.grad`.
4. **Turn it around too:** the gradient of the weight has the shape (neurons, inputs).
### solution
```python
# NumPy, for the arrays
import numpy as np
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# a generator with a fixed start
rng = np.random.default_rng(0)
# examples, answers and weights
X, y, W = rng.normal(size=(6, 3)), np.array([0, 1, 1, 0, 1, 0]), rng.normal(size=(3, 2))
# the scores
Z = X @ W
# softmax, row by row
P = np.exp(Z) / np.exp(Z).sum(axis=1, keepdims=True)
# the gradient with your formula
mine = X.T @ (P - np.eye(2)[y]) / 6

# the same layer in PyTorch
layer = nn.Linear(3, 2, bias=False)
# no gradient is needed for a copy
with torch.no_grad():
    # copy our weights (PyTorch keeps them turned)
    layer.weight.copy_(torch.tensor(W.T))
# the same loss
loss = nn.CrossEntropyLoss()(layer(torch.tensor(X).float()), torch.tensor(y))
# PyTorch calculates its gradient
loss.backward()
# almost 0: the two gradients are the same
print("biggest difference:", np.abs(mine - layer.weight.grad.numpy().T).max())
```
```output
biggest difference: 6.91763013538349e-08
```
### practice
`layers` is a list of `(W, b)` from your NumPy network. W has the shape (inputs, neurons).

1. `to_torch(layers)` returns an `nn.Sequential` with the same weights: a ReLU after each hidden layer, and raw scores at the end.
2. `compare(layers, X, y)` returns two numbers: the loss of the PyTorch model on the data, and the biggest absolute difference between its scores and the scores of NumPy. X and y are NumPy arrays.
```starter
import numpy as np
import torch
from torch import nn

def forward(X, layers):
    for i, (W, b) in enumerate(layers):
        X = X @ W + b
        if i < len(layers) - 1:
            X = np.maximum(0, X)
    return X

def to_torch(layers):
    pass

def compare(layers, X, y):
    pass


rng = np.random.default_rng(0)
layers = [(rng.normal(size=(4, 8)), rng.normal(size=8)), (rng.normal(size=(8, 2)), rng.normal(size=2))]
X, y = rng.normal(size=(10, 4)), rng.integers(0, 2, 10)
print(to_torch(layers))
print(compare(layers, X, y))
```
```tests
import numpy as np, torch
from torch import nn
rng = np.random.default_rng(2)
s = [4, 7, 6, 2]
L = [(rng.normal(size=(a, b)), rng.normal(size=b)) for a, b in zip(s, s[1:])]
keep = [(W.copy(), b.copy()) for W, b in L]
X, y = rng.normal(size=(30, 4)), rng.integers(0, 2, 30)
m = to_torch(L)
assert m is not None, "to_torch returns nothing yet."
assert isinstance(m, nn.Module), "to_torch should return a PyTorch model."
lin = [k for k in m.modules() if isinstance(k, nn.Linear)]
assert [(k.in_features, k.out_features) for k in lin] == [(4, 7), (7, 6), (6, 2)], f"The layers should be 4 → 7, 7 → 6, 6 → 2. You have {[(k.in_features, k.out_features) for k in lin]}."
with torch.no_grad():
    for i, k in enumerate(lin):
        assert np.allclose(k.weight.detach().numpy(), L[i][0].T, atol=1e-5), f"The weights of layer {i + 1} are not yours. Copy W.T."
        assert np.allclose(k.bias.detach().numpy(), L[i][1], atol=1e-5), f"The bias of layer {i + 1} is not yours."
    out = m(torch.tensor(X).float()).numpy()
A = X
for i, (W, b) in enumerate(L): A = A @ W + b; A = np.maximum(0, A) if i < 2 else A
assert np.allclose(out, A, atol=1e-4), "The weights are right, but the scores are different. A ReLU after each hidden layer, and nothing at the end."
assert all(p.requires_grad for p in m.parameters()), "The parameters should still accept gradients."
r = compare(L, X, y)
assert r is not None and len(r) == 2, "compare should return two numbers: the loss, and the biggest difference."
Z = A - A.max(1, keepdims=True); want = -(Z - np.log(np.exp(Z).sum(1, keepdims=True)))[np.arange(30), y].mean()
assert abs(float(r[0]) - want) < 1e-4, f"The loss should be {want:.4f}, but it is {float(r[0]):.4f}. Give the raw scores to CrossEntropyLoss."
assert 0 <= float(r[1]) < 1e-4, f"The biggest difference should be tiny, but it is {float(r[1])}. Use the absolute value, then the maximum."
assert all(np.array_equal(a[0], b[0]) for a, b in zip(L, keep)), "Do not change the NumPy weights."
```
### hints
- For each layer: `linear = nn.Linear(W.shape[0], W.shape[1])`, then copy inside `torch.no_grad()`.
- Remove the last ReLU: `nn.Sequential(*parts[:-1])`.
- In `compare`: `scores = model(torch.tensor(X).float())`, then `scores.detach().numpy()` for the difference.
### quiz
? What do you do with your W before you put it in `nn.Linear`?
+ turn it around: `W.T`
- divide it by 2
- nothing
@ Turn W around
> PyTorch stores (neurons, inputs).
? What do you compare first?
+ the scores, for the same weights
- two full trainings
- the time
@ Compare in this order
> Then the loss, the gradients, and one step.
? The scores and the loss are the same, but the gradients are not. Where is the bug?
+ in your backward
- in your forward
- in PyTorch
@ Compare in this order
> You do not need to look anywhere else.
### summary
Put your weights in a PyTorch network. If the two give the same numbers, your code is right.
#### What to remember
- Turn the weights around: `W.T`, because PyTorch stores (neurons, inputs).
- Compare in this order: scores, loss, gradients, one step.
- The first difference shows you where the bug is.
