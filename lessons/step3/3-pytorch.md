# multilayer-perceptron :: PyTorch

## Tensors
### level
very important
### overview
**PyTorch** is the library that most AI teams use to build neural networks. Its basic object is the **tensor**: a NumPy array that can also run on a GPU and compute its own gradients.

**Important:** the real PyTorch does not run inside a web page. This page uses a small imitation with the same names. The commands of these lessons are written the same way in the real one. The random numbers and some error messages are different, and the imitation knows only a small part of PyTorch. So run your code on your computer too.
### course
#### Install the real one
On your computer, in your venv:
```text
pip install torch
```
#### Almost like NumPy
**Example 1: the first tensors**
```python
import torch

x = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
print(x.shape, x.dtype)
print(x @ x)
print(x.mean(dim=0), x.sum(dim=1, keepdim=True))
print(torch.zeros(2, 3))
```
```output
torch.Size([2, 2]) torch.float32
tensor([[ 7., 10.],
        [15., 22.]])
tensor([2., 3.]) tensor([[3.],
        [7.]])
tensor([[0., 0., 0.],
        [0., 0., 0.]])
```
**Explanation:**
- `torch.Size([2, 2])` is the shape, and `float32` is the type.
- `dim` in PyTorch is `axis` in NumPy. `dim=0` gives the mean of each column: 2 and 3.
- `keepdim=True` keeps the sums as a column: 3 and 7.
| NumPy | PyTorch |
|---|---|
| `axis=1` | `dim=1` |
| `keepdims=True` | `keepdim=True` |
| `a.astype("float32")` | `a.float()` or `a.to(torch.float32)` |
| `np.concatenate` | `torch.cat` |
| `float(a.sum())` | `a.sum().item()` |

#### Types are strict
NumPy uses float64. PyTorch layers use **float32**. If you mix them, you get an error:

**Example 2: two types that do not mix**
```python
import numpy as np
import torch

a = torch.tensor(np.array([[1.0, 2.0]]))
w = torch.ones(2, 1)
print(a.dtype, w.dtype)
try:
    a @ w
except RuntimeError as e:
    print("error:", e)
print(a.float() @ w)
```
```output
torch.float64 torch.float32
error: mat1 and mat2 must have the same dtype, but got Double and Float
tensor([[3.]])
```
**Explanation:**
- The tensor from NumPy is `float64` (Double), and the one from PyTorch is `float32` (Float).
- The multiplication gives an error that names the two types.
- `a.float()` changes the first one into float32. Now it works: 1 × 1 + 2 × 1 = 3.
The two rules to remember: features are `float32`, and class numbers are `int64` (also called long).
#### From NumPy and back
- `torch.tensor(array)` makes a copy.
- `torch.from_numpy(array)` shares the memory: if you change one, the other changes too.
- `tensor.numpy()` goes back to NumPy.
#### max gives two things
`x.max(dim=1)` returns the values **and** their positions. If you want only the positions, use `x.argmax(dim=1)`.
### solved
You have the scores of 3 examples for 2 classes, and the right answers. Compute the accuracy with tensors.
```begin
import torch

scores = torch.tensor([[2.0, 1.0], [0.3, 0.9], [1.5, -1.0]])
y = torch.tensor([0, 1, 1])

# write your code here
```
### plan
1. **The guess** is the position of the best score in each row: `argmax(dim=1)`.
2. **Compare** with the right answers: a tensor of True and False.
3. **The mean** of a bool tensor is an error in PyTorch, so use `.float()` first.
4. **`.item()`** gives a normal Python number.
### solution
```python
# PyTorch, for the tensors and the networks
import torch

# one row for each example, one column for each class
scores = torch.tensor([[2.0, 1.0], [0.3, 0.9], [1.5, -1.0]])
# the right answers
y = torch.tensor([0, 1, 1])
# the place of the biggest score in each row, compared with y
right = scores.argmax(dim=1) == y
# True or False for each example
print(right)
# True counts as 1, so the mean is the accuracy
print("accuracy:", round(right.float().mean().item(), 3))
```
```output
tensor([ True,  True, False])
accuracy: 0.667
```
### practice
Write `prepare(features, labels)`. It receives a NumPy table of floats, and a list of letters `"M"` and `"B"`. It returns two tensors `(X, y)`:

- X is `float32`, and **standardized** with tensor operations: each column has a mean of 0 and a std of 1. Use `std(dim=0, unbiased=False)`, which divides by n like NumPy.
- y is `int64`: 1 for `"M"` and 0 for `"B"`
```starter
import numpy as np
import torch

def prepare(features, labels):
    pass


table = np.array([[1.0, 100.0], [2.0, 300.0], [3.0, 200.0]])
print(prepare(table, ["M", "B", "M"]))
```
```tests
import numpy as np, torch
t = np.array([[1., 100.], [2., 300.], [3., 200.], [9., 0.]]); keep = t.copy()
r = prepare(t, ["M", "B", "M", "B"])
assert r is not None and len(r) == 2, "Return two tensors: X and y."
X, y = r
assert isinstance(X, torch.Tensor) and isinstance(y, torch.Tensor), "X and y must be tensors, not NumPy arrays."
assert X.dtype == torch.float32, f"X should be torch.float32, but it is {X.dtype}."
assert y.dtype == torch.int64, f"y should be torch.int64, but it is {y.dtype}."
assert y.tolist() == [1, 0, 1, 0], f"y should be [1, 0, 1, 0], but it is {y.tolist()}."
assert X.shape == (4, 2), f"X should have the shape (4, 2), but it has {tuple(X.shape)}."
want = (t - t.mean(0)) / t.std(0)
assert np.allclose(X.numpy(), want, atol=1e-4), "X is not standardized correctly. Work column by column with dim=0, and use unbiased=False."
assert np.array_equal(t, keep), "Do not change the table that you receive."
```
### hints
- `X = torch.tensor(features, dtype=torch.float32)`.
- `(X - X.mean(dim=0)) / X.std(dim=0, unbiased=False)`.
- A list like `[1 if l == "M" else 0 for l in labels]` gives an int64 tensor.
### real
**In this page:** a small imitation of PyTorch, written with NumPy. It has the names of the lessons, and not much more. It was never compared number by number with the real library.
**In the real one:** hundreds of other functions, a GPU, and other random numbers. So your loss will not have exactly the same values as here.

