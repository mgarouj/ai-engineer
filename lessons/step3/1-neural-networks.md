# multilayer-perceptron :: Neural networks

## Neuron: weights and bias
### level
very important
### overview
A **neuron** is a small calculation. It takes some numbers, multiplies each one by a **weight**, adds everything, then adds a **bias**.

You already know it: it is the `theta1 * x + theta0` of your first project, with new names. A neural network is many of these, connected together.
### course
#### The formula
```text
z = w1 * x1 + w2 * x2 + ... + b
```
- **x**: the inputs, for example the radius and the texture of a tumor.
- **w**: one weight per input. A big weight means "this input is important". A negative weight means "this input says no".
- **b**: the bias. It moves the limit, even when all the inputs are 0.

**Example: one neuron, two ways**
```python
import numpy as np

x = np.array([2.0, 3.0])
w = np.array([0.5, -1.0])
b = 4.0
print(2 * 0.5 + 3 * -1 + 4)
print(x @ w + b)
```
```output
2.0
2.0
```
**Explanation:**
- By hand: 2 × 0.5 + 3 × (-1) + 4 = 2.
- `x @ w` does the products and the sum, and `+ b` adds the bias. We get the same 2.
The two lines give the same number. `@` is the dot product of step 1.
#### A neuron makes a decision
Say that the neuron answers "yes" if z is more than 0. Then the weights and the bias draw a line that cuts the plane in two, like the decision boundary of dslr.
#### One neuron is not enough
Take this rule, called **XOR**: "yes" if exactly one of the two inputs is 1. No straight line separates the yes from the no, so one neuron can never learn it. Two layers of neurons can. This is why we build networks.
#### Many examples at once
Put one example per row in a table X. Then `X @ w + b` gives one z per row, with no loop.
### solved
Choose by hand the weights and the bias of a neuron that says "yes" only if **both** inputs are 1 (the inputs are 0 or 1). This is called an AND gate.
```begin
import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
w, b = np.array([0, 0]), 0          # find the right numbers

# write your code here
```
### plan
1. **The two inputs have the same importance**, so give them the same weight: 1 and 1.
2. **Compute the sum** for the four cases: 0, 1, 1 and 2.
3. **Only the 2 must be more than 0.** The bias must bring 1 below 0 and keep 2 above 0. So b is between −2 and −1: take −1.5.
### solution
```python
# NumPy, for the arrays
import numpy as np

# all the possible inputs
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
# each input adds 1, and the bias asks for more than 1.5
w, b = np.array([1, 1]), -1.5
# X @ w + b calculates the four z together
for x, z in zip(X, X @ w + b):
    # above 0 is yes: only for (1, 1)
    print(x, "z =", z, "yes" if z > 0 else "no")
```
```output
[0 0] z = -1.5 no
[0 1] z = -0.5 no
[1 0] z = -0.5 no
[1 1] z = 0.5 yes
```
### practice
1. Write `neuron(X, w, b)`. X is a table with one example per row. It returns one z per row.
2. Choose `or_w` (two weights) and `or_b` for an OR gate: "yes" (z > 0) if **at least one** input is 1.
3. Choose `not_w` (one weight) and `not_b` for a NOT gate: "yes" if the input is 0, "no" if it is 1.
```starter
import numpy as np

def neuron(X, w, b):
    pass

or_w, or_b = np.array([0, 0]), 0
not_w, not_b = np.array([0]), 0

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
print(neuron(X, or_w, or_b))
```
```tests
import numpy as np
r = neuron(np.array([[1., 2.], [3., 4.], [0., 0.]]), np.array([10., 1.]), 5.)
assert r is not None, "neuron returns nothing yet."
assert np.shape(r) == (3,), f"There are 3 examples, so return 3 numbers. Your shape is {np.shape(r)}."
assert np.allclose(r, [17, 39, 5]), f"I expected [17, 39, 5], but I got {np.asarray(r)}."
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
z = X @ np.array(or_w) + or_b
assert z[0] <= 0, "OR: with 0 and 0 the answer must be no, so z must not be more than 0."
assert (z[1:] > 0).all(), "OR: with at least one 1, z must be more than 0."
z = np.array([[0], [1]]) @ np.array(not_w) + not_b
assert z[0] > 0, "NOT: with the input 0, the answer must be yes. Only the bias can do that."
assert z[1] <= 0, "NOT: with the input 1, the answer must be no. Try a negative weight."
```
### hints
- `X @ w + b` is enough for the function.
- For OR, the sums are 0, 1, 1 and 2. Only the 0 must finish below 0.
- For NOT, the weight is negative and the bias is positive.
### quiz
? The inputs are 2 and 3, the weights are 1 and −1, and the bias is 4. What is z?
+ 3
- 5
- 9
@ The formula
> 2 × 1 + 3 × (−1) + 4 = 3.
? What does a negative weight say?
+ this input pushes to "no"
- this input is not used
- the neuron has a bug
@ The formula
> A big positive weight pushes to "yes".
? Why can one neuron not learn XOR?
+ no straight line separates the yes from the no
- XOR needs more than two inputs
- the bias is always 0
@ One neuron is not enough
> Two layers of neurons can do it.
### summary
A neuron multiplies each input by a weight, adds everything, and adds a bias. It is the line of your first project, with more inputs.
#### What to remember
- `z = w1*x1 + w2*x2 + b`, or `x @ w + b`.
- A weight says how important an input is, and in which direction it pushes.
- One neuron can only draw a straight boundary. So it cannot learn XOR.

