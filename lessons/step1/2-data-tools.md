# ft_linear_regression :: Data tools

## Jupyter notebooks
### level
important
### overview
A **notebook** is a page where you write code in small **cells** and see each result right below. You can change one cell and run it again without starting everything from zero.

It is the best tool to explore data. For the final project you still write normal `.py` files.
### course
#### Why learn it?
With a `.py` file, each small change runs the full program again. If the data needs 2 minutes to load, you wait 2 minutes each time.

A notebook keeps the data in memory. You load it one time, then you run only the cell that you change. Tables and charts appear right below the code. Many AI tutorials, Kaggle and Google Colab also use notebooks.
#### Install and start
Go to your project folder and activate your venv. Then install Jupyter (one time) and start it:
```text
cd my-project
source .venv/bin/activate
pip install notebook
jupyter notebook
```
Your browser opens and shows the files of this folder. Keep the terminal open: Jupyter runs there. To stop it, press `Ctrl + C` in the terminal.

VS Code can also open `.ipynb` files directly.
#### Create a notebook
```picture
jupyter-new.png | The first page of Jupyter, with the New menu open
1176 250 134 76 above | Click **New**.
1192 332 330 46 left | Choose **Python 3 (ipykernel)**. The new notebook opens in another tab.
```
#### Write and run a cell
```picture
jupyter-parts.png | A new notebook with one empty cell
174 294 1356 58 below | This is a cell. Click inside it and write your code.
298 148 46 48 below | Run the cell. `Shift + Enter` does the same.
64 148 46 48 below | Add a cell below this one.
534 148 188 48 below | The type of the cell: **Code** for Python, **Markdown** for text.
254 14 142 58 right | The name of the notebook. Click it to change it: `Untitled` tells you nothing next month.
```
After you run two cells, the page looks like this:
```picture
jupyter-run.png | Two cells after the run, with the result under the second cell
96 298 72 50 left | `[1]` means: this cell was the first one to run. Empty brackets mean that the cell did not run yet.
96 376 72 50 left | `[2]` means: this one was the second. A star, `[*]`, means that the cell is still running.
184 478 300 50 right | The result. A notebook shows the value of the last line, even without `print`.
```
#### The keys to know
| Key | What it does |
|---|---|
| `Shift + Enter` | run this cell and go to the next |
| `Esc` then `A` or `B` | add a cell above or below |
| `Esc` then `M` | make it a text cell |
| `Esc` then `D D` | delete the cell |
#### Cells share one memory
A variable created in one cell exists in all the others. The program that keeps this memory is called the **kernel**. The code box below behaves like one cell.

**Example: what a cell does**
```python
prices = [9100, 7700]
prices.append(6900)
print(prices)
```
```output
[9100, 7700, 6900]
```
**Explanation:**
- The cell creates the list, adds 6900 at the end and prints it.
- In a notebook, `prices` stays in memory, so the next cell can use it.
#### The big trap: the order
The memory follows the order in which you **run** cells, not their order on the page. If you run the `append` cell twice, the price is added twice:
```picture
jupyter-trap.png | The same notebook after the second cell ran twice
96 376 72 50 left | The number is now 3: this cell ran again.
184 478 390 50 right | The price 6900 is there two times, but the code on the page adds it only one time.
```
When something looks strange, use **Restart and Run All**. It empties the memory, then it runs all the cells from top to bottom:
```picture
jupyter-restart.png | The question that Jupyter asks before it restarts
462 146 62 52 below | Click the two arrows.
1074 864 170 88 above | Click **Restart**. You lose the variables, not your code.
```
If the notebook works after that, you can trust the result.
#### Notebook or .py file?
- **Notebook:** look at data, draw charts, try an idea.
- **.py file:** the final program, code you want to import, and what you give to 42.
### solved
A notebook has three cells. You run them in the order 1, 2, 3, 2. What is `x` at the end?

Cell 1: `x = 10`. Cell 2: `x = x * 2`. Cell 3: `x = x + 1`.
```begin
# Guess x first. Then write the lines in the order of the runs.
x = 10        # cell 1
```
### plan
1. **Follow the run order, not the page.** Write down the value after each run.
2. After cell 1, `x` is 10. After cell 2, it is 20. After cell 3, it is 21.
3. Cell 2 runs again on the current value, not on the first one.
### solution
```python
x = 10        # cell 1
x = x * 2     # cell 2
x = x + 1     # cell 3
x = x * 2     # cell 2 again
# show the last value of x
print(x)
```
```output
42
```
After Restart and Run All, `x` would be 21. This difference is why you restart before you trust a notebook.
### practice
A notebook has these cells:

Cell 1: `total = 0`. Cell 2: `total = total + 5`. Cell 3: `total = total * 3`.

Give the value of `total` after each of these run orders. Do it on paper first.
```starter
order_1_2_3 = None
order_1_2_2_3 = None
order_1_2_3_2 = None
```
```tests
assert order_1_2_3 == 15, "Order 1, 2, 3: start at 0, add 5, then multiply by 3."
assert order_1_2_2_3 == 30, "Order 1, 2, 2, 3: cell 2 runs twice before the multiplication."
assert order_1_2_3_2 == 20, "Order 1, 2, 3, 2: the last 5 is added after the multiplication."
```
### hints
- Write the value of `total` after every single run, one line each.
### quiz
? You run the cell `prices.append(6900)` two times. What is in the list?
+ the price 6900 two times
- the price 6900 one time
- an error
@ The big trap: the order
> Each run changes the memory, even if the page looks the same.
? A result looks strange. What is the first thing to do?
+ Restart and Run All
- delete the last cell
- copy the code into a new cell
@ The big trap: the order
> Then the memory follows the order of the page again.
? Where should the final program of your project be?
+ in `.py` files
- in one notebook
- in text cells
@ Notebook or .py file?
> A notebook is good to explore. Code to import and to give to 42 goes in `.py` files.
### summary
A notebook runs code in small cells and shows each result just below. It is the best place to explore data.
#### What to remember
- The memory follows the order in which you **run** the cells, and not their order on the page.
- If a result is strange, use Restart and Run All.
- Explore in a notebook. Write the final program in `.py` files.

## NumPy arrays and shapes
### level
very important
### overview
**NumPy** is the library for numbers in Python. Its main type is the **array**: a grid of numbers of the same type, stored side by side in memory like an array in C. That is why it is fast.

The **shape** tells the size in each direction. In AI, most bugs are shape bugs, so always look at the shape.
### course
#### Create an array
**Example 1: four ways to create an array**
```python
import numpy as np

a = np.array([9100, 7700, 6900])
print(a, a.shape, a.dtype)

print(np.zeros(3))
print(np.arange(0, 10, 2))
print(np.linspace(0, 1, 5))
```
```output
[9100 7700 6900] (3,) int32
[0. 0. 0.]
[0 2 4 6 8]
[0.   0.25 0.5  0.75 1.  ]
```
**Explanation:**
- The shape `(3,)` means: one row of 3 values. `int32` is the type: whole numbers.
- `np.zeros(3)` gives three zeros.
- `np.arange(0, 10, 2)` goes from 0 by steps of 2, and stops before 10.
- `np.linspace(0, 1, 5)` gives 5 values from 0 to 1, with the same distance between them.
**New syntax**

- `np.array([...])` takes a Python list and makes an array. So you see parentheses **and** brackets: the parentheses are for the function, the brackets are for the list.
- `a.shape` has no parentheses, because it is a value that the array keeps. `a.mean()` has parentheses, because it is a method: it must calculate something.
#### Two dimensions
The shape is (rows, columns). In machine learning, **each row is one example** and **each column is one feature**.

