from collections import OrderedDict
import math
import numpy as np
import torch as _t


class Parameter(_t.Tensor):
    def __new__(cls, data=None, requires_grad=True):
        p = object.__new__(cls)
        if data is not None:
            p._set(data._a.copy())
            p.requires_grad = requires_grad
        return p
    def __init__(self, data=None, requires_grad=True): pass
    def __repr__(self): return "Parameter containing:\n" + super().__repr__()


class Module:
    def __init__(self):
        for k, v in (("_params", OrderedDict()), ("_modules", OrderedDict()), ("_buffers", OrderedDict()), ("_hooks", []), ("training", True)): object.__setattr__(self, k, v)

    def __setattr__(self, name, value):
        if isinstance(value, (Parameter, Module)):
            if "_params" not in self.__dict__:
                raise AttributeError(f"cannot assign {'parameters' if isinstance(value, Parameter) else 'module'} before Module.__init__() call. Write super().__init__() first")
            (self._params if isinstance(value, Parameter) else self._modules)[name] = value
        object.__setattr__(self, name, value)

    def __call__(self, *a, **k):
        if "_params" not in self.__dict__: raise AttributeError(f"'{type(self).__name__}' has no super().__init__() call")
        out = self.forward(*a, **k)
        for hook in list(self._hooks):
            new = hook(self, a, out)
            if new is not None: out = new
        return out
    def register_forward_hook(self, hook):
        self._hooks.append(hook)
        class Handle:
            remove = staticmethod(lambda: self._hooks.remove(hook) if hook in self._hooks else None)
        return Handle()
    def register_buffer(self, name, value):
        self._buffers[name] = value; object.__setattr__(self, name, value)
    def forward(self, *a): raise NotImplementedError(f'Module [{type(self).__name__}] is missing the required "forward" function')

    def named_parameters(self, before=""):
        for k, p in self._params.items(): yield before + k, p
        for k, m in self._modules.items(): yield from m.named_parameters(before + k + ".")
    def parameters(self): return (p for _, p in self.named_parameters())
    def _state(self, before=""):
        """Parameters and buffers, in the order of the real state_dict."""
        for k, p in [*self._params.items(), *self._buffers.items()]: yield before + k, p
        for k, m in self._modules.items(): yield from m._state(before + k + ".")
    def children(self): return iter(self._modules.values())
    def named_children(self): return iter(self._modules.items())
    def requires_grad_(self, on=True):
        for p in self.parameters(): p.requires_grad = on
        return self
    def apply(self, f):
        for m in self.children(): m.apply(f)
        f(self)
        return self
    def modules(self):
        yield self
        for m in self._modules.values(): yield from m.modules()

    def state_dict(self): return OrderedDict((k, p.detach()) for k, p in self._state())
    def load_state_dict(self, d, strict=True):
        mine, bad = dict(self._state()), []
        if strict:
            if set(mine) - set(d): bad.append("Missing key(s): " + ", ".join(k for k in mine if k not in d))
            if set(d) - set(mine): bad.append("Unexpected key(s): " + ", ".join(k for k in d if k not in mine))
        for k, p in mine.items():
            if k in d and d[k].shape != p.shape: bad.append(f"size mismatch for {k}: the file has {d[k].shape}, the model has {p.shape}")
        if bad: raise RuntimeError(f"Error(s) in loading state_dict for {type(self).__name__}: " + "; ".join(bad))
        for k, p in mine.items():
            if k in d: p._a[...] = d[k]._a
        return "<All keys matched successfully>"

    def train(self, mode=True):
        for m in self.modules(): object.__setattr__(m, "training", mode)
        return self
    def eval(self): return self.train(False)
    def zero_grad(self):
        for p in self.parameters(): p.grad = None
    def to(self, device): _t._check_device(device); return self
    def cpu(self): return self

    def extra_repr(self): return ""
    def __repr__(self):
        if not self._modules: return f"{type(self).__name__}({self.extra_repr()})"
        inside = "\n".join("  " + line for k, m in self._modules.items() for line in f"({k}): {m!r}".split("\n"))
        return f"{type(self).__name__}(\n{inside}\n)"


