import numpy as np

class Optimizer:
    """params: a list of parameters, or a list of groups [{"params": ..., "lr": ...}]."""
    def __init__(self, params, lr):
        given = list(params)
        if not given: raise ValueError("optimizer got an empty parameter list")
        groups = given if isinstance(given[0], dict) else [{"params": given}]
        self.param_groups, self.memory = [{"lr": lr, **g, "params": list(g["params"])} for g in groups], {}
        every = [id(p) for g in self.param_groups for p in g["params"]]
        if len(set(every)) != len(every): raise ValueError("some parameters appear in more than one parameter group")
    def zero_grad(self):
        for g in self.param_groups:
            for p in g["params"]: p.grad = None
    def step(self):
        for g in self.param_groups:
            for p in g["params"]:
                if p.grad is not None: self.move(p._a, p.grad._a, self.memory.setdefault(id(p), {}), g["lr"])

class SGD(Optimizer):
    def __init__(self, params, lr=0.001, momentum=0, weight_decay=0):
        super().__init__(params, lr); self.momentum, self.weight_decay = momentum, weight_decay
    def move(self, p, g, m, lr):
        g = g + self.weight_decay * p
        if self.momentum: g = m["v"] = self.momentum * m["v"] + g if "v" in m else g.copy()
        p -= lr * g

class RMSprop(Optimizer):
    def __init__(self, params, lr=0.01, alpha=0.99, eps=1e-8):
        super().__init__(params, lr); self.alpha, self.eps = alpha, eps
    def move(self, p, g, m, lr):
        m["s"] = self.alpha * m.get("s", 0) + (1 - self.alpha) * g ** 2
        p -= lr * g / (np.sqrt(m["s"]) + self.eps)

class Adam(Optimizer):
    def __init__(self, params, lr=0.001, betas=(0.9, 0.999), eps=1e-8, weight_decay=0):
        super().__init__(params, lr); self.betas, self.eps, self.weight_decay = betas, eps, weight_decay
    def move(self, p, g, m, lr):
        a, b = self.betas
        g = g + self.weight_decay * p
        t = m["t"] = m.get("t", 0) + 1
        m["m"] = a * m.get("m", 0) + (1 - a) * g
        m["v"] = b * m.get("v", 0) + (1 - b) * g ** 2
        p -= lr * (m["m"] / (1 - a ** t)) / (np.sqrt(m["v"] / (1 - b ** t)) + self.eps)
