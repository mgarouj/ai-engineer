# dslr :: Data exploration

## Histogram
### level
good to know
### overview
A **histogram** cuts the values into small ranges, called **bins**, and draws one bar per bin. The height is the number of values inside. It shows the distribution of one column.

In `dslr` you use it to compare the four houses in one course.
### course
#### Your first one
**Example 1: the grades in Potions**
```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("students.csv")
plt.hist(df["Potions"].dropna(), bins=20)
plt.xlabel("Grade in Potions")
plt.ylabel("Number of students")
plt.show()
```
```output
picture: histogram-1.png | the grades in Potions
```
**Explanation:**
- `dropna()` removes the missing grades.
- `bins=20` makes 20 bars. The height of a bar is the number of students.
There are two bells. Something separates the class into two groups.
#### Draw each house
**Example 2: one color for each house**
```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("students.csv")
fig, axes = plt.subplots(1, 2, figsize=(10, 4))
for ax, course in zip(axes, ["Potions", "History"]):
    for house, group in df.groupby("House"):
        ax.hist(group[course].dropna(), bins=15, alpha=0.5, label=house)
    ax.set_title(course)
axes[0].legend()
plt.show()
```
```output
picture: histogram-2.png | one color for each house
```
**Explanation:**
- `groupby("House")` gives the name of a house and its students, one house after the other.
- `alpha=0.5` makes the bars half transparent, so you see the ones behind.
- `zip(axes, [...])` gives the first chart to Potions and the second one to History.
- In **Potions**, the houses are in different places. This course helps you to guess the house.
- In **History**, all the houses are on top of each other. We say that the distribution is **homogeneous**. This course cannot help you.

`alpha=0.5` makes the bars half transparent, so you can see all the houses.
#### Choose the number of bins
Too few bins hide the shape. Too many bins show only noise. Start with 15 or 20, and try others.
### solved
Count the values of [1, 2, 2, 5, 9, 10] in 3 bins of the same size, by hand.
```begin
values = [1, 2, 2, 5, 9, 10]
bins = 3

# write your code here
```
### plan
1. **The range** goes from 1 to 10, so its size is 9. Each bin has a size of 3.
2. **The limits:** 1 to 4, 4 to 7, 7 to 10.
3. **Count:** 1, 2, 2 in the first. 5 in the second. 9 and 10 in the third.
4. **The special case:** 10 is on the last limit. It goes into the last bin, or it would be lost.
### solution
```python
# the values
values = [1, 2, 2, 5, 9, 10]
# the number of bins
bins = 3
# the two ends
low, high = min(values), max(values)
# the size of one bin
size = (high - low) / bins

# one counter for each bin, all at 0
counts = [0] * bins
# take the values one by one
for v in values:
    # in which bin does the value fall?
    i = int((v - low) / size)
    if i == bins:          # the maximum goes into the last bin
        # one bin back
        i -= 1
    # count it
    counts[i] += 1
# print the counters
print(counts)
```
```output
[3, 1, 2]
```
### practice
You cannot look at 13 charts and only say "this one looks flat". Let us measure it.

Write `spread(groups)`. It receives a dict from a house to its list of grades. Return the distance between the **biggest and the smallest mean** of the houses, divided by the std of all the grades together (use `np.std`).

Then find `most_similar`: the course with the smallest spread, among the four in `courses`.
```starter
import numpy as np
import pandas as pd

df = pd.read_csv("students.csv")
courses = ["Potions", "Runes", "Flying", "History"]

def spread(groups):
    pass


most_similar = None
print(most_similar)
```
```tests
import numpy as np
r = spread({"a": [1, 3], "b": [5, 7]})
assert r is not None, "spread returns nothing yet."
assert abs(r - 4 / np.std([1, 3, 5, 7])) < 1e-9, f"The means are 2 and 6, so divide 4 by the std of [1, 3, 5, 7]. You returned {r}."
assert spread({"a": [1, 3], "b": [3, 1]}) == 0, "Two houses with the same mean have a spread of 0."
assert most_similar == "History", f"most_similar is {most_similar!r}. Compute the spread of each course and take the smallest. Did you remove the missing values?"
```
### hints
- All the grades together: `np.concatenate(list(groups.values()))`.
- Build the groups with `{h: g[course].dropna().to_numpy() for h, g in df.groupby("House")}`.
- `min(courses, key=...)` gives the course with the smallest result of a function.
### quiz
? What is the height of one bar?
+ the number of values in this range
- the biggest value
- the mean of the range
@ Your first one
> Each bar is one bin.
? In History, the four houses are on top of each other. Is this course useful?
+ no, it cannot help to guess the house
- yes, it is the best one
- yes, because it has no holes
@ Draw each house
> The distribution is homogeneous. Look for houses in different places.
? What happens with too many bins?
+ you see mostly noise
- the shape is hidden in two big bars
- the values change
@ Choose the number of bins
> Start with 15 or 20, and try others.
### summary
A histogram cuts the values into ranges and shows how many values are in each one. It is the picture of one column.
#### What to remember
- One bar is one bin, and its height is the number of values.
- Groups in different places: a useful feature. Groups on top of each other: useless for the classifier.
- Too few bins hide the form, and too many show only noise.

