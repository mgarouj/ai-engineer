# dslr :: Statistics

## Count, min, max
### level
important
### overview
The first three questions about any column of data: **how many** values are there, what is the **smallest**, and what is the **biggest**?

They look too easy, but they find most problems in a dataset: missing values, impossible values, and wrong units. In `dslr` you write them yourself, without the ready functions.
### course
#### Our practice class
From here, the code boxes have a file called `students.csv`. It is an **invented** class of 200 students. The file of your 42 project is different, so you will have to explore it yourself.

**Example 1: look at the first lines of the file**
```python
with open("students.csv") as f:
    for i in range(5):
        print(f.readline().strip())
```
```output
Index,House,Hand,Potions,Runes,Flying,History,Astronomy
0,Gryffindor,Right,45.8,13.11,80.2,66.1,
1,Hufflepuff,Right,42.9,4.68,59.7,63.7,
2,Slytherin,Left,77.2,4.56,64.0,47.6,77.2
3,Slytherin,Right,70.1,1.33,49.7,58.8,93.35
```
**Explanation:**
- `f.readline()` reads one line each time, so the loop shows 5 lines.
- The first one has the names of the columns.
- The line of student 0 ends with a comma and nothing after it: the grade in Astronomy is missing.
Look at the end of the first lines: two commas with nothing between them, or a comma at the end, mean that a grade is **missing**.
#### Count only the real values
The count is not the number of rows. It is the number of values that exist.

**Example 2: count the grades that exist**
```python
import csv

with open("students.csv") as f:
    rows = list(csv.DictReader(f))

potions = [float(r["Potions"]) for r in rows if r["Potions"] != ""]
print("rows:", len(rows))
print("grades in Potions:", len(potions))
print("missing:", len(rows) - len(potions))
```
```output
rows: 200
grades in Potions: 196
missing: 4
```
**Explanation:**
- `list(csv.DictReader(f))` makes a list with one dict for each student: 200 rows.
- `if r["Potions"] != ""` leaves out the empty grades.
- 200 - 196 = 4 grades are missing.
#### Find the minimum
Remember the best value so far. Look at each value: if it is smaller, it becomes the new best.

**Example 3: find the smallest value**
```python
values = [45.8, 42.9, 77.2, 24.3, 62.6]
smallest = values[0]
for v in values:
    if v < smallest:
        smallest = v
        print("new smallest:", smallest)
print("result:", smallest)
```
```output
new smallest: 42.9
new smallest: 24.3
result: 24.3
```
**Explanation:**
- We start with the first value, 45.8.
- 42.9 is smaller, so it becomes the new best. 77.2 is not. 24.3 is smaller again.
- At the end, `smallest` is 24.3.
Start with the **first value**, never with 0. With 0, a list of positive numbers would always give 0.
#### What these numbers tell you
- Different counts in different columns: some values are missing.
- A minimum of −5 for a grade: something is wrong in the file.
- One column goes from 0 to 1 and another from 0 to 100000: you will need scaling.
### solved
Find the count, the min and the max of `[3, None, -2, 8, None]` in only one loop.
```begin
values = [3, None, -2, 8, None]

# write your code here
```
### plan
1. **None is not a value,** so skip it first.
2. **I cannot start with the first element,** because it could be None. So I start with `None`, which means "nothing seen yet".
3. **For each real value:** add 1 to the count. Then change the min if there is no min yet, or if the value is smaller. Do the same for the max.
4. **Expected:** count 3, min −2, max 8.
### solution
```python
# None means that the value is absent
values = [3, None, -2, 8, None]

# how many values we have
count = 0
# we do not know the min and the max yet
low = high = None
# look at each value
for v in values:
    # is the value absent?
    if v is None:
        # go to the next one
        continue
    # count it
    count += 1
    # is it the first value, or a smaller one?
    if low is None or v < low:
        # the new min
        low = v
    # is it the first value, or a bigger one?
    if high is None or v > high:
        # the new max
        high = v
# print the three results
print(count, low, high)
```
```output
3 -2 8
```
### practice
Write `summary(texts)`. It receives a list of texts, as they come from a CSV file. An empty text `""` is a missing value.

