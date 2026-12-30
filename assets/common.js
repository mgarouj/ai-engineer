// Shared by index.html and lesson.html
/* ---------- The roadmap. Edit this list to change the content. ----------
   n = project, w = weeks (these set the deadlines), g = goal, b = what you build,
   l = concepts by group, p = project tasks, t = title above the tasks (without it: "Build the project").
   Progress is saved by name: if you rename a concept, its tick is lost. */
const ROAD = [
{n:'ft_linear_regression',w:'Weeks 1–4',g:'Predict a car price from its mileage. Your first model that learns.',
b:'Two small programs: one learns from a file of car prices, the other predicts a price. You write the learning part yourself, with no ML library doing it for you.',
l:{'Python':['Variables and types','Lists, tuples, dicts, sets','Loops and comprehensions','Functions and arguments','Type hints','Modules and imports','venv and pip','Reading files and CSV','Exceptions','Classes and objects'],
'Data tools':['Jupyter notebooks','NumPy arrays and shapes','Vectorized operations','Broadcasting','Pandas DataFrame','Matplotlib: scatter and line plots'],
'Maths':['Linear function: slope and intercept','Mean, variance, standard deviation','Vectors and dot product','Matrix multiplication','Derivative','Partial derivative','Gradient'],
'Machine learning basics':['What a model is','Features and target','Hypothesis function','Parameters (theta0, theta1)','Cost function: mean squared error','Gradient descent','Learning rate','Epochs and convergence','Feature scaling (normalization)','R² score']},
p:['Read and plot the dataset','Write the training program with gradient descent','Save theta0 and theta1 to a file','Write the program that asks for a mileage and gives a price','Bonus: draw the regression line over the data','Bonus: calculate the precision of your model']},
{n:'dslr',w:'Weeks 5–8',g:'Sort Hogwarts students into their four houses.',
b:'You explore a real messy dataset, choose the useful features, then train a classifier with logistic regression that you write yourself.',
l:{'Statistics':['Count, min, max','Percentiles and quartiles','Outliers','Probability basics','Distribution','Correlation'],
'Data exploration':['Histogram','Scatter plot','Pair plot','Missing values','Encoding categories','Standardization','Feature selection'],
'Classification':['Regression vs classification','Sigmoid function','Logistic regression','Decision boundary','Log loss','Batch, stochastic and mini-batch gradient descent','One-vs-all'],
'Evaluating a model':['Train, validation and test split','Data leakage','Accuracy','Confusion matrix','Precision and recall','F1 score','Overfitting and underfitting','Regularization (L1, L2)','Cross-validation','scikit-learn basics']},
p:['Rebuild the describe function by hand','Draw the histogram, scatter plot and pair plot','Choose your features and explain why','Train one classifier per house','Predict houses and save them to a CSV','Reach 98% accuracy']},
{n:'multilayer-perceptron',w:'Weeks 9–12',g:'Build a neural network from zero and detect breast cancer.',
b:'You write every part of a neural network yourself: layers, forward pass and backpropagation. This is the project that makes deep learning clear.',
l:{'Neural networks':['Neuron: weights and bias','Activation functions: sigmoid, tanh, ReLU','Layers: input, hidden, output','Weight initialization','Feedforward','Softmax','Cross-entropy loss'],
'Training':['Chain rule','Computational graph','Backpropagation','Batch size','Vanishing and exploding gradients','Momentum','RMSprop','Adam','Learning curves','Early stopping','Dropout'],
'PyTorch':['Tensors','Autograd','nn.Module','Dataset and DataLoader','Training loop','Saving and loading a model','Training on a GPU']},
p:['Split the dataset into training and validation','Write feedforward and backpropagation','Train with at least two hidden layers','Plot loss and accuracy curves','Save the network and predict from it','Rebuild the same network in PyTorch to compare']},
{n:'Leaffliction',w:'Weeks 13–15',g:'Recognize plant diseases from photos of leaves.',
b:'You prepare an image dataset, balance it, extract features from the leaves, then train an image classifier.',
l:{'Images':['Pixels, channels and color spaces','OpenCV basics','Resize and normalize','Blur, mask and contours','Image as a tensor'],
'Convolutional networks':['Convolution and filters','Stride and padding','Feature maps','Pooling','CNN architecture','Batch normalization','Residual connections (ResNet)'],
'Working with real data':['Class imbalance','Data augmentation','Experiment tracking','Transfer learning','Fine-tuning a pretrained model','Grad-CAM: see what the model looks at']},
p:['Show how many images each class has','Balance the dataset with augmentation','Extract features from the leaves','Train the classifier','Predict the disease of one leaf','Pass 90% accuracy on validation images']},
{n:'Call Me Maybe',w:'Weeks 16–18',g:'Make a small language model call functions reliably.',
b:'You turn a normal sentence into a correct function call. You control the model token by token, so its answer is always valid JSON.',
l:{'How language models work':['Tokens and tokenization (BPE)','Embeddings','Positional encoding','Attention','Queries, keys and values','Multi-head attention','Transformer block','Context window','Pretraining and instruction tuning','Hallucination'],
'Generating text':['Logits','Greedy decoding','Temperature, top-k, top-p','Stop tokens','Finite-state machine','Constrained decoding'],
'Using models':['Hugging Face Transformers','System, user and assistant messages','Prompt engineering','Few-shot examples','JSON Schema','Pydantic','Function calling','Quantization','LoRA fine-tuning']},
p:['Load the small model and read its logits','Describe the functions with a schema','Block every token that breaks the JSON','Pick the right function for each request','Extract arguments with the right types','Test with empty, strange and wrong requests']},
{n:'RAG against the machine',w:'Weeks 19–21',g:'Answer questions about a big codebase, with sources.',
b:'Your system searches the code and docs, gives the best parts to a language model, and answers from them. You also measure how good the search is.',
l:{'Search':['Why RAG exists','Chunking','Chunk overlap','Chunking code vs chunking text','Inverted index','TF-IDF','BM25'],
'Semantic search':['Text embeddings','Cosine similarity','Approximate nearest neighbours (HNSW)','Vector database','pgvector','Hybrid search','Reranking'],
'Answering and measuring':['Grounded prompts','Citing sources','Evaluation dataset','Recall@k','Precision@k and MRR','LLM as a judge','Latency and cost','Prompt injection from documents']},
p:['Split the code and docs into chunks','Build and save the search index','Return the best sources for a question','Generate an answer from those sources','Measure recall@5 on code and docs','Compare BM25 with hybrid search']},
{n:'Agent Smith',w:'Weeks 22–24',g:'Build an agent that solves programming problems alone.',
b:'The agent thinks, writes code, runs it in a safe sandbox, reads the errors and tries again. You test it on public coding benchmarks.',
l:{'Agents':['Agent vs workflow','Agent loop','ReAct: reason, then act','Tool design','Stop conditions','Model Context Protocol (MCP)','Context management','Memory','Planning','Multi-agent patterns','Subagents'],
'Safety':['Prompt injection','Permissions for tools','Human approval','Sandboxing','Docker isolation','Time and memory limits'],
'Evaluating agents':['Tracing each step','Retries and error handling','Success rate','Benchmarks: MBPP and SWE-bench','Token and cost budget','Regression tests for prompts'],
'Using AI in your work':['From AI concepts to daily use','Give a good task to a coding agent','Keep the context clean','Project instructions and skills','Plan first, then small steps','Give work to subagents','Check what the AI wrote','Learn with AI and keep your skills']},
p:['Write the agent loop','Give it tools to read, write and run code','Run all code inside a sandbox','Solve short Python problems (MBPP)','Try real GitHub issues (SWE-bench)','Report success rate, steps and cost']},
{n:'Your own AI product',w:'Weeks 25–26',g:'Put one AI app online that real people can use.',
b:'This step is not on the 42 map. It is here because AI engineers are hired to ship products. If you already know web tools like NestJS, React or Docker, use them.',
l:{'Serving AI':['Choosing a model: quality, speed, cost','FastAPI','Streaming responses','Background jobs and queues','Caching answers','Rate limiting','Model serving (vLLM)'],
'Running it':['Secrets management','Privacy and user data','Responsible AI','Guardrails','Docker for AI apps','CI/CD','Logging and tracing','Monitoring quality']},
p:['Choose one problem and one type of user','Build it with RAG or an agent','Write an evaluation set before you launch','Deploy it with a public link','Write a clear README and record a short demo']},
{n:'Get the job',t:'Now do it',w:'Weeks 27–28',g:'Show what you can do, and pass the interviews.',
b:'You turn your projects into a CV, stories and answers. Practice with the 120 questions of the page "Practice the interview", then with a person, and then apply.',
l:{'Get the interview':['The AI engineer job','CV and GitHub','Find and apply'],
'Talk in the interview':['The steps of the interviews','Explain a concept clearly','Tell the story of a project','Questions about you'],
'Technical rounds':['Live coding: text and data','Live coding: models from zero','AI system design','Find the problem in an AI system','Take-home task']},
p:['Write your CV for this job','Prepare two projects to show','Practice the questions on every topic','Do a mock interview with a person','Apply and learn from each answer']}
];