**Example 2: read a table of cars**
```python
import numpy as np

cars = np.array([[60000, 7700],
                 [20000, 9100],
                 [150000, 4300]])
print(cars.shape)
print(cars[0])
print(cars[0, 1])
print(cars[:, 1])
```
```output
(3, 2)
[60000  7700]
7700
[7700 9100 4300]
```
**Explanation:**
- The shape is (3, 2): 3 cars and 2 columns.
- `cars[0]` is the first row, so the full first car.
- `cars[0, 1]` is row 0, column 1: the price 7700.
- `cars[:, 1]` has `:` for the rows, which means all of them. So we get every price.
**New syntax**

- `[[...], [...]]` is a list of lists. Each small list is one row.
- `cars[0, 1]` takes two positions: first the row, then the column. With a normal list you write `cars[0][1]`.
The sign `:` alone means "everything in this direction".
#### Reshape
`reshape` puts the **same numbers** in a table with other rows and columns. The numbers and their order do not change. NumPy fills the first row, then the second row, then the next ones.
```text
a                  0 1 2 3 4 5        shape (6,)

a.reshape(2, 3)    0 1 2              2 rows, 3 columns
                   3 4 5

a.reshape(3, 2)    0 1                3 rows, 2 columns
                   2 3
                   4 5

a.reshape(6, 1)    0                  6 rows, 1 column
                   1
                   2
                   3
                   4
                   5
```
**Example 3: the same 6 values in three shapes**
```python
import numpy as np

a = np.arange(6)
print(a)
print(a.reshape(2, 3))
print(a.reshape(3, 2))
print(a.reshape(6, 1))
```
```output
[0 1 2 3 4 5]
[[0 1 2]
 [3 4 5]]
[[0 1]
 [2 3]
 [4 5]]
[[0]
 [1]
 [2]
 [3]
 [4]
 [5]]
```
**Explanation:**
- `np.arange(6)` gives 0 to 5, in one row.
- `reshape(2, 3)` cuts them in 2 rows of 3. `reshape(3, 2)` makes 3 rows of 2.
- `reshape(6, 1)` makes a column: 6 rows with one value.
- The values and their order never change.
Rows × columns must give the number of values. Here `2 × 3`, `3 × 2` and `6 × 1` all give 6. With `a.reshape(4, 2)` you get an error, because 4 × 2 is 8.
#### Why do we need reshape?
The numbers are often right, but a tool wants them in another shape. Three examples that you will meet:

| You have | The tool wants | You write |
|---|---|---|
| the km of 4 cars: `(4,)` | a table, one row for each car: `(4, 1)` | `km.reshape(4, 1)` |
| a small image: `(2, 3)` | one simple row of pixels: `(6,)` | `image.reshape(6)` |
| 14 days of sales: `(14,)` | one row for each week: `(2, 7)` | `sales.reshape(2, 7)` |

The first one is the most common. scikit-learn wants a table, even when you have only one feature. The second one is for a neural network that reads an image as one long row.

With the sales, you can now ask a question about each week:

**Example 4: 14 days become 2 weeks**
```python
import numpy as np

sales = np.array([5, 3, 4, 6, 8, 9, 7,
                  2, 4, 3, 5, 9, 12, 7])
weeks = sales.reshape(2, 7)
print(weeks)
print(weeks[0])
print(weeks[:, 6])
```
```output
[[ 5  3  4  6  8  9  7]
 [ 2  4  3  5  9 12  7]]
[5 3 4 6 8 9 7]
[7 7]
```
**Explanation:**
- 2 × 7 = 14, so the 14 sales fit in 2 rows. Each row is one week.
- `weeks[0]` is the first week.
- `weeks[:, 6]` takes the last column of every week: 7 and 7.
#### What does -1 mean?
`-1` means "find this size for me". You give one size, and NumPy calculates the other one.

**Example 5: let NumPy find one size**
```python
import numpy as np

a = np.arange(12)
print(a.reshape(3, -1).shape)
print(a.reshape(-1, 6).shape)
print(a.reshape(-1, 1).shape)
print(a.reshape(-1).shape)
```
```output
(3, 4)
(2, 6)
(12, 1)
(12,)
```
**Explanation:**
- `reshape(3, -1)`: 12 values in 3 rows, so NumPy makes 4 columns.
- `reshape(-1, 6)`: rows of 6, so NumPy makes 2 rows.
- `reshape(-1, 1)` makes one column with 12 rows. `reshape(-1)` makes one simple row.
You can use only one `-1`.

`(12,)` and `(12, 1)` are different. The first is a simple row of 12 numbers, the second is a table with one column.
#### reshape does not change the old array
It gives you a new array. If you do not save the result, you lose it.

**Example 6: reshape does not change the array**
```python
import numpy as np

a = np.arange(6)
a.reshape(2, 3)
print(a.shape)

a = a.reshape(2, 3)
print(a.shape)
```
```output
(6,)
(2, 3)
```
**Explanation:**
- `a.reshape(2, 3)` creates a new array, but we do not save it. So `a` still has the shape (6,).
- `a = a.reshape(2, 3)` saves it, and now the shape is (2, 3).
#### Choose with a condition
`p[p > 7000]` means: "from the prices, keep the values that are bigger than 7000". This syntax is new, so read it in two parts, from the inside to the outside.

1. `p > 7000` asks the question for **each** value. The answer is an array of True and False.
2. `p[...]` keeps the values where the answer is True, and removes the others.
```text
p               9100    7700    6900
p > 7000        True    True    False
p[p > 7000]     9100    7700
```
It does the same thing as this loop:

**Example 7: keep only some values**
```python
import numpy as np

p = np.array([9100, 7700, 6900])

result = []
for x in p:
    if x > 7000:
        result.append(x)
print(np.array(result))

print(p > 7000)
print(p[p > 7000])
```
```output
[9100 7700]
[ True  True False]
[9100 7700]
```
**Explanation:**
- The loop keeps the prices over 7000: 9100 and 7700.
- `p > 7000` gives True or False for each price.
- `p[...]` keeps the values where it is True. The result is the same as with the loop.
`p` does not change. You get a new array, with fewer values.

For two conditions, write `&` for "and", `|` for "or", and `~` for "not". Put each condition between parentheses. The words `and`, `or` and `not` give an error here.

**Example 8: two conditions together**
```python
import numpy as np

p = np.array([9100, 7700, 6900, 4300])
print(p[(p > 5000) & (p < 8000)])
print(p[(p < 5000) | (p > 9000)])
print(p[~(p > 7000)])
```
```output
[7700 6900]
[9100 4300]
[6900 4300]
```
**Explanation:**
- `&` means "and": 7700 and 6900 are more than 5000 **and** less than 8000.
- `|` means "or": 4300 is less than 5000, and 9100 is more than 9000.
- `~` means "not": it keeps the prices that are **not** more than 7000.
### solved
From the table of cars, take the prices of the cars with less than 100000 km.
```begin
import numpy as np

cars = np.array([[60000, 7700],
                 [20000, 9100],
                 [150000, 4300]])

# write your code here
```
### plan
1. **What is the shape?** (3, 2). Column 0 is km, column 1 is price.
2. **Which rows?** The ones where column 0 is below 100000. This gives a True/False for each row.
3. **Which column?** Column 1.
4. **Put it together:** `cars[rows, column]`.
### solution
```python
# NumPy, for the arrays
import numpy as np

# each row is a car: km, price
cars = np.array([[60000, 7700],
                 [20000, 9100],
                 [150000, 4300]])

# True for each car with less than 100000 km
low_km = cars[:, 0] < 100000
# look at the True and False
print(low_km)
# the rows that are True, and only column 1 (the price)
print(cars[low_km, 1])
```
```output
[ True  True False]
[7700 9100]
```
### steps
#### Read the shape
`students.shape` gives two numbers: first the rows, then the columns. Put them in `n_students` and `n_columns`.

