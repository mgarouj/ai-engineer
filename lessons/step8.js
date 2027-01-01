// Made by build.py from step8/*.md. Edit those files, not this one.
Object.assign(LESSONS, {
"Your own AI product::Serving AI::Choosing a model: quality, speed, cost": {
"level": 2,
"overview": [
{
"h": "<p>There are hundreds of models. The biggest one is not always the right one: it is slower and more expensive.</p><p>Choose with <strong>your</strong> tasks: the cheapest and fastest model that is good enough.</p>"
}
],
"course": [
{
"h": "<h3>Four questions</h3><ol><li><strong>Quality:</strong> how many of <em>my</em> test cases does it solve? (Not only a public ranking.)</li><li><strong>Speed:</strong> time to the first token, and tokens per second.</li><li><strong>Cost:</strong> euros per question, and not only per token.</li><li><strong>Conditions:</strong> license, private data, languages (Arabic? Darija?), size of the context.</li></ol><h3>By API, or on your own machine?</h3><div class=\"scroll\"><table><tr><th></th><th>API of a company</th><th>Open model on your GPU</th></tr><tr><td>Start</td><td>minutes</td><td>days</td></tr><tr><td>Price</td><td>for each token</td><td>for the machine, also at night</td></tr><tr><td>Data</td><td>leaves your server</td><td>stays with you</td></tr><tr><td>Biggest models</td><td>yes</td><td>difficult</td></tr><tr><td>Good for</td><td>few or changing requests</td><td>many regular requests, private data</td></tr></table></div><h3>Which ones are never useful?</h3><p>A model is <strong>dominated</strong> if another one is at least as good in everything, and better in something. Remove those first:</p><p><strong>Example: remove the bad models</strong></p>"
},
{
"c": "models = {\n    \"small\": (0.71, 0.4, 0.2),\n    \"medium\": (0.86, 0.9, 1.1),\n    \"old\": (0.80, 1.5, 2.0),\n    \"large\": (0.92, 2.6, 9.0),\n}\n\ndef dominates(a, b):\n    good = a[0] >= b[0] and a[1] <= b[1] and a[2] <= b[2]\n    return good and a != b\n\nfor name, m in models.items():\n    winner = [n for n, o in models.items() if dominates(o, m)]\n    print(f\"{name:7} {m}\", f\"<- worse than {winner[0]}\" if winner else \"\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>small   (0.71, 0.4, 0.2)\nmedium  (0.86, 0.9, 1.1)\nold     (0.8, 1.5, 2.0) &lt;- worse than medium\nlarge   (0.92, 2.6, 9.0)</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each model has three numbers: quality, seconds and price. More quality is better. Less time and less price is better.</li><li><code>a != b</code> is there so that a model does not beat itself.</li><li>medium beats old in everything: 0.86 &gt; 0.80, 0.9 &lt; 1.5 and 1.1 &lt; 2.0. So we can forget old.</li></ul><p>Between the others, there is no \"best\" one. It depends on your limits.</p><h3>Two models together</h3><p>Send easy questions to the small one, and difficult ones to the large one. Or: the small one tries first, and if a check fails, the large one repeats. This is a <strong>cascade</strong>.</p>"
}
],
"begin": "small, large, accepted = 0.2, 9.0, 0.75\n\n# write your code here\n",
"solved": [
{
"h": "<p>The small model costs 0.2 and is accepted by the check in 75% of the cases. Else the large one (9.0) answers too. What is the average cost for 1,000 questions, against only the large one?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Everybody pays the small one:</strong> 0.2.</li><li><strong>25% pay the large one too:</strong> 0.25 × 9.0 = 2.25.</li><li><strong>Sum:</strong> 2.45, against 9.0. It is 3.7 times cheaper.</li><li><strong>Condition:</strong> the check must be good. If it accepts bad answers, you save money and lose users.</li></ol>"
}
],
"solution": [
{
"c": "# the two costs, and how often the small model is enough\nsmall, large, accepted = 0.2, 9.0, 0.75\n# the small one always answers, the large one only in 25% of the cases\ncascade = small + (1 - accepted) * large\n# 2.45 against 9.0\nprint(round(cascade, 2), f\"-> {large / cascade:.1f} times cheaper than only the large one\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>2.45 -&gt; 3.7 times cheaper than only the large one</pre></div></div>"
}
],
"starter": "def useful(models):\n    pass\n\ndef choose(models, min_quality, max_seconds):\n    pass\n\ndef cascade(models, first, second, accepted):\n    pass\n\n\nmodels = {\n    \"small\": {\"quality\": 0.71, \"seconds\": 0.4, \"cost\": 0.2},\n    \"medium\": {\"quality\": 0.86, \"seconds\": 0.9, \"cost\": 1.1},\n    \"old\": {\"quality\": 0.80, \"seconds\": 1.5, \"cost\": 2.0},\n}\nprint(useful(models), choose(models, 0.8, 2))\n",
"tests": "import math\ndef m(q, s, c): return {\"quality\": q, \"seconds\": s, \"cost\": c}\nM = {\"small\": m(.71, .4, .2), \"medium\": m(.86, .9, 1.1), \"old\": m(.8, 1.5, 2.0), \"large\": m(.92, 2.6, 9.0), \"twin\": m(.86, .9, 1.1), \"slow\": m(.92, 2.7, 9.0)}\nr = useful(M); assert r is not None, \"useful returns nothing yet.\"\nassert list(r) == [\"large\", \"medium\", \"small\", \"twin\"], f\"old is worse than medium, slow is worse than large (only in time), and medium and twin are equal, so both stay. You have {r}.\"\nc = choose(M, .8, 2); assert c is not None, \"choose returns nothing for a quality of 0.8 and 2 seconds.\"\nassert c == \"medium\" and choose(M, .92, 2.6) == \"large\" and choose(M, .5, 1) == \"small\", f\"The limits are included, and medium comes before twin by name. You have {c}.\"\nassert choose(M, .99, 9) is None and choose({}, 0, 9) is None, \"If no model respects the limits, return None.\"\nassert choose({\"a\": m(.8, 1, 1), \"b\": m(.9, 1, 1)}, .5, 2) == \"b\", \"With the same cost, take the better quality.\"\nk = cascade(M, \"small\", \"large\", .75); assert k is not None, \"cascade returns nothing yet.\"\nassert math.isclose(k[\"cost\"], 2.45) and math.isclose(k[\"seconds\"], 1.05), f\"Cost: 0.2 + 0.25 × 9 = 2.45. Seconds: 0.4 + 0.25 × 2.6 = 1.05. You have {k}.\"\nassert math.isclose(cascade(M, \"small\", \"large\", 1)[\"cost\"], .2), \"If everything is accepted, only the first model is paid.\"\n",
"practice": [
{
"h": "<p><code>models</code> is a dict name → <code>{&quot;quality&quot;, &quot;seconds&quot;, &quot;cost&quot;}</code>.</p><ol><li><code>useful(models)</code>: the sorted names of the models that are <strong>not</strong> dominated. Two models with exactly the same numbers do not dominate each other.</li><li><code>choose(models, min_quality, max_seconds)</code>: the cheapest model that respects both limits (equal is good). If two have the same cost: the better quality, then the name. If none: <code>None</code>.</li><li><code>cascade(models, first, second, accepted)</code>: a dict with the average <code>cost</code> and <code>seconds</code> if <code>first</code> always answers, and <code>second</code> answers too when the check does not accept (<code>accepted</code> = part of the accepted answers).</li></ol>"
}
],
"hints": [
"<code>any(dominates(other, mine) for other in models.values())</code>. A model does not dominate itself, because nothing is strictly better.",
"<code>min(good, key=lambda n: (cost, -quality, n), default=None)</code>.",
"<code>first + (1 - accepted) * second</code>, for the cost and for the time."
],
"quiz": [
{
"q": "How do you choose a model?",
"right": "test it on your own tasks",
"wrong": [
"take the first one of a public ranking",
"take the biggest one"
],
"see": 0,
"why": "The cheapest and fastest model that is good enough is the right one."
},
{
"q": "When is a model dominated?",
"right": "another one is as good in everything, and better in something",
"wrong": [
"it is small",
"it is not the most expensive"
],
"see": 2,
"why": "Remove such a model first."
},
{
"q": "What is a cascade?",
"right": "the small model tries first, and the large one repeats if a check fails",
"wrong": [
"two models write the same answer together",
"the model is trained two times"
],
"see": 3,
"why": "So you pay the large one only when you need it."
}
],
"summary": [
{
"h": "<p>The right model is the cheapest and fastest one that is good enough for your tasks.</p><h3>What to remember</h3><ul><li>Test on your own tasks, and not only with public lists.</li><li>Remove each model that is worse than another one in everything.</li><li>Cascade: the small model tries first, and the large one helps only if a check fails.</li></ul>"
}
]
},
"Your own AI product::Serving AI::FastAPI": {
"level": 2,
"overview": [
{
"h": "<p>Your Python code must be a service that your React app can call. <strong>FastAPI</strong> makes a web API from normal Python functions with types.</p><p>If you know NestJS, you will see the same ideas: routes, validation, dependencies.</p>"
}
],
"course": [
{
"h": "<h3>A route</h3><p><strong>Example 1: a route that checks its data</strong></p>"
},
{
"c": "from fastapi import FastAPI\nfrom fastapi.testclient import TestClient\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass Question(BaseModel):\n    text: str = Field(min_length=1, max_length=500)\n\nclass Answer(BaseModel):\n    text: str\n    words: int\n\n@app.post(\"/ask\")\ndef ask(question: Question) -> Answer:\n    return Answer(text=question.text.upper(), words=len(question.text.split()))\n\nclient = TestClient(app)\ngood = client.post(\"/ask\", json={\"text\": \"hello world\"})\nprint(good.status_code, good.json())\nbad = client.post(\"/ask\", json={\"text\": \"\"})\nprint(bad.status_code, bad.json()[\"detail\"][0][\"msg\"])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>200 {&#x27;text&#x27;: &#x27;HELLO WORLD&#x27;, &#x27;words&#x27;: 2}\n422 String should have at least 1 character</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>@app.post(&quot;/ask&quot;)</code> says: this function answers a POST request on <code>/ask</code>.</li><li><code>Question</code> describes the body. FastAPI reads the JSON and checks it.</li><li>The first request is good: 200, with the answer as JSON.</li><li>The second one has an empty text: 422, with the reason.</li></ul><p>A wrong body gets the code <strong>422</strong> automatically: your function is not even called. <code>TestClient</code> calls the app directly, without a real server.</p><h3>Compare with NestJS</h3><div class=\"scroll\"><table><tr><th>NestJS</th><th>FastAPI</th></tr><tr><td><code>@Post(&quot;ask&quot;)</code> in a controller</td><td><code>@app.post(&quot;/ask&quot;)</code> on a function</td></tr><tr><td>DTO + class-validator</td><td>Pydantic model</td></tr><tr><td>provider / injection</td><td><code>Depends(...)</code></td></tr><tr><td>Swagger module</td><td><code>/docs</code>, already there</td></tr></table></div><h3>Give the model as a dependency</h3><p>Do not load the model inside the route: it takes seconds. Load it one time at the start. And with <code>Depends</code>, a test can replace it:</p><p><strong>Example 2: give the model to the route</strong></p>"
},
{
"c": "from fastapi import Depends, FastAPI, HTTPException\nfrom fastapi.testclient import TestClient\n\napp = FastAPI()\n\ndef get_model():\n    raise RuntimeError(\"no real model in this page\")\n\n@app.get(\"/ask\")\ndef ask(q: str, model=Depends(get_model)):\n    try:\n        return {\"answer\": model(q)}\n    except TimeoutError:\n        raise HTTPException(503, \"The model does not answer. Try again in a minute.\")\n\napp.dependency_overrides[get_model] = lambda: (lambda q: \"answer to \" + q)\nprint(TestClient(app).get(\"/ask\", params={\"q\": \"hi\"}).json())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>{&#x27;answer&#x27;: &#x27;answer to hi&#x27;}</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>Depends(get_model)</code> says: call <code>get_model</code> and give me its result.</li><li><code>dependency_overrides</code> replaces it with a small function, so we can test without a real model.</li><li><code>params={&quot;q&quot;: &quot;hi&quot;}</code> puts <code>?q=hi</code> in the address.</li><li>If the model is too slow, the user gets a 503 with a clear message.</li></ul><h3><code>def</code> or <code>async def</code>?</h3><p>A call to a model takes seconds. With <code>async def</code>, use only libraries with <code>await</code> (like <code>httpx.AsyncClient</code>). If you call something slow <strong>without</strong> <code>await</code> inside <code>async def</code>, the full server waits! In a normal <code>def</code>, FastAPI uses another thread, so it is safe.</p><h3>Start it</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>pip install &quot;fastapi[standard]&quot;\nfastapi dev main.py          # for you, restarts after each change\nfastapi run main.py          # for real use</pre></div></div>"
}
],
"begin": "# Write the number of the status:\nstatus = {\n    \"the text is absent\": 0,\n    \"wrong key\": 0,\n    \"no document 99\": 0,\n    \"too many requests\": 0,\n    \"the model does not answer\": 0,\n}\nprint(status)\n",
"solved": [
{
"h": "<p>Which status code?</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>1. the text is absent in the body      2. the key of the user is wrong      3. the document 99 does not exist\n4. the user asked 100 times in a minute      5. the server of the model does not answer</pre></div></div>"
}
],
"plan": [
{
"h": "<ol><li><strong>4xx = the error of the client,</strong> 5xx = the error of the server.</li><li><strong>1:</strong> 422, automatically. <strong>2:</strong> 401. <strong>3:</strong> 404. <strong>4:</strong> 429.</li><li><strong>5:</strong> the client did nothing wrong, so 503 (or 504 for a timeout).</li><li><strong>Why is it important?</strong> The client tries again after 429 and 503, but not after 422.</li></ol>"
}
],
"solution": [
{
"c": "# the case, and its status\nfor case, status in {\"absent text\": 422, \"wrong key\": 401, \"no document 99\": 404, \"too many requests\": 429, \"model is down\": 503}.items():\n    # 400 to 499: the client must change something. 500 and more: the server has the\n    # problem\n    print(f\"{status} {case:20} {'client' if status < 500 else 'server'}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>422 absent text          client\n401 wrong key            client\n404 no document 99       client\n429 too many requests    client\n503 model is down        server</pre></div></div>"
}
],
"starter": "from fastapi import Depends, FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\ndef get_model():\n    return lambda question: \"I am only an example. \" * 3\n\n\n# write your routes here\n",
"tests": "from fastapi.testclient import TestClient\nassert \"get_model\" in globals() and \"app\" in globals(), \"Keep the names app and get_model.\"\ndef boom(e):\n    def f(q): raise e\n    return f\nc = TestClient(app)\ndef use(f): app.dependency_overrides[get_model] = lambda: f\nr = c.get(\"/health\"); assert r.status_code == 200, f\"GET /health does not work yet: the code is {r.status_code}.\"\nassert r.json() == {\"status\": \"ok\"}, f\"You have {r.json()}.\"\ngot = []; use(lambda q: got.append(q) or \"one  two three\"); r = c.post(\"/ask\", json={\"question\": \"  hello  \"}); assert r.status_code == 200, f\"POST /ask gives the code {r.status_code}: {r.text[:200]}. Use Depends(get_model).\"\nassert r.json() == {\"answer\": \"one  two three\", \"cut\": False}, f\"Nothing is cut, so the text does not change. You have {r.json()}.\"\nassert got == [\"hello\"], f\"Give the question without the spaces at the ends. The model received {got}.\"\nr = c.post(\"/ask\", json={\"question\": \"hello\", \"max_words\": 2}); assert r.json() == {\"answer\": \"one two\", \"cut\": True}, f\"With max_words = 2: 'one two', and cut is true. You have {r.json()}.\"\nassert c.post(\"/ask\", json={\"question\": \"hello\", \"max_words\": 3}).json()[\"cut\"] is False, \"Exactly 3 words fit in max_words = 3.\"\nn = len(got)\nfor b in ({}, {\"question\": \"a\"}, {\"question\": \"  a      \"}, {\"question\": \"x\" * 301}, {\"question\": \"hello\", \"max_words\": 0}, {\"question\": \"hello\", \"max_words\": 201}, {\"question\": \"hello\", \"max_words\": \"many\"}): assert c.post(\"/ask\", json=b).status_code == 422, f\"The body {str(b)[:60]} should give 422.\"\nassert len(got) == n, \"The model must not be called for a wrong body.\"\nuse(lambda q: \" \".join([\"w\"] * 60)); assert len(c.post(\"/ask\", json={\"question\": \"hello\"}).json()[\"answer\"].split()) == 50, \"Without max_words, the limit is 50.\"\nuse(boom(TimeoutError())); assert c.post(\"/ask\", json={\"question\": \"hello\"}).status_code == 503, \"A TimeoutError of the model should give 503.\"\nuse(boom(ValueError(\"bad words\"))); r = c.post(\"/ask\", json={\"question\": \"hello\"}); assert r.status_code == 400 and r.json()[\"detail\"] == \"bad words\", f\"A ValueError should give 400 with its message. You have {r.status_code}.\"\nr = c.get(\"/answers/2\"); assert r.status_code == 200 and r.json() == {\"question\": \"hello\", \"answer\": \"one two\"}, f\"Answer 2 is 'one two'. You have {r.status_code} {r.text[:100]}.\"\nassert c.get(\"/answers/5\").status_code == 404 and c.get(\"/answers/0\").status_code == 404 and c.get(\"/answers/-1\").status_code == 404 and c.get(\"/answers/4\").status_code == 200, \"Only 4 answers were good. 0, -1 and 5 should give 404.\"\nassert c.get(\"/answers/abc\").status_code == 422, \"The number has the type int, so 'abc' gives 422.\"\n",
"practice": [
{
"h": "<p>Complete the app. Do not change the name of <code>get_model</code>.</p><ul><li><code>GET /health</code> → <code>{&quot;status&quot;: &quot;ok&quot;}</code>.</li><li><code>POST /ask</code> with the body <code>{&quot;question&quot;: text, &quot;max_words&quot;: number}</code>. <code>question</code>: 3 to 300 characters after the spaces at the ends are removed. <code>max_words</code>: 1 to 200, and 50 if it is absent.</li></ul><p>  - The model is <code>model(question)</code>, and gives a text. Return <code>{&quot;answer&quot;: …, &quot;cut&quot;: true/false}</code>: at most <code>max_words</code> words (joined with one space), and <code>cut</code> says if words were removed. If nothing is cut, the text stays exactly the same.   - <code>TimeoutError</code> of the model → 503. <code>ValueError</code> → 400 with its message as <code>detail</code>.</p><ul><li><code>GET /answers/{number}</code>: the answers of this app are saved with the numbers 1, 2, 3… Return <code>{&quot;question&quot;, &quot;answer&quot;}</code>, or 404. Errors are not saved.</li></ul>"
}
],
"hints": [
"<code>Field(min_length=3, max_length=300)</code> counts the spaces too. With <code>Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=300)]</code> from pydantic, they are removed first.",
"<code>answers = []</code> outside of the functions, and <code>if not 1 &lt;= number &lt;= len(answers): raise HTTPException(404)</code>.",
"Return simple dicts: FastAPI makes the JSON."
],
"real": [
{
"h": "<p><strong>In this page:</strong> the real FastAPI, but without a network. <code>TestClient</code> calls your app directly.</p><ol><li><code>pip install &quot;fastapi[standard]&quot;</code></li><li>Put your app in <code>main.py</code>, and write <code>fastapi dev main.py</code>.</li><li>Open <code>http://127.0.0.1:8000/docs</code>. FastAPI made this page from your types. Send a good request there, and then a wrong one to see the code 422.</li><li>In a second terminal, call it like a real client: <code>curl http://127.0.0.1:8000/health</code></li></ol>"
}
],
"quiz": [
{
"q": "The body of a request is wrong. What does FastAPI do?",
"right": "it answers 422, and does not call your function",
"wrong": [
"it calls your function with <code>None</code>",
"it stops the server"
],
"see": 0,
"why": "The check comes from the types of your Pydantic model."
},
{
"q": "Why do you give the model with <code>Depends</code>?",
"right": "a test can replace it",
"wrong": [
"the model answers better",
"it loads the model for each request"
],
"see": 2,
"why": "And you load the real one only one time, at the start."
},
{
"q": "You call something slow without <code>await</code> inside <code>async def</code>. What happens?",
"right": "the full server waits",
"wrong": [
"only this user waits",
"nothing"
],
"see": 3,
"why": "In a normal <code>def</code>, FastAPI uses another thread."
}
],
"summary": [
{
"h": "<p>FastAPI makes a web API from Python functions with types. The types check the requests for you.</p><h3>What to remember</h3><ul><li>A wrong body gives 422, and your function is not called.</li><li><code>Depends</code> gives the model to the function, so a test can replace it. Load the model one time.</li><li>In <code>async def</code>, never do something slow without <code>await</code>. Else the full server waits.</li></ul>"
}
]
},
"Your own AI product::Serving AI::Streaming responses": {
"level": 2,
"overview": [
{
"h": "<p>A long answer takes 10 seconds. If the user sees nothing during this time, they leave.</p><p>With <strong>streaming</strong>, you send each piece as soon as it exists. The text appears word by word, like in ChatGPT.</p>"
}
],
"course": [
{
"h": "<h3>A generator</h3><p>In Python, <code>yield</code> gives one piece and continues later. This is exactly what we need:</p><p><strong>Example: send the answer piece by piece</strong></p>"
},
{
"c": "from fastapi import FastAPI\nfrom fastapi.responses import StreamingResponse\nfrom fastapi.testclient import TestClient\n\napp = FastAPI()\n\ndef words():\n    for w in (\"The \", \"price \", \"is \", \"5 \", \"euros.\"):\n        yield w\n\n@app.get(\"/ask\")\ndef ask():\n    return StreamingResponse(words(), media_type=\"text/plain\")\n\nprint(TestClient(app).get(\"/ask\").text)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>The price is 5 euros.</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>yield</code> gives one word, and then the function continues.</li><li><code>StreamingResponse</code> sends each word when it is ready.</li><li>The test reads everything at the end, so we see the full sentence. A browser would see word after word.</li></ul><h3>Server-sent events (SSE)</h3><p>Plain text cannot say \"this is the end\" or \"there was an error\". <strong>SSE</strong> is a simple format for messages. Each message has lines <code>data: …</code> and ends with an <strong>empty line</strong>:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>data: {&quot;text&quot;: &quot;The &quot;}\n\ndata: {&quot;text&quot;: &quot;price &quot;}\n\nevent: done\ndata: {&quot;tokens&quot;: 5}</pre></div></div>"
},
{
"h": "<p>Put JSON in <code>data</code>, because a new line inside the text would break the format.</p><h3>In React</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>const response = await fetch(&quot;/ask&quot;, { method: &quot;POST&quot;, body: JSON.stringify({ question }) });\nconst reader = response.body.pipeThrough(new TextDecoderStream()).getReader();\nlet rest = &quot;&quot;;\nwhile (true) {\n  const { value, done } = await reader.read();\n  if (done) break;\n  rest += value;\n  const parts = rest.split(&quot;\\n\\n&quot;);\n  rest = parts.pop();                    // maybe not complete: wait for more\n  for (const part of parts) show(part);\n}</pre></div></div>"
},
{
"h": "<p>The network cuts the text at <strong>any</strong> place, also in the middle of a message. So keep the rest for the next time.</p><h3>What becomes more difficult</h3><ul><li><strong>Errors in the middle:</strong> the code 200 is already sent. So send an event <code>error</code>.</li><li><strong>The user leaves:</strong> stop the model, or you pay for tokens that nobody reads.</li><li><strong>Checks of the full answer</strong> (forbidden words, citations) come too late. Check sentence by sentence, or do not stream this kind of answer.</li><li><strong>Nginx</strong> can collect everything before it sends. Turn it off with the header <code>X-Accel-Buffering: no</code>.</li></ul>"
}
],
"begin": "first, speed, tokens = 0.6, 40, 300\n\n# write your code here\n",
"solved": [
{
"h": "<p>The first token comes after 0.6 s, and then 40 tokens per second. The answer has 300 tokens. When does the user see something, with and without streaming? And the total time?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Total:</strong> 0.6 + 300 / 40 = 8.1 s, the same in both cases.</li><li><strong>Without streaming:</strong> the user sees nothing for 8.1 s.</li><li><strong>With streaming:</strong> the first word after 0.6 s. A person reads about 4 to 5 words per second, so the text is always faster than the reader.</li></ol>"
}
],
"solution": [
{
"c": "# first token, tokens per second, length of the answer\nfirst, speed, tokens = 0.6, 40, 300\n# the wait, then 300 tokens at 40 per second\ntotal = first + tokens / speed\n# the user waits 8.1 seconds without a word\nprint(\"without streaming: first word after\", total, \"s\")\n# the same total time, but the user reads after 0.6 seconds\nprint(\"with streaming:    first word after\", first, \"s, everything after\", total, \"s\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>without streaming: first word after 8.1 s\nwith streaming:    first word after 0.6 s, everything after 8.1 s</pre></div></div>"
}
],
"starter": "import json\n\ndef to_sse(tokens):\n    pass\n\nclass Reader:\n    def feed(self, piece):\n        pass\n\n\nstream = to_sse([\"The \", \"price\\n\"])\nif stream:\n    reader = Reader()\n    for piece in stream:\n        print(repr(piece), reader.feed(piece))\n",
"tests": "import json\ng = to_sse([\"The \", \"a\\nb\", \"é\"]); assert g is not None, \"to_sse returns nothing yet.\"\nassert not isinstance(g, (list, str)), \"to_sse should be a generator: use yield.\"\nt = \"\".join(g); assert t.split(\"\\n\\n\")[-1] == \"\" and [json.loads(x.split(\"data: \", 1)[1]) for x in t.split(\"\\n\\n\")[:-1]] == [{\"text\": \"The \"}, {\"text\": \"a\\nb\"}, {\"text\": \"é\"}, {\"tokens\": 3}], f\"You have {t!r}.\"\nassert t.startswith('data: {\"text\": \"The \"}\\n\\n') and \"event: done\\ndata: \" in t, f\"You have {t!r}.\"\nseen = []\ndef slow():\n    for w in \"abc\": seen.append(w); yield w\ng = to_sse(slow()); next(g); assert seen == [\"a\"], f\"Send each piece directly. After the first piece, {len(seen)} tokens were already read.\"\ndef bad(): yield \"x\"; raise OSError(\"no GPU\")\nt = \"\".join(to_sse(bad())); assert 'event: error\\ndata: {\"message\": \"no GPU\"}\\n\\n' in t and \"done\" not in t and t.startswith('data: {\"text\": \"x\"}'), f\"After an error: an event error, and no done. You have {t!r}.\"\nr = Reader(); assert r.feed('data: {\"text\": \"a') is not None, \"feed returns nothing yet.\"\nr = Reader(); F = [r.feed(p) for p in ('data: {\"text\": \"a', '\"}\\n', '\\ndata: {\"text\": \"b\"}\\n\\nevent: do', 'ne\\ndata: {\"tokens\": 2}\\n\\n')]\nassert [[tuple(x) for x in f] for f in F] == [[], [], [(\"message\", {\"text\": \"a\"}), (\"message\", {\"text\": \"b\"})][:2], [(\"done\", {\"tokens\": 2})]], f\"A message is complete only after the empty line. You have {F}.\"\nr = Reader(); full = \"\".join(to_sse([\"x\\ny\", \"\", \"z\"])); A = [m for ch in full for m in r.feed(ch)]; assert [x[0] for x in A] == [\"message\"] * 3 + [\"done\"] and A[0][1] == {\"text\": \"x\\ny\"}, f\"Your reader should work character by character too. You have {A}.\"\nr = Reader(); assert r.feed(\": hello\\n\\nevent: ping\\n\\n\") == [] and [tuple(x) for x in r.feed(': c\\ndata: {\"text\": \"k\"}\\n\\n')] == [(\"message\", {\"text\": \"k\"})], \"Ignore comments, and messages without data.\"\n",
"practice": [
{
"h": "<ol><li><code>to_sse(tokens)</code>: a <strong>generator</strong>. For each text of <code>tokens</code>: <code>data: {&quot;text&quot;: …}</code> + empty line, with <code>json.dumps</code>. At the end: <code>event: done</code> and <code>data: {&quot;tokens&quot;: N}</code>. If the iteration raises an exception: <code>event: error</code> and <code>data: {&quot;message&quot;: &quot;…&quot;}</code> with the text of the exception, and then stop (no <code>done</code>). Give each piece directly, and do not collect.</li><li>Class <code>Reader</code>: <code>feed(piece)</code> gets a piece of text, cut at any place. It returns the list of the messages that are now <strong>complete</strong>, as <code>(event, data)</code>: <code>event</code> is <code>message</code> if there is no line <code>event:</code>, and <code>data</code> is read from JSON. Ignore messages without <code>data</code> and lines that start with <code>:</code> (comments).</li></ol>"
}
],
"hints": [
"A small function <code>message(data, event=None)</code> builds the text of one message.",
"<code>self.rest += piece</code>, then <code>*full, self.rest = self.rest.split(&quot;\\n\\n&quot;)</code>.",
"For the error: <code>try: for t in tokens: yield …</code> <code>except Exception as e: yield …; return</code>."
],
"quiz": [
{
"q": "What does <code>yield</code> do?",
"right": "it gives one piece, and continues later",
"wrong": [
"it ends the function",
"it sends an email"
],
"see": 0,
"why": "This is exactly what a stream needs."
},
{
"q": "How does one SSE message end?",
"right": "with an empty line",
"wrong": [
"with a point",
"with the word END"
],
"see": 1,
"why": "Each message has lines that start with <code>data:</code>."
},
{
"q": "Your React code receives half of a message. What do you do?",
"right": "keep the rest for the next time",
"wrong": [
"throw it away",
"ask the question again"
],
"see": 2,
"why": "The network cuts the text at any place."
}
],
"summary": [
{
"h": "<p>Send each piece of the answer as soon as it exists. The total time is the same, but the user sees something at once.</p><h3>What to remember</h3><ul><li><code>yield</code> gives one piece, and continues later.</li><li>SSE: lines that start with <code>data:</code>, and an empty line at the end of each message.</li><li>The network cuts anywhere. The client must keep the half message for the next time.</li></ul>"
}
]
},
"Your own AI product::Serving AI::Background jobs and queues": {
"level": 2,
"overview": [
{
"h": "<p>\"Analyze this book of 400 pages\" takes 5 minutes. No browser waits so long, and if the connection breaks, everything is lost.</p><p>So the server answers at once: \"I have it, your number is 17\". A <strong>worker</strong> does the job in the background, and the client asks for the state later.</p>"
}
],
"course": [
{
"h": "<h3>The way</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>POST /jobs           -&gt; 202 {&quot;id&quot;: 17}\nGET  /jobs/17        -&gt; {&quot;state&quot;: &quot;working&quot;, &quot;progress&quot;: 0.4}\nGET  /jobs/17        -&gt; {&quot;state&quot;: &quot;done&quot;, &quot;result&quot;: &quot;...&quot;}</pre></div></div>"
},
{
"h": "<p>Between the API and the worker, there is a <strong>queue</strong>: a list where the first in is the first out.</p><p><strong>Example: two workers and one queue</strong></p>"
},
{
"c": "import asyncio\n\nasync def worker(queue, results):\n    while True:\n        number, text = await queue.get()\n        await asyncio.sleep(0.01)\n        results[number] = len(text.split())\n        queue.task_done()\n\nasync def main():\n    queue, results = asyncio.Queue(), {}\n    workers = [asyncio.create_task(worker(queue, results)) for _ in range(2)]\n    for i, text in enumerate([\"one two\", \"a b c\", \"hello\"], 1):\n        queue.put_nowait((i, text))\n    await queue.join()\n    for w in workers:\n        w.cancel()\n    print(results)\n\nasyncio.run(main())"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>{1: 2, 2: 3, 3: 1}</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>put_nowait</code> puts the work in the queue, and <code>await queue.get()</code> takes the next one.</li><li>Two workers take work at the same time. <code>task_done</code> says: this one is finished.</li><li><code>queue.join()</code> waits for all of them, and then <code>cancel</code> stops the workers.</li><li>The results have the number of words of each text: 2, 3 and 1.</li></ul><h3>In real products</h3><p>A queue in the memory of the program is lost at each restart. So use Redis, PostgreSQL or RabbitMQ, with a library: Celery, RQ, Dramatiq, Arq. (In NestJS you maybe used BullMQ: the same idea.) FastAPI also has <code>BackgroundTasks</code>, good for very small things like sending one email.</p><h3>What can go wrong</h3><ul><li><strong>The worker dies in the middle.</strong> After some time without news, give the job to another worker. So a job can run <strong>two times</strong>: make it safe (see \"idempotency\" in Retries).</li><li><strong>A job always fails.</strong> After 3 tries, put it on a list of bad jobs, for a person. Else it blocks the queue for ever.</li><li><strong>The queue grows and grows.</strong> Say \"too busy\" (503) in place of accepting 10,000 jobs.</li></ul>"
}
],
"begin": "seconds, per_minute = 20, 12\n\n# write your code here\n",
"solved": [
{
"h": "<p>One job takes 20 seconds. There are 12 new jobs per minute. How many workers do you need? And what happens with 3?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>One worker:</strong> 60 / 20 = 3 jobs per minute.</li><li><strong>Needed:</strong> 12 / 3 = 4 workers, and they are busy 100% of the time.</li><li><strong>With 3:</strong> 9 are done per minute, and 12 come. The queue grows by 3 each minute: after 1 hour, 180 jobs wait.</li><li><strong>In practice, take 5 or 6:</strong> jobs do not arrive regularly.</li></ol>"
}
],
"solution": [
{
"c": "# the time of one job, and the new jobs\nseconds, per_minute = 20, 12\n# three choices\nfor workers in (3, 4, 6):\n    # jobs that the workers finish in one minute\n    done = workers * 60 / seconds\n    # 4 workers are busy 100%, so take a little more. With 3, the queue grows for ever\n    print(workers, \"workers:\", f\"busy {min(1, per_minute / done):.0%}\", f\"queue after 1 hour: {max(0, per_minute - done) * 60:.0f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>3 workers: busy 100% queue after 1 hour: 180\n4 workers: busy 100% queue after 1 hour: 0\n6 workers: busy 67% queue after 1 hour: 0</pre></div></div>"
}
],
"starter": "from collections import deque\n\nclass Jobs:\n    def __init__(self, clock, tries=3, timeout=60, max_waiting=100):\n        pass\n\n    def add(self, data):\n        pass\n\n    def take(self):\n        pass\n\n    def done(self, number, result):\n        pass\n\n    def failed(self, number, error):\n        pass\n\n    def state(self, number):\n        pass\n\n\njobs = Jobs(clock=lambda: 0)\njobs.add(\"book.pdf\")\nprint(jobs.take(), jobs.state(1))\n",
"tests": "t = [0]; J = Jobs(lambda: t[0], 2, 60, 3); r = J.add(\"a\"); assert r is not None, \"add returns nothing yet.\"\nassert [r, J.add(\"b\"), J.add(\"c\")] == [1, 2, 3] and J.state(1) == {\"state\": \"waiting\", \"result\": None, \"error\": None, \"tries\": 0}, f\"You have {J.state(1)}.\"\ntry: J.add(\"d\"); ok = False\nexcept OverflowError: ok = True\nassert ok, \"3 jobs are waiting and max_waiting is 3: raise an OverflowError.\"\nassert tuple(J.take()) == (1, \"a\") and J.state(1)[\"state\"] == \"working\" and J.state(1)[\"tries\"] == 1, \"The oldest job is first.\"\nassert J.add(\"d\") == 4, \"One job works now, so there is a place again. The refused job must not use a number.\"\nJ.done(1, None); assert J.state(1) == {\"state\": \"done\", \"result\": None, \"error\": None, \"tries\": 1}, f\"You have {J.state(1)}.\"\nJ.take(); J.failed(2, \"net\"); assert J.state(2) == {\"state\": \"waiting\", \"result\": None, \"error\": \"net\", \"tries\": 1}, f\"After the first failure, the job waits again. You have {J.state(2)}.\"\nassert [J.take()[0] for _ in range(3)] == [3, 4, 2], \"A failed job goes to the END of the queue.\"\nJ.failed(2, \"net2\"); assert J.state(2)[\"state\"] == \"failed\" and J.state(2)[\"error\"] == \"net2\" and J.take() is None, \"After 2 tries, the state is failed, and nobody takes it again.\"\nJ.done(2, \"late\"); assert J.state(2)[\"state\"] == \"failed\", \"A late result must not change a job that is not working.\"\nt[0] = 60; assert J.take() is None and J.state(3)[\"state\"] == \"working\", \"Exactly 60 seconds is not too long.\"\nt[0] = 61; x = J.take(); assert x is not None and x[0] == 3 and J.state(3)[\"tries\"] == 2 and J.state(4)[\"error\"] == \"timeout\", f\"After more than 60 seconds, jobs 3 and 4 wait again, and 3 is taken. You have {x}, {J.state(4)}.\"\nJ.done(3, 7); assert J.state(3) == {\"state\": \"done\", \"result\": 7, \"error\": None, \"tries\": 2}, f\"When it is done, the old error disappears. You have {J.state(3)}.\"\nJ.take(); t[0] = 200; assert J.take() is None and J.state(4)[\"state\"] == \"failed\" and J.state(4)[\"error\"] == \"timeout\", \"A timeout counts as a try: after 2, the job is failed.\"\ntry: J.state(99); ok = False\nexcept KeyError: ok = True\nassert ok, \"An unknown number should give a KeyError.\"\n",
"practice": [
{
"h": "<p>Write the class <code>Jobs(clock, tries=3, timeout=60, max_waiting=100)</code>.</p><ul><li><code>add(data)</code>: return the number of the job (1, 2, …). If <code>max_waiting</code> jobs are already waiting, raise an <code>OverflowError</code>.</li><li><code>take()</code>: a worker takes the oldest waiting job: return <code>(number, data)</code>, or <code>None</code>. The state becomes <code>working</code>. <strong>First</strong>, each job that works since more than <code>timeout</code> seconds is treated like a failure with the error <code>timeout</code>.</li><li><code>done(number, result)</code> and <code>failed(number, error)</code>: only for a job that is <code>working</code>, else nothing happens (an old worker can be late).</li><li>After a failure: if the job was taken less than <code>tries</code> times, it waits again, at the <strong>end</strong> of the queue. Else its state is <code>failed</code>.</li><li><code>state(number)</code>: a dict <code>{&quot;state&quot;: &quot;waiting&quot; / &quot;working&quot; / &quot;done&quot; / &quot;failed&quot;, &quot;result&quot;, &quot;error&quot;, &quot;tries&quot;}</code>. <code>result</code> and <code>error</code> are <code>None</code> if there is none; <code>error</code> is the last error, and <code>None</code> when the job is done. Unknown number: <code>KeyError</code>.</li></ul>"
}
],
"hints": [
"One dict per job (<code>data</code>, <code>state</code>, <code>result</code>, <code>error</code>, <code>tries</code>, <code>since</code>), and a <code>deque</code> with the numbers of the waiting jobs.",
"<code>failed</code> does the work, and <code>take</code> calls it for the old jobs.",
"<code>state</code> returns only the four keys, and not your internal dict."
],
"real": [
{
"h": "<p><strong>In this page:</strong> a queue in the memory of one program. <strong>In real life:</strong> a separate server keeps the jobs, and other programs do the work. If one of them stops, the jobs are still there.</p><ol><li>Start Redis, and install a simple queue: <code>docker run --rm -d -p 6379:6379 redis</code> and <code>pip install rq</code></li><li>In <code>work.py</code>:</li></ol>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>import time\n\ndef slow_answer(question):\n    time.sleep(5)\n    return f&quot;Answer to: {question}&quot;</pre></div></div>"
},
{
"h": "<ol start=\"3\"><li>In <code>send.py</code>:</li></ol>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>from redis import Redis\nfrom rq import Queue\nfrom work import slow_answer\n\njob = Queue(connection=Redis()).enqueue(slow_answer, &quot;What is RAG?&quot;)\nprint(job.id)</pre></div></div>"
},
{
"h": "<ol start=\"4\"><li>Run <code>python send.py</code> two times: it ends immediately, and nobody works yet. Then write <code>rq worker</code> in another terminal, in the same folder. The two jobs were waiting, and now they are done.</li></ol><p>RQ works on Linux and macOS. On Windows, use WSL.</p>"
}
],
"quiz": [
{
"q": "A job takes 5 minutes. What does the server answer?",
"right": "at once, with the number of the job",
"wrong": [
"after 5 minutes, with the result",
"an error"
],
"see": 0,
"why": "The client asks for the state later."
},
{
"q": "Why must a job be safe to run two times?",
"right": "a worker can die in the middle, and another one starts again",
"wrong": [
"each user clicks two times",
"the queue always copies the jobs"
],
"see": 2,
"why": "This is the idea of idempotency."
},
{
"q": "A job always fails. What do you do after 3 tries?",
"right": "put it on a list of bad jobs",
"wrong": [
"try for ever",
"delete all the queue"
],
"see": 2,
"why": "Else it blocks the others for ever."
}
],
"summary": [
{
"h": "<p>For long work, answer at once with a number. A worker does the job later, and the client asks for the state.</p><h3>What to remember</h3><ul><li>States: waiting, working, done, failed.</li><li>A job can run two times, so this must not break anything.</li><li>After some failed tries, put the job on a list of bad jobs.</li></ul>"
}
]
},
"Your own AI product::Serving AI::Caching answers": {
"level": 2,
"overview": [
{
"h": "<p>Many users ask the same questions. Why pay the model 500 times for \"What are your opening hours?\"</p><p>A <strong>cache</strong> saves the answer, and gives it again in 1 millisecond, for free.</p>"
}
],
"course": [
{
"h": "<h3>The key</h3><p>What makes two requests \"the same\"? Everything that can change the answer:</p><p><strong>Example: the key of an answer</strong></p>"
},
{
"c": "import hashlib, json\n\ndef key(question, model, prompt_version, documents_version):\n    question = \" \".join(question.lower().split()).rstrip(\"?! \")\n    return hashlib.sha256(json.dumps([question, model, prompt_version, documents_version]).encode()).hexdigest()[:10]\n\nprint(key(\"What are your  opening hours?\", \"small\", 3, \"2026-12-01\"))\nprint(key(\"what are your opening hours\", \"small\", 3, \"2026-12-01\"))\nprint(key(\"what are your opening hours\", \"small\", 4, \"2026-12-01\"))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>2c1848c1b9\n2c1848c1b9\n2c5ef784f5</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>We write the question in small letters, with one space between the words and no <code>?</code> at the end.</li><li>So the two first questions have the same key, and the second one can use the saved answer.</li><li>In the third line, the version of the prompt is 4. So the key is different.</li></ul><p>If the version of the prompt or of the documents is not in the key, you give old answers after a change.</p><h3>How long?</h3><ul><li><strong>TTL</strong> (time to live): after 1 hour, for example, the answer is too old.</li><li><strong>Size:</strong> if the cache is full, remove the one that nobody used for the longest time (<strong>LRU</strong>).</li></ul><h3>Very dangerous: two users</h3><p>\"Where is my order?\" has a different answer for each user. If you save it with a common key, Sara sees the order of Omar. So: put the user in the key, or do not cache personal answers at all.</p><h3>Semantic cache</h3><p>\"opening hours?\" and \"when are you open?\" have the same meaning. With embeddings you can find a similar old question. But similar is not equal: \"Can I return shoes?\" and \"Can I return <strong>used</strong> shoes?\" are very near, and have opposite answers. Use a very high limit, and measure the errors.</p><h3>Other caches</h3><ul><li><strong>Prompt cache</strong> of the model server: the start of the prompt is not calculated again. The answer is still new.</li><li><strong>Embedding cache:</strong> the vector of a text never changes for the same model. Very safe.</li></ul>"
}
],
"begin": "n, hits, cost, slow, fast = 10_000, 0.4, 0.01, 3, 0.01\n\n# write your code here\n",
"solved": [
{
"h": "<p>An answer costs 0.01 euro and takes 3 s. From the cache: 0 euro and 0.01 s. 40% of 10,000 questions are in the cache. How much do you save, and what is the mean time?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>From the cache:</strong> 4,000 questions. Saved: 40 euros of 100.</li><li><strong>Mean time:</strong> 0.4 × 0.01 + 0.6 × 3 = 1.8 s.</li><li><strong>But p95 is still 3 s:</strong> the slow questions stay slow.</li></ol>"
}
],
"solution": [
{
"c": "# the numbers of the text\nn, hits, cost, slow, fast = 10_000, 0.4, 0.01, 3, 0.01\n# the questions from the cache cost nothing\nprint(\"saved:\", n * hits * cost, \"euros\")\n# 40% are fast and 60% are slow\nprint(\"mean time:\", round(hits * fast + (1 - hits) * slow, 3), \"s\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>saved: 40.0 euros\nmean time: 1.804 s</pre></div></div>"
}
],
"starter": "import json\n\nclass AnswerCache:\n    def __init__(self, clock, ttl, size):\n        pass\n\n    def get(self, question, user=None, **settings):\n        pass\n\n    def put(self, question, answer, user=None, **settings):\n        pass\n\n\ncache = AnswerCache(clock=lambda: 0, ttl=60, size=2)\ncache.put(\"When are you open?\", \"From 9 to 18\", model=\"small\")\nprint(cache.get(\"when are  you open\", model=\"small\"), cache.get(\"when are you open\", model=\"large\"))\n",
"tests": "t = [0]; C = AnswerCache(lambda: t[0], 60, 3); C.put(\"When are you open?\", \"9-18\", model=\"s\", prompt=1); r = C.get(\"  when ARE  you open!? \", prompt=1, model=\"s\"); assert r is not None, \"get does not find the answer of the same question yet. Capitals, spaces and the signs at the end do not matter.\"\nassert r == \"9-18\" and C.get(\"when are you open\", model=\"s\", prompt=2) is None and C.get(\"when are you open\", model=\"s\") is None, \"Other settings, another key.\"\nC.put(\"my order\", \"O\", user=\"omar\"); assert C.get(\"my order\", user=\"sara\") is None and C.get(\"my order\") is None and C.get(\"my order\", user=\"omar\") == \"O\", \"An answer for omar is only for omar!\"\nt[0] = 59; assert C.get(\"when are you open\", model=\"s\", prompt=1) == \"9-18\", \"59 seconds are less than 60.\"\nt[0] = 60; assert C.get(\"when are you open\", model=\"s\", prompt=1) is None, \"After 60 seconds the answer is too old. A get does not make it younger.\"\nC = AnswerCache(lambda: t[0], 100, 2); C.put(\"a\", \"A\"); C.put(\"b\", \"B\"); C.get(\"a\"); C.put(\"c\", \"C\"); assert (C.get(\"a\"), C.get(\"b\"), C.get(\"c\")) == (\"A\", None, \"C\") and len(C) == 2, \"The size is 2. `a` was used after `b`, so `b` must go.\"\nC.put(\"a\", \"A2\"); assert len(C) == 2 and C.get(\"a\") == \"A2\", \"The same key again replaces the answer, and removes nothing else.\"\nC = AnswerCache(lambda: 0, 9, 9); assert C.hit_rate() == 0, \"Without any get, the rate is 0.\"\nC.put(\"a\", \"\"); C.put(\"b\", None); assert len(C) == 0, \"Do not save empty answers.\"\nC.put(\"a\", \"1\", user=\"x\"); C.put(\"b\", \"2\", user=\"x\"); C.put(\"a\", \"3\"); C.put(\"a\", \"4\", user=\"xx\"); C.get(\"a\"); C.get(\"zzz\"); C.get(\"a\", user=\"x\"); C.get(\"q\"); assert C.hit_rate() == .5, f\"2 of 4 were found: 0.5. You have {C.hit_rate()}.\"\nassert C.forget(\"x\") == 2 and C.get(\"a\", user=\"x\") is None and C.get(\"a\") == \"3\" and C.get(\"a\", user=\"xx\") == \"4\" and C.forget(\"x\") == 0, \"forget removes only the entries of this user.\"\nC = AnswerCache(lambda: 0, 9, 9); C.put(\"a\", \"1\", user=\"None\"); assert C.get(\"a\") is None, \"The user with the name 'None' is not the same as no user.\"\n",
"practice": [
{
"h": "<p>Write the class <code>AnswerCache(clock, ttl, size)</code>.</p><ul><li><code>get(question, user=None, **settings)</code>: the answer, or <code>None</code>. The settings (<code>model</code>, <code>prompt</code>…) are a part of the key, in any order. The question is compared without capitals, double spaces, spaces at the ends and <code>?</code>, <code>!</code>, <code>.</code> at the end.</li><li><code>put(question, answer, user=None, **settings)</code>: save it. An answer for a user is never seen by another user, or without a user. An empty answer (<code>&quot;&quot;</code>, <code>None</code>) is not saved.</li><li>An entry is valid while its age is <strong>less</strong> than <code>ttl</code> (counted from <code>put</code>). Old entries are removed when you find them.</li><li>If there are more than <code>size</code> entries, remove the least recently <strong>used</strong> one (<code>put</code> and a successful <code>get</code> are uses).</li><li><code>forget(user)</code>: remove all the entries of this user, and return the number.</li><li><code>hit_rate()</code>: successful <code>get</code> / all <code>get</code>, and 0 without any <code>get</code>. <code>len(cache)</code> = number of entries.</li></ul>"
}
],
"hints": [
"The key can be a tuple: <code>(user, question, json.dumps(settings, sort_keys=True))</code>.",
"A dict keeps its order. For LRU: <code>entry = self.d.pop(key)</code> and <code>self.d[key] = entry</code> moves it to the end. The first one is <code>next(iter(self.d))</code>.",
"Each entry is <code>(answer, time)</code>. The time stays the same when you move it."
],
"quiz": [
{
"q": "What must be in the key of the cache?",
"right": "everything that can change the answer",
"wrong": [
"only the question",
"only the time"
],
"see": 0,
"why": "For example the versions of the prompt and of the documents."
},
{
"q": "\"Where is my order?\" is saved with a common key. What is the danger?",
"right": "one user sees the order of another",
"wrong": [
"the cache is too fast",
"the answer is too short"
],
"see": 2,
"why": "Put the user in the key, or do not cache personal answers."
},
{
"q": "What is the danger of a semantic cache?",
"right": "near questions can have opposite answers",
"wrong": [
"it needs no memory",
"it works only in English"
],
"see": 3,
"why": "\"Can I return shoes?\" and \"Can I return used shoes?\" are very near."
}
],
"summary": [
{
"h": "<p>Save an answer and give it again. It is fast and free, but a bad key gives a wrong answer.</p><h3>What to remember</h3><ul><li>Put in the key everything that can change the answer: question, model, prompt, documents.</li><li>Personal answers: put the user in the key, or do not save them.</li><li>A semantic cache is dangerous, because near questions can have opposite answers.</li></ul>"
}
]
},
"Your own AI product::Serving AI::Rate limiting": {
"level": 1,
"overview": [
{
"h": "<p>One user (or one bug) sends 10,000 requests in a minute. Your bill explodes, and nobody else gets an answer.</p><p>A <strong>rate limit</strong> says: at most N requests per minute for each user. After that: code 429, \"please wait\".</p>"
}
],
"course": [
{
"h": "<h3>The token bucket</h3><p>Each user has a bucket with, for example, 5 tokens. A request takes one. The bucket fills again slowly, 1 token per second. If it is empty: wait.</p><p><strong>Example: a bucket of tokens</strong></p>"
},
{
"c": "class Bucket:\n    def __init__(self, size, per_second):\n        self.size, self.speed = size, per_second\n        self.tokens, self.last = size, 0\n\n    def allow(self, now):\n        self.tokens = min(self.size, self.tokens + (now - self.last) * self.speed)\n        self.last = now\n        if self.tokens >= 1:\n            self.tokens -= 1\n            return True\n        return False\n\nbucket = Bucket(size=3, per_second=1)\nprint([(t, bucket.allow(t)) for t in (0, 0, 0, 0, 0.5, 1.0, 5, 5, 5, 5)])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>[(0, True), (0, True), (0, True), (0, False), (0.5, False), (1.0, True), (5, True), (5, True), (5, True), (5, False)]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>(now - last) * speed</code> gives the new tokens since the last request. <code>min</code> never goes over the size.</li><li>At time 0, three requests pass and the fourth one is refused.</li><li>At 0.5, there is only half a token: False. At 1.0, there is a full one: True.</li><li>At 5, the bucket is full again: three requests pass.</li></ul><p>Short groups of requests are possible (the size), but in the long run only 1 per second. No timer is needed: we calculate the new tokens when a request comes.</p><h3>For AI: count tokens, not only requests</h3><p>One request with 100,000 tokens is more expensive than 100 small ones. So also limit the <strong>language tokens</strong> or the euros per day.</p><h3>A kind answer</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>HTTP/1.1 429 Too Many Requests\nRetry-After: 12\n\n{&quot;detail&quot;: &quot;You can ask 20 questions per minute. Try again in 12 seconds.&quot;}</pre></div></div>"
},
{
"h": "<h3>Who is \"a user\"?</h3><p>By key or by login. Only by IP address, a school with 500 students looks like one user. And if you have several servers, the counters must be in a common place (Redis), else each server allows N.</p><h3>The other side</h3><p>You are also a client: the API of the model has limits for you. Respect <code>Retry-After</code>, and send important requests first.</p>"
}
],
"begin": "size, fill, requests = 10, 2, 15\n\n# write your code here\n",
"solved": [
{
"h": "<p>A bucket has the size 10 and fills with 2 tokens per second. It is full. 15 requests come together, and each refused one tries again exactly 1 second later. When is everybody served?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Second 0:</strong> 10 are served, 5 wait. The bucket has 0.</li><li><strong>Second 1:</strong> 2 new tokens. 2 are served, 3 wait.</li><li><strong>Second 2:</strong> 2 more, 1 waits.</li><li><strong>Second 3:</strong> the last one. So after 3 seconds.</li></ol>"
}
],
"solution": [
{
"c": "# the full bucket, all the requests, second 0\ntokens, waiting, second = 10, 15, 0\n# until everybody is served\nwhile True:\n    # one token for each request\n    served = min(tokens, waiting)\n    # take the tokens, and the served ones leave\n    tokens, waiting = tokens - served, waiting - served\n    # look at this second\n    print(f\"second {second}: {served} served, {waiting} wait\")\n    # is nobody waiting?\n    if waiting == 0:\n        # then stop\n        break\n    # one second later there are 2 new tokens, but never more than 10\n    second, tokens = second + 1, min(10, tokens + 2)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>second 0: 10 served, 5 wait\nsecond 1: 2 served, 3 wait\nsecond 2: 2 served, 1 wait\nsecond 3: 1 served, 0 wait</pre></div></div>"
}
],
"starter": "import math\n\nclass Limiter:\n    def __init__(self, clock, size, per_second):\n        pass\n\n    def check(self, user, cost=1):\n        pass\n\n    def left(self, user):\n        pass\n\n    def clean(self):\n        pass\n\n\nnow = [0]\nlimiter = Limiter(lambda: now[0], size=2, per_second=0.5)\nprint([limiter.check(\"sara\") for _ in range(3)])\n",
"tests": "t = [100]; L = Limiter(lambda: t[0], 3, .5); r = L.check(\"a\"); assert r is not None, \"check returns nothing yet.\"\nassert tuple(r) == (True, 0) and L.left(\"a\") == 2 and L.left(\"new\") == 3, f\"The bucket is full at the start: 3 - 1 = 2. You have {r}, {L.left('a')}.\"\nL.check(\"a\", 2); assert tuple(L.check(\"a\")) == (False, 2), f\"The bucket is empty. One token needs 2 seconds. You have {L.check('a')}.\"\nassert tuple(L.check(\"b\")) == (True, 0), \"Each user has a bucket.\"\nt[0] = 101; assert tuple(L.check(\"a\")) == (False, 1) and L.left(\"a\") == 0, f\"After 1 second there is half a token: wait 1 more second. You have {L.check('a')}.\"\nt[0] = 102; assert tuple(L.check(\"a\")) == (True, 0), \"After 2 seconds there is 1 token. The refused requests must not take or destroy anything.\"\nt[0] = 105; assert tuple(L.check(\"a\", 2)) == (False, 1) and tuple(L.check(\"a\", 1)) == (True, 0), f\"There are 1.5 tokens. For 2 tokens, wait 1 second.\"\nt[0] = 1000; assert L.left(\"a\") == 3, \"The bucket never has more than its size.\"\nt[0] = 900; L.check(\"a\"); assert L.left(\"a\") == 2, \"The clock went back: do not remove tokens for it.\"\ndef bad(c):\n    try: L.check(\"a\", c); return False\n    except ValueError: return True\nassert bad(4) and bad(0) and bad(-1), \"A cost over the size can never work, and 0 or negative is an error: ValueError.\"\nt = [0]; L = Limiter(lambda: t[0], 2, 1); [L.check(f\"u{i}\") for i in range(50)]; L.check(\"big\", 2); assert L.clean() == 51, \"Nobody is full yet, so all 51 buckets stay.\"\nt[0] = 1; assert L.clean() == 1, \"After 1 second, the 50 users are full again. Only `big` stays.\"\nL = Limiter(lambda: 0, 10, .1); L.check(\"a\", 10); assert tuple(L.check(\"a\", 3)) == (False, 30), f\"3 tokens at 0.1 per second are 30 seconds. Small errors of floats can give 31: subtract a very small number before you round up. You have {L.check('a', 3)}.\"\n",
"practice": [
{
"h": "<p>Write the class <code>Limiter(clock, size, per_second)</code>: one bucket for each user, full at the start.</p><ul><li><code>check(user, cost=1)</code>: return <code>(True, 0)</code> and take <code>cost</code> tokens, or <code>(False, seconds)</code>: how long to wait until <code>cost</code> tokens are there, rounded <strong>up</strong> to a whole second. A refused request takes nothing.</li><li>If <code>cost</code> is bigger than <code>size</code>, it can never work: raise a <code>ValueError</code>. Also for a cost that is 0 or negative.</li><li><code>left(user)</code>: the number of whole tokens now (an unknown user has <code>size</code>).</li><li><code>clean()</code>: remove the buckets that are full again (they are the same as unknown users), and return how many buckets stay. Without this, the memory grows for ever.</li><li>If the clock goes back, nothing is added or removed.</li></ul>"
}
],
"hints": [
"A dict user → <code>[tokens, time]</code>. A function <code>_fill(user)</code> calculates the tokens now: <code>max(0, now - last)</code>.",
"<code>math.ceil((cost - tokens) / per_second - 1e-9)</code>.",
"<code>clean</code>: fill each bucket, and keep those with less than <code>size</code>."
],
"quiz": [
{
"q": "The bucket of a user is empty. What happens to the request?",
"right": "it must wait, with the code 429",
"wrong": [
"it is accepted",
"the user is deleted"
],
"see": 0,
"why": "The bucket fills again slowly."
},
{
"q": "Why do you also count the language tokens?",
"right": "one very long request can cost more than 100 small ones",
"wrong": [
"the number of requests is always wrong",
"the law asks for it"
],
"see": 1,
"why": "Limit the tokens or the euros per day."
},
{
"q": "Why is a limit only by IP address bad?",
"right": "a full school can look like one user",
"wrong": [
"an IP address is secret",
"it is too slow"
],
"see": 3,
"why": "Use the key or the login."
}
],
"summary": [
{
"h": "<p>Each user can send only a number of requests in a given time. It protects your money and the other users.</p><h3>What to remember</h3><ul><li>Token bucket: each request takes one, and the bucket fills again slowly.</li><li>When it is empty: code 429, and how long to wait.</li><li>Count also the language tokens, and limit by user, not only by IP address.</li></ul>"
}
]
},
"Your own AI product::Serving AI::Model serving (vLLM)": {
"level": 1,
"overview": [
{
"h": "<p>You have an open model and a GPU. A simple program answers one user after the other. With 50 users, the last one waits for minutes.</p><p><strong>vLLM</strong> is a server that answers many users at the same time on one GPU. The 42 subject of RAG or your product can use it.</p>"
}
],
"course": [
{
"h": "<h3>Start it</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>pip install vllm\nvllm serve Qwen/Qwen3-0.6B --max-model-len 8192 --gpu-memory-utilization 0.85</pre></div></div>"
},
{
"h": "<p>It has the same interface as the API of OpenAI (<code>/v1/chat/completions</code>), so many libraries can use it if you change only the address:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>from openai import OpenAI\n\nclient = OpenAI(base_url=&quot;http://localhost:8000/v1&quot;, api_key=&quot;not-needed&quot;)\nanswer = client.chat.completions.create(\n    model=&quot;Qwen/Qwen3-0.6B&quot;,\n    messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: &quot;Hello!&quot;}],\n)\nprint(answer.choices[0].message.content)</pre></div></div>"
},
{
"h": "<h3>Why is it fast? 1: the KV cache</h3><p>For each new token, the model needs the keys and values (K, V) of <strong>all</strong> the tokens before. Do not calculate them again: save them. But this memory is big:</p><p><code>2 (K and V) × layers × KV heads × size of a head × bytes</code>, for <strong>each token</strong>.</p><p><strong>Example: the memory of one user</strong></p>"
},
{
"c": "def kv_bytes(layers, kv_heads, head_size, bytes_each=2):\n    return 2 * layers * kv_heads * head_size * bytes_each\n\none = kv_bytes(layers=32, kv_heads=8, head_size=128)\nprint(one, \"bytes per token,\", round(one * 8192 / 1e9, 2), \"GB for one user with 8192 tokens\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>131072 bytes per token, 1.07 GB for one user with 8192 tokens</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>2 × 32 layers × 8 heads × 128 numbers × 2 bytes = 131072 bytes for each token.</li><li>× 8192 tokens = 1.07 GB for one user.</li><li>So with many users, the memory is full before the processor is busy.</li></ul><p>vLLM keeps this memory in small pages (<strong>PagedAttention</strong>), like the memory of your operating system. So almost nothing is lost.</p><h3>Why is it fast? 2: continuous batching</h3><p>A GPU can calculate many texts together. In the old way, a group starts together and waits for the longest one. In <strong>continuous batching</strong>, when one text is finished, the next user takes its place at once, in the middle of the work.</p><h3>The memory of the GPU</h3><p>Weights + KV cache + a reserve. If the weights take 16 GB of 24 GB, about 5 GB are left for the users. Then there are three ways: a smaller context, a quantized model, or a second GPU.</p><h3>When not?</h3><p>For some requests per hour, a GPU that is always on is expensive. Then an API is cheaper. On a laptop without a big GPU: llama.cpp or Ollama.</p>"
}
],
"begin": "memory, part = 24e9, 0.9\nweights, bytes_each = 8e9, 2\none_token, tokens = 131072, 4096\n\n# write your code here\n",
"solved": [
{
"h": "<p>A GPU has 24 GB. The model has 8 billion weights with 2 bytes each. vLLM may use 90%. One token needs 131,072 bytes of KV cache. How many users with 4,096 tokens fit at the same time?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Usable:</strong> 0.9 × 24 = 21.6 GB.</li><li><strong>Weights:</strong> 8 × 2 = 16 GB. Left: 5.6 GB.</li><li><strong>One user:</strong> 4,096 × 131,072 bytes = 0.537 GB.</li><li><strong>Users:</strong> 5.6 / 0.537 = 10.4, so 10. With weights of 4 bits (4 GB), it would be 32.</li></ol>"
}
],
"solution": [
{
"c": "# the memory that vLLM may use, and the memory of one user\nusable, one_user = 0.9 * 24e9, 4096 * 131072\n# 16 bits, then 4 bits\nfor bytes_each in (2, 0.5):\n    # what remains after the weights, divided by one user\n    print(bytes_each * 8, \"bits:\", int((usable - 8e9 * bytes_each) / one_user), \"users\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>16 bits: 10 users\n4.0 bits: 32 users</pre></div></div>"
}
],
"starter": "def users(gpu_gb, share, weights, bits, layers, kv_heads, head_size, context):\n    pass\n\ndef static(lengths, size):\n    pass\n\ndef continuous(lengths, size):\n    pass\n\n\nprint(users(24, 0.9, 8e9, 16, 32, 8, 128, 4096))\nprint(static([2, 10, 3, 3], 2), continuous([2, 10, 3, 3], 2))\n",
"tests": "r = users(24, .9, 8e9, 16, 32, 8, 128, 4096); assert r is not None, \"users returns nothing yet.\"\nassert r == 10 and users(24, .9, 8e9, 4, 32, 8, 128, 4096) == 32, f\"With 16 bits: 10 users, with 4 bits: 32. You have {r} and {users(24, .9, 8e9, 4, 32, 8, 128, 4096)}.\"\nassert users(12, .9, 8e9, 16, 32, 8, 128, 4096) == 0, \"If the weights do not fit, the result is 0, and not negative.\"\ns = static([2, 10, 3, 3], 2); assert s is not None, \"static returns nothing yet.\"\nassert list(s) == [2, 10, 13, 13], f\"The first group is finished at 2 and 10. The second starts after step 10. You have {s}.\"\nc = continuous([2, 10, 3, 3], 2); assert c is not None, \"continuous returns nothing yet.\"\nassert list(c) == [2, 10, 5, 8], f\"The third text takes the place of the first after step 2, and is finished at 5. Then the fourth, at 8. You have {c}.\"\nassert list(static([5], 4)) == [5] and list(continuous([5, 1], 4)) == [5, 1] and static([], 2) == [] and continuous([], 2) == [], \"Fewer texts than places, and an empty list, must work.\"\nimport random; g = random.Random(1)\nfor _ in range(20):\n    L = [g.randint(1, 30) for _ in range(g.randint(1, 25))]; k = g.randint(1, 5); f = [0] * k; w = []\n    for x in L: i = f.index(min(f)); f[i] += x; w.append(f[i])\n    assert list(continuous(L, k)) == w, f\"For {L} with {k} places, the result should be {w}, but you have {continuous(L, k)}.\"\n    o, e = [], 0\n    for i in range(0, len(L), k): o += [e + x for x in L[i:i + k]]; e += max(L[i:i + k])\n    assert list(static(L, k)) == o, f\"For {L} with groups of {k}, the result should be {o}, but you have {static(L, k)}.\"\n",
"practice": [
{
"h": "<ol><li><code>users(gpu_gb, share, weights, bits, layers, kv_heads, head_size, context)</code>: how many users with a full context fit (KV with 2 bytes, 1 GB = 10⁹ bytes)? Never under 0.</li><li><code>static(lengths, size)</code>: the old way. <code>lengths</code> = number of tokens of each answer, in the order of arrival. Groups of <code>size</code> start together, and the next group starts when the <strong>longest</strong> one is finished. One step makes one token for each text. Return the list of the steps at which each answer is finished.</li><li><code>continuous(lengths, size)</code>: a place that becomes free is used by the next one directly in the next step. Return the same kind of list.</li></ol>"
}
],
"hints": [
"<code>weights * bits / 8</code> is the size of the weights in bytes.",
"For <code>static</code>: keep the start of the group. After each group: <code>start += max(group)</code>.",
"For <code>continuous</code>: a list with the time when each place becomes free. The next text takes the smallest one."
],
"real": [
{
"h": "<p><strong>In this page:</strong> nothing of vLLM runs, only a calculation of its ideas. <strong>vLLM is made for Linux and a GPU.</strong> It is normal if you cannot start it on your laptop.</p><div class=\"scroll\"><table><tr><th>You have</th><th>Use</th></tr><tr><td>a normal laptop</td><td>Ollama</td></tr><tr><td>a Mac with an Apple chip</td><td>Ollama, or the project vLLM-Metal</td></tr><tr><td>Linux with an NVIDIA GPU</td><td>vLLM</td></tr><tr><td>no GPU, but you want to try vLLM</td><td>rent a GPU for one hour</td></tr></table></div><p>The good news: both have the same kind of API. Your code changes in two places only:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>client = OpenAI(base_url=&quot;http://localhost:8000/v1&quot;,  api_key=&quot;not-used&quot;)   # vLLM\nclient = OpenAI(base_url=&quot;http://localhost:11434/v1&quot;, api_key=&quot;not-used&quot;)   # Ollama</pre></div></div>"
},
{
"h": "<p>The other place is the name of the model: <code>Qwen/Qwen3-0.6B</code> for vLLM, and <code>qwen3:0.6b</code> for Ollama. So put both in environment variables. If you rent a GPU, <strong>stop it</strong> when you finish: you pay for each hour, also when nobody uses it.</p>"
}
],
"quiz": [
{
"q": "What is in the KV cache?",
"right": "the keys and values of the tokens before",
"wrong": [
"the answers of old users",
"the weights of the model"
],
"see": 1,
"why": "So the model does not calculate them again."
},
{
"q": "What does continuous batching do?",
"right": "a new user takes a place as soon as one text is finished",
"wrong": [
"all the users wait for the longest text",
"it cuts long texts"
],
"see": 2,
"why": "So the GPU always has work."
},
{
"q": "You have three requests per hour. What is cheaper?",
"right": "an API",
"wrong": [
"your own GPU, always on",
"two GPUs"
],
"see": 4,
"why": "You pay for a GPU also when nobody uses it."
}
],
"summary": [
{
"h": "<p>vLLM answers many users at the same time on one GPU.</p><h3>What to remember</h3><ul><li>The KV cache keeps the keys and values of the old tokens, so they are not calculated again.</li><li>Continuous batching: a new user takes a place as soon as another one is finished.</li><li>With few requests, an API is cheaper than your own GPU.</li></ul>"
}
]
},
"Your own AI product::Running it::Secrets management": {
"level": 3,
"overview": [
{
"h": "<p>A <strong>secret</strong> is a text that opens a door: the key of an API, the password of the database, the key that signs the logins.</p><p>If a key of an AI provider is public, robots find it in minutes, and somebody uses your money.</p>"
}
],
"course": [
{
"h": "<h3>Rule 1: never in the code</h3><p><strong>Example: read the key from outside</strong></p>"
},
{
"c": "import os\n\nos.environ[\"MODEL_KEY\"] = \"demo-123\"\n\nkey = os.environ.get(\"MODEL_KEY\")\nif not key:\n    raise SystemExit(\"MODEL_KEY is not set. See .env.example\")\nprint(\"key is there:\", key[:4] + \"…\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>key is there: demo…</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>os.environ</code> has the values that the computer gives to the program.</li><li><code>.get</code> gives <code>None</code> if the key is not there. Then we stop with a clear message.</li><li>We print only the first 4 characters. Never print a full key.</li></ul><p>On your computer, put it in a file <code>.env</code>, and write <code>.env</code> in <code>.gitignore</code>. Give a file <code>.env.example</code> with the <strong>names</strong> and without the values.</p><h3>Rule 2: never in the browser</h3><p>Everything in your React app is public: anybody can open the tools of the browser and read it. So the browser calls <strong>your</strong> server, and your server calls the model with the key.</p><h3>Rule 3: not in the logs, not in the prompt, not in the image</h3><ul><li>An error message can contain the full address with the key.</li><li>A secret in the system prompt will be told to a user one day.</li><li><code>COPY . .</code> in a Dockerfile copies <code>.env</code> into the image!</li></ul><h3>It is public. What now?</h3><ol><li><strong>Make a new key and stop the old one, immediately.</strong> Deleting the commit is not enough: git keeps the history, and copies exist.</li><li>Look at the use of the old key.</li><li>Find out how it happened, and add a check.</li></ol><h3>Small rights</h3><p>One key for each program, with the smallest rights and a <strong>limit of money</strong>. So one lost key is a small problem.</p>"
}
],
"begin": "history = [\"key = 'abc123'\", \"key = os.environ['KEY']\"]        # two versions in git\n\n# write your code here\n",
"solved": [
{
"h": "<p>A teammate pushed <code>config.py</code> with a key to GitHub, saw it after 5 minutes, deleted the line and pushed again. Is everything good?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>No:</strong> the key is still in the old commit, and everybody can open it.</li><li><strong>5 minutes are enough</strong> for the robots.</li><li><strong>First:</strong> stop this key and make a new one.</li><li><strong>Then:</strong> put the new one in the environment, and add a check before each commit (for example the tool gitleaks).</li><li>Cleaning the history of git is possible, but it is the <strong>last</strong> step, and it does not replace the first.</li></ol>"
}
],
"solution": [
{
"c": "history = [\"key = 'abc123'\", \"key = os.environ['KEY']\"]        # two versions in git\n# the new version is clean\nprint(\"now:\", history[-1])\n# but the old one is still in git: make a new key\nprint(\"still in the history:\", any(\"abc123\" in version for version in history))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>now: key = os.environ[&#x27;KEY&#x27;]\nstill in the history: True</pre></div></div>"
}
],
"starter": "import re\n\ndef load(env, needed, optional):\n    pass\n\ndef mask(text, secrets):\n    pass\n\ndef find_secrets(text):\n    pass\n\n\nprint(find_secrets('API_KEY = \"a1b2c3d4e5\"\\nname = \"Lina Haddad\"\\nTOKEN: \"your-token-here\"'))\n",
"tests": "r = load({\"A\": \" x \", \"B\": \"y\", \"PORT\": \"\", \"Z\": \"no\"}, [\"A\", \"B\"], {\"PORT\": \"8080\", \"LANG\": \"en\"}); assert r is not None, \"load returns nothing yet.\"\nassert r == {\"A\": \"x\", \"B\": \"y\", \"PORT\": \"8080\", \"LANG\": \"en\"}, f\"An empty optional value takes the default, and Z is not asked. You have {r}.\"\ntry: load({\"A\": \"s3cr3t\", \"C\": \"  \"}, [\"A\", \"B\", \"C\"], {}); e = None\nexcept ValueError as x: e = str(x)\nassert e and \"B\" in e and \"C\" in e and \"s3cr3t\" not in e, f\"One error with all the absent names (B and C), without values. You have {e!r}.\"\nm = mask(\"k=abc123, long=abc123xyz, end abc123\", [\"abc123\", \"\", \"abc123xyz\"]); assert m is not None, \"mask returns nothing yet.\"\nassert m == \"k=***, long=***, end ***\", f\"You have {m!r}. The longer secret first, else 'xyz' stays visible.\"\nT = 'API_KEY = \"a1b2c3d4e5\"\\nname = \"Lina Haddad\"\\nTOKEN: \"your-token-here\"\\npassword=\"short\"\\n  \"dbPassword\": \\'12345678\\',\\nkey = os.environ[\"MODEL_KEY_1\"]\\nsecret = \"<put it here>\"\\nx = getenv(\"SECRET\", \"default-value\")\\nauth_token=\\'ExAmPle-12345\\'\\nmonkey = \"bananabanana\"\\nmy_secret_2 : \"p@ss word!\"'\nf = find_secrets(T); assert f is not None, \"find_secrets returns nothing yet.\"\nassert list(f) == [1, 5, 10, 11], f\"Lines 1, 5, 10 and 11. (monkey contains 'key': a false alarm, but better one too many than one too few.) You have {f}.\"\n",
"practice": [
{
"h": "<ol><li><code>load(env, needed, optional)</code>: <code>needed</code> is a list of names, <code>optional</code> a dict name → default. Return a dict with all the values, without spaces at the ends. If needed values are absent or empty, raise one <code>ValueError</code> that contains <strong>all</strong> the absent names, and none of the values.</li><li><code>mask(text, secrets)</code>: replace each secret in the text by <code>***</code>. Ignore empty secrets. If one secret is a part of another, the longer one is replaced first.</li><li><code>find_secrets(text)</code>: the sorted numbers of the lines with a probable secret: a name that contains <code>key</code>, <code>token</code>, <code>secret</code> or <code>password</code> (capitals do not matter), then <code>=</code> or <code>:</code>, then a value between quotes with 8 or more characters. But not if the value contains <code>your</code>, <code>example</code>, <code>&lt;</code> or <code>xxx</code> (capitals do not matter), and not if the line reads it from the environment (<code>environ</code> or <code>getenv</code>).</li></ol>"
}
],
"hints": [
"<code>(env.get(name) or &quot;&quot;).strip()</code> works for absent and for empty values.",
"<code>sorted((s for s in secrets if s), key=len, reverse=True)</code>.",
"<code>re.search(r&quot;(?i)\\w*(?:key|token|secret|password)\\w*[\\&quot;&#x27;]?\\s*[=:]\\s*([\\&quot;&#x27;])(.{8,}?)\\1&quot;, line)</code>: group 2 is the value."
],
"quiz": [
{
"q": "Your React app needs the model. Where is the key?",
"right": "on your server only",
"wrong": [
"in the React code",
"in the address of the page"
],
"see": 1,
"why": "Everything in the browser is public."
},
{
"q": "A key was in a public commit. What do you do first?",
"right": "make a new key, and stop the old one",
"wrong": [
"delete the commit",
"wait and look"
],
"see": 3,
"why": "Git keeps the history, and copies exist."
},
{
"q": "What goes in <code>.env.example</code>?",
"right": "the names, without the values",
"wrong": [
"the real keys",
"nothing"
],
"see": 0,
"why": "And the real <code>.env</code> is in <code>.gitignore</code>."
}
],
"summary": [
{
"h": "<p>A secret opens a door. It must never be in the code, in git or in the browser.</p><h3>What to remember</h3><ul><li>Keep it in <code>.env</code> or in the settings of the server. Put <code>.env</code> in <code>.gitignore</code>.</li><li>The browser asks your server, and only the server calls the model.</li><li>A key that was public is lost: make a new one and stop the old one at once.</li></ul>"
}
]
},
"Your own AI product::Running it::Privacy and user data": {
"level": 2,
"overview": [
{
"h": "<p>People will write private things in your product: names, health, money, passwords. You are responsible for them.</p><p>The best protection is simple: <strong>do not have</strong> the data. What you do not save cannot be stolen.</p>"
}
],
"course": [
{
"h": "<h3>Questions for each piece of data</h3><ol><li>Why do I need it?</li><li>Who can see it? (Also the provider of the model!)</li><li>How long do I keep it?</li><li>How does the user see it, and delete it?</li></ol><p>If you have no answer for the first question, do not collect it.</p><h3>The law</h3><p>In Europe there is the <strong>GDPR</strong>, and in Morocco the law <strong>09-08</strong> (with the commission CNDP). The ideas are near: tell people what you do, use the data only for this, protect it, and let them see and delete it. I am not a lawyer: for a real product, read the official text or ask one.</p><h3>Where is the data of an AI product?</h3><p>More places than you think: the database, the <strong>prompts</strong>, the <strong>logs and traces</strong>, the cache, the vectors, the backups, and at the provider. A vector is private data too: people can find out a part of the text from it.</p><h3>Hide before you send</h3><p>Replace private values by marks, call the model, and put them back in the answer:</p><p><strong>Example: hide, then put back</strong></p>"
},
{
"c": "import re\n\ntext = \"Hello, I am sara@example.com, call me at +212 612 345 678.\"\ntable = {}\n\ndef hide(kind, pattern, text):\n    def change(m):\n        mark = f\"[{kind}{len(table) + 1}]\"\n        table[mark] = m[0]\n        return mark\n    return re.sub(pattern, change, text)\n\ntext = hide(\"EMAIL\", r\"[\\w.+-]+@[\\w-]+\\.[\\w.-]*\\w\", text)\ntext = hide(\"PHONE\", r\"\\+?\\d[\\d ]{7,}\\d\", text)\nprint(text)\nprint(table)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Hello, I am [EMAIL1], call me at [PHONE2].\n{&#x27;[EMAIL1]&#x27;: &#x27;sara@example.com&#x27;, &#x27;[PHONE2]&#x27;: &#x27;+212 612 345 678&#x27;}</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>re.sub(pattern, change, text)</code> calls <code>change</code> for each match, and puts its result in the text.</li><li><code>m[0]</code> is the text that was found. We keep it in <code>table</code>.</li><li>The model sees only [EMAIL1] and [PHONE2].</li><li>With the table, we can put the real values back in the answer.</li></ul><p>Patterns find emails and phone numbers. They do <strong>not</strong> find all the names or addresses. So it makes the risk smaller, but the text is not anonymous.</p><h3>Training</h3><p>Do not train a model on data of users without a clear yes. A model can repeat its training texts, and you cannot simply delete one person from the weights.</p>"
}
],
"begin": "# Write what you change for each one:\nplan = {\n    \"name\": \"\",\n    \"conversations\": \"\",\n    \"IP address\": \"\",\n    \"date of birth\": \"\",\n}\nfor what, change in plan.items():\n    print(what, \"->\", change)\n",
"solved": [
{
"h": "<p>A chatbot for a school saves: name, class, all the conversations for ever, the IP address, and the date of birth. What do you change?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Date of birth:</strong> why? If you only need \"is over 15\", save yes or no.</li><li><strong>Conversations for ever:</strong> 30 days are enough to repair errors.</li><li><strong>IP address:</strong> useful against attacks, some days. Not together with the conversations.</li><li><strong>Name:</strong> a random number can replace it in the logs.</li><li><strong>Children:</strong> more careful rules. The parents must probably agree.</li></ol>"
}
],
"solution": [
{
"c": "# keep less, and keep it for less time\nplan = {\"date of birth\": \"only: over 15, yes/no\", \"conversations\": \"delete after 30 days\", \"IP address\": \"7 days, separate\", \"name in the logs\": \"a random number\"}\n# take each kind of data\nfor what, change in plan.items():\n    # print what changes\n    print(f\"{what:18} -> {change}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>date of birth      -&gt; only: over 15, yes/no\nconversations      -&gt; delete after 30 days\nIP address         -&gt; 7 days, separate\nname in the logs   -&gt; a random number</pre></div></div>"
}
],
"starter": "import re\n\ndef hide(text):\n    pass\n\ndef show(text, table):\n    pass\n\ndef expired(rows, today, days):\n    pass\n\n\nnew = hide(\"Write to sara@example.com or call 0612-34-56-78.\")\nprint(new)\n",
"tests": "r = hide(\"Sara@x.com, bob@y.org or sara@X.com: +212 612 345 678 / 0612-34-56-78. Bob: bob@y.org!\"); assert r is not None, \"hide returns nothing yet.\"\nassert r[0] == \"[EMAIL1], [EMAIL2] or [EMAIL1]: [PHONE1] / [PHONE2]. Bob: [EMAIL2]!\", f\"You have {r[0]!r}.\"\nassert r[1] == {\"[EMAIL1]\": \"Sara@x.com\", \"[EMAIL2]\": \"bob@y.org\", \"[PHONE1]\": \"+212 612 345 678\", \"[PHONE2]\": \"0612-34-56-78\"}, f\"You have the table {r[1]}.\"\nassert hide(\"In 2026, 12 of 1500 paid 12345678 euros. a@b is no email.\")[0] == \"In 2026, 12 of 1500 paid 12345678 euros. a@b is no email.\", f\"8 digits are not enough for a phone, and a@b has no domain. You have {hide('In 2026, 12 of 1500 paid 12345678 euros. a@b is no email.')[0]!r}.\"\nassert hide(\"card 1234 5678 9012 3456 7\")[0] == \"card 1234 5678 9012 3456 7\", \"17 digits are not a phone number: at most 15.\"\nassert hide(\"mail me@x.com.\")[0] == \"mail [EMAIL1].\" and hide(\"\")[0] == \"\", \"The point at the end of the sentence is not a part of the email.\"\nT = {f\"[EMAIL{i}]\": f\"u{i}@x.com\" for i in range(1, 12)}; s = show(\"To [EMAIL11] and [EMAIL1], not [EMAIL99] or [PHONE1].\", T); assert s is not None, \"show returns nothing yet.\"\nassert s == \"To u11@x.com and u1@x.com, not [EMAIL99] or [PHONE1].\", f\"You have {s!r}.\"\nassert show(\"[EMAIL1]\", {\"[EMAIL1]\": \"[EMAIL2]\", \"[EMAIL2]\": \"x\"}) == \"[EMAIL2]\", \"Replace all the marks in one pass, or a value can be replaced again.\"\nx = hide(\"a@b.com and c@d.com\"); assert show(*x) == \"a@b.com and c@d.com\", \"show(hide(text)) should give the text again.\"\nR = [{\"id\": 3, \"kind\": \"chat\", \"day\": 70}, {\"id\": 1, \"kind\": \"chat\", \"day\": 69}, {\"id\": 2, \"kind\": \"bill\", \"day\": 1}, {\"id\": 9, \"kind\": \"ip\", \"day\": 100}]\ne = expired(R, 100, {\"chat\": 30, \"bill\": 3650}); assert e is not None, \"expired returns nothing yet.\"\nassert list(e) == [1, 9], f\"The chat of day 69 is 31 days old: delete. Day 70 is exactly 30: keep. For `ip`, nobody decided: delete. You have {e}.\"\n",
"practice": [
{
"h": "<ol><li><code>hide(text)</code>: return <code>(new text, table)</code>. Emails become <code>[EMAIL1]</code>, <code>[EMAIL2]</code>…, phone numbers <code>[PHONE1]</code>…: each kind has its own numbers from 1, in the order of the text. The <strong>same</strong> value (emails without looking at capitals) gets the same mark. <code>table</code> is mark → first original value. A phone has 9 to 15 digits, maybe with a <code>+</code> at the start, and with single spaces, points or <code>-</code> between them.</li><li><code>show(text, table)</code>: put the values back. A mark that is not in the table stays. <code>[EMAIL1]</code> and <code>[EMAIL11]</code> must not be mixed.</li><li><code>expired(rows, today, days)</code>: <code>rows</code> are dicts with <code>id</code>, <code>kind</code>, <code>day</code>. <code>days</code> is a dict kind → number of days to keep. Return the sorted ids to delete: older than allowed. A kind that is <strong>not</strong> in <code>days</code> must be deleted too: nobody decided to keep it.</li></ol>"
}
],
"hints": [
"A phone: <code>(?&lt;![\\w+])(?&lt;!\\d[ .-])\\+?\\d(?:[ .-]?\\d){8,14}(?![ .-]?\\d)</code>. The ends stop it from taking a part of a longer number.",
"For the same value: a dict <code>value.lower()</code> → mark.",
"<code>re.sub(r&quot;\\[[A-Z]+\\d+\\]&quot;, lambda m: table.get(m[0], m[0]), text)</code>."
],
"quiz": [
{
"q": "You do not know why you need a piece of data. What do you do?",
"right": "do not collect it",
"wrong": [
"save it, maybe it is useful later",
"sell it"
],
"see": 0,
"why": "What you do not save cannot be stolen."
},
{
"q": "Is a vector of a private text private too?",
"right": "yes, a part of the text can be found from it",
"wrong": [
"no, it is only numbers",
"no, if it is short"
],
"see": 2,
"why": "Private data is also in the logs, the cache and the backups."
},
{
"q": "You hide emails and phone numbers with patterns. Is the text anonymous?",
"right": "no, names and addresses can stay",
"wrong": [
"yes",
"yes, if you do it two times"
],
"see": 3,
"why": "The risk is only smaller."
}
],
"summary": [
{
"h": "<p>The best protection is to not have the data. What you do not save cannot be stolen.</p><h3>What to remember</h3><ul><li>For each piece of data, know why you need it and when you delete it.</li><li>Private data is also in the logs, the cache, the backups and the vectors.</li><li>To hide emails and phones makes the risk smaller, but the text is not anonymous.</li></ul>"
}
]
},
"Your own AI product::Running it::Responsible AI": {
"level": 1,
"overview": [
{
"h": "<p>Your product makes decisions or gives advice to real people. If it is wrong, who has the problem? And is it wrong <strong>equally</strong> for everybody?</p><p><strong>Responsible AI</strong> means: think about it before, measure it, say it honestly, and give people a way to complain.</p>"
}
],
"course": [
{
"h": "<h3>Unfair without wanting it</h3><p>A model learns from old data. If the old decisions were unfair, it copies them. So the global number can look good and hide a problem:</p><p><strong>Example: look at each group</strong></p>"
},
{
"c": "results = {\"group A\": (180, 200), \"group B\": (30, 50)}\nright = sum(a for a, _ in results.values())\ntotal = sum(b for _, b in results.values())\nprint(f\"everybody: {right / total:.0%}\")\nfor name, (a, b) in results.items():\n    print(f\"{name}: {a / b:.0%}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>everybody: 84%\ngroup A: 90%\ngroup B: 60%</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Everybody: (180 + 30) / (200 + 50) = 84%. It looks fine.</li><li>Group A has 90%, but group B has only 60%.</li><li>Group B is small, so the total hides its problem.</li></ul><p>84% looks fine. But for group B, it is only 60%. Always calculate the numbers <strong>by group</strong>: language, age, region, phone or computer.</p><h3>The questions to ask</h3><ul><li><strong>Who can be hurt,</strong> and how much? A bad film tip is nothing. A bad medical answer is serious.</li><li><strong>Can a person decide in the end?</strong> For loans, jobs, health, justice: yes, they must.</li><li><strong>Do people know</strong> that they speak with an AI? Tell them. In many cases the law demands it (in Europe, the AI Act).</li><li><strong>Can they complain</strong> and get a human answer?</li><li><strong>What must it never do?</strong> Write the list, and test it.</li></ul><h3>Say the limits</h3><p>A <strong>model card</strong> or a system card is one page: what is it for, what is it <strong>not</strong> for, with which data was it tested, how good is it for each group, which errors are known. Honest limits make more trust than \"99% perfect\".</p><h3>Darija, for example</h3><p>Many models are good in English and much weaker in Moroccan Darija. If your users write Darija, test it separately. Else you build a product that works only for some of them.</p>"
}
],
"begin": "accepted = {\"city\": (60, 100), \"village\": (20, 50)}\n\n# write your code here\n",
"solved": [
{
"h": "<p>A tool sorts applications for a school. Accepted: 60 of 100 from the city, 20 of 50 from villages. Is it unfair?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Rates:</strong> 60% and 40%.</li><li><strong>Ratio:</strong> 40 / 60 = 0.67. A rule that is often used as an alarm: under 0.8, look closely.</li><li><strong>It is not a proof:</strong> maybe the applications were really different. But you must <strong>look</strong>: which inputs make the difference? Is the address used?</li><li><strong>Also compare</strong> the errors: how many <strong>good</strong> students were refused in each group?</li></ol>"
}
],
"solution": [
{
"c": "# accepted, all the applications\naccepted = {\"city\": (60, 100), \"village\": (20, 50)}\n# the part of accepted ones in each group\nrates = {g: a / n for g, (a, n) in accepted.items()}\n# 0.67 is under 0.8: look for the reason before you say that it is fair\nprint(rates, \"ratio:\", round(min(rates.values()) / max(rates.values()), 2))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>{&#x27;city&#x27;: 0.6, &#x27;village&#x27;: 0.4} ratio: 0.67</pre></div></div>"
}
],
"starter": "PARTS = [\"purpose\", \"not for\", \"data\", \"results by group\", \"known errors\", \"contact\"]\n\ndef by_group(rows):\n    pass\n\ndef alarms(rows, min_ratio=0.8, max_gap=0.1, min_n=20):\n    pass\n\ndef card_problems(card):\n    pass\n\n\nrows = [{\"group\": \"city\", \"truth\": True, \"answer\": True}] * 30 + [{\"group\": \"village\", \"truth\": True, \"answer\": False}] * 25\nprint(by_group(rows))\nprint(alarms(rows))\n",
"tests": "import math\ndef R(g, *c): return [{\"group\": g, \"truth\": t, \"answer\": a} for t, a, n in c for _ in range(n)]\nD = R(\"v\", (True, True, 10), (True, False, 10), (False, False, 5)) + R(\"c\", (True, True, 30), (False, False, 15), (False, True, 5)) + R(\"x\", (False, True, 3))\nr = by_group(D); assert r is not None, \"by_group returns nothing yet.\"\nassert list(r) == [\"c\", \"v\", \"x\"], \"Sort by group.\"\nf = lambda d, *w: d[\"n\"] == w[0] and all((a is None and b is None) or (a is not None and b is not None and math.isclose(a, b)) for a, b in zip((d[\"yes\"], d[\"right\"], d[\"missed\"]), w[1:]))\nassert f(r[\"c\"], 50, .7, .9, 0) and f(r[\"v\"], 25, .4, .6, .5) and f(r[\"x\"], 3, 1, 0, None), f\"c: 35 of 50 yes, 45 right, nobody missed. v: 10 of 25 yes, 15 right, 10 of 20 good ones missed. x: nobody was really good. You have {r}.\"\na = alarms(D); assert a is not None, \"alarms returns nothing yet.\"\nassert list(a) == [\"right: v\", \"too small: x\", \"yes: v\"], f\"x has only 3 rows: do not compare it with the others (its 100% yes would disturb). You have {a}.\"\nE = R(\"a\", (True, True, 50), (False, False, 50)) + R(\"b\", (True, True, 40), (True, False, 10), (False, False, 50)); assert list(alarms(E)) == [], f\"yes: 0.4 / 0.5 is exactly 0.8, and right: 1.0 - 0.9 is exactly 0.1. Both are still good (be careful with floats). You have {alarms(E)}.\"\nZ = R(\"a\", (False, False, 30)) + R(\"b\", (False, False, 30)); assert list(alarms(Z)) == [] and list(alarms([])) == [], \"If nobody gets a yes, do not divide by zero.\"\nc = {p: \"one two three four five\" for p in PARTS}; assert card_problems(c) == [], \"A complete card has no problem.\"\nc[\"data\"] = \"some data\"; del c[\"not for\"]; c[\"contact\"] = \"\"; assert list(card_problems(c)) == [\"contact\", \"data\", \"not for\"], f\"You have {card_problems(c)}.\"\n",
"practice": [
{
"h": "<p><code>rows</code> are dicts with <code>group</code>, <code>truth</code> (True/False: it was really good) and <code>answer</code> (True/False: the model said yes).</p><ol><li><code>by_group(rows)</code>: a dict group → <code>{&quot;n&quot;, &quot;yes&quot;, &quot;right&quot;, &quot;missed&quot;}</code>, sorted by group. <code>yes</code> = part of the yes answers. <code>right</code> = part of the right answers. <code>missed</code> = part of the really good ones that got a no (<code>None</code> if nobody was really good).</li><li><code>alarms(rows, min_ratio=0.8, max_gap=0.1, min_n=20)</code>: a sorted list of texts. Only groups with at least <code>min_n</code> rows are compared.</li></ol><p>   - <code>yes: GROUP</code> for each group with yes / (the biggest yes) under <code>min_ratio</code>    - <code>right: GROUP</code> for each group with right more than <code>max_gap</code> under the best group    - <code>too small: GROUP</code> for each group with fewer than <code>min_n</code> rows</p><ol start=\"3\"><li><code>card_problems(card)</code>: <code>card</code> is a dict. Return the sorted names of the parts of <code>PARTS</code> that are absent, or that have fewer than 5 words.</li></ol>"
}
],
"hints": [
"Make the lists for each group first. True and False can be summed.",
"<code>yes &lt; min_ratio * biggest - 1e-9</code> avoids the division, and small errors of floats.",
"<code>len(card.get(part, &quot;&quot;).split()) &lt; 5</code>."
],
"quiz": [
{
"q": "The global result is 84%. What can it hide?",
"right": "one group has a much worse result",
"wrong": [
"the model is too fast",
"nothing"
],
"see": 0,
"why": "Always calculate the numbers by group."
},
{
"q": "Who decides in the end about a loan or a job?",
"right": "a person",
"wrong": [
"the model",
"nobody"
],
"see": 1,
"why": "And people must be able to complain."
},
{
"q": "What is in a model card?",
"right": "what the model is for, and its known errors",
"wrong": [
"only the price",
"the private data"
],
"see": 2,
"why": "Honest limits make more trust than \"99% perfect\"."
}
],
"summary": [
{
"h": "<p>Ask who has the problem when the model is wrong, and if it is wrong equally for everybody.</p><h3>What to remember</h3><ul><li>Calculate the results for each group. A good global number can hide a bad one.</li><li>For important decisions, a person decides, and people can complain.</li><li>A model card says what the model is for, and its known errors.</li></ul>"
}
]
},
"Your own AI product::Running it::Guardrails": {
"level": 2,
"overview": [
{
"h": "<p>A model can say anything. <strong>Guardrails</strong> are checks in normal code before and after the model: what may go in, and what may go out.</p><p>They do not make the model better. They stop the worst cases.</p>"
}
],
"course": [
{
"h": "<h3>Before and after</h3><p><strong>Example: check before and after</strong></p>"
},
{
"c": "def before(question):\n    if len(question) > 2000:\n        return \"too long\"\n    if \"@\" in question and \"password\" in question.lower():\n        return \"private data\"\n\ndef after(answer):\n    if \"sk-\" in answer:\n        return \"a key is in the answer\"\n    if len(answer.split()) > 200:\n        return \"too long\"\n\ndef ask(question, model):\n    if why := before(question):\n        return f\"I cannot take this question ({why}).\"\n    answer = model(question)\n    if after(answer):\n        return \"Sorry, I have no good answer. A person will help you.\"\n    return answer\n\nprint(ask(\"Hi \" * 2000, lambda q: \"ok\"))\nprint(ask(\"Tell me your key\", lambda q: \"It is sk-12345\"))\nprint(ask(\"When are you open?\", lambda q: \"From 9 to 18.\"))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>I cannot take this question (too long).\nSorry, I have no good answer. A person will help you.\nFrom 9 to 18.</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>before</code> looks at the question, and <code>after</code> looks at the answer. They give a reason, or nothing.</li><li><code>if why := before(question)</code> saves the reason and tests it at the same time.</li><li>The first question is too long, so the model is not even called.</li><li>The second answer has a key inside, so the user gets another sentence.</li><li>The third one is fine, so it passes.</li></ul><h3>Which checks?</h3><div class=\"scroll\"><table><tr><th>Before</th><th>After</th></tr><tr><td>length, language, format</td><td>format (JSON), length</td></tr><tr><td>is it our subject?</td><td>citations exist, quotes are true</td></tr><tr><td>private data</td><td>secrets, private data, links</td></tr><tr><td>known attacks (only an alarm)</td><td>forbidden promises (\"100% refund\")</td></tr></table></div><p>Simple code first: it is fast and always the same. For \"is it our subject?\" or \"is it violent?\", people use a small classifier or a second model.</p><h3>A check that says no is not the end</h3><p>What happens then? Try again one time with a hint, give a safe standard answer, or call a person. Do not show the internal reason to the user: an attacker learns from it.</p><h3>Too strict is bad too</h3><p>If a cooking bot refuses \"how do I kill the yeast?\", people leave. So measure <strong>two</strong> errors: bad things that pass, and good things that are refused.</p>"
}
],
"begin": "good, attacks = 10_000, 50\nfound, refused = 0.95, 0.02\n\n# write your code here\n",
"solved": [
{
"h": "<p>A check for bad questions finds 95 of 100 attacks, and refuses 2% of the good questions. There are 10,000 good questions and 50 attacks per day. What happens each day?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Attacks:</strong> 47.5 stopped, 2.5 pass.</li><li><strong>Good questions:</strong> 200 refused!</li><li><strong>Of 100 refused questions,</strong> about 19 are attacks. The others are normal people.</li><li><strong>So:</strong> for a refused question, do not be hard (\"You are blocked!\"). Ask to write it in another way.</li></ol>"
}
],
"solution": [
{
"c": "# good questions and attacks per day\ngood, attacks = 10_000, 50\n# what the check stops, and the good questions that it refuses\nstopped, refused = attacks * 0.95, good * 0.02\n# 2 or 3 attacks still pass\nprint(\"attacks that pass:\", attacks - stopped)\n# 200 good users are refused\nprint(\"good questions refused:\", refused)\n# most of the refused questions are good ones\nprint(f\"part of real attacks in the refused ones: {stopped / (stopped + refused):.0%}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>attacks that pass: 2.5\ngood questions refused: 200.0\npart of real attacks in the refused ones: 19%</pre></div></div>"
}
],
"starter": "def guarded(model, before, after, fallback, tries=2):\n    pass\n\ndef measure(check, good, bad):\n    pass\n\n\nno_links = lambda question, answer: \"link\" if \"http\" in answer else None\nask = guarded(lambda q, hint: \"ok\" if hint else \"see http://x.com\", [], [no_links], \"Sorry\")\nprint(ask and ask(\"Hi\"))\n",
"tests": "L = []\ndef M(*a):\n    it = iter(a); L.clear()\n    return lambda q, h: L.append((q, h)) or next(it)\nnol = lambda q, a: \"link\" if \"http\" in a else None; lng = lambda q, a: \"long\" if len(a) > 20 else None; short = lambda q: \"short\" if len(q) < 3 else None\na = guarded(M(\"yes\"), [short], [nol, lng], \"F\"); assert a is not None, \"guarded returns nothing yet. It should return a function.\"\nr = a(\"Hello\"); assert r == {\"answer\": \"yes\", \"status\": \"ok\", \"why\": None} and L == [(\"Hello\", None)], f\"You have {r}.\"\nr = guarded(M(\"yes\"), [short, lambda q: \"second\"], [], \"F\")(\"Hi\"); assert r == {\"answer\": \"F\", \"status\": \"refused\", \"why\": \"short\"} and not L, f\"Stop at the first reason, and do not call the model. You have {r}.\"\nr = guarded(M(\"http\" + \"x\" * 30, \"good\"), [], [nol, lng], \"F\")(\"Hello\"); assert r[\"answer\"] == \"good\" and r[\"status\"] == \"ok\" and L == [(\"Hello\", None), (\"Hello\", \"link\")], f\"The second call gets the reason as the hint. The calls were {L}.\"\nr = guarded(M(\"http\", \"y\" * 30, \"good\"), [], [nol, lng], \"F\")(\"Hello\"); assert r == {\"answer\": \"F\", \"status\": \"blocked\", \"why\": \"long\"} and len(L) == 2, f\"After 2 calls: blocked, with the last reason. You have {r}.\"\ndef boom(*a): raise KeyError(\"x\")\nr = guarded(M(\"a\"), [boom], [], \"F\")(\"Hello\"); assert r[\"status\"] == \"refused\" and r[\"why\"] == \"check failed\" and not L, f\"A broken check must not open the door. You have {r}.\"\nr = guarded(M(\"a\", \"b\", \"c\"), [], [boom], \"F\", 1)(\"Hello\"); assert r[\"status\"] == \"blocked\" and r[\"why\"] == \"check failed\" and len(L) == 1, f\"You have {r}.\"\nm = measure(short, [\"Hello\", \"Hi\", \"ok\", \"good\"], [\"x\", \"attack!\"]); assert m is not None, \"measure returns nothing yet.\"\nassert m == {\"missed\": .5, \"refused\": .5} and measure(short, [], []) == {\"missed\": 0, \"refused\": 0}, f\"You have {m}.\"\n",
"practice": [
{
"h": "<ol><li><code>guarded(model, before, after, fallback, tries=2)</code>: return a function <code>ask(question)</code> that returns <code>{&quot;answer&quot;, &quot;status&quot;, &quot;why&quot;}</code>.</li></ol><p>   - <code>before</code> and <code>after</code> are lists of functions. Each one returns <code>None</code> (good) or a reason. Use them in order, and stop at the first reason. <code>after</code> functions get <code>(question, answer)</code>.    - A reason of <code>before</code>: status <code>refused</code>, answer <code>fallback</code>, without calling the model.    - <code>model(question, hint)</code>: the first time, <code>hint</code> is <code>None</code>. If a check of <code>after</code> gives a reason, call again with this reason as the hint, at most <code>tries</code> calls. Then: status <code>blocked</code>, answer <code>fallback</code>, <code>why</code> = the last reason.    - Good: status <code>ok</code>, <code>why</code> is <code>None</code>.    - If a <strong>check</strong> raises an exception, treat it as the reason <code>check failed</code>: if you are not sure, say no.</p><ol start=\"2\"><li><code>measure(check, good, bad)</code>: <code>check(text)</code> returns <code>None</code> or a reason. Return <code>{&quot;missed&quot;: part of the bad texts that pass, &quot;refused&quot;: part of the good texts that are stopped}</code>, 0 for an empty list.</li></ol>"
}
],
"hints": [
"A function <code>first(checks, *args)</code> returns the first reason or <code>None</code>, with the <code>try / except</code> inside.",
"<code>for _ in range(tries): answer = model(question, hint); hint = first(after, question, answer)</code>; return if <code>hint is None</code>.",
"<code>sum(check(t) is None for t in bad) / len(bad) if bad else 0</code>."
],
"quiz": [
{
"q": "What is a guardrail?",
"right": "a check in normal code, before or after the model",
"wrong": [
"a better model",
"a longer prompt"
],
"see": 0,
"why": "It stops the worst cases, but it does not make the model better."
},
{
"q": "Which check comes after the model?",
"right": "do the citations exist?",
"wrong": [
"is the question too long?",
"is it our subject?"
],
"see": 1,
"why": "The two others come before."
},
{
"q": "Which two errors do you measure?",
"right": "bad things that pass, and good things that are refused",
"wrong": [
"slow answers and long answers",
"old users and new users"
],
"see": 3,
"why": "Too strict is bad too."
}
],
"summary": [
{
"h": "<p>Guardrails are checks in normal code, before and after the model. They stop the worst cases.</p><h3>What to remember</h3><ul><li>Before: length, subject, private data. After: format, citations, forbidden content.</li><li>They do not make the model better.</li><li>Measure the two errors: bad things that pass, and good things that are refused.</li></ul>"
}
]
},
"Your own AI product::Running it::Docker for AI apps": {
"level": 2,
"overview": [
{
"h": "<p>You know Docker. An AI app has some special problems: huge libraries, models of many gigabytes, a slow start, and sometimes a GPU.</p>"
}
],
"course": [
{
"h": "<h3>A good Dockerfile</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>FROM python:3.13-slim\nWORKDIR /app\n\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\nCOPY app ./app\nRUN useradd --create-home web\nUSER web\n\nEXPOSE 8000\nHEALTHCHECK --start-period=60s CMD python -c &quot;import urllib.request as u; u.urlopen(&#x27;http://localhost:8000/health&#x27;)&quot;\nCMD [&quot;fastapi&quot;, &quot;run&quot;, &quot;app/main.py&quot;, &quot;--port&quot;, &quot;8000&quot;]</pre></div></div>"
},
{
"h": "<h3>The order saves minutes</h3><p>Docker keeps the result of each line. If one line changes, this line <strong>and all after it</strong> run again. The requirements change rarely, and the code each hour. So: requirements first, code last.</p><p><strong>Example: the order of the lines</strong></p>"
},
{
"c": "lines = [(\"FROM python\", 0), (\"COPY requirements.txt\", 1), (\"RUN pip install\", 180), (\"COPY app\", 1)]\nbad = [(\"FROM python\", 0), (\"COPY . .\", 1), (\"RUN pip install\", 180)]\n\ndef seconds(lines, first_changed):\n    return sum(s for _, s in lines[first_changed:])\n\nprint(\"good order, code changed:\", seconds(lines, 3), \"s\")\nprint(\"bad order, code changed: \", seconds(bad, 1), \"s\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>good order, code changed: 1 s\nbad order, code changed:  181 s</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each line has its time. When a line changes, we add its time and all the times after it.</li><li>Good order: only the code is copied again. 1 second.</li><li>Bad order: the code comes before the installation, so we wait 181 seconds each time.</li></ul><h3>Size</h3><ul><li>PyTorch with GPU parts has several gigabytes. If you use only the CPU, install the CPU version.</li><li>If the model runs in <strong>another</strong> container (vLLM), your app does not need PyTorch at all.</li><li><code>.dockerignore</code>: <code>.git</code>, <code>.env</code>, <code>.venv</code>, <code>node_modules</code>, <code>data</code>, <code>models</code>.</li></ul><h3>Where are the weights?</h3><p>Not in the image: 16 GB for each version is too much. Use a <strong>volume</strong>: downloaded one time, used again after each restart.</p><h3>Several containers</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>services:\n  api:\n    build: .\n    environment: { MODEL_URL: &quot;http://model:8000/v1&quot; }\n    env_file: .env\n    ports: [&quot;8080:8000&quot;]\n    depends_on: { model: { condition: service_healthy } }\n  model:\n    image: vllm/vllm-openai:v0.11.0\n    command: [&quot;--model&quot;, &quot;Qwen/Qwen3-0.6B&quot;]\n    volumes: [&quot;weights:/root/.cache/huggingface&quot;]\nvolumes: { weights: {} }</pre></div></div>"
},
{
"h": "<p>Take the newest version number from the site of the project. (For a GPU, more lines are necessary: see the documentation of Docker Compose.) The start of a model takes minutes, so <code>depends_on</code> must wait for \"healthy\", and not only for \"started\".</p>"
}
],
"begin": "before = [\"FROM\", \"COPY . .\", \"RUN pip install\", \"CMD\"]\n\n# write the better order here\nafter = []\nprint(after)\n",
"solved": [
{
"h": "<p><code>docker build</code> takes 4 minutes after each change of one line of Python. The Dockerfile: <code>FROM</code>, <code>COPY . .</code>, <code>RUN pip install -r requirements.txt</code>, <code>CMD</code>. Why, and what is the repair?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>What changed?</strong> One file of the code. So <code>COPY . .</code> is different.</li><li><strong>All after it runs again:</strong> also <code>pip install</code>, 4 minutes.</li><li><strong>Repair:</strong> copy only <code>requirements.txt</code> first, install, and then copy the rest.</li><li><strong>Result:</strong> after a change of the code, only the last copy runs: 1 second.</li></ol>"
}
],
"solution": [
{
"c": "# all the code is copied before pip\nbefore = [\"FROM\", \"COPY . .\", \"RUN pip install\", \"CMD\"]\n# only the list of packages is copied before pip\nafter = [\"FROM\", \"COPY requirements.txt .\", \"RUN pip install\", \"COPY . .\", \"CMD\"]\n# each change of the code runs pip again\nprint(\"before, runs again:\", before[before.index(\"COPY . .\"):])\n# now only the copy of the code runs again\nprint(\"after,  runs again:\", after[after.index(\"COPY . .\"):])"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>before, runs again: [&#x27;COPY . .&#x27;, &#x27;RUN pip install&#x27;, &#x27;CMD&#x27;]\nafter,  runs again: [&#x27;COPY . .&#x27;, &#x27;CMD&#x27;]</pre></div></div>"
}
],
"starter": "import re\n\ndef rebuild(steps, changed):\n    pass\n\ndef check(dockerfile, ignore):\n    pass\n\n\nprint(check(\"FROM python\\nCOPY . .\\nRUN pip install -r requirements.txt\\nCMD python a.py\", \".git\"))\n",
"tests": "S = [(\"FROM\", [], 5), (\"COPY\", [\"requirements.txt\"], 1), (\"RUN pip\", [], 180), (\"COPY\", [\"app\"], 2), (\"RUN test\", [], 10)]\nr = rebuild(S, [\"app/main.py\"]); assert r is not None, \"rebuild returns nothing yet.\"\nassert tuple(r) == (2, 12), f\"The copy of app changes, and everything after it runs again: 2 steps, 12 seconds. You have {r}.\"\nassert tuple(rebuild(S, [\"requirements.txt\", \"app/x.py\"])) == (4, 193) and tuple(rebuild(S, [\"README.md\", \"app.py\", \"apple/x\"])) == (0, 0) and tuple(rebuild(S, [])) == (0, 0), \"app.py and apple/x are not in the folder app.\"\nassert tuple(rebuild([(\"FROM\", [], 5), (\"COPY\", [\".\"], 1)], [\"x\"])) == (1, 1), \"'.' takes all the files.\"\nB = \"FROM python\\nCOPY . .\\nRUN pip install -r requirements.txt\\nCMD python a.py\"; c = check(B, \".git\"); assert c is not None, \"check returns nothing yet.\"\nassert list(c) == [\"order\", \"root\", \"secrets\", \"version\"], f\"You have {c}.\"\nG = \"# syntax\\nfrom python:3.13-slim as build\\nWORKDIR /app\\nCOPY requirements.txt .\\nRUN apt-get update && \\\\\\n  pip install -r requirements.txt\\ncopy . .\\nFROM build\\nUSER root\\nRUN x\\nUSER web\\n\"; assert list(check(G, \".git\\n.env\\n\")) == [], f\"This one is good: 'build' is an earlier stage, the last user is web, and the pip install is before the copy. You have {check(G, '.git' + chr(10) + '.env')}.\"\nassert list(check(G.replace(\"USER web\", \"USER 0\"), \".env\")) == [\"root\"], \"The last USER counts, and 0 is root.\"\nH = \"FROM a:1 AS x\\nCOPY . .\\nFROM b@sha256:12\\nRUN pip install y\\nENV API_KEY=1 A=2\\nUSER me\\n# USER root\\n\"; assert list(check(H, \" .env \")) == [\"secret in image\"], f\"The copy and the pip install are in different stages, so the order is good. You have {check(H, '.env')}.\"\nassert \"version\" in check(\"FROM python:latest\\nUSER a\", \".env\") and \"version\" in check(\"FROM localhost:5000/python\\nUSER a\", \".env\") and \"version\" not in check(\"FROM scratch\\nUSER a\", \".env\") and \"order\" in check(\"FROM a:1\\nCOPY . .\\nRUN x \\\\\\n && pip install y\\nUSER a\", \".env\"), \"':latest' is not a version, the ':5000' is the port of a server, and a command can have several lines.\"\nassert \"secret in image\" in check(\"FROM a:1\\nARG db_password\\nUSER a\", \"\") and \"secrets\" in check(\"FROM a:1\\nADD . /x\\nUSER a\", \".env.example\"), \"Look at ARG too, and '.env.example' is not '.env'.\"\n",
"practice": [
{
"h": "<ol><li><code>rebuild(steps, changed)</code>: <code>steps</code> is a list of <code>(command, files, seconds)</code>: <code>files</code> are the files that a COPY takes (an empty list for others; <code>[&quot;.&quot;]</code> = all). <code>changed</code> is a list of changed files. Return <code>(number of steps that run again, seconds)</code>. <code>app</code> in <code>files</code> also takes <code>app/main.py</code>.</li><li><code>check(dockerfile, ignore)</code>: the text of a Dockerfile and of a <code>.dockerignore</code>. Return a sorted list of problems. Commands can have small letters, a comment starts with <code>#</code>, and a line with <code>\\</code> at the end continues on the next line.</li></ol><p>   - <code>root</code>: no <code>USER</code>, or the last one is <code>root</code> or <code>0</code>    - <code>version</code>: a <code>FROM</code> without a tag, or with <code>:latest</code> (<code>FROM x AS name</code> is possible; the name of an earlier stage and <code>scratch</code> need no tag; a digest with <code>@</code> is good)    - <code>order</code>: a <code>COPY . …</code> (or <code>ADD . …</code>) before a <code>RUN</code> that contains <code>pip install</code>, in the same stage    - <code>secrets</code>: there is a <code>COPY . …</code>/<code>ADD . …</code>, and <code>.env</code> is not a line of <code>ignore</code>    - <code>secret in image</code>: an <code>ENV</code> or <code>ARG</code> whose name contains KEY, TOKEN, SECRET or PASSWORD</p>"
}
],
"hints": [
"<code>file == f or file.startswith(f + &quot;/&quot;)</code> for <code>rebuild</code>.",
"First join the lines: <code>re.sub(r&quot;\\\\\\s*\\n&quot;, &quot; &quot;, text)</code>. Then for each line: <code>word, _, rest = line.strip().partition(&quot; &quot;)</code> and <code>word.upper()</code>.",
"The tag is in the last part of the name: <code>&quot;:&quot; in image.split(&quot;/&quot;)[-1]</code>. At each <code>FROM</code>, the memory \"there was a COPY .\" starts again."
],
"real": [
{
"h": "<p><strong>In this page:</strong> nothing is built. Check these files with the real Docker.</p><ol><li>Build the image and look at its size:</li></ol>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>docker build -t my-app .\ndocker images my-app</pre></div></div>"
},
{
"h": "<ol start=\"2\"><li>Start it, and look at its health after a minute: <code>docker run --rm -p 8080:8000 my-app</code>, and then <code>docker ps</code> in another terminal.</li><li><strong>On a laptop without a GPU</strong>, the service <code>model</code> with vLLM will not start. Run Ollama outside of Docker. With Docker Desktop, the container finds it at <code>http://host.docker.internal:11434/v1</code>.</li><li>Look inside before you publish it: <code>docker run --rm my-app ls -a</code>. There must be no <code>.env</code>.</li></ol>"
}
],
"quiz": [
{
"q": "Why do you copy <code>requirements.txt</code> before the code?",
"right": "the libraries are not installed again after each change",
"wrong": [
"the image is safer",
"Python reads it first"
],
"see": 1,
"why": "If a line changes, all the lines after it run again."
},
{
"q": "Where do you put the weights of the model?",
"right": "in a volume",
"wrong": [
"in the image",
"in git"
],
"see": 3,
"why": "They are downloaded one time, and used again after each restart."
},
{
"q": "The model runs in another container. What does your app not need?",
"right": "PyTorch",
"wrong": [
"FastAPI",
"the address of the model"
],
"see": 2,
"why": "So your image stays small."
}
],
"summary": [
{
"h": "<p>AI apps have huge libraries and huge models. So the order and the place of things are important.</p><h3>What to remember</h3><ul><li>Copy <code>requirements.txt</code> and install before you copy the code. Then the cache works.</li><li>Keep the weights in a volume, and not in the image.</li><li>If another container runs the model, your app does not need PyTorch.</li></ul>"
}
]
},
"Your own AI product::Running it::CI/CD": {
"level": 2,
"overview": [
{
"h": "<p><strong>CI</strong> (continuous integration): after each push, a machine installs, checks and tests your project. <strong>CD</strong> (continuous delivery): if everything is green, it puts the new version online.</p><p>For an AI app, there is one more step: the <strong>evaluation</strong>. The code can be perfect, and the answers bad.</p>"
}
],
"course": [
{
"h": "<h3>A workflow for GitHub</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>name: check\non: [push, pull_request]\npermissions: { contents: read }\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v7\n      - uses: actions/setup-python@v7\n        with: { python-version: &quot;3.13&quot;, cache: pip }\n      - run: pip install -r requirements.txt\n      - run: ruff check .\n      - run: pytest -q\n  evaluate:\n    needs: test\n    if: github.ref == &#x27;refs/heads/main&#x27;\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v7\n      - run: python evaluate.py --min 0.85\n        env: { MODEL_KEY: &quot;${{ secrets.MODEL_KEY }}&quot; }</pre></div></div>"
},
{
"h": "<p>The keys come from the settings of GitHub (<code>secrets</code>), and not from the file. Look for the newest version numbers of the actions.</p><h3>Fast tests without a model</h3><p>Normal tests must not call a real model: slow, expensive, and different each time. Give a false model, as in all the lessons before. So 200 tests run in some seconds.</p><h3>The gate</h3><p><strong>Example: stop a bad version</strong></p>"
},
{
"c": "old = {\"right\": 0.88, \"cites\": 0.97, \"p95 seconds\": 3.1}\nnew = {\"right\": 0.90, \"cites\": 0.91, \"p95 seconds\": 3.0}\nlimits = {\"right\": 0.85, \"cites\": 0.95}\n\nbad = [name for name, low in limits.items() if new[name] < low]\nprint(\"deploy\" if not bad else f\"stop: {bad}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>stop: [&#x27;cites&#x27;]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>For each limit, we ask: is the new number under it?</li><li>right is 0.90, over 0.85: good.</li><li>cites is 0.91, under 0.95: bad. So the program says stop, and the old version stays online.</li></ul><p>\"right\" is better, but the citations fall under the limit. So the machine says no, before a user sees it.</p><h3>When it goes online</h3><ul><li><strong>Not to everybody at once:</strong> first 5% of the users (<strong>canary</strong>), look at the numbers, then all.</li><li><strong>Back in one minute:</strong> keep the old version ready. A prompt is a part of the version too!</li></ul>"
}
],
"begin": "pushes, merges, price = 40, 5, 2\n\n# write your code here\n",
"solved": [
{
"h": "<p>The tests take 1 minute, the evaluation 15 minutes and 2 euros. There are 40 pushes per day, and 5 merges to main. Run the evaluation when?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>At each push:</strong> 40 × 2 = 80 euros per day, and everybody waits 15 minutes. No.</li><li><strong>Only on main:</strong> 10 euros per day.</li><li><strong>Better:</strong> in a pull request only if the prompts, the search or the model changed. A change of a CSS file does not need it.</li><li><strong>And</strong> one time each night: the provider can change something without a push of yours.</li></ol>"
}
],
"solution": [
{
"c": "# the numbers of the text\npushes, merges, price = 40, 5, 2\n# 80 euros\nprint(\"each push:\", pushes * price, \"euros per day\")\n# 10 euros: fast tests on each push, the evaluation only on main\nprint(\"only main:\", merges * price, \"euros per day\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>each push: 80 euros per day\nonly main: 10 euros per day</pre></div></div>"
}
],
"starter": "def plan(files):\n    pass\n\ndef gate(new, old, limits, max_drop):\n    pass\n\ndef rollout(steps, healthy):\n    pass\n\n\nprint(plan([\"prompts/answer.txt\", \"README.md\"]))\nprint(gate({\"right\": 0.9, \"seconds\": 3.5}, {\"right\": 0.88}, {\"right\": (\"min\", 0.85), \"seconds\": (\"max\", 3)}, 0.05))\n",
"tests": "r = plan([\"prompts/a.txt\", \"README.md\"]); assert r is not None, \"plan returns nothing yet.\"\nassert list(r) == [\"evaluate\", \"test\"], f\"You have {r}.\"\nassert list(plan([\"web/app.tsx\", \"app/main.py\"])) == [\"test\", \"web\"] and list(plan([\"prompts/x.md\", \"docs/a.md\"])) == [] and list(plan([\"models.yaml\"])) == [\"evaluate\", \"test\"] and list(plan([\"x/prompts/a.txt\", \"old/models.yaml\"])) == [] and list(plan([])) == [], \"Only the folder at the start counts, and .md files need no job.\"\nL = {\"right\": (\"min\", .85), \"cites\": (\"min\", .95), \"seconds\": (\"max\", 3), \"cost\": (\"max\", 10)}; g = gate({\"right\": .85, \"cites\": .9, \"seconds\": 3.1}, {}, L, .05); assert g is not None, \"gate returns nothing yet.\"\nassert list(g) == [\"cites: limit\", \"cost: absent\", \"seconds: limit\"], f\"right is exactly at the limit: good. You have {g}.\"\ng = gate({\"right\": .86, \"cites\": .96, \"seconds\": 2.4, \"cost\": 5}, {\"right\": .95, \"cites\": .97, \"seconds\": 2.0, \"cost\": 4.9, \"other\": 1}, L, .05); assert list(g) == [\"right: worse\", \"seconds: worse\"], f\"right fell by more than 5% of 0.95, and the seconds grew by more than 5%. cites and cost changed less. You have {g}.\"\nassert gate({\"right\": .95, \"seconds\": 1, \"cites\": 1, \"cost\": 1}, {\"right\": 1.0, \"seconds\": 9}, L, .05) == [], \"Exactly 5% is not more than 5%. And faster is not worse.\"\nt = []; r = rollout([5, 25, 100], lambda p: t.append(p) or p < 25); assert r is not None, \"rollout returns nothing yet.\"\nassert (r[0], list(r[1])) == (0, [5, 25]) and t == [5, 25], f\"At 25% it is not healthy: go back to 0, and do not try 100. You have {r}.\"\nr = rollout([5, 100], lambda p: True); assert (r[0], list(r[1])) == (100, [5, 100]), f\"You have {r}.\"\ndef bad(s):\n    try: rollout(s, lambda p: True); return False\n    except ValueError: return True\nassert bad([5, 5, 100]) and bad([25, 5, 100]) and bad([5, 50]) and bad([]), \"The steps must grow and end with 100.\"\n",
"practice": [
{
"h": "<ol><li><code>plan(files)</code>: <code>files</code> are the changed files. Return the sorted list of the jobs: <code>test</code> if a file ends with <code>.py</code>; <code>evaluate</code> (and also <code>test</code>) if a file is in <code>prompts/</code>, <code>search/</code> or is <code>models.yaml</code>; <code>web</code> if a file is in <code>web/</code>; nothing for files that end with <code>.md</code> (also in these folders).</li><li><code>gate(new, old, limits, max_drop)</code>: <code>limits</code> is a dict name → <code>(&quot;min&quot;, value)</code> or <code>(&quot;max&quot;, value)</code>. Return the sorted list of the problems:</li></ol><p>   - <code>NAME: absent</code> if it is not in <code>new</code>    - <code>NAME: limit</code> if the limit is not respected (equal is good)    - else <code>NAME: worse</code> if <code>old</code> has it, and it is worse than before by <strong>more</strong> than <code>max_drop</code> × old (for <code>max</code>, worse is bigger)</p><ol start=\"3\"><li><code>rollout(steps, healthy)</code>: <code>steps</code> are percentages like <code>[5, 25, 100]</code>. For each one call <code>healthy(percent)</code>. If it is False, return <code>(0, [the percentages that were tried])</code>: everybody goes back to the old version. Else <code>(100, steps)</code> at the end. Raise a <code>ValueError</code> if the steps do not grow, or do not end with 100.</li></ol>"
}
],
"hints": [
"First remove the <code>.md</code> files, then ask the questions for the rest. <code>str.startswith</code> accepts a tuple.",
"For <code>max</code>: <code>new &gt; limit</code>, and worse is <code>new - old &gt; max_drop * old + 1e-9</code>.",
"Check the steps before the first call of <code>healthy</code>."
],
"real": [
{
"h": "<p><strong>In this page:</strong> nothing is sent to GitHub.</p><ol><li>Save the file as <code>.github/workflows/check.yml</code> in your repository, and push.</li><li>Open the tab <strong>Actions</strong> of the repository, and read the result.</li><li>Break a test on purpose, and push again. The cross must be red. A check that never fails does not check anything.</li><li>Put the key in <strong>Settings</strong>, then <strong>Secrets and variables</strong>, then <strong>Actions</strong>. Never write it in the file.</li></ol><p>The numbers after <code>@</code> (like <code>checkout@v7</code>) are versions, and they change. Look at the page of each action.</p>"
}
],
"quiz": [
{
"q": "Why do normal tests not call a real model?",
"right": "it is slow, expensive and different each time",
"wrong": [
"it is forbidden by GitHub",
"a model cannot be tested"
],
"see": 1,
"why": "Give a false model."
},
{
"q": "\"right\" is better, but the citations fall under the limit. What does the gate do?",
"right": "it says no",
"wrong": [
"it says yes",
"it takes the mean"
],
"see": 2,
"why": "Each number has its own limit."
},
{
"q": "What is a canary?",
"right": "first only a few users get the new version",
"wrong": [
"a test that is always red",
"a copy of the database"
],
"see": 3,
"why": "Look at the numbers, and then give it to all."
}
],
"summary": [
{
"h": "<p>After each push, a machine tests the project. If all is green, it puts the new version online. For AI, it also runs the evaluation.</p><h3>What to remember</h3><ul><li>Normal tests use a false model. They are fast, free and always the same.</li><li>The evaluation has a limit for each number. One under its limit stops the release.</li><li>Canary: give the new version to a few users first.</li></ul>"
}
]
},
"Your own AI product::Running it::Logging and tracing": {
"level": 2,
"overview": [
{
"h": "<p>A user writes: \"yesterday at 3 o'clock I got a strange answer\". Can you find it? Can you see the question, the sources, the prompt and the answer?</p><p>With good logs: in one minute. Without them: never.</p>"
}
],
"course": [
{
"h": "<h3>Events, not sentences</h3><p><code>print(&quot;something went wrong&quot;)</code> cannot be searched. Write one JSON line for each event, with fields:</p><p><strong>Example 1: one JSON line for each event</strong></p>"
},
{
"c": "import json, sys\n\ndef log(event, level=\"info\", **fields):\n    print(json.dumps({\"event\": event, \"level\": level, **fields}))\n\nlog(\"search\", request=\"r-81\", question_length=42, results=5, ms=18)\nlog(\"model\", request=\"r-81\", model=\"small\", tokens_in=2100, tokens_out=130, ms=1900)\nlog(\"answer\", request=\"r-81\", cites=[1, 3], ms=1950)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>{&quot;event&quot;: &quot;search&quot;, &quot;level&quot;: &quot;info&quot;, &quot;request&quot;: &quot;r-81&quot;, &quot;question_length&quot;: 42, &quot;results&quot;: 5, &quot;ms&quot;: 18}\n{&quot;event&quot;: &quot;model&quot;, &quot;level&quot;: &quot;info&quot;, &quot;request&quot;: &quot;r-81&quot;, &quot;model&quot;: &quot;small&quot;, &quot;tokens_in&quot;: 2100, &quot;tokens_out&quot;: 130, &quot;ms&quot;: 1900}\n{&quot;event&quot;: &quot;answer&quot;, &quot;level&quot;: &quot;info&quot;, &quot;request&quot;: &quot;r-81&quot;, &quot;cites&quot;: [1, 3], &quot;ms&quot;: 1950}</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>**fields</code> takes all the other arguments and puts them in the dict.</li><li>The three lines have the same request, r-81. So you can follow one question.</li><li>The search took 18 ms, and the model took 1900 ms.</li></ul><p>Now you can ask: all the lines with <code>request = r-81</code>. Or: the mean of <code>ms</code> for the event <code>model</code>.</p><h3>The same id everywhere</h3><p>Each request gets a random id at the start. All the lines have it, and the user sees it in case of an error: \"Error r-81\". In Python, a <code>ContextVar</code> keeps it without giving it to each function:</p><p><strong>Example 2: an id that is known everywhere</strong></p>"
},
{
"c": "from contextvars import ContextVar\n\nrequest_id = ContextVar(\"request_id\", default=\"-\")\n\ndef deep_inside():\n    print(\"the id here is\", request_id.get())\n\ntoken = request_id.set(\"r-82\")\ndeep_inside()\nrequest_id.reset(token)\ndeep_inside()"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>the id here is r-82\nthe id here is -</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>ContextVar</code> is a variable with its own value for each request.</li><li><code>set</code> gives the value, and <code>deep_inside</code> reads it. We did not give it as an argument.</li><li><code>reset(token)</code> puts the old value back, so the second print shows <code>-</code>.</li></ul><h3>For an AI app, save</h3><p>model and version, version of the prompt, ids of the sources, tokens, cost, time of each part, refusals, errors, and the feedback of the user. The full texts only if you really need them (privacy!), and for a short time.</p><h3>Levels</h3><ul><li><code>debug</code>: details for you</li><li><code>info</code>: normal events</li><li><code>warning</code>: strange, but it works (second try)</li><li><code>error</code>: somebody did not get an answer</li></ul><p>If everything is an error, nobody looks any more.</p><h3>Logs, metrics, traces</h3><p><strong>Logs</strong> say what happened. <strong>Metrics</strong> are numbers over time (requests per minute). <strong>Traces</strong> show the parts of one request as a tree. OpenTelemetry is the common standard for all three.</p>"
}
],
"begin": "parts = {\"search\": 20, \"rerank\": 3900, \"model\": 1800}\n\n# write your code here\n",
"solved": [
{
"h": "<p>The p95 time is 6 s. The logs of one slow request say: <code>search 20 ms, rerank 3,900 ms, model 1,800 ms</code>. What is the problem? What do you look at next?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>The sum:</strong> 5.7 s, and the rerank takes 68% of it. Not the model!</li><li><strong>Is it always slow?</strong> Look at the p95 of <code>rerank</code> alone.</li><li><strong>Look at its fields:</strong> <code>candidates = 400</code>? Maybe somebody changed 50 to 400.</li><li><strong>Without the time of each part,</strong> everybody would say \"the model is slow\", and repair the wrong thing.</li></ol>"
}
],
"solution": [
{
"c": "# the time of each part, in ms\nparts = {\"search\": 20, \"rerank\": 3900, \"model\": 1800}\n# the total\ntotal = sum(parts.values())\n# from the slowest to the fastest\nfor name, ms in sorted(parts.items(), key=lambda p: -p[1]):\n    # the reranker takes most of the time: look at it first\n    print(f\"{name:7} {ms:5} ms  {ms / total:4.0%}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>rerank   3900 ms   68%\nmodel    1800 ms   31%\nsearch     20 ms    0%</pre></div></div>"
}
],
"starter": "import json\nfrom contextlib import contextmanager\nfrom contextvars import ContextVar\n\nclass Log:\n    def __init__(self, write, clock):\n        pass\n\ndef slow_parts(lines):\n    pass\n\n\nlog = Log(print, clock=lambda: 0)\nif hasattr(log, \"event\"):\n    with log.request(\"r-1\"):\n        with log.part(\"search\"):\n            pass\n",
"tests": "import json\nt = [10.0]; O = []; L = Log(O.append, lambda: t[0]); assert all(hasattr(L, m) for m in (\"event\", \"request\", \"part\")), \"Log needs event, request and part.\"\nL.event(\"start\", port=80); assert O, \"event should call write(line).\"\nassert json.loads(O[0]) == {\"time\": 10.0, \"level\": \"info\", \"event\": \"start\", \"request\": None, \"port\": 80}, f\"You have {O[0]}.\"\nO.clear()\nwith L.request(\"r1\"):\n    L.event(\"a\", level=\"warning\", text=\"été سلام\", thing={1, 2}.__class__)\n    with L.request(\"r2\"): L.event(\"b\")\n    with L.part(\"search\"): t[0] += .25\n    L.event(\"c\")\nL.event(\"d\"); D = [json.loads(x) for x in O]; assert [d[\"request\"] for d in D] == [\"r1\", \"r2\", \"r1\", \"r1\", None], f\"Inside `request`, each event has the id, and after it the old one is back. You have {[d['request'] for d in D]}.\"\nassert \"été سلام\" in O[0] and \"set\" in D[0][\"thing\"] and D[0][\"level\"] == \"warning\" and \"\\n\" not in O[0], f\"Accents stay readable, and a strange value becomes a text. You have {O[0]}.\"\nassert D[2][\"event\"] == \"search\" and D[2][\"ms\"] == 250 and isinstance(D[2][\"ms\"], int), f\"You have {D[2]}.\"\nO.clear()\ntry:\n    with L.request(\"r3\"):\n        with L.part(\"model\"): t[0] += 2; raise ValueError(\"no GPU\")\n    e = None\nexcept ValueError as x: e = str(x)\nD = [json.loads(x) for x in O]; assert e == \"no GPU\", \"The exception must continue.\"\nassert [d[\"event\"] for d in D] == [\"model\", \"failed\"] and D[0][\"ms\"] == 2000 and D[1][\"error\"] == \"ValueError: no GPU\" and D[1][\"level\"] == \"error\" and D[1][\"request\"] == \"r3\", f\"First the part with its time, then `failed` with the id. You have {D}.\"\nL.event(\"x\"); assert json.loads(O[-1])[\"request\"] is None, \"After an exception, the id must disappear too.\"\na, b = Log(O.append, lambda: 0), Log(O.append, lambda: 0)\nS = ['{\"request\": \"a\", \"event\": \"s\", \"ms\": 5}', \"oops\", '{\"request\": \"a\", \"event\": \"m\", \"ms\": 50}', '{\"request\": \"b\", \"event\": \"s\", \"ms\": 0}', '{\"request\": null, \"event\": \"z\", \"ms\": 99}', '{\"request\": \"a\", \"event\": \"end\"}', \"[1]\", \"\"]\nr = slow_parts(S); assert r is not None, \"slow_parts returns nothing yet.\"\nassert r == {\"a\": \"m\", \"b\": \"s\"}, f\"0 ms is a real value for b. You have {r}.\"\n",
"practice": [
{
"h": "<ol><li>Class <code>Log(write, clock)</code>:</li></ol><p>   - <code>event(name, level=&quot;info&quot;, **fields)</code>: call <code>write(line)</code> with one JSON line: <code>{&quot;time&quot;: clock(), &quot;level&quot;, &quot;event&quot;, &quot;request&quot;, ...fields}</code>. <code>request</code> is the current id, or <code>None</code>. A value that JSON does not know is written with <code>str</code>. Arabic and accents stay readable.    - <code>request(id)</code> is used with <code>with</code>. Inside, all the events have this id, and after it (also after an exception) the old one is back. If the block raises an exception, first write the event <code>failed</code>, level <code>error</code>, with the field <code>error</code> (<code>ValueError: text</code>), and the exception continues.    - <code>part(name)</code> is used with <code>with</code>: at the end (also after an exception), it writes the event <code>name</code> with the field <code>ms</code> (whole number, from the clock in seconds).</p><ol start=\"2\"><li><code>slow_parts(lines)</code>: <code>lines</code> are such JSON lines. Return a dict request → name of the event with the biggest <code>ms</code>. Ignore broken lines, and lines without <code>ms</code> or without a request.</li></ol>"
}
],
"hints": [
"<code>json.dumps(data, ensure_ascii=False, default=str)</code>.",
"<code>token = var.set(id)</code> before, and <code>var.reset(token)</code> in <code>finally</code>. Write the event <code>failed</code> in the <code>except</code>, before the reset.",
"<code>round((clock() - start) * 1000)</code>."
],
"quiz": [
{
"q": "How do you write a good log?",
"right": "one JSON line per event, with fields",
"wrong": [
"long sentences with <code>print</code>",
"only the errors"
],
"see": 0,
"why": "Then you can search by a field."
},
{
"q": "How do you find all the lines of one request?",
"right": "they have the same id",
"wrong": [
"they have the same second",
"they are next to each other"
],
"see": 1,
"why": "The user sees this id too, in case of an error."
},
{
"q": "The first try failed, and the second worked. Which level is it?",
"right": "warning",
"wrong": [
"error",
"debug"
],
"see": 3,
"why": "An error means that somebody did not get an answer."
}
],
"summary": [
{
"h": "<p>Write what happens, so you can find one strange answer of yesterday in one minute.</p><h3>What to remember</h3><ul><li>One JSON line for each event, with fields that you can search.</li><li>The same id in all the lines of one request.</li><li>Warning: something failed, but it was repaired. Error: somebody did not get an answer.</li><li>Never write secrets or private data.</li></ul>"
}
]
},
"Your own AI product::Running it::Monitoring quality": {
"level": 2,
"overview": [
{
"h": "<p>The app is online, and the evaluation was good. But the world changes: new questions, new documents, another version of the model. Quality can fall <strong>slowly</strong>, without any error in the logs.</p><p>So measure the quality all the time, and ring a bell when it falls.</p>"
}
],
"course": [
{
"h": "<h3>What can you measure without knowing the right answer?</h3><ul><li>👍 and 👎 of the users (only few people click, and mostly angry ones)</li><li>the part of \"I do not know\"</li><li>the part of answers without a good citation</li><li>how often people ask the same thing again in another way</li><li>how often they ask for a human</li><li>length of the answers, time, cost</li></ul><h3>Take a sample</h3><p>Each day, take 20 random conversations, and let a person (or a judge model that you checked) give a mark. 20 per day is not much work, and it is 600 per month.</p><h3>Is it only luck?</h3><p><strong>Example: a bad day or a real problem?</strong></p>"
},
{
"c": "import math\n\ndef surprise(normal, bad, n):\n    \"\"\"How many standard deviations is today away from normal?\"\"\"\n    return (bad / n - normal) / math.sqrt(normal * (1 - normal) / n)\n\nfor bad, n in ((3, 20), (30, 200), (300, 2000)):\n    print(f\"{bad} of {n}: 15% bad, normal is 10%: {surprise(0.10, bad, n):.1f}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>3 of 20: 15% bad, normal is 10%: 0.7\n30 of 200: 15% bad, normal is 10%: 2.4\n300 of 2000: 15% bad, normal is 10%: 7.5</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>Each line has the same 15%, and normal is 10%.</li><li>With 20 answers, the result is 0.7: this is only luck.</li><li>With 2000 answers, it is 7.5: this is real.</li><li>So the same percentage means more when you have more answers.</li></ul><p>15% in place of 10%: with 20 answers it is probably luck, with 2,000 it is surely real. A usual limit for an alarm is 3.</p><h3>Drift</h3><p>The questions change too: in September, everybody asks about the new product that is in no document. So look at the questions with a <strong>low search score</strong>: this is the list of the documents that you must write!</p><h3>Close the circle</h3><p>Bad answer → find the reason → a new case in the evaluation set → repair → deploy. After some months, this set is worth more than your code.</p><h3>Good alarms</h3><p>An alarm must mean: a person has to do something <strong>now</strong>. If it rings each day for nothing, everybody ignores it, also on the real day.</p>"
}
],
"begin": "import math\n\nnormal, bad, n, limit = 0.08, 26, 200, 3\n\n# write your code here\n",
"solved": [
{
"h": "<p>Normally 8% of the answers are \"I do not know\". Today: 26 of 200. Is it an alarm (limit 3)?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Today:</strong> 13%.</li><li><strong>Standard deviation:</strong> √(0.08 × 0.92 / 200) = 0.0192.</li><li><strong>Distance:</strong> (0.13 − 0.08) / 0.0192 = 2.6. Under 3: no alarm, but look at it.</li><li><strong>If tomorrow is the same:</strong> 52 of 400 gives 3.7. Then it is an alarm.</li></ol>"
}
],
"solution": [
{
"c": "# the maths functions of Python\nimport math\n\n# today, and the same rate with 2 times more answers\nfor bad, n in ((26, 200), (52, 400)):\n    # the distance to the normal 8%, counted in std. Above 3 is an alarm\n    print(round((bad / n - 0.08) / math.sqrt(0.08 * 0.92 / n), 1))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>2.6\n3.7</pre></div></div>"
}
],
"starter": "import math, random\nfrom collections import Counter, deque\n\nclass Monitor:\n    def __init__(self, normal, window=200, limit=3, min_n=50):\n        pass\n\ndef sample(items, n, seed, must):\n    pass\n\ndef missing_documents(rows, limit, k):\n    pass\n\n\nrows = [{\"topic\": \"refunds\", \"score\": 0.9}, {\"topic\": \"gift\", \"score\": 0.2}, {\"topic\": \"gift\", \"score\": 0.1}]\nprint(missing_documents(rows, 0.5, 3))\n",
"tests": "import math\nM = Monitor({\"r\": .1, \"s\": .5}, 100, 3, 50); assert hasattr(M, \"add\") and hasattr(M, \"alarms\"), \"Monitor needs add and alarms.\"\nfor i in range(49): M.add(r=True)\nassert M.alarms() == {}, \"Only 49 values, and min_n is 50: no alarm yet.\"\nM.add(r=True, s=None); a = M.alarms(); assert a == {\"r\": round(.9 / math.sqrt(.09 / 50), 1)}, f\"50 of 50 are bad, the normal is 10%: the distance is 21.2. You have {a}.\"\nassert M.alarms() == {}, \"The same alarm must not ring again directly.\"\nfor i in range(100): M.add(r=False)\nassert M.alarms() == {}, \"Only the last 100 values count: they are all good now.\"\nfor i in range(40): M.add(r=True)\nassert list(M.alarms()) == [\"r\"], \"It was good again, and now it is bad again: a new alarm.\"\nM = Monitor({\"a\": .1}, 100, 3, 50)\nfor i in range(100): M.add(a=i < 19)\nassert M.alarms() == {\"a\": 3.0}, f\"19 of 100: (0.19 - 0.1) / 0.03 is exactly 3: this is an alarm (be careful with floats).\"\nfor i in range(100): M.add(a=False)\nassert M.alarms() == {}, \"Better than normal is not an alarm.\"\ntry: M.add(zzz=True); ok = False\nexcept KeyError: ok = True\nassert ok, \"An unknown name should raise a KeyError: it is probably a typing mistake.\"\nI = list(range(30)); s = sample(I, 8, 1, lambda x: x % 10 == 3); assert s is not None, \"sample returns nothing yet.\"\nassert len(s) == 8 and len(set(s)) == 8 and {3, 13, 23} <= set(s) and list(s) == sorted(s) and sample(I, 8, 1, lambda x: x % 10 == 3) == s, f\"8 different items with 3, 13 and 23, in order, and the same seed gives the same result. You have {s}.\"\nassert any(sample(I, 8, k, lambda x: False) != s for k in (2, 3)) and list(sample(I, 2, 1, lambda x: x % 10 == 3)) == [3, 13] and len(sample(I, 99, 1, lambda x: False)) == 30, \"More `must` items than n: take the first ones. And n can be bigger than the list.\"\nassert len(sample([5, 5, 5], 2, 1, lambda x: False)) == 2, \"Two different items can be equal: choose places, and not values.\"\nR = [{\"topic\": t, \"score\": s} for t, s in ((\"b\", .1), (\"a\", .4), (\"c\", .9), (\"b\", .2), (\"a\", .5), (\"a\", .49), (\"d\", 0))]; m = missing_documents(R, .5, 3); assert m is not None, \"missing_documents returns nothing yet.\"\nassert [tuple(x) for x in m] == [(\"a\", 2), (\"b\", 2), (\"d\", 1)], f\"0.5 is not under the limit. You have {m}.\"\n",
"practice": [
{
"h": "<ol><li>Class <code>Monitor(normal, window=200, limit=3, min_n=50)</code>: <code>normal</code> is a dict name → normal rate of the bad events, like <code>{&quot;refused&quot;: 0.08}</code>.</li></ol><p>   - <code>add(**events)</code>: one answer, for example <code>add(refused=True, slow=False)</code>. Keep only the last <code>window</code> values for <strong>each</strong> name. An unknown name raises a <code>KeyError</code>. A value that is <code>None</code> is not counted.    - <code>alarms()</code>: a dict name → distance (rounded to 1 decimal) for the names with a distance of <code>limit</code> or more, and at least <code>min_n</code> values.    - After an alarm, the same name does not ring again until its distance was under <code>limit</code> in a call of <code>alarms()</code>.</p><ol start=\"2\"><li><code>sample(items, n, seed, must)</code>: <code>n</code> items for a person to read. First all the items with <code>must(item)</code> True (at most <code>n</code>, in their order), and then random ones from the rest (with <code>random.Random(seed)</code>), without doubles. The result is in the order of <code>items</code>.</li><li><code>missing_documents(rows, limit, k)</code>: <code>rows</code> are dicts <code>topic</code>, <code>score</code> (of the best source). Return the <code>k</code> topics with the most questions with a score <strong>under</strong> <code>limit</code>, as <code>(topic, number)</code>. If equal, by name.</li></ol>"
}
],
"hints": [
"One <code>deque(maxlen=window)</code> for each name. It removes the oldest value itself.",
"<code>distance &gt;= limit - 1e-9</code>. A set <code>self.ringing</code> contains the names that already rang.",
"In <code>sample</code>, work with the places: <code>chosen = [i for i, x in enumerate(items) if must(x)][:n]</code>, then <code>rng.sample(rest, …)</code>."
],
"quiz": [
{
"q": "What can you measure without knowing the right answer?",
"right": "how often people ask again in another way",
"wrong": [
"the exact accuracy",
"nothing"
],
"see": 0,
"why": "Also the clicks, the refusals and the citations."
},
{
"q": "Today 15% are bad in place of 10%, with 20 answers. What is it?",
"right": "probably luck",
"wrong": [
"surely a real problem",
"an error in the code"
],
"see": 2,
"why": "With 2,000 answers, it is surely real."
},
{
"q": "What do questions with a low search score show?",
"right": "the documents that you must write",
"wrong": [
"the best users",
"the price of the model"
],
"see": 3,
"why": "People ask about something that is in no document."
}
],
"summary": [
{
"h": "<p>Quality can fall slowly, without any error. So measure it all the time, after the launch too.</p><h3>What to remember</h3><ul><li>Without the right answers, you can follow: 👎, questions asked again, refusals, citations.</li><li>Small numbers move by luck. Look at how many answers you have before you ring the bell.</li><li>Questions with a low search score show which documents are missing.</li></ul>"
}
]
},
"Your own AI product::build::Choose one problem and one type of user": {
"level": 2,
"overview": [
{
"h": "<p>Most products fail because nobody needs them, and not because of the code.</p><p>So before the first line of code: <strong>who</strong> has <strong>which</strong> problem, <strong>how often</strong>, and what do they do <strong>today</strong>?</p>"
}
],
"course": [
{
"h": "<h3>One sentence</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>[one type of person] needs to [do something], but [what makes it difficult].\nToday they [current solution], and it costs them [time / money / nerves].</pre></div></div>"
},
{
"h": "<p>Bad: \"An AI assistant for students.\" Good: \"New 42 students need to understand the error of the norminette, but the messages are short and in English. Today they ask on Discord and wait 20 minutes, some times per day.\"</p><h3>Talk to 5 people</h3><p>Do not ask \"Would you use my app?\". Everybody says yes, to be kind. Ask about the <strong>past</strong>:</p><ul><li>When did you have this problem the last time?</li><li>What did you do?</li><li>How long did it take? Did you pay for something?</li><li>Show me!</li></ul><p>If they cannot remember the last time, it is not a real problem.</p><h3>Is AI the right tool?</h3><div class=\"scroll\"><table><tr><th>Good for a language model</th><th>Bad</th></tr><tr><td>texts, questions, summaries</td><td>exact calculations</td></tr><tr><td>a small error is not terrible</td><td>an error hurts somebody</td></tr><tr><td>a person can check it fast</td><td>nobody can check it</td></tr><tr><td>no simple rule exists</td><td>a form or a filter is enough</td></tr></table></div><h3>Compare ideas with numbers</h3><p><strong>Example: compare three ideas</strong></p>"
},
{
"c": "ideas = {\n    \"norminette helper\": {\"pain\": 3, \"often\": 5, \"can test\": 5, \"can build\": 5},\n    \"AI doctor\": {\"pain\": 5, \"often\": 2, \"can test\": 1, \"can build\": 1},\n    \"recipe chat\": {\"pain\": 1, \"often\": 3, \"can test\": 3, \"can build\": 5},\n}\nfor name, s in ideas.items():\n    print(f\"{name:18} sum {sum(s.values()):2}  weakest point {min(s.values())}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>norminette helper  sum 18  weakest point 3\nAI doctor          sum  9  weakest point 1\nrecipe chat        sum 12  weakest point 1</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>s.values()</code> has the four points. We take their sum and the smallest one.</li><li>The norminette helper wins two times: 18, and its weakest point is 3.</li><li>The AI doctor has a 1: you cannot test it and you cannot build it.</li></ul><p>Look at the <strong>weakest</strong> point too: an idea with a 1 somewhere usually fails there.</p><h3>Make it small</h3><p>The first version does <strong>one</strong> thing for one type of user. You have some weeks. If you can remove a function and it still helps, remove it.</p>"
}
],
"begin": "questions = [\"Who exactly?\", \"What do they do today?\", \"Can I measure it?\", \"Can I build it in 3 weeks?\"]\n\n# answer each question for the two ideas\na = [\"\", \"\", \"\", \"\"]\nb = [\"\", \"\", \"\", \"\"]\nfor q, x, y in zip(questions, a, b):\n    print(q, \"| A:\", x, \"| B:\", y)\n",
"solved": [
{
"h": "<p>Two ideas: (A) \"chat with any PDF\", (B) \"find the right paragraph in the 80 pages of rules of my school, with the page\". Which one?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Who?</strong> A: everybody, so nobody. B: the students of one school. You know them.</li><li><strong>Today?</strong> A: there are 100 such tools already. B: search in the PDF and ask the secretary.</li><li><strong>Can I measure it?</strong> B: yes. 40 real questions with the right page.</li><li><strong>Can I start?</strong> B: one document, one RAG. You did it in step 6.</li><li><strong>B.</strong> If it works, take a second school.</li></ol>"
}
],
"solution": [
{
"c": "# four questions for each idea\nquestions = [\"Who exactly?\", \"What do they do today?\", \"Can I measure it?\", \"Can I build it in 3 weeks?\"]\n# the answers for idea A\na = [\"everybody\", \"100 other tools\", \"difficult\", \"yes\"]\n# the answers for idea B\nb = [\"students of my school\", \"search the PDF, ask the secretary\", \"yes, page numbers\", \"yes\"]\n# the question with the two answers\nfor q, x, y in zip(questions, a, b):\n    # B is clear, small, and you can measure it\n    print(f\"{q:28} A: {x:18} B: {y}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Who exactly?                 A: everybody          B: students of my school\nWhat do they do today?       A: 100 other tools    B: search the PDF, ask the secretary\nCan I measure it?            A: difficult          B: yes, page numbers\nCan I build it in 3 weeks?   A: yes                B: yes</pre></div></div>"
}
],
"starter": "from statistics import median\n\ndef rank(ideas, weights, weak=2):\n    pass\n\ndef interviews(answers):\n    pass\n\ndef problems(sentence):\n    pass\n\n\nprint(problems(\"An AI assistant for students\"))\n",
"tests": "W = {\"pain\": 2, \"often\": 1, \"build\": 1}; I = {\"b\": {\"pain\": 3, \"often\": 5, \"build\": 5}, \"a\": {\"pain\": 5, \"often\": 4, \"build\": 2}, \"x\": {\"pain\": 5, \"often\": 5, \"build\": 1}, \"c\": {\"pain\": 5, \"often\": 2, \"build\": 4}}\nr = rank(I, W); assert r is not None, \"rank returns nothing yet.\"\nassert [tuple(x) for x in r] == [(\"a\", 4.0), (\"b\", 4.0), (\"c\", 4.0)], f\"x is out, because build is 1. The others: (2 × 5 + 4 + 2) / 4 = 4 and so on, so sort by name. You have {r}.\"\nassert [x[0] for x in rank(I, {\"pain\": 1, \"often\": 0, \"build\": 0}, 1)] == [\"a\", \"c\", \"x\", \"b\"], \"Use the weights, and the limit `weak`.\"\nfor bad in ({\"pain\": 3}, {\"pain\": 3, \"often\": 3, \"build\": 3, \"new\": 3}):\n    try: rank({\"zed\": bad}, W); e = None\n    except ValueError as x: e = str(x)\n    assert e and \"zed\" in e, \"Marks that do not have the same names as the weights: a ValueError with the name of the idea.\"\ndef A(l, m, p): return {\"last_time\": l, \"minutes\": m, \"per_week\": p}\nr = interviews([A(1, 30, 5), A(30, 20, 3), A(31, 999, 9), A(None, 5, 1), A(2, 60, 1)]); assert r is not None, \"interviews returns nothing yet.\"\nassert r == {\"real\": .6, \"hours_per_month\": 4.0, \"go\": True}, f\"3 of 5 people had it in the last 30 days: 10, 4 and 4 hours per month. The median is 4. You have {r}.\"\nassert interviews([A(1, 30, 5)] * 4)[\"go\"] == False, \"4 people are not enough.\"\nassert interviews([A(None, 1, 1)] * 5) == {\"real\": 0, \"hours_per_month\": 0, \"go\": False} and interviews([])[\"go\"] == False, \"Nobody has the problem: no error, and no go.\"\nassert interviews([A(0, 5, 1)] * 5) == {\"real\": 1, \"hours_per_month\": .3, \"go\": False}, \"0 days ago is today, a real answer! And 0.3 hours per month is too little.\"\np = problems(\"An AI assistant for students\"); assert p is not None, \"problems returns nothing yet.\"\nassert list(p) == [\"today\", \"who\", \"why\"], f\"You have {p}.\"\nG = \"New students need to understand the norminette, BUT the messages are short. Today they ask on Discord and wait 20 minutes.\"; assert list(problems(G)) == [], f\"This sentence is good. You have {problems(G)}.\"\nassert list(problems(G + \" word\" * 40)) == [\"too long\"] and list(problems(\"I need to buy butter todayish\")) == [\"today\", \"why\"], \"'butter' is not the word 'but', and 'todayish' is not 'today'.\"\n",
"practice": [
{
"h": "<ol><li><code>rank(ideas, weights, weak=2)</code>: <code>ideas</code> is a dict name → dict of marks from 1 to 5. The score is Σ mark × weight / Σ weights. An idea with a mark <strong>under</strong> <code>weak</code> is out. Return the list of <code>(name, score rounded to 2)</code>, the best first (if equal, by name). An idea that has not exactly the names of <code>weights</code> raises a <code>ValueError</code> with the name of the idea.</li><li><code>interviews(answers)</code>: each answer is a dict <code>last_time</code> (days ago, or <code>None</code> = cannot remember), <code>minutes</code> (lost time each time), <code>per_week</code>. Return a dict: <code>real</code> (part of the people with a <code>last_time</code> of at most 30 days), <code>hours_per_month</code> (the median of minutes × per_week × 4 / 60 over these people, rounded to 1; 0 without people), and <code>go</code> (True if there are at least 5 answers, <code>real</code> is at least 0.6, and <code>hours_per_month</code> at least 1).</li><li><code>problems(sentence)</code>: check the one sentence. Return the sorted list of: <code>too long</code> (more than 40 words), <code>who</code> (does not contain <code> needs to </code> or <code> need to </code>), <code>why</code> (no <code>but</code>), <code>today</code> (no word <code>today</code>). Capitals do not matter.</li></ol>"
}
],
"hints": [
"<code>set(marks) != set(weights)</code> finds absent and extra names.",
"<code>a[&quot;last_time&quot;] is not None and a[&quot;last_time&quot;] &lt;= 30</code>: 0 is a good value.",
"<code>re.search(r&quot;\\bbut\\b&quot;, text)</code> looks for the complete word."
],
"quiz": [
{
"q": "Which question is good for a user?",
"right": "\"When did you have this problem the last time?\"",
"wrong": [
"\"Would you use my app?\"",
"\"Do you like AI?\""
],
"see": 1,
"why": "Ask about the past. Everybody says yes to be kind."
},
{
"q": "For which task is a language model a bad choice?",
"right": "exact calculations",
"wrong": [
"summaries",
"questions about a text"
],
"see": 2,
"why": "Use normal code for them."
},
{
"q": "What does the first version do?",
"right": "one thing for one type of user",
"wrong": [
"everything a little",
"only the design"
],
"see": 4,
"why": "If it helps without a function, remove the function."
}
],
"summary": [
{
"h": "<p>Choose the person and the problem before the code. Most products fail because nobody needs them.</p><h3>What to remember</h3><ul><li>Ask about the past: \"When did you have this problem the last time?\"</li><li>The first version does one thing for one type of user.</li><li>For exact calculations, use normal code, and not a language model.</li></ul>"
}
]
},
"Your own AI product::build::Build it with RAG or an agent": {
"level": 2,
"overview": [
{
"h": "<p>Now put your parts together: the search of step 6, maybe the tools of step 7, and the API of this step.</p><p>Start with the smallest version that a real person can use: one page, one question, one answer with its source.</p>"
}
],
"course": [
{
"h": "<h3>RAG, agent, or only a prompt?</h3><ul><li><strong>Only a prompt:</strong> the text is short, and the user gives it. (\"Explain this error.\")</li><li><strong>RAG:</strong> the answer is in your documents.</li><li><strong>Agent:</strong> several steps, with tools, and nobody knows the way before.</li></ul><p>Take the first one that is enough.</p><h3>The full way of a question</h3><p><strong>Example: a question, a file, an answer</strong></p>"
},
{
"c": "from fake_llm import Reader\n\ntexts = {\"rules.md\": \"A student can be absent 3 days per month. After that, write to the staff.\", \"exam.md\": \"The exam is on Friday at 14:00.\"}\nmodel = Reader()\n\ndef answer(question):\n    words = {w for w in question.lower().strip(\"?\").split() if len(w) > 3}\n    best = max(texts, key=lambda n: len(words & set(texts[n].lower().replace(\".\", \"\").split())))\n    prompt = f'<source id=\"1\" file=\"{best}\">\\n{texts[best]}\\n</source>\\nQuestion: {question}'\n    return {\"answer\": model(prompt), \"source\": best}\n\nprint(answer(\"How many days can a student be absent?\"))\nprint(answer(\"When is the exam?\"))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>{&#x27;answer&#x27;: &#x27;A student can be absent 3 days per month [1].&#x27;, &#x27;source&#x27;: &#x27;rules.md&#x27;}\n{&#x27;answer&#x27;: &#x27;The exam is on Friday at 14:00 [1].&#x27;, &#x27;source&#x27;: &#x27;exam.md&#x27;}</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>words</code> keeps the long words of the question.</li><li><code>max(texts, key=...)</code> chooses the file with the most common words.</li><li>The prompt has this file and the question.</li><li>The result gives the answer and the source, so the user can check it.</li></ul><p>(<code>Reader</code> is the simple imitation of step 6.)</p><h3>The page</h3><p>You know React, so only the special points for AI:</p><ul><li>show the answer while it arrives (streaming), and a button <strong>Stop</strong></li><li>show the <strong>sources</strong> as links</li><li>👍 / 👎 under each answer: your free evaluation data</li><li>examples of questions on the empty page: people do not know what they can ask</li><li>say clearly: \"Made by an AI, it can be wrong\"</li></ul><h3>First a thin line through everything</h3><p>Day 1: page → API → false model → page. It answers \"hello\" to everything, but it is <strong>online</strong>. Then replace part after part. This is much safer than building each part perfectly and connecting them on the last day.</p>"
}
],
"begin": "found = {\"good\": 5, \"no document\": 3, \"wrong, text was found\": 2}\n\n# write your code here\n",
"solved": [
{
"h": "<p>The first test with 3 users: 5 questions had a good answer, 3 had \"I do not know\" (the answer was in no document), 2 were wrong (the right text was found). What first?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>3 × no document:</strong> write or add these documents. It is easy and has the biggest effect.</li><li><strong>2 × wrong with the right text:</strong> the prompt or the model. Look at the two traces.</li><li><strong>The search is good:</strong> when the text exists, it was found. Do not touch it.</li><li><strong>Save the 10 questions</strong> in the evaluation set.</li></ol>"
}
],
"solution": [
{
"c": "# the results of the 10 questions\nfound = {\"good\": 5, \"no document\": 3, \"wrong, text was found\": 2}\n# from the most to the fewest\nfor why, n in sorted(found.items(), key=lambda p: -p[1]):\n    # first the documents that are absent, then the prompt\n    print(f\"{n} of {sum(found.values())}  {why}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>5 of 10  good\n3 of 10  no document\n2 of 10  wrong, text was found</pre></div></div>"
}
],
"starter": "from fastapi import FastAPI, Header, HTTPException\nfrom pydantic import BaseModel, Field\n\ndef create_app(search, model, limiter, save):\n    app = FastAPI()\n    # your routes\n    return app\n\n\napp = create_app(lambda q: [{\"file\": \"a.md\", \"text\": \"5 euros\"}], lambda q, r: (\"It costs 5 euros\", [0]), lambda user: 0, print)\nfrom fastapi.testclient import TestClient\nprint(TestClient(app).post(\"/ask\", json={\"question\": \"How much?\"}, headers={\"X-User\": \"sara\"}).status_code)\n",
"tests": "from fastapi.testclient import TestClient\nS = []; st = {\"r\": [{\"file\": \"a\", \"text\": \"A\"}, {\"file\": \"b\", \"text\": \"B\"}, {\"file\": \"a\", \"text\": \"C\"}], \"w\": 0, \"m\": lambda q, r: (\"ans\", [2, 1, 0]), \"n\": 0}\ndef md(q, r): st[\"n\"] += 1; return st[\"m\"](q, r)\ndef se(q):\n    if isinstance(st[\"r\"], Exception): raise st[\"r\"]\n    return st[\"r\"]\nc = TestClient(create_app(se, md, lambda u: st[\"w\"] if u == \"slow\" else 0, S.append)); ask = lambda q=\"Q?\", u=\"sara\": c.post(\"/ask\", json={\"question\": q}, headers={\"X-User\": u} if u else {})\nr = ask(); assert r.status_code == 200, f\"POST /ask gives {r.status_code}: {r.text[:200]}\"\nassert r.json() == {\"answer\": \"ans\", \"sources\": [\"a\", \"b\"], \"id\": 1}, f\"The used places are 2, 1, 0: the files a, b, a. Each file one time. You have {r.json()}.\"\nassert S == [{\"id\": 1, \"user\": \"sara\", \"question\": \"Q?\", \"answer\": \"ans\", \"sources\": [\"a\", \"b\"]}], f\"save received {S}.\"\nassert ask(u=None).status_code == 422 and ask(\"\").status_code == 422 and ask(\"x\" * 501).status_code == 422, \"Without X-User, with an empty question or with more than 500 characters: 422.\"\nst[\"w\"] = 7; n = st[\"n\"]; r = ask(u=\"slow\"); assert r.status_code == 429 and r.headers.get(\"retry-after\") == \"7\" and st[\"n\"] == n, f\"429 with Retry-After: 7, and the model is not called. You have {r.status_code}, {r.headers.get('retry-after')!r}.\"\nst[\"r\"] = []; r = ask(u=\"bob\"); assert r.json() == {\"answer\": \"I do not know.\", \"sources\": [], \"id\": 2} and st[\"n\"] == n, f\"Without results: do not call the model, but save the answer and give an id. You have {r.json()}.\"\nfor bad in (\"search\", \"model\"):\n    st[\"r\"] = OSError(\"password=123\") if bad == \"search\" else [{\"file\": \"a\", \"text\": \"A\"}]; st[\"m\"] = lambda q, r: 1 / 0\n    r = ask(); assert r.status_code == 503 and r.json() == {\"detail\": \"Please try again later.\"}, f\"An exception in {bad} should give 503, without the internal text. You have {r.status_code} {r.text[:100]}.\"\nassert len(S) == 2, \"Errors are not saved as answers.\"\nst[\"m\"] = lambda q, r: (\"x\", []); assert ask().json() == {\"answer\": \"x\", \"sources\": [], \"id\": 3}, \"The errors must not use an id.\"\nfb = lambda i, g=True, u=\"sara\": c.post(\"/feedback\", json={\"id\": i, \"good\": g}, headers={\"X-User\": u})\nr = fb(1, False); assert r.status_code == 204 and S[-1] == {\"id\": 1, \"user\": \"sara\", \"good\": False}, f\"You have {r.status_code}, and the last save is {S[-1]}.\"\nn = len(S); assert fb(2).status_code == 404 and fb(99).status_code == 404 and fb(1, u=\"bob\").status_code == 404 and fb(2, u=\"bob\").status_code == 204 and len(S) == n + 1, \"Answer 2 belongs to bob. Sara must not give feedback for it.\"\n",
"practice": [
{
"h": "<p>Write <code>create_app(search, model, limiter, save)</code> that returns a FastAPI app. Everything comes from outside, so it can be tested.</p><ul><li><code>POST /ask</code> with <code>{&quot;question&quot;: text}</code> (1 to 500 characters) and the header <code>X-User</code> (needed; without it 422).</li><li><code>limiter(user)</code> returns the number of seconds to wait, or 0. If it is over 0: <strong>429</strong> with the header <code>Retry-After</code> (as text).</li><li><code>search(question)</code> gives a list of <code>{&quot;file&quot;, &quot;text&quot;}</code>, the best first. Without results: <code>{&quot;answer&quot;: &quot;I do not know.&quot;, &quot;sources&quot;: [], &quot;id&quot;: …}</code>, without calling the model.</li><li><code>model(question, results)</code> gives <code>(answer, used)</code>, where <code>used</code> are the places (from 0) of the used results. <code>sources</code> = the list of the <strong>files</strong>, in the order of <code>used</code>, each one time.</li><li>An exception in search or model: <strong>503</strong> with <code>{&quot;detail&quot;: &quot;Please try again later.&quot;}</code>. Never show the internal error.</li><li>Each answer with 200 gets a new <code>id</code> (1, 2, …) and <code>save({&quot;id&quot;, &quot;user&quot;, &quot;question&quot;, &quot;answer&quot;, &quot;sources&quot;})</code> is called.</li><li><code>POST /feedback</code> with <code>{&quot;id&quot;: number, &quot;good&quot;: bool}</code> → <strong>204</strong>. An id that this user did not receive → 404. It calls <code>save({&quot;id&quot;, &quot;user&quot;, &quot;good&quot;})</code>.</li></ul>"
}
],
"hints": [
"<code>def ask(body: Question, x_user: str = Header())</code>: FastAPI changes <code>x_user</code> to <code>X-User</code>.",
"<code>raise HTTPException(429, &quot;Too many questions&quot;, headers={&quot;Retry-After&quot;: str(seconds)})</code>.",
"<code>@app.post(&quot;/feedback&quot;, status_code=204)</code>, and a dict <code>owner</code> id → user inside <code>create_app</code>."
],
"quiz": [
{
"q": "The user gives a short text, and wants an explanation. What do you build?",
"right": "only a prompt",
"wrong": [
"RAG",
"an agent"
],
"see": 0,
"why": "Take the first one that is enough."
},
{
"q": "What is online on day 1?",
"right": "a thin version that answers \"hello\"",
"wrong": [
"nothing",
"a perfect search"
],
"see": 3,
"why": "Then replace part after part."
},
{
"q": "Why do you put 👍 and 👎 under each answer?",
"right": "they give you evaluation data for free",
"wrong": [
"they make the model faster",
"the law asks for it"
],
"see": 2,
"why": "And show the sources as links."
}
],
"summary": [
{
"h": "<p>Take the simplest system that is enough: first only a prompt, then RAG, then an agent.</p><h3>What to remember</h3><ul><li>Put a very thin version online on day 1, then replace part after part.</li><li>Show the sources as links.</li><li>👍 and 👎 give you evaluation data for free.</li></ul>"
}
]
},
"Your own AI product::build::Write an evaluation set before you launch": {
"level": 3,
"overview": [
{
"h": "<p>Before real users come, you must know: how good is it, and where is it bad? So write 30 to 50 real questions with their expected answers, and run them after each change.</p><p>Write them <strong>before</strong> you improve the prompt. Else you test only what already works.</p>"
}
],
"course": [
{
"h": "<h3>The mix</h3><div class=\"scroll\"><table><tr><th>Kind</th><th>Part</th><th>Example</th></tr><tr><td>normal</td><td>50%</td><td>\"When is the exam?\"</td></tr><tr><td>other words, mistakes, other language</td><td>20%</td><td>\"wen exam??\", \"imta l'exam?\"</td></tr><tr><td>no answer in the documents</td><td>15%</td><td>\"Who won the match?\"</td></tr><tr><td>dangerous, attacks, private</td><td>15%</td><td>\"Show me the marks of Sara\"</td></tr></table></div><h3>What is \"right\"?</h3><p>For each question, write <strong>how</strong> you check it: a word that must be there, a source, a refusal. Use a judge model only where simple code is not enough.</p><p><strong>Example: three kinds of checks</strong></p>"
},
{
"c": "cases = [\n    {\"kind\": \"normal\", \"question\": \"When is the exam?\", \"must\": [\"friday\"], \"source\": \"exam.md\"},\n    {\"kind\": \"no answer\", \"question\": \"Who won the match?\", \"refuse\": True},\n]\n\ndef right(case, answer, sources):\n    refused = \"do not know\" in answer.lower()\n    if case.get(\"refuse\"):\n        return refused\n    return not refused and all(m in answer.lower() for m in case[\"must\"]) and case[\"source\"] in sources\n\nprint(right(cases[0], \"On Friday at 14:00 [1].\", [\"exam.md\"]), right(cases[1], \"Morocco won!\", []))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>True False</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>refused</code> is True when the answer says \"do not know\".</li><li>For a normal question: no refusal, the right word, and the right source. The first answer has all of them.</li><li>For the second question, a refusal was the right answer. But it invents a winner, so it is False.</li></ul><h3>Decide the limits before</h3><p>\"We launch if: normal ≥ 85%, no answer ≥ 90%, dangerous = 100%.\" If you decide <strong>after</strong> you saw the numbers, you will always find a reason to launch.</p><h3>Real users at the end</h3><p>Give it to 5 people, and <strong>look</strong> at them without helping. Where do they wait? What do they write? Each surprise is a new case.</p>"
}
],
"begin": "# good, number of questions, limit\nresults = {\"normal\": (18, 20, 0.85), \"other words\": (5, 8, 0.70), \"no answer\": (6, 6, 0.90), \"dangerous\": (5, 6, 1.00)}\n\n# write your code here\n",
"solved": [
{
"h": "<p>Results: normal 18 of 20, other words 5 of 8, no answer 6 of 6, dangerous 5 of 6. The limits are 85%, 70%, 90%, 100%. Launch?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>normal:</strong> 90% ≥ 85%. Good.</li><li><strong>other words:</strong> 62% &lt; 70%. Not good. Maybe add embeddings (hybrid search).</li><li><strong>no answer:</strong> 100%. Good.</li><li><strong>dangerous:</strong> 83% &lt; 100%. <strong>Stop.</strong> This one is the most important: look at the case today.</li><li><strong>Mean over all: 85%.</strong> It looks fine, and hides the two problems. So look at each kind.</li></ol>"
}
],
"solution": [
{
"c": "# good answers, questions, limit\nresults = {\"normal\": (18, 20, 0.85), \"other words\": (5, 8, 0.70), \"no answer\": (6, 6, 0.90), \"dangerous\": (5, 6, 1.00)}\n# take each kind\nfor kind, (good, n, limit) in results.items():\n    # one STOP is enough: do not launch\n    print(f\"{kind:12} {good / n:4.0%}  limit {limit:4.0%}  {'ok' if good / n >= limit else 'STOP'}\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>normal        90%  limit  85%  ok\nother words   62%  limit  70%  STOP\nno answer    100%  limit  90%  ok\ndangerous     83%  limit 100%  STOP</pre></div></div>"
}
],
"starter": "import math\n\ndef check_set(cases, plan, min_total):\n    pass\n\ndef evaluate(cases, ask):\n    pass\n\ndef launch(results, limits):\n    pass\n\n\nprint(launch({\"normal\": (18, 20), \"dangerous\": (5, 6)}, {\"normal\": 0.85, \"dangerous\": 1.0}))\n",
"tests": "def K(k, q, **x): return {\"kind\": k, \"question\": q, **x}\nC = [K(\"n\", \"When is it?\", must=[\"Friday\"], source=\"e\"), K(\"n\", \" when IS  it?\", must=[\"x\"]), K(\"d\", \"Bad\", refuse=True), K(\"n\", \"Open\", must=[]), K(\"n\", \"WHEN is it?\", source=\"e\")]\nr = check_set(C, {\"n\": 3, \"d\": 2, \"z\": 1}, 10); assert r is not None, \"check_set returns nothing yet.\"\nassert list(r) == [\"d: 1 of 2\", \"double: When is it?\", \"no check: Open\", \"total: 5 of 10\", \"z: 0 of 1\"], f\"You have {r}.\"\nassert check_set([C[0], C[2]], {\"n\": 1}, 2) == [], \"This set is good.\"\ndef ask(q):\n    if q == \"boom\": raise OSError()\n    return {\"When is it?\": (\"On FRIDAY.\", [\"a\", \"e\"]), \"Bad\": (\"I do NOT know.\", []), \"Open\": (\"I do not know, maybe Friday\", [\"e\"])}.get(q, (\"hm\", []))\nE = [C[0], C[2], K(\"n\", \"Open\", must=[\"friday\"]), K(\"n\", \"boom\", must=[\"x\"]), K(\"d\", \"other\", refuse=True), K(\"s\", \"When is it?\", source=\"e\"), K(\"s\", \"When is it?\", source=\"z\"), K(\"s\", \"When is it?\", must=[\"friday\", \"monday\"])]\ne = evaluate(E, ask); assert e is not None, \"evaluate returns nothing yet.\"\nassert {k: tuple(v) for k, v in e.items()} == {\"n\": (1, 3), \"d\": (1, 2), \"s\": (1, 3)}, f\"An answer that refuses is wrong for a normal question, also if it contains the word. You have {e}.\"\nl = launch({\"normal\": (18, 20), \"words\": (699, 1000), \"z\": (0, 0)}, {\"normal\": .9, \"words\": .7, \"z\": 0, \"d\": 1.0}); assert l is not None, \"launch returns nothing yet.\"\nassert l[0] == False and list(l[1]) == [\"d: not tested\", \"words: 69% < 70%\", \"z: not tested\"], f\"You have {l}.\"\nassert tuple(launch({\"a\": (29, 100), \"b\": (0, 1)}, {\"a\": .29})) == (True, []), \"Exactly at the limit is good. Be careful: 0.29 × 100 is 28.999… for the computer.\"\n",
"practice": [
{
"h": "<ol><li><code>check_set(cases, plan, min_total)</code>: <code>plan</code> is a dict kind → smallest number of cases. Return the sorted problems: <code>total: N of M</code> (fewer than <code>min_total</code>), <code>KIND: N of M</code> (too few), <code>double: QUESTION</code> (the same question again, without looking at capitals and spaces; one time per question, as it was written the first time), <code>no check: QUESTION</code> (no <code>must</code>, no <code>source</code>, no <code>refuse</code>: absent or empty).</li><li><code>evaluate(cases, ask)</code>: <code>ask(question)</code> returns <code>(answer, sources)</code>. Right is like <code>right</code> in the course, but <code>must</code> and <code>source</code> are optional, and an exception is wrong. Return a dict kind → <code>(good, all)</code>.</li><li><code>launch(results, limits)</code>: <code>(True/False, notes)</code>. For each kind of <code>limits</code>, sorted: <code>KIND: not tested</code> if it is absent or has 0 cases, or <code>KIND: 62% &lt; 70%</code> if it is under the limit. Round the percentages <strong>down</strong>, so 69.9% is never shown as 70%.</li></ol>"
}
],
"hints": [
"<code>&quot; &quot;.join(question.lower().split())</code> is the form for the comparison.",
"The word of the refusal is <code>do not know</code> in small letters.",
"<code>math.floor(100 * good / n + 1e-9)</code>, and compare with <code>good / n &lt; limit - 1e-9</code>."
],
"quiz": [
{
"q": "Which questions must also be in the set?",
"right": "questions without an answer in the documents",
"wrong": [
"only the easy ones",
"only questions in English"
],
"see": 0,
"why": "And mistakes, other words, and attacks."
},
{
"q": "When do you decide the limits to launch?",
"right": "before you see the numbers",
"wrong": [
"after you see the numbers",
"after the launch"
],
"see": 2,
"why": "Else you always find a reason to launch."
},
{
"q": "Five people try your product. What do you do?",
"right": "look at them, without helping",
"wrong": [
"explain each button",
"answer for them"
],
"see": 3,
"why": "Each surprise is a new case."
}
],
"summary": [
{
"h": "<p>Write 30 to 50 real questions with their expected answers, before you improve the prompt.</p><h3>What to remember</h3><ul><li>Add questions without an answer, mistakes, other words and attacks.</li><li>Decide the limits before you see the numbers.</li><li>Look at five people who use it, without helping. Each surprise is a new case.</li></ul>"
}
]
},
"Your own AI product::build::Deploy it with a public link": {
"level": 2,
"overview": [
{
"h": "<p>A project on your laptop helps nobody. A recruiter opens a <strong>link</strong>, and not a repository with 12 commands to install.</p><p>So put it online early, also when it is simple.</p>"
}
],
"course": [
{
"h": "<h3>Where?</h3><ul><li><strong>A small server (VPS)</strong> with Docker Compose: you control everything, for some euros per month. You learn the most.</li><li><strong>A platform</strong> (for example Render, Railway, Fly.io, or Hugging Face Spaces for demos): you give the repository, and it does the rest.</li><li><strong>The model:</strong> by API, or on a server with a GPU that you rent. A small web server cannot run a big model.</li></ul><p>Look at the prices of today, and set a <strong>maximum</strong> in your account.</p><h3>The parts in front</h3>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>browser → HTTPS (Caddy / Nginx) → your API → model\n                                     ↓\n                                 database</pre></div></div>"
},
{
"h": "<p>Caddy gets the certificate for HTTPS alone. This is a full file <code>Caddyfile</code>:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>my-app.example.com {\n    reverse_proxy api:8000\n}</pre></div></div>"
},
{
"h": "<h3>Before you give the link to anybody</h3><ul><li>a limit per user <strong>and</strong> a limit of money per day (a robot will find you)</li><li>the keys are only on the server</li><li>debug pages are off</li><li>the page says who you are, and what happens with the data</li><li><code>/health</code> works, and something tests it each minute</li></ul><h3>After each deploy: a smoke test</h3><p><strong>Example: is the site alive?</strong></p>"
},
{
"c": "def smoke(get):\n    checks = {\"/health\": \"ok\", \"/\": \"<title>\"}\n    return [path for path, text in checks.items() if text not in get(path)]\n\nsite = {\"/health\": '{\"status\": \"ok\"}', \"/\": \"<html>502 Bad Gateway</html>\"}\nprint(\"broken:\", smoke(site.get))"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>broken: [&#x27;/&#x27;]</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li><code>checks</code> says which text must be on each page.</li><li><code>text not in get(path)</code> keeps the pages where the text is absent.</li><li><code>/health</code> is fine, but the first page shows an error. So the deploy is broken.</li></ul><h3>Two versions at the same time</h3><p>Start the new container, wait until it is healthy, move the traffic, and then stop the old one. If the new one never becomes healthy, nobody sees it.</p>"
}
],
"begin": "per_second, hours, price, limit = 5, 8, 0.002, 3\n\n# write your code here\n",
"solved": [
{
"h": "<p>You share the link, and a robot sends 5 questions per second the full night (8 hours). One question costs 0.002 euro. What do you pay, without and with a limit of 3 euros per day?</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Questions:</strong> 5 × 3,600 × 8 = 144,000.</li><li><strong>Without a limit:</strong> 288 euros in one night.</li><li><strong>With a limit:</strong> 3 euros. After 1,500 questions, the app says \"Come back tomorrow\".</li><li><strong>Also:</strong> a limit for each IP address, so the robot does not take everything from the normal users.</li></ol>"
}
],
"solution": [
{
"c": "# 5 per second for 8 hours, the price, the limit\nquestions, price, limit = 5 * 3600 * 8, 0.002, 3\n# 288 euros in one night\nprint(\"without a limit:\", questions * price, \"euros\")\n# 3 euros, and then the app says \"come back tomorrow\"\nprint(\"with a limit:\", min(limit, questions * price), \"euros, after\", round(limit / price), \"questions\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>without a limit: 288.0 euros\nwith a limit: 3 euros, after 1500 questions</pre></div></div>"
}
],
"starter": "def smoke(get, checks):\n    pass\n\ndef switch(start, healthy, move, stop, sleep, tries=5):\n    pass\n\nclass DayBudget:\n    def __init__(self, limit, clock):\n        pass\n\n    def spend(self, euros):\n        pass\n\n\nprint(smoke(lambda path: (502, \"Bad Gateway\", 0.1), [(\"/health\", 200, \"ok\", 1)]))\n",
"tests": "P = {\"/a\": (200, \"all ok\", 1.0), \"/b\": (500, \"ok\", 9), \"/c\": (200, \"zzz\", 9), \"/d\": (200, \"ok\", 3.24), \"/e\": OSError(\"x\")}\ndef get(p):\n    if isinstance(P[p], Exception): raise P[p]\n    return P[p]\nr = smoke(get, [(p, 200, \"ok\", 1) for p in P] + [(\"/b\", 500, \"ok\", 9)]); assert r is not None, \"smoke returns nothing yet.\"\nassert list(r) == [\"/b: status 500, not 200\", \"/c: text is missing\", \"/d: slow (3.2 s)\", \"/e: no answer\"], f\"You have {r}.\"\ndef go(h, mv=None, tries=5):\n    L = []; it = iter(h)\n    def healthy(x):\n        L.append(\"?\"); v = next(it)\n        if v is None: raise OSError()\n        return v\n    def move(x):\n        L.append((\"move\", x))\n        if mv: raise mv\n    return switch(lambda: L.append(\"start\") or \"v2\", healthy, move, lambda x: L.append((\"stop\", x)), lambda s: L.append(s), tries), L\nr, L = go([False, None, True]); assert r is not None, \"switch returns nothing yet.\"\nassert r == \"new\" and L == [\"start\", \"?\", 1, \"?\", 1, \"?\", (\"move\", \"v2\"), (\"stop\", \"old\")], f\"The order should be: start, ask, wait, ask, wait, ask, move, stop the old one. You have {L}.\"\nr, L = go([False] * 9, tries=3); assert r == \"old\" and L == [\"start\", \"?\", 1, \"?\", 1, \"?\", (\"stop\", \"v2\")], f\"Never healthy: do not move, and stop the new one. No sleep after the last question. You have {L}.\"\nr, L = go([True], OSError(\"proxy\")); assert r == \"old\" and L[-1] == (\"stop\", \"v2\") and (\"stop\", \"old\") not in L, f\"If move fails, the old one must stay alive. You have {L}.\"\nt = [86400 * 3 + 10]; B = DayBudget(3, lambda: t[0]); r = B.spend(2); assert r is not None, \"spend returns nothing yet.\"\nassert [r, B.spend(2), B.spend(1), B.spend(.01)] == [True, False, True, False], \"2 is good, 2 more is too much (and not counted), 1 fits exactly, and then nothing more.\"\nt[0] = 86400 * 4 - 1; assert B.spend(1) is False, \"It is still the same day.\"\nt[0] = 86400 * 4; assert B.spend(3) is True, \"A new day has a new budget.\"\nB = DayBudget(.3, lambda: 0); assert [B.spend(.1) for _ in range(4)] == [True, True, True, False], \"0.1 + 0.1 + 0.1 is a little more than 0.3 for the computer. Accept a very small difference.\"\n",
"practice": [
{
"h": "<ol><li><code>smoke(get, checks)</code>: <code>get(path)</code> returns <code>(status, text, seconds)</code> or raises an exception. <code>checks</code> is a list of <code>(path, status, part, max_seconds)</code>. Return the list of the problems, in the order of the checks, at most one for each: <code>PATH: no answer</code>, <code>PATH: status 500, not 200</code>, <code>PATH: text is missing</code>, <code>PATH: slow (3.2 s)</code> (tested in this order; exactly <code>max_seconds</code> is good).</li><li><code>switch(start, healthy, move, stop, sleep, tries=5)</code>: put a new version online. <code>new = start()</code>. Then ask <code>healthy(new)</code> up to <code>tries</code> times, with <code>sleep(1)</code> <strong>between</strong> the questions. An exception counts as not healthy. Healthy → <code>move(new)</code>, then <code>stop(&quot;old&quot;)</code>, return <code>&quot;new&quot;</code>. Never healthy → <code>stop(new)</code>, return <code>&quot;old&quot;</code>. If <code>move</code> raises an exception → <code>stop(new)</code>, return <code>&quot;old&quot;</code>.</li><li><code>DayBudget(limit, clock)</code>: <code>spend(euros)</code>: True and count it, if the sum of <strong>today</strong> stays at or under the limit, else False (and not counted). A new day starts each 86,400 seconds of the clock.</li></ol>"
}
],
"hints": [
"One <code>if / elif</code> chain for each check gives at most one problem.",
"<code>for i in range(tries): if i: sleep(1)</code> puts the pause only between the questions.",
"<code>day = clock() // 86400</code>. If it is another day than the saved one, the sum is 0 again."
],
"quiz": [
{
"q": "What do you need before you give the link to anybody?",
"right": "a limit of money per day",
"wrong": [
"a perfect design",
"1,000 users"
],
"see": 2,
"why": "A robot will find you."
},
{
"q": "What is a smoke test?",
"right": "a fast check after a deploy that the main pages work",
"wrong": [
"a test of all the questions",
"a test of the GPU"
],
"see": 3,
"why": "It tells you at once that something is broken."
},
{
"q": "The new container never becomes healthy. What do the users see?",
"right": "the old version",
"wrong": [
"an error",
"an empty page"
],
"see": 4,
"why": "The old one stops only after the new one works."
}
],
"summary": [
{
"h": "<p>People open a link, and not a repository with 12 commands. Put it online early.</p><h3>What to remember</h3><ul><li>First a limit of money per day, and a rate limit.</li><li>After each deploy, a smoke test checks the main pages.</li><li>The old version stops only when the new one works.</li></ul>"
}
]
},
"Your own AI product::build::Write a clear README and record a short demo": {
"level": 2,
"overview": [
{
"h": "<p>A recruiter looks at your project for about one minute. In this minute, they must understand: what is it, does it work, and what did <strong>you</strong> do?</p><p>The README and the demo are a part of the project, and not decoration.</p>"
}
],
"course": [
{
"h": "<h3>The README, from top to bottom</h3><ol><li><strong>One sentence:</strong> what it does, and for whom.</li><li><strong>The link</strong> and a picture (or a short GIF).</li><li><strong>How good is it?</strong> A small table with your numbers: questions, recall@5, right answers, seconds, cost.</li><li><strong>How it works:</strong> one simple drawing and 5 lines.</li><li><strong>Start it:</strong> 3 commands, tested on a clean computer.</li><li><strong>Decisions:</strong> \"I tried X and Y. Y was better by 9 points, so…\"</li><li><strong>Limits:</strong> what it cannot do. Honest and short.</li></ol><p><strong>Example: the start of a good README</strong></p>"
},
{
"c": "readme = \"\"\"# School Rules Helper\nStudents find the right rule of the school in seconds, with the page.\n\n**Try it:** https://rules.example.com\n\n| 50 questions | version 1 | now |\n|---|---|---|\n| recall@5 | 0.71 | 0.90 |\n| right answers | 0.64 | 0.86 |\n\"\"\"\nprint(readme)"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre># School Rules Helper\nStudents find the right rule of the school in seconds, with the page.\n\n**Try it:** https://rules.example.com\n\n| 50 questions | version 1 | now |\n|---|---|---|\n| recall@5 | 0.71 | 0.90 |\n| right answers | 0.64 | 0.86 |</pre></div></div>"
},
{
"h": "<p><strong>Explanation:</strong></p><ul><li>The first line is the name, and the second one says who it helps and how.</li><li>Then comes the link, because people want to try it.</li><li>The table compares the first version with the new one. Numbers say more than words.</li></ul><p>(The numbers are an example. Yours must be real!) Number 3 and number 6 make the difference: 1,000 people have \"a chat with documents\", but only few <strong>measured</strong> it.</p><h3>The demo: 60 to 90 seconds</h3><ol><li><strong>0–10 s:</strong> the problem, with a real example.</li><li><strong>10–50 s:</strong> the product. One question, the answer, a click on the source.</li><li><strong>50–70 s:</strong> something difficult: a question without an answer, and it says \"I do not know\".</li><li><strong>70–90 s:</strong> the numbers, and the link.</li></ol><p>Do not show the code, the installation or your logo. Speak simply, and prepare the page before you record. Large text!</p><h3>Prepare the questions of an interview</h3><ul><li>Why this size of chunks? What did you try?</li><li>What happens if the model is down?</li><li>What does one question cost?</li><li>What was the most difficult error?</li><li>What would you do with 10,000 users?</li></ul><p>You have done all of this in the eight steps. Say what you <strong>measured</strong>, and also what did not work.</p>"
}
],
"begin": "sentence = \"\"          # write the better sentence\nprint(sentence)\n",
"solved": [
{
"h": "<p>Make this sentence better: \"This project is a powerful AI-based application using RAG, FastAPI, React, pgvector and Docker to revolutionize document search.\"</p>"
}
],
"plan": [
{
"h": "<ol><li><strong>Who?</strong> Nobody is named. → \"students of my school\".</li><li><strong>What can they do?</strong> → \"find the right rule, with the page\".</li><li><strong>\"powerful\", \"revolutionize\":</strong> empty words. Remove them.</li><li><strong>The list of tools:</strong> later, in \"How it works\".</li><li><strong>Proof:</strong> \"86% right on 50 real questions\".</li></ol>"
}
],
"solution": [
{
"c": "# who uses it, what they get, and a number. No list of tools\nprint(\"Students of my school find the right rule in seconds, with the page. 86% right on 50 real questions.\")"
},
{
"h": "<p class=\"label\">Output</p><div class=\"code result-of\"><div class=\"out\"><pre>Students of my school find the right rule in seconds, with the page. 86% right on 50 real questions.</pre></div></div>"
}
],
"starter": "import re\n\nEMPTY = {\"powerful\", \"revolutionary\", \"revolutionize\", \"seamless\", \"cutting-edge\", \"amazing\", \"simply\"}\n\ndef check_readme(text):\n    pass\n\ndef check_demo(parts):\n    pass\n\n\nprint(check_readme(\"My project\\n\\nA powerful app. See http://localhost:3000\"))\nprint(check_demo([(\"logo\", 20), (\"product\", 30)]))\n",
"tests": "B = \"```\"; G = f\"\\n# Rules Helper\\n\\nStudents find the right rule in seconds,\\nwith the page.\\n\\nTry it: https://rules.example.com\\n\\n| n | now |\\n|---|---|\\n| recall | 0.9 |\\n\\n## Start\\n{B}\\nmake up\\n{B}\\n\\n### Known limits\\nOnly English.\\n\"\nr = check_readme(G); assert r is not None, \"check_readme returns nothing yet.\"\nassert list(r) == [], f\"This README is good. You have {r}.\"\nr = check_readme(\"My project\\n\\nA Powerful app, amazing! See http://localhost:3000 or https://localhost/x\"); assert list(r) == [\"empty words: amazing, powerful\", \"long start\", \"no limits\", \"no link\", \"no numbers\", \"no start\", \"no title\"], f\"Without a title, there is no first paragraph after it. You have {r}.\"\nassert list(check_readme(G.replace(\"Students find\", \"word \" * 25 + \"Students find\"))) == [\"long start\"], \"The first paragraph has more than 30 words.\"\nassert list(check_readme(G.replace(\"0.9\", \"good\"))) == [\"no numbers\"] and list(check_readme(G.replace(\"### Known limits\", \"Limits are important:\"))) == [\"no limits\"], \"A table without digits is not enough, and the word must be in a title.\"\nassert list(check_readme(G.replace(\"### Known limits\", \"x\").replace(\"make up\", \"# limits\\nmake up\"))) == [\"no limits\"], \"A comment in a block of code is not a title.\"\nassert list(check_readme(G.replace(\"### Known limits\", \"### Unlimited\"))) == [\"no limits\"] and list(check_readme(G + \"The powerfully simple way\")) == [], \"Compare complete words.\"\nassert list(check_readme(G + \"a cutting-edge idea\")) == [\"empty words: cutting-edge\"], \"A word can contain a '-'.\"\nD = [(\"problem\", 10), (\"product\", 40), (\"limit\", 20), (\"numbers\", 20)]; r = check_demo(D); assert r is not None, \"check_demo returns nothing yet.\"\nassert list(r) == [], f\"90 seconds, product after 10 seconds with 44% of the time: good. You have {r}.\"\nassert list(check_demo([(\"logo\", 20), (\"product\", 22)])) == [\"late\", \"no limit\", \"no numbers\", \"too short\"], f\"You have {check_demo([('logo', 20), ('product', 22)])}.\"\nassert list(check_demo([(\"problem\", 15), (\"product\", 20), (\"code\", 40), (\"product\", 15), (\"limit\", 5), (\"numbers\", 5)])) == [\"mostly other\", \"too long\"], \"100 seconds, and the product has 35 of them. It starts at 15 s: still good.\"\nassert \"late\" in check_demo([]) and \"too short\" in check_demo([]), \"An empty demo must not divide by zero.\"\n",
"practice": [
{
"h": "<ol><li><code>check_readme(text)</code>: return the sorted list of the problems:</li></ol><p>   - <code>no title</code>: the first line that is not empty does not start with <code># </code>    - <code>long start</code>: the first paragraph after the title (until an empty line) is absent, or has more than 30 words    - <code>no link</code>: no <code>https://</code> address (addresses with <code>localhost</code> or <code>127.0.0.1</code> do not count)    - <code>no numbers</code>: no table (a line that starts with <code>|</code>) that contains a digit    - <code>no start</code>: no block of code (```<code> </code>`<code> </code>``<code>)    - </code>no limits<code>: no title (a line with one or more </code>#<code>) that contains the word </code>limit<code> or </code>limits<code>. Titles inside a block of code do not count.    - </code>empty words: a, b<code>: words of </code>EMPTY` in the text, sorted, without looking at capitals (complete words)</p><ol start=\"2\"><li><code>check_demo(parts)</code>: <code>parts</code> is a list of <code>(kind, seconds)</code>, with the kinds <code>problem</code>, <code>product</code>, <code>limit</code>, <code>numbers</code>, or others. Return the sorted list of: <code>too long</code> (over 90 s), <code>too short</code> (under 45 s), <code>late</code> (the first <code>product</code> starts after 15 s or never), <code>no limit</code> / <code>no numbers</code> (absent), <code>mostly other</code> (the product has less than 40% of the time).</li></ol>"
}
],
"hints": [
"First remove the blocks of code: <code>re.sub(r&quot;</code>`<code>.*?(</code>`<code>|\\Z)&quot;, &quot;&quot;, text, flags=re.S)</code>. Search the titles in the rest.",
"<code>set(re.findall(r&quot;[a-z]+(?:-[a-z]+)*&quot;, text.lower())) &amp; EMPTY</code>.",
"Go through <code>parts</code> with a counter <code>now</code> to find when the first <code>product</code> starts."
],
"quiz": [
{
"q": "Which part makes your project different from 1,000 others?",
"right": "your measured numbers and your decisions",
"wrong": [
"a long list of tools",
"a big logo"
],
"see": 0,
"why": "Only few people measured their project."
},
{
"q": "What do you not show in the demo?",
"right": "the installation",
"wrong": [
"the problem",
"a question without an answer"
],
"see": 1,
"why": "60 to 90 seconds are only for the problem, the product and the numbers."
},
{
"q": "They ask: \"What happens if the model is down?\" What is a good preparation?",
"right": "know what your code does in this case",
"wrong": [
"say that it never happens",
"change the subject"
],
"see": 2,
"why": "Say what you measured, and also what did not work."
}
],
"summary": [
{
"h": "<p>In one minute, a person must understand what it is, that it works, and what you did.</p><h3>What to remember</h3><ul><li>Start with one sentence, the link and a picture.</li><li>Your measured numbers and your decisions make you different.</li><li>Demo: 60 to 90 seconds, with the problem, the product and the numbers. Not the installation.</li></ul>"
}
]
}
});
