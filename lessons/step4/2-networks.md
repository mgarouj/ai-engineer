# Leaffliction :: Convolutional networks

## Convolution and filters
### level
very important
### overview
A **convolution** moves a small table of weights over the image. At each place, it multiplies the weights with the pixels under it, and adds. The small table is called a **filter**, or a kernel.

It is a neuron that looks at a small zone, and uses the same weights everywhere.
### course
#### Why not a normal layer?
A photo of 224 × 224 with 3 colors has 150,528 numbers. One Linear layer with 100 neurons would need **15 million weights**. And a spot on the left would have other weights than the same spot on the right: the network must learn each position again.

A filter of 3 × 3 has 9 weights per channel, and it finds the spot everywhere.
#### One step by hand
Put the filter on a zone of the same size, multiply each pair, and add:

**Example 1: a filter by hand**
```python
import numpy as np

zone = np.array([[10, 10, 90],
                 [10, 10, 90],
                 [10, 10, 90]])
kernel = np.array([[-1, 0, 1],
                   [-1, 0, 1],
                   [-1, 0, 1]])
print("on a border:", (zone * kernel).sum())
print("on a flat zone:", (np.full((3, 3), 50) * kernel).sum())
```
```output
on a border: 240
on a flat zone: 0
```
**Explanation:**
- On the border, each row gives 10 × (-1) + 10 × 0 + 90 × 1 = 80. Three rows give 240.
- `np.full((3, 3), 50)` is a zone where everything is 50. Each row gives -50 + 50 = 0.
This filter calculates "right minus left". On a flat zone the result is 0. On a vertical border it is big. So it is a detector of vertical borders.
#### On a real photo
**Example 2: three filters on the leaf**
```python
import cv2
import matplotlib.pyplot as plt
import numpy as np

gray = cv2.imread("leaf.png", cv2.IMREAD_GRAYSCALE).astype(np.float32)
kernels = {
    "vertical borders": np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]], np.float32),
    "horizontal borders": np.array([[-1, -1, -1], [0, 0, 0], [1, 1, 1]], np.float32),
    "blur": np.full((3, 3), 1 / 9, np.float32),
}
figure, axes = plt.subplots(1, 3, figsize=(12, 3.2))
for ax, (name, kernel) in zip(axes, kernels.items()):
    result = cv2.filter2D(gray, -1, kernel)
    ax.imshow(np.abs(result), cmap="gray")
    ax.set_title(name)
    ax.axis("off")
plt.show()
```
```output
picture: convolution-and-filters-2.png | three filters on the leaf
```
**Explanation:**
- `filter2D` moves the filter over the full photo. `-1` means: keep the same type of numbers.
- `np.abs` removes the minus, because a border can go from light to dark or from dark to light.
- In the blur, each of the 9 pixels counts for 1/9: it is a mean.
#### In a network, nobody writes the filters
The numbers of the filters are **weights**. They start at random, and gradient descent finds them, exactly like the weights of a Linear layer. The first layers usually find borders and colors. The next layers find corners, circles, and parts of objects.
#### In PyTorch
**Example 3: a layer of filters**
```python
import torch
from torch import nn

layer = nn.Conv2d(in_channels=3, out_channels=8, kernel_size=3)
x = torch.rand(1, 3, 32, 32)
print(layer(x).shape)
print("weights:", layer.weight.shape, "bias:", layer.bias.shape)
```
```output
torch.Size([1, 8, 30, 30])
weights: torch.Size([8, 3, 3, 3]) bias: torch.Size([8])
```
**Explanation:**
- 3 channels go in, and 8 filters give 8 channels.
- The weights are (8, 3, 3, 3): 8 filters, each one with 3 channels of 3 × 3.
- There is one bias for each filter: 8.
The result has 8 channels, one for each filter. It has 30 × 30 pixels and not 32 × 32, because the filter cannot go out of the image. The next lesson explains this.
#### See it move
A filter works in the same way on a simple row of numbers. This one calculates "right minus left", with only 2 weights:

**Example 4: a filter on a row of numbers**
```python
import numpy as np

row = np.array([0, 0, 5, 5, 0])
kernel = np.array([-1, 1])
for i in range(len(row) - 1):
    zone = row[i:i + 2]
    print("place", i, zone, "->", (zone * kernel).sum())
```
```output
place 0 [0 0] -> 0
place 1 [0 5] -> 5
place 2 [5 5] -> 0
place 3 [5 0] -> -5
```
**Explanation:**
- `row[i:i + 2]` takes two neighbours.
- At place 1, we have 0 and 5: 0 × (-1) + 5 × 1 = 5. The light goes up.
- At place 3, we have 5 and 0: -5. The light goes down.
The result is 0 where nothing changes, 5 where the light starts, and −5 where it stops. The same two weights worked at every place.
#### When do you use it?
| Data | Convolution? | Why |
|---|---|---|
| photos, medical images, video | yes | near pixels belong together, and the object can be anywhere |
| sound | yes | the same sound can come at each moment |
| a table with age, price, km | no | the order of the columns means nothing, so "near" has no sense |
| text | rarely today | attention does it better (step 5) |

The rule: use it when **neighbours matter**, and when the same pattern can appear in different places.
### solved
Calculate by hand the convolution of this image with this filter. Then check with code.
```text
image:   1 2 0        filter:   1 0
         0 1 3                  0 1
         2 1 1
```
```begin
import torch
import torch.nn.functional as F

image = torch.tensor([[1., 2, 0], [0, 1, 3], [2, 1, 1]])
kernel = torch.tensor([[1., 0], [0, 1]])

# write your code here
```
### plan
1. **How many places?** The filter has 2 × 2 and the image 3 × 3: it can take 2 positions in each direction. The result is 2 × 2.
2. **Top left:** the zone is 1 2 / 0 1. The filter keeps the first and the last: 1 + 1 = 2.
3. **Top right:** the zone is 2 0 / 1 3, so 2 + 3 = 5.
4. **Bottom left:** 0 1 / 2 1, so 0 + 1 = 1. **Bottom right:** 1 3 / 1 1, so 1 + 1 = 2.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
import torch.nn.functional as F

# the image
image = torch.tensor([[1., 2, 0], [0, 1, 3], [2, 1, 1]])
# the filter
kernel = torch.tensor([[1., 0], [0, 1]])
# conv2d wants (batch, channels, height, width), so add two axes of size 1
# put the filter on each place, multiply and add
print(F.conv2d(image.reshape(1, 1, 3, 3), kernel.reshape(1, 1, 2, 2)).reshape(2, 2))
```
```output
tensor([[2., 5.],
        [1., 2.]])
```
### practice
1. `convolve(image, kernel)`: the convolution of a 2D array with a 2D filter, without border and with a step of 1. The filter can have any size, and it is not always a square. Do not use a library function for the convolution.
2. `border_strength(image)`: for each place, use the two 3 × 3 filters of the course (vertical and horizontal borders), and return `sqrt(v² + h²)`.
```starter
import numpy as np

def convolve(image, kernel):
    pass

def border_strength(image):
    pass


