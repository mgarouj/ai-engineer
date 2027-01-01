# Leaffliction :: build

## Show how many images each class has
### level
important
### overview
The first program of the project: go through the folders of the dataset, count the images of each class, and draw a chart.

These pages use 140 **invented** leaves of 64 × 64, drawn by a program, in 4 classes. Your real dataset has thousands of real photos of apple and grape leaves, and they are more difficult.
### course
#### The folders are the labels
```text
leaves/
  Apple_Black_rot/   001.png  002.png ...
  Apple_healthy/     001.png  002.png ...
  Apple_rust/
  Apple_scab/
```
There is no CSV file. The name of the folder is the class. This is a very common format, and `torchvision.datasets.ImageFolder` reads it directly.
#### Go through folders with pathlib
**Example 1: count the files of each folder**
```python
from pathlib import Path

root = Path("leaves")
for folder in sorted(root.iterdir()):
    if folder.is_dir():
        files = sorted(folder.iterdir())
        print(folder.name, len(files), "files, first:", files[0].name)
```
```output
Apple_Black_rot 36 files, first: 001.png
Apple_healthy 60 files, first: 001.png
Apple_rust 16 files, first: 001.png
Apple_scab 28 files, first: 001.png
```
**Explanation:**
- `iterdir()` gives what is inside a folder, and `is_dir()` keeps only the folders.
- `folder.name` is the name of the class.
- Healthy has 60 photos and rust has only 16: the classes are not balanced.
Always use `sorted`. The order of the files is different from one computer to another, and the class numbers must always be the same.
#### Draw the distribution
**Example 2: bars and a pie**
```python
import matplotlib.pyplot as plt

counts = {"Apple_healthy": 60, "Apple_Black_rot": 36, "Apple_scab": 28, "Apple_rust": 16}
figure, (left, right) = plt.subplots(1, 2, figsize=(11, 4))
bars = left.barh(list(counts), list(counts.values()), color="#3b7dd8")
left.bar_label(bars, padding=4)
left.invert_yaxis()
left.margins(x=0.12)
left.set_xlabel("images")
right.pie(list(counts.values()), labels=list(counts), autopct="%.0f%%")
plt.tight_layout()
plt.show()
```
```output
picture: show-how-many-images-each-class-has-2.png | bars and a pie
```
**Explanation:**
- `barh` draws horizontal bars, and `bar_label` writes the number next to each one.
- `invert_yaxis()` puts the first class on top.
- `autopct="%.0f%%"` writes the percentage on the pie, without decimals.
The subject usually asks for a pie chart and a bar chart. The bars are easier to compare. Read your subject for the exact names and options.
#### Look at the photos too
A count is not enough. Open 20 photos of each class. Look for photos in the wrong folder, black photos, copies. And ask yourself: can **I** see the difference between the classes?
### solved
The dataset is given as a path, and the program must work for `leaves` and also for `leaves/Apple_rust` alone. How do you find the images in the two cases?
```begin
from collections import Counter
from pathlib import Path

ENDINGS = {".png", ".jpg", ".jpeg"}

def count(root):
    pass          # write your code here, in place of pass


# try it
print(count("leaves"))
print(count("leaves/Apple_rust"))
```
### plan
1. **`rglob("*")`** goes through a folder and everything inside it, at any depth.
2. **Keep only the images,** with the end of the name, in small letters: `.JPG` is an image too.
3. **The class is the name of the parent folder:** `path.parent.name`.
4. **Count** with `Counter`.
### solution
```python
# the tools that we need
from collections import Counter
from pathlib import Path

# the endings of image files
ENDINGS = {".png", ".jpg", ".jpeg"}

# root is the path that the user gives
def count(root):
    # rglob looks in all the folders below. The class is the name of the folder of the
    # photo
    return Counter(p.parent.name for p in Path(root).rglob("*") if p.suffix.lower() in ENDINGS)

# the full dataset
print(count("leaves"))
# one class alone works too
print(count("leaves/Apple_rust"))
```
```output
Counter({'Apple_healthy': 60, 'Apple_Black_rot': 36, 'Apple_scab': 28, 'Apple_rust': 16})
Counter({'Apple_rust': 16})
```
### practice
1. `count_images(folder)` returns a dict: class name → number of images, in alphabetical order. Each folder directly inside `folder` is a class, even if it is empty. Count only `.png`, `.jpg` and `.jpeg` files, also in capital letters. If `folder` does not exist, raise a `FileNotFoundError`.
2. `imbalance(counts)`: the biggest class divided by the smallest one. If a class is empty, return `float("inf")`.
3. `plot_distribution(counts)` draws one bar per class, from the biggest class to the smallest, then calls `plt.show()`.
```starter
from pathlib import Path
import matplotlib.pyplot as plt

def count_images(folder):
    pass

def imbalance(counts):
    pass

def plot_distribution(counts):
    pass


counts = count_images("leaves")
print(counts)
```
```tests
import os, shutil, matplotlib.pyplot as plt
c = count_images("leaves")
assert c is not None, "count_images returns nothing yet."
assert dict(c) == {"Apple_Black_rot": 36, "Apple_healthy": 60, "Apple_rust": 16, "Apple_scab": 28}, f"The counts are not right. You have {dict(c)}."
assert list(c) == sorted(c), "The classes should be in alphabetical order. Use sorted."
shutil.rmtree("zz_set", ignore_errors=True)
for d in ("b", "a", "c"): os.makedirs("zz_set/" + d)
for f in ("b/1.png", "b/2.JPG", "b/3.jpeg", "b/notes.txt", "a/1.PNG", "readme.md", "9.png"): open("zz_set/" + f, "w").close()
c = dict(count_images("zz_set")); shutil.rmtree("zz_set")
assert "c" in c, "A folder without images is a class too, with the count 0."
assert set(c) == {"a", "b", "c"}, f"The classes should be the 3 folders a, b and c. You have {sorted(c)}."
assert c["b"] == 3, f"The folder b has 3 images (.png, .JPG, .jpeg) and one text file, but you count {c['b']}."
assert c == {"a": 1, "b": 3, "c": 0}, f"You should have a: 1, b: 3, c: 0. You have {c}."
try: count_images("no_folder_here")
except FileNotFoundError: pass
else: raise AssertionError("For a folder that does not exist, raise a FileNotFoundError.")
assert imbalance({"a": 60, "b": 15}) == 4, "imbalance should be the biggest count divided by the smallest: 60 / 15 = 4."
assert imbalance({"a": 60, "b": 0}) == float("inf"), "If a class is empty, imbalance should return float('inf')."
shown = []; real = plt.show; plt.show = lambda *a, **k: shown.append([p for ax in plt.gcf().axes for p in ax.patches]); plt.close("all")
try: plot_distribution({"x": 5, "y": 20, "z": 11})
finally: plt.show = real; plt.close("all")
assert shown, "plot_distribution should end with plt.show()."
s = [(b.get_width(), b.get_height()) for b in shown[0]]
assert len(s) == 3, f"The chart should have 3 bars, one per class. I found {len(s)}."
assert [20, 11, 5] in ([round(w, 6) for w, h in s], [round(h, 6) for w, h in s]), "The bars should go from the biggest class to the smallest one."
```
### hints
- `Path(folder).iterdir()` raises a `FileNotFoundError` for you, when you really read it.
- `sum(1 for f in d.iterdir() if f.suffix.lower() in ENDINGS)`.
- `sorted(counts, key=counts.get, reverse=True)` gives the names from the biggest class to the smallest.
### quiz
? Where are the labels in this dataset?
+ in the names of the folders
- in a CSV file
- in the pixels
@ The folders are the labels
> This is a very common format.
? Why do you always use `sorted`?
+ the class numbers must be the same on every computer
- the photos become smaller
- to remove the copies
@ Go through folders with pathlib
> The order of the files is different from one computer to another.
? You counted the images. What else do you do?
+ open some photos of each class
- start the training at once
- delete the small classes
@ Look at the photos too
> Look for photos in the wrong folder, black photos and copies.
### summary
Before the training, count the photos of each folder and look at some of them.
#### What to remember
- The name of the folder is the label.
- Use `sorted`, so each class has the same number on each computer.
- Look for wrong photos, black photos and copies.