## Activation functions: sigmoid, tanh, ReLU
### level
very important
### overview
After the sum, each neuron passes its z through an **activation function**: a curve, not a straight line.

Without this curve, a network of 100 layers can do nothing more than one layer. The curve gives the network its power.
### course
#### Why a curve is necessary
Two layers with no activation: first `z = 2x + 1`, then `y = 3z + 4`. Replace z: `y = 6x + 7`. It is one straight line again. A line of a line is always a line.
#### The three functions
| Name | Formula | Output | Used for |
|---|---|---|---|
| Sigmoid | 1 / (1 + e^−z) | 0 to 1 | the output, for a yes or no |
| Tanh | (e^z − e^−z) / (e^z + e^−z) | −1 to 1 | hidden layers, older networks |
| ReLU | z if z > 0, else 0 | 0 and more | hidden layers, the usual first choice |


**Example: three activation functions**
```python
import numpy as np

z = np.array([-10.0, -1.0, 0.0, 1.0, 10.0])
print("sigmoid", (1 / (1 + np.exp(-z))).round(3))
print("tanh   ", np.tanh(z).round(3))
print("relu   ", np.maximum(0, z))
```
```output
sigmoid [0.    0.269 0.5   0.731 1.   ]
tanh    [-1.    -0.762  0.     0.762  1.   ]
relu    [ 0.  0.  0.  1. 10.]
```
**Explanation:**
- The sigmoid puts everything between 0 and 1.
- tanh puts everything between -1 and 1.
- `np.maximum(0, z)` is ReLU: the negative numbers become 0, and the others do not change.
#### Their slopes
To learn, the network needs the slope of these curves. All three are easy:

- **Sigmoid:** `s * (1 - s)`, where s is the sigmoid. The maximum is only 0.25.
- **Tanh:** `1 - t * t`, where t is the tanh. The maximum is 1.
- **ReLU:** 1 if z > 0, else 0. (At exactly 0 there is a corner. Everybody uses 0.)

When z is far from 0, the slope of the sigmoid and of the tanh is almost 0. The neuron almost stops learning. We say that it is **saturated**. The ReLU does not have this problem on the positive side, and it is very fast to compute.
#### A dead ReLU
If z is negative for every example, the output is always 0 and the slope is always 0. This neuron never learns again. A smaller learning rate usually avoids it.
### solved
Show with a few ReLU neurons that a sum of corners can make a new shape: build a "hat" that goes up from 0 to 1, then down from 1 to 2, and is 0 everywhere else.
```begin
import numpy as np

x = np.array([-1, 0, 0.5, 1, 1.5, 2, 3])

# write your code here
```
### plan
1. **Start to go up at 0:** `relu(x)` has the slope 1.
2. **At 1, the slope must change from 1 to −1.** So remove 2: `- 2 * relu(x - 1)`.
3. **At 2, the slope must go back to 0.** So add 1: `+ relu(x - 2)`.
4. **Conclusion:** three neurons made a shape that no line can make. With more neurons, you can follow any curve.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a negative number becomes 0
relu = lambda z: np.maximum(0, z)
# the values to test
x = np.array([-1, 0, 0.5, 1, 1.5, 2, 3])
# the first one goes up from 0, the second turns down at 1, the third stops the fall
# at 2
print(relu(x) - 2 * relu(x - 1) + relu(x - 2))
```
```output
[0.  0.  0.5 1.  0.5 0.  0. ]
```
### practice
Write five functions. Each one receives a NumPy array z and returns an array of the same shape:

- `sigmoid(z)` and `sigmoid_slope(z)`
- `tanh_slope(z)` (you can use `np.tanh`)
- `relu(z)` and `relu_slope(z)`
```starter
import numpy as np

def sigmoid(z):
    pass

def sigmoid_slope(z):
    pass

def tanh_slope(z):
    pass

def relu(z):
    pass

def relu_slope(z):
    pass


print(relu(np.array([-2.0, 0.0, 3.0])))
```
```tests
import numpy as np
z = np.array([[-3., -.5, 0.], [.5, 2., 4.]])
s = 1 / (1 + np.exp(-z))
for name, f, want in [("sigmoid", sigmoid, s), ("sigmoid_slope", sigmoid_slope, s * (1 - s)), ("tanh_slope", tanh_slope, 1 - np.tanh(z) ** 2), ("relu", relu, np.maximum(0, z)), ("relu_slope", relu_slope, (z > 0) * 1.0)]:
    before = z.copy()
    r = f(z)
    assert r is not None, f"{name} returns nothing yet."
    assert np.shape(r) == z.shape, f"{name} should keep the shape {z.shape}, but it gives {np.shape(r)}."
    assert np.array_equal(z, before), f"{name} changed the array that it received. Return a new one."
    assert np.allclose(np.asarray(r, dtype=float), want), f"{name}: for z = {z[0]} I expected {want[0].round(3)}, but I got {np.asarray(r)[0]}."