You can give two names at once. For example, `a, b = (7, 8)` puts 7 in `a` and 8 in `b`.
```starter
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# write your code here
```
```tests
import numpy as np
assert (n_students, n_columns) == (5, 3), f"n_students should be 5 and n_columns should be 3, but they are {n_students} and {n_columns}."
```
```answer
# NumPy, for the arrays
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# shape gives (rows, columns), so it fills the two names
n_students, n_columns = students.shape
# 5 students, 3 columns
print(n_students, n_columns)
```
#### Take one row, then one number
Write `students[row, column]`. Counting starts at 0, so the second student is row 1.

- `second`: the whole row of the second student
- `english`: the English grade of the third student
```starter
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# write your code here
```
```tests
import numpy as np
assert np.array_equal(second, [8, 11, 6]), f"second should be [8 11 6], but it is {second}."
assert np.array_equal(english, 9), f"english should be 9, but it is {english}."
```
```answer
# NumPy, for the arrays
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# counting starts at 0, so row 1 is the second student
second = students[1]
# row 2 is the third student, column 1 is english
english = students[2, 1]
# the full row
print(second)
# only one number
print(english)
```
#### Take one column
The sign `:` means "all the rows". Put the maths grades of all the students in `maths`, and the absences in `absences`.
```starter
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# write your code here
```
```tests
import numpy as np
assert np.array_equal(maths, [12, 8, 17, 6, 14]), f"maths should be [12 8 17 6 14], but it is {maths}."
assert np.array_equal(absences, [0, 6, 2, 8, 1]), f"absences should be [0 6 2 8 1], but it is {absences}."
```
```answer
# NumPy, for the arrays
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# the : takes all the rows, 0 takes the first column
maths = students[:, 0]
# all the rows, and the last column
absences = students[:, 2]
# one number for each student
print(maths)
# one number for each student
print(absences)
```
#### Ask a question about each row
A condition on a column gives one True or False for each row. Create `passed`: is the maths grade 10 or more?
```starter
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# write your code here
```
```tests
import numpy as np
assert np.shape(passed) == (5,), f"passed needs one answer for each student, so the shape (5,), but it has {np.shape(passed)}."
assert np.array_equal(passed, [True, False, True, False, True]), f"passed should be [True False True False True], but it is {passed}."
```
```answer
# NumPy, for the arrays
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# ask the question to the full maths column: True or False for each student
passed = students[:, 0] >= 10
# look at the True and False
print(passed)
```
#### Keep some rows, and read another column
This is the most difficult idea. The question uses one column, and the values come from another one. Write `table[question, column]`: the question chooses the rows.

Create `english_passed`: the English grades of the students who have 10 or more in maths.
```starter
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

passed = students[:, 0] >= 10

# write your code here
```
```tests
import numpy as np
assert np.shape(english_passed) != (3, 3), "You kept the right rows, but with all the columns. Choose the English column too."
assert np.array_equal(english_passed, [15, 9, 10]), f"english_passed should be [15 9 10], but it is {english_passed}."
```
```answer
# NumPy, for the arrays
import numpy as np

# columns: maths, english, absences
students = np.array([[12, 15, 0],
                     [8, 11, 6],
                     [17, 9, 2],
                     [6, 13, 8],
                     [14, 10, 1]])

# ask the question to the full maths column: True or False for each student
passed = students[:, 0] >= 10

# keep the rows that are True, and read their english grade
english_passed = students[passed, 1]
# the english grades of the students who passed maths
print(english_passed)
```
#### Turn a simple row into a table
`points` has the shape (3,). Make `column` from it, with the shape (3, 1): 3 rows and 1 column. Use `reshape`, and let `-1` find the number of rows.
```starter
import numpy as np

points = np.array([5, 8, 2])

# write your code here
```
```tests
import numpy as np
assert np.shape(column) == (3, 1), f"column should have the shape (3, 1), but it has {np.shape(column)}."
assert np.array_equal(column, [[5], [8], [2]]), f"column must keep the same numbers, but it is {column}."
```
```answer
# NumPy, for the arrays
import numpy as np

# a simple row of 3 numbers
points = np.array([5, 8, 2])

# 1 column, and NumPy finds the number of rows alone
column = points.reshape(-1, 1)
# each number is now on its own row
print(column)
# 3 rows, 1 column
print(column.shape)
```
#### Put everything together
Now a new table, with the price in thousands of dirhams. Create:

- `n_houses` and `n_columns`, taken from the shape
- `rooms`: the whole column of rooms
- `big_prices`: the prices of the houses with a size above 90
- `size_column`: the sizes as a table with one column
```starter
import numpy as np

# columns: size, rooms, price
houses = np.array([[50, 2, 600],
                   [120, 5, 1500],
                   [80, 3, 900],
                   [95, 4, 1100],
                   [40, 1, 450],
                   [150, 6, 2100]])

# write your code here
```
```tests
import numpy as np
assert (n_houses, n_columns) == (6, 3), f"n_houses should be 6 and n_columns should be 3, but they are {n_houses} and {n_columns}."
assert np.array_equal(rooms, [2, 5, 3, 4, 1, 6]), f"rooms should be [2 5 3 4 1 6], but it is {rooms}."
assert np.array_equal(big_prices, [1500, 1100, 2100]), f"big_prices should be [1500 1100 2100], but it is {big_prices}."
assert np.shape(size_column) == (6, 1), f"size_column should have the shape (6, 1), but it has {np.shape(size_column)}."
assert np.array_equal(size_column[:, 0], [50, 120, 80, 95, 40, 150]), "size_column must contain the sizes."
```
```answer
# NumPy, for the arrays
import numpy as np

# columns: size, rooms, price
houses = np.array([[50, 2, 600],
                   [120, 5, 1500],
                   [80, 3, 900],
                   [95, 4, 1100],
                   [40, 1, 450],
                   [150, 6, 2100]])

# how many rows, how many columns
n_houses, n_columns = houses.shape
# all the rows, and only the column of rooms
rooms = houses[:, 1]
# the rows with a size above 90, and only their price
big_prices = houses[houses[:, 0] > 90, 2]
# the sizes, turned into one column
size_column = houses[:, 0].reshape(-1, 1)

# 6 houses, 3 columns
print(n_houses, n_columns)
# one number for each house
print(rooms)
# only the big houses
print(big_prices)
# one size on each row
print(size_column)
```
#### Reshape: from one row to a table
A shop writes its sales for 3 days, 4 numbers each day, in one long row. Create:

- `days`: a table with one row for each day
- `second_day`: the 4 numbers of the second day