## Balance the dataset with augmentation
### level
important
### overview
The second program: make new images for the small classes, until every class has the same number. Save them in a new folder.

Attention to the order: **first** split into training and validation, **then** augment only the training part.
### course
#### Why this order is so important
Imagine that you augment first. `001.png` goes to the training, and `001_flip.png` goes to the validation. The network already saw this leaf. Your score is 98%, but it is false. In the evaluation, with new photos, you fall to 80%.

This is a **data leak**, the same problem as in your first project.

**Example 1: the same leaf on the two sides**
```python
import random

files = [f"{i:03}.png" for i in range(100)]
augmented = files + [f.replace(".png", "_flip.png") for f in files]
random.seed(0)
random.shuffle(augmented)
validation, training = augmented[:40], augmented[40:]
seen = {f[:3] for f in training}
leaked = sum(f[:3] in seen for f in validation)
print(f"{leaked} of {len(validation)} validation images are leaves of the training")
```
```output
30 of 40 validation images are leaves of the training
```
**Explanation:**
- `{i:03}` writes the number with 3 places: 000, 001.
- We make the flips first, and then we mix and cut. This is the mistake.
- `f[:3]` is the number of the leaf. 30 of the 40 validation images show a leaf that is also in the training.
- So the score would be too good. Cut first, and then make the new images.
#### Keep the original files clean
Never write in the folder of the dataset. Make a new folder, for example `augmented/`. Then you can delete it and start again.
#### Good names
`001.png` → `001_flip.png`, `001_rotate.png`, `001_light.png`. You can see which transformation it is, and which original. The subject asks for 6 types of augmentation, for example flip, rotation, skew, shear, crop and distortion. Read your subject for its exact list.
#### How many are missing?
**Example 2: how many images to add**
```python
counts = {"Apple_Black_rot": 29, "Apple_healthy": 48, "Apple_rust": 13, "Apple_scab": 22}
target = max(counts.values())
for name, n in counts.items():
    print(f"{name:16} {n:3} + {target - n}")
```
```output
Apple_Black_rot   29 + 19
Apple_healthy     48 + 0
Apple_rust        13 + 35
Apple_scab        22 + 26
```
**Explanation:**
- `max(counts.values())` is the biggest class: 48.
- Each class needs 48 minus its own count. Rust needs 48 - 13 = 35.
If rust has 13 images and needs 35 more, each photo needs almost 3 new versions. If you must make 10 versions of each photo, the class stays poor: many images, but few different leaves.
### solved
Write a tool that makes the list of the work: which file, with which transformation, until a class is complete. Never the same pair twice.
```begin
def work_list(files, transformations, missing):
    pass          # write your code here, in place of pass


# try it
for pair in work_list(["001.png", "002.png", "003.png"], ["flip", "rotate", "light"], 5):
    print(pair)
```
### plan
1. **All the pairs** (file, transformation) are possible work.
2. **The order:** first every file with the first transformation, then every file with the second one. So all the leaves are used before one is used twice.
3. **Mix the transformations,** so that a class does not get only flips: shift the transformation by the number of the file.
4. **Cut** the list at the missing number. If there are not enough pairs, say it with an error.
### solution
```python
# files, names of the transformations, and how many images are absent
def work_list(files, transformations, missing):
    # the number of transformations
    n = len(transformations)
    # first each file one time, then again with the next transformation
    pairs = [(f, transformations[(i + turn) % n]) for turn in range(n) for i, f in enumerate(files)]
    # do we need more than what is possible?
    if missing > len(pairs):
        # say it clearly, and do not make copies
        raise ValueError(f"only {len(pairs)} different images are possible")
    # only as many as we need
    return pairs[:missing]

# an example
for pair in work_list(["001.png", "002.png", "003.png"], ["flip", "rotate", "light"], 5):
    # print each pair
    print(pair)
```
```output
('001.png', 'flip')
('002.png', 'rotate')
('003.png', 'light')
('001.png', 'rotate')
('002.png', 'light')
```
### practice
1. `split_files(folder, part=0.2, seed=0)` returns two lists of paths (texts like `leaves/Apple_rust/001.png`): training, validation. For **each class**, `round(n * part)` images go to the validation, taken at random with the seed.
2. `balance(files, output)` receives a list of paths. It copies each image into `output/<class>/`, with the same name. Then it adds transformed images to the small classes, until each class has the size of the biggest one. The new names are `<old name>_<transformation>.png`. Use at least 3 different transformations. If `output` already exists, delete it first.
```starter
import shutil
from pathlib import Path
import cv2

def split_files(folder, part=0.2, seed=0):
    pass

def balance(files, output):
    pass


parts = split_files("leaves")
print(parts)
```
```tests
import os, glob, shutil, cv2, numpy as np
from collections import Counter
r = split_files("leaves")
assert r is not None, "split_files returns nothing yet."
tr, va = [[str(p).replace("\\", "/") for p in l] for l in r]
full = sorted(glob.glob("leaves/*/*.png"))
assert sorted(tr + va) == full, "Each image should be in exactly one of the two lists, with its path like leaves/Apple_rust/001.png."
k = lambda p: p.split("/")[-2]
assert Counter(map(k, va)) == {"Apple_Black_rot": 7, "Apple_healthy": 12, "Apple_rust": 3, "Apple_scab": 6}, f"In each class, 20% should go to the validation: 7, 12, 3 and 6 images. You have {dict(Counter(map(k, va)))}."
r2 = split_files("leaves"); r3 = split_files("leaves", seed=1)
assert sorted(map(str, r2[1])) == sorted(map(str, r[1])), "The same seed should give the same split."
assert sorted(map(str, r3[1])) != sorted(map(str, r[1])), "Another seed should give another split. Are the images taken at random?"
shutil.rmtree("zz_out", ignore_errors=True); os.makedirs("zz_out/old"); open("zz_out/old/x.png", "w").close()
balance(tr, "zz_out")
new = sorted(p.replace("\\", "/") for p in glob.glob("zz_out/*/*"))
assert len(new) > 1, "balance does not write any image yet."
assert not os.path.exists("zz_out/old"), "Delete the old output folder first: it still contains files of the last run."
c = Counter(map(k, new))
assert set(c) == set(map(k, tr)), f"output should contain one folder per class. I found {sorted(c)}."
assert set(c.values()) == {48}, f"Each class should have 48 images, like the biggest one. You have {dict(c)}. If a number is too small, maybe two images have the same name."
names = {k(p) + "/" + os.path.basename(p): p for p in new}
for p in tr:
    q = names.get(k(p) + "/" + os.path.basename(p))
    assert q, f"The original {p} is not in the output folder."
    assert (cv2.imread(q) == cv2.imread(p)).all(), f"{q} is not the same image as {p}."
ori = {k(p) + "/" + os.path.basename(p)[:-4]: p for p in tr}; extra = [n for n in names if n[:-4] not in ori]; kinds = set(); used = Counter()
for n in extra:
    stem, _, kind = n[:-4].partition("_") if False else (n[:-4].rsplit("/", 1)[0] + "/" + n[:-4].rsplit("/", 1)[1].split("_", 1)[0], "", n[:-4].rsplit("/", 1)[1].partition("_")[2])
    assert stem in ori and kind, f"The name {n} is not right. It should be <old name>_<transformation>.png, with the name of a training image."
    a, b = cv2.imread(names[n]), cv2.imread(ori[stem])
    assert a is not None and a.shape == b.shape, f"{n} cannot be read, or it has another size."
    d = np.abs(a.astype(int) - b).mean()
    assert d > .5, f"{n} is the same image as the original."
    kinds.add(kind); used[stem] += 1
assert len(kinds) >= 3, f"Use at least 3 different transformations. I found {sorted(kinds)}."
rust = [v for s, v in used.items() if "rust" in s]
assert len(rust) == 13, f"Use all the 13 training images of rust to make new ones, not only {len(rust)} of them."
assert not any(os.path.basename(p)[:3] == os.path.basename(n)[:3] and k(p) == n.split("/")[0] for p in va for n in extra), "A validation image was used."
assert sorted(glob.glob("leaves/*/*.png")) == full, "You wrote files in the folder of the dataset."
shutil.rmtree("zz_out")
```
### hints
- `rng = random.Random(seed)`, then `rng.sample(files, round(len(files) * part))` for each class.
- Make a dict name → function, for example `{"flip": lambda im: cv2.flip(im, 1), ...}`, and use `work_list` from the exercise above.
- `cv2.imread` and `cv2.imwrite` both use BGR, so the colors stay right if you do not convert.
### quiz
? What do you do first?
+ split into training and validation
- make the new images
- train the network
@ Why this order is so important
> Else the same leaf can be in the two parts.
? Where do you write the new images?
+ in a new folder
- in the folder of the dataset
- in place of the originals
@ Keep the original files clean
> Then you can delete them and start again.
? You need 10 versions of each photo of rust. What is the problem?
+ many images, but few different leaves
- the disk is full
- the class becomes too big
@ How many are missing?
> The class stays poor.
### summary
Make new images for the small classes, until each class has the same number.
#### What to remember
- The order is important: split first, then augment the training part only.
- Write the new images in a new folder, and never touch the originals.
- Ten versions of one leaf are still only one leaf. Real photos are better.

