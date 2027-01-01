# ft_linear_regression :: Python

## Variables and types
### level
important
### overview
A **variable** is a name that points to a value in memory. A **type** says what kind of value it is: a whole number, a decimal number, a text, or yes/no.

You need this first because every AI program is numbers with names: a price, a mileage, an error, a learning rate.
### course
#### Create a variable
Write a name, then `=`, then the value. Unlike C, you do not write the type. Python finds it from the value.

**Example 1: create four variables**
```python
mileage = 60000        # int: a whole number
price = 7700.5         # float: a decimal number
name = "Clio"          # str: a text, always inside quotes
sold = False           # bool: True or False

print(mileage, price, name, sold)
print(type(price))
```
```output
60000 7700.5 Clio False
<class 'float'>
```
**Explanation:**
- `mileage` is an `int`: a whole number. `price` is a `float`: a number with a point.
- `name` is a `str`: a text, always between quotes. `sold` is a `bool`: True or False.
- `print` shows several values on one line, with a space between them.
- `type(price)` gives the type that Python chose: `float`.
**New syntax**

- `# text` is a comment. Python does not read it. It is like `//` in C.
- `print(a, b)` shows several values, with a space between them. You do not need `%d` or `\n`.
`=` does not mean "equal". It means "make this name point to this value". To ask if two values are equal, write `==`.
#### Do maths
| Sign | Meaning | Example | Result |
|---|---|---|---|
| `+ - *` | add, subtract, multiply | `3 * 4` | `12` |
| `/` | divide, always gives a float | `7 / 2` | `3.5` |
| `//` | divide and drop the decimals | `7 // 2` | `3` |
| `%` | what is left after dividing | `7 % 2` | `1` |
| `**` | power | `5 ** 2` | `25` |
#### Change a type
Text and numbers do not mix. `"5" + 1` stops with an error. Convert first with `int()`, `float()` or `str()`. You will do this all the time, because files and keyboards always give you text.

**Example 2: change a text into a number**
```python
text = "60000"
number = float(text)
print(number + 1)

print(f"The car has {number} km")
print(f"Rounded: {7700.456:.2f}")
```
```output
60001.0
The car has 60000.0 km
Rounded: 7700.46
```
**Explanation:**
- `float(text)` makes the number 60000.0 from the text. Now `+ 1` works and gives 60001.0.
- `{number}` is replaced by the value, so we see 60000.0 in the sentence.
- `:.2f` means 2 numbers after the point: 7700.456 becomes 7700.46.
**New syntax: the f-string.** Put the letter `f` before the quotes. Then Python replaces each `{...}` by its value. Without the `f`, you see the braces in the result.

- `{number}` shows the value of `number`. You can also calculate inside: `{price * 2}`.
- `{price:.2f}` has two parts. Before the `:` is the value, after it is the form: 2 decimals. It is like `%.2f` in C.
### solved
A car costs 8000. Its price drops by 15%. Print the new price like this: `New price: 6800.00`
```begin
price = 8000
drop = 15

# write your code here
```
### plan
1. **What do I have?** A price (8000) and a percentage (15).
2. **What do I want?** The price after the drop.
3. **How?** Find how much is lost: price × 15 / 100. Then subtract it.
4. **Check by hand:** 15% of 8000 is 1200, and 8000 − 1200 = 6800.
### solution
```python
# the price before the drop
price = 8000
# the drop in percent
drop = 15

# how many euros 15% of the price is
lost = price * drop / 100
# take the lost part away from the price
new_price = price - lost

# print it, .2f means 2 numbers after the dot
print(f"New price: {new_price:.2f}")
```
```output
New price: 6800.00
```
Giving `lost` its own name makes the code easy to read. You could do it in one line, but small steps are easier to check.
### practice
A trip is 150 km and takes 2.5 hours. The distance arrives as **text**. Create a variable `speed` with the average speed in km per hour, as a number. Then print it with 1 decimal, like this: `Speed: 60.0 km/h`
```starter
distance = "150"
hours = 2.5

# write your code here
```
```tests
assert "speed" in globals(), "Create a variable called speed."
assert isinstance(speed, (int, float)), "speed must be a number, not a text."
assert abs(speed - 60) < 1e-9, f"speed should be 60, but it is {speed}."
assert "Speed: 60.0 km/h" in output, "Print exactly: Speed: 60.0 km/h"
```
### hints
- `distance` is a text. Turn it into a number with `float(distance)`.
- Speed is the distance divided by the time.
- For 1 decimal, use an f-string with `:.1f`.
### quiz
? What does `price = 8000` do?
+ it makes the name `price` point to 8000
- it asks if `price` is equal to 8000
- it creates a type with the name `price`
@ Create a variable
> One `=` gives a value to a name. To ask if two values are equal, write `==`.
? What is the result of `7 // 2`?
+ `3`
- `3.5`
- `1`
@ Do maths
> `//` divides and drops the decimals. `7 / 2` is 3.5, and `7 % 2` is 1.
? What does `"5" + 1` do?
+ it stops with an error
- it gives `6`
- it gives `"51"`
@ Change a type
> Text and numbers do not mix. Convert first: `int("5") + 1`.
### summary
A variable is a name for a value. The type says what kind of value it is, and what you can do with it.
#### What to remember
- One `=` gives a value. Two `==` ask if two values are equal.
- `/` gives a decimal number, `//` drops the decimals, and `%` gives the rest.
- Text and numbers do not mix. Convert first: `int("5")`, `float("2.5")`, `str(5)`.

## Lists, tuples, dicts, sets
### level
very important
### overview
These four types hold **many values in one variable**. Choose by asking what you need:

- **list** `[1, 2, 3]`: ordered, and you can change it. The most used.
- **tuple** `(1, 2)`: ordered, but it cannot change. Good for a fixed pair, like (mileage, price).
- **dict** `{"km": 60000}`: finds a value from a key, like a dictionary finds a meaning from a word.
- **set** `{1, 2}`: no order and no duplicates.
### course
#### List
Positions start at 0. Negative positions count from the end.

**Example 1: read and change a list**
```python
prices = [9100, 8450, 7700]
print(prices[0], prices[-1])

prices.append(6900)
prices[0] = 9000
print(prices, len(prices))
print(prices[1:3])
```
```output
9100 7700
[9000, 8450, 7700, 6900] 4
[8450, 7700]
```
**Explanation:**
- `prices[0]` is the first value, and `prices[-1]` is the last one.
- `append(6900)` adds a value at the end, so the length goes from 3 to 4. `prices[0] = 9000` replaces the first value.
- `prices[1:3]` takes the positions 1 and 2. It stops before 3.
**New syntax: the slice.** `prices[start:stop]` takes a part of the list. The value at `stop` is **not** in the result.

| You write | You get |
|---|---|
| `prices[1:3]` | positions 1 and 2 |
| `prices[:2]` | the first two |
| `prices[2:]` | from position 2 to the end |
| `prices[-2:]` | the last two |