image = np.array([[1, 2, 0], [0, 1, 3], [2, 1, 1]])
kernel = np.array([[1, 0], [0, 1]])
print(convolve(image, kernel))
```
```tests
import numpy as np, re
assert not re.search(r"filter2D|conv2d|Conv2d|convolve2d|scipy", code), "Write the convolution yourself, without a library function."
r = convolve(np.array([[1, 2, 0], [0, 1, 3], [2, 1, 1]]), np.array([[1, 0], [0, 1]]))
assert r is not None, "convolve returns nothing yet."
r = np.asarray(r)
assert r.shape == (2, 2), f"A 2 x 2 filter has 2 x 2 places on a 3 x 3 image, but your result has the shape {r.shape}."
assert np.allclose(r, [[2, 5], [1, 2]]), f"The result should be [[2, 5], [1, 2]], but you have {r.tolist()}."
g = np.random.default_rng(0); a, k = g.random((7, 9)), g.random((3, 2))
want = np.array([[sum(a[i + m, j + n] * k[m, n] for m in range(3) for n in range(2)) for j in range(8)] for i in range(5)])
r = np.asarray(convolve(a, k))
assert r.shape == (5, 8), f"For an image (7, 9) and a filter (3, 2), the shape should be (5, 8), but it is {r.shape}. Height and width can be different."
assert np.allclose(r, want), "The shape is right, but the values are wrong. Do not turn the filter around, and do not round to int."
s = np.zeros((6, 8)); s[:, 4:] = 10
b = border_strength(s)
assert b is not None, "border_strength returns nothing yet."
assert np.shape(b) == (4, 6), f"With 3 x 3 filters, the result should be (4, 6), but it is {np.shape(b)}."
assert np.allclose(b[:, 2:4], 30) and np.allclose(b[:, [0, 1, 4, 5]], 0), "On a vertical border from 0 to 10, the strength should be 30, and 0 on the flat zones."
assert np.allclose(border_strength(s.T), np.asarray(b).T), "border_strength should find horizontal borders in the same way."
v = np.asarray(convolve(a, np.array([[-1, 0, 1]] * 3))); h = np.asarray(convolve(a, np.array([[-1, -1, -1], [0, 0, 0], [1, 1, 1]])))
assert np.allclose(border_strength(a), np.sqrt(v ** 2 + h ** 2)), "Use sqrt(v² + h²)."
```
### hints
- The result has `H - h + 1` rows and `W - w + 1` columns.
- Two loops, for the row i and the column j: `(image[i:i + h, j:j + w] * kernel).sum()`.
- Start with `np.zeros((rows, columns))`: its type is float, so nothing is rounded.
### quiz
? What is the advantage of a filter over a normal layer?
+ few weights, and it finds the spot everywhere
- it sees the full photo at once
- it has no weights
@ Why not a normal layer?
> The same small table is used at each place.
? How do you compute one step of a convolution?
+ multiply each pair, then add everything
- take the biggest pixel
- take the mean of the zone
@ One step by hand
> The result is one number for this place.
? Who chooses the numbers in the filters?
+ gradient descent, from random numbers
- you, before the training
- OpenCV
@ In a network, nobody writes the filters
> The first layers usually find borders and colors.
### summary
A small table of weights, the filter, moves over the image. At each place, it says how well the zone matches.
#### What to remember
- One step: multiply the weights with the pixels under them, and add everything.
- The same weights are used everywhere, so there are few of them, and they find a spot at any place.
- You do not choose the numbers of the filters. Gradient descent finds them.

## Stride and padding
### level
good to know
### overview
Two settings decide the size of the result:

- **padding**: how many zeros you add around the image before the convolution
- **stride**: how many pixels the filter moves at each step
### course
#### The problem without padding
A 3 × 3 filter has no place on the last column: it would go out. So each layer removes 2 rows and 2 columns. After 10 layers, 20 are gone. The pixels near the border are also used less than the others.

With `padding=1`, you add one line of zeros on each side. For a 3 × 3 filter, the size stays the same.

**Example: three ways to move the filter**
```python
import torch
from torch import nn

x = torch.rand(1, 3, 32, 32)
for padding, stride in [(0, 1), (1, 1), (1, 2)]:
    layer = nn.Conv2d(3, 8, kernel_size=3, stride=stride, padding=padding)
    print(f"padding {padding}, stride {stride}:", tuple(layer(x).shape))
```
```output
padding 0, stride 1: (1, 8, 30, 30)
padding 1, stride 1: (1, 8, 32, 32)
padding 1, stride 2: (1, 8, 16, 16)
```
**Explanation:**
- No padding: the filter cannot go out, so 32 becomes 30.
- `padding=1` adds a line of zeros around the image, so the size stays 32.
- `stride=2` moves by 2 pixels, so the size is cut in half: 16.
#### Stride: go faster
With `stride=2`, the filter jumps 2 pixels. The result is 2 times smaller in each direction, so the next layers have 4 times less work.
#### The formula
For one direction:
`output = (n + 2 × padding − kernel) // stride + 1`

`//` cuts the decimals. When the last step does not fit, it is lost.

| n | kernel | padding | stride | output |
|---|---|---|---|---|
| 32 | 3 | 0 | 1 | 30 |
| 32 | 3 | 1 | 1 | 32 |
| 32 | 3 | 1 | 2 | 16 |
| 224 | 7 | 3 | 2 | 112 |

The last line is the first layer of ResNet.
#### To keep the size
With a stride of 1 and an odd filter, use `padding = kernel // 2`: 1 for a 3 × 3 filter, 2 for 5 × 5. This is one reason why the filters almost always have an odd size.
### solved
An image of 64 × 64 goes through three layers: a 5 × 5 filter with padding 2 and stride 1, then 3 × 3 with padding 1 and stride 2, then 3 × 3 without padding and stride 1. What is the size at the end?
```begin
import torch
from torch import nn

x = torch.rand(1, 1, 64, 64)

# write your code here
```
### plan
1. **Layer 1:** (64 + 4 − 5) // 1 + 1 = 64. The size stays.
2. **Layer 2:** (64 + 2 − 3) // 2 + 1 = 63 // 2 + 1 = 31 + 1 = 32.
3. **Layer 3:** (32 + 0 − 3) // 1 + 1 = 30.
4. **Check with PyTorch.** A wrong size is the most common error when you build a network.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# 1 photo, 1 channel, 64 × 64
x = torch.rand(1, 1, 64, 64)
# the three layers
for layer in [nn.Conv2d(1, 1, 5, padding=2), nn.Conv2d(1, 1, 3, padding=1, stride=2), nn.Conv2d(1, 1, 3)]:
    # go through the layer
    x = layer(x)
    # look at the size: 64, then 32, then 30
    print(tuple(x.shape))
```
```output
(1, 1, 64, 64)
(1, 1, 32, 32)
(1, 1, 30, 30)
```
### practice
1. `output_size(n, kernel, stride=1, padding=0)` returns the size for one direction. If the filter is bigger than the image with its border, raise a `ValueError`.
2. `same_padding(kernel)` returns the padding that keeps the size, for an odd filter and a stride of 1.
3. `convolve(image, kernel, stride=1, padding=0)`: the convolution of the last lesson, now with a stride and a border of zeros. No library function for the convolution.
```starter
import numpy as np

def output_size(n, kernel, stride=1, padding=0):
    pass

def same_padding(kernel):
    pass

def convolve(image, kernel, stride=1, padding=0):
    pass


print(output_size(32, 3), output_size(32, 3, stride=2, padding=1))
print(convolve(np.ones((4, 4)), np.ones((3, 3)), padding=1))
```
```tests
import numpy as np, re, torch, torch.nn.functional as F
r = output_size(32, 3)
assert r is not None, "output_size returns nothing yet."
assert isinstance(r, (int, np.integer)), "output_size should return an int. Use // and not /."
for a, w in (((32, 3), 30), ((32, 3, 1, 1), 32), ((32, 3, 2, 1), 16), ((224, 7, 2, 3), 112), ((7, 3, 3, 0), 2), ((3, 3), 1)):
    assert output_size(*a) == w, f"output_size{a} should be {w}, but it is {output_size(*a)}."
