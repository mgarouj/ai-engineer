# multilayer-perceptron :: Training

## Chain rule
### level
very important
### overview
The loss depends on the output, the output depends on z, and z depends on the weight. How does the loss change when you change the weight?

The **chain rule** answers: multiply the slopes along the chain. All the learning of neural networks comes from this one idea.
### course
#### The idea with gears
A turn of the first gear makes 3 turns of the second. A turn of the second makes 2 turns of the third. So a turn of the first makes 3 × 2 = 6 turns of the third. Slopes multiply in the same way.
```text
y = f(u)  and  u = g(x)
slope of y for x  =  (slope of y for u) * (slope of u for x)
```
#### An example
y = (3x + 1)². Call the inside u = 3x + 1.

- The slope of u² is 2u.
- The slope of 3x + 1 is 3.
- So the slope of y is 2u × 3 = 6 (3x + 1).

**Example: check the chain rule**
```python
def y(x):
    return (3 * x + 1) ** 2

x, h = 2, 1e-6
print("chain rule: ", 6 * (3 * x + 1))
print("small steps:", (y(x + h) - y(x)) / h)
```
```output
chain rule:  42
small steps: 42.000009003118066
```
**Explanation:**
- The formula gives 6 × (3 × 2 + 1) = 42.
- With a very small step, we also get 42. So the formula is right.
#### For one neuron
```text
z = w * x + b        slope for w: x        slope for b: 1
a = sigmoid(z)       slope: a * (1 - a)
L = (a - y)²         slope: 2 * (a - y)

dL/dw = 2 * (a - y) * a * (1 - a) * x
dL/db = 2 * (a - y) * a * (1 - a) * 1
```
Read `dL/dw` as "the slope of L for w". The two lines share their first part. You compute it once and use it again. This is what makes backpropagation fast.
#### When there are several paths
If x influences y by two paths, compute the slope of each path, and **add** them.
### solved
L = (w·x − y)² with x = 2, y = 10 and w = 3. Find dL/dw, then do one step of gradient descent with a learning rate of 0.05.
```begin
x, y, w = 2, 10, 3

# write your code here
```
### plan
1. **Name the pieces:** z = w·x = 6, and e = z − y = −4. L = e² = 16.
2. **The slopes:** dL/de = 2e = −8, de/dz = 1, dz/dw = x = 2.
3. **Multiply:** −8 × 1 × 2 = −16. Negative: if w goes up, the loss goes down.
4. **The step:** w = 3 − 0.05 × (−16) = 3.8. The loss becomes (7.6 − 10)² = 5.76. Better than 16.
### solution
```python
# the numbers of the text
x, y, w = 2, 10, 3
# the inside of the square
e = w * x - y
# the outside gives 2e, the inside gives x
slope = 2 * e * x
# one step in the opposite direction
new_w = w - 0.05 * slope
# print the slope and the new w
print("slope:", slope, "| new w:", new_w)
# the loss is much smaller
print("loss:", e ** 2, "->", round((new_w * x - y) ** 2, 2))
```
```output
slope: -16 | new w: 3.8
loss: 16 -> 5.76
```
### practice
A neuron computes `z = w * x + b`, then `a = tanh(z)`, and the loss is `L = (a - y) ** 2`.

Write `slopes(w, b, x, y)`. It returns two numbers: `(dL/dw, dL/db)`. The slope of tanh is `1 - a ** 2`. Use the chain rule, not the small steps.
```starter
import math

def slopes(w, b, x, y):
    pass


print(slopes(0.5, 0.1, 2.0, 1.0))
```
```tests
import math
assert "1e-" not in code, "Use the chain rule here, not small steps."
def L(w, b, x, y): return (math.tanh(w * x + b) - y) ** 2
r = slopes(.5, .1, 2., 1.)
assert r is not None, "slopes returns nothing yet."
assert len(r) == 2, "Return two numbers: dL/dw and dL/db."
h = 1e-6
for q in [(.5, .1, 2., 1.), (-1., .3, .7, 0.), (.2, 0., -1.5, .5), (1., 1., 0., 2.)]:
    w, b, x, y = q
    dw, db = (L(w + h, b, x, y) - L(w - h, b, x, y)) / (2 * h), (L(w, b + h, x, y) - L(w, b - h, x, y)) / (2 * h)
    gw, gb = slopes(*q)
    assert abs(gb - db) < 1e-6, f"For w, b, x, y = {q}, dL/db should be {db:.5f}, but it is {gb:.5f}."
    assert abs(gw - dw) < 1e-6, f"For w, b, x, y = {q}, dL/dw should be {dw:.5f}, but it is {gw:.5f}. Its last piece is x."
```
### hints
- First compute z, then a.
- The part that both slopes share: `2 * (a - y) * (1 - a ** 2)`.
- For w multiply it by x. For b multiply it by 1.
### quiz
? y changes 3 times faster than u, and u changes 2 times faster than x. How fast does y change for x?
+ 6 times
- 5 times
- 1.5 times
@ The idea with gears
> Multiply the slopes along the chain.
? `z = w * x + b`. What is the slope of z for w?
+ x
- w
- 1
@ For one neuron
> And the slope for b is 1.
? x influences y by two paths. What do you do with the two slopes?
+ add them
- multiply them
- keep the biggest
@ When there are several paths
> Along one path you multiply. Between the paths you add.
### summary
To know how a weight changes the loss, multiply the slopes along the way from the weight to the loss.
#### What to remember
- Along one path: **multiply** the slopes.
- Several paths: **add** their results.
- For `z = w * x + b`, the slope for w is x, and the slope for b is 1.

## Computational graph
### level
good to know
### overview
A **computational graph** is a drawing of a calculation: each operation is a point, and the arrows show where the numbers go.

Go forward to compute the result. Go **backward** to compute all the slopes. PyTorch does exactly this for you, and here you build a mini version.
### course
#### Each operation knows only its own slope
| Operation | What goes back to a | What goes back to b |
|---|---|---|
| c = a + b | grad of c | grad of c |
| c = a × b | grad of c × **b** | grad of c × **a** |

An addition copies the gradient. A multiplication exchanges the values.
#### An example by hand
```text
a = 2, b = 3, c = 4
d = a * b = 6
L = d + c = 10

backward:
L: 1                     (we always start with 1)
d: 1,  c: 1              (addition: copy)
a: 1 * b = 3,  b: 1 * a = 2
```
Check: if a goes up by 0.1, then d goes up by 0.3, and L too. The slope is 3.

**Example: change one input at a time**
```python
a, b, c, h = 2, 3, 4, 1e-6
L = lambda a, b, c: a * b + c
print(round((L(a + h, b, c) - L(a, b, c)) / h, 3), round((L(a, b + h, c) - L(a, b, c)) / h, 3), round((L(a, b, c + h) - L(a, b, c)) / h, 3))
```
```output
3.0 2.0 1.0
```
**Explanation:**
- a goes up a little: L goes up 3 times more, because b is 3.
- b goes up: 2 times more, because a is 2.
- c goes up: exactly the same, so the slope is 1.
#### The order
A point can send its gradient back only when it has received **all** of it. So go through the points in the opposite order of the calculation. This order has a name: topological order.
#### One value used two times
In `L = a * a`, the value a receives two gradients: one from each side. **Add** them: a + a = 2a. In code this means `grad += ...`, never `grad = ...`. This is a very common bug.
### solved
Go backward by hand for L = (a + b) × b, with a = 1 and b = 2. Be careful: b is used two times.
```begin
a, b, h = 1, 2, 1e-6

# write your code here
```
### plan
1. **Forward:** s = a + b = 3, and L = s × b = 6.
2. **Start:** the gradient of L is 1.
3. **The multiplication:** s receives b = 2. And b receives s = 3.
4. **The addition** copies the 2 of s: a receives 2, and b receives 2 **more**.
5. **Total:** a has 2, b has 3 + 2 = 5.
### solution
```python
# the values, and a very small step
a, b, h = 1, 2, 1e-6
# the function
L = lambda a, b: (a + b) * b
# move only a: the slope is b = 2
print("a:", round((L(a + h, b) - L(a, b)) / h, 3))
# move only b: it is used two times, so add two slopes: b + (a + b) = 5
print("b:", round((L(a, b + h) - L(a, b)) / h, 3))
```
```output
a: 2.0
b: 5.0
```
### practice
Complete the class `Value`. It remembers how it was made, and it can send the gradients back.

- `a + b` and `a * b` make a new `Value`. It keeps its two parents, and a function `_back` that adds the right gradient to each parent.
- `backward()` is already written: it finds the right order and calls every `_back`.