`prices.append(6900)` is a **method**: a function that belongs to the list. The point says "do this on `prices`", like in C++ or TypeScript.
#### Tuple
**Example 2: take a tuple apart**
```python
car = (60000, 7700)
km, price = car
print(km, price)
```
```output
60000 7700
```
**Explanation:**
- `car` keeps two values together.
- The first value goes in `km` and the second one in `price`, so we see 60000 and 7700.
**New syntax:** `km, price = car` takes the tuple apart. The first value goes in `km`, the second in `price`. It is a short way to write `km = car[0]` and `price = car[1]`. You need as many names as values.
#### Dict
**Example 3: read and change a dict**
```python
car = {"km": 60000, "price": 7700}
print(car["price"])
car["color"] = "red"
print(car)
print(car.get("year", "unknown"))
```
```output
7700
{'km': 60000, 'price': 7700, 'color': 'red'}
unknown
```
**Explanation:**
- `car["price"]` looks for the key `"price"` and gives 7700.
- `car["color"] = "red"` adds a new key, because it was not there. You see it at the end of the dict.
- `get("year", "unknown")` looks for `"year"`. The key does not exist, so it gives `unknown` and no error.
#### Set
**Example 4: a set has no doubles**
```python
colors = {"red", "blue", "red"}
print(len(colors))
print("blue" in colors)
```
```output
2
True
```
**Explanation:**
- We write 3 colors, but red is there twice. A set keeps it one time, so the length is 2.
- `"blue" in colors` asks: is blue in the set? The answer is True.
**New syntax:** `value in group` is a question, and the answer is True or False. It works with lists, sets and texts. With a dict, it looks in the keys.
#### A common trap
`b = a` does not copy a list. Both names point to the same list, like two pointers to the same memory in C. Use `a.copy()` when you want a real copy.
### solved
You have a list of words. Count how many times each word appears.

`["red", "blue", "red"]` must give `{"red": 2, "blue": 1}`.
```begin
words = ["red", "blue", "red"]

# write your code here
```
### plan
1. **What do I want?** For each word, a number. "From a word, find a number" is exactly a dict.
2. **How?** Start with an empty dict. Look at the words one by one and add 1 to the count of that word.
3. **The difficult case:** the first time I see a word, it has no count yet. `get(word, 0)` gives 0 then.
### solution
```python
# the list to count
words = ["red", "blue", "red"]
# an empty dict: it will keep word → number
counts = {}

# take the words one by one
for word in words:
    # take the old number (0 if the word is new) and add 1
    counts[word] = counts.get(word, 0) + 1

# print the result
print(counts)
```
```output
{'red': 2, 'blue': 1}
```
Read `counts[word] = counts.get(word, 0) + 1` from the right to the left: take the old count (or 0 if there is no count yet), add 1, and save the result under the same word.
You will meet `for` in the next lesson. Here it simply takes the words one after another.
### practice
You have a list of cars. Each car is a tuple (name, price).

Create these three variables:

- `last_price`: the price of the last car in the list
- `price_of`: a dict that gives the price from the name, for all three cars
- `unique_count`: how many **different** prices there are
```starter
cars = [("Clio", 7700), ("Golf", 9100), ("Polo", 7700)]

# write your code here
```
```tests
assert "last_price" in globals(), "Create last_price."
assert last_price == 7700 and isinstance(last_price, int), f"last_price should be 7700, but it is {last_price}."
assert "price_of" in globals() and isinstance(price_of, dict), "price_of must be a dict."
assert price_of == {"Clio": 7700, "Golf": 9100, "Polo": 7700}, f"price_of is not right yet: {price_of}"
assert "unique_count" in globals(), "Create unique_count."
assert unique_count == 2, f"unique_count should be 2, but it is {unique_count}."
```
### hints
- `cars[-1]` is the last tuple. The price is at position 1 inside it.
- You can write the dict by hand first. A shorter way is `dict(cars)`, because it is a list of pairs.
- Put the prices in a set, then use `len()`.
### quiz
? `prices = [9100, 8450, 7700]`. What is `prices[-1]`?
+ `7700`
- `9100`
- an error
@ List
> Negative positions count from the end, so -1 is the last value.
? `car` is a dict without the key `"year"`. What does `car.get("year", "unknown")` give?
+ `"unknown"`
- an error
- `"year"`
@ Dict
> `get` gives your second value when the key is missing. `car["year"]` would stop with an error.
? What is `len({"red", "blue", "red"})`?
+ `2`
- `3`
- `1`
@ Set
> A set keeps each value one time only.
? `b = a`, and `a` is a list. Then you write `b.append(5)`. What happens to `a`?
+ `a` has the 5 too
- `a` does not change
- `a` becomes empty
@ A common trap
> Both names point to the same list. Use `a.copy()` for a real copy.
### summary
These four types keep many values in one variable. Choose by what you need: an order, a fixed group, a search by key, or no duplicates.
#### What to remember
- **list** `[1, 2]`: has an order, and can change. **tuple** `(1, 2)`: has an order, and cannot change.
- **dict** `{"km": 60000}`: finds a value from a key. `get` gives a second choice when the key is missing.
- **set** `{1, 2}`: keeps each value one time only.
- `b = a` does not copy a list: the two names show the same list. Use `a.copy()`.

## Loops and comprehensions
### level
very important
### overview
A **loop** repeats the same work for many values. Training a model is a loop: look at the data, improve a little, repeat a thousand times.

A **comprehension** is a short way to build a list with a loop.
### course
#### for: once per value
There are no braces in Python. The **indentation** (4 spaces) says what is inside the loop.

**Example 1: do something for each price**
```python
prices = [9100, 7700, 6900]

for price in prices:
    print("Price:", price)
print("Finished")
```
```output
Price: 9100
Price: 7700
Price: 6900
Finished
```
**Explanation:**
- The line with 4 spaces is inside the loop. It runs 3 times, one time for each price.
- `print("Finished")` has no spaces in front. It is outside the loop, so it runs one time, at the end.
#### range, enumerate and zip
**Example 2: three helpers for loops**
```python
for i in range(3):
    print(i)

names = ["Clio", "Golf"]
prices = [7700, 9100]
for i, name in enumerate(names):
    print(i, name)
for name, price in zip(names, prices):
    print(name, price)
```
```output
0
1
2
0 Clio
1 Golf
Clio 7700
Golf 9100
```
**Explanation:**
- `range(3)` gives 0, 1, 2. It stops before 3.
- `enumerate(names)` gives the position and the value: 0 with Clio, then 1 with Golf.
- `zip(names, prices)` walks in two lists together: Clio with 7700, then Golf with 9100.
**New syntax**

- `for price in prices` gives you the **value**, not the position. In C you write `prices[i]`; here it is already done.
- `range(3)` gives 0, 1, 2. `range(1, 4)` gives 1, 2, 3. The last number is never in it.
- `enumerate(names)` gives pairs: `(0, "Clio")`, then `(1, "Golf")`. This is why there are two names after `for`: `i` takes the position and `name` takes the value.
- `zip(names, prices)` puts two lists side by side and gives one pair at a time: `("Clio", 7700)`, then `("Golf", 9100)`.
#### while: until something changes
**Example 3: repeat until the error is small**
```python
error = 100
steps = 0
while error > 10:
    error = error / 2
    steps += 1
print(steps, error)
```
```output
4 6.25
```
**Explanation:**
- The loop continues while `error` is bigger than 10.
- The error is cut in half each time: 100, 50, 25, 12.5, 6.25.
- 6.25 is not bigger than 10, so the loop stops. It took 4 steps.
**New syntax:** `steps += 1` means `steps = steps + 1`. There is also `-=`, `*=` and `/=`. Python does not have `steps++`.
If the condition never becomes false, the loop never ends. On this page, the program is stopped after 20 seconds.
#### if, elif, else
**Example 4: choose one of three texts**
```python
price = 7000
if price > 8000:
    print("expensive")
elif price > 5000:
    print("normal")
else:
    print("cheap")
```
```output
normal
```
**Explanation:**
- 7000 is not more than 8000, so Python goes to the next condition.
- 7000 is more than 5000, so it prints `normal`.
- It stops there. The `else` is not read.
**New syntax:** `elif` is a short form of `else if`. You do not need parentheses around the condition. You will also see `if not prices:`, which means "if the list is empty". In Python, an empty list, an empty text, `0` and `None` all count as False in an `if`.
#### Comprehension
Read it like a sentence: "give me `p * 2` for each `p` in prices, if `p` is more than 7000".