## Scatter plot
### level
good to know
### overview
A **scatter plot** draws one point per student, with one course on x and another on y. It shows how **two** columns are connected.

In `dslr`, you use it to find two features that say the same thing.
### course
#### Three things to look for
**Example 1: three pairs of courses**
```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("students.csv")
fig, axes = plt.subplots(1, 3, figsize=(12, 4))
pairs = [("Runes", "Astronomy"), ("History", "Flying"), ("Potions", "Runes")]
for ax, (a, b) in zip(axes, pairs):
    ax.scatter(df[a], df[b], s=10)
    ax.set_xlabel(a)
    ax.set_ylabel(b)
plt.tight_layout()
plt.show()
```
```output
picture: scatter-plot-1.png | three pairs of courses
```
**Explanation:**
- Each pair gives the names for x and y. `s=10` is the size of the points.
- `set_xlabel` is the same as `plt.xlabel`, but for one chart.
- `tight_layout()` makes some space, so the texts do not touch.
1. **A line:** the two features are similar. You need only one.
2. **A cloud:** no connection.
3. **Separate groups:** very good for a classifier.
#### Add the houses
**Example 2: see the four groups**
```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("students.csv")
for house, group in df.groupby("House"):
    plt.scatter(group["Potions"], group["Runes"], s=15, label=house)
plt.xlabel("Potions")
plt.ylabel("Runes")
plt.legend()
plt.show()
```
```output
picture: scatter-plot-2.png | see the four groups
```
**Explanation:**
- The loop draws one group for each house, and each group gets its own color.
- `label=house` and `legend()` show which color is which house.
With only two courses, the four houses are almost completely separated. Now you can already guess the house of a new student with your eyes. Your program will do the same with numbers.
### solved
You have 5 numeric courses. How many different pairs can you draw? Make the list.
```begin
courses = ["Potions", "Runes", "Flying", "History", "Astronomy"]

# write your code here
```
### plan
1. **Each course with each other one:** 5 × 4 = 20.
2. **But (A, B) and (B, A) are the same chart** turned around, so divide by 2: 10.
3. **In code:** the second loop starts after the first course, so no pair comes twice.
### solution
```python
# the five courses
courses = ["Potions", "Runes", "Flying", "History", "Astronomy"]
# the pairs go here
pairs = []
# the first course of the pair
for i in range(len(courses)):
    # the second starts after the first, so no pair comes twice
    for j in range(i + 1, len(courses)):
        # keep the pair
        pairs.append((courses[i], courses[j]))
# how many pairs
print(len(pairs))
# look at the first three
print(pairs[:3])
```
```output
10
[('Potions', 'Runes'), ('Potions', 'Flying'), ('Potions', 'History')]
```
### practice
Write `most_similar(df, courses)`. It returns the two courses with the strongest correlation, positive **or negative**, as a tuple in the same order as in `courses`.

Do not write the answer by hand: the function must work with other data.
```starter
import pandas as pd

def most_similar(df, courses):
    pass


df = pd.read_csv("students.csv")
print(most_similar(df, ["Potions", "Runes", "Flying", "History", "Astronomy"]))
```
```tests
import pandas as pd
r = most_similar(pd.read_csv("students.csv"), ["Potions", "Runes", "Flying", "History", "Astronomy"])
assert r is not None, "most_similar returns nothing yet."
assert tuple(r) == ("Runes", "Astronomy"), f"You returned {r}. A correlation of -1 is as strong as 1, so use abs()."
t = pd.DataFrame({"a": [1, 2, 3, 4], "b": [1, 3, 2, 5], "c": [2, 4, 6, 8.1]})
assert tuple(most_similar(t, ["a", "b", "c"])) == ("a", "c"), "It does not work with other data."
assert tuple(most_similar(t, ["c", "b", "a"])) == ("c", "a"), "Keep the order of the courses list."
```
### hints
- `df[a].corr(df[b])` gives the correlation and ignores the missing values.
- Use the two loops of the exercise above, and remember the best pair so far.
### quiz
? Two courses make a clean line. What do you do?
+ keep only one of them
- keep both, they are excellent
- remove both
@ Three things to look for
> They say the same thing.
? Which picture is the best for a classifier?
+ separate groups
- one cloud
- one line
@ Three things to look for
> If the groups are apart, the house is easy to guess.
? Why do you give a color to each house?
+ to see if the houses are in different places
- to make the points bigger
- to remove the holes
@ Add the houses
> With Potions and Runes, the four houses are almost separated.
### summary
A scatter plot shows how two columns are connected: one point for each example.
#### What to remember
- A clean line: the two features say the same thing, so keep one.
- Separate groups of colors: very good for a classifier.
- Use one color for each category.

