import numpy as np
import torch as _t

class Dataset:
    def __getitem__(self, i): raise NotImplementedError("your Dataset needs __getitem__")

class TensorDataset(Dataset):
    def __init__(self, *tensors):
        if len({len(t) for t in tensors}) != 1: raise AssertionError("Size mismatch between tensors")
        self.tensors = tensors
    def __len__(self): return len(self.tensors[0])
    def __getitem__(self, i): return tuple(t[i] for t in self.tensors)

class Subset(Dataset):
    def __init__(self, dataset, indices): self.dataset, self.indices = dataset, indices
    def __len__(self): return len(self.indices)
    def __getitem__(self, i): return self.dataset[self.indices[i]]

def random_split(dataset, lengths):
    n = len(dataset)
    if all(isinstance(x, float) for x in lengths):
        lengths = [int(n * x) for x in lengths]
        for i in range(n - sum(lengths)): lengths[i % len(lengths)] += 1
    if sum(lengths) != n: raise ValueError("Sum of input lengths does not equal the length of the input dataset!")
    order = _t._state["rng"].permutation(n).tolist()
    ends = np.cumsum(lengths).tolist()
    return [Subset(dataset, order[e - k:e]) for e, k in zip(ends, lengths)]

def _collate(items):
    first = items[0]
    if isinstance(first, (tuple, list)): return [_collate(list(x)) for x in zip(*items)]
    if isinstance(first, dict): return {k: _collate([x[k] for x in items]) for k in first}
    if isinstance(first, _t.Tensor):
        if len({x.shape for x in items}) != 1: raise RuntimeError("stack expects each tensor to be equal size")
        return _t.stack(items)
    if isinstance(first, str): return items
    if isinstance(first, float): return _t.tensor(np.array(items))      # like the real one: Python floats become float64
    return _t.tensor(np.array(items))

class DataLoader:
    def __init__(self, dataset, batch_size=1, shuffle=False, drop_last=False, num_workers=0, pin_memory=False):
        self.dataset, self.batch_size, self.shuffle, self.drop_last = dataset, batch_size, shuffle, drop_last
    def __len__(self):
        n = len(self.dataset)
        return n // self.batch_size if self.drop_last else -(-n // self.batch_size)
    def __iter__(self):
        n = len(self.dataset)
        order = (_t._state["rng"].permutation(n) if self.shuffle else np.arange(n)).tolist()
        for k in range(len(self)): yield _collate([self.dataset[i] for i in order[k * self.batch_size:(k + 1) * self.batch_size]])
