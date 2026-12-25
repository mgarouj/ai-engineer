"""A small imitation of the library sentence-transformers, for step 6. It knows one model, "mini".

A real model learns its vectors from a huge quantity of text. "mini" is written by hand: it has a list of words
with the same meaning (below). Words of one group get almost the same vector, all the other words get their own."""
import re, zlib
import numpy as np

_SIZE = 96
_GROUPS = """refund refunds refunded money back return returned returns reimburse
ship ships shipping shipped delivery deliver delivered send sends sent
parcel parcels package packages box
abroad country countries europe foreign international morocco
price prices cost costs much expensive euro euros cheap
pay pays paid payment payments charge
card cards credit bank
product products item items article articles goods
password passwords login logins credentials
lock locks locked block blocks blocked
lost disappeared missing vanished
wrong bad invalid incorrect refused failed failure failures error errors
customer customers user users client buyer person people
account accounts profile
free gratis
cancel cancelled cancels stop stopped
order orders purchase buy
stock inventory left available enough
email emails mail message messages
wait waits retry again tries try attempts
minute minutes hour hours day days time long when year years
check checks verify verifies verified validate
signature signed signs
webhook provider
limit limits limited maximum max most biggest
delete deletes remove removes removed erase
database postgresql sql db
start starts run runs running launch
promo discount code coupon
key keys token secret
invoice invoices bill bills
keep keeps kept hold holds reserve reserved
car cars automobile vehicle
dog dogs puppy cat cats kitten animal animals pet
doctor hospital medicine sick ill
movie movies film films cinema
happy glad joyful
food eat meal restaurant cook cooking hungry
big large huge
fast quick quickly rapid
computer laptop pc machine
island islands
character characters letters
function functions def
port ports""".split("\n")
_GROUP = {}
for _i, _line in enumerate(_GROUPS):
    for _w in _line.split(): _GROUP.setdefault(_w, _i)
_EMPTY = set("a an the is are was were be been do does did to of in on at for with and or not no it its this that these those i you we they he she my your our what which who how where why can could will would must if then than as by from has have had there one".split())

def _random(name):
    return np.random.default_rng(zlib.crc32(name.encode())).normal(size=_SIZE) / _SIZE ** 0.5

def _word(w):
    own = _random("word " + w)
    v = _random(f"group {_GROUP[w]}") + 0.3 * own if w in _GROUP else own
    return v * (0.08 if w in _EMPTY else 1.0)

def _words(text):
    return re.findall(r"[a-z]+|\d+", re.sub(r"([a-z])([A-Z])", r"\1 \2", text).lower())

class SentenceTransformer:
    def __init__(self, name, **k):
        if name != "mini": raise OSError(f"{name!r} is not in this page. Here you can only load 'mini'. On your computer, the real library downloads models from huggingface.co.")
        self._cache = {}
    def get_sentence_embedding_dimension(self): return _SIZE
    def encode(self, texts, normalize_embeddings=False, **k):
        one = isinstance(texts, str)
        out = np.zeros((1 if one else len(texts), _SIZE), np.float32)
        for i, t in enumerate([texts] if one else texts):
            words = _words(t)
            for w in words:
                if w not in self._cache: self._cache[w] = _word(w)
                out[i] += self._cache[w]
            out[i] /= max(len(words), 1) ** 0.5
            if normalize_embeddings: out[i] /= np.linalg.norm(out[i]) or 1
        return out[0] if one else out

def _cos(a, b):
    a, b = np.atleast_2d(a), np.atleast_2d(b)
    return a @ b.T / (np.linalg.norm(a, axis=1, keepdims=True) * np.linalg.norm(b, axis=1) + 1e-12)

class util:
    cos_sim = staticmethod(_cos)