## Pair plot
### level
good to know
### overview
A **pair plot** (or scatter plot matrix) shows all the pairs of columns in one image. The diagonal shows the histogram of each column.

It is the best image to choose your features.
### course
#### How to read it
Row = the course on y. Column = the course on x. The charts above the diagonal are the same as below, turned around.

**Example: all the pairs in one picture**
```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("students.csv")
courses = ["Potions", "Runes", "Flying", "History"]
houses = sorted(df["House"].unique())
n = len(courses)

fig, axes = plt.subplots(n, n, figsize=(10, 10))
for i, y in enumerate(courses):
    for j, x in enumerate(courses):
        ax = axes[i, j]
        for house in houses:
            g = df[df["House"] == house]
            if i == j:
                ax.hist(g[x].dropna(), bins=12, alpha=0.5)
            else:
                ax.scatter(g[x], g[y], s=4)
        if i == n - 1: ax.set_xlabel(x)
        if j == 0: ax.set_ylabel(y)
plt.tight_layout()
plt.show()
```
```output
picture: pair-plot-1.png | all the pairs in one picture
```
**Explanation:**
- `subplots(n, n)` makes 4 × 4 charts. `i` is the row and `j` is the column.
- When `i == j`, a course meets itself, so we draw a histogram. In the other places, we draw points.
- The names are written only on the bottom row and the left column, to keep it clean.
#### What you should see here
- **Potions with Runes:** four clean groups. Excellent.
- **Flying:** one house is higher than the others.
- **History:** in its row and column, all the colors are mixed. It does not help.
#### With many columns
Your project has more courses, so the image is large. Make it bigger with `figsize`, make the text smaller, and save it with `plt.savefig("pair_plot.png")`. The library `seaborn` can draw it in one line with `pairplot`. Even so, build it once yourself, because you will understand it better.
### solved
How many charts are in a pair plot with 13 courses? How many are really different?
```begin
n = 13

# write your code here
```
### plan
1. **All the cells:** 13 × 13 = 169.
2. **Diagonal:** 13 histograms.
3. **Different pairs:** 13 × 12 / 2 = 78 scatter plots. The other 78 are the same ones turned around.
4. **So 91 different charts.** This is why you want one image, and not 91 windows.
### solution
```python
# the number of courses
n = 13
# each course with each course
print("cells", n * n)
# on the diagonal, a course is with itself
print("histograms", n)
# A with B is the same as B with A, so divide by 2
print("different pairs", n * (n - 1) // 2)
```
```output
cells 169
histograms 13
different pairs 78
```
### practice
Write `pair_plot(df, courses)`: a grid with one row and one column per course.

- on the diagonal: a histogram
- everywhere else: a scatter plot, with the course of the column on x and the course of the row on y

You do not need the houses for this exercise.
```starter
import pandas as pd
import matplotlib.pyplot as plt

def pair_plot(df, courses):
    n = len(courses)
    fig, axes = plt.subplots(n, n, figsize=(8, 8))
    # fill the grid here


df = pd.read_csv("students.csv")
pair_plot(df, ["Potions", "Runes", "Flying"])
plt.show()
```
```tests
import numpy as np, pandas as pd, matplotlib.pyplot as plt
plt.close("all")
t = pd.DataFrame({"a": [1.0, 2, 3], "b": [10.0, 20, 40]})
pair_plot(t, ["a", "b"])
assert plt.get_fignums(), "There is no chart."
ax = plt.gcf().axes
assert len(ax) == 4, f"With 2 courses there should be 4 charts, but there are {len(ax)}."
assert ax[0].patches and ax[3].patches, "The diagonal needs histograms."
assert ax[1].collections and ax[2].collections, "Outside of the diagonal, draw scatter plots."
assert not ax[1].patches and not ax[0].collections, "Only one kind of chart in each cell."
p = np.asarray(ax[1].collections[0].get_offsets())
assert np.allclose(p[:, 0], [10, 20, 40]) and np.allclose(p[:, 1], [1, 2, 3]), "In row 0, column 1: x must be the course of the column (b), and y the course of the row (a)."
```
### hints
- Two loops with `enumerate`, one for the rows and one for the columns.
- `axes[i, j]` is the chart in row i, column j.
- Use `if i == j` to choose between `hist` and `scatter`.
### quiz
? What is on the diagonal?
+ the histogram of each course
- the names of the houses
- a line of 1
@ How to read it
> A course with itself has no scatter plot to show.
? Why do you need only half of the image?
+ the charts above the diagonal are the same as below, turned around
- the other half shows the test data
- the other half is empty
@ How to read it
> x and y are only exchanged.
? All the colors are mixed in the row and the column of one course. What do you conclude?
+ this course does not help
- this course is the best one
- the file is broken
@ What you should see here
> A good course shows clean groups.
### summary
A pair plot shows all the pairs of columns in one image. It helps you to choose the features.
#### What to remember
- The histogram of each column is on the diagonal.
- The two halves show the same charts, so look at only one half.
- Look for clean groups. If the colors are mixed everywhere for one column, remove it.