Before you run it, write the table on paper.
```starter
import numpy as np

sales = np.array([3, 5, 2, 8, 4, 4, 6, 9, 1, 7, 5, 10])

# write your code here
```
```tests
import numpy as np
assert np.shape(days) == (3, 4), f"days should have the shape (3, 4), but it has {np.shape(days)}."
assert np.array_equal(days, [[3, 5, 2, 8], [4, 4, 6, 9], [1, 7, 5, 10]]), f"days must keep the same numbers in the same order, but it is {days}."
assert np.array_equal(second_day, [4, 4, 6, 9]), f"second_day should be [4 4 6 9], but it is {second_day}."
```
```answer
# NumPy, for the arrays
import numpy as np

# 12 numbers in one row
sales = np.array([3, 5, 2, 8, 4, 4, 6, 9, 1, 7, 5, 10])

# the same 12 numbers, in 3 rows of 4
days = sales.reshape(3, 4)
# row 1 is the second day
second_day = days[1]
# look at the table
print(days)
# the 4 sales of this day
print(second_day)
```
#### Reshape: an image as one row
This small image has 2 rows and 3 columns of pixels. Create:

- `flat`: all the pixels in one simple row, with the shape (6,)
- `back`: made from `flat`, with the shape of the image again
```starter
import numpy as np

image = np.array([[0, 50, 100],
                  [150, 200, 250]])

# write your code here
```
```tests
import numpy as np
assert np.shape(flat) == (6,), f"flat should have the shape (6,), but it has {np.shape(flat)}."
assert np.array_equal(flat, [0, 50, 100, 150, 200, 250]), f"flat must keep the same numbers in the same order, but it is {flat}."
assert np.shape(back) == (2, 3), f"back should have the shape (2, 3), but it has {np.shape(back)}."
assert np.array_equal(back, image), f"back should be the same as image, but it is {back}."
```
```answer
# NumPy, for the arrays
import numpy as np

# 2 rows and 3 columns of pixels
image = np.array([[0, 50, 100],
                  [150, 200, 250]])

# all the pixels in one row
flat = image.reshape(-1)
# the same pixels in the old shape
back = flat.reshape(2, 3)
# 6 numbers in one row
print(flat)
# the image is back
print(back)
```
### practice
You have a table with 4 cars. The columns are km, price and age. Create:

- `n_cars` and `n_columns`, taken from the shape
- `ages`: the whole age column
- `old_prices`: the prices of the cars that are more than 5 years old
- `km_column`: the km as a table with one column, so its shape is (4, 1)
```starter
import numpy as np

cars = np.array([[60000, 7700, 4],
                 [20000, 9100, 1],
                 [150000, 4300, 9],
                 [110000, 5700, 7]])

# write your code here
```
```tests
import numpy as np
assert (n_cars, n_columns) == (4, 3), "n_cars should be 4 and n_columns should be 3."
assert np.array_equal(ages, [4, 1, 9, 7]), f"ages should be [4 1 9 7], but it is {ages}."
assert np.array_equal(old_prices, [4300, 5700]), f"old_prices should be [4300 5700], but it is {old_prices}."
assert np.shape(km_column) == (4, 1), f"km_column should have the shape (4, 1), but it has {np.shape(km_column)}."
assert km_column[2, 0] == 150000, "km_column must contain the km."
```
### hints
- `cars.shape` is a tuple, so you can write `n_cars, n_columns = cars.shape`.
- `cars[:, 2] > 5` tells you which rows to keep.
- Take the km column, then use `reshape(-1, 1)`.
### quiz
? An array of cars has the shape `(100, 3)`. What does it mean?
+ 100 cars with 3 features
- 3 cars with 100 features
- 300 cars
@ Two dimensions
> The shape is (rows, columns). One row is one example.
? An array has 6 numbers. What is the shape of `a.reshape(-1, 1)`?
+ `(6, 1)`
- `(1, 6)`
- `(6,)`
@ What does -1 mean?
> -1 means "find this size for me". With one column, there must be 6 rows.
? `p = np.array([9100, 7700, 6900])`. What is `p[p > 7000]`?
+ the values 9100 and 7700
- True, True, False
- the positions 0 and 1
@ Choose with a condition
> `p > 7000` gives True or False, and `p[...]` keeps the True ones.
### summary
An array is a grid of numbers of the same type. The shape tells its size, and most bugs in AI are shape bugs.
#### What to remember
- The shape is (rows, columns). One row is one example, and one column is one feature.
- `a[0, 1]` is row 0, column 1. `a[:, 1]` is the full column 1.
- `a[a > 7000]` keeps only the values over 7000.
- `reshape` puts the same numbers in other rows and columns. It gives a new result, and `a` does not change. `-1` means "find this size for me".

## Vectorized operations
### level
very important
### overview
**Vectorized** means: do the operation on the whole array at once, without writing a loop. NumPy runs the loop for you in compiled C code, so it is much faster, and the code is closer to the maths.
### course
#### Why do we need it?
A model repeats the same small calculation very many times. With 10,000 cars and 1000 rounds of training, you compute 10 million errors. In a Python loop, each number is slow, so you wait minutes. With NumPy, you wait less than one second.

There is a second reason: the code looks like the maths. "The mean of the squared errors" becomes `(error ** 2).mean()`. Less code means fewer bugs.
#### No loop needed
**Example 1: one formula for all the cars**
```python
import numpy as np

km = np.array([20000, 60000, 150000])
prices = 10000 - 0.04 * km
print(prices)
```
```output
[9200. 7600. 4000.]
```
**Explanation:**
- NumPy does the calculation for each km, without a loop.
- First car: 10000 - 0.04 × 20000 = 10000 - 800 = 9200.
With a Python list, `[1, 2] * 2` gives `[1, 2, 1, 2]`. With an array, each number is multiplied.
#### Two arrays: position by position
**Example 2: calculate with two arrays**
```python
import numpy as np

real = np.array([9100, 7700, 4300])
guess = np.array([9200, 7600, 4000])
error = guess - real
print(error)
print(error ** 2)
```
```output
[ 100 -100 -300]
[10000 10000 90000]
```
**Explanation:**
- `guess - real` works position by position: 9200 - 9100 = 100.
- `error ** 2` is the square of each value. -100 becomes 10000: the minus is gone.
#### From many values to one
**Example 3: one number from an array**
```python
import numpy as np

a = np.array([3.0, 5.0, 10.0])
print(a.sum(), a.mean(), a.max(), a.std())

table = np.array([[1, 2], [3, 4]])
print(table.sum(axis=0))
print(table.sum(axis=1))
```
```output
18.0 6.0 10.0 2.943920288775949
[4 6]
[3 7]
```
**Explanation:**
- The sum is 3 + 5 + 10 = 18, the mean is 18 / 3 = 6, and the maximum is 10. `std` says how far the values are from the mean.
- `axis=0` goes down each column: 1 + 3 = 4 and 2 + 4 = 6.
- `axis=1` goes across each row: 1 + 2 = 3 and 3 + 4 = 7.
**New syntax:** `a.sum()` works on all the values. With `axis=0` or `axis=1`, you get one result for each column, or for each row.
```text
[1  2]    axis=1 ->  3      (1 + 2)
[3  4]    axis=1 ->  7      (3 + 4)

axis=0:
 4  6                       (1 + 3) and (2 + 4)
```
A way to remember: `axis=0` makes the rows disappear, and `axis=1` makes the columns disappear.
#### How much faster?
**Example 4: measure the time of a loop**
```python
import numpy as np, time

a = np.arange(1_000_000, dtype=float)

t = time.perf_counter()
total = 0.0
for x in a:
    total += x * x
loop = time.perf_counter() - t

t = time.perf_counter()
total = (a * a).sum()
fast = time.perf_counter() - t

print(f"loop {loop:.3f} s, NumPy {fast:.4f} s, {loop / fast:.0f} times faster")
```
```output
loop 0.225 s, NumPy 0.0029 s, 77 times faster
```
**Explanation:**
- `time.perf_counter()` gives the time now. The time at the end minus the time at the start is the time of the work.
- The two parts calculate the same sum for 1 million numbers.
- NumPy is many times faster. Your numbers will be different, because they depend on your computer.
**New syntax**