**Example 5: make a new list in one line**
```python
prices = [9100, 7700, 6900]
doubled = [p * 2 for p in prices]
high = [p for p in prices if p > 7000]
print(doubled, high)
```
```output
[18200, 15400, 13800] [9100, 7700]
```
**Explanation:**
- `[p * 2 for p in prices]` calculates `p * 2` for each price: 9100 becomes 18200.
- `if p > 7000` is a filter. 6900 is not more than 7000, so it is not in the second list.
**New syntax: the comprehension.** It has three parts, and the last one is optional:
```text
[ p         for p in prices     if p > 7000 ]
  what to   the loop            which ones
  keep                          to take
```
It is the same as this loop:

**Example 6: the same filter with a loop**
```python
prices = [9100, 7700, 6900]

high = []
for p in prices:
    if p > 7000:
        high.append(p)
print(high)
```
```output
[9100, 7700]
```
**Explanation:**
- We start with an empty list, `[]`.
- `append` adds the price only when it is more than 7000. So 6900 is left out.
- The result is the same as in the last example, but with 4 more lines.
You can also take pairs apart in it: `[price for km, price in cars]` gives only the prices from a list of `(km, price)`.
### solved
Find the average of a list of prices without using `sum()`.
```begin
prices = [9000, 7000, 8000]

# write your code here
```
### plan
1. **What is an average?** The total divided by how many values there are.
2. **What do I need to remember during the loop?** The total so far. This is called an **accumulator**.
3. **Steps:** start the total at 0, add each price, then divide after the loop.
4. **Where does the division go?** Outside the loop, so it runs once.
### solution
```python
# the list of prices
prices = [9000, 7000, 8000]

# the sum starts at 0
total = 0
# take the prices one by one
for price in prices:
    total += price        # the same as total = total + price

# the sum divided by how many prices there are
average = total / len(prices)
# print the result
print(average)
```
```output
8000.0
```
You will use this same pattern in gradient descent: start at 0, add something for each car, divide at the end.
### practice
The model guessed some prices. Compare them with the real prices.

- `errors`: a list with `guess - real` for each car
- `total_square`: the sum of each error multiplied by itself
- `big`: a list of only the errors bigger than 100 or smaller than −100
```starter
real = [9100, 7700, 6900, 4800]
guess = [9000, 7950, 6900, 5000]

# write your code here
```
```tests
assert "errors" in globals(), "Create errors."
assert list(errors) == [-100, 250, 0, 200], f"errors should be [-100, 250, 0, 200], but it is {errors}."
assert "total_square" in globals(), "Create total_square."
assert total_square == 112500, f"total_square should be 112500, but it is {total_square}."
assert "big" in globals(), "Create big."
assert list(big) == [250, 200], f"big should be [250, 200], but it is {big}. Remember that -100 is not smaller than -100."
```
### hints
- `zip(guess, real)` gives you both numbers together.
- For `total_square`, use an accumulator that starts at 0, and add `e * e`.
- `abs(e)` removes the minus sign, so one test covers both sides.
### quiz
? How does Python know which lines are inside a loop?
+ from the spaces at the start of the line
- from the braces `{ }`
- from an empty line after the loop
@ for: once per value
> The indentation, 4 spaces, says what is inside.
? Which numbers does `range(3)` give?
+ 0, 1, 2
- 1, 2, 3
- 0, 1, 2, 3
@ range, enumerate and zip
> It starts at 0 and stops before 3.
? When does a `while` loop never end?
+ when its condition never becomes false
- when the list is empty
- when there is no `else`
@ while: until something changes
> Something inside the loop must change the condition.
? What is `[p * 2 for p in [1, 5, 8] if p > 4]`?
+ `[10, 16]`
- `[2, 10, 16]`
- `[5, 8]`
@ Comprehension
> First keep the values over 4, then double them.
### summary
A loop does the same work for many values. A comprehension is a short loop that builds a list.
#### What to remember
- The spaces at the start of the line say what is inside the loop.
- `range(3)` gives 0, 1, 2. It stops before 3.
- `[p * 2 for p in prices if p > 4]` means: take each p, keep it if it is over 4, and double it.
- A `while` loop needs something inside that makes its condition false one day.

## Functions and arguments
### level
very important
### overview
A **function** is a piece of code with a name. You give it values (the **arguments**) and it gives back a result (the **return value**).

Functions let you write something once, test it alone, and use it everywhere. Your project will have functions like `predict`, `train` and `read_data`.
### course
#### Define and call
**Example 1: a function that predicts a price**
```python
def predict(mileage, slope, intercept):
    result = intercept + slope * mileage
    return result

print(predict(60000, -0.04, 10000))
```
```output
7600.0
```
**Explanation:**
- `predict` receives 3 values: `mileage`, `slope` and `intercept`.
- It calculates 10000 + (-0.04 × 60000) = 10000 - 2400 = 7600.
- `return` gives this number back, and `print` shows it.
Defining a function does not run it. It runs when you **call** it with parentheses.
#### return is not print
`print` shows a value to a person. `return` gives the value back to the program so it can continue to work with it. A function without `return` gives back `None`.

**Example 2: print is not return**
```python
def show(x):
    print(x * 2)

def double(x):
    return x * 2

a = show(5)
b = double(5)
print("a is", a, "and b is", b)
```
```output
10
a is None and b is 10
```
**Explanation:**
- `show(5)` prints 10, but it gives nothing back. So `a` is `None`.
- `double(5)` prints nothing, but it gives 10 back. So `b` is 10, and you can use it later.
**New syntax**