Return `(count, min, max)` as numbers. If there is no value at all, return `(0, None, None)`. Do not use `min`, `max`, `len`, `sum`, `sorted` or an import.
```starter
def summary(texts):
    pass


print(summary(["45.8", "", "24.3", "77.2"]))
```
```tests
import re
assert not re.search(r"\b(min|max|len|sum|sorted)\s*\(|\bimport\b|\.sort\(|\.count\(", code), "Write it with a loop, without min, max, len, sum, sorted, count or import."
r = summary(["45.8", "", "24.3", "77.2"])
assert r is not None, "summary returns nothing yet."
assert tuple(r) == (3, 24.3, 77.2), f"You returned {r}. It should be (3, 24.3, 77.2)."
assert tuple(summary(["-5", "-9"])) == (2, -9, -5), "It must work with negative numbers too. Do you start with 0?"
assert tuple(summary(["9", "10"])) == (2, 9, 10), "Compare numbers, not texts. As texts, \"10\" comes before \"9\"."
assert tuple(summary(["", ""])) == (0, None, None), "With no value, return (0, None, None)."
```
### hints
- Skip the empty texts first, with `if t == "": continue`.
- Use `float(t)` before you compare.
- Start `low` and `high` with `None`, as in the exercise above.
### quiz
? A column has 200 rows, and 5 grades are missing. What is the count?
+ 195
- 200
- 5
@ Count only the real values
> Count only the values that exist.
? You search the minimum. Why do you start with the first value and not with 0?
+ with 0, positive numbers would always give 0
- 0 is not a number
- it is faster
@ Find the minimum
> No positive value is smaller than 0, so 0 would stay.
? The minimum of a grade is −5. What does it tell you?
+ something is wrong in the file
- you need a smaller learning rate
- nothing, this is normal
@ What these numbers tell you
> These simple numbers find impossible values.
### summary
Three simple numbers that you look at first in each column. They find missing values, impossible values and wrong units.
#### What to remember
- Count only the values that exist.
- To find the min or the max, start with the **first value**, and not with 0.
- A minimum or a maximum that is impossible means a mistake in the file.

## Percentiles and quartiles
### level
good to know
### overview
Sort your values from small to big. The **25th percentile** is the value with 25% of the data below it. The 25%, 50% and 75% are called **quartiles**, and the 50% is the **median**: the middle.

They describe the data better than the mean when a few values are very strange.
### course
#### The median is hard to disturb
**Example 1: one very rich person**
```python
import statistics

salaries = [2000, 2100, 2200, 2300, 2400]
print(statistics.mean(salaries), statistics.median(salaries))

salaries[-1] = 100000
print(statistics.mean(salaries), statistics.median(salaries))
```
```output
2200 2200
21720 2200
```
**Explanation:**
- At the start, the mean and the median are both 2200.
- `salaries[-1] = 100000` changes the last salary. The mean jumps to 21720.
- The median is the value in the middle, and it is still 2200.
The mean jumped, and it does not describe anybody anymore. The median did not move.
#### How to compute a percentile
1. Sort the values.
2. Find the position: `(n - 1) × p / 100`.
3. If the position is a whole number, take that value.
4. If it is between two values, take a part of the way between them. This is called **interpolation**.

**Example 2: find the 25% by hand**
```python
values = [10, 20, 30, 40]
position = (len(values) - 1) * 25 / 100
print("position:", position)

low = int(position)
part = position - low
print(values[low] + part * (values[low + 1] - values[low]))
```
```output
position: 0.75
17.5
```
**Explanation:**
- The position is (4 - 1) × 25 / 100 = 0.75. It is between the positions 0 and 1.
- `low` is 0 and `part` is 0.75.
- The result is 10 + 0.75 × (20 - 10) = 17.5.
The position is 0.75, so we go 75% of the way from 10 to 20: 17.5.
#### Check with Pandas
**Example 3: the same with pandas**
```python
import pandas as pd

print(pd.Series([10, 20, 30, 40]).quantile([0.25, 0.5, 0.75]))
```
```output
0.25    17.5
0.50    25.0
0.75    32.5
dtype: float64
```
**Explanation:**
- `quantile` takes parts of 1: 0.25 is 25%, 0.5 is the median.
- 17.5 is the same number that we found by hand.
There are other ways to compute percentiles, with small differences. This one is the default of Pandas and NumPy, so you can compare your result with them.
### solved
Find the 25%, 50% and 75% of [7, 1, 3, 9, 5].
```begin
values = [7, 1, 3, 9, 5]

# write your code here
```
### plan
1. **Sort first:** [1, 3, 5, 7, 9]. Forgetting this is the most common mistake.
2. **Positions,** with n − 1 = 4: 25% gives 1, 50% gives 2, 75% gives 3.
3. **All are whole numbers,** so no interpolation: 3, 5 and 7.
### solution
```python
# always sort first
values = sorted([7, 1, 3, 9, 5])
# the three quartiles
for p in (25, 50, 75):
    # the place of the value: (n − 1) × p / 100
    position = (len(values) - 1) * p / 100
    # the places are whole numbers here, so take the value directly
    print(p, "position", position, "value", values[int(position)])
```
```output
25 position 1.0 value 3
50 position 2.0 value 5
75 position 3.0 value 7
```
### practice
Write `percentile(values, p)` with interpolation. `p` goes from 0 to 100. You can use `sorted` and `len`, but no import.