try: output_size(2, 5)
except ValueError: pass
else: raise AssertionError("A 5 x 5 filter does not fit on 2 pixels: raise a ValueError.")
assert output_size(3, 5, 1, 1) == 1, "With the padding, a filter of 5 fits on 3 + 2 pixels."
assert [same_padding(k) for k in (1, 3, 5, 7)] == [0, 1, 2, 3], "same_padding should give 0, 1, 2, 3 for the filters 1, 3, 5, 7."
assert not re.search(r"filter2D|conv2d|Conv2d|scipy", code), "Write the convolution yourself, without a library function."
g = np.random.default_rng(1); a, k = g.random((8, 11)), g.random((3, 3)); keep = a.copy()
for s, p in ((1, 0), (1, 1), (2, 0), (2, 1), (3, 2)):
    want = F.conv2d(torch.tensor(a)[None, None], torch.tensor(k)[None, None], stride=s, padding=p)[0, 0].numpy()
    r = convolve(a, k, s, p)
    assert r is not None, "convolve returns nothing yet."
    assert np.shape(r) == want.shape, f"With stride {s} and padding {p}, the shape should be {want.shape}, but it is {np.shape(r)}."
    assert np.allclose(r, want), f"With stride {s} and padding {p}, the values are wrong."
assert (a == keep).all(), "You changed the image that you received."
```
### hints
- The formula is `(n + 2 * padding - kernel) // stride + 1`.
- `np.pad(image, padding)` adds zeros around a 2D array.
- In the loops, the zone starts at `i * stride` and `j * stride`.
### quiz
? The image is 32 wide, the kernel is 3, the padding is 1 and the stride is 1. How wide is the output?
+ 32
- 30
- 16
@ The formula
> (32 + 2 − 3) // 1 + 1 = 32.
? What does a stride of 2 do?
+ the result is 2 times smaller in each direction
- the result has 2 times more channels
- the filter becomes 2 times bigger
@ Stride: go faster
> The filter jumps 2 pixels at each step.
? Why do we add zeros around the image?
+ so that the size stays, and the border is used too
- to make the image darker
- to have more channels
@ The problem without padding
> Without padding, each 3 × 3 filter removes 2 rows and 2 columns.
### summary
Padding adds zeros around the image. Stride is how far the filter moves at each step. Together they decide the size of the result.
#### What to remember
- Output = `(size + 2 × padding − kernel) // stride + 1`.
- Kernel 3 with padding 1 and stride 1 keeps the size.
- Stride 2 makes the image 2 times smaller in each direction.

## Feature maps
### level
important
### overview
One filter finds one thing. A layer has **many filters**, and each one gives its own image: a **feature map**. It is light at the places where the filter found something.

The feature maps of one layer are the channels of the next layer.
### course
#### A filter looks at all the channels
The input has 3 channels (red, green, blue), so one filter is not 3 × 3 but **3 × 3 × 3**. It adds the results of the three channels, then the bias. One filter gives one map.

**Example 1: one map for each filter**
```python
import torch
from torch import nn

layer = nn.Conv2d(3, 16, kernel_size=3, padding=1)
print("weights:", tuple(layer.weight.shape), "= (filters, input channels, height, width)")
print("maps:   ", tuple(layer(torch.rand(1, 3, 32, 32)).shape))
```
```output
weights: (16, 3, 3, 3) = (filters, input channels, height, width)
maps:    (1, 16, 32, 32)
```
**Explanation:**
- We ask for 16 filters, so 16 maps come out.
- Each filter has 3 × 3 numbers for each of the 3 colors.
- The size stays 32 × 32, because we use `padding=1`.
#### Count the parameters
`parameters = filters × (input channels × kernel × kernel + 1)`

The + 1 is the bias. For the layer above: 16 × (3 × 9 + 1) = 448. This number does **not** depend on the size of the photo.
#### Look at the maps of a trained network
`pretrained` is a small file of this page. It contains a network that already learned to recognize simple drawings.

**Example 2: what 8 filters see**
```python
import matplotlib.pyplot as plt
import torch
from leaf_tools import load_folder
from pretrained import small_net

X, y, names = load_folder("leaves", 32)
model = small_net().eval()
photo = X[y == 0][3]
with torch.no_grad():
    maps = model.features[:3](photo.unsqueeze(0))[0]
figure, axes = plt.subplots(1, 9, figsize=(14, 2))
axes[0].imshow(photo.permute(1, 2, 0))
axes[0].set_title("photo")
for i in range(8):
    axes[i + 1].imshow(maps[i], cmap="gray")
    axes[i + 1].set_title(f"map {i}")
for ax in axes:
    ax.axis("off")
plt.show()
```
```output
picture: feature-maps-2.png | what 8 filters see
```
**Explanation:**
- `X[y == 0][3]` is one photo of class 0.
- `model.features[:3]` runs only the first three layers of the network.
- `unsqueeze(0)` adds an axis for the batch: the model wants a group of photos, even for one. `[0]` takes it away again.
- Each small picture is one map: white means that the filter found its form there.
Some maps show the borders, others show one color. Some are almost empty for this photo.
#### Deeper means bigger zones
A pixel in the first maps comes from 3 × 3 pixels of the photo. A pixel in the second layer looks at 3 × 3 pixels of the first maps, so at **5 × 5** pixels of the photo. This zone is the **receptive field**. It grows with each layer, and even faster after a layer that makes the maps smaller.

