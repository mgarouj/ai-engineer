# Leaffliction :: Working with real data

## Class imbalance
### level
important
### overview
The data is **imbalanced** when some classes have many more examples than others. In a real dataset of leaves, there can be 1600 healthy ones and only 275 with rust.

The network learns the big classes and forgets the small ones. And the accuracy does not show it.
### course
#### Why does the network do this?
The loss is a mean over all the examples. If rust is only 10% of the photos, always saying "not rust" costs very little.

**Example 1: a good accuracy that hides a problem**
```python
import numpy as np

counts = {"healthy": 60, "Black_rot": 36, "scab": 28, "rust": 16}
total = sum(counts.values())
for name, n in counts.items():
    print(f"{name:10} {n:3}  {n / total:.0%}")

right = {"healthy": 60, "Black_rot": 34, "scab": 26, "rust": 0}
print("accuracy:", round(sum(right.values()) / total, 2))
recalls = [right[k] / counts[k] for k in counts]
print("mean recall:", round(float(np.mean(recalls)), 2))
```
```output
healthy     60  43%
Black_rot   36  26%
scab        28  20%
rust        16  11%
accuracy: 0.86
mean recall: 0.72
```
**Explanation:**
- `.0%` writes a part as a percentage: 60 / 140 = 43%.
- This model never says rust, but its accuracy is still 86%.
- The recall of rust is 0, so the mean recall is only 72%. This number shows the problem.
86% looks good, but every plant with rust is missed. So look at the **recall of each class**, or at their mean, also called balanced accuracy.
#### Three solutions
| Solution | How | Attention |
|---|---|---|
| Collect more photos | the best one | slow and expensive |
| **Oversampling** | show the photos of the small classes many times | the network can learn these few photos by heart |
| **Augmentation** | make new versions of the small classes | the topic of the next lesson |
| **Class weights** | an error on a small class costs more | the loss is less stable |

Undersampling, which means throwing away photos of the big classes, is also possible. But you lose data.
#### Class weights in PyTorch
A common formula: `weight = total / (number of classes × count)`. A class with an average size gets 1.

**Example 2: a weight for each class**
```python
import torch
from torch import nn

counts = torch.tensor([60., 36, 28, 16])
weights = counts.sum() / (len(counts) * counts)
print(weights)
loss_function = nn.CrossEntropyLoss(weight=weights)
```
```output
tensor([0.5833, 0.9722, 1.2500, 2.1875])
```
**Explanation:**
- For healthy: 140 / (4 × 60) = 0.58. For rust: 140 / (4 × 16) = 2.19.
- So a mistake on rust costs almost 4 times more than a mistake on healthy.
- We give these weights to the loss function.
#### Only in the training
Balance the **training** part. Do not touch the validation part: it must look like the real world. And cut the data **before** the oversampling. If not, copies of the same photo are in the two parts, and your score is false.
### solved
A dataset has 900 healthy leaves and 100 sick ones. What accuracy do you get with a model that always says "healthy"? What are the class weights?
```begin
counts = [900, 100]

# write your code here
```
### plan
1. **Always healthy:** 900 right answers of 1000, so 90%. Without learning anything.
2. **Recalls:** 1.0 for healthy and 0.0 for sick, so the mean is 0.5. This is the score of a coin.
3. **Weights:** 1000 / (2 × 900) = 0.56 and 1000 / (2 × 100) = 5.
4. **So** an error on a sick leaf costs 9 times more.
### solution
```python
# healthy, sick
counts = [900, 100]
# all the photos
total = sum(counts)
# 90%, and it finds no sick leaf
print("always healthy:", counts[0] / total)
# the rare class gets the bigger weight
print("weights:", [round(total / (len(counts) * n), 2) for n in counts])
```
```output
always healthy: 0.9
weights: [0.56, 5.0]
```
### practice
`labels` is a NumPy array of class numbers: 0, 1, 2... Each class has at least one example.

1. `class_weights(labels)` returns an array with one weight per class, with the formula of the course.
2. `oversample(labels, seed=0)` returns an array of **positions**. Every original position is there. The small classes get more positions, taken at random in their own class, until each class has the size of the biggest one. Shuffle the result.
3. `mean_recall(labels, guesses)` returns the mean of the recalls of the classes.
```starter
import numpy as np

def class_weights(labels):
    pass

def oversample(labels, seed=0):
    pass

def mean_recall(labels, guesses):
    pass


labels = np.array([0, 0, 0, 0, 0, 1, 1, 2])
print(class_weights(labels))
print(oversample(labels))
print(mean_recall(labels, np.zeros(8, dtype=int)))
```
```tests
import numpy as np
y = np.array([0] * 30 + [1] * 12 + [2] * 6); np.random.default_rng(0).shuffle(y); keep = y.copy()
w = class_weights(y)
assert w is not None, "class_weights returns nothing yet."
assert np.shape(w) == (3,), f"class_weights should return one weight per class, so 3. You have the shape {np.shape(w)}."
assert np.allclose(w, [48 / 90, 48 / 36, 48 / 18]), f"The weights should be {np.round([48 / 90, 48 / 36, 48 / 18], 3)}, but you have {np.round(np.asarray(w, dtype=float), 3)}."
o = oversample(y)
assert o is not None, "oversample returns nothing yet."
o = np.asarray(o)
assert o.dtype.kind in "iu" and o.max() < 48 and o.min() >= 0, "oversample should return positions in labels (ints), not the labels."
assert set(o.tolist()) == set(range(48)), "Each original position must be in the result at least one time."
c = np.bincount(y[o])
assert (c == 30).all(), f"Each class should have 30 positions, like the biggest one. You have {c.tolist()}."
assert np.bincount(o)[y == 0].max() == 1, "The positions of the biggest class should appear only once."
assert not (np.diff(y[o]) >= 0).all() and not np.array_equal(o[:48], np.arange(48)), "Shuffle the result: all the copies are at the end."
assert np.array_equal(o, oversample(y)) and not np.array_equal(o, oversample(y, seed=1)), "The same seed should give the same result, and another seed another result."
g = y.copy(); g[np.flatnonzero(y == 2)[:3]] = 0
r = mean_recall(y, g)
assert r is not None, "mean_recall returns nothing yet."
assert abs(r - (1 + 1 + .5) / 3) < 1e-9, f"The recalls are 1, 1 and 0.5, so the mean is 0.833. You have {r:.3f}. This is not the accuracy."
assert abs(mean_recall(y, np.zeros(48, int)) - 1 / 3) < 1e-9, "Always saying 0 should give 1/3."
assert (y == keep).all(), "You changed labels."
```
### hints
- `np.bincount(labels)` counts each class number.
- For one class: `places = np.flatnonzero(labels == c)`, then `rng.choice(places, biggest - len(places))`.
- `(guesses[labels == c] == c).mean()` is the recall of the class c.
### quiz
? The accuracy is 86%, but all the leaves with rust are missed. What do you look at?
+ the recall of each class
- the training time
- the size of the images
@ Why does the network do this?
> A mean over all the photos hides the small classes.
? What do class weights change?
+ an error on a small class costs more
- the small class gets more photos
- the big class is removed
@ Class weights in PyTorch
> A class with an average size has a weight of 1.
? Which part do you balance?
+ only the training part
- only the validation part
- both parts
@ Only in the training
> The validation must look like the real world.
### summary
When one class has many more photos than another, the network forgets the small class. And the accuracy hides it.
#### What to remember
- Look at the recall of **each** class.
- Repair it with class weights, by showing the small classes more often, or with augmentation.
- Balance the training part only. The validation stays like the real world.