After `L.backward()`, `a.grad` must be the slope of L for a.
```starter
class Value:
    def __init__(self, data, parents=()):
        self.data = data
        self.grad = 0
        self.parents = parents
        self._back = lambda: None

    def __add__(self, other):
        out = Value(self.data + other.data, (self, other))
        def back():
            pass   # add the gradient of out to self.grad and to other.grad
        out._back = back
        return out

    def __mul__(self, other):
        pass

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if v not in seen:
                seen.add(v)
                for p in v.parents:
                    visit(p)
                order.append(v)
        visit(self)
        self.grad = 1
        for v in reversed(order):
            v._back()


a, b, c = Value(2), Value(3), Value(4)
L = a + b + c
L.backward()
print(L.data, a.grad, b.grad, c.grad)
```
```tests
a, b = Value(2.), Value(3.)
L = a + b
L.backward()
assert L.data == 5, "2 + 3 should give a Value with the data 5."
assert (a.grad, b.grad) == (1, 1), f"L = a + b: the two gradients should be 1, but they are {a.grad} and {b.grad}."
a, b = Value(2.), Value(3.)
L = a * b
assert isinstance(L, Value), "a * b should return a Value."
assert L.data == 6, "2 * 3 should give 6."
L.backward()
assert (a.grad, b.grad) == (3, 2), f"L = a * b with a = 2 and b = 3: the gradients should be 3 and 2, but they are {a.grad} and {b.grad}."
a = Value(5.)
L = a * a
L.backward()
assert a.grad == 10, f"L = a * a with a = 5: the gradient should be 10, but it is {a.grad}. Use += because a receives two gradients."
a = Value(5.)
L = a + a
L.backward()
assert a.grad == 2, f"L = a + a: the gradient should be 2, but it is {a.grad}. Use +=."
a, b = Value(1.), Value(2.)
L = (a + b) * b
L.backward()
assert (a.grad, b.grad) == (2, 5), f"L = (a + b) * b with a = 1 and b = 2: I expected 2 and 5, but I got {a.grad} and {b.grad}."
w, x, b, m = Value(3.), Value(2.), Value(1.), Value(-1.)
e = w * x + b + m * Value(10.)
L = e * e
L.backward()
assert L.data == 9 and w.grad == -12 and b.grad == -6, "The gradient is wrong for (w*x + b - 10)²: multiply by out.grad in each _back."
```
### hints
- In the addition: `self.grad += out.grad` and the same for `other`.
- In the multiplication: `self.grad += other.data * out.grad`, and the opposite for `other`.
- Do not forget `out._back = back` and `return out`.
### quiz
? `c = a × b`. What goes back to a?
+ the gradient of c × b
- the gradient of c × a
- the gradient of c
@ Each operation knows only its own slope
> A multiplication exchanges the values. An addition copies the gradient.
? In which order do you go through the points in the backward pass?
+ the opposite of the calculation
- the same as the calculation
- any order
@ The order
> A point must first receive all of its gradient.
? Why do we write `grad += ...` and not `grad = ...`?
+ one value can be used several times
- it is faster
- it keeps the gradient positive
@ One value used two times
> The gradients of all its uses must be added.
### summary
Draw the calculation as points and arrows. Go forward for the result, and backward for the slopes.
#### What to remember
- An addition sends the gradient back without a change.
- A multiplication `a × b` sends gradient × b to a, and gradient × a to b.
- Use `+=` for the gradients, because one value can be used several times.

## Backpropagation
### level
very important
### overview
**Backpropagation** is the chain rule used on a full network, from the last layer to the first one. In one pass, you get the slope of the loss for **every** weight.

It is the heart of your project. Take your time here.
### course
#### Why do we need it?
To train, you need the slope of the loss for each weight. The simple way is to change one weight a little, run the network again, and look at the loss. With 10,000 weights, you run the network 10,000 times for **one** step of training.

Backpropagation gives all the slopes in one pass back. It costs about the same as two or three runs of the network. Without it, nobody could train a big network.
#### By hand, with two weights
The smallest network: `h = w1 × x`, then `guess = w2 × h`. We take x = 2, w1 = 3, w2 = 0.5, and the right answer is 1.
```text
forward
  h     = 3 × 2       = 6
  guess = 0.5 × 6     = 3
  loss  = (3 - 1)²    = 4

back, from the end to the start
  slope for guess = 2 × (3 - 1)          = 4
  slope for w2    = 4 × h    = 4 × 6     = 24
  slope for h     = 4 × w2   = 4 × 0.5   = 2
  slope for w1    = 2 × x    = 2 × 2     = 4
```
Look at the last line. For w1, we used the slope for h, which was already calculated. This is the whole trick: **each layer uses the work of the layer after it**, so nothing is calculated two times.

Check it with the slow way:

**Example 1: check two gradients**
```python
def loss(w1, w2):
    return (w2 * (w1 * 2) - 1) ** 2

h = 0.00001
print("w1:", round((loss(3 + h, 0.5) - loss(3, 0.5)) / h, 2))
print("w2:", round((loss(3, 0.5 + h) - loss(3, 0.5)) / h, 2))
```
```output
w1: 4.0
w2: 24.0
```
**Explanation:**
- We move only `w1` by a very small step, and we look at how much the loss changes: 4 times the step.
- For `w2`, it is 24 times.
- Backpropagation must give the same two numbers. If not, your code has a mistake.
#### The plan
1. **Forward:** compute and keep the output A of each layer.
2. **Start at the end:** the gradient of the scores is `P - Y`, divided by n.
3. **For each layer, from the last to the first:** compute the gradient of W and b, then send the gradient to the layer before.
4. **Update** all the weights.
#### The three formulas
G is the gradient of Z for one layer. A_before is the input of this layer.
```text
gradient of W         =  A_before.T @ G
gradient of b         =  sum of G over the examples (axis 0)
gradient of A_before  =  G @ W.T
```
Then go through the activation of the layer before: multiply by its slope. For ReLU:
```text
G of the layer before  =  (G @ W.T) * (Z_before > 0)
```
#### Read the formulas
- **For W:** a weight is responsible for the error if its input was big **and** its output was wrong. Input × error, like `error * x` in step 1.
- **For A_before:** the error goes back through the same weights, in the other direction. This is where the name comes from.
#### Use the shapes to check yourself
The gradient of W always has the shape of W. If X is (n, inputs) and G is (n, neurons), there is only one way to make (inputs, neurons): `X.T @ G`.

**Example 2: a gradient has the shape of its weight**
```python
import numpy as np

rng = np.random.default_rng(0)
A_before, G, W = rng.normal(size=(5, 4)), rng.normal(size=(5, 3)), rng.normal(size=(4, 3))
print("W ", W.shape, "gradient", (A_before.T @ G).shape)
print("b ", (3,), "gradient", G.sum(axis=0).shape)
print("A ", A_before.shape, "gradient", (G @ W.T).shape)
```
```output
W  (4, 3) gradient (4, 3)
b  (3,) gradient (3,)
A  (5, 4) gradient (5, 4)
```
**Explanation:**
- W is (4, 3), and its gradient is (4, 3) too: one number for each weight.
- (4, 5) @ (5, 3) gives (4, 3).
- For `b`, `G.sum(axis=0)` adds the 5 examples, so 3 numbers are left.
#### The most common mistakes
- You update a W, and then use the **new** W to go back. Compute all the gradients first.
- You forget the slope of the activation.
- You divide by n two times, or not at all.
#### When do you use it?
- **In your project**, you write it by hand one time, with matrices. After this, you know what happens inside.
- **In PyTorch**, it is one line: `loss.backward()`.
- **When a network does not learn**, you think with it. The slope goes back through all the layers and is multiplied each time. If the numbers are small, almost nothing arrives at the first layers.
### solved
How can you be sure that your gradients are right? Write a **gradient check**: compare them with small steps.
```begin
import numpy as np

rng = np.random.default_rng(0)
X, y, W = rng.normal(size=(6, 3)), np.array([0, 1, 1, 0, 1, 0]), rng.normal(size=(3, 2))

def forward(W):
    Z = X @ W
    e = np.exp(Z - Z.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True)

def loss(W):
    return -np.log(forward(W)[np.arange(6), y]).mean()

formula = X.T @ (forward(W) - np.eye(2)[y]) / 6          # is it right?

# write your code here
```
### plan
1. **For one weight:** compute the loss with w + h and with w − h. The slope is the difference divided by 2h.
2. **It is slow:** two forward passes for each weight. So we use it only for a test, on a tiny network.
3. **Here:** one layer with softmax. The gradient by the formula is `X.T @ (P - Y) / n`.
4. **Compare:** the difference should be almost 0, around 1e-9.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start
rng = np.random.default_rng(0)
# 6 examples, their answers, and the weights
X, y, W = rng.normal(size=(6, 3)), np.array([0, 1, 1, 0, 1, 0]), rng.normal(size=(3, 2))

# the way forward: inputs into probabilities
def forward(W):
    # the scores
    Z = X @ W
    # e to the power of each score, row by row
    e = np.exp(Z - Z.max(axis=1, keepdims=True))
    # divide each row by its sum
    return e / e.sum(axis=1, keepdims=True)

# one number that says how wrong we are
def loss(W):
    # −log of the probability of the right answer, then the mean
    return -np.log(forward(W)[np.arange(6), y]).mean()

# the gradient with our formula
formula = X.T @ (forward(W) - np.eye(2)[y]) / 6
# the gradient with small steps goes here
small_steps, h = np.zeros_like(W), 1e-5
# take each weight, one by one
for i in np.ndindex(W.shape):
    # two copies of the weights
    up, down = W.copy(), W.copy()
    # in one, this weight is a little bigger
    up[i] += h
    # in the other, a little smaller
    down[i] -= h
    # how the loss changes is the slope
    small_steps[i] = (loss(up) - loss(down)) / (2 * h)