1. In your venv: `pip install torch`
2. Put this in a file `check.py`, and run it:
```text
import torch

print(torch.__version__)
x = torch.tensor([[1.0, 2.0], [3.0, 4.0]], requires_grad=True)
(x ** 2).sum().backward()
print(x.grad)
```
You should see the version, and then `tensor([[2., 4.], [6., 8.]])`. If this works, copy one exercise of this step in a file and run it there too.
### quiz
? What is `axis=1` of NumPy called in PyTorch?
+ `dim=1`
- `row=1`
- `axis=1` only
@ Almost like NumPy
> Most of the rest is almost like NumPy.
? Your features come from NumPy, and the layer refuses them. What is the usual reason?
+ they are float64, and the layer wants float32
- they have no names
- they are too small
@ Types are strict
> Use `.float()`. Class numbers must be `int64`.
? You want only the position of the biggest score in each row. What do you write?
+ `x.argmax(dim=1)`
- `x.max()`
- `x.sort()`
@ max gives two things
> `x.max(dim=1)` gives the values and the positions.
### summary
A tensor is a NumPy array that can also run on a GPU and calculate its gradients.
#### What to remember
- Almost the same commands as NumPy, with `dim` in place of `axis`.
- Features must be `float32`, and class numbers must be `int64`.
- `x.argmax(dim=1)` gives the position of the biggest score in each row.

## Autograd
### level
very important
### overview
**Autograd** computes the gradients for you. You write only the forward calculation. PyTorch remembers each operation in a graph, and `backward()` goes through it in the other direction.

It is the class `Value` that you wrote in the lesson "Computational graph", but for tensors.
### course
#### Three steps
**Example 1: PyTorch finds the slope**
```python
import torch

w = torch.tensor(3.0, requires_grad=True)
loss = (w * 2 - 10) ** 2
loss.backward()
print("loss:", loss.item(), "| gradient:", w.grad.item())
```
```output
loss: 16.0 | gradient: -16.0
```
**Explanation:**
- The loss is (3 × 2 - 10)² = (-4)² = 16.
- `backward()` calculates the slope and puts it in `w.grad`: 2 × (-4) × 2 = -16.
- `.item()` takes the number out of the tensor.
1. `requires_grad=True` says "I want the slope for this one".
2. Do the calculation. Each result has a `grad_fn`: the way back.
3. `loss.backward()` writes the slopes in `.grad`.

Check with the chain rule: 2 × (6 − 10) × 2 = −16.
#### Gradients add up
A second `backward()` does **not** replace `.grad`. It adds to it:

**Example 2: the gradients add up**
```python
import torch

w = torch.tensor(1.0, requires_grad=True)
for step in range(3):
    loss = 5 * w
    loss.backward()
    print("without reset:", w.grad.item())
w.grad = None
(5 * w).backward()
print("after the reset:", w.grad.item())
```
```output
without reset: 5.0
without reset: 10.0
without reset: 15.0
after the reset: 5.0
```
**Explanation:**
- The slope of `5 * w` is always 5.
- But each `backward()` adds 5 to the old value: 5, 10, 15.
- After `w.grad = None`, it starts again: 5.
So put the gradients back to zero before each step. To forget it is the most famous PyTorch bug.
#### Update without recording
The update of the weights is not a part of the model. Do it in `torch.no_grad()`, so PyTorch does not record it:
```text
with torch.no_grad():
    w -= rate * w.grad
```
Use `no_grad` for the predictions too: it is faster and it uses less memory.
#### Leave the graph
`tensor.detach()` gives the same values without the graph. `.item()` gives a Python number. If you want to save the losses in a list, save `loss.item()`, not `loss`. If not, you keep all the graphs in memory.
### solved
Use autograd to check the slope `P - Y` of softmax with cross-entropy, for one example.
```begin
import torch

z = torch.tensor([2.0, 1.0, -1.0], requires_grad=True)
right = 1

# write your code here
```
### plan
1. **Make the scores** with `requires_grad=True`.
2. **Compute the loss** by hand: softmax, then −log of the right one.
3. **`backward()`**, then read `.grad`.
4. **Compare** with P − Y.
### solution
```python
# PyTorch, for the tensors and the networks
import torch

# requires_grad asks PyTorch to remember the calculations
z = torch.tensor([2.0, 1.0, -1.0], requires_grad=True)
# softmax: scores into probabilities
p = z.exp() / z.exp().sum()
# the right answer is class 1
loss = -p[1].log()
# go backward
loss.backward()
# the slopes that PyTorch found
print("autograd:", z.grad)
# the formula gives the same numbers
print("P - Y:   ", p.detach() - torch.tensor([0.0, 1.0, 0.0]))
```
```output
autograd: tensor([ 0.7054, -0.7405,  0.0351])
P - Y:    tensor([ 0.7054, -0.7405,  0.0351])
```
### practice
Do your first project again, with autograd. Write `fit_line(x, y, rate, steps)`. x and y are float tensors.

- start with `a = 0` and `b = 0`, and the model is `a * x + b`
- the loss is the mean of the squared errors
- use `backward()` for the gradients. Do not write the slopes by hand.
- return two Python floats: `(a, b)`
```starter
import torch

def fit_line(x, y, rate, steps):
    pass


x = torch.tensor([0.0, 1.0, 2.0, 3.0])
y = 2 * x + 1
print(fit_line(x, y, 0.1, 500))
```
```tests
import torch
assert ".backward(" in code, "Use backward() to compute the gradients."
x = torch.tensor([0., 1., 2., 3.])
r = fit_line(x, 2 * x + 1, .1, 500)
assert r is not None, "fit_line returns nothing yet."
assert len(r) == 2 and all(isinstance(v, float) for v in r), "Return two Python floats. Use .item()."
one = fit_line(x, 2 * x + 1, .1, 1)
assert abs(one[0] - 1.7) < 1e-4 and abs(one[1] - .8) < 1e-4, f"After one step from 0, a and b should be 1.7 and 0.8, but they are {one[0]:.3f} and {one[1]:.3f}. Is the loss the MEAN of the squares?"
two = fit_line(x, 2 * x + 1, .1, 2)
assert abs(two[0] - 1.97) < 1e-3 and abs(two[1] - .93) < 1e-3, f"The first step is right, but after two steps I expected 1.97 and 0.93, and I got {two[0]:.3f} and {two[1]:.3f}. Did you reset the gradients?"
assert abs(r[0] - 2) < .01 and abs(r[1] - 1) < .01, f"The line is y = 2x + 1, but you found a = {r[0]:.3f} and b = {r[1]:.3f}."
```
### hints
- `a = torch.tensor(0.0, requires_grad=True)`, and the same for b.
- Update in `with torch.no_grad():` with `a -= rate * a.grad`.
- After the update: `a.grad = None` and `b.grad = None`.
### quiz
? Where do you find the slope of `w` after `loss.backward()`?
+ in `w.grad`
- in `loss`
- in `w.shape`
@ Three steps
> It works because `w` has `requires_grad=True`.
? You forget to put the gradients back to zero. What happens?
+ the new gradients are added to the old ones
- PyTorch stops with an error
- the gradients stay at 0
@ Gradients add up
> This is the most famous PyTorch bug.
? What do you save in your list of losses?
+ `loss.item()`
- `loss`
- `loss.backward()`
@ Leave the graph
> With `loss`, you keep all the graphs in memory.
### summary
You write only the forward calculation. PyTorch remembers it, and `backward()` calculates all the gradients.
#### What to remember
- `requires_grad=True` says: I want the gradient of this tensor. It goes in `w.grad`.
- The gradients are **added**, so put them back to zero before each step.
- Use `loss.item()` to save the number, and `torch.no_grad()` when you only predict.

