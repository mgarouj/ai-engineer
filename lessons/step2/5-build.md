# dslr :: build

## Rebuild the describe function by hand
### level
important
### overview
First task: write a program that shows statistics for every numeric column of a CSV file, like `describe()` in Pandas. You compute everything yourself.

These pages guide you and check the pieces. They use the invented class, not the real dataset, so the exploration and the final program are still your work.
### course
#### What the table contains
One column per numeric feature, and one row for each of these: count, mean, std, min, 25%, 50%, 75% and max. Check in your subject the exact list, and which functions are forbidden.

**Example: the result to compare with**
```python
import pandas as pd

print(pd.read_csv("students.csv")[["Potions", "Runes"]].describe())
```
```output
          Potions       Runes
count  196.000000  199.000000
mean    58.943878    8.591256
std     16.309299    3.834846
min     24.300000    1.330000
25%     43.650000    4.930000
50%     62.650000    9.580000
75%     72.425000   12.080000
max     92.900000   15.860000
```
**Explanation:**
- Each column is one course, and each row is one number that you must calculate.
- The count is 196 for Potions, because 4 grades are missing.
Use this output to check your own program. It is not the answer.
#### Which columns are numeric?
A column is numeric if every value that exists can become a number. The names, houses and hands must not appear. Think about the index: it is a number, but do statistics on it make sense?
#### n or n − 1?
Pandas divides the variance by **n − 1**. In step 1 you divided by n. If your std is a little different from Pandas, this is the reason. Know which one you use and why.
#### Build it in pieces
1. Read the file, and keep the values as texts.
2. Find the numeric columns.
3. One function per statistic. You have already written them in the lessons.
4. Print a table with straight columns.
### solved
Print a table with straight columns, even when the numbers have different lengths.
```begin
stats = {"Potions": [196, 58.94, 24.3], "A very long course name": [199, 8.59, 1.33]}

# write your code here
```
### plan
1. **f-strings can fill with spaces:** `{x:>10}` puts x on the right of 10 places.
2. **`{x:>12.2f}`** does the same, with 2 digits after the point.
3. **A long name** would break the table, so cut it: `name[:12]`.
### solution
```python
# count, mean and min of each course
stats = {"Potions": [196, 58.94, 24.3], "A very long course name": [199, 8.59, 1.33]}

# the names, cut at 12 letters, on the right of 14 places
print(" " * 6 + "".join(f"{name[:12]:>14}" for name in stats))
# one line for each number
for i, label in enumerate(["count", "mean", "min"]):
    # the label on the left, then the values with 2 numbers after the dot
    print(f"{label:6}" + "".join(f"{values[i]:>14.2f}" for values in stats.values()))
```
```output
             Potions  A very long
count         196.00        199.00
mean           58.94          8.59
min            24.30          1.33
```
### practice
Write `describe(rows)`. `rows` is a list of dicts with texts, as `csv.DictReader` gives them. Return a dict from each **numeric** column to its statistics:

`{"count": ..., "mean": ..., "std": ..., "min": ..., "25%": ..., "50%": ..., "75%": ..., "max": ...}`