It must not change the list that it receives.
```starter
def percentile(values, p):
    pass


print(percentile([40, 10, 30, 20], 25))
```
```tests
assert "import" not in code, "Do not import anything."
r = percentile([40, 10, 30, 20], 25)
assert r is not None, "percentile returns nothing yet."
assert abs(r - 17.5) < 1e-9, f"percentile([40, 10, 30, 20], 25) should be 17.5, but it is {r}. Did you sort?"
assert percentile([7, 1, 3, 9, 5], 50) == 5, "The 50% of [7, 1, 3, 9, 5] is 5."
try: assert percentile([1, 2, 3], 100) == 3 and percentile([1, 2, 3], 0) == 1, "p = 0 is the minimum and p = 100 is the maximum."
except IndexError: raise AssertionError("With p = 100, there is no value after the last one. Be careful with low + 1.")
assert percentile([8], 75) == 8, "With one value, every percentile is that value."
v = [3, 1, 2]; percentile(v, 50)
assert v == [3, 1, 2], "You changed the list of the caller. Use sorted(values), not values.sort()."
import numpy as np
v = [2.5, 9, -4, 7, 1, 1, 30]
for p in (10, 25, 33, 75, 90): assert abs(percentile(v, p) - np.percentile(v, p)) < 1e-9, f"Wrong result for p = {p}."
```
### hints
- The position is `(len(v) - 1) * p / 100`.
- For the next value, use `min(low + 1, len(v) - 1)`, so you never go past the end.
### quiz
? One person in a small group earns 1,000,000. What happens to the median?
+ almost nothing
- it jumps like the mean
- it becomes 0
@ The median is hard to disturb
> The median looks only at the middle, so it is hard to disturb.
? What is the first step to compute a percentile?
+ sort the values
- compute the mean
- remove the biggest value
@ How to compute a percentile
> Then find the position `(n - 1) × p / 100`.
? The position is 1.5. Which value do you take?
+ one halfway between the positions 1 and 2
- the value at position 1
- the value at position 2
@ How to compute a percentile
> This is interpolation.
### summary
Sort the values. A percentile tells you the value that has this part of the data below it.
#### What to remember
- 25%, 50% and 75% are the quartiles. 50% is the median, the middle.
- Position = `(n - 1) × p / 100`. Between two positions, take a value between the two: this is interpolation.
- Strange values almost do not move the median, but they pull the mean.

## Outliers
### level
important
### overview
An **outlier** is a value very far from the others. It can be a mistake (a grade of 9999) or a rare but true case (a genius).

Outliers pull the mean, the std and the regression line toward them. So you must find them, then **decide** what to do.
### course
#### The rule of the box
The distance between the 25% and the 75% is the **IQR** (interquartile range). It contains the middle half of the data. A common rule says that a value is an outlier if it is:

- below `Q1 − 1.5 × IQR`
- or above `Q3 + 1.5 × IQR`