- `1_000_000` is the number 1000000. The `_` only makes it easier to read.
- `dtype=float` says which type the numbers have.
- `time.perf_counter()` gives the time now, in seconds. Read it before and after, and subtract: you know how long the code took.
#### From a loop to one line
Take the loop, and ask: "what do I do to **each** value?" Then write it one time, for the whole array.

**Example 5: change a loop into one line**
```python
import numpy as np

km = np.array([20000, 60000, 150000])

result = []
for x in km:
    result.append(x / 1000)
print(result)

print(km / 1000)
```
```output
[np.float64(20.0), np.float64(60.0), np.float64(150.0)]
[ 20.  60. 150.]
```
**Explanation:**
- The loop divides each km by 1000 and adds it to a list.
- `km / 1000` does the same for all the array.
- `np.float64(20.0)` is only the number 20.0. Python shows the NumPy type because it is in a list.
#### When do you use it?
| You want | You write |
|---|---|
| to change every value | `km / 1000` |
| to combine two arrays, position by position | `guess - real` |
| one number from all the values | `error.mean()` |
| one number for each column | `table.mean(axis=0)` |
| to count the values that match a condition | `(km > 100000).sum()` |

Keep a normal loop when each round needs the result of the round before. The rounds of a training are like this: round 2 needs the parameters of round 1. But **inside** the round, there is no loop over the cars.
### solved
Compute the average of the squared errors between guesses and real prices, without a loop.
```begin
import numpy as np

real = np.array([9100, 7700, 4300])
guess = np.array([9200, 7600, 4000])

# write your code here
```
### plan
1. **Write the maths in words:** subtract, square, average.
2. **Each word is one operation** on a whole array: `-`, `** 2`, `.mean()`.
3. **Check the shapes:** both arrays have the same length, so they match position by position.
4. **Check by hand:** errors 100, −100, −300. Squares 10000, 10000, 90000. The average is 36666.67.
### solution
```python
# NumPy, for the arrays
import numpy as np

# the real prices
real = np.array([9100, 7700, 4300])
# the guesses of the model
guess = np.array([9200, 7600, 4000])

# subtract, square, then take the average, all without a loop
mse = ((guess - real) ** 2).mean()
# print it with 2 numbers after the dot
print(round(mse, 2))
```
```output
36666.67
```
You have just written the cost function of your project in one line.
### practice
Rewrite this function without any loop. It must return the same results.
```starter
import numpy as np

def slow(km, price, t0, t1):
    total = 0
    for i in range(len(km)):
        total += (t0 + t1 * km[i] - price[i]) * km[i]
    return total / len(km)


def fast(km, price, t0, t1):
    pass   # no loop here


km = np.array([1.0, 2.0, 3.0])
price = np.array([2.0, 4.0, 9.0])
print(slow(km, price, 1, 1))
print(fast(km, price, 1, 1))
```
```tests
import numpy as np, inspect, ast
k, p = np.array([1.0, 2.0, 3.0]), np.array([2.0, 4.0, 9.0])
r = fast(k, p, 1, 1)
assert r is not None, "fast returns nothing yet."
assert abs(r - slow(k, p, 1, 1)) < 1e-9, f"fast gives {r}, but slow gives {slow(k, p, 1, 1)}."
rng = np.random.default_rng(0); k, p = rng.random(50), rng.random(50)
assert abs(fast(k, p, .3, -2) - slow(k, p, .3, -2)) < 1e-9, "The two functions differ on other data."
f = [n for n in ast.walk(ast.parse(code)) if isinstance(n, ast.FunctionDef) and n.name == "fast"][0]
assert not any(isinstance(n, (ast.For, ast.While, ast.comprehension)) for n in ast.walk(f)), "Remove the loop from fast."
```
### hints
- `t0 + t1 * km` gives all the predictions at once.
- Multiply the errors by `km`, position by position, then take the mean.
### quiz
? What is `np.array([1, 2]) * 2`?
+ `[2, 4]`
- `[1, 2, 1, 2]`
- an error
@ No loop needed
> An array multiplies each number. A Python list would repeat itself.
? A table has the shape (3, 2). What is the shape of `table.sum(axis=0)`?
+ `(2,)`
- `(3,)`
- `(3, 2)`
@ From many values to one
> `axis=0` makes the rows disappear: one sum per column stays.
? Why is a vectorized operation faster than your loop?
+ the loop runs in compiled C code
- NumPy skips some of the values
- the numbers become smaller
@ How much faster?
> There is still a loop, but not a slow Python one.
### summary
Do the operation on the full array at once. You write no loop: NumPy runs a fast one for you.
#### What to remember
- `a * 2` changes each number. `a + b` adds the numbers at the same position.
- `axis=0` goes down and gives one result for each **column**. `axis=1` goes across and gives one result for each **row**.
- The axis that you write is the one that disappears: (3, 2) with `axis=0` gives (2,).

## Broadcasting
### level
very important
### overview
**Broadcasting** is the rule NumPy follows when two arrays have **different shapes**. It stretches the smaller one, without copying it in memory, so that both match.

You already used it: `km * 2` stretches the number 2 to the size of `km`.
### course
#### Why do we need it?
You have a table of 1000 cars, and you want to subtract the average of each column. Without broadcasting, you write a loop. With it, you write one short line: `table - means`.

Here is the smallest example:
```python
import numpy as np

prices = np.array([10, 20, 30])
print(prices + 5)
```
```output
[15 25 35]
```
**Explanation:**
- `prices` has 3 numbers, and `5` is only one number.
- NumPy uses the 5 again for each price: 10 + 5, 20 + 5, 30 + 5.
#### The rule
Write the two shapes one under the other, **aligned on the right**. Then compare the numbers, pair by pair:

