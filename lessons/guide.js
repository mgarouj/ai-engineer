// Made by build.py from guide.md. Edit that file, not this one.
const GUIDE = [
{
"name": "How to use the course",
"blocks": [
{
"h": "<p>Each lesson takes the same road. Some lessons do not have all the parts. Follow it in this order:</p><ol><li><strong>Overview:</strong> what it is, and why you need it.</li><li><strong>Diagram:</strong> only in the lessons where a picture explains more than words. Press <strong>Next</strong> or move the sliders, and look at what changes.</li><li><strong>Course:</strong> read, and press <strong>Run</strong> on each program. Then change a number, and guess the result before you run it again.</li><li><strong>Solved exercise:</strong> try it alone for 10 minutes. Then read the way of thinking, and only then the solution.</li><li><strong>Your turn:</strong> write the code, and press <strong>Check</strong>. When it is right, the lesson is ticked for you.</li><li><strong>On your computer:</strong> some lessons have this last part. It shows how to do the same thing with the real tools.</li></ol><p>If an exercise does not work after 20 minutes, open one hint. If it still does not work, go back to the course. Do not go to the next lesson without the exercise: each one uses the one before.</p><h3>Two parts that you can read early</h3><ul><li><strong>Using AI in your work</strong> (step 7) shows how to work with a coding agent and with subagents. If you already use AI tools, read <a href=\"lesson.html#7/learn-with-ai-and-keep-your-skills\">Learn with AI and keep your skills</a> in the first week.</li><li><strong>Practice the interview</strong> is <a href=\"interview.html\">a page with 120 questions</a>. After each step, answer the questions of its topic. So the last step will be easy.</li></ul><h3>Your progress</h3><p>Your ticks and your code are saved <strong>in this browser only</strong>. If you clean the browser or change your computer, they are lost. Press <strong>Export</strong> on the roadmap from time to time.</p><h3>You need the internet</h3><p>The first <strong>Run</strong> downloads Python for the page, so it takes some seconds. A program that runs for more than 20 seconds is stopped.</p>"
}
]
},
{
"name": "What is real, and what is not",
"blocks": [
{
"h": "<p>The code runs inside your browser. This is easy to start, but a browser cannot run big AI models, Docker, or programs that talk to the network. So some parts are imitations. They have the same names as the real tools, and they are much smaller.</p><div class=\"scroll\"><table><tr><th>In the pages</th><th>Real?</th></tr><tr><td>Python, NumPy, pandas, Matplotlib, scikit-learn</td><td>yes</td></tr><tr><td>OpenCV, Pydantic, SQLite, FastAPI</td><td>yes (FastAPI has no network)</td></tr><tr><td>PyTorch</td><td>no: a small imitation with NumPy</td></tr><tr><td>Transformers</td><td>no: an imitation, with one real but very small model</td></tr><tr><td>sentence-transformers</td><td>no: a list of words with the same meaning</td></tr><tr><td>the language model of steps 6 to 8</td><td>no: prepared answers, or a copy of the nearest sentence</td></tr><tr><td>Docker, vLLM, pgvector, Redis, GitHub</td><td>explained, but not started</td></tr></table></div><p>Three things to remember:</p><ul><li><strong>The data is invented:</strong> the cars, the students, the tumors, the leaves and the shop. The data of your projects is bigger and has more errors.</li><li><strong>The results are too good.</strong> An imitation never surprises you. A real model will.</li><li><strong>Versions change.</strong> Your computer has newer libraries than the page. If a name is different, the documentation of the library is right.</li></ul><p>So do not stop when the page says \"Correct\". Do the part <strong>On your computer</strong> too: this is where you learn the job.</p>"
}
]
},
{
"name": "Prepare your computer",
"blocks": [
{
"h": "<p>You do not need everything on the first day. Install each tool when its step begins.</p><div class=\"scroll\"><table><tr><th>Step</th><th>What to install</th><th>Check it with</th></tr><tr><td>1</td><td>Python 3.11 or newer, Git, an editor</td><td><code>python3 --version</code></td></tr><tr><td>1 and 2</td><td><code>numpy pandas matplotlib scikit-learn jupyter</code></td><td><code>jupyter lab</code></td></tr><tr><td>3</td><td><code>torch</code></td><td><code>python -c &quot;import torch&quot;</code></td></tr><tr><td>4</td><td><code>opencv-python torchvision</code></td><td><code>python -c &quot;import cv2&quot;</code></td></tr><tr><td>5</td><td><code>&quot;transformers[torch]&quot; pydantic</code>, and Ollama</td><td><code>ollama run qwen3:0.6b</code></td></tr><tr><td>6</td><td><code>sentence-transformers rank-bm25</code>, and Docker</td><td><code>docker run --rm hello-world</code></td></tr><tr><td>7</td><td><code>openai &quot;mcp[cli]&quot; datasets</code>, and Node.js</td><td><code>mcp version</code></td></tr><tr><td>8</td><td><code>&quot;fastapi[standard]&quot; pytest ruff</code></td><td><code>fastapi --version</code></td></tr></table></div><p>Make one venv for <strong>each</strong> project:</p>"
},
{
"h": "<div class=\"code\"><div class=\"out\" style=\"border:0\"><pre>python3 -m venv .venv\nsource .venv/bin/activate\npip install numpy pandas matplotlib\npip freeze &gt; requirements.txt</pre></div></div>"
},
{
"h": "<h3>Is my computer good enough?</h3><ul><li><strong>Steps 1 to 3:</strong> every computer is good.</li><li><strong>Step 4:</strong> a processor is enough, but the training is slow. A free notebook with a GPU helps.</li><li><strong>Steps 5 to 7:</strong> 8 GB of memory for the smallest models, and 16 GB is comfortable. Keep about 30 GB of free disk for models and images.</li><li><strong>SWE-bench:</strong> the authors recommend 120 GB of free disk. Do it on a big computer, or choose only the short problems.</li></ul><p>These numbers are only an idea, except for SWE-bench. Look at the size of each model before you download it.</p>"
}
]
},
{
"name": "The 42 projects",
"blocks": [
{
"h": "<p>Steps 1 to 7 are projects of 42. The course prepares you for them. It does not replace the subject.</p><ul><li><strong>The subject always wins.</strong> If a lesson and the subject say different things, follow the subject. It can change after this course was written.</li><li><strong>Read the subject two times before you code.</strong> Write down the allowed libraries, the names of the files, and what the evaluation asks.</li><li><strong>There is no full solution here.</strong> The project pages give a plan and check small pieces. The program is your work.</li><li><strong>Do not copy code that you cannot explain.</strong> In the evaluation, people will ask you why each line is there.</li><li><strong>Some projects forbid the easy way.</strong> For example, a library that does the regression for you. Use it only to compare your result, if the subject accepts it.</li></ul><p>Before each evaluation, answer these three questions with a loud voice, without the screen:</p><ol><li>What does my program do, in two sentences?</li><li>Which part was the most difficult, and how did I solve it?</li><li>What happens with an empty file, a wrong value, or a very big input?</li></ol>"
}
]
},
{
"name": "Where to check",
"blocks": [
{
"h": "<p>AI tools change every month. A lesson can be right today and old in one year. When something does not work, open the official page, and look at the <strong>date</strong> and the <strong>version</strong>.</p><div class=\"scroll\"><table><tr><th>Subject</th><th>Official page</th></tr><tr><td>Python</td><td><a href=\"https://docs.python.org/3/\" target=\"_blank\" rel=\"noopener\">docs.python.org</a></td></tr><tr><td>PyTorch</td><td><a href=\"https://docs.pytorch.org/docs/stable/\" target=\"_blank\" rel=\"noopener\">docs.pytorch.org</a></td></tr><tr><td>Transformers</td><td><a href=\"https://huggingface.co/docs/transformers\" target=\"_blank\" rel=\"noopener\">huggingface.co/docs/transformers</a></td></tr><tr><td>Embeddings and reranking</td><td><a href=\"https://sbert.net\" target=\"_blank\" rel=\"noopener\">sbert.net</a></td></tr><tr><td>pgvector</td><td><a href=\"https://github.com/pgvector/pgvector\" target=\"_blank\" rel=\"noopener\">github.com/pgvector/pgvector</a></td></tr><tr><td>Ollama</td><td><a href=\"https://docs.ollama.com\" target=\"_blank\" rel=\"noopener\">docs.ollama.com</a></td></tr><tr><td>MCP, tools</td><td><a href=\"https://modelcontextprotocol.io/specification/2026-07-28/server/tools\" target=\"_blank\" rel=\"noopener\">specification of 2026-07-28</a></td></tr><tr><td>MCP, versions</td><td><a href=\"https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning\" target=\"_blank\" rel=\"noopener\">how versions work</a></td></tr><tr><td>MCP for Python</td><td><a href=\"https://py.sdk.modelcontextprotocol.io/\" target=\"_blank\" rel=\"noopener\">py.sdk.modelcontextprotocol.io</a></td></tr><tr><td>SWE-bench</td><td><a href=\"https://github.com/SWE-bench/SWE-bench\" target=\"_blank\" rel=\"noopener\">github.com/SWE-bench/SWE-bench</a></td></tr><tr><td>Why SWE-bench Verified is less useful now</td><td><a href=\"https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/\" target=\"_blank\" rel=\"noopener\">article of OpenAI</a></td></tr><tr><td>FastAPI</td><td><a href=\"https://fastapi.tiangolo.com\" target=\"_blank\" rel=\"noopener\">fastapi.tiangolo.com</a></td></tr><tr><td>vLLM</td><td><a href=\"https://docs.vllm.ai\" target=\"_blank\" rel=\"noopener\">docs.vllm.ai</a></td></tr><tr><td>Docker</td><td><a href=\"https://docs.docker.com\" target=\"_blank\" rel=\"noopener\">docs.docker.com</a></td></tr></table></div><p>A good habit: when you read an article, find the version of the library in it first. If it is not there, be careful.</p>"
}
]
}
];
