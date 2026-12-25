"""A small imitation of PyTorch for the lesson pages, written with NumPy.

The names and the behaviour follow the real library for what the lessons use.
It is slow, it has no GPU, and its random numbers are different.
"""
import builtins
import pickle
from collections import namedtuple
from contextlib import ContextDecorator
import numpy as np

__version__ = "lesson-imitation"
_f32, _f64, _i64, _b, _u8 = np.dtype("float32"), np.dtype("float64"), np.dtype("int64"), np.dtype("bool"), np.dtype("uint8")
_float, _bool = builtins.float, builtins.bool
_NAMES = {_f32: "torch.float32", _f64: "torch.float64", _i64: "torch.int64", _b: "torch.bool", _u8: "torch.uint8"}
_SHORT = {_f32: "Float", _f64: "Double", _i64: "Long", _b: "Bool", _u8: "Byte"}
_state = {"grad": True, "rng": np.random.default_rng()}


class Size(tuple):
    def __repr__(self): return f"torch.Size({list(self)})"

class _DType:
    """Shown as torch.float32, equal to the NumPy type inside."""
    def __init__(self, d): self.d = np.dtype(d)
    def __repr__(self): return _NAMES[self.d]
    def __eq__(self, o): return self.d == (o.d if isinstance(o, _DType) else o)
    def __hash__(self): return hash(self.d)

def _np(d): return d.d if isinstance(d, _DType) else d

class device:
    def __init__(self, name): self.type = str(name).split(":")[0]
    def __repr__(self): return f"device(type='{self.type}')"
    def __str__(self): return self.type
    def __eq__(self, o): return str(self) == str(o)
    def __hash__(self): return hash(self.type)

def _check_device(d):
    if d is not None and str(d) != "cpu":
        raise RuntimeError(f"there is no '{d}' on this page, only 'cpu'. Test with is_available() first")


class no_grad(ContextDecorator):
    def __enter__(self): self.before, _state["grad"] = _state["grad"], False
    def __exit__(self, *a): _state["grad"] = self.before


def _clean(a, parents=()):
    a = np.asarray(a)
    if a.dtype.kind in "iu" and a.dtype not in (_i64, _u8): a = a.astype(_i64)
    if a.dtype.kind == "f" and a.dtype not in (_f32, _f64): a = a.astype(_f32)
    if a.dtype == _f64 and parents and not any(p._a.dtype == _f64 for p in parents): a = a.astype(_f32)
    return a

def _fit(g, shape):
    """Undo broadcasting: add up the gradient until it has this shape."""
    while g.ndim > len(shape): g = g.sum(0)
    for i, n in enumerate(shape):
        if n == 1 and g.shape[i] != 1: g = g.sum(i, keepdims=True)
    return g

def _op(value, parents, back, name):
    out = Tensor.__new__(Tensor)
    out._set(_clean(value, parents))
    if _state["grad"] and any(p.requires_grad for p in parents) and out._a.dtype.kind == "f":
        out.requires_grad, out._parents, out._back, out._name = True, parents, back, name
    return out

def _wrap(x): return x if isinstance(x, Tensor) else _const(x)
def _const(x):
    out = Tensor.__new__(Tensor)
    out._set(_clean(x) if isinstance(x, np.ndarray) else np.asarray(x, dtype=_f32 if isinstance(x, (_float, np.floating)) else None))
    if out._a.dtype.kind == "i": out._a = out._a.astype(_i64)
    return out