## nn.Module
### level
important
### overview
`nn.Module` is the base class of every PyTorch model. You describe the layers in `__init__`, and the way of the data in `forward`.

PyTorch then finds all the weights, moves them to the GPU, saves them, and more.
### course
#### A layer
`nn.Linear(4, 16)` is your `X @ W + b`, with the weights already initialized.

**Example 1: one layer**
```python
import torch
from torch import nn

layer = nn.Linear(4, 16)
print(layer)
print("weight", layer.weight.shape, "bias", layer.bias.shape)
print("output", layer(torch.zeros(5, 4)).shape)
```
```output
Linear(in_features=4, out_features=16, bias=True)
weight torch.Size([16, 4]) bias torch.Size([16])
output torch.Size([5, 16])
```
**Explanation:**
- `bias=True` means that the layer also has a bias `b`.
- There are 16 neurons with 4 weights each, and 16 biases.
- 5 examples with 4 features go in, and (5, 16) comes out.
Be careful: PyTorch stores the weight as (outputs, inputs). It is your W turned around.
#### A model
**Example 2: a network with two layers**
```python
import torch
from torch import nn

class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.first = nn.Linear(4, 16)
        self.last = nn.Linear(16, 2)

    def forward(self, x):
        x = torch.relu(self.first(x))
        return self.last(x)

model = Net()
print(model)
print("parameters:", sum(p.numel() for p in model.parameters()))
print(model(torch.zeros(3, 4)).shape)
```
```output
Net(
  (first): Linear(in_features=4, out_features=16, bias=True)
  (last): Linear(in_features=16, out_features=2, bias=True)
)
parameters: 114
torch.Size([3, 2])
```
**Explanation:**
- `__init__` creates the layers, and `forward` says how the data goes through them.
- First layer: 4 × 16 + 16 = 80 parameters. Second one: 16 × 2 + 2 = 34. Together: 114.
- 3 examples go in, and each one gets 2 scores.
- `super().__init__()` is necessary, and it comes first.
- Call `model(x)`, not `model.forward(x)`.
- Only the layers saved in `self` are found. If you put layers in a normal Python list, `parameters()` does not see them, and they never learn. Use `nn.ModuleList` or `nn.Sequential`.
#### The short way
When the data goes straight through, `nn.Sequential` is enough:

**Example 3: the short way**
```python
from torch import nn

model = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Dropout(0.2), nn.Linear(16, 2))
print(model)
```
```output
Sequential(
  (0): Linear(in_features=4, out_features=16, bias=True)
  (1): ReLU()
  (2): Dropout(p=0.2, inplace=False)
  (3): Linear(in_features=16, out_features=2, bias=True)
)
```
**Explanation:**
- `nn.Sequential` runs its layers from the first to the last.
- The numbers (0) to (3) are the positions of the layers.
- `Dropout(0.2)` turns off 20% of the neurons during the training.
#### No softmax at the end
The model returns the raw scores, called **logits**. The loss `nn.CrossEntropyLoss` does the softmax itself, in a safe way. If you add a softmax in the model, it is done two times, and the network learns badly. No error tells you.
### solved
Build a model for any list of sizes, such as `[4, 16, 16, 2]`.
```begin
from torch import nn

def build(sizes):
    pass          # write your code here, in place of pass


# try it
print(build([4, 16, 16, 2]))
```
### plan
1. **Take the sizes two by two:** each pair is a `Linear`.
2. **After each one, a ReLU,** except after the last one.
3. **Put them all in a list,** then give the list to `nn.Sequential` with `*`.
### solution
```python
# the tools that we need
from torch import nn

# sizes is a list like [4, 16, 16, 2]
def build(sizes):
    # the layers go here
    layers = []
    # each size with the next one
    for n_in, n_out in zip(sizes, sizes[1:]):
        # a linear layer, then its activation
        layers += [nn.Linear(n_in, n_out), nn.ReLU()]
    # without the last ReLU, because the end must give free scores
    return nn.Sequential(*layers[:-1])

# try it
print(build([4, 16, 16, 2]))
```
```output
Sequential(
  (0): Linear(in_features=4, out_features=16, bias=True)
  (1): ReLU()
  (2): Linear(in_features=16, out_features=16, bias=True)
  (3): ReLU()
  (4): Linear(in_features=16, out_features=2, bias=True)
)
```
### practice
Write the class `MLP(nn.Module)`. This time, make a class, not only a `Sequential`.