class Linear(Module):
    def __init__(self, in_features, out_features, bias=True):
        super().__init__()
        self.in_features, self.out_features = in_features, out_features
        r = 1 / math.sqrt(in_features)
        draw = lambda *s: _t._make(_t._state["rng"].uniform(-r, r, s), _t._f32)
        self.weight = Parameter(draw(out_features, in_features))
        self.bias = Parameter(draw(out_features)) if bias else None
    def forward(self, x):
        y = x @ self.weight.T
        return y if self.bias is None else y + self.bias
    def extra_repr(self): return f"in_features={self.in_features}, out_features={self.out_features}, bias={self.bias is not None}"

class ReLU(Module):
    def forward(self, x): return x.relu()
class Sigmoid(Module):
    def forward(self, x): return x.sigmoid()
class Tanh(Module):
    def forward(self, x): return x.tanh()
class Softmax(Module):
    def __init__(self, dim=None): super().__init__(); self.dim = dim
    def forward(self, x): return x.softmax(-1 if self.dim is None else self.dim)
    def extra_repr(self): return f"dim={self.dim}"
class Identity(Module):
    def forward(self, x): return x
class Flatten(Module):
    def forward(self, x): return x.flatten(1)
class Dropout(Module):
    def __init__(self, p=0.5): super().__init__(); self.p = p
    def forward(self, x):
        if not self.training or self.p == 0: return x
        if self.p == 1: return x * 0
        keep = _t._state["rng"].random(x._a.shape) >= self.p
        return x * _t._const((keep / (1 - self.p)).astype(x._a.dtype))
    def extra_repr(self): return f"p={self.p}, inplace=False"

class Sequential(Module):
    def __init__(self, *layers):
        super().__init__()
        if len(layers) == 1 and isinstance(layers[0], dict): items = layers[0].items()
        else: items = ((str(i), m) for i, m in enumerate(layers))
        for k, m in items: setattr(self, k, m)
    def forward(self, x):
        for m in self._modules.values(): x = m(x)
        return x
    def __getitem__(self, i):
        found = list(self._modules.values())[i]
        return Sequential(*found) if isinstance(i, slice) else found
    def __setitem__(self, i, m): setattr(self, list(self._modules)[i], m)
    def __iter__(self): return iter(self._modules.values())
    def __len__(self): return len(self._modules)
class ModuleList(Module):
    def __init__(self, layers=()):
        super().__init__()
        for m in layers: self.append(m)
    def append(self, m): setattr(self, str(len(self._modules)), m); return self
    def __iter__(self): return iter(self._modules.values())
    def __len__(self): return len(self._modules)
    def __getitem__(self, i): return list(self._modules.values())[i]

from . import functional  # noqa: E402

class CrossEntropyLoss(Module):
    def __init__(self, weight=None): super().__init__(); self.weight = weight
    def forward(self, x, y): return functional.cross_entropy(x, y, self.weight)

# ---- layers for images: the shape is (batch, channels, height, width) ----
def _pair(v): return tuple(v) if isinstance(v, (tuple, list)) else (v, v)
def _short(v): return repr(_pair(v))

class Conv2d(Module):
    def __init__(self, in_channels, out_channels, kernel_size, stride=1, padding=0, bias=True):
        super().__init__()
        self.in_channels, self.out_channels = in_channels, out_channels
        self.kernel_size, self.stride, self.padding = _pair(kernel_size), _pair(stride), _pair(padding)
        r = 1 / math.sqrt(in_channels * self.kernel_size[0] * self.kernel_size[1])
        draw = lambda *s: _t._make(_t._state["rng"].uniform(-r, r, s), _t._f32)
        self.weight = Parameter(draw(out_channels, in_channels, *self.kernel_size))
        self.bias = Parameter(draw(out_channels)) if bias else None
    def forward(self, x): return functional.conv2d(x, self.weight, self.bias, self.stride, self.padding)
    def extra_repr(self):
        return f"{self.in_channels}, {self.out_channels}, kernel_size={self.kernel_size}, stride={self.stride}" + (f", padding={self.padding}" if self.padding != (0, 0) else "") + ("" if self.bias is not None else ", bias=False")

