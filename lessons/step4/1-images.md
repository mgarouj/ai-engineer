# Leaffliction :: Images

## Pixels, channels and color spaces
### level
important
### overview
For a computer, a photo is a **table of numbers**. Each small square is a **pixel**, and each pixel has three numbers: how much red, how much green and how much blue.

These three layers are the **channels**. A color space is a way to write a color with numbers. RGB is one, HSV is another one.
### course
#### A photo is an array
The shape is (height, width, channels). The numbers go from 0 (nothing) to 255 (maximum), and their type is `uint8`.

**Example 1: an image is an array**
```python
import matplotlib.pyplot as plt
import numpy as np

image = (plt.imread("leaf.png")[:, :, :3] * 255).astype(np.uint8)
print(image.shape, image.dtype)
print("top left pixel:  ", image[0, 0])
print("one leaf pixel:  ", image[100, 120])
plt.imshow(image)
plt.show()
```
```output
(192, 256, 3) uint8
top left pixel:   [167 166 171]
one leaf pixel:   [ 53 104  42]
picture: pixels-channels-and-color-spaces-1.png | an image is an array
```
**Explanation:**
- `plt.imread` gives numbers from 0 to 1. `[:, :, :3]` keeps red, green and blue. `* 255` and `uint8` give whole numbers from 0 to 255.
- The shape says: 192 pixels high, 256 pixels wide, 3 colors.
- The pixel at the top left has three numbers that are almost equal: it is gray.
- At row 100 and column 120, green (104) is the biggest.
The leaf pixel has a big number in the middle: it is green. In `image[100, 120]`, the **row comes first**, then the column.

All the leaf photos of this step are drawings made by a program. They are not real plants, but the work is the same as with your real photos.
#### Look at one channel
**Example 2: one picture for each color**
```python
import matplotlib.pyplot as plt

image = plt.imread("leaf.png")[:, :, :3]
figure, axes = plt.subplots(1, 3, figsize=(10, 3))
for i, name in enumerate(["red", "green", "blue"]):
    axes[i].imshow(image[:, :, i], cmap="gray", vmin=0, vmax=1)
    axes[i].set_title(name)
    axes[i].axis("off")
plt.show()
```
```output
picture: pixels-channels-and-color-spaces-2.png | one picture for each color
```
**Explanation:**
- `image[:, :, i]` takes one channel: 0 is red, 1 is green, 2 is blue.
- `cmap="gray"` draws it in gray. `vmin=0, vmax=1` uses the same scale for the three pictures.
- `axis("off")` hides the numbers around the picture.
A light place means "a lot of this color". The brown spots are light in the red channel. This is how a program can find them.
#### Gray images
A gray image has one number per pixel. The eye sees green better than blue, so the three channels do not have the same weight:
`gray = 0.299 × red + 0.587 × green + 0.114 × blue`
#### HSV: the color in one number
In RGB, a dark green and a light green have very different numbers. HSV separates the color from the light:

| Letter | Meaning |
|---|---|
| H, hue | which color: red, yellow, green, blue... |
| S, saturation | strong color, or almost gray |
| V, value | dark or light |

With HSV, "find the green parts" is only a condition on H, even when the photo is dark.
#### The trap of uint8
A `uint8` cannot be more than 255. If you go past the end, it starts again from 0, without any error:

**Example 3: a pixel that is too big**
```python
import numpy as np

pixel = np.array([250], dtype=np.uint8)
print(pixel + np.uint8(10))
print(np.clip(pixel.astype(int) + 10, 0, 255).astype(np.uint8))
```
```output
[4]
[255]
```
**Explanation:**
- 250 + 10 = 260, but a `uint8` stops at 255. It starts again from 0, and we get 4: almost black.
- In the second line, `astype(int)` gives more space. Then `np.clip` cuts 260 at 255.
So convert before you calculate, use `np.clip`, then convert back.
### solved
Find how much of the photo `leaf.png` is green: the share of pixels where green is the biggest channel.
```begin
import matplotlib.pyplot as plt

image = plt.imread("leaf.png")[:, :, :3]

# write your code here
```
### plan
1. **One question per pixel:** is green bigger than red, and bigger than blue?
2. **No loop:** compare whole channels. The result is a table of True and False.
3. **The mean of True and False** is the share of True, because True counts as 1.
### solution
```python
# to draw charts
import matplotlib.pyplot as plt

# read the photo, and keep only red, green and blue
image = plt.imread("leaf.png")[:, :, :3]
# one table for each channel
red, green, blue = image[:, :, 0], image[:, :, 1], image[:, :, 2]
# True where green is bigger than both others
is_green = (green > red) & (green > blue)
# the mean of True and False is the share
print(is_green.shape, f"{is_green.mean():.1%} of the photo is green")
# show the True places in white
plt.imshow(is_green, cmap="gray")
# show the image
plt.show()
```
```output
(192, 256) 34.3% of the photo is green
picture: pixels-channels-and-color-spaces-solution.png | Pixels, channels and color spaces
```
### practice
Write three functions. The images are RGB arrays of type `uint8`, with the shape (height, width, 3).

1. `to_gray(image)` returns a gray `uint8` image with the shape (height, width). Use the three weights of the course, and round.
2. `brighter(image, amount)` adds `amount` to every number and returns a `uint8` image. Nothing may go past 0 or 255. `amount` can be negative.
3. `flip_channels(image)` returns the same image with the channels in the opposite order: blue, green, red.

