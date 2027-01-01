# AI engineer

A course to become an AI engineer in 6 months, through the AI projects of 42.

263 short lessons, from the first Python variable to an AI product online and the job interview. Everything opens in the browser: you read, run the code, and your exercises are checked immediately.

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
| 7 | [Agent Smith](projects/07-agent-smith/README.md), with a part about using AI in your work | 22–24 | 37 |
| 8 | [Your own AI product](projects/08-your-own-ai-product/README.md) | 25–26 | 20 |
| 9 | [Get the job](projects/09-get-the-job/README.md) | 27–28 | 17 |

Steps 1 to 8 take 6 months. The last one is two more weeks for the CV and the interviews.

Choose your start date on the roadmap, and it calculates the deadlines.

## In each lesson

- an overview, and a diagram that you play step by step when a picture helps
- the course, with programs that you can change and run, and real screenshots with numbered marks when you have to click somewhere
- an exercise to write yourself, with hidden help and a hidden solution
- before a hard exercise: small steps, each with a check and its answer
- an exercise for you, with hints and an automatic check
- when the page uses an imitation: how to do it with the real tool on your computer
- a quiz: a wrong answer gives you a link to the part of the course that you should read again
- a summary: the main idea, and what to remember

Click any word to see its meaning in Arabic, for this sentence, and to hear how to say it. Most words are recordings of real people; the card tells you when it is the voice of your computer. The recordings need the internet.

## Practice the interview

`interview.html` has 120 questions in 12 topics, from attention to "Tell me about a mistake". You say your answer, then you tick the points that you said. Weak questions come back first. A mock interview has 8 mixed questions with a clock.

The questions are in `lessons/interview.md`.

## About the 42 projects

The lessons prepare you for the projects. They do not contain full solutions, and the data is invented. The subject always comes first.

## Folders

| Folder | Content |
|---|---|
| `lessons/` | the lessons in Markdown (`step1` to `step9`), and the script that builds them |
| `assets/` | the code and the style of the pages |
| `projects/` | one folder for each project: your notes and your code |

To change a lesson, edit its `.md` file, and then run:

```bash
python3 lessons/build.py
```

The Arabic meanings are in `lessons/arabic.txt`.

## Voices

The recordings come from [Wikimedia Commons](https://commons.wikimedia.org). `lessons/voice.js` says which words have one, and `lessons/voices.md` has the name of each speaker and the licence.