## Data augmentation
### level
important
### overview
**Data augmentation** makes new training images from the ones that you have: turn them, mirror them, change the light. The label stays the same.

A leaf with rust is still a leaf with rust when you turn it. The network sees more variety, so it overfits less.
### course
#### The classic transformations
**Example: seven versions of one photo**
```python
import cv2
import matplotlib.pyplot as plt
import numpy as np

image = cv2.cvtColor(cv2.imread("leaves/Apple_Black_rot/002.png"), cv2.COLOR_BGR2RGB)
height, width = image.shape[:2]
center = (width / 2, height / 2)

def move(matrix):
    return cv2.warpAffine(image, matrix, (width, height), borderMode=cv2.BORDER_REPLICATE)

versions = {
    "original": image,
    "flip": image[:, ::-1],
    "rotate 30": move(cv2.getRotationMatrix2D(center, 30, 1)),
    "zoom": move(cv2.getRotationMatrix2D(center, 0, 1.4)),
    "shear": move(np.float32([[1, 0.25, -8], [0, 1, 0]])),
    "light": cv2.convertScaleAbs(image, alpha=1.3),
    "blur": cv2.GaussianBlur(image, (5, 5), 0),
}
figure, axes = plt.subplots(1, 7, figsize=(14, 2.3))
for ax, (name, version) in zip(axes, versions.items()):
    ax.imshow(version)
    ax.set_title(name)
    ax.axis("off")
plt.show()
```
```output
picture: data-augmentation-1.png | seven versions of one photo
```
**Explanation:**
- `image[:, ::-1]` reads the columns from right to left: a mirror.
- `getRotationMatrix2D(center, 30, 1)` turns the photo by 30 degrees. With 0 degrees and 1.4, it only zooms.
- `alpha=1.3` makes each pixel 1.3 times lighter.
- It is still the same leaf with the same disease, so the class does not change.
`warpAffine` moves the pixels with a small matrix. `BORDER_REPLICATE` fills the empty corners with the color of the border. Without it, the corners are black, and the network could learn "black corner = augmented class".
#### Does the label stay right?
Ask this question for **each** transformation:

- A mirror is fine for leaves. For letters it is wrong: b becomes d.
- Changing the light is fine. Changing the **color** too much is dangerous here: orange spots are the sign of rust.
- A strong zoom can cut the spots out. Then the leaf looks healthy, but the label says sick.
#### On the fly, or in files?
- **On the fly:** a new random version at each epoch, in the Dataset. The disk stays small, and the network never sees exactly the same photo.
- **In files:** you make the images one time and save them. Your project asks for this, to balance the classes.
#### The two rules
1. Only the **training** images. Never the validation images.
2. Cut the data first, then augment. Two versions of the same leaf in the two parts is a data leak.
### solved
Show the effect: train the same network with and without augmentation, on 70 photos, and test on the other 70.
```begin
import numpy as np
import torch
from torch import nn
from leaf_tools import accuracy, load_folder, train

def block(a, b):
    return nn.Sequential(nn.Conv2d(a, b, 3, padding=1), nn.BatchNorm2d(b), nn.ReLU(), nn.MaxPool2d(2))

X, y, names = load_folder("leaves", 32)
order = np.random.default_rng(0).permutation(len(X))
few, others = torch.tensor(order[:70]), torch.tensor(order[70:])

# write your code here
```
### plan
1. **Few photos,** so the network overfits easily.
2. **The same start** for both: the same seed, the same number of epochs.
3. **Compare the training and the validation accuracy.** Without augmentation, the gap should be bigger.
4. **One run is not a proof.** So I ran it with 4 seeds. The table is under the code.
### solution
```python
# NumPy, for the arrays
import numpy as np
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn
from leaf_tools import accuracy, load_folder, train

# one block of the network
def block(a, b):
    # filter, normalize, activate, divide the size by 2
    return nn.Sequential(nn.Conv2d(a, b, 3, padding=1), nn.BatchNorm2d(b), nn.ReLU(), nn.MaxPool2d(2))

# the photos as tensors
X, y, names = load_folder("leaves", 32)
# mix the positions
order = np.random.default_rng(0).permutation(len(X))
# 70 photos to train, 70 to test
few, others = torch.tensor(order[:70]), torch.tensor(order[70:])
# without, then with augmentation
for augment in (False, True):
    # the same start for both
    torch.manual_seed(0)
    # three blocks, then the answer for 4 classes
    model = nn.Sequential(block(3, 8), block(8, 16), block(16, 16), nn.Flatten(), nn.Linear(256, 4))
    # train it
    train(model, X[few], y[few], epochs=25, augment=augment)
    # accuracy on the photos it knows, and on the others
    a, b = accuracy(model, X[few], y[few]), accuracy(model, X[others], y[others])
    # compare the two lines
    print(f"augmentation {augment!s:5}  training {a:.2f}  others {b:.2f}")
```
```output
augmentation False  training 1.00  others 0.67
augmentation True   training 0.83  others 0.74
```
The accuracy on the other photos, for the seeds 0, 1, 2 and 3:

| | 25 epochs | 70 epochs |
|---|---|---|
| without augmentation | 0.67, 0.79, 0.67, 0.74 | 0.73, 0.81, 0.77, 0.79 |
| with augmentation | 0.74, 0.89, 0.87, 0.91 | 0.97, 0.99, 1.00, 1.00 |

Two things to learn. Without augmentation, the training accuracy is quickly 1.00, and more epochs help only a little: there is nothing new to see. With augmentation, the training is **harder**, so it needs **more epochs**. If you stop too early, you may think that augmentation does not help.
### practice
The images are RGB, `uint8`, with the shape (height, width, 3). Never change the image that you receive.