This is why the first layers find borders, and the last layers can find a full spot.
### solved
A network has `Conv2d(3, 16, 3)`, then `Conv2d(16, 32, 3)`, then `Conv2d(32, 64, 3)`. How many parameters does it have? Which layer has the most?
```begin
from torch import nn

# write your code here
```
### plan
1. **Layer 1:** 16 × (3 × 9 + 1) = 448.
2. **Layer 2:** 32 × (16 × 9 + 1) = 4640.
3. **Layer 3:** 64 × (32 × 9 + 1) = 18,496.
4. **Total:** 23,584. The last one has the most, because it has many channels on both sides.
### solution
```python
# the tools that we need
from torch import nn

# the three layers
model = nn.Sequential(nn.Conv2d(3, 16, 3), nn.Conv2d(16, 32, 3), nn.Conv2d(32, 64, 3))
# take each layer
for layer in model:
    # inputs × outputs × 3 × 3, plus one bias for each output
    print(sum(p.numel() for p in layer.parameters()))
# the sum of all of them
print("total:", sum(p.numel() for p in model.parameters()))
```
```output
448
4640
18496
total: 23584
```
### practice
1. `conv_layer(x, W, b)`: a full convolution layer with NumPy, for one image. x has the shape (C, H, W), the weights (F, C, k, k) and the biases (F,). It returns (F, H − k + 1, W − k + 1). No padding, stride 1.
2. `count_parameters(inputs, filters, kernel)`: with the bias.
3. `receptive_field(layers)`: how many pixels of the photo, in one direction, does one pixel see after this number of 3 × 3 layers with a stride of 1?
```starter
import numpy as np

def conv_layer(x, W, b):
    pass

def count_parameters(inputs, filters, kernel):
    pass

def receptive_field(layers):
    pass


rng = np.random.default_rng(0)
print(conv_layer(rng.random((3, 6, 6)), rng.random((4, 3, 3, 3)), np.zeros(4)))
print(count_parameters(3, 16, 3), receptive_field(2))
```
```tests
import numpy as np, re, torch, torch.nn.functional as F
assert not re.search(r"filter2D|conv2d|Conv2d|scipy", code), "Write the convolution yourself, without a library function."
g = np.random.default_rng(2); x, W, b = g.normal(size=(3, 7, 9)), g.normal(size=(5, 3, 3, 3)), g.normal(size=5)
r = conv_layer(x, W, b)
assert r is not None, "conv_layer returns nothing yet."
assert np.shape(r) == (5, 5, 7), f"5 filters on an image of 7 x 9 give the shape (5, 5, 7), but you have {np.shape(r)}."
want = F.conv2d(torch.tensor(x)[None], torch.tensor(W), torch.tensor(b))[0].numpy()
nobias = want - b[:, None, None]
assert not np.allclose(r, nobias), "You forgot the bias."
assert np.allclose(r, want), "The values are wrong. For each filter: add the results of ALL the input channels, then add its bias."
assert np.allclose(conv_layer(x[:1], W[:2, :1, :2, :2], b[:2]), F.conv2d(torch.tensor(x[:1])[None], torch.tensor(W[:2, :1, :2, :2]), torch.tensor(b[:2]))[0].numpy()), "conv_layer should also work with other sizes: 1 channel, 2 filters of 2 x 2."
assert count_parameters(3, 16, 3) == 448, f"count_parameters(3, 16, 3) should be 448, but it is {count_parameters(3, 16, 3)}."
assert count_parameters(32, 64, 5) == 64 * (32 * 25 + 1), "count_parameters is wrong for other sizes."
assert [receptive_field(n) for n in (1, 2, 3, 10)] == [3, 5, 7, 21], f"After 1, 2, 3 and 10 layers, one pixel sees 3, 5, 7 and 21 pixels. You have {[receptive_field(n) for n in (1, 2, 3, 10)]}."
```
### hints
- Three loops: the filter f, the row i, the column j.
- `(x[:, i:i + k, j:j + k] * W[f]).sum() + b[f]`: the sum adds the channels too.
- Each new layer adds 2 pixels to the receptive field.
### quiz
? A layer has 16 filters. How many feature maps does it give?
+ 16
- 3
- 48
@ A filter looks at all the channels
> One filter gives one map, also when the input has 3 channels.
? The photo becomes 2 times bigger. What happens to the number of weights of a convolution?
+ nothing
- it is 4 times bigger
- it is 2 times bigger
@ Count the parameters
> It depends on the filters and the channels, and not on the photo.
? Why can the last layers find a full spot?
+ each of their pixels looks at a big zone of the photo
- they have the biggest filters
- they see the original photo
@ Deeper means bigger zones
> This zone is the receptive field. It grows with each layer.
### summary
Each filter gives one image, the feature map. It shows where the filter found its pattern.
#### What to remember
- Number of filters = number of maps = channels of the next layer.
- The number of weights does not depend on the size of the photo.
- Deep layers see a bigger zone of the photo (the receptive field), so they find bigger things.

## Pooling
### level
important
### overview
**Pooling** makes the maps smaller. Max pooling cuts the map into small squares of 2 × 2 and keeps only the biggest number of each one.

The question changes from "exactly where is the border?" to "is there a border in this zone?".
### course
#### Max pooling
**Example 1: make a map smaller**
```python
import torch
from torch import nn

x = torch.tensor([[1., 3, 2, 0], [4, 2, 1, 1], [0, 0, 5, 6], [1, 2, 7, 8]]).reshape(1, 1, 4, 4)
print(nn.MaxPool2d(2)(x))
print(nn.AvgPool2d(2)(x))
```
```output
tensor([[[[4., 2.],
          [2., 8.]]]])
tensor([[[[2.5000, 1.0000],
          [0.7500, 6.5000]]]])
```
**Explanation:**
- The 4 × 4 map is cut in four squares of 2 × 2.
- The first square is 1, 3, 4, 2. Its maximum is 4, and its mean is 2.5.
- So 16 numbers become 4.
- **Max:** the strongest signal of the zone. Used between the layers.
- **Average:** the mean of the zone.
#### Why do we use it?
1. **Less work:** 4 times fewer numbers after each pooling.
2. **Bigger zones:** the next 3 × 3 filter sees 2 times more of the photo.
3. **Small moves do not matter:** if the spot moves by one pixel, the result is often the same.

Pooling has **no weights**. It has nothing to learn. The number of channels does not change.
#### Global average pooling
At the end of the network, you can take the mean of each **whole** map. From (N, 32, 4, 4) you get (N, 32): one number per map.

**Example 2: from maps to one row**
```python
import torch
from torch import nn

x = torch.rand(8, 32, 4, 4)
print("flatten:       ", tuple(nn.Flatten()(x).shape))
print("global average:", tuple(x.mean(dim=(2, 3)).shape))
print("with a layer:  ", tuple(nn.AdaptiveAvgPool2d(1)(x).shape))
```
```output
flatten:        (8, 512)
global average: (8, 32)
with a layer:   (8, 32, 1, 1)
```
**Explanation:**
- `Flatten` puts all the numbers of a photo in one row: 32 × 4 × 4 = 512.
- `mean(dim=(2, 3))` takes the mean of each map, so 32 numbers are left.
- `AdaptiveAvgPool2d(1)` does the same, but it keeps two axes of size 1.
The advantage: the last Linear layer is small, and the network accepts photos of any size. With a flatten, the size of the photo is fixed.
#### The gradient
In the backward pass, only the pixel that was the maximum receives the gradient. The three others get 0, because changing them a little changes nothing.
### solved
A map of 32 × 32 goes through a max pooling of 2, three times. What is the size? How many numbers stay from the start?
```begin
import torch
from torch import nn

x = torch.rand(1, 1, 32, 32)

# write your code here
```
### plan
1. **Each pooling divides** the height and the width by 2: 32 → 16 → 8 → 4.
2. **Count:** from 1024 numbers to 16. This is 64 times fewer.
3. **What if the size is odd?** 5 // 2 = 2: the last row and the last column are lost.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# 1 photo, 1 channel, 32 × 32
x = torch.rand(1, 1, 32, 32)
# three times
for _ in range(3):
    # keep the biggest of each 2 × 2 square
    x = nn.MaxPool2d(2)(x)
    # the size, and how many numbers stay
    print(tuple(x.shape), x.numel(), "numbers")
# with an odd size, the last row and column are lost
print("odd size:", tuple(nn.MaxPool2d(2)(torch.rand(1, 1, 5, 5)).shape))
```
```output
(1, 1, 16, 16) 256 numbers
(1, 1, 8, 8) 64 numbers
(1, 1, 4, 4) 16 numbers
odd size: (1, 1, 2, 2)
```
### practice
With NumPy only. x has the shape (channels, height, width).

1. `max_pool(x, size=2)`: squares of size × size, without overlap. If the last rows or columns do not fill a square, drop them.
2. `global_average(x)`: one number per channel, with the shape (channels,).
3. `max_pool_backward(x, gradient)` for a size of 2, with an even height and width. `gradient` has the shape of the result of the pooling. Return an array with the shape of x: the gradient at the place of each maximum, 0 everywhere else.
```starter
import numpy as np

def max_pool(x, size=2):
    pass

def global_average(x):
    pass

def max_pool_backward(x, gradient):
    pass