Do not change the image that you receive, and do not use a loop.
```starter
import numpy as np

def to_gray(image):
    pass

def brighter(image, amount):
    pass

def flip_channels(image):
    pass


image = np.array([[[255, 0, 0], [0, 255, 0], [10, 20, 250]]], dtype=np.uint8)
print(to_gray(image))
print(brighter(image, 20))
print(flip_channels(image))
```
```tests
import numpy as np
im = np.random.default_rng(0).integers(0, 256, (6, 5, 3)).astype(np.uint8); keep = im.copy()
g = to_gray(im)
assert g is not None, "to_gray returns nothing yet."
assert g.shape == (6, 5), f"A gray image has one number per pixel: the shape should be (6, 5), but it is {g.shape}."
assert g.dtype == np.uint8, f"to_gray should return uint8, but it returns {g.dtype}."
w = im[..., 0] * .299 + im[..., 1] * .587 + im[..., 2] * .114
assert np.abs(g.astype(int) - w).max() < .51, "The gray values are wrong. Check the three weights, and round before you convert to uint8."
b = brighter(im, 60)
assert b is not None, "brighter returns nothing yet."
assert b.dtype == np.uint8, f"brighter should return uint8, but it returns {b.dtype}."
assert (b == np.minimum(im.astype(int) + 60, 255)).all(), "brighter is wrong for light pixels. 250 + 60 must give 255, not 54."
assert (brighter(im, -80) == np.maximum(im.astype(int) - 80, 0)).all(), "With a negative amount, no number may go under 0."
f = flip_channels(im)
assert f is not None, "flip_channels returns nothing yet."
assert f.shape == im.shape and (f[..., 0] == im[..., 2]).all() and (f[..., 1] == im[..., 1]).all(), "flip_channels should exchange the first and the last channel, and nothing else."
assert (im == keep).all(), "You changed the image that you received."
```
### hints
- `image @ np.array([0.299, 0.587, 0.114])` multiplies and adds the three channels at once.
- `image.astype(int) + amount`, then `np.clip(..., 0, 255)`, then `.astype(np.uint8)`.
- `[::-1]` turns a list around. On the last axis: `image[:, :, ::-1]`.
### quiz
? What is `image[100, 120]`?
+ the pixel in row 100, column 120
- the pixel in column 100, row 120
- the first 100 pixels
@ A photo is an array
> The row comes first.
? Why is HSV good to find the green parts of a photo?
+ the color is one number, separate from the light
- it has more pixels
- it has no dark colors
@ HSV: the color in one number
> In RGB, a dark green and a light green have very different numbers.
? A `uint8` pixel is 250, and you add 10. What do you get?
+ 4
- 260
- an error
@ The trap of uint8
> After 255 it starts again from 0. Convert first, and use `np.clip`.
### summary
For a computer, a photo is a table of numbers: (height, width, 3). The three numbers of a pixel are red, green and blue.
#### What to remember
- `image[row, column]`: the row comes first.
- RGB mixes color and light. HSV keeps the color in one number, so it is better to find a color.
- A `uint8` value goes from 0 to 255, and then starts again at 0. Convert before you calculate.

## OpenCV basics
### level
important
### overview
**OpenCV** is the most used library for images. It reads and writes files, changes colors, resizes, finds shapes, and it is very fast.

In Python it is called `cv2`. You will use it in the whole project.
### course
#### Read a file
**Example 1: read an image with OpenCV**
```python
import cv2

image = cv2.imread("leaf.png")
print(image.shape, image.dtype)
print("a file that does not exist:", cv2.imread("nothing.png"))
```
```output
(192, 256, 3) uint8
a file that does not exist: None
```
**Explanation:**
- `cv2` is the name of OpenCV in Python.
- The image is an array with the shape (192, 256, 3).
- For a file that does not exist, there is no error. You get `None`, and the program breaks later. So always check it.
Two traps on two lines:

- If the file does not exist, OpenCV gives **no error**. It returns `None`, and your program stops later with a strange message. So test for `None` directly.
- OpenCV reads the channels in the order **blue, green, red** (BGR), not RGB.
#### BGR and RGB
**Example 2: the wrong colors**
```python
import cv2
import matplotlib.pyplot as plt

bgr = cv2.imread("leaf.png")
rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
figure, axes = plt.subplots(1, 2, figsize=(9, 3.4))
axes[0].imshow(bgr); axes[0].set_title("forgotten: still BGR")
axes[1].imshow(rgb); axes[1].set_title("converted to RGB")
plt.show()
```
```output
picture: opencv-basics-2.png | the wrong colors
```
**Explanation:**
- OpenCV gives blue, green, red. Matplotlib wants red, green, blue.
- On the left we forgot to convert, so red and blue are exchanged.
- `cvtColor(bgr, cv2.COLOR_BGR2RGB)` puts them in the right order.
The spots became blue on the left. A simple rule: convert to RGB just after `imread`, and back to BGR just before `imwrite`.
#### The other functions of every day
| Command | What it does |
|---|---|
| `cv2.cvtColor(image, cv2.COLOR_RGB2HSV)` | change the color space |
| `cv2.resize(image, (width, height))` | change the size |
| `cv2.imwrite("new.png", bgr)` | save a file |
| `cv2.rectangle(image, (x1, y1), (x2, y2), color, 2)` | draw a rectangle, **in** the image |
| `cv2.circle(image, (x, y), radius, color, -1)` | draw a full circle, **in** the image |