1. `flip(image)`: left and right exchanged. Return a copy.
2. `rotate(image, angle)`: turn around the center, in degrees, with the same size at the end. No black corners.
3. `light(image, factor)`: multiply by the factor, without going past 255. Return `uint8`.
4. `augment(image, rng)`: a random mix. Flip one time out of two, an angle between −25 and 25, and a factor between 0.8 and 1.2. Use only `rng` for the random numbers.
```starter
import cv2
import numpy as np

def flip(image):
    pass

def rotate(image, angle):
    pass

def light(image, factor):
    pass

def augment(image, rng):
    pass


image = cv2.imread("leaves/Apple_rust/001.png")
rng = np.random.default_rng(0)
print(augment(image, rng))
```
```tests
import numpy as np, cv2
im = cv2.imread("leaves/Apple_rust/002.png"); keep = im.copy()
f = flip(im)
assert f is not None, "flip returns nothing yet."
assert f.shape == im.shape and (f == im[:, ::-1]).all(), "flip should exchange left and right. Is it up and down now?"
assert not np.shares_memory(f, im), "flip should return a copy."
r = rotate(im, 90)
assert r is not None, "rotate returns nothing yet."
assert r.shape == im.shape and r.dtype == np.uint8, f"rotate should keep the shape {im.shape} and uint8."
t = np.zeros((41, 41, 3), np.uint8) + 90; t[20, 30:36] = 255
q = rotate(t, 90)
assert q[5:12, 20].max() > 200 or q[29:36, 20].max() > 200, "The image does not turn around its center."
assert np.abs(rotate(im, 0).astype(int) - im).max() <= 1, "With an angle of 0, the image should not change."
w = np.full((40, 60, 3), 200, np.uint8)
assert w.shape == rotate(w, 30).shape, "rotate should also keep the size of an image that is not a square. warpAffine wants (width, height)."
assert rotate(w, 30).min() > 150, "The corners are black after a rotation. Use borderMode=cv2.BORDER_REPLICATE."
l = light(im, 1.5)
assert l is not None, "light returns nothing yet."
assert l.dtype == np.uint8 and np.abs(l.astype(int) - np.minimum(im.astype(float) * 1.5, 255)).max() <= 1, "light should multiply, and stop at 255. A light pixel became dark?"
a = [augment(im, np.random.default_rng(s)) for s in range(40)]
assert a[0] is not None, "augment returns nothing yet."
assert all(x.shape == im.shape and x.dtype == np.uint8 for x in a), "augment should keep the shape and uint8."
assert len({x.tobytes() for x in a}) > 30, "augment should give another image for almost each random generator."
assert (augment(im, np.random.default_rng(3)) == a[3]).all(), "With the same rng, augment should give the same image. Use rng for every random number."
m = np.array([x.mean() for x in a]) / im.mean()
assert m.min() < .92 and m.max() > 1.08 and m.min() > .7 and m.max() < 1.3, "The light should change by a factor between 0.8 and 1.2."
half = np.full((40, 40, 3), 60, np.uint8); half[:, 30:] = 200
n = sum(augment(half, np.random.default_rng(s))[20, :8].mean() > 120 for s in range(60))
assert 15 < n < 45, f"The flip should happen about one time out of two. In 60 tries, I saw it {n} times."
assert (im == keep).all(), "You changed the image that you received."
```
### hints
- `image[:, ::-1].copy()`.
- `cv2.getRotationMatrix2D((width / 2, height / 2), angle, 1)`, then `cv2.warpAffine(image, matrix, (width, height), borderMode=cv2.BORDER_REPLICATE)`.
- `if rng.random() < 0.5: image = flip(image)`, then `rng.uniform(-25, 25)`.
### quiz
? Which transformation is dangerous for rust, which has orange spots?
+ changing the color a lot
- a mirror
- a small rotation
@ Does the label stay right?
> Always ask: does the label stay right?
? What is the advantage of augmentation on the fly?
+ a new random version at each epoch
- the validation is easier
- the images are saved on the disk
@ On the fly, or in files?
> The network almost never sees exactly the same photo.
? When do you augment?
+ after the split, only the training images
- before the split
- after the split, all the images
@ The two rules
> Two versions of one leaf in the two parts is a leak.
### summary
Make new training images by small changes: turn, mirror, change the light. The label stays the same.
#### What to remember
- It helps against overfitting, because the network almost never sees the same photo two times.
- Ask for each change: is the label still right? For rust, do not change the color a lot.
- Split first. Then augment only the training part.

## Experiment tracking
### level
important
### overview
You will train the network 20 or 50 times, with other sizes, rates and augmentations. After two days, you do not know any more which run gave 91%.

**Experiment tracking** means: for each run, save the settings and the result. Always, and by program, not by hand.
### course
#### What to save
| Save | Why |
|---|---|
| all the settings: rate, batch, epochs, size, seed | to do the same run again |
| the results: loss and accuracy, training and validation | to compare |
| the time and the date | a slow model can be a bad choice |
| the file of the weights | to use the best model |
| the version of the code (git commit) | the code changes too |
#### The simplest way: one line per run
The format **JSON Lines** has one JSON object on each line. To add a run, open the file with `"a"` (append): the old lines stay.

