/* Click a word to see it in Arabic. The meaning depends on the sentence: the rules are in lessons/arabic.txt. */
const HIDDEN = "\u0001"; // stands for the characters of inline code
const singular = (w) => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
const TERMS = new Map(Object.entries(ARABIC.terms).map(([k, v]) => [k.split(" ").map(singular).join(" "), v]));
const LONGEST = Math.max(...[...TERMS.keys()].map((k) => k.split(" ").length));
const NOUN_BEFORE = /(?:^| )(?:an?|the|this|each|every|any|its|your|their|our|no|one|of|first|second|last|same|new|next|good|bad|best|better|right|wrong|big|small|some|other|two|with|single|final|per|in) _(?= |$)/;
const ORDER = /(?:^|: |then |please )_ (?!(?:is|are|was|has|of|means|gives|goes|set|sets|part|loss|losses|accuracy|size|or|[:=)])(?: |$))(?=\S)/;

const wordsOf = (text) => [...text.matchAll(/\u0001+|\d+(?:[.,]\d+)*%?|[a-z]+(?:['’][a-z]*)?|[,:()=]/gi)].map((m) => ({ text: m[0][0] === HIDDEN ? "code" : m[0].toLowerCase().replace("’", "'"), at: m.index, end: m.index + m[0].length }));

function entry(word) {
  const has = (w) => Object.hasOwn(ARABIC.words, w) && w;
  const cut = word.replace(/'[a-z]*$/, "");
  return has(word) || has(cut) || [[/ies$/, "y"], [/(?:es|s)$/, ""], [/s$/, ""], [/(.)\1(?:ed|ing)$/, "$1"], [/(?:ed|ing|ly)$/, ""], [/(?:ed|ing)$/, "e"]].map(([a, b]) => a.test(cut) && has(cut.replace(a, b))).find(Boolean) || null;
}

// text: one sentence. at: position of the word in it. inCode: the word itself is code. Gives the meaning here, and the term it belongs to.
function translate(text, at, inCode) {
  const list = wordsOf(text), i = list.findIndex((w) => at >= w.at && at < w.end);
  if (i < 0) return null;
  const word = list[i].text, key = entry(word), around = [...list.slice(Math.max(0, i - 5), i).map((w) => w.text), "_", ...list.slice(i + 1, i + 6).map((w) => w.text)].join(" ");
  let meaning = null;
  if (key) {
    const options = ARABIC.words[key].split(" ; "), plain = options.find((o) => !/^[!#~]/.test(o));
    for (const o of options.filter((o) => o[0] === "~")) {
      const [, rule, says] = o.split("~");
      if (rule === "code" ? inCode : new RegExp(`(?:^| )(?:${rule})(?= |$)`).test(around)) { meaning = says; break; }
    }
    const order = options.find((o) => o[0] === "!"), noun = options.find((o) => o[0] === "#");
    if (!meaning && order && ORDER.test(around)) meaning = order.slice(1);
    if (!meaning && noun && (list.length === 1 || NOUN_BEFORE.test(around))) meaning = noun.slice(1);
    meaning ||= plain;
  } else if (/^[a-z]'?$/.test(word)) meaning = "رمز في المعادلة أو في الكود";
  let term = null;
  for (let size = Math.min(LONGEST, list.length); size > 1 && !term; size--) for (let from = Math.max(0, i - size + 1); from <= i && from + size <= list.length; from++) {
    const run = list.slice(from, from + size), joined = run.every((w, k) => !k || /^[\s\-–]*$/.test(text.slice(run[k - 1].end, w.at)));
    const says = joined && TERMS.get(run.map((w) => singular(w.text)).join(" "));
    if (says) { term = { text: text.slice(run[0].at, run.at(-1).end), meaning: says }; break; }
  }
  return { word: text.slice(list[i].at, list[i].end), meaning, term };
}

const sentenceAt = (text, at) => {
  const ends = /[.!?]+(?=\s|$)|\n/g;
  let from = 0, m;
  while ((m = ends.exec(text)) && m.index < at) from = m.index + m[0].length;
  return [from, m ? m.index + m[0].length : text.length];
};

/* ---------- The voice ---------- */
// The recordings are on Wikimedia Commons (lessons/voice.js says which words have one). "variables" can use the one of "variable".
function recording(word) {
  const w = word.toLowerCase().replace("’", "'");
  for (const said of [w, /[^su]s$/.test(w) && w.slice(0, -1), /(?:[sx]|ch|sh)es$/.test(w) && w.slice(0, -2), /ies$/.test(w) && w.slice(0, -3) + "y"]) {
    if (!said || (said !== w && said.length < 3)) continue;
    for (const [name, words] of Object.entries(VOICE)) if (Object.hasOwn(words, said)) {
      const folder = words[said].slice(0, 2), file = encodeURIComponent(name.replace("*", words[said].slice(2) || said).replaceAll(" ", "_"));
      return { said, exact: said === w, url: `https://upload.wikimedia.org/wikipedia/commons/transcoded/${folder[0]}/${folder}/${file}/${file}.mp3` };
    }
  }
  return null;
}

let stopVoice = () => {};
// Says the words one after the other. A word without a recording, or a page without internet, gets the voice of the computer.
// tell: gets a text for the reader when the voice is not a recording of this word.
async function sayWords(text, tell) {
  stopVoice();
  let stopped = false, stopNow = () => {};
  stopVoice = () => { stopped = true; stopNow(); };
  const words = text.match(/[a-z]+(?:['’][a-z]+)*/gi) || [], found = words.map(recording);
  const human = (url) => new Promise((done) => {
    const sound = new Audio(url), end = (ok) => { clearTimeout(slow); done(ok); }, slow = setTimeout(() => { sound.pause(); end(false); }, 5000);
    stopNow = () => { sound.pause(); end(true); };
    sound.onplaying = () => clearTimeout(slow);
    sound.onended = () => end(true);
    sound.onerror = () => end(false);
    sound.play().catch(() => end(false));
  });
  const computer = (what) => new Promise((done) => {
    if (!globalThis.speechSynthesis) return done();
    tell("Computer voice");
    const u = new SpeechSynthesisUtterance(what), voices = speechSynthesis.getVoices().filter((v) => /^en\b/i.test(v.lang));
    u.lang = "en-US"; u.rate = 0.9;
    u.voice = voices.find((v) => /natural|premium|enhanced|google us/i.test(v.name)) || voices.find((v) => v.default) || voices.find((v) => /^en.US/i.test(v.lang)) || null;
    u.onend = u.onerror = () => done();
    stopNow = () => { speechSynthesis.cancel(); done(); };
    speechSynthesis.speak(u);
  });
  if (!found.every(Boolean)) return computer(text); // one voice for the whole term
  const other = found.filter((f) => !f.exact).map((f) => `“${f.said}”`);
  tell(other.length ? "The recording says " + other.join(" and ") : "");
  for (let i = 0; i < words.length && !stopped; i++) if (!await human(found[i].url) && !stopped) return computer(words.slice(i).join(" "));
}

/* ---------- The page ---------- */
// Inside a function, so its names do not clash with the ones of the pages.
(() => {
  if (typeof document !== "object" || !document.createTreeWalker) return;
  let card = null;
  const closeCard = () => { stopVoice(); card?.remove(); card = null; globalThis.CSS?.highlights?.delete("arabic"); };

  // The word under the mouse: { text, shown, at, rect, range }. text has the inline code hidden, shown is what you read.
  function wordAt(x, y) {
    const p = document.caretPositionFromPoint?.(x, y), r = !p && document.caretRangeFromPoint?.(x, y);
    const node = p?.offsetNode ?? r?.startContainer, offset = p?.offset ?? r?.startOffset;
    if (node?.nodeType !== 3) return null;
    const m = [...node.data.matchAll(/[a-z]+(?:['’][a-z]+)*/gi)].find((m) => offset >= m.index && offset <= m.index + m[0].length && under(node, m, x, y));
    if (!m) return null;
    let box = node.parentElement;
    if (box.closest("svg")) box = box.closest("text") || box;
    else while (/^(inline$|contents)/.test(getComputedStyle(box).display) && !box.matches("a,button,label,summary")) box = box.parentElement;
    const mine = node.parentElement.closest("code"), walk = document.createTreeWalker(box, 4);
    let text = "", shown = "", at = 0, n;
    while ((n = walk.nextNode())) {
      // Two pieces that touch are two words, unless a part of one word is bold ("Root" with a bold R).
      if (/[a-z]$/i.test(text) && /^[a-z]/i.test(n.data) && !n.parentElement.matches("b,strong,i,em") && !n.previousSibling?.matches?.("b,strong,i,em")) { text += " "; shown += " "; }
      if (n === node) at = text.length + m.index;
      const code = n.parentElement.closest("code");
      text += code && code !== mine ? HIDDEN.repeat(n.length) : n.data;
      shown += n.data;
    }
    const range = document.createRange();
    range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
    return { text, shown, at, range, inCode: !!mine || !!box.closest("pre"), rect: range.getBoundingClientRect() };
  }
  function under(node, m, x, y) {
    const range = document.createRange();
    range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
    return [...range.getClientRects()].some((b) => x >= b.left - 2 && x <= b.right + 2 && y >= b.top - 3 && y <= b.bottom + 3);
  }
  // In the code editor the text is not in the page, so take the word at the cursor.
  function wordInEditor(area, x, y) {
    const cursor = area.selectionStart, m = [...area.value.matchAll(/[a-z]+/gi)].find((m) => cursor >= m.index && cursor <= m.index + m[0].length);
    if (!m) return null;
    const from = area.value.lastIndexOf("\n", m.index - 1) + 1, end = area.value.indexOf("\n", m.index), line = area.value.slice(from, end < 0 ? undefined : end);
    const note = line.lastIndexOf("#", m.index - from), start = note < 0 ? 0 : note + 1;
    return { text: line.slice(start), shown: line.slice(start), inCode: note < 0, at: m.index - from - start, rect: { left: x - 20, right: x + 20, top: y - 12, bottom: y + 12 } };
  }

  function show(found) {
    closeCard();
    const [from, end] = sentenceAt(found.text, found.at), t = translate(found.text.slice(from, end), found.at - from, found.inCode);
    if (!t) return;
    const main = t.term || { text: t.word, meaning: t.meaning }, sentence = found.shown.slice(from, end).trim();
    card = document.createElement("div");
    card.className = "arabic";
    card.setAttribute("role", "status");
    card.innerHTML = `<div class="top"><b class="en"></b><button class="btn listen"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><p class="who" hidden></p><p class="ar" lang="ar" dir="rtl"></p><p class="alone" lang="ar" dir="rtl"></p><div class="more"></div>`;
    card.querySelector(".en").textContent = main.text;
    const listen = card.querySelector(".listen"), who = card.querySelector(".who");
    listen.setAttribute("aria-label", "Listen to " + main.text);
    listen.onclick = () => sayWords(main.text, (note) => { who.textContent = note; who.hidden = !note; });
    const [short, extra] = (main.meaning || "لا توجد ترجمة لهذه الكلمة بعد").split(/ (?=\()(.*)/s), big = card.querySelector(".ar");
    big.textContent = short || extra;
    if (short && extra) { const s = document.createElement("small"); s.textContent = extra.replace(/^\((.*)\)$/s, "$1"); big.append(s); }
    const alone = card.querySelector(".alone");
    if (t.term && t.meaning) { const e = document.createElement("bdi"); e.textContent = t.word; alone.append(e, ": " + t.meaning); } else alone.remove();
    if (/\s/.test(sentence)) sentenceButton(card.querySelector(".more"), sentence); else card.querySelector(".more").remove();
    document.body.append(card);
    listen.click(); // before measuring: it can add a line to the card
    const w = card.offsetWidth, h = card.offsetHeight, page = document.documentElement.clientWidth, r = found.rect;
    card.style.left = Math.max(8, Math.min(page - w - 8, (r.left + r.right - w) / 2)) + scrollX + "px";
    card.style.top = (r.bottom + h + 14 > innerHeight && r.top > h + 14 ? r.top - h - 8 : r.bottom + 8) + scrollY + "px";
    if (found.range && globalThis.Highlight) CSS.highlights.set("arabic", new Highlight(found.range));
  }

  // Chrome can translate a sentence on the computer itself. Other browsers get a link to Google Translate.
  function sentenceButton(box, sentence) {
    const link = () => { const a = document.createElement("a"); a.href = "https://translate.google.com/?sl=en&tl=ar&op=translate&text=" + encodeURIComponent(sentence); a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Open the sentence in Google Translate"; box.replaceChildren(a); };
    if (!globalThis.Translator) return link();
    const b = document.createElement("button");
    b.className = "btn"; b.textContent = "Translate the sentence";
    b.onclick = async () => {
      b.disabled = true; b.textContent = "Translating…";
      try {
        const tool = await Translator.create({ sourceLanguage: "en", targetLanguage: "ar", monitor: (m) => m.addEventListener("downloadprogress", (e) => { b.textContent = `First time: downloading Arabic, ${Math.round(e.loaded * 100)}%`; }) });
        const p = document.createElement("p");
        p.lang = "ar"; p.dir = "rtl"; p.textContent = await tool.translate(sentence);
        box.replaceChildren(p);
      } catch { link(); }
    };
    box.append(b);
  }

  // A normal click works on text. On links, buttons and code, which have their own click, hold Option (Alt).
  addEventListener("click", (e) => {
    if (e.button || card?.contains(e.target)) return;
    const busy = e.target.closest?.("a,button:not([aria-disabled=true]),summary,label,input,textarea,select");
    if (busy && !e.altKey) return closeCard();
    if (!busy && !getSelection().isCollapsed && !card) return;
    const found = e.target.matches?.(".edit textarea") ? wordInEditor(e.target, e.clientX, e.clientY) : wordAt(e.clientX, e.clientY);
    if (busy && found && !e.target.matches("textarea")) { e.preventDefault(); e.stopPropagation(); }
    if (found) show(found); else closeCard();
  }, true);
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeCard(); });
  addEventListener("hashchange", closeCard);
  addEventListener("resize", closeCard);
  document.querySelectorAll("[data-key-name]").forEach((el) => { el.textContent = /Mac/.test(navigator.platform) ? "Option" : "Alt"; });
})();