1. **The two numbers are equal:** it works.
2. **One of them is 1, or is missing:** it works. NumPy repeats the small array.
3. **Anything else:** NumPy stops with an error.
```text
table   (3, 2)
row        (2)   ->  OK, the row is repeated 3 times

table   (3, 2)
column  (3, 1)   ->  OK, the column is repeated 2 times

table   (3, 2)
other      (3)   ->  ERROR, 2 and 3 do not match
```
#### Example 1: a row with a table
Each row is a student and each column is an exam. We add 1 point to the first exam and 2 points to the second one.
```python
import numpy as np

grades = np.array([[10, 12], [15, 8], [7, 14]])
bonus = np.array([1, 2])
print(grades + bonus)
```
```output
[[11 14]
 [16 10]
 [ 8 16]]
```
**Explanation:**
- `grades` has the shape (3, 2) and `bonus` has the shape (2,). On the right, 2 and 2 are equal, so it works.
- NumPy uses the row `[1, 2]` again for each student.
- First student: 10 + 1 = 11 and 12 + 2 = 14.
#### Example 2: a column with a table
Now each **student** gets a different bonus: 1, 2 and 3 points.
```python
import numpy as np

grades = np.array([[10, 12], [15, 8], [7, 14]])
bonus = np.array([1, 2, 3]).reshape(-1, 1)
print(bonus)
print(grades + bonus)
```
```output
[[1]
 [2]
 [3]]
[[11 13]
 [17 10]
 [10 17]]
```
**Explanation:**
- `reshape(-1, 1)` turns the row into a column. Its shape is now (3, 1): one number for each student.
- (3, 2) with (3, 1): 3 and 3 are equal, and the 1 is repeated. It works.
- Second student: 15 + 2 = 17 and 8 + 2 = 10. The same bonus goes to the two exams.
#### Example 3: subtract the average of each column
This is the most common use. You do it to prepare the data before you train a model.
```python
import numpy as np

table = np.array([[1, 10], [2, 20], [3, 30]])
means = table.mean(axis=0)
print(means)
print(table - means)
```
```output
[ 2. 20.]
[[ -1. -10.]
 [  0.   0.]
 [  1.  10.]]
```
**Explanation:**
- `axis=0` goes down the rows, so we get one average for each column: 2 and 20.
- `means` has the shape (2,), so NumPy uses it again for each row of the table.
- First row: 1 - 2 = -1 and 10 - 20 = -10.
#### Example 4: divide each row by its biggest number
Here we need one number for each **row**, so we need a column.
```python
import numpy as np

table = np.array([[5, 10], [30, 40], [8, 2]])
row_max = table.max(axis=1, keepdims=True)
print(row_max)
print(table / row_max)
```
```output
[[10]
 [40]
 [ 8]]
[[0.5  1.  ]
 [0.75 1.  ]
 [1.   0.25]]
```
**Explanation:**
- `axis=1` goes across, so we get the biggest number of each row: 10, 40 and 8.
- `keepdims=True` keeps the result as a column with the shape (3, 1). Without it, you get `[10 40 8]` with the shape (3,), and the division gives an error.
- Second row: 30 / 40 = 0.75 and 40 / 40 = 1.
#### Example 5: two shapes that do not match
```python
import numpy as np

table = np.array([[1, 10], [2, 20], [3, 30]])
other = np.array([1, 2, 3])
print(table + other)
```
```output
ValueError: operands could not be broadcast together with shapes (3,2) (3,)
```
**Explanation:**
- On the right, we compare 2 with 3. They are not equal, and none of them is 1.
- The error shows the two shapes. Read them first: they tell you what to change.
- To add one number to each row, use `other.reshape(-1, 1)`, as in example 2.
#### Example 6: the dangerous case
There is no error here, but the answer is wrong. We want 3 differences: guess minus real.
```python
import numpy as np

real = np.array([1, 2, 3])
guess = np.array([[1], [2], [3]])
print(guess - real)
```
```output
[[ 0 -1 -2]
 [ 1  0 -1]
 [ 2  1  0]]
```
**Explanation:**
- `real` is a row with the shape (3,), and `guess` is a column with the shape (3, 1).
- NumPy repeats both of them, so the result has the shape (3, 3): 9 numbers, and not 3.
- Each guess is compared with **every** real value, and not only with its own.
- To repair it, give them the same shape: `guess.reshape(-1) - real` gives `[0 0 0]`.
#### When do you use it?
- **To prepare the data:** subtract the average of each column, and divide by its std.
- **In a neural network:** `X @ W + b` adds the same row `b` to every example.
- **With images:** divide each color by its own number.

Before you write the line, ask: "do I want one number per **column**, or one number per **row**?" Per column: the shape (columns,) works directly. Per row: you need the shape (rows, 1).
### solved
Center a table: subtract from each column its own average, so every column then has an average of 0.
```begin
import numpy as np

table = np.array([[60000, 4], [20000, 1], [100000, 7]], dtype=float)

# write your code here
```
### plan
1. **One average per column** means `axis=0`. For a (3, 2) table this gives (2,).
2. **Do the shapes match?** (3, 2) with (2,): on the right, 2 and 2 are equal. Yes.
3. **Check:** the average of each new column must be 0.
### solution
```python
# NumPy, for the arrays
import numpy as np

# a table with 3 rows and 2 columns
table = np.array([[60000, 4], [20000, 1], [100000, 7]], dtype=float)
# axis=0 gives one average for each column, and we subtract it from each row
centered = table - table.mean(axis=0)

# print the new table
print(centered)
# check: each average is now 0
print(centered.mean(axis=0))
```
```output
[[ 0.e+00  0.e+00]
 [-4.e+04 -3.e+00]
 [ 4.e+04  3.e+00]]
[0. 0.]
```
**Explanation:**
- The averages are 60000 and 4.
- `-4.e+04` is another way to write -40000: it means -4 with 4 zeros after it. And `-3.e+00` is only -3.
- The first car is exactly the average, so it becomes 0 and 0.
- The last line shows the new averages. They are 0, so the table is centered.
### practice
Each row is a student and each column is an exam. Create:

- `bonus`: add 1 point to exam 0, 2 points to exam 1 and 0 to exam 2, for all students
- `share`: divide each grade by the **total of its own row**, so every row then adds up to 1
```starter
import numpy as np

grades = np.array([[10.0, 12.0, 8.0],
                   [15.0, 5.0, 20.0]])

# write your code here
```
```tests
import numpy as np
assert np.allclose(bonus, [[11, 14, 8], [16, 7, 20]]), f"bonus is not right yet:\n{bonus}"
assert np.shape(share) == (2, 3), f"share should have the shape (2, 3), but it has {np.shape(share)}."
assert np.allclose(np.sum(share, axis=1), 1), "Each row of share must add up to 1."
assert np.allclose(share[0], [1/3, .4, 8/30]), "share is not right yet."
```
### hints
- For `bonus`, add the array `np.array([1, 2, 0])`. Its shape (3,) matches the 3 columns.
- For `share`, you need one total per row, with the shape (2, 1). Use `sum(axis=1, keepdims=True)`.
### quiz
? Can NumPy add the shapes (3, 2) and (2,)?
+ yes, the row is repeated 3 times
- no, they have different sizes
- yes, but the result has the shape (2,)
@ The rule
> Align the shapes on the right: 2 and 2 are equal, and a missing number counts as 1.
? You want to subtract the maximum of each row. What does `keepdims=True` give you?
+ a column with the shape (3, 1)
- a row with the shape (3,)
- a copy of the table
@ Example 4: divide each row by its biggest number
> With (3, 1), each maximum meets its own row.
? `real` has the shape (3,) and `guess` has the shape (3, 1). What is the shape of `guess - real`?
+ (3, 3), without any error
- (3,)
- NumPy stops with an error
@ Example 6: the dangerous case
> This is the dangerous case: the result looks normal, but it is wrong. Print the shapes.
### summary
When two shapes are different, NumPy uses the small one again and again until it fits the big one. So you do not write a loop.
#### What to remember
- A **row** must have one number for each **column** of the table: (3, 2) with (2,).
- A **column** must have one number for each **row** of the table: (3, 2) with (3, 1).
- One number alone always works, like `table + 10`.
- To check: align the shapes on the right. Each pair must be equal, or one of them must be 1.
- (3,) with (3, 1) gives (3, 3) and no error. Print the shapes when a result looks strange.

## Pandas DataFrame
### level
very important
### overview
A **DataFrame** is a table with names on its columns, like a spreadsheet in Python. **Pandas** reads a CSV in one line, finds missing values, and filters and sorts rows.

NumPy is for maths. Pandas is for real data with names and holes.
### course
#### Why do we need it?
In NumPy, a column is a number: `cars[:, 1]`. After a week, you do not remember what column 1 is. In pandas you write `df["price"]`, and everybody understands.