- `def name(arguments):` starts a function. The body is indented. There are no braces, and you do not write the types.
- `None` means "no value". It is like `null` in TypeScript or `NULL` in C.
- `pass` means "do nothing". You will see it in the exercises: it only fills the place, because a body cannot be empty.
#### Default values and names
**Example 3: arguments with a default value**
```python
def train(data, rate=0.1, epochs=1000):
    print(f"{len(data)} rows, rate {rate}, {epochs} epochs")

train([1, 2, 3])
train([1, 2, 3], epochs=50)
```
```output
3 rows, rate 0.1, 1000 epochs
3 rows, rate 0.1, 50 epochs
```
**Explanation:**
- In the first call we give only the data. So `rate` is 0.1 and `epochs` is 1000.
- In the second call, `epochs=50` changes only this one. `rate` stays 0.1.
- `len(data)` counts the values: 3.
**New syntax:** in the `def` line, `rate=0.1` is a **default value**: it is used when you do not give this argument. In the call, `epochs=50` gives the value **by name**, so you can skip `rate`. The AI libraries do this everywhere, because their functions have many arguments.
#### Local variables
A variable created inside a function lives only inside it. When the function ends, the variable is gone, like a local variable in C.
### solved
Write a function `minmax(values)` that returns the smallest and the biggest value of a list, without `min()` or `max()`.
```begin
def minmax(values):
    pass          # write your code here, in place of pass


# try it
print(minmax([7700, 9100, 4800]))
print(minmax([5]))
print(minmax([-3, -8]))
```
### plan
1. **Input and output:** a list goes in, two numbers come out. A function can return two values as a tuple.
2. **What do I remember during the loop?** The smallest and the biggest so far.
3. **How do they start?** Not at 0! If every price is above 0, the smallest would stay 0, which is wrong. Start with the first value of the list.
4. **Test:** a normal list, a list with one value, and negative numbers.
### solution
```python
# a function that receives a list
def minmax(values):
    # at the start, the first value is the smallest and the biggest
    low = high = values[0]
    # look at each value
    for v in values:
        # is it smaller than the smallest so far?
        if v < low:
            # then it is the new smallest
            low = v
        # is it bigger than the biggest so far?
        if v > high:
            # then it is the new biggest
            high = v
    # give the two results back
    return low, high

# a normal list
print(minmax([7700, 9100, 4800]))
# only one value
print(minmax([5]))
# negative values
print(minmax([-3, -8]))
```
```output
(4800, 9100)
(5, 5)
(-8, -3)
```
**New syntax**

- `low = high = values[0]` gives the same value to two names.
- `return low, high` gives back a tuple with two values. Take them apart in the call: `low, high = minmax([7700, 9100])`.
### practice
Write a function `estimate(mileage, theta0=0, theta1=0)` that returns `theta0 + theta1 * mileage`.

There is one extra rule: a price cannot be negative. If the result is below 0, return 0.
```starter
def estimate(mileage, theta0=0, theta1=0):
    pass   # remove this line and write your code


print(estimate(50000, 10000, -0.04))
```
```tests
r = estimate(50000, 10000, -0.04)
assert r is not None, "Your function returns nothing. Use return, not print."
assert abs(r - 8000) < 1e-6, f"estimate(50000, 10000, -0.04) should be 8000, but it is {r}."
assert estimate(50000) == 0, "With no thetas, the result must be 0."
assert estimate(300000, 10000, -0.04) == 0, "A negative price must become 0."
assert abs(estimate(10, theta1=2) - 20) < 1e-9, "estimate(10, theta1=2) should be 20."
```
### hints
- First compute the price and keep it in a variable.
- Then use `if` to test whether it is below 0.
### quiz
? When does the code inside a function run?
+ when you call the function
- when Python reads `def`
- when the program ends
@ Define and call
> `def` only defines it. The parentheses in `predict(60000)` run it.
? A function prints a result but has no `return`. What is in `a = show(5)`?
+ `None`
- the printed number
- `0`
@ return is not print
> `print` shows a value to a person. Only `return` gives it back to the program.
? `def train(data, rate=0.1)`. What happens with `train(rows)`?
+ it runs, and `rate` is 0.1
- an error, because `rate` is missing
- it runs, and `rate` is `None`
@ Default values and names
> An argument with a default value can be left out.
? You create a variable inside a function. Can you use it after the function ends?
+ no, it is gone
- yes, everywhere in the file
- yes, but only one time
@ Local variables
> It is local: it lives only inside the function.
### summary
A function is a piece of code with a name. Values go in (the arguments), and one result comes out (the return value).
#### What to remember
- `def` only defines the function. The parentheses call it: `predict(60000)`.
- `print` shows a value to a person. `return` gives it back to the program. Without `return`, you get `None`.
- An argument with a default value can be left out.
- A variable made inside a function lives only inside it.

## Type hints
### level
good to know
### overview
A **type hint** is a note that says which type a function expects and returns. Python does not check it when the program runs, but your editor does, and it warns you before you make a mistake.

If you know TypeScript, this is the same idea.
### course
#### Write a hint
**Example 1: write the types of a function**
```python
def predict(mileage: float, theta0: float, theta1: float) -> float:
    return theta0 + theta1 * mileage

print(predict(60000, 10000, -0.04))
```
```output
7600.0
```
**Explanation:**
- `mileage: float` says: this argument should be a float. `-> float` says: the result is a float.
- The hints change nothing in the calculation: 10000 - 0.04 × 60000 = 7600.
Put `: type` after an argument, and `-> type` before the last colon for the result. Use `-> None` when the function returns nothing.
#### Lists, dicts and tuples
**Example 2: hints for lists, tuples and dicts**
```python
def total(prices: list[float]) -> float:
    return sum(prices)

def load() -> tuple[float, float]:
    return 0.0, 0.0

scores: dict[str, int] = {"ali": 3}
print(total([1.5, 2.5]), load(), scores)
```
```output
4.0 (0.0, 0.0) {'ali': 3}
```
**Explanation:**
- `list[float]` is a list of floats. The sum of 1.5 and 2.5 is 4.0.
- `tuple[float, float]` is a tuple with two floats: `(0.0, 0.0)`.
- `dict[str, int]` is a dict with text keys and whole numbers as values.
#### A value that can be missing
`float | None` means "a float, or nothing". Whoever uses the function then knows to test for `None`.

**Example 3: a result that can be nothing**
```python
def find_price(cars: dict[str, float], name: str) -> float | None:
    return cars.get(name)

print(find_price({"Clio": 7700.0}, "Golf"))
```
```output
None
```
**Explanation:**
- `float | None` says that the function gives a float, or `None`.
- Golf is not in the dict, so `get` gives `None`.
#### Hints are not checked at run time
This runs without an error, even though the hint is wrong. A tool called `mypy` finds this kind of mistake for you.

**Example 4: Python does not check the hints**
```python
def double(x: int) -> int:
    return x * 2

print(double("ha"))
```
```output
haha
```
**Explanation:**
- The hint says `int`, but we give a text. Python does not stop us.
- `"ha" * 2` repeats the text, so we see `haha`. This is probably not what you wanted.
### solved
Add hints to a function that receives a list of (mileage, price) pairs and returns only the prices.
```begin
def prices_only(cars):          # add the type hints on this line
    return [price for mileage, price in cars]


print(prices_only([(60000, 7700), (20000, 9100)]))
```
### plan
1. **What goes in?** A list. Each element is a tuple of two numbers: `list[tuple[float, float]]`. Read it from the outside to the inside.
2. **What comes out?** A list of numbers: `list[float]`.
3. **Check:** cover the body with your hand. Can you use the function by reading only the first line? If yes, the hints are good.
### solution
```python
# cars is a list of pairs of floats, and the function returns a list of floats
def prices_only(cars: list[tuple[float, float]]) -> list[float]:
    # keep only the price of each pair
    return [price for km, price in cars]

# try it with two cars
print(prices_only([(60000, 7700), (20000, 9100)]))
```
```output
[7700, 9100]
```
### practice
Write a function `average` with full type hints. It receives a list of floats. It returns a float, or `None` if the list is empty.
```starter
def average(values):
    pass


print(average([2.0, 4.0]))
```
```tests
import typing
assert average([2.0, 4.0]) == 3.0, "average([2.0, 4.0]) should be 3.0."
assert average([]) is None, "An empty list must give None."
h = typing.get_type_hints(average)
assert "values" in h, "Add a type hint to the argument, and keep its name: values."
assert h["values"] == list[float], "The argument should be list[float]."
assert "return" in h, "Add a hint for the result with ->"
assert h["return"] in (float | None, typing.Optional[float]), "The result is float | None."
```
### hints
- Test for the empty list first. If you divide by `len([])`, you divide by zero.
- `if not values:` is true for an empty list.
### quiz
? In `def total(prices: list[float]) -> float:`, what does `-> float` say?
+ the function gives back a float
- the function receives a float
- the prices are changed into floats
@ Write a hint
> The part after `->` is the type of the result.
? A function returns a price, or `None` if the car is unknown. Which hint is right?
+ `float | None`
- `float`
- `None`
@ A value that can be missing
> `|` means "or", so the reader knows that the value can be missing.
? `def double(x: int)`. What does Python do with `double("ha")`?
+ it runs the function without checking the hint
- it stops with a type error at the call
- it changes "ha" into a number
@ Hints are not checked at run time
> Hints are for people and for your editor. `mypy` finds this mistake.
### summary
A type hint is a note that says which types go in and which type comes out. It is for people and for your editor.
#### What to remember
- `def total(prices: list[float]) -> float:` takes a list of floats and gives back a float.
- `float | None` means: a float, or nothing.
- Python does not check the hints when the program runs. A tool like `mypy` does.