In OpenCV, the hue goes from 0 to **179**, not to 360: it must fit in a `uint8`. Green is near 60.
#### x, y or row, column?
This is the most common mistake:

- NumPy: `image[row, column]`, so `image[y, x]`
- OpenCV functions: `(x, y)` and `(width, height)`
#### Cut a part
A cut is only a NumPy slice: `image[top:bottom, left:right]`. A slice shares the memory of the photo. Use `.copy()` if you want to draw on it.
### solved
Draw a red circle around the lower spot of `leaf.png`, near x = 104 and y = 133. Then show this part alone.
```begin
import cv2
import matplotlib.pyplot as plt

image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)

# write your code here
```
### plan
1. **Read, then convert** to RGB.
2. **Copy before you draw,** because the OpenCV functions change the image that you give them.
3. **The center is (x, y)** for OpenCV: (104, 133).
4. **To cut,** the rows come first: y from 93 to 173, then x from 64 to 144.
### solution
```python
# OpenCV, for the images
import cv2
# to draw charts
import matplotlib.pyplot as plt

# read the photo, and change BGR into RGB
image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)
# a copy, so the photo itself does not change
drawn = image.copy()
# center, radius, red, and a line of 2 pixels
cv2.circle(drawn, (104, 133), 22, (255, 0, 0), 2)
# rows (y) first, then columns (x): 40 pixels on each side
part = image[93:173, 64:144]
# two images side by side
figure, axes = plt.subplots(1, 2, figsize=(9, 3.4))
# the photo with the circle
axes[0].imshow(drawn)
# the part alone
axes[1].imshow(part)
# show them
plt.show()
# 80 × 80 pixels, 3 channels
print(part.shape)
```
```output
(80, 80, 3)
picture: opencv-basics-solution.png | OpenCV basics
```
### practice
1. `load(path)` returns the photo in **RGB**. If the file cannot be read, it raises a `FileNotFoundError` with the path in the message.
2. `cut(image, x, y, width, height)` returns a **copy** of this rectangle. (x, y) is its top left corner.
3. `mark(image, x, y, width, height)` returns a copy of the whole image with a red rectangle (255, 0, 0) around this part, 1 pixel thick. The original does not change.
```starter
import cv2

def load(path):
    pass

def cut(image, x, y, width, height):
    pass

def mark(image, x, y, width, height):
    pass


image = load("leaf.png")
print(image)
```
```tests
import cv2, numpy as np
a = np.zeros((8, 10, 3), np.uint8); a[:, :, 0] = 200; a[2, 3] = (1, 2, 3)
cv2.imwrite("zz-test.png", a[:, :, ::-1])
r = load("zz-test.png")
assert r is not None, "load returns nothing yet."
assert r.shape == (8, 10, 3) and tuple(r[2, 3]) == (1, 2, 3), f"The channels are not in the order RGB. The pixel should be (1, 2, 3), but it is {tuple(int(v) for v in r[2, 3])}."
try: load("no-photo.png")
except FileNotFoundError as e: assert "no-photo.png" in str(e), "Write the path in the message of the error."
except Exception as e: raise AssertionError(f"For a missing file, raise a FileNotFoundError, not a {type(e).__name__}.")
else: raise AssertionError("For a missing file, load should raise a FileNotFoundError. cv2.imread returns None in this case.")
im = np.random.default_rng(0).integers(0, 200, (40, 60, 3)).astype(np.uint8); keep = im.copy()
c = cut(im, 30, 5, 12, 20)
assert c is not None, "cut returns nothing yet."
assert c.shape == (20, 12, 3), f"The part should have 20 rows and 12 columns, but its shape is {c.shape}. Rows come first in NumPy."
assert (c == im[5:25, 30:42]).all(), "cut does not take the right place. x is a column and y is a row."
c[:] = 0
assert (im == keep).all(), "cut should return a copy: a change in the part also changed the original."
m = mark(im, 30, 5, 12, 20)
assert m is not None, "mark returns nothing yet."
assert m.shape == im.shape, "mark should return the whole image."
assert (im == keep).all(), "mark changed the original. Draw on a copy."
red = (m == (255, 0, 0)).all(-1)
assert red.any(), "I see no pure red pixel (255, 0, 0)."
ys, xs = np.nonzero(red)
assert abs(int(xs.min()) - 30) <= 1 and abs(int(xs.max()) - 42) <= 1 and abs(int(ys.min()) - 5) <= 1 and abs(int(ys.max()) - 25) <= 1, f"The rectangle is not at the right place: it goes from x = {xs.min()} to {xs.max()} and from y = {ys.min()} to {ys.max()}."
assert not red[8:22, 33:39].any(), "The rectangle should be empty inside: only a line of 1 pixel."
```
### hints
- `if image is None: raise FileNotFoundError(f"cannot read {path}")`.
- `image[y:y + height, x:x + width].copy()`.
- `cv2.rectangle(copy, (x, y), (x + width, y + height), (255, 0, 0), 1)`.
### quiz
? The file does not exist. What does `cv2.imread` do?
+ it returns `None`, without an error
- it stops with a clear error
- it returns a black image
@ Read a file
> So test for `None` directly.
? Your orange spots are blue on the screen. What did you forget?
+ to convert BGR to RGB
- to resize the photo
- to divide by 255
@ BGR and RGB
> OpenCV reads blue, green, red.
? In which order does `cv2.resize` want the size?
+ (width, height)
- (height, width)
- (channels, width)
@ x, y or row, column?
> OpenCV functions use x, y. NumPy uses row, column.
### summary
OpenCV (`cv2`) reads, changes and writes images very fast. It has some surprises that you must know.
#### What to remember
- It reads the colors as **BGR**, and not RGB. Convert before you show the photo.
- `cv2.imread` gives `None` if the file does not exist, without an error.
- OpenCV functions want (width, height). NumPy uses (row, column).