## Extract features from the leaves
### level
important
### overview
The third program shows **what is interesting in a leaf**: the blurred leaf, its mask, its contour, its size, its colors. Such numbers are called **features**.

Before deep learning, this was the only way. Today it is still useful to understand your data, and as a simple model to compare with.
### course
#### From the photo to six pictures
**Example 1: six pictures from one leaf**
```python
import cv2
import matplotlib.pyplot as plt
import numpy as np

image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)
blur = cv2.GaussianBlur(image, (5, 5), 0)
saturation = cv2.cvtColor(blur, cv2.COLOR_RGB2HSV)[:, :, 1]
_, mask = cv2.threshold(saturation, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
leaf = max(contours, key=cv2.contourArea)

only_leaf = image.copy()
only_leaf[mask == 0] = 255
shape = image.copy()
cv2.drawContours(shape, [leaf], -1, (255, 0, 255), 2)
x, y, w, h = cv2.boundingRect(leaf)
cv2.rectangle(shape, (x, y), (x + w, y + h), (0, 0, 255), 2)
points = image.copy()
for px, py in leaf[:: max(1, len(leaf) // 30), 0]:
    cv2.circle(points, (int(px), int(py)), 3, (255, 0, 0), -1)

pictures = {"original": image, "blur": blur, "mask": mask, "leaf only": only_leaf, "contour and box": shape, "points on the contour": points}
figure, axes = plt.subplots(2, 3, figsize=(11, 6))
for ax, (name, picture) in zip(axes.flat, pictures.items()):
    ax.imshow(picture, cmap="gray")
    ax.set_title(name)
    ax.axis("off")
plt.show()
```
```output
picture: extract-features-from-the-leaves-1.png | six pictures from one leaf
```
**Explanation:**
- The mask separates the leaf: where it is 0, we paint the pixel white with 255.
- In `drawContours`, `-1` means all the contours, and `2` is the width of the line.
- `leaf[:: max(1, len(leaf) // 30), 0]` takes about 30 points of the contour.
- In `circle`, `-1` means: fill the circle.
Your subject shows six transformations of this kind. Many students use the library **PlantCV**, which is made for plants. It is based on OpenCV, so you already know the ideas.
#### The histogram of colors
How many pixels have each value? Count only inside the mask, or the background hides everything.

