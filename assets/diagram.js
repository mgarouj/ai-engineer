/* Diagrams. DIAGRAMS["Concept name"] is one of:
   { flow: [[title, small]...], frames: [[activeIndex, caption]...] }
   { frames: [{ rows: [{ label, cells, op }], text }] }       cells are "x" or ["x", "on" | "two" | "dim"]
   { plot: { x, y, xl, yl }, frames: [{...shapes, text}] }
   { plot, sliders: [{ k, label, min, max, step, val }], draw: (values) => ({...shapes, text}) }
   { net: { sizes: [4, 5, 2], names: ["input", ...] }, frames: [{ at, edge, back, off, vals, text }] }
           at = lit layer, edge = lit group of connections, back = they go to the left,
           off = {"layer,neuron": 1} turned off, vals = [[numbers of layer 0], ...]
   { frames: [{ grids: [{ t: title, v: [[numbers]...], hot: [row, col, height, width], gray | rgb | heat: true, small: true }, "sign"...], text }] }
           gray = 0 black, 255 white. rgb = v contains colors. heat = 0 to 1 in the project color. small = no numbers
   shapes: pts [[x,y]], hot [[x,y]], fn x=>y, fn2 x=>y, segs [[x1,y1,x2,y2]], tags [[x,y,text]],
           rings [[x,y]] (a second group of points), bars [[x1,x2,height,"on"?]] */
const DIAGRAMS = {};