**Example 1: one line for each run**
```python
import json

runs = [
    {"rate": 0.01, "epochs": 20, "augment": False, "val_accuracy": 0.82},
    {"rate": 0.003, "epochs": 20, "augment": False, "val_accuracy": 0.86},
    {"rate": 0.003, "epochs": 20, "augment": True, "val_accuracy": 0.93},
]
for run in runs:
    with open("runs.jsonl", "a") as f:
        f.write(json.dumps(run) + "\n")

print(open("runs.jsonl").read())
```
```output
{"rate": 0.01, "epochs": 20, "augment": false, "val_accuracy": 0.82}
{"rate": 0.003, "epochs": 20, "augment": false, "val_accuracy": 0.86}
{"rate": 0.003, "epochs": 20, "augment": true, "val_accuracy": 0.93}
```
**Explanation:**
- `json.dumps(run)` changes the dict into a text, and `"\n"` goes to the next line.
- `"a"` adds at the end, so the old runs stay.
- `False` of Python becomes `false` in JSON.
#### Read them with Pandas
**Example 2: the best run on top**
```python
import json
import pandas as pd

rows = [{"rate": 0.01, "augment": False, "val_accuracy": 0.82}, {"rate": 0.003, "augment": True, "val_accuracy": 0.93}]
with open("runs.jsonl", "w") as f:
    f.writelines(json.dumps(r) + "\n" for r in rows)

table = pd.read_json("runs.jsonl", lines=True)
print(table.sort_values("val_accuracy", ascending=False))
```
```output
    rate  augment  val_accuracy
1  0.003     True          0.93
0  0.010    False          0.82
```
**Explanation:**
- `lines=True` says: there is one JSON on each line.
- `ascending=False` sorts from big to small, so 0.93 comes first.
- The numbers 1 and 0 on the left are the old positions of the rows.
#### Change one thing at a time
If you change the rate **and** the augmentation, and the score goes up, you do not know why. And before you say "better", try 3 seeds: with a small validation part, the score can move by several points by luck.
#### Tools
**TensorBoard**, **MLflow** and **Weights & Biases** do the same thing with a web page and charts. The idea is the same: settings, results, files. Start with a simple file, and take a tool when you need one.
### solved
Two settings, three seeds each. Which one is better, and are you sure?
```begin
import pandas as pd

runs = pd.DataFrame({
    "rate": [0.003, 0.003, 0.003, 0.01, 0.01, 0.01],
    "seed": [0, 1, 2, 0, 1, 2],
    "val_accuracy": [0.93, 0.89, 0.92, 0.91, 0.87, 0.89],
})

# write your code here
```
### plan
1. **Group the runs** by setting.
2. **Compute the mean and the std** of each group.
3. **Compare the difference** of the means with the std. If the difference is smaller than the std, you are not sure.
4. **Here:** 0.913 and 0.890 with a std near 0.02. The first one looks better, but it needs more runs.
### solution
```python
# Pandas, for the tables
import pandas as pd

# one row for each training
runs = pd.DataFrame({
    "rate": [0.003, 0.003, 0.003, 0.01, 0.01, 0.01],
    "seed": [0, 1, 2, 0, 1, 2],
    "val_accuracy": [0.93, 0.89, 0.92, 0.91, 0.87, 0.89],
})
# for each rate: mean, std and number of runs. Compare the difference with the std
print(runs.groupby("rate")["val_accuracy"].agg(["mean", "std", "count"]).round(3))
```
```output
        mean    std  count
rate
0.003  0.913  0.021      3
0.010  0.890  0.020      3
```
### practice
1. `log_run(path, settings, results)` adds **one line** at the end of the file: a JSON object with the keys `"time"`, `"settings"` and `"results"`. `time` is a text with the date and the hour. If the file does not exist, it is created.
2. `read_runs(path)` returns the list of all the runs (dicts). If the file does not exist, it returns an empty list.
3. `best_run(path, name)` returns the run with the biggest `results[name]`. Ignore the runs that do not have this result. If there is no run, return `None`.
```starter
import json
from datetime import datetime

def log_run(path, settings, results):
    pass

def read_runs(path):
    pass

def best_run(path, name):
    pass


log_run("runs.jsonl", {"rate": 0.01, "seed": 0}, {"val_accuracy": 0.82})
print(read_runs("runs.jsonl"))
```
```tests
import json, os
if os.path.exists("zz.jsonl"): os.remove("zz.jsonl")
r = read_runs("zz.jsonl")
assert r == [], f"For a file that does not exist, read_runs should return an empty list. You have {r}."
assert best_run("zz.jsonl", "acc") is None, "Without any run, best_run should return None."
log_run("zz.jsonl", {"rate": .01}, {"acc": .8})
assert os.path.exists("zz.jsonl"), "log_run does not create the file."
log_run("zz.jsonl", {"rate": .003, "augment": True}, {"acc": .95, "loss": .2}); log_run("zz.jsonl", {"rate": .1}, {"loss": 9.}); log_run("zz.jsonl", {"rate": .03}, {"acc": .9})
lines = open("zz.jsonl").read().strip().split("\n")
assert len(lines) == 4, f"After 4 runs, the file should have 4 lines. It has {len(lines)}. Open it with \"a\", and write one line per run."
d = [json.loads(l) for l in lines]
assert all(set(x) >= {"time", "settings", "results"} for x in d), "Each line needs the keys time, settings and results."
assert d[1]["settings"] == {"rate": .003, "augment": True} and d[1]["results"] == {"acc": .95, "loss": .2}, "The settings or the results are not saved correctly."
assert isinstance(d[0]["time"], str) and any(c.isdigit() for c in d[0]["time"]), "time should be a text with the date and the hour."
r = read_runs("zz.jsonl")
assert isinstance(r, list) and len(r) == 4 and r[3]["settings"]["rate"] == .03, "read_runs should return the 4 runs, in the order of the file."
b = best_run("zz.jsonl", "acc")
assert b is not None and b["settings"].get("rate") == .003, "best_run should find the run with the biggest acc: the one with the rate 0.003."
assert best_run("zz.jsonl", "loss")["settings"]["rate"] == .1, "Use the name that you receive."
assert best_run("zz.jsonl", "nothing") is None, "If no run has this result, return None."
os.remove("zz.jsonl")
```
### hints
- `datetime.now().isoformat(timespec="seconds")` gives a text like 2027-03-20T18:05:12.
- `os.path.exists(path)`, or catch the `FileNotFoundError`.
- `max(good, key=lambda run: run["results"][name])`, after you kept only the runs that have this name.
### quiz
? Why do you save all the settings of a run?
+ to do the same run again
- to make it faster
- to hide the bad runs
@ What to save
> Settings, results, time and weights: by program, and not by hand.
? You change the rate and the augmentation, and the score goes up. What do you know?
+ not which change helped
- the rate was the reason
- both changes are good
@ Change one thing at a time
> Change one thing at a time.
? Two runs have 91% and 92%. What do you do before you say "better"?
+ try several seeds
- keep the second one
- round the numbers
@ Change one thing at a time
> With a small validation part, the score moves by luck.
### summary
For each run, save the settings and the result, by program. Else you cannot repeat your best run.
#### What to remember
- Save: settings, seed, scores, time, weights.
- Change only one thing at a time, or you do not know what helped.
- A small difference can be luck. Try several seeds.

## Transfer learning
### level
very important
### overview
**Transfer learning** means: take a network that was already trained on another task, and use it for yours.

The first layers find borders, colors and circles. This is useful for almost every image, so you do not need to learn it again. You only train the last layer.
### course
#### Why do we need it?
To train a big network from zero, you need hundreds of thousands of photos and days of GPU. You have maybe 1000 leaves and one computer.

Think of a person who already speaks French and starts Spanish. This person does not learn again what a verb is. In the same way, a network that knows 1000 kinds of objects already knows borders, colors and circles. It must only learn your new names.
#### In real life
People take a network trained on **ImageNet**: more than one million photos, 1000 classes. With `torchvision`, on your computer:
```text
from torchvision import models

weights = models.ResNet18_Weights.DEFAULT
model = models.resnet18(weights=weights)      # downloads about 45 MB, one time
for p in model.parameters():
    p.requires_grad = False                    # freeze everything
model.fc = nn.Linear(model.fc.in_features, 8)  # a new last layer for your 8 classes
```
This page cannot download ResNet. So it has its own small pretrained network. It learned to recognize 6 kinds of **drawings**: blots, crosses, dots, plain, rings and stripes. It never saw a leaf.

**Example 1: look at the model that we borrow**
```python
from pretrained import KINDS, small_net

model = small_net()
print(model)
print(KINDS)
```
```output
SmallNet(
  (features): Sequential(
    (0): Conv2d(3, 8, kernel_size=(3, 3), stride=(1, 1), padding=(1, 1))
    (1): BatchNorm2d(8, eps=1e-05, momentum=0.1, affine=True, track_running_stats=True)
    (2): ReLU()
    (3): MaxPool2d(kernel_size=2, stride=2, padding=0, dilation=1, ceil_mode=False)
    (4): Conv2d(8, 16, kernel_size=(3, 3), stride=(1, 1), padding=(1, 1))
    (5): BatchNorm2d(16, eps=1e-05, momentum=0.1, affine=True, track_running_stats=True)
    (6): ReLU()
    (7): MaxPool2d(kernel_size=2, stride=2, padding=0, dilation=1, ceil_mode=False)
    (8): Conv2d(16, 32, kernel_size=(3, 3), stride=(1, 1), padding=(1, 1))
    (9): BatchNorm2d(32, eps=1e-05, momentum=0.1, affine=True, track_running_stats=True)
    (10): ReLU()
    (11): MaxPool2d(kernel_size=2, stride=2, padding=0, dilation=1, ceil_mode=False)
  )
  (fc): Linear(in_features=32, out_features=6, bias=True)
)
['blots', 'crosses', 'dots', 'plain', 'rings', 'stripes']
```
**Explanation:**
- `features` is the part that finds the forms. We keep it.
- The last layer, `fc`, chooses between the kinds of drawings. We will replace it.
- `KINDS` has the names of these drawings.
Like in ResNet, the last layer is called `fc`.
#### Three steps
1. **Freeze** the old weights: `requires_grad = False`. They get no gradient, so the optimizer does not change them.
2. **Replace the last layer.** The new one has your number of classes, and random weights.
3. **Train only the new layer.**