class Tensor:
    __array_priority__ = 1000

    def _set(self, a):
        self._a, self.requires_grad, self.grad = a, False, None
        self._parents, self._back, self._name, self._freed, self._keep = (), None, None, False, False

    # ._a is the NumPy array inside. .data is a tensor on the same memory, without gradient, like in the real library.
    @property
    def data(self): return _const(self._a)
    @data.setter
    def data(self, t): self._a = t._a

    shape = property(lambda s: Size(s._a.shape))
    dtype = property(lambda s: _DType(s._a.dtype))
    ndim = property(lambda s: s._a.ndim)
    device = property(lambda s: device("cpu"))
    is_leaf = property(lambda s: s._back is None)
    grad_fn = property(lambda s: f"<{s._name}Backward0>" if s._name else None)
    T = property(lambda s: s.t())

    def size(self, dim=None): return self.shape if dim is None else self.shape[dim]
    def numel(self): return int(self._a.size)
    def dim(self): return self._a.ndim
    def __len__(self):
        if not self.ndim: raise TypeError("len() of a 0-d tensor")
        return len(self._a)
    def __iter__(self): return (self[i] for i in range(len(self)))
    def __hash__(self): return id(self)
    def __bool__(self):
        if self._a.size != 1: raise RuntimeError("Boolean value of Tensor with more than one value is ambiguous")
        return _bool(self._a)
    def __float__(self): return _float(self.item())
    def __int__(self): return int(self.item())
    def __index__(self): return int(self.item())
    def __format__(self, spec): return format(self.item(), spec) if spec else str(self)

    def item(self):
        if self._a.size != 1: raise RuntimeError(f"a Tensor with {self._a.size} elements cannot be converted to Scalar")
        return self._a.reshape(-1)[0].item()
    def tolist(self): return self._a.tolist()
    def detach(self): return _const(self._a)
    def clone(self): return _op(self._a.copy(), (self,), lambda g: (g,), "Clone")
    def cpu(self): return self
    def cuda(self): _check_device("cuda")
    def numpy(self):
        if self.requires_grad: raise RuntimeError("Can't call numpy() on Tensor that requires grad. Use tensor.detach().numpy() instead.")
        return self._a
    def __array__(self, dtype=None, copy=None):
        a = self.numpy()
        return a.astype(dtype) if dtype is not None else a.copy() if copy else a
    def to(self, *what, **more):
        out = self
        for w in [*what, *more.values()]:
            if isinstance(w, (_DType, np.dtype)): out = out._cast(_np(w))
            elif not isinstance(w, _bool): _check_device(w)
        return out
    def _cast(self, d): return self if self._a.dtype == d else _op_cast(self, d)
    def float(self): return self._cast(_f32)
    def double(self): return self._cast(_f64)
    def long(self): return self._cast(_i64)
    def int(self): return self._cast(_i64)
    def bool(self): return self._cast(_b)
    def byte(self): return self._cast(_u8)
    def retain_grad(self): self._keep = True
    def requires_grad_(self, on=True):
        if on and self._a.dtype.kind != "f": raise RuntimeError("only Tensors of floating point dtype can require gradients")
        self.requires_grad = on
        return self

    # ---- calculations ----
    def _two(self, o, f, back, name):
        o = _wrap(o)
        try: value = f(self._a, o._a)
        except ValueError:
            raise RuntimeError(f"The shapes {list(self.shape)} and {list(o.shape)} cannot be broadcast together") from None
        return _op(value, (self, o), lambda g: tuple(_fit(x, p._a.shape) for x, p in zip(back(g, self._a, o._a), (self, o))), name)
    def __add__(self, o): return self._two(o, np.add, lambda g, a, b: (g, g), "Add")
    def __sub__(self, o): return self._two(o, np.subtract, lambda g, a, b: (g, -g), "Sub")
    def __mul__(self, o): return self._two(o, np.multiply, lambda g, a, b: (g * b, g * a), "Mul")
    def __truediv__(self, o): return self._two(o, np.true_divide, lambda g, a, b: (g / b, -g * a / b ** 2), "Div")
    __radd__, __rmul__ = __add__, __mul__
    def __rsub__(self, o): return _wrap(o) - self
    def __rtruediv__(self, o): return _wrap(o) / self
    def __neg__(self): return _op(-self._a, (self,), lambda g: (-g,), "Neg")
    def __pow__(self, n): return _op(self._a ** n, (self,), lambda g: (g * n * self._a ** (n - 1),), "Pow")
    def __matmul__(self, o):
        a, b = self._a, o._a
        if a.dtype != b.dtype: raise RuntimeError(f"mat1 and mat2 must have the same dtype, but got {_SHORT[a.dtype]} and {_SHORT[b.dtype]}")
        if a.shape[-1] != (b.shape[0] if b.ndim == 1 else b.shape[-2]):
            if a.ndim == b.ndim == 2: raise RuntimeError(f"mat1 and mat2 shapes cannot be multiplied ({a.shape[0]}x{a.shape[1]} and {b.shape[0]}x{b.shape[1]})")
            raise RuntimeError(f"size mismatch, got input ({list(a.shape)}), vec ({list(b.shape)})")
        def back(g):
            A, B = a[None] if a.ndim == 1 else a, b[:, None] if b.ndim == 1 else b
            G = g.reshape(A.shape[:-1] + B.shape[-1:])
            return (G @ np.swapaxes(B, -1, -2)).reshape(a.shape), _fit(np.swapaxes(A, -1, -2) @ G, B.shape).reshape(b.shape)
        return _op(a @ b, (self, o), back, "Mm" if a.ndim == b.ndim == 2 else "Dot")
    def matmul(self, o): return self @ o

    def _inplace(self, o, f, plain):
        if _state["grad"] and (self.requires_grad or _wrap(o).requires_grad):
            if self.requires_grad and self.is_leaf: raise RuntimeError("a leaf Variable that requires grad is being used in an in-place operation.")
            return plain(self, o)
        self._a[...] = f(self._a, _wrap(o)._a)
        return self
    def __iadd__(self, o): return self._inplace(o, np.add, Tensor.__add__)
    def __isub__(self, o): return self._inplace(o, np.subtract, Tensor.__sub__)
    def __imul__(self, o): return self._inplace(o, np.multiply, Tensor.__mul__)
    def __itruediv__(self, o): return self._inplace(o, np.true_divide, Tensor.__truediv__)
    def zero_(self): self._a[...] = 0; return self
    def fill_(self, v): self._a[...] = v; return self
    def copy_(self, o):
        if _state["grad"] and self.requires_grad and self.is_leaf: raise RuntimeError("a leaf Variable that requires grad is being used in an in-place operation.")
        o = _wrap(o)
        try: self._a[...] = o._a
        except ValueError: raise RuntimeError(f"The shapes {list(self.shape)} and {list(o.shape)} do not match") from None
        return self

    def _compare(self, o, f): return _const(np.asarray(f(self._a, _wrap(o)._a)))
    def __eq__(self, o): return self._compare(o, np.equal)
    def __ne__(self, o): return self._compare(o, np.not_equal)
    def __lt__(self, o): return self._compare(o, np.less)
    def __le__(self, o): return self._compare(o, np.less_equal)
    def __gt__(self, o): return self._compare(o, np.greater)
    def __ge__(self, o): return self._compare(o, np.greater_equal)
    def __and__(self, o): return self._compare(o, np.logical_and)
    def __or__(self, o): return self._compare(o, np.logical_or)
    def __invert__(self): return _const(np.logical_not(self._a))

    def all(self): return _const(np.asarray(self._a.all()))
    def any(self): return _const(np.asarray(self._a.any()))

    def __getitem__(self, i):
        i = tuple(x._a if isinstance(x, Tensor) else x for x in i) if isinstance(i, tuple) else i._a if isinstance(i, Tensor) else i
        def back(g):
            full = np.zeros_like(self._a); np.add.at(full, i, g); return (full,)
        return _op(self._a[i], (self,), back, "Select")
    def __setitem__(self, i, v):
        if _state["grad"] and self.requires_grad: raise RuntimeError("a leaf Variable that requires grad is being used in an in-place operation.")
        self._a[i._a if isinstance(i, Tensor) else i] = _wrap(v)._a

    def sum(self, dim=None, keepdim=False, dtype=None):
        dim = tuple(dim) if isinstance(dim, list) else dim
        def back(g):
            if dim is not None and not keepdim: g = np.expand_dims(g, dim)
            return (np.broadcast_to(g, self._a.shape).copy(),)
        return _op(self._a.sum(axis=dim, keepdims=keepdim), (self,), back, "Sum")
    def mean(self, dim=None, keepdim=False):
        if self._a.dtype.kind != "f": raise RuntimeError(f"mean(): the dtype must be floating point, but it is {_SHORT[self._a.dtype]}. Use .float() first")
        return self.sum(dim, keepdim) / self._size(dim)
    def _size(self, dim): return self._a.size if dim is None else self._a.shape[dim] if isinstance(dim, int) else int(np.prod([self._a.shape[d] for d in dim]))
    def var(self, dim=None, keepdim=False, unbiased=True):
        n = self._size(dim)
        return ((self - self.mean(dim, True) if dim is not None else self - self.mean()) ** 2).sum(dim, keepdim) / (n - 1 if unbiased else n)
    def std(self, dim=None, keepdim=False, unbiased=True): return self.var(dim, keepdim, unbiased).sqrt()
    def _best(self, dim, keepdim, arg, name):
        if dim is None:
            at = np.unravel_index(arg(self._a), self._a.shape)
            return self[tuple(int(k) for k in at)]
        k = np.expand_dims(arg(self._a, axis=dim), dim)
        def back(g):
            full = np.zeros_like(self._a); np.put_along_axis(full, k, g if keepdim else np.expand_dims(g, dim), dim); return (full,)
        v = np.take_along_axis(self._a, k, dim)
        return _Best(_op(v if keepdim else v.squeeze(dim), (self,), back, name), _const(k if keepdim else k.squeeze(dim)))
    def max(self, dim=None, keepdim=False): return self._best(dim, keepdim, np.argmax, "Max")
    def min(self, dim=None, keepdim=False): return self._best(dim, keepdim, np.argmin, "Min")
    def argmax(self, dim=None, keepdim=False): return _const(np.asarray(self._a.argmax(axis=dim) if not keepdim else self._a.argmax(axis=dim, keepdims=True)))

    def reshape(self, *s):
        s = s[0] if len(s) == 1 and isinstance(s[0], (tuple, list)) else s
        try: v = self._a.reshape(s)
        except ValueError: raise RuntimeError(f"shape '{list(s)}' is invalid for input of size {self._a.size}") from None
        return _op(v, (self,), lambda g: (g.reshape(self._a.shape),), "Reshape")
    view = reshape
    def flatten(self, start_dim=0): return self.reshape(*self._a.shape[:start_dim], -1)
    def squeeze(self, dim=None):
        if dim is not None and self._a.shape[dim] != 1: return self
        return self.reshape(*np.squeeze(self._a, axis=dim).shape)
    def unsqueeze(self, dim): return self.reshape(*np.expand_dims(self._a, dim).shape)
    def permute(self, *order):
        order = tuple(order[0]) if len(order) == 1 and isinstance(order[0], (tuple, list)) else order
        if len(order) != self.ndim: raise RuntimeError(f"permute: the tensor has {self.ndim} dimensions, but the order has {len(order)}")
        return _op(self._a.transpose(order), (self,), lambda g: (g.transpose(np.argsort(order)),), "Permute")
    def transpose(self, a, b):
        order = list(range(self.ndim)); order[a], order[b] = order[b], order[a]
        return self.permute(*order)
    def flip(self, *dims):
        dims = tuple(dims[0]) if isinstance(dims[0], (tuple, list)) else dims
        return _op(np.flip(self._a, dims).copy(), (self,), lambda g: (np.flip(g, dims),), "Flip")
    def t(self): return _op(self._a.T, (self,), lambda g: (g.T,), "T")

    def exp(self): v = np.exp(self._a); return _op(v, (self,), lambda g: (g * v,), "Exp")
    def log(self): return _op(np.log(self._a), (self,), lambda g: (g / self._a,), "Log")
    def sqrt(self): v = np.sqrt(self._a); return _op(v, (self,), lambda g: (g / (2 * v),), "Sqrt")
    def abs(self): return _op(np.abs(self._a), (self,), lambda g: (g * np.sign(self._a),), "Abs")
    __abs__ = abs
    def sin(self): return _op(np.sin(self._a), (self,), lambda g: (g * np.cos(self._a),), "Sin")
    def cos(self): return _op(np.cos(self._a), (self,), lambda g: (-g * np.sin(self._a),), "Cos")
    def tanh(self): v = np.tanh(self._a); return _op(v, (self,), lambda g: (g * (1 - v ** 2),), "Tanh")
    def relu(self): return _op(np.maximum(self._a, 0), (self,), lambda g: (g * (self._a > 0),), "Relu")
    def sigmoid(self):
        v = 1 / (1 + np.exp(-np.clip(self._a, -80, 80)))
        return _op(v, (self,), lambda g: (g * v * (1 - v),), "Sigmoid")
    def softmax(self, dim):
        z = np.exp(self._a - self._a.max(axis=dim, keepdims=True)); v = z / z.sum(axis=dim, keepdims=True)
        return _op(v, (self,), lambda g: (v * (g - (g * v).sum(axis=dim, keepdims=True)),), "Softmax")
    def clamp(self, min=None, max=None):
        v = np.clip(self._a, min, max)
        return _op(v, (self,), lambda g: (g * (v == self._a),), "Clamp")

    # ---- automatic gradients ----
    def backward(self, gradient=None):
        if not self.requires_grad: raise RuntimeError("element 0 of tensors does not require grad and does not have a grad_fn")
        if gradient is None:
            if self._a.size != 1: raise RuntimeError("grad can be implicitly created only for scalar outputs")
            gradient = np.ones_like(self._a)
        order, seen, todo = [], set(), [(self, False)]
        while todo:
            t, ready = todo.pop()
            if ready: order.append(t); continue
            if id(t) in seen: continue
            seen.add(id(t)); todo.append((t, True))
            if t._freed: raise RuntimeError("Trying to backward through the graph a second time. Compute the loss again first.")
            todo += [(p, False) for p in t._parents if p.requires_grad]
        grads = {id(self): np.asarray(_wrap(gradient)._a, dtype=self._a.dtype)}
        for t in reversed(order):
            g = grads.pop(id(t))
            if t._back is None:
                if t.grad is None: t.grad = _const(np.array(g, dtype=t._a.dtype))
                else: t.grad = _const(t.grad._a + g)
                continue
            if t._keep: t.grad = _const(np.array(g, dtype=t._a.dtype))
            for p, pg in zip(t._parents, t._back(g)):
                if p.requires_grad: grads[id(p)] = grads[id(p)] + pg if id(p) in grads else pg
            t._parents, t._freed = (), True

    # ---- printing ----
    def __repr__(self):
        a = self._a
        if a.dtype.kind == "f":
            v = np.abs(a[np.isfinite(a) & (a != 0)]) if a.ndim else np.abs(a.reshape(-1))
            v = v[v > 0]
            if np.all(np.isfinite(a)) and np.all(a == np.round(a)) and (not v.size or v.max() < 1e6): f = lambda x: f"{x:.0f}."
            elif v.size and (v.max() / v.min() > 1000 or v.max() > 1e8 or v.min() < 1e-4): f = lambda x: f"{x:.4e}"
            else: f = lambda x: f"{x:.4f}"
        else: f = str
        if a.ndim == 0: body = f(a.item())
        elif a.size == 0: body = "[]"
        else:
            w = builtins.max(len(f(x)) for x in a.reshape(-1)[:2000])
            body = np.array2string(a, separator=", ", prefix="tensor(", formatter={"all": lambda x: f(x).rjust(w)})
        end = f", dtype={self.dtype}" if a.dtype == _f64 else ""
        end += f", grad_fn={self.grad_fn}" if self._name else ", requires_grad=True" if self.requires_grad else ""
        return f"tensor({body}{end})"