```
### hints
- `np.maximum(0, z)` compares each value with 0. `np.max` is another function.
- In `sigmoid_slope`, call your `sigmoid` once and keep the result.
- `(z > 0).astype(float)` gives 1 and 0.
### quiz
? What happens in a network with no activation function?
+ all the layers together are only one straight line
- it learns faster
- it can learn only photos
@ Why a curve is necessary
> A line of a line is always a line.
? What is ReLU of −3?
+ 0
- −3
- 3
@ The three functions
> ReLU keeps positive numbers, and gives 0 for the others.
? When does a sigmoid neuron almost stop learning?
+ when z is far from 0
- when z is 0
- when the bias is small
@ Their slopes
> There its slope is almost 0. We say that it is saturated.
? What is a dead ReLU?
+ a neuron that always gives 0 and never learns again
- a neuron without a bias
- a neuron of the output layer
@ A dead ReLU
> Its z is negative for every example, so its slope is always 0.
### summary
The activation is a curve after each layer. Without it, many layers together are only one straight line.
#### What to remember
- **ReLU:** keeps positive numbers, and gives 0 for the others. The usual choice in the hidden layers.
- **Sigmoid:** from 0 to 1. **Tanh:** from −1 to 1. Far from 0, their slope is almost 0, so they learn slowly.
- A dead ReLU gives 0 for every example, and never learns again.

## Layers: input, hidden, output
### level
important
### overview
A **layer** is a group of neurons that receive the same inputs. The outputs of one layer are the inputs of the next one.

A network with one or more **hidden** layers is a **multilayer perceptron**, the name of your project.
### course
#### The three kinds
- **Input layer:** your features. No calculation, only the numbers.
- **Hidden layers:** the layers in the middle. They build new features from the old ones.
- **Output layer:** the answer. For two classes (malignant, benign) you can use two neurons.

"4 → 16 → 16 → 2" means 4 features, two hidden layers of 16 neurons, and 2 outputs.
#### One layer is one matrix
Each neuron has its own list of weights. Put these lists side by side, one **column** per neuron, and you get the matrix W:
```text
X  has the shape (examples, inputs)
W  has the shape (inputs, neurons)
b  has the shape (neurons,)
Z = X @ W + b  has the shape (examples, neurons)
```
**Example: follow the shapes in a layer**
```python
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(5, 4))
W = rng.normal(size=(4, 16))
b = np.zeros(16)
print((X @ W + b).shape)
```
```output
(5, 16)
```
**Explanation:**
- X has 5 examples with 4 features. W connects 4 inputs to 16 neurons.
- (5, 4) @ (4, 16) gives (5, 16): 16 results for each example.
- `b` has 16 numbers, one for each neuron. Broadcasting adds it to every row.
The two numbers in the middle must be the same: (5, **4**) @ (**4**, 16). The result keeps the outside: (5, 16).

Some courses put W the other way. Both are right. Choose one and write it in your code as a comment.
#### Count the parameters
A layer has `inputs × neurons` weights and `neurons` biases. For 4 → 16: 4 × 16 + 16 = 80.
#### How many layers and neurons?
There is no formula. Start small, for example two layers of 16 to 32 neurons, and look at the validation. A network that is too big can learn the training data by heart.
### solved
How many parameters are there in 30 → 24 → 24 → 2?
```begin
sizes = [30, 24, 24, 2]

# write your code here
```
### plan
1. **Take the sizes two by two:** (30, 24), (24, 24), (24, 2).
2. **For each pair:** `inputs * neurons + neurons`, which is `(inputs + 1) * neurons`.
3. **Add them:** 744 + 600 + 50.
### solution
```python
# the sizes of the layers
sizes = [30, 24, 24, 2]
# the sum starts at 0
total = 0
# each layer with the next one
for n_in, n_out in zip(sizes, sizes[1:]):
    # one weight for each connection, one bias for each output
    n = n_in * n_out + n_out
    # print this layer
    print(f"{n_in} -> {n_out}: {n}")
    # add it to the total
    total += n
# all the parameters
print("total:", total)
```
```output
30 -> 24: 744
24 -> 24: 600
24 -> 2: 50
total: 1394
```
### practice
`sizes` is a list such as `[4, 16, 16, 2]`.

1. `shapes(sizes)` returns one tuple per layer: the shape of W, then the shape of b. For `[4, 16, 2]`: `[((4, 16), (16,)), ((16, 2), (2,))]`.
2. `count_parameters(sizes)` returns the total number of weights and biases.
3. `can_connect(weights)` receives a list of W matrices. It returns `True` if each one can follow the one before it, else `False`.
```starter
import numpy as np

def shapes(sizes):
    pass

def count_parameters(sizes):
    pass

def can_connect(weights):
    pass