- ignore the empty texts
- a column with one text that is not a number, or with no value at all, is not numeric
- divide by n − 1 in the std, as Pandas does. With only one value, the std is 0.
- do not use Pandas, NumPy, `statistics`, `sum`, `min` or `max`. You can use `sorted` and `len`.
```starter
def describe(rows):
    pass


rows = [
    {"name": "Ali", "potions": "10", "runes": "3.5"},
    {"name": "Sara", "potions": "14", "runes": ""},
    {"name": "Omar", "potions": "18", "runes": "4.5"},
]
print(describe(rows))
```
```tests
import re, csv
assert not re.search(r"\b(sum|min|max)\s*\(|pandas|numpy|statistics", code), "Do not use sum, min, max, Pandas, NumPy or statistics."
r = describe([{"n": "Ali", "p": "10", "r": "3.5", "e": ""}, {"n": "12", "p": "14", "r": "", "e": ""}, {"n": "Omar", "p": "18", "r": "4.5", "e": ""}])
assert r is not None, "describe returns nothing yet."
assert "n" not in r, "A column with a text like Ali is not numeric, even if another value is a number."
assert "e" not in r, "A column with no value must not appear."
assert set(r) == {"p", "r"}, f"The numeric columns are p and r. You have {set(r)}."
assert r["r"]["count"] == 2, "Do not count the empty texts."
import pandas as pd
want = pd.read_csv("students.csv")[["Potions", "Runes", "Flying", "History", "Astronomy"]].describe()
with open("students.csv") as f: got = describe(list(csv.DictReader(f)))
for c in want.columns:
    assert c in got, f"The column {c} is missing. Do the empty values make you refuse it?"
    for k in want.index:
        assert k in got[c], f'The key "{k}" is missing.'
        assert abs(got[c][k] - want.loc[k, c]) < 1e-6, f"{k} of {c} should be {want.loc[k, c]:.4f}, but it is {got[c][k]:.4f}."
assert describe([{"a": "5"}])["a"]["std"] == 0, "With only one value, the std is 0. Do not divide by 0."
```
### hints
- One small function that returns the list of floats of a column, or `None` if the column is not numeric.
- When the values are sorted, the min is the first one and the max is the last one.
- Use your `percentile` from the statistics lessons.
### quiz
? When is a column numeric?
+ when every value that exists can become a number
- when the first value is a number
- when it has no holes
@ Which columns are numeric?
> Holes do not count, but one real text is enough to refuse it.
? Your std is a little different from Pandas. Why?
+ Pandas divides by n − 1
- Pandas does not sort the values
- Pandas counts the holes
@ n or n − 1?
> Know which one you use, and why.
? What is a good way to build this program?
+ one small function per statistic
- one big function for everything
- call `describe()` and change its text
@ Build it in pieces
> You can test each piece alone.
### summary
Write one small function for each statistic, then use them on each numeric column.
#### What to remember
- A column is numeric when each value that exists can become a number.
- Ignore the holes in all the calculations.
- Pandas divides by n − 1 for the std. Know which one you use, and why.

## Draw the histogram, scatter plot and pair plot
### level
important
### overview
Three programs, and each one answers a question with an image. Read the exact questions in your subject. The point is not only to draw: you must **see** something and say it.
### course
#### One program, one question
- **Histogram:** which course has the same distribution for all four houses?
- **Scatter plot:** which two features are similar?
- **Pair plot:** which features will you use to train?
#### Prepare colors once
Use the same color for a house in every chart. Then your eyes learn it.

**Example: always the same colors**
```python
import pandas as pd
import matplotlib.pyplot as plt

COLORS = {"Gryffindor": "tab:red", "Hufflepuff": "gold", "Ravenclaw": "tab:blue", "Slytherin": "tab:green"}
df = pd.read_csv("students.csv")
for house, color in COLORS.items():
    plt.hist(df.loc[df["House"] == house, "Flying"].dropna(), bins=15, alpha=0.5, color=color, label=house)
plt.xlabel("Grade in Flying")
plt.ylabel("Number of students")
plt.legend()
plt.show()
```
```output
picture: draw-the-histogram-scatter-plot-and-pair-1.png | always the same colors
```
**Explanation:**
- `COLORS` gives one color to each house, and `.items()` gives the house and its color.
- `df.loc[condition, "Flying"]` takes the rows of one house and the column Flying.
- You can use the same `COLORS` in all your charts.
#### Do not trust only your eyes
With many courses, several histograms can look almost the same. Use your eyes first, then confirm with a number: the `spread` function of the histogram lesson, or the correlation for the scatter plot.
#### At the evaluation
Show the chart, and say one clear sentence: "In this course, the four houses have the same shape at the same place, so it cannot help to separate them."
### solved
Draw all the histograms of a class in one image, when you do not know the number of courses before.
```begin
import math
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("students.csv")
courses = ["Potions", "Runes", "Flying", "History", "Astronomy"]

# write your code here
```
### plan
1. **Choose 3 columns.** The number of rows is the number of courses divided by 3, rounded up.
2. **`axes.flat`** gives all the charts in one list, so one loop is enough.
3. **Empty charts can remain** at the end. Hide them.
### solution
```python
# the maths functions of Python
import math
# Pandas, for the tables
import pandas as pd
# to draw charts
import matplotlib.pyplot as plt

# read the file
df = pd.read_csv("students.csv")
# the courses to draw
courses = ["Potions", "Runes", "Flying", "History", "Astronomy"]
# 3 charts in one row: how many rows do we need?
rows = math.ceil(len(courses) / 3)
# make the grid of charts
fig, axes = plt.subplots(rows, 3, figsize=(10, 3 * rows))
# take each chart
for ax in axes.flat:
    # hide it first, because some stay empty
    ax.set_visible(False)
# give one course to each chart
for ax, course in zip(axes.flat, courses):
    # show this chart
    ax.set_visible(True)
    # one group of students for each house
    for house, g in df.groupby("House"):
        # a histogram, a little transparent
        ax.hist(g[course].dropna(), bins=12, alpha=0.5)
    # the title of the chart
    ax.set_title(course)
# leave enough space between the charts
plt.tight_layout()
# show the image
plt.show()
```
```output
picture: draw-the-histogram-scatter-plot-and-pair-solution.png | Draw the histogram, scatter plot and pair plot
```
### practice
Write `draw_histogram(df, course)`. One histogram per house on the same chart, with:

- the **same bins** for all the houses. Otherwise the bars have different sizes and you cannot compare them.
- transparent bars
- a legend with the names of the houses, and names on both axes
```starter
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

def draw_histogram(df, course):
    pass


df = pd.read_csv("students.csv")
draw_histogram(df, "Potions")
plt.show()
```
```tests
import numpy as np, pandas as pd, matplotlib.pyplot as plt
plt.close("all")
t = pd.read_csv("students.csv")
draw_histogram(t, "Runes")
assert plt.get_fignums(), "There is no chart yet."
ax = plt.gca()
assert len(ax.containers) == 4, f"There should be 4 histograms, one per house, but there are {len(ax.containers)}."
edges = [[round(b.get_x(), 6) for b in c] for c in ax.containers]
assert all(e == edges[0] for e in edges), "The houses have different bins. Compute the limits once, with all the grades, and give them to every hist."
total = sum(b.get_height() for c in ax.containers for b in c)
assert total == t["Runes"].notna().sum(), f"The bars contain {total:.0f} students, but there are {t['Runes'].notna().sum()} grades."
assert all(b.get_alpha() and b.get_alpha() < 1 for c in ax.containers for b in list(c)[:1]), "Make the bars transparent with alpha."
assert ax.get_legend() and {x.get_text() for x in ax.get_legend().get_texts()} == set(t["House"]), "Add a legend with the names of the houses."
assert ax.get_xlabel() and ax.get_ylabel(), "Give a name to both axes."
```
### hints
- `edges = np.linspace(df[course].min(), df[course].max(), 21)` makes the limits of 20 bins.
- `plt.hist(..., bins=edges)` uses them.
- `df.groupby("House")` gives the name and the rows of each house.
### quiz
? Which chart answers "which two features are similar?"
+ the scatter plot
- the histogram
- the confusion matrix
@ One program, one question
> Similar features make a line.
? Several histograms look almost the same. How do you decide?
+ confirm with a number
- take the first one
- use more colors
@ Do not trust only your eyes
> First your eyes, and then a measure.
? What do you do with the chart at the evaluation?
+ say one clear sentence about what it shows
- show only the code
- read all the numbers
@ At the evaluation
> The point is to see something, and to explain it.
### summary
Each chart answers one question of the subject. You must see the answer, and say it in one sentence.
#### What to remember
- Histogram: which course is the same for all the houses?
- Scatter plot: which two features are similar?
- Pair plot: which features do I give to the model?
- When your eyes are not sure, use a number.

## Choose your features and explain why
### level
important
### overview
Now use your charts to decide which columns go into the model. There is no single right answer, but you must be able to defend yours.
### course
#### A simple method
1. Remove what is not a course: index, names, birthday.
2. Remove the courses where all the houses are the same.
3. In each pair of similar courses, keep one.
4. Look at what is left in the pair plot. Which courses separate which houses?
5. Train with these. Then remove one at a time: if the validation result does not change, you do not need it.
#### Write your reasons
Make a small table in your `notes/` folder. It is excellent for the evaluation:

| Course | Keep? | Why |
|---|---|---|
| ... | no | same histogram for the four houses |
| ... | no | correlation of −1 with ... |
| ... | yes | separates ... from the others |
#### Do not look for the perfect list
Several lists can reach 98%. A small list that you understand is better than a big one that you cannot explain.
### solved
Test if a feature is really necessary: compare the model with it and without it.
```begin
import numpy as np
import pandas as pd

df = pd.read_csv("students.csv").dropna()
everything = ["Potions", "Runes", "Flying", "History"]

def score(columns):
    pass          # write your code here, in place of pass


# try it
print("all", score(everything))
for c in everything:
    print("without", c, score([x for x in everything if x != c]))
```
### plan
1. **A simple classifier is enough** to compare. I give each student to the house with the nearest center. It is short, and it needs no training loop.
2. **Honest measure:** learn the centers on one half, and test on the other half.
3. **Remove each feature** in turn and look at the difference.
### solution
```python
# NumPy, for the arrays
import numpy as np
# Pandas, for the tables
import pandas as pd

# read the file, and remove the rows with a hole
df = pd.read_csv("students.csv").dropna()
# the middle: first half to train, second half to test
half = len(df) // 2

# give a score to a list of columns
def score(columns):
    # the columns as an array of numbers
    X = df[columns].to_numpy(float)
    # mean and std of the training half only
    mean, std = X[:half].mean(axis=0), X[:half].std(axis=0)
    # standardize everything with them
    X = (X - mean) / std
    # the right answers
    y = df["House"].to_numpy()
    # each house one time
    names = np.unique(y)
    # the mean student of each house
    centers = np.array([X[:half][y[:half] == h].mean(axis=0) for h in names])
    # the distance of each test student to each center
    distance = ((X[half:, None] - centers) ** 2).sum(axis=2)
    # the nearest center is the answer: how many are right?
    return (names[distance.argmin(axis=1)] == y[half:]).mean().round(3)

# all the features
everything = ["Potions", "Runes", "Flying", "History"]
# the score with all of them
print("all", score(everything))
# remove one feature each time
for c in everything:
    # if the score does not fall, the feature is not necessary
    print("without", c, score([x for x in everything if x != c]))
```
```output
all 0.978
without Potions 0.753
without Runes 0.624
without Flying 0.946
without History 0.978
```
### practice
Write `analyse(df, courses)`. It returns a dict with a decision for each course, following these rules in this order:

1. `"homogeneous"` if the **score** is under 0.5. The score is: the std of the four house means, divided by the average of the four house stds. Use the Pandas `.std()`, as in the feature selection lesson.
2. `"similar to X"` if the correlation with an earlier **kept** course X is above 0.95 or under −0.95
3. `"keep"` in the other cases

Go through the courses in the order you receive them.
```starter
import pandas as pd

def analyse(df, courses):
    pass


df = pd.read_csv("students.csv")
print(analyse(df, ["Potions", "Runes", "Flying", "History", "Astronomy"]))
```
```tests
import pandas as pd
t = pd.read_csv("students.csv")
r = analyse(t, ["Potions", "Runes", "Flying", "History", "Astronomy"])
assert r is not None, "analyse returns nothing yet."
want = {"Potions": "keep", "Runes": "keep", "Flying": "keep", "History": "homogeneous", "Astronomy": "similar to Runes"}
for c in want: assert r.get(c) == want[c], f"For {c}, the answer should be {want[c]!r}, but you have {r.get(c)!r}."
r = analyse(t, ["Astronomy", "Runes"])
assert r == {"Astronomy": "keep", "Runes": "similar to Astronomy"}, "The first course of a similar pair is kept, and the later one is refused."
```
### hints
- `g = df.groupby("House")[course]`, then `g.mean().std() / g.std().mean()`.
- Keep a list of the courses that you accepted, and compare each new course with this list.
- `df[a].corr(df[b])` ignores the holes.
### quiz
? You remove one course, and the validation result does not change. What do you conclude?
+ you do not need this course
- the model is broken
- you must remove all the courses
@ A simple method
> A small list is easier to explain.
? What is a good reason to refuse a course?
+ its histogram is the same for the four houses
- I do not like its name
- I tried it and it felt bad
@ Write your reasons
> Write each reason in your notes, with its chart.
? Is there only one right list of features?
+ no, several lists can reach 98%
- yes, the one of the subject
- yes, the longest one
@ Do not look for the perfect list
> Choose one that you can explain.
### summary
There are several good lists of features. Choose a short one that you can defend with your charts.
#### What to remember
- Remove courses that do not separate the houses, and courses that repeat another one.
- Remove one course and measure again. If nothing changes, you do not need it.
- Write each reason in your notes, with its chart.

## Train one classifier per house
### level
important
### overview
The heart of the project: a program that reads the training file, trains four logistic regressions with gradient descent, and saves everything in a file.
### course
#### The plan
1. Read the file and take the chosen features.
2. Learn how to fill the holes, or remove the rows with holes.
3. Learn the mean and std, then standardize.
4. Add the column of ones.
5. For each house: y is 1 or 0, then gradient descent.
6. Save.
#### What must be in the file
The prediction program knows nothing except this file. So save:

- the names of the features, in order
- the values for the holes, the means and the stds
- the thetas of each house

