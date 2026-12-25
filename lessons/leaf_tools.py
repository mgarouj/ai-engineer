"""Short functions for the lessons of step 4, so that the examples stay small. In the project you write them yourself."""
import glob, os
import cv2
import numpy as np
import torch
from torch import nn

def load_folder(folder="leaves", size=32):
    """One folder per class. Returns the images (N, 3, size, size) from 0 to 1, the class numbers, and the names."""
    names = sorted(os.listdir(folder))
    images, labels = [], []
    for number, name in enumerate(names):
        for path in sorted(glob.glob(f"{folder}/{name}/*.png")):
            image = cv2.cvtColor(cv2.imread(path), cv2.COLOR_BGR2RGB)
            images.append(cv2.resize(image, (size, size), interpolation=cv2.INTER_AREA))
            labels.append(number)
    return torch.tensor(np.stack(images)).permute(0, 3, 1, 2).float() / 255, torch.tensor(labels), names

def split(y, part=0.2, seed=0):
    """Positions of the training and of the validation images. Each class is cut separately."""
    rng, train, validation = np.random.default_rng(seed), [], []
    for c in range(int(y.max()) + 1):
        places = rng.permutation(np.flatnonzero(y.numpy() == c))
        n = round(len(places) * part)
        validation += places[:n].tolist(); train += places[n:].tolist()
    return train, validation

def turn(x, rng):
    """Each image of the batch turned and mirrored at random, a little lighter or darker."""
    a = x.numpy().copy()
    for i in range(len(a)):
        b = np.rot90(a[i], rng.integers(4), axes=(1, 2))
        a[i] = np.clip((b[:, :, ::-1] if rng.random() < 0.5 else b) * rng.uniform(0.8, 1.2), 0, 1)
    return torch.tensor(a)

def train(model, X, y, epochs=20, rate=0.003, batch=16, augment=True, seed=0, optimizer=None, freeze_norm=False):
    """The training loop of step 3. The learning rate is 6 times smaller in the last third. Returns the loss of each epoch."""
    rng, losses = np.random.default_rng(seed), []
    optimizer = optimizer or torch.optim.Adam([p for p in model.parameters() if p.requires_grad], lr=rate)
    for epoch in range(epochs):
        if epoch == epochs * 2 // 3:
            for group in optimizer.param_groups: group["lr"] /= 6
        model.train(not freeze_norm)
        order, total = rng.permutation(len(X)), 0
        for i in range(0, len(order), batch):
            b = torch.tensor(order[i:i + batch])
            optimizer.zero_grad()
            loss = nn.CrossEntropyLoss()(model(turn(X[b], rng) if augment else X[b]), y[b])
            loss.backward()
            optimizer.step()
            total += loss.item() * len(b)
        losses.append(total / len(X))
    return losses

def accuracy(model, X, y):
    model.eval()
    with torch.no_grad():
        return (model(X).argmax(1) == y).float().mean().item()