print(shapes([4, 16, 2]))
print(count_parameters([4, 16, 2]))
```
```tests
import numpy as np
r = shapes([4, 16, 2])
assert r is not None, "shapes returns nothing yet."
assert list(r) == [((4, 16), (16,)), ((16, 2), (2,))], f"For [4, 16, 2] I expected [((4, 16), (16,)), ((16, 2), (2,))], but I got {r}."
assert len(shapes([30, 24, 24, 24, 2])) == 4, "5 sizes make 4 layers with weights. The input layer has no weights."
assert count_parameters([4, 16, 2]) == 114, f"[4, 16, 2] has 114 parameters, but you found {count_parameters([4, 16, 2])}. Did you count the biases?"
assert count_parameters([30, 24, 24, 2]) == 1394, "The count is wrong for [30, 24, 24, 2]. It should be 1394."
z = lambda *s: np.zeros(s)
assert can_connect([z(4, 16), z(16, 8), z(8, 2)]) is True, "4→16, 16→8, 8→2 can be connected."
assert can_connect([z(4, 16), z(8, 2)]) is False, "The first layer gives 16 numbers but the second one waits for 8."
assert can_connect([z(4, 2)]) is True, "One layer alone is always fine."
```
### hints
- `zip(sizes, sizes[1:])` gives the pairs (4, 16), (16, 2).
- A tuple with one element needs a comma: `(16,)`.
- Two layers fit when `A.shape[1] == B.shape[0]`.
### quiz
? X has the shape (5, 4), and the layer has 16 neurons. What is the shape of W?
+ (4, 16)
- (5, 16)
- (16, 5)
@ One layer is one matrix
> (inputs, neurons). Then (5, 4) @ (4, 16) gives (5, 16).
? How many parameters has a layer from 4 inputs to 3 neurons?
+ 15
- 12
- 7
@ Count the parameters
> 4 × 3 = 12 weights, and 3 biases.
? What do the hidden layers do?
+ they build new features from the old ones
- they hide the data
- they only copy the inputs
@ The three kinds
> The input layer has no calculation, and the output layer gives the answer.
### summary
A layer is a group of neurons with the same inputs. Its outputs are the inputs of the next layer.
#### What to remember
- W has the shape (inputs, neurons), and b has one number for each neuron.
- (5, **4**) @ (**4**, 16) gives (5, 16): 5 examples, 16 new features.
- Parameters of a layer = inputs × neurons + neurons.
- The hidden layers build new features. The output layer gives the answer.

## Weight initialization
### level
important
### overview
Before the training, the weights need a first value. This choice looks unimportant, but a bad one can stop the learning completely.

The rule: small **random** weights, with a size that depends on the number of inputs. The biases can start at 0.
### course
#### Why not zero?
In your first project, theta started at 0 and it was fine. In a network it is a disaster. If two neurons of a layer have the same weights, they compute the same thing, they receive the same correction, and they stay equal **forever**. 16 neurons then work like only one.

Random values make the neurons different from the start.
#### Why the size matters
Look at the numbers after 10 layers, for three different sizes of weights:

**Example: the size of the first weights**
```python
import numpy as np

rng = np.random.default_rng(0)
for name, size in [("too small", 0.05), ("too big", 0.5), ("He", np.sqrt(2 / 100))]:
    A = rng.normal(size=(200, 100))
    for _ in range(10):
        A = np.maximum(0, A @ rng.normal(0, size, (100, 100)))
    print(f"{name:10} after 10 layers: {A.std():.6f}")
```
```output
too small  after 10 layers: 0.000022
too big    after 10 layers: 334899.323032
He         after 10 layers: 0.594144
```
**Explanation:**
- We send random data through 10 layers, and we look at how big the numbers are at the end.
- With 0.05, almost nothing is left: 0.000022.
- With 0.5, the numbers explode: 334899.
- `np.sqrt(2 / 100)` is the He method for 100 inputs. The numbers keep a normal size: 0.59.
Too small: the signal disappears. Too big: it explodes. With the good size, it keeps a normal size, even after 10 layers.
#### The two famous rules
| Name | Std of the weights | With |
|---|---|---|
| He | sqrt(2 / inputs) | ReLU |
| Xavier (Glorot) | sqrt(2 / (inputs + outputs)) | sigmoid, tanh |

The idea: a neuron adds many numbers. The more inputs it has, the smaller each weight must be, so the sum keeps a normal size. The 2 of He is there because ReLU deletes about half of the values.
### solved
Show with an experiment that two neurons with the same first weights stay the same after a training step.
```begin
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(50, 3))
y = X[:, 0] * X[:, 1]

def one_step(W, v):
    pass          # write your code here, in place of pass


# try it
print("same start:\n", one_step(np.full((3, 2), 0.5), np.full(2, 0.5)).round(3))
print("random start:\n", one_step(rng.normal(size=(3, 2)), rng.normal(size=2)).round(3))
```
### plan
1. **One hidden layer with 2 neurons**, all the weights equal to 0.5.
2. **Compute the correction** of each neuron. It depends on its input, its output and the weight that leaves it. Everything is equal.
3. **Do one step** and print the weights: the two columns are still equal.
4. **Do it again** with random weights: the columns are different.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start
rng = np.random.default_rng(0)
# 50 examples with 3 features
X = rng.normal(size=(50, 3))
# something to learn
y = X[:, 0] * X[:, 1]

# one training step for the weights W
def one_step(W, v):
    # the outputs of the hidden neurons
    H = np.tanh(X @ W)
    # guess − right answer
    error = H @ v - y
    # the gradient of W, with the chain rule
    correction = X.T @ (error[:, None] * v * (1 - H ** 2)) / len(y)
    # go in the opposite direction
    return W - 0.1 * correction

# the two columns stay the same: two neurons that do one job
print("same start:\n", one_step(np.full((3, 2), 0.5), np.full(2, 0.5)).round(3))
# the two columns are different
print("random start:\n", one_step(rng.normal(size=(3, 2)), rng.normal(size=2)).round(3))
```
```output
same start:
 [[0.495 0.495]
 [0.494 0.494]
 [0.493 0.493]]
random start:
 [[-0.284  0.082]
 [-0.848 -0.511]
 [-0.016 -1.485]]
```
### practice
Write `init_network(sizes, seed)`. It returns a list with one `(W, b)` per layer.