**Example: arrays in a JSON file**
```python
import json
import numpy as np

model = {"features": ["Potions"], "mean": np.array([58.9]), "thetas": {"Ravenclaw": np.array([0.1, 2.3])}}
ready = {"features": model["features"], "mean": model["mean"].tolist(),
         "thetas": {h: t.tolist() for h, t in model["thetas"].items()}}
print(json.dumps(ready))
```
```output
{"features": ["Potions"], "mean": [58.9], "thetas": {"Ravenclaw": [0.1, 2.3]}}
```
**Explanation:**
- `.tolist()` changes an array into a normal list, and JSON accepts lists.
- `{h: t.tolist() for h, t in ...}` does it for the thetas of each house.
- `json.dumps` gives the text, without a file. It is good to check before you save.
JSON does not understand NumPy arrays, so use `.tolist()`.
#### Check that it learns
Print the log loss of each house from time to time. It must go down from 0.693. If it does not, look at the sign, the learning rate and the scaling.
### solved
Show the log loss during a training, and stop when it no longer improves.
```begin
import numpy as np

rng = np.random.default_rng(0)
x = rng.normal(0, 1, 100)
y = (x + rng.normal(0, 0.8, 100) > 0).astype(int)
X = np.column_stack([np.ones(100), x])

# write your code here
```
### plan
1. **At the start,** all the thetas are 0, so every probability is 0.5 and the cost is 0.693.
2. **Compute the cost every 100 steps** only, to save time.
3. **Stop** when the improvement is under a small limit.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a generator with a fixed start
rng = np.random.default_rng(0)
# 100 values of one feature
x = rng.normal(0, 1, 100)
# the right answers, with some noise
y = (x + rng.normal(0, 0.8, 100) > 0).astype(int)
# add a column of 1 for the start value
X = np.column_stack([np.ones(100), x])

# the thetas start at 0, and there is no old cost
theta, before = np.zeros(2), None
# a maximum, so the loop always ends
for step in range(10001):
    # the probabilities now
    p = 1 / (1 + np.exp(-(X @ theta)))
    # not at each step, only every 100 steps
    if step % 100 == 0:
        # the log loss
        cost = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))
        # print the progress
        print(step, round(cost, 5))
        # did it improve by almost nothing?
        if before is not None and before - cost < 1e-5:
            # then stop the training
            break
        # remember the cost for the next comparison
        before = cost
    # one step of gradient descent
    theta -= 0.5 * X.T @ (p - y) / len(y)
```
```output
0 0.69315
100 0.40682
200 0.40649
300 0.40649
```
### practice
Write `train_model(df, features, target)`. `df` can have holes in the features. Return a dict that **JSON can save**, with these keys:

- `"features"`: the list of names
- `"fill"`: the medians
- `"mean"` and `"std"`: computed after filling the holes
- `"thetas"`: a dict from each house to its list of thetas (theta0 first)

Do not use scikit-learn. Do not change `df`.
```starter
import json
import numpy as np
import pandas as pd

def train_model(df, features, target="House"):
    pass


