import numpy as np
import torch as _t

def relu(x): return x.relu()
def sigmoid(x): return x.sigmoid()
def tanh(x): return x.tanh()
def softmax(x, dim): return x.softmax(dim)

def one_hot(y, num_classes=None):
    n = num_classes or int(y._a.max()) + 1
    return _t._const(np.eye(n, dtype="int64")[y._a])

def cross_entropy(x, y, weight=None):
    """x: raw scores (batch, classes). y: the number of the right class for each row. weight: one number per class."""
    if y._a.dtype.kind == "f" and y._a.ndim == 1: raise RuntimeError("expected scalar type Long but found Float. The target must contain class numbers: use .long()")
    if x._a.ndim != 2: raise RuntimeError(f"the scores should have the shape (batch, classes), but they have {list(x.shape)}")
    if len(x._a) != len(y._a): raise ValueError(f"Expected input batch_size ({len(x._a)}) to match target batch_size ({len(y._a)}).")
    if y._a.size and (y._a.max() >= x._a.shape[1] or y._a.min() < 0): raise IndexError(f"Target {int(y._a.max())} is out of bounds.")
    z = x._a - x._a.max(1, keepdims=True)
    logp = z - np.log(np.exp(z).sum(1, keepdims=True))
    n = len(z); at = np.arange(n), y._a
    w = np.ones(n, z.dtype) if weight is None else weight._a[y._a]
    def back(g):
        p = np.exp(logp); p[at] -= 1
        return (g * p * w[:, None] / w.sum(),)
    return _t._op(-(logp[at] * w).sum() / w.sum(), (x,), back, "NllLoss")

def mse_loss(x, y): return ((x - y) ** 2).mean()
def binary_cross_entropy(p, y):
    p = p.clamp(1e-7, 1 - 1e-7)
    return -(y * p.log() + (1 - y) * (1 - p).log()).mean()

# ---- images: (batch, channels, height, width) ----
def _pair(v): return tuple(v) if isinstance(v, (tuple, list)) else (v, v)

def _places(a, size, stride):
    """How many windows fit, and the part of the images under each place (i, j) of the window."""
    if a.shape[2] < size[0] or a.shape[3] < size[1]:
        raise RuntimeError(f"Calculated padded input size per channel: ({a.shape[2]} x {a.shape[3]}). Kernel size: ({size[0]} x {size[1]}). Kernel size can't be greater than actual input size")
    H, V = (a.shape[2] - size[0]) // stride[0] + 1, (a.shape[3] - size[1]) // stride[1] + 1
    cut = lambda i, j: (slice(None), slice(None), slice(i, i + stride[0] * H, stride[0]), slice(j, j + stride[1] * V, stride[1]))
    return H, V, [cut(i, j) for i in range(size[0]) for j in range(size[1])]

def conv2d(x, weight, bias=None, stride=1, padding=0):
    a, W, stride, (p, q) = x._a, weight._a, _pair(stride), _pair(padding)
    alone = a.ndim == 3
    if alone: x = x.unsqueeze(0); a = x._a
    if a.ndim != 4: raise RuntimeError(f"Expected 3D (unbatched) or 4D (batched) input to conv2d, but got input of size: {list(a.shape)}")
    if a.dtype != W.dtype: raise RuntimeError(f"Input type ({'unsigned char' if a.dtype == 'uint8' else a.dtype}) and weight type ({W.dtype}) should be the same")
    if a.shape[1] != W.shape[1]: raise RuntimeError(f"Given groups=1, weight of size {list(W.shape)}, expected input{list(a.shape)} to have {W.shape[1]} channels, but got {a.shape[1]} channels instead")
    F, C, h, w = W.shape
    big = np.pad(a, ((0, 0), (0, 0), (p, p), (q, q))) if p or q else a
    H, V, places = _places(big, (h, w), stride)
    N, k = len(a), h * w
    # One row for each weight of a filter, one column for each window. einsum is the fastest product in the browser.
    cols = np.empty((k, C, N, H, V), a.dtype)
    for n, at in enumerate(places): cols[n] = big[at].transpose(1, 0, 2, 3)
    cols, w2 = cols.reshape(k * C, -1), W.transpose(0, 2, 3, 1).reshape(F, k * C)
    out = np.einsum("fc,cp->fp", w2, cols)
    if bias is not None: out += bias._a[:, None]
    def back(g):
        G, gx, gw = np.ascontiguousarray(g.transpose(1, 0, 2, 3)).reshape(F, -1), None, None
        if x.requires_grad:
            parts = np.einsum("cf,fp->cp", np.ascontiguousarray(w2.T), G).reshape(k, C, N, H, V)
            full = np.zeros_like(big)
            for n, at in enumerate(places): full[at] += parts[n].transpose(1, 0, 2, 3)
            gx = full[:, :, p:big.shape[2] - p, q:big.shape[3] - q]
        if weight.requires_grad: gw = np.einsum("fp,cp->fc", G, cols).reshape(F, h, w, C).transpose(0, 3, 1, 2)
        return (gx, gw) if bias is None else (gx, gw, G.sum(1))
    y = _t._op(out.reshape(F, N, H, V).transpose(1, 0, 2, 3).copy(), (x, weight) if bias is None else (x, weight, bias), back, "Convolution")
    return y.squeeze(0) if alone else y

def max_pool2d(x, kernel_size, stride=None, padding=0):
    size, stride, (p, q) = _pair(kernel_size), _pair(kernel_size if stride is None else stride), _pair(padding)
    if x._a.ndim == 3: return max_pool2d(x.unsqueeze(0), size, stride, padding).squeeze(0)
    big = np.pad(x._a, ((0, 0), (0, 0), (p, p), (q, q)), constant_values=-np.inf) if p or q else x._a
    H, V, places = _places(big, size, stride)
    out, best = big[places[0]].copy(), np.zeros((*big.shape[:2], H, V), np.int8 if len(places) < 128 else np.int64)
    for n, at in enumerate(places[1:], 1):
        more = big[at] > out
        best[more] = n
        np.maximum(out, big[at], out=out)
    def back(g):
        full = np.zeros_like(big)
        for n, at in enumerate(places): full[at] += g * (best == n)
        return (full[:, :, p:big.shape[2] - p, q:big.shape[3] - q],)
    return _t._op(out, (x,), back, "MaxPool2D")

def avg_pool2d(x, kernel_size, stride=None):
    size, stride = _pair(kernel_size), _pair(kernel_size if stride is None else stride)
    if x._a.ndim == 3: return avg_pool2d(x.unsqueeze(0), size, stride).squeeze(0)
    H, V, places = _places(x._a, size, stride)
    def back(g):
        full = np.zeros_like(x._a)
        for at in places: full[at] += g / len(places)
        return (full,)
    return _t._op(sum(x._a[at] for at in places) / len(places), (x,), back, "AvgPool2D")

def adaptive_avg_pool2d(x, output_size=1): return x.mean((2, 3), True)