_Best = namedtuple("max", "values indices")

def _op_cast(t, d):
    out = _op(t._a.astype(_f32), (t,), lambda g: (g.astype(t._a.dtype),), "ToCopy")
    out._a = t._a.astype(d)
    if d.kind != "f": out.requires_grad, out._parents, out._back, out._name = False, (), None, None
    return out

# ---- making tensors ----
def _make(a, dtype=None, requires_grad=False, device=None):
    _check_device(device)
    t = _const(np.asarray(a))
    if dtype is not None: t._a = t._a.astype(_np(dtype))
    return t.requires_grad_() if requires_grad else t

def tensor(x, dtype=None, requires_grad=False, device=None):
    if isinstance(x, Tensor): x = x._a
    if isinstance(x, (list, tuple)) and x and isinstance(x[0], Tensor): x = [v._a for v in x]
    try: a = np.array(x)
    except ValueError: raise ValueError("expected sequences of the same length: the lists inside do not have the same size") from None
    if a.dtype == object: raise ValueError("could not make a tensor: the values do not have the same type or size")
    if a.dtype.kind in "US": raise TypeError("a tensor cannot contain texts")
    if a.dtype == _f64 and not isinstance(x, (np.ndarray, np.floating)): a = a.astype(_f32)
    return _make(a, dtype, requires_grad, device)