x = np.array([[[1, 3, 2, 0], [4, 2, 1, 1], [0, 0, 5, 6], [1, 2, 7, 8]]])
print(max_pool(x))
print(global_average(x))
print(max_pool_backward(x, np.array([[[10, 20], [30, 40]]])))
```
```tests
import numpy as np
x = np.array([[[1, 3, 2, 0], [4, 2, 1, 1], [0, 0, 5, 6], [1, 2, 7, 8.]]]); keep = x.copy()
r = max_pool(x)
assert r is not None, "max_pool returns nothing yet."
assert np.shape(r) == (1, 2, 2), f"The shape should be (1, 2, 2), but it is {np.shape(r)}. The channels stay."
assert np.allclose(r, [[[4, 2], [2, 8]]]), f"The result should be [[4, 2], [2, 8]], but it is {np.asarray(r).tolist()}."
g = np.random.default_rng(3); a = g.normal(size=(3, 7, 11))
for s in (2, 3):
    h, w = 7 // s, 11 // s
    want = np.array([[[a[c, i * s:i * s + s, j * s:j * s + s].max() for j in range(w)] for i in range(h)] for c in range(3)])
    r = np.asarray(max_pool(a, s))
    assert r.shape == want.shape, f"For the shape (3, 7, 11) and the size {s}, the result should be {want.shape}, but it is {r.shape}. Drop what does not fill a square."
    assert np.allclose(r, want), f"max_pool is wrong with the size {s}."
m = global_average(a)
assert m is not None, "global_average returns nothing yet."
assert np.shape(m) == (3,), f"global_average should return one number per channel: (3,). You have {np.shape(m)}."
assert np.allclose(m, a.mean((1, 2))), "global_average is wrong."
b = max_pool_backward(x, np.array([[[10., 20], [30, 40]]]))
assert b is not None, "max_pool_backward returns nothing yet."
assert np.shape(b) == x.shape, f"The gradient should have the shape of x, {x.shape}, but it has {np.shape(b)}."
assert np.allclose(b, [[[0, 0, 20, 0], [10, 0, 0, 0], [0, 0, 0, 0], [0, 30, 0, 40]]]), f"The gradient is not at the places of the maxima. You have {np.asarray(b).tolist()}."
a = g.normal(size=(2, 4, 6)); G = g.normal(size=(2, 2, 3)); b = np.asarray(max_pool_backward(a, G))
assert (np.count_nonzero(b) == 12) and np.allclose(b.sum(), G.sum()), "Each square should have exactly one number that is not 0."
assert (x == keep).all(), "You changed x."
```
### hints
- With `h, w = height // size, width // size`, cut x: `x[:, :h * size, :w * size]`.
- `.reshape(c, h, size, w, size).max(axis=(2, 4))` does the pooling without a loop. Loops are fine too.
- For the backward: in each square, `np.argmax(square)` gives the place in a flat list. `divmod(place, 2)` gives the row and the column.
### quiz
? What does max pooling keep in each square of 2 × 2?
+ the biggest number
- the mean
- the first number
@ Max pooling
> It is the strongest signal of the zone.
? How many weights has a pooling layer?
+ none
- 4
- one per channel
@ Why do we use it?
> It has nothing to learn.
? What does global average pooling give?
+ one number per map
- one number per pixel
- one map per photo
@ Global average pooling
> Then the network accepts photos of any size.
### summary
Pooling makes the maps smaller. Max pooling keeps only the biggest number of each small square.
#### What to remember
- A 2 × 2 pooling divides the height and the width by 2.
- It has no weights.
- Global average pooling gives one number for each map, so the photo can have any size.

## CNN architecture
### level
important
### overview
A **CNN** (convolutional neural network) is a chain of blocks. Each block finds features, then makes the maps smaller. At the end, one or two Linear layers choose the class.

The photo becomes smaller and smaller, and the number of channels grows.
### course
#### The typical block
`Conv2d → BatchNorm2d → ReLU → MaxPool2d`

The next lesson explains the batch norm. The other three you know already.

**Example 1: follow the size through the network**
```python
import torch
from torch import nn

def block(inputs, outputs):
    return nn.Sequential(
        nn.Conv2d(inputs, outputs, 3, padding=1),
        nn.BatchNorm2d(outputs),
        nn.ReLU(),
        nn.MaxPool2d(2),
    )

model = nn.Sequential(
    block(3, 8),
    block(8, 16),
    block(16, 32),
    nn.Flatten(),
    nn.Linear(32 * 4 * 4, 4),
)
x = torch.rand(2, 3, 32, 32)
for layer in model:
    x = layer(x)
    print(f"{type(layer).__name__:11} {tuple(x.shape)}")
print("parameters:", sum(p.numel() for p in model.parameters()))
```
```output
Sequential  (2, 8, 16, 16)
Sequential  (2, 16, 8, 8)
Sequential  (2, 32, 4, 4)
Flatten     (2, 512)
Linear      (2, 4)
parameters: 8196
```
**Explanation:**
- Each block finds features, then `MaxPool2d(2)` cuts the size in half: 32, 16, 8, 4.
- The number of channels grows: 3, 8, 16, 32.
- At the end, 512 numbers go in the last layer, and 4 scores come out: one for each class.
#### Read the shapes
- Each block divides the height and the width by 2: 32 → 16 → 8 → 4.
- The channels go 3 → 8 → 16 → 32. We lose the exact position, but we know more about **what** is there.
- `32 * 4 * 4` = channels × height × width at the end. If you change the size of the photos, you must change this number.

If the number is wrong, PyTorch says `mat1 and mat2 shapes cannot be multiplied (2x512 and 128x4)`. The first pair shows the right number: 512.
#### No softmax at the end
The model returns 4 raw scores. `CrossEntropyLoss` does the softmax itself, like in the last step.
#### Does it work on the leaves?
**Example 2: train it on the leaves**
```python
import torch
from torch import nn
from leaf_tools import accuracy, load_folder, split, train

def block(a, b):
    return nn.Sequential(nn.Conv2d(a, b, 3, padding=1), nn.BatchNorm2d(b), nn.ReLU(), nn.MaxPool2d(2))

torch.manual_seed(1)
X, y, names = load_folder("leaves", 32)
training, validation = split(y)
model = nn.Sequential(block(3, 8), block(8, 16), block(16, 32), nn.Flatten(), nn.Linear(512, 4))
losses = train(model, X[training], y[training], epochs=15)
print("first and last loss:", round(losses[0], 3), round(losses[-1], 3))
print("training accuracy:  ", round(accuracy(model, X[training], y[training]), 2))
print("validation accuracy:", round(accuracy(model, X[validation], y[validation]), 2))
```
```output
first and last loss: 1.708 0.305
training accuracy:   0.9
validation accuracy: 0.86
```
**Explanation:**
- `losses[0]` is the first loss and `losses[-1]` is the last one. It goes from 1.708 to 0.305: the network learns.
- It is right for 90% of the training photos, and for 86% of the new ones.
`leaf_tools` contains the training loop of step 3, to keep the example short. You will write it yourself in the project. The validation part has only 28 photos here, so one photo changes the score by 3.6%.
#### Famous architectures
| Name | Year | The idea |
|---|---|---|
| LeNet | 1998 | first CNN in real use, for written digits |
| AlexNet | 2012 | bigger, on a GPU, with ReLU and dropout |
| VGG | 2014 | only 3 × 3 filters, many layers |
| ResNet | 2015 | residual connections, more than 100 layers |
| EfficientNet | 2019 | a good balance between depth, width and size |
### solved
You have photos of 128 × 128. You want 5 blocks that divide the size by 2, and the channels 16, 32, 64, 128, 128. How many inputs does the last Linear layer have, with a flatten? And with a global average?
```begin
size, channels = 128, [16, 32, 64, 128, 128]

# write your code here
```
### plan
1. **The size:** 128 → 64 → 32 → 16 → 8 → 4.
2. **Flatten:** 128 channels × 4 × 4 = 2048 inputs.
3. **Global average:** one number per channel, so 128 inputs.
4. **For 8 classes:** 2048 × 8 + 8 = 16,392 parameters, or 128 × 8 + 8 = 1032.
### solution
```python
# the start size, and the maps of each block
size, channels = 128, [16, 32, 64, 128, 128]
# take each block
for c in channels:
    # each block divides the size by 2
    size //= 2
    # look at the size
    print(f"{c} maps of {size} x {size}")
# flatten keeps all the places, the average keeps one number for each map
print("flatten:", channels[-1] * size * size, " global average:", channels[-1])
```
```output
16 maps of 64 x 64
32 maps of 32 x 32
64 maps of 16 x 16
128 maps of 8 x 8
128 maps of 4 x 4
flatten: 2048  global average: 128
```
### practice
Write the class `LeafNet(nn.Module)`:

- `LeafNet(classes)`, and an input of the shape (N, 3, H, W)
- at least **3** convolution layers, with ReLU and with something that makes the maps smaller
- the output has the shape (N, classes): raw scores, no softmax
- it must work with photos of 32 × 32 **and** of 48 × 64, without any change
- fewer than 30,000 parameters

Write also `parameters(model)`, which returns the number of parameters.
```starter
import torch
from torch import nn

class LeafNet(nn.Module):
    def __init__(self, classes):
        super().__init__()

    def forward(self, x):
        pass

def parameters(model):
    pass


model = LeafNet(4)
print(model(torch.rand(2, 3, 32, 32)))
print(parameters(model))
```
```tests
import torch
from torch import nn
torch.manual_seed(0)
m = LeafNet(4)
o = m(torch.rand(2, 3, 32, 32))
assert o is not None, "forward returns nothing yet."
assert o.shape == (2, 4), f"For 2 photos and 4 classes, the output should be (2, 4), but it is {tuple(o.shape)}."
assert LeafNet(8)(torch.rand(2, 3, 32, 32)).shape == (2, 8), "Use the number of classes that you receive."
try: s = m(torch.rand(2, 3, 48, 64)).shape
except RuntimeError as e: raise AssertionError(f"The network does not work with 48 x 64 photos: {e}. Use a global average before the last layer, not a flatten.") from None
assert s == (2, 4), "With 48 x 64 photos, the output should also be (2, 4)."
convs = [l for l in m.modules() if isinstance(l, nn.Conv2d)]
assert len(convs) >= 3, f"Use at least 3 Conv2d layers. I found {len(convs)}."
assert convs[0].in_channels == 3, "The first layer receives 3 channels."
n = sum(p.numel() for p in m.parameters())
assert parameters(m) == n, f"parameters(model) should be {n}, but it is {parameters(m)}."
assert n < 30000, f"The network has {n} parameters. The limit is 30,000: use fewer channels, or a global average."
m.eval()
a = m(torch.rand(3, 3, 32, 32) * 3).detach()
assert not torch.allclose(a.sum(1), torch.ones(3), atol=1e-4), "The scores have a sum of 1. Remove the softmax: CrossEntropyLoss does it."
d = m(torch.rand(2, 3, 32, 32)) - m(torch.rand(2, 3, 32, 32))
m.train(); m.zero_grad(); nn.CrossEntropyLoss()(m(torch.rand(4, 3, 32, 32)), torch.tensor([0, 1, 2, 3])).backward()
assert all(p.grad is not None for p in m.parameters()), "Some layers are created but not used in forward."
x = torch.zeros(2, 3, 32, 32); x[1] = 1.
x2 = torch.rand(8, 3, 32, 32); y2 = torch.tensor([0, 1] * 4); x2[1::2, 0] = 1.; x2[::2, 0] = 0.
opt = torch.optim.Adam(m.parameters(), lr=.01)
for _ in range(40): opt.zero_grad(); l = nn.CrossEntropyLoss()(m(x2), y2); l.backward(); opt.step()
assert l.item() < .3, f"The network cannot learn a very simple difference (red or not red): the loss is still {l.item():.2f}. Check that you did not forget a ReLU, and that no layer cuts the signal."
```
### hints
- Write a function `block(a, b)` like in the course, with the channels 3 → 8 → 16 → 32.
- In `forward`: `x = self.features(x)`, then `x = x.mean(dim=(2, 3))`, then the Linear layer.
- `sum(p.numel() for p in model.parameters())`.
### quiz
? How do the shapes change from the start to the end of a CNN?
+ smaller maps, more channels
- bigger maps, fewer channels
- nothing changes
@ Read the shapes
> We lose the exact position, but we know more about what is there.
? You change the size of the photos, and PyTorch says that the shapes cannot be multiplied. What do you change?
+ the number of inputs of the first Linear layer
- the learning rate
- the names of the classes
@ Read the shapes
> It must be channels × height × width at the end.
? What is the usual order in a block?
+ convolution, batch norm, ReLU, pooling
- pooling, ReLU, convolution, batch norm
- softmax, convolution, pooling
@ The typical block
> Find the features first, and then make the maps smaller.
### summary
A CNN is a chain of blocks that find features and make the maps smaller. At the end, Linear layers choose the class.
#### What to remember
- Usual block: convolution, batch norm, ReLU, pooling.
- The maps become smaller, and the number of channels grows.
- The first Linear layer needs channels × height × width inputs. Change it if the size of the photos changes.

## Batch normalization
### level
good to know
### overview
**Batch normalization** standardizes the numbers inside the network. After a layer, each channel gets a mean of 0 and a std of 1, calculated on the current batch.

The training becomes faster and more stable, and the learning rate can be bigger.
### course
#### The problem
You standardize the input of the network. But after some layers, the numbers can again be very big or very small. And when the first layers change, everything changes for the next layers.
#### The calculation
For each channel, over all the images of the batch and all the pixels:

1. mean and variance of the channel
2. `z = (x − mean) / sqrt(variance + eps)`
3. `output = weight × z + bias`

In point 3, `weight` and `bias` are two **learned** numbers per channel. They start at 1 and 0. So the network can choose another scale if it needs one.

**Example 1: three channels with the same scale**
```python
import torch
from torch import nn

torch.manual_seed(0)
x = torch.randn(16, 3, 8, 8) * torch.tensor([1., 50., 0.01]).reshape(1, 3, 1, 1) + 5
layer = nn.BatchNorm2d(3)
out = layer(x)
print("std of each channel, before:", x.std(dim=(0, 2, 3)))
print("std of each channel, after: ", out.std(dim=(0, 2, 3)))
```
```output
std of each channel, before: tensor([9.8364e-01, 5.0949e+01, 9.8606e-03])
std of each channel, after:  tensor([1.0005, 1.0005, 0.9527], grad_fn=<SqrtBackward0>)
```
**Explanation:**
- We multiply the channels by 1, 50 and 0.01, so their scales are very different.
- `reshape(1, 3, 1, 1)` gives one number to each channel.
- After the layer, the three stds are about 1.
The third channel stays a little under 1, because of `eps`: its variance is very small.
#### Training and prediction are different
During the training, the mean comes from the batch. But for a prediction, you often have **one** photo. The result must not depend on the other photos in the batch.

So during the training, the layer also keeps a moving average of the mean and of the variance: `running_mean` and `running_var`. In evaluation mode, it uses these numbers.