df = pd.read_csv("students.csv")
model = train_model(df, ["Potions", "Runes", "Flying"])
print(model)
```
```tests
import json, numpy as np, pandas as pd
assert "sklearn" not in code, "Write it yourself, without sklearn."
t = pd.read_csv("students.csv"); F = ["Potions", "Runes", "Flying"]; copy = t.copy()
m = train_model(t, F)
assert m is not None, "train_model returns nothing yet."
assert t.equals(copy), "You changed df. Work on a copy."
missing = {"features", "fill", "mean", "std", "thetas"} - set(m)
assert not missing, f"These keys are missing: {missing}."
try: m = json.loads(json.dumps(m))
except TypeError as e: raise AssertionError(f"JSON cannot save your model: {e}. Use .tolist().")
V = t[F].to_numpy(float); fill = np.nanmedian(V, 0); V = np.where(np.isnan(V), fill, V)
assert np.allclose(m["fill"], fill), "fill should contain the median of each feature."
assert np.allclose(m["mean"], V.mean(0)) and np.allclose(m["std"], V.std(0), rtol=.01), "The mean or the std is not right. Compute them after filling the holes."
assert set(m["thetas"]) == set(t["House"]), "There should be one list of thetas per house."
assert all(len(v) == 4 for v in m["thetas"].values()), "With 3 features, each house has 4 thetas."
X_ = np.column_stack([np.ones(len(V)), (V - m["mean"]) / m["std"]]); H = list(m["thetas"])
g = np.array(H)[np.column_stack([X_ @ np.array(m["thetas"][h]) for h in H]).argmax(1)]
s = (g == t["House"]).mean()
assert s >= .95, f"Your model is right for {s:.1%} of the class. It should be at least 95%. More steps, or a bigger learning rate?"
```
### hints
- `X = df[features].to_numpy(dtype=float)` makes a new array, so `df` is safe.
- Then: fill, mean, std, standardize, column of ones, one training per house.
- 2000 steps with a rate of 0.5 are enough here.
### quiz
? What do you do after the standardization, before the gradient descent?
+ add the column of ones
- save the model
- fill the holes
@ The plan
> The 1 is for theta0.
? Why do you use `.tolist()` before saving?
+ JSON does not understand NumPy arrays
- it makes the file secret
- it sorts the thetas
@ What must be in the file
> A Python list becomes a JSON list.
? The log loss stays at 0.693. What does it mean?
+ the model does not learn
- the training is finished
- the model is perfect
@ Check that it learns
> This is the cost when it says 0.5 for everybody. Look at the sign, the rate and the scaling.
### summary
The order is: fill the holes, standardize, add the column of ones, train four models, save everything.
#### What to remember
- The four models use the same X. Only y changes.
- The file must contain all that the prediction needs: thetas, features, mean, std and medians.
- A log loss that stays at 0.693 means that the model does not learn.

## Predict houses and save them to a CSV
### level
important
### overview
The second program: read the file without houses, load the model, and write one house for each student in `houses.csv`. Every student needs an answer, even with missing grades.
### course
#### The same preparation as in the training
1. Take the features **from the model file**, in the same order.
2. Fill the holes with the saved values.
3. Standardize with the saved mean and std.
4. Compute the four probabilities, and take the highest.

If you compute a new mean here, the thetas no longer have the right meaning.
#### Write the file
Check the exact format in your subject: the names of the columns, and their order. An automatic check does not forgive a missing column.

**Example: write a CSV file**
```python
import csv