## Modules and imports
### level
important
### overview
A **module** is a Python file. `import` lets you use the code of another file. Python comes with many modules, and you can install thousands more.

Your project is two programs that share some code, so you will write your own module too.
### course
#### Three ways to import
**Example 1: three ways to use a module**
```python
import math
print(math.sqrt(16))

from random import randint
print(randint(1, 6))

import statistics as st
print(st.mean([1, 2, 6]))
```
```output
4.0
4
3
```
**Explanation:**
- `import math` brings the full module, so you write `math.sqrt(16)`. The square root of 16 is 4.
- `from random import randint` brings one function. `randint(1, 6)` is like a dice: your number can be different.
- `import statistics as st` gives a short name. The mean of 1, 2 and 6 is 9 / 3 = 3.
**New syntax**

- `import math`: you must write the name of the module before the function: `math.sqrt`.
- `from random import randint`: you take one function, and use it without the name of the module.
- `import statistics as st`: `as` gives a shorter name. This is the form of `import numpy as np`.
For AI you will always see these two: `import numpy as np` and `import pandas as pd`. Everybody uses the same short names.
#### Your own module
If you have a file `model.py` with a function `predict`, another file in the same folder can use it:
```text
project/
    model.py       def predict(km, t0, t1): ...
    train.py       from model import predict
    predict.py     from model import predict
```
#### The line you see in every program
When Python imports a file, it **runs** the whole file. Code under this `if` runs only when you start that file yourself, not when another file imports it.

**Example 2: run only when you start the file**
```python
def main():
    print("The program starts here")

if __name__ == "__main__":
    main()
```
```output
The program starts here
```
**Explanation:**
- We start this file ourselves, so `__name__` is `"__main__"` and `main()` runs.
- If another file imports it, the condition is False and nothing is printed.
**New syntax:** `__name__` is a variable that Python creates in each file. If you start the file yourself, its value is `"__main__"`. If another file imports it, its value is the name of the file, for example `"model"`. So the `if` asks: "was this file started directly?"
#### A trap
Never call your own file `random.py` or `numpy.py`. Python would import your file instead of the real module.
### solved
Compute the distance between two points using the `math` module. The points are (0, 0) and (3, 4).
```begin
import math

def distance(a, b):
    pass          # write your code here, in place of pass


# try it
print(distance((0, 0), (3, 4)))
```
### plan
1. **What is the formula?** Pythagoras: the square root of (difference in x)² + (difference in y)².
2. **What does Python already have?** `math.sqrt`. Search the module before you write something yourself.
3. **Check by hand:** 9 + 16 = 25, and the square root is 5.
### solution
```python
# the maths functions of Python
import math

# a and b are two points (x, y)
def distance(a, b):
    # the difference between the two x
    dx = b[0] - a[0]
    # the difference between the two y
    dy = b[1] - a[1]
    # Pythagoras: the root of the sum of the squares
    return math.sqrt(dx ** 2 + dy ** 2)

# try it
print(distance((0, 0), (3, 4)))
print(math.dist((0, 0), (3, 4)))   # the module can also do it alone
```
```output
5.0
5.0
```
### practice
Write a function `describe(values)` that uses the `statistics` module. It returns a dict with two keys: `"mean"` and `"median"`.

Then add a `main()` function that prints `describe([1, 2, 6])`, and call it under the `__name__` line.
```starter
# import what you need

def describe(values):
    pass
```
```tests
d = describe([1, 2, 6])
assert isinstance(d, dict), "describe must return a dict."
assert d.get("mean") == 3, f"The mean of [1, 2, 6] is 3. You have {d.get('mean')}."
assert d.get("median") == 2, f"The median of [1, 2, 6] is 2. You have {d.get('median')}."
assert "statistics" in code, "Import the statistics module."
assert "main" in globals() and callable(main), "Create a function called main."
assert "__name__" in code and "__main__" in code, 'Add the line: if __name__ == "__main__":'
assert "mean" in output, "main() must print the result."
```
### hints
- `statistics.mean(values)` and `statistics.median(values)` do the work.
- Build the dict directly after `return`: `{"mean": ..., "median": ...}`.
### quiz
? How do you use the function `predict` of your file `model.py`?
+ `from model import predict`
- `from model.py import predict`
- `import predict from model`
@ Your own module
> Write the name of the file without `.py`.
? When does the code under `if __name__ == "__main__":` run?
+ only when you start this file yourself
- only when another file imports it
- always, at every import
@ The line you see in every program
> An import runs the whole file, so this line protects your `main()`.
? Why is `random.py` a bad name for your own file?
+ Python imports your file instead of the real module
- names of files cannot be English words
- the file becomes slower to import
@ A trap
> Never give your file the name of a module that you use.
### summary
A module is a Python file. `import` lets one file use the code of another file, so you write each thing one time.
#### What to remember
- `from model import predict` takes one function from `model.py`.
- `if __name__ == "__main__":` protects the code that must run only when you start this file yourself.
- Never give your file the name of a module that you use, like `random.py`.

## venv and pip
### level
important
### overview
**pip** installs packages that other people wrote, like NumPy. A **venv** (virtual environment) is a private folder of packages for one project.

Without a venv, two projects that need different versions of NumPy would break each other. It is like `node_modules`: each project has its own.
### course
These are **terminal** commands, not Python code. Type them in your project folder.
#### 1. Create it, once per project
```text
cd ~/education/01-ft_linear_regression/project
python3 -m venv .venv
```
This creates a folder called `.venv`.
#### 2. Turn it on, each time you open a terminal
```text
source .venv/bin/activate
```
Your prompt now starts with `(.venv)`. To turn it off, type `deactivate`.
#### 3. Install packages
```text
pip install numpy pandas matplotlib
```
#### 4. Save the list
```text
pip freeze > requirements.txt
```
Someone else can then install the same versions with `pip install -r requirements.txt`.
#### What goes to git
Commit `requirements.txt`. Do **not** commit `.venv`: it is big, and everybody can create it again. Put `.venv/` in your `.gitignore`.
#### Which Python am I using?
This small program tells you. Inside a venv, the path contains `.venv`.