**Example 2: the colors of the leaf**
```python
import cv2
import matplotlib.pyplot as plt

image = cv2.cvtColor(cv2.imread("leaf.png"), cv2.COLOR_BGR2RGB)
saturation = cv2.cvtColor(image, cv2.COLOR_RGB2HSV)[:, :, 1]
mask = (saturation > 90).astype("uint8")
for channel, color in enumerate(["red", "green", "blue"]):
    plt.plot(cv2.calcHist([image], [channel], mask, [256], [0, 256]), color=color, label=color)
plt.xlabel("value of the pixel")
plt.ylabel("pixels")
plt.legend()
plt.show()
```
```output
picture: extract-features-from-the-leaves-2.png | the colors of the leaf
```
**Explanation:**
- `calcHist` counts how many pixels have each value, from 0 to 255.
- The mask keeps only the pixels with a strong color, so the background is not counted.
- We draw one line for each color: red, green and blue.
The small hill of red on the right comes from the brown spots.
#### A mask is not always easy
With the real photos, the shadow of the leaf can enter the mask, and the light changes. Try your program on 20 photos of each class, not only on one.
### solved
Find a rule for "brown". How many pixels of the leaf are brown, in each class?
```begin
import cv2
import numpy as np

names = ["Apple_healthy", "Apple_Black_rot", "Apple_rust", "Apple_scab"]          # leaves/Apple_rust/001.png

# write your code here
```
### plan
1. **Look at the colors.** A healthy leaf has about (72, 128, 48): the green is much bigger than the red. A brown pixel has about (150, 104, 62): the red is bigger.
2. **The rule:** red > 88% of green.
3. **Measure 15 photos of each class,** and print the mean and the median.
4. **Compare the two.** One healthy leaf is a little yellow, so the rule calls almost all of it brown. This one photo pulls the mean of the healthy class up. The median is not fooled.
5. **Read the medians.** The rule finds black rot and rust. But scab has almost nothing: its spots are **dark green**, not brown. One feature is not enough.
### solution
```python
# OpenCV, for the images
import cv2
# NumPy, for the arrays
import numpy as np

# the four classes
for name in ["Apple_healthy", "Apple_Black_rot", "Apple_rust", "Apple_scab"]:
    # the result of each photo
    shares = []
    # 15 photos of each class
    for i in range(1, 16):
        # read the photo in RGB
        image = cv2.cvtColor(cv2.imread(f"leaves/{name}/{i:03}.png"), cv2.COLOR_BGR2RGB)
        # the leaf has strong colors, the background has not
        leaf = cv2.cvtColor(image, cv2.COLOR_RGB2HSV)[:, :, 1] > 80
        # astype(int) avoids errors with small whole numbers
        red, green = image[:, :, 0].astype(int), image[:, :, 1].astype(int)
        # brown: red is almost as big as green, or bigger. Then the share of the leaf
        shares.append(((red > 0.88 * green) & leaf).sum() / leaf.sum())
    # compare the four classes
    print(f"{name:16} brown: mean {np.mean(shares):5.1%}  median {np.median(shares):5.1%}  biggest {max(shares):5.1%}")
```
```output
Apple_healthy    brown: mean  6.8%  median  0.0%  biggest 100.0%
Apple_Black_rot  brown: mean 19.0%  median 16.0%  biggest 89.1%
Apple_rust       brown: mean  6.4%  median  6.2%  biggest  8.7%
Apple_scab       brown: mean  1.5%  median  0.8%  biggest  5.6%
```
### practice
1. `leaf_features(image)` receives an RGB image and returns a dict:
   - `"leaf"`: the share of the photo that the leaf covers, from 0 to 1
   - `"width"` and `"height"`: the size of the box around the leaf, in pixels
   - `"brown"`: the share of the **leaf** pixels where red > 0.88 × green
   - `"dark"`: the share of the **leaf** pixels where the biggest channel is under 0.72 × the median of this value in the leaf
2. `is_sick(features)` returns True or False, with a simple rule that you choose. It must be right for at least 85% of new leaves. Print the features of some photos first, to find good limits.

For the mask, use the method of the lesson "Blur, mask and contours", with only the biggest zone.
```starter
import cv2
import numpy as np

def leaf_features(image):
    pass

def is_sick(features):
    pass


for name in ["Apple_healthy", "Apple_Black_rot", "Apple_rust", "Apple_scab"]:
    image = cv2.cvtColor(cv2.imread(f"leaves/{name}/001.png"), cv2.COLOR_BGR2RGB)
    print(name, leaf_features(image))
```
```tests
import numpy as np, leaf_maker as L
rng = np.random.default_rng(21); rows = [(k,) + L.leaf(k, rng) for _ in range(30) for k in sorted(L.COUNTS)]
f = leaf_features(rows[0][1])
assert f is not None, "leaf_features returns nothing yet."
assert isinstance(f, dict) and set(f) >= {"leaf", "width", "height", "brown", "dark"}, "The dict needs the keys leaf, width, height, brown and dark."
F = []; err = {k: [] for k in ("leaf", "width", "height", "brown", "dark")}
for k, im, m, s in rows:
    keep = im.copy(); f = leaf_features(im); F.append(f)
    assert (im == keep).all(), "You changed the image that you received."
    a = im.astype(int); v = a.max(2); ys, xs = np.nonzero(m)
    t = {"leaf": m.mean(), "width": xs.max() - xs.min() + 1, "height": ys.max() - ys.min() + 1, "brown": (a[..., 0] > .88 * a[..., 1])[m].mean(), "dark": (v < .72 * np.median(v[m]))[m].mean()}
    for q in t: err[q].append(abs(float(f[q]) - t[q]))
lim = {"leaf": .03, "width": 3, "height": 3, "brown": .05, "dark": .05}
say = {"leaf": "Divide the area of the mask by the number of pixels of the photo.", "width": "Use the box of the biggest contour.", "height": "Use the box of the biggest contour. The order is x, y, width, height.", "brown": "Count only inside the leaf, and divide by the area of the LEAF. Convert to int before you multiply.", "dark": "Use image.max(axis=2), and the median of the leaf pixels only."}
for q in err: assert np.median(err[q]) < lim[q], f"The feature {q} is not right: the usual error is {np.median(err[q]):.2f}. {say[q]}"
r = [is_sick(x) for x in F]
assert r[0] is not None, "is_sick returns nothing yet."
y = np.array([k != "Apple_healthy" for k, *_ in rows]); r = np.array(r, dtype=bool)
assert not r.all() and r.any(), "is_sick gives the same answer for every leaf."
h, d = (r[~y] == 0).mean(), r[y].mean()
assert (h + d) / 2 >= .85, f"is_sick finds {d:.0%} of the sick leaves, and {h:.0%} of the healthy ones. The mean should be at least 85%. Print the features and choose better limits. Use brown and dark."
```
### hints
- `inside = mask > 0`, then `values = image[inside].astype(int)`: one line per leaf pixel, with 3 columns.
- `brown = (values[:, 0] > 0.88 * values[:, 1]).mean()`. For dark: `v = values.max(axis=1)`, then compare v with `0.72 * np.median(v)`.
- `is_sick` can be `features["brown"] > a or features["dark"] > b`. Look at the healthy leaves to find a and b.
### quiz
? Why do you count the colors only inside the mask?
+ the background would hide everything
- the mask has more colors
- it is a rule of PyTorch
@ The histogram of colors
> You want the leaf, and not the table behind it.
? Your mask works on one photo. Are you finished?
+ no, try 20 photos of each class
- yes
- yes, if the photo is big
@ A mask is not always easy
> The shadow and the light change in real photos.
? What is such a feature good for today?
+ to understand the data, and as a simple model
- to replace the labels
- nothing at all
@ From the photo to six pictures
> Before deep learning, it was the only way.
### summary
Show what is interesting in a leaf: mask, contour, size, colors. These numbers help you to understand the data.
#### What to remember
- Count the colors only inside the mask, or the background hides everything.
- Test the mask on many photos of each class, and not on one.
- A simple model with these features is a good thing to compare with.