# look at our gradient
print(formula.round(5))
# almost 0 means that the formula is right
print("biggest difference:", np.abs(formula - small_steps).max())
```
```output
[[-0.28068  0.28068]
 [-0.01396  0.01396]
 [-0.24321  0.24321]]
biggest difference: 1.3380185848177462e-11
```
### practice
A network has one hidden layer: `Z1 = X @ W1 + b1`, `A1 = relu(Z1)`, `Z2 = A1 @ W2 + b2`, `P = softmax(Z2)`. The loss is the mean cross-entropy.

Write `gradients(X, y, W1, b1, W2, b2)`. It returns `(dW1, db1, dW2, db2)`. y contains the class numbers.
```starter
import numpy as np

def softmax(Z):
    e = np.exp(Z - Z.max(axis=1, keepdims=True))
    return e / e.sum(axis=1, keepdims=True)

def gradients(X, y, W1, b1, W2, b2):
    n = len(X)
    # 1. forward: Z1, A1, Z2, P
    # 2. G2 = (P - Y) / n, then dW2 and db2
    # 3. go back to layer 1: G1, then dW1 and db1
    pass


rng = np.random.default_rng(0)
X, y = rng.normal(size=(5, 4)), np.array([0, 1, 0, 1, 1])
print(gradients(X, y, rng.normal(size=(4, 3)), np.zeros(3), rng.normal(size=(3, 2)), np.zeros(2)))
```
```tests
import numpy as np
rng = np.random.default_rng(3)
X, y = rng.normal(size=(7, 4)), np.array([0, 1, 2, 1, 1, 0, 2])
T = [rng.normal(size=(4, 5)), rng.normal(size=5), rng.normal(size=(5, 3)), rng.normal(size=3)]
def loss():
    Z = np.maximum(0, X @ T[0] + T[1]) @ T[2] + T[3]
    Z = Z - Z.max(1, keepdims=True)
    return -(Z - np.log(np.exp(Z).sum(1, keepdims=True)))[np.arange(7), y].mean()
keep = [t.copy() for t in T]
r = gradients(X, y, *T)
assert r is not None, "gradients returns nothing yet."
assert len(r) == 4, "Return four arrays: dW1, db1, dW2, db2."
assert all(np.array_equal(a, b) for a, b in zip(T, keep)), "Your function changed the weights. Only compute the gradients."
for k in (3, 2, 1, 0):
    name = ["dW1", "db1", "dW2", "db2"][k]
    assert np.shape(r[k]) == T[k].shape, f"{name} should have the shape {T[k].shape}, but it has {np.shape(r[k])}."
    want = np.zeros_like(T[k])
    for i in np.ndindex(want.shape):
        o = T[k][i]; T[k][i] = o + 1e-6; a = loss(); T[k][i] = o - 1e-6; b = loss(); T[k][i] = o
        want[i] = (a - b) / 2e-6
    if np.allclose(r[k], want * 7, atol=1e-4): raise AssertionError(f"{name} is {len(X)} times too big: divide by the number of examples.")
    tip = {"db2": "Is G2 = (P - Y) / n?", "dW2": "It is A1.T @ G2.", "db1": "Go back with G2 @ W2.T, then multiply by the slope of the ReLU.", "dW1": "It is X.T @ G1."}[name]
    assert np.allclose(r[k], want, atol=1e-5), f"{name} is not the real slope of the loss. {tip}"
```
### hints
- For `P - Y`: `G2 = P.copy()`, then `G2[np.arange(n), y] -= 1`, then divide by n.
- `dW2 = A1.T @ G2` and `db2 = G2.sum(axis=0)`.
- `G1 = (G2 @ W2.T) * (Z1 > 0)`, then the same two formulas with X.
### quiz
? Where does backpropagation start?
+ at the last layer
- at the first layer
- at all the layers at once
@ The plan
> It starts with `P - Y`, and goes back to the first layer.
? What is the gradient of W?
+ `A_before.T @ G`
- `G @ W.T`
- the sum of G
@ The three formulas
> The input of the layer times its error.
? W has the shape (4, 3). What is the shape of its gradient?
+ (4, 3)
- (3, 4)
- (1, 3)
@ Use the shapes to check yourself
> Always the same shape as W. Use this to check yourself.
? When do you update the weights?
+ after all the gradients are computed
- after each layer, during the way back
- before the forward pass
@ The most common mistakes
> Else you go back through the new W, and this is wrong.
### summary
Backpropagation is the chain rule from the last layer to the first one. In one pass, it gives the gradient of every weight.
#### What to remember
- Start with `P - Y` at the end.
- Gradient of W = (input of the layer).T @ (error of the layer), divided by the number of examples.
- To go to the layer before: multiply by W.T, then by the slope of the activation.
- A gradient always has the same shape as its weight. Change the weights only when all the gradients are ready.

## Batch size
### level
important
### overview
The **batch size** is the number of examples that you use for one update of the weights. You met the idea in dslr. For a neural network, it is one of the first numbers that you choose.

A usual choice: 16, 32, 64 or 128.
### course
#### The words
- **Batch:** a small group of examples.
- **Step** (or iteration): one update, with one batch.
- **Epoch:** one time through all the training data.

With 455 examples and batches of 32, one epoch has 15 steps: 14 full batches, and one with the 7 examples that are left.
#### Small or big?
| | Small batch | Big batch |
|---|---|---|
| Steps per epoch | many | few |
| Direction | noisy | precise |
| Memory | little | a lot |
| Speed on a GPU | slow | fast |

A little noise is not bad. It can help the network to leave a bad place.
#### How much noise?
The noise of the gradient goes down with the **square root** of the batch size. With 4 times more examples, you have only 2 times less noise, for 4 times more work:

**Example: bigger groups, less noise**
```python
import numpy as np

rng = np.random.default_rng(0)
gradient_of_each_example = rng.normal(1.0, 4.0, 10000)
for size in (1, 4, 16, 64, 256):
    means = [rng.choice(gradient_of_each_example, size).mean() for _ in range(2000)]
    print(f"batch {size:3}: noise {np.std(means):.2f}")
```
```output
batch   1: noise 3.99
batch   4: noise 2.02
batch  16: noise 1.01
batch  64: noise 0.50
batch 256: noise 0.26
```
**Explanation:**
- We take a group of examples 2000 times, and we look at how much the averages are different.
- With 1 example, the noise is 4. With 4 examples, it is 2. With 16, it is 1.
- So 4 times more examples cut the noise only in half.
#### Batch size and learning rate
If you make the batch bigger, there are fewer steps, and each one is more precise. So you can often use a bigger learning rate too. If you change one, test the other again.
#### Shuffle at each epoch
Shuffle the examples before each epoch. If not, the network sees the same groups in the same order again and again.
### solved
You have 455 examples. You want about 3000 steps in total with batches of 32. How many epochs do you need? What if the batch size becomes 64?
```begin
import math

examples, wanted_steps = 455, 3000

# write your code here
```
### plan
1. **Steps in one epoch:** 455 / 32 = 14.2, rounded **up**: 15.
2. **Epochs:** 3000 / 15 = 200.
3. **With 64:** 455 / 64 = 7.1, so 8 steps. 3000 / 8 = 375 epochs.
4. **Lesson:** the same number of epochs does not mean the same amount of training.
### solution
```python
# the maths functions of Python
import math

# the two batch sizes
for size in (32, 64):
    # round up, because the last batch can be small
    steps = math.ceil(455 / size)
    # 3000 steps divided by the steps of one epoch
    print(f"batch {size}: {steps} steps per epoch, {3000 / steps:.0f} epochs")
```
```output
batch 32: 15 steps per epoch, 200 epochs
batch 64: 8 steps per epoch, 375 epochs
```
### practice
Write the generator `batches(X, y, size, rng, drop_last=False)`. A generator uses `yield` to give one batch at a time: `(X_batch, y_batch)`.

- shuffle X and y in the same way, with `rng.permutation`
- the last batch can be smaller. If `drop_last` is `True`, do not give a last batch that is not full.
- every call gives a new order, because `rng` continues
```starter
import numpy as np

def batches(X, y, size, rng, drop_last=False):
    pass


rng = np.random.default_rng(0)
X, y = np.arange(20).reshape(10, 2), np.arange(10)
for X_batch, y_batch in batches(X, y, 4, rng) or []:
    print(X_batch.shape, y_batch)