**Example: which Python is running?**
```python
import sys
print(sys.version)
print(sys.prefix != sys.base_prefix)
```
```output
3.13.2 (main, Oct 20 2025, 18:07:39) [Clang 21.0.0git (https:/github.com/llvm/llvm-project 2f05451198e2f222ec66cec489
False
```
**Explanation:**
- `sys.version` is the version of Python. Yours can be different.
- `sys.prefix` is the folder of this Python, and `sys.base_prefix` is the folder of the main Python. In a venv, they are different, so you get True.
- Here we see False, because this page does not use a venv.
**The signs in the commands**

- `python3 -m venv .venv`: `-m` means "run this module". The module is `venv`, and `.venv` is the name of the new folder.
- `pip freeze > requirements.txt`: `>` writes the result in a file, and not on the screen.
- `pip install -r requirements.txt`: `-r` means "read the names from this file".
### solved
You cloned a project from GitHub. It has a `requirements.txt` but no `.venv`. Which commands make it ready?
```begin
# Write the commands here, one on each line, after the #
# 
```
### plan
1. **What is missing?** The venv, because it is never in git.
2. **What must happen before installing?** The venv must exist and be active. If not, pip installs in the wrong place.
3. **Where is the list of packages?** In `requirements.txt`, so you do not type the names.
### solution
```text
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```
The order matters: create, activate, install.
### practice
Put the right command in each place, as a text. You start a **new** project and need NumPy.

Then do it for real in your terminal, in your project folder.
```starter
create = ""      # create a venv called .venv
activate = ""    # turn it on (macOS)
install = ""     # install numpy
save = ""        # save the list of packages in requirements.txt
```
```tests
def clean(s): return " ".join(s.split())
assert clean(create) in ("python3 -m venv .venv", "python -m venv .venv"), "create: use python3 -m venv, then the name of the folder."
assert clean(activate) in ("source .venv/bin/activate", ". .venv/bin/activate", "source ./.venv/bin/activate"), "activate: use source, then the path of the activate file."
assert clean(install) in ("pip install numpy", "pip3 install numpy", "python -m pip install numpy", "python3 -m pip install numpy"), "install: use pip install, then the name of the package."
assert clean(save).replace(" ", "") in ("pipfreeze>requirements.txt", "pip3freeze>requirements.txt", "python-mpipfreeze>requirements.txt", "python3-mpipfreeze>requirements.txt"), "save: use pip freeze and send it to a file with >"
```
### hints
- All four commands are in the course above. Try to write them from memory first.
### quiz
? You open a new terminal. What must you do before you use the packages of your project?
+ turn on the venv with `source .venv/bin/activate`
- create the venv again
- install all the packages again
@ 2. Turn it on, each time you open a terminal
> You create it once, but you turn it on in each new terminal.
? What is in `requirements.txt`?
+ the list of the packages with their versions
- the code of the packages
- the subject of the project
@ 4. Save the list
> `pip freeze` writes it, and `pip install -r` reads it.
? What do you commit to git?
+ `requirements.txt`, but not `.venv`
- `.venv`, but not `requirements.txt`
- both of them
@ What goes to git
> `.venv` is big, and everybody can create it again from the list.
### summary
`pip` installs packages. A venv keeps the packages of each project apart, so two projects do not break each other.
#### What to remember
- Create it one time: `python3 -m venv .venv`. Turn it on in each new terminal: `source .venv/bin/activate`.
- `pip freeze > requirements.txt` writes the list, and `pip install -r requirements.txt` reads it.
- Commit `requirements.txt`, and never `.venv`.

## Reading files and CSV
### level
important
### overview
A **CSV** file is a table saved as text. Each line is a row, and commas separate the columns. The first line usually has the names of the columns.

Your project starts with a CSV: the mileage and the price of some cars.
### course
On this page you have a small practice file called `cars.csv`, with invented numbers.
#### Read a file as text
**Example 1: read all the file in one text**
```python
with open("cars.csv") as f:
    text = f.read()
print(text)
```
```output
km,price
20000,9100
35000,8450
48000,8000
60000,7700
75000,6900
90000,6350
110000,5700
130000,4800
150000,4300
180000,3000
```
**Explanation:**
- `open("cars.csv")` opens the file, and `f.read()` gives all of it as one long text.
- The first line, `km,price`, has the names of the columns. Each next line is one car.
**New syntax:** `with open("cars.csv") as f:` opens the file and calls it `f` inside the block. It is a short form of `f = open(...)` at the start and `f.close()` at the end.
`with` closes the file for you when the block ends, even if there is an error. You do not need `close()`.
#### Go through the lines
Each line ends with an invisible "new line" character. `strip()` removes it, and `split(",")` cuts the line at each comma.

**Example 2: read a file line by line**
```python
with open("cars.csv") as f:
    header = next(f).strip()
    for line in f:
        km, price = line.strip().split(",")
        print(km, price, type(km))
```
```output
20000 9100 <class 'str'>
35000 8450 <class 'str'>
48000 8000 <class 'str'>
60000 7700 <class 'str'>
75000 6900 <class 'str'>
90000 6350 <class 'str'>
110000 5700 <class 'str'>
130000 4800 <class 'str'>
150000 4300 <class 'str'>
180000 3000 <class 'str'>
```
**Explanation:**
- `next(f)` takes the first line out, so the names of the columns are not in the loop.
- `strip()` removes the end of the line. `split(",")` cuts `20000,9100` in two parts.
- The type is `str`: what you read in a file is always a text. You must convert it.
**New syntax**

- `for line in f` gives the file line by line.
- `next(f)` takes only the next line. Here it is the first one, so the loop starts at the second.
- `line.strip().split(",")` is two steps, from the left to the right. For the line `"60000,7700\n"`:
```text
line                     "60000,7700\n"
line.strip()             "60000,7700"
      .split(",")        ["60000", "7700"]
```
Then `km, price = ...` takes the two values apart.
Look at the type: everything from a file is **text**. Convert it before any maths.
#### The csv module
`DictReader` uses the first line as keys, so you can ask for a column by its name.

**Example 3: read a CSV with the names of the columns**
```python
import csv

with open("cars.csv") as f:
    for row in csv.DictReader(f):
        print(float(row["km"]), float(row["price"]))
```
```output
20000.0 9100.0
35000.0 8450.0
48000.0 8000.0
60000.0 7700.0
75000.0 6900.0
90000.0 6350.0
110000.0 5700.0
130000.0 4800.0
150000.0 4300.0
180000.0 3000.0
```
**Explanation:**
- `row["km"]` takes the column by its name. You do not count positions.
- `float(...)` changes the text into a number, so we see 20000.0 and not 20000.
Here each `row` is a dict: `{"km": "60000", "price": "7700"}`. So `row["km"]` gives the text `"60000"`, and `float(...)` makes a number from it. Read it from the inside to the outside.
#### Write a file
`"w"` means write. **It erases the old content.** `"a"` adds at the end.

