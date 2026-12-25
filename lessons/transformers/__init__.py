"""A small imitation of Hugging Face Transformers for the lessons of step 5. It knows one model, "tiny".

"tiny" is a real transformer (4 layers, 234,112 weights), trained for this course on invented sentences.
It only knows: 6 functions, 24 capitals, sums of small numbers, a few words. The weights are in tiny_weights.py."""
import base64, zlib, json, re
import numpy as np
import torch

_D, _H, _L, _T = 64, 4, 4, 128
_SPLIT = re.compile(r"(<\|\w+\|>)")
_PRE = re.compile(r" ?[A-Za-z_]+| ?\d| ?[^\sA-Za-z\d_]+|\s")
_files = {}

def _read(name):
    if name != "tiny": raise OSError(f"{name!r} is not in this page. Here you can only load 'tiny'. On your computer, the real library downloads models from huggingface.co.")
    if not _files:
        import tiny_weights as w
        _files["tok"] = json.loads(zlib.decompress(base64.b85decode(w.TOKENIZER)))
        _files["w"] = np.frombuffer(zlib.decompress(base64.b85decode(w.WEIGHTS)), np.float16).astype(np.float32)
    return _files

class BatchEncoding(dict):
    """The result of tokenizer(text). It is a dict, and .input_ids works too."""
    def __getattr__(self, k):
        try: return self[k]
        except KeyError: raise AttributeError(k) from None
    def to(self, device): return BatchEncoding({k: v.to(device) for k, v in self.items()})

class Tokenizer:
    all_special_tokens = ["<|end|>", "<|system|>", "<|user|>", "<|assistant|>"]
    eos_token, eos_token_id, pad_token_id = "<|end|>", 0, 0
    def __init__(self):
        t = _read("tiny")["tok"]
        self._vocab = t["vocab"]; self._ids = {v: i for i, v in enumerate(self._vocab)}
        self._rank = {tuple(m): i for i, m in enumerate(t["merges"])}
    vocab_size = property(lambda s: len(s._vocab))
    all_special_ids = property(lambda s: [0, 1, 2, 3])
    def __len__(self): return len(self._vocab)
    def get_vocab(self): return dict(self._ids)
    def _word(self, w):
        p = list(w)
        for c in p:
            if c not in self._ids: raise ValueError(f"The tiny tokenizer does not know the character {c!r}. A real one can read every character.")
        while len(p) > 1:
            best = min(zip(p, p[1:]), key=lambda x: self._rank.get(x, 1e9))
            if best not in self._rank: break
            i, out = 0, []
            while i < len(p):
                if tuple(p[i:i + 2]) == best: out.append(p[i] + p[i + 1]); i += 2
                else: out.append(p[i]); i += 1
            p = out
        return p
    def tokenize(self, text):
        return [t for s in _SPLIT.split(text) if s for t in ([s] if s in self.all_special_tokens else [t for w in _PRE.findall(s) for t in self._word(w)])]
    def encode(self, text, return_tensors=None, add_special_tokens=True):
        ids = [self._ids[t] for t in self.tokenize(text)]
        return torch.tensor([ids]) if return_tensors == "pt" else ids
    def __call__(self, text, return_tensors=None, **k):
        if not isinstance(text, str): raise TypeError("The tiny tokenizer reads one text at a time, not a list.")
        ids = self.encode(text, return_tensors)
        return BatchEncoding(input_ids=ids, attention_mask=torch.ones(1, ids.shape[1]).long() if return_tensors == "pt" else [1] * len(ids))
    def convert_ids_to_tokens(self, ids):
        if isinstance(ids, (int, np.integer)): return self._vocab[int(ids)]
        return [self._vocab[int(i)] for i in ids]
    def convert_tokens_to_ids(self, t): return self._ids[t] if isinstance(t, str) else [self._ids[x] for x in t]
    def decode(self, ids, skip_special_tokens=False):
        if not hasattr(ids, "__len__") or getattr(ids, "shape", None) == (): ids = [ids]
        return "".join(self._vocab[int(i)] for i in ids if not (skip_special_tokens and int(i) < 4))
    def apply_chat_template(self, messages, tokenize=True, add_generation_prompt=False, return_tensors=None):
        for m in messages:
            if m["role"] not in ("system", "user", "assistant"): raise ValueError(f"unknown role {m['role']!r}")
        text = "".join(f"<|{m['role']}|>{m['content']}<|end|>" for m in messages) + ("<|assistant|>" if add_generation_prompt else "")
        return self.encode(text, return_tensors) if tokenize else text

class Output:
    def __init__(self, logits, attentions=None): self.logits, self.attentions = logits, attentions

def _norm(x, g, b):
    m = x.mean(-1, keepdims=True); return (x - m) / np.sqrt(((x - m) ** 2).mean(-1, keepdims=True) + 1e-5) * g + b

def _softmax(x):
    e = np.exp(x - x.max(-1, keepdims=True)); return e / e.sum(-1, keepdims=True)