with open("result.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["Index", "Hogwarts House"])
    w.writerow([0, "Gryffindor"])
    w.writerow([1, "Hufflepuff"])
print(open("result.csv").read())
```
```output
Index,Hogwarts House
0,Gryffindor
1,Hufflepuff
```
**Explanation:**
- `csv.writer(f)` writes the commas for you. `writerow` writes one line.
- `newline=""` stops empty lines between the rows on Windows.
- We read the file again to check it: one line of names, then one line for each student.
#### Difficult cases
- The model file does not exist: say "train first", and stop.
- A feature is missing in the new file: show a clear message.
- The number of lines: one header, and exactly one line per student.
### solved
Check that an output file is correct before you give it.
```begin
import csv

text = "Index,Hogwarts House\n0,Gryffindor\n2,Slitherin\n"
houses = {"Gryffindor", "Hufflepuff", "Ravenclaw", "Slytherin"}

# write your code here
```
### plan
1. **The header** must be exactly right.
2. **The index** must go 0, 1, 2... with no hole. If I used `dropna()`, some students would be missing here.
3. **The house** must be one of the four names.
### solution
```python
# to read CSV files
import csv

# a file with two errors
text = "Index,Hogwarts House\n0,Gryffindor\n2,Slitherin\n"
# create the file
with open("check.csv", "w") as f:
    # write the text in it
    f.write(text)

# the only right names
houses = {"Gryffindor", "Hufflepuff", "Ravenclaw", "Slytherin"}
# open the file to check it
with open("check.csv") as f:
    # read all the rows
    rows = list(csv.DictReader(f))
# i starts at 0
for i, row in enumerate(rows):
    # is the index the one that we expect?
    if int(row["Index"]) != i:
        # say where the error is (+2: line 1 has the titles)
        print(f"line {i + 2}: the index is {row['Index']}, but it should be {i}")
    # is the name of the house right?
    if row["Hogwarts House"] not in houses:
        # say where the error is
        print(f"line {i + 2}: unknown house {row['Hogwarts House']}")
```
```output
line 3: the index is 2, but it should be 1
line 3: unknown house Slitherin
```
### practice
Write `predict_file(model, df, path)`. `model` is the dict of the last page. Write a CSV file in `path`, with the header `Index,Hogwarts House` and one line per student, in the same order. The index starts at 0.

A small model is given for your tests.
```starter
import csv
import numpy as np
import pandas as pd

model = {
    "features": ["Potions", "Runes"],
    "fill": [60.0, 8.0], "mean": [60.0, 8.0], "std": [16.0, 4.0],
    "thetas": {"Gryffindor": [-2, -3, 3], "Hufflepuff": [-2, -3, -3],
               "Ravenclaw": [-2, 3, 3], "Slytherin": [-2, 3, -3]},
}

def predict_file(model, df, path):
    pass


students = pd.read_csv("students.csv").head(5)
predict_file(model, students, "houses.csv")
```
```tests
import os, csv, numpy as np, pandas as pd
if os.path.exists("t.csv"): os.remove("t.csv")
M = {"features": ["b", "a"], "fill": [10.0, 0.0], "mean": [10.0, 0.0], "std": [2.0, 1.0], "thetas": {"Gryffindor": [0, 1, 0], "Slytherin": [0, 0, 1], "Ravenclaw": [0.5, 0, 0]}}
t = pd.DataFrame({"a": [0, 5, 0, np.nan], "b": [14, 10, 10, np.nan], "Index": [7, 8, 9, 10]}, index=[3, 5, 6, 9])
predict_file(M, t, "t.csv")
assert os.path.exists("t.csv"), "The file was not created. Use the path that you receive."
with open("t.csv", newline="") as f: rows = list(csv.reader(f))
assert rows and rows[0] == ["Index", "Hogwarts House"], f"The first line should be Index,Hogwarts House. It is {rows[:1]}."
assert len(rows) == 5, f"There are 4 students, so 5 lines. You have {len(rows)}. A student with holes needs an answer too."
assert [r[0] for r in rows[1:]] == ["0", "1", "2", "3"], f"The index should be 0, 1, 2, 3. You have {[r[0] for r in rows[1:]]}."
got = [r[1] for r in rows[1:]]
assert got == ["Gryffindor", "Slytherin", "Ravenclaw", "Ravenclaw"], f"The houses should be Gryffindor, Slytherin, Ravenclaw, Ravenclaw. You have {got}. Check the order of the features, the filling, the scaling and theta0."
```
### hints
- `X = df[model["features"]].to_numpy(dtype=float)` takes the columns in the order of the model.
- The filling, the scaling and the column of ones are the same as in the training.
- `enumerate(houses)` gives the index from 0.
### quiz
? Which mean do you use to standardize the new students?
+ the saved one from the training
- a new one from the new file
- 0
@ The same preparation as in the training
> With another mean, the thetas lose their meaning.
? How many lines does the result file have for 400 students?
+ 401
- 400
- fewer, if some grades are missing
@ Difficult cases
> One header, and exactly one line per student.
? The model file does not exist. What does the program do?
+ it says "train first" and stops
- it gives a random house
- it shows a long Python error
@ Difficult cases
> A clear message is always better.
### summary
Prepare the new students exactly like the training students, ask the four models, and write the best house.
#### What to remember
- Use the saved mean, std and medians. Never calculate new ones.
- Write exactly one line for each student, and a header.
- If a file is missing, say it clearly and stop.

## Reach 98% accuracy
### level
important
### overview
Your subject asks for a minimum accuracy of 98%. If you are at 90%, do not change things at random. Look at the mistakes and follow a method.
### course
#### Look at the wrong students
**Example: who is wrong?**
```python
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_predict

df = pd.read_csv("students.csv").dropna()
X, y = df[["Potions", "Runes"]], df["House"]
guess = cross_val_predict(LogisticRegression(max_iter=1000), X, y, cv=5)
print("accuracy", (guess == y).mean().round(3))
wrong = df[guess != y].assign(guess=guess[guess != y])
print(wrong[["House", "guess", "Potions", "Runes", "Flying"]])
```
```output
accuracy 0.978
          House       guess  Potions  Runes  Flying
24   Gryffindor  Hufflepuff     51.1   7.13    81.1
99    Ravenclaw   Slytherin     76.4   8.51    62.5
183   Slytherin   Ravenclaw     82.1   8.16    60.0
192  Hufflepuff  Gryffindor     36.6   8.31    79.3
```
**Explanation:**
- `cross_val_predict` gives a guess for each student, from a model that has not seen this student.
- The accuracy is 0.978. It is not 98% yet.
- `df[guess != y]` keeps only the wrong students: 4 of them. `assign` adds the guess as a new column.
Which houses are mixed? Is there another course that separates them?
#### A list to follow, in this order
1. **A bug?** Compare with scikit-learn on the same features. If it is much better, your code has a problem.
2. **Enough training?** The log loss must be flat at the end.
3. **The features.** This is almost always the reason. Add a course that separates the houses that you mix.
4. **The holes.** If two courses are similar, one can fill the holes of the other.
5. **The learning rate and regularization.** They change the result only a little.
#### Measure honestly
Always on students that the training has not seen, with cross-validation. 99% on the training data proves nothing.
#### Prepare your evaluation
Answer these without looking at your code:

1. Why four models and not one? What does each one learn?
2. Why the sigmoid? Why log loss, and not the mean squared error?
3. Which courses did you refuse, and why?
4. What do you do with missing grades, in the training and in the prediction?
5. Why must you use the mean of the training data in the prediction?
### solved
Two courses are similar: `Astronomy = 100 − 5 × Runes`. Fill the holes of Runes with Astronomy, and count how many students this saves.
```begin
import pandas as pd

df = pd.read_csv("students.csv")

# write your code here
```
### plan
1. **From the formula:** Runes = (100 − Astronomy) / 5.
2. **Only fill the holes.** Never touch a real grade.
3. **A few holes can remain,** when both grades are missing. Fill these with the median.
### solution
```python
# Pandas, for the tables
import pandas as pd

# read the file
df = pd.read_csv("students.csv")
# count the holes in the two columns
print("holes before:", df["Runes"].isna().sum(), "in Runes,", df["Astronomy"].isna().sum(), "in Astronomy")
# turn the formula around to find Runes from Astronomy
df["Runes"] = df["Runes"].fillna((100 - df["Astronomy"]) / 5)
# fill Astronomy from Runes
df["Astronomy"] = df["Astronomy"].fillna(100 - 5 * df["Runes"])
# count again: no hole remains
print("holes after: ", df["Runes"].isna().sum(), "in Runes,", df["Astronomy"].isna().sum(), "in Astronomy")
```
```output
holes before: 1 in Runes, 4 in Astronomy
holes after:  0 in Runes, 0 in Astronomy
```
### practice
The final test. Write `solve(train, test)`. Both are tables like `students.csv`, but `test` has no `House` column. Return the list of houses for `test`.

You must reach **95%** on students that you have never seen. Write everything yourself, without scikit-learn. Use the functions that you wrote on the other pages.

The practice class is small and has noise, so the limit here is 95%, not 98%.
```starter
import numpy as np
import pandas as pd

def solve(train, test):
    pass


df = pd.read_csv("students.csv")
train, test = df[:150], df[150:]
guess = solve(train, test.drop(columns="House"))
if guess is not None:
    print("accuracy:", (np.array(guess) == test["House"]).mean())
```
```tests
import numpy as np, pandas as pd
assert "sklearn" not in code, "Write it yourself, without sklearn."
t = pd.read_csv("students.csv"); order = np.random.default_rng(4).permutation(len(t)); right = 0
for part in np.array_split(order, 4):
    te = t.iloc[np.sort(part)]; tr = t.drop(te.index)
    g = solve(tr.copy(), te.drop(columns="House"))
    assert g is not None, "solve returns nothing yet."
    assert len(g) == len(te), f"There are {len(te)} students in the test, but you returned {len(g)} houses. Did you remove the ones with holes?"
    right += (np.array(g) == te["House"].to_numpy()).sum()
s = right / len(t)
assert s >= .95, f"You have {s:.1%} on new students. You need 95%. Which features do you use? What do you do with the holes?"
```
### hints
- The best features are the ones that you kept in the "Choose your features" page.
- The order: fill, standardize with the numbers of `train`, column of ones, four trainings, `argmax`.
- If you are just under 95%, use Astronomy to fill the holes of Runes.
### quiz
? What do you test first when the accuracy is low?
+ if there is a bug, by comparing with scikit-learn
- another learning rate
- another color for the charts
@ A list to follow, in this order
> If scikit-learn is much better with the same features, your code has a problem.
? There is no bug. What is almost always the reason?
+ the features
- the seed
- the name of the columns
@ A list to follow, in this order
> Add a course that separates the houses that you mix.
? How do you measure honestly?
+ on students that the training has not seen
- on the training data
- on the 10 best students
@ Measure honestly
> 99% on the training data proves nothing.
### summary
When the score is low, do not change things at random. Find the reason first.
#### What to remember
- Compare with scikit-learn. If it is much better with the same features, search the bug in your code.
- If the two are low, change the features. The confusion matrix shows where.
- Measure only on students that the training has not seen.