**Example 1: find the strange grades**
```python
import numpy as np

grades = np.array([48, 50, 51, 52, 53, 55, 56, 99])
q1, q3 = np.percentile(grades, [25, 75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print("limits:", low, high)
print("outliers:", grades[(grades < low) | (grades > high)])
```
```output
limits: 44.0 62.0
outliers: [99]
```
**Explanation:**
- `np.percentile(grades, [25, 75])` gives Q1 and Q3: 50.75 and 55.25. The IQR is 4.5.
- The limits are 50.75 - 1.5 × 4.5 = 44 and 55.25 + 1.5 × 4.5 = 62.
- 99 is over 62, so it is the only outlier.
#### See it: the box plot
The box is the middle half, the line inside is the median, and the circles are the outliers.

**Example 2: draw a box plot**
```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("students.csv")
plt.boxplot(df["Flying"].dropna())
plt.ylabel("Flying")
plt.show()
```
```output
picture: outliers-2.png | draw a box plot
```
**Explanation:**
- `dropna()` removes the missing grades first, because `boxplot` cannot draw them.
- The box has the middle half of the students, and the line inside is the median.
#### What to do with an outlier
1. **Look at it.** Is it possible in real life?
2. **An impossible value** (a negative age): replace it with "missing", or remove the row.
3. **A possible value:** keep it. Real life has extreme cases, and your model must know them.

Never remove points only because the result looks better. That is cheating with yourself.
### solved
The ages in a class are [20, 21, 22, 22, 23, 210]. Find the outlier and explain it.
```begin
import numpy as np

ages = np.array([20, 21, 22, 22, 23, 210], dtype=float)

# write your code here
```
### plan
1. **Quartiles:** Q1 is 21.25 and Q3 is 22.75. So the IQR is 1.5.
2. **Limits:** 21.25 − 2.25 = 19, and 22.75 + 2.25 = 25.
3. **210 is outside.** Nobody is 210 years old, so it is a mistake. Probably somebody typed 21 with one more 0.
4. **Decision:** I am not sure of the real age, so I mark it as missing. I do not guess.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the ages
ages = np.array([20, 21, 22, 22, 23, 210], dtype=float)
# 25% and 75% of the sorted values
q1, q3 = np.percentile(ages, [25, 75])
# the rule: far above the quartiles is an outlier
limit = q3 + 1.5 * (q3 - q1)
# put "no value" in the place of the outlier
ages[ages > limit] = np.nan
# print the limit and the new list
print(limit, ages)
# nanmean is a mean that jumps over the empty values
print("mean without it:", np.nanmean(ages))
```
```output
25.0 [20. 21. 22. 22. 23. nan]
mean without it: 21.6
```
### practice
Write `split_outliers(values)`. It returns two lists: the normal values and the outliers, in their original order. Use the rule of the box with 1.5.

Values that are exactly on a limit are normal.
```starter
import numpy as np

def split_outliers(values):
    pass


print(split_outliers([48, 50, 51, 52, 53, 55, 56, 99]))
```
```tests
r = split_outliers([48, 50, 51, 52, 53, 55, 56, 99])
assert r is not None and len(r) == 2, "Return two lists."
assert list(r[1]) == [99], f"The outliers should be [99], but you have {list(r[1])}."
assert list(r[0]) == [48, 50, 51, 52, 53, 55, 56], "The normal values must stay in their original order."
r = split_outliers([-50, 10, 11, 12, 13, 14])
assert list(r[1]) == [-50], "Outliers can also be too small."
r = split_outliers([5, 5, 5, 5])
assert list(r[0]) == [5, 5, 5, 5] and list(r[1]) == [], "When all values are equal, there is no outlier. Is a value on the limit normal?"
```
### hints
- `np.percentile(values, [25, 75])` gives both quartiles.
- A value is normal if `low <= v <= high`.
### quiz
? Which part of the data is inside the IQR?
+ the middle half
- the biggest values
- all the values without holes
@ The rule of the box
> It goes from the 25% to the 75%.
? A value is very far from the others, but it is possible. What do you do?
+ keep it
- remove it, so the result looks better
- replace it with 0
@ What to do with an outlier
> Real life has extreme cases, and your model must know them.
? You find an age of −3. What do you do?
+ replace it with "missing", or remove the row
- keep it
- change it to 3
@ What to do with an outlier
> It is impossible, so it is a mistake.
### summary
An outlier is a value very far from the others. Find it first, then decide: is it a mistake, or is it rare but true?
#### What to remember
- IQR = 75% − 25%: the middle half of the data.
- Usual rule: outside of `Q1 − 1.5 × IQR` and `Q3 + 1.5 × IQR` is an outlier.
- An impossible value: replace or remove it. A possible value: keep it.

## Probability basics
### level
important
### overview
A **probability** is a number from 0 to 1 that says how likely something is. 0 means never, 1 means always, 0.5 means one time out of two.

A classifier does not really answer "Gryffindor". It answers "Gryffindor: 0.87". So you must be comfortable with these numbers.
### course
#### Count to find a probability
```text
P(A) = number of cases where A is true / number of all cases
```
**Example 1: the chance to be in a house**
```python
import pandas as pd