## Resize and normalize
### level
good to know
### overview
A network wants images of the **same size**, with **small numbers**. So before the training you do two things: resize all the photos, and normalize the values.

It is the same idea as the feature scaling of your first project.
### course
#### Resize
**Example 1: the same leaf in three sizes**
```python
import cv2
import matplotlib.pyplot as plt

image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)
figure, axes = plt.subplots(1, 3, figsize=(10, 3.4))
for ax, size in zip(axes, (128, 32, 12)):
    small = cv2.resize(image, (size, size), interpolation=cv2.INTER_AREA)
    ax.imshow(small)
    ax.set_title(f"{size} x {size}")
plt.show()
```
```output
picture: resize-and-normalize-1.png | the same leaf in three sizes
```
**Explanation:**
- `cv2.resize` wants (width, height).
- `INTER_AREA` is the good choice to make an image smaller: it takes the mean of the pixels.
- With fewer pixels, the small details disappear.
With 12 × 12 pixels, you still see something brown, but not the rings. Which disease is it? You cannot know, and neither can the network. A bigger size keeps more details, but 2 times more in each direction means **4 times more pixels** to calculate.

Common choices are 128, 224 or 256. The lessons use 32, because your browser does the calculations.
#### Which interpolation?
- To make an image smaller: `cv2.INTER_AREA`. It takes the mean of each zone.
- To make it bigger: `cv2.INTER_LINEAR` or `cv2.INTER_CUBIC`.
#### Do not crush the photo
`leaf.png` is 256 wide and 192 high. A resize to a square changes the shape of the leaf. You have two other ways:

- **cut** a square in the middle (you can lose a part of the leaf)
- **add a border** to make a square, then resize

If all your photos already have the same shape, a simple resize is fine.
#### Normalize
1. Convert to `float32` and divide by 255: the values are now from 0 to 1.
2. Often, also remove the mean of each channel and divide by its std. Compute them on the **training images only**.