const KEY = "ai-engineer-roadmap-v1";
const FIRST_DAY = "2026-12-22";
const BUILD_SHARE = 0.4; // part of each step kept for building the project
const $ = (id) => document.getElementById(id);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ---------- Steps: a fixed key for every tick, and the last day of every part ---------- */
const STEPS = ROAD.map((r) => {
  let n = 0;
  const list = (names, part) => names.map((name) => ({ name, num: ++n, key: `${r.n}::${part}::${name}` }));
  const groups = Object.entries(r.l).map(([name, xs]) => ({ name, items: list(xs, name) }));
  const concepts = n;
  n = 0;
  const build = list(r.p, "build");
  const weeks = r.w.match(/\d+/g).map(Number);
  const firstDay = (weeks[0] - 1) * 7, days = weeks[1] * 7 - firstDay;
  let seen = 0;
  for (const g of groups) {
    seen += g.items.length;
    g.lastDay = firstDay + Math.round(days * (1 - BUILD_SHARE) * seen / concepts) - 1;
  }
  return { ...r, groups, build, lastDay: firstDay + days - 1, all: [...groups.flatMap((g) => g.items), ...build] };
});
const KEYS = new Set(STEPS.flatMap((s) => s.all.map((c) => c.key)));

/* ---------- Saved state ---------- */
const say = (text) => { $("message").textContent = text; };
const cleanDone = (o) => Object.fromEntries(Object.keys(o || {}).filter((k) => o[k] === true && KEYS.has(k)).map((k) => [k, true]));
const isDate = (s) => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(new Date(s + "T00:00"));
let done, look, mode, start;
function read(d) {
  done = cleanDone(d.done);
  look = d.look in LOOKS ? d.look : "mix";
  mode = d.mode === "light" ? "light" : "dark";
  start = isDate(d.start) ? d.start : FIRST_DAY;
}
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify({ done, look, mode, start })); }
  catch { say("This browser could not save your progress. Use Export to keep it."); }
}
read(load());
const count = (items) => items.filter((c) => done[c.key]).length;