## Train the classifier
### level
important
### overview
The fourth program: read the balanced images, train the network, and save **everything** that the next program needs.

The training loop is the one of step 3. New here: you keep the best epoch, not the last one.
### course
#### The parts of the program
1. Split, then balance the training part (last two lessons)
2. Read the images: RGB, one size, from 0 to 1, shape (N, 3, H, W)
3. Create the network, the loss function and the optimizer
4. At each epoch: train, then measure on the validation part
5. Keep the weights of the best epoch
6. Save the weights **and** the names of the classes **and** the size of the images
#### Images from files, batch by batch
Here, 140 small images fit in memory. Your real dataset does not. A `Dataset` reads each file only when it is needed:

**Example 1: read the photos when we need them**
```python
from pathlib import Path
import cv2
import torch
from torch.utils.data import DataLoader, Dataset

class Leaves(Dataset):
    def __init__(self, folder, size):
        self.files = sorted(Path(folder).glob("*/*.png"))
        self.names = sorted({f.parent.name for f in self.files})
        self.size = size

    def __len__(self):
        return len(self.files)

    def __getitem__(self, i):
        path = self.files[i]
        image = cv2.cvtColor(cv2.imread(str(path)), cv2.COLOR_BGR2RGB)
        image = cv2.resize(image, (self.size, self.size), interpolation=cv2.INTER_AREA)
        return torch.tensor(image).permute(2, 0, 1).float() / 255, self.names.index(path.parent.name)

data = Leaves("leaves", 32)
images, labels = next(iter(DataLoader(data, batch_size=16, shuffle=True)))
print(len(data), data.names)
print(tuple(images.shape), labels)
```
```output
140 ['Apple_Black_rot', 'Apple_healthy', 'Apple_rust', 'Apple_scab']
(16, 3, 32, 32) tensor([1, 0, 3, 0, 0, 0, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3])
```
**Explanation:**
- `self.names` is the sorted list of the folders, so the class number is always the same.
- `__getitem__` opens one photo, resizes it, and gives the tensor and the number of its class.
- There are 140 photos. One batch has 16 of them, and each label is a number from 0 to 3.
With real photos on your computer, add `num_workers=4` to the DataLoader: other processes read the files, while the network learns.
#### The best epoch
The validation accuracy goes up and down. The last epoch is not always the best one. Keep a **copy** of the weights each time the score is better:

**Example 2: a real copy of the weights**
```python
import copy
import torch
from torch import nn

model = nn.Linear(2, 1)
not_a_copy = model.state_dict()
real_copy = copy.deepcopy(model.state_dict())
with torch.no_grad():
    model.weight += 100
print("state_dict() moves with the model:", not_a_copy["weight"])
print("deepcopy stays:                   ", real_copy["weight"])
```
```output
state_dict() moves with the model: tensor([[ 99.4348, 100.7056]])
deepcopy stays:                    tensor([[-0.5652,  0.7056]])
```
**Explanation:**
- We save the weights in two ways, then we add 100 to the weights of the model.
- `state_dict()` shows the new weights: it is a window on the model, and not a copy.
- `deepcopy` still has the old ones. This is what we want.
Without `deepcopy`, your "best weights" are always the last ones.
#### A small lie in this score
You choose the epoch **with** the validation part, so this score is a little too optimistic. For an honest number, keep a third part, the **test**, and use it one time at the end.
### solved
Save a model with everything that is needed to use it, then read it again and check that it gives the same answers.
```begin
import torch
from torch import nn

def make_network(classes):
    return nn.Sequential(nn.Conv2d(3, 8, 3), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2), nn.Flatten(), nn.Linear(8 * 15 * 15, classes))

names = ["Apple_healthy", "Apple_rust"]
model = make_network(len(names)).eval()

# write your code here
```
### plan
1. **A dict** with the weights, the names of the classes and the size.
2. **`torch.save`** writes it, `torch.load` reads it.
3. **To load:** first create the same architecture, then `load_state_dict`.
4. **`eval()`** in the two cases, then compare the scores.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn

# build the network for this number of classes
def make_network(classes):
    # one block, then the answer
    return nn.Sequential(nn.Conv2d(3, 8, 3), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2), nn.Flatten(), nn.Linear(8 * 15 * 15, classes))

# the names of the classes
names = ["Apple_healthy", "Apple_rust"]
# eval: the network is used, not trained
model = make_network(len(names)).eval()
# save the weights, and also the names and the size of the photos
torch.save({"weights": model.state_dict(), "names": names, "size": 32}, "model.pt")

# read the file again
saved = torch.load("model.pt")
# the same network, with the number of classes of the file
other = make_network(len(saved["names"]))
# put the saved weights in it
other.load_state_dict(saved["weights"])
# this one is used too, not trained
other.eval()
# one false photo with the right size
x = torch.rand(1, 3, saved["size"], saved["size"])
# no gradient is needed to use a network
with torch.no_grad():
    # the two answers must be the same
    print(model(x), other(x))
```
```output
tensor([[ 0.0533, -0.0643]]) tensor([[ 0.0533, -0.0643]])
```
### practice
1. `fit(model, X, y, X_val, y_val, epochs, rate=0.003, batch=16, seed=0)`:
   - at each epoch: training mode, shuffled batches, Adam and cross-entropy. Then evaluation mode, and the accuracy on the validation part.
   - return a list with one dict per epoch: `{"loss": mean loss, "val_accuracy": ...}` (floats)
   - at the end, the model has the weights of the **best epoch** (the first one if two are equal), and it is in evaluation mode
2. `save_model(path, model, names, size)` saves a dict with the keys `"weights"`, `"names"` and `"size"`.
```starter
import copy
import torch
from torch import nn

def fit(model, X, y, X_val, y_val, epochs, rate=0.003, batch=16, seed=0):
    pass

def save_model(path, model, names, size):
    pass


from leaf_tools import load_folder, split