df = pd.read_csv("students.csv")
print((df["House"] == "Ravenclaw").sum() / len(df))
print(df["House"].value_counts() / len(df))
```
```output
0.275
House
Ravenclaw     0.275
Slytherin     0.260
Gryffindor    0.250
Hufflepuff    0.215
Name: count, dtype: float64
```
**Explanation:**
- `df["House"] == "Ravenclaw"` gives True or False, and `sum()` counts the True.
- 55 students of 200 are in Ravenclaw: 55 / 200 = 0.275.
- The second print does this for every house. The four numbers add up to 1.
All the probabilities together always add up to 1.
#### Three rules
- **Not A:** `1 − P(A)`. If the chance of rain is 0.3, the chance of no rain is 0.7.
- **A and B,** when they are independent: multiply. Two heads with a coin: 0.5 × 0.5 = 0.25.
- **A or B,** when they cannot happen together: add. A 1 or a 2 with a die: 1/6 + 1/6.

**Independent** means that one tells you nothing about the other.
#### Probability when you know something
`P(A | B)` is read "the probability of A, **given** B". Look only at the cases where B is true, and count A inside them.

**Example 2: the chance when you know the grade**
```python
import pandas as pd

df = pd.read_csv("students.csv")
good = df[df["Flying"] > 75]
print("everybody:", (df["House"] == "Gryffindor").mean())
print("good at flying:", (good["House"] == "Gryffindor").mean())
```
```output
everybody: 0.25
good at flying: 0.9354838709677419
```
**Explanation:**
- In the full class, 25% are in Gryffindor.
- `good` keeps only the students with more than 75 in Flying.
- In this group, 94% are in Gryffindor. The mean of True and False gives this part directly.
The grade in Flying changes the probability a lot. This is exactly what a classifier does: `P(house | grades)`.
#### The order matters
P(A | B) is not P(B | A). Almost all professional basketball players are tall. But almost all tall people are not professional basketball players.
### solved
In a class of 20 students, 8 play football. 6 of these 8 also like maths. In total, 9 students like maths. Find P(football), P(maths | football) and P(football | maths).
```begin
total, football, maths, both = 20, 8, 9, 6

# write your code here
```
### plan
1. **P(football):** 8 of 20 = 0.4.
2. **P(maths | football):** look only at the 8 football players. 6 of them like maths: 0.75.
3. **P(football | maths):** now look only at the 9 who like maths. 6 of them play football: 0.67.
4. **The same 6 students,** but divided by a different group. This is the whole idea.
### solution
```python
# the four numbers of the text
total, football, maths, both = 20, 8, 9, 6
# the part of all the students
print("P(football)        ", football / total)
# only the students who play football count here
print("P(maths | football)", both / football)
# only the students who like maths count here
print("P(football | maths)", round(both / maths, 2))
```
```output
P(football)         0.4
P(maths | football) 0.75
P(football | maths) 0.67
```
### practice
Write `given(rows, a, b)`: the probability of `a` when `b` is true. `rows` is a list of dicts. `a` and `b` are functions that receive a row and return True or False.

If `b` is never true, return `None`.
```starter
def given(rows, a, b):
    pass


