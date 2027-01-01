// Made by build.py from step9/*.md. Edit those files, not this one.
Object.assign(LESSONS, {
"Get the job::Get the interview::The AI engineer job": {
"level": 2,
"overview": [
{
"h": "<p>\"AI engineer\" is a young name, and each company means something else. Before you apply, learn to read an offer: what will you do from Monday to Friday?</p><p>This also tells you what they will ask in the interview.</p>"
}
],
"course": [
{
"h": "<h3>Four jobs that sound the same</h3><div class=\"scroll\"><table><tr><th>Name</th><th>Daily work</th><th>They ask about</th></tr><tr><td>AI engineer</td><td>build products with existing models: RAG, agents, evaluation</td><td>LLMs, search, APIs, costs</td></tr><tr><td>Machine learning engineer</td><td>train models and keep them running</td><td>ML, training, data, servers</td></tr><tr><td>Data scientist</td><td>answer questions with data</td><td>statistics, experiments, SQL</td></tr><tr><td>Research engineer</td><td>build and test new models</td><td>maths, PyTorch, papers</td></tr></table></div><p>The borders are not clean. Read the tasks, and not the title.</p><h3>Your steps, and the words in the offer</h3><ul><li><strong>Steps 1 to 4</strong> → \"machine learning basics\", \"PyTorch\", \"model evaluation\"</li><li><strong>Step 5</strong> → \"LLM\", \"function calling\", \"structured output\", \"fine-tuning\"</li><li><strong>Step 6</strong> → \"RAG\", \"vector database\", \"semantic search\"</li><li><strong>Step 7</strong> → \"agents\", \"MCP\", \"tool use\", \"evals\"</li><li><strong>Step 8</strong> → \"FastAPI\", \"Docker\", \"production\", \"monitoring\"</li></ul><h3>An offer is a list of wishes</h3><p>Companies often write more than they expect. Separate <strong>must</strong> (\"you have\", \"required\") from <strong>nice</strong> (\"a plus\", \"ideally\"). If you have most of the <strong>must</strong> list, apply. For the rest, know one good sentence: what it is, and how you would learn it.</p><p><strong>Example: compare yourself with a job offer</strong></p>"
},
{
"c": "must = {\"python\", \"rag\", \"docker\", \"sql\"}\nnice = {\"kubernetes\", \"go\"}\nme = {\"python\", \"rag\", \"docker\", \"react\", \"typescript\"}\nprint(\"must:\", len(must & me), \"of\", len(must), \" absent:\", must - me)\nprint(\"extra that I bring:\", me - must - nice)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>must: 3 of 4  absent: {&#x27;sql&#x27;}\nextra that I bring: {&#x27;react&#x27;, &#x27;typescript&#x27;}</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>must &amp; me</code> keeps what is in both: python, rag and docker. This is 3 of 4.</li><li><code>must - me</code> keeps what you do not have: sql.</li><li><code>me - must - nice</code> shows what you have more than they ask.</li><li>You have most of the must list, so apply.</li></ul><h3>What you bring from web development</h3><p>Many AI products are 20% model and 80% normal software: API, login, database, page, tests. If you know web tools, this is not \"something else\". Say it: \"I can bring an AI function from the notebook to the user.\"</p>"
}
],
"begin": "offer = \"Junior AI engineer. You build our document assistant. Required: Python, LLM APIs, Git.\"\n\n# Do you apply? Which topics do you prepare?\napply = \"\"\nprepare = []\nprint(apply, prepare)\n",
"solved": [
{
"h": "<p>An offer says: \"Junior AI engineer. You build our document assistant. Required: Python, experience with LLM APIs, Git. A plus: Kubernetes, fine-tuning, German.\" You know Python, Git, and you built the projects of this course. Do you apply? What will they ask?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Must:</strong> Python yes, Git yes, LLM APIs yes (steps 5 to 8). 3 of 3.</li><li><strong>Nice:</strong> fine-tuning a little (LoRA in step 5). Kubernetes and German no. This is no problem.</li><li><strong>Apply:</strong> yes.</li><li><strong>They will ask:</strong> \"document assistant\" means RAG. So chunking, wrong sources, evaluation, private documents.</li></ol>"
}
],
"solution": [
{
"c": "# the text of the offer\noffer = \"Junior AI engineer. You build our document assistant. Required: Python, LLM APIs, Git.\"\n# a word of the offer → the topics to prepare\ntopics = {\"document\": [\"RAG\", \"citing sources\", \"privacy\"], \"chatbot\": [\"guardrails\", \"memory\"], \"agent\": [\"tools\", \"stop conditions\"]}\n# take each word\nfor word, prepare in topics.items():\n    # is it in the offer?\n    if word in offer.lower():\n        # then prepare these topics\n        print(\"prepare:\", \", \".join(prepare))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>prepare: RAG, citing sources, privacy</pre></div></div>"
}
],
"starter": "def read_offer(text):\n    pass\n\ndef match(offer, me):\n    pass\n\n\ntext = \"\"\"Junior AI engineer\nRequired:\n- Python\n- RAG\nNice to have:\n- Go\"\"\"\noffer = read_offer(text)\nprint(offer)\nprint(match(offer or {\"must\": [], \"nice\": []}, [\"python\"]))\n",
"tests": "T = \"Hello\\n- a team\\nRequired:\\n- Python \\n-  LLM APIs\\nWe are nice:\\n- fruit\\nNice to have:\\n- Go\\n\\n- Rust\"\nr = read_offer(T); assert r is not None, \"read_offer returns nothing yet.\"\nassert {k: list(v) for k, v in r.items()} == {\"must\": [\"python\", \"llm apis\"], \"nice\": [\"go\"]}, f\"'We are nice:' and an empty line end a list. You have {r}.\"\nO = {\"must\": [\"python\", \"rag\", \"docker\", \"sql\", \"git\"], \"nice\": [\"go\"]}\nr = match(O, [\"Git\", \"PYTHON\", \"Docker\", \"Go\"]); assert r is not None, \"match returns nothing yet.\"\nassert r[\"score\"] == 0.6 and list(r[\"missing\"]) == [\"rag\", \"sql\"] and r[\"apply\"] is True, f\"3 of 5 is exactly 0.6: apply. You have {r}.\"\nr = match({\"must\": [\"a\", \"b\", \"c\"], \"nice\": []}, [\"a\"]); assert r[\"score\"] == 0.33 and r[\"apply\"] is False, f\"1 of 3. You have {r}.\"\nassert match({\"must\": [], \"nice\": [\"x\"]}, []) == {\"score\": 1.0, \"missing\": [], \"apply\": True}, \"Without must skills the score is 1.0.\"\n",
"practice": [
{
"h": "<ol><li><code>read_offer(text)</code>: the text has lines. After a line <code>Required:</code> come lines <code>- skill</code>, and after a line <code>Nice to have:</code> too. Return a dict <code>must</code> and <code>nice</code>: lists of the skills in small letters, without spaces at the ends. Any other line that does not start with <code>- </code> ends the list. A <code>- </code> line outside of a list is ignored.</li><li><code>match(offer, me)</code>: <code>offer</code> is this dict, <code>me</code> a list of skills (capitals do not matter). Return a dict: <code>score</code> (part of the must skills that you have, rounded to 2; 1.0 without must skills), <code>missing</code> (must skills that you do not have, in the order of the offer), and <code>apply</code> (True if the score is at least 0.6).</li></ol>"
}
],
"hints": [
"Keep a variable for the list that is open: <code>now = None</code>, and set it to <code>&quot;must&quot;</code> or <code>&quot;nice&quot;</code> when you see the title.",
"<code>line[2:].strip().lower()</code> is the skill.",
"Change <code>me</code> into a set of small letters first."
],
"quiz": [
{
"q": "What does an AI engineer mostly do?",
"right": "build products with existing models",
"wrong": [
"train new models from zero",
"only write reports"
],
"see": 0,
"why": "But read the tasks of the offer, and not the title."
},
{
"q": "You have most of the \"must\" list, but not all of it. What do you do?",
"right": "apply",
"wrong": [
"wait one year",
"say that you know everything"
],
"see": 2,
"why": "An offer is often a list of wishes."
},
{
"q": "Why does your web experience help?",
"right": "many AI products are mostly normal software",
"wrong": [
"React trains models",
"it does not help"
],
"see": 3,
"why": "API, login, database, page and tests."
}
],
"summary": [
{
"h": "<p>An AI engineer mostly builds products with existing models. But each company means something else, so read the tasks of the offer.</p><h3>What to remember</h3><ul><li>Look at the work of each day, and not at the title.</li><li>You have most of the \"must\" list: apply.</li><li>Your web experience counts, because an AI product is mostly normal software.</li></ul>"
}
]
},
"Get the job::Get the interview::CV and GitHub": {
"level": 3,
"overview": [
{
"h": "<p>A person looks at your CV for less than a minute. In this time they must find: what you can do, where the proof is, and how to reach you.</p><p>For your first AI job, the <strong>projects</strong> are the proof.</p>"
}
],
"course": [
{
"h": "<h3>One line that works</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>weak:    Worked on a RAG chatbot using Python, LangChain, FAISS, Docker.\nstrong:  Built a search over 1,200 pages of school rules that answers with the page number.\n         86% right answers on 50 test questions. Python, pgvector, FastAPI. [link]</pre></div></div>"
},
{
"h": "<p>The strong line has four things: <strong>a verb</strong>, <strong>what it does for somebody</strong>, <strong>a number</strong>, <strong>the tools</strong>. And a link.</p><h3>Which numbers?</h3><p>You measured them in the projects: recall@5, part of right answers, seconds per answer, cost per 1,000 questions, size of the data. A small honest number (\"50 questions\") is better than a big invented one. You <strong>will</strong> be asked how you measured it.</p><p><strong>Example: what does one question change?</strong></p>"
},
{
"c": "right, total = 43, 50\nprint(f\"{right} of {total} questions = {right / total:.0%}\")\nprint(\"one question more or less changes it by\", f\"{1 / total:.0%}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>43 of 50 questions = 86%\none question more or less changes it by 2%</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>43 / 50 = 86%.</li><li>1 / 50 = 2%, so one question moves the result by 2%.</li><li>So 86% and 88% are almost the same result. Say it honestly.</li></ul><h3>The order on the page</h3><ol><li>Name, city, email, links (GitHub, demo)</li><li>Two sentences: what you do, and what you search</li><li>Two to four projects, the best first</li><li>Work and internships, also if they are not about AI</li><li>School, languages, tools (only those that you can explain)</li></ol><p>One page. Export it as PDF, and read the PDF again.</p><h3>Your GitHub</h3><p>Most people open one repository only. So pin the two best ones, and make sure that:</p><ul><li>the first screen of the README says what it does, with a picture or a link</li><li>it starts with the commands that you wrote (try them in an empty folder)</li><li>there is no key and no private file in the history</li><li>there is a part \"What does not work yet\"</li></ul><h3>AI and your CV</h3><p>A model can correct your English and make lines shorter. But if it writes the content, your CV looks like all the others, and it can invent a number. Each line must be true, and you must be able to talk about it for five minutes.</p>"
}
],
"begin": "line = \"\"          # write the better line\nprint(len(line.split()), \"words\")\nprint(line)\n",
"solved": [
{
"h": "<p>Improve this line: \"Responsible for the implementation of a machine learning model for the detection of plant diseases.\"</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Verb:</strong> \"Trained\" in place of \"Responsible for the implementation of\".</li><li><strong>For whom, what:</strong> finds the disease of a leaf from a photo.</li><li><strong>Number:</strong> 94% on 800 photos that the model never saw (your own number!).</li><li><strong>Interesting detail:</strong> what was difficult? Few photos of some classes.</li></ol>"
}
],
"solution": [
{
"c": "# what it does, how good it is, how you did it\nline = (\"Trained an image classifier that finds 8 plant diseases from a photo: 94% right on 800 new photos. \"\n        \"Balanced rare classes with augmentation. PyTorch, OpenCV.\")\n# short enough for one or two lines\nprint(len(line.split()), \"words\")\n# look at the line\nprint(line)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>25 words\nTrained an image classifier that finds 8 plant diseases from a photo: 94% right on 800 new photos. Balanced rare classes with augmentation. PyTorch, OpenCV.</pre></div></div>"
}
],
"starter": "VERBS = {\"built\", \"trained\", \"measured\", \"wrote\", \"reduced\", \"designed\", \"tested\", \"led\", \"created\"}\nEMPTY = [\"responsible\", \"passionate\", \"various\", \"cutting-edge\", \"etc\"]\n\ndef check_line(line):\n    pass\n\ndef sort_projects(projects, wanted):\n    pass\n\n\nprint(check_line(\"Responsible for various AI projects, etc.\"))\n",
"tests": "r = check_line(\"Built a search over 1,200 pages.\"); assert r is not None, \"check_line returns nothing yet.\"\nassert list(r) == [], f\"This line is good. You have {r}.\"\nr = check_line(\"Responsible for Various cutting-edge AI projects, etc.\"); assert list(r) == [\"no verb\", \"no number\", \"empty words: responsible, various, cutting-edge, etc\"], f\"You have {r}.\"\nr = check_line(\"Trained \" + \"x \" * 35 + \"2\"); assert list(r) == [\"too long\"], f\"37 words are too long. You have {r}.\"\nassert list(check_line(\"Tested \" + \"x \" * 33 + \"2\")) == [], \"35 words are still fine.\"\nassert list(check_line(\"Built 3 fetching etcetera tools\")) == [], \"'etc' must be a whole word.\"\nP = lambda n, l, k, *t: {\"name\": n, \"link\": l, \"number\": k, \"topics\": set(t)}\nA = [P(\"a\", False, False, \"cv\"), P(\"b\", True, False, \"rag\"), P(\"c\", False, True, \"rag\"), P(\"d\", False, False, \"rag\", \"agents\"), P(\"e\", True, True, \"rag\"), P(\"f\", True, True)]\nr = sort_projects(A, {\"rag\", \"agents\"}); assert r is not None, \"sort_projects returns nothing yet.\"\nassert list(r) == [\"d\", \"e\", \"b\", \"c\"], f\"d has 2 topics. Then e (link and number), b (link), c (number). At most 4. You have {r}.\"\n",
"practice": [
{
"h": "<ol><li><code>check_line(line)</code>: return a list of problems, in this order: <code>no verb</code> (the first word, in small letters, is not in <code>VERBS</code>), <code>no number</code> (no digit), <code>too long</code> (more than 35 words), <code>empty words: …</code> (all words of <code>EMPTY</code> that are in the line, whole words, in the order of <code>EMPTY</code>, joined with <code>, </code>).</li><li><code>sort_projects(projects)</code>: each project is a dict <code>name</code>, <code>link</code> (True/False), <code>number</code> (True/False), <code>topics</code> (set). The function also gets <code>wanted</code>, the set of topics of the offer. The best project first: more topics in common, then with a link, then with a number, then by name. Return the names, at most 4.</li></ol>"
}
],
"hints": [
"Words: <code>re.findall(r&quot;[a-z]+(?:-[a-z]+)*&quot;, line.lower())</code> keeps <code>cutting-edge</code> together.",
"<code>if found: problems.append(&quot;empty words: &quot; + &quot;, &quot;.join(found))</code>.",
"Sort key: <code>(-len(p[&quot;topics&quot;] &amp; wanted), not p[&quot;link&quot;], not p[&quot;number&quot;], p[&quot;name&quot;])</code>."
],
"quiz": [
{
"q": "Which line is strong?",
"right": "\"Built a search over 1,200 pages, right in 43 of 50 questions\"",
"wrong": [
"\"Worked on a chatbot\"",
"\"I love AI\""
],
"see": 0,
"why": "A verb, what it does for somebody, a number, and the tools."
},
{
"q": "You tested with only 50 questions. What do you write?",
"right": "the honest number, with the 50",
"wrong": [
"a bigger number",
"nothing about it"
],
"see": 1,
"why": "They will ask how you measured it."
},
{
"q": "How many repositories do you pin?",
"right": "the two best ones",
"wrong": [
"all of them",
"none"
],
"see": 3,
"why": "Most people open only one."
}
],
"summary": [
{
"h": "<p>A person reads your CV in less than a minute. Your projects are the proof of what you can do.</p><h3>What to remember</h3><ul><li>A strong line: a verb, what it does for somebody, a number, and the tools.</li><li>Write the honest number, with how you measured it.</li><li>Pin your two best repositories, with a good README.</li></ul>"
}
]
},
"Get the job::Get the interview::Find and apply": {
"level": 2,
"overview": [
{
"h": "<p>Applying is a process with numbers, like a training. You try, you measure, you change one thing.</p><p>Many applications get no answer. This is normal, and it says little about you.</p>"
}
],
"course": [
{
"h": "<h3>Three ways, from weak to strong</h3><ol><li><strong>The form on the website:</strong> easy, and hundreds of others do it too.</li><li><strong>A short message to a person of the team:</strong> you show that you looked at their product.</li><li><strong>Somebody who knows you:</strong> a friend from 42, a meeting, a project where you helped. This is the strongest one, so tell people what you are looking for.</li></ol><h3>A message that is read</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>Hello Sara,\nyour team builds the search for legal documents. I built a smaller one: 1,200 pages\nof school rules, answers with the page, 86% right on 50 questions: [link].\nI am looking for an internship of 6 months from September. Is your team the right place to ask?\nLina</pre></div></div>"
},
{
"h": "<p>Five sentences: why them, one proof, what you want, one question. No long story of your life.</p><h3>Look at the numbers</h3><p><strong>Example: where do you lose people?</strong></p>"
},
{
"c": "steps = [(\"applications\", 40), (\"first talk\", 6), (\"technical round\", 3), (\"offer\", 1)]\nfor (name, n), (after, m) in zip(steps, steps[1:]):\n    print(f\"{name:16} {n:3} -> {after:16} {m:3}   {m / n:.0%}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>applications      40 -&gt; first talk         6   15%\nfirst talk         6 -&gt; technical round    3   50%\ntechnical round    3 -&gt; offer              1   33%</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>zip(steps, steps[1:])</code> gives each step with the next one.</li><li>6 / 40 = 15% go to the first talk, and 3 / 6 = 50% go on after it.</li><li>In this example, the first step is the weakest. So you would work on the CV first.</li></ul><p>The numbers are invented. Your own numbers show where to work:</p><ul><li>few first talks → change the CV, the message, or the kind of offers</li><li>many first talks, few technical rounds → practice speaking about yourself and your projects</li><li>the technical round stops you → practice the questions and live coding</li></ul><h3>A rhythm</h3><p>Better 5 good applications each week than 50 on one evening. Write each one in a table: company, date, link, the version of your CV, answer. After 10 days without an answer, write <strong>one</strong> friendly message.</p><h3>Be careful with strange offers</h3><p>A real company does not ask for money, for your bank data before a contract, or for a week of free work on its product.</p>"
}
],
"begin": "# sent, first talks, technical rounds\npeople = {\"Lina\": (30, 1, 0), \"Omar\": (30, 9, 0)}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Lina sent 30 applications and got 1 first talk. Omar sent 30 and got 9 first talks, but no technical round. What should each one change?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Lina:</strong> 1 of 30 = 3%. People do not see her value on the paper. Change the first screen of the CV and the choice of the offers.</li><li><strong>Omar:</strong> 9 of 30 = 30%. His CV works. 0 of 9 after the talk: he should practice the first two minutes and his project story.</li><li><strong>Both:</strong> change <strong>one</strong> thing, and look again after 15 applications.</li></ol>"
}
],
"solution": [
{
"c": "# name, sent, first talks, technical rounds\nfor name, sent, talks, rounds in [(\"Lina\", 30, 1, 0), (\"Omar\", 30, 9, 0)]:\n    # first talks divided by applications\n    rate = talks / sent\n    # few talks: change the CV. Many talks but no round: practise the first talk\n    print(name, f\"{rate:.0%}\", \"-> CV and offers\" if rate < 0.1 else \"-> the talk\" if rounds == 0 else \"-> technical\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Lina 3% -&gt; CV and offers\nOmar 30% -&gt; the talk</pre></div></div>"
}
],
"starter": "STATES = [\"sent\", \"talk\", \"technical\", \"offer\"]\n\ndef funnel(apps):\n    pass\n\ndef weakest(counts, small=5):\n    pass\n\ndef remind(apps, today, wait=10):\n    pass\n\n\napps = [{\"company\": \"Blue\", \"sent\": 1, \"state\": \"no\", \"reached\": \"talk\"}, {\"company\": \"Red\", \"sent\": 3, \"state\": \"sent\", \"reached\": \"sent\"}]\nprint(funnel(apps))\nprint(remind(apps, 20))\n",
"tests": "A = lambda c, d, s, r, **k: {\"company\": c, \"sent\": d, \"state\": s, \"reached\": r, **k}\nL = [A(\"e\", 5, \"sent\", \"sent\"), A(\"b\", 1, \"no\", \"technical\"), A(\"c\", 1, \"sent\", \"sent\"), A(\"a\", 1, \"sent\", \"sent\"), A(\"d\", 1, \"sent\", \"sent\", reminded=True), A(\"f\", 6, \"sent\", \"sent\"), A(\"g\", 2, \"offer\", \"offer\"), A(\"h\", 2, \"no\", \"sent\")]\nr = funnel(L); assert r is not None, \"funnel returns nothing yet.\"\nassert r == {\"sent\": 8, \"talk\": 2, \"technical\": 2, \"offer\": 1}, f\"An application with an offer also had a talk. You have {r}.\"\nr = weakest({\"sent\": 40, \"talk\": 10, \"technical\": 8, \"offer\": 1}); assert r == \"technical -> offer\", f\"1 of 8 is the lowest rate. You have {r!r}.\"\nassert weakest({\"sent\": 40, \"talk\": 10, \"technical\": 4, \"offer\": 0}) == \"sent -> talk\", \"4 technical rounds are too few to judge. 10 of 40 = 25% is lower than 4 of 10.\"\nassert weakest({\"sent\": 4, \"talk\": 0, \"technical\": 0, \"offer\": 0}) is None, \"With 4 applications you cannot say anything yet.\"\nassert weakest({\"sent\": 20, \"talk\": 10, \"technical\": 5, \"offer\": 3}) == \"sent -> talk\", \"If equal, take the first step.\"\nr = remind(L, 15); assert r is not None, \"remind returns nothing yet.\"\nassert list(r) == [\"a\", \"c\", \"e\"], f\"e was sent exactly 10 days ago, f only 9. d has a reminder already. You have {r}.\"\n",
"practice": [
{
"h": "<p>An application is a dict: <code>company</code>, <code>sent</code> (number of the day), <code>state</code>: <code>&quot;sent&quot;</code>, <code>&quot;talk&quot;</code>, <code>&quot;technical&quot;</code>, <code>&quot;offer&quot;</code> or <code>&quot;no&quot;</code>, and <code>reached</code>: the highest state that it had (also if it is <code>&quot;no&quot;</code> now).</p><ol><li><code>funnel(apps)</code>: return a dict with the number of applications that reached <strong>at least</strong> each state: <code>sent</code>, <code>talk</code>, <code>technical</code>, <code>offer</code>.</li><li><code>weakest(counts, small=5)</code>: from this dict, return the step with the lowest rate, as a text <code>&quot;sent -&gt; talk&quot;</code>. Look only at steps where the first number is at least <code>small</code>. If equal, the first step. Without a step: <code>None</code>.</li><li><code>remind(apps, today, wait=10)</code>: names of the companies where the state is still <code>&quot;sent&quot;</code>, at least <code>wait</code> days have passed, and <code>reminded</code> is absent or False. The oldest first (if equal, by name).</li></ol>"
}
],
"hints": [
"<code>STATES.index(app[&quot;reached&quot;]) &gt;= i</code> says if it reached the state number <code>i</code>.",
"For the steps: <code>zip(STATES, STATES[1:])</code>.",
"<code>min(steps, key=...)</code> returns the first one if two are equal."
],
"quiz": [
{
"q": "Which way is usually the strongest?",
"right": "somebody who knows you",
"wrong": [
"the form on the website",
"the same email to 100 companies"
],
"see": 0,
"why": "So tell people what you are looking for."
},
{
"q": "You get many first talks, but few technical rounds. What do you practice?",
"right": "speaking about yourself and your projects",
"wrong": [
"the design of your CV",
"nothing"
],
"see": 2,
"why": "Your own numbers show where to work."
},
{
"q": "A company wants money from you before the contract. What do you do?",
"right": "stop, this is not a real offer",
"wrong": [
"pay quickly",
"send your bank data"
],
"see": 4,
"why": "A real company does not ask for this."
}
],
"summary": [
{
"h": "<p>Applying is like a training: try, measure, change one thing.</p><h3>What to remember</h3><ul><li>The strongest way is usually somebody who knows you.</li><li>Your numbers show where to work: no answer, the CV. Lost after the first talk, the way you speak about yourself.</li><li>A company that wants money from you is not a real offer.</li></ul>"
}
]
},
"Get the job::Talk in the interview::The steps of the interviews": {
"level": 2,
"overview": [
{
"h": "<p>An interview for an AI engineer is usually not one talk but several <strong>rounds</strong>. Each round has another question behind it.</p><p>If you know this question, you know what to prepare.</p>"
}
],
"course": [
{
"h": "<h3>A typical way</h3><div class=\"scroll\"><table><tr><th>Round</th><th>Time</th><th>The real question</th></tr><tr><td>First talk</td><td>20–30 min</td><td>Do you fit, and can you explain what you did?</td></tr><tr><td>Technical talk</td><td>45–60 min</td><td>Do you understand what you used?</td></tr><tr><td>Live coding</td><td>45–60 min</td><td>How do you think, and do you test your code?</td></tr><tr><td>Task at home</td><td>some hours</td><td>Can you finish something, and measure it?</td></tr><tr><td>System design</td><td>45–60 min</td><td>Can you put the parts together, and choose?</td></tr><tr><td>Talk with the team</td><td>30–60 min</td><td>Do we want to work with you every day?</td></tr></table></div><p>Small companies have two or three rounds, big ones often four or five. For an internship it is usually shorter. The order changes, so ask: <strong>\"What are the next steps, and what should I prepare?\"</strong> This is a normal question.</p><h3>What is special for AI jobs</h3><ul><li>They ask how you <strong>measured</strong> your system. \"It worked well\" is the weakest answer.</li><li>They ask when you would <strong>not</strong> use an LLM or an agent.</li><li>They ask about cost, speed, and wrong answers.</li></ul><h3>May I use AI in the interview?</h3><p>Some companies forbid it, and some want to see how you work with it. <strong>Ask before.</strong> If it is allowed: say loudly what you ask it, read the answer, and test it. If it is forbidden: do not. Cheating in an interview is easy to notice, because you cannot explain the next question.</p><h3>Many rounds, small chances</h3><p><strong>Example: the chance to get an offer</strong></p>"
},
{
"c": "rounds = {\"first talk\": 0.6, \"technical\": 0.5, \"coding\": 0.6, \"team\": 0.8}\nchance = 1\nfor name, p in rounds.items():\n    chance *= p\n    print(f\"after {name:11} {chance:.0%}\")\nprint(\"at least one offer in 8 processes:\", f\"{1 - (1 - chance) ** 8:.0%}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>after first talk  60%\nafter technical   30%\nafter coding      18%\nafter team        14%\nat least one offer in 8 processes: 71%</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We multiply the chances: 0.6 × 0.5 × 0.6 × 0.8 = 0.144, so 14%.</li><li><code>(1 - chance) ** 8</code> is the chance to have 8 times no.</li><li>1 minus this is the chance to have at least one yes: 71%.</li></ul><p>The numbers are invented. But look: good in each round, and still only one chance of seven. So one \"no\" is normal, and several processes at the same time are better than one.</p><h3>The day itself</h3><ul><li>Try camera, sound and internet 15 minutes before.</li><li>Water, paper, and your CV on the table.</li><li>If you did not understand the question, ask. It is part of the job.</li><li>At the end, ask two real questions: \"How do you measure if the assistant is good?\" \"What went wrong in the last months?\"</li></ul>"
}
],
"begin": "# Write your plan, one work for each day:\ndays = [\"\", \"\", \"\", \"\", \"\"]\nfor i, work in enumerate(days, 1):\n    print(f\"day {i}: {work}\")\n",
"solved": [
{
"h": "<p>You have an interview in 5 days: technical talk and live coding. You have 2 hours per day. What is your plan?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Day 1:</strong> read the offer, their product, their blog. Guess 10 questions.</li><li><strong>Day 2:</strong> your two projects: say the story with a loud voice, and prepare the \"why\" of each decision.</li><li><strong>Day 3:</strong> live coding, 2 tasks with a clock, speaking while you write.</li><li><strong>Day 4:</strong> the practice page, only the weak topics.</li><li><strong>Day 5:</strong> one mock interview, then stop early. Sleep helps more than the last hour.</li></ol>"
}
],
"solution": [
{
"c": "# one work for each day\ndays = [\"company and offer\", \"my two projects\", \"live coding with a clock\", \"weak topics\", \"mock interview, sleep\"]\n# the first day is 1\nfor i, work in enumerate(days, 1):\n    # print the plan\n    print(f\"day {i}: {work}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>day 1: company and offer\nday 2: my two projects\nday 3: live coding with a clock\nday 4: weak topics\nday 5: mock interview, sleep</pre></div></div>"
}
],
"starter": "def chances(rounds):\n    pass\n\ndef processes(p, goal):\n    pass\n\ndef best_round(rounds, plus=0.1):\n    pass\n\n\nrounds = [(\"talk\", 0.6), (\"technical\", 0.5), (\"team\", 0.8)]\nprint(chances(rounds))\nprint(processes(0.2, 0.9))\nprint(best_round(rounds))\n",
"tests": "r = chances([(\"a\", 0.5), (\"b\", 0.5), (\"c\", 0.3)]); assert r is not None, \"chances returns nothing yet.\"\nassert list(r) == [0.5, 0.25, 0.075], f\"Multiply. You have {r}.\"\nassert processes(0.5, 0.75) == 2, f\"Two processes with 50% give exactly 75%. You have {processes(0.5, 0.75)}.\"\nassert processes(0.2, 0.9) == 11 and processes(1, 0.9) == 1, f\"With 20% you need 11 processes for 90%. You have {processes(0.2, 0.9)}.\"\nassert processes(0, 0.5) is None, \"Without a chance, no number is enough. Be careful with a loop without end.\"\nr = best_round([(\"a\", 0.9), (\"b\", 0.3), (\"c\", 0.6)]); assert r == \"b\", f\"0.1 more helps most where the chance is the smallest: 0.3 to 0.4 is one third more. You have {r!r}.\"\nassert best_round([(\"a\", 0.95), (\"b\", 0.95)]) == \"a\" and best_round([(\"a\", 1.0), (\"b\", 0.95)]) == \"b\", \"A chance cannot be over 1.0. If equal, take the first.\"\n",
"practice": [
{
"h": "<ol><li><code>chances(rounds)</code>: <code>rounds</code> is a list of <code>(name, p)</code>. Return the list of the chances to pass this round <strong>and</strong> all before, rounded to 3.</li><li><code>processes(p, goal)</code>: <code>p</code> is the chance of an offer in one process. How many processes do you need, so that the chance of at least one offer is at least <code>goal</code>? If <code>p</code> is 0, return <code>None</code>.</li><li><code>best_round(rounds, plus=0.1)</code>: in which round does practice help most? Try to make <strong>one</strong> round better by <code>plus</code> (not over 1.0), and return the name of the round with the biggest chance at the end. If two differ by less than 0.000000001, take the first.</li></ol>"
}
],
"hints": [
"The chance of <strong>no</strong> offer in n processes is <code>(1 - p) ** n</code>. Count n up until <code>1 - (1 - p) ** n &gt;= goal</code>. A tiny <code>+ 1e-12</code> protects you from rounding.",
"In <code>best_round</code>, calculate the product for each changed round, and keep the best one. Replace it only if the new one is more than <code>1e-9</code> bigger."
],
"quiz": [
{
"q": "Which answer is the weakest?",
"right": "\"It worked well.\"",
"wrong": [
"\"43 of 50 questions were right.\"",
"\"Here I would not use an agent.\""
],
"see": 1,
"why": "They want to know how you measured."
},
{
"q": "You want to use AI in the live coding. What do you do?",
"right": "ask before",
"wrong": [
"use it in secret",
"never speak about it"
],
"see": 2,
"why": "Some companies forbid it, and some want to see it."
},
{
"q": "You did not understand the question. What do you do?",
"right": "ask",
"wrong": [
"answer something else",
"say nothing"
],
"see": 4,
"why": "To ask is a part of the job."
}
],
"summary": [
{
"h": "<p>There are several rounds, and each one has its own question behind it. Prepare for this question.</p><h3>What to remember</h3><ul><li>Say how you measured. \"It worked well\" is the weakest answer.</li><li>Ask before you use AI in a live coding.</li><li>If you do not understand, ask. It is a part of the job.</li></ul>"
}
]
},
"Get the job::Talk in the interview::Explain a concept clearly": {
"level": 3,
"overview": [
{
"h": "<p>\"What is attention?\" You know it. But in the interview you speak for four minutes, jump between things, and stop in the middle.</p><p>A good answer is short and has a fixed form. You can train it like a sport.</p>"
}
],
"course": [
{
"h": "<h3>The form: what, why, how, limit</h3><ol><li><strong>What:</strong> one sentence, without other difficult words.</li><li><strong>Why:</strong> which problem does it solve?</li><li><strong>How:</strong> the idea with one small example.</li><li><strong>Limit:</strong> when does it not work, or what does it cost?</li></ol><p>Then <strong>stop</strong>. They will ask if they want more. This takes about one minute.</p><h3>An example</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>What:   RAG means: before the model answers, we search fitting texts and give them to it.\nWhy:    The model does not know our private documents, and it invents things when it does not know.\nHow:    We cut the documents into parts, and search the best 5 for the question.\n        For &quot;How many holidays do I have?&quot; it finds the page about holidays, and answers from it.\nLimit:  If the search does not find the right page, the answer is wrong too. So I measure the search alone first.</pre></div></div>"
},
{
"h": "<h3>How long is one minute?</h3><p>Most people speak about 130 words in one minute:</p><p><strong>Example: how long is your answer?</strong></p>"
},
{
"c": "answer = \"\"\"RAG means that before the model answers we search fitting texts and give them to it.\nThe model does not know our private documents, so without this it invents. We cut the documents into parts,\nand search the best five for the question. If the search is wrong, the answer is wrong, so I measure the search first.\"\"\"\nwords = len(answer.split())\nprint(words, \"words =\", round(words / 130 * 60), \"seconds\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>58 words = 27 seconds</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>split()</code> cuts the text into words, and <code>len</code> counts them: 58.</li><li>58 / 130 × 60 = 27 seconds.</li><li>This is a good length for a first answer.</li></ul><h3>If you do not know it</h3><p>Say it directly, and show how you think: \"I never used it. I think it is a kind of quantization, because the name contains 4-bit. I would first look at the memory and the quality on my evaluation set.\" This is much better than inventing. They want to know what you do on a day when you do not know something, and this will be most days.</p><h3>If the question is too open</h3><p>\"Tell me about embeddings.\" Ask back, or choose: \"Do you mean how they are trained, or how I use them in a search? I start with the search.\"</p>"
}
],
"begin": "# Write your answer, then say it with a loud voice:\nanswer = {\n    \"what\": \"\",\n    \"why\": \"\",\n    \"how\": \"\",\n    \"limit\": \"\",\n}\ntext = \" \".join(answer.values())\nprint(text)\nprint(round(len(text.split()) / 130 * 60), \"seconds\")\n",
"solved": [
{
"h": "<p>Answer in one minute: \"What is overfitting?\"</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What:</strong> the model learns the training data by heart, and it is bad on new data.</li><li><strong>Why it matters:</strong> the numbers look great during the training, and the product fails.</li><li><strong>How do I see it:</strong> training loss goes down, validation loss goes up. Example: a student who learns the answers, but not the idea.</li><li><strong>What to do, and its limit:</strong> more data, regularization, stop early. Too much of it, and the model learns nothing (underfitting).</li></ol>"
}
],
"solution": [
{
"c": "# four short parts\nanswer = {\n    \"what\": \"The model learns the training data by heart, so it is bad on new data.\",\n    \"why\": \"The training numbers look great, but users only bring new data.\",\n    \"how\": \"I see it when the validation loss goes up while the training loss still goes down.\",\n    \"limit\": \"More data or regularization helps, but too much regularization makes the model too simple.\",\n}\n# join them into one text\ntext = \" \".join(answer.values())\n# read it with a loud voice\nprint(text)\n# people say about 130 words in one minute\nprint(round(len(text.split()) / 130 * 60), \"seconds\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>The model learns the training data by heart, so it is bad on new data. The training numbers look great, but users only bring new data. I see it when the validation loss goes up while the training loss still goes down. More data or regularization helps, but too much regularization makes the model too simple.\n26 seconds</pre></div></div>"
}
],
"starter": "import re\n\ndef seconds(text, speed=130):\n    pass\n\ndef check(answer, hard):\n    pass\n\n\nprint(seconds(\"one two three four five six seven\"))\nprint(check({\"what\": \"Embeddings are latent vectors.\", \"how\": \"Like points on a map.\"}, {\"latent\"}))\n",
"tests": "assert seconds(\"a\") is not None, \"seconds returns nothing yet.\"\nassert seconds(\"w \" * 130) == 60 and seconds(\"w \" * 13) == 6 and seconds(\"\") == 0 and seconds(\"w \" * 100, 200) == 30, \"130 words are 60 seconds.\"\nr = check({\"what\": \"A Latent, latent manifold is a space.\", \"why\": \"\", \"how\": \"Take a map, for example.\"}, {\"latent\", \"manifold\", \"tensor\"}); assert r is not None, \"check returns nothing yet.\"\nassert list(r) == [\"missing: why\", \"missing: limit\", \"hard word: latent\", \"hard word: manifold\"], f\"An empty part is missing. Each hard word counts one time. You have {r}.\"\nG = {\"what\": \"x\", \"why\": \"x\", \"how\": \"Unlikely things and examples\", \"limit\": \"x\"}\nassert list(check(G, set())) == [\"no example\"], f\"'Unlikely' and 'examples' are not the words 'like' and 'example'. You have {check(G, set())}.\"\nG[\"how\"] = \"Like \" + \"w \" * 160; assert list(check(G, set())) == [\"too long\"], f\"164 words need 76 seconds. You have {check(G, set())}.\"\nG[\"how\"] = \"Like \" + \"w \" * 155; assert list(check(G, set())) == [], \"159 words need 73 seconds: fine.\"\nassert \"no example\" not in check({\"what\": \"x\"}, set()), \"If how is absent, say only that it is missing.\"\n",
"practice": [
{
"h": "<ol><li><code>seconds(text, speed=130)</code>: the time to say the text, with <code>speed</code> words per minute, rounded to a whole number.</li><li><code>check(answer, hard)</code>: <code>answer</code> is a dict that can have <code>what</code>, <code>why</code>, <code>how</code>, <code>limit</code>. <code>hard</code> is a set of difficult words (small letters). Return a list of problems, in this order: <code>missing: PART</code> for each absent or empty part (in the order what, why, how, limit), <code>hard word: WORD</code> for each difficult word in the part <code>what</code> (in the order of the text, each one time), <code>no example</code> if <code>how</code> is there but contains neither <code>example</code> nor <code>like</code> as a word, and <code>too long</code> if all parts together need more than 75 seconds.</li></ol>"
}
],
"hints": [
"<code>round(len(text.split()) / speed * 60)</code>.",
"Words: <code>re.findall(r&quot;[a-z]+&quot;, text.lower())</code>.",
"<code>answer.get(part, &quot;&quot;).strip()</code> is empty for an absent part and for an empty one."
],
"quiz": [
{
"q": "What is the form of a good answer?",
"right": "what, why, how, limit",
"wrong": [
"history, formula, joke",
"how, how, how"
],
"see": 0,
"why": "Then stop. They ask if they want more."
},
{
"q": "How many words are about one minute?",
"right": "130",
"wrong": [
"30",
"500"
],
"see": 2,
"why": "Most people speak at about this speed."
},
{
"q": "You do not know the concept. What do you say?",
"right": "\"I never used it\", and how you would find out",
"wrong": [
"an invented answer",
"nothing"
],
"see": 3,
"why": "They want to see how you think."
}
],
"summary": [
{
"h": "<p>A good answer is short and has a form: what, why, how, limit. Then stop.</p><h3>What to remember</h3><ul><li>About 130 words are one minute.</li><li>Give one small example.</li><li>If you do not know: say it, and say how you would find out.</li></ul>"
}
]
},
"Get the job::Talk in the interview::Tell the story of a project": {
"level": 2,
"overview": [
{
"h": "<p>\"Tell me about a project.\" This question comes almost always, and it is the best one for you: you choose the subject.</p><p>Prepare <strong>two</strong> stories: two minutes each, and then the difficult questions that follow.</p>"
}
],
"course": [
{
"h": "<h3>The form of the story</h3><div class=\"scroll\"><table><tr><th>Part</th><th>Time</th><th>Content</th></tr><tr><td>Problem</td><td>20 s</td><td>who had which problem</td></tr><tr><td>What I did</td><td>30 s</td><td>the solution in two sentences, and what was <strong>your</strong> part</td></tr><tr><td>Difficult moment</td><td>40 s</td><td>one decision or error, and how you found the way</td></tr><tr><td>Result</td><td>20 s</td><td>a number, and how you measured it</td></tr><tr><td>Next time</td><td>10 s</td><td>what you would change</td></tr></table></div><p>The difficult moment is the heart. Everybody has a result. The way you think is only visible here.</p><h3>An example</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>Problem:   New students wait on Discord to understand one rule of the school.\nI did:     I built a search that answers from the rules and shows the page. Alone, in three weeks.\nDifficult: The first version found only 60% of the right pages. I looked at 20 errors: the students use\n           other words than the rules. So I added embeddings to the word search.\nResult:    Recall@5 went from 0.60 to 0.90 on 50 real questions.\nNext time: I would write the test questions on the first day, and not in the second week.</pre></div></div>"
},
{
"h": "<h3>Questions that always follow</h3><ul><li>Why this tool, and not another one?</li><li>What was the biggest error?</li><li>What happens with 100 times more users?</li><li>Which part did you do, and which part your team?</li><li>How do you know that it is good?</li></ul><p>For each tool in your project, prepare one sentence: \"I took A and not B, because …\". \"The tutorial used it\" is honest, but then say what you would check today.</p><h3>42 projects as stories</h3><p>The project of the subject was the same for everybody. So do not tell the subject. Tell <strong>your</strong> difficult moment: \"My gradient was right, but the loss jumped. The mileage was not normalized.\"</p><h3>Team, and AI help</h3><p>Say \"I\" for your part, and \"we\" for the team. If an AI wrote much of the code, say it simply, and show that you understand and checked it. An exact answer to the next question is the proof.</p>"
}
],
"begin": "# Write the better story:\nstory = {\n    \"Problem\": \"\",\n    \"I did\": \"\",\n    \"Difficult\": \"\",\n    \"Result\": \"\",\n    \"Next time\": \"\",\n}\nfor part, text in story.items():\n    print(part, \":\", text)\n",
"solved": [
{
"h": "<p>A student says: \"I did a RAG. I used Python and pgvector and Docker. It was difficult but in the end it worked very well.\" Repair this story.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Problem:</strong> absent. Who needs it?</li><li><strong>Tools:</strong> they are at the beginning, but nobody asked. They come later.</li><li><strong>\"Difficult\":</strong> what exactly? Choose <strong>one</strong> moment.</li><li><strong>\"Very well\":</strong> a number, and how it was measured.</li></ol>"
}
],
"solution": [
{
"c": "# five parts, and the difficult one is the most interesting\nstory = [\n    (\"Problem\", \"Our club has 300 pages of notes, and nobody finds anything.\"),\n    (\"I did\", \"I built a search with answers and sources.\"),\n    (\"Difficult\", \"It answered old rules. The date was not in the parts, so I added it, and filtered by year.\"),\n    (\"Result\", \"44 of 50 test questions are right. Before the change it was 31.\"),\n    (\"Next time\", \"I would talk with three users before I start.\"),\n]\n# take each part\nfor part, text in story:\n    # print the story\n    print(f\"{part + ':':11}{text}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Problem:   Our club has 300 pages of notes, and nobody finds anything.\nI did:     I built a search with answers and sources.\nDifficult: It answered old rules. The date was not in the parts, so I added it, and filtered by year.\nResult:    44 of 50 test questions are right. Before the change it was 31.\nNext time: I would talk with three users before I start.</pre></div></div>"
}
],
"starter": "import re\nPARTS = [\"problem\", \"did\", \"difficult\", \"result\", \"next\"]\n\ndef timing(story, speed=130):\n    pass\n\ndef review(story, speed=130):\n    pass\n\n\nstory = {\"problem\": \"Nobody finds the rules.\", \"did\": \"We built a search.\", \"result\": \"It works well.\"}\nprint(timing(story))\nprint(review(story))\n",
"tests": "r = timing({\"problem\": \"w \" * 13, \"result\": \"w \" * 2}); assert r is not None, \"timing returns nothing yet.\"\nassert r == {\"problem\": 6, \"result\": 1, \"total\": 7}, f\"13 words = 6 s, 2 words = 0.9 s, together 15 words = 6.9 s. You have {r}.\"\nr = review({\"problem\": \"Nobody finds rules\", \"did\": \"We built a search, we did\", \"result\": \"It works\"}); assert r is not None, \"review returns nothing yet.\"\nassert list(r) == [\"missing: difficult\", \"missing: next\", \"no number in the result\", \"only we\"], f\"You have {r}.\"\nS = {\"problem\": \"a b c d\", \"did\": \"I built it\", \"difficult\": \"x y z\", \"result\": \"31 to 44\", \"next\": \"talk first now\"}\nassert list(review(S)) == [\"difficult is too short\"], f\"3 of 16 words are 19%. You have {review(S)}.\"\nS[\"difficult\"] = \"x y z we\"; assert list(review(S)) == [], f\"4 of 17 words are enough, and 'I' is there. You have {review(S)}.\"\nS[\"difficult\"] = \"w \" * 320; assert list(review(S)) == [\"too long\"], f\"333 words need 154 seconds. You have {review(S)}.\"\nassert \"only we\" not in review({\"problem\": \"Answers went away\"}), \"'went' and 'away' are not the word 'we'.\"\n",
"practice": [
{
"h": "<p>The parts are <code>problem</code>, <code>did</code>, <code>difficult</code>, <code>result</code>, <code>next</code>.</p><ol><li><code>timing(story, speed=130)</code>: <code>story</code> is a dict part → text. Return a dict part → seconds (rounded) for the parts that are there, and the key <code>total</code>: the seconds of all the words together (rounded one time at the end).</li><li><code>review(story, speed=130)</code>: return a list of problems, in this order: <code>missing: PART</code> (in the order above), <code>no number in the result</code> (if <code>result</code> is there without a digit), <code>too long</code> (total over 150 seconds), <code>difficult is too short</code> (if it is there and has less than 20% of all words), <code>only we</code> (if the whole story contains the word <code>we</code> and never the word <code>I</code>; whole words, <code>We</code> counts too).</li></ol>"
}
],
"hints": [
"<code>len(text.split())</code> for the words. For <code>total</code>, add the words first and round one time.",
"<code>re.search(r&quot;\\bI\\b&quot;, text)</code> finds the word I, and <code>re.search(r&quot;\\bwe\\b&quot;, text, re.I)</code> finds we and We.",
"<code>story.get(part, &quot;&quot;).strip()</code> for absent and empty parts."
],
"quiz": [
{
"q": "What is the heart of the story?",
"right": "the difficult moment",
"wrong": [
"the list of tools",
"the date"
],
"see": 0,
"why": "There, they see the way you think."
},
{
"q": "How do you tell a 42 project?",
"right": "with your own difficult moment",
"wrong": [
"by reading the subject",
"with the grade only"
],
"see": 3,
"why": "The subject was the same for everybody."
},
{
"q": "When do you say \"I\"?",
"right": "for your own part",
"wrong": [
"for the work of the team",
"never"
],
"see": 4,
"why": "Say \"we\" for the team."
}
],
"summary": [
{
"h": "<p>Prepare two projects, two minutes for each. The difficult moment is the heart of the story.</p><h3>What to remember</h3><ul><li>Order: the problem, what you built, the difficult moment, the result with a number.</li><li>Say \"I\" for your part, and \"we\" for the team.</li><li>For a 42 project, tell <strong>your</strong> problem, because the subject is the same for everybody.</li></ul>"
}
]
},
"Get the job::Talk in the interview::Questions about you": {
"level": 2,
"overview": [
{
"h": "<p>\"Tell me about a conflict.\" \"When did you fail?\" These questions are not small talk. They want to see how you behave when something is difficult.</p><p>You do not need 30 answers. You need five true stories that fit many questions.</p>"
}
],
"course": [
{
"h": "<h3>The form: situation, action, result, lesson</h3><ul><li><strong>Situation:</strong> one or two sentences.</li><li><strong>Action:</strong> what <strong>you</strong> did, step by step. This is the biggest part.</li><li><strong>Result:</strong> what happened, if possible with a number.</li><li><strong>Lesson:</strong> what you do differently since then.</li></ul>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>Question:  Tell me about a mistake.\nSituation: In a team project I was responsible for the parser, and I was one week late.\nAction:    I said nothing for three days. Then I showed the team what was done and what was not,\n           and we cut one function. I worked on the rest with another student.\nResult:    We finished two days late, and passed.\nLesson:    Now I say it on the first day when something becomes late.</pre></div></div>"
},
{
"h": "<h3>A real mistake</h3><p>\"I work too much\" is not a mistake, and everybody hears it. Take a real one that is not terrible, where you changed something after it.</p><h3>Five stories, many questions</h3><p><strong>Example: one story for many questions</strong></p>"
},
{
"c": "stories = {\n    \"late parser\": {\"mistake\", \"deadline\", \"team\"},\n    \"learned PyTorch alone\": {\"learning\", \"motivation\"},\n    \"evaluation with angry student\": {\"conflict\", \"feedback\"},\n}\nquestion = \"conflict\"\nprint([name for name, themes in stories.items() if question in themes])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[&#x27;evaluation with angry student&#x27;]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each story has a set of themes.</li><li>We keep the stories that have the theme conflict: only one here.</li><li>With five stories, look if a theme is missing.</li></ul><p>The usual themes: mistake, conflict, deadline, learning something new, feedback, a decision without enough information, a thing that you are proud of.</p><h3>\"Why us?\" and \"Why AI?\"</h3><p>Say one thing that is true only for this company: a product that you tried, an article of their team. For \"Why AI?\", tell a moment: \"My first model predicted a price from 24 lines of code. I wanted to know what is behind the bigger ones.\"</p><h3>Money and contract</h3><p>Look at typical salaries in your city before. If they ask early: \"What range do you have for this role?\" is polite. You do not need to answer at once to an offer. Ask for it in writing, and for two or three days.</p><h3>Your questions to them</h3><p>Prepare four, and ask two. How do you know that a new version is better? Who will help me in the first month? What does a good first half year look like?</p>"
}
],
"begin": "# Write the better story:\nanswer = {\n    \"Situation\": \"\",\n    \"Action\": \"\",\n    \"Result\": \"\",\n    \"Lesson\": \"\",\n}\nfor part, text in answer.items():\n    print(part, \":\", text)\n",
"solved": [
{
"h": "<p>They ask: \"Tell me about a time when you disagreed with somebody.\" You have only the story \"In a group project, I wanted React and the other person wanted plain HTML.\" Make it good.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Not:</strong> \"In the end I was right.\"</li><li><strong>Situation:</strong> two weeks, three pages, the other person did not know React.</li><li><strong>Action:</strong> I asked for their reason. We wrote down what the page must do. I saw that three pages do not need React.</li><li><strong>Result:</strong> plain HTML, finished in 9 days.</li><li><strong>Lesson:</strong> first the needs, then the tool.</li></ol>"
}
],
"solution": [
{
"c": "# four parts, and the other person is not \"stupid\"\nanswer = {\n    \"Situation\": \"Two of us, two weeks, three small pages. I wanted React, my partner wanted plain HTML.\",\n    \"Action\": \"I asked why. They had never used React. We listed what the pages must do, and I saw that HTML was enough.\",\n    \"Result\": \"We finished in 9 days.\",\n    \"Lesson\": \"Since then I write down the needs before I talk about tools.\",\n}\n# take each part\nfor part, text in answer.items():\n    # print the answer\n    print(f\"{part + ':':11}{text}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Situation: Two of us, two weeks, three small pages. I wanted React, my partner wanted plain HTML.\nAction:    I asked why. They had never used React. We listed what the pages must do, and I saw that HTML was enough.\nResult:    We finished in 9 days.\nLesson:    Since then I write down the needs before I talk about tools.</pre></div></div>"
}
],
"starter": "from itertools import combinations\n\ndef best_story(stories, themes, used=()):\n    pass\n\ndef not_covered(stories, themes):\n    pass\n\ndef smallest_set(stories, themes):\n    pass\n\n\nS = {\"late parser\": {\"mistake\", \"deadline\", \"team\"}, \"PyTorch alone\": {\"learning\"}, \"angry student\": {\"conflict\", \"team\"}}\nprint(best_story(S, {\"team\"}))\nprint(not_covered(S, {\"mistake\", \"feedback\"}))\nprint(smallest_set(S, {\"team\", \"learning\"}))\n",
"tests": "S = {\"a\": {\"x\", \"y\", \"z\"}, \"b\": {\"x\"}, \"c\": {\"z\", \"w\"}, \"d\": {\"x\"}, \"e\": {\"y\", \"w\", \"x\", \"q\"}}\nassert best_story(S, {\"x\"}) is not None, \"best_story returns nothing yet.\"\nassert best_story(S, {\"x\"}) == \"b\", f\"a, b, d and e fit. b and d have the fewest themes, and b is first by name. You have {best_story(S, {'x'})!r}.\"\nassert best_story(S, {\"x\"}, [\"b\"]) == \"d\" and best_story(S, {\"x\", \"z\"}) == \"a\", \"Do not take a used story. Two common themes are better than one.\"\nassert best_story(S, {\"k\"}) is None and best_story(S, {\"q\"}, {\"e\"}) is None, \"Without a story that fits: None.\"\nr = not_covered(S, {\"q\", \"k\", \"b2\"}); assert r is not None and list(r) == [\"b2\", \"k\"], f\"You have {r}.\"\nr = smallest_set(S, {\"x\", \"y\", \"z\", \"w\"}); assert r is not None, \"smallest_set returns nothing yet.\"\nassert list(r) == [\"a\", \"c\"], f\"One story is not enough. ['a', 'c'] and others have two: take the first by alphabet. You have {r}.\"\nassert list(smallest_set(S, {\"x\"})) == [\"a\"] and smallest_set(S, {\"x\", \"k\"}) is None and list(smallest_set(S, set())) == [], \"One theme: the first story by alphabet. An impossible theme: None. No themes: an empty list.\"\n",
"practice": [
{
"h": "<ol><li><code>best_story(stories, themes, used=())</code>: <code>stories</code> is a dict name → set of themes. <code>themes</code> is a set of the themes in the question. Return the name of the story with the most themes in common that is not in <code>used</code>. If equal, the story with <strong>fewer</strong> themes in total (you save the others), then by name. Without a common theme: <code>None</code>.</li><li><code>not_covered(stories, themes)</code>: the sorted themes for which you have no story.</li><li><code>smallest_set(stories, themes)</code>: the smallest list of stories that covers all <code>themes</code>. Return the names sorted. If several sets have the same size, the first one by alphabet. If it is impossible: <code>None</code>.</li></ol>"
}
],
"hints": [
"<code>min(fitting, key=lambda n: (-len(stories[n] &amp; themes), len(stories[n]), n))</code>.",
"<code>set().union(*stories.values())</code> are all the themes that you have.",
"Try the sizes 0, 1, 2 …: <code>for size in range(len(stories) + 1): for names in combinations(sorted(stories), size)</code>. The first one that covers everything is the answer."
],
"quiz": [
{
"q": "Which part of the story is the biggest?",
"right": "the action, what you did",
"wrong": [
"the situation",
"the introduction"
],
"see": 0,
"why": "Then the result, and what you learned."
},
{
"q": "They ask about a mistake. What is a good answer?",
"right": "a real one, and what you changed after it",
"wrong": [
"\"I work too much\"",
"\"I never make mistakes\""
],
"see": 1,
"why": "Take a mistake that is not terrible."
},
{
"q": "They give you an offer. When must you answer?",
"right": "after some days, ask for it in writing",
"wrong": [
"at once",
"never"
],
"see": 4,
"why": "Two or three days are normal."
}
],
"summary": [
{
"h": "<p>Prepare five true stories. They fit many questions.</p><h3>What to remember</h3><ul><li>Order: situation, action, result, lesson. The action is the biggest part.</li><li>For a mistake, choose a real one, and say what you changed after it.</li><li>You can ask for some days before you answer an offer.</li></ul>"
}
]
},
"Get the job::Technical rounds::Live coding: text and data": {
"level": 3,
"overview": [
{
"h": "<p>In live coding, somebody watches while you solve a small problem in 30 to 45 minutes. They look less at the last line and more at your way: do you ask, do you test, do you stay calm?</p><p>For AI jobs the problems are often about texts, tokens, search and lists.</p>"
}
],
"course": [
{
"h": "<h3>Six steps, always the same</h3><ol><li><strong>Repeat</strong> the problem in your words. Ask about empty input, size, and equal values.</li><li><strong>One example</strong> by hand, with the result.</li><li><strong>Say the simple way first,</strong> and how slow it is: \"Compare all pairs, O(n²).\"</li><li><strong>Write</strong> it, and speak while you write.</li><li><strong>Test</strong> with your example, and with a strange case.</li><li><strong>Better?</strong> Now talk about speed, and only then change it.</li></ol><p>A simple program that works is better than a clever one that is half finished.</p><h3>Tools that solve many problems</h3><div class=\"scroll\"><table><tr><th>You need</th><th>Use</th></tr><tr><td>seen before? count?</td><td><code>set</code>, <code>dict</code>, <code>Counter</code></td></tr><tr><td>the k biggest</td><td><code>heapq.nlargest</code></td></tr><tr><td>the longest or shortest part of a list</td><td>two positions that move (sliding window)</td></tr><tr><td>remove the oldest</td><td><code>OrderedDict</code>, <code>deque</code></td></tr><tr><td>find in a sorted list</td><td><code>bisect</code></td></tr></table></div><h3>An example: the sliding window</h3><p>The longest part of a list of tokens without a double token:</p><p><strong>Example: the longest part without a double</strong></p>"
},
{
"c": "def longest_unique(tokens):\n    last, start, best = {}, 0, 0\n    for i, token in enumerate(tokens):\n        if token in last and last[token] >= start:\n            start = last[token] + 1\n        last[token] = i\n        best = max(best, i - start + 1)\n    return best\n\nprint(longest_unique(\"the cat saw the dog\".split()))\nprint(longest_unique([]), longest_unique([\"a\", \"a\"]))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>4\n0 1</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>last</code> remembers the last place of each token, and <code>start</code> is the start of the part.</li><li>When we see \"the\" again, <code>start</code> jumps to the place after the first \"the\".</li><li>So the best part is \"cat saw the dog\": 4 tokens.</li><li>An empty list gives 0, and two times the same token gives 1.</li></ul><p>The slow way looks at all parts of the list. This one looks at each token one time: O(n).</p><h3>If you are stuck</h3><p>Say it: \"I see that I need to know the last position of each token, but I do not know yet how to move the start.\" Then the other person can help with a hint. Taking a hint well is a good sign. Ten minutes of silence are not.</p>"
}
],
"begin": "from collections import Counter\n\ndef most_frequent(text, k):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(most_frequent(\"b a b c a\", 2), most_frequent(\"\", 3), most_frequent(\"a\", 0))\n",
"solved": [
{
"h": "<p>\"You have a text of tokens and a limit. Give the k most frequent words. If two are equal, the one that came first.\" Solve it with a loud voice.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Questions:</strong> are capitals different? What if there are fewer than k words?</li><li><strong>Example:</strong> <code>b a b c a</code>, k = 2 → <code>b, a</code> (both 2 times, b came first).</li><li><strong>Simple way:</strong> count with a dict, sort by the count. O(n log n).</li><li><strong>Equal counts:</strong> Python keeps the order of a dict, and the sort is stable. So the first one stays first.</li><li><strong>Test:</strong> the example, an empty text, k = 0.</li></ol>"
}
],
"solution": [
{
"c": "# the tools that we need\nfrom collections import Counter\n\n# k is how many words we want\ndef most_frequent(text, k):\n    # small letters, cut into words, and count\n    count = Counter(text.lower().split())\n    # from the most to the fewest. sorted keeps the order of equal words, so the first\n    # one stays first\n    return sorted(count, key=lambda w: -count[w])[:k]\n\n# a normal case, an empty text, and k = 0\nprint(most_frequent(\"b a b c a\", 2), most_frequent(\"\", 3), most_frequent(\"a\", 0))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[&#x27;b&#x27;, &#x27;a&#x27;] [] []</pre></div></div>"
}
],
"starter": "from collections import OrderedDict\n\ndef top_k(scores, k):\n    pass\n\nclass LRU:\n    def __init__(self, size):\n        self.size = size\n\n    def get(self, key):\n        pass\n\n    def put(self, key, value):\n        pass\n\ndef shortest_part(tokens, wanted):\n    pass\n\n\nprint(top_k([(\"b\", 0.9), (\"a\", 0.9), (\"b\", 0.2), (\"c\", 0.5)], 2))\nprint(shortest_part(\"a x b a c b\".split(), {\"a\", \"b\", \"c\"}))\n",
"tests": "r = top_k([(\"b\", 0.2), (\"a\", 0.9), (\"b\", 0.9), (\"c\", 0.95), (\"a\", 0.1)], 2); assert r is not None, \"top_k returns nothing yet.\"\nassert list(r) == [\"c\", \"a\"], f\"The best score of a and b is 0.9 for both, and a is smaller. You have {r}.\"\nassert list(top_k([(\"a\", 1)], 5)) == [\"a\"] and list(top_k([], 3)) == [] and list(top_k([(\"a\", -2), (\"b\", -1)], 1)) == [\"b\"], \"k can be too big, the list can be empty, and scores can be negative.\"\nc = LRU(2); c.put(\"a\", 1); c.put(\"b\", 2); assert c.get(\"a\") == 1, f\"get('a') should be 1. You have {c.get('a')!r}.\"\nc.put(\"c\", 3); assert c.get(\"b\") is None and c.get(\"a\") == 1 and c.get(\"c\") == 3, \"a was used after b, so b is the oldest and must go.\"\nc.put(\"a\", 9); c.put(\"d\", 4); assert c.get(\"a\") == 9 and c.get(\"c\") is None, \"A put of an old key changes the value and makes it just used. So c must go.\"\nc = LRU(1); c.put(\"x\", 0); assert c.get(\"x\") == 0, \"The value 0 is a real value, and not an absent one.\"\nimport time; c = LRU(20000); s = time.time()\nfor i in range(20000): c.put(i, i)\nfor i in range(20000): c.get(i)\nassert time.time() - s < 3, \"Too slow: do not search through a list at each call.\"\nr = shortest_part(\"a x b a c b\".split(), {\"a\", \"b\", \"c\"}); assert r is not None, \"shortest_part returns nothing yet.\"\nassert tuple(r) == (2, 5), f\"'b a c' and 'a c b' both have 3 tokens. The first one starts at 2. You have {r}.\"\nassert shortest_part([\"a\"], {\"a\", \"b\"}) is None and tuple(shortest_part([\"x\", \"a\"], {\"a\"})) == (1, 2) and tuple(shortest_part([], set())) == (0, 0), \"Look at the special cases in the text.\"\nimport random; g = random.Random(1)\nfor _ in range(60):\n    t = [g.choice(\"abcd\") for _ in range(12)]; w = set(\"abc\"); b = min(((e - s, s, e) for s in range(12) for e in range(s, 13) if w <= set(t[s:e])), default=None); r = shortest_part(t, w)\n    assert (r and tuple(r)) == (b and b[1:]), f\"For {t} the shortest part is {b and b[1:]}. You have {r}.\"\n",
"practice": [
{
"h": "<p>Take a clock: 40 minutes for all three.</p><ol><li><code>top_k(scores, k)</code>: <code>scores</code> is a list of <code>(id, score)</code>. The same id can be there several times: use its <strong>best</strong> score. Return the k best ids. If equal, the smaller id first.</li><li>A class <code>LRU(size)</code>, a cache that forgets what was not used for the longest time. <code>get(key)</code> returns the value or <code>None</code>. <code>put(key, value)</code> saves it. Both make the key \"just used\". With more than <code>size</code> keys, the oldest one is removed. Both must be O(1), so do not search in a list.</li><li><code>shortest_part(tokens, wanted)</code>: the shortest part of the list <code>tokens</code> that contains <strong>all</strong> words of the set <code>wanted</code>. Return <code>(start, end)</code>, with <code>end</code> not included. If several are equally short, the first. If there is none, <code>None</code>. If <code>wanted</code> is empty, <code>(0, 0)</code>.</li></ol>"
}
],
"hints": [
"<code>top_k</code>: first a dict id → best score. Then <code>sorted(best, key=lambda i: (-best[i], i))[:k]</code>.",
"<code>LRU</code>: <code>OrderedDict</code> has <code>move_to_end(key)</code> and <code>popitem(last=False)</code> (removes the oldest).",
"<code>shortest_part</code>: move the end to the right until all words are inside. Then move the start to the right as long as all are still inside. Count the words with a dict."
],
"quiz": [
{
"q": "What do you do first?",
"right": "repeat the problem, and ask questions",
"wrong": [
"write the fastest solution",
"stay silent and think"
],
"see": 0,
"why": "Ask about empty input, size and equal values."
},
{
"q": "You need the 5 biggest numbers of a long list. What do you use?",
"right": "<code>heapq.nlargest</code>",
"wrong": [
"<code>Counter</code>",
"<code>deque</code>"
],
"see": 1,
"why": "It does not sort the full list."
},
{
"q": "You are stuck. What do you do?",
"right": "say what you know, and what is missing",
"wrong": [
"stay silent for ten minutes",
"delete everything"
],
"see": 3,
"why": "Taking a hint well is a good sign."
}
],
"summary": [
{
"h": "<p>They look at the way you work, and not only at the last line. So speak while you think.</p><h3>What to remember</h3><ul><li>Repeat the problem, and ask about empty input, size and equal values.</li><li>Write the simple solution first, test it, then make it better.</li><li>Useful tools: <code>dict</code>, <code>Counter</code>, <code>heapq.nlargest</code>.</li><li>If you are stuck, say what you know and what is missing.</li></ul>"
}
]
},
"Get the job::Technical rounds::Live coding: models from zero": {
"level": 2,
"overview": [
{
"h": "<p>The other type of live coding: \"Write softmax.\" \"Write k-means.\" \"Write one step of attention.\" With NumPy, and without a library that does it for you.</p><p>You wrote all of this in steps 1 to 5. Now you do it with a clock.</p>"
}
],
"course": [
{
"h": "<h3>What they ask often</h3><ul><li>Softmax and cross-entropy, <strong>stable</strong> for big numbers</li><li>One step of gradient descent for a linear or logistic regression</li><li>k-means, or k nearest neighbours</li><li>Attention, with a mask</li><li>Cosine similarity of one vector with many</li><li>Sampling with temperature, top-k or top-p</li></ul><h3>Shapes first</h3><p>Write the shape next to each line as a comment. It finds most errors before you run anything:</p><p><strong>Example: attention with the shapes</strong></p>"
},
{
"c": "import numpy as np\n\ndef attention(q, k, v):                                    # q: (n, d)   k: (m, d)   v: (m, e)\n    scores = q @ k.T / np.sqrt(q.shape[-1])                # (n, m)\n    scores = scores - scores.max(axis=-1, keepdims=True)   # stable\n    weights = np.exp(scores)\n    weights = weights / weights.sum(axis=-1, keepdims=True)  # each row has the sum 1\n    return weights @ v                                     # (n, e)\n\nrng = np.random.default_rng(0)\nprint(attention(rng.normal(size=(2, 4)), rng.normal(size=(3, 4)), rng.normal(size=(3, 5))).shape)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>(2, 5)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>q is (2, 4) and k is (3, 4). So <code>q @ k.T</code> gives the scores: (2, 3).</li><li>We take away the biggest score, so <code>np.exp</code> never gets a number that is too big.</li><li>Each row of the weights has the sum 1.</li><li>(2, 3) @ (3, 5) = (2, 5): one new vector for each question.</li></ul><h3>Say the traps before they ask</h3><ul><li><code>exp(1000)</code> is infinite → subtract the maximum first.</li><li><code>log(0)</code> → calculate the log directly from the scores, and not from the softmax.</li><li>An empty group in k-means → keep the old center.</li><li><code>axis</code> forgotten → the sum goes over everything.</li></ul><h3>Test with a case that you know</h3><p>Softmax of equal numbers gives equal parts. Cross-entropy of a model that knows nothing about 4 classes is ln 4 = 1.386. Say this in the interview: it shows that you check your work.</p>"
}
],
"begin": "import numpy as np\n\ndef cross_entropy(z, y):\n    pass          # write your code here, in place of pass\n\n\n# try it\nprint(round(cross_entropy(np.zeros((2, 4)), np.array([0, 3])), 3))\nprint(cross_entropy(np.array([[1000.0, 0.0]]), np.array([0])))\n",
"solved": [
{
"h": "<p>\"Write the cross-entropy for a batch, from logits. It must work for logits like 1000.\"</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Shapes:</strong> logits (n, c), labels (n,). The result is one number.</li><li><strong>Formula:</strong> −log softmax of the right class = −(z_right − log Σ e^z).</li><li><strong>Stable:</strong> log Σ e^z = m + log Σ e^(z − m), with m the maximum.</li><li><strong>Test:</strong> equal logits with 4 classes → 1.386. Logits [1000, 0] with label 0 → 0.</li></ol>"
}
],
"solution": [
{
"c": "# NumPy, for the arrays\nimport numpy as np\n\n# z: the logits, one row for each example. y: the right classes\ndef cross_entropy(z, y):\n    # the biggest logit of each row\n    m = z.max(axis=1, keepdims=True)\n    # the log of the sum, without e^1000\n    log_sum = m[:, 0] + np.log(np.exp(z - m).sum(axis=1))\n    # minus the logit of the right class, then the mean\n    return float(np.mean(log_sum - z[np.arange(len(z)), y]))\n\n# with equal logits it must be log(4) = 1.386\nprint(round(cross_entropy(np.zeros((2, 4)), np.array([0, 3])), 3))\n# with 1000 it gives 0, not nan\nprint(cross_entropy(np.array([[1000.0, 0.0]]), np.array([0])))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>1.386\n0.0</pre></div></div>"
}
],
"starter": "import numpy as np\n\ndef k_means(x, centers, steps):\n    pass\n\ndef top_p(logits, p):\n    pass\n\ndef nearest(query, vectors, k):\n    pass\n\n\nx = np.array([[0.0, 0.0], [0.0, 1.0], [9.0, 9.0], [9.0, 8.0]])\nprint(k_means(x, np.array([[0.0, 0.0], [5.0, 5.0]]), 3))\nprint(top_p(np.log(np.array([0.5, 0.3, 0.2])), 0.7))\n",
"tests": "import numpy as np\nx = np.array([[0.0], [2.0], [10.0], [12.0]]); c = np.array([[0.0], [3.0], [100.0]]); K = c.copy()\nr = k_means(x, c, 1); assert r is not None, \"k_means returns nothing yet.\"\nassert np.allclose(r[0], [[0], [8], [100]]) and list(r[1]) == [0, 0, 1, 1], f\"After one step the centers are 0, 8 and 100 (no point, so it stays). With these new centers, the point 2 belongs to center 0. You have {r}.\"\nassert np.array_equal(c, K), \"Do not change the centers that you received.\"\nr = k_means(x, c, 5); assert np.allclose(r[0], [[1], [11], [100]]), f\"After 5 steps the centers are 1, 11 and 100. You have {r[0]}.\"\nr = k_means(x, c, 0); assert np.allclose(r[0], K) and list(r[1]) == [0, 1, 1, 1], \"With 0 steps, the centers stay, and there are still labels.\"\nr = top_p(np.log(np.array([0.2, 0.5, 0.3])), 0.6); assert r is not None, \"top_p returns nothing yet.\"\nassert np.allclose(r, [0, 0.625, 0.375]), f\"0.5 is not enough for 0.6, so 0.3 is also kept. Then divide by 0.8. You have {r}.\"\nassert np.allclose(top_p(np.array([1000.0, 0.0, 1000.0]), 0.4), [1, 0, 0]), f\"Two equal tokens with 50%: the first is enough for 0.4. Logits of 1000 must not give nan. You have {top_p(np.array([1000.0, 0.0, 1000.0]), 0.4)}.\"\nassert np.allclose(top_p(np.zeros(4), 1.0), 0.25), \"With p = 1, everything stays.\"\nV = np.array([[0.0, 0.0], [2.0, 0.0], [1.0, 1.0], [-1.0, 0.0], [5.0, 0.0]])\nr = nearest(np.array([3.0, 0.0]), V, 4); assert r is not None, \"nearest returns nothing yet.\"\nassert [int(i) for i in r] == [1, 4, 2, 0], f\"The length does not count, so 1 and 4 are equal. The zero vector has 0 and is better than the opposite one. You have {r}.\"\n",
"practice": [
{
"h": "<p>Take a clock: 40 minutes for all three. Only NumPy.</p><ol><li><code>k_means(x, centers, steps)</code>: <code>x</code> has the shape (n, d), <code>centers</code> (k, d). In each step: give each point to the nearest center (if equal, the first), then each center becomes the mean of its points. A center without points stays. Return <code>(centers, labels)</code>: the centers after all steps, and the labels that belong to <strong>these</strong> centers.</li><li><code>top_p(logits, p)</code>: return the probabilities after top-p. Softmax first. Then keep the smallest number of the most probable tokens whose sum is at least <code>p</code>. The others become 0, and the rest is divided by its sum. If two are equal, the smaller index first.</li><li><code>nearest(query, vectors, k)</code>: the indices of the k vectors with the highest cosine similarity, the best first (if equal, the smaller index). A vector with only zeros has the similarity 0.</li></ol>"
}
],
"hints": [
"All distances: <code>((x[:, None] - centers[None]) ** 2).sum(axis=2)</code> has the shape (n, k). <code>argmin(axis=1)</code> takes the first one.",
"<code>np.argsort(-p, kind=&quot;stable&quot;)</code> keeps the smaller index first. In top-p, a token stays if the sum <strong>before</strong> it is under <code>p</code>.",
"Rounding: compare with <code>p - 1e-12</code>. For the cosine: divide by <code>np.where(n == 0, 1, n)</code>."
],
"quiz": [
{
"q": "What do you write next to each line?",
"right": "the shape",
"wrong": [
"the time",
"your name"
],
"see": 1,
"why": "It finds most errors before you run anything."
},
{
"q": "How do you avoid <code>exp(1000)</code>?",
"right": "subtract the maximum first",
"wrong": [
"use a longer list",
"round the numbers"
],
"see": 2,
"why": "exp(1000) is infinite for the computer."
},
{
"q": "A model knows nothing about 4 classes. What is its cross-entropy?",
"right": "ln 4 = 1.386",
"wrong": [
"0",
"4"
],
"see": 3,
"why": "Use a case that you know as a test."
}
],
"summary": [
{
"h": "<p>Write a small piece of a model with NumPy. The shapes are your best help.</p><h3>What to remember</h3><ul><li>Write the shape next to each line.</li><li>Subtract the maximum before <code>exp</code>.</li><li>Test with a case that you know: 4 classes and no knowledge give ln 4 = 1.386.</li></ul>"
}
]
},
"Get the job::Technical rounds::AI system design": {
"level": 2,
"overview": [
{
"h": "<p>\"Design an assistant that answers questions of our customers.\" You get 45 minutes, a white board, and no right solution.</p><p>They look at how you ask, choose, calculate and measure. Not at how many tools you can name.</p>"
}
],
"course": [
{
"h": "<h3>The road through 45 minutes</h3><div class=\"scroll\"><table><tr><th>Minutes</th><th>What</th></tr><tr><td>5</td><td><strong>Questions:</strong> who uses it, how many, which data, what is a bad answer?</td></tr><tr><td>3</td><td><strong>Goal as numbers:</strong> 90% right, first words in 2 seconds, under 1 cent per question</td></tr><tr><td>10</td><td><strong>The simplest system</strong> from the user to the answer. Draw boxes and arrows</td></tr><tr><td>10</td><td><strong>One part in detail:</strong> usually the search or the tools</td></tr><tr><td>8</td><td><strong>Evaluation:</strong> test questions, what you measure offline and with real users</td></tr><tr><td>6</td><td><strong>What goes wrong:</strong> wrong answer, attack, slow model, private data</td></tr><tr><td>3</td><td><strong>Cost,</strong> and what you would do later</td></tr></table></div><h3>Start simple, and say why you add something</h3><p>\"First: keyword search and one call of the model. If the evaluation shows that people use other words than the documents, I add embeddings.\" This is stronger than starting with five agents.</p><h3>Calculate</h3><p>Numbers make you credible. Round them, and say what you assume:</p><p><strong>Example: the price and the busy hour</strong></p>"
},
{
"c": "questions = 20_000\ntokens_in, tokens_out = 3_000, 300\nprice_in, price_out = 0.50, 2.00\ncost = questions * (tokens_in * price_in + tokens_out * price_out) / 1e6\nprint(f\"{cost:.0f} per day, {100 * cost / questions:.2f} cents per question\")\n\nbusy_hour = 0.15 * questions / 3600\nseconds = 6\nprint(f\"{busy_hour:.2f} questions per second, about {busy_hour * seconds:.0f} at the same time\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>42 per day, 0.21 cents per question\n0.83 questions per second, about 5 at the same time</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>One question: 3000 × 0.5 + 300 × 2 = 2100. × 20,000 questions, / 1,000,000 = 42 per day.</li><li>In the busy hour, we have 15% of the questions: 3000 in 3600 seconds = 0.83 per second.</li><li>One answer takes 6 seconds, so about 5 questions run at the same time.</li></ul><p>Questions at the same time = arriving per second × seconds of one answer. This formula helps in almost each design.</p><h3>Words that they want to hear, with a reason</h3><ul><li><strong>Permissions before the search:</strong> a user may only find documents that they can open.</li><li><strong>\"I do not know\"</strong> is an allowed answer, with a way to a person.</li><li><strong>Smaller model first,</strong> big model only for difficult questions.</li><li><strong>Streaming,</strong> because the first words count for the feeling.</li><li><strong>Log the version</strong> of the prompt, the model and the index with each answer.</li></ul><h3>Typical tasks to practice</h3><p>Assistant for customers. Search over all documents of a company. Agent that repairs simple bugs. Summaries of long calls. Recognizing bad content. For each one, make the whole road one time with a clock.</p>"
}
],
"begin": "calls, minutes, words_per_minute = 2_000, 8, 130\none_call = 30          # seconds for one call, all steps\n\n# write your code here\n",
"solved": [
{
"h": "<p>\"Design a system that summarizes 2,000 recorded calls per day for a support team.\" First 10 minutes.</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Questions:</strong> which language? How long are the calls? Who reads the summary, and when? Is personal data inside?</li><li><strong>Assume:</strong> 8 minutes per call, needed the same evening. So no streaming and no live system: jobs in a queue.</li><li><strong>Simple system:</strong> audio → text → model with a fixed form (problem, solution, open points) → database.</li><li><strong>Check:</strong> JSON Schema. Each point has the time in the call as its source.</li><li><strong>Measure:</strong> 50 calls with summaries from people. Is each open point there? Is something invented?</li><li><strong>Danger:</strong> card numbers in the text. Remove them before the model.</li></ol>"
}
],
"solution": [
{
"c": "# calls per day, minutes of one call, words in one minute\ncalls, minutes, words_per_minute = 2_000, 8, 130\n# one word is about 1.3 tokens\ntokens = calls * minutes * words_per_minute * 1.3\n# the tokens per day\nprint(f\"{tokens / 1e6:.1f} million tokens per day\")\none_call = 30                                   # seconds for one call, all steps\n# all the seconds, in hours, divided by 4 hours\nprint(f\"{calls * one_call / 3600 / 4:.1f} jobs at the same time, to finish in 4 hours\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>2.7 million tokens per day\n4.2 jobs at the same time, to finish in 4 hours</pre></div></div>"
}
],
"starter": "import math\n\ndef cost_per_day(questions, tokens_in, tokens_out, price_in, price_out, cached=0.0):\n    pass\n\ndef at_once(questions, busy, seconds):\n    pass\n\ndef index_size(documents, words, chunk, overlap, dim):\n    pass\n\ndef route(easy, cheap, big, checked=0.0):\n    pass\n\n\nprint(cost_per_day(20_000, 3_000, 300, 0.5, 2.0))\nprint(at_once(20_000, 0.15, 6))\nprint(index_size(100_000, 1_000, 300, 50, 1024))\n",
"tests": "assert cost_per_day(1, 1, 1, 1, 1) is not None, \"cost_per_day returns nothing yet.\"\nassert cost_per_day(20_000, 3_000, 300, 0.5, 2.0) == 42.0 and cost_per_day(20_000, 3_000, 300, 0.5, 2.0, 0.25) == 31.5, f\"Without a cache 42.0, with 25% cached 31.5. You have {cost_per_day(20_000, 3_000, 300, 0.5, 2.0)} and {cost_per_day(20_000, 3_000, 300, 0.5, 2.0, 0.25)}.\"\nassert at_once(20_000, 0.15, 6) == 5 and at_once(36_000, 0.1, 10) == 10 and at_once(36_000, 0.1, 10.5) == 11, f\"0.83 per second × 6 seconds = 5. You have {at_once(20_000, 0.15, 6)}, {at_once(36_000, 0.1, 10)}, {at_once(36_000, 0.1, 10.5)}.\"\nr = index_size(100_000, 1_000, 300, 50, 1024); assert r is not None, \"index_size returns nothing yet.\"\nassert tuple(r) == (400_000, 1.64), f\"Parts start at 0, 250, 500, 750: the one from 750 contains the end. 4 per document. You have {r}.\"\nassert index_size(10, 300, 300, 50, 8)[0] == 10 and index_size(10, 301, 300, 50, 8)[0] == 20 and index_size(10, 100, 300, 50, 8)[0] == 10, \"A document with 300 words is one part, and with 301 words it is two. A short one is still one part.\"\nassert route(0.7, 0.001, 0.02) == 0.007 and route(0.7, 0.001, 0.02, 0.002) == 0.009 and route(1, 0.001, 0.02) == 0.001, f\"0.001 + 0.3 × 0.02 = 0.007. You have {route(0.7, 0.001, 0.02)}.\"\n",
"practice": [
{
"h": "<ol><li><code>cost_per_day(questions, tokens_in, tokens_out, price_in, price_out, cached=0.0)</code>: prices are per million tokens. <code>cached</code> is the part of the questions whose answer comes from a cache and costs nothing. Round to 2.</li><li><code>at_once(questions, busy, seconds)</code>: <code>busy</code> is the part of the questions of a day that comes in the busiest hour. Return how many answers run at the same time, rounded <strong>up</strong> (10.0 stays 10).</li><li><code>index_size(documents, words, chunk, overlap, dim)</code>: each document has <code>words</code> words. It is cut into parts of <code>chunk</code> words, and each next part starts <code>chunk - overlap</code> words later, until the end of the document is inside a part. Each number of a vector needs 4 bytes. Return <code>(number of parts, size in GB rounded to 2)</code>, with 1 GB = 10⁹ bytes.</li><li><code>route(easy, cheap, big, checked=0.0)</code>: all questions go first to the cheap model. The part <code>easy</code> is finished there. The others go to the big model too. A check costs <code>checked</code> for each question. Return the mean price of one question, rounded to 4.</li></ol>"
}
],
"hints": [
"<code>at_once</code>: <code>questions * busy / 3600 * seconds</code>. Use <code>math.ceil(x - 1e-9)</code>, so that a small rounding error does not add one.",
"Parts of one document: 1, plus <code>ceil((words - chunk) / (chunk - overlap))</code> if it is longer than one part.",
"<code>route</code>: <code>cheap + checked + (1 - easy) * big</code>."
],
"quiz": [
{
"q": "What do you do in the first 5 minutes?",
"right": "ask who uses it, and which data there is",
"wrong": [
"name many tools",
"write the code"
],
"see": 0,
"why": "Then say the goal as numbers."
},
{
"q": "What do you draw first?",
"right": "the simplest system",
"wrong": [
"five agents",
"the biggest model"
],
"see": 1,
"why": "Then say why you add something."
},
{
"q": "When do you check the permissions of the user?",
"right": "before the search",
"wrong": [
"after the answer",
"never"
],
"see": 3,
"why": "A user may only find documents that they can open."
}
],
"summary": [
{
"h": "<p>There is no one right solution. They look at how you ask, choose, calculate and measure.</p><h3>What to remember</h3><ul><li>First ask: who uses it, which data, how many requests?</li><li>Draw the simplest system, then add a part only with a reason.</li><li>Check the permissions of the user before the search.</li><li>Say how you measure the quality, the time and the cost.</li></ul>"
}
]
},
"Get the job::Technical rounds::Find the problem in an AI system": {
"level": 2,
"overview": [
{
"h": "<p>\"Our assistant gives wrong answers since Monday. What do you do?\" This question shows quickly who has already run a system.</p><p>The good answer is an order of checks, and not a list of tools.</p>"
}
],
"course": [
{
"h": "<h3>The order</h3><ol><li><strong>Is it true?</strong> Look at 20 real cases. \"Everything is bad\" is often one type of question.</li><li><strong>What changed on Monday?</strong> New documents, a prompt, a model, a library, a new type of user.</li><li><strong>Which part?</strong> Cut the system in the middle, and look at what goes through.</li><li><strong>Repair one thing,</strong> measure, and keep the case as a test.</li></ol><h3>Cut a RAG in the middle</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>question -&gt; [ search ] -&gt; sources -&gt; [ model ] -&gt; answer\n                             ^\n                      look here first</pre></div></div>"
},
{
"h": "<div class=\"scroll\"><table><tr><th>Right text in the sources?</th><th>Answer right?</th><th>So the problem is</th></tr><tr><td>no</td><td>no</td><td>the <strong>search</strong> (or the document is absent)</td></tr><tr><td>yes</td><td>no</td><td>the <strong>answer</strong>: prompt, model, too much text</td></tr><tr><td>no</td><td>yes</td><td>luck, or the model knew it. Be careful</td></tr><tr><td>yes</td><td>yes</td><td>no problem</td></tr></table></div><p><strong>Example: who made the error?</strong></p>"
},
{
"c": "cases = [(False, False), (False, False), (True, False), (True, True), (False, False)]\nsearch = sum(not found and not right for found, right in cases)\nanswer = sum(found and not right for found, right in cases)\nprint(\"search:\", search, \" answer:\", answer)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>search: 3  answer: 1</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each pair says: was the right page found? Was the answer right?</li><li>Not found and wrong: the search has the problem. There are 3.</li><li>Found, but wrong: the answer has the problem. There is 1.</li></ul><p>Here you repair the search first. A better prompt cannot find an absent page.</p><h3>Cut an agent in the middle</h3><p>Read the trace of one failed run from the start, and find the <strong>first</strong> wrong step. All the errors after it are only results of it. Typical first errors: the tool was not described well, the result was too long, the check was absent.</p><h3>Other symptoms</h3><ul><li><strong>Slow:</strong> look at the times of each part before you change the model.</li><li><strong>Expensive:</strong> tokens per question. Often the history grows, or the system repeats a failed call.</li><li><strong>Good in the test, bad in the product:</strong> the test questions are not like the real ones.</li><li><strong>Sometimes good, sometimes bad:</strong> temperature, or two versions at the same time.</li></ul><h3>Say what you do for the user now</h3><p>Before the long search: back to the old version, or a message \"answers can be wrong today\". Interviewers like this sentence, because at work it is the first thing.</p>"
}
],
"begin": "right = {(\"old prompt\", \"old documents\"): 0.92, (\"new prompt\", \"old documents\"): 0.93,\n         (\"old prompt\", \"new documents\"): 0.80, (\"new prompt\", \"new documents\"): 0.81}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Since Monday, the share of bad answers went from 8% to 20%. On Monday: 300 new documents in the index, and a new version of the prompt. How do you find the reason in one hour?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Now:</strong> put the old prompt back. It is one minute, and changes nothing else.</li><li><strong>Measure:</strong> the evaluation set with 4 versions: old/new prompt × old/new documents.</li><li><strong>Read:</strong> only the combination with the new documents is bad. So it is not the prompt.</li><li><strong>Look at the cases:</strong> the new documents are old rules without a date. They come before the right ones.</li><li><strong>Repair:</strong> the date as a field, and a filter. Three of these questions go into the evaluation set.</li></ol>"
}
],
"solution": [
{
"c": "# the four combinations, measured on the same questions\nright = {(\"old prompt\", \"old documents\"): 0.92, (\"new prompt\", \"old documents\"): 0.93,\n         (\"old prompt\", \"new documents\"): 0.80, (\"new prompt\", \"new documents\"): 0.81}\n# change only the prompt\nprompt = right[\"new prompt\", \"old documents\"] - right[\"old prompt\", \"old documents\"]\n# change only the documents\ndocuments = right[\"old prompt\", \"new documents\"] - right[\"old prompt\", \"old documents\"]\n# the documents are the problem\nprint(f\"effect of the prompt: {prompt:+.2f}   effect of the documents: {documents:+.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>effect of the prompt: +0.01   effect of the documents: -0.12</pre></div></div>"
}
],
"starter": "def sort_cases(cases):\n    pass\n\ndef first_wrong(trace):\n    pass\n\ndef reason(results):\n    pass\n\n\nprint(sort_cases([{\"wanted\": \"a\", \"sources\": [\"b\"], \"right\": False}]))\nprint(first_wrong([{\"ok\": True}, {\"ok\": None}, {\"ok\": False}]))\n",
"tests": "C = lambda w, s, r: {\"wanted\": w, \"sources\": s, \"right\": r}\nr = sort_cases([C(\"a\", [\"b\"], False), C(\"a\", [\"b\", \"a\"], False), C(None, [\"b\"], False), C(\"a\", [], True), C(None, [], True), C(\"c\", [], False)]); assert r is not None, \"sort_cases returns nothing yet.\"\nassert r == {\"ok\": 2, \"search\": 2, \"answer\": 1, \"should refuse\": 1}, f\"You have {r}.\"\nassert sort_cases([]) == {\"ok\": 0, \"search\": 0, \"answer\": 0, \"should refuse\": 0}, \"All four names are always there.\"\nS = lambda *v: [{\"ok\": x} for x in v]\nr = first_wrong(S(True, None, True, None, None, False, True, False)); assert r is not None, \"first_wrong returns nothing yet.\"\nassert tuple(r) == (3, 5), f\"Step 2 was still good, step 5 is wrong. So look at steps 3 to 5. You have {r}.\"\nassert tuple(first_wrong(S(None, False))) == (0, 1) and tuple(first_wrong(S(False))) == (0, 0) and tuple(first_wrong(S(True, False))) == (1, 1) and first_wrong(S(True, None)) is None, \"Look at the special cases: no True before, the first step wrong, no False.\"\no, n = \"old\", \"new\"\nr = reason({(o, o, o): 0.92, (n, o, o): 0.91, (o, n, o): 0.8, (o, o, n): 0.85, (n, n, n): 0.5}); assert r == 1, f\"Only the second part is new: the loss is 0.12. You have {r!r}.\"\nassert reason({(o, o): 0.9, (n, o): 0.89, (o, n): 0.95, (n, n): 0.2}) is None, \"0.01 less is not enough, and (new, new) does not say which part it was.\"\n",
"practice": [
{
"h": "<ol><li><code>sort_cases(cases)</code>: each case is a dict <code>wanted</code> (id of the right document, or <code>None</code> if no document has the answer), <code>sources</code> (list of the ids that were found), <code>right</code> (True/False). Return a dict with the numbers for: <code>ok</code>, <code>search</code> (wrong, and the wanted one is not in the sources), <code>answer</code> (wrong, and the wanted one is there), <code>should refuse</code> (wrong, and wanted is <code>None</code>). A right answer is always <code>ok</code>.</li><li><code>first_wrong(trace)</code>: a trace is a list of steps with <code>ok</code>: True, False or <code>None</code> (nobody checked it). Return <code>(from, to)</code>: the first step that can be the wrong one, and the first step that is surely wrong. All steps after the last True <strong>before</strong> the first False are suspicious. Without a False: <code>None</code>.</li><li><code>reason(results)</code>: <code>results</code> is a dict: tuple of versions → part of right answers, like <code>{(&quot;old&quot;, &quot;old&quot;): 0.9, (&quot;new&quot;, &quot;old&quot;): 0.9, …}</code>. All tuples have the same length n, and each entry is <code>&quot;old&quot;</code> or <code>&quot;new&quot;</code>. Look only at the versions where <strong>exactly one</strong> entry is new, and compare with all old. Return the index with the biggest loss, or <code>None</code> if no loss is bigger than 0.02.</li></ol>"
}
],
"hints": [
"In <code>sort_cases</code>, check in this order: right, wanted is <code>None</code>, wanted in the sources.",
"<code>first_wrong</code>: find the first False. Then go back from it while the step before is not True.",
"<code>versions.count(&quot;new&quot;) == 1</code>, and <code>versions.index(&quot;new&quot;)</code> is the place."
],
"quiz": [
{
"q": "\"The answers are wrong since Monday.\" What do you look at first?",
"right": "20 real cases",
"wrong": [
"a new model",
"the price"
],
"see": 0,
"why": "Is it true, and is it one type of question? Then: what changed?"
},
{
"q": "The right text is in the sources, but the answer is wrong. Where is the problem?",
"right": "in the prompt or the model",
"wrong": [
"in the search",
"in the documents"
],
"see": 1,
"why": "The search did its work."
},
{
"q": "An agent fails. Which step do you look for in the trace?",
"right": "the first wrong one",
"wrong": [
"the last one",
"the longest one"
],
"see": 2,
"why": "The errors after it are only its results."
}
],
"summary": [
{
"h": "<p>Follow an order of checks, and do not guess. Cut the system in parts, and find the first part that is wrong.</p><h3>What to remember</h3><ul><li>Look at 20 real cases first. Then ask: what changed?</li><li>The right text is in the sources: the problem is the prompt or the model. It is not there: the problem is the search.</li><li>For an agent, find the first wrong step in the trace.</li></ul>"
}
]
},
"Get the job::Technical rounds::Take-home task": {
"level": 1,
"overview": [
{
"h": "<p>Some companies give you a task for home: \"Here are 50 documents. Build a system that answers questions about them. You have some days.\"</p><p>Most people build many functions. The good ones build few, <strong>measure</strong> them, and explain their decisions.</p>"
}
],
"course": [
{
"h": "<h3>What they look at</h3><ol><li>Does it start with the commands of the README, on another computer?</li><li>Is there an evaluation, and are the numbers honest?</li><li>Are the decisions explained: why this chunk size, why this model?</li><li>Is the code easy to read, and are there some tests?</li><li>Is there a list of what is missing?</li></ol><h3>A plan for 6 hours</h3><p><strong>Example: a plan with the hours</strong></p>"
},
{
"c": "plan = [(\"read the task, 10 questions by hand\", 0.5), (\"simplest system from end to end\", 1.5), (\"evaluation set and script\", 1.0),\n        (\"repair the biggest error, measure again\", 1.5), (\"README\", 1.0), (\"start it in an empty folder\", 0.5)]\nstart = 0\nfor work, hours in plan:\n    print(f\"{start:4.1f} - {start + hours:3.1f} h  {work}\")\n    start += hours"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre> 0.0 - 0.5 h  read the task, 10 questions by hand\n 0.5 - 2.0 h  simplest system from end to end\n 2.0 - 3.0 h  evaluation set and script\n 3.0 - 4.5 h  repair the biggest error, measure again\n 4.5 - 5.5 h  README\n 5.5 - 6.0 h  start it in an empty folder</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>start</code> keeps the time, and we add the hours of each part.</li><li><code>:4.1f</code> writes one decimal, on 4 places.</li><li>The system takes only 1.5 hours. The evaluation and the README have their own time.</li></ul><p>Stop at the time that they said. If you worked longer, write it honestly.</p><h3>The README for the reader</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>1. What it does, and how to start it (3 commands)\n2. Results: a table, before and after\n3. Decisions: chunks of 300 words, because the paragraphs are about 250. Tried 600: recall@5 fell from 0.88 to 0.80\n4. What does not work: questions over two documents\n5. With one more week: reranking, more test questions\n6. Help: which parts an AI wrote, if they ask for it or allow it</pre></div></div>"
},
{
"h": "<h3>A small evaluation is enough</h3><p>20 questions with the right document. Write them <strong>before</strong> you improve the system, and also 3 questions without an answer in the documents. With so few questions, one more right answer changes the result by 5%. Say this too.</p><h3>Protect yourself</h3><p>A task of 4 to 8 hours is normal. If it looks like real work for their product, or needs a week, ask: \"Is there a shorter version, or can we talk about a project that I already have?\"</p>"
}
],
"begin": "# Write your plan: (work, minutes)\nhour = [\n    (\"\", 0),\n]\nprint(sum(minutes for work, minutes in hour), \"minutes\")\n",
"solved": [
{
"h": "<p>You have one hour left. The system works, recall@5 is 0.70, there is no README and no evaluation of the answers. What do you do?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Not</strong> a new search method. If it breaks, you have nothing.</li><li><strong>First 30 minutes:</strong> README with the start commands, the number 0.70, and three examples of errors.</li><li><strong>20 minutes:</strong> judge 20 answers by hand: right or wrong. Write the number.</li><li><strong>Last 10 minutes:</strong> clone it into an empty folder and start it.</li></ol>"
}
],
"solution": [
{
"c": "# what helps the reader the most comes first\nhour = [(\"README: start, number, 3 errors\", 30), (\"judge 20 answers by hand\", 20), (\"clone and start in an empty folder\", 10)]\n# it must be 60\nprint(sum(m for _, m in hour), \"minutes\")\n# take each work\nfor work, m in hour:\n    # print the plan\n    print(f\"{m:3} min  {work}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>60 minutes\n 30 min  README: start, number, 3 errors\n 20 min  judge 20 answers by hand\n 10 min  clone and start in an empty folder</pre></div></div>"
}
],
"starter": "def evaluate(questions, search, answer, k=5):\n    pass\n\n\nquestions = [{\"text\": \"How long is the holiday?\", \"document\": \"d1\", \"words\": [\"25\"]}, {\"text\": \"Who is the king?\", \"document\": None, \"words\": []}]\nprint(evaluate(questions, lambda text: [\"d1\", \"d2\"], lambda text, ids: \"25 days\"))\n",
"tests": "Q = lambda t, d, *w: {\"text\": t, \"document\": d, \"words\": list(w)}\nF = {\"q1\": [\"a\", \"b\"], \"q2\": [\"x\", \"y\", \"b\"], \"q3\": [\"c\"], \"q4\": [\"d\"], \"n1\": [\"a\"], \"n2\": []}; got = []\nA = {\"q1\": \"It is RED and big\", \"q2\": \"blue\", \"q3\": \"green\", \"n1\": \"I DO NOT know.\", \"n2\": \"42\"}\ndef ans(t, ids): got.append((t, list(ids))); return A[t]\nr = evaluate([Q(\"q1\", \"a\", \"red\", \"Big\"), Q(\"q2\", \"b\", \"red\"), Q(\"n1\", None), Q(\"q3\", \"c\", \"green\", \"dark\"), Q(\"q4\", \"d\", \"x\"), Q(\"n2\", None)], F.get, ans, 2); assert r is not None, \"evaluate returns nothing yet.\"\nassert r[\"recall\"] == 0.75, f\"b is on place 3 and k is 2. So 3 of 4 are found. You have {r['recall']}.\"\nassert r[\"right\"] == 0.25, f\"Only q1 contains all its words. You have {r['right']}.\"\nassert r[\"refused\"] == 0.5, f\"n1 refuses, n2 invents. You have {r['refused']}.\"\nassert [tuple(e) for e in r[\"errors\"]] == [(\"q2\", \"search\"), (\"q3\", \"answer\"), (\"q4\", \"answer\"), (\"n2\", \"invented\")], f\"q4 raises an exception: this counts as an empty answer. You have {r['errors']}.\"\nassert (\"q2\", [\"x\", \"y\"]) in got, \"Give only the first k ids to answer.\"\nr = evaluate([Q(\"q1\", \"a\", \"red\")], F.get, ans); assert r[\"refused\"] is None and r[\"recall\"] == 1 and list(r[\"errors\"]) == [], \"Without questions of a kind, the value is None.\"\nr = evaluate([Q(\"n2\", None)], F.get, ans); assert r[\"recall\"] is None and r[\"right\"] is None, \"Without questions with a document, recall and right are None.\"\n",
"practice": [
{
"h": "<p>Write the evaluation that you can use in each take-home task.</p><p>A question is a dict <code>text</code>, <code>document</code> (id, or <code>None</code> = the documents do not contain the answer) and <code>words</code> (list of words that a right answer must contain).</p><p><code>evaluate(questions, search, answer, k=5)</code>: <code>search(text)</code> returns a list of ids. <code>answer(text, ids)</code> receives the first <code>k</code> ids and returns a text. Return a dict:</p><ul><li><code>recall</code>: over the questions with a document: the part where it is in the first <code>k</code></li><li><code>right</code>: over the questions with a document: the part where the answer contains <strong>all</strong> words (capitals do not matter)</li><li><code>refused</code>: over the questions without a document: the part where the answer contains <code>i do not know</code> (capitals do not matter)</li><li><code>errors</code>: list of <code>(text, reason)</code> in the order of the questions. <code>search</code>: wrong, and the document was not found. <code>answer</code>: wrong, and it was found. <code>invented</code>: it should refuse, and did not.</li></ul><p>Round the three parts to 2. If there is no question of a kind, the value is <code>None</code>. If <code>answer</code> raises an exception, take <code>&quot;&quot;</code> as its answer.</p>"
}
],
"hints": [
"Collect three lists of True and False: <code>found</code>, <code>right</code>, <code>refused</code>. At the end: <code>round(sum(x) / len(x), 2) if x else None</code>.",
"<code>all(w.lower() in text.lower() for w in q[&quot;words&quot;])</code>.",
"Put only the call of <code>answer</code> in the <code>try</code>."
],
"quiz": [
{
"q": "What do they look at?",
"right": "an evaluation with honest numbers",
"wrong": [
"the number of functions",
"the most modern tools"
],
"see": 0,
"why": "And that it starts with the commands of the README."
},
{
"q": "When do you write the test questions?",
"right": "before you improve the system",
"wrong": [
"after the last change",
"never"
],
"see": 3,
"why": "Add also questions without an answer."
},
{
"q": "The task needs a full week. What do you do?",
"right": "ask for a shorter version",
"wrong": [
"work day and night",
"say nothing, and stop"
],
"see": 4,
"why": "4 to 8 hours are normal."
}
],
"summary": [
{
"h": "<p>Build a small thing, measure it, and explain your decisions. This is better than many functions.</p><h3>What to remember</h3><ul><li>It must start with the commands of the README.</li><li>Write the test questions before you improve the system.</li><li>Say what does not work, and what you would do next.</li><li>4 to 8 hours are normal. For a full week, ask for a shorter version.</li></ul>"
}
]
},
"Get the job::build::Write your CV for this job": {
"level": 2,
"overview": [
{
"h": "<p>Now you write it: one page, for one type of job. Take a real offer that you like, and keep it open next to you.</p>"
}
],
"course": [
{
"h": "<h3>In one afternoon</h3><ol><li><strong>Collect (30 min):</strong> everything you did, without order: projects, jobs, languages, clubs.</li><li><strong>Choose (20 min):</strong> mark in the offer what they need. Keep only what answers it.</li><li><strong>Write (60 min):</strong> each project in two lines: verb, what, number, tools, link.</li><li><strong>Cut (20 min):</strong> one page. Remove each word that everybody writes: motivated, dynamic, passionate.</li><li><strong>Test (10 min):</strong> give it to a friend for 30 seconds, take it away, and ask: \"What can I do?\"</li></ol><h3>A simple form</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>Lina Haddad\nAI engineer (internship from September), Casablanca\nlina@example.com · github.com/example · demo: rules.example.com\n\nI build search and assistants on top of language models, and I measure them.\n\nPROJECTS\nRules search: answers questions about 1,200 pages of school rules, with the page.\n  86% right on 50 real questions. Python, pgvector, FastAPI, Docker.\nNeural network from zero: detects tumors, 96% on new data, only NumPy.</pre></div></div>"
},
{
"h": "<p>One column and normal letters. Some companies read the CV with a program first, and tables or pictures can confuse it. Copy the text out of your PDF: is the order still right?</p><h3>What not to write</h3><p>Your age, photo or family are not needed in many countries, and in some they are unusual. Look at what is normal where you apply. Never write a passport number or your full address.</p>"
}
],
"begin": "# words now. Write how many you keep in each part:\nnow = {\"intro\": 60, \"projects\": 380, \"work\": 150, \"school\": 90, \"tools\": 60}\nafter = {\"intro\": 0, \"projects\": 0, \"work\": 0, \"school\": 0, \"tools\": 0}\nprint(sum(now.values()), \"->\", sum(after.values()))\n",
"solved": [
{
"h": "<p>Your CV has 740 words and 6 projects. It should have about 400 words. What do you cut?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Projects:</strong> the two that fit the offer get two lines each. Two others get one line. Two go out.</li><li><strong>Tools:</strong> remove those that you cannot explain for two minutes.</li><li><strong>Old things:</strong> one line for the school before.</li></ol>"
}
],
"solution": [
{
"c": "# words before, words after\nparts = {\"intro\": (60, 30), \"projects\": (380, 200), \"work\": (150, 100), \"school\": (90, 40), \"tools\": (60, 30)}\n# the two totals\nprint(\"before:\", sum(a for a, _ in parts.values()), \" after:\", sum(b for _, b in parts.values()))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>before: 740  after: 400</pre></div></div>"
}
],
"starter": "import re\n\ndef check_cv(text, wanted):\n    pass\n\n\ncv = \"\"\"Lina Haddad\nlina@example.com\nI am a motivated developer.\nBuilt a search over 1,200 pages.\"\"\"\nfor problem in check_cv(cv, [\"Python\", \"search\"]) or []:\n    print(problem)\n",
"tests": "G = \"Lina\\nlina@example.com 2\\nGitHub.com/lina\\nBuilt 3 things in Python\\nTrained 2 models\\n96% right, RAG\"\nr = check_cv(G, [\"python\", \"RAG\"]); assert r is not None, \"check_cv returns nothing yet.\"\nassert list(r) == [], f\"This CV is fine for the rules. You have {r}.\"\nr = check_cv(\"Lina\\na@b\\nDynamic and Motivated\\n1 thing\\nstorage\", [\"Python\", \"rag\"]); assert list(r) == [\"no email\", \"no link\", \"few numbers\", \"remove: motivated\", \"remove: dynamic\", \"not mentioned: Python\", \"not mentioned: rag\"], f\"a@b has no point after the @. 'storage' contains 'rag', but it is not the word. You have {r}.\"\nn = len(G.split()); assert list(check_cv(G + \" w\" * (451 - n), [])) == [\"too long\"] and list(check_cv(G + \" w\" * (450 - n), [])) == [], \"Too long is over 450 words. 450 words are still fine.\"\nassert \"few numbers\" in check_cv(\"a@b.co 1\\nhttps://x.y\\n1\\n2\", []), \"The line with the @ does not count.\"\nassert \"not mentioned: C++\" not in check_cv(G + \"\\nC++ and Go\", [\"C++\"]), \"C++ is there. Be careful with \\\\b and signs like +.\"\n",
"practice": [
{
"h": "<p><code>check_cv(text, wanted)</code>: <code>wanted</code> is a list of words of the offer. Return a list of problems, in this order:</p><ul><li><code>too long</code> if there are more than 450 words</li><li><code>no email</code> if there is no word like <code>name@site.com</code></li><li><code>no link</code> if there is neither <code>github.com/</code> nor <code>https://</code> (capitals do not matter)</li><li><code>few numbers</code> if fewer than 3 lines contain a digit. Lines with an <code>@</code> do not count</li><li><code>remove: WORD</code> for each of <code>motivated</code>, <code>dynamic</code>, <code>passionate</code>, <code>hardworking</code> that is there (whole words, in this order, capitals do not matter)</li><li><code>not mentioned: WORD</code> for each wanted word that is not in the text (whole words, capitals do not matter, in the order of <code>wanted</code>)</li></ul><p>When it works, put the text of your own CV in it.</p>"
}
],
"hints": [
"Email: <code>re.search(r&quot;\\S+@\\S+\\.\\w+&quot;, text)</code>.",
"For whole words with signs like <code>C++</code>: <code>re.search(r&quot;(?&lt;!\\w)&quot; + re.escape(word) + r&quot;(?!\\w)&quot;, text, re.I)</code>.",
"Lines: <code>[l for l in text.split(&quot;\\n&quot;) if &quot;@&quot; not in l and re.search(r&quot;\\d&quot;, l)]</code>."
],
"quiz": [
{
"q": "Which words do you cut?",
"right": "motivated, dynamic, passionate",
"wrong": [
"the names of the tools",
"your numbers"
],
"see": 0,
"why": "Everybody writes them, and they prove nothing."
},
{
"q": "Why do you use one column and normal letters?",
"right": "a program sometimes reads the CV first",
"wrong": [
"it is cheaper to print",
"it looks longer"
],
"see": 1,
"why": "Tables and pictures can confuse it."
},
{
"q": "What do you never write in a CV?",
"right": "your passport number",
"wrong": [
"your email",
"your city"
],
"see": 2,
"why": "And your full address is not needed."
}
],
"summary": [
{
"h": "<p>One page, for one type of job, with a real offer open next to you.</p><h3>What to remember</h3><ul><li>Use the words of the offer, if they are true for you.</li><li>Cut the words that prove nothing, like \"motivated\".</li><li>One column and normal letters, because a program can read it first.</li><li>Never write your passport number.</li></ul>"
}
]
},
"Get the job::build::Prepare two projects to show": {
"level": 2,
"overview": [
{
"h": "<p>Choose the two projects that you will talk about in <strong>every</strong> interview. Make them ready: they start, they have numbers, and you know the reason for each decision.</p>"
}
],
"course": [
{
"h": "<h3>Which two?</h3><ul><li>One that is near the job: RAG, an agent, your product.</li><li>One that shows that you understand the base: the multilayer perceptron from zero is perfect.</li></ul><h3>Make the repository ready</h3><ol><li>Clone it into an empty folder, and follow your own README. Repair what does not work.</li><li>First screen: what it does, a picture, the result.</li><li>Search for keys in the whole history, and not only in the last version. A key that was public one time must be replaced.</li><li>Remove dead files. Give the important functions a short test.</li></ol><h3>Write the page of decisions</h3><p>For each project, one page only for you:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>Decision            Why                              What else was possible      How I checked\nchunks of 300       paragraphs are about 250 words   600, by title              recall@5: 0.88 and 0.80\npgvector            one database is enough           own vector database         20 ms with 40,000 parts\nsmall model         answers in 2 s                   big model: 6 s, +3% right  50 questions</pre></div></div>"
},
{
"h": "<p>This page answers most of the \"why\" questions.</p><h3>A demo that cannot fail</h3><p>Internet and models fail on the wrong day. Prepare a video of 60 seconds, and three questions that you tested this morning. Also show <strong>one</strong> case that does not work, and explain it. This builds trust.</p>"
}
],
"begin": "answer = \"\"          # write what you say\nprint(answer)\n",
"solved": [
{
"h": "<p>In the interview they ask: \"Why pgvector and not a special vector database?\" You took it because a tutorial used it. What do you say?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Honest start:</strong> \"At the beginning because I knew Postgres.\"</li><li><strong>Then the reason that you know today:</strong> 40,000 parts, one database to run, filters by user in the same query.</li><li><strong>The border:</strong> \"With many millions of vectors or much writing, I would measure again.\"</li></ol>"
}
],
"solution": [
{
"c": "# the truth, then a number, then the limit of your choice\nanswer = [\"At the beginning, because I already knew Postgres.\",\n          \"For 40,000 parts it needs 20 ms, and I can filter by user in the same query.\",\n          \"With many millions of vectors I would measure again.\"]\n# say it as one answer\nprint(\" \".join(answer))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>At the beginning, because I already knew Postgres. For 40,000 parts it needs 20 ms, and I can filter by user in the same query. With many millions of vectors I would measure again.</pre></div></div>"
}
],
"starter": "import re\n\ndef ready(project):\n    pass\n\n\nprint(ready({\"files\": {\"README.md\": \"My project\"}, \"decisions\": []}))\n",
"tests": "D = [{\"what\": \"a\", \"why\": \"b\", \"checked\": \"c\"}] * 3; W = \"word \" * 30\nr = ready({\"files\": {\"README.md\": W + \"```text\\nrun\\n``` 86%\"}, \"decisions\": D}); assert r is not None, \"ready returns nothing yet.\"\nassert r == {\"score\": 5, \"todo\": []}, f\"Everything is there. You have {r}.\"\nr = ready({\"files\": {\"b.py\": \"k='sk-\" + \"a1\" * 8 + \"'\", \"a.env\": \"key-\" + \"Z\" * 20, \"c.py\": \"sk-short\"}, \"decisions\": D[:2]}); assert r[\"score\"] == 0 and list(r[\"todo\"]) == [\"write the README\", \"add the start commands\", \"add a result\", \"remove the key in a.env\", \"remove the key in b.py\", \"explain your decisions\"], f\"You have {r}.\"\nr = ready({\"files\": {\"README.md\": W + \"recall 0.88 version 3\"}, \"decisions\": D + [{\"what\": \"x\", \"why\": \"y\", \"checked\": \" \"}]}); assert r[\"score\"] == 3 and list(r[\"todo\"]) == [\"add the start commands\", \"explain your decisions\"], f\"0.88 is a result. One decision was not checked. You have {r}.\"\nassert \"add a result\" in ready({\"files\": {\"README.md\": W + \"version 3 of 2027\"}, \"decisions\": D})[\"todo\"], \"3 and 2027 are not results.\"\n",
"practice": [
{
"h": "<p><code>ready(project)</code>: a project is a dict:</p><ul><li><code>files</code>: dict path → text</li><li><code>decisions</code>: list of dicts <code>what</code>, <code>why</code>, <code>checked</code></li></ul><p>Return a dict: <code>score</code> (points, 0 to 5) and <code>todo</code> (list of texts, in this order). One point for each:</p><ol><li><code>README.md</code> is there and has at least 30 words. Else: <code>write the README</code></li><li>the README has a code block (three `<code> </code> `<code> signs in a row). Else: </code>add the start commands`</li><li>the README has a number with <code>%</code> or a number like <code>0.88</code>. Else: <code>add a result</code></li><li>no file contains a key: <code>sk-</code> or <code>key-</code> followed by at least 16 letters or digits. Else: <code>remove the key in PATH</code> for each such file (sorted)</li><li>at least 3 decisions, and each has a <code>why</code> and a <code>checked</code> that are not empty. Else: <code>explain your decisions</code></li></ol>"
}
],
"hints": [
"Result: <code>re.search(r&quot;\\d\\s?%|\\b0\\.\\d+&quot;, readme)</code>.",
"Key: <code>re.search(r&quot;\\b(?:sk|key)-[A-Za-z0-9]{16,}&quot;, text)</code>.",
"<code>(d.get(&quot;why&quot;) or &quot;&quot;).strip()</code> is empty for an absent and for an empty reason."
],
"quiz": [
{
"q": "Which two projects do you choose?",
"right": "one near the job, and one that shows the base",
"wrong": [
"the two newest ones",
"the two with the most code"
],
"see": 0,
"why": "For example a RAG, and the network from zero."
},
{
"q": "Where do you search for keys?",
"right": "in the full history of git",
"wrong": [
"only in the last version",
"only in the README"
],
"see": 1,
"why": "A key that was public one time must be replaced."
},
{
"q": "Internet does not work on the day. What saves you?",
"right": "a video of the demo",
"wrong": [
"a new project",
"an excuse"
],
"see": 3,
"why": "Prepare 60 seconds, and three tested questions."
}
],
"summary": [
{
"h": "<p>Two projects that start, that have numbers, and where you know the reason for each decision.</p><h3>What to remember</h3><ul><li>One near the job, and one that shows that you know the base.</li><li>Search for keys in the full history of git.</li><li>Keep a video of the demo, for the day without internet.</li></ul>"
}
]
},
"Get the job::build::Practice the questions on every topic": {
"level": 2,
"overview": [
{
"h": "<p>The page <a href=\"interview.html\">Practice the interview</a> has 120 questions in 12 topics. Here you make a plan with it: 20 minutes each day, for two weeks.</p>"
}
],
"course": [
{
"h": "<h3>How to use the page</h3><ol><li>Read the question. <strong>Speak</strong> your answer with a loud voice, or write it. One to two minutes.</li><li>Only then open the points of a good answer.</li><li>Tick honestly what you said. Half said is not said.</li><li>Read the good answer, and say it again in your words.</li><li>If you missed much, open the lesson.</li></ol><p>Reading the answers without speaking feels good, but it trains only reading.</p><h3>Weak first</h3><p>The page shows new questions first, and then those with the fewest points. In <strong>Mock interview</strong>, you get 8 mixed questions with a clock.</p><h3>Record yourself</h3><p>Use the recorder of your phone for three answers per week. Listen: is the first sentence already the answer? How often do you say \"ehm\"? It is not nice, and it works.</p><h3>Two weeks</h3><p><strong>Example: two weeks of practice</strong></p>"
},
{
"c": "topics = [\"language models\", \"prompts\", \"RAG\", \"agents\", \"evaluation\", \"machine learning\", \"deep learning\", \"Python\", \"production\",\n          \"system design\", \"using AI\", \"about you\"]\nfor day in range(1, 15):\n    if day % 7 == 0:\n        print(f\"day {day:2}: mock interview\")\n    else:\n        i = day - 1 - day // 7\n        print(f\"day {day:2}: {topics[i]}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>day  1: language models\nday  2: prompts\nday  3: RAG\nday  4: agents\nday  5: evaluation\nday  6: machine learning\nday  7: mock interview\nday  8: deep learning\nday  9: Python\nday 10: production\nday 11: system design\nday 12: using AI\nday 13: about you\nday 14: mock interview</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>day % 7 == 0</code> is True on the days 7 and 14: these are for the mock interview.</li><li><code>day // 7</code> is the number of mock interviews before. We subtract it, so no topic is lost.</li><li>12 topics and 2 interviews make 14 days.</li></ul><h3>The answers are not a law</h3><p>Technology changes, and for many questions there are several good answers. Learn the <strong>points</strong>, and not the sentences. If you know a better reason, use yours.</p>"
}
],
"begin": "known = {\"RAG\": 0.80, \"agents\": 0.45, \"evaluation\": 0.50, \"deep learning\": 0.40}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Your points: RAG 80%, agents 45%, evaluation 50%, deep learning 40%. The offer is for a RAG and agent team. What do you practice first?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Not only the lowest:</strong> deep learning has 40%, but this team asks little about it.</li><li><strong>Weight:</strong> how often will it be asked? Agents and evaluation: often.</li><li><strong>So:</strong> gap × weight. Agents first, then evaluation, then RAG or deep learning.</li></ol>"
}
],
"solution": [
{
"c": "# how good you are, from 0 to 1\nknown = {\"RAG\": 0.80, \"agents\": 0.45, \"evaluation\": 0.50, \"deep learning\": 0.40}\n# how important the topic is for this offer\nweight = {\"RAG\": 3, \"agents\": 3, \"evaluation\": 3, \"deep learning\": 1}\n# what is absent × how important it is, the biggest first\nfor t in sorted(known, key=lambda t: -(1 - known[t]) * weight[t]):\n    # start at the top of the list\n    print(f\"{t:14} {(1 - known[t]) * weight[t]:.2f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>agents         1.65\nevaluation     1.50\ndeep learning  0.60\nRAG            0.60</pre></div></div>"
}
],
"starter": "def next_topics(known, weight, n=3):\n    pass\n\ndef schedule(topics, days):\n    pass\n\n\nprint(next_topics({\"RAG\": 0.8, \"agents\": 0.45}, {\"RAG\": 3, \"agents\": 3, \"Python\": 2}))\nprint(schedule([\"RAG\", \"agents\"], 8))\n",
"tests": "r = next_topics({\"a\": 0.5, \"b\": 0.5, \"c\": 1.0, \"d\": 0.0}, {\"a\": 2, \"b\": 2, \"e\": 1.5, \"c\": 9}, 4); assert r is not None, \"next_topics returns nothing yet.\"\nassert list(r) == [\"e\", \"a\", \"b\", \"d\"], f\"e was never practiced: 1.5. a, b and d have 1.0. c is known. You have {r}.\"\nassert list(next_topics({}, {}, 2)) == [], \"Without topics, the list is empty.\"\nr = schedule([\"x\", \"y\", \"z\"], 9); assert r is not None, \"schedule returns nothing yet.\"\nassert list(r) == [\"x\", \"y\", \"z\", \"x\", \"y\", \"z\", \"mock interview\", \"x\", \"y\"], f\"The mock interview does not use a topic. You have {r}.\"\nassert list(schedule([\"x\", \"y\"], 8))[7] == \"x\" and list(schedule([\"x\"], 0)) == [], \"After day 7, continue with the next topic.\"\n",
"practice": [
{
"h": "<ol><li><code>next_topics(known, weight, n=3)</code>: <code>known</code> is a dict topic → part of the points (0 to 1). A topic in <code>weight</code> without an entry in <code>known</code> was never practiced (0). Return the n topics with the biggest <code>(1 - known) × weight</code>, the biggest first (if equal, by name). Topics that are not in <code>weight</code> have the weight 1.</li><li><code>schedule(topics, days)</code>: return a list of <code>days</code> texts. Each 7th day (day 7, 14, …) is <code>mock interview</code>. The other days take the topics in order, and start again from the first at the end.</li></ol>"
}
],
"hints": [
"All topics: <code>set(known) | set(weight)</code>.",
"The rounding of <code>1 - 0.9</code> is not exact. Use <code>round(..., 9)</code> in the sort key.",
"<code>cycle</code> from <code>itertools</code> gives the topics again and again: <code>next(it)</code>."
],
"quiz": [
{
"q": "What do you do before you open the good answer?",
"right": "speak your own answer",
"wrong": [
"read all the points",
"go to the next question"
],
"see": 0,
"why": "Reading alone trains only reading."
},
{
"q": "Which questions come first on the page?",
"right": "new ones, and then the weak ones",
"wrong": [
"the easy ones",
"always the same ones"
],
"see": 1,
"why": "So you work where it helps the most."
},
{
"q": "What do you learn by heart?",
"right": "the points, not the sentences",
"wrong": [
"each sentence",
"nothing"
],
"see": 4,
"why": "If you know a better reason, use yours."
}
],
"summary": [
{
"h": "<p>Practice 20 minutes each day for two weeks, and say your answers aloud.</p><h3>What to remember</h3><ul><li>Speak first, and then open the good answer.</li><li>Learn the points, and not the sentences.</li><li>Repeat the weak questions more often.</li></ul>"
}
]
},
"Get the job::build::Do a mock interview with a person": {
"level": 2,
"overview": [
{
"h": "<p>A page cannot look at you with a strange face. A person can. Do <strong>at least two</strong> mock interviews before the first real one, and also be the interviewer one time.</p>"
}
],
"course": [
{
"h": "<h3>Who?</h3><p>A friend from 42, somebody who already works, a group on Discord. The person does not need to know AI: the points of the practice page tell them what to listen for.</p><h3>45 minutes</h3><div class=\"scroll\"><table><tr><th>Minutes</th><th>What</th></tr><tr><td>5</td><td>Tell me about yourself</td></tr><tr><td>10</td><td>One project, with questions \"why?\"</td></tr><tr><td>15</td><td>5 questions from the practice page</td></tr><tr><td>5</td><td>Your questions to the company</td></tr><tr><td>10</td><td>Feedback</td></tr></table></div><p>Stay in the role until the end. No \"wait, I start again\": in the real one you cannot do it either.</p><h3>Good feedback</h3><p>The interviewer writes during the talk, and says after it:</p><ul><li><strong>one thing to keep:</strong> \"Your first sentence was always the answer.\"</li><li><strong>one thing to change:</strong> \"When you did not know it, you spoke very fast.\"</li><li><strong>one moment</strong> where they did not understand you</li></ul><p>Marks from 1 to 4 for four things: clear, correct, honest when you do not know, questions back.</p><h3>Being the interviewer</h3><p>You see quickly how long two minutes of a bad answer are. You learn more from this side than you think.</p><h3>The first two minutes</h3><p>\"Tell me about yourself\" is the start of almost every interview. Today, yesterday, tomorrow:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>Today:      I am a student at 42, and I build assistants on top of language models.\nYesterday:  I came from web development. My last project searches 1,200 pages of rules, and I measured it.\nTomorrow:   I am looking for a team where I can put such systems in front of real users. That is why I am here.</pre></div></div>"
}
],
"begin": "marks = {\"clear\": [2, 2, 3], \"correct\": [3, 3, 4], \"honest\": [4, 4, 4], \"questions back\": [1, 1, 1]}\n\n# write your code here\n",
"solved": [
{
"h": "<p>The feedback of three mock interviews: clear 2, 2, 3; correct 3, 3, 4; honest 4, 4, 4; questions back 1, 1, 1. What do you train?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Means:</strong> clear 2.3, correct 3.3, honest 4, questions 1.</li><li><strong>Which one moves?</strong> Clear and correct become better. Questions back does not move at all.</li><li><strong>So:</strong> train the questions back. Before each answer, ask one question or say one assumption. Only this, in the next mock interview.</li></ol>"
}
],
"solution": [
{
"c": "# the marks of the three interviews\nmarks = {\"clear\": [2, 2, 3], \"correct\": [3, 3, 4], \"honest\": [4, 4, 4], \"questions back\": [1, 1, 1]}\n# take each quality\nfor name, m in marks.items():\n    # the mean, and the change from the first to the last. \"Questions back\" is the\n    # lowest, and it does not move\n    print(f\"{name:15} mean {sum(m) / len(m):.1f}   change {m[-1] - m[0]:+d}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>clear           mean 2.3   change +1\ncorrect         mean 3.3   change +1\nhonest          mean 4.0   change +0\nquestions back  mean 1.0   change +0</pre></div></div>"
}
],
"starter": "def summary(interviews):\n    pass\n\ndef train_next(interviews):\n    pass\n\ndef fair(speaking):\n    pass\n\n\nmarks = [{\"clear\": 2, \"correct\": 3}, {\"clear\": 3, \"correct\": 3}]\nprint(summary(marks))\nprint(train_next(marks))\nprint(fair([(\"other\", 20), (\"me\", 90), (\"me\", 30), (\"other\", 10), (\"me\", 50)]))\n",
"tests": "I = [{\"a\": 2, \"b\": 1}, {\"a\": 2, \"c\": 2}, {\"a\": 3, \"b\": 4, \"c\": 2}]\nr = summary(I); assert r is not None, \"summary returns nothing yet.\"\nassert {k: tuple(v) for k, v in r.items()} == {\"a\": (2.3, 1), \"b\": (2.5, 3), \"c\": (2.0, 0)}, f\"b has only two marks. You have {r}.\"\nassert train_next(I) == \"c\" and train_next([]) is None, f\"c has the lowest mean. You have {train_next(I)!r}.\"\nassert train_next([{\"x\": 1, \"y\": 2, \"b\": 2}, {\"x\": 3, \"y\": 2, \"b\": 2}]) == \"b\", \"All means are 2. y and b do not change, x went up. So b is first.\"\nr = fair([(\"other\", 20), (\"me\", 90), (\"me\", 30), (\"other\", 10), (\"me\", 50)]); assert r is not None, \"fair returns nothing yet.\"\nassert tuple(r) == (0.85, 120), f\"170 of 200 seconds. The two turns of 90 and 30 are one. You have {r}.\"\nassert tuple(fair([])) == (0, 0) and tuple(fair([(\"other\", 5)])) == (0, 0), \"Without time, or without your time: (0, 0).\"\n",
"practice": [
{
"h": "<ol><li><code>summary(interviews)</code>: a list of dicts name → mark (1 to 4), in the order of time. A name can be absent in some. Return a dict name → <code>(mean rounded to 1, last mark - first mark)</code>.</li><li><code>train_next(interviews)</code>: the name with the lowest mean (not rounded). If equal, the one with the smaller change. If also equal, by name. Without interviews: <code>None</code>.</li><li><code>fair(speaking)</code>: <code>speaking</code> is a list of <code>(who, seconds)</code>, with <code>&quot;me&quot;</code> and <code>&quot;other&quot;</code>. Return the part of the time that you spoke, rounded to 2, and the length of your longest turn (turns of <code>&quot;me&quot;</code> that follow each other count together): <code>(part, longest)</code>. Without time: <code>(0, 0)</code>.</li></ol>"
}
],
"hints": [
"Collect the marks: <code>marks.setdefault(name, []).append(mark)</code>.",
"<code>min(marks, key=lambda n: (mean, change, n))</code>.",
"Keep a <code>run</code> for the turn: add if it is you, else set it back to 0. After each step: <code>longest = max(longest, run)</code>."
],
"quiz": [
{
"q": "Must the person know AI?",
"right": "no, the page tells them what to listen for",
"wrong": [
"yes, always",
"yes, they must work in AI"
],
"see": 0,
"why": "A friend is enough."
},
{
"q": "You made a mistake in the middle. What do you do?",
"right": "continue",
"wrong": [
"start again",
"stop the interview"
],
"see": 1,
"why": "In the real one, you cannot start again."
},
{
"q": "What does good feedback have?",
"right": "one thing to keep, and one thing to change",
"wrong": [
"only \"it was good\"",
"a list of 50 mistakes"
],
"see": 2,
"why": "And one moment that they did not understand."
}
],
"summary": [
{
"h": "<p>A person shows you what a page cannot. Do at least two before the first real interview.</p><h3>What to remember</h3><ul><li>A friend is enough. They do not need to know AI.</li><li>After a mistake, continue.</li><li>Good feedback: one thing to keep, one thing to change, and one moment that was not clear.</li></ul>"
}
]
},
"Get the job::build::Apply and learn from each answer": {
"level": 2,
"overview": [
{
"h": "<p>The last step of the course is outside of the course: you apply. Also if you feel that you are not ready. Almost nobody feels ready.</p><p>Each interview gives you a list of real questions. No page has a better one.</p>"
}
],
"course": [
{
"h": "<h3>In the hour after the interview</h3><p>Write down, before you forget:</p><ol><li>each question that they asked</li><li>where you were strong, and where you stopped</li><li>what they told you about their work</li><li>what is next, and when</li></ol><p>Then put the questions where you stopped into your own list, and learn only these.</p><h3>A short message on the same day</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>Hello Sara, thank you for the talk today. The part about wrong sources was interesting:\nI tried a filter by date in my project after it, and 3 more questions are right.\nI look forward to the next step. Lina</pre></div></div>"
},
{
"h": "<h3>If the answer is no</h3><p>Ask one time, politely: \"What should I learn to be a better fit?\" Some answer, and this is gold. Then look at your numbers from the lesson \"Find and apply\", and change <strong>one</strong> thing.</p><p>A no is about one job on one day. It is not a mark for you.</p><h3>If the answer is yes</h3><p>Read the contract calmly. Compare: what will I learn, who helps me, how do they measure quality, money, place. For the first job, the people from whom you learn count a lot.</p><h3>Stay awake</h3><p><strong>Example: hours in one week</strong></p>"
},
{
"c": "week = {\"build something small\": 3, \"read one paper or article\": 1, \"practice questions\": 1, \"help somebody\": 1}\nprint(sum(week.values()), \"hours per week\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>6 hours per week</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>week.values()</code> gives the hours: 3, 1, 1 and 1.</li><li>The sum is 6 hours. This is less than one hour each day.</li><li>Half of it is for building, because you learn the most there.</li></ul><p>Tools change every month. The base stays: data, evaluation, clear thinking. You have it now.</p>"
}
],
"begin": "# asked, weak\nlog = {\"evaluation\": (4, 3), \"generators\": (1, 1), \"about yourself\": (4, 0)}\n\n# write your code here\n",
"solved": [
{
"h": "<p>After 4 interviews your list shows: \"How do you evaluate?\" 4 times (weak 3 times), \"Python generators\" 1 time (weak), \"Tell me about yourself\" 4 times (good). What do you do this week?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Often and weak:</strong> evaluation. 3 weak answers.</li><li><strong>Rare and weak:</strong> generators, 15 minutes are enough.</li><li><strong>Good:</strong> leave it.</li><li><strong>So:</strong> one evening for evaluation: write your own story with numbers, and say it 5 times.</li></ol>"
}
],
"solution": [
{
"c": "# asked, weak\nlog = {\"evaluation\": (4, 3), \"generators\": (1, 1), \"about yourself\": (4, 0)}\n# the most weak answers first\nfor q, (asked, weak) in sorted(log.items(), key=lambda x: -x[1][1]):\n    # start with evaluation\n    print(f\"{q:16} asked {asked}, weak {weak}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>evaluation       asked 4, weak 3\ngenerators       asked 1, weak 1\nabout yourself   asked 4, weak 0</pre></div></div>"
}
],
"starter": "def learn_next(interviews, n=3):\n    pass\n\ndef decide(offers, weights):\n    pass\n\n\nlog = [[(\"evaluation\", False), (\"yourself\", True)], [(\"evaluation\", False), (\"generators\", False)]]\nprint(learn_next(log))\nprint(decide({\"Blue\": {\"learning\": 5, \"money\": 2}, \"Red\": {\"learning\": 2, \"money\": 5}}, {\"learning\": 3, \"money\": 1}))\n",
"tests": "L = [[(\"a\", False), (\"b\", False), (\"c\", True)], [(\"a\", False), (\"b\", True), (\"d\", False)], [(\"a\", True), (\"b\", True), (\"d\", True), (\"e\", False)], [(\"a\", False), (\"c\", True)]]\nr = learn_next(L, 5); assert r is not None, \"learn_next returns nothing yet.\"\nassert list(r) == [\"a\", \"d\", \"e\"], f\"a: 3 weak. b: the last two were good, so it is learned. c was never weak. d was asked 2 times, e 1 time. You have {r}.\"\nassert list(learn_next(L, 1)) == [\"a\"] and list(learn_next([], 3)) == [], \"Return at most n questions.\"\nO = {\"b\": {\"x\": 3, \"y\": 3}, \"a\": {\"x\": 3, \"y\": 3}, \"c\": {\"x\": 1, \"y\": 5}, \"d\": {\"x\": 5, \"y\": 1}}\nassert decide(O, {\"x\": 1, \"y\": 3}) is not None, \"decide returns nothing yet.\"\nassert decide(O, {\"x\": 1, \"y\": 3}) == \"c\", f\"c: 1 + 15 = 16. y is the most important, and d has a 1 there. You have {decide(O, {'x': 1, 'y': 3})!r}.\"\nassert decide(O, {\"x\": 2, \"y\": 2}) == \"a\", \"x and y are both the most important, so c and d are out. a and b are equal.\"\nassert decide({\"c\": {\"x\": 1}}, {\"x\": 1}) is None and decide({}, {\"x\": 1}) is None, \"No offer is left: None.\"\n",
"practice": [
{
"h": "<ol><li><code>learn_next(interviews, n=3)</code>: each interview is a list of <code>(question, good)</code>. Return the n questions with the most weak answers (at least 1), the most first. If equal, the one that was asked more often, then by name. A question whose <strong>last two</strong> answers were good is learned: leave it out.</li><li><code>decide(offers, weights)</code>: <code>offers</code> is a dict name → dict of marks (1 to 5). The value of an offer is Σ mark × weight. An offer with a mark of 1 in a thing with the biggest weight is out. Return the name of the best offer (if equal, by name), or <code>None</code>.</li></ol>"
}
],
"hints": [
"Collect all answers of each question in order: <code>answers.setdefault(q, []).append(good)</code>.",
"Learned: <code>len(a) &gt;= 2 and a[-1] and a[-2]</code>. Weak: <code>a.count(False)</code>.",
"<code>top = max(weights.values())</code>, and an offer is out if <code>any(marks[k] == 1 for k, w in weights.items() if w == top)</code>."
],
"quiz": [
{
"q": "When do you write down the questions of the interview?",
"right": "in the hour after it",
"wrong": [
"after one month",
"never"
],
"see": 0,
"why": "Then learn the ones where you stopped."
},
{
"q": "The answer is no. What do you ask?",
"right": "\"What should I learn to be a better fit?\"",
"wrong": [
"\"Why are you wrong?\"",
"nothing, never"
],
"see": 2,
"why": "Ask one time, politely."
},
{
"q": "What counts a lot in the first job?",
"right": "the people from whom you learn",
"wrong": [
"the size of the office",
"the name of the title"
],
"see": 3,
"why": "And read the contract calmly."
}
],
"summary": [
{
"h": "<p>Apply before you feel ready. Each interview gives you real questions to learn from.</p><h3>What to remember</h3><ul><li>Write down the questions in the hour after it.</li><li>After a no, ask one time, politely: \"What should I learn to be a better fit?\"</li><li>In the first job, the people who teach you count a lot.</li></ul>"
}
]
}
});