- W has the shape (inputs, neurons), with random normal values and the He size: a std of `sqrt(2 / inputs)`
- b is full of zeros
- the same seed gives the same network
- two layers with the same shape must **not** have the same weights
```starter
import numpy as np

def init_network(sizes, seed=0):
    pass


for W, b in init_network([4, 16, 2]) or []:
    print(W.shape, b.shape, W.std())
```
```tests
import numpy as np
r = init_network([4, 16, 2], 0)
assert r is not None, "init_network returns nothing yet."
assert len(r) == 2 and all(len(x) == 2 for x in r), "[4, 16, 2] needs two layers, and each layer is a pair (W, b)."
assert [np.shape(W) for W, _ in r] == [(4, 16), (16, 2)], f"The shapes of W should be (4, 16) and (16, 2). You have {[np.shape(W) for W, _ in r]}."
assert [np.shape(b) for _, b in r] == [(16,), (2,)], "b has one number per neuron: (16,) and (2,)."
assert all((b == 0).all() for _, b in r), "The biases should start at 0."
big = init_network([200, 300, 300, 300], 1)
for (W, _), n in zip(big, (200, 300, 300)):
    assert abs(W.mean()) < 0.01, "The mean of the weights should be about 0. Use normal values, positive and negative."
    assert abs(W.std() / np.sqrt(2 / n) - 1) < 0.05, f"With {n} inputs the std should be about {np.sqrt(2 / n):.3f}, but it is {W.std():.3f}. Divide by the number of inputs."
assert not np.allclose(big[1][0], big[2][0]), "Two layers have the same weights. Create the generator once, before the loop."
assert np.array_equal(init_network([4, 16, 2], 0)[0][0], r[0][0]), "The same seed must give the same weights."
assert not np.array_equal(init_network([4, 16, 2], 5)[0][0], r[0][0]), "Another seed must give other weights."
```
### hints
- `rng = np.random.default_rng(seed)`, once, before the loop.
- `rng.normal(0, size, (n_in, n_out))` gives normal values with the std `size`.
- `np.zeros(n_out)` for b.
### quiz
? All the weights of a layer start at 0. What goes wrong?
+ all its neurons stay equal forever
- the loss is 0 at once
- the network has no output
@ Why not zero?
> They compute the same thing and receive the same correction.
? The first weights are too big. What happens after many layers?
+ the numbers explode
- the numbers disappear
- nothing
@ Why the size matters
> With too small weights, the signal disappears.
? Which rule is made for ReLU?
+ He
- Xavier
- zeros
@ The two famous rules
> The 2 in its formula is there because ReLU deletes about half of the values.
### summary
Start with small random weights. Their size depends on the number of inputs.
#### What to remember
- All weights at 0: the neurons of a layer stay equal for ever.
- Too big: the numbers explode. Too small: the signal disappears.
- Use **He** with ReLU, and **Xavier** with tanh or sigmoid. The biases can start at 0.

## Feedforward
### level
important
### overview
**Feedforward** (or the forward pass) is the way from the features to the answer. The numbers go through the layers, one after the other.

For each layer: multiply, add the bias, apply the activation. That is all a network does when it predicts.
### course
#### The loop
```text
A = X
for each layer:
    Z = A @ W + b
    A = activation(Z)
the last A is the answer
```
**Example: two layers by hand**
```python
import numpy as np

relu = lambda z: np.maximum(0, z)
X = np.array([[1.0, 2.0]])
W1, b1 = np.array([[1.0, -1.0], [0.5, 2.0]]), np.array([0.0, -1.0])
W2, b2 = np.array([[1.0], [3.0]]), np.array([0.5])

Z1 = X @ W1 + b1
A1 = relu(Z1)
Z2 = A1 @ W2 + b2
print("Z1", Z1, "A1", A1, "Z2", Z2)
```
```output
Z1 [[2. 2.]] A1 [[2. 2.]] Z2 [[8.5]]
```
**Explanation:**
- First layer, first neuron: 1 × 1 + 2 × 0.5 + 0 = 2. Second neuron: 1 × (-1) + 2 × 2 - 1 = 2.
- Both are positive, so ReLU changes nothing.
- Last layer: 2 × 1 + 2 × 3 + 0.5 = 8.5.
Check the first neuron by hand: 1 × 1 + 2 × 0.5 + 0 = 2.
#### The last layer is different
The hidden layers use ReLU (or tanh). The last layer must give an answer, so its activation depends on the question:

| Question | Last activation |
|---|---|
| a price | nothing |
| yes or no | sigmoid, 1 neuron |
| one class among several | softmax, 1 neuron per class |

Never put a ReLU on the last layer: it would delete all the negative scores.
#### Keep the values in the middle
To predict, you only need the last A. To **learn**, you need the A of every layer. So during the training, save them in a list.
### solved
Build by hand a network with one hidden layer that solves XOR: "yes" if exactly one of the two inputs is 1. One neuron alone cannot do it.
```begin
import numpy as np

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])

# find the right numbers
W1, b1 = np.array([[0, 0], [0, 0]]), np.array([0, 0])
W2, b2 = np.array([[0], [0]]), np.array([0])

# write your code here
```
### plan
1. **Say it with simple pieces:** XOR is "at least one" but not "both".
2. **First hidden neuron:** `relu(x1 + x2)` gives 0, 1, 1, 2.
3. **Second hidden neuron:** `relu(x1 + x2 - 1)` gives 0, 0, 0, 1. It sees only "both".
4. **Output:** first − 2 × second gives 0, 1, 1, 0.
### solution
```python
# NumPy, for the arrays
import numpy as np

# all the possible inputs
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
# neuron 1 counts the inputs that are 1, neuron 2 says if both are 1
W1, b1 = np.array([[1, 1], [1, 1]]), np.array([0, -1])
# the count, minus 2 times "both"
W2, b2 = np.array([[1], [-2]]), np.array([0])

# the hidden layer, with ReLU
hidden = np.maximum(0, X @ W1 + b1)
# look at the hidden values
print("hidden:\n", hidden)
# the answer: 0, 1, 1, 0
print("answer:", (hidden @ W2 + b2).ravel())
```
```output
hidden:
 [[0 0]
 [1 0]
 [1 0]
 [2 1]]
answer: [0 1 1 0]
```
### practice
Write `forward(X, layers)`. `layers` is a list of `(W, b)`, any number of them.

