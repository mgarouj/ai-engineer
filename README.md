# AI engineer

A course to become an AI engineer in 6 months, through the AI projects of 42.

237 short lessons, from the first Python variable to an AI product online. Everything opens in the browser: you read, run the code, and your exercises are checked immediately.

![The roadmap](assets/roadmap.png)

## Start

```bash
git clone https://github.com/mgarouj/ai-engineer.git
```

Open `index.html` in a browser. There is nothing to install. You need an internet connection to run the code, because Python is downloaded for the page.

Read [Before you start](lessons/guide.md) first: it says what is real in the pages, what is an imitation, and what to install on your computer.

## The road

| Step | Project | Weeks | Lessons |
|---|---|---|---|
| 1 | [ft_linear_regression](projects/01-ft_linear_regression/README.md) | 1–4 | 39 |
| 2 | [dslr](projects/02-dslr/README.md) | 5–8 | 36 |
| 3 | [multilayer-perceptron](projects/03-multilayer-perceptron/README.md) | 9–12 | 31 |
| 4 | [Leaffliction](projects/04-leaffliction/README.md) | 13–15 | 24 |
| 5 | [Call Me Maybe](projects/05-call-me-maybe/README.md) | 16–18 | 31 |
| 6 | [RAG against the machine](projects/06-rag-against-the-machine/README.md) | 19–21 | 28 |
| 7 | [Agent Smith](projects/07-agent-smith/README.md) | 22–24 | 28 |
| 8 | [Your own AI product](projects/08-your-own-ai-product/README.md) | 25–26 | 20 |

Choose your start date on the roadmap, and it calculates the deadlines.

## In each lesson

- an overview and a diagram that you play step by step
- the course, with programs that you can change and run
- a solved exercise, with the way of thinking
- an exercise for you, with hints and an automatic check
- when the page uses an imitation: how to do it with the real tool on your computer

Click any word to see its meaning in Arabic, for this sentence.

## About the 42 projects

The lessons prepare you for the projects. They do not contain full solutions, and the data is invented. The subject always comes first.

## Folders

| Folder | Content |
|---|---|
| `lessons/` | the lessons in Markdown (`step1` to `step8`), and the script that builds them |
| `assets/` | the code and the style of the pages |
| `projects/` | one folder for each project: your notes and your code |

To change a lesson, edit its `.md` file, and then run:

```bash
python3 lessons/build.py
```

The Arabic meanings are in `lessons/arabic.txt`.