## Missing values
### level
important
### overview
Real data has holes: a student was absent, or somebody forgot to write a grade. Pandas shows them as `NaN` ("not a number").

One `NaN` is enough to break a training: every calculation that touches it becomes `NaN` too.
### course
#### Find them
**Example 1: count the holes**
```python
import pandas as pd

df = pd.read_csv("students.csv")
print(df.isna().sum())
print("students with no hole:", len(df.dropna()), "of", len(df))
```
```output
Index        0
House        0
Hand         0
Potions      4
Runes        1
Flying       3
History      3
Astronomy    4
dtype: int64
students with no hole: 186 of 200
```
**Explanation:**
- `isna().sum()` counts the missing values of each column: 4 in Potions, 1 in Runes...
- `dropna()` removes each student with at least one hole. 186 of 200 stay, so we lose 14 students.
#### Why they are dangerous
**Example 2: one hole breaks the mean**
```python
import numpy as np

x = np.array([10.0, np.nan, 14.0])
print("mean:", x.mean())
print("mean without the holes:", np.nanmean(x))
print("nan == nan:", np.nan == np.nan)
```
```output
mean: nan
mean without the holes: 12.0
nan == nan: False
```
**Explanation:**
- Any calculation with `nan` gives `nan`, so the normal mean is lost.
- `np.nanmean` leaves the holes out: (10 + 14) / 2 = 12.
`NaN` is not even equal to itself. To test for it, use `np.isnan(x)` or `df.isna()`.
#### Three ways to fix them
| Method | Good | Bad |
|---|---|---|
| Remove the rows: `df.dropna()` | simple, nothing invented | you lose data |
| Fill with the mean or median | you keep all the rows | a little false |
| Compute from another column | very precise | only if two columns are connected |

For the **training**, removing a few rows is often fine. For the **prediction** you cannot remove anybody: you must give an answer for every student, even with holes.
#### Fill with the numbers of the training
**Example 3: use the same number for the test**
```python
import pandas as pd

train = pd.DataFrame({"grade": [10.0, None, 14.0]})
test = pd.DataFrame({"grade": [None, 18.0]})

middle = train["grade"].median()
print(train["grade"].fillna(middle).tolist())
print(test["grade"].fillna(middle).tolist())
```
```output
[10.0, 12.0, 14.0]
[12.0, 18.0]
```
**Explanation:**
- The median of the training grades is 12.
- The hole of the training part becomes 12, and the hole of the test part becomes 12 too.
- We do not calculate a new median on the test part. It is data that the model must not see.
Save this number with your model. The prediction program must use the same one.
### solved
A table has 3 columns. In each one, 10% of the values are missing at random places. About how many rows remain after `dropna()`?
```begin
columns = 3
missing = 0.10

# write your code here
```
### plan
1. **One column is complete with a probability of 0.9.**
2. **A row stays only if all three are complete.** The holes are independent, so multiply: 0.9 × 0.9 × 0.9 = 0.729.
3. **So we lose about 27% of the rows,** not 10%. With 13 columns, it would be 75%!
4. **Lesson:** choose your features first, then remove rows. Do not throw away a student for a hole in a column that you never use.
### solution
```python
# tables with 1, 3 and 13 columns
for columns in (1, 3, 13):
    # a row stays only if no column is empty: 0.9 × 0.9 × ...
    print(columns, "columns:", round(0.9 ** columns, 3), "of the rows remain")
```
```output
1 columns: 0.9 of the rows remain
3 columns: 0.729 of the rows remain
13 columns: 0.254 of the rows remain
```
### practice
Write two functions for arrays with `np.nan` inside:

- `learn_fill(X)`: the **median** of each column, without the holes
- `fill(X, values)`: a **new** array where each hole has the value of its column

`X` is a table with one row per student.
```starter
import numpy as np

def learn_fill(X):
    pass


def fill(X, values):
    pass


X = np.array([[1.0, 10.0], [np.nan, 20.0], [5.0, np.nan]])
values = learn_fill(X)
print(values)
print(fill(X, values))
```
```tests
import numpy as np
A = np.array([[1.0, 10.0], [np.nan, 20.0], [5.0, np.nan], [100.0, 90.0]])
v = learn_fill(A)
assert v is not None, "learn_fill returns nothing yet."
assert np.allclose(v, [5, 20]), f"The medians should be [5, 20], but they are {v}. One median per column."
B = fill(A, v)
assert B is not None, "fill returns nothing yet."
assert not np.isnan(B).any(), "There are still holes."
assert np.allclose(B, [[1, 10], [5, 20], [5, 20], [100, 90]]), f"Each hole needs the value of its own column. You have {B.tolist()}."
assert np.isnan(A).sum() == 2, "You changed the original array. Work on a copy."
assert np.allclose(fill(np.array([[np.nan, np.nan]]), [7, 8]), [[7, 8]]), "fill must use the values that it receives, not compute new ones."
```
### hints
- `np.nanmedian(X, axis=0)` gives one median per column.
- `np.where(np.isnan(X), values, X)` takes the value where there is a hole. Broadcasting does the rest.
### quiz
? One value of an array is `NaN`. What is `x.mean()`?
+ `NaN`
- the mean of the other values
- 0
@ Why they are dangerous
> One hole is enough to break the calculation. `np.nanmean` ignores the holes.
? Why can you not remove the rows with holes in the prediction?
+ every student needs an answer
- `dropna` does not work there
- the file would be too small to open
@ Three ways to fix them
> In the training, removing a few rows is often fine.
? With which number do you fill a hole in the test data?
+ the median of the training data
- the median of the test data
- always 0
@ Fill with the numbers of the training
> Save this number with the model.
### summary
Real data has holes, written `NaN`. One `NaN` makes each calculation that touches it `NaN` too.
#### What to remember
- In the training: remove the rows, or fill the holes.
- In the prediction: always fill, because every example needs an answer.
- Fill with the median of the **training** data, and save this number with the model.

## Encoding categories
### level
important
### overview
A model only understands numbers. **Encoding** changes categories, like a house or a hand, into numbers.

You must be careful: the numbers must not say something false.
### course
#### The trap
If you write Gryffindor = 0, Hufflepuff = 1, Ravenclaw = 2, Slytherin = 3, you tell the model that Slytherin is "bigger" than Gryffindor, and that Hufflepuff is exactly between Gryffindor and Ravenclaw. This is false.
#### One-hot encoding
Make one column per category. Only one of them is 1.

**Example 1: one column for each house**
```python
import pandas as pd

df = pd.DataFrame({"House": ["Ravenclaw", "Gryffindor", "Ravenclaw"]})
print(pd.get_dummies(df["House"], dtype=int))
```
```output
   Gryffindor  Ravenclaw
0           0          1
1           1          0
2           0          1
```
**Explanation:**
- `get_dummies` makes a column for Gryffindor and one for Ravenclaw.
- The first student is in Ravenclaw: 0 and 1.
- `dtype=int` writes 0 and 1, and not False and True.
#### Which one to use
| Kind | Example | Encoding |
|---|---|---|
| Two values | Left, Right | 0 and 1 |
| With an order | small, medium, big | 0, 1, 2 |
| No order | houses, colors | one-hot |
#### The target of your project
You will train one classifier per house. For each one, the target is one column of the one-hot table: "is it a Gryffindor, yes or no?"

