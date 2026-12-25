"""Draws the invented leaf photos of step 4. Always the same ones. Not real plants."""
import os, shutil, struct, zlib
import numpy as np

COUNTS = {"Apple_Black_rot": 36, "Apple_healthy": 60, "Apple_rust": 16, "Apple_scab": 28}

def _spots(rng, n, low, high):
    """Centers inside the leaf (along, across) and sizes."""
    return [(rng.uniform(-.62, .62), rng.uniform(-.55, .55), rng.uniform(low, high)) for _ in range(n)]

def leaf(kind, rng, size=64):
    """One photo. Returns (image, leaf mask, sick mask). image: uint8, RGB."""
    n = size * 2                                                      # drawn 2 times bigger, then averaged: soft borders
    v, u = (np.mgrid[0:n, 0:n] + .5) / n * 2 - 1
    turn, long, wide = rng.uniform(0, 2 * np.pi), rng.uniform(.72, .9), rng.uniform(.4, .55)
    cx, cy = rng.uniform(-.08, .08, 2)
    a = ((u - cx) * np.cos(turn) + (v - cy) * np.sin(turn)) / long     # along the leaf, from -1 to 1
    b = (-(u - cx) * np.sin(turn) + (v - cy) * np.cos(turn))
    half = wide * np.clip(1 - np.abs(a) ** 2.2, 0, 1) ** .8 * (1 - .22 * a)
    half = half * (1 + .05 * np.sin(a * 42))                          # small teeth
    inside = (np.abs(b) < half) & (np.abs(a) < 1)
    w = b / wide

    back = np.array([172, 170, 176.]) + rng.normal(0, 9) + rng.normal(0, 3, 3)
    img = np.ones((n, n, 1)) * back + (u * rng.normal(0, 10) + v * rng.normal(0, 10))[..., None]
    shade = (np.abs(b + .05) < half + .03) & (np.abs(a - .03) < 1)
    img[shade] *= .8

    green = np.array([72, 128, 48.]) + np.array([16, 14, 9]) * rng.normal(0, 1, 3)
    wave = 1 + .07 * np.sin(a * rng.uniform(4, 9) + rng.uniform(0, 6)) + .07 * np.sin(w * rng.uniform(4, 8) + rng.uniform(0, 6))
    body = green * wave[..., None]
    veins = np.abs(b) < .014
    side = np.abs((a * 5 - np.abs(w) * 2.2) % 1 - .5) < .05
    body[side] *= 1.12
    body[veins] = body[veins] * .6 + np.array([170, 190, 120]) * .4

    sick = np.zeros((n, n), bool)
    def place(s, wobble=0.):
        p, q, r = s
        d = np.hypot((a - p) * long, b - q * wide * (1 - abs(p) ** 2))
        if wobble:
            t = np.arctan2(b - q * wide, a - p)
            d = d * (1 + wobble * np.sin(3 * t + p * 40) + wobble * .7 * np.sin(5 * t + q * 30))
        return d / r
    if kind == "Apple_rust":
        for s in _spots(rng, rng.integers(5, 12), .035, .075):
            d = place(s); hit = d < 1
            body[hit] = np.array([222, 138, 32]) * rng.uniform(.88, 1.1)
            body[d < .45] = [176, 84, 22]; sick |= hit
    elif kind == "Apple_scab":
        for s in _spots(rng, rng.integers(4, 9), .08, .17):
            d = place(s, .16); k = np.clip(1.25 - d, 0, 1)[..., None] * .85
            body = body * (1 - k) + np.array([62, 66, 36]) * k; sick |= d < .9
    elif kind == "Apple_Black_rot":
        for s in _spots(rng, rng.integers(2, 6), .09, .17):
            d = place(s); hit = d < 1
            body[hit] = np.array([150, 104, 62]) * rng.uniform(.9, 1.1)
            body[(d > .72) & hit] = [84, 40, 50]; body[d < .22] = [92, 60, 40]; sick |= hit
    elif kind != "Apple_healthy": raise ValueError(f"unknown kind of leaf: {kind}")
    img[inside] = body[inside]
    sick &= inside

    img = img * rng.uniform(.8, 1.18) + rng.normal(0, 5, (n, n, 1)) + rng.normal(0, 4, img.shape)
    small = lambda x: x.reshape(size, 2, size, 2, *x.shape[2:]).mean((1, 3))
    return np.clip(small(img), 0, 255).round().astype(np.uint8), small(inside * 1.) > .5, small(sick * 1.) > .5

def png(image):
    """The bytes of a PNG file."""
    h, w = image.shape[:2]
    part = lambda name, data: struct.pack(">I", len(data)) + name + data + struct.pack(">I", zlib.crc32(name + data))
    rows = b"".join(b"\0" + image[i].tobytes() for i in range(h))
    return b"\x89PNG\r\n\x1a\n" + part(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + part(b"IDAT", zlib.compress(rows, 6)) + part(b"IEND", b"")

def new_leaves(per_class, seed, size=64):
    """Leaves that are in no folder, to test a model. Returns (images, class numbers, class names)."""
    rng, names = np.random.default_rng(seed), sorted(COUNTS)
    pairs = [(leaf(k, rng, size)[0], i) for _ in range(per_class) for i, k in enumerate(names)]
    return np.array([p[0] for p in pairs]), np.array([p[1] for p in pairs]), names

_files = {}
def write_files():
    """The folder leaves/ and the big photo leaf.png, as new."""
    if not _files:
        rng = np.random.default_rng(42)
        for kind, n in COUNTS.items():
            for i in range(1, n + 1): _files[f"leaves/{kind}/{i:03}.png"] = png(leaf(kind, rng)[0])
        _files["leaf.png"] = png(leaf("Apple_Black_rot", np.random.default_rng(10), 256)[0][32:224])
    shutil.rmtree("leaves", ignore_errors=True)
    for path, data in _files.items():
        os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
        with open(path, "wb") as f: f.write(data)