- `MLP(n_in, n_hidden, n_out, p=0.0)`
- the data goes through: `Linear(n_in, n_hidden)`, ReLU, `Dropout(p)`, `Linear(n_hidden, n_hidden)`, ReLU, `Dropout(p)`, `Linear(n_hidden, n_out)`
- it returns the raw scores
- add a method `probabilities(x)` that returns the softmax of the scores, without gradients
```starter
import torch
from torch import nn

class MLP(nn.Module):
    def __init__(self, n_in, n_hidden, n_out, p=0.0):
        super().__init__()

    def forward(self, x):
        pass

    def probabilities(self, x):
        pass


model = MLP(4, 16, 2)
print(model)
```
```tests
import torch
from torch import nn
torch.manual_seed(0)
m = MLP(4, 16, 2)
n = sum(p.numel() for p in m.parameters())
assert n > 0, "The model has no parameters. Save the layers in self, in __init__."
assert n == 386, f"4 → 16 → 16 → 2 has 386 parameters, but your model has {n}."
x = torch.randn(50, 4)
out = m(x)
assert out is not None, "forward returns nothing yet."
assert out.shape == (50, 2), f"The output should have the shape (50, 2), but it has {tuple(out.shape)}."
assert out.min().item() < 0, "No score is negative. Do not put a ReLU or a softmax after the last layer."
lin = [k for k in m.modules() if isinstance(k, nn.Linear)]
with torch.no_grad():
    a = lin[1](torch.relu(lin[0](x))); want = lin[2](torch.relu(a))
    assert torch.allclose(m(x), want, atol=1e-5), "The way through the layers is wrong. Check the ReLU after each hidden layer."
p = m.probabilities(x)
assert p is not None, "probabilities returns nothing yet."
assert torch.allclose(p.sum(dim=1), torch.ones(50), atol=1e-5), "The probabilities of each row must have a sum of 1: use dim=1."
assert not p.requires_grad, "probabilities should work without gradients: use torch.no_grad()."
d = MLP(4, 64, 2, p=.5)
drops = [k for k in d.modules() if isinstance(k, nn.Dropout)]
assert drops, "I do not see any nn.Dropout in the model."
assert not torch.allclose(d(x), d(x)), "With p = 0.5 in training mode, two calls should give different results. Do you use the dropout in forward?"
d.eval()
assert torch.allclose(d(x), d(x)), "After model.eval() the result should always be the same. Use nn.Dropout, saved in self."
```
### hints
- Three `nn.Linear` and one `nn.Dropout` in `__init__`. The same dropout layer can be used two times.
- In `forward`: `x = self.drop(torch.relu(self.first(x)))`.
- `self(x).softmax(dim=1)` inside `with torch.no_grad():`.
### quiz
? What is `nn.Linear(4, 16)`?
+ your `X @ W + b`, with 4 inputs and 16 outputs
- 4 layers of 16 neurons
- a straight line through 16 points
@ A layer
> PyTorch stores the weight as (16, 4).
? You put the layers in a normal Python list in `self`. What happens?
+ they never learn
- they learn faster
- an error at the first line
@ A model
> `parameters()` does not see them. Use `nn.ModuleList` or `nn.Sequential`.
? What should the model return for `nn.CrossEntropyLoss`?
+ the raw scores
- the softmax of the scores
- the name of the class
@ No softmax at the end
> This loss does the softmax itself.
### summary
Every PyTorch model is a class from `nn.Module`. The layers are in `__init__`, and the way of the data is in `forward`.
#### What to remember
- `nn.Linear(4, 16)` is `x @ W + b`, with 4 inputs and 16 outputs.
- Put a list of layers in `nn.ModuleList` or `nn.Sequential`. In a normal list, they never learn.
- With `nn.CrossEntropyLoss`, return the raw scores, without softmax.

## Dataset and DataLoader
### level
important
### overview
A **Dataset** answers two questions: how many examples are there, and what is example number i? A **DataLoader** uses it to make shuffled batches.

This is useful when the data is too big for the memory, for example thousands of photos: each photo is read only when it is needed.
### course
#### A Dataset
Three methods are enough:

**Example 1: write your own dataset**
```python
import torch
from torch.utils.data import Dataset

class Squares(Dataset):
    def __init__(self, n):
        self.n = n

    def __len__(self):
        return self.n

    def __getitem__(self, i):
        return torch.tensor([float(i)]), i * i

data = Squares(5)
print(len(data), data[3])
```
```output
5 (tensor([3.]), 9)
```
**Explanation:**
- `len(data)` calls `__len__`, so we get 5.
- `data[3]` calls `__getitem__(3)`. It gives the feature 3.0 and the answer 3 × 3 = 9.
#### A DataLoader
It takes the examples one by one, puts them together in a batch, and shuffles at each epoch.

**Example 2: groups of 4**
```python
import torch
from torch.utils.data import DataLoader, TensorDataset

torch.manual_seed(0)
data = TensorDataset(torch.arange(10).float().reshape(10, 1), torch.arange(10))
loader = DataLoader(data, batch_size=4, shuffle=True)
print("batches:", len(loader))
for X, y in loader:
    print(X.shape, y.tolist())
```
```output
batches: 3
torch.Size([4, 1]) [4, 6, 2, 7]
torch.Size([4, 1]) [3, 5, 9, 0]
torch.Size([2, 1]) [8, 1]
```
**Explanation:**
- 10 examples in groups of 4 make 3 batches. The last one has only 2 examples.
- `shuffle=True` mixes the examples, so we see 4, 6, 2, 7 and not 0, 1, 2, 3.
- `torch.manual_seed(0)` gives the same random order each time.
If your data is already in two tensors, `TensorDataset` is ready to use.
#### The useful options
| Option | Meaning |
|---|---|
| `batch_size` | examples per batch |
| `shuffle=True` | for the training only |
| `drop_last=True` | no small batch at the end |
| `num_workers` | how many processes read the data. Start with 0. |

For the validation, `shuffle=False`: the order changes nothing in the score.
#### A trap with the types
If `__getitem__` returns a Python float, the DataLoader makes a float64 tensor, and your model refuses it. Return a float32 tensor.
### solved
Split a dataset into 80% for the training and 20% for the validation, then make the two loaders.
```begin
import torch
from torch.utils.data import DataLoader, TensorDataset, random_split

torch.manual_seed(0)
data = TensorDataset(torch.randn(100, 4), torch.randint(0, 2, (100,)))

# write your code here
```
### plan
1. **`random_split`** cuts a dataset at random. Give it the parts.
2. **Fix the seed** before it, so the split is always the same.
3. **Shuffle only the training loader.**
4. **Reminder from dslr:** learn the mean and the std on the training part only.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch.utils.data import DataLoader, TensorDataset, random_split

# the same random numbers each time
torch.manual_seed(0)
# 100 examples with 4 features, and their answers
data = TensorDataset(torch.randn(100, 4), torch.randint(0, 2, (100,)))
# cut it at random: 80 and 20
train, validation = random_split(data, [80, 20])
# groups of 16, mixed again at each epoch
train_loader = DataLoader(train, batch_size=16, shuffle=True)
# no mixing is needed for the validation
val_loader = DataLoader(validation, batch_size=16)
# 5 groups of 16, then 1 group of 16 and 1 of 4
print(len(train), len(validation), "|", len(train_loader), len(val_loader))
```
```output
80 20 | 5 2
```
### practice
`tumors.csv` contains 300 invented tumors, with the columns `id, diagnosis, radius, texture, edge, spots`.

Write `TumorDataset(Dataset)`:

- `TumorDataset(path, mean=None, std=None)` reads the file. If `mean` and `std` are not given, it computes them from its own data. It keeps them in `self.mean` and `self.std` (one value for each of the 4 features).
- `data[i]` returns `(x, y)`: x is a **standardized** float32 tensor with the 4 features, and y is 1 for `M` and 0 for `B`
- the `id` is not a feature
```starter
import pandas as pd
import torch
from torch.utils.data import DataLoader, Dataset