**Example 2: freeze, then replace the last layer**
```python
import torch
from torch import nn
from pretrained import small_net

model = small_net()
for p in model.parameters():
    p.requires_grad = False
model.fc = nn.Linear(model.fc.in_features, 4)
trainable = sum(p.numel() for p in model.parameters() if p.requires_grad)
total = sum(p.numel() for p in model.parameters())
print(f"we train {trainable} of {total} numbers")
```
```output
we train 132 of 6276 numbers
```
**Explanation:**
- `requires_grad = False` freezes a weight: the training does not change it.
- `in_features` is the number of inputs of the old layer: 32. So the new one has 32 × 4 + 4 = 132 numbers.
- We train only 132 numbers of 6276.
The new layer has `requires_grad = True` by default. So freeze first, then replace.
#### Prepare the photos in the same way
Use the same size, the same order of the channels and the same normalization as in the first training. For ImageNet: RGB, mean `[0.485, 0.456, 0.406]` and std `[0.229, 0.224, 0.225]`. If you forget this, the network receives numbers that it does not know.
#### The trap of the batch norm
A frozen batch norm still changes its running mean in training mode: these are not parameters. To freeze it completely, keep the frozen part in `eval()` mode.
#### When do you use it?
Almost always, when you work with images or text. The question is how much of the network you train:

| Your data | What to do |
|---|---|
| few images, normal photos | freeze everything, and train only the last layer |
| some thousands of images | train the last layer first, then the last blocks too (next lesson) |
| very different images, for example from a microscope | train more layers, because the old ones help less |
| millions of images and many GPUs | you can start from zero |

Look at your subject before you use it. Some projects ask you to build the network yourself.
### solved
You have only 5 photos per class. Compare: training from zero, and the pretrained network with a new last layer.
```begin
import numpy as np
import torch
from torch import nn
from leaf_tools import accuracy, load_folder, train
from pretrained import small_net

X, y, names = load_folder("leaves", 32)
rng = np.random.default_rng(0)

# write your code here
```
### plan
1. **Choose 5 photos per class** for the training. All the others are for the test.
2. **From zero:** the same architecture with random weights.
3. **Transfer:** pretrained, frozen, new last layer.
4. **The same training** for the two, only the learning rate is different: one layer alone can take bigger steps.
### solution
```python
# NumPy, for the arrays
import numpy as np
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn
from leaf_tools import accuracy, load_folder, train
from pretrained import small_net

# the photos as tensors
X, y, names = load_folder("leaves", 32)
# a generator with a fixed start
rng = np.random.default_rng(0)
# 5 random photos of each class
few = np.concatenate([rng.permutation(np.flatnonzero(y.numpy() == c))[:5] for c in range(4)])
# all the other photos, for the test
others = np.setdiff1d(np.arange(len(y)), few)
# arrays into tensors
few, others = torch.tensor(few), torch.tensor(others)

# the two ways
for name in ("from zero", "transfer"):
    # the same start for both
    torch.manual_seed(0)
    # with the learned weights, or with random ones
    model = small_net(weights=name == "transfer")
    # only for the transfer
    if name == "transfer":
        # take all the weights
        for p in model.parameters():
            # they do not change any more
            p.requires_grad = False
    # a new last layer for our 4 classes
    model.fc = nn.Linear(32, 4)
    # train it, each way with a rate that fits
    train(model, X[few], y[few], epochs=100, rate=0.03 if name == "transfer" else 0.003, freeze_norm=name == "transfer")
    # compare on the photos that it never saw
    print(f"{name:10} accuracy on {len(others)} other photos: {accuracy(model, X[others], y[others]):.2f}")
```
```output
from zero  accuracy on 120 other photos: 0.48
transfer   accuracy on 120 other photos: 0.79
```
### practice
1. `make_model(classes)` returns the pretrained network, ready for your task: everything frozen, and a new `fc` with this number of classes, which can learn.
2. `trainable(model)` returns the number of parameters that can learn.
3. `train_head(model, X, y, steps, rate)` trains only the new layer with Adam and cross-entropy, on all the images at once. It returns the last loss (float). Nothing in the frozen part may change, **not even the running means** of the batch norm.
```starter
import torch
from torch import nn
from pretrained import small_net

def make_model(classes):
    pass

def trainable(model):
    pass

def train_head(model, X, y, steps=100, rate=0.02):
    pass


model = make_model(4)
print(model)
```
```tests
import torch
from torch import nn
from pretrained import small_net
from leaf_tools import load_folder, accuracy
torch.manual_seed(0)
m = make_model(4)
assert m is not None, "make_model returns nothing yet."
assert isinstance(m.fc, nn.Linear) and m.fc.in_features == 32 and m.fc.out_features == 4, "The last layer fc should be a Linear layer with 32 inputs and 4 outputs."
assert all(torch.equal(a, b) for a, b in zip(m.features.state_dict().values(), small_net().features.state_dict().values())), "The first layers do not have the pretrained weights. Use small_net() with its weights."
assert not any(p.requires_grad for p in m.features.parameters()), "The parameters of model.features should be frozen: requires_grad = False."
assert all(p.requires_grad for p in m.fc.parameters()), "The new last layer cannot learn. Freeze first, then replace fc."
assert make_model(8).fc.out_features == 8, "Use the number of classes that you receive."
n = trainable(m)
assert n == 132, f"32 × 4 + 4 = 132 parameters can learn, but trainable returns {n}."
X, y, names = load_folder("leaves", 32); X, y = X[::2], y[::2]
before = {k: v.clone() for k, v in m.state_dict().items()}
l = train_head(m, X, y, 100, .02)
assert l is not None, "train_head returns nothing yet."
assert isinstance(l, float), "Return the last loss as a Python float: loss.item()."
after = m.state_dict()
assert not torch.equal(before["fc.weight"], after["fc.weight"]), "The last layer did not change. Did you call step()?"
bad = [k for k in before if k.startswith("features") and not torch.equal(before[k], after[k])]
assert not bad, f"The frozen part changed: {bad[0]}. The batch norm must stay in evaluation mode during this training." if "running" in bad[0] or "tracked" in bad[0] else f"The frozen part changed: {bad[0]}."
assert l < .75, f"The last loss is still {l:.2f}. After 100 steps it should be under 0.75. Check zero_grad, backward and step."
assert accuracy(m, X, y) > .7, "The accuracy on the training photos should be more than 0.7."
```
### hints
- `for p in model.parameters(): p.requires_grad = False`, and only then `model.fc = nn.Linear(...)`.
- Give only the last layer to the optimizer: `torch.optim.Adam(model.fc.parameters(), lr=rate)`.
- Call `model.eval()` before the loop. The gradients still work in this mode.
### quiz
? What do you do first?
+ freeze the old weights
- replace the first layer
- train everything with a big rate
@ Three steps
> Then replace the last layer, and train only this one.
? Why does a network trained on other photos help for leaves?
+ borders, colors and circles are useful everywhere
- it already knows the diseases
- it has fewer layers
@ In real life
> You do not need to learn them again.
? How do you prepare your photos?
+ exactly like in the first training
- as you like
- without any normalization
@ Prepare the photos in the same way
> Else the network receives numbers that it does not know.
### summary
Take a network that already learned on many photos, and train only a new last layer for your task.
#### What to remember
- Borders, colors and circles are useful for almost every image.
- Freeze the old weights, replace the last layer, and train it.
- Prepare your photos exactly like in the first training: same size, same mean, same std.

