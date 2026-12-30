# Before you start

## How to use the course
The small bars at the top of each lesson show how important it is: **Very important**, **Important** or **Good to know**. If you have little time, learn the very important lessons very well.

Each lesson takes the same road. Some lessons do not have all the parts. Follow it in this order:

1. **Overview:** what it is, and why you need it.
2. **Diagram:** only in the lessons where a picture explains more than words. Press **Next** or move the sliders, and look at what changes.
3. **Course:** read, and press **Run** on each program. Then change a number, and guess the result before you run it again.
4. **Exercise:** write the code yourself first, and press **Run**. If you cannot find it after 10 minutes, open the help. Only then open the solution, and compare.
5. **Small steps:** only before a hard exercise. Each step is a short exercise with one idea, and its answer is there to compare.
6. **Your turn:** an exercise without a solution. Write the code, and press **Check**. When it is right, the lesson is ticked for you.
7. **On your computer:** only in some lessons. It shows how to do the same thing with the real tools.
8. **Quiz:** three or four short questions about the course. If an answer is wrong, you get a link to the exact part that you should read again. Then come back and try another answer.

If an exercise does not work after 20 minutes, open one hint. If it still does not work, go back to the course. Do not go to the next lesson without the exercise: each one uses the one before.
#### Two parts that you can read early
- **Using AI in your work** (step 7) shows how to work with a coding agent and with subagents. If you already use AI tools, read [Learn with AI and keep your skills](lesson.html#7/learn-with-ai-and-keep-your-skills) in the first week.
- **Practice the interview** is [a page with 120 questions](interview.html). After each step, answer the questions of its topic. So the last step will be easy.

#### Shortcuts in the code box
They are the same as in VS Code. On Windows and Linux, press **Ctrl** where you see Cmd, and **Alt** where you see Option.

| Press | What it does |
|---|---|
| `Cmd /` | make the line a comment, or a normal line again |
| `Cmd Shift K` | remove the line |
| `Option ↑` or `↓` | move the line up or down |
| `Shift Option ↑` or `↓` | copy the line up or down |
| `Tab`, when you see gray letters | write the end of the word |
| `Tab` and `Shift Tab` | add or remove 4 spaces at the start of the line |
| `Cmd Z` | undo |
| `Cmd Enter` | run the code (only here, not in VS Code) |

Select more than one line, and the shortcut works on all of them. If you do not want the gray word, continue to type, or press `Esc`. To leave the box with the keyboard, press `Esc`, then `Tab`.
#### Your progress
Your ticks and your code are saved **in this browser only**. If you clean the browser or change your computer, they are lost. Press **Export** on the roadmap from time to time.
#### You need the internet
The first **Run** downloads Python for the page, so it takes some seconds. A program that runs for more than 20 seconds is stopped.

## What is real, and what is not
The code runs inside your browser. This is easy to start, but a browser cannot run big AI models, Docker, or programs that talk to the network. So some parts are imitations. They have the same names as the real tools, and they are much smaller.

| In the pages | Real? |
|---|---|
| Python, NumPy, pandas, Matplotlib, scikit-learn | yes |
| OpenCV, Pydantic, SQLite, FastAPI | yes (FastAPI has no network) |
| PyTorch | no: a small imitation with NumPy |
| Transformers | no: an imitation, with one real but very small model |
| sentence-transformers | no: a list of words with the same meaning |
| the language model of steps 6 to 8 | no: prepared answers, or a copy of the nearest sentence |
| Docker, vLLM, pgvector, Redis, GitHub | explained, but not started |

Three things to remember:

- **The data is invented:** the cars, the students, the tumors, the leaves and the shop. The data of your projects is bigger and has more errors.
- **The results are too good.** An imitation never surprises you. A real model will.
- **Versions change.** Your computer has newer libraries than the page. If a name is different, the documentation of the library is right.

So do not stop when the page says "Correct". Do the part **On your computer** too: this is where you learn the job.

## Prepare your computer
You do not need everything on the first day. Install each tool when its step begins.

| Step | What to install | Check it with |
|---|---|---|
| 1 | Python 3.11 or newer, Git, an editor | `python3 --version` |
| 1 and 2 | `numpy pandas matplotlib scikit-learn jupyter` | `jupyter lab` |
| 3 | `torch` | `python -c "import torch"` |
| 4 | `opencv-python torchvision` | `python -c "import cv2"` |
| 5 | `"transformers[torch]" pydantic`, and Ollama | `ollama run qwen3:0.6b` |
| 6 | `sentence-transformers rank-bm25`, and Docker | `docker run --rm hello-world` |
| 7 | `openai "mcp[cli]" datasets`, and Node.js | `mcp version` |
| 8 | `"fastapi[standard]" pytest ruff` | `fastapi --version` |

Make one venv for **each** project:
```text
python3 -m venv .venv
source .venv/bin/activate
pip install numpy pandas matplotlib
pip freeze > requirements.txt
```
#### Is my computer good enough?
- **Steps 1 to 3:** every computer is good.
- **Step 4:** a processor is enough, but the training is slow. A free notebook with a GPU helps.
- **Steps 5 to 7:** 8 GB of memory for the smallest models, and 16 GB is comfortable. Keep about 30 GB of free disk for models and images.
- **SWE-bench:** the authors recommend 120 GB of free disk. Do it on a big computer, or choose only the short problems.

These numbers are only an idea, except for SWE-bench. Look at the size of each model before you download it.

## The 42 projects
Steps 1 to 7 are projects of 42. The course prepares you for them. It does not replace the subject.

- **The subject always wins.** If a lesson and the subject say different things, follow the subject. It can change after this course was written.
- **Read the subject two times before you code.** Write down the allowed libraries, the names of the files, and what the evaluation asks.
- **There is no full solution here.** The project pages give a plan and check small pieces. The program is your work.
- **Do not copy code that you cannot explain.** In the evaluation, people will ask you why each line is there.
- **Some projects forbid the easy way.** For example, a library that does the regression for you. Use it only to compare your result, if the subject accepts it.

Before each evaluation, answer these three questions with a loud voice, without the screen:

1. What does my program do, in two sentences?
2. Which part was the most difficult, and how did I solve it?
3. What happens with an empty file, a wrong value, or a very big input?

## Where to check
AI tools change every month. A lesson can be right today and old in one year. When something does not work, open the official page, and look at the **date** and the **version**.

| Subject | Official page |
|---|---|
| Python | [docs.python.org](https://docs.python.org/3/) |
| PyTorch | [docs.pytorch.org](https://docs.pytorch.org/docs/stable/) |
| Transformers | [huggingface.co/docs/transformers](https://huggingface.co/docs/transformers) |
| Embeddings and reranking | [sbert.net](https://sbert.net) |
| pgvector | [github.com/pgvector/pgvector](https://github.com/pgvector/pgvector) |
| Ollama | [docs.ollama.com](https://docs.ollama.com) |
| MCP, tools | [specification of 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) |
| MCP, versions | [how versions work](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning) |
| MCP for Python | [py.sdk.modelcontextprotocol.io](https://py.sdk.modelcontextprotocol.io/) |
| SWE-bench | [github.com/SWE-bench/SWE-bench](https://github.com/SWE-bench/SWE-bench) |
| Why SWE-bench Verified is less useful now | [article of OpenAI](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) |
| FastAPI | [fastapi.tiangolo.com](https://fastapi.tiangolo.com) |
| vLLM | [docs.vllm.ai](https://docs.vllm.ai) |
| Docker | [docs.docker.com](https://docs.docker.com) |

A good habit: when you read an article, find the version of the library in it first. If it is not there, be careful.