function plotSVG(p, f) {
  const W = 640, H = 340, L = 62, R = 16, T = 14, B = 46;
  const X = (v) => L + (v - p.x[0]) / (p.x[1] - p.x[0]) * (W - L - R);
  const Y = (v) => H - B - (v - p.y[0]) / (p.y[1] - p.y[0]) * (H - T - B);
  const num = (v) => +v.toFixed(2);
  const ticks = ([a, b]) => [0, 1, 2, 3, 4].map((i) => a + (b - a) * i / 4);
  const curve = (fn, extra) => {
    let d = "", pen = false;
    for (let i = 0; i <= 160; i++) {
      const x = p.x[0] + (p.x[1] - p.x[0]) * i / 160, y = fn(x);
      if (Number.isFinite(y)) { d += (pen ? "L" : "M") + num(X(x)) + " " + num(Y(Math.max(-1e6, Math.min(1e6, y)))); pen = true; } else pen = false;
    }
    return `<path d="${d}" fill="none" stroke-width="3" clip-path="url(#area)" ${extra}/>`;
  };
  return `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.yl)} against ${esc(p.xl)}">
    <clipPath id="area"><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}"/></clipPath>
    ${ticks(p.x).map((v) => `<path d="M${X(v)} ${T}V${H - B}" stroke="var(--line)"/><text x="${X(v)}" y="${H - B + 18}" text-anchor="middle" fill="var(--soft)">${num(v)}</text>`).join("")}
    ${ticks(p.y).map((v) => `<path d="M${L} ${Y(v)}H${W - R}" stroke="var(--line)"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" fill="var(--soft)">${num(v)}</text>`).join("")}
    <text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle" fill="var(--ink)">${esc(p.xl)}</text>
    <text transform="translate(14 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" fill="var(--ink)">${esc(p.yl)}</text>
    ${f.fn2 ? curve(f.fn2, 'stroke="var(--soft)" stroke-dasharray="7 6"') : ""}${f.fn ? curve(f.fn, 'stroke="var(--a)"') : ""}
    <g clip-path="url(#area)">${(f.bars || []).map(([a, b, y, k]) => `<rect x="${X(a)}" y="${Y(y)}" width="${X(b) - X(a)}" height="${Y(p.y[0]) - Y(y)}" fill="${k === "on" ? "var(--a)" : "var(--soft)"}" fill-opacity="${k === "on" ? 0.75 : 0.45}" stroke="var(--bg)"/>`).join("")}</g>
    <g clip-path="url(#area)">${(f.segs || []).map(([a, b, c, d]) => `<path d="M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/>`).join("")}</g>
    ${(f.pts || []).map(([a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="6" fill="var(--ink)"/>`).join("")}
    ${(f.rings || []).map(([a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="6" fill="var(--bg)" stroke="var(--a)" stroke-width="3"/>`).join("")}
    ${(f.hot || []).map(([a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="9" fill="var(--a)" stroke="var(--bg)" stroke-width="2"/>`).join("")}
    ${(f.tags || []).map(([a, b, t]) => `<text x="${X(a)}" y="${Y(b)}" fill="var(--ink)" font-weight="700" stroke="var(--bg)" stroke-width="4" paint-order="stroke">${esc(t)}</text>`).join("")}
  </svg>`;
}

/* A row of only "op" cells is a header: then every column gets one width, so the names stand above their column. */
function alignRows(rows) {
  const kind = (c) => Array.isArray(c) ? c[1] : "", text = (c) => String(Array.isArray(c) ? c[0] : c).trim();
  const isHead = (r) => r.cells.length > 1 && r.cells.every((c) => kind(c) === "op");
  if (!rows.some(isHead)) return rows;
  const width = [];
  rows.forEach((r) => r.cells.forEach((c, i) => { width[i] = Math.max(width[i] || 0, text(c).length); }));
  const pad = (t, n) => t.padStart(t.length + Math.floor((n - t.length) / 2)).padEnd(n);
  return rows.map((r) => ({ ...r, cells: r.cells.map((c, i) => [pad(text(c), width[i]), isHead(r) ? "head" : kind(c)]) }));
}
const cellsHTML = (rows) => `<div class="cells">${alignRows(rows).map((r) => `<div class="line">${r.label === undefined ? "" : `<b>${esc(r.label)}</b>`}${r.cells.map((c) => {
  const [v, k = ""] = Array.isArray(c) ? c : [c];
  return k === "op" ? `<span class="op">${esc(String(v))}</span>` : `<span class="cell ${k}">${esc(String(v))}</span>`;
}).join("")}</div>`).join("")}</div>`;

const flowHTML = (nodes, at) => `<div class="flow">${nodes.map(([t, s], i) => `${i ? `<span class="arrow ${i === at ? "on" : ""}" aria-hidden="true">→</span>` : ""}<div class="node ${i === at ? "on" : ""}">${esc(t)}${s ? `<small>${esc(s)}</small>` : ""}</div>`).join("")}</div>`;

function netSVG({ sizes, names }, f) {
  const W = 640, H = 320, X = (l) => 60 + l * (W - 120) / (sizes.length - 1), Y = (l, i) => 24 + (H - 70) * (i + 0.5) / sizes[l];
  const off = (l, i) => f.off && f.off[`${l},${i}`];
  let lines = "", dots = "";
  sizes.slice(1).forEach((n, l) => {
    for (let i = 0; i < sizes[l]; i++) for (let j = 0; j < n; j++) {
      if (off(l, i) || off(l + 1, j)) continue;
      const lit = f.edge === l || f.edge === "all";
      lines += `<path class="${lit ? "wire on" + (f.back ? " back" : "") : "wire"}" d="M${X(l)} ${Y(l, i)}L${X(l + 1)} ${Y(l + 1, j)}"/>`;
    }
  });
  sizes.forEach((n, l) => {
    const lit = f.at === l || f.at === "all";
    for (let i = 0; i < n; i++) {
      const v = f.vals?.[l]?.[i];
      dots += `<circle class="cellbody ${off(l, i) ? "off" : lit ? "on" : ""}" cx="${X(l)}" cy="${Y(l, i)}" r="19"/>${v === undefined || off(l, i) ? "" : `<text x="${X(l)}" y="${Y(l, i) + 5}" text-anchor="middle" font-weight="700" fill="${lit ? "var(--on)" : "var(--ink)"}">${esc(String(v))}</text>`}`;
    }
    dots += `<text x="${X(l)}" y="${H - 12}" text-anchor="middle" fill="var(--soft)">${esc(names?.[l] || (l === 0 ? "input" : l === sizes.length - 1 ? "output" : "hidden " + l))}</text>`;
  });
  return `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="A network with layers of ${sizes.join(", ")} neurons">${lines}${dots}</svg>`;
}

/* Small tables of pixels, next to each other */
const gridsHTML = (grids) => `<div class="grids">${grids.map((g) => typeof g === "string" ? `<b class="sign">${esc(g)}</b>` : `<figure><div class="px${g.small ? " small" : ""}" style="--n:${g.v[0].length}">${g.v.map((row, r) => row.map((v, c) => {
  const [a, b, h, w] = g.hot || [-1, -1, 0, 0], hot = r >= a && r < a + h && c >= b && c < b + w;
  const color = g.rgb ? `background:${v}` : g.gray && v !== "" ? `background:rgb(${v},${v},${v});color:${v > 120 ? "#000" : "#fff"}` : g.heat ? `background:color-mix(in srgb,var(--a) ${Math.round(100 * v)}%,var(--bg))` : "";
  return `<i class="${hot ? "hot" : ""}"${color ? ` style="${color}"` : ""}>${g.small || g.rgb || g.heat ? "" : esc(String(v))}</i>`;
}).join("")).join("")}</div><figcaption>${esc(g.t || "")}</figcaption></figure>`).join("")}</div>`;

function mountDiagram(box, d) {
  if (d.sliders) {
    const v = Object.fromEntries(d.sliders.map((s) => [s.k, s.val]));
    box.innerHTML = `<div class="stage"></div><p class="caption" aria-live="polite"></p>${d.sliders.map((s) => `<div class="slide"><label for="s-${s.k}">${esc(s.label)}</label><input id="s-${s.k}" type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.val}"><output></output></div>`).join("")}`;
    const paint = () => {
      const f = d.draw(v);
      box.querySelector(".stage").innerHTML = plotSVG(d.plot, f);
      box.querySelector(".caption").textContent = f.text;
      box.querySelectorAll("output").forEach((o, i) => { o.textContent = v[d.sliders[i].k]; });
    };
    box.querySelectorAll("input").forEach((el, i) => el.addEventListener("input", () => { v[d.sliders[i].k] = +el.value; paint(); }));
    return paint();
  }
  const frames = typeof d.frames === "function" ? d.frames() : d.frames;
  let i = 0, timer = 0;
  box.innerHTML = `<div class="stage"></div><p class="caption" aria-live="polite"></p><div class="ctrl"><button class="btn main" data-d="play">Play</button><button class="btn" data-d="prev">Back</button><button class="btn" data-d="next">Next</button><span class="state"></span></div>`;
  const btn = (n) => box.querySelector(`[data-d=${n}]`);
  const paint = () => {
    const f = frames[i];
    box.querySelector(".stage").innerHTML = d.flow ? flowHTML(d.flow, f[0]) : d.net ? netSVG(d.net, f) : d.plot ? plotSVG(d.plot, f) : f.grids ? gridsHTML(f.grids) : cellsHTML(f.rows);
    box.querySelector(".caption").textContent = d.flow ? f[1] : f.text;
    box.querySelector(".state").textContent = `${i + 1} / ${frames.length}`;
    btn("play").textContent = timer ? "Pause" : i === frames.length - 1 ? "Play again" : "Play";
    btn("prev").disabled = i === 0;
    btn("next").disabled = i === frames.length - 1;
  };
  const stop = () => { clearInterval(timer); timer = 0; };
  btn("play").onclick = () => {
    if (timer) { stop(); return paint(); }
    if (i === frames.length - 1) i = 0;
    timer = setInterval(() => {
      if (!box.isConnected) return stop();
      if (i < frames.length - 1) i++;
      if (i === frames.length - 1) stop();
      paint();
    }, d.speed || 1900);
    paint();
  };
  btn("prev").onclick = () => { stop(); i--; paint(); };
  btn("next").onclick = () => { stop(); i++; paint(); };
  paint();
}