**Example 2: yes or no for one house**
```python
import pandas as pd

df = pd.read_csv("students.csv")
y = (df["House"] == "Gryffindor").astype(int)
print(df["House"].head(8).tolist())
print(y.head(8).tolist())
```
```output
['Gryffindor', 'Hufflepuff', 'Slytherin', 'Slytherin', 'Hufflepuff', 'Ravenclaw', 'Hufflepuff', 'Ravenclaw']
[1, 0, 0, 0, 0, 0, 0, 0]
```
**Explanation:**
- `== "Gryffindor"` gives True or False for each student.
- `astype(int)` changes True into 1 and False into 0.
- Only the first of these 8 students is in Gryffindor, so only the first number is 1.
### solved
Encode ["cat", "dog", "cat", "bird"] as one-hot, without Pandas.
```begin
values = ["cat", "dog", "cat", "bird"]

# write your code here
```
### plan
1. **Find the categories,** each one once. Sort them, so the order is always the same: bird, cat, dog.
2. **For each value, one row** with as many numbers as categories.
3. **The number is 1** when the category of the column is the value, and 0 elsewhere.
4. **Check:** each row must have exactly one 1.
### solution
```python
# the values
values = ["cat", "dog", "cat", "bird"]
# each category one time, in order
categories = sorted(set(values))
# one row for each value: 1 in its column, 0 in the others
table = [[1 if c == v else 0 for c in categories] for v in values]
# the names of the columns
print(categories)
# take each row
for row in table:
    # print it
    print(row)
```
```output
['bird', 'cat', 'dog']
[0, 1, 0]
[0, 0, 1]
[0, 1, 0]
[1, 0, 0]
```
### practice
Write two functions:

- `one_hot(values, categories)` returns a NumPy array with one row per value and one column per category. For an unknown value, the row has only zeros.
- `decode(table, categories)` does the opposite: for each row, it gives the category of the **biggest** number.

You need the second one at the end of the project, to go from numbers to house names.
```starter
import numpy as np

def one_hot(values, categories):
    pass


def decode(table, categories):
    pass


houses = ["Gryffindor", "Hufflepuff", "Ravenclaw", "Slytherin"]
print(one_hot(["Ravenclaw", "Gryffindor"], houses))
print(decode(np.array([[0.1, 0.2, 0.9, 0.3]]), houses))
```
```tests
import numpy as np
t = one_hot(["b", "a", "z"], ["a", "b", "c"])
assert t is not None, "one_hot returns nothing yet."
assert np.shape(t) == (3, 3), f"The shape should be (3, 3), but it is {np.shape(t)}."
assert np.array_equal(np.asarray(t), [[0, 1, 0], [1, 0, 0], [0, 0, 0]]), f"You returned {np.asarray(t).tolist()}."
d = decode(np.array([[.1, .7, .2], [.9, .8, 0]]), ["a", "b", "c"])
assert d is not None and list(d) == ["b", "a"], f"decode should give ['b', 'a'], but it gives {d}."
assert list(decode(one_hot(["c", "a"], ["a", "b", "c"]), ["a", "b", "c"])) == ["c", "a"], "decode must undo one_hot."
```
### hints
- The solution above, inside `np.array(...)`, is almost `one_hot`.
- `np.argmax(table, axis=1)` gives the position of the biggest number in each row.
### quiz
? What is wrong with Gryffindor = 0, Hufflepuff = 1, Ravenclaw = 2?
+ it says that one house is bigger than another
- a model cannot read 0
- there are too many numbers
@ The trap
> The numbers must not say something false.
? In a one-hot table, how many 1 are in each row?
+ one
- four
- it depends on the house
@ One-hot encoding
> One column per category, and only one of them is 1.
? The sizes are small, medium and big. Which encoding is good?
+ 0, 1, 2
- only one-hot
- random numbers
@ Which one to use
> Here the order is real, so the numbers say something true.
### summary
A model needs numbers, so change each category into numbers. But these numbers must not say something false.
#### What to remember
- No order, like a house: use one-hot, one column of 0 and 1 for each category.
- A real order, like small, medium, big: use 0, 1, 2.
- Use the same encoding for the training and for the prediction.

## Standardization
### level
important
### overview
**Standardization** gives each column a mean of 0 and a std of 1: `(x − mean) / std`. You used it for one column in step 1. Now you have many columns, so each one needs its own mean and std.

Without it, gradient descent is slow or explodes, because the columns have different scales.
### course
#### One line for the whole table
**Example: the first student, before and after**
```python
import pandas as pd

df = pd.read_csv("students.csv")[["Potions", "Runes", "Flying"]].dropna()
X = df.to_numpy()
mean = X.mean(axis=0)
std = X.std(axis=0)
Z = (X - mean) / std
print("before", X[0])
print("after ", Z[0].round(2))
print("means ", Z.mean(axis=0).round(6), "stds", Z.std(axis=0))
```
```output
before [45.8  13.11 80.2 ]
after  [-0.8   1.18  1.7 ]
means  [ 0. -0.  0.] stds [1. 1. 1.]
```
**Explanation:**
- The Potions grade 45.8 becomes -0.8: a bit under the mean.
- Flying becomes 1.7: far over the mean.
- After the change, each column has a mean of 0 and a std of 1. `-0.` is only 0.
`axis=0` goes down the rows, so you get one result per column. Broadcasting does the subtraction for every student.
#### Learn on the training data, use everywhere
This is the most important rule. Compute the mean and the std on the **training** data. Save them. Use the **same** numbers for the test data.