**Example 4: write in a file**
```python
with open("result.txt", "w") as f:
    f.write("theta0=0\n")
print(open("result.txt").read())
```
```output
theta0=0
```
**Explanation:**
- `"w"` opens the file to write. If it does not exist, Python creates it.
- `f.write(...)` puts the text in the file.
- The last line opens the file again and reads it, to check: we see `theta0=0`.
**New syntax:** `"\n"` is one character: "go to the next line", like in C. `print` adds it alone, but `write` does not.
### solved
Read `cars.csv` and find the most expensive car. Print its mileage and price.
```begin
import csv

with open("cars.csv") as f:
    rows = list(csv.DictReader(f))

# write your code here
```
### plan
1. **Read:** use `DictReader` to have names instead of positions.
2. **Convert:** `float()` first. If you compare texts, `"9100"` is bigger than `"10000"`, because text is compared letter by letter.
3. **Search:** remember the best row so far, like in `minmax`.
### solution
```python
# to read CSV files
import csv

# we do not have a best car yet
best_km = best_price = None
# open the file, Python closes it at the end
with open("cars.csv") as f:
    # each row is a dict with the names of the columns
    for row in csv.DictReader(f):
        # the file gives text, so change it into numbers
        km, price = float(row["km"]), float(row["price"])
        # is it the first car, or a more expensive one?
        if best_price is None or price > best_price:
            # then remember this car
            best_km, best_price = km, price

# print the best car
print(best_km, best_price)
```
```output
20000.0 9100.0
```
**New syntax:** `best_price is None` asks "is there no value yet?". For `None`, write `is`, not `==`. Python reads `or` from the left: if the first part is True, it does not look at the second part. So it never compares a number with `None`.
### practice
Write a function `read_data(path)` that reads a CSV with the columns `km` and `price`. It returns **two lists of floats**: the mileages and the prices.

This is a real function of your project, so keep it.
```starter
import csv

def read_data(path):
    pass


kms, prices = read_data("cars.csv")
print(kms)
print(prices)
```
```tests
k, p = read_data("cars.csv")
assert len(k) == 10 and len(p) == 10, f"There are 10 cars, but you have {len(k)} mileages and {len(p)} prices."
assert all(isinstance(v, float) for v in list(k) + list(p)), "Convert every value to float."
assert k[0] == 20000 and p[-1] == 3000, "The values are not in the right place."
with open("other.csv", "w") as f: f.write("km,price\n1,2\n")
assert tuple(map(list, read_data("other.csv"))) == ([1.0], [2.0]), "Your function must read the file given in path, not always cars.csv."
```
### hints
- Start with two empty lists before the loop, and `append` to each one.
- Use `path` inside `open()`, not the text `"cars.csv"`.
- `return kms, prices` gives back both lists.
### quiz
? You read the line `60000,7700` from a file and cut it at the comma. What type are the two values?
+ text
- int
- float
@ Go through the lines
> Everything from a file is text. Convert it before any maths.
? What does `with open(...)` do for you?
+ it closes the file, even after an error
- it converts the numbers
- it creates a copy of the file
@ Read a file as text
> You do not need `close()`.
? `result.txt` has 10 lines. You open it with `"w"` and write one line. What is in it now?
+ only the new line
- 11 lines
- the 10 old lines
@ Write a file
> `"w"` erases the old content. `"a"` adds at the end.
### summary
A CSV file is a table saved as text: one line for each row, and commas between the columns.
#### What to remember
- Everything that you read from a file is text. Convert it before any calculation.
- `with open(...)` closes the file for you, even after an error.
- `"r"` reads, `"w"` erases and writes, `"a"` adds at the end.

## Exceptions
### level
important
### overview
An **exception** is an error that happens while the program runs: a missing file, a text that is not a number, a division by zero. If nobody handles it, the program stops.

At 42, a program that crashes in the evaluation is a problem. Exceptions let you show a clear message instead.
### course
#### See one, then catch it
**Example 1: an error that stops the program**
```python
print(float("hello"))
```
```output
ValueError: could not convert string to float: 'hello'
```
**Explanation:**
- `float` can read `"60000"`, but `"hello"` is not a number.
- So Python raises a `ValueError`, and the program stops at this line.
Read the last line of an error first: it gives the type (`ValueError`) and the reason. Now catch it:

**Example 2: catch the error**
```python
text = "hello"
try:
    number = float(text)
    print("The number is", number)
except ValueError:
    print("This is not a number:", text)
print("The program continues")
```
```output
This is not a number: hello
The program continues
```
**Explanation:**
- `float(text)` fails, so Python leaves the `try` block. The line `print("The number is", ...)` never runs.
- It goes to `except ValueError` and prints the message.
- The program does not stop: the last line runs too.
**New syntax:** `try` and `except` are like `try` and `catch` in C++ or TypeScript. After `except`, you write the type of the error that you want to catch.
When a line inside `try` fails, Python jumps directly to `except`. The rest of the `try` block is skipped.
#### Errors you will meet
| Error | When |
|---|---|
| `ValueError` | the type is right but the value is not: `float("hi")` |
| `TypeError` | the wrong type: `"5" + 1` |
| `FileNotFoundError` | the file does not exist |
| `KeyError` | the key is not in the dict |
| `ZeroDivisionError` | a division by zero |
#### Catch only what you expect
Never write `except:` alone. It also hides your own mistakes, and then you cannot find them.

**Example 3: a message for each type of error**
```python
def read(path):
    try:
        with open(path) as f:
            return f.read()
    except FileNotFoundError:
        print(f"I cannot find {path}")
    except PermissionError:
        print(f"I am not allowed to read {path}")
    return None

print(read("nothing.csv"))
```
```output
I cannot find nothing.csv
None
```
**Explanation:**
- The file `nothing.csv` does not exist, so Python raises `FileNotFoundError`, and we see the first message.
- The second `except` is for a file that exists, but that you may not read.
- After the message, the function goes to `return None`. This is the `None` that we print.
#### Raise your own
Use `raise` when your function receives something it cannot work with.

**Example 4: raise your own error**
```python
def set_mileage(km):
    if km < 0:
        raise ValueError("mileage cannot be negative")
    return km

try:
    set_mileage(-5)
except ValueError as e:
    print("Problem:", e)
```
```output
Problem: mileage cannot be negative
```
**Explanation:**
- -5 is less than 0, so `raise` stops the function. `return km` never runs.
- The error goes to the code that called the function. There, `except` catches it in `e`.
- `print("Problem:", e)` shows the text that we wrote in the error.
**New syntax:** `raise` is like `throw`. In `except ValueError as e`, the name `e` is the error itself. When you print it, you see its message.
### solved
Write `safe_divide(a, b)`. It returns `None` when `b` is 0 instead of crashing.
```begin
def safe_divide(a, b):
    pass          # write your code here, in place of pass


# try it
print(safe_divide(10, 4))
print(safe_divide(10, 0))
```
### plan
1. **What can fail?** Only the division, and only when `b` is 0.
2. **Which error is it?** Run `1 / 0` once and read the name: `ZeroDivisionError`.
3. **What should the user of the function receive?** `None`, which means "no answer".
4. **Keep the try small,** so that it only covers the line that can fail.
### solution
```python
# a function that receives two numbers
def safe_divide(a, b):
    # try this, it can fail
    try:
        # the normal case
        return a / b
    # Python comes here if b is 0
    except ZeroDivisionError:
        # give None back, the program does not crash
        return None

# a normal division
print(safe_divide(10, 4))
# a division by 0
print(safe_divide(10, 0))
```
```output
2.5
None
```
### practice
Write `read_mileage(text)`. It turns a text into a float.

