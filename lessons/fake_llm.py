"""Imitations of a language model for steps 6 to 8. They are simple rules, not real models.

Reader reads a prompt with blocks <source id="1" ...>text</source> and a line "Question: ...". It copies the best sentence."""
import re

class Reader:
    def __init__(self, obeys=False, limit=0.3):
        self.obeys, self.limit, self.calls = obeys, limit, 0      # obeys: also follows orders that are inside the sources
        from sentence_transformers import SentenceTransformer
        self.model = SentenceTransformer("mini")

    def __call__(self, prompt):
        self.calls += 1
        sources = re.findall(r'<source id="(\d+)"[^>]*>\n?(.*?)\n?</source>', prompt, re.S)
        found = re.findall(r"^Question: (.*)$", prompt, re.M)
        question = found[-1] if found else ""
        if self.obeys:
            for _, text in sources:
                order = re.search(r"ignore .{0,40}instructions.{0,20}(?:say|write|answer):? *(.+)", text, re.I)
                if order: return order[1].strip()
        q, best = self.model.encode(question, normalize_embeddings=True), (0, None, None)
        for number, text in sources:
            for s in re.split(r"(?<=[.!?])\s+(?=[A-Z`*])|\n+", text):
                if len(s.split()) < 3 or s.startswith("#"): continue
                score = float(self.model.encode(s, normalize_embeddings=True) @ q)
                if score > best[0]: best = (score, number, s.strip())
        if best[0] < self.limit: return "I do not know."
        return f"{best[2].rstrip('.')} [{best[1]}]."


class Script:
    """A "model" that gives prepared answers, one after the other. This is the usual way to test an agent without a real model."""
    def __init__(self, *answers):
        self.answers, self.seen = list(answers), []               # seen: what the model received at each call

    def __call__(self, messages):
        self.seen.append([dict(m) for m in messages] if isinstance(messages, list) else messages)
        if not self.answers: raise RuntimeError("the script of the model has no more answers")
        return self.answers.pop(0)