Imagine that you must predict one single student. The mean of one student is the student, so you would get 0 for every course. It makes no sense to compute them again.
#### What about a column that never changes?
Its std is 0, and you divide by 0. This column brings no information. Replace the std by 1, or remove the column.
### solved
The training data has a mean of 50 and a std of 10. Standardize the test grades 50, 65 and 20.
```begin
mean, std = 50, 10

# write your code here
```
### plan
1. **Use the numbers of the training,** 50 and 10. I do not look at the mean of the test grades.
2. (50 − 50) / 10 = 0. This student is exactly average.
3. (65 − 50) / 10 = 1.5, and (20 − 50) / 10 = −3.
4. **−3 is rare.** I look at this student, but I keep them.
### solution
```python
# the numbers of the training data
mean, std = 50, 10
# the three test grades
for grade in (50, 65, 20):
    # subtract the mean, divide by the std
    print(grade, (grade - mean) / std)
```
```output
50 0.0
65 1.5
20 -3.0
```
### practice
Write a class `Scaler`, like the one of scikit-learn:

- `fit(X)` learns the mean and the std of each column, then returns `self`
- `transform(X)` returns the standardized table, with the numbers that were learned

If a column never changes, use 1 in place of its std. Do not import sklearn.
```starter
import numpy as np

class Scaler:
    def fit(self, X):
        pass

    def transform(self, X):
        pass


train = np.array([[1.0, 100.0], [3.0, 300.0]])
scaler = Scaler()
scaler.fit(train)
print(scaler.transform(train))
```
```tests
import numpy as np
assert "sklearn" not in code, "Write it yourself, without sklearn."
A = np.array([[1.0, 100, 7], [3.0, 300, 7]])
s = Scaler(); r = s.fit(A)
Z = s.transform(A)
assert Z is not None, "transform returns nothing yet."
assert np.all(np.isfinite(Z)), "There is a nan or inf. What happens when the std is 0?"
assert np.allclose(Z, [[-1, -1, 0], [1, 1, 0]]), f"You returned {Z.tolist()}."
assert np.allclose(s.transform(np.array([[2.0, 400, 7]])), [[0, 2, 0]]), "transform must use the numbers learned in fit, not compute them again."
assert r is s, "fit must return self."
assert np.allclose(A, [[1, 100, 7], [3, 300, 7]]), "Do not change the table that you receive."
```
### hints
- `X.mean(axis=0)` and `X.std(axis=0)`.
- `np.where(std == 0, 1, std)` replaces the zeros.
- Save the numbers in `self.mean` and `self.std`.
### quiz
? Why do we use `axis=0` for the mean?
+ to get one mean per column
- to get one mean per student
- to get one mean for the whole table
@ One line for the whole table
> Each course needs its own mean and std.
? Which mean do you use for the test data?
+ the mean of the training data
- the mean of the test data
- the mean of both together
@ Learn on the training data, use everywhere
> Compute it one time on the training data, save it, and use it everywhere.
? A column always has the same value. What is the problem?
+ its std is 0, and you divide by 0
- its mean is 0
- nothing, it is a good feature
@ What about a column that never changes?
> It brings no information. Remove it, or replace the std by 1.
### summary
`(x − mean) / std` gives each column a mean of 0 and a std of 1. Then one learning rate works for all the columns.
#### What to remember
- Each column has its own mean and std: `axis=0`.
- Calculate them on the training data only, save them, and use them for all new data.
- A column with a std of 0 says nothing. Remove it, or you divide by 0.

## Feature selection
### level
important
### overview
**Feature selection** means: keep the columns that help, and remove the others.

More columns is not always better. Useless ones add noise, slow the training, and create more rows with holes.
### course
#### Three reasons to remove a column
1. **It does not separate the groups.** The histogram is the same for every house.
2. **It repeats another column.** The correlation is near 1 or −1.
3. **It has nothing to do with the question.** For example the index, the name, or the birthday.
#### Measure how well a column separates
Compare two distances: between the houses, and inside a house. A good feature has houses far from each other, and students of one house close together.