- If the text is not a number, return `None`.
- If the number is negative, raise a `ValueError`. This one must **not** become `None`.
```starter
def read_mileage(text):
    pass


print(read_mileage("60000"))
print(read_mileage("abc"))
```
```tests
assert read_mileage("60000") == 60000.0, 'read_mileage("60000") should be 60000.0.'
assert read_mileage("abc") is None, "A text that is not a number must give None."
assert read_mileage("") is None, "An empty text must give None."
try:
    r = read_mileage("-5")
except ValueError:
    pass
else:
    raise AssertionError(f"A negative mileage must raise a ValueError, but you returned {r}. Is your raise inside the try?")
```
### hints
- Two things can happen: the conversion fails, or the number is negative. Handle them separately.
- If you `raise ValueError` inside the `try`, your own `except` catches it. Test for the negative number **after** the try block.
### quiz
? The second line of a `try` block fails. What happens to the third line?
+ it is skipped, and Python jumps to `except`
- it runs before `except`
- it runs after `except`
@ See one, then catch it
> The rest of the `try` block never runs.
? Which error does `float("hi")` give?
+ `ValueError`
- `TypeError`
- `KeyError`
@ Errors you will meet
> The type is right, a text, but its value is not a number.
? Why should you not write `except:` alone?
+ it also hides your own mistakes
- it is slower
- it works only with files
@ Catch only what you expect
> Catch only the error that you expect.
? Your function receives a mileage of -5. What is `raise` for here?
+ it stops with a clear error for the caller
- it changes -5 into 5
- it prints a warning and continues
@ Raise your own
> Raise an error when your function cannot work with a value.
### summary
An exception is an error while the program runs. If you catch it, you can show a clear message and the program does not crash.
#### What to remember
- When a line in `try` fails, Python jumps to `except` and skips the rest of the `try`.
- Catch only the error that you expect, like `except ValueError:`. An `except:` alone hides your own mistakes.
- `raise` makes an error yourself, when your function cannot work with a value.

## Classes and objects
### level
important
### overview
A **class** is a plan for making objects. An **object** keeps data together with the functions that use this data.

You will use classes every day in AI: a model is an object. It remembers its parameters, and it has methods like `fit` and `predict`.
### course
#### A class and two objects
**Example 1: two cars from one class**
```python
class Car:
    def __init__(self, km, price):
        self.km = km
        self.price = price

    def is_cheap(self):
        return self.price < 7000

a = Car(60000, 7700)
b = Car(150000, 4300)
print(a.km, a.is_cheap())
print(b.km, b.is_cheap())
```
```output
60000 False
150000 True
```
**Explanation:**
- `Car(60000, 7700)` creates an object. `__init__` keeps the two values in `self`.
- `a` and `b` have the same class, but each one has its own values.
- The price of `a` is 7700, not less than 7000, so False. The price of `b` is 4300, so True.
- `__init__` prepares the new object. It is like a constructor in C++ or TypeScript.
- `self` is the object itself, like `this`. You write it first in every method, but you never pass it yourself: `a.is_cheap()`.
- `self.km` belongs to the object. Each object has its own.
#### An object can change
**Example 2: an object that remembers**
```python
class Counter:
    def __init__(self):
        self.value = 0

    def add(self, n=1):
        self.value += n

c = Counter()
c.add()
c.add(5)
print(c.value)
```
```output
6
```
**Explanation:**
- `value` starts at 0.
- `c.add()` uses the default value and adds 1. `c.add(5)` adds 5. So 0 + 1 + 5 = 6.
- The object keeps the value between the two calls.
This is how a model learns: the training method changes the parameters kept in `self`.
#### Show an object nicely
**Example 3: choose what print shows**
```python
class Car:
    def __init__(self, km):
        self.km = km

    def __repr__(self):
        return f"Car(km={self.km})"

print(Car(60000))
```
```output
Car(km=60000)
```
**Explanation:**
- `print` asks the object for its text, and `__repr__` gives it.
- `{self.km}` is replaced by 60000, so we see `Car(km=60000)`.
**New syntax:** `__repr__` returns the text that Python shows when you print the object. Without it, you see something like `<Car object at 0x104f2>`, which tells you nothing.

Names with two `_` before and after are **special methods**. You write them, but Python calls them: `__init__` when you create the object, `__repr__` when you print it.
### solved
Create a class `Average`. You give it numbers one by one with `add`, and `value()` gives the average of everything so far.
```begin
class Average:
    pass          # write your code here, in place of pass


# try it
a = Average()
a.add(10)
a.add(20)
print(a.value())
```
### plan
1. **What must the object remember?** It does not need all the numbers. The total and the count are enough.
2. **When does it change?** Each `add` changes both.
3. **The difficult case:** `value()` before any number. Dividing by 0 would crash, so return 0.
### solution
```python
# the plan of the object
class Average:
    # Python runs this when you create the object
    def __init__(self):
        # the sum so far
        self.total = 0
        # how many numbers so far
        self.count = 0

    # a method to add one number
    def add(self, x):
        # add it to the sum
        self.total += x
        # one number more
        self.count += 1

    # a method that gives the average
    def value(self):
        # is there no number yet?
        if self.count == 0:
            # then return 0, because a division by 0 crashes
            return 0
        # the sum divided by how many
        return self.total / self.count

# create one object
avg = Average()
# no number yet: 0
print(avg.value())
# three numbers
for x in [10, 20, 60]:
    # give each one to the object
    avg.add(x)
# the average of the three
print(avg.value())
```
```output
0
30.0
```
### practice
Create a class `LinearModel`:

- a new model has `theta0` and `theta1` equal to 0
- `predict(x)` returns `theta0 + theta1 * x`
- `set(theta0, theta1)` changes the two parameters
```starter
class LinearModel:
    pass


# When your class is ready, try it:
# model = LinearModel()
# print(model.predict(10))
```
```tests
m = LinearModel()
assert hasattr(m, "theta0") and hasattr(m, "theta1"), "A new model needs self.theta0 and self.theta1."
assert m.predict(10) == 0, "A new model must predict 0."
m.set(5, 2)
assert m.predict(10) == 25, f"After set(5, 2), predict(10) should be 25, but it is {m.predict(10)}."
other = LinearModel()
assert other.predict(10) == 0, "Two models must not share their parameters. Use self."
```
### hints
- Write `__init__(self)` and put the two zeros there.
- Every method starts with `self`, and you read the parameters with `self.theta0`.
### quiz
? What is `self` inside a method?
+ the object itself
- the class of the object
- the first argument that you write in the call
@ A class and two objects
> It is like `this`. Python gives it to the method for you.
? You create two cars, `a` and `b`, and you change `a.km`. What happens to `b.km`?
+ nothing, each object has its own
- it changes too
- it is deleted
@ A class and two objects
> `self.km` belongs to one object.
? Where does a model keep what it has learned?
+ in the values of `self`
- in the name of the class
- in local variables of `fit`
@ An object can change
> The training changes the parameters in `self`, so `predict` can use them later.
### summary
A class is a plan, and an object is a thing made from this plan. The object keeps its data together with the functions that use it.
#### What to remember
- `self` is the object itself, like `this` in other languages.
- `__init__` runs when you create the object, and puts the first values in `self`.
- Each object has its own data: if you change one, the others stay the same.
- A model is an object: `fit` changes its parameters, and `predict` uses them.