**Example 2: prepare all the photos**
```python
import glob

import cv2
import numpy as np

paths = sorted(glob.glob("leaves/*/*.png"))
photos = np.stack([cv2.cvtColor(cv2.imread(p), cv2.COLOR_BGR2RGB) for p in paths])
x = photos.astype(np.float32) / 255
print("shape:", x.shape)
print("mean of R, G, B:", x.mean(axis=(0, 1, 2)).round(3))
print("std of R, G, B: ", x.std(axis=(0, 1, 2)).round(3))
```
```output
shape: (140, 64, 64, 3)
mean of R, G, B: [0.567 0.618 0.546]
std of R, G, B:  [0.191 0.121 0.236]
```
**Explanation:**
- `glob.glob("leaves/*/*.png")` finds all the PNG files in the folders. `np.stack` puts the photos in one array.
- The shape means: 140 photos, 64 × 64 pixels, 3 colors.
- `/ 255` changes the numbers from 0–255 to 0–1.
- The mean of green is the biggest (0.618), because these are leaves.
`axis=(0, 1, 2)` means: over all photos, all rows and all columns. Only the channels stay.
### solved
Make a square image from `leaf.png` without changing the shape of the leaf: add a gray border.
```begin
import cv2
import matplotlib.pyplot as plt

image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)

# write your code here
```
### plan
1. **The side of the square** is the bigger of the two sizes: 256.
2. **What is missing?** 256 − 192 = 64 rows, so 32 above and 32 below.
3. **If the number is odd,** one side gets one row more: `top = missing // 2`, `bottom = missing - top`.
4. **`cv2.copyMakeBorder`** adds the border.
### solution
```python
# OpenCV, for the images
import cv2
# to draw charts
import matplotlib.pyplot as plt

# read the photo, and change BGR into RGB
image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)
# the size of the photo
height, width = image.shape[:2]
# the side of the square is the longest side
side = max(height, width)
# half of what is absent, above and on the left
top, left = (side - height) // 2, (side - width) // 2
# add the border on the four sides, in gray
square = cv2.copyMakeBorder(image, top, side - height - top, left, side - width - left, cv2.BORDER_CONSTANT, value=(128, 128, 128))
# the size before and after
print(image.shape, "->", square.shape)
# draw it
plt.imshow(square)
# show it
plt.show()
```
```output
(192, 256, 3) -> (256, 256, 3)
picture: resize-and-normalize-solution.png | Resize and normalize
```
### practice
1. `prepare(image, size)` makes a square image without changing the shape of the leaf: add a **black** border (half on each side), then resize to (size, size) with `INTER_AREA`. Return `float32` values from 0 to 1.
2. `channel_stats(images)` receives an array (n, height, width, 3) and returns `(mean, std)`: one value per channel.
3. `normalize(images, mean, std)` returns the images with the mean removed, divided by the std.
```starter
import cv2
import numpy as np

def prepare(image, size):
    pass

def channel_stats(images):
    pass

def normalize(images, mean, std):
    pass


image = cv2.imread("leaf.png")
print(prepare(image, 64))
```
```tests
import cv2, numpy as np
im = np.full((40, 80, 3), 200, np.uint8); keep = im.copy()
p = prepare(im, 32)
assert p is not None, "prepare returns nothing yet."
assert p.shape == (32, 32, 3), f"The shape should be (32, 32, 3), but it is {p.shape}."
assert p.dtype == np.float32, f"prepare should return float32, but it returns {p.dtype}."
assert p.max() <= 1.0001, f"The values should go from 0 to 1, but the maximum is {p.max():.1f}. Divide by 255."
assert abs(p[16, 16, 0] - 200 / 255) < .01, "The middle of the image has a wrong value."
assert p[2].max() < .01 and p[-3].max() < .01, "For a wide image, the black border should be above and below. The image was crushed, or the border is on the wrong side."
assert p[16, 0].max() > .7, "For a wide image, do not add a border on the left and on the right."
q = prepare(np.full((90, 30, 3), 200, np.uint8), 30)
assert q.shape == (30, 30, 3) and q[15, 2].max() < .01 and q[1, 15].max() > .7, "For a high image, the border should be on the left and on the right, half on each side."
assert abs(q[15, 11:19].mean() - 200 / 255) < .1 and q[15, 25].max() < .01, "Put half of the border on each side."
assert prepare(np.zeros((33, 50, 3), np.uint8), 16).shape == (16, 16, 3), "prepare should also work when the missing number of rows is odd."
assert (im == keep).all(), "You changed the image that you received."
x = np.random.default_rng(1).random((5, 8, 9, 3)).astype(np.float32) * np.array([1, .5, .2], np.float32)
r = channel_stats(x)
assert r is not None and len(r) == 2, "channel_stats should return two things: mean and std."
m, s = r
assert np.shape(m) == (3,) and np.shape(s) == (3,), f"mean and std should have one value per channel: the shape (3,). You have {np.shape(m)} and {np.shape(s)}."
assert np.allclose(m, x.mean((0, 1, 2)), atol=1e-4) and np.allclose(s, x.std((0, 1, 2)), atol=1e-4), "The mean or the std is wrong. Use axis=(0, 1, 2)."
n = normalize(x, m, s)
assert n is not None and n.shape == x.shape, "normalize should return an array with the same shape."
assert np.allclose(n.mean((0, 1, 2)), 0, atol=1e-3) and np.allclose(n.std((0, 1, 2)), 1, atol=1e-3), "After normalize, each channel should have a mean of 0 and a std of 1."
assert np.allclose(normalize(x, np.zeros(3), np.ones(3)), x), "normalize must use the mean and the std that it receives."
```
### hints
- `side = max(image.shape[:2])`, then `cv2.copyMakeBorder(image, top, bottom, left, right, cv2.BORDER_CONSTANT, value=(0, 0, 0))`.
- `images.mean(axis=(0, 1, 2))`.
- Broadcasting does the rest: the last axis of the images has 3 values, like the mean.
### quiz
? You use images 2 times bigger in each direction. How many more pixels are there?
+ 4 times
- 2 times
- 8 times
@ Resize
> More details, but also more work.
? A photo is 256 × 192, and the network wants a square. How do you keep the shape of the leaf?
+ add a border, then resize
- resize directly to a square
- turn the photo
@ Do not crush the photo
> You can also cut a square in the middle.
? On which images do you compute the mean of each channel?
+ the training images only
- the validation images only
- all the images
@ Normalize
> It is the same rule as in dslr.
### summary
A network needs images of the same size, with small numbers. So resize, and then normalize.
#### What to remember
- Divide by 255 to get values from 0 to 1. Then subtract the mean and divide by the std of each channel.
- 2 times bigger in each direction is 4 times more pixels.
- To keep the form of the object, add a border or cut a square before you resize.
- The mean and the std come from the training images only.

## Blur, mask and contours
### level
important
### overview
A **mask** is an image with only two values: 255 where the object is, 0 everywhere else. With a mask you can separate the leaf from the background, or the sick spots from the leaf.

A **contour** is the line around a white zone. It gives the size and the position.
### course
#### Blur first
A photo has **noise**: small random differences between neighbours. A blur replaces each pixel by a mean of its neighbours, and the noise disappears.

**Example 1: before and after a blur**
```python
import cv2
import matplotlib.pyplot as plt

image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)
figure, axes = plt.subplots(1, 2, figsize=(9, 3.4))
axes[0].imshow(image[60:120, 120:200]); axes[0].set_title("original")
axes[1].imshow(cv2.GaussianBlur(image, (7, 7), 0)[60:120, 120:200]); axes[1].set_title("blur 7 x 7")
plt.show()
```
```output
picture: blur-mask-and-contours-1.png | before and after a blur
```
**Explanation:**
- `[60:120, 120:200]` cuts a small part of the photo, to see it better.
- `(7, 7)` means: each pixel becomes a mean of the 7 × 7 pixels around it. The near ones count more.
- On the right, the small random points are gone.
The size of the blur must be odd: 3, 5, 7... With a size that is too big, the small spots disappear too.
#### A mask from the color
The background is almost gray, so its **saturation** is low. The leaf has a strong color.