**Example: give a score to each course**
```python
import pandas as pd

df = pd.read_csv("students.csv")
for course in ["Potions", "Runes", "Flying", "History", "Astronomy"]:
    g = df.groupby("House")[course]
    between = g.mean().std()
    within = g.std().mean()
    print(f"{course:10} between {between:6.2f}  within {within:5.2f}  score {between / within:.2f}")
```
```output
Potions    between  17.24  within  6.79  score 2.54
Runes      between   4.12  within  1.42  score 2.91
Flying     between   9.82  within  8.56  score 1.15
History    between   1.03  within 10.09  score 0.10
Astronomy  between  20.52  within  7.12  score 2.88
```
**Explanation:**
- `g.mean().std()` says how far the houses are from each other.
- `g.std().mean()` says how different the students are inside a house.
- Potions: 17.24 / 6.79 = 2.54. A big score means that the houses are easy to separate.
History has a score near 0, so it does not help. Runes and Astronomy have the best scores, and they are almost equal, because they carry the same information. Potions comes next, and it brings something new.
#### One column alone is not always enough
Potions alone gives two groups, not four. Runes alone also gives two. **Together** they give four. So look at pairs too, with the pair plot.
#### Be ready to explain
At your evaluation, "I tried and it works" is a weak answer. A strong answer is: "I removed this one because its histogram is the same for all houses, and this one because its correlation with that one is −1. Here are the charts."
### solved
You must choose between these columns to guess if a student passes an exam: hours of study, minutes of study, shoe size, student id.
```begin
hours = [1, 2, 3, 4]
minutes = [60, 120, 180, 240]
shoe_size = [42, 38, 44, 39]
student_id = [101, 102, 103, 104]

# write your code here
```
### plan
1. **Student id:** it is only a name made of digits. Remove it.
2. **Shoe size:** no connection. Remove it.
3. **Hours and minutes of study:** the same information, with a correlation of 1. Keep one.
4. **Result:** one column is enough here.
### solution
```python
# one feature
hours = [1, 2, 3, 4]
# the same information in minutes
minutes = [h * 60 for h in hours]
# look at it
print(minutes)
# always 60, so the second column gives nothing new
print("minutes / hours is always", {m / h for m, h in zip(minutes, hours)})
# shoe size and student id do not help either
print("keep:", ["hours of study"])
```
```output
[60, 120, 180, 240]
minutes / hours is always {60.0}
keep: ['hours of study']
```
### practice
Write `choose(scores, similar, limit)`:

- `scores` is a dict from a column to its score (bigger is better)
- `similar` is a list of pairs of columns that say the same thing
- keep the columns with a score of at least `limit`
- if both columns of a similar pair are left, remove the one with the smaller score

Return the names from the best score to the worst.
```starter
def choose(scores, similar, limit):
    pass


scores = {"Potions": 2.54, "Runes": 2.91, "History": 0.1, "Astronomy": 2.88, "Flying": 1.15}
print(choose(scores, [("Runes", "Astronomy")], 0.5))
```
```tests
s = {"Potions": 2.54, "Runes": 2.91, "History": 0.1, "Astronomy": 2.88, "Flying": 1.15}
r = choose(s, [("Runes", "Astronomy")], .5)
assert r is not None, "choose returns nothing yet."
assert list(r) == ["Runes", "Potions", "Flying"], f"You returned {r}. It should be ['Runes', 'Potions', 'Flying']."
assert list(choose(s, [("Astronomy", "Runes")], .5)) == ["Runes", "Potions", "Flying"], "The order inside a pair must not matter."
assert list(choose({"a": 1, "b": .2}, [("a", "b")], .5)) == ["a"], "b is already removed by the limit. That must not be a problem."
assert list(choose({"a": 1, "b": .5}, [], .5)) == ["a", "b"], "A score equal to the limit is kept."
assert len(s) == 5, "Do not change the dict that you receive."
```
### hints
- First build a new dict with the good scores only.
- For each pair, test that both names are still in this dict. Then remove the weaker one with `del`.
- `sorted(kept, key=kept.get, reverse=True)` sorts the names by score.
### quiz
? Which column do you remove?
+ one with the same histogram for every house
- one with houses in different places
- one with a few holes
@ Three reasons to remove a column
> It does not separate the groups.
? What does a good feature look like?
+ the houses are far apart, and each house is close together
- all the students have the same grade
- the values are very big
@ Measure how well a column separates
> Compare the distance between the houses with the distance inside a house.
? Potions gives two groups, and Runes gives two groups. What do they give together?
+ four groups can be separated
- still two groups
- nothing more, so remove one
@ One column alone is not always enough
> Look at pairs too, not only at one column.
### summary
Keep the columns that help, and remove the others. More columns is not always better.
#### What to remember
- A good feature: the groups are far apart, and each group is close together.
- Remove a feature that is the same for all the groups, and one of two features that say the same thing.
- Two features that are weak alone can be strong together.