- use ReLU after every layer **except the last one**: the last layer returns its Z
- return the list of all the values: X first, then the output of each layer. For 2 layers, the list has 3 arrays.
```starter
import numpy as np

def forward(X, layers):
    pass


X = np.array([[1.0, 2.0]])
layers = [
    (np.array([[1.0, -1.0], [0.5, 2.0]]), np.array([0.0, -1.0])),
    (np.array([[1.0], [3.0]]), np.array([0.5])),
]
print(forward(X, layers))
```
```tests
import numpy as np
L = [(np.array([[1., -1.], [.5, 2.]]), np.array([0., -1.])), (np.array([[1.], [3.]]), np.array([.5]))]
r = forward(np.array([[1., 2.]]), L)
assert r is not None, "forward returns nothing yet."
assert len(r) == 3, f"With 2 layers the list has 3 arrays: X, the hidden layer, the output. You have {len(r)}."
assert np.allclose(r[0], [[1, 2]]), "The first element of the list is X."
assert np.allclose(r[1], [[2, 2]]), f"The hidden layer should be [[2, 2]], but it is {r[1]}."
assert np.allclose(r[2], [[8.5]]), f"The output should be [[8.5]], but it is {r[2]}."
rng = np.random.default_rng(0)
s = [3, 8, 8, 8, 2]
L = [(rng.normal(size=(a, b)), rng.normal(size=b)) for a, b in zip(s, s[1:])]
X = rng.normal(size=(20, 3))
r = forward(X, L)
A = X
for i, (W, b) in enumerate(L):
    A = A @ W + b
    if i < 3: A = np.maximum(0, A)
    assert np.shape(r[i + 1]) == A.shape, f"The shape of layer {i + 1} should be {A.shape}, but it is {np.shape(r[i + 1])}."
    assert np.allclose(r[i + 1], A), f"The values of layer {i + 1} are wrong." + (" The last layer has no ReLU." if i == 3 else " Do the hidden layers use ReLU?")
```
### hints
- Start with `values = [X]`. In the loop, `values[-1]` is the output of the layer before.
- `for i, (W, b) in enumerate(layers)` lets you know if it is the last one.
- The last one is `i == len(layers) - 1`.
### quiz
? What does each layer do, in the right order?
+ multiply by W, add b, apply the activation
- apply the activation, multiply by W, add b
- add b, apply the activation, multiply by W
@ The loop
> The output of one layer is the input of the next one.
? You must choose one class among four. Which last activation do you use?
+ softmax
- ReLU
- nothing
@ The last layer is different
> One neuron per class, and the probabilities add up to 1.
? Why do we keep the output of every layer during the training?
+ the learning needs them
- to print them
- to make the prediction faster
@ Keep the values in the middle
> To predict, only the last one is needed.
### summary
Feedforward is the way from the features to the answer, one layer after the other.
#### What to remember
- In each layer: multiply by W, add b, apply the activation.
- At the end: softmax to choose one class among many.
- During the training, keep the output of each layer, because the backpropagation needs it.

## Softmax
### level
very important
### overview
The last layer gives one score per class, for example `[2.0, 1.0, -1.0]`. **Softmax** turns these scores into probabilities: all positive, with a sum of 1.

The highest score receives the highest probability.
### course
#### The formula
```text
p_i = e^(z_i) / (sum of e^(z) for all the classes)
```
1. The exponential makes every score positive.
2. The division makes the sum equal to 1.

**Example 1: scores become probabilities**
```python
import numpy as np

z = np.array([2.0, 1.0, -1.0])
e = np.exp(z)
print("exp:", e.round(3))
print("softmax:", (e / e.sum()).round(3))
```
```output
exp: [7.389 2.718 0.368]
softmax: [0.705 0.259 0.035]
```
**Explanation:**
- `np.exp` makes every score positive: even -1 becomes 0.368.
- We divide by the sum: 7.389 / 10.475 = 0.705.
- The three results add up to 1 (here 0.999, because they are rounded).
#### Only the differences count
Add 100 to all the scores: the result does not change. This is useful, because of the next problem.
#### The overflow problem
`e^1000` is too big for a computer. It becomes `inf`, and `inf / inf` is `nan`. The solution: remove the biggest score first. The biggest becomes 0, the others are negative, and nothing explodes.