**Example 2: separate the leaf from the background**
```python
import cv2
import matplotlib.pyplot as plt

image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)
saturation = cv2.cvtColor(cv2.GaussianBlur(image, (5, 5), 0), cv2.COLOR_RGB2HSV)[:, :, 1]
limit, mask = cv2.threshold(saturation, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
print("limit found by Otsu:", limit)
figure, axes = plt.subplots(1, 3, figsize=(11, 3))
axes[0].imshow(saturation, cmap="gray"); axes[0].set_title("saturation")
axes[1].imshow(mask, cmap="gray"); axes[1].set_title("mask")
axes[2].imshow(cv2.bitwise_and(image, image, mask=mask)); axes[2].set_title("leaf only")
plt.show()
```
```output
limit found by Otsu: 78.0
picture: blur-mask-and-contours-2.png | separate the leaf from the background
```
**Explanation:**
- In HSV, channel 1 is the saturation: how strong the color is.
- `threshold` gives a mask: 255 (white) over the limit, and 0 (black) under it. Otsu found the limit 78.
- `bitwise_and(..., mask=mask)` keeps the photo where the mask is white.
**Otsu** looks at the histogram and finds the best limit between the two groups. So you do not write a number that works for only one photo.
#### A mask between two colors
`cv2.inRange(hsv, low, high)` keeps the pixels between two colors:

**Example 3: count the green pixels**
```python
import cv2
import numpy as np

hsv = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2HSV)
green = cv2.inRange(hsv, np.array([35, 60, 30]), np.array([90, 255, 255]))
print("green pixels:", int((green > 0).sum()))
```
```output
green pixels: 15806
```
**Explanation:**
- `low` and `high` have three numbers: the color, the saturation and the light.
- The color must be between 35 and 90: these are the greens of OpenCV.
- `(green > 0).sum()` counts the pixels that are inside: 15806.
#### Clean the mask
- **Open** (`cv2.MORPH_OPEN`) removes small white points.
- **Close** (`cv2.MORPH_CLOSE`) fills small black holes.
#### Contours
**Example 4: find the leaf and measure it**
```python
import cv2

image = cv2.imread("leaf.png")
saturation = cv2.cvtColor(cv2.GaussianBlur(image, (5, 5), 0), cv2.COLOR_BGR2HSV)[:, :, 1]
mask = cv2.threshold(saturation, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)[1]
contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
leaf = max(contours, key=cv2.contourArea)
print("zones found:", len(contours))
print("area of the leaf:", cv2.contourArea(leaf))
print("box (x, y, width, height):", cv2.boundingRect(leaf))
```
```output
zones found: 1
area of the leaf: 18513.0
box (x, y, width, height): (28, 28, 185, 144)
```
**Explanation:**
- `findContours` gives the line around each white zone. Here there is only one: the leaf.
- `contourArea` is its area in pixels: 18513.
- `boundingRect` gives the smallest box around it. It starts at (28, 28), and it is 185 wide and 144 high.
`max(..., key=cv2.contourArea)` takes the biggest zone. The small ones are noise.
### solved
Count the sick spots of `leaf.png` and give the part of the leaf that they cover.
```begin
import cv2
import matplotlib.pyplot as plt
import numpy as np

image = cv2.imread("leaf.png")

# write your code here
```
### plan
1. **What makes a spot different?** It is brown or purple, not green. So: in the leaf, but not green.
2. **Two masks:** the leaf (saturation), and the green pixels (hue).
3. **Spots = leaf AND NOT green.**
4. **Clean:** the light line in the middle of the leaf and the border give small points. An "open" removes them.
5. **Count the contours** that are big enough.
### solution
```python
# OpenCV, for the images
import cv2
# to draw charts
import matplotlib.pyplot as plt
# NumPy, for the arrays
import numpy as np

# read the photo
image = cv2.imread("leaf.png")
# blur it to remove the noise, then go to HSV
hsv = cv2.cvtColor(cv2.GaussianBlur(image, (5, 5), 0), cv2.COLOR_BGR2HSV)
# the leaf has strong colors: Otsu finds the limit
leaf = cv2.threshold(hsv[:, :, 1], 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)[1]
# the pixels with a green color
green = cv2.inRange(hsv, np.array([30, 0, 0]), np.array([95, 255, 255]))
# in the leaf, but not green
spots = cv2.bitwise_and(leaf, cv2.bitwise_not(green))
# remove the very small points
spots = cv2.morphologyEx(spots, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
# the line around each zone
contours, _ = cv2.findContours(spots, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
# count only the zones that are big enough
print("zones:", len([c for c in contours if cv2.contourArea(c) > 50]))
# sick pixels divided by leaf pixels
print(f"sick part: {(spots > 0).sum() / (leaf > 0).sum():.1%}")
# draw the spots
plt.imshow(spots, cmap="gray")
# show them
plt.show()
```
```output
zones: 3
sick part: 16.3%
picture: blur-mask-and-contours-solution.png | Blur, mask and contours
```
### practice
The photos in `leaves/` have 64 × 64 pixels, with a leaf on a gray background and a small shadow.

1. `leaf_mask(image)` receives an RGB photo and returns a mask (`uint8`, 0 or 255) with the same height and width. Keep **only the biggest zone**.
2. `leaf_box(mask)` returns `(x, y, width, height)` of the biggest white zone, or `None` if the mask is empty.

