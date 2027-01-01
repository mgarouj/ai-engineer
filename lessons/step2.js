// Made by build.py from step2/*.md. Edit those files, not this one.
Object.assign(LESSONS, {
"dslr::Statistics::Count, min, max": {
"level": 2,
"overview": [
{
"h": "<p>The first three questions about any column of data: <strong>how many</strong> values are there, what is the <strong>smallest</strong>, and what is the <strong>biggest</strong>?</p><p>They look too easy, but they find most problems in a dataset: missing values, impossible values, and wrong units. In <code>dslr</code> you write them yourself, without the ready functions.</p>"
}
],
"course": [
{
"h": "<h3>Our practice class</h3><p>From here, the code boxes have a file called <code>students.csv</code>. It is an <strong>invented</strong> class of 200 students. The file of your 42 project is different, so you will have to explore it yourself.</p><p><strong>Example 1: look at the first lines of the file</strong></p>"
},
{
"c": "with open(\"students.csv\") as f:\n    for i in range(5):\n        print(f.readline().strip())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Index,House,Hand,Potions,Runes,Flying,History,Astronomy\n0,Gryffindor,Right,45.8,13.11,80.2,66.1,\n1,Hufflepuff,Right,42.9,4.68,59.7,63.7,\n2,Slytherin,Left,77.2,4.56,64.0,47.6,77.2\n3,Slytherin,Right,70.1,1.33,49.7,58.8,93.35</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>f.readline()</code> reads one line each time, so the loop shows 5 lines.</li><li>The first one has the names of the columns.</li><li>The line of student 0 ends with a comma and nothing after it: the grade in Astronomy is missing.</li></ul><p>Look at the end of the first lines: two commas with nothing between them, or a comma at the end, mean that a grade is <strong>missing</strong>.</p><h3>Count only the real values</h3><p>The count is not the number of rows. It is the number of values that exist.</p><p><strong>Example 2: count the grades that exist</strong></p>"
},
{
"c": "import csv\n\nwith open(\"students.csv\") as f:\n    rows = list(csv.DictReader(f))\n\npotions = [float(r[\"Potions\"]) for r in rows if r[\"Potions\"] != \"\"]\nprint(\"rows:\", len(rows))\nprint(\"grades in Potions:\", len(potions))\nprint(\"missing:\", len(rows) - len(potions))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>rows: 200\ngrades in Potions: 196\nmissing: 4</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>list(csv.DictReader(f))</code> makes a list with one dict for each student: 200 rows.</li><li><code>if r[&quot;Potions&quot;] != &quot;&quot;</code> leaves out the empty grades.</li><li>200 - 196 = 4 grades are missing.</li></ul><h3>Find the minimum</h3><p>Remember the best value so far. Look at each value: if it is smaller, it becomes the new best.</p><p><strong>Example 3: find the smallest value</strong></p>"
},
{
"c": "values = [45.8, 42.9, 77.2, 24.3, 62.6]\nsmallest = values[0]\nfor v in values:\n    if v < smallest:\n        smallest = v\n        print(\"new smallest:\", smallest)\nprint(\"result:\", smallest)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>new smallest: 42.9\nnew smallest: 24.3\nresult: 24.3</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We start with the first value, 45.8.</li><li>42.9 is smaller, so it becomes the new best. 77.2 is not. 24.3 is smaller again.</li><li>At the end, <code>smallest</code> is 24.3.</li></ul><p>Start with the <strong>first value</strong>, never with 0. With 0, a list of positive numbers would always give 0.</p><h3>What these numbers tell you</h3><ul><li>Different counts in different columns: some values are missing.</li><li>A minimum of −5 for a grade: something is wrong in the file.</li><li>One column goes from 0 to 1 and another from 0 to 100000: you will need scaling.</li></ul>"
}
],
"begin": "values = [3, None, -2, 8, None]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Find the count, the min and the max of <code>[3, None, -2, 8, None]</code> in only one loop.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>None is not a value,</strong> so skip it first.</li><li><strong>I cannot start with the first element,</strong> because it could be None. So I start with <code>None</code>, which means \"nothing seen yet\".</li><li><strong>For each real value:</strong> add 1 to the count. Then change the min if there is no min yet, or if the value is smaller. Do the same for the max.</li><li><strong>Expected:</strong> count 3, min −2, max 8.</li></ol>"
}
],
"solution": [
{
"c": "# None means that the value is absent\nvalues = [3, None, -2, 8, None]\n\n# how many values we have\ncount = 0\n# we do not know the min and the max yet\nlow = high = None\n# look at each value\nfor v in values:\n    # is the value absent?\n    if v is None:\n        # go to the next one\n        continue\n    # count it\n    count += 1\n    # is it the first value, or a smaller one?\n    if low is None or v < low:\n        # the new min\n        low = v\n    # is it the first value, or a bigger one?\n    if high is None or v > high:\n        # the new max\n        high = v\n# print the three results\nprint(count, low, high)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>3 -2 8</pre></div></div>"
}
],
"starter": "def summary(texts):\n    pass\n\n\nprint(summary([\"45.8\", \"\", \"24.3\", \"77.2\"]))\n",
"tests": "import re\nassert not re.search(r\"\\b(min|max|len|sum|sorted)\\s*\\(|\\bimport\\b|\\.sort\\(|\\.count\\(\", code), \"Write it with a loop, without min, max, len, sum, sorted, count or import.\"\nr = summary([\"45.8\", \"\", \"24.3\", \"77.2\"])\nassert r is not None, \"summary returns nothing yet.\"\nassert tuple(r) == (3, 24.3, 77.2), f\"You returned {r}. It should be (3, 24.3, 77.2).\"\nassert tuple(summary([\"-5\", \"-9\"])) == (2, -9, -5), \"It must work with negative numbers too. Do you start with 0?\"\nassert tuple(summary([\"9\", \"10\"])) == (2, 9, 10), \"Compare numbers, not texts. As texts, \\\"10\\\" comes before \\\"9\\\".\"\nassert tuple(summary([\"\", \"\"])) == (0, None, None), \"With no value, return (0, None, None).\"\n",
"practice": [
{
"h": "<p>Write <code>summary(texts)</code>. It receives a list of texts, as they come from a CSV file. An empty text <code>&quot;&quot;</code> is a missing value.</p><p>Return <code>(count, min, max)</code> as numbers. If there is no value at all, return <code>(0, None, None)</code>. Do not use <code>min</code>, <code>max</code>, <code>len</code>, <code>sum</code>, <code>sorted</code> or an import.</p>"
}
],
"hints": [
"Skip the empty texts first, with <code>if t == &quot;&quot;: continue</code>.",
"Use <code>float(t)</code> before you compare.",
"Start <code>low</code> and <code>high</code> with <code>None</code>, as in the exercise above."
],
"quiz": [
{
"q": "A column has 200 rows, and 5 grades are missing. What is the count?",
"right": "195",
"wrong": [
"200",
"5"
],
"see": 1,
"why": "Count only the values that exist."
},
{
"q": "You search the minimum. Why do you start with the first value and not with 0?",
"right": "with 0, positive numbers would always give 0",
"wrong": [
"0 is not a number",
"it is faster"
],
"see": 2,
"why": "No positive value is smaller than 0, so 0 would stay."
},
{
"q": "The minimum of a grade is −5. What does it tell you?",
"right": "something is wrong in the file",
"wrong": [
"you need a smaller learning rate",
"nothing, this is normal"
],
"see": 3,
"why": "These simple numbers find impossible values."
}
],
"summary": [
{
"h": "<p>Three simple numbers that you look at first in each column. They find missing values, impossible values and wrong units.</p><h3>What to remember</h3><ul><li>Count only the values that exist.</li><li>To find the min or the max, start with the <strong>first value</strong>, and not with 0.</li><li>A minimum or a maximum that is impossible means a mistake in the file.</li></ul>"
}
]
},
"dslr::Statistics::Percentiles and quartiles": {
"level": 1,
"overview": [
{
"h": "<p>Sort your values from small to big. The <strong>25th percentile</strong> is the value with 25% of the data below it. The 25%, 50% and 75% are called <strong>quartiles</strong>, and the 50% is the <strong>median</strong>: the middle.</p><p>They describe the data better than the mean when a few values are very strange.</p>"
}
],
"course": [
{
"h": "<h3>The median is hard to disturb</h3><p><strong>Example 1: one very rich person</strong></p>"
},
{
"c": "import statistics\n\nsalaries = [2000, 2100, 2200, 2300, 2400]\nprint(statistics.mean(salaries), statistics.median(salaries))\n\nsalaries[-1] = 100000\nprint(statistics.mean(salaries), statistics.median(salaries))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>2200 2200\n21720 2200</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>At the start, the mean and the median are both 2200.</li><li><code>salaries[-1] = 100000</code> changes the last salary. The mean jumps to 21720.</li><li>The median is the value in the middle, and it is still 2200.</li></ul><p>The mean jumped, and it does not describe anybody anymore. The median did not move.</p><h3>How to compute a percentile</h3><ol><li>Sort the values.</li><li>Find the position: <code>(n - 1) × p / 100</code>.</li><li>If the position is a whole number, take that value.</li><li>If it is between two values, take a part of the way between them. This is called <strong>interpolation</strong>.</li></ol><p><strong>Example 2: find the 25% by hand</strong></p>"
},
{
"c": "values = [10, 20, 30, 40]\nposition = (len(values) - 1) * 25 / 100\nprint(\"position:\", position)\n\nlow = int(position)\npart = position - low\nprint(values[low] + part * (values[low + 1] - values[low]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>position: 0.75\n17.5</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The position is (4 - 1) × 25 / 100 = 0.75. It is between the positions 0 and 1.</li><li><code>low</code> is 0 and <code>part</code> is 0.75.</li><li>The result is 10 + 0.75 × (20 - 10) = 17.5.</li></ul><p>The position is 0.75, so we go 75% of the way from 10 to 20: 17.5.</p><h3>Check with Pandas</h3><p><strong>Example 3: the same with pandas</strong></p>"
},
{
"c": "import pandas as pd\n\nprint(pd.Series([10, 20, 30, 40]).quantile([0.25, 0.5, 0.75]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>0.25    17.5\n0.50    25.0\n0.75    32.5\ndtype: float64</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>quantile</code> takes parts of 1: 0.25 is 25%, 0.5 is the median.</li><li>17.5 is the same number that we found by hand.</li></ul><p>There are other ways to compute percentiles, with small differences. This one is the default of Pandas and NumPy, so you can compare your result with them.</p>"
}
],
"begin": "values = [7, 1, 3, 9, 5]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Find the 25%, 50% and 75% of [7, 1, 3, 9, 5].</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Sort first:</strong> [1, 3, 5, 7, 9]. Forgetting this is the most common mistake.</li><li><strong>Positions,</strong> with n − 1 = 4: 25% gives 1, 50% gives 2, 75% gives 3.</li><li><strong>All are whole numbers,</strong> so no interpolation: 3, 5 and 7.</li></ol>"
}
],
"solution": [
{
"c": "# always sort first\nvalues = sorted([7, 1, 3, 9, 5])\n# the three quartiles\nfor p in (25, 50, 75):\n    # the place of the value: (n − 1) × p / 100\n    position = (len(values) - 1) * p / 100\n    # the places are whole numbers here, so take the value directly\n    print(p, \"position\", position, \"value\", values[int(position)])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>25 position 1.0 value 3\n50 position 2.0 value 5\n75 position 3.0 value 7</pre></div></div>"
}
],
"starter": "def percentile(values, p):\n    pass\n\n\nprint(percentile([40, 10, 30, 20], 25))\n",
"tests": "assert \"import\" not in code, \"Do not import anything.\"\nr = percentile([40, 10, 30, 20], 25)\nassert r is not None, \"percentile returns nothing yet.\"\nassert abs(r - 17.5) < 1e-9, f\"percentile([40, 10, 30, 20], 25) should be 17.5, but it is {r}. Did you sort?\"\nassert percentile([7, 1, 3, 9, 5], 50) == 5, \"The 50% of [7, 1, 3, 9, 5] is 5.\"\ntry: assert percentile([1, 2, 3], 100) == 3 and percentile([1, 2, 3], 0) == 1, \"p = 0 is the minimum and p = 100 is the maximum.\"\nexcept IndexError: raise AssertionError(\"With p = 100, there is no value after the last one. Be careful with low + 1.\")\nassert percentile([8], 75) == 8, \"With one value, every percentile is that value.\"\nv = [3, 1, 2]; percentile(v, 50)\nassert v == [3, 1, 2], \"You changed the list of the caller. Use sorted(values), not values.sort().\"\nimport numpy as np\nv = [2.5, 9, -4, 7, 1, 1, 30]\nfor p in (10, 25, 33, 75, 90): assert abs(percentile(v, p) - np.percentile(v, p)) < 1e-9, f\"Wrong result for p = {p}.\"\n",
"practice": [
{
"h": "<p>Write <code>percentile(values, p)</code> with interpolation. <code>p</code> goes from 0 to 100. You can use <code>sorted</code> and <code>len</code>, but no import.</p><p>It must not change the list that it receives.</p>"
}
],
"hints": [
"The position is <code>(len(v) - 1) * p / 100</code>.",
"For the next value, use <code>min(low + 1, len(v) - 1)</code>, so you never go past the end."
],
"quiz": [
{
"q": "One person in a small group earns 1,000,000. What happens to the median?",
"right": "almost nothing",
"wrong": [
"it jumps like the mean",
"it becomes 0"
],
"see": 0,
"why": "The median looks only at the middle, so it is hard to disturb."
},
{
"q": "What is the first step to compute a percentile?",
"right": "sort the values",
"wrong": [
"compute the mean",
"remove the biggest value"
],
"see": 1,
"why": "Then find the position <code>(n - 1) × p / 100</code>."
},
{
"q": "The position is 1.5. Which value do you take?",
"right": "one halfway between the positions 1 and 2",
"wrong": [
"the value at position 1",
"the value at position 2"
],
"see": 1,
"why": "This is interpolation."
}
],
"summary": [
{
"h": "<p>Sort the values. A percentile tells you the value that has this part of the data below it.</p><h3>What to remember</h3><ul><li>25%, 50% and 75% are the quartiles. 50% is the median, the middle.</li><li>Position = <code>(n - 1) × p / 100</code>. Between two positions, take a value between the two: this is interpolation.</li><li>Strange values almost do not move the median, but they pull the mean.</li></ul>"
}
]
},
"dslr::Statistics::Outliers": {
"level": 2,
"overview": [
{
"h": "<p>An <strong>outlier</strong> is a value very far from the others. It can be a mistake (a grade of 9999) or a rare but true case (a genius).</p><p>Outliers pull the mean, the std and the regression line toward them. So you must find them, then <strong>decide</strong> what to do.</p>"
}
],
"course": [
{
"h": "<h3>The rule of the box</h3><p>The distance between the 25% and the 75% is the <strong>IQR</strong> (interquartile range). It contains the middle half of the data. A common rule says that a value is an outlier if it is:</p><ul><li>below <code>Q1 − 1.5 × IQR</code></li><li>or above <code>Q3 + 1.5 × IQR</code></li></ul><p><strong>Example 1: find the strange grades</strong></p>"
},
{
"c": "import numpy as np\n\ngrades = np.array([48, 50, 51, 52, 53, 55, 56, 99])\nq1, q3 = np.percentile(grades, [25, 75])\niqr = q3 - q1\nlow, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr\nprint(\"limits:\", low, high)\nprint(\"outliers:\", grades[(grades < low) | (grades > high)])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>limits: 44.0 62.0\noutliers: [99]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>np.percentile(grades, [25, 75])</code> gives Q1 and Q3: 50.75 and 55.25. The IQR is 4.5.</li><li>The limits are 50.75 - 1.5 × 4.5 = 44 and 55.25 + 1.5 × 4.5 = 62.</li><li>99 is over 62, so it is the only outlier.</li></ul><h3>See it: the box plot</h3><p>The box is the middle half, the line inside is the median, and the circles are the outliers.</p><p><strong>Example 2: draw a box plot</strong></p>"
},
{
"c": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"students.csv\")\nplt.boxplot(df[\"Flying\"].dropna())\nplt.ylabel(\"Flying\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/outliers-2.png\" width=\"618\" height=\"454\" alt=\"draw a box plot\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>dropna()</code> removes the missing grades first, because <code>boxplot</code> cannot draw them.</li><li>The box has the middle half of the students, and the line inside is the median.</li></ul><h3>What to do with an outlier</h3><ol><li><strong>Look at it.</strong> Is it possible in real life?</li><li><strong>An impossible value</strong> (a negative age): replace it with \"missing\", or remove the row.</li><li><strong>A possible value:</strong> keep it. Real life has extreme cases, and your model must know them.</li></ol><p>Never remove points only because the result looks better. That is cheating with yourself.</p>"
}
],
"begin": "import numpy as np\n\nages = np.array([20, 21, 22, 22, 23, 210], dtype=float)\n\n# write your code here\n",
"solved": [
{
"h": "<p>The ages in a class are [20, 21, 22, 22, 23, 210]. Find the outlier and explain it.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Quartiles:</strong> Q1 is 21.25 and Q3 is 22.75. So the IQR is 1.5.</li><li><strong>Limits:</strong> 21.25 − 2.25 = 19, and 22.75 + 2.25 = 25.</li><li><strong>210 is outside.</strong> Nobody is 210 years old, so it is a mistake. Probably somebody typed 21 with one more 0.</li><li><strong>Decision:</strong> I am not sure of the real age, so I mark it as missing. I do not guess.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the ages\nages = np.array([20, 21, 22, 22, 23, 210], dtype=float)\n# 25% and 75% of the sorted values\nq1, q3 = np.percentile(ages, [25, 75])\n# the rule: far above the quartiles is an outlier\nlimit = q3 + 1.5 * (q3 - q1)\n# put \"no value\" in the place of the outlier\nages[ages > limit] = np.nan\n# print the limit and the new list\nprint(limit, ages)\n# nanmean is a mean that jumps over the empty values\nprint(\"mean without it:\", np.nanmean(ages))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>25.0 [20. 21. 22. 22. 23. nan]\nmean without it: 21.6</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef split_outliers(values):\n    pass\n\n\nprint(split_outliers([48, 50, 51, 52, 53, 55, 56, 99]))\n",
"tests": "r = split_outliers([48, 50, 51, 52, 53, 55, 56, 99])\nassert r is not None and len(r) == 2, \"Return two lists.\"\nassert list(r[1]) == [99], f\"The outliers should be [99], but you have {list(r[1])}.\"\nassert list(r[0]) == [48, 50, 51, 52, 53, 55, 56], \"The normal values must stay in their original order.\"\nr = split_outliers([-50, 10, 11, 12, 13, 14])\nassert list(r[1]) == [-50], \"Outliers can also be too small.\"\nr = split_outliers([5, 5, 5, 5])\nassert list(r[0]) == [5, 5, 5, 5] and list(r[1]) == [], \"When all values are equal, there is no outlier. Is a value on the limit normal?\"\n",
"practice": [
{
"h": "<p>Write <code>split_outliers(values)</code>. It returns two lists: the normal values and the outliers, in their original order. Use the rule of the box with 1.5.</p><p>Values that are exactly on a limit are normal.</p>"
}
],
"hints": [
"<code>np.percentile(values, [25, 75])</code> gives both quartiles.",
"A value is normal if <code>low &lt;= v &lt;= high</code>."
],
"quiz": [
{
"q": "Which part of the data is inside the IQR?",
"right": "the middle half",
"wrong": [
"the biggest values",
"all the values without holes"
],
"see": 0,
"why": "It goes from the 25% to the 75%."
},
{
"q": "A value is very far from the others, but it is possible. What do you do?",
"right": "keep it",
"wrong": [
"remove it, so the result looks better",
"replace it with 0"
],
"see": 2,
"why": "Real life has extreme cases, and your model must know them."
},
{
"q": "You find an age of −3. What do you do?",
"right": "replace it with \"missing\", or remove the row",
"wrong": [
"keep it",
"change it to 3"
],
"see": 2,
"why": "It is impossible, so it is a mistake."
}
],
"summary": [
{
"h": "<p>An outlier is a value very far from the others. Find it first, then decide: is it a mistake, or is it rare but true?</p><h3>What to remember</h3><ul><li>IQR = 75% − 25%: the middle half of the data.</li><li>Usual rule: outside of <code>Q1 − 1.5 × IQR</code> and <code>Q3 + 1.5 × IQR</code> is an outlier.</li><li>An impossible value: replace or remove it. A possible value: keep it.</li></ul>"
}
]
},
"dslr::Statistics::Probability basics": {
"level": 2,
"overview": [
{
"h": "<p>A <strong>probability</strong> is a number from 0 to 1 that says how likely something is. 0 means never, 1 means always, 0.5 means one time out of two.</p><p>A classifier does not really answer \"Gryffindor\". It answers \"Gryffindor: 0.87\". So you must be comfortable with these numbers.</p>"
}
],
"course": [
{
"h": "<h3>Count to find a probability</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>P(A) = number of cases where A is true / number of all cases</pre></div></div>"
},
{
"h": "<p><strong>Example 1: the chance to be in a house</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"students.csv\")\nprint((df[\"House\"] == \"Ravenclaw\").sum() / len(df))\nprint(df[\"House\"].value_counts() / len(df))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>0.275\nHouse\nRavenclaw     0.275\nSlytherin     0.260\nGryffindor    0.250\nHufflepuff    0.215\nName: count, dtype: float64</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>df[&quot;House&quot;] == &quot;Ravenclaw&quot;</code> gives True or False, and <code>sum()</code> counts the True.</li><li>55 students of 200 are in Ravenclaw: 55 / 200 = 0.275.</li><li>The second print does this for every house. The four numbers add up to 1.</li></ul><p>All the probabilities together always add up to 1.</p><h3>Three rules</h3><ul><li><strong>Not A:</strong> <code>1 − P(A)</code>. If the chance of rain is 0.3, the chance of no rain is 0.7.</li><li><strong>A and B,</strong> when they are independent: multiply. Two heads with a coin: 0.5 × 0.5 = 0.25.</li><li><strong>A or B,</strong> when they cannot happen together: add. A 1 or a 2 with a die: 1/6 + 1/6.</li></ul><p><strong>Independent</strong> means that one tells you nothing about the other.</p><h3>Probability when you know something</h3><p><code>P(A | B)</code> is read \"the probability of A, <strong>given</strong> B\". Look only at the cases where B is true, and count A inside them.</p><p><strong>Example 2: the chance when you know the grade</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"students.csv\")\ngood = df[df[\"Flying\"] > 75]\nprint(\"everybody:\", (df[\"House\"] == \"Gryffindor\").mean())\nprint(\"good at flying:\", (good[\"House\"] == \"Gryffindor\").mean())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>everybody: 0.25\ngood at flying: 0.9354838709677419</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>In the full class, 25% are in Gryffindor.</li><li><code>good</code> keeps only the students with more than 75 in Flying.</li><li>In this group, 94% are in Gryffindor. The mean of True and False gives this part directly.</li></ul><p>The grade in Flying changes the probability a lot. This is exactly what a classifier does: <code>P(house | grades)</code>.</p><h3>The order matters</h3><p>P(A | B) is not P(B | A). Almost all professional basketball players are tall. But almost all tall people are not professional basketball players.</p>"
}
],
"begin": "total, football, maths, both = 20, 8, 9, 6\n\n# write your code here\n",
"solved": [
{
"h": "<p>In a class of 20 students, 8 play football. 6 of these 8 also like maths. In total, 9 students like maths. Find P(football), P(maths | football) and P(football | maths).</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>P(football):</strong> 8 of 20 = 0.4.</li><li><strong>P(maths | football):</strong> look only at the 8 football players. 6 of them like maths: 0.75.</li><li><strong>P(football | maths):</strong> now look only at the 9 who like maths. 6 of them play football: 0.67.</li><li><strong>The same 6 students,</strong> but divided by a different group. This is the whole idea.</li></ol>"
}
],
"solution": [
{
"c": "# the four numbers of the text\ntotal, football, maths, both = 20, 8, 9, 6\n# the part of all the students\nprint(\"P(football)        \", football / total)\n# only the students who play football count here\nprint(\"P(maths | football)\", both / football)\n# only the students who like maths count here\nprint(\"P(football | maths)\", round(both / maths, 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>P(football)         0.4\nP(maths | football) 0.75\nP(football | maths) 0.67</pre></div></div>"
}
],
"starter": "def given(rows, a, b):\n    pass\n\n\npeople = [\n    {\"house\": \"G\", \"flying\": 80},\n    {\"house\": \"G\", \"flying\": 90},\n    {\"house\": \"R\", \"flying\": 85},\n    {\"house\": \"R\", \"flying\": 40},\n]\nprint(given(people, lambda r: r[\"house\"] == \"G\", lambda r: r[\"flying\"] > 70))\n",
"tests": "R = [{\"h\": \"G\", \"f\": 80}, {\"h\": \"G\", \"f\": 90}, {\"h\": \"R\", \"f\": 85}, {\"h\": \"R\", \"f\": 40}, {\"h\": \"G\", \"f\": 10}]\ng, fly = (lambda r: r[\"h\"] == \"G\"), (lambda r: r[\"f\"] > 70)\nr = given(R, g, fly)\nassert r is not None, \"given returns nothing yet.\"\nassert abs(r - 2 / 3) < 1e-9, f\"3 people fly well and 2 of them are G, so the answer is 0.667. You returned {r}.\"\nassert abs(given(R, fly, g) - 2 / 3) < 1e-9, \"The other direction is wrong.\"\nassert abs(given(R, lambda r: r[\"h\"] == \"R\", lambda r: r[\"f\"] < 50) - .5) < 1e-9, \"Divide by the number of rows where b is true, not by all the rows.\"\nassert given(R, g, lambda r: False) is None, \"If b is never true, return None.\"\n",
"practice": [
{
"h": "<p>Write <code>given(rows, a, b)</code>: the probability of <code>a</code> when <code>b</code> is true. <code>rows</code> is a list of dicts. <code>a</code> and <code>b</code> are functions that receive a row and return True or False.</p><p>If <code>b</code> is never true, return <code>None</code>.</p>"
}
],
"hints": [
"First keep only the rows where <code>b(row)</code> is true.",
"Then count the rows where <code>a(row)</code> is true in this small list."
],
"quiz": [
{
"q": "The probability of A is 0.3. What is the probability of \"not A\"?",
"right": "0.7",
"wrong": [
"0.3",
"−0.3"
],
"see": 1,
"why": "1 − 0.3 = 0.7."
},
{
"q": "You throw a coin two times. What is the chance of two heads?",
"right": "0.25",
"wrong": [
"0.5",
"1"
],
"see": 1,
"why": "The two throws are independent, so multiply: 0.5 × 0.5."
},
{
"q": "How do you compute P(A | B)?",
"right": "take only the cases where B is true, and count A inside them",
"wrong": [
"multiply P(A) and P(B)",
"count A in all the cases"
],
"see": 2,
"why": "It is the probability of A, given B. This is what a classifier does."
}
],
"summary": [
{
"h": "<p>A probability is a number from 0 (never) to 1 (always). A classifier gives you probabilities, and not only an answer.</p><h3>What to remember</h3><ul><li>\"Not A\" = 1 − P(A).</li><li>Two independent events together: multiply their probabilities.</li><li>P(A | B): look only at the cases where B is true, and count A inside them.</li></ul>"
}
]
},
"dslr::Statistics::Distribution": {
"level": 2,
"overview": [
{
"h": "<p>The <strong>distribution</strong> of a column says which values are common and which are rare. It is the shape you see when you count the values.</p><p>The most famous shape is the <strong>normal distribution</strong>: a bell, with most values near the mean.</p>"
}
],
"course": [
{
"h": "<h3>Build one from random numbers</h3><p><strong>Example 1: 5000 random heights</strong></p>"
},
{
"c": "import numpy as np\nimport matplotlib.pyplot as plt\n\nrng = np.random.default_rng(0)\nheights = rng.normal(170, 8, 5000)\nplt.hist(heights, bins=40)\nplt.xlabel(\"Height (cm)\")\nplt.ylabel(\"Number of people\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/distribution-1.png\" width=\"628\" height=\"475\" alt=\"5000 random heights\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>default_rng(0)</code> starts the random numbers. With the same 0, you always get the same numbers.</li><li><code>rng.normal(170, 8, 5000)</code> gives 5000 heights around 170.</li><li><code>bins=40</code> cuts the axis in 40 bars. We see a bell with the top near 170.</li></ul><h3>The rule 68, 95, 99.7</h3><p>In a normal distribution:</p><ul><li>about 68% of the values are at less than 1 std from the mean</li><li>about 95% at less than 2 std</li><li>about 99.7% at less than 3 std</li></ul><p><strong>Example 2: how many are near the mean?</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\nx = rng.normal(170, 8, 100000)\nfor k in (1, 2, 3):\n    print(k, \"std:\", (abs(x - 170) < k * 8).mean())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>1 std: 0.68391\n2 std: 0.9546\n3 std: 0.99708</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>abs(x - 170)</code> is the distance from the mean.</li><li>68% of the values are at less than 1 std, so between 162 and 178.</li><li>95% are at less than 2 std, and 99.7% at less than 3.</li></ul><h3>Other shapes to recognize</h3><div class=\"scroll\"><table><tr><th>Shape</th><th>What you see</th><th>Example</th></tr><tr><td>Normal</td><td>one bell</td><td>heights</td></tr><tr><td>Uniform</td><td>flat</td><td>a die</td></tr><tr><td>Skewed</td><td>a long tail on one side</td><td>salaries</td></tr><tr><td>Two peaks</td><td>two bells</td><td>two groups mixed together</td></tr></table></div><p>Two peaks are very interesting for you: they often mean that the feature <strong>separates two groups</strong>.</p><h3>The z-score</h3><p>How strange is one value? Count how many std it is from the mean: <code>z = (x − mean) / std</code>. A z of 0 is normal, and a z of 3 is very rare.</p>"
}
],
"begin": "def z(value, mean, std):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(\"maths  \", z(15, 12, 2))\nprint(\"english\", z(17, 14, 4))\n",
"solved": [
{
"h": "<p>Maths: mean 12, std 2, and you have 15. English: mean 14, std 4, and you have 17. In which subject are you better, compared with the class?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Both grades are 3 points above the mean,</strong> so the difference alone is not enough.</li><li><strong>Maths:</strong> z = 3 / 2 = 1.5.</li><li><strong>English:</strong> z = 3 / 4 = 0.75.</li><li><strong>Maths is better.</strong> The grades there are closer together, so 3 points more is rarer.</li></ol>"
}
],
"solution": [
{
"c": "# how many std a value is above the mean\ndef z(value, mean, std):\n    # the distance to the mean, divided by the std\n    return (value - mean) / std\n\n# your z in maths\nprint(\"maths  \", z(15, 12, 2))\n# your z in English: the bigger z is the better result\nprint(\"english\", z(17, 14, 4))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>maths   1.5\nenglish 0.75</pre></div></div>"
}
],
"starter": "def z_scores(values):\n    pass\n\n\ndef inside(values, k):\n    pass\n\n\nprint(z_scores([2, 4, 4, 4, 5, 5, 7, 9]))\nprint(inside([2, 4, 4, 4, 5, 5, 7, 9], 1))\n",
"tests": "assert \"numpy\" not in code and \"statistics\" not in code, \"Write it without NumPy or statistics.\"\nv = [2, 4, 4, 4, 5, 5, 7, 9]\nz = z_scores(v)\nassert z is not None and len(z) == 8, \"Return one z-score per value.\"\nassert all(abs(a - b) < 1e-9 for a, b in zip(z, [-1.5, -.5, -.5, -.5, 0, 0, 1, 2])), f\"The mean is 5 and the std is 2. You returned {z}.\"\nassert list(z_scores([3, 3])) == [0, 0], \"When the std is 0, return zeros.\"\nassert abs(inside(v, 1) - .75) < 1e-9, f\"6 of the 8 values are inside 1 std, so 0.75. You returned {inside(v, 1)}.\"\nassert inside(v, 2) == 1, \"All the values are inside 2 std. The limits are included.\"\n",
"practice": [
{
"h": "<p>Write two functions, without NumPy:</p><ul><li><code>z_scores(values)</code>: the list of the z-scores. Divide by n in the std. If the std is 0, return a list of zeros.</li><li><code>inside(values, k)</code>: the part of the values, from 0 to 1, with a z-score between −k and k (both included)</li></ul>"
}
],
"hints": [
"Compute the mean, then the std, as in the maths lessons of step 1.",
"<code>inside</code> can call <code>z_scores</code> and count the values with <code>abs(z) &lt;= k</code>."
],
"quiz": [
{
"q": "In a normal distribution, how many values are at less than 2 std from the mean?",
"right": "about 95%",
"wrong": [
"about 68%",
"about 50%"
],
"see": 1,
"why": "Remember 68, 95, 99.7 for 1, 2 and 3 std."
},
{
"q": "A feature has two peaks. Why is this interesting?",
"right": "it often separates two groups",
"wrong": [
"it means that the data is wrong",
"its mean is always 0"
],
"see": 2,
"why": "Two bells are often two groups mixed together."
},
{
"q": "What does a z-score of 3 mean?",
"right": "the value is 3 std above the mean, so it is rare",
"wrong": [
"the value is 3",
"the value is 3% of the mean"
],
"see": 3,
"why": "<code>z = (x − mean) / std</code>."
}
],
"summary": [
{
"h": "<p>The distribution shows which values are common and which are rare.</p><h3>What to remember</h3><ul><li>Normal distribution: a bell around the mean. About 68%, 95% and 99.7% of the values are inside 1, 2 and 3 std.</li><li>z-score = <code>(x − mean) / std</code>: how many std a value is from the mean.</li><li>Two peaks are often two groups mixed together.</li></ul>"
}
]
},
"dslr::Statistics::Correlation": {
"level": 2,
"overview": [
{
"h": "<p>The <strong>correlation</strong> says how much two columns move together in a straight line. It goes from −1 to 1.</p><ul><li>near 1: when one goes up, the other goes up</li><li>near −1: when one goes up, the other goes down</li><li>near 0: no straight-line connection</li></ul>"
}
],
"course": [
{
"h": "<h3>See the numbers</h3><p><strong>Example 1: compare all the courses</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"students.csv\")\nprint(df[[\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]].corr().round(2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>           Potions  Runes  Flying  History  Astronomy\nPotions       1.00   0.04   -0.40     0.08      -0.05\nRunes         0.04   1.00    0.26    -0.02      -1.00\nFlying       -0.40   0.26    1.00    -0.10      -0.25\nHistory       0.08  -0.02   -0.10     1.00       0.04\nAstronomy    -0.05  -1.00   -0.25     0.04       1.00</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>corr()</code> compares each course with each other one, and <code>round(2)</code> keeps 2 numbers after the point.</li><li>Runes and Astronomy have -1.00. When one goes up, the other goes down.</li><li>History is near 0 with all the others: no straight connection.</li></ul><p>The diagonal is always 1, because each column moves exactly like itself. Look for the values near −1 or 1 outside of the diagonal. Which two courses say the same thing?</p><h3>The formula</h3><p>For each student, multiply how far they are from the mean in x and in y. Take the average, then divide by both std.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>r = average( (x - mean x) × (y - mean y) ) / (std x × std y)</pre></div></div>"
},
{
"h": "<p>If both are above their mean, or both below, the product is positive. If one is above and the other is below, it is negative.</p><p><strong>Example 2: the correlation by hand</strong></p>"
},
{
"c": "import numpy as np\n\nx = np.array([1.0, 2.0, 3.0, 4.0])\ny = np.array([2.0, 4.0, 5.0, 9.0])\nproducts = (x - x.mean()) * (y - y.mean())\nprint(products)\nprint(products.mean() / (x.std() * y.std()))\nprint(np.corrcoef(x, y)[0, 1])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[4.5 0.5 0.  6. ]\n0.9647638212377322\n0.9647638212377321</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each product says if x and y are on the same side of their mean. First one: (1 - 2.5) × (2 - 5) = 4.5.</li><li>The mean of the products is divided by the two stds, so the result stays between -1 and 1.</li><li><code>np.corrcoef(x, y)[0, 1]</code> gives the same number: 0.96.</li></ul><h3>Two warnings</h3><ul><li><strong>Correlation is not a cause.</strong> Ice cream sales and drownings go up together. The reason is the summer, not the ice cream.</li><li><strong>0 does not mean \"no connection\".</strong> It only means no <strong>straight</strong> connection. Always look at the chart too.</li></ul><p><strong>Example 3: a curve can hide</strong></p>"
},
{
"c": "import numpy as np\n\nx = np.array([-2, -1, 0, 1, 2])\nprint(\"y = x squared:\", np.corrcoef(x, x ** 2)[0, 1])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>y = x squared: 0.0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>y is x squared, so y depends completely on x.</li><li>But the left side goes down and the right side goes up. They cancel each other, and the correlation is 0.</li></ul><p>Here y depends completely on x, and the correlation is still 0.</p>"
}
],
"begin": "import numpy as np\n\nrunes = np.array([13.0, 5.0, 11.0, 4.0])\nastronomy = 100 - 5 * runes\n\n# write your code here\n",
"solved": [
{
"h": "<p>Two features have a correlation of −1. Do you need both in your model?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What does −1 mean?</strong> All the points are on one line that goes down. If I know one, I can compute the other.</li><li><strong>So the second one brings no new information.</strong> I can keep only one.</li><li><strong>A practical detail:</strong> if one of them has missing values, I can compute them from the other one.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the first feature\nrunes = np.array([13.0, 5.0, 11.0, 4.0])\n# the second one is calculated from the first\nastronomy = 100 - 5 * runes\n# the correlation is −1\nprint(\"correlation:\", np.corrcoef(runes, astronomy)[0, 1])\n# we can get one from the other, so one is enough\nprint(\"runes from astronomy:\", (100 - astronomy) / 5)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>correlation: -0.9999999999999999\nrunes from astronomy: [13.  5. 11.  4.]</pre></div></div>"
}
],
"starter": "def correlation(xs, ys):\n    pass\n\n\nprint(correlation([1, 2, 3, 4], [2, 4, 5, 9]))\n",
"tests": "assert \"import\" not in code, \"Do not import anything.\"\nr = correlation([1, 2, 3, 4], [2, 4, 5, 9])\nassert r is not None, \"correlation returns nothing yet.\"\nassert abs(r - 0.9647638212377322) < 1e-9, f\"It should be about 0.965, but it is {r}.\"\nassert abs(correlation([1, 2, 3], [6, 4, 2]) + 1) < 1e-9, \"A perfect line that goes down must give -1.\"\nr = correlation([1, None, 2, 3, 4], [2, 50, 4, None, 6])\nassert r is not None and abs(r - 0.9819805060619659) < 1e-9, f\"Ignore the pairs with a None. The pairs left are (1, 2), (2, 4), (4, 6), so the result is about 0.982. You returned {r}.\"\nassert correlation([1, 2, 3], [5, 5, 5]) is None, \"When one column never changes, return None.\"\n",
"practice": [
{
"h": "<p>Write <code>correlation(xs, ys)</code> without NumPy. Some values can be <code>None</code>: ignore a pair if one of its two values is missing.</p><p>If one std is 0, return <code>None</code>, because you cannot divide by 0.</p>"
}
],
"hints": [
"First build the clean pairs: <code>[(x, y) for x, y in zip(xs, ys) if x is not None and y is not None]</code>.",
"Compute the two means on the clean pairs only."
],
"quiz": [
{
"q": "Two courses have a correlation of −1. What does it mean?",
"right": "they say the same thing, in opposite directions",
"wrong": [
"they have no connection",
"one of them is wrong"
],
"see": 0,
"why": "When one goes up, the other goes down, always."
},
{
"q": "Ice cream sales and drownings go up together. What can you say?",
"right": "something else can be the reason, like the summer",
"wrong": [
"ice cream is dangerous",
"the data is false"
],
"see": 2,
"why": "Correlation is not a cause."
},
{
"q": "The correlation is 0. Are the two columns surely not connected?",
"right": "no, there can be a curve",
"wrong": [
"yes, always",
"yes, if there are more than 100 rows"
],
"see": 2,
"why": "It measures only straight lines. Look at the chart too."
}
],
"summary": [
{
"h": "<p>The correlation says how much two columns move together in a straight line, from −1 to 1.</p><h3>What to remember</h3><ul><li>Near 1: together. Near −1: in opposite directions. Near 0: no straight line, but a curve is possible.</li><li>Two features with a correlation near 1 or −1 say the same thing. Keep one.</li><li>Correlation is not a cause.</li></ul>"
}
]
},
"dslr::Data exploration::Histogram": {
"level": 1,
"overview": [
{
"h": "<p>A <strong>histogram</strong> cuts the values into small ranges, called <strong>bins</strong>, and draws one bar per bin. The height is the number of values inside. It shows the distribution of one column.</p><p>In <code>dslr</code> you use it to compare the four houses in one course.</p>"
}
],
"course": [
{
"h": "<h3>Your first one</h3><p><strong>Example 1: the grades in Potions</strong></p>"
},
{
"c": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"students.csv\")\nplt.hist(df[\"Potions\"].dropna(), bins=20)\nplt.xlabel(\"Grade in Potions\")\nplt.ylabel(\"Number of students\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/histogram-1.png\" width=\"618\" height=\"475\" alt=\"the grades in Potions\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>dropna()</code> removes the missing grades.</li><li><code>bins=20</code> makes 20 bars. The height of a bar is the number of students.</li></ul><p>There are two bells. Something separates the class into two groups.</p><h3>Draw each house</h3><p><strong>Example 2: one color for each house</strong></p>"
},
{
"c": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"students.csv\")\nfig, axes = plt.subplots(1, 2, figsize=(10, 4))\nfor ax, course in zip(axes, [\"Potions\", \"History\"]):\n    for house, group in df.groupby(\"House\"):\n        ax.hist(group[course].dropna(), bins=15, alpha=0.5, label=house)\n    ax.set_title(course)\naxes[0].legend()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/histogram-2.png\" width=\"894\" height=\"409\" alt=\"one color for each house\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>groupby(&quot;House&quot;)</code> gives the name of a house and its students, one house after the other.</li><li><code>alpha=0.5</code> makes the bars half transparent, so you see the ones behind.</li><li><code>zip(axes, [...])</code> gives the first chart to Potions and the second one to History.</li><li>In <strong>Potions</strong>, the houses are in different places. This course helps you to guess the house.</li><li>In <strong>History</strong>, all the houses are on top of each other. We say that the distribution is <strong>homogeneous</strong>. This course cannot help you.</li></ul><p><code>alpha=0.5</code> makes the bars half transparent, so you can see all the houses.</p><h3>Choose the number of bins</h3><p>Too few bins hide the shape. Too many bins show only noise. Start with 15 or 20, and try others.</p>"
}
],
"begin": "values = [1, 2, 2, 5, 9, 10]\nbins = 3\n\n# write your code here\n",
"solved": [
{
"h": "<p>Count the values of [1, 2, 2, 5, 9, 10] in 3 bins of the same size, by hand.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The range</strong> goes from 1 to 10, so its size is 9. Each bin has a size of 3.</li><li><strong>The limits:</strong> 1 to 4, 4 to 7, 7 to 10.</li><li><strong>Count:</strong> 1, 2, 2 in the first. 5 in the second. 9 and 10 in the third.</li><li><strong>The special case:</strong> 10 is on the last limit. It goes into the last bin, or it would be lost.</li></ol>"
}
],
"solution": [
{
"c": "# the values\nvalues = [1, 2, 2, 5, 9, 10]\n# the number of bins\nbins = 3\n# the two ends\nlow, high = min(values), max(values)\n# the size of one bin\nsize = (high - low) / bins\n\n# one counter for each bin, all at 0\ncounts = [0] * bins\n# take the values one by one\nfor v in values:\n    # in which bin does the value fall?\n    i = int((v - low) / size)\n    if i == bins:          # the maximum goes into the last bin\n        # one bin back\n        i -= 1\n    # count it\n    counts[i] += 1\n# print the counters\nprint(counts)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[3, 1, 2]</pre></div></div>"
}
],
"starter": "import numpy as np\nimport pandas as pd\n\ndf = pd.read_csv(\"students.csv\")\ncourses = [\"Potions\", \"Runes\", \"Flying\", \"History\"]\n\ndef spread(groups):\n    pass\n\n\nmost_similar = None\nprint(most_similar)\n",
"tests": "import numpy as np\nr = spread({\"a\": [1, 3], \"b\": [5, 7]})\nassert r is not None, \"spread returns nothing yet.\"\nassert abs(r - 4 / np.std([1, 3, 5, 7])) < 1e-9, f\"The means are 2 and 6, so divide 4 by the std of [1, 3, 5, 7]. You returned {r}.\"\nassert spread({\"a\": [1, 3], \"b\": [3, 1]}) == 0, \"Two houses with the same mean have a spread of 0.\"\nassert most_similar == \"History\", f\"most_similar is {most_similar!r}. Compute the spread of each course and take the smallest. Did you remove the missing values?\"\n",
"practice": [
{
"h": "<p>You cannot look at 13 charts and only say \"this one looks flat\". Let us measure it.</p><p>Write <code>spread(groups)</code>. It receives a dict from a house to its list of grades. Return the distance between the <strong>biggest and the smallest mean</strong> of the houses, divided by the std of all the grades together (use <code>np.std</code>).</p><p>Then find <code>most_similar</code>: the course with the smallest spread, among the four in <code>courses</code>.</p>"
}
],
"hints": [
"All the grades together: <code>np.concatenate(list(groups.values()))</code>.",
"Build the groups with <code>{h: g[course].dropna().to_numpy() for h, g in df.groupby(&quot;House&quot;)}</code>.",
"<code>min(courses, key=...)</code> gives the course with the smallest result of a function."
],
"quiz": [
{
"q": "What is the height of one bar?",
"right": "the number of values in this range",
"wrong": [
"the biggest value",
"the mean of the range"
],
"see": 0,
"why": "Each bar is one bin."
},
{
"q": "In History, the four houses are on top of each other. Is this course useful?",
"right": "no, it cannot help to guess the house",
"wrong": [
"yes, it is the best one",
"yes, because it has no holes"
],
"see": 1,
"why": "The distribution is homogeneous. Look for houses in different places."
},
{
"q": "What happens with too many bins?",
"right": "you see mostly noise",
"wrong": [
"the shape is hidden in two big bars",
"the values change"
],
"see": 2,
"why": "Start with 15 or 20, and try others."
}
],
"summary": [
{
"h": "<p>A histogram cuts the values into ranges and shows how many values are in each one. It is the picture of one column.</p><h3>What to remember</h3><ul><li>One bar is one bin, and its height is the number of values.</li><li>Groups in different places: a useful feature. Groups on top of each other: useless for the classifier.</li><li>Too few bins hide the form, and too many show only noise.</li></ul>"
}
]
},
"dslr::Data exploration::Scatter plot": {
"level": 1,
"overview": [
{
"h": "<p>A <strong>scatter plot</strong> draws one point per student, with one course on x and another on y. It shows how <strong>two</strong> columns are connected.</p><p>In <code>dslr</code>, you use it to find two features that say the same thing.</p>"
}
],
"course": [
{
"h": "<h3>Three things to look for</h3><p><strong>Example 1: three pairs of courses</strong></p>"
},
{
"c": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"students.csv\")\nfig, axes = plt.subplots(1, 3, figsize=(12, 4))\npairs = [(\"Runes\", \"Astronomy\"), (\"History\", \"Flying\"), (\"Potions\", \"Runes\")]\nfor ax, (a, b) in zip(axes, pairs):\n    ax.scatter(df[a], df[b], s=10)\n    ax.set_xlabel(a)\n    ax.set_ylabel(b)\nplt.tight_layout()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/scatter-plot-1.png\" width=\"1308\" height=\"428\" alt=\"three pairs of courses\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each pair gives the names for x and y. <code>s=10</code> is the size of the points.</li><li><code>set_xlabel</code> is the same as <code>plt.xlabel</code>, but for one chart.</li><li><code>tight_layout()</code> makes some space, so the texts do not touch.</li></ul><ol><li><strong>A line:</strong> the two features are similar. You need only one.</li><li><strong>A cloud:</strong> no connection.</li><li><strong>Separate groups:</strong> very good for a classifier.</li></ol><h3>Add the houses</h3><p><strong>Example 2: see the four groups</strong></p>"
},
{
"c": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"students.csv\")\nfor house, group in df.groupby(\"House\"):\n    plt.scatter(group[\"Potions\"], group[\"Runes\"], s=15, label=house)\nplt.xlabel(\"Potions\")\nplt.ylabel(\"Runes\")\nplt.legend()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/scatter-plot-2.png\" width=\"618\" height=\"475\" alt=\"see the four groups\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The loop draws one group for each house, and each group gets its own color.</li><li><code>label=house</code> and <code>legend()</code> show which color is which house.</li></ul><p>With only two courses, the four houses are almost completely separated. Now you can already guess the house of a new student with your eyes. Your program will do the same with numbers.</p>"
}
],
"begin": "courses = [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have 5 numeric courses. How many different pairs can you draw? Make the list.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Each course with each other one:</strong> 5 × 4 = 20.</li><li><strong>But (A, B) and (B, A) are the same chart</strong> turned around, so divide by 2: 10.</li><li><strong>In code:</strong> the second loop starts after the first course, so no pair comes twice.</li></ol>"
}
],
"solution": [
{
"c": "# the five courses\ncourses = [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]\n# the pairs go here\npairs = []\n# the first course of the pair\nfor i in range(len(courses)):\n    # the second starts after the first, so no pair comes twice\n    for j in range(i + 1, len(courses)):\n        # keep the pair\n        pairs.append((courses[i], courses[j]))\n# how many pairs\nprint(len(pairs))\n# look at the first three\nprint(pairs[:3])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>10\n[(&#x27;Potions&#x27;, &#x27;Runes&#x27;), (&#x27;Potions&#x27;, &#x27;Flying&#x27;), (&#x27;Potions&#x27;, &#x27;History&#x27;)]</pre></div></div>"
}
],
"starter": "import pandas as pd\n\ndef most_similar(df, courses):\n    pass\n\n\ndf = pd.read_csv(\"students.csv\")\nprint(most_similar(df, [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]))\n",
"tests": "import pandas as pd\nr = most_similar(pd.read_csv(\"students.csv\"), [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"])\nassert r is not None, \"most_similar returns nothing yet.\"\nassert tuple(r) == (\"Runes\", \"Astronomy\"), f\"You returned {r}. A correlation of -1 is as strong as 1, so use abs().\"\nt = pd.DataFrame({\"a\": [1, 2, 3, 4], \"b\": [1, 3, 2, 5], \"c\": [2, 4, 6, 8.1]})\nassert tuple(most_similar(t, [\"a\", \"b\", \"c\"])) == (\"a\", \"c\"), \"It does not work with other data.\"\nassert tuple(most_similar(t, [\"c\", \"b\", \"a\"])) == (\"c\", \"a\"), \"Keep the order of the courses list.\"\n",
"practice": [
{
"h": "<p>Write <code>most_similar(df, courses)</code>. It returns the two courses with the strongest correlation, positive <strong>or negative</strong>, as a tuple in the same order as in <code>courses</code>.</p><p>Do not write the answer by hand: the function must work with other data.</p>"
}
],
"hints": [
"<code>df[a].corr(df[b])</code> gives the correlation and ignores the missing values.",
"Use the two loops of the exercise above, and remember the best pair so far."
],
"quiz": [
{
"q": "Two courses make a clean line. What do you do?",
"right": "keep only one of them",
"wrong": [
"keep both, they are excellent",
"remove both"
],
"see": 0,
"why": "They say the same thing."
},
{
"q": "Which picture is the best for a classifier?",
"right": "separate groups",
"wrong": [
"one cloud",
"one line"
],
"see": 0,
"why": "If the groups are apart, the house is easy to guess."
},
{
"q": "Why do you give a color to each house?",
"right": "to see if the houses are in different places",
"wrong": [
"to make the points bigger",
"to remove the holes"
],
"see": 1,
"why": "With Potions and Runes, the four houses are almost separated."
}
],
"summary": [
{
"h": "<p>A scatter plot shows how two columns are connected: one point for each example.</p><h3>What to remember</h3><ul><li>A clean line: the two features say the same thing, so keep one.</li><li>Separate groups of colors: very good for a classifier.</li><li>Use one color for each category.</li></ul>"
}
]
},
"dslr::Data exploration::Pair plot": {
"level": 1,
"overview": [
{
"h": "<p>A <strong>pair plot</strong> (or scatter plot matrix) shows all the pairs of columns in one image. The diagonal shows the histogram of each column.</p><p>It is the best image to choose your features.</p>"
}
],
"course": [
{
"h": "<h3>How to read it</h3><p>Row = the course on y. Column = the course on x. The charts above the diagonal are the same as below, turned around.</p><p><strong>Example: all the pairs in one picture</strong></p>"
},
{
"c": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"students.csv\")\ncourses = [\"Potions\", \"Runes\", \"Flying\", \"History\"]\nhouses = sorted(df[\"House\"].unique())\nn = len(courses)\n\nfig, axes = plt.subplots(n, n, figsize=(10, 10))\nfor i, y in enumerate(courses):\n    for j, x in enumerate(courses):\n        ax = axes[i, j]\n        for house in houses:\n            g = df[df[\"House\"] == house]\n            if i == j:\n                ax.hist(g[x].dropna(), bins=12, alpha=0.5)\n            else:\n                ax.scatter(g[x], g[y], s=4)\n        if i == n - 1: ax.set_xlabel(x)\n        if j == 0: ax.set_ylabel(y)\nplt.tight_layout()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/pair-plot-1.png\" width=\"1103\" height=\"1088\" alt=\"all the pairs in one picture\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>subplots(n, n)</code> makes 4 × 4 charts. <code>i</code> is the row and <code>j</code> is the column.</li><li>When <code>i == j</code>, a course meets itself, so we draw a histogram. In the other places, we draw points.</li><li>The names are written only on the bottom row and the left column, to keep it clean.</li></ul><h3>What you should see here</h3><ul><li><strong>Potions with Runes:</strong> four clean groups. Excellent.</li><li><strong>Flying:</strong> one house is higher than the others.</li><li><strong>History:</strong> in its row and column, all the colors are mixed. It does not help.</li></ul><h3>With many columns</h3><p>Your project has more courses, so the image is large. Make it bigger with <code>figsize</code>, make the text smaller, and save it with <code>plt.savefig(&quot;pair_plot.png&quot;)</code>. The library <code>seaborn</code> can draw it in one line with <code>pairplot</code>. Even so, build it once yourself, because you will understand it better.</p>"
}
],
"begin": "n = 13\n\n# write your code here\n",
"solved": [
{
"h": "<p>How many charts are in a pair plot with 13 courses? How many are really different?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>All the cells:</strong> 13 × 13 = 169.</li><li><strong>Diagonal:</strong> 13 histograms.</li><li><strong>Different pairs:</strong> 13 × 12 / 2 = 78 scatter plots. The other 78 are the same ones turned around.</li><li><strong>So 91 different charts.</strong> This is why you want one image, and not 91 windows.</li></ol>"
}
],
"solution": [
{
"c": "# the number of courses\nn = 13\n# each course with each course\nprint(\"cells\", n * n)\n# on the diagonal, a course is with itself\nprint(\"histograms\", n)\n# A with B is the same as B with A, so divide by 2\nprint(\"different pairs\", n * (n - 1) // 2)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>cells 169\nhistograms 13\ndifferent pairs 78</pre></div></div>"
}
],
"starter": "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndef pair_plot(df, courses):\n    n = len(courses)\n    fig, axes = plt.subplots(n, n, figsize=(8, 8))\n    # fill the grid here\n\n\ndf = pd.read_csv(\"students.csv\")\npair_plot(df, [\"Potions\", \"Runes\", \"Flying\"])\nplt.show()\n",
"tests": "import numpy as np, pandas as pd, matplotlib.pyplot as plt\nplt.close(\"all\")\nt = pd.DataFrame({\"a\": [1.0, 2, 3], \"b\": [10.0, 20, 40]})\npair_plot(t, [\"a\", \"b\"])\nassert plt.get_fignums(), \"There is no chart.\"\nax = plt.gcf().axes\nassert len(ax) == 4, f\"With 2 courses there should be 4 charts, but there are {len(ax)}.\"\nassert ax[0].patches and ax[3].patches, \"The diagonal needs histograms.\"\nassert ax[1].collections and ax[2].collections, \"Outside of the diagonal, draw scatter plots.\"\nassert not ax[1].patches and not ax[0].collections, \"Only one kind of chart in each cell.\"\np = np.asarray(ax[1].collections[0].get_offsets())\nassert np.allclose(p[:, 0], [10, 20, 40]) and np.allclose(p[:, 1], [1, 2, 3]), \"In row 0, column 1: x must be the course of the column (b), and y the course of the row (a).\"\n",
"practice": [
{
"h": "<p>Write <code>pair_plot(df, courses)</code>: a grid with one row and one column per course.</p><ul><li>on the diagonal: a histogram</li><li>everywhere else: a scatter plot, with the course of the column on x and the course of the row on y</li></ul><p>You do not need the houses for this exercise.</p>"
}
],
"hints": [
"Two loops with <code>enumerate</code>, one for the rows and one for the columns.",
"<code>axes[i, j]</code> is the chart in row i, column j.",
"Use <code>if i == j</code> to choose between <code>hist</code> and <code>scatter</code>."
],
"quiz": [
{
"q": "What is on the diagonal?",
"right": "the histogram of each course",
"wrong": [
"the names of the houses",
"a line of 1"
],
"see": 0,
"why": "A course with itself has no scatter plot to show."
},
{
"q": "Why do you need only half of the image?",
"right": "the charts above the diagonal are the same as below, turned around",
"wrong": [
"the other half shows the test data",
"the other half is empty"
],
"see": 0,
"why": "x and y are only exchanged."
},
{
"q": "All the colors are mixed in the row and the column of one course. What do you conclude?",
"right": "this course does not help",
"wrong": [
"this course is the best one",
"the file is broken"
],
"see": 1,
"why": "A good course shows clean groups."
}
],
"summary": [
{
"h": "<p>A pair plot shows all the pairs of columns in one image. It helps you to choose the features.</p><h3>What to remember</h3><ul><li>The histogram of each column is on the diagonal.</li><li>The two halves show the same charts, so look at only one half.</li><li>Look for clean groups. If the colors are mixed everywhere for one column, remove it.</li></ul>"
}
]
},
"dslr::Data exploration::Missing values": {
"level": 2,
"overview": [
{
"h": "<p>Real data has holes: a student was absent, or somebody forgot to write a grade. Pandas shows them as <code>NaN</code> (\"not a number\").</p><p>One <code>NaN</code> is enough to break a training: every calculation that touches it becomes <code>NaN</code> too.</p>"
}
],
"course": [
{
"h": "<h3>Find them</h3><p><strong>Example 1: count the holes</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"students.csv\")\nprint(df.isna().sum())\nprint(\"students with no hole:\", len(df.dropna()), \"of\", len(df))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Index        0\nHouse        0\nHand         0\nPotions      4\nRunes        1\nFlying       3\nHistory      3\nAstronomy    4\ndtype: int64\nstudents with no hole: 186 of 200</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>isna().sum()</code> counts the missing values of each column: 4 in Potions, 1 in Runes...</li><li><code>dropna()</code> removes each student with at least one hole. 186 of 200 stay, so we lose 14 students.</li></ul><h3>Why they are dangerous</h3><p><strong>Example 2: one hole breaks the mean</strong></p>"
},
{
"c": "import numpy as np\n\nx = np.array([10.0, np.nan, 14.0])\nprint(\"mean:\", x.mean())\nprint(\"mean without the holes:\", np.nanmean(x))\nprint(\"nan == nan:\", np.nan == np.nan)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>mean: nan\nmean without the holes: 12.0\nnan == nan: False</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Any calculation with <code>nan</code> gives <code>nan</code>, so the normal mean is lost.</li><li><code>np.nanmean</code> leaves the holes out: (10 + 14) / 2 = 12.</li></ul><p><code>NaN</code> is not even equal to itself. To test for it, use <code>np.isnan(x)</code> or <code>df.isna()</code>.</p><h3>Three ways to fix them</h3><div class=\"scroll\"><table><tr><th>Method</th><th>Good</th><th>Bad</th></tr><tr><td>Remove the rows: <code>df.dropna()</code></td><td>simple, nothing invented</td><td>you lose data</td></tr><tr><td>Fill with the mean or median</td><td>you keep all the rows</td><td>a little false</td></tr><tr><td>Compute from another column</td><td>very precise</td><td>only if two columns are connected</td></tr></table></div><p>For the <strong>training</strong>, removing a few rows is often fine. For the <strong>prediction</strong> you cannot remove anybody: you must give an answer for every student, even with holes.</p><h3>Fill with the numbers of the training</h3><p><strong>Example 3: use the same number for the test</strong></p>"
},
{
"c": "import pandas as pd\n\ntrain = pd.DataFrame({\"grade\": [10.0, None, 14.0]})\ntest = pd.DataFrame({\"grade\": [None, 18.0]})\n\nmiddle = train[\"grade\"].median()\nprint(train[\"grade\"].fillna(middle).tolist())\nprint(test[\"grade\"].fillna(middle).tolist())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[10.0, 12.0, 14.0]\n[12.0, 18.0]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The median of the training grades is 12.</li><li>The hole of the training part becomes 12, and the hole of the test part becomes 12 too.</li><li>We do not calculate a new median on the test part. It is data that the model must not see.</li></ul><p>Save this number with your model. The prediction program must use the same one.</p>"
}
],
"begin": "columns = 3\nmissing = 0.10\n\n# write your code here\n",
"solved": [
{
"h": "<p>A table has 3 columns. In each one, 10% of the values are missing at random places. About how many rows remain after <code>dropna()</code>?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>One column is complete with a probability of 0.9.</strong></li><li><strong>A row stays only if all three are complete.</strong> The holes are independent, so multiply: 0.9 × 0.9 × 0.9 = 0.729.</li><li><strong>So we lose about 27% of the rows,</strong> not 10%. With 13 columns, it would be 75%!</li><li><strong>Lesson:</strong> choose your features first, then remove rows. Do not throw away a student for a hole in a column that you never use.</li></ol>"
}
],
"solution": [
{
"c": "# tables with 1, 3 and 13 columns\nfor columns in (1, 3, 13):\n    # a row stays only if no column is empty: 0.9 × 0.9 × ...\n    print(columns, \"columns:\", round(0.9 ** columns, 3), \"of the rows remain\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>1 columns: 0.9 of the rows remain\n3 columns: 0.729 of the rows remain\n13 columns: 0.254 of the rows remain</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef learn_fill(X):\n    pass\n\n\ndef fill(X, values):\n    pass\n\n\nX = np.array([[1.0, 10.0], [np.nan, 20.0], [5.0, np.nan]])\nvalues = learn_fill(X)\nprint(values)\nprint(fill(X, values))\n",
"tests": "import numpy as np\nA = np.array([[1.0, 10.0], [np.nan, 20.0], [5.0, np.nan], [100.0, 90.0]])\nv = learn_fill(A)\nassert v is not None, \"learn_fill returns nothing yet.\"\nassert np.allclose(v, [5, 20]), f\"The medians should be [5, 20], but they are {v}. One median per column.\"\nB = fill(A, v)\nassert B is not None, \"fill returns nothing yet.\"\nassert not np.isnan(B).any(), \"There are still holes.\"\nassert np.allclose(B, [[1, 10], [5, 20], [5, 20], [100, 90]]), f\"Each hole needs the value of its own column. You have {B.tolist()}.\"\nassert np.isnan(A).sum() == 2, \"You changed the original array. Work on a copy.\"\nassert np.allclose(fill(np.array([[np.nan, np.nan]]), [7, 8]), [[7, 8]]), \"fill must use the values that it receives, not compute new ones.\"\n",
"practice": [
{
"h": "<p>Write two functions for arrays with <code>np.nan</code> inside:</p><ul><li><code>learn_fill(X)</code>: the <strong>median</strong> of each column, without the holes</li><li><code>fill(X, values)</code>: a <strong>new</strong> array where each hole has the value of its column</li></ul><p><code>X</code> is a table with one row per student.</p>"
}
],
"hints": [
"<code>np.nanmedian(X, axis=0)</code> gives one median per column.",
"<code>np.where(np.isnan(X), values, X)</code> takes the value where there is a hole. Broadcasting does the rest."
],
"quiz": [
{
"q": "One value of an array is <code>NaN</code>. What is <code>x.mean()</code>?",
"right": "<code>NaN</code>",
"wrong": [
"the mean of the other values",
"0"
],
"see": 1,
"why": "One hole is enough to break the calculation. <code>np.nanmean</code> ignores the holes."
},
{
"q": "Why can you not remove the rows with holes in the prediction?",
"right": "every student needs an answer",
"wrong": [
"<code>dropna</code> does not work there",
"the file would be too small to open"
],
"see": 2,
"why": "In the training, removing a few rows is often fine."
},
{
"q": "With which number do you fill a hole in the test data?",
"right": "the median of the training data",
"wrong": [
"the median of the test data",
"always 0"
],
"see": 3,
"why": "Save this number with the model."
}
],
"summary": [
{
"h": "<p>Real data has holes, written <code>NaN</code>. One <code>NaN</code> makes each calculation that touches it <code>NaN</code> too.</p><h3>What to remember</h3><ul><li>In the training: remove the rows, or fill the holes.</li><li>In the prediction: always fill, because every example needs an answer.</li><li>Fill with the median of the <strong>training</strong> data, and save this number with the model.</li></ul>"
}
]
},
"dslr::Data exploration::Encoding categories": {
"level": 2,
"overview": [
{
"h": "<p>A model only understands numbers. <strong>Encoding</strong> changes categories, like a house or a hand, into numbers.</p><p>You must be careful: the numbers must not say something false.</p>"
}
],
"course": [
{
"h": "<h3>The trap</h3><p>If you write Gryffindor = 0, Hufflepuff = 1, Ravenclaw = 2, Slytherin = 3, you tell the model that Slytherin is \"bigger\" than Gryffindor, and that Hufflepuff is exactly between Gryffindor and Ravenclaw. This is false.</p><h3>One-hot encoding</h3><p>Make one column per category. Only one of them is 1.</p><p><strong>Example 1: one column for each house</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.DataFrame({\"House\": [\"Ravenclaw\", \"Gryffindor\", \"Ravenclaw\"]})\nprint(pd.get_dummies(df[\"House\"], dtype=int))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>   Gryffindor  Ravenclaw\n0           0          1\n1           1          0\n2           0          1</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>get_dummies</code> makes a column for Gryffindor and one for Ravenclaw.</li><li>The first student is in Ravenclaw: 0 and 1.</li><li><code>dtype=int</code> writes 0 and 1, and not False and True.</li></ul><h3>Which one to use</h3><div class=\"scroll\"><table><tr><th>Kind</th><th>Example</th><th>Encoding</th></tr><tr><td>Two values</td><td>Left, Right</td><td>0 and 1</td></tr><tr><td>With an order</td><td>small, medium, big</td><td>0, 1, 2</td></tr><tr><td>No order</td><td>houses, colors</td><td>one-hot</td></tr></table></div><h3>The target of your project</h3><p>You will train one classifier per house. For each one, the target is one column of the one-hot table: \"is it a Gryffindor, yes or no?\"</p><p><strong>Example 2: yes or no for one house</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"students.csv\")\ny = (df[\"House\"] == \"Gryffindor\").astype(int)\nprint(df[\"House\"].head(8).tolist())\nprint(y.head(8).tolist())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[&#x27;Gryffindor&#x27;, &#x27;Hufflepuff&#x27;, &#x27;Slytherin&#x27;, &#x27;Slytherin&#x27;, &#x27;Hufflepuff&#x27;, &#x27;Ravenclaw&#x27;, &#x27;Hufflepuff&#x27;, &#x27;Ravenclaw&#x27;]\n[1, 0, 0, 0, 0, 0, 0, 0]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>== &quot;Gryffindor&quot;</code> gives True or False for each student.</li><li><code>astype(int)</code> changes True into 1 and False into 0.</li><li>Only the first of these 8 students is in Gryffindor, so only the first number is 1.</li></ul>"
}
],
"begin": "values = [\"cat\", \"dog\", \"cat\", \"bird\"]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Encode [\"cat\", \"dog\", \"cat\", \"bird\"] as one-hot, without Pandas.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Find the categories,</strong> each one once. Sort them, so the order is always the same: bird, cat, dog.</li><li><strong>For each value, one row</strong> with as many numbers as categories.</li><li><strong>The number is 1</strong> when the category of the column is the value, and 0 elsewhere.</li><li><strong>Check:</strong> each row must have exactly one 1.</li></ol>"
}
],
"solution": [
{
"c": "# the values\nvalues = [\"cat\", \"dog\", \"cat\", \"bird\"]\n# each category one time, in order\ncategories = sorted(set(values))\n# one row for each value: 1 in its column, 0 in the others\ntable = [[1 if c == v else 0 for c in categories] for v in values]\n# the names of the columns\nprint(categories)\n# take each row\nfor row in table:\n    # print it\n    print(row)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[&#x27;bird&#x27;, &#x27;cat&#x27;, &#x27;dog&#x27;]\n[0, 1, 0]\n[0, 0, 1]\n[0, 1, 0]\n[1, 0, 0]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef one_hot(values, categories):\n    pass\n\n\ndef decode(table, categories):\n    pass\n\n\nhouses = [\"Gryffindor\", \"Hufflepuff\", \"Ravenclaw\", \"Slytherin\"]\nprint(one_hot([\"Ravenclaw\", \"Gryffindor\"], houses))\nprint(decode(np.array([[0.1, 0.2, 0.9, 0.3]]), houses))\n",
"tests": "import numpy as np\nt = one_hot([\"b\", \"a\", \"z\"], [\"a\", \"b\", \"c\"])\nassert t is not None, \"one_hot returns nothing yet.\"\nassert np.shape(t) == (3, 3), f\"The shape should be (3, 3), but it is {np.shape(t)}.\"\nassert np.array_equal(np.asarray(t), [[0, 1, 0], [1, 0, 0], [0, 0, 0]]), f\"You returned {np.asarray(t).tolist()}.\"\nd = decode(np.array([[.1, .7, .2], [.9, .8, 0]]), [\"a\", \"b\", \"c\"])\nassert d is not None and list(d) == [\"b\", \"a\"], f\"decode should give ['b', 'a'], but it gives {d}.\"\nassert list(decode(one_hot([\"c\", \"a\"], [\"a\", \"b\", \"c\"]), [\"a\", \"b\", \"c\"])) == [\"c\", \"a\"], \"decode must undo one_hot.\"\n",
"practice": [
{
"h": "<p>Write two functions:</p><ul><li><code>one_hot(values, categories)</code> returns a NumPy array with one row per value and one column per category. For an unknown value, the row has only zeros.</li><li><code>decode(table, categories)</code> does the opposite: for each row, it gives the category of the <strong>biggest</strong> number.</li></ul><p>You need the second one at the end of the project, to go from numbers to house names.</p>"
}
],
"hints": [
"The solution above, inside <code>np.array(...)</code>, is almost <code>one_hot</code>.",
"<code>np.argmax(table, axis=1)</code> gives the position of the biggest number in each row."
],
"quiz": [
{
"q": "What is wrong with Gryffindor = 0, Hufflepuff = 1, Ravenclaw = 2?",
"right": "it says that one house is bigger than another",
"wrong": [
"a model cannot read 0",
"there are too many numbers"
],
"see": 0,
"why": "The numbers must not say something false."
},
{
"q": "In a one-hot table, how many 1 are in each row?",
"right": "one",
"wrong": [
"four",
"it depends on the house"
],
"see": 1,
"why": "One column per category, and only one of them is 1."
},
{
"q": "The sizes are small, medium and big. Which encoding is good?",
"right": "0, 1, 2",
"wrong": [
"only one-hot",
"random numbers"
],
"see": 2,
"why": "Here the order is real, so the numbers say something true."
}
],
"summary": [
{
"h": "<p>A model needs numbers, so change each category into numbers. But these numbers must not say something false.</p><h3>What to remember</h3><ul><li>No order, like a house: use one-hot, one column of 0 and 1 for each category.</li><li>A real order, like small, medium, big: use 0, 1, 2.</li><li>Use the same encoding for the training and for the prediction.</li></ul>"
}
]
},
"dslr::Data exploration::Standardization": {
"level": 2,
"overview": [
{
"h": "<p><strong>Standardization</strong> gives each column a mean of 0 and a std of 1: <code>(x − mean) / std</code>. You used it for one column in step 1. Now you have many columns, so each one needs its own mean and std.</p><p>Without it, gradient descent is slow or explodes, because the columns have different scales.</p>"
}
],
"course": [
{
"h": "<h3>One line for the whole table</h3><p><strong>Example: the first student, before and after</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"students.csv\")[[\"Potions\", \"Runes\", \"Flying\"]].dropna()\nX = df.to_numpy()\nmean = X.mean(axis=0)\nstd = X.std(axis=0)\nZ = (X - mean) / std\nprint(\"before\", X[0])\nprint(\"after \", Z[0].round(2))\nprint(\"means \", Z.mean(axis=0).round(6), \"stds\", Z.std(axis=0))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>before [45.8  13.11 80.2 ]\nafter  [-0.8   1.18  1.7 ]\nmeans  [ 0. -0.  0.] stds [1. 1. 1.]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The Potions grade 45.8 becomes -0.8: a bit under the mean.</li><li>Flying becomes 1.7: far over the mean.</li><li>After the change, each column has a mean of 0 and a std of 1. <code>-0.</code> is only 0.</li></ul><p><code>axis=0</code> goes down the rows, so you get one result per column. Broadcasting does the subtraction for every student.</p><h3>Learn on the training data, use everywhere</h3><p>This is the most important rule. Compute the mean and the std on the <strong>training</strong> data. Save them. Use the <strong>same</strong> numbers for the test data.</p><p>Imagine that you must predict one single student. The mean of one student is the student, so you would get 0 for every course. It makes no sense to compute them again.</p><h3>What about a column that never changes?</h3><p>Its std is 0, and you divide by 0. This column brings no information. Replace the std by 1, or remove the column.</p>"
}
],
"begin": "mean, std = 50, 10\n\n# write your code here\n",
"solved": [
{
"h": "<p>The training data has a mean of 50 and a std of 10. Standardize the test grades 50, 65 and 20.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Use the numbers of the training,</strong> 50 and 10. I do not look at the mean of the test grades.</li><li>(50 − 50) / 10 = 0. This student is exactly average.</li><li>(65 − 50) / 10 = 1.5, and (20 − 50) / 10 = −3.</li><li><strong>−3 is rare.</strong> I look at this student, but I keep them.</li></ol>"
}
],
"solution": [
{
"c": "# the numbers of the training data\nmean, std = 50, 10\n# the three test grades\nfor grade in (50, 65, 20):\n    # subtract the mean, divide by the std\n    print(grade, (grade - mean) / std)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>50 0.0\n65 1.5\n20 -3.0</pre></div></div>"
}
],
"starter": "import numpy as np\n\nclass Scaler:\n    def fit(self, X):\n        pass\n\n    def transform(self, X):\n        pass\n\n\ntrain = np.array([[1.0, 100.0], [3.0, 300.0]])\nscaler = Scaler()\nscaler.fit(train)\nprint(scaler.transform(train))\n",
"tests": "import numpy as np\nassert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\nA = np.array([[1.0, 100, 7], [3.0, 300, 7]])\ns = Scaler(); r = s.fit(A)\nZ = s.transform(A)\nassert Z is not None, \"transform returns nothing yet.\"\nassert np.all(np.isfinite(Z)), \"There is a nan or inf. What happens when the std is 0?\"\nassert np.allclose(Z, [[-1, -1, 0], [1, 1, 0]]), f\"You returned {Z.tolist()}.\"\nassert np.allclose(s.transform(np.array([[2.0, 400, 7]])), [[0, 2, 0]]), \"transform must use the numbers learned in fit, not compute them again.\"\nassert r is s, \"fit must return self.\"\nassert np.allclose(A, [[1, 100, 7], [3, 300, 7]]), \"Do not change the table that you receive.\"\n",
"practice": [
{
"h": "<p>Write a class <code>Scaler</code>, like the one of scikit-learn:</p><ul><li><code>fit(X)</code> learns the mean and the std of each column, then returns <code>self</code></li><li><code>transform(X)</code> returns the standardized table, with the numbers that were learned</li></ul><p>If a column never changes, use 1 in place of its std. Do not import sklearn.</p>"
}
],
"hints": [
"<code>X.mean(axis=0)</code> and <code>X.std(axis=0)</code>.",
"<code>np.where(std == 0, 1, std)</code> replaces the zeros.",
"Save the numbers in <code>self.mean</code> and <code>self.std</code>."
],
"quiz": [
{
"q": "Why do we use <code>axis=0</code> for the mean?",
"right": "to get one mean per column",
"wrong": [
"to get one mean per student",
"to get one mean for the whole table"
],
"see": 0,
"why": "Each course needs its own mean and std."
},
{
"q": "Which mean do you use for the test data?",
"right": "the mean of the training data",
"wrong": [
"the mean of the test data",
"the mean of both together"
],
"see": 1,
"why": "Compute it one time on the training data, save it, and use it everywhere."
},
{
"q": "A column always has the same value. What is the problem?",
"right": "its std is 0, and you divide by 0",
"wrong": [
"its mean is 0",
"nothing, it is a good feature"
],
"see": 2,
"why": "It brings no information. Remove it, or replace the std by 1."
}
],
"summary": [
{
"h": "<p><code>(x − mean) / std</code> gives each column a mean of 0 and a std of 1. Then one learning rate works for all the columns.</p><h3>What to remember</h3><ul><li>Each column has its own mean and std: <code>axis=0</code>.</li><li>Calculate them on the training data only, save them, and use them for all new data.</li><li>A column with a std of 0 says nothing. Remove it, or you divide by 0.</li></ul>"
}
]
},
"dslr::Data exploration::Feature selection": {
"level": 2,
"overview": [
{
"h": "<p><strong>Feature selection</strong> means: keep the columns that help, and remove the others.</p><p>More columns is not always better. Useless ones add noise, slow the training, and create more rows with holes.</p>"
}
],
"course": [
{
"h": "<h3>Three reasons to remove a column</h3><ol><li><strong>It does not separate the groups.</strong> The histogram is the same for every house.</li><li><strong>It repeats another column.</strong> The correlation is near 1 or −1.</li><li><strong>It has nothing to do with the question.</strong> For example the index, the name, or the birthday.</li></ol><h3>Measure how well a column separates</h3><p>Compare two distances: between the houses, and inside a house. A good feature has houses far from each other, and students of one house close together.</p><p><strong>Example: give a score to each course</strong></p>"
},
{
"c": "import pandas as pd\n\ndf = pd.read_csv(\"students.csv\")\nfor course in [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]:\n    g = df.groupby(\"House\")[course]\n    between = g.mean().std()\n    within = g.std().mean()\n    print(f\"{course:10} between {between:6.2f}  within {within:5.2f}  score {between / within:.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Potions    between  17.24  within  6.79  score 2.54\nRunes      between   4.12  within  1.42  score 2.91\nFlying     between   9.82  within  8.56  score 1.15\nHistory    between   1.03  within 10.09  score 0.10\nAstronomy  between  20.52  within  7.12  score 2.88</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>g.mean().std()</code> says how far the houses are from each other.</li><li><code>g.std().mean()</code> says how different the students are inside a house.</li><li>Potions: 17.24 / 6.79 = 2.54. A big score means that the houses are easy to separate.</li></ul><p>History has a score near 0, so it does not help. Runes and Astronomy have the best scores, and they are almost equal, because they carry the same information. Potions comes next, and it brings something new.</p><h3>One column alone is not always enough</h3><p>Potions alone gives two groups, not four. Runes alone also gives two. <strong>Together</strong> they give four. So look at pairs too, with the pair plot.</p><h3>Be ready to explain</h3><p>At your evaluation, \"I tried and it works\" is a weak answer. A strong answer is: \"I removed this one because its histogram is the same for all houses, and this one because its correlation with that one is −1. Here are the charts.\"</p>"
}
],
"begin": "hours = [1, 2, 3, 4]\nminutes = [60, 120, 180, 240]\nshoe_size = [42, 38, 44, 39]\nstudent_id = [101, 102, 103, 104]\n\n# write your code here\n",
"solved": [
{
"h": "<p>You must choose between these columns to guess if a student passes an exam: hours of study, minutes of study, shoe size, student id.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Student id:</strong> it is only a name made of digits. Remove it.</li><li><strong>Shoe size:</strong> no connection. Remove it.</li><li><strong>Hours and minutes of study:</strong> the same information, with a correlation of 1. Keep one.</li><li><strong>Result:</strong> one column is enough here.</li></ol>"
}
],
"solution": [
{
"c": "# one feature\nhours = [1, 2, 3, 4]\n# the same information in minutes\nminutes = [h * 60 for h in hours]\n# look at it\nprint(minutes)\n# always 60, so the second column gives nothing new\nprint(\"minutes / hours is always\", {m / h for m, h in zip(minutes, hours)})\n# shoe size and student id do not help either\nprint(\"keep:\", [\"hours of study\"])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[60, 120, 180, 240]\nminutes / hours is always {60.0}\nkeep: [&#x27;hours of study&#x27;]</pre></div></div>"
}
],
"starter": "def choose(scores, similar, limit):\n    pass\n\n\nscores = {\"Potions\": 2.54, \"Runes\": 2.91, \"History\": 0.1, \"Astronomy\": 2.88, \"Flying\": 1.15}\nprint(choose(scores, [(\"Runes\", \"Astronomy\")], 0.5))\n",
"tests": "s = {\"Potions\": 2.54, \"Runes\": 2.91, \"History\": 0.1, \"Astronomy\": 2.88, \"Flying\": 1.15}\nr = choose(s, [(\"Runes\", \"Astronomy\")], .5)\nassert r is not None, \"choose returns nothing yet.\"\nassert list(r) == [\"Runes\", \"Potions\", \"Flying\"], f\"You returned {r}. It should be ['Runes', 'Potions', 'Flying'].\"\nassert list(choose(s, [(\"Astronomy\", \"Runes\")], .5)) == [\"Runes\", \"Potions\", \"Flying\"], \"The order inside a pair must not matter.\"\nassert list(choose({\"a\": 1, \"b\": .2}, [(\"a\", \"b\")], .5)) == [\"a\"], \"b is already removed by the limit. That must not be a problem.\"\nassert list(choose({\"a\": 1, \"b\": .5}, [], .5)) == [\"a\", \"b\"], \"A score equal to the limit is kept.\"\nassert len(s) == 5, \"Do not change the dict that you receive.\"\n",
"practice": [
{
"h": "<p>Write <code>choose(scores, similar, limit)</code>:</p><ul><li><code>scores</code> is a dict from a column to its score (bigger is better)</li><li><code>similar</code> is a list of pairs of columns that say the same thing</li><li>keep the columns with a score of at least <code>limit</code></li><li>if both columns of a similar pair are left, remove the one with the smaller score</li></ul><p>Return the names from the best score to the worst.</p>"
}
],
"hints": [
"First build a new dict with the good scores only.",
"For each pair, test that both names are still in this dict. Then remove the weaker one with <code>del</code>.",
"<code>sorted(kept, key=kept.get, reverse=True)</code> sorts the names by score."
],
"quiz": [
{
"q": "Which column do you remove?",
"right": "one with the same histogram for every house",
"wrong": [
"one with houses in different places",
"one with a few holes"
],
"see": 0,
"why": "It does not separate the groups."
},
{
"q": "What does a good feature look like?",
"right": "the houses are far apart, and each house is close together",
"wrong": [
"all the students have the same grade",
"the values are very big"
],
"see": 1,
"why": "Compare the distance between the houses with the distance inside a house."
},
{
"q": "Potions gives two groups, and Runes gives two groups. What do they give together?",
"right": "four groups can be separated",
"wrong": [
"still two groups",
"nothing more, so remove one"
],
"see": 2,
"why": "Look at pairs too, not only at one column."
}
],
"summary": [
{
"h": "<p>Keep the columns that help, and remove the others. More columns is not always better.</p><h3>What to remember</h3><ul><li>A good feature: the groups are far apart, and each group is close together.</li><li>Remove a feature that is the same for all the groups, and one of two features that say the same thing.</li><li>Two features that are weak alone can be strong together.</li></ul>"
}
]
},
"dslr::Classification::Regression vs classification": {
"level": 2,
"overview": [
{
"h": "<ul><li><strong>Regression</strong> answers with a number on a scale: a price, a temperature.</li><li><strong>Classification</strong> answers with a category: spam or not spam, one of four houses.</li></ul><p>Your last project was a regression. <code>dslr</code> is a classification, so three things change: the output, the error, and the way to measure the quality.</p>"
}
],
"course": [
{
"h": "<h3>What changes and what stays</h3><div class=\"scroll\"><table><tr><th></th><th>Regression</th><th>Classification</th></tr><tr><td>Output</td><td>any number</td><td>a probability, then a category</td></tr><tr><td>Error</td><td>mean squared error</td><td>log loss</td></tr><tr><td>Quality</td><td>R², RMSE</td><td>accuracy, precision, recall</td></tr><tr><td>Training</td><td>gradient descent</td><td>gradient descent</td></tr></table></div><p>The training loop is almost the same. You already know the most difficult part.</p><h3>Two or more categories</h3><ul><li><strong>Binary:</strong> two answers, yes or no.</li><li><strong>Multiclass:</strong> more than two, but only one is right. Your project has four houses.</li></ul><h3>Why not use a line?</h3><p>You could write yes = 1 and no = 0, and train a normal line. Look at what happens with one extreme student:</p><p><strong>Example: why a line is not enough</strong></p>"
},
{
"c": "import numpy as np\n\nhours = np.array([1, 2, 3, 6, 7, 8])\npassed = np.array([0, 0, 0, 1, 1, 1])\nb, a = np.polyfit(hours, passed, 1)\nprint(\"guess for 5 h:\", round(a + b * 5, 2), \"| for 20 h:\", round(a + b * 20, 2))\n\nhours = np.append(hours, 40)\npassed = np.append(passed, 1)\nb, a = np.polyfit(hours, passed, 1)\nprint(\"guess for 5 h:\", round(a + b * 5, 2), \"| for 6 h:\", round(a + b * 6, 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>guess for 5 h: 0.59 | for 20 h: 3.3\nguess for 5 h: 0.48 | for 6 h: 0.5</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>np.polyfit(..., 1)</code> finds the best line. It gives the slope first, then the start.</li><li>For 20 hours, the line says 3.3. A probability cannot be more than 1.</li><li>After one student with 40 hours, the guess for 5 hours falls from 0.59 to 0.48. The answer changes from yes to no.</li></ul><p>Two problems. The line gives 3.3 for 20 hours, and this is not a probability. And one normal student, who studied 40 hours and passed, moved the line: the student with 6 hours, who passed, is now only at 0.5. We need another shape, and that is the next lesson.</p>"
}
],
"begin": "answers = {\n    \"age in a photo\": \"\",\n    \"language of a text\": \"\",\n    \"clients tomorrow\": \"\",\n}\nprint(answers)\n",
"solved": [
{
"h": "<p>For each question, choose regression or classification: the age of a person in a photo, the language of a text, the number of clients tomorrow.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Ask: does \"between\" make sense?</strong> Between 20 and 30 years there is 25. So age is a number on a scale: regression.</li><li><strong>Language:</strong> there is nothing between French and Arabic. Classification.</li><li><strong>Number of clients:</strong> 100 is between 90 and 110. Regression.</li></ol>"
}
],
"solution": [
{
"c": "# a number is regression, a category is classification\nanswers = {\n    \"age in a photo\": \"regression\",\n    \"language of a text\": \"classification\",\n    \"clients tomorrow\": \"regression\",\n}\n# take each question with its answer\nfor question, kind in answers.items():\n    # print it\n    print(question, \"->\", kind)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>age in a photo -&gt; regression\nlanguage of a text -&gt; classification\nclients tomorrow -&gt; regression</pre></div></div>"
}
],
"starter": "import pandas as pd\n\ndef guess_house(potions, runes):\n    pass\n\n\ndf = pd.read_csv(\"students.csv\").dropna()\nguesses = [guess_house(p, r) for p, r in zip(df[\"Potions\"], df[\"Runes\"])]\nprint(\"correct:\", (df[\"House\"] == guesses).mean())\n",
"tests": "import pandas as pd\nt = pd.read_csv(\"students.csv\").dropna()\ng = [guess_house(p, r) for p, r in zip(t[\"Potions\"], t[\"Runes\"])]\nassert any(g), \"guess_house returns nothing yet.\"\nwrong = set(map(str, g)) - set(t[\"House\"])\nassert not wrong, f\"Unknown house: {wrong}. Check the spelling.\"\nscore = (t[\"House\"] == g).mean()\nassert score >= .9, f\"You have {score:.0%}. You need 90%. Choose limits near the middle, between two groups.\"\n",
"practice": [
{
"h": "<p>Before any machine learning, write a simple classifier by hand. Look at the pair plot lesson again, and write <code>guess_house(potions, runes)</code> with only <code>if</code>.</p><p>It must be right for at least 90% of the students. The means can help you:</p><div class=\"scroll\"><table><tr><th>House</th><th>Potions</th><th>Runes</th></tr><tr><td>Gryffindor</td><td>45</td><td>12</td></tr><tr><td>Hufflepuff</td><td>41</td><td>5</td></tr><tr><td>Ravenclaw</td><td>72</td><td>12</td></tr><tr><td>Slytherin</td><td>74</td><td>5</td></tr></table></div>"
}
],
"hints": [
"Which houses have a high grade in Potions? And in Runes?",
"A good limit is in the middle of two means. For Potions, that is about 58.",
"Four cases: high and high, high and low, low and high, low and low."
],
"quiz": [
{
"q": "What stays almost the same in a classification?",
"right": "the training with gradient descent",
"wrong": [
"the cost function",
"the way to measure the quality"
],
"see": 0,
"why": "The output, the error and the quality measure change."
},
{
"q": "Your project has four houses, and one is right. What is it called?",
"right": "multiclass",
"wrong": [
"binary",
"regression"
],
"see": 1,
"why": "Binary means only two answers."
},
{
"q": "Why is a line bad for yes = 1 and no = 0?",
"right": "it goes over 1 and under 0",
"wrong": [
"it cannot be drawn",
"it needs more than two features"
],
"see": 2,
"why": "3.3 is not a probability. And one extreme student moves the full line."
}
],
"summary": [
{
"h": "<p>Regression answers with a number. Classification answers with a category.</p><h3>What to remember</h3><ul><li>Gradient descent stays almost the same. The output, the cost and the quality measure change.</li><li>Two categories: binary. More than two: multiclass.</li><li>A straight line is bad for yes or no, because it goes under 0 and over 1.</li></ul>"
}
]
},
"dslr::Classification::Sigmoid function": {
"level": 3,
"overview": [
{
"h": "<p>The <strong>sigmoid</strong> takes any number and gives a number between 0 and 1. Very negative becomes almost 0, very positive becomes almost 1, and 0 becomes 0.5.</p><p>It changes the output of a line into a probability.</p>"
}
],
"course": [
{
"h": "<h3>Why do we need it?</h3><p>You want to know if a student is in a house: yes or no. A line can give 3.7, or −12. What does \"−12\" mean as an answer? Nothing. You want a number that you can read as a chance: 0.95 means \"almost sure\", and 0.5 means \"I do not know\".</p><p>The sigmoid presses every number between 0 and 1, and keeps the order: a bigger z always gives a bigger probability. And its curve is smooth, so gradient descent can use it.</p><h3>The formula</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>sigmoid(z) = 1 / (1 + e^(-z))</pre></div></div>"
},
{
"h": "<p><code>e</code> is a constant, about 2.718. In NumPy, <code>e^x</code> is <code>np.exp(x)</code>.</p><p><strong>Example 1: from any number to a probability</strong></p>"
},
{
"c": "import numpy as np\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n\nfor z in [-10, -2, 0, 2, 10]:\n    print(z, round(float(sigmoid(z)), 4))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>-10 0.0\n-2 0.1192\n0 0.5\n2 0.8808\n10 1.0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>-10 gives almost 0, and 10 gives almost 1.</li><li>0 gives exactly 0.5: the model does not know.</li><li>-2 and 2 give 0.12 and 0.88. Together they make 1.</li></ul><h3>Three facts to remember</h3><ul><li><code>sigmoid(0) = 0.5</code>: the model does not know.</li><li>It is symmetric: <code>sigmoid(-z) = 1 − sigmoid(z)</code>.</li><li>It never reaches 0 or 1 exactly. The model is never 100% sure.</li></ul><h3>See the curve</h3><p><strong>Example 2: the S of the sigmoid</strong></p>"
},
{
"c": "import numpy as np\nimport matplotlib.pyplot as plt\n\nz = np.linspace(-8, 8, 200)\nplt.plot(z, 1 / (1 + np.exp(-z)))\nplt.axhline(0.5, color=\"gray\", linestyle=\"dashed\")\nplt.xlabel(\"z\")\nplt.ylabel(\"sigmoid(z)\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/sigmoid-function-2.png\" width=\"623\" height=\"475\" alt=\"the S of the sigmoid\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The curve starts near 0, goes up in the middle and ends near 1.</li><li><code>plt.axhline(0.5)</code> draws the horizontal line at 0.5. The curve crosses it at z = 0.</li></ul><h3>A technical problem</h3><p><code>np.exp(1000)</code> is too big for the computer: it becomes <code>inf</code>, and NumPy shows a warning. The simplest solution is to keep z between −500 and 500 with <code>np.clip(z, -500, 500)</code>. The result does not change, because at 500 the sigmoid is already 1.</p><h3>When do you use it?</h3><div class=\"scroll\"><table><tr><th>Situation</th><th>Use</th></tr><tr><td>the answer is yes or no</td><td>sigmoid on the output</td></tr><tr><td>several \"yes\" are possible, for example a photo with a cat <strong>and</strong> a dog</td><td>one sigmoid for each label</td></tr><tr><td>only one class from many</td><td>softmax (step 3)</td></tr><tr><td>the layers in the middle of a network</td><td>ReLU (step 3), because the sigmoid is almost flat for big numbers and the learning becomes slow</td></tr></table></div>"
}
],
"begin": "import math\n\ndef sigmoid(z):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(round(sigmoid(1.5), 3), round(sigmoid(-1.5), 3))\n",
"solved": [
{
"h": "<p>A model gives z = 1.5 for a student. What is the probability? What z would give the opposite probability?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>e^(−1.5)</strong> is about 0.223.</li><li><strong>1 / (1 + 0.223)</strong> is about 0.818. So the model says 82%.</li><li><strong>The opposite</strong> is 1 − 0.818 = 0.182. The sigmoid is symmetric, so z is −1.5.</li></ol>"
}
],
"solution": [
{
"c": "# the maths functions of Python\nimport math\n\n# a function that receives any number\ndef sigmoid(z):\n    # the formula: the result is always between 0 and 1\n    return 1 / (1 + math.exp(-z))\n\n# z and −z give two probabilities with a total of 1\nprint(round(sigmoid(1.5), 3), round(sigmoid(-1.5), 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>0.818 0.182</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef sigmoid(z):\n    pass\n\n\ndef logit(p):\n    pass\n\n\nprint(sigmoid(np.array([-2.0, 0.0, 2.0])))\nprint(logit(0.5))\n",
"tests": "import numpy as np, warnings\nr = sigmoid(np.array([-2.0, 0, 2]))\nassert r is not None, \"sigmoid returns nothing yet.\"\nassert np.allclose(r, [0.11920292, 0.5, 0.88079708]), f\"You returned {r}. Check the sign in the exponent.\"\nassert abs(sigmoid(0) - .5) < 1e-12, \"It must work with one number too.\"\nwith warnings.catch_warnings():\n    warnings.simplefilter(\"error\")\n    try: big = sigmoid(np.array([-10000.0, 10000.0]))\n    except RuntimeWarning: raise AssertionError(\"There is an overflow warning for z = -10000. Use np.clip.\")\nassert np.allclose(big, [0, 1]), \"A very big z must give almost 1, and a very negative one almost 0.\"\nl = logit(np.array([.5, .9]))\nassert l is not None and np.allclose(l, [0, 2.19722458]), f\"logit([0.5, 0.9]) should be about [0, 2.197], but it is {l}.\"\n",
"practice": [
{
"h": "<p>Write two functions that work with one number and with NumPy arrays:</p><ul><li><code>sigmoid(z)</code>: it must not give a warning or <code>nan</code>, even for z = −10000</li><li><code>logit(p)</code>: the opposite. It finds z from the probability: <code>log(p / (1 − p))</code></li></ul>"
}
],
"hints": [
"<code>np.clip(z, -500, 500)</code> before the formula.",
"<code>np.log</code> is the natural logarithm, the one that you need here."
],
"quiz": [
{
"q": "What is <code>sigmoid(0)</code>?",
"right": "0.5",
"wrong": [
"0",
"1"
],
"see": 2,
"why": "The model does not know: one chance out of two."
},
{
"q": "Can the sigmoid give exactly 1?",
"right": "no, only very near to 1",
"wrong": [
"yes, for every positive z",
"yes, for z = 1"
],
"see": 2,
"why": "In the formula, the model is never 100% sure."
},
{
"q": "<code>np.exp(1000)</code> becomes <code>inf</code>. What is the simple solution?",
"right": "keep z between −500 and 500",
"wrong": [
"use another file",
"change the learning rate to 0"
],
"see": 4,
"why": "The result does not change: at 500, the sigmoid is already 1 for the computer."
}
],
"summary": [
{
"h": "<p>The sigmoid changes any number into a number between 0 and 1. So a score becomes a probability.</p><h3>What to remember</h3><ul><li><code>sigmoid(z) = 1 / (1 + e^(-z))</code>.</li><li><code>sigmoid(0)</code> is 0.5. A big z goes near 1, and a very negative z goes near 0.</li><li>Keep z between −500 and 500 to have no overflow.</li></ul>"
}
]
},
"dslr::Classification::Logistic regression": {
"level": 3,
"overview": [
{
"h": "<p><strong>Logistic regression</strong> = a line + a sigmoid. First compute <code>z = theta0 + theta1 × x1 + theta2 × x2 + ...</code>, then the probability <code>sigmoid(z)</code>.</p><p>In spite of its name, it is a <strong>classification</strong> model. It is the main algorithm of <code>dslr</code>, and also one neuron of a neural network.</p>"
}
],
"course": [
{
"h": "<h3>Why not linear regression?</h3><p>You could write \"no\" as 0 and \"yes\" as 1, and draw a line. But the line does not stop at 1: it can answer 1.8 or −0.4. And one student with a very high grade pulls the whole line, so other students get a wrong answer.</p><p>Logistic regression repairs both problems. The sigmoid keeps the answer between 0 and 1, and a student who is already very far on the right side almost does not change the model.</p><h3>By hand, one time</h3><p>A student has Potions 0.8 and Runes −0.4. The parameters are −1, 2 and 0.5.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>z = -1  +  2 × 0.8  +  0.5 × (-0.4)\n  = -1  +  1.6      -  0.2\n  = 0.4\n\nsigmoid(0.4) = 0.6     60% &quot;yes&quot;, so the answer is yes</pre></div></div>"
},
{
"h": "<p>The Potions grade pushed to \"yes\" with 1.6. The Runes grade pushed a little to \"no\". The next program does the same calculation.</p><h3>From grades to a probability</h3><p><strong>Example 1: the answer for one student</strong></p>"
},
{
"c": "import numpy as np\n\ntheta = np.array([-1.0, 2.0, 0.5])\nstudent = np.array([1.0, 0.8, -0.4])\n\nz = theta @ student\np = 1 / (1 + np.exp(-z))\nprint(\"z\", z, \"probability\", round(p, 3))\nprint(\"answer:\", \"yes\" if p >= 0.5 else \"no\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>z 0.4000000000000001 probability 0.599\nanswer: yes</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>z = -1 × 1 + 2 × 0.8 + 0.5 × (-0.4) = -1 + 1.6 - 0.2 = 0.4.</li><li>The sigmoid changes 0.4 into a probability: 0.599.</li><li>It is more than 0.5, so the answer is yes.</li></ul><p>Each theta says how much a feature pushes. Positive: a bigger grade means more \"yes\". Negative: more \"no\". Near 0: the feature does not matter.</p><h3>The training</h3><p>The gradient has the <strong>same shape</strong> as in linear regression. Only the guess is different, because it goes through the sigmoid.</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>error    = sigmoid(X @ theta) - y\ngradient = X.T @ error / m\ntheta    = theta - rate × gradient</pre></div></div>"
},
{
"h": "<p><code>X.T @ error</code> does \"error times feature, then sum\" for every feature at once. It is the vector version of what you wrote with tmp0 and tmp1.</p><p><strong>Example 2: train the classifier</strong></p>"
},
{
"c": "import numpy as np\n\nx = np.array([-2.0, -1.0, -0.5, 0.5, 1.0, 2.0])\ny = np.array([0, 0, 0, 1, 1, 1])\nX = np.column_stack([np.ones(len(x)), x])\n\ntheta = np.zeros(2)\nfor step in range(1000):\n    p = 1 / (1 + np.exp(-(X @ theta)))\n    theta -= 0.5 * X.T @ (p - y) / len(y)\n\nprint(\"theta\", theta.round(2))\nprint(\"probabilities\", (1 / (1 + np.exp(-(X @ theta)))).round(2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>theta [0.   7.68]\nprobabilities [0.   0.   0.02 0.98 1.   1.  ]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>np.ones(len(x))</code> adds the column of 1 for the start.</li><li><code>p - y</code> is the error of each example. We do 1000 small steps.</li><li>The three negative x get a probability near 0, and the three positive ones get almost 1. This is right.</li></ul><h3>Two details</h3><ul><li>y must be 0 or 1. Never text, and never 1 to 4.</li><li>Standardize the features first, as always with gradient descent.</li></ul><h3>When do you use it?</h3><ul><li><strong>As the first model</strong> for each yes/no question: will the client leave? is this mail spam? is this payment a fraud? It is fast, and it shows you if the problem is easy.</li><li><strong>When you must explain the answer.</strong> You can show the parameters, and say which feature pushed to \"yes\".</li><li><strong>Not</strong> when the border between the two groups is a complicated curve. Its border is always straight. Then use trees or a neural network.</li></ul>"
}
],
"begin": "import math\n\nx, y = 2, 1\n\n# write your code here\n",
"solved": [
{
"h": "<p>Do one step by hand. One student: x = 2, y = 1. Start with both thetas at 0 and a rate of 1.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>z</strong> = 0 + 0 × 2 = 0, so p = 0.5. The model does not know yet.</li><li><strong>Error</strong> = 0.5 − 1 = −0.5. The probability is too low.</li><li><strong>Gradient:</strong> −0.5 for theta0, and −0.5 × 2 = −1 for theta1.</li><li><strong>Move:</strong> theta0 = 0.5 and theta1 = 1.</li><li><strong>Check:</strong> the new z is 0.5 + 1 × 2 = 2.5, so p = 0.92. Much closer to 1.</li></ol>"
}
],
"solution": [
{
"c": "# the maths functions of Python\nimport math\n\n# the two thetas start at 0\nt0 = t1 = 0\n# the student\nx, y = 2, 1\n# three steps, to see the progress\nfor step in range(3):\n    # the probability that the model gives now\n    p = 1 / (1 + math.exp(-(t0 + t1 * x)))\n    # how wrong it is\n    error = p - y\n    # print the probability\n    print(f\"step {step}: p = {p:.3f}\")\n    # move the thetas in the opposite direction, with a rate of 1\n    t0, t1 = t0 - error, t1 - error * x"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>step 0: p = 0.500\nstep 1: p = 0.924\nstep 2: p = 0.947</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef predict_proba(X, theta):\n    pass\n\n\ndef train(X, y, rate=0.5, steps=1000):\n    pass\n\n\nX = np.array([[1, -2.0], [1, -1.0], [1, 1.0], [1, 2.0]])\ny = np.array([0, 0, 1, 1])\ntheta = train(X, y)\nprint(theta)\nif theta is not None:\n    print(predict_proba(X, theta))\n",
"tests": "import numpy as np\nassert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\nX_ = np.array([[1, -2.0, 1], [1, -1, 0], [1, 1, 3], [1, 2, 1]]); y_ = np.array([0, 0, 1, 1])\np = predict_proba(X_, np.array([0.0, 1, 0]))\nassert p is not None and np.allclose(p, [0.11920292, 0.26894142, 0.73105858, 0.88079708]), f\"predict_proba is not right yet. It gives {p}.\"\nt = train(X_, y_, 1.0, 1)\nassert t is not None, \"train returns nothing yet.\"\nassert np.allclose(t, [0, .75, .375]), f\"After one step with a rate of 1, theta should be [0, 0.75, 0.375], but it is {t}. Did you divide by the number of students?\"\nt = train(X_, y_, .5, 2000)\nassert np.array_equal(predict_proba(X_, t) > .5, [False, False, True, True]), \"After the training, the four answers should be right.\"\n",
"practice": [
{
"h": "<p>Write the two functions of a logistic regression. <code>X</code> already has the column of ones.</p><ul><li><code>predict_proba(X, theta)</code> returns the probabilities</li><li><code>train(X, y, rate, steps)</code> starts with zeros and returns the thetas</li></ul><p>This code goes directly into your project.</p>"
}
],
"hints": [
"<code>theta = np.zeros(X.shape[1])</code> makes one theta per column.",
"In the loop: probabilities, then <code>error = p - y</code>, then the gradient, then the update.",
"<code>X.T @ error / len(y)</code> is the full gradient."
],
"quiz": [
{
"q": "What is logistic regression?",
"right": "a line, then a sigmoid",
"wrong": [
"a line, then the mean squared error",
"four lines"
],
"see": 2,
"why": "In spite of its name, it is a classification model."
},
{
"q": "The theta of a feature is near 0. What does it say?",
"right": "this feature almost does not matter",
"wrong": [
"this feature means \"yes\"",
"the training failed"
],
"see": 2,
"why": "Positive pushes to yes, and negative pushes to no."
},
{
"q": "What is different in the gradient, compared with linear regression?",
"right": "only the guess, it goes through the sigmoid",
"wrong": [
"everything",
"the learning rate disappears"
],
"see": 3,
"why": "The form stays <code>X.T @ error / m</code>."
},
{
"q": "Which values can y have?",
"right": "0 or 1",
"wrong": [
"the names of the houses",
"1 to 4"
],
"see": 4,
"why": "One model answers only yes or no."
}
],
"summary": [
{
"h": "<p>Logistic regression is a line and then a sigmoid. It answers a yes or no question with a probability.</p><h3>What to remember</h3><ul><li><code>z = X @ theta</code>, then <code>p = sigmoid(z)</code>.</li><li>It is a classification model, in spite of its name.</li><li>A positive theta pushes to yes, a negative one pushes to no, and near 0 the feature almost does not matter.</li><li>The gradient has the same form as in linear regression: <code>X.T @ (p - y) / m</code>.</li></ul>"
}
]
},
"dslr::Classification::Decision boundary": {
"level": 2,
"overview": [
{
"h": "<p>The model gives a probability, but you want an answer. The <strong>decision boundary</strong> is the place where the model changes its mind: there, the probability is exactly 0.5.</p><p>For logistic regression, it is always a <strong>straight line</strong>.</p>"
}
],
"course": [
{
"h": "<h3>Where is it?</h3><p><code>sigmoid(z) = 0.5</code> happens when z = 0. So with two features, the boundary is all the points where:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>theta0 + theta1 × x1 + theta2 × x2 = 0</pre></div></div>"
},
{
"h": "<p>To draw it, choose x1 and find x2:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>x2 = -(theta0 + theta1 × x1) / theta2</pre></div></div>"
},
{
"h": "<h3>Draw it</h3><p><strong>Example: draw the border</strong></p>"
},
{
"c": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"students.csv\")[[\"House\", \"Potions\", \"Runes\"]].dropna()\nZ = df[[\"Potions\", \"Runes\"]].to_numpy()\nZ = (Z - Z.mean(axis=0)) / Z.std(axis=0)\ny = (df[\"House\"] == \"Gryffindor\").to_numpy(int)\nX = np.column_stack([np.ones(len(Z)), Z])\n\ntheta = np.zeros(3)\nfor _ in range(3000):\n    p = 1 / (1 + np.exp(-(X @ theta)))\n    theta -= 0.5 * X.T @ (p - y) / len(y)\n\nx1 = np.array([-2.2, 2.2])\nplt.scatter(*Z[y == 0].T, s=12, label=\"other houses\")\nplt.scatter(*Z[y == 1].T, s=12, color=\"red\", label=\"Gryffindor\")\nplt.plot(x1, -(theta[0] + theta[1] * x1) / theta[2], color=\"black\")\nplt.ylim(-2.5, 2.5)\nplt.xlabel(\"Potions (standardized)\")\nplt.ylabel(\"Runes (standardized)\")\nplt.legend()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/decision-boundary-1.png\" width=\"621\" height=\"475\" alt=\"draw the border\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We train a classifier for Gryffindor with two courses.</li><li>On the black line, z is 0, so the probability is 0.5. We write <code>theta0 + theta1·x1 + theta2·x2 = 0</code> and we find x2.</li><li><code>*Z[y == 1].T</code> gives the two columns of the Gryffindor students to <code>scatter</code>, as x and y.</li></ul><p>On one side of the line the answer is yes, and on the other side it is no.</p><h3>You can move the limit</h3><p>0.5 is only a habit. For a serious disease, you prefer to warn too often: use 0.2. To send an email to the spam folder, you want to be sure: use 0.9.</p><h3>When a straight line is not enough</h3><p>If one group is inside a circle of another group, no straight line can separate them. You then need new features, like x², or a neural network. That is your next project.</p>"
}
],
"begin": "import numpy as np\n\ntheta = np.array([-3, 1, 1])\n\n# write your code here\n",
"solved": [
{
"h": "<p>A model has theta = [−3, 1, 1]. Where is the boundary? Which answer does it give for (1, 1) and (3, 2)?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Boundary:</strong> −3 + x1 + x2 = 0, so x1 + x2 = 3.</li><li><strong>Point (1, 1):</strong> z = −3 + 2 = −1. Negative, so p is less than 0.5: no.</li><li><strong>Point (3, 2):</strong> z = −3 + 5 = 2. Positive: yes.</li><li><strong>I did not need the sigmoid.</strong> For a limit of 0.5, the sign of z is enough.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the start value, then one weight for each feature\ntheta = np.array([-3, 1, 1])\n# the points to test\nfor x1, x2 in [(1, 1), (3, 2), (1, 2)]:\n    # the 1 is for the start value\n    z = theta @ [1, x1, x2]\n    # above 0 is yes, below 0 is no, and 0 is the boundary\n    print((x1, x2), \"z =\", z, \"yes\" if z > 0 else \"no\" if z < 0 else \"exactly on the boundary\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(1, 1) z = -1 no\n(3, 2) z = 2 yes\n(1, 2) z = 0 exactly on the boundary</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef boundary_x2(theta, x1):\n    pass\n\n\ndef decide(p, limit=0.5):\n    pass\n\n\nprint(boundary_x2([-3, 1, 1], 1))\nprint(decide(np.array([0.1, 0.5, 0.9])))\n",
"tests": "import numpy as np\nr = boundary_x2([-3, 1, 1], 1)\nassert r is not None, \"boundary_x2 returns nothing yet.\"\nassert r == 2, f\"On the boundary, -3 + 1 + x2 = 0, so x2 = 2. You returned {r}.\"\nassert abs(boundary_x2([1, 2, -4], 3) - 1.75) < 1e-9, \"Check the division by theta2 and the sign.\"\nassert boundary_x2([1, 2, 0], 3) is None, \"When theta2 is 0, return None.\"\nd = decide(np.array([.1, .5, .9]))\nassert d is not None and np.asarray(d).tolist() == [0, 1, 1], f\"decide should give [0, 1, 1], but it gives {d}. Exactly 0.5 is a yes.\"\nassert np.asarray(decide(np.array([.1, .3, .9]), .2)).tolist() == [0, 1, 1], \"Use the limit that is received.\"\n",
"practice": [
{
"h": "<p>Write two functions:</p><ul><li><code>boundary_x2(theta, x1)</code>: the x2 of the boundary for this x1. <code>theta</code> has 3 values. If theta2 is 0, return <code>None</code>.</li><li><code>decide(p, limit)</code>: for an array of probabilities, return an array with 1 where p is at least <code>limit</code>, and 0 elsewhere</li></ul>"
}
],
"hints": [
"Write the equation on paper and move x2 alone to one side.",
"<code>(p &gt;= limit).astype(int)</code> changes True and False into 1 and 0."
],
"quiz": [
{
"q": "What is the probability exactly on the boundary?",
"right": "0.5",
"wrong": [
"0",
"1"
],
"see": 0,
"why": "There z = 0, and the model changes its mind."
},
{
"q": "A test looks for a serious disease. Which limit do you prefer?",
"right": "0.2",
"wrong": [
"0.5",
"0.9"
],
"see": 2,
"why": "You prefer to warn too often than to miss a sick person."
},
{
"q": "One group is inside a circle of another group. Can a straight line separate them?",
"right": "no, you need new features or a neural network",
"wrong": [
"yes, with more epochs",
"yes, with a limit of 0.9"
],
"see": 3,
"why": "Logistic regression always has a straight boundary."
}
],
"summary": [
{
"h": "<p>The decision boundary is the place where the model changes its answer. There, z = 0 and the probability is 0.5.</p><h3>What to remember</h3><ul><li>For logistic regression, it is always straight.</li><li>You can choose another limit than 0.5. For a serious disease, take a lower one, to miss fewer people.</li><li>If no straight line separates the groups, you need new features or a neural network.</li></ul>"
}
]
},
"dslr::Classification::Log loss": {
"level": 2,
"overview": [
{
"h": "<p><strong>Log loss</strong> (also called binary cross-entropy) is the cost function of logistic regression. It punishes a model that is <strong>sure and wrong</strong> very hard.</p><p>It takes the place of the mean squared error that you used in step 1.</p>"
}
],
"course": [
{
"h": "<h3>The idea</h3><p>Look at the probability that the model gave to the <strong>right</strong> answer. Take <code>−log</code> of it.</p><p><strong>Example 1: a bad surprise costs a lot</strong></p>"
},
{
"c": "import math\n\nfor p in [0.99, 0.9, 0.5, 0.1, 0.01]:\n    print(f\"gave {p} to the right answer: cost {-math.log(p):.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>gave 0.99 to the right answer: cost 0.01\ngave 0.9 to the right answer: cost 0.11\ngave 0.5 to the right answer: cost 0.69\ngave 0.1 to the right answer: cost 2.30\ngave 0.01 to the right answer: cost 4.61</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The model gave 0.99 to the right answer: it was sure and right, so it costs 0.01.</li><li>It gave 0.01 to the right answer: it was sure and wrong, so it costs 4.61.</li><li><code>math.log</code> is the logarithm. It is negative for a number under 1, and the minus makes the cost positive.</li></ul><p>With 0.99, the cost is almost 0. With 0.01, it is 4.6. If the model gives 0 to the right answer, the cost is infinite.</p><h3>The formula</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>cost = - average( y × log(p) + (1 - y) × log(1 - p) )</pre></div></div>"
},
{
"h": "<p>It looks difficult, but y is 0 or 1, so one half always disappears:</p><ul><li>y = 1: only <code>log(p)</code> is left</li><li>y = 0: only <code>log(1 − p)</code> is left</li></ul><p><strong>Example 2: the log loss of three students</strong></p>"
},
{
"c": "import numpy as np\n\ny = np.array([1, 0, 1])\np = np.array([0.9, 0.2, 0.6])\neach = -(y * np.log(p) + (1 - y) * np.log(1 - p))\nprint(\"each student:\", each.round(3))\nprint(\"log loss:\", round(each.mean(), 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>each student: [0.105 0.223 0.511]\nlog loss: 0.28</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>For the first student, y is 1, so the cost is -log(0.9) = 0.105.</li><li>For the second one, y is 0, so the cost is -log(1 - 0.2) = 0.223.</li><li>The log loss is the mean of the three costs: 0.28.</li></ul><h3>Why not the mean squared error?</h3><p>With a sigmoid inside, the MSE has flat areas where the gradient is almost 0. A model that is very wrong would learn very slowly. Log loss is a clean bowl, and its gradient is simple: <code>X.T @ (p − y) / m</code>. This is the formula you already use.</p><h3>Never compute log(0)</h3><p>If p is exactly 0 or 1, the logarithm is infinite. Keep p a little away from both:</p><p><strong>Example 3: never exactly 0 or 1</strong></p>"
},
{
"c": "import numpy as np\n\np = np.array([0.0, 0.5, 1.0])\nprint(np.clip(p, 1e-15, 1 - 1e-15))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[1.e-15 5.e-01 1.e+00]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>np.clip(p, low, high)</code> keeps every value between the two limits.</li><li>0 becomes <code>1.e-15</code>, a very small number. 1 becomes a little less than 1, but the screen shows <code>1.e+00</code>.</li></ul>"
}
],
"begin": "import math\n\nA = [0.6, 0.6]\nB = [0.99, 0.05]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Two models look at two students with y = [1, 1]. Model A gives [0.6, 0.6]. Model B gives [0.99, 0.05]. Which one has the smaller log loss?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Model A:</strong> −log(0.6) = 0.51 for both. Average: 0.51.</li><li><strong>Model B:</strong> −log(0.99) = 0.01, and −log(0.05) = 3.0. Average: 1.5.</li><li><strong>A wins.</strong> B is excellent for one student, but it was sure and wrong for the other. This costs a lot.</li></ol>"
}
],
"solution": [
{
"c": "# the maths functions of Python\nimport math\n\n# take each model with its probabilities\nfor name, probabilities in [(\"A\", [0.6, 0.6]), (\"B\", [0.99, 0.05])]:\n    # the cost of each student: −log of the probability of the right answer\n    costs = [-math.log(p) for p in probabilities]\n    # one answer that is sure and wrong makes the average big\n    print(name, [round(c, 2) for c in costs], \"average\", round(sum(costs) / 2, 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>A [0.51, 0.51] average 0.51\nB [0.01, 3.0] average 1.5</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef log_loss(y, p):\n    pass\n\n\nlazy = None\nprint(log_loss(np.array([1, 0, 1]), np.array([0.9, 0.2, 0.6])))\nprint(lazy)\n",
"tests": "import numpy as np\nassert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\nr = log_loss(np.array([1, 0, 1]), np.array([.9, .2, .6]))\nassert r is not None, \"log_loss returns nothing yet.\"\nassert abs(r - 0.27977656) < 1e-6, f\"It should be about 0.280, but it is {r}.\"\nr = log_loss(np.array([1, 0]), np.array([0.0, 1.0]))\nassert np.isfinite(r) and r > 30, f\"Sure and wrong must cost a lot (about 34.5), but not inf or nan. You have {r}.\"\nassert abs(log_loss(np.array([1, 0]), np.array([1.0, 0.0]))) < 1e-9, \"A perfect model has a cost of almost 0.\"\nassert lazy is not None and abs(lazy - np.log(2)) < 1e-3, f\"lazy should be -log(0.5), about 0.693, but it is {lazy}.\"\n",
"practice": [
{
"h": "<p>Write <code>log_loss(y, p)</code> for NumPy arrays. It must never give <code>inf</code> or <code>nan</code>, even if p contains 0 or 1. Use a limit of <code>1e-15</code>.</p><p>Then answer: what is the log loss of a model that <strong>always says 0.5</strong>? Put it in <code>lazy</code>.</p>"
}
],
"hints": [
"First line: <code>p = np.clip(p, 1e-15, 1 - 1e-15)</code>.",
"For <code>lazy</code>, call your function with any y and p = 0.5 everywhere.",
"Remember this 0.693: a model with a higher log loss is worse than no model."
],
"quiz": [
{
"q": "Which answer costs the most?",
"right": "sure and wrong",
"wrong": [
"not sure and wrong",
"sure and right"
],
"see": 0,
"why": "With 0.01 for the right answer, the cost is 4.6."
},
{
"q": "y is 1. Which part of the formula is left?",
"right": "<code>log(p)</code>",
"wrong": [
"<code>log(1 − p)</code>",
"both parts"
],
"see": 1,
"why": "One half always disappears, because y is 0 or 1."
},
{
"q": "Why do we keep p a little away from 0 and 1?",
"right": "the logarithm of 0 is infinite",
"wrong": [
"to make the training faster",
"because a probability cannot be small"
],
"see": 3,
"why": "<code>np.clip(p, 1e-15, 1 - 1e-15)</code> does it."
}
],
"summary": [
{
"h": "<p>The log loss is the cost of a classifier. It punishes very hard an answer that is sure and wrong.</p><h3>What to remember</h3><ul><li>Look at the probability of the <strong>right</strong> answer, and take −log of it.</li><li>Sure and right costs almost 0. A 50/50 answer costs 0.693.</li><li>Keep p a little away from 0 and 1, because log(0) is infinite.</li></ul>"
}
]
},
"dslr::Classification::Batch, stochastic and mini-batch gradient descent": {
"level": 2,
"overview": [
{
"h": "<p>How many students do you look at before each step?</p><ul><li><strong>Batch:</strong> all of them. Each step is good but slow.</li><li><strong>Stochastic</strong> (SGD): only one. Very fast steps, but they go in all directions.</li><li><strong>Mini-batch:</strong> a small group, for example 32. The best of both, and what everybody uses for neural networks.</li></ul>"
}
],
"course": [
{
"h": "<h3>The same loop, with other groups</h3><p>An <strong>epoch</strong> is one pass over all the data. With 200 students:</p><div class=\"scroll\"><table><tr><th>Method</th><th>Group</th><th>Steps in one epoch</th></tr><tr><td>Batch</td><td>200</td><td>1</td></tr><tr><td>Mini-batch</td><td>32</td><td>7</td></tr><tr><td>Stochastic</td><td>1</td><td>200</td></tr></table></div><h3>Shuffle first</h3><p>If the file is sorted by house, one group contains only one house, and the model learns something false for a moment. So mix the students at the start of <strong>each</strong> epoch.</p><p><strong>Example 1: mix, then cut in groups of 4</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\norder = rng.permutation(10)\nprint(\"order:\", order)\nfor start in range(0, 10, 4):\n    print(\"group:\", order[start:start + 4])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>order: [4 6 2 7 3 5 9 0 8 1]\ngroup: [4 6 2 7]\ngroup: [3 5 9 0]\ngroup: [8 1]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>permutation(10)</code> gives the numbers 0 to 9 in a random order.</li><li><code>range(0, 10, 4)</code> gives 0, 4, 8: the start of each group.</li><li>10 students in groups of 4: two full groups, and one with 2.</li></ul><p>The last group is smaller. This is normal, and Python does not complain.</p><h3>Compare them</h3><p><strong>Example 2: three sizes of groups</strong></p>"
},
{
"c": "import numpy as np\nimport matplotlib.pyplot as plt\n\nrng = np.random.default_rng(1)\nx = rng.normal(0, 1, 200)\ny = (x + rng.normal(0, 0.7, 200) > 0).astype(int)\nX = np.column_stack([np.ones(200), x])\nsig = lambda z: 1 / (1 + np.exp(-z))\n\nfor size, name in [(200, \"batch\"), (32, \"mini-batch\"), (1, \"stochastic\")]:\n    theta, costs = np.zeros(2), []\n    for epoch in range(3):\n        order = rng.permutation(200)\n        for s in range(0, 200, size):\n            g = order[s:s + size]\n            theta -= 0.3 * X[g].T @ (sig(X[g] @ theta) - y[g]) / len(g)\n            p = sig(X @ theta)\n            costs.append(-np.mean(y * np.log(p) + (1 - y) * np.log(1 - p)))\n    plt.plot(np.linspace(0, 3, len(costs)), costs, label=name)\nplt.xlabel(\"Epoch\")\nplt.ylabel(\"Log loss\")\nplt.legend()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/batch-stochastic-and-mini-batch-gradient-2.png\" width=\"633\" height=\"475\" alt=\"three sizes of groups\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>size</code> is the number of students for one step: 200, 32 or 1.</li><li>After each step, we keep the log loss, and we draw one line for each size.</li><li><code>order[s:s + size]</code> takes the next group of the mixed students.</li></ul><p>In 3 epochs, batch has done only 3 steps. Stochastic arrives fast, but its line shakes and never becomes calm.</p><h3>What to use in dslr</h3><p>The dataset is small, so batch is fine. Check the bonus part of your subject: other versions of gradient descent can appear there.</p>"
}
],
"begin": "import math\n\nn, size, epochs = 1000, 64, 5\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have 1000 students, groups of 64, and 5 epochs. How many steps? How big is the last group?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>One epoch:</strong> 1000 / 64 = 15.6. The last group is not full but it counts, so round up: 16 steps.</li><li><strong>5 epochs:</strong> 80 steps.</li><li><strong>The last group:</strong> 1000 − 15 × 64 = 40 students.</li></ol>"
}
],
"solution": [
{
"c": "# the maths functions of Python\nimport math\n\n# the numbers of the text\nn, size, epochs = 1000, 64, 5\n# ceil rounds up, because the last group can be small\nsteps = math.ceil(n / size)\n# steps for one epoch\nprint(\"steps in one epoch:\", steps)\n# steps for all the epochs\nprint(\"total:\", steps * epochs)\n# what remains after the full groups\nprint(\"last group:\", n - (steps - 1) * size)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>steps in one epoch: 16\ntotal: 80\nlast group: 40</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef batches(n, size, rng):\n    pass\n\n\ndef train(X, y, size, rate, epochs, rng):\n    pass\n\n\nrng = np.random.default_rng(0)\nprint(batches(10, 4, rng))\n",
"tests": "import numpy as np\nb = batches(10, 4, np.random.default_rng(0))\nassert b is not None, \"batches returns nothing yet.\"\nassert [len(g) for g in b] == [4, 4, 2], f\"With 10 students and groups of 4, the sizes should be [4, 4, 2], not {[len(g) for g in b]}.\"\nflat = np.concatenate(b).tolist()\nassert sorted(flat) == list(range(10)), \"Every student must appear exactly once.\"\nbig = np.concatenate(batches(100, 7, np.random.default_rng(3))).tolist()\nassert big != list(range(100)), \"Shuffle the students.\"\nr = np.random.default_rng(5); x = r.normal(0, 1, 300); y_ = (x > .2).astype(int); X_ = np.column_stack([np.ones(300), x])\nt = train(X_, y_, 32, .5, 40, np.random.default_rng(0))\nassert t is not None, \"train returns nothing yet.\"\nassert np.shape(t) == (2,), \"Return one theta per column.\"\nacc = ((X_ @ t > 0) == y_).mean()\nassert acc > .95, f\"After the training, more than 95% should be right, but you have {acc:.0%}.\"\none = train(X_, y_, 300, .5, 1, np.random.default_rng(0))\nassert np.allclose(one, .5 * X_.T @ (y_ - .5) / 300), \"With one group of everybody and one epoch, the result must be one normal step. Divide by the size of the group.\"\n",
"practice": [
{
"h": "<p>Write <code>batches(n, size, rng)</code>. It returns a list of arrays of positions. Together they contain every number from 0 to n − 1 exactly once, in a <strong>random</strong> order. Each group has <code>size</code> numbers, except perhaps the last one.</p><p>Then write <code>train(X, y, size, rate, epochs, rng)</code>: mini-batch logistic regression that starts with zeros. Take new groups at each epoch.</p>"
}
],
"hints": [
"<code>order = rng.permutation(n)</code>, then cut it with <code>order[s:s + size]</code>.",
"Two loops in <code>train</code>: epochs, then the groups.",
"For one group <code>g</code>, use <code>X[g]</code> and <code>y[g]</code> in place of <code>X</code> and <code>y</code>."
],
"quiz": [
{
"q": "You have 200 students and groups of 50. How many steps are in one epoch?",
"right": "4",
"wrong": [
"50",
"1"
],
"see": 0,
"why": "200 / 50 = 4. An epoch is one pass over all the data."
},
{
"q": "Why do we shuffle at the start of each epoch?",
"right": "so that each group is a good mix",
"wrong": [
"to use fewer students",
"to make the file smaller"
],
"see": 1,
"why": "If the file is sorted, one group can contain only one house."
},
{
"q": "What is typical for the stochastic version?",
"right": "fast steps, but they shake",
"wrong": [
"one slow and calm step per epoch",
"it never uses all the data"
],
"see": 2,
"why": "One student is not a good picture of the whole class."
}
],
"summary": [
{
"h": "<p>The three ways differ in only one thing: how many examples you look at before each step.</p><h3>What to remember</h3><ul><li><strong>Batch:</strong> all. Clean steps, but slow.</li><li><strong>Stochastic:</strong> one. Fast steps, but they shake.</li><li><strong>Mini-batch:</strong> a small group, like 32. The usual choice.</li><li>Steps in one epoch = examples / size of the group. Shuffle at the start of each epoch.</li></ul>"
}
]
},
"dslr::Classification::One-vs-all": {
"level": 2,
"overview": [
{
"h": "<p>Logistic regression answers yes or no. You have <strong>four</strong> houses. The solution: train <strong>four</strong> models. Each one answers only one question: \"is it my house, or not?\"</p><p>To predict, ask all four, and choose the one with the highest probability. This is <strong>one-vs-all</strong>, and <code>dslr</code> asks for it.</p>"
}
],
"course": [
{
"h": "<h3>Four targets from one column</h3><p><strong>Example 1: one question for each house</strong></p>"
},
{
"c": "import numpy as np\n\nhouses = np.array([\"Ravenclaw\", \"Gryffindor\", \"Slytherin\", \"Ravenclaw\"])\nfor house in [\"Gryffindor\", \"Hufflepuff\", \"Ravenclaw\", \"Slytherin\"]:\n    print(f\"{house:11}\", (houses == house).astype(int))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Gryffindor  [0 1 0 0]\nHufflepuff  [0 0 0 0]\nRavenclaw   [1 0 0 1]\nSlytherin   [0 0 1 0]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>houses == house</code> asks: is this student in this house?</li><li>Ravenclaw gives [1 0 0 1], because the first and the last students are in it.</li><li>Nobody is in Hufflepuff here, so it has only 0.</li></ul><p>The features stay the same for all the models. Only y changes.</p><h3>Choose the winner</h3><p><strong>Example 2: take the highest probability</strong></p>"
},
{
"c": "import numpy as np\n\nnames = np.array([\"Gryffindor\", \"Hufflepuff\", \"Ravenclaw\", \"Slytherin\"])\nP = np.array([[0.91, 0.02, 0.20, 0.01],\n              [0.10, 0.30, 0.15, 0.25]])\nprint(P.argmax(axis=1))\nprint(names[P.argmax(axis=1)])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[0 1]\n[&#x27;Gryffindor&#x27; &#x27;Hufflepuff&#x27;]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>argmax(axis=1)</code> gives, for each row, the position of the biggest value.</li><li>First student: 0.91 is at position 0, so Gryffindor.</li><li><code>names[...]</code> changes the positions into names.</li></ul><p>The second student has no probability above 0.5. We still choose the highest one, Hufflepuff.</p><h3>The four probabilities do not add up to 1</h3><p>Each model works alone and does not know the others. This is not a problem, because you only compare them. In the next project you will learn <strong>softmax</strong>, which gives probabilities that add up to 1.</p><h3>What to save</h3><p>For each house: its thetas. And for everybody: the names of the features, the mean, the std, and the values to fill the holes. Without these, the prediction program cannot do the same preparation.</p>"
}
],
"begin": "import numpy as np\n\nnames = [\"cat\", \"dog\", \"bird\"]\nthetas = np.array([[0, -2], [-1, 0], [0, 2]])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Three models have these thetas (start, x). Cat: [0, −2]. Dog: [−1, 0]. Bird: [0, 2]. What is the answer for x = 1 and for x = −0.2?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The sigmoid always grows,</strong> so the highest z also has the highest probability. I only need z.</li><li><strong>x = 1:</strong> cat −2, dog −1, bird 2. The answer is bird.</li><li><strong>x = −0.2:</strong> cat 0.4, dog −1, bird −0.4. The answer is cat.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the three answers\nnames = [\"cat\", \"dog\", \"bird\"]\n# one row for each model: start, x\nthetas = np.array([[0, -2], [-1, 0], [0, 2]])\n# the two values to test\nfor x in (1, -0.2):\n    # the three scores together\n    z = thetas @ np.array([1, x])\n    # argmax gives the place of the biggest score\n    print(\"x =\", x, \"z =\", z, \"->\", names[z.argmax()])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>x = 1 z = [-2 -1  2] -&gt; bird\nx = -0.2 z = [ 0.4 -1.  -0.4] -&gt; cat</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef train_one(X, y, rate=0.5, steps=1500):\n    theta = np.zeros(X.shape[1])\n    for _ in range(steps):\n        p = 1 / (1 + np.exp(-(X @ theta)))\n        theta -= rate * X.T @ (p - y) / len(y)\n    return theta\n\n\ndef train_all(X, labels):\n    pass\n\n\ndef predict_all(X, models):\n    pass\n\n\nX = np.array([[1, -1.0, -1.0], [1, -1.0, 1.0], [1, 1.0, -1.0], [1, 1.0, 1.0]])\nlabels = np.array([\"a\", \"b\", \"c\", \"d\"])\nmodels = train_all(X, labels)\nprint(models)\nif models:\n    print(predict_all(X, models))\n",
"tests": "import numpy as np, pandas as pd\nd = pd.read_csv(\"students.csv\")[[\"House\", \"Potions\", \"Runes\", \"Flying\"]].dropna()\nZ = d.iloc[:, 1:].to_numpy(float); Z = (Z - Z.mean(0)) / Z.std(0); X_ = np.column_stack([np.ones(len(Z)), Z]); L = d[\"House\"].to_numpy()\nm = train_all(X_, L)\nassert m is not None, \"train_all returns nothing yet.\"\nassert isinstance(m, dict) and set(m) == set(L), \"Return a dict with one key per house.\"\nassert np.allclose(m[\"Ravenclaw\"], train_one(X_, (L == \"Ravenclaw\").astype(int))), \"Each model must learn: is it my label (1) or not (0)?\"\nr = predict_all(X_, m)\nassert r is not None and len(r) == len(L), \"Return one label per row.\"\ns = (np.array(r) == L).mean()\nassert s > .95, f\"On the practice class, more than 95% should be right, but you have {s:.0%}.\"\nassert list(predict_all(X_[:3], {\"z\": np.array([0, 0, 0, 0.0]), \"a\": np.array([5, 0, 0, 0.0])})) == [\"a\"] * 3, \"Take the label of the highest probability.\"\n",
"practice": [
{
"h": "<p>Write the full one-vs-all:</p><ul><li><code>train_all(X, labels)</code> returns a dict from each label to its thetas</li><li><code>predict_all(X, models)</code> returns the list of the labels</li></ul><p><code>X</code> already has the column of ones, and it is standardized. A function <code>train_one(X, y)</code> is given.</p>"
}
],
"hints": [
"The labels: <code>np.unique(labels)</code>. For one label: <code>y = (labels == label).astype(int)</code>.",
"In <code>predict_all</code>: <code>names = list(models)</code>, then one column of z per model with <code>np.column_stack</code>.",
"<code>argmax(axis=1)</code> gives the position of the winner in each row."
],
"quiz": [
{
"q": "What changes between the four trainings?",
"right": "only y",
"wrong": [
"only the features",
"the students"
],
"see": 0,
"why": "For each house: 1 if it is this house, else 0."
},
{
"q": "The four probabilities are 0.2, 0.4, 0.3 and 0.1. What is the answer?",
"right": "the house with 0.4",
"wrong": [
"no house, because all are under 0.5",
"the two best houses"
],
"see": 1,
"why": "Always choose the highest one."
},
{
"q": "Why do the four probabilities not add up to 1?",
"right": "each model works alone",
"wrong": [
"there is a bug",
"one house is absent"
],
"see": 2,
"why": "You only compare them, so this is not a problem."
},
{
"q": "What must you save with the thetas?",
"right": "the features, the mean, the std and the values for the holes",
"wrong": [
"only the learning rate",
"the full training file"
],
"see": 3,
"why": "The prediction must do exactly the same preparation."
}
],
"summary": [
{
"h": "<p>For many categories, train one yes or no model for each category. Then take the one with the highest probability.</p><h3>What to remember</h3><ul><li>Four houses = four models. Only y changes: 1 for this house, 0 for the others.</li><li>The probabilities do not add up to 1, because each model works alone.</li><li>Save the thetas and also the features, the mean, the std and the values for the holes.</li></ul>"
}
]
},
"dslr::Evaluating a model::Train, validation and test split": {
"level": 3,
"overview": [
{
"h": "<p>A student who has seen the exam questions before gets 20/20. This proves nothing. A model is the same: you must test it on data that it has <strong>never seen</strong>.</p><p>So you cut your data into parts <strong>before</strong> the training.</p>"
}
],
"course": [
{
"h": "<h3>The three parts</h3><div class=\"scroll\"><table><tr><th>Part</th><th>Size</th><th>Used for</th></tr><tr><td>Train</td><td>60 to 80%</td><td>learn the thetas</td></tr><tr><td>Validation</td><td>10 to 20%</td><td>choose: which features, which learning rate</td></tr><tr><td>Test</td><td>10 to 20%</td><td>the final grade, only once</td></tr></table></div><p>Why two parts for testing? If you try 50 versions and keep the best on the validation, you chose it a little by luck. The test part has not been used for any choice, so it tells the truth.</p><h3>Shuffle, then cut</h3><p><strong>Example: 80% to train, 20% to test</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\nn = 10\norder = rng.permutation(n)\ncut = int(n * 0.8)\nprint(\"train:\", order[:cut])\nprint(\"test: \", order[cut:])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>train: [4 6 2 7 3 5 9 0]\ntest:  [8 1]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>permutation</code> mixes the 10 positions.</li><li><code>cut</code> is 10 × 0.8 = 8. So 8 students go to the training and 2 to the test.</li></ul><p>If the file is sorted by house and you do not shuffle, the test part could contain only one house.</p><h3>The seed</h3><p><code>default_rng(0)</code> always gives the same \"random\" order. The number 0 is the <strong>seed</strong>. With a fixed seed you can run your program again and get the same result. This is important to compare two versions.</p><h3>In dslr</h3><p>The subject gives you a file for the training, and another one for the final prediction, without the houses. You cannot measure your quality on that one. So cut the <strong>training</strong> file to test yourself.</p>"
}
],
"begin": "import numpy as np\n\nrng = np.random.default_rng(0)\ny = np.array([1] * 10 + [0] * 90)          # 1 is a sick patient\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have 100 patients and 10 of them are sick. You take 20 for the test at random. What can go wrong?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>On average</strong> there will be 2 sick people in the test.</li><li><strong>By bad luck</strong> there can be 0. Then I cannot know if the model finds sick people.</li><li><strong>Solution:</strong> cut each group separately. 20% of the sick and 20% of the healthy. This is called a <strong>stratified</strong> split.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start, so the result is always the same\nrng = np.random.default_rng(0)\n# 10 sick patients (1) and 90 healthy ones (0)\ny = np.array([1] * 10 + [0] * 90)\n\n# the positions of the test patients\ntest = []\n# do the same for each group\nfor label in (0, 1):\n    # mix the positions of this group\n    positions = rng.permutation(np.where(y == label)[0])\n    # take one fifth of them for the test\n    test.extend(positions[:len(positions) // 5])\n# 20 patients, and exactly 2 are sick\nprint(\"in the test:\", len(test), \"| sick:\", y[test].sum())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>in the test: 20 | sick: 2</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef split(X, y, test_part=0.2, seed=0):\n    pass\n\n\nX = np.arange(20).reshape(10, 2)\ny = np.arange(10)\nprint(split(X, y))\n",
"tests": "import numpy as np\nassert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\nA = np.arange(200).reshape(100, 2); b = np.arange(100)\nr = split(A, b, .2, 0)\nassert r is not None and len(r) == 4, \"Return four arrays: X_train, X_test, y_train, y_test.\"\na1, a2, b1, b2 = map(np.asarray, r)\nassert (len(a1), len(a2), len(b1), len(b2)) == (80, 20, 80, 20), f\"The sizes should be 80, 20, 80, 20, but they are {(len(a1), len(a2), len(b1), len(b2))}. Check the order too.\"\nassert np.array_equal(a1[:, 0], b1 * 2) and np.array_equal(a2[:, 0], b2 * 2), \"A student and their label were separated. Use the same order for X and y.\"\nassert sorted([*b1, *b2]) == list(range(100)), \"Every student must be in exactly one part.\"\nassert b2.tolist() != list(range(80, 100)) and b2.tolist() != list(range(20)), \"Shuffle before you cut.\"\nassert np.array_equal(split(A, b, .2, 0)[3], b2), \"The same seed must give the same split.\"\nassert not np.array_equal(split(A, b, .2, 1)[3], b2), \"Another seed must give another split.\"\n",
"practice": [
{
"h": "<p>Write <code>split(X, y, test_part, seed)</code>. It returns <code>(X_train, X_test, y_train, y_test)</code>.</p><ul><li>shuffle with the seed: the same seed gives the same split</li><li>X and y must stay together</li><li>the test size is <code>int(n * test_part)</code></li></ul>"
}
],
"hints": [
"<code>order = np.random.default_rng(seed).permutation(len(X))</code>.",
"Cut <code>order</code> into two parts, then use <code>X[part]</code> and <code>y[part]</code>."
],
"quiz": [
{
"q": "What is the validation part for?",
"right": "to choose the features and the learning rate",
"wrong": [
"to learn the thetas",
"to give the final grade"
],
"see": 0,
"why": "The test part is for the final grade, only once."
},
{
"q": "The file is sorted by house, and you cut without shuffling. What can happen?",
"right": "the test part has only one house",
"wrong": [
"the training becomes slower",
"nothing"
],
"see": 1,
"why": "Shuffle, and then cut."
},
{
"q": "What does a fixed seed give you?",
"right": "the same \"random\" order each time",
"wrong": [
"a better accuracy",
"a different order each time"
],
"see": 2,
"why": "So you can compare two versions fairly."
}
],
"summary": [
{
"h": "<p>Test a model only on data that it has never seen. So cut the data before the training.</p><h3>What to remember</h3><ul><li><strong>Train:</strong> to learn. <strong>Validation:</strong> to choose the settings. <strong>Test:</strong> the final grade, one time.</li><li>Shuffle before you cut.</li><li>A fixed seed gives the same split each time, so you can compare two versions.</li></ul>"
}
]
},
"dslr::Evaluating a model::Data leakage": {
"level": 3,
"overview": [
{
"h": "<p><strong>Data leakage</strong> happens when information from the test data, or from the future, enters the training. The model looks excellent on your computer, and fails in real life.</p><p>It is one of the most common mistakes, even for professionals. No error message warns you.</p>"
}
],
"course": [
{
"h": "<h3>Three ways to make this mistake</h3><ol><li><strong>Prepare before you split.</strong> You compute the mean and std with all the data, so the test data has already influenced the training.</li><li><strong>The answer is hidden in a feature.</strong> For example a column \"medicine for the disease\" when you want to guess the disease.</li><li><strong>The same person in both parts.</strong> If a row appears twice, one copy can be in the train and the other in the test.</li></ol><h3>The right order</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>1. split\n2. learn the preparation on the TRAIN part (mean, std, values for the holes)\n3. use it on the train part and on the test part\n4. train on the train part\n5. measure on the test part</pre></div></div>"
},
{
"h": "<h3>See it with pure noise</h3><p>Here the labels are random, so nobody can do better than about 50%. But if we choose the \"best\" features with all the data, the result looks good:</p><p><strong>Example: a good score that is false</strong></p>"
},
{
"c": "import numpy as np\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(60, 2000))\ny = rng.integers(0, 2, 60)\n\ndef accuracy(choose_on):\n    link = np.abs(X[choose_on][y[choose_on] == 1].mean(0) - X[choose_on][y[choose_on] == 0].mean(0))\n    best = np.argsort(link)[-20:]\n    A = X[:40][:, best]\n    c1, c0 = A[y[:40] == 1].mean(0), A[y[:40] == 0].mean(0)\n    T = X[40:][:, best]\n    guess = ((T - c1) ** 2).sum(1) < ((T - c0) ** 2).sum(1)\n    return (guess == y[40:]).mean()\n\nprint(\"features chosen with ALL the data:\", accuracy(np.arange(60)))\nprint(\"features chosen with the train part:\", accuracy(np.arange(40)))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>features chosen with ALL the data: 0.95\nfeatures chosen with the train part: 0.55</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The labels are random: the true score can only be about 0.5.</li><li>In the first line, the 20 features were chosen with all the students, also the ones of the test. The score is 0.95, and it is false.</li><li>In the second line, they were chosen with the training part only. We see 0.55: the truth.</li><li><code>np.argsort(link)[-20:]</code> gives the positions of the 20 biggest values.</li></ul><p>The first number is a lie. The test students helped to choose the features.</p><h3>A good reflex</h3><p>If your result is too beautiful, for example 100% on the first try, do not celebrate. Look for a leak.</p>"
}
],
"begin": "# When do you know each column: \"before\" or \"after\" the diagnosis?\nfeatures = {\"age\": \"\", \"blood test\": \"\", \"department\": \"\"}\n\n# write your code here\n",
"solved": [
{
"h": "<p>A hospital model guesses if a patient has cancer, with 99.9% accuracy. One of the features is the name of the hospital department. Where is the leak?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Ask for each feature: when do we know it?</strong></li><li><strong>The department</strong> is known after the diagnosis: patients with cancer go to the cancer department.</li><li><strong>So the feature contains the answer.</strong> For a new patient, before the diagnosis, it does not exist.</li><li><strong>Remove it,</strong> and expect a lower but honest result.</li></ol>"
}
],
"solution": [
{
"c": "# when do we know each column?\nfeatures = {\"age\": \"before\", \"blood test\": \"before\", \"department\": \"after\"}\n# keep only what we know before the answer\nprint([name for name, when in features.items() if when == \"before\"])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[&#x27;age&#x27;, &#x27;blood test&#x27;]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef prepare(train, test):\n    everything = np.vstack([train, test])\n    middle = np.nanmedian(everything, axis=0)\n    train = np.where(np.isnan(train), middle, train)\n    test = np.where(np.isnan(test), middle, test)\n    everything = np.vstack([train, test])\n    mean, std = everything.mean(axis=0), everything.std(axis=0)\n    return (train - mean) / std, (test - mean) / std\n\n\ntrain = np.array([[1.0], [2.0], [np.nan], [3.0]])\ntest = np.array([[100.0], [np.nan]])\nprint(prepare(train, test))\n",
"tests": "import numpy as np\nA = np.array([[1.0], [2.0], [np.nan], [3.0]]); s = np.sqrt(.5)\nr1 = prepare(A, np.array([[100.0], [np.nan]])); r2 = prepare(A, np.array([[-7.0]]))\nassert r1 is not None and len(r1) == 2, \"Return both tables.\"\nassert np.allclose(r1[0], r2[0]), \"The prepared train part changes when the test part changes. So there is still a leak.\"\nassert np.allclose(r1[0], [[-1 / s], [0], [0], [1 / s]]), f\"The prepared train part is not right: {r1[0].ravel()}.\"\nassert np.allclose(r1[1], [[98 / s], [0]]), f\"Prepare the test part with the median, mean and std of the train part. You have {r1[1].ravel()}.\"\n",
"practice": [
{
"h": "<p>This code has a leak. Correct <code>prepare(train, test)</code>. It receives two NumPy tables with <code>np.nan</code> in the holes, and returns both tables filled and standardized.</p><p>Learn the medians, means and stds on the <strong>train</strong> part only. Fill the holes first, then compute the mean and the std on the filled train part.</p>"
}
],
"hints": [
"<code>everything</code> is the problem. It should not exist.",
"The median, the mean and the std come only from <code>train</code>."
],
"quiz": [
{
"q": "When do you compute the mean and the std?",
"right": "after the split, on the train part",
"wrong": [
"before the split, on all the data",
"after the split, on the test part"
],
"see": 1,
"why": "Else the test data has already influenced the training."
},
{
"q": "You predict a disease, and one column is \"medicine for this disease\". What is the problem?",
"right": "the answer is hidden in a feature",
"wrong": [
"the column has too many texts",
"there is no problem"
],
"see": 0,
"why": "In real life, you do not know this column before the answer."
},
{
"q": "You get 100% on the first try. What do you do?",
"right": "look for a leak",
"wrong": [
"stop, the model is ready",
"train longer"
],
"see": 3,
"why": "A result that is too beautiful is often false."
}
],
"summary": [
{
"h": "<p>A leak is information that the model will not have in real life. The score looks excellent, and the model fails later.</p><h3>What to remember</h3><ul><li>Split first. Then calculate the mean, the std and the medians on the train part only.</li><li>Remove each feature that contains the answer, or that you know only after it.</li><li>A result that is too good is a reason to look for a leak.</li></ul>"
}
]
},
"dslr::Evaluating a model::Accuracy": {
"level": 2,
"overview": [
{
"h": "<p><strong>Accuracy</strong> is the part of the answers that are right. 98 right answers of 100 = 0.98.</p><p>It is the number that <code>dslr</code> uses to judge you. It is simple, but it can also hide a very bad model.</p>"
}
],
"course": [
{
"h": "<h3>One line of code</h3><p><strong>Example 1: count the right answers</strong></p>"
},
{
"c": "import numpy as np\n\nreal = np.array([\"G\", \"R\", \"S\", \"R\", \"H\"])\nguess = np.array([\"G\", \"R\", \"S\", \"G\", \"H\"])\nprint(real == guess)\nprint(\"accuracy:\", (real == guess).mean())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[ True  True  True False  True]\naccuracy: 0.8</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>real == guess</code> compares position by position. Only the fourth one is wrong.</li><li>The mean counts True as 1: 4 / 5 = 0.8.</li></ul><h3>When it lies</h3><p>100 patients, 5 are sick. This \"model\" always says healthy:</p><p><strong>Example 2: a good accuracy that means nothing</strong></p>"
},
{
"c": "import numpy as np\n\nreal = np.array([1] * 5 + [0] * 95)\nguess = np.zeros(100, dtype=int)\nprint(\"accuracy:\", (real == guess).mean())\nprint(\"sick people found:\", ((real == 1) & (guess == 1)).sum())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>accuracy: 0.95\nsick people found: 0</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>np.zeros(100)</code> says healthy for the 100 patients. It is right for 95 of them: 0.95.</li><li>We count the patients who are sick <strong>and</strong> found: 0.</li></ul><p>95% accuracy, and it finds nobody. When one category is very common, accuracy is not enough. The next lessons give better tools.</p><h3>Always compare with the lazy model</h3><p>The lazy model always answers the most common category. If it has 95%, your 96% is not impressive. In your project the four houses have similar sizes, so the lazy model has only about 30%.</p><h3>Do not trust a small test</h3><p>With 10 test students, one mistake changes the accuracy by 10%. With 1000 students, by 0.1%.</p>"
}
],
"begin": "n = 400\n\n# write your code here\n",
"solved": [
{
"h": "<p>You need 98% accuracy on 400 students. How many mistakes can you make?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Right answers needed:</strong> 400 × 0.98 = 392.</li><li><strong>Mistakes allowed:</strong> 400 − 392 = 8.</li><li><strong>So it is strict:</strong> the ninth mistake is one too many. Look at each wrong student, one by one.</li></ol>"
}
],
"solution": [
{
"c": "# the number of students\nn = 400\n# try 8 and 9 mistakes\nfor mistakes in (8, 9):\n    # the part of right answers\n    accuracy = (n - mistakes) / n\n    # is it at least 98%?\n    print(mistakes, \"mistakes:\", accuracy, accuracy >= 0.98)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>8 mistakes: 0.98 True\n9 mistakes: 0.9775 False</pre></div></div>"
}
],
"starter": "def accuracy(real, guess):\n    pass\n\n\ndef baseline(real):\n    pass\n\n\nreal = [\"G\", \"R\", \"R\", \"S\"]\nprint(accuracy(real, [\"G\", \"R\", \"S\", \"S\"]), baseline(real))\n",
"tests": "assert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\nr = accuracy([\"G\", \"R\", \"R\", \"S\"], [\"G\", \"R\", \"S\", \"S\"])\nassert r is not None, \"accuracy returns nothing yet.\"\nassert r == .75, f\"3 of 4 are right, so 0.75. You returned {r}.\"\nfor a, b in (([\"G\"], [\"G\", \"R\"]), ([], [])):\n    try: accuracy(a, b)\n    except ValueError: pass\n    except ZeroDivisionError: raise AssertionError(\"For empty lists, raise a ValueError, not a ZeroDivisionError.\")\n    else: raise AssertionError(\"Different lengths or empty lists must raise a ValueError.\")\nassert baseline([\"G\", \"R\", \"R\", \"S\"]) == .5, \"The most common house is R, 2 times of 4. So the lazy model has 0.5.\"\nassert baseline([\"a\"]) == 1, \"With one category, the lazy model is always right.\"\n",
"practice": [
{
"h": "<p>Write two functions, with normal Python lists:</p><ul><li><code>accuracy(real, guess)</code>: raise a <code>ValueError</code> if the lengths are different or if the lists are empty</li><li><code>baseline(real)</code>: the accuracy of the lazy model</li></ul>"
}
],
"hints": [
"<code>zip(real, guess)</code> stops at the shorter list without a warning. So test the lengths first.",
"For <code>baseline</code>: count each category, and take the biggest count."
],
"quiz": [
{
"q": "5 patients of 100 are sick, and the model always says healthy. What is its accuracy?",
"right": "95%, but it is useless",
"wrong": [
"5%",
"50%"
],
"see": 1,
"why": "When one category is very common, accuracy hides the problem."
},
{
"q": "What does the lazy model do?",
"right": "it always answers the most common category",
"wrong": [
"it answers at random",
"it never answers"
],
"see": 2,
"why": "Your model must be clearly better than this one."
},
{
"q": "You test with 10 students. How much does one mistake change the accuracy?",
"right": "10%",
"wrong": [
"1%",
"0.1%"
],
"see": 3,
"why": "Do not trust a small test."
}
],
"summary": [
{
"h": "<p>Accuracy = right answers / all answers. It is simple, but it can hide a bad model.</p><h3>What to remember</h3><ul><li>When one category is very common, a model that always says it has a high accuracy and is useless.</li><li>Always compare with this lazy model.</li><li>A small test part gives a number that you cannot trust.</li></ul>"
}
]
},
"dslr::Evaluating a model::Confusion matrix": {
"level": 2,
"overview": [
{
"h": "<p>Accuracy says <strong>how many</strong> mistakes. The <strong>confusion matrix</strong> says <strong>which</strong> ones: how many Ravenclaw were called Gryffindor, for example.</p><p>It is a table. The rows are the real categories, and the columns are the guesses. The right answers are on the diagonal.</p>"
}
],
"course": [
{
"h": "<h3>Read one</h3><p><strong>Example: who is called what?</strong></p>"
},
{
"c": "import pandas as pd\n\nreal = [\"G\", \"G\", \"G\", \"R\", \"R\", \"S\", \"S\", \"S\"]\nguess = [\"G\", \"G\", \"R\", \"R\", \"R\", \"S\", \"S\", \"G\"]\nprint(pd.crosstab(pd.Series(real, name=\"real\"), pd.Series(guess, name=\"guess\")))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>guess  G  R  S\nreal\nG      2  1  0\nR      0  2  0\nS      1  0  2</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each row is the real house, and each column is the guess.</li><li>The numbers from the top left to the bottom right are the right answers: 2, 2 and 2.</li><li>All the other numbers are mistakes. Here there are two.</li></ul><p>Read the row G: 2 are right, and 1 was called R. The column G shows everybody who was called G: 2 real ones, and 1 student from S.</p><h3>With two categories, the cells have names</h3><div class=\"scroll\"><table><tr><th></th><th>Guess: yes</th><th>Guess: no</th></tr><tr><td><strong>Real: yes</strong></td><td>true positive (TP)</td><td>false negative (FN)</td></tr><tr><td><strong>Real: no</strong></td><td>false positive (FP)</td><td>true negative (TN)</td></tr></table></div><p>The second word is what the model <strong>said</strong>. The first word tells if it was right. So a false positive means: the model said \"yes\", and it was false.</p><h3>Which mistake is worse?</h3><p>It depends on the problem. For a disease, a false negative is terrible: a sick person goes home. For spam, a false positive is worse: an important email is lost.</p><h3>How to use it in your project</h3><p>Look for the biggest number outside of the diagonal. It tells you which two houses your model mixes. Then look in the pair plot for a course that separates these two.</p>"
}
],
"begin": "from collections import Counter\n\nreal = [1, 1, 1, 0, 0, 0, 0]\nguess = [1, 0, 1, 0, 1, 0, 0]\n\n# write your code here\n",
"solved": [
{
"h": "<p>real = [1, 1, 1, 0, 0, 0, 0], guess = [1, 0, 1, 0, 1, 0, 0]. Find TP, FN, FP and TN.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Look at each pair</strong> (real, guess).</li><li><strong>(1, 1)</strong> appears 2 times: TP = 2. <strong>(1, 0)</strong> 1 time: FN = 1.</li><li><strong>(0, 1)</strong> 1 time: FP = 1. <strong>(0, 0)</strong> 3 times: TN = 3.</li><li><strong>Check:</strong> 2 + 1 + 1 + 3 = 7, the number of cases.</li></ol>"
}
],
"solution": [
{
"c": "# the tools that we need\nfrom collections import Counter\n\n# the real answers\nreal = [1, 1, 1, 0, 0, 0, 0]\n# the answers of the model\nguess = [1, 0, 1, 0, 1, 0, 0]\n# count each pair (real, guess)\npairs = Counter(zip(real, guess))\n# read the four counters\nprint(\"TP\", pairs[1, 1], \"FN\", pairs[1, 0], \"FP\", pairs[0, 1], \"TN\", pairs[0, 0])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>TP 2 FN 1 FP 1 TN 3</pre></div></div>"
}
],
"starter": "def confusion(real, guess, labels):\n    pass\n\n\ndef worst_mix(matrix, labels):\n    pass\n\n\nm = confusion([\"G\", \"G\", \"R\", \"S\", \"S\"], [\"G\", \"R\", \"R\", \"G\", \"G\"], [\"G\", \"R\", \"S\"])\nprint(m)\nif m:\n    print(worst_mix(m, [\"G\", \"R\", \"S\"]))\n",
"tests": "L = [\"G\", \"R\", \"S\"]\nm = confusion([\"G\", \"G\", \"R\", \"S\", \"S\"], [\"G\", \"R\", \"R\", \"G\", \"G\"], L)\nassert m is not None, \"confusion returns nothing yet.\"\nm = [list(map(int, r)) for r in m]\nassert m != [[1, 0, 2], [1, 1, 0], [0, 0, 0]], \"Rows and columns are exchanged. The rows are the real labels.\"\nassert m == [[1, 1, 0], [0, 1, 0], [2, 0, 0]], f\"You returned {m}. It should be [[1, 1, 0], [0, 1, 0], [2, 0, 0]].\"\nassert tuple(worst_mix(m, L)) == (\"S\", \"G\"), \"The most common mistake is S called G, 2 times.\"\nassert worst_mix([[5, 0], [0, 9]], [\"a\", \"b\"]) is None, \"With no mistake, return None. Do not count the diagonal.\"\n",
"practice": [
{
"h": "<p>Write two functions:</p><ul><li><code>confusion(real, guess, labels)</code>: the matrix as a list of lists. Rows are the real labels, columns are the guesses, both in the order of <code>labels</code>.</li><li><code>worst_mix(matrix, labels)</code>: the pair <code>(real, guess)</code> of the most common mistake. If there is no mistake, return <code>None</code>.</li></ul>"
}
],
"hints": [
"Start with a table of zeros: <code>[[0] * n for _ in range(n)]</code>. Do not write <code>[[0] * n] * n</code>, because all the rows would be the same list.",
"<code>labels.index(x)</code> gives the position of a label."
],
"quiz": [
{
"q": "Where are the right answers?",
"right": "on the diagonal",
"wrong": [
"in the first row",
"outside of the diagonal"
],
"see": 0,
"why": "There, the real category and the guess are the same."
},
{
"q": "What is a false positive?",
"right": "the model said yes, and it was wrong",
"wrong": [
"the model said no, and it was wrong",
"the model said yes, and it was right"
],
"see": 1,
"why": "The second word is what the model said."
},
{
"q": "How does the matrix help you to improve <code>dslr</code>?",
"right": "it shows which two houses are mixed",
"wrong": [
"it gives the best learning rate",
"it removes the holes"
],
"see": 3,
"why": "Then look for a course that separates these two."
}
],
"summary": [
{
"h": "<p>The confusion matrix shows which categories the model mixes. The rows are the real ones, and the columns are the guesses.</p><h3>What to remember</h3><ul><li>The right answers are on the diagonal.</li><li>False positive: the model said yes, and it was wrong. False negative: it said no, and it was wrong.</li><li>Find the two categories that are mixed most, then look for a feature that separates them.</li></ul>"
}
]
},
"dslr::Evaluating a model::Precision and recall": {
"level": 3,
"overview": [
{
"h": "<p>Two questions about the \"yes\" answers of a model:</p><ul><li><strong>Precision:</strong> when the model says yes, how often is it right?</li><li><strong>Recall:</strong> of all the real yes, how many did the model find?</li></ul><p>They tell you much more than accuracy, above all when one category is rare.</p>"
}
],
"course": [
{
"h": "<h3>Why is accuracy not enough?</h3><p>1000 people take a test, and 10 of them are sick. A lazy model says \"not sick\" to everybody:</p><p><strong>Example 1: the lazy model</strong></p>"
},
{
"c": "people, sick = 1000, 10\nright = people - sick\nprint(\"accuracy:\", right / people)\nprint(\"sick people that it found:\", 0, \"of\", sick)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>accuracy: 0.99\nsick people that it found: 0 of 10</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>It says \"not sick\" to everybody, so it is right for the 990 healthy people: 990 / 1000 = 0.99.</li><li>But it finds 0 of the 10 sick people.</li></ul><p>The accuracy is 99%, and the model is useless. It never finds what you look for. Precision and recall look only at the \"yes\", so they show the problem immediately.</p><h3>The formulas</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>precision = TP / (TP + FP)      of all the &quot;yes&quot; that the model said\nrecall    = TP / (TP + FN)      of all the real &quot;yes&quot;</pre></div></div>"
},
{
"h": "<p><strong>Example 2: calculate the two numbers</strong></p>"
},
{
"c": "TP, FP, FN = 8, 2, 12\nprint(\"precision:\", TP / (TP + FP))\nprint(\"recall:   \", TP / (TP + FN))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>precision: 0.8\nrecall:    0.4</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Precision: 8 / (8 + 2) = 0.8. When the model says yes, it is right 8 times of 10.</li><li>Recall: 8 / (8 + 12) = 0.4. It finds 8 of the 20 real cases.</li></ul><p>This model is careful. When it says yes, you can trust it (80%). But it misses more than half of the cases (40%).</p><h3>A fishing net</h3><p>A net with big holes catches only big fish: everything in it is good (high precision), but many fish escape (low recall). A very fine net catches all the fish (high recall), and also shoes and bottles (low precision).</p><h3>You can exchange one for the other</h3><p>Move the limit of the probability:</p><p><strong>Example 3: move the limit</strong></p>"
},
{
"c": "import numpy as np\n\nreal = np.array([1, 1, 1, 1, 0, 0, 0, 0])\np = np.array([0.95, 0.8, 0.6, 0.3, 0.7, 0.4, 0.2, 0.1])\nfor limit in (0.25, 0.5, 0.75):\n    yes = p >= limit\n    tp = (yes & (real == 1)).sum()\n    print(f\"limit {limit}: precision {tp / yes.sum():.2f}, recall {tp / 4:.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>limit 0.25: precision 0.67, recall 1.00\nlimit 0.5: precision 0.75, recall 0.75\nlimit 0.75: precision 1.00, recall 0.50</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>With 0.25, the model says yes 6 times. It finds the 4 real cases, but 2 answers are wrong: 4 / 6 = 0.67.</li><li>With 0.75, it says yes only 2 times. The two are right, but it misses 2 cases: 2 / 4 = 0.5.</li></ul><p>A higher limit gives more precision and less recall.</p><h3>With four houses</h3><p>Compute both for each house. \"Yes\" means \"it is this house\", and \"no\" means one of the three others.</p><h3>Which one do you need?</h3><p>Ask one question: <strong>which mistake costs more?</strong></p><div class=\"scroll\"><table><tr><th>Project</th><th>The worst mistake</th><th>Look at</th></tr><tr><td>find a disease</td><td>to miss a sick person</td><td>recall</td></tr><tr><td>block spam</td><td>to hide an important mail</td><td>precision</td></tr><tr><td>search documents for a RAG</td><td>to miss the page with the answer</td><td>recall first</td></tr><tr><td>an agent that deletes files</td><td>to delete a good file</td><td>precision</td></tr><tr><td>both mistakes are bad</td><td></td><td>F1, the next lesson</td></tr></table></div><p>Never show only one of the two. It is easy to have 100% recall: say \"yes\" to everything. So a good recall means nothing if you do not see the precision next to it.</p>"
}
],
"begin": "spam, called_spam, both = 20, 15, 12\n\n# write your code here\n",
"solved": [
{
"h": "<p>A spam filter receives 100 emails. 20 are spam. It puts 15 in the spam folder, and 12 of these are really spam. Find the precision and the recall.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>TP = 12:</strong> spam, and called spam.</li><li><strong>FP = 15 − 12 = 3:</strong> good emails in the spam folder.</li><li><strong>FN = 20 − 12 = 8:</strong> spam that was not found.</li><li><strong>Precision</strong> = 12 / 15 = 0.8. <strong>Recall</strong> = 12 / 20 = 0.6.</li></ol>"
}
],
"solution": [
{
"c": "# the three numbers of the text\nspam, called_spam, both = 20, 15, 12\n# the right ones among the emails that the filter called spam\nprint(\"precision\", both / called_spam)\n# the right ones among the real spam emails\nprint(\"recall   \", both / spam)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>precision 0.8\nrecall    0.6</pre></div></div>"
}
],
"starter": "def precision_recall(real, guess, label):\n    pass\n\n\nreal = [\"G\", \"G\", \"G\", \"R\", \"S\"]\nguess = [\"G\", \"R\", \"G\", \"G\", \"S\"]\nprint(precision_recall(real, guess, \"G\"))\n",
"tests": "assert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\na, b = [\"G\", \"G\", \"G\", \"G\", \"R\", \"S\"], [\"G\", \"R\", \"G\", \"R\", \"G\", \"S\"]\nr = precision_recall(a, b, \"G\")\nassert r is not None, \"precision_recall returns nothing yet.\"\nassert abs(r[0] - 2 / 3) < 1e-9, f\"The model said G 3 times and was right 2 times, so the precision is 0.667. You returned {r[0]}. Is the precision first?\"\nassert abs(r[1] - .5) < 1e-9, f\"There are 4 real G and 2 were found, so the recall is 0.5. You returned {r[1]}.\"\nassert tuple(precision_recall(a, b, \"R\")) == (0, 0), \"R was never guessed correctly.\"\nassert tuple(precision_recall(a, b, \"H\")) == (0, 0), \"A label that never appears must give (0, 0), not an error.\"\nassert tuple(precision_recall(a, b, \"S\")) == (1, 1), \"S is perfect here.\"\n",
"practice": [
{
"h": "<p>Write <code>precision_recall(real, guess, label)</code>. <code>label</code> is the category that counts as \"yes\". Return <code>(precision, recall)</code>.</p><p>If the model never says yes, the precision is 0. If the label never appears in <code>real</code>, the recall is 0.</p>"
}
],
"hints": [
"Count three things with <code>zip(real, guess)</code>: TP, all the guesses equal to the label, all the real ones equal to the label.",
"<code>x / y if y else 0</code> protects the division."
],
"quiz": [
{
"q": "What does the recall say?",
"right": "how many of the real yes were found",
"wrong": [
"how often a \"yes\" is right",
"how many answers are right"
],
"see": 1,
"why": "The precision looks at the \"yes\" of the model. The recall looks at the real yes."
},
{
"q": "TP = 8, FP = 2, FN = 12. What is the precision?",
"right": "0.8",
"wrong": [
"0.4",
"0.6"
],
"see": 1,
"why": "8 / (8 + 2) = 0.8. The recall is 8 / 20 = 0.4."
},
{
"q": "You use a higher limit for \"yes\". What happens in general?",
"right": "more precision, less recall",
"wrong": [
"less precision, more recall",
"both go up"
],
"see": 3,
"why": "The model says yes only when it is very sure."
}
],
"summary": [
{
"h": "<p>They look at the \"yes\" answers in two ways: can I trust a yes, and did I find all the real yes?</p><h3>What to remember</h3><ul><li>Precision = TP / (TP + FP): when it says yes, how often is it right?</li><li>Recall = TP / (TP + FN): how many of the real yes did it find?</li><li>A higher limit usually gives more precision and less recall.</li></ul>"
}
]
},
"dslr::Evaluating a model::F1 score": {
"level": 2,
"overview": [
{
"h": "<p>The <strong>F1 score</strong> joins precision and recall into one number. It is high only when <strong>both</strong> are high.</p><p>It is useful to compare two models when accuracy lies.</p>"
}
],
"course": [
{
"h": "<h3>The formula</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>F1 = 2 × precision × recall / (precision + recall)</pre></div></div>"
},
{
"h": "<h3>Why not a normal average?</h3><p>Take a model that always says yes: the recall is 1, and the precision can be 0.01.</p><p><strong>Example: F1 is hard to trick</strong></p>"
},
{
"c": "precision, recall = 0.01, 1.0\nprint(\"average:\", (precision + recall) / 2)\nprint(\"F1:     \", round(2 * precision * recall / (precision + recall), 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>average: 0.505\nF1:      0.02</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The normal average is (0.01 + 1) / 2 = 0.505. It looks acceptable.</li><li>F1 is 2 × 0.01 × 1 / 1.01 = 0.02. One bad number is enough to make F1 bad.</li></ul><p>The average says 0.5, \"not too bad\". F1 says 0.02, which is the truth. This kind of average is called the <strong>harmonic mean</strong>, and it stays near the smaller number.</p><h3>For many categories</h3><p>Compute F1 for each house, then take the average. This is the <strong>macro F1</strong>. Each house has the same importance, even a small one.</p><h3>Which number should I look at?</h3><div class=\"scroll\"><table><tr><th>Situation</th><th>Look at</th></tr><tr><td>Categories with similar sizes</td><td>accuracy</td></tr><tr><td>One rare category</td><td>precision, recall and F1</td></tr><tr><td>Missing a case is terrible</td><td>recall</td></tr><tr><td>A false alarm is terrible</td><td>precision</td></tr></table></div>"
}
],
"begin": "def f1(p, r):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(\"A\", round(f1(0.9, 0.5), 3))\nprint(\"B\", round(f1(0.7, 0.7), 3))\n",
"solved": [
{
"h": "<p>Model A: precision 0.9 and recall 0.5. Model B: precision 0.7 and recall 0.7. Which one has the better F1?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>A:</strong> 2 × 0.9 × 0.5 / 1.4 = 0.643.</li><li><strong>B:</strong> 2 × 0.7 × 0.7 / 1.4 = 0.7.</li><li><strong>B wins,</strong> although both have the same normal average, 0.7. F1 likes balance.</li></ol>"
}
],
"solution": [
{
"c": "# p is the precision, r is the recall\ndef f1(p, r):\n    # the formula of F1: a low value pulls it down\n    return 2 * p * r / (p + r)\n\n# model A\nprint(\"A\", round(f1(0.9, 0.5), 3))\n# model B\nprint(\"B\", round(f1(0.7, 0.7), 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>A 0.643\nB 0.7</pre></div></div>"
}
],
"starter": "def f1(real, guess, label):\n    pass\n\n\ndef macro_f1(real, guess):\n    pass\n\n\nreal = [\"G\", \"G\", \"G\", \"R\", \"S\"]\nguess = [\"G\", \"R\", \"G\", \"G\", \"S\"]\nprint(f1(real, guess, \"G\"), macro_f1(real, guess))\n",
"tests": "assert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\na, b = [\"G\", \"G\", \"G\", \"G\", \"R\", \"S\"], [\"G\", \"R\", \"G\", \"R\", \"G\", \"S\"]\nr = f1(a, b, \"G\")\nassert r is not None, \"f1 returns nothing yet.\"\nassert abs(r - 4 / 7) < 1e-9, f\"With a precision of 2/3 and a recall of 1/2, F1 is about 0.571. You returned {r}.\"\nassert f1(a, b, \"R\") == 0, \"R was never found, so F1 is 0. Be careful with the division by 0.\"\nm = macro_f1(a, b)\nassert m is not None and abs(m - (4 / 7 + 0 + 1) / 3) < 1e-9, f\"Take the average for G, R and S: about 0.524. You returned {m}.\"\nassert macro_f1([\"x\", \"y\"], [\"x\", \"y\"]) == 1, \"A perfect model has 1.\"\n",
"practice": [
{
"h": "<p>Write two functions:</p><ul><li><code>f1(real, guess, label)</code>: the F1 for one label. If it cannot be computed, return 0.</li><li><code>macro_f1(real, guess)</code>: the average of the F1 of all the labels that appear in <code>real</code></li></ul>"
}
],
"hints": [
"There is a shorter formula: <code>2 × TP / (number of guesses + number of real)</code>. It gives the same result.",
"<code>set(real)</code> gives each label once."
],
"quiz": [
{
"q": "The precision is 0.01 and the recall is 1. What is F1?",
"right": "about 0.02",
"wrong": [
"about 0.5",
"1"
],
"see": 1,
"why": "F1 stays near the smaller number."
},
{
"q": "How do you compute the macro F1?",
"right": "F1 for each house, then the average",
"wrong": [
"F1 of the biggest house",
"the sum of all the F1"
],
"see": 2,
"why": "Each house has the same importance, even a small one."
},
{
"q": "Missing a case is terrible. Which number do you look at first?",
"right": "recall",
"wrong": [
"precision",
"accuracy"
],
"see": 3,
"why": "If a false alarm is terrible, look at the precision."
}
],
"summary": [
{
"h": "<p>F1 puts precision and recall together in one number. It is high only when the two are high.</p><h3>What to remember</h3><ul><li>F1 = 2 × precision × recall / (precision + recall).</li><li>It stays near the smaller of the two.</li><li>Macro F1: calculate F1 for each category, then take the average. Each category counts the same.</li></ul>"
}
]
},
"dslr::Evaluating a model::Overfitting and underfitting": {
"level": 3,
"overview": [
{
"h": "<ul><li><strong>Overfitting:</strong> the model learns the training data by heart, with its noise. Excellent on the train part, bad on new data.</li><li><strong>Underfitting:</strong> the model is too simple. Bad everywhere.</li></ul><p>You want the middle: a model that understands the rule and forgets the noise.</p>"
}
],
"course": [
{
"h": "<h3>Why is this so important?</h3><p>Think of two students before an exam. The first one learns the answers of the old exams by heart. This student gets 20/20 on the old exams, and 6/20 on the new one. The second one understands the method. This one gets 16/20 on both.</p><p>You want the second student. A model is useful only for data that it has <strong>never seen</strong>: you already know the answers of the training data. So a perfect score on the training data is not good news. It is a reason to check.</p><h3>See the three cases</h3><p><strong>Example: too simple, good, too complex</strong></p>"
},
{
"c": "import numpy as np\nimport matplotlib.pyplot as plt\n\nrng = np.random.default_rng(3)\nx = np.sort(rng.uniform(-1, 1, 14))\ny = np.sin(3 * x) + rng.normal(0, 0.2, 14)\nline = np.linspace(x.min(), x.max(), 200)\n\nfig, axes = plt.subplots(1, 3, figsize=(12, 3.5))\nfor ax, degree in zip(axes, (1, 3, 12)):\n    ax.scatter(x, y, s=15)\n    ax.plot(line, np.polyval(np.polyfit(x, y, degree), line), color=\"red\")\n    ax.set_ylim(-2, 2)\n    ax.set_title(f\"degree {degree}\")\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/overfitting-and-underfitting-1.png\" width=\"1092\" height=\"367\" alt=\"too simple, good, too complex\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>degree</code> is the number of curves that the line may take.</li><li><code>polyfit</code> finds the curve, and <code>polyval</code> calculates its height at each place.</li><li><code>set_ylim(-2, 2)</code> uses the same height for the three charts, so you can compare them.</li></ul><p>Degree 1 is too simple. Degree 3 follows the shape. Degree 12 passes through almost all the points, and does crazy things between them.</p><h3>How to know which one you have</h3><p>Compare the error on the train part and on the validation part.</p><div class=\"scroll\"><table><tr><th>Train</th><th>Validation</th><th>Diagnosis</th></tr><tr><td>bad</td><td>bad</td><td>underfitting</td></tr><tr><td>good</td><td>bad</td><td>overfitting</td></tr><tr><td>good</td><td>good</td><td>keep it</td></tr></table></div><h3>What to do</h3><ul><li><strong>Underfitting:</strong> add better features, use a stronger model, or train longer.</li><li><strong>Overfitting:</strong> get more data, remove features, stop earlier, or use regularization, which is the next lesson.</li></ul><h3>Read the numbers</h3><div class=\"scroll\"><table><tr><th>Train</th><th>Validation</th><th>What it means</th><th>What to do first</th></tr><tr><td>60%</td><td>58%</td><td>underfitting: it did not even learn the training data</td><td>a stronger model, better features</td></tr><tr><td>99%</td><td>70%</td><td>overfitting: a big space between the two</td><td>more data, or a simpler model</td></tr><tr><td>88%</td><td>86%</td><td>good: the two are high and near each other</td><td>keep it</td></tr></table></div><h3>When do you check it?</h3><p>After <strong>every</strong> training, in every project. The first thing to look at is the space between the two scores.</p><p>It comes most often when you have few examples and a big model. This is why networks for images need so many photos, and why the next steps give you so many tools against it: early stopping, dropout, data augmentation.</p>"
}
],
"begin": "models = {\"A\": (0.62, 0.61), \"B\": (0.99, 0.72), \"C\": (0.93, 0.92)}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Three models have these accuracies (train, validation). A: 0.62, 0.61. B: 0.99, 0.72. C: 0.93, 0.92. Give a diagnosis for each one.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>First look at the train result.</strong> Is it bad? Then it is underfitting: A.</li><li><strong>Then look at the gap.</strong> B loses 27 points on new data: overfitting.</li><li><strong>C</strong> is good in both, with a gap of 1 point. Keep it.</li><li><strong>Note:</strong> B has the best train result, and it is not the best model.</li></ol>"
}
],
"solution": [
{
"c": "# training accuracy, validation accuracy\nmodels = {\"A\": (0.62, 0.61), \"B\": (0.99, 0.72), \"C\": (0.93, 0.92)}\n# take each model\nfor name, (train, val) in models.items():\n    # a big gap means overfitting\n    print(name, \"gap\", round(train - val, 2))\n# the validation accuracy decides, not the training\nprint(\"best on new data:\", max(models, key=lambda m: models[m][1]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>A gap 0.01\nB gap 0.27\nC gap 0.01\nbest on new data: C</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef best_degree(x, y, x_val, y_val, degrees):\n    pass\n\n\nrng = np.random.default_rng(3)\nx, x_val = rng.uniform(-1, 1, 14), rng.uniform(-1, 1, 40)\ny = np.sin(3 * x) + rng.normal(0, 0.2, 14)\ny_val = np.sin(3 * x_val) + rng.normal(0, 0.2, 40)\nprint(best_degree(x, y, x_val, y_val, range(1, 13)))\n",
"tests": "import numpy as np\ndef mk(seed, f):\n    r = np.random.default_rng(seed); a, b = r.uniform(-1, 1, 15), r.uniform(-1, 1, 60)\n    return a, f(a) + r.normal(0, .15, 15), b, f(b) + r.normal(0, .15, 60)\nfor seed, f in ((1, lambda v: 2 * v), (2, lambda v: 3 * v ** 2), (3, lambda v: np.sin(3 * v))):\n    a, b, c, d = mk(seed, f)\n    e = {k: ((np.polyval(np.polyfit(a, b, k), c) - d) ** 2).mean() for k in range(1, 12)}\n    t = {k: ((np.polyval(np.polyfit(a, b, k), a) - b) ** 2).mean() for k in range(1, 12)}\n    r = best_degree(a, b, c, d, range(1, 12))\n    assert r is not None, \"best_degree returns nothing yet.\"\n    assert r != min(t, key=t.get), \"You chose with the training error. The most complex model always wins there. Use the validation data.\"\n    assert r == min(e, key=e.get), f\"You returned {r}, but another degree has a smaller validation error.\"\n",
"practice": [
{
"h": "<p>Find the best degree for a curve. <code>best_degree(x, y, x_val, y_val, degrees)</code>:</p><ul><li>for each degree, train on <code>x, y</code> with <code>np.polyfit</code></li><li>compute the mean squared error on the <strong>validation</strong> data</li><li>return the degree with the smallest one</li></ul>"
}
],
"hints": [
"<code>c = np.polyfit(x, y, degree)</code> trains, and <code>np.polyval(c, x_val)</code> predicts.",
"Remember the smallest error and its degree in the loop."
],
"quiz": [
{
"q": "The error is small on the train part and big on the validation part. What is it?",
"right": "overfitting",
"wrong": [
"underfitting",
"a good model"
],
"see": 2,
"why": "The model learned the noise by heart."
},
{
"q": "The error is big on both parts. What is it?",
"right": "underfitting",
"wrong": [
"overfitting",
"a leak"
],
"see": 2,
"why": "The model is too simple, or it did not train enough."
},
{
"q": "What helps against overfitting?",
"right": "more data, or fewer features",
"wrong": [
"a stronger model",
"a longer training"
],
"see": 3,
"why": "The two others help against underfitting."
}
],
"summary": [
{
"h": "<p>Overfitting: the model learns the examples by heart. Underfitting: the model is too simple. You want the middle.</p><h3>What to remember</h3><ul><li>Good on train and bad on validation: overfitting. Try more data, fewer features or regularization.</li><li>Bad on the two: underfitting. Try better features, a stronger model or more training.</li><li>To know which one it is, always compare the two errors.</li></ul>"
}
]
},
"dslr::Evaluating a model::Regularization (L1, L2)": {
"level": 2,
"overview": [
{
"h": "<p><strong>Regularization</strong> adds a price for big thetas. The model must now do two things: make few errors <strong>and</strong> keep its numbers small.</p><p>Small thetas give a calmer model, so there is less overfitting.</p>"
}
],
"course": [
{
"h": "<h3>The new cost</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>L2:  cost = error + (lambda / 2m) × sum of theta²\nL1:  cost = error + (lambda / m)  × sum of |theta|</pre></div></div>"
},
{
"h": "<p><code>lambda</code> is a hyperparameter: it says how expensive big thetas are. With 0 there is no regularization. Too much, and the model learns nothing.</p><h3>The difference</h3><ul><li><strong>L2</strong> (Ridge) makes all the thetas smaller, but almost never exactly 0.</li><li><strong>L1</strong> (Lasso) pushes the useless ones to exactly 0. So it also selects the features.</li></ul><h3>The change in your code</h3><p>For L2, the gradient gets one more part:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>gradient = X.T @ error / m  +  lambda / m × theta</pre></div></div>"
},
{
"h": "<p>Do <strong>not</strong> do this for theta0. It only moves the model up and down, so it should stay free.</p><p><strong>Example: keep theta small</strong></p>"
},
{
"c": "import numpy as np\n\nx = np.array([-2.0, -1.0, 1.0, 2.0])\ny = np.array([0, 0, 1, 1])\nX = np.column_stack([np.ones(4), x])\n\nfor lam in (0, 0.1, 1, 10):\n    theta = np.zeros(2)\n    for _ in range(5000):\n        p = 1 / (1 + np.exp(-(X @ theta)))\n        g = X.T @ (p - y) / 4\n        g[1:] += lam / 4 * theta[1:]\n        theta -= 0.3 * g\n    print(\"lambda\", lam, \"theta1\", round(theta[1], 3))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>lambda 0 theta1 6.63\nlambda 0.1 theta1 2.277\nlambda 1 theta1 1.007\nlambda 10 theta1 0.241</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>lam</code> is the strength of the penalty. <code>g[1:]</code> changes only theta1, and not theta0.</li><li>With 0, theta1 goes up to 6.63. With 10, it stays at 0.241.</li><li>A bigger lambda gives smaller thetas, so a calmer model.</li></ul><p>Without regularization, theta1 never stops growing here: the data is perfectly separated, so the model always wants to be more sure.</p><h3>How to choose lambda</h3><p>Try 0, 0.01, 0.1, 1, 10. Take the best on the <strong>validation</strong> part. Always standardize first, or the price is not fair between the columns.</p>"
}
],
"begin": "import numpy as np\n\ntheta = np.array([5.0, 3.0, -4.0])\nm, lam = 10, 2\n\n# write your code here\n",
"solved": [
{
"h": "<p>theta = [5, 3, −4], m = 10 and lambda = 2. Compute what L2 adds to the cost and to the gradient.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Skip theta0,</strong> the 5.</li><li><strong>Sum of the squares:</strong> 9 + 16 = 25.</li><li><strong>Cost:</strong> 2 / 20 × 25 = 2.5.</li><li><strong>Gradient:</strong> 2 / 10 × theta = [0, 0.6, −0.8]. The first one is 0, because theta0 is free.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# the thetas, the first one is the start value\ntheta = np.array([5.0, 3.0, -4.0])\n# number of examples, and lambda\nm, lam = 10, 2\n# theta[1:] jumps over the start value\nprint(\"cost +\", lam / (2 * m) * (theta[1:] ** 2).sum())\n# the formula for the gradient\nextra = lam / m * theta\n# the start value gets nothing\nextra[0] = 0\n# print what we add\nprint(\"gradient +\", extra)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>cost + 2.5\ngradient + [ 0.   0.6 -0.8]</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef gradient(X, y, theta, lam):\n    pass\n\n\nX = np.array([[1, 2.0], [1, -1.0]])\ny = np.array([1, 0])\nprint(gradient(X, y, np.array([0.5, 1.0]), 1))\n",
"tests": "import numpy as np\nr = np.random.default_rng(0); A = np.column_stack([np.ones(6), r.normal(size=(6, 2))]); b = np.array([0, 1, 1, 0, 1, 0]); t = np.array([.5, -1, 2.0])\ndef cost(q, lam):\n    p = 1 / (1 + np.exp(-(A @ q)))\n    return -np.mean(b * np.log(p) + (1 - b) * np.log(1 - p)) + lam / 12 * (q[1:] ** 2).sum()\ng = gradient(A, b, t, 0)\nassert g is not None, \"gradient returns nothing yet.\"\nnum = lambda lam: np.array([(cost(t + h, lam) - cost(t - h, lam)) / 2e-6 for h in np.eye(3) * 1e-6])\nassert np.allclose(g, num(0), atol=1e-5), \"With lam = 0, it must be the normal gradient of logistic regression.\"\ng = gradient(A, b, t, 3)\nassert abs(g[0] - num(3)[0]) < 1e-5, \"theta0 must not be regularized.\"\nassert np.allclose(g, num(3), atol=1e-5), f\"With lam = 3 it should be {num(3).round(3)}, but it is {np.round(g, 3)}. Add lam / m × theta.\"\nassert t.tolist() == [.5, -1, 2], \"You changed theta. Work on a copy.\"\n",
"practice": [
{
"h": "<p>Write <code>gradient(X, y, theta, lam)</code> for logistic regression with L2. <code>X</code> has the column of ones, and theta0 is not regularized.</p><p>Do not change the <code>theta</code> that you receive.</p>"
}
],
"hints": [
"First the normal gradient, in a variable <code>g</code>.",
"Then <code>g[1:] += lam / len(y) * theta[1:]</code>."
],
"quiz": [
{
"q": "What does regularization add to the cost?",
"right": "a price for big thetas",
"wrong": [
"a price for each student",
"more features"
],
"see": 0,
"why": "Small thetas give a calmer model."
},
{
"q": "Which one can put useless thetas to exactly 0?",
"right": "L1",
"wrong": [
"L2",
"both, always"
],
"see": 1,
"why": "So L1 also selects the features."
},
{
"q": "Where do you choose lambda?",
"right": "on the validation part",
"wrong": [
"on the test part",
"on the train part"
],
"see": 3,
"why": "Try 0, 0.01, 0.1, 1 and 10, and take the best."
}
],
"summary": [
{
"h": "<p>Regularization makes big thetas expensive. So the model stays calm, and overfits less.</p><h3>What to remember</h3><ul><li>New cost = error + lambda × size of the thetas.</li><li><strong>L2</strong> makes all the thetas smaller. <strong>L1</strong> can put useless ones to exactly 0.</li><li>Choose lambda on the validation part. Too big a lambda gives underfitting.</li></ul>"
}
]
},
"dslr::Evaluating a model::Cross-validation": {
"level": 2,
"overview": [
{
"h": "<p>With only one split, you can be lucky or unlucky. <strong>Cross-validation</strong> makes several splits and takes the average.</p><p>In <strong>k-fold</strong> cross-validation, you cut the data into k parts. Each part is the test once, while the others are the training.</p>"
}
],
"course": [
{
"h": "<h3>The k turns</h3><p><strong>Example: five turns</strong></p>"
},
{
"c": "import numpy as np\n\norder = np.random.default_rng(0).permutation(10)\nfolds = np.array_split(order, 5)\nfor i in range(5):\n    test = folds[i]\n    train = np.concatenate([folds[j] for j in range(5) if j != i])\n    print(\"turn\", i, \"test\", test, \"train\", train)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>turn 0 test [4 6] train [2 7 3 5 9 0 8 1]\nturn 1 test [2 7] train [4 6 3 5 9 0 8 1]\nturn 2 test [3 5] train [4 6 2 7 9 0 8 1]\nturn 3 test [9 0] train [4 6 2 7 3 5 8 1]\nturn 4 test [8 1] train [4 6 2 7 3 5 9 0]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>array_split(order, 5)</code> cuts the 10 students in 5 groups of 2.</li><li>In turn 0, students 4 and 6 are the test, and the 8 others are the training.</li><li><code>np.concatenate</code> joins the 4 other groups in one array.</li></ul><p>Every student is in the test exactly once. So every student is used, and none is ever judged by a model that has seen them.</p><h3>Read the result</h3><p>Give the mean <strong>and</strong> the std of the k results. <code>0.98 ± 0.01</code> is a solid model. <code>0.90 ± 0.12</code> depends on luck.</p><h3>Rules</h3><ul><li>Usually k = 5 or 10.</li><li>Prepare the data <strong>inside</strong> each turn (mean, std, values for the holes), with the train part only. Otherwise it is a leak.</li><li>You train k models, so it takes k times longer. After that, train the final model on all the data.</li></ul>"
}
],
"begin": "n, k, lambdas = 150, 5, 4\n\n# write your code here\n",
"solved": [
{
"h": "<p>You have 150 students and k = 5. How big are the parts? How many models do you train to compare 4 values of lambda?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>One part:</strong> 150 / 5 = 30 for the test, so 120 for the training.</li><li><strong>For one lambda:</strong> 5 models.</li><li><strong>For 4 values:</strong> 20 models. Then 1 more for the final one, with the best lambda and all the data.</li></ol>"
}
],
"solution": [
{
"c": "# students, parts, values to test\nn, k, lambdas = 150, 5, 4\n# one part is the test, the others are the training\nprint(\"test\", n // k, \"train\", n - n // k)\n# k models for each value, then one final model\nprint(\"models\", k * lambdas, \"+ 1 final\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>test 30 train 120\nmodels 20 + 1 final</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef cross_validate(X, y, k, train_and_score, seed=0):\n    pass\n\n\ndef lazy(X_train, y_train, X_test, y_test):\n    \"\"\"Always answers the most common label of the training part.\"\"\"\n    labels, counts = np.unique(y_train, return_counts=True)\n    return (y_test == labels[counts.argmax()]).mean()\n\n\nX = np.arange(20).reshape(10, 2)\ny = np.array([0, 0, 0, 0, 0, 0, 0, 1, 1, 1])\nprint(cross_validate(X, y, 5, lazy))\n",
"tests": "import numpy as np\nA, b, seen, sizes = np.arange(23) * 10, np.arange(23), [], []\ndef spy(X1, y1, X2, y2):\n    assert np.array_equal(X1, y1 * 10) and np.array_equal(X2, y2 * 10), \"A student and their label were separated.\"\n    assert not set(y1) & set(y2), \"A student is in the train and in the test in the same turn.\"\n    assert len(y1) + len(y2) == 23, \"In each turn, all the other parts must be in the training.\"\n    seen.extend(y2.tolist()); sizes.append(len(y2)); return len(sizes)\nr = cross_validate(A, b, 4, spy, 0)\nassert r is not None, \"cross_validate returns nothing yet.\"\nassert len(sizes) == 4, f\"With k = 4 there are 4 turns, but there were {len(sizes)}.\"\nassert sorted(seen) == list(range(23)), \"Every student must be in the test exactly once.\"\nassert seen != list(range(23)), \"Shuffle the students first.\"\nassert np.allclose(r, [2.5, np.std([1, 2, 3, 4])]), f\"Return the mean and the std of the scores. You returned {r}.\"\n",
"practice": [
{
"h": "<p>Write <code>cross_validate(X, y, k, train_and_score, seed)</code>.</p><ul><li>shuffle the positions with the seed, then cut them with <code>np.array_split</code></li><li>at each turn, call <code>train_and_score(X_train, y_train, X_test, y_test)</code>, which returns a score</li><li>return <code>(mean, std)</code> of the k scores</li></ul>"
}
],
"hints": [
"The loop of the course is almost the full answer.",
"Collect the scores in a list, then <code>np.mean(scores), np.std(scores)</code>."
],
"quiz": [
{
"q": "With 5 folds, how many times is one student in the test?",
"right": "1",
"wrong": [
"5",
"4"
],
"see": 0,
"why": "Each fold is the test once, and in the training the other times."
},
{
"q": "Which model is more solid?",
"right": "0.90 ± 0.01",
"wrong": [
"0.90 ± 0.12",
"they are the same"
],
"see": 1,
"why": "A big std means that the result depends on luck."
},
{
"q": "Where do you compute the mean and the std for the scaling?",
"right": "inside each turn, on its train part",
"wrong": [
"one time, on all the data",
"on the test fold"
],
"see": 2,
"why": "Otherwise it is a leak."
}
],
"summary": [
{
"h": "<p>One split can be lucky. Make several splits, test on each one, and take the average.</p><h3>What to remember</h3><ul><li>k-fold: cut the data into k parts. Each part is the test one time.</li><li>Look at the average <strong>and</strong> the std. A big std means that the result depends on luck.</li><li>Calculate the scaling again in each turn, on its train part only.</li></ul>"
}
]
},
"dslr::Evaluating a model::scikit-learn basics": {
"level": 2,
"overview": [
{
"h": "<p><strong>scikit-learn</strong> is the standard library for classic machine learning. Everything you wrote by hand is already there: scaling, splitting, logistic regression, scores.</p><p>In <code>dslr</code> you must write the algorithm yourself. But you can use scikit-learn <strong>to check</strong> your result, and you will use it in every real job.</p>"
}
],
"course": [
{
"h": "<h3>Always the same three words</h3><div class=\"scroll\"><table><tr><th>Method</th><th>What it does</th></tr><tr><td><code>fit(X, y)</code></td><td>learns from the data</td></tr><tr><td><code>predict(X)</code></td><td>gives answers</td></tr><tr><td><code>transform(X)</code></td><td>changes the data, for example a scaler</td></tr></table></div><p>The first run on this page takes longer, because the library is big.</p><p><strong>Example 1: a classifier in a few lines</strong></p>"
},
{
"c": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\ndf = pd.read_csv(\"students.csv\").dropna()\nX = df[[\"Potions\", \"Runes\", \"Flying\"]]\ny = df[\"House\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n\nmodel = LogisticRegression(max_iter=1000)\nmodel.fit(X_train, y_train)\nprint(\"accuracy:\", model.score(X_test, y_test))\nprint(model.predict(X_test[:3]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>accuracy: 0.9787234042553191\n[&#x27;Ravenclaw&#x27; &#x27;Hufflepuff&#x27; &#x27;Gryffindor&#x27;]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>train_test_split</code> keeps 25% for the test. <code>stratify=y</code> keeps the same mix of houses in the two parts.</li><li><code>fit</code> trains the model, and <code>score</code> gives the accuracy: about 98%.</li><li><code>predict(X_test[:3])</code> gives the house of the first 3 students of the test.</li></ul><p>It accepts the names of the houses directly, and it handles the four categories alone.</p><h3>The pipeline: no more leaks</h3><p>A <strong>pipeline</strong> connects the steps. When you call <code>fit</code>, each step learns on the train part only. When you call <code>predict</code>, it uses what it has learned.</p><p><strong>Example 2: all the steps in one object</strong></p>"
},
{
"c": "import pandas as pd\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import confusion_matrix\nfrom sklearn.model_selection import cross_val_score, cross_val_predict\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\ndf = pd.read_csv(\"students.csv\")\nX, y = df[[\"Potions\", \"Runes\", \"Flying\"]], df[\"House\"]\nmodel = make_pipeline(SimpleImputer(strategy=\"median\"), StandardScaler(), LogisticRegression())\nscores = cross_val_score(model, X, y, cv=5)\nprint(scores.round(3), \"mean\", scores.mean().round(3))\nprint(confusion_matrix(y, cross_val_predict(model, X, y, cv=5)))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[1.    1.    0.925 1.    0.975] mean 0.98\n[[49  0  1  0]\n [ 1 42  0  0]\n [ 0  0 54  1]\n [ 0  0  1 51]]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>SimpleImputer</code> fills the holes with the median, <code>StandardScaler</code> scales, and then the model is trained.</li><li><code>cv=5</code> means 5 turns, so we get 5 scores. Their mean is 0.98.</li><li>In the matrix, the numbers from the top left to the bottom right are the right answers. Only 4 students are wrong.</li></ul><h3>Use it to check your own code</h3><p>If your logistic regression has 60% and scikit-learn has 98% with the same features, you have a bug. If both have 60%, the problem is in your features.</p>"
}
],
"begin": "import pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\ndf = pd.read_csv(\"students.csv\").dropna()\n\ndef score(columns):\n    pass          # write your code here, in place of pass\n\n\n# try it\nfor columns in ([\"History\"], [\"Potions\"], [\"Potions\", \"Runes\"], [\"Potions\", \"Runes\", \"Flying\"]):\n    print(columns, score(columns))\n",
"solved": [
{
"h": "<p>Compare useful features with useless ones, using scikit-learn.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>One function</strong> that takes a list of columns and returns the score, so I can call it many times.</li><li><strong>Cross-validation,</strong> because one split can be lucky.</li><li><strong>I expect</strong> a very bad score for History alone, near the 25 to 30% of the lazy model.</li></ol>"
}
],
"solution": [
{
"c": "# Pandas, for the tables\nimport pandas as pd\n# the tools that we need\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\n# read the file, and remove the rows with a hole\ndf = pd.read_csv(\"students.csv\").dropna()\n\n# give a score to a list of columns\ndef score(columns):\n    # standardize, then classify\n    model = make_pipeline(StandardScaler(), LogisticRegression())\n    # 5 trainings on 5 different parts, then the mean accuracy\n    return cross_val_score(model, df[columns], df[\"House\"], cv=5).mean().round(3)\n\n# four groups of columns to compare\nfor columns in ([\"History\"], [\"Potions\"], [\"Potions\", \"Runes\"], [\"Potions\", \"Runes\", \"Flying\"]):\n    # print the score of each group\n    print(columns, score(columns))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[&#x27;History&#x27;] 0.301\n[&#x27;Potions&#x27;] 0.613\n[&#x27;Potions&#x27;, &#x27;Runes&#x27;] 0.989\n[&#x27;Potions&#x27;, &#x27;Runes&#x27;, &#x27;Flying&#x27;] 0.984</pre></div></div>"
}
],
"starter": "import pandas as pd\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\ndef build_model():\n    pass\n\n\ndf = pd.read_csv(\"students.csv\")\nresult = None\nprint(result)\n",
"tests": "import numpy as np, pandas as pd\nfrom sklearn.model_selection import train_test_split as _s\nm = build_model()\nassert m is not None, \"build_model returns nothing yet.\"\nkinds = [type(s[1]).__name__ for s in getattr(m, \"steps\", [])]\nassert kinds == [\"SimpleImputer\", \"StandardScaler\", \"LogisticRegression\"], f\"The steps should be SimpleImputer, StandardScaler, LogisticRegression. You have {kinds}.\"\nassert m.steps[0][1].strategy == \"median\", 'Fill the holes with the median: strategy=\"median\".'\nassert not hasattr(m.steps[-1][1], \"coef_\"), \"build_model must return a model that is not trained yet.\"\nt = pd.read_csv(\"students.csv\"); a, b, c, d = _s(t[[\"Potions\", \"Runes\", \"Flying\"]], t[\"House\"], test_size=.25, random_state=1, stratify=t[\"House\"])\nwant = m.fit(a, c).score(b, d)\nassert result is not None, \"Compute result.\"\nassert abs(result - want) < .021, f\"result should be about {want:.3f}, but it is {result}. Is it the test part? Did you keep the rows with holes?\"\n",
"practice": [
{
"h": "<p>Write <code>build_model()</code>. It returns a pipeline that is <strong>not trained yet</strong>: fill the holes with the median, standardize, then a logistic regression.</p><p>Then compute <code>result</code>: the accuracy on the test part. Use <code>Potions</code>, <code>Runes</code> and <code>Flying</code>, and keep the students with holes. Split with <code>test_size=0.25</code>, <code>random_state=1</code> and <code>stratify=y</code>.</p>"
}
],
"hints": [
"<code>make_pipeline(step1, step2, step3)</code> with three new objects.",
"<code>fit</code> on the train part, then <code>score</code> on the test part."
],
"quiz": [
{
"q": "What does <code>fit</code> do?",
"right": "it learns from the data",
"wrong": [
"it gives answers",
"it draws the result"
],
"see": 0,
"why": "<code>predict</code> gives the answers."
},
{
"q": "What is the big advantage of a pipeline?",
"right": "each step learns on the train part only",
"wrong": [
"it finds the best features alone",
"it removes the need for a test"
],
"see": 1,
"why": "So it protects you from leaks."
},
{
"q": "Your code has 60%, and scikit-learn has 98% with the same features. What do you conclude?",
"right": "there is a bug in your code",
"wrong": [
"your features are bad",
"scikit-learn cheats"
],
"see": 2,
"why": "If both have 60%, the problem is in the features."
}
],
"summary": [
{
"h": "<p>scikit-learn has all the classic tools, and they all work in the same way: <code>fit</code> learns, <code>predict</code> answers.</p><h3>What to remember</h3><ul><li><code>transform</code> changes the data, for example with <code>StandardScaler</code>.</li><li>A pipeline joins the steps, and protects you from leaks.</li><li>In <code>dslr</code>, use it only to compare. If it is much better with the same features, your code has a bug.</li></ul>"
}
]
},
"dslr::build::Rebuild the describe function by hand": {
"level": 2,
"overview": [
{
"h": "<p>First task: write a program that shows statistics for every numeric column of a CSV file, like <code>describe()</code> in Pandas. You compute everything yourself.</p><p>These pages guide you and check the pieces. They use the invented class, not the real dataset, so the exploration and the final program are still your work.</p>"
}
],
"course": [
{
"h": "<h3>What the table contains</h3><p>One column per numeric feature, and one row for each of these: count, mean, std, min, 25%, 50%, 75% and max. Check in your subject the exact list, and which functions are forbidden.</p><p><strong>Example: the result to compare with</strong></p>"
},
{
"c": "import pandas as pd\n\nprint(pd.read_csv(\"students.csv\")[[\"Potions\", \"Runes\"]].describe())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>          Potions       Runes\ncount  196.000000  199.000000\nmean    58.943878    8.591256\nstd     16.309299    3.834846\nmin     24.300000    1.330000\n25%     43.650000    4.930000\n50%     62.650000    9.580000\n75%     72.425000   12.080000\nmax     92.900000   15.860000</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each column is one course, and each row is one number that you must calculate.</li><li>The count is 196 for Potions, because 4 grades are missing.</li></ul><p>Use this output to check your own program. It is not the answer.</p><h3>Which columns are numeric?</h3><p>A column is numeric if every value that exists can become a number. The names, houses and hands must not appear. Think about the index: it is a number, but do statistics on it make sense?</p><h3>n or n − 1?</h3><p>Pandas divides the variance by <strong>n − 1</strong>. In step 1 you divided by n. If your std is a little different from Pandas, this is the reason. Know which one you use and why.</p><h3>Build it in pieces</h3><ol><li>Read the file, and keep the values as texts.</li><li>Find the numeric columns.</li><li>One function per statistic. You have already written them in the lessons.</li><li>Print a table with straight columns.</li></ol>"
}
],
"begin": "stats = {\"Potions\": [196, 58.94, 24.3], \"A very long course name\": [199, 8.59, 1.33]}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Print a table with straight columns, even when the numbers have different lengths.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>f-strings can fill with spaces:</strong> <code>{x:&gt;10}</code> puts x on the right of 10 places.</li><li><strong><code>{x:&gt;12.2f}</code></strong> does the same, with 2 digits after the point.</li><li><strong>A long name</strong> would break the table, so cut it: <code>name[:12]</code>.</li></ol>"
}
],
"solution": [
{
"c": "# count, mean and min of each course\nstats = {\"Potions\": [196, 58.94, 24.3], \"A very long course name\": [199, 8.59, 1.33]}\n\n# the names, cut at 12 letters, on the right of 14 places\nprint(\" \" * 6 + \"\".join(f\"{name[:12]:>14}\" for name in stats))\n# one line for each number\nfor i, label in enumerate([\"count\", \"mean\", \"min\"]):\n    # the label on the left, then the values with 2 numbers after the dot\n    print(f\"{label:6}\" + \"\".join(f\"{values[i]:>14.2f}\" for values in stats.values()))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>             Potions  A very long\ncount         196.00        199.00\nmean           58.94          8.59\nmin            24.30          1.33</pre></div></div>"
}
],
"starter": "def describe(rows):\n    pass\n\n\nrows = [\n    {\"name\": \"Ali\", \"potions\": \"10\", \"runes\": \"3.5\"},\n    {\"name\": \"Sara\", \"potions\": \"14\", \"runes\": \"\"},\n    {\"name\": \"Omar\", \"potions\": \"18\", \"runes\": \"4.5\"},\n]\nprint(describe(rows))\n",
"tests": "import re, csv\nassert not re.search(r\"\\b(sum|min|max)\\s*\\(|pandas|numpy|statistics\", code), \"Do not use sum, min, max, Pandas, NumPy or statistics.\"\nr = describe([{\"n\": \"Ali\", \"p\": \"10\", \"r\": \"3.5\", \"e\": \"\"}, {\"n\": \"12\", \"p\": \"14\", \"r\": \"\", \"e\": \"\"}, {\"n\": \"Omar\", \"p\": \"18\", \"r\": \"4.5\", \"e\": \"\"}])\nassert r is not None, \"describe returns nothing yet.\"\nassert \"n\" not in r, \"A column with a text like Ali is not numeric, even if another value is a number.\"\nassert \"e\" not in r, \"A column with no value must not appear.\"\nassert set(r) == {\"p\", \"r\"}, f\"The numeric columns are p and r. You have {set(r)}.\"\nassert r[\"r\"][\"count\"] == 2, \"Do not count the empty texts.\"\nimport pandas as pd\nwant = pd.read_csv(\"students.csv\")[[\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]].describe()\nwith open(\"students.csv\") as f: got = describe(list(csv.DictReader(f)))\nfor c in want.columns:\n    assert c in got, f\"The column {c} is missing. Do the empty values make you refuse it?\"\n    for k in want.index:\n        assert k in got[c], f'The key \"{k}\" is missing.'\n        assert abs(got[c][k] - want.loc[k, c]) < 1e-6, f\"{k} of {c} should be {want.loc[k, c]:.4f}, but it is {got[c][k]:.4f}.\"\nassert describe([{\"a\": \"5\"}])[\"a\"][\"std\"] == 0, \"With only one value, the std is 0. Do not divide by 0.\"\n",
"practice": [
{
"h": "<p>Write <code>describe(rows)</code>. <code>rows</code> is a list of dicts with texts, as <code>csv.DictReader</code> gives them. Return a dict from each <strong>numeric</strong> column to its statistics:</p><p><code>{&quot;count&quot;: ..., &quot;mean&quot;: ..., &quot;std&quot;: ..., &quot;min&quot;: ..., &quot;25%&quot;: ..., &quot;50%&quot;: ..., &quot;75%&quot;: ..., &quot;max&quot;: ...}</code></p><ul><li>ignore the empty texts</li><li>a column with one text that is not a number, or with no value at all, is not numeric</li><li>divide by n − 1 in the std, as Pandas does. With only one value, the std is 0.</li><li>do not use Pandas, NumPy, <code>statistics</code>, <code>sum</code>, <code>min</code> or <code>max</code>. You can use <code>sorted</code> and <code>len</code>.</li></ul>"
}
],
"hints": [
"One small function that returns the list of floats of a column, or <code>None</code> if the column is not numeric.",
"When the values are sorted, the min is the first one and the max is the last one.",
"Use your <code>percentile</code> from the statistics lessons."
],
"quiz": [
{
"q": "When is a column numeric?",
"right": "when every value that exists can become a number",
"wrong": [
"when the first value is a number",
"when it has no holes"
],
"see": 1,
"why": "Holes do not count, but one real text is enough to refuse it."
},
{
"q": "Your std is a little different from Pandas. Why?",
"right": "Pandas divides by n − 1",
"wrong": [
"Pandas does not sort the values",
"Pandas counts the holes"
],
"see": 2,
"why": "Know which one you use, and why."
},
{
"q": "What is a good way to build this program?",
"right": "one small function per statistic",
"wrong": [
"one big function for everything",
"call <code>describe()</code> and change its text"
],
"see": 3,
"why": "You can test each piece alone."
}
],
"summary": [
{
"h": "<p>Write one small function for each statistic, then use them on each numeric column.</p><h3>What to remember</h3><ul><li>A column is numeric when each value that exists can become a number.</li><li>Ignore the holes in all the calculations.</li><li>Pandas divides by n − 1 for the std. Know which one you use, and why.</li></ul>"
}
]
},
"dslr::build::Draw the histogram, scatter plot and pair plot": {
"level": 2,
"overview": [
{
"h": "<p>Three programs, and each one answers a question with an image. Read the exact questions in your subject. The point is not only to draw: you must <strong>see</strong> something and say it.</p>"
}
],
"course": [
{
"h": "<h3>One program, one question</h3><ul><li><strong>Histogram:</strong> which course has the same distribution for all four houses?</li><li><strong>Scatter plot:</strong> which two features are similar?</li><li><strong>Pair plot:</strong> which features will you use to train?</li></ul><h3>Prepare colors once</h3><p>Use the same color for a house in every chart. Then your eyes learn it.</p><p><strong>Example: always the same colors</strong></p>"
},
{
"c": "import pandas as pd\nimport matplotlib.pyplot as plt\n\nCOLORS = {\"Gryffindor\": \"tab:red\", \"Hufflepuff\": \"gold\", \"Ravenclaw\": \"tab:blue\", \"Slytherin\": \"tab:green\"}\ndf = pd.read_csv(\"students.csv\")\nfor house, color in COLORS.items():\n    plt.hist(df.loc[df[\"House\"] == house, \"Flying\"].dropna(), bins=15, alpha=0.5, color=color, label=house)\nplt.xlabel(\"Grade in Flying\")\nplt.ylabel(\"Number of students\")\nplt.legend()\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/draw-the-histogram-scatter-plot-and-pair-1.png\" width=\"618\" height=\"475\" alt=\"always the same colors\" loading=\"lazy\"></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>COLORS</code> gives one color to each house, and <code>.items()</code> gives the house and its color.</li><li><code>df.loc[condition, &quot;Flying&quot;]</code> takes the rows of one house and the column Flying.</li><li>You can use the same <code>COLORS</code> in all your charts.</li></ul><h3>Do not trust only your eyes</h3><p>With many courses, several histograms can look almost the same. Use your eyes first, then confirm with a number: the <code>spread</code> function of the histogram lesson, or the correlation for the scatter plot.</p><h3>At the evaluation</h3><p>Show the chart, and say one clear sentence: \"In this course, the four houses have the same shape at the same place, so it cannot help to separate them.\"</p>"
}
],
"begin": "import math\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv(\"students.csv\")\ncourses = [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]\n\n# write your code here\n",
"solved": [
{
"h": "<p>Draw all the histograms of a class in one image, when you do not know the number of courses before.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Choose 3 columns.</strong> The number of rows is the number of courses divided by 3, rounded up.</li><li><strong><code>axes.flat</code></strong> gives all the charts in one list, so one loop is enough.</li><li><strong>Empty charts can remain</strong> at the end. Hide them.</li></ol>"
}
],
"solution": [
{
"c": "# the maths functions of Python\nimport math\n# Pandas, for the tables\nimport pandas as pd\n# to draw charts\nimport matplotlib.pyplot as plt\n\n# read the file\ndf = pd.read_csv(\"students.csv\")\n# the courses to draw\ncourses = [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]\n# 3 charts in one row: how many rows do we need?\nrows = math.ceil(len(courses) / 3)\n# make the grid of charts\nfig, axes = plt.subplots(rows, 3, figsize=(10, 3 * rows))\n# take each chart\nfor ax in axes.flat:\n    # hide it first, because some stay empty\n    ax.set_visible(False)\n# give one course to each chart\nfor ax, course in zip(axes.flat, courses):\n    # show this chart\n    ax.set_visible(True)\n    # one group of students for each house\n    for house, g in df.groupby(\"House\"):\n        # a histogram, a little transparent\n        ax.hist(g[course].dropna(), bins=12, alpha=0.5)\n    # the title of the chart\n    ax.set_title(course)\n# leave enough space between the charts\nplt.tight_layout()\n# show the image\nplt.show()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><img src=\"assets/outputs/draw-the-histogram-scatter-plot-and-pair-solution.png\" width=\"1088\" height=\"649\" alt=\"Draw the histogram, scatter plot and pair plot\" loading=\"lazy\"></div></div>"
}
],
"starter": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\ndef draw_histogram(df, course):\n    pass\n\n\ndf = pd.read_csv(\"students.csv\")\ndraw_histogram(df, \"Potions\")\nplt.show()\n",
"tests": "import numpy as np, pandas as pd, matplotlib.pyplot as plt\nplt.close(\"all\")\nt = pd.read_csv(\"students.csv\")\ndraw_histogram(t, \"Runes\")\nassert plt.get_fignums(), \"There is no chart yet.\"\nax = plt.gca()\nassert len(ax.containers) == 4, f\"There should be 4 histograms, one per house, but there are {len(ax.containers)}.\"\nedges = [[round(b.get_x(), 6) for b in c] for c in ax.containers]\nassert all(e == edges[0] for e in edges), \"The houses have different bins. Compute the limits once, with all the grades, and give them to every hist.\"\ntotal = sum(b.get_height() for c in ax.containers for b in c)\nassert total == t[\"Runes\"].notna().sum(), f\"The bars contain {total:.0f} students, but there are {t['Runes'].notna().sum()} grades.\"\nassert all(b.get_alpha() and b.get_alpha() < 1 for c in ax.containers for b in list(c)[:1]), \"Make the bars transparent with alpha.\"\nassert ax.get_legend() and {x.get_text() for x in ax.get_legend().get_texts()} == set(t[\"House\"]), \"Add a legend with the names of the houses.\"\nassert ax.get_xlabel() and ax.get_ylabel(), \"Give a name to both axes.\"\n",
"practice": [
{
"h": "<p>Write <code>draw_histogram(df, course)</code>. One histogram per house on the same chart, with:</p><ul><li>the <strong>same bins</strong> for all the houses. Otherwise the bars have different sizes and you cannot compare them.</li><li>transparent bars</li><li>a legend with the names of the houses, and names on both axes</li></ul>"
}
],
"hints": [
"<code>edges = np.linspace(df[course].min(), df[course].max(), 21)</code> makes the limits of 20 bins.",
"<code>plt.hist(..., bins=edges)</code> uses them.",
"<code>df.groupby(&quot;House&quot;)</code> gives the name and the rows of each house."
],
"quiz": [
{
"q": "Which chart answers \"which two features are similar?\"",
"right": "the scatter plot",
"wrong": [
"the histogram",
"the confusion matrix"
],
"see": 0,
"why": "Similar features make a line."
},
{
"q": "Several histograms look almost the same. How do you decide?",
"right": "confirm with a number",
"wrong": [
"take the first one",
"use more colors"
],
"see": 2,
"why": "First your eyes, and then a measure."
},
{
"q": "What do you do with the chart at the evaluation?",
"right": "say one clear sentence about what it shows",
"wrong": [
"show only the code",
"read all the numbers"
],
"see": 3,
"why": "The point is to see something, and to explain it."
}
],
"summary": [
{
"h": "<p>Each chart answers one question of the subject. You must see the answer, and say it in one sentence.</p><h3>What to remember</h3><ul><li>Histogram: which course is the same for all the houses?</li><li>Scatter plot: which two features are similar?</li><li>Pair plot: which features do I give to the model?</li><li>When your eyes are not sure, use a number.</li></ul>"
}
]
},
"dslr::build::Choose your features and explain why": {
"level": 2,
"overview": [
{
"h": "<p>Now use your charts to decide which columns go into the model. There is no single right answer, but you must be able to defend yours.</p>"
}
],
"course": [
{
"h": "<h3>A simple method</h3><ol><li>Remove what is not a course: index, names, birthday.</li><li>Remove the courses where all the houses are the same.</li><li>In each pair of similar courses, keep one.</li><li>Look at what is left in the pair plot. Which courses separate which houses?</li><li>Train with these. Then remove one at a time: if the validation result does not change, you do not need it.</li></ol><h3>Write your reasons</h3><p>Make a small table in your <code>notes/</code> folder. It is excellent for the evaluation:</p><div class=\"scroll\"><table><tr><th>Course</th><th>Keep?</th><th>Why</th></tr><tr><td>...</td><td>no</td><td>same histogram for the four houses</td></tr><tr><td>...</td><td>no</td><td>correlation of −1 with ...</td></tr><tr><td>...</td><td>yes</td><td>separates ... from the others</td></tr></table></div><h3>Do not look for the perfect list</h3><p>Several lists can reach 98%. A small list that you understand is better than a big one that you cannot explain.</p>"
}
],
"begin": "import numpy as np\nimport pandas as pd\n\ndf = pd.read_csv(\"students.csv\").dropna()\neverything = [\"Potions\", \"Runes\", \"Flying\", \"History\"]\n\ndef score(columns):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(\"all\", score(everything))\nfor c in everything:\n    print(\"without\", c, score([x for x in everything if x != c]))\n",
"solved": [
{
"h": "<p>Test if a feature is really necessary: compare the model with it and without it.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>A simple classifier is enough</strong> to compare. I give each student to the house with the nearest center. It is short, and it needs no training loop.</li><li><strong>Honest measure:</strong> learn the centers on one half, and test on the other half.</li><li><strong>Remove each feature</strong> in turn and look at the difference.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n# Pandas, for the tables\nimport pandas as pd\n\n# read the file, and remove the rows with a hole\ndf = pd.read_csv(\"students.csv\").dropna()\n# the middle: first half to train, second half to test\nhalf = len(df) // 2\n\n# give a score to a list of columns\ndef score(columns):\n    # the columns as an array of numbers\n    X = df[columns].to_numpy(float)\n    # mean and std of the training half only\n    mean, std = X[:half].mean(axis=0), X[:half].std(axis=0)\n    # standardize everything with them\n    X = (X - mean) / std\n    # the right answers\n    y = df[\"House\"].to_numpy()\n    # each house one time\n    names = np.unique(y)\n    # the mean student of each house\n    centers = np.array([X[:half][y[:half] == h].mean(axis=0) for h in names])\n    # the distance of each test student to each center\n    distance = ((X[half:, None] - centers) ** 2).sum(axis=2)\n    # the nearest center is the answer: how many are right?\n    return (names[distance.argmin(axis=1)] == y[half:]).mean().round(3)\n\n# all the features\neverything = [\"Potions\", \"Runes\", \"Flying\", \"History\"]\n# the score with all of them\nprint(\"all\", score(everything))\n# remove one feature each time\nfor c in everything:\n    # if the score does not fall, the feature is not necessary\n    print(\"without\", c, score([x for x in everything if x != c]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>all 0.978\nwithout Potions 0.753\nwithout Runes 0.624\nwithout Flying 0.946\nwithout History 0.978</pre></div></div>"
}
],
"starter": "import pandas as pd\n\ndef analyse(df, courses):\n    pass\n\n\ndf = pd.read_csv(\"students.csv\")\nprint(analyse(df, [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"]))\n",
"tests": "import pandas as pd\nt = pd.read_csv(\"students.csv\")\nr = analyse(t, [\"Potions\", \"Runes\", \"Flying\", \"History\", \"Astronomy\"])\nassert r is not None, \"analyse returns nothing yet.\"\nwant = {\"Potions\": \"keep\", \"Runes\": \"keep\", \"Flying\": \"keep\", \"History\": \"homogeneous\", \"Astronomy\": \"similar to Runes\"}\nfor c in want: assert r.get(c) == want[c], f\"For {c}, the answer should be {want[c]!r}, but you have {r.get(c)!r}.\"\nr = analyse(t, [\"Astronomy\", \"Runes\"])\nassert r == {\"Astronomy\": \"keep\", \"Runes\": \"similar to Astronomy\"}, \"The first course of a similar pair is kept, and the later one is refused.\"\n",
"practice": [
{
"h": "<p>Write <code>analyse(df, courses)</code>. It returns a dict with a decision for each course, following these rules in this order:</p><ol><li><code>&quot;homogeneous&quot;</code> if the <strong>score</strong> is under 0.5. The score is: the std of the four house means, divided by the average of the four house stds. Use the Pandas <code>.std()</code>, as in the feature selection lesson.</li><li><code>&quot;similar to X&quot;</code> if the correlation with an earlier <strong>kept</strong> course X is above 0.95 or under −0.95</li><li><code>&quot;keep&quot;</code> in the other cases</li></ol><p>Go through the courses in the order you receive them.</p>"
}
],
"hints": [
"<code>g = df.groupby(&quot;House&quot;)[course]</code>, then <code>g.mean().std() / g.std().mean()</code>.",
"Keep a list of the courses that you accepted, and compare each new course with this list.",
"<code>df[a].corr(df[b])</code> ignores the holes."
],
"quiz": [
{
"q": "You remove one course, and the validation result does not change. What do you conclude?",
"right": "you do not need this course",
"wrong": [
"the model is broken",
"you must remove all the courses"
],
"see": 0,
"why": "A small list is easier to explain."
},
{
"q": "What is a good reason to refuse a course?",
"right": "its histogram is the same for the four houses",
"wrong": [
"I do not like its name",
"I tried it and it felt bad"
],
"see": 1,
"why": "Write each reason in your notes, with its chart."
},
{
"q": "Is there only one right list of features?",
"right": "no, several lists can reach 98%",
"wrong": [
"yes, the one of the subject",
"yes, the longest one"
],
"see": 2,
"why": "Choose one that you can explain."
}
],
"summary": [
{
"h": "<p>There are several good lists of features. Choose a short one that you can defend with your charts.</p><h3>What to remember</h3><ul><li>Remove courses that do not separate the houses, and courses that repeat another one.</li><li>Remove one course and measure again. If nothing changes, you do not need it.</li><li>Write each reason in your notes, with its chart.</li></ul>"
}
]
},
"dslr::build::Train one classifier per house": {
"level": 2,
"overview": [
{
"h": "<p>The heart of the project: a program that reads the training file, trains four logistic regressions with gradient descent, and saves everything in a file.</p>"
}
],
"course": [
{
"h": "<h3>The plan</h3><ol><li>Read the file and take the chosen features.</li><li>Learn how to fill the holes, or remove the rows with holes.</li><li>Learn the mean and std, then standardize.</li><li>Add the column of ones.</li><li>For each house: y is 1 or 0, then gradient descent.</li><li>Save.</li></ol><h3>What must be in the file</h3><p>The prediction program knows nothing except this file. So save:</p><ul><li>the names of the features, in order</li><li>the values for the holes, the means and the stds</li><li>the thetas of each house</li></ul><p><strong>Example: arrays in a JSON file</strong></p>"
},
{
"c": "import json\nimport numpy as np\n\nmodel = {\"features\": [\"Potions\"], \"mean\": np.array([58.9]), \"thetas\": {\"Ravenclaw\": np.array([0.1, 2.3])}}\nready = {\"features\": model[\"features\"], \"mean\": model[\"mean\"].tolist(),\n         \"thetas\": {h: t.tolist() for h, t in model[\"thetas\"].items()}}\nprint(json.dumps(ready))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>{&quot;features&quot;: [&quot;Potions&quot;], &quot;mean&quot;: [58.9], &quot;thetas&quot;: {&quot;Ravenclaw&quot;: [0.1, 2.3]}}</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>.tolist()</code> changes an array into a normal list, and JSON accepts lists.</li><li><code>{h: t.tolist() for h, t in ...}</code> does it for the thetas of each house.</li><li><code>json.dumps</code> gives the text, without a file. It is good to check before you save.</li></ul><p>JSON does not understand NumPy arrays, so use <code>.tolist()</code>.</p><h3>Check that it learns</h3><p>Print the log loss of each house from time to time. It must go down from 0.693. If it does not, look at the sign, the learning rate and the scaling.</p>"
}
],
"begin": "import numpy as np\n\nrng = np.random.default_rng(0)\nx = rng.normal(0, 1, 100)\ny = (x + rng.normal(0, 0.8, 100) > 0).astype(int)\nX = np.column_stack([np.ones(100), x])\n\n# write your code here\n",
"solved": [
{
"h": "<p>Show the log loss during a training, and stop when it no longer improves.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>At the start,</strong> all the thetas are 0, so every probability is 0.5 and the cost is 0.693.</li><li><strong>Compute the cost every 100 steps</strong> only, to save time.</li><li><strong>Stop</strong> when the improvement is under a small limit.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# a generator with a fixed start\nrng = np.random.default_rng(0)\n# 100 values of one feature\nx = rng.normal(0, 1, 100)\n# the right answers, with some noise\ny = (x + rng.normal(0, 0.8, 100) > 0).astype(int)\n# add a column of 1 for the start value\nX = np.column_stack([np.ones(100), x])\n\n# the thetas start at 0, and there is no old cost\ntheta, before = np.zeros(2), None\n# a maximum, so the loop always ends\nfor step in range(10001):\n    # the probabilities now\n    p = 1 / (1 + np.exp(-(X @ theta)))\n    # not at each step, only every 100 steps\n    if step % 100 == 0:\n        # the log loss\n        cost = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))\n        # print the progress\n        print(step, round(cost, 5))\n        # did it improve by almost nothing?\n        if before is not None and before - cost < 1e-5:\n            # then stop the training\n            break\n        # remember the cost for the next comparison\n        before = cost\n    # one step of gradient descent\n    theta -= 0.5 * X.T @ (p - y) / len(y)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>0 0.69315\n100 0.40682\n200 0.40649\n300 0.40649</pre></div></div>"
}
],
"starter": "import json\nimport numpy as np\nimport pandas as pd\n\ndef train_model(df, features, target=\"House\"):\n    pass\n\n\ndf = pd.read_csv(\"students.csv\")\nmodel = train_model(df, [\"Potions\", \"Runes\", \"Flying\"])\nprint(model)\n",
"tests": "import json, numpy as np, pandas as pd\nassert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\nt = pd.read_csv(\"students.csv\"); F = [\"Potions\", \"Runes\", \"Flying\"]; copy = t.copy()\nm = train_model(t, F)\nassert m is not None, \"train_model returns nothing yet.\"\nassert t.equals(copy), \"You changed df. Work on a copy.\"\nmissing = {\"features\", \"fill\", \"mean\", \"std\", \"thetas\"} - set(m)\nassert not missing, f\"These keys are missing: {missing}.\"\ntry: m = json.loads(json.dumps(m))\nexcept TypeError as e: raise AssertionError(f\"JSON cannot save your model: {e}. Use .tolist().\")\nV = t[F].to_numpy(float); fill = np.nanmedian(V, 0); V = np.where(np.isnan(V), fill, V)\nassert np.allclose(m[\"fill\"], fill), \"fill should contain the median of each feature.\"\nassert np.allclose(m[\"mean\"], V.mean(0)) and np.allclose(m[\"std\"], V.std(0), rtol=.01), \"The mean or the std is not right. Compute them after filling the holes.\"\nassert set(m[\"thetas\"]) == set(t[\"House\"]), \"There should be one list of thetas per house.\"\nassert all(len(v) == 4 for v in m[\"thetas\"].values()), \"With 3 features, each house has 4 thetas.\"\nX_ = np.column_stack([np.ones(len(V)), (V - m[\"mean\"]) / m[\"std\"]]); H = list(m[\"thetas\"])\ng = np.array(H)[np.column_stack([X_ @ np.array(m[\"thetas\"][h]) for h in H]).argmax(1)]\ns = (g == t[\"House\"]).mean()\nassert s >= .95, f\"Your model is right for {s:.1%} of the class. It should be at least 95%. More steps, or a bigger learning rate?\"\n",
"practice": [
{
"h": "<p>Write <code>train_model(df, features, target)</code>. <code>df</code> can have holes in the features. Return a dict that <strong>JSON can save</strong>, with these keys:</p><ul><li><code>&quot;features&quot;</code>: the list of names</li><li><code>&quot;fill&quot;</code>: the medians</li><li><code>&quot;mean&quot;</code> and <code>&quot;std&quot;</code>: computed after filling the holes</li><li><code>&quot;thetas&quot;</code>: a dict from each house to its list of thetas (theta0 first)</li></ul><p>Do not use scikit-learn. Do not change <code>df</code>.</p>"
}
],
"hints": [
"<code>X = df[features].to_numpy(dtype=float)</code> makes a new array, so <code>df</code> is safe.",
"Then: fill, mean, std, standardize, column of ones, one training per house.",
"2000 steps with a rate of 0.5 are enough here."
],
"quiz": [
{
"q": "What do you do after the standardization, before the gradient descent?",
"right": "add the column of ones",
"wrong": [
"save the model",
"fill the holes"
],
"see": 0,
"why": "The 1 is for theta0."
},
{
"q": "Why do you use <code>.tolist()</code> before saving?",
"right": "JSON does not understand NumPy arrays",
"wrong": [
"it makes the file secret",
"it sorts the thetas"
],
"see": 1,
"why": "A Python list becomes a JSON list."
},
{
"q": "The log loss stays at 0.693. What does it mean?",
"right": "the model does not learn",
"wrong": [
"the training is finished",
"the model is perfect"
],
"see": 2,
"why": "This is the cost when it says 0.5 for everybody. Look at the sign, the rate and the scaling."
}
],
"summary": [
{
"h": "<p>The order is: fill the holes, standardize, add the column of ones, train four models, save everything.</p><h3>What to remember</h3><ul><li>The four models use the same X. Only y changes.</li><li>The file must contain all that the prediction needs: thetas, features, mean, std and medians.</li><li>A log loss that stays at 0.693 means that the model does not learn.</li></ul>"
}
]
},
"dslr::build::Predict houses and save them to a CSV": {
"level": 2,
"overview": [
{
"h": "<p>The second program: read the file without houses, load the model, and write one house for each student in <code>houses.csv</code>. Every student needs an answer, even with missing grades.</p>"
}
],
"course": [
{
"h": "<h3>The same preparation as in the training</h3><ol><li>Take the features <strong>from the model file</strong>, in the same order.</li><li>Fill the holes with the saved values.</li><li>Standardize with the saved mean and std.</li><li>Compute the four probabilities, and take the highest.</li></ol><p>If you compute a new mean here, the thetas no longer have the right meaning.</p><h3>Write the file</h3><p>Check the exact format in your subject: the names of the columns, and their order. An automatic check does not forgive a missing column.</p><p><strong>Example: write a CSV file</strong></p>"
},
{
"c": "import csv\n\nwith open(\"result.csv\", \"w\", newline=\"\") as f:\n    w = csv.writer(f)\n    w.writerow([\"Index\", \"Hogwarts House\"])\n    w.writerow([0, \"Gryffindor\"])\n    w.writerow([1, \"Hufflepuff\"])\nprint(open(\"result.csv\").read())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Index,Hogwarts House\n0,Gryffindor\n1,Hufflepuff</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>csv.writer(f)</code> writes the commas for you. <code>writerow</code> writes one line.</li><li><code>newline=&quot;&quot;</code> stops empty lines between the rows on Windows.</li><li>We read the file again to check it: one line of names, then one line for each student.</li></ul><h3>Difficult cases</h3><ul><li>The model file does not exist: say \"train first\", and stop.</li><li>A feature is missing in the new file: show a clear message.</li><li>The number of lines: one header, and exactly one line per student.</li></ul>"
}
],
"begin": "import csv\n\ntext = \"Index,Hogwarts House\\n0,Gryffindor\\n2,Slitherin\\n\"\nhouses = {\"Gryffindor\", \"Hufflepuff\", \"Ravenclaw\", \"Slytherin\"}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Check that an output file is correct before you give it.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The header</strong> must be exactly right.</li><li><strong>The index</strong> must go 0, 1, 2... with no hole. If I used <code>dropna()</code>, some students would be missing here.</li><li><strong>The house</strong> must be one of the four names.</li></ol>"
}
],
"solution": [
{
"c": "# to read CSV files\nimport csv\n\n# a file with two errors\ntext = \"Index,Hogwarts House\\n0,Gryffindor\\n2,Slitherin\\n\"\n# create the file\nwith open(\"check.csv\", \"w\") as f:\n    # write the text in it\n    f.write(text)\n\n# the only right names\nhouses = {\"Gryffindor\", \"Hufflepuff\", \"Ravenclaw\", \"Slytherin\"}\n# open the file to check it\nwith open(\"check.csv\") as f:\n    # read all the rows\n    rows = list(csv.DictReader(f))\n# i starts at 0\nfor i, row in enumerate(rows):\n    # is the index the one that we expect?\n    if int(row[\"Index\"]) != i:\n        # say where the error is (+2: line 1 has the titles)\n        print(f\"line {i + 2}: the index is {row['Index']}, but it should be {i}\")\n    # is the name of the house right?\n    if row[\"Hogwarts House\"] not in houses:\n        # say where the error is\n        print(f\"line {i + 2}: unknown house {row['Hogwarts House']}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>line 3: the index is 2, but it should be 1\nline 3: unknown house Slitherin</pre></div></div>"
}
],
"starter": "import csv\nimport numpy as np\nimport pandas as pd\n\nmodel = {\n    \"features\": [\"Potions\", \"Runes\"],\n    \"fill\": [60.0, 8.0], \"mean\": [60.0, 8.0], \"std\": [16.0, 4.0],\n    \"thetas\": {\"Gryffindor\": [-2, -3, 3], \"Hufflepuff\": [-2, -3, -3],\n               \"Ravenclaw\": [-2, 3, 3], \"Slytherin\": [-2, 3, -3]},\n}\n\ndef predict_file(model, df, path):\n    pass\n\n\nstudents = pd.read_csv(\"students.csv\").head(5)\npredict_file(model, students, \"houses.csv\")\n",
"tests": "import os, csv, numpy as np, pandas as pd\nif os.path.exists(\"t.csv\"): os.remove(\"t.csv\")\nM = {\"features\": [\"b\", \"a\"], \"fill\": [10.0, 0.0], \"mean\": [10.0, 0.0], \"std\": [2.0, 1.0], \"thetas\": {\"Gryffindor\": [0, 1, 0], \"Slytherin\": [0, 0, 1], \"Ravenclaw\": [0.5, 0, 0]}}\nt = pd.DataFrame({\"a\": [0, 5, 0, np.nan], \"b\": [14, 10, 10, np.nan], \"Index\": [7, 8, 9, 10]}, index=[3, 5, 6, 9])\npredict_file(M, t, \"t.csv\")\nassert os.path.exists(\"t.csv\"), \"The file was not created. Use the path that you receive.\"\nwith open(\"t.csv\", newline=\"\") as f: rows = list(csv.reader(f))\nassert rows and rows[0] == [\"Index\", \"Hogwarts House\"], f\"The first line should be Index,Hogwarts House. It is {rows[:1]}.\"\nassert len(rows) == 5, f\"There are 4 students, so 5 lines. You have {len(rows)}. A student with holes needs an answer too.\"\nassert [r[0] for r in rows[1:]] == [\"0\", \"1\", \"2\", \"3\"], f\"The index should be 0, 1, 2, 3. You have {[r[0] for r in rows[1:]]}.\"\ngot = [r[1] for r in rows[1:]]\nassert got == [\"Gryffindor\", \"Slytherin\", \"Ravenclaw\", \"Ravenclaw\"], f\"The houses should be Gryffindor, Slytherin, Ravenclaw, Ravenclaw. You have {got}. Check the order of the features, the filling, the scaling and theta0.\"\n",
"practice": [
{
"h": "<p>Write <code>predict_file(model, df, path)</code>. <code>model</code> is the dict of the last page. Write a CSV file in <code>path</code>, with the header <code>Index,Hogwarts House</code> and one line per student, in the same order. The index starts at 0.</p><p>A small model is given for your tests.</p>"
}
],
"hints": [
"<code>X = df[model[&quot;features&quot;]].to_numpy(dtype=float)</code> takes the columns in the order of the model.",
"The filling, the scaling and the column of ones are the same as in the training.",
"<code>enumerate(houses)</code> gives the index from 0."
],
"quiz": [
{
"q": "Which mean do you use to standardize the new students?",
"right": "the saved one from the training",
"wrong": [
"a new one from the new file",
"0"
],
"see": 0,
"why": "With another mean, the thetas lose their meaning."
},
{
"q": "How many lines does the result file have for 400 students?",
"right": "401",
"wrong": [
"400",
"fewer, if some grades are missing"
],
"see": 2,
"why": "One header, and exactly one line per student."
},
{
"q": "The model file does not exist. What does the program do?",
"right": "it says \"train first\" and stops",
"wrong": [
"it gives a random house",
"it shows a long Python error"
],
"see": 2,
"why": "A clear message is always better."
}
],
"summary": [
{
"h": "<p>Prepare the new students exactly like the training students, ask the four models, and write the best house.</p><h3>What to remember</h3><ul><li>Use the saved mean, std and medians. Never calculate new ones.</li><li>Write exactly one line for each student, and a header.</li><li>If a file is missing, say it clearly and stop.</li></ul>"
}
]
},
"dslr::build::Reach 98% accuracy": {
"level": 2,
"overview": [
{
"h": "<p>Your subject asks for a minimum accuracy of 98%. If you are at 90%, do not change things at random. Look at the mistakes and follow a method.</p>"
}
],
"course": [
{
"h": "<h3>Look at the wrong students</h3><p><strong>Example: who is wrong?</strong></p>"
},
{
"c": "import numpy as np\nimport pandas as pd\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import cross_val_predict\n\ndf = pd.read_csv(\"students.csv\").dropna()\nX, y = df[[\"Potions\", \"Runes\"]], df[\"House\"]\nguess = cross_val_predict(LogisticRegression(max_iter=1000), X, y, cv=5)\nprint(\"accuracy\", (guess == y).mean().round(3))\nwrong = df[guess != y].assign(guess=guess[guess != y])\nprint(wrong[[\"House\", \"guess\", \"Potions\", \"Runes\", \"Flying\"]])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>accuracy 0.978\n          House       guess  Potions  Runes  Flying\n24   Gryffindor  Hufflepuff     51.1   7.13    81.1\n99    Ravenclaw   Slytherin     76.4   8.51    62.5\n183   Slytherin   Ravenclaw     82.1   8.16    60.0\n192  Hufflepuff  Gryffindor     36.6   8.31    79.3</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>cross_val_predict</code> gives a guess for each student, from a model that has not seen this student.</li><li>The accuracy is 0.978. It is not 98% yet.</li><li><code>df[guess != y]</code> keeps only the wrong students: 4 of them. <code>assign</code> adds the guess as a new column.</li></ul><p>Which houses are mixed? Is there another course that separates them?</p><h3>A list to follow, in this order</h3><ol><li><strong>A bug?</strong> Compare with scikit-learn on the same features. If it is much better, your code has a problem.</li><li><strong>Enough training?</strong> The log loss must be flat at the end.</li><li><strong>The features.</strong> This is almost always the reason. Add a course that separates the houses that you mix.</li><li><strong>The holes.</strong> If two courses are similar, one can fill the holes of the other.</li><li><strong>The learning rate and regularization.</strong> They change the result only a little.</li></ol><h3>Measure honestly</h3><p>Always on students that the training has not seen, with cross-validation. 99% on the training data proves nothing.</p><h3>Prepare your evaluation</h3><p>Answer these without looking at your code:</p><ol><li>Why four models and not one? What does each one learn?</li><li>Why the sigmoid? Why log loss, and not the mean squared error?</li><li>Which courses did you refuse, and why?</li><li>What do you do with missing grades, in the training and in the prediction?</li><li>Why must you use the mean of the training data in the prediction?</li></ol>"
}
],
"begin": "import pandas as pd\n\ndf = pd.read_csv(\"students.csv\")\n\n# write your code here\n",
"solved": [
{
"h": "<p>Two courses are similar: <code>Astronomy = 100 − 5 × Runes</code>. Fill the holes of Runes with Astronomy, and count how many students this saves.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>From the formula:</strong> Runes = (100 − Astronomy) / 5.</li><li><strong>Only fill the holes.</strong> Never touch a real grade.</li><li><strong>A few holes can remain,</strong> when both grades are missing. Fill these with the median.</li></ol>"
}
],
"solution": [
{
"c": "# Pandas, for the tables\nimport pandas as pd\n\n# read the file\ndf = pd.read_csv(\"students.csv\")\n# count the holes in the two columns\nprint(\"holes before:\", df[\"Runes\"].isna().sum(), \"in Runes,\", df[\"Astronomy\"].isna().sum(), \"in Astronomy\")\n# turn the formula around to find Runes from Astronomy\ndf[\"Runes\"] = df[\"Runes\"].fillna((100 - df[\"Astronomy\"]) / 5)\n# fill Astronomy from Runes\ndf[\"Astronomy\"] = df[\"Astronomy\"].fillna(100 - 5 * df[\"Runes\"])\n# count again: no hole remains\nprint(\"holes after: \", df[\"Runes\"].isna().sum(), \"in Runes,\", df[\"Astronomy\"].isna().sum(), \"in Astronomy\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>holes before: 1 in Runes, 4 in Astronomy\nholes after:  0 in Runes, 0 in Astronomy</pre></div></div>"
}
],
"starter": "import numpy as np\nimport pandas as pd\n\ndef solve(train, test):\n    pass\n\n\ndf = pd.read_csv(\"students.csv\")\ntrain, test = df[:150], df[150:]\nguess = solve(train, test.drop(columns=\"House\"))\nif guess is not None:\n    print(\"accuracy:\", (np.array(guess) == test[\"House\"]).mean())\n",
"tests": "import numpy as np, pandas as pd\nassert \"sklearn\" not in code, \"Write it yourself, without sklearn.\"\nt = pd.read_csv(\"students.csv\"); order = np.random.default_rng(4).permutation(len(t)); right = 0\nfor part in np.array_split(order, 4):\n    te = t.iloc[np.sort(part)]; tr = t.drop(te.index)\n    g = solve(tr.copy(), te.drop(columns=\"House\"))\n    assert g is not None, \"solve returns nothing yet.\"\n    assert len(g) == len(te), f\"There are {len(te)} students in the test, but you returned {len(g)} houses. Did you remove the ones with holes?\"\n    right += (np.array(g) == te[\"House\"].to_numpy()).sum()\ns = right / len(t)\nassert s >= .95, f\"You have {s:.1%} on new students. You need 95%. Which features do you use? What do you do with the holes?\"\n",
"practice": [
{
"h": "<p>The final test. Write <code>solve(train, test)</code>. Both are tables like <code>students.csv</code>, but <code>test</code> has no <code>House</code> column. Return the list of houses for <code>test</code>.</p><p>You must reach <strong>95%</strong> on students that you have never seen. Write everything yourself, without scikit-learn. Use the functions that you wrote on the other pages.</p><p>The practice class is small and has noise, so the limit here is 95%, not 98%.</p>"
}
],
"hints": [
"The best features are the ones that you kept in the \"Choose your features\" page.",
"The order: fill, standardize with the numbers of <code>train</code>, column of ones, four trainings, <code>argmax</code>.",
"If you are just under 95%, use Astronomy to fill the holes of Runes."
],
"quiz": [
{
"q": "What do you test first when the accuracy is low?",
"right": "if there is a bug, by comparing with scikit-learn",
"wrong": [
"another learning rate",
"another color for the charts"
],
"see": 1,
"why": "If scikit-learn is much better with the same features, your code has a problem."
},
{
"q": "There is no bug. What is almost always the reason?",
"right": "the features",
"wrong": [
"the seed",
"the name of the columns"
],
"see": 1,
"why": "Add a course that separates the houses that you mix."
},
{
"q": "How do you measure honestly?",
"right": "on students that the training has not seen",
"wrong": [
"on the training data",
"on the 10 best students"
],
"see": 2,
"why": "99% on the training data proves nothing."
}
],
"summary": [
{
"h": "<p>When the score is low, do not change things at random. Find the reason first.</p><h3>What to remember</h3><ul><li>Compare with scikit-learn. If it is much better with the same features, search the bug in your code.</li><li>If the two are low, change the features. The confusion matrix shows where.</li><li>Measure only on students that the training has not seen.</li></ul>"
}
]
}
});