**Example 2: scores that are too big**
```python
import numpy as np

z = np.array([1000.0, 999.0])
z = z - z.max()
e = np.exp(z)
print(e / e.sum())
```
```output
[0.73105858 0.26894142]
```
**Explanation:**
- `z - z.max()` changes [1000, 999] into [0, -1]. Now `exp` gives normal numbers.
- The result is 0.73 and 0.27. It is the same as without the trick, because only the differences count.
#### Softmax or sigmoid?
With two classes, a softmax on the scores `[z0, z1]` gives for class 1 exactly `sigmoid(z1 - z0)`. The sigmoid is the small version for two classes.

In dslr you had four separate sigmoids, and their sum was not 1. Here the classes share 100% between them.
### solved
The scores are `[3, 3]`, then `[3, 1]`, then `[30, 10]`. Guess the probabilities before you compute them. What does a multiplication of the scores do?
```begin
import numpy as np

all_scores = [[3, 3], [3, 1], [30, 10]]

# write your code here
```
### plan
1. **`[3, 3]`:** equal scores, so 0.5 and 0.5.
2. **`[3, 1]`:** the difference is 2, and e² is about 7.4. So the first one is about 7.4 times more probable: 0.88 and 0.12.
3. **`[30, 10]`:** the difference is 20. The first one is almost 1.
4. **Conclusion:** bigger scores mean a more confident network.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the three lists of scores
for scores in ([3, 3], [3, 1], [30, 10]):
    # an array, for the maths
    z = np.array(scores, dtype=float)
    # e to the power of each score, and minus the max so that the numbers stay small
    e = np.exp(z - z.max())
    # divide by the sum: the total is 1
    print(scores, (e / e.sum()).round(4))
```
```output
[3, 3] [0.5 0.5]
[3, 1] [0.8808 0.1192]
[30, 10] [1. 0.]
```
### practice
1. Write `softmax(Z)`. Z has the shape (examples, classes). Each **row** of the result has a sum of 1. It must work with a score of 1000.
2. Write `predict(Z)`. It returns the number of the best class for each row.
```starter
import numpy as np

def softmax(Z):
    pass

def predict(Z):
    pass


Z = np.array([[2.0, 1.0, -1.0], [0.0, 0.0, 0.0]])
print(softmax(Z))
```
```tests
import numpy as np
Z = np.array([[2., 1., -1.], [0., 0., 0.], [-5., 3., 3.]])
keep = Z.copy()
r = softmax(Z)
assert r is not None, "softmax returns nothing yet."
assert np.shape(r) == (3, 3), f"The shape should stay (3, 3), but it is {np.shape(r)}."
assert np.array_equal(Z, keep), "Your function changed Z. Make a new array: Z = Z - ..."
assert np.allclose(r.sum(axis=1), 1), f"The sum of each row should be 1, but the sums are {r.sum(axis=1).round(3)}. Use axis=1 and keepdims=True."
e = np.exp(Z)
assert np.allclose(r, e / e.sum(1, keepdims=True)), "The rows have a sum of 1, but the values are wrong."
big = softmax(np.array([[1000., 999.], [-1000., -1001.]]))
assert np.isfinite(big).all(), "With a score of 1000 you get nan. Remove the maximum of each row first."
assert np.allclose(big, [[.7310586, .2689414]] * 2), "The result is wrong for big scores. Remove the maximum of each ROW, not of the full table."
p = predict(Z[:1])
assert p is not None, "predict returns nothing yet."
assert np.array_equal(np.asarray(predict(np.array([[2., 1., -1.], [0., 5., 1.], [-3., -2., -1.]]))), [0, 1, 2]), "predict should return the position of the biggest score of each row: [0, 1, 2] here."
```
### hints
- `Z.max(axis=1, keepdims=True)` keeps a column, so the subtraction works row by row.
- The same `axis=1, keepdims=True` for the sum.
- `argmax(axis=1)` for `predict`.
### quiz
? What is true for the result of a softmax?
+ all the numbers are positive, and their sum is 1
- the biggest number is always 1
- the numbers are between −1 and 1
@ The formula
> The highest score receives the highest probability.
? You add 100 to all the scores. What changes in the probabilities?
+ nothing
- they are 100 times bigger
- the smallest one wins
@ Only the differences count
> Only the differences count.
? How do you avoid `nan` with very big scores?
+ subtract the biggest score first
- divide the scores by 2
- remove the biggest class
@ The overflow problem
> The biggest becomes 0, and nothing explodes.
### summary
Softmax changes a list of scores into probabilities. They are all positive, and their sum is 1.
#### What to remember
- Take `exp` of each score, then divide by the total.
- The biggest score always gets the biggest probability.
- Subtract the biggest score first. The result is the same, and nothing explodes.

## Cross-entropy loss
### level
very important
### overview
The **loss** measures how wrong the network is. For classes, we use the **cross-entropy**: look only at the probability given to the **right** class, and take −log of it.

It is the log loss of dslr, for any number of classes.
### course
#### One example
| Probability of the right class | Loss |
|---|---|
| 1 | 0 |
| 0.9 | 0.11 |
| 0.5 | 0.69 |
| 0.01 | 4.6 |

A sure and wrong answer costs a lot.
#### Many examples
Take the mean of the losses. To pick the right probability in each row, NumPy accepts two lists of positions:

**Example: the loss of three examples**
```python
import numpy as np

P = np.array([[0.7, 0.2, 0.1],
              [0.1, 0.8, 0.1],
              [0.3, 0.3, 0.4]])