X, y, names = load_folder("leaves", 32)
training, validation = split(y)
model = nn.Sequential(
    nn.Conv2d(3, 8, 3, padding=1), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(4),
    nn.Flatten(), nn.Linear(512, 4),
)
history = fit(model, X[training], y[training], X[validation], y[validation], epochs=5)
print(history)
```
```tests
import torch, os
from torch import nn
from leaf_tools import load_folder, split, accuracy
X, y, names = load_folder("leaves", 16); a, b = split(y, .3)
torch.manual_seed(3)
def net(): return nn.Sequential(nn.Conv2d(3, 8, 3, padding=1), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2), nn.Flatten(), nn.Dropout(.2), nn.Linear(512, 4))
m = net(); sizes, modes = [], []
h = m[0].register_forward_hook(lambda l, i, o: (sizes.append(len(o)), modes.append(l.training)) and None)
H = fit(m, X[a], y[a], X[b], y[b], 8, rate=.01); h.remove()
assert H is not None, "fit returns nothing yet."
assert len(H) == 8 and all(isinstance(r, dict) and set(r) >= {"loss", "val_accuracy"} for r in H), "Return a list with one dict per epoch, with the keys loss and val_accuracy."
assert all(isinstance(r["loss"], float) and isinstance(r["val_accuracy"], float) for r in H), "Save Python floats, not tensors. Use item()."
t = [s for s, k in zip(sizes, modes) if k]
assert t, "The network is never in training mode. Call model.train() at the start of each epoch."
assert max(t) == 16 and sum(t) == 8 * len(a), f"In training mode, each epoch should use the {len(a)} training images once, in batches of 16."
v = [s for s, k in zip(sizes, modes) if not k]
assert v and sum(v) >= 8 * len(b), "Measure the validation part in evaluation mode, after each epoch."
assert H[0]["loss"] > H[-1]["loss"], "The loss does not go down."
assert .3 < H[0]["loss"] < 12, "The loss is not the mean of the epoch."
assert not m.training, "At the end, the model should be in evaluation mode."
s = [r["val_accuracy"] for r in H]
assert all(0 <= q <= 1 for q in s), "The accuracy should be between 0 and 1."
got = accuracy(m, X[b], y[b])
assert abs(got - max(s)) < 1e-6, f"The best epoch has {max(s):.3f}, but the model at the end has {got:.3f}. Load the weights of the best epoch, and copy them with copy.deepcopy."
torch.manual_seed(1); m = net(); q = accuracy
G = fit(m, X[a], y[a], X[b], y[b], 6, rate=.3); s = [r["val_accuracy"] for r in G]
assert abs(accuracy(m, X[b], y[b]) - max(s)) < 1e-6, "With a very big rate, the last epoch is not the best. The model should still get the weights of the best epoch."
save_model("zz.pt", m, names, 16)
assert os.path.exists("zz.pt"), "save_model does not write the file."
d = torch.load("zz.pt"); os.remove("zz.pt")
assert set(d) >= {"weights", "names", "size"}, "The file should contain a dict with the keys weights, names and size."
assert list(d["names"]) == list(names) and d["size"] == 16, "names or size is not saved correctly."
n = net(); n.load_state_dict(d["weights"]); n.eval()
with torch.no_grad(): assert torch.allclose(n(X[:5]), m(X[:5])), "The weights in the file do not give the same answers."
```
### hints
- `torch.manual_seed(seed)` one time, then `torch.randperm(len(X))` at each epoch.
- Start with `best = -1`. After each epoch: `if accuracy > best:` keep `copy.deepcopy(model.state_dict())`.
- After the loop: `model.load_state_dict(best_weights)`, then `model.eval()`.
### quiz
? Which weights do you keep?
+ those of the best epoch, as a real copy
- those of the last epoch
- those of the first epoch
@ The best epoch
> Without `deepcopy`, your best weights are always the last ones.
? What do you save with the weights?
+ the names of the classes and the size of the images
- all the photos
- the validation accuracy of each photo
@ The parts of the program
> The next program needs them.
? Why is the validation score a little too optimistic?
+ you chose the epoch with it
- the photos are too easy
- the network saw these photos in the training
@ A small lie in this score
> A test part, used one time, is honest.
### summary
Train, measure on the validation after each epoch, and keep the best epoch. Save everything for the next program.
#### What to remember
- Use `deepcopy` for the best weights, or you keep the last ones.
- Save the weights, the names of the classes and the size of the images.
- You chose the epoch with the validation, so its score is a little too good. Only a test part is honest.

## Predict the disease of one leaf
### level
important
### overview
The last program receives one photo and says the name of the disease. It must do **exactly** the same preparation as the training.

Most of the bugs here give no error. The program runs, but the answers are bad.
### course
#### The same preparation, step by step
| Step | If you forget it |
|---|---|
| BGR → RGB | orange rust becomes blue |
| the same size | an error, or other answers |
| divide by 255 | the numbers are 255 times too big |
| `permute` to (3, H, W) | an error, or a destroyed image |
| add the batch axis | an error about the shape |
| `model.eval()` | the batch norm uses this one photo |

The best solution: **one function**, imported by the two programs. Then they cannot be different.
#### From scores to a probability
**Example: the name and the probability**
```python
import torch

names = ["Black_rot", "healthy", "rust", "scab"]
scores = torch.tensor([[0.3, 4.1, 1.2, 2.0]])
probabilities = torch.softmax(scores, dim=1)[0]
best = int(probabilities.argmax())
print(names[best], f"{probabilities[best].item():.1%}")
```
```output
healthy 83.3%
```
**Explanation:**
- `softmax` changes the 4 scores into probabilities. `[0]` takes the first photo.
- `argmax` gives the position of the biggest one: 1, so healthy.
- `.1%` writes 0.833 as 83.3%.
#### Be careful with this number
98% does not mean "right 98 times out of 100". Networks are often too sure. And if you give a photo of a cat, the network still answers one of the 4 diseases: it has no answer "I do not know".
#### Show the result
The subject asks for the original photo, the transformed photo, and the prediction. Put the two photos side by side, and the name of the class under them. Read your subject for the exact form.
### solved
A photo goes into a small network in two ways: once prepared correctly, and once with BGR. How different are the answers?
```begin
import torch
from torch import nn
from leaf_tools import accuracy, load_folder, train

torch.manual_seed(0)
X, y, names = load_folder("leaves", 32)

# write your code here
```
### plan
1. **Train quickly** on the leaves, with RGB.
2. **Take the photos of rust.** Their orange spots become blue in BGR.
3. **Compare the accuracy** with the right channels and with the exchanged channels.
4. **No error appears.** Only the accuracy tells you that something is wrong.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn
from leaf_tools import accuracy, load_folder, train

# the same random numbers each time
torch.manual_seed(0)
# the photos as tensors, in RGB
X, y, names = load_folder("leaves", 32)
# two blocks, then the answer for 4 classes
model = nn.Sequential(
    nn.Conv2d(3, 8, 3, padding=1), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2),
    nn.Conv2d(8, 16, 3, padding=1), nn.BatchNorm2d(16), nn.ReLU(), nn.MaxPool2d(2),
    nn.Flatten(), nn.Linear(1024, 4),
)
# train it
train(model, X, y, epochs=12)
# prepared in the right way
print("with RGB:", round(accuracy(model, X, y), 2))
# flip(1) turns the channels around: RGB becomes BGR
print("with BGR:", round(accuracy(model, X.flip(1), y), 2))
```
```output
with RGB: 0.74
with BGR: 0.43
```
These are the training photos, so the first number is too optimistic. Here we only compare the two.
### practice
`Net(classes)` is the network of the training. The file of the model is a dict with the keys `"weights"`, `"names"` and `"size"`, as in the last lesson.