```
```tests
import numpy as np
X, y = np.arange(20).reshape(10, 2), np.arange(10)
rng = np.random.default_rng(0)
g = batches(X, y, 4, rng)
assert g is not None, "batches returns nothing yet. Use yield in a loop."
b = list(g)
assert [len(q) for _, q in b] == [4, 4, 2], f"10 examples with batches of 4 give 4, 4 and 2. You have {[len(q) for _, q in b]}."
assert all(np.shape(p) == (len(q), 2) for p, q in b), "Each batch is a pair: some rows of X, and the same rows of y."
assert all(np.array_equal(p[:, 0], q * 2) for p, q in b), "X and y do not match any more. Use the same positions for both."
one = np.concatenate([q for _, q in b]).tolist()
assert sorted(one) == list(range(10)), "Every example must appear exactly one time in an epoch."
assert one != list(range(10)), "Shuffle the examples."
two = np.concatenate([q for _, q in batches(X, y, 4, rng)]).tolist()
assert one != two, "The second epoch has the same order as the first one. Use the rng that you receive, do not create a new one."
assert np.array_equal(y, np.arange(10)), "Do not shuffle the original y. Make a list of positions."
assert [len(q) for _, q in batches(X, y, 4, rng, drop_last=True)] == [4, 4], "With drop_last=True, remove the last batch if it is not full."
assert [len(q) for _, q in batches(X, y, 5, rng, drop_last=True)] == [5, 5], "With batches of 5, the last batch is full: keep it."
```
### hints
- `order = rng.permutation(len(X))`.
- `for start in range(0, len(X), size)`, then `part = order[start:start + size]`.
- If `drop_last` is true and `len(part) < size`, use `return`.
### quiz
? You have 100 examples and batches of 25. How many steps has one epoch?
+ 4
- 25
- 1
@ The words
> One step is one update, with one batch.
? What is true for a small batch?
+ the direction is noisy, but there are many steps
- it needs a lot of memory
- the direction is very precise
@ Small or big?
> A little noise can help the network to leave a bad place.
? You make the batch much bigger. What should you test again?
+ the learning rate
- the names of the classes
- the validation split
@ Batch size and learning rate
> There are fewer steps, and each one is more precise.
### summary
The batch size is the number of examples for one update of the weights.
#### What to remember
- Steps in one epoch = examples / batch size.
- Small: many steps with noise. Big: few steps, more precise, and more memory.
- Start with 32 or 64. If you change it a lot, test the learning rate again.

## Vanishing and exploding gradients
### level
important
### overview
In backpropagation, the gradient is multiplied at each layer. Multiply many numbers smaller than 1: the result **vanishes**. Multiply many numbers bigger than 1: it **explodes**.

In the first case, the first layers do not learn. In the second one, you see `nan`.
### course
#### The numbers
0.25 is the biggest slope of a sigmoid. After 10 layers: 0.25¹⁰ is about 0.000001. The first layer receives almost nothing.

**Example: what arrives at the first layer**
```python
import numpy as np

rng = np.random.default_rng(0)

def first_gradient(kind, size, layers=10, n=64):
    A, kept = rng.normal(size=(32, n)), []
    for _ in range(layers):
        W = rng.normal(0, size, (n, n))
        Z = A @ W
        A = 1 / (1 + np.exp(-Z)) if kind == "sigmoid" else np.maximum(0, Z)
        slope = A * (1 - A) if kind == "sigmoid" else (Z > 0)
        kept.append((W, slope))
    G = np.ones_like(A)
    for W, slope in reversed(kept):
        G = (G * slope) @ W.T
    return np.abs(G).mean()

print("sigmoid, Xavier:    ", first_gradient("sigmoid", np.sqrt(1 / 64)))
print("relu, He:           ", first_gradient("relu", np.sqrt(2 / 64)))
print("relu, too big:      ", first_gradient("relu", 1.0))
```
```output
sigmoid, Xavier:     6.230067418682774e-07
relu, He:            1.6937246752182413
relu, too big:       53922462.30666116
```
**Explanation:**
- The first loop goes forward and keeps the weights and the slope of each layer. The second one goes back from the end, with `reversed`.
- With the sigmoid, the first layer gets 0.0000006: it learns almost nothing.
- With ReLU and the He method, it gets 1.69: a normal size.
- With weights that are too big, it gets 54 million: it explodes.
The last layer always starts with a gradient of 1. Look at what arrives at the first layer.
#### How to see it
- **Vanishing:** the loss goes down very slowly or not at all, and the gradients of the first layers are thousands of times smaller than those of the last ones.
- **Exploding:** the loss jumps, then becomes `inf` or `nan`.
#### What to do
| Problem | Solutions |
|---|---|
| Vanishing | ReLU in place of sigmoid, He initialization, fewer layers. Later: batch normalization and residual connections. |
| Exploding | smaller learning rate, good initialization, standardized features, **gradient clipping** |

#### Gradient clipping
Measure the size (the **norm**) of all the gradients together: the square root of the sum of all the squares. If it is bigger than a limit, make all of them smaller by the same factor. The direction stays the same, only the step is shorter.
### solved
Clip the gradient [6, 8] to a maximum norm of 5.
```begin
import numpy as np

g = np.array([6.0, 8.0])

# write your code here
```
### plan
1. **The norm:** sqrt(36 + 64) = 10.
2. **10 is more than 5,** so multiply by 5 / 10 = 0.5.
3. **Result:** [3, 4]. Its norm is 5, and the direction is the same.
4. **Compare:** if you cut each number at 5, you get [5, 5]. This is another direction.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the gradient
g = np.array([6.0, 8.0])
# its norm (its length): the root of 36 + 64
norm = np.sqrt((g ** 2).sum())
# print it: 10
print("norm:", norm)
# too long, so multiply by 5 / 10. A short gradient stays the same
print("clipped:", g * min(1, 5 / norm))
```
```output
norm: 10.0
clipped: [3. 4.]
```
### practice
`grads` is a list of arrays: the gradient of each layer, from the first layer to the last one.

1. `clip(grads, max_norm)` returns a new list. Use **one** norm for all the arrays together. If it is not bigger than `max_norm`, nothing changes.
2. `diagnose(grads)` returns a text. Check in this order:

- `"exploding"` if a value is `nan` or `inf`, or if the mean of the absolute values of one layer is more than 1000
- `"vanishing"` if the mean of the absolute values of the **first** layer is more than 1000 times smaller than the one of the last layer
- `"fine"` in the other cases
```starter
import numpy as np

def clip(grads, max_norm):
    pass

def diagnose(grads):
    pass


print(clip([np.array([6.0]), np.array([[8.0]])], 5))
```
```tests
import numpy as np
G = [np.array([6., 0.]), np.array([[8.]])]
r = clip(G, 5)
assert r is not None, "clip returns nothing yet."
assert len(r) == 2 and np.shape(r[0]) == (2,) and np.shape(r[1]) == (1, 1), "Return a list with the same shapes."
assert not np.allclose(r[0], [5, 0]), "Use one norm for all the arrays together, not one norm for each array."
assert np.allclose(r[0], [3, 0]) and np.allclose(r[1], [[4]]), f"The norm is 10 and the limit is 5, so I expected [3, 0] and [[4]], but I got {r[0]} and {r[1]}."
assert G[0][0] == 6, "Do not change the arrays that you receive."
assert np.allclose(clip(G, 50)[0], [6, 0]), "The norm is 10 and the limit is 50: nothing should change."
assert np.allclose(clip([np.zeros(3)], 1)[0], 0), "If all the gradients are 0, return 0, not nan."
o = np.ones((3, 3))
assert diagnose([o, o * 2]) == "fine", "Gradients of about 1 and 2 are fine."
assert diagnose([o * 1e-7, o * .01, o]) == "vanishing", "The first layer is 10 million times smaller than the last one: vanishing."
assert diagnose([-o * .5, o]) == "fine", "Use the absolute values: a negative gradient is not a small one."
assert diagnose([o, o * 5000]) == "exploding", "A layer with a mean of 5000 is exploding."
assert diagnose([o, np.array([1., np.nan])]) == "exploding", "nan means exploding. Test it first, because nan > 1000 is False."
assert diagnose([o * 1e-7, np.array([np.inf])]) == "exploding", "Check exploding before vanishing."
```
### hints
- The norm: `np.sqrt(sum((g ** 2).sum() for g in grads))`.
- The factor is `min(1, max_norm / norm)`. Be careful if the norm is 0.
- `np.isfinite(g).all()` is `False` if there is a `nan` or an `inf`.
### quiz
? Why does the gradient vanish in a deep network with sigmoids?
+ many slopes smaller than 1 are multiplied
- the sigmoid is always 0
- the weights are deleted
@ The numbers
> The biggest slope of a sigmoid is 0.25.
? The loss jumps, and then it is `nan`. What is it?
+ exploding gradients
- vanishing gradients
- a dead ReLU
@ How to see it
> When they vanish, the loss goes down very slowly or not at all.
? What does gradient clipping do?
+ it makes a big gradient shorter, in the same direction
- it removes the small gradients
- it changes the direction
@ Gradient clipping
> All the gradients are divided by the same factor.
### summary
The gradient is multiplied at each layer. After many layers it can become almost 0, or gigantic.
#### What to remember
- Vanishing: the first layers do not learn. Use ReLU, a good initialization or residual connections.
- Exploding: the loss jumps and becomes `nan`. Use a smaller learning rate or gradient clipping.
- Clipping makes the gradient shorter, but keeps its direction.

## Momentum
### level
good to know
### overview
Imagine a heavy ball that rolls down a valley. It does not stop and turn at each small stone: it keeps its speed.

**Momentum** gives this speed to gradient descent. It remembers the previous steps, so it is faster and it zigzags less.
### course
#### The problem
In a long and narrow valley, the gradient points mostly to the walls. Gradient descent jumps from one wall to the other, and goes very slowly along the valley.
#### The formula
```text
v = beta * v + gradient
w = w - rate * v
```
- **v** is the speed. It starts at 0, with one value for each weight.
- **beta** says how much speed we keep. The usual value is 0.9.