The spots are a part of the leaf, so they must be white too.
```starter
import cv2
import numpy as np

def leaf_mask(image):
    pass

def leaf_box(mask):
    pass


image = cv2.cvtColor(cv2.imread("leaves/Apple_rust/001.png"), cv2.COLOR_BGR2RGB)
mask = leaf_mask(image)
if mask is not None:
    print(mask.shape, leaf_box(mask))
```
```tests
import numpy as np, cv2, leaf_maker as L
rng = np.random.default_rng(11); worst = 1; allv = []
for k in range(24):
    kind = sorted(L.COUNTS)[k % 4]; im, true, _ = L.leaf(kind, rng); keep = im.copy()
    m = leaf_mask(im)
    assert m is not None, "leaf_mask returns nothing yet."
    assert m.shape == (64, 64), f"The mask should have the shape (64, 64), but it has {m.shape}."
    assert m.dtype == np.uint8 and set(np.unique(m)) <= {0, 255}, "The mask should be uint8, with only the values 0 and 255."
    assert (im == keep).all(), "You changed the photo that you received."
    v = ((m > 0) & true).sum() / ((m > 0) | true).sum(); allv.append(v)
assert np.mean(allv) > .8, f"Your masks do not match the leaves well: the common part is {np.mean(allv):.0%} on average. The goal is 80%. Use the saturation and Otsu, and check that the leaf is white and the background black."
assert min(allv) > .55, f"One of the 24 masks is very wrong (common part {min(allv):.0%}). Blur first, and let Otsu find the limit."
t = np.zeros((64, 64, 3), np.uint8) + 150; cv2.circle(t, (36, 30), 18, (30, 160, 40), -1); cv2.circle(t, (5, 58), 3, (30, 160, 40), -1)
m = leaf_mask(t)
assert m[30, 36] == 255 and m[58, 5] == 0, "Keep only the biggest zone. Here a small green point in the corner is still white."
b = np.zeros((50, 60), np.uint8); b[10:30, 20:55] = 255; b[40:43, 2:5] = 255
r = leaf_box(b)
assert r is not None, "leaf_box returns nothing yet."
assert tuple(int(v) for v in r) == (20, 10, 35, 20), f"For this mask, the box should be (20, 10, 35, 20), but you have {tuple(r)}. Take the biggest zone, and return x, y, width, height."
assert leaf_box(np.zeros((9, 9), np.uint8)) is None, "For an empty mask, return None. max() of an empty list is an error."
```
### hints
- The first lines of `leaf_mask` are in the course: blur, HSV, saturation, Otsu.
- For the biggest zone: find the contours, take the biggest, make a mask of zeros, then `cv2.drawContours(new, [biggest], -1, 255, -1)`. The last −1 means "full".
- `cv2.boundingRect(contour)` gives the four numbers.
### quiz
? Why do you blur a photo before you make a mask?
+ to remove the small noise
- to make the colors stronger
- to make the photo smaller
@ Blur first
> But with a size that is too big, the small spots disappear too.
? What does Otsu do?
+ it finds a good limit for each photo
- it draws the contour
- it changes the colors
@ A mask from the color
> So you do not write a number that works for only one photo.
? There are small black holes in the white leaf of your mask. What do you use?
+ close
- open
- blur with size 4
@ Clean the mask
> Open removes small white points. Close fills small black holes.
### summary
A mask is white where the object is, and black everywhere else. It separates the leaf from the background.
#### What to remember
- Blur first, to remove the small noise.
- Otsu finds a good limit for each photo.
- Open removes small white points, and close fills small black holes.
- A contour is the line around a white zone. It gives the size and the position.

## Image as a tensor
### level
important
### overview
OpenCV and PyTorch do not put the numbers in the same order. For OpenCV, an image is (height, width, **channels**). For PyTorch, it is (**channels**, height, width).

A batch has one more axis at the beginning: (**batch**, channels, height, width). You will see it written N, C, H, W.
### course
#### permute changes the order of the axes
**Example 1: from a photo to a tensor**
```python
import cv2
import torch

image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)
x = torch.from_numpy(image)
print(x.shape, x.dtype)
x = x.permute(2, 0, 1)
print(x.shape)
x = x.float() / 255
print(x.dtype, x.max().item() <= 1)
```
```output
torch.Size([192, 256, 3]) torch.uint8
torch.Size([3, 192, 256])
torch.float32 True
```
**Explanation:**
- OpenCV gives (height, width, channels). PyTorch wants the channels first.
- `permute(2, 0, 1)` changes (192, 256, 3) into (3, 192, 256).
- `.float() / 255` gives decimals from 0 to 1. The last True says that nothing is over 1.
Read `permute(2, 0, 1)` like this: "the new first axis is the old axis 2, then the old 0, then the old 1".
#### Never use reshape for this
`reshape` can give the right shape, but it does **not** move the axes. It reads all the numbers in a row and cuts them again. The image is destroyed, and there is no error:

**Example 2: permute and reshape are different**
```python
import cv2
import matplotlib.pyplot as plt
import torch

image = torch.from_numpy(cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB))
height, width, channels = image.shape
good = image.permute(2, 0, 1)
bad = image.reshape(channels, height, width)
print("the same shape:", good.shape == bad.shape)
figure, axes = plt.subplots(1, 2, figsize=(9, 3.4))
axes[0].imshow(good[0], cmap="gray"); axes[0].set_title("permute: the red channel")
axes[1].imshow(bad[0], cmap="gray"); axes[1].set_title("reshape: destroyed")
plt.show()
```
```output
the same shape: True
picture: image-as-a-tensor-2.png | permute and reshape are different
```
**Explanation:**
- The two results have the same shape, so a test of the shape finds nothing.
- On the left, `permute` moved the axes: you see the leaf.
- On the right, `reshape` only cut the numbers in another way: the picture is destroyed.
The network trains with these destroyed images too, but it learns almost nothing. So always look at one image after your preparation.
#### Make a batch
- many images: `torch.stack([x1, x2, x3])` gives (3, C, H, W)
- only one image: `x.unsqueeze(0)` gives (1, C, H, W)