1. `prepare(path, size)` reads a photo and returns a tensor of the shape (1, 3, size, size): RGB, resized with `cv2.INTER_AREA`, float from 0 to 1. If the file cannot be read as an image, raise a `ValueError` with the path in the message.
2. `load_model(path)` returns `(model, names, size)`, with the model ready to predict.
3. `predict(photo_path, model_path)` returns `(name, probability)`: the name of the class, and a float from 0 to 1.
```starter
import cv2
import torch
from torch import nn

class Net(nn.Module):
    def __init__(self, classes):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(3, 8, 3, padding=1), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(8, 16, 3, padding=1), nn.BatchNorm2d(16), nn.ReLU(),
        )
        self.fc = nn.Linear(16, classes)

    def forward(self, x):
        return self.fc(self.features(x).mean(dim=(2, 3)))

def prepare(path, size):
    pass

def load_model(path):
    pass

def predict(photo_path, model_path):
    pass


names = ["Apple_Black_rot", "Apple_healthy", "Apple_rust", "Apple_scab"]
torch.save({"weights": Net(4).state_dict(), "names": names, "size": 32}, "model.pt")
print(predict("leaves/Apple_rust/001.png", "model.pt"))
```
```tests
import cv2, os, torch, numpy as np
from torch import nn
p = "leaves/Apple_rust/003.png"
r = prepare(p, 24)
assert r is not None, "prepare returns nothing yet."
assert tuple(r.shape) == (1, 3, 24, 24), f"prepare should return the shape (1, 3, 24, 24), but it returns {tuple(r.shape)}."
im = cv2.resize(cv2.imread(p)[:, :, ::-1].copy(), (24, 24), interpolation=cv2.INTER_AREA)
w = torch.tensor(im).permute(2, 0, 1).float()[None] / 255
assert r.dtype == torch.float32 and r.max() <= 1, "The values should be float32, from 0 to 1."
assert not torch.allclose(r, w.flip(1), atol=.01), "The channels are in the order BGR. Convert to RGB."
assert torch.allclose(r, w, atol=.01), "The values are not right. Check the resize (INTER_AREA) and the order of the axes (permute)."
open("zz_text.png", "w").write("not an image")
for bad in ("zz_text.png", "zz_nothing.png"):
    try: prepare(bad, 24)
    except ValueError as e: assert bad in str(e), "Put the path in the message of the ValueError."
    except Exception as e: raise AssertionError(f"For a file that is not an image, raise a ValueError. Now there is a {type(e).__name__}. cv2.imread returns None.") from None
    else: raise AssertionError("For a file that is not an image, raise a ValueError.")
os.remove("zz_text.png")
torch.manual_seed(5); m = Net(3); m.train()
from leaf_tools import load_folder
X, y, _ = load_folder("leaves", 24)
for _ in range(15): m(X[torch.randperm(140)[:32]])
with torch.no_grad(): m.fc.weight *= 12
m.eval(); N = ["one", "two", "three"]
torch.save({"weights": m.state_dict(), "names": N, "size": 24}, "zz.pt")
l = load_model("zz.pt")
assert l is not None, "load_model returns nothing yet."
assert len(l) == 3 and list(l[1]) == N and l[2] == 24, "load_model should return (model, names, size), read from the file."
assert not l[0].training, "The model should be in evaluation mode. Call model.eval()."
seen = set()
for q in ("leaves/Apple_rust/003.png", "leaves/Apple_healthy/004.png", "leaves/Apple_Black_rot/005.png", "leaves/Apple_scab/006.png"):
    im = cv2.resize(cv2.imread(q)[:, :, ::-1].copy(), (24, 24), interpolation=cv2.INTER_AREA)
    with torch.no_grad(): s = torch.softmax(m(torch.tensor(im).permute(2, 0, 1).float()[None] / 255), 1)[0]
    r = predict(q, "zz.pt")
    assert r is not None, "predict returns nothing yet."
    assert isinstance(r, tuple) and len(r) == 2 and isinstance(r[0], str), "predict should return a tuple: (name, probability)."
    assert r[0] == N[int(s.argmax())], f"The class is not right for {q}: {r[0]} instead of {N[int(s.argmax())]}. Did you load the weights?"
    assert isinstance(r[1], float) and abs(r[1] - s.max().item()) < .01, f"The probability should be {s.max().item():.3f}, but it is {r[1]}. Use softmax, and return a Python float."
os.remove("zz.pt")
```
### hints
- `cv2.imread(path)` returns `None` if it cannot read the file. Test this first.
- `model = Net(len(saved["names"]))`, then `model.load_state_dict(saved["weights"])`, then `model.eval()`.
- In `predict`: `with torch.no_grad():`, then `torch.softmax(scores, dim=1)[0]`.
### quiz
? How do you make sure that the preparation is the same as in the training?
+ one function that both programs import
- write it again from memory
- use a smaller photo
@ The same preparation, step by step
> Then the two cannot be different.
? You give a photo of a cat. What does the network say?
+ one of the 4 diseases
- "I do not know"
- "cat"
@ Be careful with this number
> It can only choose one of its classes.
? The network says 98%. What does it mean?
+ not much about being right, networks are often too sure
- it is right 98 times out of 100
- 98% of the leaf is sick
@ Be careful with this number
> Be careful with this number.
### summary
Prepare the photo exactly like in the training, then take the class with the biggest score.
#### What to remember
- Use one function for the preparation, and import it in the two programs.
- The network always answers one of its classes, also for a photo of a cat.
- 98% does not mean that it is right. Networks are often too sure.

## Pass 90% accuracy on validation images
### level
important
### overview
The goal of the project: more than 90% right answers on photos that the network never saw. For the real project, the subject asks for a validation part of at least 100 images. Check your subject.

Here you put everything together, and your model is tested on leaves that are in no folder.
### course
#### A method, not luck
Do not change things at random. Compare the **training** and the **validation** accuracy:

| Training | Validation | The problem | What to do |
|---|---|---|---|
| 70% | 68% | the network did not learn enough | more epochs, a bigger network, another rate |
| 99% | 80% | overfitting | augmentation, more photos, dropout |
| 95% | 94% | none | stop, and save the model |
| 60% | 85% | strange | look for a bug, for example no `eval()` |
#### Look at the errors
The confusion matrix shows which classes are exchanged:

**Example: which classes are mixed?**
```python
import numpy as np

names = ["rot", "healthy", "rust", "scab"]
truth = np.array([0] * 7 + [1] * 12 + [2] * 3 + [3] * 6)
guess = np.array([0] * 7 + [1] * 12 + [2, 2, 0] + [3, 3, 3, 3, 1, 1])
matrix = np.zeros((4, 4), dtype=int)
np.add.at(matrix, (truth, guess), 1)
print("lines: truth, columns: guess")
print(names)
print(matrix)
print("accuracy:", round(np.trace(matrix) / matrix.sum(), 3))
```
```output
lines: truth, columns: guess
['rot', 'healthy', 'rust', 'scab']
[[ 7  0  0  0]
 [ 0 12  0  0]
 [ 1  0  2  0]
 [ 0  2  0  4]]
accuracy: 0.893
```
**Explanation:**
- Each row is the truth, and each column is the guess.
- `np.add.at(matrix, (truth, guess), 1)` adds 1 in the right place for each photo.
- Last row: 4 scabs are found, and 2 are seen as healthy.
- `np.trace` adds the numbers from the top left to the bottom right: 25 right answers of 28 give 0.893.
Here, 2 leaves with scab are seen as healthy. So look at these 2 photos. Are the spots too small after the resize? Then use bigger images.
#### How sure is your score?
With 28 validation photos, one photo is 3.6%. With 100 photos, 90% can easily be 85% or 95% with other photos. This is why the subject asks for many images.
#### Ideas, in this order
1. Check the data and the preparation: show 10 images just before they enter the network
2. Augmentation, and enough epochs for it
3. A smaller learning rate at the end of the training
4. A better network: batch norm, one more block
5. Transfer learning, if your subject allows it
#### For the evaluation
Your repository usually contains a **signature** (sha1) of the zip file with your dataset and your model, and not the zip itself. If one byte changes, the signature is different. Make it at the very end, and keep a copy of the file.
### solved
Which size of image is needed? Look at the smallest thing that is important.
```begin
import cv2
import numpy as np

sizes = [64, 32, 16, 8]          # try them on leaves/Apple_rust/001.png and the others

# write your code here
```
### plan
1. **The smallest sign** is a rust spot. On a photo of 64 × 64, it is about 2 to 5 pixels wide.
2. **At 32 × 32,** it is still 1 or 2 pixels. At 16 × 16, it is about 1 pixel or less, mixed with the green.
3. **Measure:** how strong is the orange that stays, at each size?
4. **Choose** the smallest size where the sign is still clear. Small images are much faster: half the size means 4 times fewer pixels.
### solution
```python
# OpenCV, for the images
import cv2
# NumPy, for the arrays
import numpy as np

# the sizes to test
for size in (64, 32, 16, 8):
    # the result of each photo
    strongest = []
    # 16 photos with rust
    for i in range(1, 17):
        # read the photo in RGB
        image = cv2.cvtColor(cv2.imread(f"leaves/Apple_rust/{i:03}.png"), cv2.COLOR_BGR2RGB)
        # make it smaller
        small = cv2.resize(image, (size, size), interpolation=cv2.INTER_AREA).astype(int)
        strongest.append((small[:, :, 0] - small[:, :, 1]).max())      # red minus green
    # when the photo is too small, the orange disappears
    print(f"{size:2} x {size:2}: strongest orange {np.mean(strongest):.0f}")
```
```output
64 x 64: strongest orange 95
32 x 32: strongest orange 88
16 x 16: strongest orange 44
 8 x  8: strongest orange 4
```
### practice
Build your complete training. Everything is allowed that you learned, but write the training loop yourself (no `leaf_tools`).

1. `prepare_images(images)`: from a NumPy array (N, 64, 64, 3), `uint8`, RGB, to the tensor that your network wants. You choose the size.
2. `train_leaves(folder)` reads the photos of the folder, trains a network, and returns it in evaluation mode. The classes are in alphabetical order.
3. Your program must end with a variable `model`: the trained network.

The test makes 160 new leaves and calls `model(prepare_images(images))`. You need **more than 90%**. The training and the test together have 20 seconds, so stay under 12 seconds.
```starter
import glob
import os
import cv2
import numpy as np
import torch
from torch import nn

def prepare_images(images):
    pass

def train_leaves(folder):
    pass


model = train_leaves("leaves")
```
```tests
import re, torch, numpy as np, leaf_maker as L
assert not re.search(r"leaf_maker|leaf_tools", code), "Write the training loop yourself, without leaf_tools, and use only the photos of the folder."
assert "model" in globals() and model is not None, "train_leaves returns nothing yet."
assert isinstance(model, torch.nn.Module), "train_leaves should return the trained network."
assert not model.training, "Return the network in evaluation mode: model.eval()."
im, y, names = L.new_leaves(40, 2027); keep = im.copy()
x = prepare_images(im)
assert x is not None, "prepare_images returns nothing yet."
assert isinstance(x, torch.Tensor) and x.ndim == 4 and x.shape[:2] == (160, 3), f"prepare_images should return the shape (160, 3, size, size), but it returns {tuple(np.shape(x))}."
assert (im == keep).all(), "You changed the images that you received."
with torch.no_grad(): s = model(x)
assert s.shape == (160, 4), f"The network should return (160, 4), but it returns {tuple(s.shape)}."
g = s.argmax(1).numpy(); acc = (g == y).mean()
part = ", ".join(f"{n[6:]} {(g[y == i] == i).mean():.0%}" for i, n in enumerate(names))
assert acc > .9, f"Accuracy on 160 new leaves: {acc:.1%}. You need more than 90%. By class: {part}."
```
### hints
- Images of 32 × 32 and three blocks (8, 16, 16 filters: convolution, batch norm, ReLU, max pooling), then a flatten and a Linear layer, are enough.
- Augment each batch on the tensor: `x.flip(3)` is a mirror, `x.flip(2)` is up and down, `x.permute(0, 1, 3, 2)` exchanges the two directions. Use them at random, one time out of two.
- About 24 epochs with Adam and a rate of 0.003. Divide the rate by 6 after 16 epochs: `for group in optimizer.param_groups: group["lr"] /= 6`.
### quiz
? Training 99% and validation 80%. What do you do?
+ augmentation or dropout
- a bigger network
- more epochs
@ A method, not luck
> This is overfitting.
? Which picture shows the classes that are exchanged?
+ the confusion matrix
- the learning curve
- the pie chart
@ Look at the errors
> Then look at exactly these photos.
? With 28 validation photos, one photo changes the score by 3.6%. What do you conclude?
+ use many more photos
- the model is bad
- the score is exact
@ How sure is your score?
> This is why the subject asks for many images.
### summary
Look at the curves and at the mistakes, find the reason, and change one thing.
#### What to remember
- Training high and validation low: augmentation, dropout or more photos.
- The confusion matrix shows which classes are exchanged. Open these photos.
- With few validation photos, the score moves by luck. Use at least 100.