class TumorDataset(Dataset):
    def __init__(self, path, mean=None, std=None):
        pass

    def __len__(self):
        return 0

    def __getitem__(self, i):
        pass


data = TumorDataset("tumors.csv")
print(len(data))
```
```tests
import numpy as np, pandas as pd, torch
from torch.utils.data import DataLoader
df = pd.read_csv("tumors.csv")
d = TumorDataset("tumors.csv")
assert len(d) == 300, f"len(data) should be 300, but it is {len(d)}."
e = d[0]
assert e is not None and len(e) == 2, "data[0] should return two things: x and y."
x, y = e
assert isinstance(x, torch.Tensor), "x should be a tensor."
assert x.shape == (4,), f"x should have 4 features, but its shape is {tuple(x.shape)}. The id and the diagnosis are not features."
assert x.dtype == torch.float32, f"x should be float32, but it is {x.dtype}."
assert all(int(d[i][1]) == (df.diagnosis[i] == "M") for i in range(50)), "y should be 1 for M and 0 for B."
allx = torch.stack([d[i][0] for i in range(300)]).numpy()
assert np.allclose(allx.mean(0), 0, atol=1e-3) and np.allclose(allx.std(0), 1, atol=.01), "The features are not standardized: each column should have a mean of 0 and a std of 1."
assert np.allclose(np.asarray(d.mean, dtype=float), df.iloc[:, 2:].mean(), atol=1e-3), "Keep the mean of each feature in self.mean."
o = TumorDataset("tumors.csv", mean=np.zeros(4), std=np.ones(4))
assert np.allclose(o[3][0].numpy(), df.iloc[3, 2:].to_numpy(float), atol=1e-3), "When mean and std are given, use them. This is how the validation data is prepared."
X, Y = next(iter(DataLoader(d, batch_size=32, shuffle=True)))
assert X.shape == (32, 4) and X.dtype == torch.float32, "The DataLoader should give float32 batches of the shape (32, 4)."
assert Y.dtype == torch.int64, f"The labels of a batch should be int64, but they are {Y.dtype}. Return an int."
```
### hints
- `df[["radius", "texture", "edge", "spots"]].to_numpy()` for the features.
- Test with `if mean is None`. A test like `if not mean` does not work with arrays.
- Do all the preparation in `__init__`, and keep two tensors in `self`. Then `__getitem__` has one line.
### quiz
? Which two questions does a Dataset answer?
+ how many examples, and what is example number i
- how many layers, and how many epochs
- which loss, and which rate
@ A Dataset
> These are `__len__` and `__getitem__`.
? Where do you use `shuffle=True`?
+ only for the training
- only for the validation
- for both
@ The useful options
> For the validation, the order changes nothing in the score.
? What does a DataLoader give you at each turn?
+ one batch
- one layer
- the full dataset
@ A DataLoader
> It puts several examples together in one tensor.
### summary
A Dataset knows the examples one by one. A DataLoader makes batches from it.
#### What to remember
- `__len__` says how many examples there are, and `__getitem__` gives example number i.
- `shuffle=True` for the training only.
- The data is read only when it is needed, so a very big dataset is possible.

## Training loop
### level
very important
### overview
PyTorch has no `fit` function. You write the **training loop** yourself: it is always the same five lines.

Learn them by heart. You will write them in every project.
### course
#### Why these five lines?
Each line has a job. The best way to understand it is to see what happens without it:

| You forget | What you see |
|---|---|
| `zero_grad()` | the old gradients are added to the new ones, and the loss jumps |
| the forward pass | there is no guess, so nothing to measure |
| the loss | the model does not know if it is wrong |
| `backward()` | there are no gradients, so nothing moves |
| `step()` | the gradients exist, but the weights never change: the loss stays the same |

The first one surprises everybody. PyTorch **adds** the gradients, it does not replace them:

**Example 1: forget the reset**
```python
import torch

w = torch.tensor(3.0, requires_grad=True)
for i in range(3):
    loss = w * 2
    loss.backward()
    print("gradient:", w.grad.item())
```
```output
gradient: 2.0
gradient: 4.0
gradient: 6.0
```
**Explanation:**
- The slope of `w * 2` is always 2.
- PyTorch adds each new gradient to the old one: 2, 4, 6.
The right answer is 2 each time. Without `zero_grad`, you get 2, then 4, then 6.
#### The five lines
```text
for X, y in loader:
    optimizer.zero_grad()          1. forget the old gradients
    scores = model(X)              2. forward
    loss = loss_function(scores, y)  3. how wrong?
    loss.backward()                4. compute the gradients
    optimizer.step()               5. update the weights
```
#### A full example
**Example 2: train a small network**
```python
import torch
from torch import nn
from torch.utils.data import DataLoader, TensorDataset

torch.manual_seed(0)
X = torch.randn(400, 2)
y = (X[:, 0] * X[:, 1] > 0).long()
loader = DataLoader(TensorDataset(X, y), batch_size=32, shuffle=True)

model = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 2))
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
loss_function = nn.CrossEntropyLoss()

for epoch in range(1, 31):
    model.train()
    total = 0
    for X_batch, y_batch in loader:
        optimizer.zero_grad()
        loss = loss_function(model(X_batch), y_batch)
        loss.backward()
        optimizer.step()
        total += loss.item() * len(y_batch)
    if epoch in (1, 5, 10, 30):
        print(f"epoch {epoch:2}: loss {total / len(X):.4f}")
```
```output
epoch  1: loss 0.6274
epoch  5: loss 0.3053
epoch 10: loss 0.1541
epoch 30: loss 0.0647
```
**Explanation:**
- `(X[:, 0] * X[:, 1] > 0).long()` gives the class 1 when the two numbers have the same sign, and 0 if not.
- For each batch: reset the gradients, calculate the loss, go back, change the weights.
- `loss.item() * len(y_batch)` gives the total loss of the batch, so we can calculate the mean at the end.
- The loss goes from 0.63 to 0.06: the network learns.
#### train() and eval()
- `model.train()`: the dropout works. Call it before the training.
- `model.eval()`: the dropout is off. Call it before you measure or predict.

`eval()` does not turn off the gradients. For this, add `with torch.no_grad():`. Use both.
#### When it does not learn
1. Try to learn **one** small batch by heart. If the loss does not go near 0, there is a bug.
2. Is the first loss near log(number of classes)?
3. Is `zero_grad` there? Is there a softmax in the model that should not be there?
4. Try learning rates 10 times bigger and 10 times smaller.
#### When do you use it?
In every project with PyTorch. For houses, leaves or text, the five lines do not change. Only the data, the model and the loss function change.

Some libraries hide the loop behind one function. This is comfortable, but when the result is strange, you must know what is inside. So write it by hand first.
### solved
Test number 1 of the list: check that a model can learn 8 examples by heart, even with random labels.
```begin
import torch
from torch import nn