The model always wants a batch, even for one photo.
#### Back to an image
To show a tensor with matplotlib, do the way back: `x.permute(1, 2, 0)`.
### solved
Take the first photo of each class and make one batch, ready for a network.
```begin
import glob

import cv2
import torch

folders = sorted(glob.glob("leaves/*"))
print(folders)

# write your code here
```
### plan
1. **Read each photo** and convert it to RGB.
2. **For each one:** tensor, `permute`, float, divide by 255.
3. **`torch.stack`** makes the batch. All the photos must have the same size.
4. **Check:** the shape, the type, the minimum and the maximum.
### solution
```python
# to find files by their name
import glob

# OpenCV, for the images
import cv2
# PyTorch, for the tensors and the networks
import torch

# the photos go here
tensors = []
# take each folder, so each class
for folder in sorted(glob.glob("leaves/*")):
    # the first photo, in RGB
    image = cv2.cvtColor(cv2.imread(f"{folder}/001.png"), cv2.COLOR_BGR2RGB)
    # channels first, then numbers from 0 to 1
    tensors.append(torch.from_numpy(image).permute(2, 0, 1).float() / 255)
# put them together, with one new axis at the front
batch = torch.stack(tensors)
# (photos, 3, height, width)
print(batch.shape, batch.dtype)
# check the values
print(f"from {batch.min().item():.2f} to {batch.max().item():.2f}")
```
```output
torch.Size([4, 3, 64, 64]) torch.float32
from 0.09 to 1.00
```
### practice
1. `to_tensor(image)`: from a `uint8` RGB image (H, W, 3) to a `float32` tensor (3, H, W), from 0 to 1.
2. `to_image(tensor)`: the way back. It returns a `uint8` NumPy image (H, W, 3). Round the values, and cut what is outside 0 to 255.
3. `to_batch(images)`: from a list of images to one tensor (N, 3, H, W).
```starter
import numpy as np
import torch

def to_tensor(image):
    pass

def to_image(tensor):
    pass

def to_batch(images):
    pass


image = np.zeros((4, 6, 3), dtype=np.uint8)
image[0, 5] = (255, 0, 0)
print(to_tensor(image))
```
```tests
import numpy as np, torch
im = np.random.default_rng(0).integers(0, 256, (5, 7, 3)).astype(np.uint8); keep = im.copy()
t = to_tensor(im)
assert t is not None, "to_tensor returns nothing yet."
assert isinstance(t, torch.Tensor), "to_tensor should return a tensor."
assert t.shape == (3, 5, 7), f"The shape should be (3, 5, 7): channels, height, width. You have {tuple(t.shape)}."
assert t.dtype == torch.float32, f"The tensor should be float32, but it is {t.dtype}."
a = t.numpy()
assert a.max() <= 1, "The values should go from 0 to 1. Divide by 255."
assert np.allclose(a[1], im[:, :, 1] / 255, atol=1e-5), "The shape is right, but the pixels are mixed. Use permute, not reshape."
b = to_image(t)
assert b is not None, "to_image returns nothing yet."
assert isinstance(b, np.ndarray) and b.dtype == np.uint8, "to_image should return a NumPy array of type uint8."
assert b.shape == (5, 7, 3), f"to_image should give (5, 7, 3), but it gives {b.shape}."
assert (b == im).all(), "After to_tensor and to_image, the image should be exactly the same. Round before you convert to uint8."
o = to_image(torch.full((3, 2, 2), 1.4))
assert (o == 255).all(), "A value bigger than 1 should become 255. Use clip."
assert (to_image(torch.full((3, 2, 2), -.3)) == 0).all(), "A negative value should become 0."
n = to_batch([im, im // 2])
assert n is not None and n.shape == (2, 3, 5, 7), "to_batch should give the shape (N, 3, H, W)."
assert np.allclose(n[1].numpy(), to_tensor(im // 2).numpy()), "The second image of the batch is wrong."
assert (im == keep).all(), "You changed the image that you received."
```
### hints
- `torch.from_numpy(image).permute(2, 0, 1).float() / 255`.
- For the way back: `tensor.permute(1, 2, 0).numpy() * 255`, then `np.clip`, `.round()` and `.astype(np.uint8)`.
- `torch.stack([to_tensor(i) for i in images])`.
### quiz
? Which order does PyTorch want for a batch?
+ batch, channels, height, width
- batch, height, width, channels
- height, width, channels, batch
@ permute changes the order of the axes
> You will see it written N, C, H, W.
? Why is `reshape` wrong to move the channels first?
+ the shape is right, but the image is destroyed
- it gives an error
- it is too slow
@ Never use reshape for this
> `permute(2, 0, 1)` really moves the axes.
? You have one photo with the shape (3, 32, 32). What does the model want?
+ (1, 3, 32, 32)
- (3, 32, 32)
- (32, 32, 3)
@ Make a batch
> The model always wants a batch: use `unsqueeze(0)`.
### summary
PyTorch wants the channels first. So you must move the axes before you give an image to the network.
#### What to remember
- OpenCV: (height, width, channels). PyTorch: (channels, height, width). A batch: (N, C, H, W).
- Use `permute(2, 0, 1)`. Never `reshape`: it destroys the image.
- For only one photo, add the batch axis with `unsqueeze(0)`.
