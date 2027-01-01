// Made by build.py from step1/*.md. Edit those files, not this one.
Object.assign(LESSONS, {
"ft_linear_regression::Python::Variables and types": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>variable</strong> is a name that points to a value in memory. A <strong>type</strong> says what kind of value it is: a whole number, a decimal number, a text, or yes/no.</p><p>You need this first because every AI program is numbers with names: a price, a mileage, an error, a learning rate.</p>"
}
],
"course": [
{
"h": "<h3>Create a variable</h3><p>Write a name, then <code>=</code>, then the value. Unlike C, you do not write the type. Python finds it from the value.</p>"
},
{
"c": "mileage = 60000        # int: a whole number\nprice = 7700.5         # float: a decimal number\nname = \"Clio\"          # str: a text, always inside quotes\nsold = False           # bool: True or False\n\nprint(mileage, price, name, sold)\nprint(type(price))"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code># text</code> is a comment. Python does not read it. It is like <code>//</code> in C.</li><li><code>print(a, b)</code> shows several values, with a space between them. You do not need <code>%d</code> or <code>\\n</code>.</li></ul><p><code>=</code> does not mean \"equal\". It means \"make this name point to this value\". To ask if two values are equal, write <code>==</code>.</p><h3>Do maths</h3><div class=\"scroll\"><table><tr><th>Sign</th><th>Meaning</th><th>Example</th><th>Result</th></tr><tr><td><code>+ - *</code></td><td>add, subtract, multiply</td><td><code>3 * 4</code></td><td><code>12</code></td></tr><tr><td><code>/</code></td><td>divide, always gives a float</td><td><code>7 / 2</code></td><td><code>3.5</code></td></tr><tr><td><code>//</code></td><td>divide and drop the decimals</td><td><code>7 // 2</code></td><td><code>3</code></td></tr><tr><td><code>%</code></td><td>what is left after dividing</td><td><code>7 % 2</code></td><td><code>1</code></td></tr><tr><td><code>**</code></td><td>power</td><td><code>5 ** 2</code></td><td><code>25</code></td></tr></table></div><h3>Change a type</h3><p>Text and numbers do not mix. <code>&quot;5&quot; + 1</code> stops with an error. Convert first with <code>int()</code>, <code>float()</code> or <code>str()</code>. You will do this all the time, because files and keyboards always give you text.</p>"
},
{
"c": "text = \"60000\"\nnumber = float(text)\nprint(number + 1)\n\n# An f-string puts values inside a text\nprint(f\"The car has {number} km\")\nprint(f\"Rounded: {7700.456:.2f}\")   # .2f means 2 decimals"
},
{
"h": "<p><strong>New syntax: the f-string.</strong> Put the letter <code>f</code> before the quotes. Then Python replaces each <code>{...}</code> by its value. Without the <code>f</code>, you see the braces in the result.</p><ul><li><code>{number}</code> shows the value of <code>number</code>. You can also calculate inside: <code>{price * 2}</code>.</li><li><code>{price:.2f}</code> has two parts. Before the <code>:</code> is the value, after it is the form: 2 decimals. It is like <code>%.2f</code> in C.</li></ul>"
}
],
"begin": "price = 8000\ndrop = 15\n\n# write your code here\n",
"solved": [
{
"h": "<p>A car costs 8000. Its price drops by 15%. Print the new price like this: <code>New price: 6800.00</code></p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What do I have?</strong> A price (8000) and a percentage (15).</li><li><strong>What do I want?</strong> The price after the drop.</li><li><strong>How?</strong> Find how much is lost: price × 15 / 100. Then subtract it.</li><li><strong>Check by hand:</strong> 15% of 8000 is 1200, and 8000 − 1200 = 6800.</li></ol>"
}
],
"solution": [
{
"c": "# the price before the drop\nprice = 8000\n# the drop in percent\ndrop = 15\n\n# how many euros 15% of the price is\nlost = price * drop / 100\n# take the lost part away from the price\nnew_price = price - lost\n\n# print it, .2f means 2 numbers after the dot\nprint(f\"New price: {new_price:.2f}\")"
},
{
"h": "<p>Giving <code>lost</code> its own name makes the code easy to read. You could do it in one line, but small steps are easier to check.</p>"
}
],
"starter": "distance = \"150\"\nhours = 2.5\n\n# write your code here\n",
"tests": "assert \"speed\" in globals(), \"Create a variable called speed.\"\nassert isinstance(speed, (int, float)), \"speed must be a number, not a text.\"\nassert abs(speed - 60) < 1e-9, f\"speed should be 60, but it is {speed}.\"\nassert \"Speed: 60.0 km/h\" in output, \"Print exactly: Speed: 60.0 km/h\"\n",
"practice": [
{
"h": "<p>A trip is 150 km and takes 2.5 hours. The distance arrives as <strong>text</strong>. Create a variable <code>speed</code> with the average speed in km per hour, as a number. Then print it with 1 decimal, like this: <code>Speed: 60.0 km/h</code></p>"
}
],
"hints": [
"<code>distance</code> is a text. Turn it into a number with <code>float(distance)</code>.",
"Speed is the distance divided by the time.",
"For 1 decimal, use an f-string with <code>:.1f</code>."
],
"quiz": [
{
"q": "What does <code>price = 8000</code> do?",
"right": "it makes the name <code>price</code> point to 8000",
"wrong": [
"it asks if <code>price</code> is equal to 8000",
"it creates a type with the name <code>price</code>"
],
"see": 0,
"why": "One <code>=</code> gives a value to a name. To ask if two values are equal, write <code>==</code>."
},
{
"q": "What is the result of <code>7 // 2</code>?",
"right": "<code>3</code>",
"wrong": [
"<code>3.5</code>",
"<code>1</code>"
],
"see": 1,
"why": "<code>//</code> divides and drops the decimals. <code>7 / 2</code> is 3.5, and <code>7 % 2</code> is 1."
},
{
"q": "What does <code>&quot;5&quot; + 1</code> do?",
"right": "it stops with an error",
"wrong": [
"it gives <code>6</code>",
"it gives <code>&quot;51&quot;</code>"
],
"see": 2,
"why": "Text and numbers do not mix. Convert first: <code>int(&quot;5&quot;) + 1</code>."
}
],
"summary": [
{
"h": "<p>A variable is a name for a value. The type says what kind of value it is, and what you can do with it.</p><h3>What to remember</h3><ul><li>One <code>=</code> gives a value. Two <code>==</code> ask if two values are equal.</li><li><code>/</code> gives a decimal number, <code>//</code> drops the decimals, and <code>%</code> gives the rest.</li><li>Text and numbers do not mix. Convert first: <code>int(&quot;5&quot;)</code>, <code>float(&quot;2.5&quot;)</code>, <code>str(5)</code>.</li></ul>"
}
]
},
"ft_linear_regression::Python::Lists, tuples, dicts, sets": {
"level": 3,
"overview": [
{
"h": "<p>These four types hold <strong>many values in one variable</strong>. Choose by asking what you need:</p><ul><li><strong>list</strong> <code>[1, 2, 3]</code>: ordered, and you can change it. The most used.</li><li><strong>tuple</strong> <code>(1, 2)</code>: ordered, but it cannot change. Good for a fixed pair, like (mileage, price).</li><li><strong>dict</strong> <code>{&quot;km&quot;: 60000}</code>: finds a value from a key, like a dictionary finds a meaning from a word.</li><li><strong>set</strong> <code>{1, 2}</code>: no order and no duplicates.</li></ul>"
}
],
"course": [
{
"h": "<h3>List</h3><p>Positions start at 0. Negative positions count from the end.</p>"
},
{
"c": "prices = [9100, 8450, 7700]\nprint(prices[0], prices[-1])   # first and last\n\nprices.append(6900)            # add at the end\nprices[0] = 9000               # change a value\nprint(prices, len(prices))\nprint(prices[1:3])             # a slice: from 1, stop before 3"
},
{
"h": "<p><strong>New syntax: the slice.</strong> <code>prices[start:stop]</code> takes a part of the list. The value at <code>stop</code> is <strong>not</strong> in the result.</p><div class=\"scroll\"><table><tr><th>You write</th><th>You get</th></tr><tr><td><code>prices[1:3]</code></td><td>positions 1 and 2</td></tr><tr><td><code>prices[:2]</code></td><td>the first two</td></tr><tr><td><code>prices[2:]</code></td><td>from position 2 to the end</td></tr><tr><td><code>prices[-2:]</code></td><td>the last two</td></tr></table></div><p><code>prices.append(6900)</code> is a <strong>method</strong>: a function that belongs to the list. The point says \"do this on <code>prices</code>\", like in C++ or TypeScript.</p><h3>Tuple</h3>"
},
{
"c": "car = (60000, 7700)\nkm, price = car        # take the two values out at once\nprint(km, price)"
},
{
"h": "<p><strong>New syntax:</strong> <code>km, price = car</code> takes the tuple apart. The first value goes in <code>km</code>, the second in <code>price</code>. It is a short way to write <code>km = car[0]</code> and <code>price = car[1]</code>. You need as many names as values.</p><h3>Dict</h3>"
},
{
"c": "car = {\"km\": 60000, \"price\": 7700}\nprint(car[\"price\"])\ncar[\"color\"] = \"red\"           # add a new key\nprint(car)\nprint(car.get(\"year\", \"unknown\"))   # no error if the key is missing"
},
{
"h": "<h3>Set</h3>"
},
{
"c": "colors = {\"red\", \"blue\", \"red\"}\nprint(len(colors))             # 2, because red is kept once\nprint(\"blue\" in colors)"
},
{
"h": "<p><strong>New syntax:</strong> <code>value in group</code> is a question, and the answer is True or False. It works with lists, sets and texts. With a dict, it looks in the keys.</p><h3>A common trap</h3><p><code>b = a</code> does not copy a list. Both names point to the same list, like two pointers to the same memory in C. Use <code>a.copy()</code> when you want a real copy.</p>"
}
],
"begin": "words = [\"red\", \"blue\", \"red\"]\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have a list of words. Count how many times each word appears.</p><p><code>[&quot;red&quot;, &quot;blue&quot;, &quot;red&quot;]</code> must give <code>{&quot;red&quot;: 2, &quot;blue&quot;: 1}</code>.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What do I want?</strong> For each word, a number. \"From a word, find a number\" is exactly a dict.</li><li><strong>How?</strong> Start with an empty dict. Look at the words one by one and add 1 to the count of that word.</li><li><strong>The difficult case:</strong> the first time I see a word, it has no count yet. <code>get(word, 0)</code> gives 0 then.</li></ol>"
}
],
"solution": [
{
"c": "# the list to count\nwords = [\"red\", \"blue\", \"red\"]\n# an empty dict: it will keep word → number\ncounts = {}\n\n# take the words one by one\nfor word in words:\n    # take the old number (0 if the word is new) and add 1\n    counts[word] = counts.get(word, 0) + 1\n\n# print the result\nprint(counts)"
},
{
"h": "<p>Read <code>counts[word] = counts.get(word, 0) + 1</code> from the right to the left: take the old count (or 0 if there is no count yet), add 1, and save the result under the same word. You will meet <code>for</code> in the next lesson. Here it simply takes the words one after another.</p>"
}
],
"starter": "cars = [(\"Clio\", 7700), (\"Golf\", 9100), (\"Polo\", 7700)]\n\n# write your code here\n",
"tests": "assert \"last_price\" in globals(), \"Create last_price.\"\nassert last_price == 7700 and isinstance(last_price, int), f\"last_price should be 7700, but it is {last_price}.\"\nassert \"price_of\" in globals() and isinstance(price_of, dict), \"price_of must be a dict.\"\nassert price_of == {\"Clio\": 7700, \"Golf\": 9100, \"Polo\": 7700}, f\"price_of is not right yet: {price_of}\"\nassert \"unique_count\" in globals(), \"Create unique_count.\"\nassert unique_count == 2, f\"unique_count should be 2, but it is {unique_count}.\"\n",
"practice": [
{
"h": "<p>You have a list of cars. Each car is a tuple (name, price).</p><p>Create these three variables:</p><ul><li><code>last_price</code>: the price of the last car in the list</li><li><code>price_of</code>: a dict that gives the price from the name, for all three cars</li><li><code>unique_count</code>: how many <strong>different</strong> prices there are</li></ul>"
}
],
"hints": [
"<code>cars[-1]</code> is the last tuple. The price is at position 1 inside it.",
"You can write the dict by hand first. A shorter way is <code>dict(cars)</code>, because it is a list of pairs.",
"Put the prices in a set, then use <code>len()</code>."
],
"quiz": [
{
"q": "<code>prices = [9100, 8450, 7700]</code>. What is <code>prices[-1]</code>?",
"right": "<code>7700</code>",
"wrong": [
"<code>9100</code>",
"an error"
],
"see": 0,
"why": "Negative positions count from the end, so -1 is the last value."
},
{
"q": "<code>car</code> is a dict without the key <code>&quot;year&quot;</code>. What does <code>car.get(&quot;year&quot;, &quot;unknown&quot;)</code> give?",
"right": "<code>&quot;unknown&quot;</code>",
"wrong": [
"an error",
"<code>&quot;year&quot;</code>"
],
"see": 2,
"why": "<code>get</code> gives your second value when the key is missing. <code>car[&quot;year&quot;]</code> would stop with an error."
},
{
"q": "What is <code>len({&quot;red&quot;, &quot;blue&quot;, &quot;red&quot;})</code>?",
"right": "<code>2</code>",
"wrong": [
"<code>3</code>",
"<code>1</code>"
],
"see": 3,
"why": "A set keeps each value one time only."
},
{
"q": "<code>b = a</code>, and <code>a</code> is a list. Then you write <code>b.append(5)</code>. What happens to <code>a</code>?",
"right": "<code>a</code> has the 5 too",
"wrong": [
"<code>a</code> does not change",
"<code>a</code> becomes empty"
],
"see": 4,
"why": "Both names point to the same list. Use <code>a.copy()</code> for a real copy."
}
],
"summary": [
{
"h": "<p>These four types keep many values in one variable. Choose by what you need: an order, a fixed group, a search by key, or no duplicates.</p><h3>What to remember</h3><ul><li><strong>list</strong> <code>[1, 2]</code>: has an order, and can change. <strong>tuple</strong> <code>(1, 2)</code>: has an order, and cannot change.</li><li><strong>dict</strong> <code>{&quot;km&quot;: 60000}</code>: finds a value from a key. <code>get</code> gives a second choice when the key is missing.</li><li><strong>set</strong> <code>{1, 2}</code>: keeps each value one time only.</li><li><code>b = a</code> does not copy a list: the two names show the same list. Use <code>a.copy()</code>.</li></ul>"
}
]
},
"ft_linear_regression::Python::Loops and comprehensions": {
"level": 3,
"overview": [
{
"h": "<p>A <strong>loop</strong> repeats the same work for many values. Training a model is a loop: look at the data, improve a little, repeat a thousand times.</p><p>A <strong>comprehension</strong> is a short way to build a list with a loop.</p>"
}
],
"course": [
{
"h": "<h3>for: once per value</h3><p>There are no braces in Python. The <strong>indentation</strong> (4 spaces) says what is inside the loop.</p>"
},
{
"c": "prices = [9100, 7700, 6900]\n\nfor price in prices:\n    print(\"Price:\", price)\nprint(\"Finished\")      # not indented, so it runs once"
},
{
"h": "<h3>range, enumerate and zip</h3>"
},
{
"c": "for i in range(3):              # 0, 1, 2\n    print(i)\n\nnames = [\"Clio\", \"Golf\"]\nprices = [7700, 9100]\nfor i, name in enumerate(names):    # the position and the value\n    print(i, name)\nfor name, price in zip(names, prices):   # two lists together\n    print(name, price)"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>for price in prices</code> gives you the <strong>value</strong>, not the position. In C you write <code>prices[i]</code>; here it is already done.</li><li><code>range(3)</code> gives 0, 1, 2. <code>range(1, 4)</code> gives 1, 2, 3. The last number is never in it.</li><li><code>enumerate(names)</code> gives pairs: <code>(0, &quot;Clio&quot;)</code>, then <code>(1, &quot;Golf&quot;)</code>. This is why there are two names after <code>for</code>: <code>i</code> takes the position and <code>name</code> takes the value.</li><li><code>zip(names, prices)</code> puts two lists side by side and gives one pair at a time: <code>(&quot;Clio&quot;, 7700)</code>, then <code>(&quot;Golf&quot;, 9100)</code>.</li></ul><h3>while: until something changes</h3>"
},
{
"c": "error = 100\nsteps = 0\nwhile error > 10:\n    error = error / 2\n    steps += 1\nprint(steps, error)"
},
{
"h": "<p><strong>New syntax:</strong> <code>steps += 1</code> means <code>steps = steps + 1</code>. There is also <code>-=</code>, <code>*=</code> and <code>/=</code>. Python does not have <code>steps++</code>. If the condition never becomes false, the loop never ends. On this page, the program is stopped after 20 seconds.</p><h3>if, elif, else</h3>"
},
{
"c": "price = 7000\nif price > 8000:\n    print(\"expensive\")\nelif price > 5000:\n    print(\"normal\")\nelse:\n    print(\"cheap\")"
},
{
"h": "<p><strong>New syntax:</strong> <code>elif</code> is a short form of <code>else if</code>. You do not need parentheses around the condition. You will also see <code>if not prices:</code>, which means \"if the list is empty\". In Python, an empty list, an empty text, <code>0</code> and <code>None</code> all count as False in an <code>if</code>.</p><h3>Comprehension</h3><p>Read it like a sentence: \"give me <code>p * 2</code> for each <code>p</code> in prices, if <code>p</code> is more than 7000\".</p>"
},
{
"c": "prices = [9100, 7700, 6900]\ndoubled = [p * 2 for p in prices]\nhigh = [p for p in prices if p > 7000]\nprint(doubled, high)"
},
{
"h": "<p><strong>New syntax: the comprehension.</strong> It has three parts, and the last one is optional:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>[ p         for p in prices     if p &gt; 7000 ]\n  what to   the loop            which ones\n  keep                          to take</pre></div></div>"
},
{
"h": "<p>It is the same as this loop:</p>"
},
{
"c": "prices = [9100, 7700, 6900]\n\nhigh = []\nfor p in prices:\n    if p > 7000:\n        high.append(p)\nprint(high)"
},
{
"h": "<p>You can also take pairs apart in it: <code>[price for km, price in cars]</code> gives only the prices from a list of <code>(km, price)</code>.</p>"
}
],
"begin": "prices = [9000, 7000, 8000]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Find the average of a list of prices without using <code>sum()</code>.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What is an average?</strong> The total divided by how many values there are.</li><li><strong>What do I need to remember during the loop?</strong> The total so far. This is called an <strong>accumulator</strong>.</li><li><strong>Steps:</strong> start the total at 0, add each price, then divide after the loop.</li><li><strong>Where does the division go?</strong> Outside the loop, so it runs once.</li></ol>"
}
],
"solution": [
{
"c": "# the list of prices\nprices = [9000, 7000, 8000]\n\n# the sum starts at 0\ntotal = 0\n# take the prices one by one\nfor price in prices:\n    total += price        # the same as total = total + price\n\n# the sum divided by how many prices there are\naverage = total / len(prices)\n# print the result\nprint(average)"
},
{
"h": "<p>You will use this same pattern in gradient descent: start at 0, add something for each car, divide at the end.</p>"
}
],
"starter": "real = [9100, 7700, 6900, 4800]\nguess = [9000, 7950, 6900, 5000]\n\n# write your code here\n",
"tests": "assert \"errors\" in globals(), \"Create errors.\"\nassert list(errors) == [-100, 250, 0, 200], f\"errors should be [-100, 250, 0, 200], but it is {errors}.\"\nassert \"total_square\" in globals(), \"Create total_square.\"\nassert total_square == 112500, f\"total_square should be 112500, but it is {total_square}.\"\nassert \"big\" in globals(), \"Create big.\"\nassert list(big) == [250, 200], f\"big should be [250, 200], but it is {big}. Remember that -100 is not smaller than -100.\"\n",
"practice": [
{
"h": "<p>The model guessed some prices. Compare them with the real prices.</p><ul><li><code>errors</code>: a list with <code>guess - real</code> for each car</li><li><code>total_square</code>: the sum of each error multiplied by itself</li><li><code>big</code>: a list of only the errors bigger than 100 or smaller than −100</li></ul>"
}
],
"hints": [
"<code>zip(guess, real)</code> gives you both numbers together.",
"For <code>total_square</code>, use an accumulator that starts at 0, and add <code>e * e</code>.",
"<code>abs(e)</code> removes the minus sign, so one test covers both sides."
],
"quiz": [
{
"q": "How does Python know which lines are inside a loop?",
"right": "from the spaces at the start of the line",
"wrong": [
"from the braces <code>{ }</code>",
"from an empty line after the loop"
],
"see": 0,
"why": "The indentation, 4 spaces, says what is inside."
},
{
"q": "Which numbers does <code>range(3)</code> give?",
"right": "0, 1, 2",
"wrong": [
"1, 2, 3",
"0, 1, 2, 3"
],
"see": 1,
"why": "It starts at 0 and stops before 3."
},
{
"q": "When does a <code>while</code> loop never end?",
"right": "when its condition never becomes false",
"wrong": [
"when the list is empty",
"when there is no <code>else</code>"
],
"see": 2,
"why": "Something inside the loop must change the condition."
},
{
"q": "What is <code>[p * 2 for p in [1, 5, 8] if p &gt; 4]</code>?",
"right": "<code>[10, 16]</code>",
"wrong": [
"<code>[2, 10, 16]</code>",
"<code>[5, 8]</code>"
],
"see": 4,
"why": "First keep the values over 4, then double them."
}
],
"summary": [
{
"h": "<p>A loop does the same work for many values. A comprehension is a short loop that builds a list.</p><h3>What to remember</h3><ul><li>The spaces at the start of the line say what is inside the loop.</li><li><code>range(3)</code> gives 0, 1, 2. It stops before 3.</li><li><code>[p * 2 for p in prices if p &gt; 4]</code> means: take each p, keep it if it is over 4, and double it.</li><li>A <code>while</code> loop needs something inside that makes its condition false one day.</li></ul>"
}
]
},
"ft_linear_regression::Python::Functions and arguments": {
"level": 3,
"overview": [
{
"h": "<p>A <strong>function</strong> is a piece of code with a name. You give it values (the <strong>arguments</strong>) and it gives back a result (the <strong>return value</strong>).</p><p>Functions let you write something once, test it alone, and use it everywhere. Your project will have functions like <code>predict</code>, <code>train</code> and <code>read_data</code>.</p>"
}
],
"course": [
{
"h": "<h3>Define and call</h3>"
},
{
"c": "def predict(mileage, slope, intercept):\n    result = intercept + slope * mileage\n    return result\n\nprint(predict(60000, -0.04, 10000))"
},
{
"h": "<p>Defining a function does not run it. It runs when you <strong>call</strong> it with parentheses.</p><h3>return is not print</h3><p><code>print</code> shows a value to a person. <code>return</code> gives the value back to the program so it can continue to work with it. A function without <code>return</code> gives back <code>None</code>.</p>"
},
{
"c": "def show(x):\n    print(x * 2)\n\ndef double(x):\n    return x * 2\n\na = show(5)\nb = double(5)\nprint(\"a is\", a, \"and b is\", b)"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>def name(arguments):</code> starts a function. The body is indented. There are no braces, and you do not write the types.</li><li><code>None</code> means \"no value\". It is like <code>null</code> in TypeScript or <code>NULL</code> in C.</li><li><code>pass</code> means \"do nothing\". You will see it in the exercises: it only fills the place, because a body cannot be empty.</li></ul><h3>Default values and names</h3>"
},
{
"c": "def train(data, rate=0.1, epochs=1000):\n    print(f\"{len(data)} rows, rate {rate}, {epochs} epochs\")\n\ntrain([1, 2, 3])                 # uses the defaults\ntrain([1, 2, 3], epochs=50)      # change only one, by name"
},
{
"h": "<p><strong>New syntax:</strong> in the <code>def</code> line, <code>rate=0.1</code> is a <strong>default value</strong>: it is used when you do not give this argument. In the call, <code>epochs=50</code> gives the value <strong>by name</strong>, so you can skip <code>rate</code>. The AI libraries do this everywhere, because their functions have many arguments.</p><h3>Local variables</h3><p>A variable created inside a function lives only inside it. When the function ends, the variable is gone, like a local variable in C.</p>"
}
],
"begin": "def minmax(values):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(minmax([7700, 9100, 4800]))\nprint(minmax([5]))\nprint(minmax([-3, -8]))\n",
"solved": [
{
"h": "<p>Write a function <code>minmax(values)</code> that returns the smallest and the biggest value of a list, without <code>min()</code> or <code>max()</code>.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Input and output:</strong> a list goes in, two numbers come out. A function can return two values as a tuple.</li><li><strong>What do I remember during the loop?</strong> The smallest and the biggest so far.</li><li><strong>How do they start?</strong> Not at 0! If every price is above 0, the smallest would stay 0, which is wrong. Start with the first value of the list.</li><li><strong>Test:</strong> a normal list, a list with one value, and negative numbers.</li></ol>"
}
],
"solution": [
{
"c": "# a function that receives a list\ndef minmax(values):\n    # at the start, the first value is the smallest and the biggest\n    low = high = values[0]\n    # look at each value\n    for v in values:\n        # is it smaller than the smallest so far?\n        if v < low:\n            # then it is the new smallest\n            low = v\n        # is it bigger than the biggest so far?\n        if v > high:\n            # then it is the new biggest\n            high = v\n    # give the two results back\n    return low, high\n\n# a normal list\nprint(minmax([7700, 9100, 4800]))\n# only one value\nprint(minmax([5]))\n# negative values\nprint(minmax([-3, -8]))"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>low = high = values[0]</code> gives the same value to two names.</li><li><code>return low, high</code> gives back a tuple with two values. Take them apart in the call: <code>low, high = minmax([7700, 9100])</code>.</li></ul>"
}
],
"starter": "def estimate(mileage, theta0=0, theta1=0):\n    pass   # remove this line and write your code\n\n\nprint(estimate(50000, 10000, -0.04))\n",
"tests": "r = estimate(50000, 10000, -0.04)\nassert r is not None, \"Your function returns nothing. Use return, not print.\"\nassert abs(r - 8000) < 1e-6, f\"estimate(50000, 10000, -0.04) should be 8000, but it is {r}.\"\nassert estimate(50000) == 0, \"With no thetas, the result must be 0.\"\nassert estimate(300000, 10000, -0.04) == 0, \"A negative price must become 0.\"\nassert abs(estimate(10, theta1=2) - 20) < 1e-9, \"estimate(10, theta1=2) should be 20.\"\n",
"practice": [
{
"h": "<p>Write a function <code>estimate(mileage, theta0=0, theta1=0)</code> that returns <code>theta0 + theta1 * mileage</code>.</p><p>There is one extra rule: a price cannot be negative. If the result is below 0, return 0.</p>"
}
],
"hints": [
"First compute the price and keep it in a variable.",
"Then use <code>if</code> to test whether it is below 0."
],
"quiz": [
{
"q": "When does the code inside a function run?",
"right": "when you call the function",
"wrong": [
"when Python reads <code>def</code>",
"when the program ends"
],
"see": 0,
"why": "<code>def</code> only defines it. The parentheses in <code>predict(60000)</code> run it."
},
{
"q": "A function prints a result but has no <code>return</code>. What is in <code>a = show(5)</code>?",
"right": "<code>None</code>",
"wrong": [
"the printed number",
"<code>0</code>"
],
"see": 1,
"why": "<code>print</code> shows a value to a person. Only <code>return</code> gives it back to the program."
},
{
"q": "<code>def train(data, rate=0.1)</code>. What happens with <code>train(rows)</code>?",
"right": "it runs, and <code>rate</code> is 0.1",
"wrong": [
"an error, because <code>rate</code> is missing",
"it runs, and <code>rate</code> is <code>None</code>"
],
"see": 2,
"why": "An argument with a default value can be left out."
},
{
"q": "You create a variable inside a function. Can you use it after the function ends?",
"right": "no, it is gone",
"wrong": [
"yes, everywhere in the file",
"yes, but only one time"
],
"see": 3,
"why": "It is local: it lives only inside the function."
}
],
"summary": [
{
"h": "<p>A function is a piece of code with a name. Values go in (the arguments), and one result comes out (the return value).</p><h3>What to remember</h3><ul><li><code>def</code> only defines the function. The parentheses call it: <code>predict(60000)</code>.</li><li><code>print</code> shows a value to a person. <code>return</code> gives it back to the program. Without <code>return</code>, you get <code>None</code>.</li><li>An argument with a default value can be left out.</li><li>A variable made inside a function lives only inside it.</li></ul>"
}
]
},
"ft_linear_regression::Python::Type hints": {
"level": 1,
"overview": [
{
"h": "<p>A <strong>type hint</strong> is a note that says which type a function expects and returns. Python does not check it when the program runs, but your editor does, and it warns you before you make a mistake.</p><p>If you know TypeScript, this is the same idea.</p>"
}
],
"course": [
{
"h": "<h3>Write a hint</h3>"
},
{
"c": "def predict(mileage: float, theta0: float, theta1: float) -> float:\n    return theta0 + theta1 * mileage\n\nprint(predict(60000, 10000, -0.04))"
},
{
"h": "<p>Put <code>: type</code> after an argument, and <code>-&gt; type</code> before the last colon for the result. Use <code>-&gt; None</code> when the function returns nothing.</p><h3>Lists, dicts and tuples</h3>"
},
{
"c": "def total(prices: list[float]) -> float:\n    return sum(prices)\n\ndef load() -> tuple[float, float]:\n    return 0.0, 0.0\n\nscores: dict[str, int] = {\"ali\": 3}\nprint(total([1.5, 2.5]), load(), scores)"
},
{
"h": "<h3>A value that can be missing</h3><p><code>float | None</code> means \"a float, or nothing\". Whoever uses the function then knows to test for <code>None</code>.</p>"
},
{
"c": "def find_price(cars: dict[str, float], name: str) -> float | None:\n    return cars.get(name)\n\nprint(find_price({\"Clio\": 7700.0}, \"Golf\"))"
},
{
"h": "<h3>Hints are not checked at run time</h3><p>This runs without an error, even though the hint is wrong. A tool called <code>mypy</code> finds this kind of mistake for you.</p>"
},
{
"c": "def double(x: int) -> int:\n    return x * 2\n\nprint(double(\"ha\"))"
}
],
"begin": "def prices_only(cars):          # add the type hints on this line\n    return [price for mileage, price in cars]\n\n\nprint(prices_only([(60000, 7700), (20000, 9100)]))\n",
"solved": [
{
"h": "<p>Add hints to a function that receives a list of (mileage, price) pairs and returns only the prices.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What goes in?</strong> A list. Each element is a tuple of two numbers: <code>list[tuple[float, float]]</code>. Read it from the outside to the inside.</li><li><strong>What comes out?</strong> A list of numbers: <code>list[float]</code>.</li><li><strong>Check:</strong> cover the body with your hand. Can you use the function by reading only the first line? If yes, the hints are good.</li></ol>"
}
],
"solution": [
{
"c": "# cars is a list of pairs of floats, and the function returns a list of floats\ndef prices_only(cars: list[tuple[float, float]]) -> list[float]:\n    # keep only the price of each pair\n    return [price for km, price in cars]\n\n# try it with two cars\nprint(prices_only([(60000, 7700), (20000, 9100)]))"
}
],
"starter": "def average(values):\n    pass\n\n\nprint(average([2.0, 4.0]))\n",
"tests": "import typing\nassert average([2.0, 4.0]) == 3.0, \"average([2.0, 4.0]) should be 3.0.\"\nassert average([]) is None, \"An empty list must give None.\"\nh = typing.get_type_hints(average)\nassert \"values\" in h, \"Add a type hint to the argument, and keep its name: values.\"\nassert h[\"values\"] == list[float], \"The argument should be list[float].\"\nassert \"return\" in h, \"Add a hint for the result with ->\"\nassert h[\"return\"] in (float | None, typing.Optional[float]), \"The result is float | None.\"\n",
"practice": [
{
"h": "<p>Write a function <code>average</code> with full type hints. It receives a list of floats. It returns a float, or <code>None</code> if the list is empty.</p>"
}
],
"hints": [
"Test for the empty list first. If you divide by <code>len([])</code>, you divide by zero.",
"<code>if not values:</code> is true for an empty list."
],
"quiz": [
{
"q": "In <code>def total(prices: list[float]) -&gt; float:</code>, what does <code>-&gt; float</code> say?",
"right": "the function gives back a float",
"wrong": [
"the function receives a float",
"the prices are changed into floats"
],
"see": 0,
"why": "The part after <code>-&gt;</code> is the type of the result."
},
{
"q": "A function returns a price, or <code>None</code> if the car is unknown. Which hint is right?",
"right": "<code>float | None</code>",
"wrong": [
"<code>float</code>",
"<code>None</code>"
],
"see": 2,
"why": "<code>|</code> means \"or\", so the reader knows that the value can be missing."
},
{
"q": "<code>def double(x: int)</code>. What does Python do with <code>double(&quot;ha&quot;)</code>?",
"right": "it runs the function without checking the hint",
"wrong": [
"it stops with a type error at the call",
"it changes \"ha\" into a number"
],
"see": 3,
"why": "Hints are for people and for your editor. <code>mypy</code> finds this mistake."
}
],
"summary": [
{
"h": "<p>A type hint is a note that says which types go in and which type comes out. It is for people and for your editor.</p><h3>What to remember</h3><ul><li><code>def total(prices: list[float]) -&gt; float:</code> takes a list of floats and gives back a float.</li><li><code>float | None</code> means: a float, or nothing.</li><li>Python does not check the hints when the program runs. A tool like <code>mypy</code> does.</li></ul>"
}
]
},
"ft_linear_regression::Python::Modules and imports": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>module</strong> is a Python file. <code>import</code> lets you use the code of another file. Python comes with many modules, and you can install thousands more.</p><p>Your project is two programs that share some code, so you will write your own module too.</p>"
}
],
"course": [
{
"h": "<h3>Three ways to import</h3>"
},
{
"c": "import math\nprint(math.sqrt(16))\n\nfrom random import randint\nprint(randint(1, 6))\n\nimport statistics as st       # give it a shorter name\nprint(st.mean([1, 2, 6]))"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>import math</code>: you must write the name of the module before the function: <code>math.sqrt</code>.</li><li><code>from random import randint</code>: you take one function, and use it without the name of the module.</li><li><code>import statistics as st</code>: <code>as</code> gives a shorter name. This is the form of <code>import numpy as np</code>.</li></ul><p>For AI you will always see these two: <code>import numpy as np</code> and <code>import pandas as pd</code>. Everybody uses the same short names.</p><h3>Your own module</h3><p>If you have a file <code>model.py</code> with a function <code>predict</code>, another file in the same folder can use it:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>project/\n    model.py       def predict(km, t0, t1): ...\n    train.py       from model import predict\n    predict.py     from model import predict</pre></div></div>"
},
{
"h": "<h3>The line you see in every program</h3><p>When Python imports a file, it <strong>runs</strong> the whole file. Code under this <code>if</code> runs only when you start that file yourself, not when another file imports it.</p>"
},
{
"c": "def main():\n    print(\"The program starts here\")\n\nif __name__ == \"__main__\":\n    main()"
},
{
"h": "<p><strong>New syntax:</strong> <code>__name__</code> is a variable that Python creates in each file. If you start the file yourself, its value is <code>&quot;__main__&quot;</code>. If another file imports it, its value is the name of the file, for example <code>&quot;model&quot;</code>. So the <code>if</code> asks: \"was this file started directly?\"</p><h3>A trap</h3><p>Never call your own file <code>random.py</code> or <code>numpy.py</code>. Python would import your file instead of the real module.</p>"
}
],
"begin": "import math\n\ndef distance(a, b):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(distance((0, 0), (3, 4)))\n",
"solved": [
{
"h": "<p>Compute the distance between two points using the <code>math</code> module. The points are (0, 0) and (3, 4).</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What is the formula?</strong> Pythagoras: the square root of (difference in x)² + (difference in y)².</li><li><strong>What does Python already have?</strong> <code>math.sqrt</code>. Search the module before you write something yourself.</li><li><strong>Check by hand:</strong> 9 + 16 = 25, and the square root is 5.</li></ol>"
}
],
"solution": [
{
"c": "# the maths functions of Python\nimport math\n\n# a and b are two points (x, y)\ndef distance(a, b):\n    # the difference between the two x\n    dx = b[0] - a[0]\n    # the difference between the two y\n    dy = b[1] - a[1]\n    # Pythagoras: the root of the sum of the squares\n    return math.sqrt(dx ** 2 + dy ** 2)\n\n# try it\nprint(distance((0, 0), (3, 4)))\nprint(math.dist((0, 0), (3, 4)))   # the module can also do it alone"
}
],
"starter": "# import what you need\n\ndef describe(values):\n    pass\n",
"tests": "d = describe([1, 2, 6])\nassert isinstance(d, dict), \"describe must return a dict.\"\nassert d.get(\"mean\") == 3, f\"The mean of [1, 2, 6] is 3. You have {d.get('mean')}.\"\nassert d.get(\"median\") == 2, f\"The median of [1, 2, 6] is 2. You have {d.get('median')}.\"\nassert \"statistics\" in code, \"Import the statistics module.\"\nassert \"main\" in globals() and callable(main), \"Create a function called main.\"\nassert \"__name__\" in code and \"__main__\" in code, 'Add the line: if __name__ == \"__main__\":'\nassert \"mean\" in output, \"main() must print the result.\"\n",
"practice": [
{
"h": "<p>Write a function <code>describe(values)</code> that uses the <code>statistics</code> module. It returns a dict with two keys: <code>&quot;mean&quot;</code> and <code>&quot;median&quot;</code>.</p><p>Then add a <code>main()</code> function that prints <code>describe([1, 2, 6])</code>, and call it under the <code>__name__</code> line.</p>"
}
],
"hints": [
"<code>statistics.mean(values)</code> and <code>statistics.median(values)</code> do the work.",
"Build the dict directly after <code>return</code>: <code>{&quot;mean&quot;: ..., &quot;median&quot;: ...}</code>."
],
"quiz": [
{
"q": "How do you use the function <code>predict</code> of your file <code>model.py</code>?",
"right": "<code>from model import predict</code>",
"wrong": [
"<code>from model.py import predict</code>",
"<code>import predict from model</code>"
],
"see": 1,
"why": "Write the name of the file without <code>.py</code>."
},
{
"q": "When does the code under <code>if __name__ == &quot;__main__&quot;:</code> run?",
"right": "only when you start this file yourself",
"wrong": [
"only when another file imports it",
"always, at every import"
],
"see": 2,
"why": "An import runs the whole file, so this line protects your <code>main()</code>."
},
{
"q": "Why is <code>random.py</code> a bad name for your own file?",
"right": "Python imports your file instead of the real module",
"wrong": [
"names of files cannot be English words",
"the file becomes slower to import"
],
"see": 3,
"why": "Never give your file the name of a module that you use."
}
],
"summary": [
{
"h": "<p>A module is a Python file. <code>import</code> lets one file use the code of another file, so you write each thing one time.</p><h3>What to remember</h3><ul><li><code>from model import predict</code> takes one function from <code>model.py</code>.</li><li><code>if __name__ == &quot;__main__&quot;:</code> protects the code that must run only when you start this file yourself.</li><li>Never give your file the name of a module that you use, like <code>random.py</code>.</li></ul>"
}
]
},
"ft_linear_regression::Python::venv and pip": {
"level": 2,
"overview": [
{
"h": "<p><strong>pip</strong> installs packages that other people wrote, like NumPy. A <strong>venv</strong> (virtual environment) is a private folder of packages for one project.</p><p>Without a venv, two projects that need different versions of NumPy would break each other. It is like <code>node_modules</code>: each project has its own.</p>"
}
],
"course": [
{
"h": "<p>These are <strong>terminal</strong> commands, not Python code. Type them in your project folder.</p><h3>1. Create it, once per project</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>cd ~/education/01-ft_linear_regression/project\npython3 -m venv .venv</pre></div></div>"
},
{
"h": "<p>This creates a folder called <code>.venv</code>.</p><h3>2. Turn it on, each time you open a terminal</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>source .venv/bin/activate</pre></div></div>"
},
{
"h": "<p>Your prompt now starts with <code>(.venv)</code>. To turn it off, type <code>deactivate</code>.</p><h3>3. Install packages</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>pip install numpy pandas matplotlib</pre></div></div>"
},
{
"h": "<h3>4. Save the list</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>pip freeze &gt; requirements.txt</pre></div></div>"
},
{
"h": "<p>Someone else can then install the same versions with <code>pip install -r requirements.txt</code>.</p><h3>What goes to git</h3><p>Commit <code>requirements.txt</code>. Do <strong>not</strong> commit <code>.venv</code>: it is big, and everybody can create it again. Put <code>.venv/</code> in your <code>.gitignore</code>.</p><h3>Which Python am I using?</h3><p>This small program tells you. Inside a venv, the path contains <code>.venv</code>.</p>"
},
{
"c": "import sys\nprint(sys.version)\nprint(sys.prefix != sys.base_prefix)   # True inside a venv"
},
{
"h": "<p><strong>The signs in the commands</strong></p><ul><li><code>python3 -m venv .venv</code>: <code>-m</code> means \"run this module\". The module is <code>venv</code>, and <code>.venv</code> is the name of the new folder.</li><li><code>pip freeze &gt; requirements.txt</code>: <code>&gt;</code> writes the result in a file, and not on the screen.</li><li><code>pip install -r requirements.txt</code>: <code>-r</code> means \"read the names from this file\".</li></ul>"
}
],
"begin": "# Write the commands here, one on each line, after the #\n# \n",
"solved": [
{
"h": "<p>You cloned a project from GitHub. It has a <code>requirements.txt</code> but no <code>.venv</code>. Which commands make it ready?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What is missing?</strong> The venv, because it is never in git.</li><li><strong>What must happen before installing?</strong> The venv must exist and be active. If not, pip installs in the wrong place.</li><li><strong>Where is the list of packages?</strong> In <code>requirements.txt</code>, so you do not type the names.</li></ol>"
}
],
"solution": [
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>python3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt</pre></div></div>"
},
{
"h": "<p>The order matters: create, activate, install.</p>"
}
],
"starter": "create = \"\"      # create a venv called .venv\nactivate = \"\"    # turn it on (macOS)\ninstall = \"\"     # install numpy\nsave = \"\"        # save the list of packages in requirements.txt\n",
"tests": "def clean(s): return \" \".join(s.split())\nassert clean(create) in (\"python3 -m venv .venv\", \"python -m venv .venv\"), \"create: use python3 -m venv, then the name of the folder.\"\nassert clean(activate) in (\"source .venv/bin/activate\", \". .venv/bin/activate\", \"source ./.venv/bin/activate\"), \"activate: use source, then the path of the activate file.\"\nassert clean(install) in (\"pip install numpy\", \"pip3 install numpy\", \"python -m pip install numpy\", \"python3 -m pip install numpy\"), \"install: use pip install, then the name of the package.\"\nassert clean(save).replace(\" \", \"\") in (\"pipfreeze>requirements.txt\", \"pip3freeze>requirements.txt\", \"python-mpipfreeze>requirements.txt\", \"python3-mpipfreeze>requirements.txt\"), \"save: use pip freeze and send it to a file with >\"\n",
"practice": [
{
"h": "<p>Put the right command in each place, as a text. You start a <strong>new</strong> project and need NumPy.</p><p>Then do it for real in your terminal, in your project folder.</p>"
}
],
"hints": [
"All four commands are in the course above. Try to write them from memory first."
],
"quiz": [
{
"q": "You open a new terminal. What must you do before you use the packages of your project?",
"right": "turn on the venv with <code>source .venv/bin/activate</code>",
"wrong": [
"create the venv again",
"install all the packages again"
],
"see": 1,
"why": "You create it once, but you turn it on in each new terminal."
},
{
"q": "What is in <code>requirements.txt</code>?",
"right": "the list of the packages with their versions",
"wrong": [
"the code of the packages",
"the subject of the project"
],
"see": 3,
"why": "<code>pip freeze</code> writes it, and <code>pip install -r</code> reads it."
},
{
"q": "What do you commit to git?",
"right": "<code>requirements.txt</code>, but not <code>.venv</code>",
"wrong": [
"<code>.venv</code>, but not <code>requirements.txt</code>",
"both of them"
],
"see": 4,
"why": "<code>.venv</code> is big, and everybody can create it again from the list."
}
],
"summary": [
{
"h": "<p><code>pip</code> installs packages. A venv keeps the packages of each project apart, so two projects do not break each other.</p><h3>What to remember</h3><ul><li>Create it one time: <code>python3 -m venv .venv</code>. Turn it on in each new terminal: <code>source .venv/bin/activate</code>.</li><li><code>pip freeze &gt; requirements.txt</code> writes the list, and <code>pip install -r requirements.txt</code> reads it.</li><li>Commit <code>requirements.txt</code>, and never <code>.venv</code>.</li></ul>"
}
]
},
"ft_linear_regression::Python::Reading files and CSV": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>CSV</strong> file is a table saved as text. Each line is a row, and commas separate the columns. The first line usually has the names of the columns.</p><p>Your project starts with a CSV: the mileage and the price of some cars.</p>"
}
],
"course": [
{
"h": "<p>On this page you have a small practice file called <code>cars.csv</code>, with invented numbers.</p><h3>Read a file as text</h3>"
},
{
"c": "with open(\"cars.csv\") as f:\n    text = f.read()\nprint(text)"
},
{
"h": "<p><strong>New syntax:</strong> <code>with open(&quot;cars.csv&quot;) as f:</code> opens the file and calls it <code>f</code> inside the block. It is a short form of <code>f = open(...)</code> at the start and <code>f.close()</code> at the end. <code>with</code> closes the file for you when the block ends, even if there is an error. You do not need <code>close()</code>.</p><h3>Go through the lines</h3><p>Each line ends with an invisible \"new line\" character. <code>strip()</code> removes it, and <code>split(&quot;,&quot;)</code> cuts the line at each comma.</p>"
},
{
"c": "with open(\"cars.csv\") as f:\n    header = next(f).strip()        # take the first line out\n    for line in f:\n        km, price = line.strip().split(\",\")\n        print(km, price, type(km))"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>for line in f</code> gives the file line by line.</li><li><code>next(f)</code> takes only the next line. Here it is the first one, so the loop starts at the second.</li><li><code>line.strip().split(&quot;,&quot;)</code> is two steps, from the left to the right. For the line <code>&quot;60000,7700\\n&quot;</code>:</li></ul>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>line                     &quot;60000,7700\\n&quot;\nline.strip()             &quot;60000,7700&quot;\n      .split(&quot;,&quot;)        [&quot;60000&quot;, &quot;7700&quot;]</pre></div></div>"
},
{
"h": "<p>Then <code>km, price = ...</code> takes the two values apart. Look at the type: everything from a file is <strong>text</strong>. Convert it before any maths.</p><h3>The csv module</h3><p><code>DictReader</code> uses the first line as keys, so you can ask for a column by its name.</p>"
},
{
"c": "import csv\n\nwith open(\"cars.csv\") as f:\n    for row in csv.DictReader(f):\n        print(float(row[\"km\"]), float(row[\"price\"]))"
},
{
"h": "<p>Here each <code>row</code> is a dict: <code>{&quot;km&quot;: &quot;60000&quot;, &quot;price&quot;: &quot;7700&quot;}</code>. So <code>row[&quot;km&quot;]</code> gives the text <code>&quot;60000&quot;</code>, and <code>float(...)</code> makes a number from it. Read it from the inside to the outside.</p><h3>Write a file</h3><p><code>&quot;w&quot;</code> means write. <strong>It erases the old content.</strong> <code>&quot;a&quot;</code> adds at the end.</p>"
},
{
"c": "with open(\"result.txt\", \"w\") as f:\n    f.write(\"theta0=0\\n\")\nprint(open(\"result.txt\").read())"
},
{
"h": "<p><strong>New syntax:</strong> <code>&quot;\\n&quot;</code> is one character: \"go to the next line\", like in C. <code>print</code> adds it alone, but <code>write</code> does not.</p>"
}
],
"begin": "import csv\n\nwith open(\"cars.csv\") as f:\n    rows = list(csv.DictReader(f))\n\n# write your code here\n",
"solved": [
{
"h": "<p>Read <code>cars.csv</code> and find the most expensive car. Print its mileage and price.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Read:</strong> use <code>DictReader</code> to have names instead of positions.</li><li><strong>Convert:</strong> <code>float()</code> first. If you compare texts, <code>&quot;9100&quot;</code> is bigger than <code>&quot;10000&quot;</code>, because text is compared letter by letter.</li><li><strong>Search:</strong> remember the best row so far, like in <code>minmax</code>.</li></ol>"
}
],
"solution": [
{
"c": "# to read CSV files\nimport csv\n\n# we do not have a best car yet\nbest_km = best_price = None\n# open the file, Python closes it at the end\nwith open(\"cars.csv\") as f:\n    # each row is a dict with the names of the columns\n    for row in csv.DictReader(f):\n        # the file gives text, so change it into numbers\n        km, price = float(row[\"km\"]), float(row[\"price\"])\n        # is it the first car, or a more expensive one?\n        if best_price is None or price > best_price:\n            # then remember this car\n            best_km, best_price = km, price\n\n# print the best car\nprint(best_km, best_price)"
},
{
"h": "<p><strong>New syntax:</strong> <code>best_price is None</code> asks \"is there no value yet?\". For <code>None</code>, write <code>is</code>, not <code>==</code>. Python reads <code>or</code> from the left: if the first part is True, it does not look at the second part. So it never compares a number with <code>None</code>.</p>"
}
],
"starter": "import csv\n\ndef read_data(path):\n    pass\n\n\nkms, prices = read_data(\"cars.csv\")\nprint(kms)\nprint(prices)\n",
"tests": "k, p = read_data(\"cars.csv\")\nassert len(k) == 10 and len(p) == 10, f\"There are 10 cars, but you have {len(k)} mileages and {len(p)} prices.\"\nassert all(isinstance(v, float) for v in list(k) + list(p)), \"Convert every value to float.\"\nassert k[0] == 20000 and p[-1] == 3000, \"The values are not in the right place.\"\nwith open(\"other.csv\", \"w\") as f: f.write(\"km,price\\n1,2\\n\")\nassert tuple(map(list, read_data(\"other.csv\"))) == ([1.0], [2.0]), \"Your function must read the file given in path, not always cars.csv.\"\n",
"practice": [
{
"h": "<p>Write a function <code>read_data(path)</code> that reads a CSV with the columns <code>km</code> and <code>price</code>. It returns <strong>two lists of floats</strong>: the mileages and the prices.</p><p>This is a real function of your project, so keep it.</p>"
}
],
"hints": [
"Start with two empty lists before the loop, and <code>append</code> to each one.",
"Use <code>path</code> inside <code>open()</code>, not the text <code>&quot;cars.csv&quot;</code>.",
"<code>return kms, prices</code> gives back both lists."
],
"quiz": [
{
"q": "You read the line <code>60000,7700</code> from a file and cut it at the comma. What type are the two values?",
"right": "text",
"wrong": [
"int",
"float"
],
"see": 1,
"why": "Everything from a file is text. Convert it before any maths."
},
{
"q": "What does <code>with open(...)</code> do for you?",
"right": "it closes the file, even after an error",
"wrong": [
"it converts the numbers",
"it creates a copy of the file"
],
"see": 0,
"why": "You do not need <code>close()</code>."
},
{
"q": "<code>result.txt</code> has 10 lines. You open it with <code>&quot;w&quot;</code> and write one line. What is in it now?",
"right": "only the new line",
"wrong": [
"11 lines",
"the 10 old lines"
],
"see": 3,
"why": "<code>&quot;w&quot;</code> erases the old content. <code>&quot;a&quot;</code> adds at the end."
}
],
"summary": [
{
"h": "<p>A CSV file is a table saved as text: one line for each row, and commas between the columns.</p><h3>What to remember</h3><ul><li>Everything that you read from a file is text. Convert it before any calculation.</li><li><code>with open(...)</code> closes the file for you, even after an error.</li><li><code>&quot;r&quot;</code> reads, <code>&quot;w&quot;</code> erases and writes, <code>&quot;a&quot;</code> adds at the end.</li></ul>"
}
]
},
"ft_linear_regression::Python::Exceptions": {
"level": 2,
"overview": [
{
"h": "<p>An <strong>exception</strong> is an error that happens while the program runs: a missing file, a text that is not a number, a division by zero. If nobody handles it, the program stops.</p><p>At 42, a program that crashes in the evaluation is a problem. Exceptions let you show a clear message instead.</p>"
}
],
"course": [
{
"h": "<h3>See one, then catch it</h3>"
},
{
"c": "print(float(\"hello\"))"
},
{
"h": "<p>Read the last line of an error first: it gives the type (<code>ValueError</code>) and the reason. Now catch it:</p>"
},
{
"c": "text = \"hello\"\ntry:\n    number = float(text)\n    print(\"The number is\", number)\nexcept ValueError:\n    print(\"This is not a number:\", text)\nprint(\"The program continues\")"
},
{
"h": "<p><strong>New syntax:</strong> <code>try</code> and <code>except</code> are like <code>try</code> and <code>catch</code> in C++ or TypeScript. After <code>except</code>, you write the type of the error that you want to catch. When a line inside <code>try</code> fails, Python jumps directly to <code>except</code>. The rest of the <code>try</code> block is skipped.</p><h3>Errors you will meet</h3><div class=\"scroll\"><table><tr><th>Error</th><th>When</th></tr><tr><td><code>ValueError</code></td><td>the type is right but the value is not: <code>float(&quot;hi&quot;)</code></td></tr><tr><td><code>TypeError</code></td><td>the wrong type: <code>&quot;5&quot; + 1</code></td></tr><tr><td><code>FileNotFoundError</code></td><td>the file does not exist</td></tr><tr><td><code>KeyError</code></td><td>the key is not in the dict</td></tr><tr><td><code>ZeroDivisionError</code></td><td>a division by zero</td></tr></table></div><h3>Catch only what you expect</h3><p>Never write <code>except:</code> alone. It also hides your own mistakes, and then you cannot find them.</p>"
},
{
"c": "def read(path):\n    try:\n        with open(path) as f:\n            return f.read()\n    except FileNotFoundError:\n        print(f\"I cannot find {path}\")\n    except PermissionError:\n        print(f\"I am not allowed to read {path}\")\n    return None\n\nprint(read(\"nothing.csv\"))"
},
{
"h": "<h3>Raise your own</h3><p>Use <code>raise</code> when your function receives something it cannot work with.</p>"
},
{
"c": "def set_mileage(km):\n    if km < 0:\n        raise ValueError(\"mileage cannot be negative\")\n    return km\n\ntry:\n    set_mileage(-5)\nexcept ValueError as e:\n    print(\"Problem:\", e)"
},
{
"h": "<p><strong>New syntax:</strong> <code>raise</code> is like <code>throw</code>. In <code>except ValueError as e</code>, the name <code>e</code> is the error itself. When you print it, you see its message.</p>"
}
],
"begin": "def safe_divide(a, b):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(safe_divide(10, 4))\nprint(safe_divide(10, 0))\n",
"solved": [
{
"h": "<p>Write <code>safe_divide(a, b)</code>. It returns <code>None</code> when <code>b</code> is 0 instead of crashing.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What can fail?</strong> Only the division, and only when <code>b</code> is 0.</li><li><strong>Which error is it?</strong> Run <code>1 / 0</code> once and read the name: <code>ZeroDivisionError</code>.</li><li><strong>What should the user of the function receive?</strong> <code>None</code>, which means \"no answer\".</li><li><strong>Keep the try small,</strong> so that it only covers the line that can fail.</li></ol>"
}
],
"solution": [
{
"c": "# a function that receives two numbers\ndef safe_divide(a, b):\n    # try this, it can fail\n    try:\n        # the normal case\n        return a / b\n    # Python comes here if b is 0\n    except ZeroDivisionError:\n        # give None back, the program does not crash\n        return None\n\n# a normal division\nprint(safe_divide(10, 4))\n# a division by 0\nprint(safe_divide(10, 0))"
}
],
"starter": "def read_mileage(text):\n    pass\n\n\nprint(read_mileage(\"60000\"))\nprint(read_mileage(\"abc\"))\n",
"tests": "assert read_mileage(\"60000\") == 60000.0, 'read_mileage(\"60000\") should be 60000.0.'\nassert read_mileage(\"abc\") is None, \"A text that is not a number must give None.\"\nassert read_mileage(\"\") is None, \"An empty text must give None.\"\ntry:\n    r = read_mileage(\"-5\")\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(f\"A negative mileage must raise a ValueError, but you returned {r}. Is your raise inside the try?\")\n",
"practice": [
{
"h": "<p>Write <code>read_mileage(text)</code>. It turns a text into a float.</p><ul><li>If the text is not a number, return <code>None</code>.</li><li>If the number is negative, raise a <code>ValueError</code>. This one must <strong>not</strong> become <code>None</code>.</li></ul>"
}
],
"hints": [
"Two things can happen: the conversion fails, or the number is negative. Handle them separately.",
"If you <code>raise ValueError</code> inside the <code>try</code>, your own <code>except</code> catches it. Test for the negative number <strong>after</strong> the try block."
],
"quiz": [
{
"q": "The second line of a <code>try</code> block fails. What happens to the third line?",
"right": "it is skipped, and Python jumps to <code>except</code>",
"wrong": [
"it runs before <code>except</code>",
"it runs after <code>except</code>"
],
"see": 0,
"why": "The rest of the <code>try</code> block never runs."
},
{
"q": "Which error does <code>float(&quot;hi&quot;)</code> give?",
"right": "<code>ValueError</code>",
"wrong": [
"<code>TypeError</code>",
"<code>KeyError</code>"
],
"see": 1,
"why": "The type is right, a text, but its value is not a number."
},
{
"q": "Why should you not write <code>except:</code> alone?",
"right": "it also hides your own mistakes",
"wrong": [
"it is slower",
"it works only with files"
],
"see": 2,
"why": "Catch only the error that you expect."
},
{
"q": "Your function receives a mileage of -5. What is <code>raise</code> for here?",
"right": "it stops with a clear error for the caller",
"wrong": [
"it changes -5 into 5",
"it prints a warning and continues"
],
"see": 3,
"why": "Raise an error when your function cannot work with a value."
}
],
"summary": [
{
"h": "<p>An exception is an error while the program runs. If you catch it, you can show a clear message and the program does not crash.</p><h3>What to remember</h3><ul><li>When a line in <code>try</code> fails, Python jumps to <code>except</code> and skips the rest of the <code>try</code>.</li><li>Catch only the error that you expect, like <code>except ValueError:</code>. An <code>except:</code> alone hides your own mistakes.</li><li><code>raise</code> makes an error yourself, when your function cannot work with a value.</li></ul>"
}
]
},
"ft_linear_regression::Python::Classes and objects": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>class</strong> is a plan for making objects. An <strong>object</strong> keeps data together with the functions that use this data.</p><p>You will use classes every day in AI: a model is an object. It remembers its parameters, and it has methods like <code>fit</code> and <code>predict</code>.</p>"
}
],
"course": [
{
"h": "<h3>A class and two objects</h3>"
},
{
"c": "class Car:\n    def __init__(self, km, price):   # runs when you create a car\n        self.km = km\n        self.price = price\n\n    def is_cheap(self):\n        return self.price < 7000\n\na = Car(60000, 7700)\nb = Car(150000, 4300)\nprint(a.km, a.is_cheap())\nprint(b.km, b.is_cheap())"
},
{
"h": "<ul><li><code>__init__</code> prepares the new object. It is like a constructor in C++ or TypeScript.</li><li><code>self</code> is the object itself, like <code>this</code>. You write it first in every method, but you never pass it yourself: <code>a.is_cheap()</code>.</li><li><code>self.km</code> belongs to the object. Each object has its own.</li></ul><h3>An object can change</h3>"
},
{
"c": "class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def add(self, n=1):\n        self.value += n\n\nc = Counter()\nc.add()\nc.add(5)\nprint(c.value)"
},
{
"h": "<p>This is how a model learns: the training method changes the parameters kept in <code>self</code>.</p><h3>Show an object nicely</h3>"
},
{
"c": "class Car:\n    def __init__(self, km):\n        self.km = km\n\n    def __repr__(self):\n        return f\"Car(km={self.km})\"\n\nprint(Car(60000))"
},
{
"h": "<p><strong>New syntax:</strong> <code>__repr__</code> returns the text that Python shows when you print the object. Without it, you see something like <code>&lt;Car object at 0x104f2&gt;</code>, which tells you nothing.</p><p>Names with two <code>_</code> before and after are <strong>special methods</strong>. You write them, but Python calls them: <code>__init__</code> when you create the object, <code>__repr__</code> when you print it.</p>"
}
],
"begin": "class Average:\n    pass          # write your code here, in place of pass\n\n\n# try it\na = Average()\na.add(10)\na.add(20)\nprint(a.value())\n",
"solved": [
{
"h": "<p>Create a class <code>Average</code>. You give it numbers one by one with <code>add</code>, and <code>value()</code> gives the average of everything so far.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What must the object remember?</strong> It does not need all the numbers. The total and the count are enough.</li><li><strong>When does it change?</strong> Each <code>add</code> changes both.</li><li><strong>The difficult case:</strong> <code>value()</code> before any number. Dividing by 0 would crash, so return 0.</li></ol>"
}
],
"solution": [
{
"c": "# the plan of the object\nclass Average:\n    # Python runs this when you create the object\n    def __init__(self):\n        # the sum so far\n        self.total = 0\n        # how many numbers so far\n        self.count = 0\n\n    # a method to add one number\n    def add(self, x):\n        # add it to the sum\n        self.total += x\n        # one number more\n        self.count += 1\n\n    # a method that gives the average\n    def value(self):\n        # is there no number yet?\n        if self.count == 0:\n            # then return 0, because a division by 0 crashes\n            return 0\n        # the sum divided by how many\n        return self.total / self.count\n\n# create one object\navg = Average()\n# no number yet: 0\nprint(avg.value())\n# three numbers\nfor x in [10, 20, 60]:\n    # give each one to the object\n    avg.add(x)\n# the average of the three\nprint(avg.value())"
}
],
"starter": "class LinearModel:\n    pass\n\n\n# When your class is ready, try it:\n# model = LinearModel()\n# print(model.predict(10))\n",
"tests": "m = LinearModel()\nassert hasattr(m, \"theta0\") and hasattr(m, \"theta1\"), \"A new model needs self.theta0 and self.theta1.\"\nassert m.predict(10) == 0, \"A new model must predict 0.\"\nm.set(5, 2)\nassert m.predict(10) == 25, f\"After set(5, 2), predict(10) should be 25, but it is {m.predict(10)}.\"\nother = LinearModel()\nassert other.predict(10) == 0, \"Two models must not share their parameters. Use self.\"\n",
"practice": [
{
"h": "<p>Create a class <code>LinearModel</code>:</p><ul><li>a new model has <code>theta0</code> and <code>theta1</code> equal to 0</li><li><code>predict(x)</code> returns <code>theta0 + theta1 * x</code></li><li><code>set(theta0, theta1)</code> changes the two parameters</li></ul>"
}
],
"hints": [
"Write <code>__init__(self)</code> and put the two zeros there.",
"Every method starts with <code>self</code>, and you read the parameters with <code>self.theta0</code>."
],
"quiz": [
{
"q": "What is <code>self</code> inside a method?",
"right": "the object itself",
"wrong": [
"the class of the object",
"the first argument that you write in the call"
],
"see": 0,
"why": "It is like <code>this</code>. Python gives it to the method for you."
},
{
"q": "You create two cars, <code>a</code> and <code>b</code>, and you change <code>a.km</code>. What happens to <code>b.km</code>?",
"right": "nothing, each object has its own",
"wrong": [
"it changes too",
"it is deleted"
],
"see": 0,
"why": "<code>self.km</code> belongs to one object."
},
{
"q": "Where does a model keep what it has learned?",
"right": "in the values of <code>self</code>",
"wrong": [
"in the name of the class",
"in local variables of <code>fit</code>"
],
"see": 1,
"why": "The training changes the parameters in <code>self</code>, so <code>predict</code> can use them later."
}
],
"summary": [
{
"h": "<p>A class is a plan, and an object is a thing made from this plan. The object keeps its data together with the functions that use it.</p><h3>What to remember</h3><ul><li><code>self</code> is the object itself, like <code>this</code> in other languages.</li><li><code>__init__</code> runs when you create the object, and puts the first values in <code>self</code>.</li><li>Each object has its own data: if you change one, the others stay the same.</li><li>A model is an object: <code>fit</code> changes its parameters, and <code>predict</code> uses them.</li></ul>"
}
]
},
"ft_linear_regression::Data tools::Jupyter notebooks": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>notebook</strong> is a page where you write code in small <strong>cells</strong> and see each result right below. You can change one cell and run it again without starting everything from zero.</p><p>It is the best tool to explore data. For the final project you still write normal <code>.py</code> files.</p>"
}
],
"course": [
{
"h": "<h3>Why learn it?</h3><p>With a <code>.py</code> file, each small change runs the full program again. If the data needs 2 minutes to load, you wait 2 minutes each time.</p><p>A notebook keeps the data in memory. You load it one time, then you run only the cell that you change. Tables and charts appear right below the code. Many AI tutorials, Kaggle and Google Colab also use notebooks.</p><h3>Install and start</h3><p>Go to your project folder and activate your venv. Then install Jupyter (one time) and start it:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>cd my-project\nsource .venv/bin/activate\npip install notebook\njupyter notebook</pre></div></div>"
},
{
"h": "<p>Your browser opens and shows the files of this folder. Keep the terminal open: Jupyter runs there. To stop it, press <code>Ctrl + C</code> in the terminal.</p><p>VS Code can also open <code>.ipynb</code> files directly.</p><h3>Create a notebook</h3>"
},
{
"h": "<figure class=\"picture\"><div><img src=\"assets/pictures/jupyter-new.png\" width=\"1560\" height=\"620\" alt=\"The first page of Jupyter, with the New menu open\"><span aria-hidden=\"true\"><span class=\"mark above\" style=\"left:75.38%;top:40.32%;width:8.59%;height:12.26%\"><b>1</b></span><span class=\"mark left\" style=\"left:76.41%;top:53.55%;width:21.15%;height:7.42%\"><b>2</b></span></span></div><ol><li><b>1</b><span>Click <strong>New</strong>.</span></li><li><b>2</b><span>Choose <strong>Python 3 (ipykernel)</strong>. The new notebook opens in another tab.</span></li></ol></figure>"
},
{
"h": "<h3>Write and run a cell</h3>"
},
{
"h": "<figure class=\"picture\"><div><img src=\"assets/pictures/jupyter-parts.png\" width=\"1560\" height=\"410\" alt=\"A new notebook with one empty cell\"><span aria-hidden=\"true\"><span class=\"mark below\" style=\"left:11.15%;top:71.71%;width:86.92%;height:14.15%\"><b>1</b></span><span class=\"mark below\" style=\"left:19.1%;top:36.1%;width:2.95%;height:11.71%\"><b>2</b></span><span class=\"mark below\" style=\"left:4.1%;top:36.1%;width:2.95%;height:11.71%\"><b>3</b></span><span class=\"mark below\" style=\"left:34.23%;top:36.1%;width:12.05%;height:11.71%\"><b>4</b></span><span class=\"mark right\" style=\"left:16.28%;top:3.41%;width:9.1%;height:14.15%\"><b>5</b></span></span></div><ol><li><b>1</b><span>This is a cell. Click inside it and write your code.</span></li><li><b>2</b><span>Run the cell. <code>Shift + Enter</code> does the same.</span></li><li><b>3</b><span>Add a cell below this one.</span></li><li><b>4</b><span>The type of the cell: <strong>Code</strong> for Python, <strong>Markdown</strong> for text.</span></li><li><b>5</b><span>The name of the notebook. Click it to change it: <code>Untitled</code> tells you nothing next month.</span></li></ol></figure>"
},
{
"h": "<p>After you run two cells, the page looks like this:</p>"
},
{
"h": "<figure class=\"picture\"><div><img src=\"assets/pictures/jupyter-run.png\" width=\"1560\" height=\"538\" alt=\"Two cells after the run, with the result under the second cell\"><span aria-hidden=\"true\"><span class=\"mark left\" style=\"left:6.15%;top:55.39%;width:4.62%;height:9.29%\"><b>1</b></span><span class=\"mark left\" style=\"left:6.15%;top:69.89%;width:4.62%;height:9.29%\"><b>2</b></span><span class=\"mark right\" style=\"left:11.79%;top:88.85%;width:19.23%;height:9.29%\"><b>3</b></span></span></div><ol><li><b>1</b><span><code>[1]</code> means: this cell was the first one to run. Empty brackets mean that the cell did not run yet.</span></li><li><b>2</b><span><code>[2]</code> means: this one was the second. A star, <code>[*]</code>, means that the cell is still running.</span></li><li><b>3</b><span>The result. A notebook shows the value of the last line, even without <code>print</code>.</span></li></ol></figure>"
},
{
"h": "<h3>The keys to know</h3><div class=\"scroll\"><table><tr><th>Key</th><th>What it does</th></tr><tr><td><code>Shift + Enter</code></td><td>run this cell and go to the next</td></tr><tr><td><code>Esc</code> then <code>A</code> or <code>B</code></td><td>add a cell above or below</td></tr><tr><td><code>Esc</code> then <code>M</code></td><td>make it a text cell</td></tr><tr><td><code>Esc</code> then <code>D D</code></td><td>delete the cell</td></tr></table></div><h3>Cells share one memory</h3><p>A variable created in one cell exists in all the others. The program that keeps this memory is called the <strong>kernel</strong>. The code box below behaves like one cell.</p>"
},
{
"c": "prices = [9100, 7700]\nprices.append(6900)\nprint(prices)"
},
{
"h": "<h3>The big trap: the order</h3><p>The memory follows the order in which you <strong>run</strong> cells, not their order on the page. If you run the <code>append</code> cell twice, the price is added twice:</p>"
},
{
"h": "<figure class=\"picture\"><div><img src=\"assets/pictures/jupyter-trap.png\" width=\"1560\" height=\"538\" alt=\"The same notebook after the second cell ran twice\"><span aria-hidden=\"true\"><span class=\"mark left\" style=\"left:6.15%;top:69.89%;width:4.62%;height:9.29%\"><b>1</b></span><span class=\"mark right\" style=\"left:11.79%;top:88.85%;width:25.0%;height:9.29%\"><b>2</b></span></span></div><ol><li><b>1</b><span>The number is now 3: this cell ran again.</span></li><li><b>2</b><span>The price 6900 is there two times, but the code on the page adds it only one time.</span></li></ol></figure>"
},
{
"h": "<p>When something looks strange, use <strong>Restart and Run All</strong>. It empties the memory, then it runs all the cells from top to bottom:</p>"
},
{
"h": "<figure class=\"picture\"><div><img src=\"assets/pictures/jupyter-restart.png\" width=\"1560\" height=\"1000\" alt=\"The question that Jupyter asks before it restarts\"><span aria-hidden=\"true\"><span class=\"mark below\" style=\"left:29.62%;top:14.6%;width:3.97%;height:5.2%\"><b>1</b></span><span class=\"mark above\" style=\"left:68.85%;top:86.4%;width:10.9%;height:8.8%\"><b>2</b></span></span></div><ol><li><b>1</b><span>Click the two arrows.</span></li><li><b>2</b><span>Click <strong>Restart</strong>. You lose the variables, not your code.</span></li></ol></figure>"
},
{
"h": "<p>If the notebook works after that, you can trust the result.</p><h3>Notebook or .py file?</h3><ul><li><strong>Notebook:</strong> look at data, draw charts, try an idea.</li><li><strong>.py file:</strong> the final program, code you want to import, and what you give to 42.</li></ul>"
}
],
"begin": "# Guess x first. Then write the lines in the order of the runs.\nx = 10        # cell 1\n",
"solved": [
{
"h": "<p>A notebook has three cells. You run them in the order 1, 2, 3, 2. What is <code>x</code> at the end?</p><p>Cell 1: <code>x = 10</code>. Cell 2: <code>x = x * 2</code>. Cell 3: <code>x = x + 1</code>.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Follow the run order, not the page.</strong> Write down the value after each run.</li><li>After cell 1, <code>x</code> is 10. After cell 2, it is 20. After cell 3, it is 21.</li><li>Cell 2 runs again on the current value, not on the first one.</li></ol>"
}
],
"solution": [
{
"c": "x = 10        # cell 1\nx = x * 2     # cell 2\nx = x + 1     # cell 3\nx = x * 2     # cell 2 again\n# show the last value of x\nprint(x)"
},
{
"h": "<p>After Restart and Run All, <code>x</code> would be 21. This difference is why you restart before you trust a notebook.</p>"
}
],
"starter": "order_1_2_3 = None\norder_1_2_2_3 = None\norder_1_2_3_2 = None\n",
"tests": "assert order_1_2_3 == 15, \"Order 1, 2, 3: start at 0, add 5, then multiply by 3.\"\nassert order_1_2_2_3 == 30, \"Order 1, 2, 2, 3: cell 2 runs twice before the multiplication.\"\nassert order_1_2_3_2 == 20, \"Order 1, 2, 3, 2: the last 5 is added after the multiplication.\"\n",
"practice": [
{
"h": "<p>A notebook has these cells:</p><p>Cell 1: <code>total = 0</code>. Cell 2: <code>total = total + 5</code>. Cell 3: <code>total = total * 3</code>.</p><p>Give the value of <code>total</code> after each of these run orders. Do it on paper first.</p>"
}
],
"hints": [
"Write the value of <code>total</code> after every single run, one line each."
],
"quiz": [
{
"q": "You run the cell <code>prices.append(6900)</code> two times. What is in the list?",
"right": "the price 6900 two times",
"wrong": [
"the price 6900 one time",
"an error"
],
"see": 6,
"why": "Each run changes the memory, even if the page looks the same."
},
{
"q": "A result looks strange. What is the first thing to do?",
"right": "Restart and Run All",
"wrong": [
"delete the last cell",
"copy the code into a new cell"
],
"see": 6,
"why": "Then the memory follows the order of the page again."
},
{
"q": "Where should the final program of your project be?",
"right": "in <code>.py</code> files",
"wrong": [
"in one notebook",
"in text cells"
],
"see": 7,
"why": "A notebook is good to explore. Code to import and to give to 42 goes in <code>.py</code> files."
}
],
"summary": [
{
"h": "<p>A notebook runs code in small cells and shows each result just below. It is the best place to explore data.</p><h3>What to remember</h3><ul><li>The memory follows the order in which you <strong>run</strong> the cells, and not their order on the page.</li><li>If a result is strange, use Restart and Run All.</li><li>Explore in a notebook. Write the final program in <code>.py</code> files.</li></ul>"
}
]
},
"ft_linear_regression::Data tools::NumPy arrays and shapes": {
"level": 3,
"overview": [
{
"h": "<p><strong>NumPy</strong> is the library for numbers in Python. Its main type is the <strong>array</strong>: a grid of numbers of the same type, stored side by side in memory like an array in C. That is why it is fast.</p><p>The <strong>shape</strong> tells the size in each direction. In AI, most bugs are shape bugs, so always look at the shape.</p>"
}
],
"course": [
{
"h": "<h3>Create an array</h3>"
},
{
"c": "import numpy as np\n\na = np.array([9100, 7700, 6900])\nprint(a, a.shape, a.dtype)\n\nprint(np.zeros(3))\nprint(np.arange(0, 10, 2))        # from 0, stop before 10, step 2\nprint(np.linspace(0, 1, 5))       # 5 values from 0 to 1"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>np.array([...])</code> takes a Python list and makes an array. So you see parentheses <strong>and</strong> brackets: the parentheses are for the function, the brackets are for the list.</li><li><code>a.shape</code> has no parentheses, because it is a value that the array keeps. <code>a.mean()</code> has parentheses, because it is a method: it must calculate something.</li></ul><h3>Two dimensions</h3><p>The shape is (rows, columns). In machine learning, <strong>each row is one example</strong> and <strong>each column is one feature</strong>.</p>"
},
{
"c": "import numpy as np\n\ncars = np.array([[60000, 7700],\n                 [20000, 9100],\n                 [150000, 4300]])\nprint(cars.shape)      # (3, 2): 3 cars, 2 columns\nprint(cars[0])         # the first car\nprint(cars[0, 1])      # row 0, column 1\nprint(cars[:, 1])      # all rows, column 1: every price"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>[[...], [...]]</code> is a list of lists. Each small list is one row.</li><li><code>cars[0, 1]</code> takes two positions: first the row, then the column. With a normal list you write <code>cars[0][1]</code>.</li></ul><p>The sign <code>:</code> alone means \"everything in this direction\".</p><h3>Reshape</h3><p><code>reshape</code> puts the <strong>same numbers</strong> in a table with other rows and columns. The numbers and their order do not change. NumPy fills the first row, then the second row, then the next ones.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>a                  0 1 2 3 4 5        shape (6,)\n\na.reshape(2, 3)    0 1 2              2 rows, 3 columns\n                   3 4 5\n\na.reshape(3, 2)    0 1                3 rows, 2 columns\n                   2 3\n                   4 5\n\na.reshape(6, 1)    0                  6 rows, 1 column\n                   1\n                   2\n                   3\n                   4\n                   5</pre></div></div>"
},
{
"c": "import numpy as np\n\na = np.arange(6)\nprint(a)\nprint(a.reshape(2, 3))\nprint(a.reshape(3, 2))\nprint(a.reshape(6, 1))"
},
{
"h": "<p>Rows × columns must give the number of values. Here <code>2 × 3</code>, <code>3 × 2</code> and <code>6 × 1</code> all give 6. With <code>a.reshape(4, 2)</code> you get an error, because 4 × 2 is 8.</p><h3>Why do we need reshape?</h3><p>The numbers are often right, but a tool wants them in another shape. Three examples that you will meet:</p><div class=\"scroll\"><table><tr><th>You have</th><th>The tool wants</th><th>You write</th></tr><tr><td>the km of 4 cars: <code>(4,)</code></td><td>a table, one row for each car: <code>(4, 1)</code></td><td><code>km.reshape(4, 1)</code></td></tr><tr><td>a small image: <code>(2, 3)</code></td><td>one simple row of pixels: <code>(6,)</code></td><td><code>image.reshape(6)</code></td></tr><tr><td>14 days of sales: <code>(14,)</code></td><td>one row for each week: <code>(2, 7)</code></td><td><code>sales.reshape(2, 7)</code></td></tr></table></div><p>The first one is the most common. scikit-learn wants a table, even when you have only one feature. The second one is for a neural network that reads an image as one long row.</p><p>With the sales, you can now ask a question about each week:</p>"
},
{
"c": "import numpy as np\n\nsales = np.array([5, 3, 4, 6, 8, 9, 7,\n                  2, 4, 3, 5, 9, 12, 7])\nweeks = sales.reshape(2, 7)\nprint(weeks)\nprint(weeks[0])         # the first week\nprint(weeks[:, 6])      # the last day of each week"
},
{
"h": "<h3>What does -1 mean?</h3><p><code>-1</code> means \"find this size for me\". You give one size, and NumPy calculates the other one.</p>"
},
{
"c": "import numpy as np\n\na = np.arange(12)\nprint(a.reshape(3, -1).shape)    # 12 / 3 = 4 columns\nprint(a.reshape(-1, 6).shape)    # 12 / 6 = 2 rows\nprint(a.reshape(-1, 1).shape)    # 1 column, so 12 rows\nprint(a.reshape(-1).shape)       # one simple row"
},
{
"h": "<p>You can use only one <code>-1</code>.</p><p><code>(12,)</code> and <code>(12, 1)</code> are different. The first is a simple row of 12 numbers, the second is a table with one column.</p><h3>reshape does not change the old array</h3><p>It gives you a new array. If you do not save the result, you lose it.</p>"
},
{
"c": "import numpy as np\n\na = np.arange(6)\na.reshape(2, 3)          # the result is lost\nprint(a.shape)           # still (6,)\n\na = a.reshape(2, 3)      # the result is saved\nprint(a.shape)           # (2, 3)"
},
{
"h": "<h3>Choose with a condition</h3><p><code>p[p &gt; 7000]</code> means: \"from the prices, keep the values that are bigger than 7000\". This syntax is new, so read it in two parts, from the inside to the outside.</p><ol><li><code>p &gt; 7000</code> asks the question for <strong>each</strong> value. The answer is an array of True and False.</li><li><code>p[...]</code> keeps the values where the answer is True, and removes the others.</li></ol>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>p               9100    7700    6900\np &gt; 7000        True    True    False\np[p &gt; 7000]     9100    7700</pre></div></div>"
},
{
"h": "<p>It does the same thing as this loop:</p>"
},
{
"c": "import numpy as np\n\np = np.array([9100, 7700, 6900])\n\n# with a loop\nresult = []\nfor x in p:\n    if x > 7000:\n        result.append(x)\nprint(np.array(result))\n\n# the same thing in one line\nprint(p > 7000)\nprint(p[p > 7000])"
},
{
"h": "<p><code>p</code> does not change. You get a new array, with fewer values.</p><p>For two conditions, write <code>&amp;</code> for \"and\", <code>|</code> for \"or\", and <code>~</code> for \"not\". Put each condition between parentheses. The words <code>and</code>, <code>or</code> and <code>not</code> give an error here.</p>"
},
{
"c": "import numpy as np\n\np = np.array([9100, 7700, 6900, 4300])\nprint(p[(p > 5000) & (p < 8000)])      # between 5000 and 8000\nprint(p[(p < 5000) | (p > 9000)])      # very low or very high\nprint(p[~(p > 7000)])                  # not bigger than 7000"
}
],
"begin": "import numpy as np\n\ncars = np.array([[60000, 7700],\n                 [20000, 9100],\n                 [150000, 4300]])\n\n# write your code here\n",
"solved": [
{
"h": "<p>From the table of cars, take the prices of the cars with less than 100000 km.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What is the shape?</strong> (3, 2). Column 0 is km, column 1 is price.</li><li><strong>Which rows?</strong> The ones where column 0 is below 100000. This gives a True/False for each row.</li><li><strong>Which column?</strong> Column 1.</li><li><strong>Put it together:</strong> <code>cars[rows, column]</code>.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# each row is a car: km, price\ncars = np.array([[60000, 7700],\n                 [20000, 9100],\n                 [150000, 4300]])\n\n# True for each car with less than 100000 km\nlow_km = cars[:, 0] < 100000\n# look at the True and False\nprint(low_km)\n# the rows that are True, and only column 1 (the price)\nprint(cars[low_km, 1])"
}
],
"steps": [
{
"name": "Read the shape",
"starter": "import numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# write your code here\n",
"tests": "import numpy as np\nassert (n_students, n_columns) == (5, 3), f\"n_students should be 5 and n_columns should be 3, but they are {n_students} and {n_columns}.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# shape gives (rows, columns), so it fills the two names\nn_students, n_columns = students.shape\n# 5 students, 3 columns\nprint(n_students, n_columns)\n",
"text": [
{
"h": "<p><code>students.shape</code> gives two numbers: first the rows, then the columns. Put them in <code>n_students</code> and <code>n_columns</code>.</p><p>You can give two names at once. For example, <code>a, b = (7, 8)</code> puts 7 in <code>a</code> and 8 in <code>b</code>.</p>"
}
]
},
{
"name": "Take one row, then one number",
"starter": "import numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# write your code here\n",
"tests": "import numpy as np\nassert np.array_equal(second, [8, 11, 6]), f\"second should be [8 11 6], but it is {second}.\"\nassert np.array_equal(english, 9), f\"english should be 9, but it is {english}.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# counting starts at 0, so row 1 is the second student\nsecond = students[1]\n# row 2 is the third student, column 1 is english\nenglish = students[2, 1]\n# the full row\nprint(second)\n# only one number\nprint(english)\n",
"text": [
{
"h": "<p>Write <code>students[row, column]</code>. Counting starts at 0, so the second student is row 1.</p><ul><li><code>second</code>: the whole row of the second student</li><li><code>english</code>: the English grade of the third student</li></ul>"
}
]
},
{
"name": "Take one column",
"starter": "import numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# write your code here\n",
"tests": "import numpy as np\nassert np.array_equal(maths, [12, 8, 17, 6, 14]), f\"maths should be [12 8 17 6 14], but it is {maths}.\"\nassert np.array_equal(absences, [0, 6, 2, 8, 1]), f\"absences should be [0 6 2 8 1], but it is {absences}.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# the : takes all the rows, 0 takes the first column\nmaths = students[:, 0]\n# all the rows, and the last column\nabsences = students[:, 2]\n# one number for each student\nprint(maths)\n# one number for each student\nprint(absences)\n",
"text": [
{
"h": "<p>The sign <code>:</code> means \"all the rows\". Put the maths grades of all the students in <code>maths</code>, and the absences in <code>absences</code>.</p>"
}
]
},
{
"name": "Ask a question about each row",
"starter": "import numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# write your code here\n",
"tests": "import numpy as np\nassert np.shape(passed) == (5,), f\"passed needs one answer for each student, so the shape (5,), but it has {np.shape(passed)}.\"\nassert np.array_equal(passed, [True, False, True, False, True]), f\"passed should be [True False True False True], but it is {passed}.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# ask the question to the full maths column: True or False for each student\npassed = students[:, 0] >= 10\n# look at the True and False\nprint(passed)\n",
"text": [
{
"h": "<p>A condition on a column gives one True or False for each row. Create <code>passed</code>: is the maths grade 10 or more?</p>"
}
]
},
{
"name": "Keep some rows, and read another column",
"starter": "import numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\npassed = students[:, 0] >= 10\n\n# write your code here\n",
"tests": "import numpy as np\nassert np.shape(english_passed) != (3, 3), \"You kept the right rows, but with all the columns. Choose the English column too.\"\nassert np.array_equal(english_passed, [15, 9, 10]), f\"english_passed should be [15 9 10], but it is {english_passed}.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# columns: maths, english, absences\nstudents = np.array([[12, 15, 0],\n                     [8, 11, 6],\n                     [17, 9, 2],\n                     [6, 13, 8],\n                     [14, 10, 1]])\n\n# ask the question to the full maths column: True or False for each student\npassed = students[:, 0] >= 10\n\n# keep the rows that are True, and read their english grade\nenglish_passed = students[passed, 1]\n# the english grades of the students who passed maths\nprint(english_passed)\n",
"text": [
{
"h": "<p>This is the most difficult idea. The question uses one column, and the values come from another one. Write <code>table[question, column]</code>: the question chooses the rows.</p><p>Create <code>english_passed</code>: the English grades of the students who have 10 or more in maths.</p>"
}
]
},
{
"name": "Turn a simple row into a table",
"starter": "import numpy as np\n\npoints = np.array([5, 8, 2])\n\n# write your code here\n",
"tests": "import numpy as np\nassert np.shape(column) == (3, 1), f\"column should have the shape (3, 1), but it has {np.shape(column)}.\"\nassert np.array_equal(column, [[5], [8], [2]]), f\"column must keep the same numbers, but it is {column}.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# a simple row of 3 numbers\npoints = np.array([5, 8, 2])\n\n# 1 column, and NumPy finds the number of rows alone\ncolumn = points.reshape(-1, 1)\n# each number is now on its own row\nprint(column)\n# 3 rows, 1 column\nprint(column.shape)\n",
"text": [
{
"h": "<p><code>points</code> has the shape (3,). Make <code>column</code> from it, with the shape (3, 1): 3 rows and 1 column. Use <code>reshape</code>, and let <code>-1</code> find the number of rows.</p>"
}
]
},
{
"name": "Put everything together",
"starter": "import numpy as np\n\n# columns: size, rooms, price\nhouses = np.array([[50, 2, 600],\n                   [120, 5, 1500],\n                   [80, 3, 900],\n                   [95, 4, 1100],\n                   [40, 1, 450],\n                   [150, 6, 2100]])\n\n# write your code here\n",
"tests": "import numpy as np\nassert (n_houses, n_columns) == (6, 3), f\"n_houses should be 6 and n_columns should be 3, but they are {n_houses} and {n_columns}.\"\nassert np.array_equal(rooms, [2, 5, 3, 4, 1, 6]), f\"rooms should be [2 5 3 4 1 6], but it is {rooms}.\"\nassert np.array_equal(big_prices, [1500, 1100, 2100]), f\"big_prices should be [1500 1100 2100], but it is {big_prices}.\"\nassert np.shape(size_column) == (6, 1), f\"size_column should have the shape (6, 1), but it has {np.shape(size_column)}.\"\nassert np.array_equal(size_column[:, 0], [50, 120, 80, 95, 40, 150]), \"size_column must contain the sizes.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# columns: size, rooms, price\nhouses = np.array([[50, 2, 600],\n                   [120, 5, 1500],\n                   [80, 3, 900],\n                   [95, 4, 1100],\n                   [40, 1, 450],\n                   [150, 6, 2100]])\n\n# how many rows, how many columns\nn_houses, n_columns = houses.shape\n# all the rows, and only the column of rooms\nrooms = houses[:, 1]\n# the rows with a size above 90, and only their price\nbig_prices = houses[houses[:, 0] > 90, 2]\n# the sizes, turned into one column\nsize_column = houses[:, 0].reshape(-1, 1)\n\n# 6 houses, 3 columns\nprint(n_houses, n_columns)\n# one number for each house\nprint(rooms)\n# only the big houses\nprint(big_prices)\n# one size on each row\nprint(size_column)\n",
"text": [
{
"h": "<p>Now a new table, with the price in thousands of dirhams. Create:</p><ul><li><code>n_houses</code> and <code>n_columns</code>, taken from the shape</li><li><code>rooms</code>: the whole column of rooms</li><li><code>big_prices</code>: the prices of the houses with a size above 90</li><li><code>size_column</code>: the sizes as a table with one column</li></ul>"
}
]
},
{
"name": "Reshape: from one row to a table",
"starter": "import numpy as np\n\nsales = np.array([3, 5, 2, 8, 4, 4, 6, 9, 1, 7, 5, 10])\n\n# write your code here\n",
"tests": "import numpy as np\nassert np.shape(days) == (3, 4), f\"days should have the shape (3, 4), but it has {np.shape(days)}.\"\nassert np.array_equal(days, [[3, 5, 2, 8], [4, 4, 6, 9], [1, 7, 5, 10]]), f\"days must keep the same numbers in the same order, but it is {days}.\"\nassert np.array_equal(second_day, [4, 4, 6, 9]), f\"second_day should be [4 4 6 9], but it is {second_day}.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# 12 numbers in one row\nsales = np.array([3, 5, 2, 8, 4, 4, 6, 9, 1, 7, 5, 10])\n\n# the same 12 numbers, in 3 rows of 4\ndays = sales.reshape(3, 4)\n# row 1 is the second day\nsecond_day = days[1]\n# look at the table\nprint(days)\n# the 4 sales of this day\nprint(second_day)\n",
"text": [
{
"h": "<p>A shop writes its sales for 3 days, 4 numbers each day, in one long row. Create:</p><ul><li><code>days</code>: a table with one row for each day</li><li><code>second_day</code>: the 4 numbers of the second day</li></ul><p>Before you run it, write the table on paper.</p>"
}
]
},
{
"name": "Reshape: an image as one row",
"starter": "import numpy as np\n\nimage = np.array([[0, 50, 100],\n                  [150, 200, 250]])\n\n# write your code here\n",
"tests": "import numpy as np\nassert np.shape(flat) == (6,), f\"flat should have the shape (6,), but it has {np.shape(flat)}.\"\nassert np.array_equal(flat, [0, 50, 100, 150, 200, 250]), f\"flat must keep the same numbers in the same order, but it is {flat}.\"\nassert np.shape(back) == (2, 3), f\"back should have the shape (2, 3), but it has {np.shape(back)}.\"\nassert np.array_equal(back, image), f\"back should be the same as image, but it is {back}.\"\n",
"answer": "# NumPy, for the arrays\nimport numpy as np\n\n# 2 rows and 3 columns of pixels\nimage = np.array([[0, 50, 100],\n                  [150, 200, 250]])\n\n# all the pixels in one row\nflat = image.reshape(-1)\n# the same pixels in the old shape\nback = flat.reshape(2, 3)\n# 6 numbers in one row\nprint(flat)\n# the image is back\nprint(back)\n",
"text": [
{
"h": "<p>This small image has 2 rows and 3 columns of pixels. Create:</p><ul><li><code>flat</code>: all the pixels in one simple row, with the shape (6,)</li><li><code>back</code>: made from <code>flat</code>, with the shape of the image again</li></ul>"
}
]
}
],
"starter": "import numpy as np\n\ncars = np.array([[60000, 7700, 4],\n                 [20000, 9100, 1],\n                 [150000, 4300, 9],\n                 [110000, 5700, 7]])\n\n# write your code here\n",
"tests": "import numpy as np\nassert (n_cars, n_columns) == (4, 3), \"n_cars should be 4 and n_columns should be 3.\"\nassert np.array_equal(ages, [4, 1, 9, 7]), f\"ages should be [4 1 9 7], but it is {ages}.\"\nassert np.array_equal(old_prices, [4300, 5700]), f\"old_prices should be [4300 5700], but it is {old_prices}.\"\nassert np.shape(km_column) == (4, 1), f\"km_column should have the shape (4, 1), but it has {np.shape(km_column)}.\"\nassert km_column[2, 0] == 150000, \"km_column must contain the km.\"\n",
"practice": [
{
"h": "<p>You have a table with 4 cars. The columns are km, price and age. Create:</p><ul><li><code>n_cars</code> and <code>n_columns</code>, taken from the shape</li><li><code>ages</code>: the whole age column</li><li><code>old_prices</code>: the prices of the cars that are more than 5 years old</li><li><code>km_column</code>: the km as a table with one column, so its shape is (4, 1)</li></ul>"
}
],
"hints": [
"<code>cars.shape</code> is a tuple, so you can write <code>n_cars, n_columns = cars.shape</code>.",
"<code>cars[:, 2] &gt; 5</code> tells you which rows to keep.",
"Take the km column, then use <code>reshape(-1, 1)</code>."
],
"quiz": [
{
"q": "An array of cars has the shape <code>(100, 3)</code>. What does it mean?",
"right": "100 cars with 3 features",
"wrong": [
"3 cars with 100 features",
"300 cars"
],
"see": 1,
"why": "The shape is (rows, columns). One row is one example."
},
{
"q": "An array has 6 numbers. What is the shape of <code>a.reshape(-1, 1)</code>?",
"right": "<code>(6, 1)</code>",
"wrong": [
"<code>(1, 6)</code>",
"<code>(6,)</code>"
],
"see": 4,
"why": "-1 means \"find this size for me\". With one column, there must be 6 rows."
},
{
"q": "<code>p = np.array([9100, 7700, 6900])</code>. What is <code>p[p &gt; 7000]</code>?",
"right": "the values 9100 and 7700",
"wrong": [
"True, True, False",
"the positions 0 and 1"
],
"see": 6,
"why": "<code>p &gt; 7000</code> gives True or False, and <code>p[...]</code> keeps the True ones."
}
],
"summary": [
{
"h": "<p>An array is a grid of numbers of the same type. The shape tells its size, and most bugs in AI are shape bugs.</p><h3>What to remember</h3><ul><li>The shape is (rows, columns). One row is one example, and one column is one feature.</li><li><code>a[0, 1]</code> is row 0, column 1. <code>a[:, 1]</code> is the full column 1.</li><li><code>a[a &gt; 7000]</code> keeps only the values over 7000.</li><li><code>reshape</code> puts the same numbers in other rows and columns. It gives a new result, and <code>a</code> does not change. <code>-1</code> means \"find this size for me\".</li></ul>"
}
]
},
"ft_linear_regression::Data tools::Vectorized operations": {
"level": 3,
"overview": [
{
"h": "<p><strong>Vectorized</strong> means: do the operation on the whole array at once, without writing a loop. NumPy runs the loop for you in compiled C code, so it is much faster, and the code is closer to the maths.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>A model repeats the same small calculation very many times. With 10,000 cars and 1000 rounds of training, you compute 10 million errors. In a Python loop, each number is slow, so you wait minutes. With NumPy, you wait less than one second.</p><p>There is a second reason: the code looks like the maths. \"The mean of the squared errors\" becomes <code>(error ** 2).mean()</code>. Less code means fewer bugs.</p><h3>No loop needed</h3>"
},
{
"c": "import numpy as np\n\nkm = np.array([20000, 60000, 150000])\nprices = 10000 - 0.04 * km      # done for every car\nprint(prices)"
},
{
"h": "<p>With a Python list, <code>[1, 2] * 2</code> gives <code>[1, 2, 1, 2]</code>. With an array, each number is multiplied.</p><h3>Two arrays: position by position</h3>"
},
{
"c": "import numpy as np\n\nreal = np.array([9100, 7700, 4300])\nguess = np.array([9200, 7600, 4000])\nerror = guess - real\nprint(error)\nprint(error ** 2)"
},
{
"h": "<h3>From many values to one</h3>"
},
{
"c": "import numpy as np\n\na = np.array([3.0, 5.0, 10.0])\nprint(a.sum(), a.mean(), a.max(), a.std())\n\ntable = np.array([[1, 2], [3, 4]])\nprint(table.sum(axis=0))   # down each column\nprint(table.sum(axis=1))   # across each row"
},
{
"h": "<p><strong>New syntax:</strong> <code>a.sum()</code> works on all the values. With <code>axis=0</code> or <code>axis=1</code>, you get one result for each column, or for each row.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>[1  2]    axis=1 -&gt;  3      (1 + 2)\n[3  4]    axis=1 -&gt;  7      (3 + 4)\n\naxis=0:\n 4  6                       (1 + 3) and (2 + 4)</pre></div></div>"
},
{
"h": "<p>A way to remember: <code>axis=0</code> makes the rows disappear, and <code>axis=1</code> makes the columns disappear.</p><h3>How much faster?</h3>"
},
{
"c": "import numpy as np, time\n\na = np.arange(1_000_000, dtype=float)\n\nt = time.perf_counter()\ntotal = 0.0\nfor x in a:\n    total += x * x\nloop = time.perf_counter() - t\n\nt = time.perf_counter()\ntotal = (a * a).sum()\nfast = time.perf_counter() - t\n\nprint(f\"loop {loop:.3f} s, NumPy {fast:.4f} s, {loop / fast:.0f} times faster\")"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>1_000_000</code> is the number 1000000. The <code>_</code> only makes it easier to read.</li><li><code>dtype=float</code> says which type the numbers have.</li><li><code>time.perf_counter()</code> gives the time now, in seconds. Read it before and after, and subtract: you know how long the code took.</li></ul><h3>From a loop to one line</h3><p>Take the loop, and ask: \"what do I do to <strong>each</strong> value?\" Then write it one time, for the whole array.</p>"
},
{
"c": "import numpy as np\n\nkm = np.array([20000, 60000, 150000])\n\n# with a loop\nresult = []\nfor x in km:\n    result.append(x / 1000)\nprint(result)\n\n# without a loop: the same thing for the whole array\nprint(km / 1000)"
},
{
"h": "<h3>When do you use it?</h3><div class=\"scroll\"><table><tr><th>You want</th><th>You write</th></tr><tr><td>to change every value</td><td><code>km / 1000</code></td></tr><tr><td>to combine two arrays, position by position</td><td><code>guess - real</code></td></tr><tr><td>one number from all the values</td><td><code>error.mean()</code></td></tr><tr><td>one number for each column</td><td><code>table.mean(axis=0)</code></td></tr><tr><td>to count the values that match a condition</td><td><code>(km &gt; 100000).sum()</code></td></tr></table></div><p>Keep a normal loop when each round needs the result of the round before. The rounds of a training are like this: round 2 needs the parameters of round 1. But <strong>inside</strong> the round, there is no loop over the cars.</p>"
}
],
"begin": "import numpy as np\n\nreal = np.array([9100, 7700, 4300])\nguess = np.array([9200, 7600, 4000])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Compute the average of the squared errors between guesses and real prices, without a loop.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Write the maths in words:</strong> subtract, square, average.</li><li><strong>Each word is one operation</strong> on a whole array: <code>-</code>, <code>** 2</code>, <code>.mean()</code>.</li><li><strong>Check the shapes:</strong> both arrays have the same length, so they match position by position.</li><li><strong>Check by hand:</strong> errors 100, −100, −300. Squares 10000, 10000, 90000. The average is 36666.67.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the real prices\nreal = np.array([9100, 7700, 4300])\n# the guesses of the model\nguess = np.array([9200, 7600, 4000])\n\n# subtract, square, then take the average, all without a loop\nmse = ((guess - real) ** 2).mean()\n# print it with 2 numbers after the dot\nprint(round(mse, 2))"
},
{
"h": "<p>You have just written the cost function of your project in one line.</p>"
}
],
"starter": "import numpy as np\n\ndef slow(km, price, t0, t1):\n    total = 0\n    for i in range(len(km)):\n        total += (t0 + t1 * km[i] - price[i]) * km[i]\n    return total / len(km)\n\n\ndef fast(km, price, t0, t1):\n    pass   # no loop here\n\n\nkm = np.array([1.0, 2.0, 3.0])\nprice = np.array([2.0, 4.0, 9.0])\nprint(slow(km, price, 1, 1))\nprint(fast(km, price, 1, 1))\n",
"tests": "import numpy as np, inspect, ast\nk, p = np.array([1.0, 2.0, 3.0]), np.array([2.0, 4.0, 9.0])\nr = fast(k, p, 1, 1)\nassert r is not None, \"fast returns nothing yet.\"\nassert abs(r - slow(k, p, 1, 1)) < 1e-9, f\"fast gives {r}, but slow gives {slow(k, p, 1, 1)}.\"\nrng = np.random.default_rng(0); k, p = rng.random(50), rng.random(50)\nassert abs(fast(k, p, .3, -2) - slow(k, p, .3, -2)) < 1e-9, \"The two functions differ on other data.\"\nf = [n for n in ast.walk(ast.parse(code)) if isinstance(n, ast.FunctionDef) and n.name == \"fast\"][0]\nassert not any(isinstance(n, (ast.For, ast.While, ast.comprehension)) for n in ast.walk(f)), \"Remove the loop from fast.\"\n",
"practice": [
{
"h": "<p>Rewrite this function without any loop. It must return the same results.</p>"
}
],
"hints": [
"<code>t0 + t1 * km</code> gives all the predictions at once.",
"Multiply the errors by <code>km</code>, position by position, then take the mean."
],
"quiz": [
{
"q": "What is <code>np.array([1, 2]) * 2</code>?",
"right": "<code>[2, 4]</code>",
"wrong": [
"<code>[1, 2, 1, 2]</code>",
"an error"
],
"see": 1,
"why": "An array multiplies each number. A Python list would repeat itself."
},
{
"q": "A table has the shape (3, 2). What is the shape of <code>table.sum(axis=0)</code>?",
"right": "<code>(2,)</code>",
"wrong": [
"<code>(3,)</code>",
"<code>(3, 2)</code>"
],
"see": 3,
"why": "<code>axis=0</code> makes the rows disappear: one sum per column stays."
},
{
"q": "Why is a vectorized operation faster than your loop?",
"right": "the loop runs in compiled C code",
"wrong": [
"NumPy skips some of the values",
"the numbers become smaller"
],
"see": 4,
"why": "There is still a loop, but not a slow Python one."
}
],
"summary": [
{
"h": "<p>Do the operation on the full array at once. You write no loop: NumPy runs a fast one for you.</p><h3>What to remember</h3><ul><li><code>a * 2</code> changes each number. <code>a + b</code> adds the numbers at the same position.</li><li><code>axis=0</code> goes down and gives one result for each <strong>column</strong>. <code>axis=1</code> goes across and gives one result for each <strong>row</strong>.</li><li>The axis that you write is the one that disappears: (3, 2) with <code>axis=0</code> gives (2,).</li></ul>"
}
]
},
"ft_linear_regression::Data tools::Broadcasting": {
"level": 3,
"overview": [
{
"h": "<p><strong>Broadcasting</strong> is the rule NumPy follows when two arrays have <strong>different shapes</strong>. It stretches the smaller one, without copying it in memory, so that both match.</p><p>You already used it: <code>km * 2</code> stretches the number 2 to the size of <code>km</code>.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>You have a table with 1000 cars and 2 columns, and you want to subtract the mean of each column. The table has the shape (1000, 2), and the means have the shape (2,). Without broadcasting, you must write a loop, or copy the means 1000 times. With it, you write <code>table - means</code>.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>table (3, 2)     means (2,)        what NumPy does\n\n1  10            2  20             1-2  10-20        -1  -10\n2  20      -                  =    2-2  20-20    =    0    0\n3  30                              3-2  30-20         1   10</pre></div></div>"
},
{
"h": "<p>The row of means is used again for each row of the table.</p><h3>The rule</h3><p>Write the two shapes one under the other, <strong>aligned on the right</strong>. Each pair must be equal, or one of them must be 1. A missing number counts as 1.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>table   (3, 2)\nrow        (2)   -&gt;  OK, the row is repeated 3 times\n\ntable   (3, 2)\ncolumn  (3, 1)   -&gt;  OK, the column is repeated 2 times\n\ntable   (3, 2)\nother      (3)   -&gt;  ERROR, 2 and 3 do not match</pre></div></div>"
},
{
"h": "<h3>Subtract something from each column</h3>"
},
{
"c": "import numpy as np\n\ntable = np.array([[1, 10], [2, 20], [3, 30]])\nmeans = table.mean(axis=0)\nprint(means, means.shape)\nprint(table - means)       # (3, 2) with (2,)"
},
{
"h": "<h3>Subtract something from each row</h3><p>Here you need a column with the shape (3, 1). <code>keepdims=True</code> keeps this shape for you.</p>"
},
{
"c": "import numpy as np\n\ntable = np.array([[1, 10], [2, 20], [3, 30]])\nrow_max = table.max(axis=1, keepdims=True)\nprint(row_max.shape)\nprint(table / row_max)"
},
{
"h": "<h3>The dangerous case</h3><p>No error, but the wrong answer. A (3,) and a (3, 1) make a (3, 3).</p>"
},
{
"c": "import numpy as np\n\nreal = np.array([1, 2, 3])\nguess = np.array([[1], [2], [3]])\nprint((guess - real).shape)     # you wanted 3 numbers, you have 9\nprint(guess - real)"
},
{
"h": "<p>If your error has a strange shape, this is almost always the reason. Print the shapes.</p><h3>When do you use it?</h3><p>You will meet it in almost every project, often without seeing it:</p><ul><li><strong>Prepare the data:</strong> subtract the mean of each column, and divide by its std.</li><li><strong>In a neural network:</strong> <code>X @ W + b</code> adds the same row <code>b</code> to every example.</li><li><strong>With images:</strong> divide each color by its own number. An image (224, 224, 3) works with an array (3,).</li><li><strong>With probabilities:</strong> divide each row by its total, so the row adds up to 1.</li></ul><p>Before you write the line, ask: \"do I want one number per <strong>column</strong>, or one number per <strong>row</strong>?\" Per column: the shape (columns,) works directly. Per row: you need the shape (rows, 1).</p>"
}
],
"begin": "import numpy as np\n\ntable = np.array([[60000, 4], [20000, 1], [100000, 7]], dtype=float)\n\n# write your code here\n",
"solved": [
{
"h": "<p>Center a table: subtract from each column its own average, so every column then has an average of 0.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>One average per column</strong> means <code>axis=0</code>. For a (3, 2) table this gives (2,).</li><li><strong>Do the shapes match?</strong> (3, 2) with (2,): on the right, 2 and 2 are equal. Yes.</li><li><strong>Check:</strong> the average of each new column must be 0.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a table with 3 rows and 2 columns\ntable = np.array([[60000, 4], [20000, 1], [100000, 7]], dtype=float)\n# axis=0 gives one average for each column, and we subtract it from each row\ncentered = table - table.mean(axis=0)\n\n# print the new table\nprint(centered)\n# check: each average is now 0\nprint(centered.mean(axis=0))"
}
],
"starter": "import numpy as np\n\ngrades = np.array([[10.0, 12.0, 8.0],\n                   [15.0, 5.0, 20.0]])\n\n# write your code here\n",
"tests": "import numpy as np\nassert np.allclose(bonus, [[11, 14, 8], [16, 7, 20]]), f\"bonus is not right yet:\\n{bonus}\"\nassert np.shape(share) == (2, 3), f\"share should have the shape (2, 3), but it has {np.shape(share)}.\"\nassert np.allclose(np.sum(share, axis=1), 1), \"Each row of share must add up to 1.\"\nassert np.allclose(share[0], [1/3, .4, 8/30]), \"share is not right yet.\"\n",
"practice": [
{
"h": "<p>Each row is a student and each column is an exam. Create:</p><ul><li><code>bonus</code>: add 1 point to exam 0, 2 points to exam 1 and 0 to exam 2, for all students</li><li><code>share</code>: divide each grade by the <strong>total of its own row</strong>, so every row then adds up to 1</li></ul>"
}
],
"hints": [
"For <code>bonus</code>, add the array <code>np.array([1, 2, 0])</code>. Its shape (3,) matches the 3 columns.",
"For <code>share</code>, you need one total per row, with the shape (2, 1). Use <code>sum(axis=1, keepdims=True)</code>."
],
"quiz": [
{
"q": "Can NumPy add the shapes (3, 2) and (2,)?",
"right": "yes, the row is repeated 3 times",
"wrong": [
"no, they have different sizes",
"yes, but the result has the shape (2,)"
],
"see": 1,
"why": "Align the shapes on the right: 2 and 2 are equal, and a missing number counts as 1."
},
{
"q": "You want to subtract the maximum of each row. What does <code>keepdims=True</code> give you?",
"right": "a column with the shape (3, 1)",
"wrong": [
"a row with the shape (3,)",
"a copy of the table"
],
"see": 3,
"why": "With (3, 1), each maximum meets its own row."
},
{
"q": "<code>real</code> has the shape (3,) and <code>guess</code> has the shape (3, 1). What is the shape of <code>guess - real</code>?",
"right": "(3, 3), without any error",
"wrong": [
"(3,)",
"NumPy stops with an error"
],
"see": 4,
"why": "This is the dangerous case: the result looks normal, but it is wrong. Print the shapes."
}
],
"summary": [
{
"h": "<p>When two shapes are different, NumPy uses the small one again and again until it fits the big one. So you do not write a loop.</p><h3>What to remember</h3><ul><li>A <strong>row</strong> must have one number for each <strong>column</strong> of the table: (3, 2) with (2,).</li><li>A <strong>column</strong> must have one number for each <strong>row</strong> of the table: (3, 2) with (3, 1).</li><li>One number alone always works, like <code>table + 10</code>.</li><li>To check: align the shapes on the right. Each pair must be equal, or one of them must be 1.</li><li>(3,) with (3, 1) gives (3, 3) and no error. Print the shapes when a result looks strange.</li></ul>"
}
]
},
"ft_linear_regression::Data tools::Pandas DataFrame": {
"level": 3,
"overview": [
{
"h": "<p>A <strong>DataFrame</strong> is a table with names on its columns, like a spreadsheet in Python. <strong>Pandas</strong> reads a CSV in one line, finds missing values, and filters and sorts rows.</p><p>NumPy is for maths. Pandas is for real data with names and holes.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>In NumPy, a column is a number: <code>cars[:, 1]</code>. After a week, you do not remember what column 1 is. In pandas you write <code>df[&quot;price&quot;]</code>, and everybody understands.</p><p>Also, a NumPy array wants the same type everywhere. A real file has names, dates, numbers and empty places in the same table. Pandas accepts all of them.</p><h3>Load and look</h3><p>Do this first with every new dataset.</p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"cars.csv\")\nprint(df.head(3))        # the first 3 rows\nprint(df.shape)\nprint(df.describe())     # count, mean, min, max..."
},
{
"h": "<h3>Take columns and rows</h3>"
},
{
"c": "import pandas as pd\ndf = pd.read_csv(\"cars.csv\")\n\nprint(df[\"price\"].mean())            # one column\nprint(df[df[\"km\"] < 50000])          # rows that match a condition\nprint(df.loc[0, \"price\"])            # row 0, column price"
},
{
"h": "<p>The second line is new syntax. <code>df[&quot;km&quot;] &lt; 50000</code> gives True or False for each row, and <code>df[...]</code> keeps the rows with True. It is the same idea as <code>p[p &lt; 7000]</code> in NumPy, but you keep whole rows.</p><p><code>df.loc[0, &quot;price&quot;]</code> takes one value: first the row, then the name of the column.</p><h3>Add a column and sort</h3>"
},
{
"c": "import pandas as pd\ndf = pd.read_csv(\"cars.csv\")\n\ndf[\"price_per_1000km\"] = df[\"price\"] / (df[\"km\"] / 1000)\nprint(df.sort_values(\"price_per_1000km\").head(3))"
},
{
"h": "<p><strong>New syntax:</strong> if you write <code>df[&quot;new name&quot;] = ...</code> with a name that does not exist, pandas creates the column. The calculation is done for each row, without a loop, like in NumPy.</p><h3>Missing values</h3><p>Real data has holes. Pandas shows them as <code>NaN</code>. You can drop those rows or fill the holes.</p>"
},
{
"c": "import pandas as pd\n\ndf = pd.DataFrame({\"km\": [10, None, 30], \"price\": [5, 6, 7]})\nprint(df.isna().sum())               # how many holes per column\nprint(df.dropna())\nprint(df[\"km\"].fillna(df[\"km\"].mean()))"
},
{
"h": "<p><strong>New syntax:</strong> you often see several operations in a row, joined by points. Read them from the left to the right:</p><ul><li><code>df.isna()</code> makes a table of True and False: is this place empty? Then <code>.sum()</code> counts the True values in each column.</li><li><code>df[&quot;km&quot;].fillna(...)</code> fills the holes of the column. The value to put in the holes is between the parentheses, so Python calculates it first: <code>df[&quot;km&quot;].mean()</code>.</li></ul><h3>Go to NumPy</h3>"
},
{
"c": "import pandas as pd\ndf = pd.read_csv(\"cars.csv\")\nkm = df[\"km\"].to_numpy(dtype=float)\nprint(type(km), km.shape)"
},
{
"h": "<h3>One answer for each group</h3><p>Many questions look like \"what is the mean price <strong>for each</strong> city?\". This is <code>groupby</code>: make groups, take a column, calculate one number per group.</p>"
},
{
"c": "import pandas as pd\n\ndf = pd.DataFrame({\"city\": [\"Rabat\", \"Fes\", \"Rabat\", \"Fes\", \"Rabat\"],\n                   \"price\": [900, 500, 1100, 700, 1000]})\nprint(df.groupby(\"city\")[\"price\"].mean())\nprint(df[\"city\"].value_counts())       # how many rows per city"
},
{
"h": "<p>Read <code>df.groupby(&quot;city&quot;)[&quot;price&quot;].mean()</code> in three steps: make one group for each city, take the price column, calculate the mean of each group.</p><h3>When do you use pandas, and when NumPy?</h3><div class=\"scroll\"><table><tr><th>What you do</th><th>Tool</th></tr><tr><td>read a CSV, look at it, find the holes</td><td>pandas</td></tr><tr><td>filter, sort, make groups</td><td>pandas</td></tr><tr><td>calculate with matrices, train a model by hand</td><td>NumPy</td></tr><tr><td>give the data to a model</td><td>go from pandas to NumPy with <code>to_numpy()</code></td></tr></table></div><p>So the normal road is: file → pandas → clean → NumPy → model.</p>"
}
],
"begin": "import pandas as pd\n\ndf = pd.read_csv(\"cars.csv\")\n\n# write your code here\n",
"solved": [
{
"h": "<p>In <code>cars.csv</code>, what is the average price of the cars with more than 100000 km?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Which rows?</strong> km above 100000. This is a condition on a column.</li><li><strong>Which column?</strong> price.</li><li><strong>What to compute?</strong> The mean.</li><li><strong>Read the code as a sentence:</strong> in df, the rows where km &gt; 100000, the price column, the mean.</li></ol>"
}
],
"solution": [
{
"c": "# Pandas, for the tables\nimport pandas as pd\n\n# read the file into a table\ndf = pd.read_csv(\"cars.csv\")\n# keep only the rows where km is more than 100000\nhigh_km = df[df[\"km\"] > 100000]\n# look at these rows\nprint(high_km)\n# the average of their prices\nprint(high_km[\"price\"].mean())"
}
],
"starter": "import pandas as pd\n\ndf = pd.read_csv(\"cars.csv\")\n\n# write your code here\n",
"tests": "assert n == 10, f\"n should be 10, but it is {n}.\"\nassert cheapest_km == 180000, f\"cheapest_km should be 180000, but it is {cheapest_km}.\"\nassert \"expensive\" in df.columns, \"Add the column expensive to df.\"\nassert int(df[\"expensive\"].sum()) == 5 and bool(df[\"expensive\"].iloc[0]) is True, \"The column expensive is not right yet. Compare each price with the average price.\"\nassert n_expensive == 5, f\"n_expensive should be 5, but it is {n_expensive}.\"\n",
"practice": [
{
"h": "<p>Use <code>cars.csv</code> again.</p><ul><li><code>n</code>: the number of cars</li><li><code>cheapest_km</code>: the km of the car with the lowest price</li><li>a new column <code>df[&quot;expensive&quot;]</code>: True when the price is above the average price</li><li><code>n_expensive</code>: how many cars are expensive</li></ul>"
}
],
"hints": [
"<code>len(df)</code> gives the number of rows.",
"<code>df[&quot;price&quot;].idxmin()</code> gives the row number of the lowest price. Then use <code>df.loc[row, &quot;km&quot;]</code>.",
"A True counts as 1, so <code>sum()</code> on a True/False column counts the True values."
],
"quiz": [
{
"q": "You receive a new CSV. What do you do first?",
"right": "load it and look at <code>head</code>, <code>shape</code> and <code>describe</code>",
"wrong": [
"train a model on it",
"convert it to NumPy"
],
"see": 1,
"why": "Always look at a new dataset before anything else."
},
{
"q": "What does <code>df[df[&quot;km&quot;] &lt; 50000]</code> give?",
"right": "the rows with less than 50000 km",
"wrong": [
"the column <code>km</code>",
"True or False for each row"
],
"see": 2,
"why": "The condition gives True or False, and <code>df[...]</code> keeps the True rows."
},
{
"q": "What is <code>NaN</code> in a DataFrame?",
"right": "a missing value",
"wrong": [
"the number zero",
"a text"
],
"see": 4,
"why": "Drop the row or fill the hole before you train."
}
],
"summary": [
{
"h": "<p>A DataFrame is a table with names on its columns. Use Pandas to load, look at, filter and clean real data.</p><h3>What to remember</h3><ul><li>Look at each new dataset first: <code>head()</code>, <code>shape</code>, <code>describe()</code>.</li><li><code>df[&quot;km&quot;]</code> is one column. <code>df[df[&quot;km&quot;] &lt; 50000]</code> keeps the rows where the condition is true.</li><li><code>NaN</code> is a missing value. Drop the row or fill the hole before the training.</li></ul>"
}
]
},
"ft_linear_regression::Data tools::Matplotlib: scatter and line plots": {
"level": 2,
"overview": [
{
"h": "<p><strong>Matplotlib</strong> draws charts. Always look at your data before you train a model: a chart shows in one second if there is a line in it, or a value that makes no sense.</p><ul><li><strong>scatter:</strong> one point per example. For data.</li><li><strong>plot:</strong> points connected by a line. For a model or for something that changes over time.</li></ul>"
}
],
"course": [
{
"h": "<h3>A scatter plot</h3>"
},
{
"c": "import matplotlib.pyplot as plt\n\nkm = [20000, 60000, 90000, 150000]\nprice = [9100, 7700, 6350, 4300]\n\nplt.scatter(km, price)\nplt.xlabel(\"Mileage (km)\")\nplt.ylabel(\"Price\")\nplt.title(\"Cars\")\nplt.show()"
},
{
"h": "<p>Always name the axes. A chart without names means nothing to the person who reads it.</p><h3>Data and model together</h3><p>Call two drawing functions before <code>show()</code>, and they share the same chart.</p>"
},
{
"c": "import numpy as np\nimport matplotlib.pyplot as plt\n\nkm = np.array([20000, 60000, 90000, 150000])\nprice = np.array([9100, 7700, 6350, 4300])\n\nline_x = np.linspace(0, 160000, 50)\nline_y = 9900 - 0.037 * line_x\n\nplt.scatter(km, price, label=\"cars\")\nplt.plot(line_x, line_y, color=\"red\", label=\"model\")\nplt.legend()\nplt.show()"
},
{
"h": "<h3>Two charts side by side</h3>"
},
{
"c": "import matplotlib.pyplot as plt\n\nfig, (left, right) = plt.subplots(1, 2, figsize=(8, 3))\nleft.scatter([1, 2, 3], [3, 2, 1])\nleft.set_title(\"data\")\nright.plot([100, 40, 15, 8, 5])\nright.set_title(\"error\")\nplt.show()"
},
{
"h": "<p><strong>New syntax:</strong> <code>plt.subplots(1, 2)</code> makes 1 row with 2 charts. It gives back two things: the full picture (<code>fig</code>) and the two charts. <code>fig, (left, right) = ...</code> takes them apart, and gives a name to each chart. <code>figsize=(8, 3)</code> is the size: width, then height.</p><p>With one chart you write <code>plt.title(...)</code>. With several charts, you say which one: <code>left.set_title(...)</code>.</p><h3>Save it</h3><p>In a program on your computer, <code>plt.savefig(&quot;cars.png&quot;)</code> saves the chart. Call it <strong>before</strong> <code>plt.show()</code>.</p>"
}
],
"begin": "import matplotlib.pyplot as plt\n\nerror = 100\n\n# write your code here\n",
"solved": [
{
"h": "<p>Draw the error of a model during training. It starts at 100 and loses 10% at each step, for 30 steps.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What goes on each axis?</strong> The step on x, the error on y.</li><li><strong>Scatter or line?</strong> It changes over time, so a line.</li><li><strong>Prepare the data first,</strong> then draw. Do not mix the two.</li><li><strong>What should I see?</strong> A curve that falls quickly, then slowly.</li></ol>"
}
],
"solution": [
{
"c": "# to draw charts\nimport matplotlib.pyplot as plt\n\n# the list for the chart\nerrors = []\n# the error at the start\nerror = 100\n# 30 steps\nfor step in range(30):\n    # keep the error of this step\n    errors.append(error)\n    # it loses 10%, so 90% stays\n    error = error * 0.9\n\n# draw a line with all the errors\nplt.plot(errors)\n# the name of the axis at the bottom\nplt.xlabel(\"Step\")\n# the name of the axis on the left\nplt.ylabel(\"Error\")\n# show the chart\nplt.show()"
},
{
"h": "<p>With only one list, <code>plot</code> uses 0, 1, 2... for x.</p>"
}
],
"starter": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"cars.csv\")\n\n# write your code here\n\nplt.show()\n",
"tests": "import matplotlib.pyplot as plt, numpy as np\nassert plt.get_fignums(), \"There is no chart yet.\"\nax = plt.gca()\nassert len(ax.collections) >= 1, \"Draw the cars with plt.scatter.\"\npts = ax.collections[0].get_offsets()\nassert len(pts) == 10 and pts[0][0] == 20000 and pts[0][1] == 9100, \"The scatter should have 10 points, with km on x and price on y.\"\nassert len(ax.lines) >= 1, \"Draw the line with plt.plot.\"\nx, y = map(np.asarray, ax.lines[0].get_data())\nassert len(x) >= 2 and np.allclose(y, 10000 - 0.037 * x), \"The line should be 10000 - 0.037 * km.\"\nassert ax.get_xlabel() and ax.get_ylabel(), \"Name both axes with plt.xlabel and plt.ylabel.\"\nassert ax.get_legend() is not None and len(ax.get_legend().get_texts()) == 2, \"Add label=... to both drawings, then call plt.legend().\"\n",
"practice": [
{
"h": "<p>Read <code>cars.csv</code> with Pandas. Draw the cars as a scatter plot, with km on x and price on y. On the same chart, draw the line <code>price = 10000 - 0.037 * km</code>.</p><p>Add a name on both axes, and a legend with two entries.</p>"
}
],
"hints": [
"<code>plt.scatter(df[&quot;km&quot;], df[&quot;price&quot;], label=&quot;cars&quot;)</code>",
"Make the x values of the line with <code>np.linspace(0, 200000, 50)</code>, then compute y from them.",
"<code>plt.legend()</code> shows the names you gave with <code>label=</code>."
],
"quiz": [
{
"q": "You have 100 cars with a mileage and a price. Which chart shows the data?",
"right": "<code>scatter</code>, one point per car",
"wrong": [
"<code>plot</code>, a line through all the cars",
"no chart, only the mean"
],
"see": 0,
"why": "Points are for data. A line is for a model, or for something that changes over time."
},
{
"q": "How do you put the points and the line of the model on the same chart?",
"right": "call both functions before <code>show()</code>",
"wrong": [
"call <code>show()</code> between them",
"save two files"
],
"see": 1,
"why": "Everything that you draw before <code>show()</code> shares one chart."
},
{
"q": "When do you call <code>plt.savefig(&quot;cars.png&quot;)</code>?",
"right": "before <code>plt.show()</code>",
"wrong": [
"after <code>plt.show()</code>",
"before you draw the points"
],
"see": 3,
"why": "Save the chart when it is drawn, but before it is shown."
}
],
"summary": [
{
"h": "<p>Draw your data before you train a model. A chart shows a line, a group or a strange value in one second.</p><h3>What to remember</h3><ul><li><code>scatter</code> draws points: use it for data. <code>plot</code> draws a line: use it for a model, or for something that changes over time.</li><li>Everything that you draw before <code>show()</code> is on the same chart.</li><li>Call <code>savefig</code> before <code>show</code>, and write the names and the units on the axes.</li></ul>"
}
]
},
"ft_linear_regression::Maths::Linear function: slope and intercept": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>linear function</strong> draws a straight line: <code>y = a + b * x</code>.</p><ul><li><code>a</code> is the <strong>intercept</strong>: the value of y when x is 0. It moves the line up or down.</li><li><code>b</code> is the <strong>slope</strong>: how much y changes when x grows by 1. It turns the line.</li></ul><p>Your first model is exactly this: <code>price = theta0 + theta1 * mileage</code>.</p>"
}
],
"course": [
{
"h": "<h3>Read the slope as a sentence</h3><p><code>price = 10000 - 0.04 * km</code> says: \"a car with 0 km costs 10000, and each km removes 0.04 from the price\".</p><ul><li>positive slope: the line goes up</li><li>negative slope: the line goes down</li><li>slope 0: the line is flat, x changes nothing</li></ul>"
},
{
"c": "def price(km):\n    return 10000 - 0.04 * km\n\nprint(price(0))\nprint(round(price(1) - price(0), 4))          # the slope: the change for 1 km\nprint(round(price(50001) - price(50000), 4))  # the same everywhere on the line"
},
{
"h": "<h3>Find the line from two points</h3><p>The slope is \"how much y changed\" divided by \"how much x changed\":</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>b = (y2 - y1) / (x2 - x1)\na = y1 - b * x1</pre></div></div>"
},
{
"h": "<p>Two points give exactly one line. Your data has many points that are <strong>not</strong> perfectly on one line. That is why you need machine learning: to find the line that is the closest to all of them.</p>"
}
],
"begin": "x1, y1 = 2, 7\nx2, y2 = 6, 15\n\n# write your code here\n",
"solved": [
{
"h": "<p>A line goes through (2, 7) and (6, 15). Find its slope and intercept, then the value of y for x = 10.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Slope:</strong> y goes from 7 to 15, a change of 8. x goes from 2 to 6, a change of 4. So b = 8 / 4 = 2.</li><li><strong>Intercept:</strong> go back from x = 2 to x = 0. y loses 2 for each step, so a = 7 − 2 × 2 = 3.</li><li><strong>Check with the other point:</strong> 3 + 2 × 6 = 15. Correct.</li><li><strong>Answer:</strong> 3 + 2 × 10 = 23.</li></ol>"
}
],
"solution": [
{
"c": "# the first point\nx1, y1 = 2, 7\n# the second point\nx2, y2 = 6, 15\n\n# slope: how much y goes up, divided by how much x goes up\nb = (y2 - y1) / (x2 - x1)\n# intercept: put the first point into the line and find a\na = y1 - b * x1\n\n# print the two numbers\nprint(\"slope\", b, \"intercept\", a)\n# use the line for x = 10\nprint(\"y for x = 10:\", a + b * 10)"
}
],
"starter": "def line_from(p1, p2):\n    pass\n\n\nprint(line_from((0, 10000), (50000, 8000)))\n",
"tests": "r = line_from((0, 10000), (50000, 8000))\nassert r is not None, \"line_from returns nothing yet.\"\nassert abs(r[0] - 10000) < 1e-6 and abs(r[1] + 0.04) < 1e-9, f\"You returned {r}. It should be (10000, -0.04), the intercept first.\"\nr = line_from((2, 7), (6, 15))\nassert abs(r[0] - 3) < 1e-9 and abs(r[1] - 2) < 1e-9, f\"For (2, 7) and (6, 15) you returned {r}. It should be (3, 2).\"\nassert line_from((1, 2), (1, 5)) is None, \"The same x twice must give None.\"\n",
"practice": [
{
"h": "<p>Write <code>line_from(p1, p2)</code>. It receives two points as tuples and returns <code>(a, b)</code>: the intercept, then the slope.</p><p>If both points have the same x, the line is vertical and has no slope. Return <code>None</code> in that case.</p>"
}
],
"hints": [
"Take the values out first: <code>x1, y1 = p1</code>.",
"Test for <code>x1 == x2</code> before you divide."
],
"quiz": [
{
"q": "<code>price = 10000 - 0.04 * km</code>. What does -0.04 mean?",
"right": "each km removes 0.04 from the price",
"wrong": [
"a car with 0 km costs 0.04",
"the price goes down by 4% per km"
],
"see": 0,
"why": "It is the slope: how much y changes when x grows by 1."
},
{
"q": "The slope is 0. How does the line look?",
"right": "flat",
"wrong": [
"vertical",
"it goes down"
],
"see": 0,
"why": "x changes nothing, so y stays the same."
},
{
"q": "A line passes through (0, 5) and (2, 9). What is its slope?",
"right": "2",
"wrong": [
"4",
"5"
],
"see": 1,
"why": "y changed by 4 and x changed by 2: 4 / 2 = 2."
}
],
"summary": [
{
"h": "<p>A linear function draws a straight line: <code>y = a + b * x</code>. Your first model is exactly this line.</p><h3>What to remember</h3><ul><li><code>a</code>, the intercept, is y when x is 0. It moves the line up or down.</li><li><code>b</code>, the slope, is how much y changes when x grows by 1. It turns the line.</li><li>From two points: slope = change of y / change of x.</li></ul>"
}
]
},
"ft_linear_regression::Maths::Mean, variance, standard deviation": {
"level": 2,
"overview": [
{
"h": "<p>Three numbers that describe a list of values:</p><ul><li><strong>mean:</strong> the center</li><li><strong>variance:</strong> the average of the squared distances to the mean</li><li><strong>standard deviation</strong> (std): the square root of the variance. It says how far a normal value is from the mean, in the same unit as the data.</li></ul><p>You need them to scale your data before training, and to measure how good your model is.</p>"
}
],
"course": [
{
"h": "<h3>The same mean, very different data</h3>"
},
{
"c": "import numpy as np\n\na = np.array([9, 10, 11])\nb = np.array([0, 10, 20])\nprint(a.mean(), b.mean())\nprint(a.std(), b.std())"
},
{
"h": "<p>Both have a mean of 10, but the values of <code>b</code> are far from it. The std shows that.</p><h3>Compute the variance step by step</h3><ol><li>Find the mean.</li><li>Subtract the mean from each value.</li><li>Square each result.</li><li>Take the average of these squares.</li></ol>"
},
{
"c": "import numpy as np\n\nx = np.array([2.0, 4.0, 9.0])\nmean = x.sum() / len(x)\ndistance = x - mean\nsquared = distance ** 2\nvariance = squared.sum() / len(x)\nstd = variance ** 0.5\nprint(mean, distance, squared, variance, std)"
},
{
"h": "<p><strong>New syntax:</strong> <code>variance ** 0.5</code> is the square root. The power 2 makes the square, and the power 0.5 does the opposite.</p><h3>Why square?</h3><p>Without the square, the distances always add up to 0: the positive ones cancel the negative ones. The square makes everything positive, and it gives more importance to values that are far away.</p><h3>Divide by n or by n − 1?</h3><p>Divide by n when you have all the data. Divide by n − 1 when your data is a small sample of something bigger. NumPy uses n and Pandas uses n − 1, so <code>np.std(x)</code> and <code>df.std()</code> give slightly different numbers. This is normal.</p>"
}
],
"begin": "values = [4, 8]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Find the std of [4, 8] by hand, then with code.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Mean:</strong> (4 + 8) / 2 = 6.</li><li><strong>Distances:</strong> −2 and 2.</li><li><strong>Squares:</strong> 4 and 4. Their average is 4, so the variance is 4.</li><li><strong>Square root:</strong> 2. This makes sense: both values are at a distance of 2 from 6.</li></ol>"
}
],
"solution": [
{
"c": "# the two values\nvalues = [4, 8]\n\n# the mean\nmean = sum(values) / len(values)\n# the mean of the squared distances to the mean\nvariance = sum((v - mean) ** 2 for v in values) / len(values)\n# power 0.5 is the square root\nstd = variance ** 0.5\n# print the three results\nprint(mean, variance, std)"
},
{
"h": "<p><strong>New syntax:</strong> <code>sum((v - mean) ** 2 for v in values)</code> is a comprehension inside <code>sum</code>, without the brackets. Read it: \"for each <code>v</code> in values, calculate <code>(v - mean) ** 2</code>, and add everything\".</p>"
}
],
"starter": "def mean(values):\n    pass\n\n\ndef variance(values):\n    pass\n\n\ndef std(values):\n    pass\n\n\nprint(mean([2, 4, 9]), variance([2, 4, 9]), std([2, 4, 9]))\n",
"tests": "assert \"import\" not in code, \"Do not import anything here.\"\nassert mean([2, 4, 9]) == 5, f\"mean([2, 4, 9]) should be 5, but it is {mean([2, 4, 9])}.\"\nv = variance([2, 4, 9])\nassert v is not None and abs(v - 26/3) < 1e-9, f\"variance([2, 4, 9]) should be about 8.667, but it is {v}.\"\nassert abs(std([4, 8]) - 2) < 1e-9, \"std([4, 8]) should be 2.\"\nassert std([7, 7, 7]) == 0, \"When all values are equal, the std is 0.\"\n",
"practice": [
{
"h": "<p>Write <code>mean</code>, <code>variance</code> and <code>std</code> without NumPy and without the <code>statistics</code> module. Divide by n.</p><p>At 42 you often have to write these yourself, and you will need them again in the next project, <code>dslr</code>.</p>"
}
],
"hints": [
"<code>variance</code> can call your <code>mean</code>. Call it once, before the loop.",
"<code>std</code> can call your <code>variance</code>. The square root is <code>** 0.5</code>."
],
"quiz": [
{
"q": "Two lists have the same mean. What do you know?",
"right": "only that they have the same center",
"wrong": [
"that they have the same std",
"that they have the same values"
],
"see": 0,
"why": "The std says how far the values are from the mean."
},
{
"q": "Why do we square the distances to the mean?",
"right": "else they always add up to 0",
"wrong": [
"to make the result smaller",
"to get the same unit as the data"
],
"see": 2,
"why": "The positive and the negative distances cancel each other."
},
{
"q": "<code>np.std(x)</code> and <code>df.std()</code> give slightly different numbers. Why?",
"right": "NumPy divides by n, and Pandas by n − 1",
"wrong": [
"Pandas ignores the first row",
"one of them has a bug"
],
"see": 3,
"why": "This is normal. n − 1 is for a small sample of something bigger."
}
],
"summary": [
{
"h": "<p>The mean is the center of the values. The std says how far from this center a normal value is.</p><h3>What to remember</h3><ul><li>Variance = the average of the squared distances to the mean. Std = the square root of the variance.</li><li>The std has the same unit as the data, so it is easier to read than the variance.</li><li>Two lists can have the same mean and a very different std.</li><li>NumPy divides by n, and Pandas by n − 1. So their std is a little different.</li></ul>"
}
]
},
"ft_linear_regression::Maths::Vectors and dot product": {
"level": 3,
"overview": [
{
"h": "<p>A <strong>vector</strong> is a list of numbers seen as one object. One car can be a vector: [mileage, age, doors].</p><p>The <strong>dot product</strong> multiplies two vectors position by position, then adds everything. It gives <strong>one number</strong>. It is the most used operation in AI: every neuron does one.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>Often you have many numbers, and you need <strong>one</strong> decision. But the numbers do not have the same importance. The dot product does exactly this: each number is multiplied by its importance, then everything is added.</p><p>Take a flat. You give points to three things, and each thing has an importance (a <strong>weight</strong>):</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>             points   importance\nsize            8   ×     3        =  24\nlight           6   ×     1        =   6\nnoise           5   ×    -2        = -10\n                             total =  20</pre></div></div>"
},
{
"h": "<p>A negative importance means: more of this is bad. Another flat gets another total, and you choose the biggest one. A model does the same thing, but it <strong>learns</strong> the importance of each number from examples.</p><h3>Compute it</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>[1, 2, 3] · [4, 5, 6]  =  1×4 + 2×5 + 3×6  =  32</pre></div></div>"
},
{
"c": "import numpy as np\n\na = np.array([1, 2, 3])\nb = np.array([4, 5, 6])\nprint((a * b).sum())\nprint(a @ b)            # @ is the dot product"
},
{
"h": "<p>Both vectors must have the same length.</p><h3>Why it matters: a prediction is a dot product</h3><p>Put a 1 in front of the mileage. Then the prediction is one dot product:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>theta0 + theta1 × km  =  [theta0, theta1] · [1, km]</pre></div></div>"
},
{
"h": "<p>With more features, the code does not change. Only the vectors get longer.</p>"
},
{
"c": "import numpy as np\n\ntheta = np.array([10000, -0.04, -150])    # start, km, age\ncar = np.array([1, 60000, 4])\nprint(theta @ car)"
},
{
"h": "<h3>Length and direction</h3><p>The length of a vector is the square root of its dot product with itself. The sign of a dot product tells if two vectors go in the same direction (positive), are perpendicular (0), or go in opposite directions (negative).</p>"
},
{
"c": "import numpy as np\n\nv = np.array([3, 4])\nprint(np.sqrt(v @ v), np.linalg.norm(v))\nprint(np.array([1, 0]) @ np.array([0, 1]))\nprint(np.array([1, 0]) @ np.array([-2, 0]))"
},
{
"h": "<p><strong>New syntax:</strong> <code>np.sqrt(...)</code> is the square root. <code>np.linalg</code> is the part of NumPy for vectors and matrices, and <code>np.linalg.norm(v)</code> gives the length of <code>v</code> directly.</p><h3>When do you use it?</h3><div class=\"scroll\"><table><tr><th>Where</th><th>What the dot product means</th></tr><tr><td>linear regression</td><td>the prediction: features · parameters</td></tr><tr><td>a neuron</td><td>inputs · weights: how much of its pattern is there?</td></tr><tr><td>search in documents</td><td>question · text: do they talk about the same thing?</td></tr><tr><td>attention, in language models</td><td>how much one word must look at another word</td></tr></table></div><p>You see two uses. <strong>Weights and inputs</strong> give a decision. <strong>Two things of the same kind</strong> give a similarity: a big result means that they look like each other.</p>"
}
],
"begin": "import numpy as np\n\nquantity = np.array([3, 1, 4])\nprice = np.array([2, 5, 0.5])\n\n# write your code here\n",
"solved": [
{
"h": "<p>You buy 3 apples at 2, 1 bread at 5 and 4 eggs at 0.5. Find the total with a dot product.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Find the two vectors:</strong> the quantities [3, 1, 4] and the prices [2, 5, 0.5]. The order must be the same in both.</li><li><strong>Multiply position by position:</strong> 6, 5, 2.</li><li><strong>Add:</strong> 13.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# how many of each thing\nquantity = np.array([3, 1, 4])\n# the price of each thing\nprice = np.array([2, 5, 0.5])\n# @ multiplies the pairs and adds them: 3×2 + 1×5 + 4×0.5\nprint(quantity @ price)"
}
],
"starter": "def dot(a, b):\n    pass\n\n\ndef predict(theta, features):\n    pass\n\n\nprint(dot([1, 2, 3], [4, 5, 6]))\nprint(predict([10000, -0.04], [50000]))\n",
"tests": "assert \"numpy\" not in code, \"Write it without NumPy.\"\nassert dot([1, 2, 3], [4, 5, 6]) == 32, f\"dot([1, 2, 3], [4, 5, 6]) should be 32, but it is {dot([1, 2, 3], [4, 5, 6])}.\"\ntry: dot([1, 2], [1])\nexcept ValueError: pass\nelse: raise AssertionError(\"Different lengths must raise a ValueError.\")\nr = predict([10000, -0.04], [50000])\nassert r is not None and abs(r - 8000) < 1e-6, f\"predict should give 8000, but it gives {r}.\"\nf = [2, 3]; assert predict([1, 10, 100], f) == 321, \"It must work with more than one feature.\"\nassert f == [2, 3], \"Do not change the features list of the caller. Build a new list.\"\n",
"practice": [
{
"h": "<p>Write <code>dot(a, b)</code> with a loop, without NumPy. If the lengths are different, raise a <code>ValueError</code>.</p><p>Then use <strong>your</strong> function to write <code>predict(theta, features)</code>. It adds the 1 in front of the features and returns the prediction.</p>"
}
],
"hints": [
"An accumulator that starts at 0, and <code>zip(a, b)</code>.",
"<code>[1] + features</code> builds a new list with the 1 in front."
],
"quiz": [
{
"q": "What is <code>[1, 2] · [3, 4]</code>?",
"right": "11",
"wrong": [
"[3, 8]",
"10"
],
"see": 1,
"why": "1 × 3 + 2 × 4 = 11. A dot product is one number."
},
{
"q": "Why do we put a 1 in front of the mileage?",
"right": "so that theta0 is multiplied by 1",
"wrong": [
"to count the cars",
"to make the mileage smaller"
],
"see": 2,
"why": "Then the full prediction is one dot product."
},
{
"q": "The dot product of two vectors is 0. What does it mean?",
"right": "they are perpendicular",
"wrong": [
"they are the same",
"they go in opposite directions"
],
"see": 3,
"why": "Positive: same direction. Negative: opposite directions."
}
],
"summary": [
{
"h": "<p>A vector is a list of numbers seen as one object. The dot product of two vectors gives one number, and it is the basic operation of AI.</p><h3>What to remember</h3><ul><li>Multiply position by position, then add everything: <code>[1, 2] · [3, 4]</code> = 3 + 8 = 11.</li><li>A prediction is a dot product: the features with the parameters. The extra 1 is there for theta0.</li><li>Positive: same direction. 0: perpendicular. Negative: opposite directions.</li></ul>"
}
]
},
"ft_linear_regression::Maths::Matrix multiplication": {
"level": 3,
"overview": [
{
"h": "<p>A <strong>matrix</strong> is a table of numbers. <strong>Matrix multiplication</strong> does many dot products at once: each row of the first matrix with each column of the second.</p><p>With it, you can predict the price of all the cars in one operation. GPUs exist mostly to do this very fast.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>One prediction is one dot product. For 1000 cars you need 1000 dot products. A matrix multiplication does them all in one line, and a GPU can do them at the same time.</p><p>A neural network is almost only this: one matrix multiplication for each layer. If you understand the shapes here, the code of a network is easy to read.</p><h3>By hand, one time</h3><p>Take a row on the left and a column on the right. Multiply the pairs, then add.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>[1  2]     [5  6]     [1×5 + 2×7   1×6 + 2×8]     [19  22]\n[3  4]  @  [7  8]  =  [3×5 + 4×7   3×6 + 4×8]  =  [43  50]</pre></div></div>"
},
{
"h": "<p>Do it on paper one time, then check with NumPy:</p>"
},
{
"c": "import numpy as np\n\nA = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nprint(A @ B)"
},
{
"h": "<h3>The rule for shapes</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>(n, k) @ (k, m)  -&gt;  (n, m)</pre></div></div>"
},
{
"h": "<p>The two numbers in the middle must be equal. They disappear, and the outside numbers stay.</p>"
},
{
"c": "import numpy as np\n\nA = np.array([[1, 2],\n              [3, 4],\n              [5, 6]])        # (3, 2)\nB = np.array([[10, 0],\n              [0, 100]])      # (2, 2)\nprint(A @ B)\nprint((A @ B).shape)"
},
{
"h": "<p>Position [row, column] of the result is (row of A) · (column of B).</p><h3>@ is not *</h3>"
},
{
"c": "import numpy as np\n\nA = np.array([[1, 2], [3, 4]])\nprint(A * A)     # position by position\nprint(A @ A)     # rows with columns"
},
{
"h": "<p>The order also matters: in general, <code>A @ B</code> is not the same as <code>B @ A</code>.</p><h3>Transpose</h3><p><code>.T</code> turns rows into columns. You use it to make shapes match.</p>"
},
{
"c": "import numpy as np\n\nA = np.array([[1, 2, 3], [4, 5, 6]])\nprint(A.shape, A.T.shape)\nprint(A.T)"
},
{
"h": "<h3>Predict all cars at once</h3><p>Each row of X is one car, with the 1 in front.</p>"
},
{
"c": "import numpy as np\n\nkm = np.array([20000, 60000, 150000])\nX = np.column_stack([np.ones(3), km])      # (3, 2)\ntheta = np.array([10000, -0.04])           # (2,)\nprint(X)\nprint(X @ theta)                           # (3,)"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>np.ones(3)</code> gives <code>[1. 1. 1.]</code>.</li><li><code>np.column_stack([a, b])</code> puts simple rows side by side, as <strong>columns</strong> of a table. Here the first column is full of 1, and the second one is the km.</li></ul><h3>When do you use it?</h3><div class=\"scroll\"><table><tr><th>You write</th><th>It gives</th><th>Where</th></tr><tr><td><code>X @ theta</code></td><td>one prediction for each example</td><td>regression</td></tr><tr><td><code>X @ W + b</code></td><td>the output of a layer, for each example</td><td>neural networks</td></tr><tr><td><code>X.T @ error</code></td><td>the gradient: one number for each parameter</td><td>training</td></tr><tr><td><code>Q @ K.T</code></td><td>a score for each pair of words</td><td>attention</td></tr></table></div><h3>When the shapes do not match</h3><p>You will often see the error <code>matmul: Input operand 1 has a mismatch</code>. Do not try things at random. Do this:</p><ol><li>Print the two shapes.</li><li>Say what each number means, for example (examples, features) and (features, neurons).</li><li>The two numbers in the middle must be <strong>the same thing</strong>, here the features. If not, you need <code>.T</code>, or a column of 1 is absent.</li></ol>"
}
],
"begin": "A = [[1, 2], [3, 4]]\nB = [[5, 6], [7, 8]]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Compute by hand [[1, 2], [3, 4]] @ [[5, 6], [7, 8]].</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Shapes:</strong> (2, 2) @ (2, 2) gives (2, 2), so I need 4 dot products.</li><li><strong>Top left:</strong> row [1, 2] with column [5, 7] = 5 + 14 = 19.</li><li><strong>Top right:</strong> row [1, 2] with column [6, 8] = 6 + 16 = 22.</li><li><strong>Bottom:</strong> row [3, 4] with each column: 15 + 28 = 43, and 18 + 32 = 50.</li></ol>"
}
],
"solution": [
{
"c": "# the first matrix\nA = [[1, 2], [3, 4]]\n# the second matrix\nB = [[5, 6], [7, 8]]\n\n# the rows of the result go here\nresult = []\n# take each row of A\nfor row in A:\n    # one row of the result\n    line = []\n    # take each column of B\n    for col in range(len(B[0])):\n        # the sum for one place of the result\n        total = 0\n        # walk on the row and on the column together\n        for k in range(len(B)):\n            # multiply the pair and add it\n            total += row[k] * B[k][col]\n        # this place is finished\n        line.append(total)\n    # this row is finished\n    result.append(line)\n# print the result\nprint(result)"
},
{
"h": "<p>Read <code>B[k][col]</code> as \"row <code>k</code> of B, then position <code>col</code> in this row\". B is a normal list of lists here, so you need two pairs of brackets. <code>len(B)</code> is the number of rows, and <code>len(B[0])</code> is the number of columns. Three loops: each row, each column, and the dot product inside.</p>"
}
],
"starter": "import numpy as np\n\ndef predict_all(X, theta):\n    pass\n\n\nX = np.array([[50, 2], [80, 3], [120, 5]])\ntheta = np.array([1000, 20, 100])\nprint(predict_all(X, theta))\n",
"tests": "import numpy as np\nr = predict_all(np.array([[50, 2], [80, 3], [120, 5]]), np.array([1000, 20, 100]))\nassert r is not None, \"predict_all returns nothing yet.\"\nassert np.shape(r) == (3,), f\"The shape should be (3,), but it is {np.shape(r)}.\"\nassert np.allclose(r, [2200, 2900, 3900]), f\"The predictions should be [2200 2900 3900], but they are {r}.\"\nassert np.allclose(predict_all(np.array([[1, 1]]), np.array([1, 2, 3])), [6]), \"It must work with any number of houses. Use X.shape[0].\"\n",
"practice": [
{
"h": "<p>Use NumPy here. <code>X</code> has the features of 3 houses: surface and number of rooms. Write <code>predict_all(X, theta)</code>:</p><ul><li>add a column of ones in front of X</li><li>return the predictions for all the houses, with the shape (3,)</li></ul><p><code>theta</code> has 3 values: the start price, the price per m², the price per room.</p>"
}
],
"hints": [
"<code>np.ones(X.shape[0])</code> makes one 1 per house.",
"<code>np.column_stack([ones, X])</code> puts the column in front.",
"Check the shapes: (3, 3) @ (3,) gives (3,)."
],
"quiz": [
{
"q": "What is the shape of (5, 3) @ (3, 2)?",
"right": "(5, 2)",
"wrong": [
"(3, 3)",
"it is not possible"
],
"see": 2,
"why": "The two numbers in the middle are equal and disappear. The outside numbers stay."
},
{
"q": "What is the difference between <code>A * B</code> and <code>A @ B</code>?",
"right": "<code>*</code> works position by position, <code>@</code> takes rows with columns",
"wrong": [
"there is none",
"<code>@</code> is only for vectors"
],
"see": 3,
"why": "The two results are different, even for the same matrices."
},
{
"q": "<code>A</code> has the shape (2, 3). What is the shape of <code>A.T</code>?",
"right": "(3, 2)",
"wrong": [
"(2, 3)",
"(6,)"
],
"see": 4,
"why": "<code>.T</code> turns the rows into columns."
},
{
"q": "What is one row of <code>X</code> in <code>X @ theta</code>?",
"right": "one car, with a 1 in front",
"wrong": [
"one feature of all the cars",
"one theta"
],
"see": 5,
"why": "So one multiplication gives the price of every car."
}
],
"summary": [
{
"h": "<p>It does many dot products at once: each row of the first matrix with each column of the second one.</p><h3>What to remember</h3><ul><li>(5, <strong>3</strong>) @ (<strong>3</strong>, 2) gives (5, 2). The two middle numbers must be equal, and they disappear.</li><li><code>*</code> works position by position. <code>@</code> is the matrix multiplication.</li><li><code>A.T</code> exchanges the rows and the columns.</li><li><code>X @ theta</code> gives the prediction for all the examples in one operation.</li></ul>"
}
]
},
"ft_linear_regression::Maths::Derivative": {
"level": 3,
"overview": [
{
"h": "<p>The <strong>derivative</strong> tells how fast a function changes at one point. It is the <strong>slope of the curve</strong> at that point.</p><p>This is the key idea of machine learning. If you know the slope of the error, you know in which direction to move to make the error smaller.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>Think of a machine with one button that you can turn. The machine shows one number: the error. You want a small error. Which way do you turn the button?</p><p>You could try every position. That is slow. The derivative answers at once: it says if the error goes up or down when you turn a little to the right, and how fast.</p><p>In a model, the button is a parameter. Here the good value of <code>t</code> is 2:</p>"
},
{
"c": "def cost(t):                          # the model is: guess = t * x\n    pairs = [(1, 2), (2, 4), (3, 6)]  # x and the real answer\n    return sum((t * x - y) ** 2 for x, y in pairs) / 3\n\nh = 0.0001\nfor t in [1, 2, 3]:\n    slope = (cost(t + h) - cost(t)) / h\n    print(\"t =\", t, \" cost\", round(cost(t), 2), \" slope\", round(slope, 2))"
},
{
"h": "<p><strong>New syntax:</strong> <code>sum((t * x - y) ** 2 for x, y in pairs)</code> is a loop inside <code>sum</code>. Each pair is taken apart in <code>x</code> and <code>y</code>, the square is calculated, and <code>sum</code> adds all the squares. <code>round(value, 2)</code> keeps 2 decimals. At <code>t = 1</code> the slope is negative: turn to the right, and the cost goes down. At <code>t = 3</code> it is positive: go back to the left. At <code>t = 2</code> it is almost 0: stop.</p><h3>From a line to a curve</h3><p>A line has the same slope everywhere. On a curve, the slope is different at each point. To find it, take two points that are very close and compute the slope between them:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>slope at x  ≈  ( f(x + h) - f(x) ) / h      with h very small</pre></div></div>"
},
{
"c": "def f(x):\n    return x ** 2\n\nfor h in [1, 0.1, 0.01, 0.001]:\n    slope = (f(3 + h) - f(3)) / h\n    print(h, slope)"
},
{
"h": "<p>When h becomes smaller, the result goes to 6. So the derivative of x² at x = 3 is 6.</p><h3>The rules</h3><p>You do not need h every time. These rules give the exact answer. <code>f&#x27;</code> is read \"f prime\" and means the derivative of f.</p><div class=\"scroll\"><table><tr><th>Function</th><th>Derivative</th><th>In words</th></tr><tr><td><code>5</code></td><td><code>0</code></td><td>a constant does not change</td></tr><tr><td><code>x</code></td><td><code>1</code></td><td></td></tr><tr><td><code>x²</code></td><td><code>2x</code></td><td>the power comes down and loses 1</td></tr><tr><td><code>x³</code></td><td><code>3x²</code></td><td></td></tr><tr><td><code>4 · x²</code></td><td><code>4 · 2x</code></td><td>a number in front stays</td></tr><tr><td><code>x² + x</code></td><td><code>2x + 1</code></td><td>do each part, then add</td></tr></table></div><h3>The chain rule</h3><p>For a function inside another one: the derivative of the outside, <strong>times</strong> the derivative of the inside. For <code>(3x + 1)²</code>: outside gives <code>2 · (3x + 1)</code>, inside gives <code>3</code>. The result is <code>6 · (3x + 1)</code>.</p><h3>What the sign tells you</h3><ul><li><strong>Positive:</strong> the function goes up when x grows. To go down, move left.</li><li><strong>Negative:</strong> the function goes down when x grows. To go down, move right.</li><li><strong>Zero:</strong> flat. You may be at the bottom.</li></ul><p>In every case, to go down you move in the <strong>opposite</strong> direction of the derivative.</p><h3>When do you use it?</h3><ul><li><strong>In your first projects</strong>, you write the derivative by hand: for the regression, for <code>dslr</code>, and for your neural network.</li><li><strong>Later</strong>, PyTorch calculates it for you. You still need the idea to understand why a training is slow, why it explodes, or why it stops.</li><li><strong>To check your code:</strong> calculate the slope with a small <code>h</code>, and compare it with your formula. If the two numbers are different, your formula has a bug.</li></ul>"
}
],
"begin": "def f(x):\n    pass          # write your code here, in place of pass\n\n\ndef df(x):          # the derivative\n    pass          # write your code here, in place of pass\n\n\n# try it\nfor x in [2, 3, 4]:\n    print(x, f(x), df(x))\n",
"solved": [
{
"h": "<p>Find the derivative of <code>f(x) = x² − 6x + 10</code>. For which x is f the smallest?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Each part alone:</strong> x² gives 2x, −6x gives −6, and 10 gives 0. So f'(x) = 2x − 6.</li><li><strong>The bottom of the curve is flat,</strong> so the derivative is 0 there: 2x − 6 = 0, so x = 3.</li><li><strong>Check the sides:</strong> f'(2) = −2, so it goes down before 3. f'(4) = 2, so it goes up after 3. So 3 is really the bottom.</li></ol>"
}
],
"solution": [
{
"c": "# the function\ndef f(x):\n    # its formula\n    return x ** 2 - 6 * x + 10\n\n# its derivative\ndef df(x):\n    # x² gives 2x, −6x gives −6, and 10 gives 0\n    return 2 * x - 6\n\n# three values around the lowest point\nfor x in [2, 3, 4]:\n    # at x = 3 the derivative is 0: this is the smallest place\n    print(x, f(x), df(x))\n\n# a very small step\nh = 1e-6\n# how much f changes, divided by the step: it must be near df(4) = 2\nprint(\"check with a small step:\", (f(4 + h) - f(4)) / h)"
},
{
"h": "<p>Keep the last line in mind. Comparing your formula with a small step is the best way to find a mistake in a derivative.</p>"
}
],
"starter": "def f(x):\n    return 3 * x ** 2 + 2 * x + 7\n\n\ndef slope(f, x):\n    h = 1e-6\n    pass\n\n\ndef df(x):\n    pass\n\n\nprint(slope(f, 2), df(2))\n",
"tests": "s = slope(lambda x: x ** 2, 3)\nassert s is not None and abs(s - 6) < 1e-3, f\"slope of x squared at 3 should be about 6, but it is {s}.\"\nassert abs(slope(lambda x: 5 * x, 10) - 5) < 1e-3, \"slope of 5x should be 5 everywhere.\"\nassert df(0) == 2, f\"df(0) should be 2, but it is {df(0)}.\"\nassert df(2) == 14 and df(-1) == -4, \"df is not right yet. Do each part of f alone.\"\n",
"practice": [
{
"h": "<p>Write two functions:</p><ul><li><code>slope(f, x)</code>: the approximate derivative of <strong>any</strong> function f at x, with a very small h</li><li><code>df(x)</code>: the exact derivative of <code>f(x) = 3x² + 2x + 7</code>, found with the rules on paper</li></ul>"
}
],
"hints": [
"A function can be an argument: inside <code>slope</code>, just write <code>f(x + h)</code>.",
"3x² gives 3 · 2x. 2x gives 2. 7 gives 0."
],
"quiz": [
{
"q": "What does the derivative tell you at one point of a curve?",
"right": "the slope of the curve at this point",
"wrong": [
"the height of the curve",
"the lowest point of the curve"
],
"see": 1,
"why": "On a curve, the slope is different at each point."
},
{
"q": "What is the derivative of <code>4x²</code>?",
"right": "<code>8x</code>",
"wrong": [
"<code>4x</code>",
"<code>8x²</code>"
],
"see": 2,
"why": "The number in front stays, and x² gives 2x."
},
{
"q": "What is the derivative of <code>(3x + 1)²</code>?",
"right": "<code>6 · (3x + 1)</code>",
"wrong": [
"<code>2 · (3x + 1)</code>",
"<code>3 · (3x + 1)</code>"
],
"see": 3,
"why": "Outside: 2 · (3x + 1). Times inside: 3."
},
{
"q": "The derivative is positive. Where do you go to make the function smaller?",
"right": "to the left",
"wrong": [
"to the right",
"nowhere, you are at the bottom"
],
"see": 4,
"why": "To go down, always move in the opposite direction of the derivative."
}
],
"summary": [
{
"h": "<p>The derivative is the slope of a curve at one point. It tells you in which direction the function goes up.</p><h3>What to remember</h3><ul><li>The derivative of <code>x²</code> is <code>2x</code>. A constant gives 0.</li><li>Chain rule: the slope of the outside times the slope of the inside.</li><li>Positive slope: go left to go down. Negative slope: go right. So always move against the derivative.</li></ul>"
}
]
},
"ft_linear_regression::Maths::Partial derivative": {
"level": 2,
"overview": [
{
"h": "<p>The error of your model depends on <strong>two</strong> numbers: theta0 and theta1. A <strong>partial derivative</strong> answers: \"if I change only one of them and freeze the other, how fast does the result change?\"</p><p>So there is one partial derivative for each parameter.</p>"
}
],
"course": [
{
"h": "<h3>Freeze the others</h3><p>Take <code>f(a, b) = a² + 3ab</code>.</p><ul><li>For <strong>a</strong>: treat b as a constant, like the number 5. a² gives 2a, and 3ab gives 3b. Result: <code>2a + 3b</code>.</li><li>For <strong>b</strong>: treat a as a constant. a² gives 0, and 3ab gives 3a. Result: <code>3a</code>.</li></ul><p>We write it with a round d: ∂f/∂a. The rules are the same as for a normal derivative.</p>"
},
{
"c": "def f(a, b):\n    return a ** 2 + 3 * a * b\n\nh = 1e-6\na, b = 2, 5\nprint(\"for a:\", (f(a + h, b) - f(a, b)) / h, \"formula:\", 2 * a + 3 * b)\nprint(\"for b:\", (f(a, b + h) - f(a, b)) / h, \"formula:\", 3 * a)"
},
{
"h": "<p><strong>New syntax:</strong> <code>1e-6</code> is a short way to write a very small number: 1 divided by 10 six times, so 0.000001. In the same way, <code>1e6</code> is 1000000. Look at the code: only <strong>one</strong> of the two values gets the small h.</p><h3>The one you need for your project</h3><p>For one car, the squared error is <code>(theta0 + theta1 · x − y)²</code>. Use the chain rule. The outside gives <code>2 · (theta0 + theta1 · x − y)</code>, which is <code>2 · error</code>. The inside depends on the parameter:</p><ul><li>for theta0, the inside changes by 1, so the result is <code>2 · error</code></li><li>for theta1, the inside changes by x, so the result is <code>2 · error · x</code></li></ul><p>Remember this result: <strong>error</strong>, and <strong>error times x</strong>. You will write it in your training program.</p>"
}
],
"begin": "def f(a, b):\n    return a ** 2 * b + 4 * b\n\na, b = 3, 2\n\n# write your code here\n",
"solved": [
{
"h": "<p>Find both partial derivatives of <code>f(a, b) = a²b + 4b</code> at a = 3, b = 2.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>For a, freeze b:</strong> a²b gives 2ab, and 4b has no a, so it gives 0. Result: 2ab = 12.</li><li><strong>For b, freeze a:</strong> a²b gives a², and 4b gives 4. Result: a² + 4 = 13.</li><li><strong>Check</strong> both with a small step.</li></ol>"
}
],
"solution": [
{
"c": "# the function with two variables\ndef f(a, b):\n    # its formula\n    return a ** 2 * b + 4 * b\n\n# the point, and a very small step\na, b, h = 3, 2, 1e-6\n# move only a: the formula 2ab, then the check\nprint(2 * a * b, (f(a + h, b) - f(a, b)) / h)\n# move only b: the formula a² + 4, then the check\nprint(a ** 2 + 4, (f(a, b + h) - f(a, b)) / h)"
}
],
"starter": "def cost(t0, t1, x, y):\n    return (t0 + t1 * x - y) ** 2\n\n\ndef d_t0(t0, t1, x, y):\n    pass\n\n\ndef d_t1(t0, t1, x, y):\n    pass\n\n\nprint(d_t0(1, 2, 3, 5), d_t1(1, 2, 3, 5))\n",
"tests": "h = 1e-6\nfor t0, t1, x, y in [(1, 2, 3, 5), (0, 0, 2, 4), (-1, .5, 4, 3)]:\n    a, b = d_t0(t0, t1, x, y), d_t1(t0, t1, x, y)\n    assert a is not None and b is not None, \"Return a value from both functions.\"\n    na = (cost(t0 + h, t1, x, y) - cost(t0 - h, t1, x, y)) / (2 * h)\n    nb = (cost(t0, t1 + h, x, y) - cost(t0, t1 - h, x, y)) / (2 * h)\n    assert abs(a - na) < 1e-3, f\"d_t0({t0}, {t1}, {x}, {y}) should be {na:.3f}, but it is {a}.\"\n    assert abs(b - nb) < 1e-3, f\"d_t1({t0}, {t1}, {x}, {y}) should be {nb:.3f}, but it is {b}.\"\n",
"practice": [
{
"h": "<p>The squared error of one car is <code>cost = (t0 + t1 * x - y) ** 2</code>.</p><p>Write <code>d_t0</code> and <code>d_t1</code>: the exact partial derivatives for t0 and for t1.</p>"
}
],
"hints": [
"Compute <code>error = t0 + t1 * x - y</code> first, in both functions.",
"The outside of the square gives <code>2 * error</code>.",
"For t1, multiply by what is in front of t1 in the formula."
],
"quiz": [
{
"q": "You compute the partial derivative for a. What do you do with b?",
"right": "treat it as a constant",
"wrong": [
"put it at 0",
"change it by the same amount"
],
"see": 0,
"why": "Freeze all the others, and look at one parameter only."
},
{
"q": "<code>f(a, b) = a² + 3ab</code>. What is the partial derivative for b?",
"right": "<code>3a</code>",
"wrong": [
"<code>2a + 3b</code>",
"<code>3b</code>"
],
"see": 0,
"why": "a² has no b, so it gives 0. 3ab gives 3a."
},
{
"q": "The slope for theta0 is 2 · error. What is it for theta1?",
"right": "2 · error · x",
"wrong": [
"2 · error too",
"2 · x"
],
"see": 1,
"why": "The inside changes by x when theta1 changes."
}
],
"summary": [
{
"h": "<p>With many parameters, change only one and freeze the others. The slope that you get is the partial derivative for this one.</p><h3>What to remember</h3><ul><li>There is one partial derivative for each parameter.</li><li>All the other parameters are constants for this calculation.</li><li>For the line: the slope for theta1 has an extra <code>x</code>, because theta1 is multiplied by x.</li></ul>"
}
]
},
"ft_linear_regression::Maths::Gradient": {
"level": 3,
"overview": [
{
"h": "<p>The <strong>gradient</strong> is the list of all the partial derivatives. It is an arrow that points in the direction where the function goes <strong>up</strong> the fastest.</p><p>So the opposite of the gradient is the fastest way <strong>down</strong>. This is all you need to train a model.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>A model has many parameters, and you must choose a good value for each one. Can you try all the values? Count them, with 100 values per parameter:</p><div class=\"scroll\"><table><tr><th>Parameters</th><th>Combinations to try</th></tr><tr><td>1</td><td>100</td></tr><tr><td>2</td><td>10,000</td></tr><tr><td>5</td><td>10,000,000,000</td></tr><tr><td>a language model</td><td>impossible</td></tr></table></div><p>The gradient replaces this search. In one calculation, it says for <strong>every</strong> parameter: go up or go down, and how strongly.</p><h3>Read a gradient</h3><p>You have two parameters, and the gradient is <code>[-4, 0.5]</code>. Read each number alone:</p><ul><li><code>-4</code>, the first parameter: the error goes down if this parameter goes <strong>up</strong>. The number is big, so it matters a lot now.</li><li><code>0.5</code>, the second parameter: the error goes down if this parameter goes <strong>down</strong>. The number is small, so it matters less.</li></ul><h3>A list of slopes</h3><p>For <code>f(a, b) = a² + b²</code>, the gradient is <code>[2a, 2b]</code>.</p>"
},
{
"c": "import numpy as np\n\ndef gradient(p):\n    a, b = p\n    return np.array([2 * a, 2 * b])\n\nprint(gradient([3, 1]))     # steep in a, less steep in b\nprint(gradient([0, 0]))     # flat: this is the bottom"
},
{
"h": "<h3>Imagine a mountain in the fog</h3><p>You want to go down, but you cannot see. You feel the ground with your foot: which direction goes up? You take a small step in the opposite direction. Then you feel the ground again. That is the full algorithm.</p>"
},
{
"c": "import numpy as np\n\np = np.array([3.0, 1.0])\nfor step in range(5):\n    g = 2 * p                # the gradient of a² + b²\n    p = p - 0.2 * g          # a small step, opposite to it\n    print(step, p.round(3), \"height\", round((p ** 2).sum(), 4))"
},
{
"h": "<p><strong>New syntax:</strong> <code>p</code> keeps the two values together, so one line updates both. <code>p.round(3)</code> rounds each value of an array, and <code>round(x, 4)</code> rounds one number. The height becomes smaller at each step.</p><h3>The gradient of your model</h3><p>For all the cars, take the average of the partial derivatives:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>for theta0:  average of (error)\nfor theta1:  average of (error × x)</pre></div></div>"
},
{
"h": "<p>The 2 from the last lesson is often removed. It only makes the steps bigger, and you choose the size of the steps yourself.</p><h3>When do you use it?</h3><p>Each time a model learns: linear regression, logistic regression, images, language models. The formula changes, but the plan does not: calculate the gradient, make a small step in the opposite direction, do it again.</p><p>You also look at it when a training goes wrong. A gradient of almost 0 means that the model does not learn any more. A gigantic gradient means that the steps are too big.</p>"
}
],
"begin": "def f(a, b):\n    return (a - 1) ** 2 + 2 * b ** 2\n\na, b = 4, 1\n\n# write your code here\n",
"solved": [
{
"h": "<p>Find the gradient of <code>f(a, b) = (a − 1)² + 2b²</code> at (4, 1). In which direction do you move to go down?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>For a:</strong> 2(a − 1) = 6.</li><li><strong>For b:</strong> 4b = 4.</li><li><strong>The gradient</strong> is [6, 4]: going up means a bigger a and a bigger b.</li><li><strong>To go down,</strong> do the opposite: make both smaller. With a small step of 0.1: (4 − 0.6, 1 − 0.4) = (3.4, 0.6).</li><li><strong>Check:</strong> f(4, 1) = 11 and f(3.4, 0.6) = 5.76 + 0.72 = 6.48. It went down.</li></ol>"
}
],
"solution": [
{
"c": "# the function with two variables\ndef f(a, b):\n    # its formula\n    return (a - 1) ** 2 + 2 * b ** 2\n\n# the point where we are\na, b = 4, 1\n# the two partial derivatives: this is the gradient\nga, gb = 2 * (a - 1), 4 * b\n# print it\nprint(\"gradient\", ga, gb)\n\n# go in the opposite direction, with a small step\na2, b2 = a - 0.1 * ga, b - 0.1 * gb\n# f is smaller after the step\nprint(f(a, b), \"->\", round(f(a2, b2), 2))"
}
],
"starter": "import numpy as np\n\ndef gradient(x, y, t0, t1):\n    pass\n\n\nx = np.array([1.0, 2.0, 3.0])\ny = np.array([2.0, 4.0, 6.0])\nprint(gradient(x, y, 0, 0))\nprint(gradient(x, y, 0, 2))\n",
"tests": "import numpy as np\nx, y = np.array([1.0, 2, 3]), np.array([2.0, 4, 6])\ng = gradient(x, y, 0, 0)\nassert g is not None and len(g) == 2, \"Return two numbers.\"\nassert abs(g[0] + 4) < 1e-9, f\"The first number should be -4, but it is {g[0]}. Is the error guess minus real?\"\nassert abs(g[1] + 28/3) < 1e-9, f\"The second number should be about -9.333, but it is {g[1]}.\"\ng = gradient(x, y, 0, 2)\nassert abs(g[0]) < 1e-9 and abs(g[1]) < 1e-9, \"With t0 = 0 and t1 = 2 the line is perfect, so the gradient must be 0.\"\n",
"practice": [
{
"h": "<p>Write <code>gradient(x, y, t0, t1)</code> for your model. <code>x</code> and <code>y</code> are NumPy arrays. Return a tuple with two numbers:</p><ul><li>the average of <code>error</code></li><li>the average of <code>error * x</code></li></ul><p>where <code>error = t0 + t1 * x - y</code>. This is the heart of your project.</p>"
}
],
"hints": [
"<code>error = t0 + t1 * x - y</code> works on the whole arrays.",
"<code>.mean()</code> gives the average."
],
"quiz": [
{
"q": "What is the gradient?",
"right": "the list of all the partial derivatives",
"wrong": [
"the biggest partial derivative",
"the size of the step"
],
"see": 2,
"why": "One slope for each parameter."
},
{
"q": "Where does the gradient point?",
"right": "in the direction where the function goes up the fastest",
"wrong": [
"to the bottom of the function",
"to zero"
],
"see": 3,
"why": "So we take a step in the opposite direction."
},
{
"q": "What is the gradient for theta1 over all the cars?",
"right": "the average of error × x",
"wrong": [
"the average of the errors",
"the biggest error"
],
"see": 4,
"why": "For theta0 it is the average of the errors alone."
}
],
"summary": [
{
"h": "<p>The gradient is the list of all the partial derivatives. It points where the function goes up the fastest, so you go the opposite way.</p><h3>What to remember</h3><ul><li>One number for each parameter.</li><li>For theta0: the average of the errors. For theta1: the average of error × x.</li><li>At the bottom of the bowl, the gradient is 0.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::What a model is": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>model</strong> is a function that makes a guess, with some numbers inside that can be adjusted. <strong>Training</strong> means finding good values for these numbers from examples.</p><p>In normal programming, you write the rules. In machine learning, you give examples and the program finds the rule.</p>"
}
],
"course": [
{
"h": "<h3>Two ways to give a price to a car</h3>"
},
{
"c": "# 1. You write the rule yourself\ndef price_by_hand(km):\n    if km < 50000:\n        return 9000\n    return 6000\n\n# 2. A model: the shape is fixed, the two numbers are learned\ndef price_by_model(km, theta0, theta1):\n    return theta0 + theta1 * km\n\nprint(price_by_hand(60000))\nprint(price_by_model(60000, 9900, -0.037))"
},
{
"h": "<p>The second one is better when you have many examples: nobody has to choose 50000, 9000 or 6000.</p><h3>Two moments in the life of a model</h3><ul><li><strong>Training:</strong> slow, done once. It reads the data and saves the numbers it found.</li><li><strong>Prediction</strong> (also called inference): fast, done many times. It loads the numbers and makes a guess.</li></ul><p>This is why the project asks for <strong>two programs</strong>. Big models like ChatGPT work the same way: months of training, then predictions for everybody.</p><h3>The kinds of learning</h3><div class=\"scroll\"><table><tr><th>Kind</th><th>What it gets</th><th>Example</th></tr><tr><td>Supervised</td><td>examples with the right answer</td><td>a price from a mileage</td></tr><tr><td>Unsupervised</td><td>examples without answers</td><td>groups of similar clients</td></tr><tr><td>Reinforcement</td><td>rewards and penalties</td><td>a program that learns a game</td></tr></table></div><p>Your project is <strong>supervised</strong>. The answer is a number, so it is called <strong>regression</strong>. When the answer is a category, like \"sick\" or \"healthy\", it is called <strong>classification</strong>. That is the next project.</p>"
}
],
"begin": "real = [9000, 5000]\nmodels = {\"A\": [8000, 6000], \"B\": [9100, 4900], \"C\": [9000, 9000]}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Three different models guess the price of two cars. Which one is the best? The real prices are 9000 and 5000.</p><p>Model A guesses 8000 and 6000. Model B guesses 9100 and 4900. Model C guesses 9000 and 9000.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>I need one number per model</strong> to compare them. \"It looks better\" is not enough.</li><li><strong>How far is each guess?</strong> Take the distance without the sign, then the average.</li><li><strong>A:</strong> (1000 + 1000) / 2 = 1000. <strong>B:</strong> (100 + 100) / 2 = 100. <strong>C:</strong> (0 + 4000) / 2 = 2000.</li><li><strong>B is the best.</strong> Model C has one perfect guess, but it is the worst model.</li></ol>"
}
],
"solution": [
{
"c": "# the real prices\nreal = [9000, 5000]\n# the guesses of each model\nmodels = {\"A\": [8000, 6000], \"B\": [9100, 4900], \"C\": [9000, 9000]}\n\n# take each model with its guesses\nfor name, guesses in models.items():\n    # how far each guess is, without the sign\n    distance = [abs(g - r) for g, r in zip(guesses, real)]\n    # the average distance: the smallest is the best model\n    print(name, sum(distance) / len(distance))"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>models.items()</code> gives the pairs of a dict: the key and the value. So <code>name</code> is <code>&quot;A&quot;</code>, and <code>guesses</code> is <code>[8000, 6000]</code>.</li><li><code>[abs(g - r) for g, r in zip(guesses, real)]</code>: <code>zip</code> gives one guess with one real value, and <code>abs</code> removes the minus sign.</li></ul>"
}
],
"starter": "answers = {\n    \"temperature tomorrow, in degrees\": \"\",\n    \"is this email spam or not\": \"\",\n    \"make groups of similar songs, with no names given\": \"\",\n    \"the price of a house\": \"\",\n    \"which digit is in this image, from 0 to 9\": \"\",\n}\n",
"tests": "right = [\"regression\", \"classification\", \"unsupervised\", \"regression\", \"classification\"]\nwhy = [\"A temperature is a number on a scale.\", \"There are two categories: spam or not spam.\", \"Nobody gives the right answers here.\", \"A price is a number on a scale.\", \"The digits are 10 categories here. A 9 is not better than a 3.\"]\nfor (question, a), r, w in zip(answers.items(), right, why):\n    assert a, f'Write an answer for \"{question}\".'\n    assert a.strip().lower() == r, f'\"{question}\" is not {a}. {w}'\n",
"practice": [
{
"h": "<p>For each problem, write the kind: <code>&quot;regression&quot;</code>, <code>&quot;classification&quot;</code> or <code>&quot;unsupervised&quot;</code>.</p>"
}
],
"hints": [
"Ask first: do the examples come with the right answer? If not, it is unsupervised.",
"Then ask: is the answer a number on a scale, or a category?"
],
"quiz": [
{
"q": "What is different from normal programming?",
"right": "the program finds the rule from examples",
"wrong": [
"there is no code",
"the rules are written in English"
],
"see": 0,
"why": "You choose the form of the model, and the training finds the numbers."
},
{
"q": "Why does the project ask for two programs?",
"right": "training is slow and done once, prediction is fast and done often",
"wrong": [
"one is for Mac and one is for Linux",
"the second one trains again for each car"
],
"see": 1,
"why": "The first saves the numbers, and the second loads them."
},
{
"q": "You predict if a person is \"sick\" or \"healthy\". What kind of problem is it?",
"right": "classification",
"wrong": [
"regression",
"reinforcement"
],
"see": 2,
"why": "The answer is a category. For a number, like a price, it is regression."
}
],
"summary": [
{
"h": "<p>A model is a function with numbers inside. The training finds good values for these numbers from examples.</p><h3>What to remember</h3><ul><li>Normal program: you write the rule. Machine learning: you give examples, and the program finds the rule.</li><li>Training is slow and done once. Prediction is fast and done often.</li><li>The answer is a number: regression. The answer is a category: classification.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::Features and target": {
"level": 2,
"overview": [
{
"h": "<ul><li>A <strong>feature</strong> is something you know and give to the model. We call it <strong>X</strong>.</li><li>The <strong>target</strong> is what you want to guess. We call it <strong>y</strong>.</li></ul><p>In your project there is one feature, the mileage, and the target is the price.</p>"
}
],
"course": [
{
"h": "<h3>X is a table, y is a column</h3><p>Each row is one example. X has one column per feature. By convention X is a capital letter because it is a table, and y is small because it is one column.</p>"
},
{
"c": "import pandas as pd\n\ndf = pd.DataFrame({\"km\": [60000, 20000, 150000], \"age\": [4, 1, 9], \"price\": [7700, 9100, 4300]})\n\nX = df[[\"km\", \"age\"]].to_numpy()     # two brackets: a table\ny = df[\"price\"].to_numpy()           # one bracket: a column\nprint(X.shape, y.shape)"
},
{
"h": "<p><strong>New syntax:</strong> <code>df[&quot;price&quot;]</code> takes <strong>one</strong> column. <code>df[[&quot;km&quot;, &quot;age&quot;]]</code> takes <strong>several</strong>: the inside brackets make a list of names, and the outside brackets take these columns. <code>.to_numpy()</code> changes the result to a NumPy array. The first number of both shapes must be the same: one target for each example.</p><h3>A good feature</h3><ul><li>It is <strong>connected</strong> to the target. The mileage says something about the price. The color of the seller's shirt does not.</li><li>You <strong>know it at the moment of the guess</strong>. \"The date when the car was sold\" is useless if you want a price before the sale.</li><li>It is <strong>not the answer itself</strong>. If one feature is \"price in dollars\" and the target is \"price in euros\", the model learns nothing useful.</li></ul><p>The second and third mistakes are called <strong>data leakage</strong>. The model looks perfect during the training, and fails in real life.</p><h3>Is a feature connected? Measure it</h3><p>The <strong>correlation</strong> goes from −1 to 1. Near 0 means no straight-line connection. Near −1 or 1 means a strong one.</p>"
},
{
"c": "import pandas as pd\ndf = pd.read_csv(\"cars.csv\")\nprint(df.corr())"
}
],
"begin": "columns = [\"hours of study\", \"student number\", \"final grade\", \"exam room\",\n           \"grade of the last exam\", \"time when the exam was finished\"]\ntarget = \"\"\nfeatures = []\n\n# write your code here\n",
"solved": [
{
"h": "<p>You want to guess the exam grade of a student <strong>before</strong> the exam. You have these columns: hours of study, student number, final grade, exam room, grade of the last exam, time when the exam was finished. Which ones are features?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Target:</strong> the final grade. So it cannot be a feature.</li><li><strong>Remove what I do not know before the exam:</strong> the time when it was finished.</li><li><strong>Remove what has no connection:</strong> the student number and the room.</li><li><strong>What is left:</strong> hours of study and the grade of the last exam.</li></ol>"
}
],
"solution": [
{
"c": "# what we want to guess\ntarget = \"final grade\"\n# the columns that we know before the exam\nfeatures = [\"hours of study\", \"grade of the last exam\"]\n# X is the usual name of the features\nprint(\"X:\", features)\n# y is the usual name of the target\nprint(\"y:\", target)"
}
],
"starter": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"id\": [1, 2, 3, 4],\n    \"km\": [60000, 20000, 150000, 90000],\n    \"age\": [4, 1, 9, 6],\n    \"days_to_sell\": [12, 3, 40, 20],\n    \"price\": [7700, 9100, 4300, 6350],\n})\n\n# X = ...\n# y = ...\n",
"tests": "import numpy as np\nassert \"X\" in globals() and \"y\" in globals(), \"Create X and y.\"\nX_, y_ = np.asarray(X), np.asarray(y)\nassert y_.shape == (4,) and np.array_equal(y_, [7700, 9100, 4300, 6350]), \"y must be the price column, with the shape (4,).\"\nassert X_.ndim == 2, \"X must be a table. Use two brackets.\"\nhave = X_.T.tolist()\nassert [7700, 9100, 4300, 6350] not in have, \"The price is the target. It cannot be in X.\"\nassert [1, 2, 3, 4] not in have, \"The id has no connection with the price.\"\nassert [12, 3, 40, 20] not in have, \"Before the sale, you do not know how many days it will take.\"\nassert have == [[60000, 20000, 150000, 90000], [4, 1, 9, 6]], \"X should have two columns: km, then age.\"\n",
"practice": [
{
"h": "<p>Prepare <code>X</code> and <code>y</code> to guess the <strong>price before the sale</strong>. Use only the good features, in the same order as in the table.</p>"
}
],
"hints": [
"For each column ask: is it connected to the price? Do I know it before the sale?",
"<code>df[[&quot;a&quot;, &quot;b&quot;]]</code> takes two columns and keeps a table."
],
"quiz": [
{
"q": "<code>X</code> has the shape (50, 3). What must be the shape of <code>y</code>?",
"right": "<code>(50,)</code>",
"wrong": [
"<code>(3,)</code>",
"<code>(50, 3)</code>"
],
"see": 0,
"why": "One target for each example."
},
{
"q": "You predict a price before the sale. Why is \"date of the sale\" a bad feature?",
"right": "you do not know it at the moment of the guess",
"wrong": [
"it is not a number",
"it changes too slowly"
],
"see": 1,
"why": "This mistake is a data leakage: perfect in training, and bad in real life."
},
{
"q": "The correlation between a feature and the target is -0.95. What does it say?",
"right": "a strong connection: one goes up, the other goes down",
"wrong": [
"no connection",
"the feature is wrong"
],
"see": 2,
"why": "Near 0 means no straight-line connection. Near −1 or 1 means a strong one."
}
],
"summary": [
{
"h": "<p>Features are what you know (X). The target is what you want to guess (y).</p><h3>What to remember</h3><ul><li><code>X</code> has the shape (examples, features), and <code>y</code> has one value for each example.</li><li>Use only features that you know at the moment of the guess. Else it is a data leakage.</li><li>A correlation near −1 or 1 is a strong connection, and near 0 there is no straight line.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::Hypothesis function": {
"level": 2,
"overview": [
{
"h": "<p>The <strong>hypothesis</strong> is the formula that your model uses to make a guess. The name means: \"I suppose that the answer has this shape\".</p><p>For your project, the subject gives it to you: <code>estimatePrice(mileage) = theta0 + (theta1 * mileage)</code>.</p>"
}
],
"course": [
{
"h": "<h3>You choose the shape, training finds the numbers</h3><p>Choosing a line is a decision. The model can only find lines, even if the data is a curve.</p>"
},
{
"c": "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.linspace(0, 10, 30)\nplt.scatter(x, x ** 2, label=\"data (a curve)\")\nplt.plot(x, -14 + 10 * x, color=\"red\", label=\"the best line\")\nplt.legend()\nplt.show()"
},
{
"h": "<p>No line can be good here. When the shape is too simple for the data, it is called <strong>underfitting</strong>. Look at your data first, then choose.</p><h3>As a function in code</h3>"
},
{
"c": "def estimate_price(mileage, theta0, theta1):\n    return theta0 + theta1 * mileage\n\nprint(estimate_price(60000, 0, 0))          # before training\nprint(estimate_price(60000, 9900, -0.037))  # after training"
},
{
"h": "<p>Before the training, both thetas are 0, so every guess is 0. The subject asks for exactly this behaviour.</p><h3>Names you will meet</h3><p>The guess is written <strong>ŷ</strong> (\"y hat\") in books, and <code>y_pred</code> in code. The real value is <strong>y</strong>, or <code>y_true</code>. The same formula also appears as <code>y = wx + b</code>: w (weight) is theta1, and b (bias) is theta0.</p>"
}
],
"begin": "data = [(1, 8), (2, 11), (4, 17)]\n\ndef h1(x):\n    pass          # write your code here, in place of pass\n\n\ndef h2(x):\n    pass          # write your code here, in place of pass\n\n\n# try it\nfor name, h in [(\"H1\", h1), (\"H2\", h2)]:\n    print(name, [h(x) - y for x, y in data])\n",
"solved": [
{
"h": "<p>Two hypotheses for the same data: H1 is <code>10 + 2x</code> and H2 is <code>5 + 3x</code>. The data is (1, 8), (2, 11), (4, 17). Which one fits?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Try each point in each formula.</strong></li><li><strong>H1:</strong> 12, 14, 18. The real values are 8, 11, 17. Wrong everywhere.</li><li><strong>H2:</strong> 8, 11, 17. Perfect.</li><li><strong>In real life</strong> no formula is perfect, so I will need a number that says \"how wrong\". That is the cost function, in two lessons.</li></ol>"
}
],
"solution": [
{
"c": "# pairs (x, y)\ndata = [(1, 8), (2, 11), (4, 17)]\n\n# the first hypothesis\ndef h1(x): return 10 + 2 * x\n# the second hypothesis\ndef h2(x): return 5 + 3 * x\n\n# take each hypothesis with its name\nfor name, h in [(\"H1\", h1), (\"H2\", h2)]:\n    # guess − real for each point: 0 everywhere means a perfect line\n    print(name, [h(x) - y for x, y in data])"
},
{
"h": "<p><strong>New syntax:</strong> a function is a value, like a number. Here the list keeps the functions <code>h1</code> and <code>h2</code>. Without parentheses, <code>h1</code> is the function itself; with parentheses, <code>h1(3)</code> runs it. It is the same idea as a pointer to a function in C.</p><p>A very short function can be on one line: <code>def h1(x): return 10 + 2 * x</code>.</p>"
}
],
"starter": "import numpy as np\n\nkms = np.array([20000, 90000, 150000])\n\ndef estimate_price(mileage, theta0, theta1):\n    pass\n\nguesses = None\nprint(guesses)\n",
"tests": "import numpy as np\nassert estimate_price(1000, 0, 0) == 0, \"With both thetas at 0, the estimate is 0.\"\nr = estimate_price(60000, 9900, -0.037)\nassert r is not None and abs(r - 7680) < 1e-6, f\"estimate_price(60000, 9900, -0.037) should be 7680, but it is {r}.\"\nassert guesses is not None, \"Create guesses with your function.\"\nassert np.allclose(guesses, [9160, 6570, 4350]), f\"guesses should be [9160 6570 4350], but it is {guesses}.\"\n",
"practice": [
{
"h": "<p>Write <code>estimate_price(mileage, theta0, theta1)</code>. It must work with one number <strong>and</strong> with a NumPy array of mileages.</p><p>Then create <code>guesses</code>: the estimates for the three mileages in <code>kms</code>, with theta0 = 9900 and theta1 = −0.037.</p>"
}
],
"hints": [
"The formula is one line. NumPy does the rest.",
"Call your function with <code>kms</code> to make <code>guesses</code>."
],
"quiz": [
{
"q": "Your data is a curve, and your model is a line. What happens?",
"right": "no line can be good: this is underfitting",
"wrong": [
"the training bends the line",
"the error becomes 0 with more epochs"
],
"see": 0,
"why": "You choose the shape. The training finds only the numbers."
},
{
"q": "Both thetas are 0. What does the model guess for 60000 km?",
"right": "0",
"wrong": [
"60000",
"an error"
],
"see": 1,
"why": "0 + 0 × 60000 = 0. The subject asks for this before the training."
},
{
"q": "What does ŷ mean?",
"right": "the guess of the model",
"wrong": [
"the real value",
"the error"
],
"see": 2,
"why": "In code it is <code>y_pred</code>. The real value is <code>y</code>."
}
],
"summary": [
{
"h": "<p>The hypothesis is the formula that makes the guess. You choose its form, and the training finds its numbers.</p><h3>What to remember</h3><ul><li>In your project: <code>price = theta0 + theta1 * mileage</code>.</li><li><code>ŷ</code> (in code <code>y_pred</code>) is the guess, and <code>y</code> is the real value.</li><li>If the form is too simple for the data, no training can repair it: this is underfitting.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::Parameters (theta0, theta1)": {
"level": 2,
"overview": [
{
"h": "<p><strong>Parameters</strong> are the numbers inside the model that training changes. Here there are two: theta0 and theta1. They are what the model \"knows\".</p><p>A big language model has billions of parameters. The idea is exactly the same.</p>"
}
],
"course": [
{
"h": "<h3>What each one does</h3><ul><li><strong>theta0</strong> is the price for 0 km. It moves the line up and down.</li><li><strong>theta1</strong> is how much the price changes per km. It turns the line. For cars it should be negative.</li></ul><p>Use the sliders in the diagram above and try to pass through the points by hand. That is the job your training program will do alone.</p><h3>Parameters and hyperparameters</h3><div class=\"scroll\"><table><tr><th></th><th>Who chooses</th><th>Examples</th></tr><tr><td>Parameter</td><td>the training</td><td>theta0, theta1</td></tr><tr><td>Hyperparameter</td><td>you, before the training</td><td>learning rate, number of epochs</td></tr></table></div><h3>Save and load them</h3><p>The training program writes them in a file, and the prediction program reads them. JSON is simple for this.</p>"
},
{
"c": "import json\n\nwith open(\"theta.json\", \"w\") as f:\n    json.dump({\"theta0\": 9900, \"theta1\": -0.037}, f)\n\nwith open(\"theta.json\") as f:\n    data = json.load(f)\nprint(data[\"theta0\"] + data[\"theta1\"] * 60000)"
},
{
"h": "<p><strong>New syntax:</strong> <code>json.dump(data, f)</code> writes a dict in the file <code>f</code>. <code>json.load(f)</code> reads the file and gives the dict back. The numbers stay numbers, so you do not need <code>float()</code>.</p>"
}
],
"begin": "theta0, theta1 = 12000, -0.05\n\n# write your code here\n",
"solved": [
{
"h": "<p>Somebody gives you theta0 = 12000 and theta1 = −0.05. What do they mean? At which mileage does the model say that a car is worth nothing?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>theta0:</strong> a car with 0 km costs 12000.</li><li><strong>theta1:</strong> each km removes 0.05. That is 500 for every 10000 km.</li><li><strong>Worth nothing</strong> means 12000 − 0.05 × km = 0, so km = 12000 / 0.05 = 240000.</li><li><strong>What about after that?</strong> The model gives a negative price, which is nonsense. A model is only good near the data it has seen.</li></ol>"
}
],
"solution": [
{
"c": "# the price at 0 km, and the change for one km\ntheta0, theta1 = 12000, -0.05\n\n# what 10000 km cost\nprint(\"for 10000 km:\", theta1 * 10000)\n# the place where theta0 + theta1 × km is 0\nprint(\"zero at:\", -theta0 / theta1)\n# after this place the price is negative, and that makes no sense\nprint(\"at 300000 km:\", theta0 + theta1 * 300000)"
}
],
"starter": "import json\n\ndef save(path, theta0, theta1):\n    pass\n\n\ndef load(path):\n    pass\n\n\nprint(load(\"nothing.json\"))\nsave(\"theta.json\", 9900, -0.037)\nprint(load(\"theta.json\"))\n",
"tests": "import os\nr = load(\"does-not-exist.json\")\nassert r is not None and tuple(r) == (0, 0), f\"With no file, load must return (0, 0). It returned {r}.\"\nsave(\"check.json\", 5.5, -2)\nassert os.path.exists(\"check.json\"), \"save must create the file given in path.\"\nassert tuple(load(\"check.json\")) == (5.5, -2), f\"After save(5.5, -2), load returned {load('check.json')}.\"\nsave(\"check.json\", 1, 2)\nassert tuple(load(\"check.json\")) == (1, 2), \"Saving again must replace the old values.\"\n",
"practice": [
{
"h": "<p>Write two functions:</p><ul><li><code>save(path, theta0, theta1)</code> writes both values in a JSON file</li><li><code>load(path)</code> returns <code>(theta0, theta1)</code>. If the file does not exist, it returns <code>(0, 0)</code>.</li></ul><p>The second rule is important: the prediction program must work before any training.</p>"
}
],
"hints": [
"Look at the JSON example in the course.",
"In <code>load</code>, use <code>try</code> and <code>except FileNotFoundError</code>."
],
"quiz": [
{
"q": "What does theta0 do to the line?",
"right": "it moves the line up or down",
"wrong": [
"it turns the line",
"it makes the line shorter"
],
"see": 0,
"why": "It is the price for 0 km. theta1 turns the line."
},
{
"q": "Which one is a hyperparameter?",
"right": "the learning rate",
"wrong": [
"theta1",
"the price of a car"
],
"see": 1,
"why": "You choose it before the training. The training finds the parameters."
},
{
"q": "Why do we save the thetas in a file?",
"right": "so that the prediction program can use them later",
"wrong": [
"to make the training faster",
"because JSON improves the precision"
],
"see": 2,
"why": "The memory of the training program disappears when it ends."
}
],
"summary": [
{
"h": "<p>Parameters are the numbers that the training changes. They are everything that the model knows.</p><h3>What to remember</h3><ul><li>theta0 moves the line up or down, and theta1 turns it.</li><li>A hyperparameter, like the learning rate, is different: <strong>you</strong> choose it before the training.</li><li>Save the parameters in a file, or they disappear when the program ends.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::Cost function: mean squared error": {
"level": 3,
"overview": [
{
"h": "<p>The <strong>cost function</strong> gives one number that says how wrong the model is. Smaller is better, and 0 is perfect.</p><p>The most common one for regression is the <strong>mean squared error</strong> (MSE): the average of the squared errors. Training means one thing only: make this number small.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>You have two models. Model A is wrong by 100, −200 and 50. Model B is wrong by 0, 10 and −400. Which one is better? You cannot say it by looking. You need <strong>one number</strong> for each model, and then you compare.</p><p>The computer needs this number even more than you. It cannot see that a line \"looks good\". It can only make a number smaller.</p>"
},
{
"c": "import numpy as np\n\nerrors_a = np.array([100, -200, 50])\nerrors_b = np.array([0, 10, -400])\nprint(\"mean of the errors:\", errors_a.mean().round(1), errors_b.mean().round(1))\nprint(\"MSE:               \", (errors_a ** 2).mean().round(), (errors_b ** 2).mean().round())"
},
{
"h": "<p>Model A has the smaller MSE, so it is better. The big mistake of model B costs a lot.</p><h3>Build it step by step</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>error  = guess - real            for each car\nsquare = error × error\nMSE    = average of the squares</pre></div></div>"
},
{
"c": "import numpy as np\n\nkm = np.array([20000, 90000, 150000])\nreal = np.array([9100, 6350, 4300])\n\nguess = 9900 - 0.037 * km\nerror = guess - real\nprint(\"errors \", error)\nprint(\"squares\", error ** 2)\nprint(\"MSE    \", (error ** 2).mean())"
},
{
"h": "<h3>Why square the errors?</h3><ul><li>Without it, +100 and −100 cancel each other, and a bad model looks perfect.</li><li>One big error costs more than many small ones: an error of 10 costs 100, and an error of 20 costs 400.</li><li>The curve is smooth, so it has a derivative everywhere. You need this for the training.</li></ul><h3>A number you can read</h3><p>The MSE is in \"price squared\", which means nothing to a person. Its square root, the <strong>RMSE</strong>, is in the same unit as the price.</p>"
},
{
"c": "mse = 18166.67\nprint(\"RMSE:\", round(mse ** 0.5), \"so the model is wrong by about this amount\")"
},
{
"h": "<h3>The shape of the cost</h3><p>If you try many values of theta1 and draw the cost of each one, you get a <strong>bowl</strong>. There is only one bottom. For linear regression this is always true, so you cannot get stuck in a wrong place.</p><h3>When do you use this one?</h3><p>The cost depends on the question that the model answers:</p><div class=\"scroll\"><table><tr><th>The model gives</th><th>Cost function</th><th>Example</th></tr><tr><td>a number</td><td>mean squared error</td><td>the price of a car</td></tr><tr><td>yes or no</td><td>log loss (step 2)</td><td>is this student in this house?</td></tr><tr><td>one class from many</td><td>cross-entropy (step 3)</td><td>which disease? which next word?</td></tr></table></div><p>Do not confuse the cost with the score that you show to people. The <strong>cost</strong> is for the training: it must be smooth. The <strong>score</strong> is for you: R², or the percentage of right answers.</p>"
}
],
"begin": "def mse(guess, real):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(\"A\", mse([4, 4], [3, 5]))\nprint(\"B\", mse([3, 7], [3, 5]))\n",
"solved": [
{
"h": "<p>The real values are [3, 5]. Model A guesses [4, 4] and model B guesses [3, 7]. Which one has the smaller MSE?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Model A:</strong> errors 1 and −1. Squares 1 and 1. The mean is 1.</li><li><strong>Model B:</strong> errors 0 and 2. Squares 0 and 4. The mean is 2.</li><li><strong>A wins,</strong> even though B has one perfect guess. The square punishes the big error.</li></ol>"
}
],
"solution": [
{
"c": "# a function that receives the guesses and the real values\ndef mse(guess, real):\n    # the sum starts at 0\n    total = 0\n    # take each guess with its real value\n    for g, r in zip(guess, real):\n        # the error, squared, goes into the sum\n        total += (g - r) ** 2\n    # divide by the number of values\n    return total / len(real)\n\n# the errors are 1 and −1\nprint(\"A\", mse([4, 4], [3, 5]))\n# the errors are 0 and 2: one big error costs more\nprint(\"B\", mse([3, 7], [3, 5]))"
}
],
"starter": "import numpy as np\n\nx = np.array([1.0, 2.0, 3.0, 4.0])\ny = np.array([3.6, 5.9, 8.4, 11.1])\nchoices = [1.0, 1.5, 2.0, 2.5, 3.0]\n\ndef cost(x, y, theta0, theta1):\n    pass\n\nbest = None\nprint(best)\n",
"tests": "import numpy as np\nc = cost(np.array([1.0, 2]), np.array([3.0, 5]), 0, 0)\nassert c is not None and abs(c - 17) < 1e-9, f\"For x=[1, 2], y=[3, 5] and thetas at 0, the cost should be 17, but it is {c}.\"\nassert abs(cost(np.array([1.0, 2]), np.array([3.0, 5]), 1, 2)) < 1e-12, \"A perfect line has a cost of 0.\"\nassert best == 2.5, f\"best should be 2.5, but it is {best}. Print the cost of each choice.\"\nassert \"for\" in code or \"min(\" in code, \"Use a loop to try every choice.\"\n",
"practice": [
{
"h": "<p>Write <code>cost(x, y, theta0, theta1)</code>, the MSE of your model for NumPy arrays.</p><p>Then find the best <code>theta1</code> in this list: <code>[1.0, 1.5, 2.0, 2.5, 3.0]</code>, with theta0 = 1. Do it with a loop, and put the answer in <code>best</code>.</p>"
}
],
"hints": [
"One line is enough for the cost: predictions, minus y, squared, mean.",
"In the loop, remember the smallest cost so far and its theta1."
],
"quiz": [
{
"q": "What is the MSE?",
"right": "the average of the squared errors",
"wrong": [
"the square of the biggest error",
"the average of the errors"
],
"see": 1,
"why": "One number for all the cars. 0 is perfect."
},
{
"q": "One error is 20 and another one is 10. How much more does the 20 cost?",
"right": "4 times more",
"wrong": [
"2 times more",
"10 times more"
],
"see": 2,
"why": "20² = 400 and 10² = 100. Big errors cost a lot."
},
{
"q": "Why do people often show the RMSE and not the MSE?",
"right": "it has the same unit as the price",
"wrong": [
"it is always under 1",
"it does not need the real prices"
],
"see": 3,
"why": "The MSE is in \"price squared\", and this means nothing to a person."
},
{
"q": "What is the shape of the cost for linear regression?",
"right": "a bowl with only one bottom",
"wrong": [
"a line that always goes down",
"many valleys"
],
"see": 4,
"why": "So gradient descent cannot get stuck in a wrong place."
}
],
"summary": [
{
"h": "<p>The cost is one number that says how wrong the model is. To train means to make this number small.</p><h3>What to remember</h3><ul><li>MSE = the average of (guess − real)².</li><li>An error 2 times bigger costs 4 times more.</li><li>RMSE = the square root of the MSE. It has the unit of the target, so people can read it.</li><li>For linear regression, the cost is a bowl with only one bottom.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::Gradient descent": {
"level": 3,
"overview": [
{
"h": "<p><strong>Gradient descent</strong> finds the bottom of the cost bowl. Start anywhere, look at the slope, take a small step down, and repeat.</p><p>This is how your model learns, and also how every neural network learns. If you understand one lesson very well, choose this one.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>For a simple line, there is a formula that gives the best parameters directly. For a neural network, no such formula exists. Gradient descent works for both, so you learn it on the easy case. It is the same algorithm that trains the big language models, only with billions of parameters.</p><h3>The algorithm</h3><ol><li>Start with theta0 = 0 and theta1 = 0.</li><li>Make a guess for every car and compute the errors.</li><li>Compute the gradient: the average error, and the average of error × x.</li><li>Move both parameters a little in the opposite direction.</li><li>Go back to step 2, many times.</li></ol><h3>The formula of the subject</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>tmp0 = learningRate × (1/m) × Σ (guess - price)\ntmp1 = learningRate × (1/m) × Σ (guess - price) × mileage\n\ntheta0 = theta0 - tmp0\ntheta1 = theta1 - tmp1</pre></div></div>"
},
{
"h": "<p>Σ means \"the sum over all cars\", and m is the number of cars. So <code>(1/m) × Σ</code> is just an average.</p><h3>In code</h3>"
},
{
"c": "import numpy as np\n\nx = np.array([1.0, 2.0, 3.0, 4.0])\ny = np.array([3.0, 5.0, 7.0, 9.0])      # the hidden rule is 1 + 2x\n\nt0 = t1 = 0.0\nrate = 0.1\nfor step in range(200):\n    error = t0 + t1 * x - y\n    d0 = error.mean()\n    d1 = (error * x).mean()\n    t0 -= rate * d0\n    t1 -= rate * d1\n    if step % 40 == 0:\n        print(step, round(t0, 3), round(t1, 3), \"cost\", round((error ** 2).mean(), 5))\nprint(\"result:\", round(t0, 2), round(t1, 2))"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>t0 -= rate * d0</code> means <code>t0 = t0 - rate * d0</code>.</li><li><code>step % 40 == 0</code> is True for 0, 40, 80... The sign <code>%</code> gives what is left after the division. So the program prints one time every 40 steps.</li></ul><p>Nobody told the program \"1 + 2x\". It found it from four examples.</p><h3>Update both at the same time</h3><p>Compute both derivatives <strong>first</strong>, then change both thetas. If you change theta0 and then use the new value to compute the step of theta1, you have a bug. It is hard to see, because the result is only a little wrong. This is why the subject uses tmp0 and tmp1.</p><h3>One step by hand</h3><p>Two cars only: x = 1 costs 3, and x = 2 costs 5. We start with <code>t0 = 0</code> and <code>t1 = 0</code>, and the learning rate is 0.1.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>1. guesses        0 and 0\n2. errors         0 - 3 = -3      0 - 5 = -5\n3. d0             (-3 + -5) / 2          = -4\n   d1             (-3 × 1 + -5 × 2) / 2  = -6.5\n4. new t0         0 - 0.1 × -4    = 0.4\n   new t1         0 - 0.1 × -6.5  = 0.65</pre></div></div>"
},
{
"h": "<p>The guesses were too low, so both parameters went up. Check that the cost is smaller:</p>"
},
{
"c": "import numpy as np\n\nx, y = np.array([1, 2]), np.array([3, 5])\n\ndef cost(t0, t1):\n    return ((t0 + t1 * x - y) ** 2).mean()\n\nprint(\"before:\", cost(0, 0))\nprint(\"after: \", round(cost(0.4, 0.65), 2))"
},
{
"h": "<p>One step is not enough, but the direction is right. The program only does this again and again.</p><h3>When do you use it?</h3><div class=\"scroll\"><table><tr><th>Model</th><th>Gradient descent?</th></tr><tr><td>linear and logistic regression</td><td>yes</td></tr><tr><td>every neural network, and the language models</td><td>yes</td></tr><tr><td>decision trees, random forests</td><td>no, they learn by asking questions about the features</td></tr></table></div><p>You need three things: parameters that are numbers, a cost, and the slope of this cost. If you have them, gradient descent can work.</p>"
}
],
"begin": "x, y = 2, 10\nrate = 0.1\n\n# write your code here\n",
"solved": [
{
"h": "<p>Do one step by hand. The data is one point: x = 2, y = 10. Start with t0 = 0 and t1 = 0, and a learning rate of 0.1.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Guess:</strong> 0 + 0 × 2 = 0.</li><li><strong>Error:</strong> 0 − 10 = −10. The guess is too low.</li><li><strong>Gradient:</strong> for t0 it is −10. For t1 it is −10 × 2 = −20.</li><li><strong>Move:</strong> t0 = 0 − 0.1 × (−10) = 1, and t1 = 0 − 0.1 × (−20) = 2.</li><li><strong>Check:</strong> the new guess is 1 + 2 × 2 = 5. It was 0, and the goal is 10. We are closer.</li></ol>"
}
],
"solution": [
{
"c": "# the only point of the data\nx, y = 2, 10\n# the two parameters start at 0\nt0 = t1 = 0\n# the learning rate\nrate = 0.1\n\n# four steps\nfor step in range(4):\n    # the guess of the model now\n    guess = t0 + t1 * x\n    # how wrong it is\n    error = guess - y\n    # look at the progress\n    print(f\"step {step}: guess {guess:.2f}, error {error:.2f}\")\n    # the two slopes: the second one is multiplied by x\n    d0, d1 = error, error * x\n    # move the two parameters in the opposite direction\n    t0, t1 = t0 - rate * d0, t1 - rate * d1"
},
{
"h": "<p><strong>New syntax:</strong> <code>t0, t1 = new0, new1</code> changes both at the same time. Python first calculates <strong>everything on the right</strong>, with the old values. Then it saves the two results. So you do not need tmp0 and tmp1. The error is divided by 2 at each step.</p>"
}
],
"starter": "import numpy as np\n\ndef train(x, y, rate, steps):\n    pass\n\n\nx = np.array([0.0, 1.0, 2.0, 3.0])\ny = np.array([5.0, 4.0, 3.0, 2.0])\nprint(train(x, y, 0.1, 1000))\n",
"tests": "import numpy as np\nx, y = np.array([0.0, 1, 2, 3]), np.array([5.0, 4, 3, 2])\nr = train(x, y, 0.1, 1)\nassert r is not None, \"train returns nothing yet.\"\nassert abs(r[0] - .35) < 1e-9, f\"After one step, theta0 should be 0.35, but it is {r[0]}.\"\nassert abs(r[1] - .4) < 1e-9, f\"After one step, theta1 should be 0.4, but it is {r[1]}. Do you compute both derivatives before changing the thetas?\"\nr = train(x, y, 0.1, 2000)\nassert abs(r[0] - 5) < 1e-3 and abs(r[1] + 1) < 1e-3, f\"After 2000 steps you should be near (5, -1), but you are at {r}.\"\n",
"practice": [
{
"h": "<p>Write <code>train(x, y, rate, steps)</code>. Start both thetas at 0, do gradient descent, and return <code>(theta0, theta1)</code>.</p><p>This function goes directly into your project. Take your time.</p>"
}
],
"hints": [
"The body of the loop has five lines: error, two derivatives, two updates.",
"The minus sign is important. With a plus, the cost goes up.",
"Put <code>return</code> after the loop, not inside it."
],
"quiz": [
{
"q": "In which direction do you move the parameters?",
"right": "the opposite of the gradient",
"wrong": [
"the direction of the gradient",
"always to 0"
],
"see": 1,
"why": "The gradient points up, and you want to go down."
},
{
"q": "What does <code>(1/m) × Σ</code> mean in the formula?",
"right": "an average over all the cars",
"wrong": [
"the sum of the thetas",
"the learning rate"
],
"see": 2,
"why": "Σ is the sum over the cars, and m is the number of cars."
},
{
"q": "Why does the subject use tmp0 and tmp1?",
"right": "to change both thetas at the same time",
"wrong": [
"to save memory",
"to keep the old prices"
],
"see": 4,
"why": "If theta0 changes first, the step of theta1 is computed with a wrong value."
}
],
"summary": [
{
"h": "<p>Look at the slope of the cost, take a small step down, and repeat. This is how almost every model learns.</p><h3>What to remember</h3><ul><li>New theta = theta − learning rate × gradient.</li><li>The minus is there because the gradient points up, and you want to go down.</li><li>Calculate all the gradients first, then change all the thetas at the same time.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::Learning rate": {
"level": 3,
"overview": [
{
"h": "<p>The <strong>learning rate</strong> is the size of the steps in gradient descent. You choose it, so it is a hyperparameter.</p><ul><li>too small: the training is correct but very slow</li><li>too big: the steps jump over the bottom, and the error grows until it explodes</li></ul>"
}
],
"course": [
{
"h": "<h3>Watch the three cases</h3>"
},
{
"c": "def descend(rate, steps=8):\n    x = 10.0                      # the bottom of x² is at 0\n    path = [x]\n    for _ in range(steps):\n        x = x - rate * 2 * x\n        path.append(round(x, 2))\n    return path\n\nprint(\"small 0.01\", descend(0.01))\nprint(\"good  0.3 \", descend(0.3))\nprint(\"big   1.1 \", descend(1.1))"
},
{
"h": "<p><strong>New syntax:</strong> in <code>for _ in range(steps)</code>, the name <code>_</code> says: \"I do not use this value, I only want to repeat\". <code>path[-1]</code> would be the last value of the list. With 1.1, the value changes sign at each step and moves further away.</p><h3>How to recognize the problem</h3><div class=\"scroll\"><table><tr><th>What you see</th><th>Reason</th><th>What to do</th></tr><tr><td>the cost goes down very slowly</td><td>too small</td><td>multiply it by 3</td></tr><tr><td>the cost goes up, or you see <code>nan</code> or <code>inf</code></td><td>too big</td><td>divide it by 10</td></tr><tr><td>the cost goes down, then becomes flat</td><td>it is good</td><td>stop there</td></tr></table></div><h3>How to choose</h3><p>Try values that grow by about 3 each time: 0.001, 0.003, 0.01, 0.03, 0.1, 0.3. Take the biggest one that still goes down smoothly.</p><h3>Your project has a trap</h3><p>With the mileage in km, x is around 100000. The gradient for theta1 is then gigantic, and even a rate of 0.01 explodes at once. Do not fix this with a tiny learning rate. The right answer is <strong>feature scaling</strong>, two lessons from here.</p>"
},
{
"c": "import numpy as np\n\nkm = np.array([20000.0, 90000.0, 150000.0])\nprice = np.array([9100.0, 6350.0, 4300.0])\nt0 = t1 = 0.0\nfor step in range(4):\n    error = t0 + t1 * km - price\n    print(step, \"cost\", (error ** 2).mean())\n    t0, t1 = t0 - 0.01 * error.mean(), t1 - 0.01 * (error * km).mean()"
}
],
"begin": "import numpy as np\n\nx = np.array([0.0, 1.0, 2.0, 3.0])\ny = np.array([5.0, 4.0, 3.0, 2.0])\n\ndef final_cost(rate, steps=50):\n    pass          # write your code here, in place of pass\n\n\n# try it\nfor rate in [0.001, 0.01, 0.1, 0.3, 0.6]:\n    print(rate, final_cost(rate))\n",
"solved": [
{
"h": "<p>Test several learning rates on the same data, and keep the one with the smallest cost after 50 steps.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Make the training a function</strong> of the rate, so I can call it many times.</li><li><strong>Return the final cost,</strong> because this is what I compare.</li><li><strong>A rate that explodes</strong> gives a huge number, so it loses automatically.</li><li><strong>Use the same number of steps</strong> for all of them, or the comparison is not fair.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the inputs\nx = np.array([0.0, 1.0, 2.0, 3.0])\n# the right answers\ny = np.array([5.0, 4.0, 3.0, 2.0])\n\n# train with this rate, and return the cost at the end\ndef final_cost(rate, steps=50):\n    # start again from 0 for each rate\n    t0 = t1 = 0.0\n    # repeat the training step\n    for _ in range(steps):\n        # the errors of all the points\n        e = t0 + t1 * x - y\n        # move the two parameters\n        t0, t1 = t0 - rate * e.mean(), t1 - rate * (e * x).mean()\n    # the mean squared error after the training\n    return ((t0 + t1 * x - y) ** 2).mean()\n\n# the rates to compare\nfor rate in [0.001, 0.01, 0.1, 0.3, 0.6]:\n    # the best rate gives the smallest cost\n    print(rate, final_cost(rate))"
}
],
"starter": "def judge(costs):\n    pass\n\n\nprint(judge([100, 250, 900]))\nprint(judge([100, 99, 98]))\nprint(judge([100, 30, 4, 1]))\n",
"tests": "assert judge([100, 250, 900]) == \"too big\", 'judge([100, 250, 900]) should be \"too big\".'\nassert judge([100, 99, 98]) == \"too small\", 'judge([100, 99, 98]) should be \"too small\".'\nassert judge([100, 30, 4, 1]) == \"good\", 'judge([100, 30, 4, 1]) should be \"good\".'\nassert judge([10, 50, 3]) == \"good\", \"Compare the last cost with the first one. The ones in the middle do not matter.\"\nassert judge([10, 5]) == \"good\", \"Exactly half is not more than half.\"\n",
"practice": [
{
"h": "<p>Write <code>judge(costs)</code>. It receives the list of costs seen during a training, and returns:</p><ul><li><code>&quot;too big&quot;</code> if the last cost is higher than the first one</li><li><code>&quot;too small&quot;</code> if the last cost is still more than half of the first one</li><li><code>&quot;good&quot;</code> in the other cases</li></ul>"
}
],
"hints": [
"Compare <code>costs[-1]</code> with <code>costs[0]</code>.",
"The order of the tests matters: check \"too big\" first."
],
"quiz": [
{
"q": "The cost goes up, and then you see <code>nan</code>. What is wrong?",
"right": "the learning rate is too big",
"wrong": [
"the learning rate is too small",
"there are not enough epochs"
],
"see": 1,
"why": "The steps jump over the bottom. Divide the rate by 10."
},
{
"q": "The cost goes down, but very slowly. What do you try?",
"right": "a rate 3 times bigger",
"wrong": [
"a rate 10 times smaller",
"other data"
],
"see": 1,
"why": "The steps are too small."
},
{
"q": "With the mileage in km, even a rate of 0.01 explodes. What is the right repair?",
"right": "scale the mileage",
"wrong": [
"use a tiny learning rate",
"remove the cars with a big mileage"
],
"see": 3,
"why": "The mileage is around 100000, so the gradient is gigantic."
}
],
"summary": [
{
"h": "<p>The learning rate is the size of each step. It is the first number to check when a training goes wrong.</p><h3>What to remember</h3><ul><li>Too small: the cost goes down, but very slowly.</li><li>Too big: the cost goes up, and then you see <code>nan</code>. Divide the rate by 10.</li><li>If every rate fails, the features are probably not on a small scale.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::Epochs and convergence": {
"level": 1,
"overview": [
{
"h": "<p>An <strong>epoch</strong> is one pass over all the data. In your project, each step of gradient descent uses all the cars, so one step is one epoch.</p><p><strong>Convergence</strong> is the moment when more training changes almost nothing. You are at the bottom of the bowl.</p>"
}
],
"course": [
{
"h": "<h3>The cost falls fast, then slowly</h3>"
},
{
"c": "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.array([0.0, 1.0, 2.0, 3.0])\ny = np.array([5.2, 3.9, 3.1, 1.8])\nt0 = t1 = 0.0\ncosts = []\nfor epoch in range(100):\n    e = t0 + t1 * x - y\n    costs.append((e ** 2).mean())\n    t0, t1 = t0 - 0.1 * e.mean(), t1 - 0.1 * (e * x).mean()\n\nplt.plot(costs)\nplt.xlabel(\"Epoch\")\nplt.ylabel(\"Cost\")\nplt.show()\nprint(\"first\", round(costs[0], 3), \"last\", round(costs[-1], 5))"
},
{
"h": "<p>This chart is the <strong>learning curve</strong>. Always draw it: it is the best tool to see if the training works.</p><p>Look at the last cost. It is not 0, and it never will be, because the points are not perfectly on a line. This is normal.</p><h3>When to stop</h3><ul><li><strong>A fixed number of epochs.</strong> Simple. Take enough, then check that the curve is flat at the end.</li><li><strong>Stop when it does not improve.</strong> Compare the cost with the one before. If the difference is tiny, stop.</li></ul>"
},
{
"c": "costs = [10.0, 4.0, 2.0, 1.9, 1.8999999]\ntolerance = 1e-4\nfor i in range(1, len(costs)):\n    change = costs[i - 1] - costs[i]\n    print(i, change)\n    if abs(change) < tolerance:\n        print(\"converged at\", i)\n        break"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>range(1, len(costs))</code> starts at 1, because the first cost has nothing before it.</li><li><code>costs[i - 1]</code> is the value just before <code>costs[i]</code>.</li><li><code>1e-4</code> is 0.0001.</li><li><code>break</code> stops the loop immediately, like in C.</li></ul>"
}
],
"begin": "cost = 1000\n\n# write your code here\n",
"solved": [
{
"h": "<p>A training starts with a cost of 1000 and each epoch divides it by 2. How many epochs do you need to go below 1?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Follow it:</strong> 1000, 500, 250... I could count by hand.</li><li><strong>I do not know the number of turns before,</strong> so I need a <code>while</code>, not a <code>for</code>.</li><li><strong>Condition:</strong> continue while the cost is 1 or more.</li><li><strong>Check:</strong> 2¹⁰ = 1024, so 10 divisions are enough. The answer must be 10.</li></ol>"
}
],
"solution": [
{
"c": "# the cost at the start\ncost = 1000\n# no epoch yet\nepochs = 0\n# continue while the cost is not below 1\nwhile cost >= 1:\n    # one epoch divides the cost by 2\n    cost = cost / 2\n    # count it\n    epochs += 1\n# how many epochs, and the last cost\nprint(epochs, cost)"
}
],
"starter": "import numpy as np\n\ndef train(x, y, rate, max_epochs=10000, tolerance=1e-9):\n    pass\n\n\nx = np.array([0.0, 1.0, 2.0, 3.0])\ny = np.array([5.0, 4.0, 3.0, 2.0])\nresult = train(x, y, 0.1)\nif result:\n    t0, t1, costs = result\n    print(t0, t1, len(costs), \"epochs\")\n",
"tests": "import numpy as np\nx, y = np.array([0.0, 1, 2, 3]), np.array([5.0, 4, 3, 2])\nr = train(x, y, 0.1, 10000, 1e-9)\nassert r is not None and len(r) == 3, \"Return three things: theta0, theta1 and costs.\"\nt0, t1, c = r\nassert abs(c[0] - 13.5) < 1e-9, f\"The first cost, with both thetas at 0, should be 13.5, but it is {c[0]}.\"\nassert abs(t0 - 5) < 1e-2 and abs(t1 + 1) < 1e-2, f\"The result should be near (5, -1), but it is ({t0}, {t1}).\"\nassert len(c) < 2000, f\"The training should stop alone, but it did {len(c)} epochs.\"\nassert len(train(x, y, 0.1, 5, 1e-9)[2]) == 5, \"It must never do more than max_epochs.\"\nassert len(train(x, y, 0.1, 10000, 1e-3)[2]) < len(c), \"A bigger tolerance should stop earlier.\"\n",
"practice": [
{
"h": "<p>Improve your training so that it stops alone. Write <code>train(x, y, rate, max_epochs, tolerance)</code>.</p><ul><li>at each epoch, compute the cost before the update</li><li>if the cost changed by less than <code>tolerance</code> since the epoch before, stop</li><li>return <code>(theta0, theta1, costs)</code>, where <code>costs</code> is the list of all the costs</li></ul>"
}
],
"hints": [
"Append the cost to <code>costs</code>, then compare <code>costs[-1]</code> with <code>costs[-2]</code>.",
"At the first epoch there is no cost before. Test <code>len(costs) &gt; 1</code> first.",
"<code>break</code> leaves the loop."
],
"quiz": [
{
"q": "The cost becomes flat, but it is not 0. Is this a problem?",
"right": "no, the points are not perfectly on a line",
"wrong": [
"yes, the training must continue until 0",
"yes, the learning rate is negative"
],
"see": 0,
"why": "The best line still has some error."
},
{
"q": "What is the learning curve?",
"right": "the cost at each epoch",
"wrong": [
"the price for each mileage",
"the learning rate at each step"
],
"see": 0,
"why": "Always draw it. It is the best tool to see if the training works."
},
{
"q": "What is a good moment to stop?",
"right": "when the cost almost does not change any more",
"wrong": [
"after the first epoch",
"when theta0 is 0"
],
"see": 1,
"why": "This is the convergence: you are at the bottom."
}
],
"summary": [
{
"h": "<p>One epoch is one pass over all the data. Convergence is the moment when more training changes almost nothing.</p><h3>What to remember</h3><ul><li>Draw the cost at each epoch: this is the learning curve.</li><li>Stop when the curve is flat.</li><li>A flat cost that is not 0 is normal: real points are never perfectly on a line.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::Feature scaling (normalization)": {
"level": 3,
"overview": [
{
"h": "<p><strong>Feature scaling</strong> puts the features on a small, similar scale, for example from 0 to 1. The information is the same, only the unit changes.</p><p>Without it, gradient descent explodes on your car data, because the mileage is around 100000. This is <strong>the</strong> difficult point of the project.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>A car has 60000 km and 4 years. The two numbers do not have the same size at all. In the gradient, the error is multiplied by the feature. So the gradient of the km is thousands of times bigger than the gradient of the age:</p>"
},
{
"c": "import numpy as np\n\nkm = np.array([20000.0, 90000.0, 150000.0])\nage = np.array([1.0, 6.0, 9.0])\nerror = np.array([-900.0, -600.0, -400.0])\n\ndef scale(v):\n    return (v - v.mean()) / v.std()\n\nprint(\"before:\", (error * km).mean().round(), (error * age).mean().round())\nprint(\"after: \", (error * scale(km)).mean().round(), (error * scale(age)).mean().round())"
},
{
"h": "<p>There is only <strong>one</strong> learning rate for both. If it is good for the km, the age almost does not move. If it is good for the age, the km explodes. After the scaling, one learning rate is good for both.</p><h3>Two common ways</h3><div class=\"scroll\"><table><tr><th>Name</th><th>Formula</th><th>Result</th></tr><tr><td>Min-max</td><td><code>(x - min) / (max - min)</code></td><td>between 0 and 1</td></tr><tr><td>Standardization</td><td><code>(x - mean) / std</code></td><td>mean 0, std 1</td></tr></table></div>"
},
{
"c": "import numpy as np\n\nkm = np.array([20000.0, 90000.0, 150000.0])\nprint((km - km.min()) / (km.max() - km.min()))\nprint((km - km.mean()) / km.std())"
},
{
"h": "<h3>Now the training works</h3>"
},
{
"c": "import numpy as np\n\nkm = np.array([20000.0, 90000.0, 150000.0])\nprice = np.array([9100.0, 6350.0, 4300.0])\nx = (km - km.mean()) / km.std()\n\nt0 = t1 = 0.0\nfor _ in range(500):\n    e = t0 + t1 * x - price\n    t0, t1 = t0 - 0.1 * e.mean(), t1 - 0.1 * (e * x).mean()\nprint(\"thetas for the scaled x:\", round(t0, 2), round(t1, 2))"
},
{
"h": "<h3>The trap: come back to km</h3><p>These thetas are for the <strong>scaled</strong> x. If you use them with a mileage in km, the price is absurd. The subject wants <code>theta0 + theta1 * mileage</code>, with a normal mileage. So convert the thetas. Replace x by its formula:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>price = t0 + t1 × (km - mean) / std\n      = (t0 - t1 × mean / std)  +  (t1 / std) × km\n\ntheta1 = t1 / std\ntheta0 = t0 - theta1 × mean</pre></div></div>"
},
{
"c": "mean, std = 86666.67, 53124.59\nt0, t1 = 6583.33, -1964.98\ntheta1 = t1 / std\ntheta0 = t0 - theta1 * mean\nprint(theta0, theta1)\nprint(\"price at 90000 km:\", theta0 + theta1 * 90000)"
},
{
"h": "<h3>When do you use it?</h3><div class=\"scroll\"><table><tr><th>Model</th><th>Scale the features?</th></tr><tr><td>everything trained with gradient descent</td><td>yes</td></tr><tr><td>neural networks, images too</td><td>yes: the pixels go from 0–255 to small numbers</td></tr><tr><td>models that compare distances, like k-nearest neighbours</td><td>yes, or the biggest feature decides alone</td></tr><tr><td>decision trees and random forests</td><td>no, they look at one feature at a time</td></tr></table></div><p><strong>Which one of the two?</strong> Take standardization if you do not know. Take min-max when the limits are clear, like pixels from 0 to 255.</p><h3>The rule that people forget</h3><p>Calculate the mean and the std on the <strong>training data</strong> only, and save them. For a new car, use the <strong>same</strong> two numbers. Do not calculate new ones: with one car, the std is 0.</p>"
}
],
"begin": "data = [10, 20, 40]\n\ndef scale(v):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint([round(scale(v), 2) for v in data])\nprint(round(scale(30), 2))\n",
"solved": [
{
"h": "<p>Scale [10, 20, 40] with min-max. Then scale a new value, 30, in the same way.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>min = 10, max = 40,</strong> so the size is 30.</li><li><strong>Formula:</strong> (10−10)/30 = 0, (20−10)/30 = 0.33, (40−10)/30 = 1.</li><li><strong>For the new value,</strong> use the <strong>same</strong> min and max: (30−10)/30 = 0.67. Never compute them again with the new data, or the model receives numbers that have another meaning.</li></ol>"
}
],
"solution": [
{
"c": "# the training data\ndata = [10, 20, 40]\n# the smallest and the biggest value of the training data\nlow, high = min(data), max(data)\n\n# scale one value\ndef scale(v):\n    # how far it is from low, compared with the full distance\n    return (v - low) / (high - low)\n\n# the smallest gives 0, the biggest gives 1\nprint([round(scale(v), 2) for v in data])\n# a new value uses the same low and high\nprint(round(scale(30), 2))"
}
],
"starter": "import numpy as np\nimport pandas as pd\n\ndef train_cars(km, price):\n    pass\n\n\ndf = pd.read_csv(\"cars.csv\")\nkm = df[\"km\"].to_numpy(dtype=float)\nprice = df[\"price\"].to_numpy(dtype=float)\nprint(train_cars(km, price))\n",
"tests": "import numpy as np, pandas as pd\nd = pd.read_csv(\"cars.csv\"); a, b = d[\"km\"].to_numpy(float), d[\"price\"].to_numpy(float)\nr = train_cars(a, b)\nassert r is not None, \"train_cars returns nothing yet.\"\ns, i = np.polyfit(a, b, 1)\nassert np.all(np.isfinite(r)), \"The result is nan or inf. Scale the km before the training.\"\nassert abs(r[1] - s) < 1e-4, f\"theta1 should be about {s:.4f}, but it is {r[1]:.4f}. Did you divide by the std at the end?\"\nassert abs(r[0] - i) < 5, f\"theta0 should be about {i:.0f}, but it is {r[0]:.0f}. Use theta0 = t0 - theta1 * mean.\"\nr = train_cars(np.array([1000.0, 2000, 3000]), np.array([10.0, 20, 30]))\nassert abs(r[1] - .01) < 1e-5 and abs(r[0]) < 1e-3, \"It must work with other data too.\"\n",
"practice": [
{
"h": "<p>Write <code>train_cars(km, price)</code>. It returns <code>(theta0, theta1)</code> for <strong>normal</strong> km.</p><ol><li>Scale the km with the mean and the std.</li><li>Do gradient descent (rate 0.1, 1000 epochs).</li><li>Convert the thetas back to km.</li></ol>"
}
],
"hints": [
"Keep <code>mean</code> and <code>std</code> in variables, because you need them again at the end.",
"Use the same loop as in the gradient descent lesson, with the scaled x.",
"The two last lines are the conversion from the course."
],
"quiz": [
{
"q": "After standardization, what are the mean and the std?",
"right": "mean 0 and std 1",
"wrong": [
"mean 1 and std 0",
"between 0 and 1"
],
"see": 1,
"why": "<code>(x - mean) / std</code>. Min-max is the one that gives values between 0 and 1."
},
{
"q": "What does scaling change in your data?",
"right": "only the unit, the information is the same",
"wrong": [
"it removes the strange values",
"it makes the points a perfect line"
],
"see": 2,
"why": "But the gradient is no longer gigantic, so the training works."
},
{
"q": "You trained with the scaled mileage. What must you do before you save the thetas?",
"right": "convert them back to normal km",
"wrong": [
"multiply them by 100",
"nothing"
],
"see": 3,
"why": "With a normal mileage, the thetas of the scaled x give an absurd price."
}
],
"summary": [
{
"h": "<p>Put the features on a small and similar scale before the training. Else the gradient is gigantic and the training explodes.</p><h3>What to remember</h3><ul><li>Min-max: <code>(x - min) / (max - min)</code> gives values from 0 to 1.</li><li>Standardization: <code>(x - mean) / std</code> gives a mean of 0 and a std of 1.</li><li>Only the unit changes, and not the information.</li><li>After the training, convert the thetas back to normal km. Or save the scale and use it for each new value.</li></ul>"
}
]
},
"ft_linear_regression::Machine learning basics::R² score": {
"level": 2,
"overview": [
{
"h": "<p><strong>R²</strong> (\"R squared\") says how good a regression is, on a scale that everybody understands.</p><ul><li><strong>1:</strong> perfect</li><li><strong>0:</strong> no better than always answering the average</li><li><strong>negative:</strong> worse than the average</li></ul><p>The bonus of your project asks for a program that measures the precision. R² is a good answer.</p>"
}
],
"course": [
{
"h": "<h3>The idea: compare with a lazy model</h3><p>The lazy model ignores the mileage and always answers the average price. How much of its error does your model remove?</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>R² = 1 - (squared errors of my model) / (squared errors of the average)</pre></div></div>"
},
{
"c": "import numpy as np\n\nreal = np.array([9100.0, 6350.0, 4300.0])\nguess = np.array([9160.0, 6570.0, 4350.0])\n\nmine = ((real - guess) ** 2).sum()\nlazy = ((real - real.mean()) ** 2).sum()\nprint(\"mine\", mine, \"lazy\", lazy)\nprint(\"R2\", 1 - mine / lazy)"
},
{
"h": "<h3>Why not only the MSE?</h3><p>An MSE of 50000: is it good? You cannot know without the unit and the size of the prices. R² has no unit, so an R² of 0.95 is always easy to read: the model explains 95% of the changes in the price.</p><h3>Be careful</h3><ul><li>A high R² on the training data does not prove that the model is good on <strong>new</strong> data. You will learn how to test this in the next project.</li><li>R² is not a percentage of right answers.</li><li>A low R² is not always your fault. Maybe the price depends on things that are not in the data, like the age or the brand.</li></ul>"
}
],
"begin": "real = [1, 2, 3]\nguess = [1, 2, 6]\n\n# write your code here\n",
"solved": [
{
"h": "<p>The real values are [1, 2, 3]. A model guesses [1, 2, 6]. Compute R² and explain it.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>My errors:</strong> 0, 0, 3. The sum of the squares is 9.</li><li><strong>The lazy model</strong> answers the average, 2. Its errors: −1, 0, 1. The sum of the squares is 2.</li><li><strong>R²</strong> = 1 − 9 / 2 = −3.5.</li><li><strong>Meaning:</strong> negative, so this model is worse than always answering 2. One very bad guess is enough.</li></ol>"
}
],
"solution": [
{
"c": "# the real values\nreal = [1, 2, 3]\n# the guesses\nguess = [1, 2, 6]\n\n# the average of the real values\naverage = sum(real) / len(real)\n# the squared errors of the model\nmine = sum((r - g) ** 2 for r, g in zip(real, guess))\n# the squared errors if we always guess the average\nlazy = sum((r - average) ** 2 for r in real)\n# 1 is perfect, 0 is like the average, below 0 is worse\nprint(1 - mine / lazy)"
}
],
"starter": "import numpy as np\nimport pandas as pd\n\ndef r2(real, guess):\n    pass\n\n\ndf = pd.read_csv(\"cars.csv\")\nscore = None\nprint(score)\n",
"tests": "import numpy as np\na = np.array([1.0, 2, 3])\nr = r2(a, a)\nassert r is not None and abs(r - 1) < 1e-12, f\"A perfect model must have 1. You have {r}.\"\nassert abs(r2(a, np.full(3, 2.0))) < 1e-12, \"Always answering the average must give 0.\"\nassert abs(r2(a, np.array([1.0, 2, 6])) + 3.5) < 1e-9, \"r2([1, 2, 3], [1, 2, 6]) should be -3.5.\"\nimport pandas as pd\nd = pd.read_csv(\"cars.csv\"); y = d[\"price\"]; g = 10000 - .038 * d[\"km\"]\nwant = 1 - ((y - g) ** 2).sum() / ((y - y.mean()) ** 2).sum()\nassert score is not None, \"Compute score.\"\nassert abs(score - want) < 1e-9, f\"score should be about {want:.4f}, but it is {score}. The real prices come first.\"\n",
"practice": [
{
"h": "<p>Write <code>r2(real, guess)</code> for NumPy arrays.</p><p>Then compute <code>score</code>: the R² on <code>cars.csv</code> of the model with theta0 = 10000 and theta1 = −0.038.</p>"
}
],
"hints": [
"The average in the lazy model is the average of the <strong>real</strong> values.",
"Compute the guesses first: <code>10000 - 0.038 * df[&quot;km&quot;]</code>."
],
"quiz": [
{
"q": "What does an R² of 0 mean?",
"right": "the model is no better than the average price",
"wrong": [
"the model is perfect",
"the model is always wrong"
],
"see": 0,
"why": "R² compares your error with the error of a lazy model that always says the average."
},
{
"q": "Why is R² easier to read than the MSE?",
"right": "it has no unit",
"wrong": [
"it is always bigger",
"it uses fewer cars"
],
"see": 1,
"why": "An MSE of 50000 says nothing without the unit and the size of the prices."
},
{
"q": "R² is 0.9 on the training data. What does it prove about new data?",
"right": "nothing yet",
"wrong": [
"90% of the new prices will be right",
"the model is ready"
],
"see": 2,
"why": "R² is not a percentage of right answers, and you must test on new data."
}
],
"summary": [
{
"h": "<p>R² compares your model with a lazy model that always answers the average. It has no unit, so it is easy to read.</p><h3>What to remember</h3><ul><li>1 is perfect, 0 is no better than the average, and negative is worse than the average.</li><li>It is not a percentage of right answers.</li><li>A good R² on the training data proves nothing about new data.</li></ul>"
}
]
},
"ft_linear_regression::build::Read and plot the dataset": {
"level": 2,
"overview": [
{
"h": "<p>First task of the project: load the data that comes with the subject, check it, and look at it.</p><p>These pages guide you, but they do not give you the final program. At your evaluation you must explain every line, so write it yourself.</p>"
}
],
"course": [
{
"h": "<h3>Prepare the folder</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>01-ft_linear_regression/project/\n    data.csv        from the subject\n    model.py        functions that both programs use\n    train.py\n    predict.py</pre></div></div>"
},
{
"h": "<p>Create the venv, install <code>numpy</code> and <code>matplotlib</code>, and add a <code>.gitignore</code>.</p><h3>Questions to answer before any training</h3><ol><li>How many rows are there? Are some values missing or impossible, like a negative price?</li><li>What are the smallest and the biggest values?</li><li>On the chart, do the points look like a line? Does it go up or down?</li><li>Is there a point far from all the others?</li></ol><h3>What can go wrong</h3><p>Your evaluator will try to break your program: no file, an empty file, a text in place of a number. Decide what happens in each case, and show a clear message, never a long error.</p>"
}
],
"begin": "rows = [(\"60000\", \"7700\"), (\"abc\", \"5000\"), (\"20000\", \"-10\"), (\"90000\", \"6350\")]\ngood, bad = [], 0\n\n# write your code here\n",
"solved": [
{
"h": "<p>Check a small dataset and count the bad rows, without crashing.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What is a bad row?</strong> A value that is not a number, or a negative one.</li><li><strong>Test each row alone,</strong> so one bad row does not stop the others.</li><li><strong>Tell the user</strong> how many rows were ignored. Never hide it.</li></ol>"
}
],
"solution": [
{
"c": "# the rows, as text like in a file\nrows = [(\"60000\", \"7700\"), (\"abc\", \"5000\"), (\"20000\", \"-10\"), (\"90000\", \"6350\")]\n\n# the good rows, and a counter of the bad ones\ngood, bad = [], 0\n# take the rows one by one\nfor km, price in rows:\n    # try this, it can fail\n    try:\n        # text into numbers\n        km, price = float(km), float(price)\n    # the text is not a number\n    except ValueError:\n        # count a bad row\n        bad += 1\n        # go to the next row\n        continue\n    # is one of the numbers negative?\n    if km < 0 or price < 0:\n        # count a bad row\n        bad += 1\n        # go to the next row\n        continue\n    # this row is good, keep it\n    good.append((km, price))\n\n# the good rows\nprint(good)\n# how many were bad\nprint(f\"{bad} rows ignored\")"
},
{
"h": "<p><strong>New syntax</strong></p><ul><li><code>good, bad = [], 0</code> creates two variables on one line: an empty list and the number 0.</li><li><code>continue</code> leaves this row and goes to the next one, like in C.</li><li><code>good.append((km, price))</code> has two pairs of parentheses. The inside pair makes a tuple, so the list gets <strong>one</strong> element with two values.</li></ul>"
}
],
"starter": "import csv\n\ndef load_data(path):\n    pass\n\n\nprint(load_data(\"cars.csv\"))\n",
"tests": "def put(name, text):\n    with open(name, \"w\") as f: f.write(text)\n    return name\nr = load_data(\"cars.csv\")\nassert r is not None and len(r[0]) == len(r[1]) == 10, \"cars.csv has 10 good rows.\"\nr = load_data(put(\"a.csv\", \"km,price\\n1,2\\nabc,5\\n3,-4\\n5,6\\n\"))\nassert [list(v) for v in r] == [[1.0, 5.0], [2.0, 6.0]], f\"Bad rows must be ignored. You returned {r}.\"\nfor name in [\"nothing-here.csv\", put(\"b.csv\", \"km,price\\n\"), put(\"c.csv\", \"km,price\\nx,y\\n\"), put(\"d.csv\", \"\")]:\n    try: load_data(name)\n    except ValueError as e: assert str(e), \"Give a message to your ValueError.\"\n    else: raise AssertionError(\"A missing file, or a file with no valid row, must raise a ValueError.\")\nr = load_data(put(\"e.csv\", \"km,price\\n1,2\\n7\\n\"))\nassert [list(v) for v in r] == [[1.0], [2.0]], \"A row with a missing column must be ignored too.\"\n",
"practice": [
{
"h": "<p>Write <code>load_data(path)</code> for your project. It returns <code>(kms, prices)</code>, two lists of floats.</p><p>If the file does not exist, or if it has no valid row, raise a <code>ValueError</code> with a clear message. Ignore the bad rows.</p>"
}
],
"hints": [
"Catch <code>FileNotFoundError</code>, then raise your own <code>ValueError</code>.",
"With <code>DictReader</code>, a missing column gives <code>None</code>. <code>float(None)</code> raises a <code>TypeError</code>, so catch both errors.",
"After the loop, test whether your list is empty."
],
"quiz": [
{
"q": "What do you do before any training?",
"right": "look for missing or impossible values, and draw the points",
"wrong": [
"choose the learning rate",
"save the thetas"
],
"see": 1,
"why": "A chart shows a strange point in one second."
},
{
"q": "Your evaluator gives an empty file. What should your program do?",
"right": "show a clear message",
"wrong": [
"show the long Python error",
"train with invented cars"
],
"see": 2,
"why": "Decide what happens in each bad case."
},
{
"q": "What is <code>model.py</code> for in this project?",
"right": "the functions that both programs use",
"wrong": [
"the data of the cars",
"the chart"
],
"see": 0,
"why": "So you write the hypothesis one time only."
}
],
"summary": [
{
"h": "<p>Before any training, load the data, check it, and look at it. Many problems are visible on the first chart.</p><h3>What to remember</h3><ul><li>Look for missing values, impossible values and strange points.</li><li>Decide what the program does with a missing, empty or broken file.</li><li>Put the functions that the two programs share in one file.</li></ul>"
}
]
},
"ft_linear_regression::build::Write the training program with gradient descent": {
"level": 3,
"overview": [
{
"h": "<p>This is the main program. It reads the data, finds theta0 and theta1, and saves them.</p><p>You already wrote all the pieces in the lessons. Now you put them together.</p>"
}
],
"course": [
{
"h": "<h3>The plan of train.py</h3><ol><li>Load the data (<code>load_data</code>).</li><li>Scale the mileage.</li><li>Start with both thetas at 0 and do gradient descent.</li><li>Convert the thetas back to normal km.</li><li>Save them.</li></ol><h3>What the subject wants to see</h3><ul><li>Use the formula of the subject, with tmp0 and tmp1 updated <strong>at the same time</strong>.</li><li><code>np.polyfit</code> does everything alone, so it is not allowed. But you can use it <strong>once, for yourself</strong>, to check your result.</li></ul><h3>How to find a bug</h3><p>Print the cost every 100 epochs.</p><ul><li>It goes up: the sign or the learning rate is wrong.</li><li>It does not move: the rate is too small, or you never update the thetas.</li><li>It goes down but the line is far from the points: look at the conversion back to km.</li></ul>"
}
],
"begin": "import numpy as np\n\nx = np.array([0.0, 1.0, 2.0])\ny = np.array([1.0, 3.0, 4.0])\nt0, t1, h = 0.7, -0.4, 1e-6\n\n# write your code here\n",
"solved": [
{
"h": "<p>Check that a gradient formula is right, by comparing it with small steps.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The formula says</strong> a slope. A small step in the cost also gives a slope. Both must be almost equal.</li><li><strong>The cost here</strong> is half of the MSE, because the subject removes the 2 of the derivative.</li><li><strong>Test at a random place,</strong> not at the bottom, where everything is 0.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the inputs\nx = np.array([0.0, 1.0, 2.0])\n# the right answers\ny = np.array([1.0, 3.0, 4.0])\n# the cost for any pair of parameters\ncost = lambda t0, t1: ((t0 + t1 * x - y) ** 2).mean() / 2\n\n# a point to test, and a very small step\nt0, t1, h = 0.7, -0.4, 1e-6\n# the errors at this point\ne = t0 + t1 * x - y\n# the formula for theta0, then the same slope with a small step\nprint(\"theta0:\", e.mean(), (cost(t0 + h, t1) - cost(t0, t1)) / h)\n# the formula for theta1, then the same slope with a small step\nprint(\"theta1:\", (e * x).mean(), (cost(t0, t1 + h) - cost(t0, t1)) / h)"
},
{
"h": "<p><strong>New syntax:</strong> <code>cost = lambda t0, t1: ...</code> is a small function on one line, without <code>def</code> and without <code>return</code>. It is like the arrow function of TypeScript: <code>(t0, t1) =&gt; ...</code>.</p>"
}
],
"starter": "import numpy as np\n\ndef train(kms, prices, rate=0.1, epochs=1000):\n    pass\n\n\nprint(train([20000, 60000, 90000, 150000], [9100, 7700, 6350, 4300]))\n",
"tests": "import numpy as np\nassert \"polyfit\" not in code and \"lstsq\" not in code and \"sklearn\" not in code, \"Write the gradient descent yourself.\"\nk, p = [20000, 60000, 90000, 150000], [9100, 7700, 6350, 4300]\nr = train(k, p)\nassert r is not None, \"train returns nothing yet.\"\ns, i = np.polyfit(k, p, 1)\nassert np.all(np.isfinite(r)), \"The result is nan or inf. Did you scale the km?\"\nassert abs(r[1] - s) < 1e-4 and abs(r[0] - i) < 5, f\"The result should be about ({i:.0f}, {s:.4f}), but it is ({r[0]:.0f}, {r[1]:.4f}).\"\nr = train([5, 5, 5], [10, 20, 30])\nassert np.all(np.isfinite(r)) and abs(r[0] + r[1] * 5 - 20) < 1e-6 and r[1] == 0, \"With the same km everywhere, return the average price and 0.\"\n",
"practice": [
{
"h": "<p>Write <code>train(kms, prices)</code>. It receives two <strong>lists</strong>, as they come from <code>load_data</code>, and returns <code>(theta0, theta1)</code> for normal km.</p><p>One more difficult case: when all the cars have the same mileage, the std is 0 and you cannot divide. Then return the average price and a slope of 0.</p>"
}
],
"hints": [
"Turn the lists into arrays first: <code>np.array(kms, dtype=float)</code>.",
"Test <code>if std == 0</code> before you scale.",
"The rest is the <code>train_cars</code> exercise from the feature scaling lesson."
],
"quiz": [
{
"q": "What comes just after the gradient descent?",
"right": "convert the thetas back to normal km",
"wrong": [
"scale the mileage",
"load the data again"
],
"see": 0,
"why": "Then save them."
},
{
"q": "Why is <code>np.polyfit</code> not allowed?",
"right": "it does everything alone",
"wrong": [
"it is too slow",
"it gives a wrong line"
],
"see": 1,
"why": "But you can use it once, for yourself, to check your result."
},
{
"q": "The cost goes down, but the line is far from the points. Where do you look?",
"right": "at the conversion back to km",
"wrong": [
"at the name of the file",
"at the number of epochs"
],
"see": 2,
"why": "The training worked, so the mistake is after it."
}
],
"summary": [
{
"h": "<p>The program puts all the pieces in order: read, scale, train, convert the thetas back, save.</p><h3>What to remember</h3><ul><li>The two thetas start at 0, and change at the same time.</li><li>Print the cost sometimes: it must go down.</li><li>If the cost goes down but the line is wrong, look at the conversion back to km.</li><li>Write the algorithm yourself. Use <code>np.polyfit</code> only to check.</li></ul>"
}
]
},
"ft_linear_regression::build::Save theta0 and theta1 to a file": {
"level": 2,
"overview": [
{
"h": "<p>The training and the prediction are two separate programs. The file is the only thing that connects them.</p>"
}
],
"course": [
{
"h": "<h3>What to save</h3><p>Only the two thetas for normal km. If you save the scaled ones, you must also save the mean and the std. Converting before is simpler and safer.</p><h3>Difficult cases</h3><ul><li>No file yet: the prediction must use 0 and 0.</li><li>A damaged file: show a message, do not crash.</li><li><code>nan</code>: never save it. It means that the training failed.</li></ul>"
},
{
"c": "import math\nprint(math.isfinite(7680.5), math.isfinite(float(\"nan\")), math.isfinite(float(\"inf\")))"
},
{
"h": "<p><code>nan</code> means \"not a number\", for example the result of an impossible calculation. <code>inf</code> means a number without limit. <code>math.isfinite(x)</code> is True only for a normal number.</p>"
}
],
"begin": "import json\n\ndef read_settings(path):\n    pass          # write your code here, in place of pass\n\n\n# try it\nwith open(\"bad.json\", \"w\") as f:\n    f.write(\"{oops\")            # a damaged file\nprint(read_settings(\"missing.json\"))\nprint(read_settings(\"bad.json\"))\n",
"solved": [
{
"h": "<p>Read a settings file that may be damaged.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Two different problems:</strong> the file is missing, or its content is not valid JSON.</li><li><strong>Missing</strong> is normal, so use the default value.</li><li><strong>Damaged</strong> is not normal, so tell the user.</li></ol>"
}
],
"solution": [
{
"c": "# to read and write JSON\nimport json\n\n# path is the name of the file\ndef read_settings(path):\n    # try this, it can fail\n    try:\n        # open the file to read it\n        with open(path) as f:\n            # JSON text becomes a Python dict\n            return json.load(f)\n    # the file does not exist\n    except FileNotFoundError:\n        # use the default settings\n        return {\"level\": 1}\n    # the file exists, but it is not good JSON\n    except json.JSONDecodeError:\n        # tell the user\n        print(f\"{path} is damaged. I use the default settings.\")\n        # use the default settings too\n        return {\"level\": 1}\n\n# make a damaged file for the test\nwith open(\"bad.json\", \"w\") as f:\n    # this is not JSON\n    f.write(\"{oops\")\n# a file that does not exist\nprint(read_settings(\"missing.json\"))\n# the damaged file\nprint(read_settings(\"bad.json\"))"
}
],
"starter": "import json\nimport math\n\ndef save_thetas(path, theta0, theta1):\n    pass\n\n\ndef load_thetas(path):\n    pass\n\n\nsave_thetas(\"thetas.json\", 9900.0, -0.037)\nprint(load_thetas(\"thetas.json\"))\n",
"tests": "r = load_thetas(\"not-there.json\")\nassert r is not None and tuple(r) == (0, 0), f\"With no file, return (0.0, 0.0). You returned {r}.\"\nsave_thetas(\"t.json\", 5.5, -2.0)\nassert tuple(load_thetas(\"t.json\")) == (5.5, -2.0), f\"load_thetas gives {load_thetas('t.json')} after saving 5.5 and -2.0.\"\nfor bad in (float(\"nan\"), float(\"inf\")):\n    try: save_thetas(\"t.json\", bad, 1.0)\n    except ValueError: pass\n    else: raise AssertionError(\"Saving nan or inf must raise a ValueError.\")\nassert tuple(load_thetas(\"t.json\")) == (5.5, -2.0), \"A refused save must not change the file. Test the values before you open it.\"\nfor text in (\"{oops\", '{\"theta0\": 1}', \"\", \"[]\"):\n    with open(\"t.json\", \"w\") as f: f.write(text)\n    try: load_thetas(\"t.json\")\n    except ValueError: pass\n    except Exception as e: raise AssertionError(f\"With the content {text!r}, raise a ValueError, not a {type(e).__name__}.\")\n    else: raise AssertionError(f\"With the content {text!r}, raise a ValueError.\")\n",
"practice": [
{
"h": "<p>Write the final version of <code>save_thetas</code> and <code>load_thetas</code>.</p><ul><li><code>save_thetas</code> raises a <code>ValueError</code> if a theta is <code>nan</code> or infinite, and then it does not touch the file</li><li><code>load_thetas</code> returns <code>(0.0, 0.0)</code> when the file is missing</li><li><code>load_thetas</code> raises a <code>ValueError</code> when the file is damaged, or when a theta is missing</li></ul>"
}
],
"hints": [
"<code>math.isfinite(x)</code> is False for <code>nan</code> and for infinite numbers.",
"<code>json.JSONDecodeError</code> is already a kind of <code>ValueError</code>.",
"A missing key raises a <code>KeyError</code>, and <code>[][&quot;theta0&quot;]</code> raises a <code>TypeError</code>. Catch both, and raise a <code>ValueError</code>."
],
"quiz": [
{
"q": "Which thetas are the simplest to save?",
"right": "the ones for normal km",
"wrong": [
"the scaled ones alone",
"all the thetas of every epoch"
],
"see": 0,
"why": "With the scaled ones, you must also save the mean and the std."
},
{
"q": "The file does not exist yet. Which thetas does the prediction use?",
"right": "0 and 0",
"wrong": [
"1 and 1",
"random ones"
],
"see": 1,
"why": "The subject wants a guess of 0 before the training."
},
{
"q": "theta1 is <code>nan</code> after the training. What do you do?",
"right": "do not save it, the training failed",
"wrong": [
"save it as 0",
"save it, the prediction will repair it"
],
"see": 1,
"why": "<code>math.isfinite</code> finds this problem."
}
],
"summary": [
{
"h": "<p>The file is the only connection between the training program and the prediction program.</p><h3>What to remember</h3><ul><li>Save the thetas for normal km: then the prediction needs nothing else.</li><li>If there is no file yet, use 0 and 0.</li><li>Never save <code>nan</code> or <code>inf</code>. Test with <code>math.isfinite</code>.</li></ul>"
}
]
},
"ft_linear_regression::build::Write the program that asks for a mileage and gives a price": {
"level": 2,
"overview": [
{
"h": "<p>The second program: ask for a mileage, load the thetas, print the estimated price. It is short, but people will use it, so it must accept bad input without crashing.</p>"
}
],
"course": [
{
"h": "<h3>Ask the user</h3><p><code>input()</code> waits for the user and always returns a <strong>text</strong>. On this page, a box appears under the code: write there what the user would type.</p>"
},
{
"c": "name = input(\"Your name? \")\nprint(\"Hello\", name)"
},
{
"h": "<h3>Ask again until the answer is good</h3>"
},
{
"c": "while True:\n    text = input(\"Mileage: \")\n    try:\n        km = float(text)\n        break\n    except ValueError:\n        print(\"Please type a number.\")\nprint(\"Thank you:\", km)"
},
{
"h": "<p><strong>New syntax:</strong> <code>while True</code> repeats without end. Only <code>break</code> can leave it. If <code>float(text)</code> fails, Python jumps to <code>except</code>, so it never reaches <code>break</code>, and the question comes again. Try it with two lines in the box: <code>abc</code>, then <code>60000</code>.</p><h3>Decide before you code</h3><ul><li>What if the mileage is negative?</li><li>What if the estimated price is negative, for a car with 500000 km?</li><li>What if the user presses Ctrl+C or Ctrl+D? In Python, these are <code>KeyboardInterrupt</code> and <code>EOFError</code>.</li><li><code>float(&quot;nan&quot;)</code> and <code>float(&quot;inf&quot;)</code> work without an error! Refuse them.</li></ul>"
}
],
"begin": "def ask_age():\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(\"You are\", ask_age())\n",
"solved": [
{
"h": "<p>Ask for an age between 0 and 120, and ask again while the answer is wrong.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Two kinds of wrong answers:</strong> not a number, and a number out of the limits.</li><li><strong>A loop without a known number of turns:</strong> <code>while True</code>, and <code>return</code> when it is good.</li><li><strong>Put it in a function,</strong> so the main program stays simple.</li></ol>"
}
],
"solution": [
{
"c": "# a function that returns only a good age\ndef ask_age():\n    # repeat until we return\n    while True:\n        # try this, it can fail\n        try:\n            # ask, and change the text into a whole number\n            age = int(input(\"Age: \"))\n        # the text was not a number\n        except ValueError:\n            # explain what we want\n            print(\"Please type a whole number.\")\n            # ask again\n            continue\n        # is it a possible age?\n        if 0 <= age <= 120:\n            # yes: leave the loop and the function\n            return age\n        # no: explain, and the loop asks again\n        print(\"The age must be between 0 and 120.\")\n\n# use the function\nprint(\"You are\", ask_age())"
},
{
"h": "<p><strong>New syntax:</strong> <code>0 &lt;= age &lt;= 120</code> checks two limits at once. In C you must write <code>0 &lt;= age &amp;&amp; age &lt;= 120</code>. And here <code>return</code> leaves the loop and the function together. To run it, type for example <code>ten</code>, <code>200</code> and <code>25</code> in the box, one per line.</p>"
}
],
"starter": "theta0 = 9900\ntheta1 = -0.037\n\n# write your program here\n# mileage = input(\"Mileage: \")\n",
"tests": "assert \"Estimated price: 7680.00\" in run(\"60000\"), 'For 60000, print exactly \"Estimated price: 7680.00\".'\nassert \"Estimated price: 9900.00\" in run(\"0\"), \"0 is a valid mileage.\"\nassert \"Estimated price: 7680.00\" in run(\"abc\", \"60000\"), 'After \"abc\", ask again.'\nassert \"Estimated price: 7680.00\" in run(\"-5\", \"\", \"60000\"), \"After a negative number or an empty answer, ask again.\"\nassert \"Estimated price: 0.00\" in run(\"400000\"), \"A negative price must be shown as 0.00.\"\nassert \"Estimated price: 7680.00\" in run(\"nan\", \"60000\"), 'float(\"nan\") works without an error. Refuse it, and ask again.'\n",
"practice": [
{
"h": "<p>Write the full program. Use <code>theta0 = 9900</code> and <code>theta1 = -0.037</code>.</p><ul><li>Ask for the mileage. Ask again if the answer is not a number or is negative.</li><li>Print the result like this: <code>Estimated price: 7680.00</code></li><li>A price below 0 must be shown as <code>0.00</code>.</li></ul><p>Write test answers in the box before you press Run.</p>"
}
],
"hints": [
"Use <code>while True</code> with <code>try</code>, <code>except ValueError</code> and <code>break</code>.",
"<code>max(0, price)</code> gives 0 when the price is negative.",
"<code>nan</code> compared with anything is False. So test what is <strong>good</strong>: <code>if km &gt;= 0:</code> accepts, everything else is refused. Also refuse <code>inf</code> with <code>math.isfinite</code>."
],
"quiz": [
{
"q": "What type does <code>input()</code> return?",
"right": "always text",
"wrong": [
"a number if the user types a number",
"<code>None</code>"
],
"see": 0,
"why": "Convert it with <code>float()</code>, inside a <code>try</code>."
},
{
"q": "The user types <code>abc</code>. What should the program do?",
"right": "show a message and ask again",
"wrong": [
"stop with an error",
"use 0"
],
"see": 1,
"why": "<code>float(&quot;abc&quot;)</code> gives a <code>ValueError</code>. Catch it, and stay in the loop."
},
{
"q": "Why must you also test for <code>nan</code> and <code>inf</code>?",
"right": "<code>float(&quot;nan&quot;)</code> works without an error",
"wrong": [
"<code>input()</code> refuses them",
"they are negative"
],
"see": 2,
"why": "They pass through <code>float()</code>, so you must refuse them yourself."
}
],
"summary": [
{
"h": "<p>Ask for a mileage, load the thetas, and print the price. The difficult part is to never crash.</p><h3>What to remember</h3><ul><li><code>input()</code> always gives text. Convert it with <code>float()</code> inside a <code>try</code>.</li><li>After a bad input, show a message and ask again.</li><li><code>float(&quot;nan&quot;)</code> and <code>float(&quot;inf&quot;)</code> give no error, so refuse them yourself.</li></ul>"
}
]
},
"ft_linear_regression::build::Bonus: draw the regression line over the data": {
"level": 1,
"overview": [
{
"h": "<p>The bonus shows your result: the points and the line that your program found, on the same chart. In your evaluation, this is the best proof that your training works.</p>"
}
],
"course": [
{
"h": "<h3>What a good chart has</h3><ul><li>the cars as points, and the model as a line</li><li>a name with the unit on each axis</li><li>a legend, and a title that says something useful, for example the equation of the line</li></ul><p>Look at the line. Does it pass through the middle of the points? Are there about as many points above as below?</p><h3>Show the errors too</h3><p>A small vertical line between each point and the model makes the error visible. The training makes the squares of these lines as small as possible.</p>"
},
{
"c": "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.array([1.0, 2.0, 3.0, 4.0])\ny = np.array([2.5, 3.5, 6.5, 7.0])\nline = 0.7 + 1.65 * x\n\nplt.vlines(x, line, y, color=\"gray\", linestyle=\"dashed\")\nplt.scatter(x, y)\nplt.plot(x, line, color=\"red\")\nplt.show()"
}
],
"begin": "import numpy as np\nimport matplotlib.pyplot as plt\n\nx = np.array([3.0, 1.0, 4.0, 2.0])\ny = np.array([6.5, 2.5, 7.0, 3.5])\nt0, t1 = 0.7, 1.65          # the line is t0 + t1 * x\n\n# write your code here\n",
"solved": [
{
"h": "<p>Draw a line that covers the whole chart, even when the points are not in order.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The problem:</strong> <code>plt.plot</code> connects the points in the order it receives them. For a perfect line it still looks right, but it stops at the last point.</li><li><strong>Better:</strong> a line needs only two points. Take the smallest and the biggest x.</li><li><strong>Compute y</strong> for these two with the model.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n# to draw charts\nimport matplotlib.pyplot as plt\n\n# the inputs, not in order\nx = np.array([3.0, 1.0, 4.0, 2.0])\n# the values of the points\ny = np.array([6.5, 2.5, 7.0, 3.5])\n\n# only the two ends are needed for a line\nends = np.array([x.min(), x.max()])\n# draw the points\nplt.scatter(x, y)\n# calculate the line at the two ends, and draw it\nplt.plot(ends, 0.7 + 1.65 * ends, color=\"red\")\n# show the chart\nplt.show()"
}
],
"starter": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndef draw(kms, prices, theta0, theta1):\n    pass\n\n\ndf = pd.read_csv(\"cars.csv\")\ndraw(df[\"km\"].to_numpy(), df[\"price\"].to_numpy(), 9956.6, -0.0393)\nplt.show()\n",
"tests": "import numpy as np, matplotlib.pyplot as plt\nplt.close(\"all\")\na, b = np.array([3.0, 1.0, 2.0]), np.array([9.0, 5.0, 7.0])\ndraw(a, b, 3, 2)\nassert plt.get_fignums(), \"draw does not make a chart yet.\"\nax = plt.gca()\nassert ax.collections and len(ax.collections[-1].get_offsets()) == 3 or any(len(c.get_offsets()) == 3 for c in ax.collections if hasattr(c, \"get_offsets\")), \"Draw the cars with plt.scatter.\"\nassert ax.lines, \"Draw the model with plt.plot.\"\nx, y = map(np.asarray, ax.lines[0].get_data())\nassert np.allclose(y, 3 + 2 * x), \"The line must use theta0 and theta1 from the arguments.\"\nassert x.min() == 1 and x.max() == 3, \"The line must go from the smallest to the biggest mileage.\"\nassert ax.get_xlabel() and ax.get_ylabel() and ax.get_title(), \"Add both axis names and a title.\"\n",
"practice": [
{
"h": "<p>Write <code>draw(kms, prices, theta0, theta1)</code>. Draw the points and the line, name both axes, and add a title. The line must go from the smallest to the biggest mileage.</p>"
}
],
"hints": [
"Build the two ends as in the exercise above.",
"<code>plt.xlabel</code>, <code>plt.ylabel</code> and <code>plt.title</code>."
],
"quiz": [
{
"q": "How do the data and the model look on a good chart?",
"right": "points for the cars, a line for the model",
"wrong": [
"a line for the cars, points for the model",
"two lines"
],
"see": 0,
"why": "Add the unit on each axis, and a legend."
},
{
"q": "What does a small vertical line between a point and the model show?",
"right": "the error for this car",
"wrong": [
"the slope",
"the mileage"
],
"see": 1,
"why": "The training makes the squares of these lines as small as possible."
},
{
"q": "Almost all the points are above the line. What does this say?",
"right": "the line is not in the middle, so the model is not good yet",
"wrong": [
"the model is perfect",
"the axes have no names"
],
"see": 0,
"why": "There should be about as many points above as below."
}
],
"summary": [
{
"h": "<p>Put the cars and the line of the model on one chart. It is the clearest proof that the training works.</p><h3>What to remember</h3><ul><li>Points for the data, and a line for the model.</li><li>The vertical distance between a point and the line is the error for this car.</li><li>A good line has about as many points above as below.</li></ul>"
}
]
},
"ft_linear_regression::build::Bonus: calculate the precision of your model": {
"level": 1,
"overview": [
{
"h": "<p>A third program reads the data and the thetas, and says how good the model is. Then your project is finished.</p>"
}
],
"course": [
{
"h": "<h3>Which numbers to show</h3><ul><li><strong>R²:</strong> the quality on a scale where 1 is perfect</li><li><strong>RMSE:</strong> the usual error, in the unit of the price</li><li><strong>MAE</strong> (mean absolute error): the average distance, without squares. A very bad guess changes it less than it changes the RMSE.</li></ul>"
},
{
"c": "import numpy as np\n\nerror = np.array([100.0, -100.0, 100.0, 900.0])\nprint(\"MAE \", np.abs(error).mean())\nprint(\"RMSE\", np.sqrt((error ** 2).mean()))"
},
{
"h": "<p>Read <code>np.sqrt((error ** 2).mean())</code> from the inside to the outside: square each error, take the mean, then the square root. <code>np.abs(error)</code> removes the minus sign of each value. The RMSE is much bigger here because of the error of 900. When the two numbers are far apart, look for a strange point in your data.</p><h3>Prepare your evaluation</h3><p>Can you answer these without looking at your code?</p><ol><li>Why do you scale the mileage, and how do you come back to km?</li><li>Why must theta0 and theta1 be updated at the same time?</li><li>What happens if the learning rate is 10 times bigger?</li><li>Why do we square the errors?</li><li>What does an R² of 0.7 mean?</li></ol><p>If one is difficult, open its lesson again. You can also explain it aloud to a friend: if they understand, you know it.</p>"
}
],
"begin": "import numpy as np\n\nerrors = {\"A\": [10, 10, 10, 10], \"B\": [0, 0, 0, 40]}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Compare two models with MAE and RMSE. Model A has the errors [10, 10, 10, 10]. Model B has [0, 0, 0, 40].</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>MAE:</strong> both have 40 / 4 = 10. The same!</li><li><strong>RMSE of A:</strong> the square root of 100 = 10.</li><li><strong>RMSE of B:</strong> the square root of (1600 / 4) = 20.</li><li><strong>Conclusion:</strong> the RMSE sees that B makes one big error. Which model is better depends on your problem.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# take each model with its errors\nfor name, e in [(\"A\", [10, 10, 10, 10]), (\"B\", [0, 0, 0, 40])]:\n    # a list becomes an array, for the maths\n    e = np.array(e, dtype=float)\n    # MAE: mean without the signs. RMSE: root of the mean of the squares\n    print(name, \"MAE\", np.abs(e).mean(), \"RMSE\", np.sqrt((e ** 2).mean()))"
}
],
"starter": "import numpy as np\n\ndef evaluate(kms, prices, theta0, theta1):\n    pass\n\n\nprint(evaluate([1, 2, 3], [1, 2, 6], 0, 1))\n",
"tests": "r = evaluate([1, 2, 3], [1, 2, 6], 0, 1)\nassert isinstance(r, dict) and set(r) == {\"r2\", \"rmse\", \"mae\"}, \"Return a dict with r2, rmse and mae.\"\nassert abs(r[\"mae\"] - 1) < 1e-9, f\"mae should be 1, but it is {r['mae']}.\"\nassert abs(r[\"rmse\"] - 3 ** .5) < 1e-9, f\"rmse should be about 1.732, but it is {r['rmse']}.\"\nassert abs(r[\"r2\"] - (1 - 9 / 14)) < 1e-9, f\"r2 should be about 0.357, but it is {r['r2']}.\"\np = evaluate([1, 2], [3, 5], 1, 2)\nassert p[\"r2\"] == 1 and p[\"rmse\"] == 0 and p[\"mae\"] == 0, \"A perfect model has r2 = 1 and no error.\"\nassert evaluate([1, 2], [5, 5], 0, 1)[\"r2\"] is None, \"When all prices are equal, r2 must be None.\"\n",
"practice": [
{
"h": "<p>Write <code>evaluate(kms, prices, theta0, theta1)</code>. It returns a dict with the keys <code>&quot;r2&quot;</code>, <code>&quot;rmse&quot;</code> and <code>&quot;mae&quot;</code>.</p><p>When all the prices are equal, R² cannot be computed, because you would divide by 0. Return <code>None</code> for <code>&quot;r2&quot;</code> in that case.</p>"
}
],
"hints": [
"Turn the lists into arrays first.",
"One line for the errors, then one line for each of the three numbers.",
"Compute the \"lazy\" sum first, and test whether it is 0."
],
"quiz": [
{
"q": "The RMSE is much bigger than the MAE. What do you look for?",
"right": "a strange point with a big error",
"wrong": [
"a missing file",
"a smaller learning rate"
],
"see": 0,
"why": "The square gives a lot of weight to one very bad guess."
},
{
"q": "Which number is the average distance, without squares?",
"right": "the MAE",
"wrong": [
"the RMSE",
"R²"
],
"see": 0,
"why": "A very bad guess changes the MAE less than the RMSE."
},
{
"q": "What does an R² of 0.7 mean?",
"right": "the model explains 70% of the changes in the price",
"wrong": [
"70% of the prices are right",
"the price is wrong by 0.7"
],
"see": 1,
"why": "Compare it with the lazy model that always says the average."
}
],
"summary": [
{
"h": "<p>Some numbers together say how good the model is. Each one answers another question.</p><h3>What to remember</h3><ul><li><strong>MAE:</strong> the average distance, in the unit of the price.</li><li><strong>RMSE:</strong> like the MAE, but big errors count much more.</li><li><strong>R²:</strong> how much better you are than the average price.</li><li>An RMSE much bigger than the MAE says that some guesses are very bad.</li></ul>"
}
]
}
});