people = [
    {"house": "G", "flying": 80},
    {"house": "G", "flying": 90},
    {"house": "R", "flying": 85},
    {"house": "R", "flying": 40},
]
print(given(people, lambda r: r["house"] == "G", lambda r: r["flying"] > 70))
```
```tests
R = [{"h": "G", "f": 80}, {"h": "G", "f": 90}, {"h": "R", "f": 85}, {"h": "R", "f": 40}, {"h": "G", "f": 10}]
g, fly = (lambda r: r["h"] == "G"), (lambda r: r["f"] > 70)
r = given(R, g, fly)
assert r is not None, "given returns nothing yet."
assert abs(r - 2 / 3) < 1e-9, f"3 people fly well and 2 of them are G, so the answer is 0.667. You returned {r}."
assert abs(given(R, fly, g) - 2 / 3) < 1e-9, "The other direction is wrong."
assert abs(given(R, lambda r: r["h"] == "R", lambda r: r["f"] < 50) - .5) < 1e-9, "Divide by the number of rows where b is true, not by all the rows."
assert given(R, g, lambda r: False) is None, "If b is never true, return None."
```
### hints
- First keep only the rows where `b(row)` is true.
- Then count the rows where `a(row)` is true in this small list.
### quiz
? The probability of A is 0.3. What is the probability of "not A"?
+ 0.7
- 0.3
- −0.3
@ Three rules
> 1 − 0.3 = 0.7.
? You throw a coin two times. What is the chance of two heads?
+ 0.25
- 0.5
- 1
@ Three rules
> The two throws are independent, so multiply: 0.5 × 0.5.
? How do you compute P(A | B)?
+ take only the cases where B is true, and count A inside them
- multiply P(A) and P(B)
- count A in all the cases
@ Probability when you know something
> It is the probability of A, given B. This is what a classifier does.
### summary
A probability is a number from 0 (never) to 1 (always). A classifier gives you probabilities, and not only an answer.
#### What to remember
- "Not A" = 1 − P(A).
- Two independent events together: multiply their probabilities.
- P(A | B): look only at the cases where B is true, and count A inside them.

## Distribution
### level
important
### overview
The **distribution** of a column says which values are common and which are rare. It is the shape you see when you count the values.

The most famous shape is the **normal distribution**: a bell, with most values near the mean.
### course
#### Build one from random numbers
**Example 1: 5000 random heights**
```python
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
heights = rng.normal(170, 8, 5000)
plt.hist(heights, bins=40)
plt.xlabel("Height (cm)")
plt.ylabel("Number of people")
plt.show()
```
```output
picture: distribution-1.png | 5000 random heights
```
**Explanation:**
- `default_rng(0)` starts the random numbers. With the same 0, you always get the same numbers.
- `rng.normal(170, 8, 5000)` gives 5000 heights around 170.
- `bins=40` cuts the axis in 40 bars. We see a bell with the top near 170.
#### The rule 68, 95, 99.7
In a normal distribution:

- about 68% of the values are at less than 1 std from the mean
- about 95% at less than 2 std
- about 99.7% at less than 3 std

**Example 2: how many are near the mean?**
```python
import numpy as np

rng = np.random.default_rng(0)
x = rng.normal(170, 8, 100000)
for k in (1, 2, 3):
    print(k, "std:", (abs(x - 170) < k * 8).mean())
```
```output
1 std: 0.68391
2 std: 0.9546
3 std: 0.99708
```
**Explanation:**
- `abs(x - 170)` is the distance from the mean.
- 68% of the values are at less than 1 std, so between 162 and 178.
- 95% are at less than 2 std, and 99.7% at less than 3.
#### Other shapes to recognize
| Shape | What you see | Example |
|---|---|---|
| Normal | one bell | heights |
| Uniform | flat | a die |
| Skewed | a long tail on one side | salaries |
| Two peaks | two bells | two groups mixed together |

Two peaks are very interesting for you: they often mean that the feature **separates two groups**.
#### The z-score
How strange is one value? Count how many std it is from the mean: `z = (x − mean) / std`. A z of 0 is normal, and a z of 3 is very rare.
### solved
Maths: mean 12, std 2, and you have 15. English: mean 14, std 4, and you have 17. In which subject are you better, compared with the class?
```begin
def z(value, mean, std):
    pass          # write your code here, in place of pass


# try it
print("maths  ", z(15, 12, 2))
print("english", z(17, 14, 4))
```
### plan
1. **Both grades are 3 points above the mean,** so the difference alone is not enough.
2. **Maths:** z = 3 / 2 = 1.5.
3. **English:** z = 3 / 4 = 0.75.
4. **Maths is better.** The grades there are closer together, so 3 points more is rarer.
### solution
```python
# how many std a value is above the mean
def z(value, mean, std):
    # the distance to the mean, divided by the std
    return (value - mean) / std