If the gradient always points in the same direction, the speed becomes up to 1 / (1 − 0.9) = 10 times bigger than the gradient. If it changes sign at each step, the pieces cancel each other.
#### Compare
**Example: with and without momentum**
```python
import numpy as np

def slope(w):
    return np.array([1.0, 50.0]) * w

for beta in (0, 0.9):
    w, v = np.array([10.0, 1.0]), np.zeros(2)
    for step in range(100):
        v = beta * v + slope(w)
        w = w - 0.01 * v
    print(f"beta {beta}: distance to the minimum = {np.sqrt((w ** 2).sum()):.4f}")
```
```output
beta 0: distance to the minimum = 3.6603
beta 0.9: distance to the minimum = 0.0265
```
**Explanation:**
- `beta` says how much of the last speed we keep. 0 means nothing.
- Without momentum, after 100 steps we are still at 3.66 from the minimum.
- With 0.9, we are at 0.03. The speed helps in the flat direction.
#### Two versions
Some books write `v = beta * v + (1 - beta) * gradient`. Then v is an average, and you need a bigger learning rate. PyTorch uses the first version, and we too.
#### Be careful
With momentum the steps are longer. If the loss explodes, use a smaller learning rate. The ball can also go past the minimum, and come back.
### solved
The gradient is always 1, and beta is 0.9. What is the speed after 1, 2, 3 and 50 steps?
```begin
gradient, beta = 1, 0.9

# write your code here
```
### plan
1. **Step 1:** v = 0.9 × 0 + 1 = 1.
2. **Step 2:** v = 0.9 × 1 + 1 = 1.9.
3. **Step 3:** v = 0.9 × 1.9 + 1 = 2.71.
4. **The limit:** v stops growing when v = 0.9v + 1, so v = 10.
### solution
```python
# the speed starts at 0
v = 0
# steps 1 to 50
for step in range(1, 51):
    # keep 90% of the speed, and add the gradient
    v = 0.9 * v + 1
    # only these four steps
    if step in (1, 2, 3, 50):
        # the speed goes to 10, not to infinity
        print(step, round(v, 3))
```
```output
1 1.0
2 1.9
3 2.71
50 9.948
```
### practice
Write the class `Momentum`. You will use this same form for the next optimizers.

- `Momentum(rate, beta=0.9)`
- `step(params, grads)` receives two lists of arrays of the same length. It updates each array of `params` **in place** (the same array, with new values).
- the object keeps one speed for each array, from one call to the next
```starter
import numpy as np

class Momentum:
    def __init__(self, rate, beta=0.9):
        pass

    def step(self, params, grads):
        pass


w = np.array([1.0, 2.0])
optimizer = Momentum(0.1)
for _ in range(3):
    optimizer.step([w], [np.array([1.0, 1.0])])
    print(w)
```
```tests
import numpy as np
a, b = np.array([1., 2.]), np.array([[3.]])
o = Momentum(.1, .9)
o.step([a, b], [np.array([1., -1.]), np.array([[2.]])])
assert not np.array_equal(a, [1, 2]), "The parameters did not change. Update them in place: p -= ..."
assert np.allclose(a, [.9, 2.1]) and np.allclose(b, [[2.8]]), f"The first step should give [0.9, 2.1] and [[2.8]], but it gives {a} and {b}."
o.step([a, b], [np.array([1., -1.]), np.array([[2.]])])
assert np.allclose(a, [.71, 2.29]), f"After the second step I expected [0.71, 2.29], but I got {a}. The speed is now 0.9 * 1 + 1 = 1.9."
assert np.allclose(b, [[2.42]]), "The second array is wrong. Keep one speed for each array, not one for all."
g = np.array([1.])
w = np.array([0.]); o = Momentum(1., .5)
o.step([w], [g]); o.step([w], [g])
assert g[0] == 1, "Your class changed the gradient. Copy it before you use it as the speed."
assert np.allclose(w, [-2.5]), "Use the beta of the constructor. With beta = 0.5 and rate = 1, two steps from 0 give -2.5."
x = np.array([0.]); p2 = Momentum(1., .5)
p2.step([x], [np.array([1.])])
assert np.allclose(x, [-1]), "A new optimizer must start with a speed of 0. Keep the speeds in self."
```
### hints
- Start with `self.speeds = None`. At the first step: `self.speeds = [np.zeros_like(p) for p in params]`.
- `for i, (p, g) in enumerate(zip(params, grads))`.
- `p -= self.rate * self.speeds[i]` changes the same array. `p = p - ...` makes a new one, and the network does not see it.
### quiz
? What is the problem in a long and narrow valley?
+ the steps jump from one wall to the other
- there is no gradient
- the valley has no bottom
@ The problem
> So the way along the valley is very slow.
? What does beta = 0.9 mean?
+ we keep 90% of the speed at each step
- the learning rate is 0.9
- 90% of the weights change
@ The formula
> Steps in the same direction add up, and zigzags cancel.
? You add momentum, and the loss explodes. What do you try?
+ a smaller learning rate
- a bigger learning rate
- a beta of 1
@ Be careful
> With momentum, the steps are longer.
### summary
Momentum gives a speed to gradient descent, like a heavy ball. It remembers the steps before.
#### What to remember
- `v = beta * v + gradient`, then `w = w - rate * v`. Usual beta: 0.9.
- Steps in the same direction add up, and zigzags cancel.
- The steps are longer, so you often need a smaller learning rate.

## RMSprop
### level
good to know
### overview
One learning rate for all the weights is not always good. Some weights have huge gradients, and others have tiny ones.

**RMSprop** gives each weight its own step size: smaller where the gradients are big, bigger where they are small.
### course
#### The formula
```text
s = beta * s + (1 - beta) * gradient²
w = w - rate * gradient / (sqrt(s) + eps)
```
- **s** is an average of the squares of the last gradients. It tells how big they usually are.
- **beta** is often 0.9 or 0.99.
- **eps** is a very small number, like 1e-8, so we never divide by 0.

The name: **R**oot (sqrt) of the **M**ean of the **S**quares.
#### What the division does
Divide a gradient by its own usual size: the result is about 1 or −1. So each step is about as big as the learning rate, for every weight.

**Example: the same step for every weight**
```python
import numpy as np

gradient = np.array([1000.0, 0.001])
s = np.zeros(2)
for _ in range(50):
    s = 0.9 * s + 0.1 * gradient ** 2
print("normal step: ", 0.01 * gradient)
print("RMSprop step:", 0.01 * gradient / (np.sqrt(s) + 1e-8))
```
```output
normal step:  [1.e+01 1.e-05]
RMSprop step: [0.01002587 0.01002577]
```
**Explanation:**
- The first gradient is a million times bigger than the second one.
- Normal steps: 10 and 0.00001. One is too big, and the other does nothing.
- RMSprop divides each one by its own usual size, so the two steps are about 0.01.
#### Why a moving average?
If you add all the squares since the start, s grows forever and the steps become 0. An older method, Adagrad, has this problem. With an average, RMSprop forgets the old gradients.
#### Momentum and RMSprop are different
Momentum changes the **direction** (it remembers the gradients). RMSprop changes the **size** of each step (it remembers the squares). The next lesson puts them together.
### solved
The gradient is 4, s starts at 0, beta is 0.9 and the rate is 0.1. How big is the first step? Why is it a surprise?
```begin
gradient, beta, rate = 4.0, 0.9, 0.1
s = 0.0

# write your code here
```
### plan
1. **s** = 0.9 × 0 + 0.1 × 16 = 1.6.
2. **sqrt(1.6)** is about 1.265.
3. **The step:** 0.1 × 4 / 1.265 = 0.316. It is 3 times bigger than the rate.
4. **Why:** s starts at 0, so at the beginning it is too small. Adam corrects this.
### solution
```python
# the memory starts at 0
s, gradient = 0.0, 4.0
# steps 1 to 30
for step in range(1, 31):
    # keep 90% of the memory, and add 10% of the squared gradient
    s = 0.9 * s + 0.1 * gradient ** 2
    # only these four steps
    if step in (1, 2, 10, 30):
        # rate × gradient / root of s: the first step is about 3 times too big
        print(f"step {step}: s = {s:.2f}, size of the step = {0.1 * gradient / s ** 0.5:.3f}")
```
```output
step 1: s = 1.60, size of the step = 0.316
step 2: s = 3.04, size of the step = 0.229
step 10: s = 10.42, size of the step = 0.124
step 30: s = 15.32, size of the step = 0.102
```
### practice
Write the class `RMSprop`, with the same form as `Momentum`:

- `RMSprop(rate, beta=0.9, eps=1e-8)`
- `step(params, grads)` updates each array in place, and keeps one `s` for each array
```starter
import numpy as np

class RMSprop:
    def __init__(self, rate, beta=0.9, eps=1e-8):
        pass

    def step(self, params, grads):
        pass


w = np.array([1.0, 1.0])
optimizer = RMSprop(0.01)
for _ in range(3):
    optimizer.step([w], [np.array([1000.0, 0.001])])
    print(w)
```
```tests
import numpy as np
a, b = np.array([1., 1.]), np.array([[5.]])
sa, sb, wa, wb = np.zeros(2), np.zeros((1, 1)), a.copy(), b.copy()
o = RMSprop(.01, .9)
for k, (ga, gb) in enumerate([([4., -.5], [[2.]]), ([1., -.5], [[-3.]]), ([0., 2.], [[1.]])]):
    ga, gb = np.array(ga), np.array(gb)
    sa = .9 * sa + .1 * ga ** 2; wa = wa - .01 * ga / (np.sqrt(sa) + 1e-8)
    sb = .9 * sb + .1 * gb ** 2; wb = wb - .01 * gb / (np.sqrt(sb) + 1e-8)
    o.step([a, b], [ga, gb])
    assert not (k == 0 and np.array_equal(a, [1, 1])), "The parameters did not change. Update them in place: p -= ..."
    assert np.allclose(a, wa), f"After step {k + 1} I expected {wa.round(5)}, but I got {a.round(5)}."
    assert np.allclose(b, wb), "The second array is wrong. Keep one s for each array."
w = np.array([1.])
RMSprop(.1).step([w], [np.array([0.])])
assert np.isfinite(w).all(), "With a gradient of 0 you get nan. Add eps after the square root."
```
### hints
- It is the class `Momentum` with two different lines.
- `self.s[i] = self.beta * self.s[i] + (1 - self.beta) * g ** 2`
- `p -= self.rate * g / (np.sqrt(self.s[i]) + self.eps)`
### quiz
? How big is a step with RMSprop, for every weight?
+ about the learning rate
- about the gradient
- always 1
@ What the division does
> The gradient is divided by its own usual size.
? Why is there an `eps` in the formula?
+ to never divide by 0
- to make the steps bigger
- to count the steps
@ The formula
> It is a very small number, like 1e-8.
? What does RMSprop remember?
+ the squares of the gradients
- the old weights
- the direction of the last steps
@ Momentum and RMSprop are different
> Momentum is the one that remembers the direction.
### summary
RMSprop gives each weight its own step size. It divides the gradient by its usual size.
#### What to remember
- It remembers the average of the **squares** of the gradients.
- Big gradients get smaller steps, and tiny gradients get bigger steps.
- `eps` is a very small number that stops a division by 0.

## Adam
### level
important
### overview
**Adam** = Momentum + RMSprop + one correction for the first steps.

It works well on most problems with almost no tuning. It is a good first choice for your projects, with a learning rate of 0.001.
### course
#### The formula
```text
t = t + 1
m = b1 * m + (1 - b1) * gradient          (the direction, like Momentum)
v = b2 * v + (1 - b2) * gradient²         (the size, like RMSprop)
m_ok = m / (1 - b1^t)
v_ok = v / (1 - b2^t)
w = w - rate * m_ok / (sqrt(v_ok) + eps)
```
The usual values: b1 = 0.9, b2 = 0.999, eps = 1e-8. You almost never change them.
#### Why the correction?
m and v start at 0, so the first averages are too small. At step 1, m is only 0.1 × gradient. Divide it by 1 − 0.9 = 0.1, and you get the gradient again. After many steps, b1^t is almost 0, and the correction does nothing.

**Example 1: repair the first averages**
```python
b1, m, gradient = 0.9, 0.0, 5.0
for t in range(1, 5):
    m = b1 * m + (1 - b1) * gradient
    print(f"step {t}: m = {m:.3f}, corrected = {m / (1 - b1 ** t):.3f}")
```
```output
step 1: m = 0.500, corrected = 5.000
step 2: m = 0.950, corrected = 5.000
step 3: m = 1.355, corrected = 5.000
step 4: m = 1.719, corrected = 5.000
```
**Explanation:**
- `m` starts at 0, so after step 1 it is only 0.5, but the gradient is 5.
- We divide by 1 - 0.9 = 0.1, and we get 5 again.
- At each step, the corrected value is 5: the true gradient.
#### Compare the four
**Example 2: four optimizers in the same valley**
```python
import numpy as np

def slope(w):
    return np.array([1.0, 50.0]) * w

def run(kind, rate):
    w, m, v = np.array([10.0, 1.0]), np.zeros(2), np.zeros(2)
    for t in range(1, 201):
        g = slope(w)
        if kind == "SGD": w = w - rate * g
        if kind == "Momentum": m = 0.9 * m + g; w = w - rate * m
        if kind == "RMSprop": v = 0.9 * v + 0.1 * g ** 2; w = w - rate * g / (np.sqrt(v) + 1e-8)
        if kind == "Adam":
            m, v = 0.9 * m + 0.1 * g, 0.999 * v + 0.001 * g ** 2
            w = w - rate * (m / (1 - 0.9 ** t)) / (np.sqrt(v / (1 - 0.999 ** t)) + 1e-8)
    return np.sqrt((w ** 2).sum())

for kind, rate in [("SGD", 0.01), ("Momentum", 0.01), ("RMSprop", 0.1), ("Adam", 0.3)]:
    print(f"{kind:9} distance to the minimum: {run(kind, rate):.4f}")
```
```output
SGD       distance to the minimum: 1.3398
Momentum  distance to the minimum: 0.0000
RMSprop   distance to the minimum: 0.0498
Adam      distance to the minimum: 0.0003
```
**Explanation:**
- Each one does 200 steps from the same place. The number is the distance to the minimum.
- SGD is still at 1.34, because the valley is flat in one direction.
- The three others are very near 0.
Do not read this as a race: each method has its own good learning rate, and this valley is only an example.
#### Is Adam always the best?
No. For some big image models, SGD with Momentum gives a better final result, but it needs more tuning. Start with Adam. Compare later if you have time.
### solved
What is the size of the very first step of Adam, for a gradient of 1000? And for 0.001?
```begin
gradients = [1000.0, 0.001]
rate, beta1, beta2 = 0.01, 0.9, 0.999

# write your code here
```
### plan
1. **m corrected** = 0.1 g / 0.1 = g.
2. **v corrected** = 0.001 g² / 0.001 = g². The square root is |g|.
3. **The step** = rate × g / |g| = the rate, with the sign of g.
4. **Conclusion:** the first step is always the learning rate, for any gradient. This is why the same rate works on many problems.
### solution
```python
# a very big, a very small and a negative gradient
for g in (1000.0, 0.001, -7.0):
    # the two memories after the first step
    m, v = 0.1 * g, 0.001 * g ** 2
    # the correction of the first steps, then rate × m / root of v
    step = 0.01 * (m / (1 - 0.9)) / ((v / (1 - 0.999)) ** 0.5 + 1e-8)
    # always 0.01: only the sign stays
    print(f"gradient {g}: step {step:.5f}")
```
```output
gradient 1000.0: step 0.01000
gradient 0.001: step 0.01000
gradient -7.0: step -0.01000
```
### practice
Write the class `Adam`, with the same form as the two others:

- `Adam(rate=0.001, b1=0.9, b2=0.999, eps=1e-8)`
- `step(params, grads)` updates each array in place
- t goes up by 1 for each **call** of `step`, not for each array
```starter
import numpy as np

class Adam:
    def __init__(self, rate=0.001, b1=0.9, b2=0.999, eps=1e-8):
        pass

    def step(self, params, grads):
        pass


w = np.array([1.0, 1.0])
optimizer = Adam(0.01)
for _ in range(3):
    optimizer.step([w], [np.array([1000.0, 0.001])])
    print(w)
```
```tests
import numpy as np
a, b = np.array([1., 1.]), np.array([[5.]])
want = [a.copy(), b.copy()]; M = [0, 0]; V = [0, 0]
rng = np.random.default_rng(0)
o = Adam(.01)
for t in range(1, 6):
    gs = [rng.normal(size=2), rng.normal(size=(1, 1))]
    for i, g in enumerate(gs):
        M[i] = .9 * M[i] + .1 * g; V[i] = .999 * V[i] + .001 * g ** 2
        want[i] = want[i] - .01 * (M[i] / (1 - .9 ** t)) / (np.sqrt(V[i] / (1 - .999 ** t)) + 1e-8)
    o.step([a, b], gs)
    if t == 1:
        assert not np.array_equal(a, [1, 1]), "The parameters did not change. Update them in place: p -= ..."
        assert np.allclose(np.abs(a - 1), .01, atol=1e-5), f"The first step should have the size of the rate, 0.01. Yours is {np.abs(a - 1).round(5)}. Did you correct m and v?"
        assert np.allclose(b, want[1]), "The first array is right, but the second one is wrong. t must go up one time per call, not for each array."
    assert np.allclose(a, want[0]) and np.allclose(b, want[1]), f"Step {t} is wrong. I expected {want[0].round(5)}, but I got {a.round(5)}."
x = np.array([1.])
Adam().step([x], [np.array([2.])])
assert np.allclose(x, [.999]), "The default rate should be 0.001."
```
### hints
- Keep `self.m`, `self.v` (two lists of zeros) and `self.t = 0`.
- `self.t += 1` at the start of `step`, before the loop.
- The corrected values are only for the update. Do not save them in `self.m`, or you correct two times.
### quiz
? What is Adam made of?
+ Momentum and RMSprop, with a correction
- two learning rates
- dropout and momentum
@ The formula
> m gives the direction, and v gives the size.
? Why is there a correction for the first steps?
+ m and v start at 0, so they are too small
- the first batch is always bad
- the weights are not random
@ Why the correction?
> After many steps, the correction does nothing.
? Is Adam always the best?
+ no, but it is a good first choice
- yes, for every model
- no, it almost never works
@ Is Adam always the best?
> For some big image models, SGD with momentum finishes better.
### summary
Adam is momentum and RMSprop together, with a correction for the first steps.
#### What to remember
- `m` gives the direction, and `v` gives the size of the step.
- The correction is needed because m and v start at 0.
- Good first choice: Adam with a learning rate of 0.001.