class MaxPool2d(Module):
    def __init__(self, kernel_size, stride=None, padding=0): super().__init__(); self.kernel_size, self.stride, self.padding = kernel_size, kernel_size if stride is None else stride, padding
    def forward(self, x): return functional.max_pool2d(x, self.kernel_size, self.stride, self.padding)
    def extra_repr(self): return f"kernel_size={self.kernel_size}, stride={self.stride}, padding={self.padding}, dilation=1, ceil_mode=False"
class AvgPool2d(Module):
    def __init__(self, kernel_size, stride=None): super().__init__(); self.kernel_size, self.stride = kernel_size, kernel_size if stride is None else stride
    def forward(self, x): return functional.avg_pool2d(x, self.kernel_size, self.stride)
    def extra_repr(self): return f"kernel_size={self.kernel_size}, stride={self.stride}, padding=0"
class AdaptiveAvgPool2d(Module):
    """Only the size 1 is here: one mean for each channel."""
    def __init__(self, output_size=1):
        super().__init__(); self.output_size = output_size
        if _pair(output_size) != (1, 1): raise NotImplementedError("on this page, AdaptiveAvgPool2d works only with the size 1")
    def forward(self, x): return x.mean((2, 3), True)
    def extra_repr(self): return f"output_size={self.output_size}"

class BatchNorm2d(Module):
    def __init__(self, num_features, eps=1e-5, momentum=0.1):
        super().__init__()
        self.num_features, self.eps, self.momentum = num_features, eps, momentum
        self.weight, self.bias = Parameter(_t.ones(num_features)), Parameter(_t.zeros(num_features))
        self.register_buffer("running_mean", _t.zeros(num_features))
        self.register_buffer("running_var", _t.ones(num_features))
        self.register_buffer("num_batches_tracked", _t.tensor(0))
    def forward(self, x):
        a = x._a
        if a.ndim != 4: raise ValueError(f"expected 4D input (got {a.ndim}D input)")
        if a.shape[1] != self.num_features: raise RuntimeError(f"running_mean should contain {a.shape[1]} elements not {self.num_features}")
        n = a.size // a.shape[1]
        w, b = self.weight._a[:, None, None], self.bias._a[:, None, None]
        if self.training:
            m, v = a.mean((0, 2, 3)), a.var((0, 2, 3))
            k = self.momentum
            self.running_mean._a[...] = (1 - k) * self.running_mean._a + k * m
            self.running_var._a[...] = (1 - k) * self.running_var._a + k * v * n / max(n - 1, 1)
            self.num_batches_tracked._a += 1
        else: m, v = self.running_mean._a, self.running_var._a
        s = 1 / np.sqrt(v + self.eps)[:, None, None]
        z, live = (a - m[:, None, None]) * s, self.training
        def back(g):
            gz = g * w
            gx = (gz - gz.mean((0, 2, 3), keepdims=True) - z * (gz * z).mean((0, 2, 3), keepdims=True)) * s if live else gz * s
            return gx, (g * z).sum((0, 2, 3)), g.sum((0, 2, 3))
        return _t._op(z * w + b, (x, self.weight, self.bias), back, "BatchNorm")
    def extra_repr(self): return f"{self.num_features}, eps={self.eps}, momentum={self.momentum}, affine=True, track_running_stats=True"
class MSELoss(Module):
    def forward(self, x, y): return functional.mse_loss(x, y)
class BCELoss(Module):
    def forward(self, x, y): return functional.binary_cross_entropy(x, y)
class BCEWithLogitsLoss(Module):
    def forward(self, x, y): return functional.binary_cross_entropy(x.sigmoid(), y)

class utils:
    @staticmethod
    def clip_grad_norm_(params, max_norm):
        ps = [p for p in params if p.grad is not None]
        total = math.sqrt(sum(float((p.grad._a ** 2).sum()) for p in ps))
        if total > max_norm:
            for p in ps: p.grad._a[...] *= max_norm / (total + 1e-6)
        return _t.tensor(total)