# your z in maths
print("maths  ", z(15, 12, 2))
# your z in English: the bigger z is the better result
print("english", z(17, 14, 4))
```
```output
maths   1.5
english 0.75
```
### practice
Write two functions, without NumPy:

- `z_scores(values)`: the list of the z-scores. Divide by n in the std. If the std is 0, return a list of zeros.
- `inside(values, k)`: the part of the values, from 0 to 1, with a z-score between −k and k (both included)
```starter
def z_scores(values):
    pass


def inside(values, k):
    pass


print(z_scores([2, 4, 4, 4, 5, 5, 7, 9]))
print(inside([2, 4, 4, 4, 5, 5, 7, 9], 1))
```
```tests
assert "numpy" not in code and "statistics" not in code, "Write it without NumPy or statistics."
v = [2, 4, 4, 4, 5, 5, 7, 9]
z = z_scores(v)
assert z is not None and len(z) == 8, "Return one z-score per value."
assert all(abs(a - b) < 1e-9 for a, b in zip(z, [-1.5, -.5, -.5, -.5, 0, 0, 1, 2])), f"The mean is 5 and the std is 2. You returned {z}."
assert list(z_scores([3, 3])) == [0, 0], "When the std is 0, return zeros."
assert abs(inside(v, 1) - .75) < 1e-9, f"6 of the 8 values are inside 1 std, so 0.75. You returned {inside(v, 1)}."
assert inside(v, 2) == 1, "All the values are inside 2 std. The limits are included."
```
### hints
- Compute the mean, then the std, as in the maths lessons of step 1.
- `inside` can call `z_scores` and count the values with `abs(z) <= k`.
### quiz
? In a normal distribution, how many values are at less than 2 std from the mean?
+ about 95%
- about 68%
- about 50%
@ The rule 68, 95, 99.7
> Remember 68, 95, 99.7 for 1, 2 and 3 std.
? A feature has two peaks. Why is this interesting?
+ it often separates two groups
- it means that the data is wrong
- its mean is always 0
@ Other shapes to recognize
> Two bells are often two groups mixed together.
? What does a z-score of 3 mean?
+ the value is 3 std above the mean, so it is rare
- the value is 3
- the value is 3% of the mean
@ The z-score
> `z = (x − mean) / std`.
### summary
The distribution shows which values are common and which are rare.
#### What to remember
- Normal distribution: a bell around the mean. About 68%, 95% and 99.7% of the values are inside 1, 2 and 3 std.
- z-score = `(x − mean) / std`: how many std a value is from the mean.
- Two peaks are often two groups mixed together.

## Correlation
### level
important
### overview
The **correlation** says how much two columns move together in a straight line. It goes from −1 to 1.

- near 1: when one goes up, the other goes up
- near −1: when one goes up, the other goes down
- near 0: no straight-line connection
### course
#### See the numbers
**Example 1: compare all the courses**
```python
import pandas as pd

df = pd.read_csv("students.csv")
print(df[["Potions", "Runes", "Flying", "History", "Astronomy"]].corr().round(2))
```
```output
           Potions  Runes  Flying  History  Astronomy
Potions       1.00   0.04   -0.40     0.08      -0.05
Runes         0.04   1.00    0.26    -0.02      -1.00
Flying       -0.40   0.26    1.00    -0.10      -0.25
History       0.08  -0.02   -0.10     1.00       0.04
Astronomy    -0.05  -1.00   -0.25     0.04       1.00
```
**Explanation:**
- `corr()` compares each course with each other one, and `round(2)` keeps 2 numbers after the point.
- Runes and Astronomy have -1.00. When one goes up, the other goes down.
- History is near 0 with all the others: no straight connection.
The diagonal is always 1, because each column moves exactly like itself. Look for the values near −1 or 1 outside of the diagonal. Which two courses say the same thing?
#### The formula
For each student, multiply how far they are from the mean in x and in y. Take the average, then divide by both std.
```text
r = average( (x - mean x) × (y - mean y) ) / (std x × std y)
```
If both are above their mean, or both below, the product is positive. If one is above and the other is below, it is negative.

**Example 2: the correlation by hand**
```python
import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([2.0, 4.0, 5.0, 9.0])
products = (x - x.mean()) * (y - y.mean())
print(products)
print(products.mean() / (x.std() * y.std()))
print(np.corrcoef(x, y)[0, 1])
```
```output
[4.5 0.5 0.  6. ]
0.9647638212377322
0.9647638212377321
```
**Explanation:**
- Each product says if x and y are on the same side of their mean. First one: (1 - 2.5) × (2 - 5) = 4.5.
- The mean of the products is divided by the two stds, so the result stays between -1 and 1.
- `np.corrcoef(x, y)[0, 1]` gives the same number: 0.96.
#### Two warnings
- **Correlation is not a cause.** Ice cream sales and drownings go up together. The reason is the summer, not the ice cream.
- **0 does not mean "no connection".** It only means no **straight** connection. Always look at the chart too.

**Example 3: a curve can hide**
```python
import numpy as np