## Learning curves
### level
important
### overview
A **learning curve** shows the loss (or the accuracy) after each epoch. Draw two lines: one for the training data and one for the validation data.

These two lines tell you what is wrong, and what to change next. Your project asks for them.
### course
#### The four typical pictures
| Training loss | Validation loss | Diagnosis |
|---|---|---|
| goes down, then flat and low | almost the same | good |
| stays high | stays high too | underfitting |
| continues to go down | goes up again | overfitting |
| jumps up and down | jumps too | learning rate too big |


**Example: find the best epoch**
```python
import matplotlib.pyplot as plt
import numpy as np

epochs = np.arange(1, 61)
train = 0.65 * np.exp(-epochs / 12) + 0.03
validation = 0.62 * np.exp(-epochs / 11) + 0.10 + 0.00012 * np.maximum(0, epochs - 22) ** 2
plt.plot(epochs, train, label="training")
plt.plot(epochs, validation, label="validation")
plt.axvline(epochs[validation.argmin()], color="gray", linestyle="--")
plt.xlabel("Epoch"); plt.ylabel("Loss"); plt.legend()
plt.show()
```
```output
picture: learning-curves-1.png | find the best epoch
```
**Explanation:**
- The training loss goes down all the time. The validation loss goes down, then up.
- `validation.argmin()` gives the position of the smallest value, and `axvline` draws a dashed line there.
After the dashed line, the network improves only on the examples that it already knows. (These curves are drawn with a formula, to have a clean example.)
#### What to change
- **Underfitting:** more neurons or layers, more epochs, a better learning rate, better features.
- **Overfitting:** stop earlier, dropout, regularization, a smaller network, more data.
- **Jumps:** a smaller learning rate, or a bigger batch.
#### Loss or accuracy?
Look at both. The accuracy is easy to understand, but it moves in jumps. The loss is more sensitive. It can go up while the accuracy stays the same: the network makes the same number of mistakes, but it is more sure of them.
#### Compare in the same conditions
Compute the two losses at the end of the epoch, with the same weights. If you use the mean of the losses during the epoch for the training line, it is a little late, and it can be above the validation line.
### solved
The training accuracy is 0.99 and the validation accuracy is 0.86. After 100 more epochs, they are 1.00 and 0.85. A friend says: "we need more epochs". Are they right?
```begin
now = (0.99, 0.86)            # training, validation
later = (1.00, 0.85)

# write your code here
```
### plan
1. **The training is almost perfect,** so the network is powerful enough.
2. **The gap is big:** 0.13. This is overfitting.
3. **More epochs** made the gap bigger: 0.15.
4. **Answer:** no. Use dropout or regularization, a smaller network, or more data.
### solution
```python
# now, and after 100 more epochs
for train, validation in [(0.99, 0.86), (1.00, 0.85)]:
    # the gap grows, so more epochs do not help
    print(f"training {train:.2f}  validation {validation:.2f}  gap {train - validation:.2f}")
```
```output
training 0.99  validation 0.86  gap 0.13
training 1.00  validation 0.85  gap 0.15
```
### practice
Write `diagnose(train, validation)`. The two lists contain the loss of each epoch. Return a text, and check in this order:

1. `"unstable"` if the last training loss is bigger than the first one
2. `"underfitting"` if the last training loss is more than half of the first one
3. `"overfitting"` if the last validation loss is more than 1.2 times the **smallest** validation loss
4. `"good"` in the other cases

Write also `best_epoch(validation)`: the number of the epoch with the smallest validation loss. The first epoch is number 1.
```starter
def diagnose(train, validation):
    pass

def best_epoch(validation):
    pass


print(diagnose([0.7, 0.4, 0.2, 0.1], [0.7, 0.45, 0.3, 0.29]))
print(best_epoch([0.7, 0.45, 0.3, 0.35]))
```
```tests
d = diagnose([.7, .4, .2, .1], [.7, .45, .3, .29])
assert d is not None, "diagnose returns nothing yet."
assert d == "good", f"This one is good: the training goes down and the validation too. You said {d}."
assert diagnose([.7, .68, .66], [.7, .69, .67]) == "underfitting", "The training loss is still 0.66 after a start at 0.7: underfitting."
assert diagnose([.7, .3, .1, .02], [.7, .4, .3, .5]) == "overfitting", "The validation went from 0.3 to 0.5 at the end: overfitting."
assert diagnose([.7, .3, .1], [.7, .3, .35]) == "good", "0.35 is less than 1.2 times 0.3, so it is still good."
assert diagnose([.7, 2.5, 9.], [.7, .5, 11.]) == "unstable", "The training loss finished higher than at the start: unstable. Check this first."
assert diagnose([.7, .3, .1, .02], [.7, .3, .5, .32]) == "good", "Compare the LAST validation loss with the smallest one, not the biggest."
b = best_epoch([.7, .45, .3, .35])
assert b == 3, f"The smallest loss, 0.3, is the third one: epoch 3. You said {b}. The first epoch is number 1."
assert best_epoch([.5, .2, .2]) == 2, "If two epochs are equal, take the first one."
```
### hints
- `train[-1]` is the last loss and `train[0]` is the first one.
- Four `if` in the order of the list, each one with a `return`.
- `validation.index(min(validation)) + 1`.
### quiz
? The training loss goes down, and the validation loss goes up again. What is it?
+ overfitting
- underfitting
- a good training
@ The four typical pictures
> The network improves only on the examples that it already knows.
? The two losses stay high. What do you try?
+ more neurons or better features
- dropout
- a smaller network
@ What to change
> This is underfitting. The two others help against overfitting.
? The accuracy stays the same, but the validation loss goes up. What does it mean?
+ the network is more sure of its mistakes
- the network is better
- this is impossible
@ Loss or accuracy?
> The loss is more sensitive than the accuracy.
### summary
Draw the loss of the training and of the validation after each epoch. The two lines tell you what to change.
#### What to remember
- The two go down together: good, continue.
- Training goes down and validation goes up: overfitting.
- The two stay high: underfitting.
- The loss can become worse while the accuracy stays the same: the network is more sure of its mistakes.

## Early stopping
### level
important
### overview
How many epochs should you train? **Early stopping** answers for you: stop when the validation loss does not improve any more, and keep the best weights.

It is the simplest protection against overfitting.
### course
#### The method
1. After each epoch, compute the validation loss.
2. If it is the best so far, **save a copy** of the weights and put the counter back to 0.
3. If not, add 1 to the counter.
4. When the counter arrives at the **patience**, stop.
5. Put the best weights back in the network.
#### Patience
The validation loss is not a clean curve. It can go up for one epoch and down again at the next. A patience of 1 stops too early. A usual value is between 5 and 20 epochs.

**Example: how long do we wait?**
```python
losses = [0.60, 0.45, 0.47, 0.40, 0.38, 0.39, 0.41, 0.40, 0.43, 0.30]
for patience in (1, 3, 6):
    best, waiting = float("inf"), 0
    for epoch, loss in enumerate(losses, 1):
        if loss < best:
            best, waiting = loss, 0
        else:
            waiting += 1
        if waiting == patience:
            break
    print(f"patience {patience}: stops at epoch {epoch}, best loss {best}")
```
```output
patience 1: stops at epoch 3, best loss 0.45
patience 3: stops at epoch 8, best loss 0.38
patience 6: stops at epoch 10, best loss 0.3
```
**Explanation:**
- `best` starts at `inf`, which is bigger than any number. So the first loss is always better.
- When the loss is better, `waiting` goes back to 0. If not, it goes up by 1.
- With a patience of 3, three bad epochs follow 0.38, so it stops at epoch 8.
With a patience of 1 we miss a lot. With 3 we miss the last improvement. With 6 we find it, but we wait longer.
#### Copy the weights!
```text
best = weights              the same arrays: they continue to change
best = [w.copy() for w in weights]    a real copy
```
You update the arrays in place, so without `.copy()` your "best" weights are always the last ones. No error message tells you.
#### Is the validation still honest?
You used it to choose the epoch, so its score is a little too good. For the final grade, use a test part that chose nothing.
### solved
Two tiny improvements in a row, 0.30000 then 0.29999: should they count as "better"?
```begin
losses = [0.31, 0.30, 0.29999, 0.29998, 0.29997]

# write your code here
```
### plan
1. **With `loss < best`** they count, and the training can continue for a very long time for nothing.
2. **Add a minimum:** the loss must go down by at least `min_delta`, for example 0.001.
3. **So the test is** `loss < best - min_delta`.
### solution
```python
# the loss after each epoch
losses = [0.31, 0.30, 0.29999, 0.29998, 0.29997]
# without a minimum, then with a minimum of 0.001
for min_delta in (0, 0.001):
    # no best loss yet, and no improvement
    best, better = float("inf"), 0
    # take the losses one by one
    for loss in losses:
        # is it better by more than the minimum?
        if loss < best - min_delta:
            # keep it, and count one improvement
            best, better = loss, better + 1
    # compare the two rules
    print(f"min_delta {min_delta}: {better} improvements, best {best}")
```
```output
min_delta 0: 5 improvements, best 0.29997
min_delta 0.001: 2 improvements, best 0.3
```
### practice
Write the class `EarlyStopping`:

- `EarlyStopping(patience=5, min_delta=0)`
- `step(loss, params)` is called after each epoch. `params` is a list of arrays. It returns `True` if the training must stop, else `False`.
- a loss is better if `loss < self.best_loss - min_delta`
- it keeps `best_loss` (at the start: infinity), `best_params` (real copies) and `best_epoch` (the first epoch is number 1)
```starter
import numpy as np

class EarlyStopping:
    def __init__(self, patience=5, min_delta=0):
        pass

    def step(self, loss, params):
        pass


stopper = EarlyStopping(patience=2)
w = np.array([0.0])
for epoch, loss in enumerate([0.6, 0.4, 0.5, 0.45, 0.3], 1):
    w += 1
    if stopper.step(loss, [w]):
        print("stop at epoch", epoch, "| best weights:", stopper.best_params)
        break
```
```tests
import numpy as np
def go(losses, **k):
    s, w = EarlyStopping(**k), np.array([0.])
    for e, l in enumerate(losses, 1):
        w += 1
        r = s.step(l, [w])
        assert r is not None, "step should return True or False at every call."
        if r: return s, e
    return s, None
s, e = go([.6, .4, .5, .45, .3], patience=2)
assert e == 4, f"With a patience of 2, the losses 0.6, 0.4, 0.5, 0.45 should stop at epoch 4. " + (f"You stop at {e}." if e else "You do not stop.")
assert s.best_loss == .4, f"best_loss should be 0.4, but it is {s.best_loss}."
assert s.best_epoch == 2, f"best_epoch should be 2, but it is {s.best_epoch}."
assert s.best_params is not None and np.allclose(s.best_params[0], [2]), f"The best weights should be those of epoch 2, [2.], but you kept {s.best_params}. Did you use .copy()?"
s, e = go([.6, .7, .5, .7, .4, .7], patience=2)
assert e is None, "Put the counter back to 0 when the loss improves."
s, e = go([.5, .4999, .4998, .4997], patience=3, min_delta=.01)
assert e == 4 and s.best_loss == .5, "With min_delta = 0.01, an improvement of 0.0001 does not count."
s, e = go([.5] * 6)
assert e == 6, "The default patience is 5. An equal loss is not better."
s, e = go([.5, float("nan"), float("nan")], patience=2)
assert e == 3, "A loss that is nan is not better."
```
### hints
- In `__init__`: `best_loss = float("inf")`, `best_params = None`, and two counters at 0.
- `[p.copy() for p in params]` for the copies.
- At the end of `step`: `return self.waiting >= self.patience`.
### quiz
? Which loss do you follow?
+ the validation loss
- the training loss
- the test loss
@ The method
> Stop when it does not improve any more.
? What is the patience?
+ how many epochs you wait without a better score
- the time of one epoch
- the total number of epochs
@ Patience
> A patience of 1 stops too early, because the curve is not clean.
? Why do you need `.copy()` for the best weights?
+ else they continue to change with the training
- to save memory
- to make them smaller
@ Copy the weights!
> Without it, your "best" weights are always the last ones.
### summary
Stop the training when the validation loss does not improve any more, and keep the best weights.
#### What to remember
- Follow the **validation** loss, and not the training loss.
- The patience is how many epochs you wait without a better score.
- Make a real copy of the best weights, or they change with the training.

## Dropout
### level
important
### overview
**Dropout** turns off some neurons at random at each step of the training. The next step turns off others.

No neuron can count on one particular neighbour, so the network learns more general rules. It fights overfitting.
### course
#### How it works
p is the probability to turn off a neuron. Usual values: 0.1 to 0.5.

**Example: turn off some neurons**
```python
import numpy as np

rng = np.random.default_rng(0)
A = np.ones((2, 8))
p = 0.5
keep = rng.random(A.shape) >= p
print(keep.astype(int))
print(A * keep / (1 - p))
```
```output
[[1 0 0 0 1 1 1 1]
 [1 1 1 0 1 0 1 0]]
[[2. 0. 0. 0. 2. 2. 2. 2.]
 [2. 2. 2. 0. 2. 0. 2. 0.]]
```
**Explanation:**
- `rng.random(...) >= p` gives True about one time of two. True means: the neuron stays.
- In the first row, 3 neurons are off.
- We divide by 1 - 0.5, so the neurons that stay are 2 times bigger. The total stays about the same.
#### Why divide by 1 − p?
With p = 0.5, half of the values are 0, so the next layer receives half of the sum. We multiply the others by 2 to keep the same mean. This is called **inverted dropout**, and it is the version that everybody uses.
#### Training and prediction are different
- **Training:** neurons are turned off at random.
- **Prediction:** all the neurons work, and there is nothing to change, because we already divided during the training.

If you forget this, your network gives a different answer each time that you ask the same question. In PyTorch, `model.eval()` does this job.
#### Where to put it?
After the activation of the hidden layers. Never on the output layer. On the input, use it rarely, and with a small p.
#### In the backpropagation
A neuron that is off has no influence on the loss, so its gradient is 0. Use **the same mask** as in the forward pass: `G = G * keep / (1 - p)`.
### solved
Check with an experiment that inverted dropout keeps the mean of a layer, and that without the division it does not.
```begin
import numpy as np

rng = np.random.default_rng(0)
A = np.full(100_000, 3.0)          # the outputs of a layer

# write your code here
```
### plan
1. **Take many values** with a mean that we know: 3.
2. **Apply the mask** with p = 0.2, with and without the division.
3. **Compare the means:** 3 × 0.8 = 2.4 without the division, and 3 with it.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start
rng = np.random.default_rng(0)
# the outputs of a layer, all 3
A = np.full(100_000, 3.0)
# True for about 80% of the places
keep = rng.random(A.shape) >= 0.2
# the mean falls to about 2.4
print("without the division:", (A * keep).mean().round(2))
# divide by the part that stays: the mean is about 3 again
print("with the division:   ", (A * keep / 0.8).mean().round(2))
```
```output
without the division: 2.4
with the division:    3.0
```
### practice
Write the class `Dropout`, one layer that you can put in a network:

- `Dropout(p, seed=0)`
- `self.training` is `True` at the start. The user can change it.
- `forward(A)`: in training, a new random mask at each call, and the division by 1 − p. If `training` is `False`, return A without any change.
- `backward(G)`: use the mask of the last `forward`. If `training` is `False`, return G.
```starter
import numpy as np

class Dropout:
    def __init__(self, p, seed=0):
        pass

    def forward(self, A):
        pass

    def backward(self, G):
        pass


layer = Dropout(0.5)
print(layer.forward(np.ones((2, 6))))
```
```tests
import numpy as np
d = Dropout(.25)
assert getattr(d, "training", None) is True, "self.training should be True at the start."
A = np.full((200, 200), 3.); keep = A.copy()
r = d.forward(A)
assert r is not None, "forward returns nothing yet."
assert np.array_equal(A, keep), "Do not change A. Return a new array."
off = (r == 0).mean()
assert abs(off - .25) < .02, f"With p = 0.25, about 25% of the values should be 0. You have {off:.0%}. p is the probability to turn OFF a neuron."
assert np.allclose(r[r != 0], 4), f"The other values should be 3 / 0.75 = 4, but they are {r[r != 0][0]:.2f}."
g = d.backward(np.ones_like(A))
assert g is not None, "backward returns nothing yet."
assert np.array_equal(g == 0, r == 0), "backward should use the same mask as the last forward."
assert np.allclose(g[g != 0], 4 / 3), "In backward, divide by 1 - p too."
assert not np.array_equal(d.forward(A) == 0, r == 0), "Two calls gave the same mask. Create the generator in __init__, not in forward."
d.training = False
assert np.array_equal(d.forward(A), A), "When training is False, forward returns A without any change."
assert np.array_equal(d.backward(A), A), "When training is False, backward returns G without any change."
assert np.array_equal(Dropout(0).forward(A), A), "With p = 0, nothing is turned off."
```
### hints
- In `__init__`: `self.rng = np.random.default_rng(seed)`.
- Save the full factor: `self.mask = (self.rng.random(A.shape) >= self.p) / (1 - self.p)`.
- Then `A * self.mask` and `G * self.mask`.
### quiz
? What does dropout do during the training?
+ it turns off some neurons at random
- it removes the bad examples
- it deletes the last layer
@ How it works
> So no neuron can count on one particular neighbour.
? What happens with dropout when you predict?
+ all the neurons work
- half of the neurons are off
- the output layer is off
@ Training and prediction are different
> In PyTorch, `model.eval()` does this.
? With p = 0.5, why do we multiply the other neurons by 2?
+ to keep the same mean
- to learn two times faster
- to make more noise
@ Why divide by 1 − p?
> Half of the values are 0, so the sum would be too small.
### summary
Dropout turns off some neurons at random during the training. So the network cannot count on only some of them.
#### What to remember
- It helps against overfitting.
- Only in the training. In the prediction, all the neurons work.
- The neurons that stay are divided by (1 − p), to keep the same mean.