**Example 2: training mode and evaluation mode**
```python
import torch
from torch import nn

torch.manual_seed(0)
layer = nn.BatchNorm2d(1)
for _ in range(50):
    layer(torch.randn(32, 1, 4, 4) * 2 + 10)
print("running mean:", layer.running_mean, "variance:", layer.running_var)

one = torch.full((1, 1, 4, 4), 14.)
print("training mode:  ", layer(one)[0, 0, 0, 0].item())
layer.eval()
print("evaluation mode:", round(layer(one)[0, 0, 0, 0].item(), 2))
```
```output
running mean: tensor([9.9618]) variance: tensor([3.9317])
training mode:   0.0
evaluation mode: 1.93
```
**Explanation:**
- We show 50 batches with a mean of 10 and a std of 2. The layer remembers 9.96 and a variance of 3.93 (2 × 2 = 4).
- Then we give one image where every pixel is 14.
- In training mode it gives 0, and this is useless.
- In evaluation mode it gives about (14 - 10) / 2 = 2.
In training mode, the photo is compared with itself: the result is always 0, and the information is lost. In evaluation mode, 14 is about 2 std above the mean, which is right.

**If you forget `model.eval()`, your predictions are wrong.** With a CNN, this is one of the most common bugs.
#### Practical points
- The order is usually Conv → BatchNorm → ReLU.
- The bias of the convolution is not useful before a batch norm. You can write `bias=False`.
- Very small batches (1 to 4) give bad means. Use 16 or more if you can.
### solved
One channel of a batch contains the four numbers 2, 4, 4, 6. Calculate the output of the batch norm, with the starting weight and bias.
```begin
import torch
from torch import nn

x = torch.tensor([2., 4., 4., 6.]).reshape(4, 1, 1, 1)

# write your code here
```
### plan
1. **Mean:** (2 + 4 + 4 + 6) / 4 = 4.
2. **Variance:** (4 + 0 + 0 + 4) / 4 = 2, so the std is 1.414.
3. **Output:** −2 / 1.414 = −1.414, then 0, 0 and 1.414.
4. **Weight 1 and bias 0** change nothing.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# 4 photos, 1 channel, 1 × 1 pixel
x = torch.tensor([2., 4., 4., 6.]).reshape(4, 1, 1, 1)
# subtract the mean 4, divide by the std: the weight is 1 and the bias is 0
print(nn.BatchNorm2d(1)(x).reshape(4))
```
```output
tensor([-1.4142,  0.0000,  0.0000,  1.4142], grad_fn=<ReshapeBackward0>)
```
### practice
Write the class `BatchNorm` with NumPy, for arrays of the shape (N, C, H, W):

- `BatchNorm(channels, momentum=0.1, eps=1e-5)` creates `weight` (ones), `bias` (zeros), `running_mean` (zeros) and `running_var` (ones). Each one has the shape (channels,).
- `forward(x, training)` returns the output, with the same shape as x.
- If `training` is True: use the mean and the variance of the batch, and update the two running values: `running = (1 − momentum) × running + momentum × new`
- If it is False: use the running values, and do not change them.

(For the running variance, PyTorch divides by n − 1. Here, use the normal variance, `x.var`, everywhere.)
```starter
import numpy as np

class BatchNorm:
    def __init__(self, channels, momentum=0.1, eps=1e-5):
        pass

    def forward(self, x, training):
        pass


layer = BatchNorm(1)
x = np.array([2.0, 4, 4, 6]).reshape(4, 1, 1, 1)
print(layer.forward(x, training=True))
```
```tests
import numpy as np
b = BatchNorm(3)
for n, v in (("weight", 1), ("bias", 0), ("running_mean", 0), ("running_var", 1)):
    assert hasattr(b, n), f"Create self.{n} in __init__."
    assert np.shape(getattr(b, n)) == (3,) and np.allclose(getattr(b, n), v), f"At the start, {n} should contain 3 times the number {v}."
x = np.random.default_rng(0).normal(size=(8, 3, 4, 5)) * np.array([1, 20, .3])[:, None, None] + np.array([0, 5, -2])[:, None, None]; keep = x.copy()
o = b.forward(x, True)
assert o is not None, "forward returns nothing yet."
assert np.shape(o) == x.shape, f"The output should have the shape {x.shape}, but it has {np.shape(o)}."
assert np.allclose(o.mean((0, 2, 3)), 0, atol=1e-6), "In training mode, each channel should have a mean of 0. Use axis=(0, 2, 3)."
assert np.allclose(o.std((0, 2, 3)), 1, atol=1e-3), "In training mode, each channel should have a std of 1."
m, v = x.mean((0, 2, 3)), x.var((0, 2, 3))
assert np.allclose(b.running_mean, .1 * m), f"After one batch, running_mean should be 0.9 × 0 + 0.1 × the mean of the batch: {np.round(.1 * m, 3)}. You have {np.round(b.running_mean, 3)}."
assert np.allclose(b.running_var, .9 + .1 * v), "After one batch, running_var should be 0.9 × 1 + 0.1 × the variance of the batch."
rm, rv = b.running_mean.copy(), b.running_var.copy()
e = b.forward(x[:1], False)
assert np.allclose(b.running_mean, rm) and np.allclose(b.running_var, rv), "In evaluation mode, the running values may not change."
assert np.allclose(e, (x[:1] - rm[:, None, None]) / np.sqrt(rv[:, None, None] + 1e-5)), "In evaluation mode, use the running mean and variance, not those of the batch."
b.weight = np.array([2., 1, 1]); b.bias = np.array([0, 7., 0]); o2 = b.forward(x, True)
assert np.allclose(o2[:, 0], o[:, 0] * 2) and np.allclose(o2[:, 1], o[:, 1] + 7), "At the end, multiply by self.weight and add self.bias, for each channel."
assert np.isfinite(BatchNorm(1).forward(np.ones((4, 1, 2, 2)), True)).all(), "If all the values are the same, the variance is 0. Add eps under the square root."
assert np.allclose(BatchNorm(1, momentum=.5).forward(x[:, :1], True).mean(), 0, atol=1e-6), "Use the parameters of __init__."
assert (x == keep).all(), "You changed x."
```
### hints
- `x.mean(axis=(0, 2, 3))` and `x.var(axis=(0, 2, 3))` give one number per channel.
- For the broadcasting, (C,) must become (C, 1, 1): `mean[:, None, None]`.
- Choose the mean and the variance with an `if training`, then write the calculation only one time.
### quiz
? What does a batch norm do for each channel?
+ mean 0 and std 1, then a learned scale
- it removes the channel
- it keeps the biggest value
@ The calculation
> The two learned numbers let the network choose another scale.
? You forget `model.eval()` for one photo. What is wrong?
+ the photo is compared only with itself
- the photo is resized
- nothing
@ Training and prediction are different
> In evaluation mode, the layer uses the moving averages of the training.
? Which batch size is bad for a batch norm?
+ 2
- 32
- 64
@ Practical points
> Very small batches give bad means.
### summary
Batch norm gives each channel a mean of 0 and a std of 1 inside the network. So the training is faster and more stable.
#### What to remember
- After that, two learned numbers can choose another scale.
- In the training it uses the batch. In the prediction it uses saved averages, so call `model.eval()`.
- It does not work well with very small batches.

## Residual connections (ResNet)
### level
important
### overview
A **residual connection** adds the input of a block to its output: `output = F(x) + x`. The block only learns what to **change**.

With this one plus sign, we can train networks with 100 layers and more.
### course
#### The strange problem
More layers should be better. But in 2015, a normal network with 56 layers was worse than one with 20 layers, **even on the training data**. So it was not overfitting: the training itself did not work well.

A block that should change nothing must learn to copy its input exactly. With convolutions and ReLU, this is difficult. With `F(x) + x`, it is easy: F only has to give 0.
#### The gradient has a free road
The derivative of `F(x) + x` is `F'(x) + 1`. Even if F'(x) is almost 0, the gradient still passes, thanks to the 1.