torch.manual_seed(1)
X, y = torch.randn(8, 4), torch.randint(0, 2, (8,))

# write your code here
```
### plan
1. **Take 8 examples** with random labels. There is nothing real to learn.
2. **Train a lot** on the same 8 examples, always the same batch.
3. **The loss must go near 0.** If it does, the forward, the loss, the gradients and the updates all work.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# the same random numbers each time
torch.manual_seed(1)
# 8 examples with random answers
X, y = torch.randn(8, 4), torch.randint(0, 2, (8,))
# a small network, big enough for 8 examples
model = nn.Sequential(nn.Linear(4, 32), nn.ReLU(), nn.Linear(32, 2))
# it will change the weights
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
# many steps on the same 8 examples
for step in range(201):
    # 1. forget the old gradients
    optimizer.zero_grad()
    # 2. guess, and measure the error
    loss = nn.CrossEntropyLoss()(model(X), y)
    # 3. calculate the gradients
    loss.backward()
    # 4. change the weights
    optimizer.step()
    # only every 100 steps
    if step % 100 == 0:
        # the loss must go almost to 0, else there is a bug
        print(step, round(loss.item(), 5))
```
```output
0 0.65606
100 0.00833
200 0.00196
```
### practice
1. `train(model, loader, epochs, rate)` trains with Adam and cross-entropy. It returns a list with the mean loss of each epoch (Python floats).
2. `accuracy(model, X, y)` returns the accuracy as a Python float. Use the evaluation mode, and no gradients.
```starter
import torch
from torch import nn
from torch.utils.data import DataLoader, TensorDataset

def train(model, loader, epochs, rate=0.01):
    pass

def accuracy(model, X, y):
    pass


torch.manual_seed(0)
X = torch.randn(200, 2)
y = (X[:, 0] + X[:, 1] > 0).long()
loader = DataLoader(TensorDataset(X, y), batch_size=20, shuffle=True)
model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 2))
print(train(model, loader, 5))
print(accuracy(model, X, y))
```
```tests
import torch
from torch import nn
from torch.utils.data import DataLoader, TensorDataset
torch.manual_seed(3)
X = torch.randn(300, 2); y = (X[:, 0] * X[:, 1] > 0).long()
loader = DataLoader(TensorDataset(X, y), batch_size=30, shuffle=True)
seen = []
class Spy(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(nn.Linear(2, 24), nn.ReLU(), nn.Dropout(.1), nn.Linear(24, 2))
    def forward(self, x):
        seen.append((self.training, torch.is_grad_enabled()))
        return self.net(x)
m = Spy(); m.eval()
r = train(m, loader, 40, .02)
assert r is not None, "train returns nothing yet."
assert len(r) == 40, f"Return one loss for each epoch: 40 numbers. You have {len(r)}."
assert all(isinstance(v, float) for v in r), "The losses should be Python floats. Use loss.item()."
assert len(seen) == 400, f"40 epochs with 10 batches make 400 steps, but the model was called {len(seen)} times."
assert seen[0][0], "Call model.train() before the training."
assert .4 < r[0] < 1.2, f"The first loss should be near 0.7, but it is {r[0]:.3f}. Return the MEAN loss, not the sum."
assert r[-1] < .25, f"The last loss should be small, but it is {r[-1]:.3f}. Check zero_grad, backward and step."
seen.clear()
a = accuracy(m, X, y)
assert a is not None, "accuracy returns nothing yet."
assert isinstance(a, float), "accuracy should return a Python float. Use .item()."
assert seen and not seen[0][0], "Call model.eval() before you measure the accuracy."
assert not seen[0][1], "Use torch.no_grad() in accuracy."
assert .9 < a <= 1, f"The accuracy should be more than 0.9, but it is {a:.2f}."
assert abs(accuracy(m, X, 1 - y) - (1 - a)) < 1e-6, "accuracy does not compare with y correctly."
```
### hints
- Create the optimizer and the loss function one time, before the loops.
- For the mean: add `loss.item()` in each batch, then divide by `len(loader)`.
- `(model(X).argmax(dim=1) == y).float().mean().item()`.
### quiz
? What comes just after `loss.backward()`?
+ `optimizer.step()`
- `optimizer.zero_grad()`
- `model(X)`
@ The five lines
> backward computes the gradients, and step changes the weights.
? What does `model.eval()` do?
+ it turns the dropout off
- it computes the accuracy
- it turns the gradients off
@ train() and eval()
> For the gradients, add `torch.no_grad()`.
? Your network does not learn. What is a good first test?
+ try to learn one small batch by heart
- add 10 layers
- train for one day
@ When it does not learn
> If the loss does not go near 0, there is a bug.
### summary
The training in PyTorch is always the same five lines. Learn their order by heart.
#### What to remember
- `optimizer.zero_grad()`, `scores = model(x)`, `loss = loss_fn(scores, y)`, `loss.backward()`, `optimizer.step()`.
- `model.train()` before the training. `model.eval()` and `torch.no_grad()` before the validation.
- If nothing works, try to learn one small batch by heart. If it fails, there is a bug.

## Saving and loading a model
### level
important
### overview
The training can take hours, so save the result. In PyTorch you save the **state_dict**: a dictionary with the name and the values of each weight.

The file does not contain the code of the model. To load it, first build the same model, then put the weights in it.
### course
#### Save and load
**Example: save a model, then load it**
```python
import torch
from torch import nn

def build():
    return nn.Sequential(nn.Linear(4, 8), nn.ReLU(), nn.Linear(8, 2))

model = build()
print(list(model.state_dict()))
torch.save(model.state_dict(), "model.pth")

copy = build()
copy.load_state_dict(torch.load("model.pth"))
copy.eval()
x = torch.randn(3, 4)
print(torch.equal(model(x), copy(x)))
```
```output
['0.weight', '0.bias', '2.weight', '2.bias']
True
```
**Explanation:**
- `state_dict()` is a dict with all the weights. Layer 1 is ReLU: it has no weights, so it is not in the list.
- `build()` creates a new network with other random weights. `load_state_dict` replaces them.
- The two networks give the same answers, so `torch.equal` says True.
Do not forget `eval()` before you predict.
#### The weights are not enough
To predict from a new file, you need more than the weights:

- the **sizes** of the layers, to build the same model
- the **mean** and the **std** of the training data
- the names of the classes

Put everything in one dictionary. This is called a **checkpoint**.
#### Continue a training later
Save also `optimizer.state_dict()` and the number of the epoch. Adam has its own memory (m and v). Without it, the training starts again with a jump.
#### Be careful with files from other people
`torch.load` uses pickle, a Python format that can run hidden code. New versions of PyTorch load only simple values by default (`weights_only=True`). Do not turn off this protection for a file that you did not make.
#### Between machines
If you trained on a GPU and you load on a computer without one: `torch.load(path, map_location="cpu")`.
### solved
You load a file and PyTorch says: "size mismatch for 0.weight". What happened?
```begin
import torch
from torch import nn

torch.save(nn.Sequential(nn.Linear(4, 8)).state_dict(), "small.pth")

# write a model with another size here, load the file, and read the error
```
### plan
1. **Read the name:** `0.weight` is the first layer.
2. **The weights in the file** come from a model with other sizes.
3. **The solution:** build the model with the same sizes as in the training. This is why we save the sizes too.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# save the weights of a network with 8 outputs
torch.save(nn.Sequential(nn.Linear(4, 8)).state_dict(), "small.pth")
# build a network with 16 outputs
model = nn.Sequential(nn.Linear(4, 16))
# try this, it can fail
try:
    # load the 8 into the 16
    model.load_state_dict(torch.load("small.pth"))
# the shapes do not match
except RuntimeError as e:
    # read the message: it gives the two shapes
    print(e)
```
```output
Error(s) in loading state_dict for Sequential: size mismatch for 0.weight: the file has torch.Size([8, 4]), the model has torch.Size([16, 4]); size mismatch for 0.bias: the file has torch.Size([8]), the model has torch.Size([16])
```
### practice
`build(sizes)` is given.

1. `save_model(path, model, sizes, mean, std)` saves everything in **one** file. `mean` and `std` are lists of floats.
2. `load_model(path)` returns `(model, mean, std)`. The model is ready to predict: same weights, in evaluation mode. It must work in a new program that knows only the file and `build`.
```starter
import torch
from torch import nn

def build(sizes):
    layers = []
    for n_in, n_out in zip(sizes, sizes[1:]):
        layers += [nn.Linear(n_in, n_out), nn.ReLU(), nn.Dropout(0.2)]
    return nn.Sequential(*layers[:-2])

def save_model(path, model, sizes, mean, std):
    pass

def load_model(path):
    pass


model = build([4, 8, 2])
save_model("checkpoint.pth", model, [4, 8, 2], [1.0, 2.0, 3.0, 4.0], [1.0, 1.0, 1.0, 1.0])
print(load_model("checkpoint.pth"))
```
```tests
import torch, os
if os.path.exists("t1.pth"): os.remove("t1.pth")
m = build([3, 12, 7, 2]); mean, std = [1., 2., 3.], [.5, .25, 2.]
save_model("t1.pth", m, [3, 12, 7, 2], mean, std)
assert os.path.exists("t1.pth"), "save_model did not create the file. Use torch.save(..., path)."
save_model("t2.pth", build([4, 5, 2]), [4, 5, 2], [0.] * 4, [1.] * 4)
r = load_model("t1.pth")
assert r is not None and len(r) == 3, "load_model should return three things: model, mean, std."
c, me, sd = r
assert c is not m, "Build a new model from the file."
assert [tuple(p.shape) for p in c.parameters()] == [tuple(p.shape) for p in m.parameters()], "The sizes are not the same. Save the sizes in the file and use them in build."
assert list(me) == mean and list(sd) == std, "The mean and the std are not the ones that I saved."
x = torch.randn(20, 3)
assert not c.training, "The loaded model should be in evaluation mode: model.eval()."
m.eval()
assert torch.equal(c(x), m(x)), "The loaded model does not give the same answers. Did you use load_state_dict?"
assert [tuple(p.shape) for p in load_model("t2.pth")[0].parameters()][0] == (5, 4), "load_model should use the sizes of the file that it receives."
```
### hints
- `torch.save({"sizes": sizes, "mean": mean, "std": std, "weights": model.state_dict()}, path)`.
- In `load_model`: load the dictionary, build the model with its sizes, then `load_state_dict`.
- `model.eval()` before the return.
### quiz
? What is in the `state_dict`?
+ the name and the values of each weight
- the code of the model
- the training data
@ Save and load
> So you must first build the same model, and then load the weights.
? What do you need, besides the weights, to predict later?
+ the sizes, the mean and the std
- the training loss
- the batch size
@ The weights are not enough
> Put everything in one checkpoint.
? Why must you be careful with a model file from another person?
+ it can run hidden code
- it is always too big
- it works only on a GPU
@ Be careful with files from other people
> `torch.load` uses pickle. Keep `weights_only=True`.
### summary
Save the `state_dict`: the name and the values of each weight. The code of the model is not in the file.
#### What to remember
- To load: build the same model first, then put the weights in it.
- Save also the sizes, the mean and the std.
- A model file of an unknown person can run code. Keep `weights_only=True`.

## Training on a GPU
### level
important
### overview
A **GPU** does thousands of small calculations at the same time. Matrix products are exactly this, so big networks train 10 to 100 times faster.

In PyTorch you change only a few lines: choose the **device**, then move the model and each batch to it.
### course
#### Choose the device
| Device | Machine |
|---|---|
| `"cuda"` | NVIDIA graphics card, or Google Colab |
| `"mps"` | Mac with an Apple chip |
| `"cpu"` | every computer |


**Example: is there a GPU?**
```python
import torch

print("cuda:", torch.cuda.is_available())
print("mps: ", torch.backends.mps.is_available())
```
```output
cuda: False
mps:  False
```
**Explanation:**
- `cuda` is for NVIDIA cards, and `mps` is for a Mac with an Apple chip.
- False means that PyTorch will use the normal processor.
A web page has no access to your GPU, so both are `False` here. Try these two lines on your computer.
#### Move the model and the data
```text
device = "cuda" if torch.cuda.is_available() else "cpu"
model = model.to(device)

for X, y in loader:
    X, y = X.to(device), y.to(device)
    ...