Also, a NumPy array wants the same type everywhere. A real file has names, dates, numbers and empty places in the same table. Pandas accepts all of them.
#### Load and look
Do this first with every new dataset.

**Example 1: look at a new dataset**
```python
import pandas as pd

df = pd.read_csv("cars.csv")
print(df.head(3))
print(df.shape)
print(df.describe())
```
```output
      km  price
0  20000   9100
1  35000   8450
2  48000   8000
(10, 2)
                  km        price
count      10.000000    10.000000
mean    89800.000000  6430.000000
std     52189.398668  1972.195618
min     20000.000000  3000.000000
25%     51000.000000  5025.000000
50%     82500.000000  6625.000000
75%    125000.000000  7925.000000
max    180000.000000  9100.000000
```
**Explanation:**
- `head(3)` shows the first 3 rows. The numbers 0, 1, 2 on the left are the index, and not a column of the file.
- The shape (10, 2) means 10 cars and 2 columns.
- `describe()` gives the numbers of each column. For example, the mean price is 6430, and `50%` is the value in the middle.
#### Take columns and rows
**Example 2: take a part of a table**
```python
import pandas as pd
df = pd.read_csv("cars.csv")

print(df["price"].mean())
print(df[df["km"] < 50000])
print(df.loc[0, "price"])
```
```output
6430.0
      km  price
0  20000   9100
1  35000   8450
2  48000   8000
9100
```
**Explanation:**
- `df["price"]` is one column, and `.mean()` gives its average: 6430.
- `df[df["km"] < 50000]` keeps the 3 cars with less than 50000 km.
- `df.loc[0, "price"]` is the value at row 0 in the column price: 9100.
The second line is new syntax. `df["km"] < 50000` gives True or False for each row, and `df[...]` keeps the rows with True. It is the same idea as `p[p < 7000]` in NumPy, but you keep whole rows.

`df.loc[0, "price"]` takes one value: first the row, then the name of the column.
#### Add a column and sort
**Example 3: create a column, then sort**
```python
import pandas as pd
df = pd.read_csv("cars.csv")

df["price_per_1000km"] = df["price"] / (df["km"] / 1000)
print(df.sort_values("price_per_1000km").head(3))
```
```output
       km  price  price_per_1000km
9  180000   3000         16.666667
8  150000   4300         28.666667
7  130000   4800         36.923077
```
**Explanation:**
- The new column is calculated for each row. Row 9: 3000 / (180000 / 1000) = 16.67.
- `sort_values` puts the smallest value first, and `head(3)` keeps 3 rows.
- Each row keeps its old index, so we see 9, 8, 7 on the left.
**New syntax:** if you write `df["new name"] = ...` with a name that does not exist, pandas creates the column. The calculation is done for each row, without a loop, like in NumPy.
#### Missing values
Real data has holes. Pandas shows them as `NaN`. You can drop those rows or fill the holes.

**Example 4: find and repair the holes**
```python
import pandas as pd

df = pd.DataFrame({"km": [10, None, 30], "price": [5, 6, 7]})
print(df.isna().sum())
print(df.dropna())
print(df["km"].fillna(df["km"].mean()))
```
```output
km       1
price    0
dtype: int64
     km  price
0  10.0      5
2  30.0      7
0    10.0
1    20.0
2    30.0
Name: km, dtype: float64
```
**Explanation:**
- `None` becomes `NaN`: a hole. `isna().sum()` counts them: 1 in km, 0 in price.
- `dropna()` removes the row with the hole, so row 1 is gone.
- `fillna(...)` puts the mean in the hole: (10 + 30) / 2 = 20.
**New syntax:** you often see several operations in a row, joined by points. Read them from the left to the right:

- `df.isna()` makes a table of True and False: is this place empty? Then `.sum()` counts the True values in each column.
- `df["km"].fillna(...)` fills the holes of the column. The value to put in the holes is between the parentheses, so Python calculates it first: `df["km"].mean()`.
#### Go to NumPy
**Example 5: from a column to an array**
```python
import pandas as pd
df = pd.read_csv("cars.csv")
km = df["km"].to_numpy(dtype=float)
print(type(km), km.shape)
```
```output
<class 'numpy.ndarray'> (10,)
```
**Explanation:**
- `to_numpy(dtype=float)` makes a NumPy array of floats from the column.
- `numpy.ndarray` is the real name of the array type. The shape (10,) means 10 values.
#### One answer for each group
Many questions look like "what is the mean price **for each** city?". This is `groupby`: make groups, take a column, calculate one number per group.

**Example 6: one number for each city**
```python
import pandas as pd

df = pd.DataFrame({"city": ["Rabat", "Fes", "Rabat", "Fes", "Rabat"],
                   "price": [900, 500, 1100, 700, 1000]})
print(df.groupby("city")["price"].mean())
print(df["city"].value_counts())
```
```output
city
Fes       600.0
Rabat    1000.0
Name: price, dtype: float64
city
Rabat    3
Fes      2
Name: count, dtype: int64
```
**Explanation:**
- Fes has 500 and 700, so the mean is 600. Rabat has 900, 1100 and 1000, so the mean is 1000.
- `value_counts()` counts the rows: Rabat is there 3 times and Fes 2 times.
Read `df.groupby("city")["price"].mean()` in three steps: make one group for each city, take the price column, calculate the mean of each group.
#### When do you use pandas, and when NumPy?
| What you do | Tool |
|---|---|
| read a CSV, look at it, find the holes | pandas |
| filter, sort, make groups | pandas |
| calculate with matrices, train a model by hand | NumPy |
| give the data to a model | go from pandas to NumPy with `to_numpy()` |

So the normal road is: file → pandas → clean → NumPy → model.
### solved
In `cars.csv`, what is the average price of the cars with more than 100000 km?
```begin
import pandas as pd

df = pd.read_csv("cars.csv")

# write your code here
```
### plan
1. **Which rows?** km above 100000. This is a condition on a column.
2. **Which column?** price.
3. **What to compute?** The mean.
4. **Read the code as a sentence:** in df, the rows where km > 100000, the price column, the mean.
### solution
```python
# Pandas, for the tables
import pandas as pd

# read the file into a table
df = pd.read_csv("cars.csv")
# keep only the rows where km is more than 100000
high_km = df[df["km"] > 100000]
# look at these rows
print(high_km)
# the average of their prices
print(high_km["price"].mean())
```
```output
       km  price
6  110000   5700
7  130000   4800
8  150000   4300
9  180000   3000
4450.0
```
### practice
Use `cars.csv` again.

- `n`: the number of cars
- `cheapest_km`: the km of the car with the lowest price
- a new column `df["expensive"]`: True when the price is above the average price
- `n_expensive`: how many cars are expensive
```starter
import pandas as pd

df = pd.read_csv("cars.csv")

# write your code here
```
```tests
assert n == 10, f"n should be 10, but it is {n}."
assert cheapest_km == 180000, f"cheapest_km should be 180000, but it is {cheapest_km}."
assert "expensive" in df.columns, "Add the column expensive to df."
assert int(df["expensive"].sum()) == 5 and bool(df["expensive"].iloc[0]) is True, "The column expensive is not right yet. Compare each price with the average price."
assert n_expensive == 5, f"n_expensive should be 5, but it is {n_expensive}."
```
### hints
- `len(df)` gives the number of rows.
- `df["price"].idxmin()` gives the row number of the lowest price. Then use `df.loc[row, "km"]`.
- A True counts as 1, so `sum()` on a True/False column counts the True values.
### quiz
? You receive a new CSV. What do you do first?
+ load it and look at `head`, `shape` and `describe`
- train a model on it
- convert it to NumPy
@ Load and look
> Always look at a new dataset before anything else.
? What does `df[df["km"] < 50000]` give?
+ the rows with less than 50000 km
- the column `km`
- True or False for each row
@ Take columns and rows
> The condition gives True or False, and `df[...]` keeps the True rows.
? What is `NaN` in a DataFrame?
+ a missing value
- the number zero
- a text
@ Missing values
> Drop the row or fill the hole before you train.
### summary
A DataFrame is a table with names on its columns. Use Pandas to load, look at, filter and clean real data.
#### What to remember
- Look at each new dataset first: `head()`, `shape`, `describe()`.
- `df["km"]` is one column. `df[df["km"] < 50000]` keeps the rows where the condition is true.
- `NaN` is a missing value. Drop the row or fill the hole before the training.