/* ---------- Colors, the same on every page ---------- */
let onLook = () => {}; // each page repaints its own posters here
function drawTheme() {
  document.body.dataset.mode = mode;
  $("styles").innerHTML = Object.keys(LOOKS).map((id) => `<button class="swatch" data-look="${id}" aria-label="${id === "mix" ? "All colors" : "Only " + id}" title="${id === "mix" ? "All colors" : "Only " + id}" aria-pressed="${id === look}"><i class="${id}"></i></button>`).join("") + `<button class="btn" data-act="mode">${mode === "dark" ? "Light" : "Dark"} mode</button>`;
  onLook();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b?.dataset.look) look = b.dataset.look;
  else if (b?.dataset.act === "mode") mode = mode === "dark" ? "light" : "dark";
  else return;
  const focus = b.dataset.look ? `[data-look="${b.dataset.look}"]` : '[data-act="mode"]';
  save(); drawTheme(); document.querySelector(focus).focus();
});

/* ---------- Lessons: lessons/*.js fill LESSONS, one entry per concept ---------- */
const LESSONS = {};
const slug = (name) => name.toLowerCase().replace(/²/g, "2").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const lessonURL = (step, item) => `lesson.html#${step + 1}/${slug(item.name)}`;

/* ---------- Points of the page "Practice the interview": question -> [part that you said (0 to 1), number of times, last time] ---------- */
const POINTS = "ai-interview-v1";
const cleanPoints = (o) => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite) && v[0] >= 0 && v[0] <= 1));
function readPoints() {
  try { return cleanPoints(JSON.parse(localStorage.getItem(POINTS))); } catch { return {}; }
}
function savePoints(points) {
  try { localStorage.setItem(POINTS, JSON.stringify(cleanPoints(points))); }
  catch { say("This browser could not save your points."); }
}

// The link to the page with all the courses, only when this folder is inside "education".
if (/\/education[^/]*\/ai-engineer\//.test(location.pathname)) document.querySelector(".main-page").hidden = false;