```
#### The famous error
```text
RuntimeError: Expected all tensors to be on the same device,
but found at least two devices, cuda:0 and cpu!
```
You moved the model but not the batch, or the opposite. Also: `x.to(device)` does **not** change x. It returns a new tensor, so write `x = x.to(device)`.
#### Go back to the CPU
NumPy and Matplotlib work only on the CPU: `scores.detach().cpu().numpy()`.
#### Is it always faster?
No. To send data to the GPU takes time. For your small multilayer perceptron, the CPU is often faster. For the images of the next project, a GPU makes a big difference.
#### No GPU?
Google Colab gives a free one, with a time limit: menu Runtime, then "Change runtime type". Save your models, because the machine is erased at the end.
#### Out of memory
The message `CUDA out of memory` means that the batch does not fit. Make the batch smaller: 64, then 32, then 16.
### solved
Find the three mistakes:
```text
model.to("cuda")
for X, y in loader:
    X.to("cuda")
    loss = loss_function(model(X), y)
    losses.append(loss)
```
```begin
import torch
from torch import nn

device = "cuda" if torch.cuda.is_available() else "cpu"
model = nn.Linear(4, 2)
loss_function = nn.CrossEntropyLoss()
loader = [(torch.randn(8, 4), torch.randint(0, 2, (8,)))]
losses = []

# write the repaired loop here
```
### plan
1. **`X.to("cuda")`** gives a new tensor and nobody keeps it. Write `X = X.to("cuda")`.
2. **y stays on the CPU.** Move it too.
3. **`losses.append(loss)`** keeps every graph in the memory of the GPU. Write `loss.item()`.
4. **Note:** for a model, `model.to(...)` changes the model itself, so this line is fine.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# use the GPU if there is one
device = "cuda" if torch.cuda.is_available() else "cpu"
# the model goes to the device
model = nn.Linear(4, 2).to(device)
# the losses go here
losses = []
# one batch, for the test
for X, y in [(torch.randn(8, 4), torch.randint(0, 2, (8,)))]:
    # repair 1: .to() returns a new tensor, so keep it. Repair 2: y must go too
    X, y = X.to(device), y.to(device)
    # the same as before
    loss = nn.CrossEntropyLoss()(model(X), y)
    # repair 3: .item() keeps only the number, not the full graph in memory
    losses.append(loss.item())
# check the result
print("device:", device, "| losses kept as", type(losses[0]).__name__)
```
```output
device: cpu | losses kept as float
```
### practice
1. `pick_device()` returns `"cuda"` if it is available, else `"mps"` if it is available, else `"cpu"`.
2. `move(batch, device)` moves a full batch. A batch can be a tensor, or a list, a tuple or a dict that contains batches. Return the same kind of object. Other values, such as a text, do not change.

The checks use false GPUs, so you can test your code without one.
```starter
import torch

def pick_device():
    pass

def move(batch, device):
    pass


print(pick_device())
print(move([torch.ones(2), {"name": "leaf", "x": torch.zeros(1)}], "cpu"))
```
```tests
import torch
c, m = torch.cuda.is_available, torch.backends.mps.is_available
def ask(a, b):
    torch.cuda.is_available = lambda: a; torch.backends.mps.is_available = lambda: b
    try: return pick_device()
    finally: torch.cuda.is_available, torch.backends.mps.is_available = c, m
assert ask(False, False) is not None, "pick_device returns nothing yet."
assert str(ask(False, False)) == "cpu", "With no GPU, the answer is cpu."
assert str(ask(True, False)) == "cuda", "With an NVIDIA card, the answer is cuda."
assert str(ask(False, True)) == "mps", "On a Mac with an Apple chip, the answer is mps."
assert str(ask(True, True)) == "cuda", "If both are available, choose cuda."
class Fake(torch.Tensor):
    def __init__(self, name, where="cpu"):
        self._set(torch.zeros(1)._a); self.name, self.where = name, where
    def to(self, device, **k): return Fake(self.name, str(device))
a, b = Fake("a"), Fake("b")
r = move(a, "cuda")
assert r is not None, "move returns nothing yet."
assert r.where == "cuda", "A tensor should be moved with .to(device). Return the result."
r = move([a, b], "cuda")
assert type(r) is list and [q.where for q in r] == ["cuda"] * 2, "For a list, move each element and return a list."
r = move((a, b), "cuda")
assert type(r) is tuple and [q.where for q in r] == ["cuda"] * 2, "For a tuple, return a tuple."
r = move({"x": a, "more": [b, {"y": a}], "name": "leaf", "n": 3}, "cuda")
assert type(r) is dict and set(r) == {"x", "more", "name", "n"}, "For a dict, return a dict with the same keys."
assert r["x"].where == "cuda" and r["more"][0].where == "cuda" and r["more"][1]["y"].where == "cuda", "A list can contain a dict, and a dict can contain a list. Call move again for each element."
assert r["name"] == "leaf" and r["n"] == 3, "A text or a number does not change."
assert a.where == "cpu", "Do not change the batch that you receive."
```
### hints
- `isinstance(batch, torch.Tensor)`, then `isinstance(batch, dict)`, then list, then tuple.
- The function calls itself: `[move(b, device) for b in batch]`.
- At the end: `return batch`, for everything else.
### real
**In this page:** no GPU at all. Everything runs on your processor.
**No GPU in your computer?** The networks of steps 3 and 4 also work on a processor. For bigger trainings, **Google Colab** and **Kaggle** lend you a GPU in a notebook, with a limit of time.

1. On a Mac with an Apple chip, the name of the device is `mps`. This line chooses the best one that you have:
```text
import torch

if torch.cuda.is_available(): device = "cuda"
elif torch.backends.mps.is_available(): device = "mps"
else: device = "cpu"
print(device)
```
2. Measure one epoch with `cpu`, then with your device. With a very small network, the processor is often faster: sending the data costs more than the calculation.
3. In Colab, save your model on your own disk. The computer of the notebook is erased after the session.
### quiz
? What must be on the GPU?
+ the model and each batch
- only the model
- only the data
@ Move the model and the data
> If one of them is missing, you get the error "same device".
? Why is `x.to(device)` alone on a line useless?
+ it returns a new tensor, and x does not change
- it works only for models
- it deletes x
@ The famous error
> Write `x = x.to(device)`.
? You see `CUDA out of memory`. What do you do first?
+ use a smaller batch
- use a bigger batch
- add a layer
@ Out of memory
> Try 64, then 32, then 16.
### summary
A GPU does thousands of small calculations at the same time. Choose the device, then move the model and each batch to it.
#### What to remember
- The model and the data must be on the **same device**.
- `x = x.to(device)`: you must keep the result.
- `CUDA out of memory`: make the batch smaller.