## Matplotlib: scatter and line plots
### level
important
### overview
**Matplotlib** draws charts. Always look at your data before you train a model: a chart shows in one second if there is a line in it, or a value that makes no sense.

- **scatter:** one point per example. For data.
- **plot:** points connected by a line. For a model or for something that changes over time.
### course
#### A scatter plot
**Example 1: draw the cars as points**
```python
import matplotlib.pyplot as plt

km = [20000, 60000, 90000, 150000]
price = [9100, 7700, 6350, 4300]

plt.scatter(km, price)
plt.xlabel("Mileage (km)")
plt.ylabel("Price")
plt.title("Cars")
plt.show()
```
```output
picture: matplotlib-scatter-and-line-plots-1.png | draw the cars as points
```
**Explanation:**
- `plt.scatter(km, price)` draws one point for each car: km gives the place on the bottom axis, and price the height.
- `xlabel`, `ylabel` and `title` write the names.
- The points go down: more km means a lower price.
Always name the axes. A chart without names means nothing to the person who reads it.
#### Data and model together
Call two drawing functions before `show()`, and they share the same chart.

**Example 2: points and a line on one chart**
```python
import numpy as np
import matplotlib.pyplot as plt

km = np.array([20000, 60000, 90000, 150000])
price = np.array([9100, 7700, 6350, 4300])

line_x = np.linspace(0, 160000, 50)
line_y = 9900 - 0.037 * line_x

plt.scatter(km, price, label="cars")
plt.plot(line_x, line_y, color="red", label="model")
plt.legend()
plt.show()
```
```output
picture: matplotlib-scatter-and-line-plots-2.png | points and a line on one chart
```
**Explanation:**
- `plt.scatter` draws the cars, and `plt.plot` draws the line of the model.
- `np.linspace(0, 160000, 50)` gives 50 places for x, to draw the line.
- `label` gives a name to each one, and `plt.legend()` shows the names.
#### Two charts side by side
**Example 3: two charts in one picture**
```python
import matplotlib.pyplot as plt

fig, (left, right) = plt.subplots(1, 2, figsize=(8, 3))
left.scatter([1, 2, 3], [3, 2, 1])
left.set_title("data")
right.plot([100, 40, 15, 8, 5])
right.set_title("error")
plt.show()
```
```output
picture: matplotlib-scatter-and-line-plots-3.png | two charts in one picture
```
**Explanation:**
- `subplots(1, 2)` makes 1 row with 2 charts. We call them `left` and `right`.
- `figsize=(8, 3)` is the size of the picture: 8 wide and 3 high.
- On the right, the error goes down from 100 to 5.
**New syntax:** `plt.subplots(1, 2)` makes 1 row with 2 charts. It gives back two things: the full picture (`fig`) and the two charts. `fig, (left, right) = ...` takes them apart, and gives a name to each chart. `figsize=(8, 3)` is the size: width, then height.

With one chart you write `plt.title(...)`. With several charts, you say which one: `left.set_title(...)`.
#### Save it
In a program on your computer, `plt.savefig("cars.png")` saves the chart. Call it **before** `plt.show()`.
### solved
Draw the error of a model during training. It starts at 100 and loses 10% at each step, for 30 steps.
```begin
import matplotlib.pyplot as plt

error = 100

# write your code here
```
### plan
1. **What goes on each axis?** The step on x, the error on y.
2. **Scatter or line?** It changes over time, so a line.
3. **Prepare the data first,** then draw. Do not mix the two.
4. **What should I see?** A curve that falls quickly, then slowly.
### solution
```python
# to draw charts
import matplotlib.pyplot as plt

# the list for the chart
errors = []
# the error at the start
error = 100
# 30 steps
for step in range(30):
    # keep the error of this step
    errors.append(error)
    # it loses 10%, so 90% stays
    error = error * 0.9

# draw a line with all the errors
plt.plot(errors)
# the name of the axis at the bottom
plt.xlabel("Step")
# the name of the axis on the left
plt.ylabel("Error")
# show the chart
plt.show()
```
```output
picture: matplotlib-scatter-and-line-plots-solution.png | Matplotlib: scatter and line plots
```
With only one list, `plot` uses 0, 1, 2... for x.
### practice
Read `cars.csv` with Pandas. Draw the cars as a scatter plot, with km on x and price on y. On the same chart, draw the line `price = 10000 - 0.037 * km`.

Add a name on both axes, and a legend with two entries.
```starter
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("cars.csv")

# write your code here

plt.show()
```
```tests
import matplotlib.pyplot as plt, numpy as np
assert plt.get_fignums(), "There is no chart yet."
ax = plt.gca()
assert len(ax.collections) >= 1, "Draw the cars with plt.scatter."
pts = ax.collections[0].get_offsets()
assert len(pts) == 10 and pts[0][0] == 20000 and pts[0][1] == 9100, "The scatter should have 10 points, with km on x and price on y."
assert len(ax.lines) >= 1, "Draw the line with plt.plot."
x, y = map(np.asarray, ax.lines[0].get_data())
assert len(x) >= 2 and np.allclose(y, 10000 - 0.037 * x), "The line should be 10000 - 0.037 * km."
assert ax.get_xlabel() and ax.get_ylabel(), "Name both axes with plt.xlabel and plt.ylabel."
assert ax.get_legend() is not None and len(ax.get_legend().get_texts()) == 2, "Add label=... to both drawings, then call plt.legend()."
```
### hints
- `plt.scatter(df["km"], df["price"], label="cars")`
- Make the x values of the line with `np.linspace(0, 200000, 50)`, then compute y from them.
- `plt.legend()` shows the names you gave with `label=`.
### quiz
? You have 100 cars with a mileage and a price. Which chart shows the data?
+ `scatter`, one point per car
- `plot`, a line through all the cars
- no chart, only the mean
@ A scatter plot
> Points are for data. A line is for a model, or for something that changes over time.
? How do you put the points and the line of the model on the same chart?
+ call both functions before `show()`
- call `show()` between them
- save two files
@ Data and model together
> Everything that you draw before `show()` shares one chart.
? When do you call `plt.savefig("cars.png")`?
+ before `plt.show()`
- after `plt.show()`
- before you draw the points
@ Save it
> Save the chart when it is drawn, but before it is shown.
### summary
Draw your data before you train a model. A chart shows a line, a group or a strange value in one second.
#### What to remember
- `scatter` draws points: use it for data. `plot` draws a line: use it for a model, or for something that changes over time.
- Everything that you draw before `show()` is on the same chart.
- Call `savefig` before `show`, and write the names and the units on the axes.