x = np.array([-2, -1, 0, 1, 2])
print("y = x squared:", np.corrcoef(x, x ** 2)[0, 1])
```
```output
y = x squared: 0.0
```
**Explanation:**
- y is x squared, so y depends completely on x.
- But the left side goes down and the right side goes up. They cancel each other, and the correlation is 0.
Here y depends completely on x, and the correlation is still 0.
### solved
Two features have a correlation of −1. Do you need both in your model?
```begin
import numpy as np

runes = np.array([13.0, 5.0, 11.0, 4.0])
astronomy = 100 - 5 * runes

# write your code here
```
### plan
1. **What does −1 mean?** All the points are on one line that goes down. If I know one, I can compute the other.
2. **So the second one brings no new information.** I can keep only one.
3. **A practical detail:** if one of them has missing values, I can compute them from the other one.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the first feature
runes = np.array([13.0, 5.0, 11.0, 4.0])
# the second one is calculated from the first
astronomy = 100 - 5 * runes
# the correlation is −1
print("correlation:", np.corrcoef(runes, astronomy)[0, 1])
# we can get one from the other, so one is enough
print("runes from astronomy:", (100 - astronomy) / 5)
```
```output
correlation: -0.9999999999999999
runes from astronomy: [13.  5. 11.  4.]
```
### practice
Write `correlation(xs, ys)` without NumPy. Some values can be `None`: ignore a pair if one of its two values is missing.

If one std is 0, return `None`, because you cannot divide by 0.
```starter
def correlation(xs, ys):
    pass


print(correlation([1, 2, 3, 4], [2, 4, 5, 9]))
```
```tests
assert "import" not in code, "Do not import anything."
r = correlation([1, 2, 3, 4], [2, 4, 5, 9])
assert r is not None, "correlation returns nothing yet."
assert abs(r - 0.9647638212377322) < 1e-9, f"It should be about 0.965, but it is {r}."
assert abs(correlation([1, 2, 3], [6, 4, 2]) + 1) < 1e-9, "A perfect line that goes down must give -1."
r = correlation([1, None, 2, 3, 4], [2, 50, 4, None, 6])
assert r is not None and abs(r - 0.9819805060619659) < 1e-9, f"Ignore the pairs with a None. The pairs left are (1, 2), (2, 4), (4, 6), so the result is about 0.982. You returned {r}."
assert correlation([1, 2, 3], [5, 5, 5]) is None, "When one column never changes, return None."
```
### hints
- First build the clean pairs: `[(x, y) for x, y in zip(xs, ys) if x is not None and y is not None]`.
- Compute the two means on the clean pairs only.
### quiz
? Two courses have a correlation of −1. What does it mean?
+ they say the same thing, in opposite directions
- they have no connection
- one of them is wrong
@ See the numbers
> When one goes up, the other goes down, always.
? Ice cream sales and drownings go up together. What can you say?
+ something else can be the reason, like the summer
- ice cream is dangerous
- the data is false
@ Two warnings
> Correlation is not a cause.
? The correlation is 0. Are the two columns surely not connected?
+ no, there can be a curve
- yes, always
- yes, if there are more than 100 rows
@ Two warnings
> It measures only straight lines. Look at the chart too.
### summary
The correlation says how much two columns move together in a straight line, from −1 to 1.
#### What to remember
- Near 1: together. Near −1: in opposite directions. Near 0: no straight line, but a curve is possible.
- Two features with a correlation near 1 or −1 say the same thing. Keep one.
- Correlation is not a cause.
