/* The gray end of a word in the code box. Tab writes it. */
const list = (words) => words.split(" ");
const PYTHON = list("print len range return for in if else elif while def class import from True False None and or not is with as try except finally raise break continue pass lambda yield assert global del enumerate zip sorted sum min max abs round int float str list dict set tuple bool type open input isinstance reversed any all map filter super self format repr next iter ValueError TypeError KeyError IndexError ZeroDivisionError FileNotFoundError Exception __init__ __name__ __repr__ __len__ __getitem__");
const MODULES = list("numpy pandas matplotlib torch math json csv re random pathlib collections os sys time datetime cv2 glob sklearn transformers sentence_transformers fastapi pydantic sqlite3 hashlib ast shlex itertools functools typing");
const METHODS = list("append mean sum shape reshape items keys values split strip join format round min max std argmax argmin sort get lower upper replace startswith endswith index count extend insert remove pop copy update add read write readlines astype flatten ravel transpose tolist dtype size ndim any all dot head tail describe dropna fillna isna groupby columns iloc loc sort_values value_counts to_numpy to_csv unique read_text write_text exists backward zero_grad step parameters train eval item detach numpy view unsqueeze squeeze permute float long state_dict load_state_dict requires_grad grad choice normal random permutation integers");
const INSIDE = { // what comes after the name of a library and a dot
  np: list("array zeros ones arange linspace mean sum std sqrt exp log abs max min argmax argmin dot reshape random round where unique concatenate column_stack vstack hstack stack eye full isnan nan nanmean inf percentile median cumsum sort argsort maximum minimum clip square power var corrcoef linalg float64 int64 zeros_like ones_like allclose"),
  pd: list("read_csv DataFrame Series concat merge isna to_numeric get_dummies"),
  plt: list("plot scatter show xlabel ylabel title legend hist bar imshow subplots figure grid savefig tight_layout colorbar axis"),
  math: list("sqrt exp log pi ceil floor sin cos tan dist inf isclose log2 log10 pow comb"),
  torch: list("tensor zeros ones randn rand randint manual_seed no_grad save load stack cat arange argmax softmax relu sigmoid float32 long optim from_numpy cuda device matmul sum mean"),
  nn: list("Module Linear ReLU Sequential Conv2d MaxPool2d BatchNorm2d Dropout Flatten CrossEntropyLoss MSELoss Embedding Sigmoid Tanh Softmax Parameter"),
  F: list("relu softmax cross_entropy conv2d one_hot sigmoid mse_loss"),
  cv2: list("imread imwrite cvtColor COLOR_BGR2RGB COLOR_BGR2HSV COLOR_BGR2GRAY resize circle rectangle GaussianBlur threshold findContours contourArea inRange INTER_AREA flip"),
  json: list("loads dumps load dump JSONDecodeError"),
  re: list("findall search match sub split compile fullmatch"),
  csv: list("reader writer DictReader DictWriter"),
  random: list("random randint choice choices shuffle sample seed uniform"),
};

/* text before the cursor, text after it → the letters that are absent, or "" */
function suggest(before, after) {
  const [, dot, start] = before.match(/(\.?)([A-Za-z_]\w*)$/) || [];
  if (!start || start.length < (dot ? 1 : 2) || !/^[ \t)\]},:]*(\n|$)/.test(after)) return "";
  if (!dot && WORDS.includes(start)) return "";                       // "in" and "for" are already full words
  const text = /#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, clean = (s) => s.replace(text, (t) => t[0] === "#" ? "#" : " ");
  const code = clean(before), line = code.slice(code.lastIndexOf("\n") + 1);
  if (/["'#]/.test(line) || before.split('"""').length % 2 === 0) return "";   // inside a text or a comment
  const seen = [...clean(before.slice(0, -start.length) + " ").matchAll(/(\.?)\b([A-Za-z_]\w*)/g)].reverse().concat([...clean(after).matchAll(/(\.?)\b([A-Za-z_]\w*)/g)]);
  const mine = seen.filter((m) => !m[1] === !dot).map((m) => m[2]);    // the names of this program, the nearest first
  const owner = dot && before.slice(0, -start.length - 1).match(/(?:^|[^\w.])([A-Za-z_]\w*)$/)?.[1];
  const words = Object.hasOwn(INSIDE, owner || "") ? INSIDE[owner]
    : dot ? [...mine, ...METHODS]
    : /^\s*(import|from)\s+\w*$/.test(line) ? MODULES
    : [...mine, ...PYTHON];
  return words.find((w) => w.length > start.length && w.startsWith(start))?.slice(start.length) || "";
}