**Example 1: the gradient after 30 layers**
```python
import torch
from torch import nn

def first_gradient(residual, layers=30):
    torch.manual_seed(0)
    x = torch.randn(4, 16, requires_grad=True)
    h = x
    for _ in range(layers):
        change = torch.tanh(nn.Linear(16, 16)(h)) * 0.5
        h = h + change if residual else change
    h.sum().backward()
    return x.grad.abs().mean().item()

print(f"30 layers, normal:   {first_gradient(False):.1e}")
print(f"30 layers, residual: {first_gradient(True):.1e}")
```
```output
30 layers, normal:   4.0e-18
30 layers, residual: 1.6e+00
```
**Explanation:**
- `.1e` writes a small number in a short way: `4.0e-18` has 17 zeros after the point.
- Without the `+ x`, almost nothing arrives at the first layer.
- With it, the gradient is 1.6: the first layer can learn.
In the normal network, the first layer receives almost nothing: the vanishing gradient of step 3.
#### The block of ResNet
```text
x ──► conv 3×3 ─► batch norm ─► ReLU ─► conv 3×3 ─► batch norm ──► + ──► ReLU ──►
 └───────────────────────── the same x ─────────────────────────────┘
```
The second ReLU comes **after** the sum.
#### When the shapes are different
You can only add two tensors with the same shape. If the block changes the number of channels or the size, x must change too. A convolution of **1 × 1** does this: it mixes the channels, pixel by pixel. With `stride=2`, it also divides the size.

**Example 2: change the shape of x**
```python
import torch
from torch import nn

x = torch.rand(2, 16, 8, 8)
print(tuple(nn.Conv2d(16, 32, kernel_size=1, stride=2)(x).shape))
```
```output
(2, 32, 4, 4)
```
**Explanation:**
- A 1 × 1 filter looks at one pixel at a time. It changes the channels from 16 to 32.
- `stride=2` cuts the size in half: 8 becomes 4.
#### ResNet-18
The famous small version: one first layer, then 8 blocks of 2 convolutions, then a global average and one Linear layer. 1 + 16 + 1 = 18 layers with weights, 11.7 million parameters. You will reuse it in the lesson about transfer learning.
### solved
Show that a residual block can "do nothing" very easily: put all the weights of F at 0 and look at the output.
```begin
import torch
from torch import nn

x = torch.tensor([[1., 2., 3.]])

# write your code here
```
### plan
1. **F(x) = 0** when all the weights and biases are 0.
2. **Normal block:** the output is 0. All the information is lost.
3. **Residual block:** the output is 0 + x = x. The information passes.
4. **So** a useless block is not dangerous. You can add layers without a big risk.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# the input
x = torch.tensor([[1., 2., 3.]])
# the function F of the block
f = nn.Linear(3, 3)
# no gradient is needed here
with torch.no_grad():
    # all the weights at 0
    f.weight.zero_()
    # the bias at 0
    f.bias.zero_()
    # without the shortcut, everything is lost
    print("normal:  ", f(x))
    # with the shortcut, the input comes out unchanged
    print("residual:", f(x) + x)
```
```output
normal:   tensor([[0., 0., 0.]])
residual: tensor([[1., 2., 3.]])
```
### practice
Write `ResidualBlock(nn.Module)`:

- `ResidualBlock(inputs, outputs, stride=1)`
- the main road: conv 3 × 3 (with this stride, padding 1), batch norm, ReLU, conv 3 × 3 (stride 1, padding 1), batch norm
- the second road, called `self.shortcut`: `nn.Identity()` if the shape does not change. If not, a 1 × 1 convolution with the same stride, then a batch norm.
- the output: ReLU of the sum of the two roads
```starter
import torch
from torch import nn

class ResidualBlock(nn.Module):
    def __init__(self, inputs, outputs, stride=1):
        super().__init__()

    def forward(self, x):
        pass


x = torch.rand(2, 8, 16, 16)
print(ResidualBlock(8, 8)(x))
print(ResidualBlock(8, 16, stride=2)(x))
```
```tests
import torch
from torch import nn
torch.manual_seed(0); x = torch.randn(4, 8, 12, 12)
b = ResidualBlock(8, 8); o = b(x)
assert o is not None, "forward returns nothing yet."
assert o.shape == x.shape, f"With the same number of channels and a stride of 1, the shape should stay {tuple(x.shape)}, but it is {tuple(o.shape)}."
assert hasattr(b, "shortcut"), "Call the second road self.shortcut."
assert isinstance(b.shortcut, nn.Identity), "If the shape does not change, the shortcut should be nn.Identity()."
convs = [m for m in b.modules() if isinstance(m, nn.Conv2d)]
assert len(convs) == 2 and all(c.kernel_size == (3, 3) for c in convs), f"The main road needs two 3 x 3 convolutions. I found {len(convs)}."
assert sum(isinstance(m, nn.BatchNorm2d) for m in b.modules()) == 2, "Each convolution of the main road needs its own batch norm."
c = ResidualBlock(8, 16, stride=2); o = c(x)
assert o.shape == (4, 16, 6, 6), f"ResidualBlock(8, 16, stride=2) should give (4, 16, 6, 6), but it gives {tuple(o.shape)}."
s = [m for m in c.shortcut.modules() if isinstance(m, nn.Conv2d)]
assert len(s) == 1 and s[0].kernel_size == (1, 1) and s[0].stride == (2, 2), "When the shape changes, the shortcut needs a 1 x 1 convolution with the same stride."
assert any(isinstance(m, nn.BatchNorm2d) for m in c.shortcut.modules()), "Add a batch norm after the 1 x 1 convolution of the shortcut."
assert ResidualBlock(8, 16)(x).shape == (4, 16, 12, 12), "The block should also work when only the number of channels changes."
assert ResidualBlock(8, 8, stride=2)(x).shape == (4, 8, 6, 6), "The block should also work when only the stride changes: then x needs the 1 x 1 convolution too."
with torch.no_grad():
    for p in b.parameters(): p.zero_()
r = b(x)
assert not (r == 0).all(), "With all the weights at 0, the output is 0: you do not add x."
assert torch.allclose(r, torch.relu(x)), "With all the weights at 0, the output should be relu(x). Apply the last ReLU after the sum."
b = ResidualBlock(8, 8); b(x).sum().backward()
assert all(p.grad is not None for p in b.parameters()), "Some layers are created but not used."
```
### hints
- `self.main = nn.Sequential(...)` with the five layers. No ReLU at the end.
- The condition for the simple case: `stride == 1 and inputs == outputs`.
- `return torch.relu(self.main(x) + self.shortcut(x))`.
### quiz
? In `F(x) + x`, what does the block learn?
+ only what to change
- to copy the input
- the class of the photo
@ The strange problem
> To change nothing, F only has to give 0.
? Why does the gradient pass well?
+ the + x adds 1 to the derivative
- there are fewer layers
- the learning rate is bigger
@ The gradient has a free road
> Even if the slope of F is almost 0, the 1 stays.
? The block changes the number of channels. What do you do with x?
+ a convolution of 1 × 1
- add it without any change
- remove it
@ When the shapes are different
> You can only add two tensors with the same shape.
### summary
Add the input of a block to its output: `F(x) + x`. The block learns only what to change.
#### What to remember
- The `+ x` gives the gradient a direct way back. So very deep networks can learn.
- The two tensors must have the same shape. If not, use a 1 × 1 convolution on x.
- To change nothing, the block only has to give 0.