## Fine-tuning a pretrained model
### level
important
### overview
**Fine-tuning** is the next step after transfer learning. You unfreeze some or all of the old layers, and you train them a little too, with a **small learning rate**.

The network keeps what it knows, and adapts it to your photos.
### course
#### The order matters
1. **First, only the new layer.** Its weights are random, so its first gradients are big. If the old layers can move now, these gradients destroy them.
2. **Then unfreeze** the last layers, or everything.
3. **Train with a small rate.** You want to adjust, not to start again.
#### Which layers?
The first layers find borders and colors: useful everywhere. The last layers are more special to the old task. So we often unfreeze **from the end**.

| Your data | What to do |
|---|---|
| few photos, similar task | only the last layer |
| few photos, very different task | the last layer, and strong augmentation |
| many photos, similar task | fine-tune everything, small rate |
| many photos, very different task | fine-tune everything, or train from zero |
#### Two learning rates
PyTorch optimizers accept **groups** of parameters. Each group has its own rate:

**Example: two learning rates**
```python
import torch
from pretrained import small_net

model = small_net()
optimizer = torch.optim.Adam([
    {"params": model.features.parameters(), "lr": 0.0003},
    {"params": model.fc.parameters(), "lr": 0.003},
])
for group in optimizer.param_groups:
    print(group["lr"], sum(p.numel() for p in group["params"]))
```
```output
0.0003 6144
0.003 198
```
**Explanation:**
- The old layers move slowly, with 0.0003, because they already know something.
- The last layer moves 10 times faster, with 0.003.
- The print shows the rate of each group, and how many numbers it has.
Common: a rate 10 times smaller for the old layers.
#### Keep the batch norm calm
With small batches, keep the batch norm layers in `eval()` mode during the fine-tuning. Their running means come from a very big dataset. Your 16 photos would only add noise.
#### Slow down at the end
A smaller rate in the last epochs gives a more stable result. In PyTorch, a **scheduler** does this for you, for example `torch.optim.lr_scheduler.CosineAnnealingLR`. By hand, it is one line: `group["lr"] /= 6`.
### solved
Compare on the leaves: only the new layer, then fine-tuning of everything.
```begin
import torch
from torch import nn
from leaf_tools import accuracy, load_folder, split, train
from pretrained import small_net

torch.manual_seed(0)
X, y, names = load_folder("leaves", 32)
training, validation = split(y, part=0.4)

# write your code here
```
### plan
1. **Phase 1:** frozen network, train `fc`. Measure.
2. **Phase 2:** unfreeze everything, small rate, batch norm in eval mode. Measure again.
3. **Look at the validation photos,** not at the training photos.
### solution
```python
# PyTorch, for the tensors and the networks
import torch
# the tools that we need
from torch import nn
from leaf_tools import accuracy, load_folder, split, train
from pretrained import small_net

# the same random numbers each time
torch.manual_seed(0)
# the photos as tensors
X, y, names = load_folder("leaves", 32)
# cut the photos in two parts
training, validation = split(y, part=0.4)
# the pretrained network, with all its weights fixed
model = small_net().requires_grad_(False)
# a new last layer, this one can learn
model.fc = nn.Linear(32, 4)
# train only this layer
train(model, X[training], y[training], epochs=25, rate=0.02, freeze_norm=True)
# the first result
print("only the last layer:", round(accuracy(model, X[validation], y[validation]), 3))

# now all the weights can learn
model.requires_grad_(True)
# train again, with a rate 10 times smaller, to protect what it knows
train(model, X[training], y[training], epochs=25, rate=0.002, freeze_norm=True)
# compare with the first result
print("after fine-tuning:  ", round(accuracy(model, X[validation], y[validation]), 3))
```
```output
only the last layer: 0.855
after fine-tuning:   0.909
```
### practice
`model` is a network like `small_net()`: `model.features` is a `Sequential` of 12 layers, and `model.fc` is the last layer.