def from_numpy(a):
    if builtins.any(s < 0 for s in a.strides): raise ValueError("At least one stride in the given numpy array is negative. Make a copy first: array.copy()")
    return _const(a)
def as_tensor(a, dtype=None, device=None): return tensor(a, dtype=dtype, device=device)

def _shape(s): return tuple(s[0]) if len(s) == 1 and isinstance(s[0], (tuple, list)) else s
def zeros(*s, dtype=_f32, **k): return _make(np.zeros(_shape(s)), dtype, **k)
def ones(*s, dtype=_f32, **k): return _make(np.ones(_shape(s)), dtype, **k)
def full(s, v, dtype=_f32, **k): return _make(np.full(s, v), dtype, **k)
def eye(n, dtype=_f32, **k): return _make(np.eye(n), dtype, **k)
def zeros_like(t): return _const(np.zeros_like(t._a))
def ones_like(t): return _const(np.ones_like(t._a))
def rand(*s, dtype=_f32, **k): return _make(_state["rng"].random(_shape(s)), dtype, **k)
def randn(*s, dtype=_f32, **k): return _make(_state["rng"].normal(size=_shape(s)), dtype, **k)
def randint(low, high, size, **k): return _make(_state["rng"].integers(low, high, size), _i64, **k)
def randperm(n): return _const(_state["rng"].permutation(n))
def arange(*a, dtype=None, **k):
    v = np.arange(*a)
    return _make(v, dtype or (_f32 if v.dtype.kind == "f" else _i64), **k)
