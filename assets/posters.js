/* The look of the 9 steps: one gradient, one accent color and one drawing each.
   Everything is set as CSS variables: --g (gradient), --gi (text on it), --a (accent for links, code and diagrams). */
const DARK_INK = "#1c0b12", CARD = { dark: "#1a1622", light: "#f4f1f7" };
const MIX = [ // [gradient colors, text on it, hue of the accent]
  [["#ff6a45", "#ffb52e"], DARK_INK, 24],
  [["#7a1fd1", "#d61f74"], "#fff", 332],
  [["#0b3bff", "#0b78dc"], "#fff", 208],
  [["#1fb573", "#b9e53a"], DARK_INK, 96],
  [["#b1084f", "#d63526"], "#fff", 352],
  [["#17b3bd", "#4fe6ae"], DARK_INK, 168],
  [["#1b1464", "#a92acb"], "#fff", 286],
  [["#ff6b5e", "#ffcb3d", "#3ed6c0"], DARK_INK, 44],
  [["#ff8ed0", "#ffd98a"], DARK_INK, 314],
];
const LOOKS = { mix: null, red: [342, 378], pink: [296, 336], green: [128, 176], blue: [194, 244] }; // first and last hue

const channel = (c) => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
const light = (hex) => { const [r, g, b] = hex.match(/\w\w/g).map((x) => channel(parseInt(x, 16))); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
function hsl(h, s, l) {
  const f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); };
  return "#" + f(0) + f(8) + f(4);
}
// The strongest color of this hue that is still easy to read on the given background.
function readable(h, s, on, goal, dark) {
  let l = dark ? .5 : .55;
  while (contrast(hsl(h, s, l), on) < goal && l > .05 && l < .95) l += dark ? .01 : -.01;
  return hsl(h, s, l);
}
function poster(i, look, mode) {
  let [colors, ink, hue] = MIX[i];
  if (LOOKS[look]) {
    const [a, b] = LOOKS[look], h = a + (b - a) * (i === 8 ? 3.5 : (i * 3) % 8) / 7;
    hue = (a + b) / 2; ink = "#fff";
    colors = [hsl(h % 360, .9, .2), readable((h + 14) % 360, .85, "#ffffff", 4.7, false)];
  }
  return { colors, ink, accent: readable(hue % 360, .95, CARD[mode], 5.6, mode === "dark") };
}
const posterCSS = (i, look, mode) => { const p = poster(i, look, mode); return `--g:linear-gradient(140deg,${p.colors.join(",")});--gi:${p.ink};--back:${p.ink === "#fff" ? DARK_INK : "#fff"};--a:${p.accent}`; };

const ART = (() => {
  const ring = (o, more) => `stroke="#fff" stroke-opacity="${o}" fill="none" ${more || ""}`;
  const net = () => {
    const sizes = [3, 5, 5, 2], at = (l, i) => [25 + l * 50, 14 + 132 * (i + .5) / sizes[l]];
    let lines = "", dots = "";
    sizes.forEach((n, l) => { for (let i = 0; i < n; i++) {
      for (let j = 0; j < (sizes[l + 1] || 0); j++) lines += `<path d="M${at(l, i)}L${at(l + 1, j)}" ${ring(.45)}/>`;
      dots += `<circle cx="${at(l, i)[0]}" cy="${at(l, i)[1]}" r="8" fill="#fff"/>`;
    } });
    return lines + dots;
  };
  return [
    // a line through points
    `<path d="M12 122L188 38" ${ring(1, 'stroke-width="6" stroke-linecap="round"')}/>` + [[28, 98], [48, 124], [66, 78], [88, 102], [108, 58], [130, 80], [150, 38], [174, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="currentColor"/>`).join(""),
    // four groups of students
    [[55, 45], [145, 45], [55, 115], [145, 115]].map(([x, y], g) => Array.from({ length: 12 }, (_, i) => `<circle cx="${(x + Math.cos(i * 2.4) * (5 + i * 2)).toFixed(1)}" cy="${(y + Math.sin(i * 2.4) * (5 + i * 2)).toFixed(1)}" r="4.5" fill="${["#fff", "#ffd84d", "#8ff0ff", "#ffb0d9"][g]}"/>`).join("")).join(""),
    net(),
    // a leaf
    `<path d="M40 130C30 50 100 20 175 25C180 100 130 150 40 130Z" fill="#fff" fill-opacity=".4"/><path d="M28 145C70 105 110 70 160 38M75 105C72 88 74 70 80 55M75 105C95 108 112 105 130 98M108 77C106 64 108 52 113 42M108 77C125 80 140 77 152 70" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" fill="none"/>`,
    // a function call
    `<path d="M75 30C50 30 65 70 40 80C65 90 50 130 75 130M125 30C150 30 135 70 160 80C135 90 150 130 125 130" ${ring(1, 'stroke-width="9" stroke-linecap="round" stroke-linejoin="round"')}/>` + [82, 100, 118].map((x) => `<circle cx="${x}" cy="80" r="6" fill="#fff"/>`).join(""),
    // a stack of documents
    [0, 1, 2, 3].map((i) => `<rect x="${52 + i * 13}" y="${20 + i * 13}" width="70" height="86" rx="8" fill="#fff" fill-opacity="${.3 + i * .23}"/>`).join("") + '<path d="M104 84h40M104 98h40M104 112h24" stroke="#0a6f78" stroke-width="5" stroke-linecap="round"/>',
    // a loop around a goal
    [62, 46, 30].map((r, i) => `<circle cx="100" cy="80" r="${r}" ${ring(1 - i * .2, `stroke-width="7" stroke-linecap="round" stroke-dasharray="${r * 4.4} 90" transform="rotate(${i * 110} 100 80)"`)}/>`).join("") + '<circle cx="100" cy="80" r="11" fill="#fff"/>',
    // a rocket
    '<path d="M80 90L58 122L84 112M120 90L142 122L116 112Z" fill="#fff" fill-opacity=".75"/><path d="M92 114C88 134 98 146 100 154C102 146 112 134 108 114Z" fill="#ff5a4d"/><path d="M100 10C130 42 128 88 118 114H82C72 88 70 42 100 10Z" fill="#fff"/><circle cx="100" cy="62" r="11" fill="#1c0b12"/>',
    // two people who talk
    '<path d="M34 22H112Q124 22 124 34V70Q124 82 112 82H66L44 102V82H34Q22 82 22 70V34Q22 22 34 22Z" fill="#fff"/><path d="M92 92H166Q178 92 178 104V128Q178 140 166 140H160V156L142 140H92Q80 140 80 128V104Q80 92 92 92Z" fill="#1c0b12" fill-opacity=".82"/><path d="M42 44H104M42 60H84" stroke="#1c0b12" stroke-width="6" stroke-linecap="round"/><path d="M100 116L112 126L134 106" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  ].map((body) => `<svg class="art" viewBox="0 0 200 160" aria-hidden="true">${body}</svg>`);
})();