1. `unfreeze_last(model, n)`: freeze everything, then unfreeze `fc` and the **last n layers** of `features`. With n = 0, only `fc` can learn.
2. `make_optimizer(model, body_rate, head_rate)`: an Adam optimizer with two groups. The first group contains the parameters of `features` that can learn, the second the parameters of `fc`. If nothing can learn in `features`, make only one group.
3. `fine_tune(model, X, y, optimizer, epochs, batch=16, seed=0)`: the training loop, with shuffled batches. The batch norm layers stay in evaluation mode. Return the list of the mean losses.
```starter
import torch
from torch import nn
from pretrained import small_net

def unfreeze_last(model, n):
    pass

def make_optimizer(model, body_rate, head_rate):
    pass

def fine_tune(model, X, y, optimizer, epochs, batch=16, seed=0):
    pass


model = small_net()
model.fc = nn.Linear(32, 4)
unfreeze_last(model, 4)
print([p.requires_grad for p in model.parameters()])
print(make_optimizer(model, 0.0003, 0.003))
```
```tests
import torch
from torch import nn
from pretrained import small_net
from leaf_tools import load_folder
torch.manual_seed(0)
def new():
    m = small_net(); m.fc = nn.Linear(32, 4); return m
m = new(); unfreeze_last(m, 4)
f = [any(p.requires_grad for p in l.parameters()) for l in m.features]
assert not any(f[:8]), "With n = 4, only the last 4 layers of features and fc can learn. Some earlier layers are not frozen."
assert f[8] and f[9], "With n = 4, the last 4 layers of features should be unfrozen."
assert all(p.requires_grad for p in m.fc.parameters()), "fc should always be able to learn."
unfreeze_last(m, 0)
assert not any(p.requires_grad for p in m.features.parameters()), "With n = 0, features should be completely frozen. Attention: features[-0:] is the full list!"
assert all(p.requires_grad for p in m.fc.parameters()), "With n = 0, fc should still be able to learn."
o = make_optimizer(m, .0003, .003)
assert o is not None, "make_optimizer returns nothing yet."
assert isinstance(o, torch.optim.Adam), "Use torch.optim.Adam."
assert len(o.param_groups) == 1 and o.param_groups[0]["lr"] == .003, "When features is frozen, make only one group, for fc, with head_rate."
unfreeze_last(m, 12); o = make_optimizer(m, .0003, .003)
assert all(p.requires_grad for p in m.parameters()), "With n = 12, everything should be able to learn."
assert [g["lr"] for g in o.param_groups] == [.0003, .003], f"The two groups should have the rates 0.0003 and 0.003, in this order. You have {[g['lr'] for g in o.param_groups]}."
assert [sum(p.numel() for p in g["params"]) for g in o.param_groups] == [sum(p.numel() for p in m.features.parameters()), 132], "The first group should contain the parameters of features, the second those of fc."
unfreeze_last(m, 4)
assert sum(p.numel() for p in make_optimizer(m, 1e-3, 1e-2).param_groups[0]["params"]) == 4640 + 64, "Put only the parameters that can learn in the first group."
X, y, _ = load_folder("leaves", 32); X, y = X[::2], y[::2]
m = new(); unfreeze_last(m, 4); before = {k: v.clone() for k, v in m.state_dict().items()}
sizes = []; h = m.fc.register_forward_hook(lambda a, i, o: sizes.append(len(o)))
r = fine_tune(m, X, y, make_optimizer(m, .002, .01), 12)
h.remove()
assert r is not None, "fine_tune returns nothing yet."
assert len(r) == 12 and all(isinstance(v, float) for v in r), "Return one mean loss per epoch, as Python floats."
assert sum(sizes) == 12 * 70 and max(sizes) == 16, f"Each epoch should use each of the 70 images once, in batches of 16. I counted {sum(sizes)} images in 12 epochs."
a = m.state_dict()
assert all(torch.equal(before[k], a[k]) for k in a if "running" in k), "The running means of the batch norm changed. Keep these layers in evaluation mode."
assert torch.equal(before["features.0.weight"], a["features.0.weight"]), "A frozen layer changed."
assert not torch.equal(before["features.8.weight"], a["features.8.weight"]), "The unfrozen layers of features did not change."
assert .5 < r[0] < 3, f"The first mean loss should be between 0.5 and 3, but it is {r[0]:.2f}. Is it the mean?"
assert r[-1] < r[0] * .65, f"The loss should go down clearly. It goes from {r[0]:.2f} to {r[-1]:.2f}."
```
### hints
- `layers = list(model.features)`, then the last n are `layers[len(layers) - n:]`. This also works with n = 0.
- `model.requires_grad_(False)` freezes everything at once. It works for one layer too.
- `model.eval()` before the loop is enough here, because this network has no dropout.
### quiz
? Why do you train only the new layer first?
+ its big first gradients would destroy the old layers
- the old layers have no weights
- the new layer is slower
@ The order matters
> Its weights are random at the start.
? Which learning rate do the old layers get?
+ a smaller one than the new layer
- a bigger one
- the same one
@ Two learning rates
> Often 10 times smaller: adjust, and do not start again.
? You have few photos, and your task is similar to the old one. What do you train?
+ only the last layer
- everything from zero
- only the first layer
@ Which layers?
> With many photos, you can fine-tune everything.
### summary
After the new layer is trained, unfreeze some old layers and train them a little, with a small learning rate.
#### What to remember
- First the new layer alone. Its big first gradients would destroy the old weights.
- The old layers get a rate about 10 times smaller.
- Few photos: train only the last layer. Many photos: you can train more layers.

## Grad-CAM: see what the model looks at
### level
good to know
### overview
**Grad-CAM** makes a heatmap: which parts of the photo were important for this answer? Hot zones pushed the network to its decision.

It is a check of quality. If your model looks at the background and not at the spots, it learned the wrong thing, even with 95% accuracy.
### course
#### A famous problem
A network separated wolves from dogs very well. Then people looked at the heatmaps: it only looked at the **snow** behind the wolves. In your dataset, a disease photographed always on the same table gives the same problem.
#### The idea
The last convolution layer still knows **where** things are, and it already knows **what** they are. For each of its maps, ask: "if this map becomes stronger, how much does the score of the class go up?" This is a gradient.

1. Forward, and keep the last maps A: (channels, height, width).
2. Backward from the **score of one class**, and take the gradient of A.
3. The mean of the gradient over each map gives its importance: one weight per map.
4. Add the maps, multiplied by their weights.
5. ReLU: keep only what pushes **for** the class.
6. Divide by the maximum, and resize to the size of the photo.
#### The gradient of a layer in the middle
PyTorch does not keep it, to save memory. Ask for it with `retain_grad()`:

**Example 1: keep a gradient in the middle**
```python
import torch

x = torch.tensor([2.0], requires_grad=True)
middle = x * 3
middle.retain_grad()
(middle ** 2).sum().backward()
print("gradient of the middle:", middle.grad)
```
```output
gradient of the middle: tensor([12.])
```
**Explanation:**
- `middle` is 2 × 3 = 6, and then we take its square.
- Without `retain_grad()`, PyTorch would throw this gradient away.
- The slope of middle² is 2 × 6 = 12.
#### On a leaf
**Example 2: where does the model look?**
```python
import cv2
import matplotlib.pyplot as plt
import torch
from torch import nn
from leaf_tools import load_folder, train
from pretrained import small_net

torch.manual_seed(0)
X, y, names = load_folder("leaves", 32)
model = small_net().requires_grad_(False)
model.fc = nn.Linear(32, 4)
train(model, X, y, epochs=15, rate=0.02, freeze_norm=True)
model.requires_grad_(True)
train(model, X, y, epochs=15, rate=0.002, freeze_norm=True)
model.eval()

figure, axes = plt.subplots(2, 4, figsize=(11, 5.6))
for column, label in enumerate([0, 0, 2, 3]):
    photo = X[y == label][column + 1]
    maps = model.features[:-1](photo.unsqueeze(0))
    maps.retain_grad()
    scores = model.fc(model.features[-1](maps).mean(dim=(2, 3)))
    scores[0, label].backward()
    weights = maps.grad.mean(dim=(2, 3), keepdim=True)
    heat = torch.relu((weights * maps).sum(dim=1))[0].detach()
    heat = cv2.resize((heat / (heat.max() + 1e-8)).numpy(), (32, 32))
    axes[0, column].imshow(photo.permute(1, 2, 0))
    axes[0, column].set_title(names[label])
    axes[1, column].imshow(photo.permute(1, 2, 0))
    axes[1, column].imshow(heat, cmap="jet", alpha=0.5)
for ax in axes.flat:
    ax.axis("off")
plt.show()
```
```output
picture: grad-cam-see-what-the-model-looks-at-2.png | where does the model look?
```
**Explanation:**
- We train the last layer, then the full model. After that, we look at four photos.
- `scores[0, label].backward()` asks: which parts of the maps push this class up?
- `heat` is one picture of the important places. We divide by its maximum to have values from 0 to 1.
- `alpha=0.5` puts it half transparent over the photo. Red is where the model looks the most.
The heatmap has only 8 × 8 values, so it is not precise. It says "around here", not "this pixel".