def linspace(a, b, steps, dtype=_f32, **k): return _make(np.linspace(a, b, steps), dtype, **k)
def manual_seed(n): _state["rng"] = np.random.default_rng(n)

def _join(ts, dim, f, cut, name):
    ts = tuple(ts)
    return _op(f([t._a for t in ts], axis=dim), ts, cut(ts), name)
def cat(ts, dim=0):
    return _join(ts, dim, np.concatenate, lambda ts: lambda g: np.split(g, np.cumsum([t._a.shape[dim] for t in ts])[:-1], axis=dim), "Cat")
def stack(ts, dim=0):
    return _join(ts, dim, np.stack, lambda ts: lambda g: [np.take(g, i, axis=dim) for i in range(len(ts))], "Stack")

def _named(name):
    def f(t, *a, **k): return getattr(t, name)(*a, **k)
    return f
exp, log, sqrt, abs, sin, cos, tanh, relu, sigmoid, softmax, sum, mean, std, max, min, argmax, matmul, reshape, flatten, clamp, permute, flip = map(_named, "exp log sqrt abs sin cos tanh relu sigmoid softmax sum mean std max min argmax matmul reshape flatten clamp permute flip".split())
def equal(a, b): return a.shape == b.shape and _bool((a._a == b._a).all())
def allclose(a, b, rtol=1e-5, atol=1e-8): return _bool(np.allclose(a._a, b._a, rtol, atol))
def is_grad_enabled(): return _state["grad"]

# ---- files and devices ----
def save(thing, path):
    with open(path, "wb") as f: pickle.dump(thing, f)
def load(path, map_location=None, weights_only=True):
    with open(path, "rb") as f: thing = pickle.load(f)
    if weights_only and hasattr(thing, "state_dict"):
        raise pickle.UnpicklingError("Weights only load failed: this file contains a full model, not a state_dict")
    return thing

class cuda:
    is_available = staticmethod(lambda: False)
    device_count = staticmethod(lambda: 0)
class backends:
    class mps:
        is_available = staticmethod(lambda: False)

float32, float64, int64, bool, uint8 = map(_DType, (_f32, _f64, _i64, _b, _u8))
float, double, long = float32, float64, int64

from . import nn, optim, utils  # noqa: E402

def bincount(x, weights=None, minlength=0):
    return _const(np.bincount(x.numpy(), None if weights is None else weights.numpy(), minlength))