y = np.array([0, 1, 0])
right = P[np.arange(3), y]
print("right classes:", right)
print("loss:", -np.log(right).mean())
```
```output
right classes: [0.7 0.8 0.3]
loss: 0.594597099859626
```
**Explanation:**
- `P[np.arange(3), y]` takes one value in each row: row 0 column 0, row 1 column 1, row 2 column 0.
- So we get the probability of the right class: 0.7, 0.8 and 0.3.
- The loss is the mean of their `-log`: 0.59. The 0.3 costs the most.
#### With two classes
Your subject gives a formula called **binary cross-entropy**, with p the probability of class 1:
```text
loss = - mean( y * log(p) + (1 - y) * log(1 - p) )
```
It is the same number. If y is 1, only `log(p)` stays. If y is 0, only `log(1 - p)` stays, and this is the probability of the other class.
#### A beautiful surprise
We put softmax and cross-entropy together for one more reason. The slope of the loss for each score Z is simply:
```text
P - Y        (Y is 1 for the right class, 0 for the others)
```
Probability minus truth. It is the same shape as the "guess minus real" of your first project. You will use it in the backpropagation.
#### A first check
Before the training, a network knows nothing. With 2 classes the loss should be near `log(2) = 0.69`. With 10 classes, near `log(10) = 2.3`. If your first loss is very different, look for a bug, or for weights that are too big.
### solved
Check with small steps that the slope of the loss is really `P - Y`.
```begin
import numpy as np

z, right = np.array([2.0, 1.0, -1.0]), 1
h = 1e-6

def softmax(z):
    pass          # write your code here, in place of pass


# try it
print("P - Y:      ", (softmax(z) - np.eye(3)[right]).round(4))

# now calculate the same slopes with small steps of h, and compare
```
### plan
1. **Take some scores** and compute the loss.
2. **Add a very small h** to one score, and compute the loss again.
3. **The slope** is the change of the loss divided by h, like in the derivative lesson.
4. **Compare** with `P - Y`.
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

# the scores, and the place of the right answer
z, right = np.array([2.0, 1.0, -1.0]), 1
# −log of the probability of the right answer
loss = lambda z: -np.log(softmax(z)[right])
# a very small step
h = 1e-6
# move each score a little, and look how the loss changes
slopes = [(loss(z + h * np.eye(3)[i]) - loss(z)) / h for i in range(3)]
# the slopes with small steps
print("small steps:", np.round(slopes, 4))
# the formula: the two lines are the same
print("P - Y:      ", (softmax(z) - np.eye(3)[right]).round(4))
```
```output
small steps: [ 0.7054 -0.7405  0.0351]
P - Y:       [ 0.7054 -0.7405  0.0351]
```
### practice
P has the shape (examples, classes), and y contains the number of the right class of each example.

1. `cross_entropy(P, y)` returns the mean loss. A probability of 0 must not give `inf`: use at least 1e-15.
2. `score_gradient(P, y)` returns `(P - Y) / n`, with the shape of P. n is the number of examples.
```starter
import numpy as np

def cross_entropy(P, y):
    pass

def score_gradient(P, y):
    pass


P = np.array([[0.7, 0.3], [0.2, 0.8]])
y = np.array([0, 1])
print(cross_entropy(P, y))
print(score_gradient(P, y))
```
```tests
import numpy as np
P = np.array([[.7, .2, .1], [.1, .8, .1], [.3, .3, .4]]); y = np.array([0, 1, 0])
keep = P.copy()
r = cross_entropy(P, y)
assert r is not None, "cross_entropy returns nothing yet."
assert np.ndim(r) == 0, "Return one number: the mean of the losses."
want = -np.log([.7, .8, .3]).mean()
assert abs(r - want) < 1e-9, f"I expected {want:.4f}, but I got {r:.4f}. Use only the probability of the right class, then the mean."
bad = cross_entropy(np.array([[1., 0.]]), np.array([1]))
assert np.isfinite(bad) and bad > 30, "A probability of 0 for the right class should give a big loss (about 34.5), not inf."
g = score_gradient(P, y)
assert g is not None, "score_gradient returns nothing yet."
assert np.shape(g) == (3, 3), f"The gradient has the shape of P, (3, 3), but yours is {np.shape(g)}."
assert np.array_equal(P, keep), "Your function changed P. Work on a copy."
assert not np.allclose(g, P - np.eye(3)[y]), "Do not forget to divide by the number of examples, because the loss is a mean."
assert np.allclose(g, (P - np.eye(3)[y]) / 3), "The gradient is (P - Y) / n, where Y is 1 only for the right class."
```
### hints
- `P[np.arange(len(y)), y]` picks one value per row.
- `np.clip(values, 1e-15, 1)` before the log.
- For Y: copy P, remove 1 at the positions of the right classes, then divide by `len(y)`.
### quiz
? Which probability does the cross-entropy look at?
+ the one of the right class
- the biggest one
- the smallest one
@ One example
> Then it takes −log of it.
? What is the slope of the loss for the scores?
+ `P - Y`
- `P * Y`
- `log(P)`
@ A beautiful surprise
> Probability minus truth, for softmax with cross-entropy.
? There are 10 classes, and the training has not started. Which loss is normal?
+ about 2.3
- about 0
- about 10
@ A first check
> log(10) = 2.3. If it is very different, look for a bug.
### summary
The cross-entropy looks only at the probability of the right class, and takes −log of it.
#### What to remember
- Sure and right: almost 0. Sure and wrong: very big.
- With softmax, its slope for the scores is simple: `P - Y`.
- Before the training, it must be near log(number of classes). Else look for a bug.