In the first three photos, the hot zone is on the spots. In the last one, a part of the heat is on the background, over the leaf. This is exactly what you want to find: here, the answer can be right for a bad reason.
#### How to use it
- Look at **wrong** answers first. They teach you the most.
- Look at the heatmap for the class that the model chose, and for the right class.
- It is an indication, not a proof. A good heatmap does not mean that the model is good.
### solved
Two maps of 2 × 2, and their gradients. Calculate the heatmap by hand.
```text
map 1:  4 0     gradient 1:  0.5  0.5
        0 0                  0.5  0.5
map 2:  0 0     gradient 2: -1   -1
        0 3                 -1   -1
```
```begin
import torch

maps = torch.tensor([[[4., 0], [0, 0]], [[0, 0], [0, 3]]])
gradients = torch.stack([torch.full((2, 2), 0.5), torch.full((2, 2), -1.0)])

# write your code here
```
### plan
1. **Weights:** the means of the gradients: 0.5 and −1.
2. **Add:** 0.5 × map 1 + (−1) × map 2 gives 2 at the top left, −3 at the bottom right, and 0 for the others.
3. **ReLU:** the −3 becomes 0. Map 2 speaks **against** the class.
4. **Divide by the maximum:** the top left gets 1.
### solution
```python
# PyTorch, for the tensors and the networks
import torch

# the two maps
maps = torch.tensor([[[4., 0], [0, 0]], [[0, 0], [0, 3]]])
# their gradients
gradients = torch.stack([torch.full((2, 2), 0.5), torch.full((2, 2), -1.0)])
# the mean gradient of each map is its weight: 0.5 and −1
weights = gradients.mean(dim=(1, 2), keepdim=True)
# weight × map, add them, and relu removes the negative places
heat = torch.relu((weights * maps).sum(dim=0))
# divide by the max, so the result is between 0 and 1
print(heat / heat.max())
```
```output
tensor([[1., 0.],
        [0., 0.]])
```
### practice
Write `grad_cam(features, head, photo, label)`:

- `features` is the convolution part: from (1, 3, H, W) to the maps (1, C, h, w)
- `head` is the rest: from the maps to the scores (1, classes)
- `photo` is a tensor (3, H, W), and `label` a class number
- return a NumPy array of the shape **(H, W)**, with values from 0 to 1. The biggest value is 1. If nothing pushes for the class, return only zeros, without any `nan`.

Use `cv2.resize` with its normal interpolation for the last step, and divide by the maximum **before** it.
```starter
import cv2
import numpy as np
import torch

def grad_cam(features, head, photo, label):
    pass


from pretrained import small_net
from leaf_tools import load_folder

X, y, names = load_folder("leaves", 32)
model = small_net().eval()
head = lambda maps: model.fc(maps.mean(dim=(2, 3)))
print(grad_cam(model.features, head, X[0], 4))
```
```tests
import numpy as np, torch, cv2
from torch import nn
class Two(nn.Module):
    def forward(self, x): return torch.cat([x[:, :1], x[:, 1:2]], 1)[:, :, ::4, ::4] * 1.
class Head(nn.Module):
    def __init__(self):
        super().__init__(); self.fc = nn.Linear(2, 3)
        with torch.no_grad(): self.fc.weight.copy_(torch.tensor([[2., -1.], [-1., 1.], [-1., -1.]])); self.fc.bias.zero_()
    def forward(self, m): return self.fc(m.mean((2, 3)))
f, h = Two().eval(), Head().eval()
p = torch.zeros(3, 16, 16); p[0, 0:4, 0:4] = 1.; p[1, 12:, 12:] = .5
with torch.no_grad(): p2 = p.clone()
p2.requires_grad_()
r = grad_cam(f, h, p2, 0)
assert r is not None, "grad_cam returns nothing yet."
assert isinstance(r, np.ndarray), "Return a NumPy array. Use detach().numpy()."
assert r.shape == (16, 16), f"The heatmap should have the size of the photo, (16, 16), but it has {r.shape}."
assert np.isfinite(r).all() and r.min() >= -1e-6 and r.max() <= 1 + 1e-5, f"The values should go from 0 to 1. They go from {r.min():.2f} to {r.max():.2f}."
assert r[0, 0] > .95, "For class 0, the hot zone should be the top left corner."
assert r[-3:, -3:].max() < 1e-5, "For class 0, the bottom right corner speaks against the class. The ReLU after the sum should make it 0."
r = grad_cam(f, h, p2, 1)
assert r[-1, -1] > .95 and r[:3, :3].max() < 1e-5, "For class 1, the hot zone should be the bottom right corner. Start the backward from the score of the label that you receive."
r = grad_cam(f, h, p2, 2)
assert np.isfinite(r).all() and r.max() < 1e-5, "Nothing pushes for class 2, so the heatmap should be only zeros. Take care of the division by 0."
from pretrained import small_net
m = small_net().eval(); torch.manual_seed(0); q = torch.rand(3, 32, 48); H = lambda a: m.fc(a.mean((2, 3)))
A = m.features(q[None]); A.retain_grad(); H(A)[0, 4].backward()
c = torch.relu((A.grad.mean((2, 3), keepdim=True) * A).sum(1))[0].detach().numpy(); c = cv2.resize(c / (c.max() + 1e-8), (48, 32)); m.zero_grad()
r = grad_cam(m.features, H, q, 4)
assert r.shape == (32, 48), f"For a photo of 32 x 48, the heatmap should have the shape (32, 48). cv2.resize wants (width, height). You have {r.shape}."
assert np.allclose(r, c, atol=1e-3), "The values are not right for a real network. The weight of a map is the MEAN of its gradient."
```
### hints
- `maps = features(photo.unsqueeze(0))`, then `maps.retain_grad()`, then `head(maps)[0, label].backward()`.
- `weights = maps.grad.mean(dim=(2, 3), keepdim=True)` keeps the shape (1, C, 1, 1), so it multiplies the maps directly.
- `heat / (heat.max() + 1e-8)` never divides by 0. For the size: `cv2.resize(heat, (photo.shape[2], photo.shape[1]))`.
### quiz
? The heatmap is hot on the background, and not on the leaf. What do you conclude?
+ the model learned the wrong thing
- the model is excellent
- the photo is too small
@ A famous problem
> Like the network that looked at the snow and not at the wolf.
? Which layer does Grad-CAM use?
+ the last convolution
- the first convolution
- the softmax
@ The idea
> It still knows where things are, and already what they are.
? Which photos do you look at first?
+ the wrong answers
- the most beautiful ones
- the training photos
@ How to use it
> They teach you the most.
### summary
Grad-CAM draws a heatmap that shows which zones of the photo decided the answer.
#### What to remember
- It uses the last convolution: it knows what is there, and still where.
- If the background is hot, the model learned the wrong thing, even with a good accuracy.
- Start with the photos that the model got wrong.