class CausalLM:
    """GPT-style: norm, attention, norm, small network, 4 times. The output uses the embedding table again."""
    def __init__(self):
        flat, at = _read("tiny")["w"], 0
        V, F = 420, 4 * _D
        def take(name, *shape):
            nonlocal at
            n = int(np.prod(shape)); self._w[name] = flat[at:at + n].reshape(shape).copy(); at += n
        self._w = {}
        take("embed.weight", V, _D); take("position.weight", _T, _D)
        for l in range(_L):
            for n, *s in [("norm1.weight", _D), ("norm1.bias", _D), ("query.weight", _D, _D), ("key.weight", _D, _D), ("value.weight", _D, _D), ("out.weight", _D, _D),
                          ("norm2.weight", _D), ("norm2.bias", _D), ("up.weight", _D, F), ("up.bias", F), ("down.weight", F, _D), ("down.bias", _D)]: take(f"layers.{l}.{n}", *s)
        take("norm.weight", _D); take("norm.bias", _D)
        self.device = torch.device("cpu"); self._cache = None
    def eval(self): return self
    def to(self, *a): return self
    def num_parameters(self): return sum(w.size for w in self._w.values())
    def state_dict(self): return {k: torch.from_numpy(v) for k, v in self._w.items()}
    def load_state_dict(self, new):
        if set(new) != set(self._w): raise RuntimeError("the names of the weights do not match")
        for k, v in new.items(): self._w[k] = np.array(v, np.float32).reshape(self._w[k].shape)
    def get_input_embeddings(self):
        class E: weight = torch.from_numpy(self._w["embed.weight"])
        return E()
    def _forward(self, ids, want=False):
        w, n = self._w, len(ids)
        if not n: raise ValueError("There are no tokens. Give the model at least one.")
        if n > _T: raise IndexError(f"{n} tokens, but the context window of the tiny model has {_T}.")
        x, seen = w["embed.weight"][ids] + w["position.weight"][:n], []
        future = np.triu(np.full((n, n), -1e9, np.float32), 1)
        for l in range(_L):
            g = lambda k: w[f"layers.{l}.{k}"]
            h = _norm(x, g("norm1.weight"), g("norm1.bias"))
            q, k, v = ((h @ g(m + ".weight")).reshape(n, _H, _D // _H).transpose(1, 0, 2) for m in ("query", "key", "value"))
            a = _softmax(q @ k.transpose(0, 2, 1) / np.sqrt(_D // _H) + future)
            if want: seen.append(torch.from_numpy(a[None].astype(np.float32)))
            x = x + (a @ v).transpose(1, 0, 2).reshape(n, _D) @ g("out.weight")
            h = _norm(x, g("norm2.weight"), g("norm2.bias"))
            x = x + np.maximum(h @ g("up.weight") + g("up.bias"), 0) @ g("down.weight") + g("down.bias")
        return _norm(x, w["norm.weight"], w["norm.bias"]) @ w["embed.weight"].T, seen
    def __call__(self, input_ids=None, attention_mask=None, output_attentions=False, **k):
        ids = np.asarray(input_ids.tolist() if hasattr(input_ids, "tolist") else input_ids)
        if ids.ndim != 2: raise ValueError("The model wants a batch: a table with one line per text. Use return_tensors=\"pt\", or torch.tensor([ids]).")
        if ids.size and (ids.min() < 0 or ids.max() >= 420): raise IndexError("a token id is outside the vocabulary")
        out = [self._forward(r, output_attentions) for r in ids.astype(int)]
        return Output(torch.from_numpy(np.stack([o[0] for o in out]).astype(np.float32)), tuple(torch.cat([o[1][l] for o in out]) for l in range(_L)) if output_attentions else None)
    def generate(self, input_ids=None, attention_mask=None, max_new_tokens=20, do_sample=False, temperature=1.0, top_k=None, top_p=None, eos_token_id=0, pad_token_id=None, **k):
        ids = [int(i) for i in input_ids[0].tolist()]
        for _ in range(max_new_tokens):
            if len(ids) >= _T: break
            z = self._forward(np.array(ids))[0][-1].astype(np.float64)
            if not do_sample: new = int(z.argmax())
            else:
                if temperature <= 0: raise ValueError("temperature must be more than 0. For greedy decoding, use do_sample=False.")
                z = z / temperature
                if top_k: z[z < np.sort(z)[-min(top_k, len(z))]] = -np.inf
                p = _softmax(z)
                if top_p and top_p < 1:
                    order = np.argsort(-p); keep = np.cumsum(p[order]) - p[order] < top_p
                    p[order[~keep]] = 0; p /= p.sum()
                new = int(torch._state["rng"].choice(len(p), p=p))
            ids.append(new)
            if new == eos_token_id: break
        return torch.tensor([ids])

class AutoTokenizer:
    @staticmethod
    def from_pretrained(name, **k): _read(name); return Tokenizer()

class AutoModelForCausalLM:
    @staticmethod
    def from_pretrained(name, **k): _read(name); return CausalLM()
