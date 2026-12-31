// Shared drawing for paper, ribbon, tag and tears.
const TAU = Math.PI * 2;
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hex(c) { return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); }
function mix(a, b, t) { a = hex(a); b = hex(b); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
const lite = (c, t) => mix(c, '#ffffff', t), dark = (c, t) => mix(c, '#1a0508', t);
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }

function petal(x, n, r, len, wid) { for (let i = 0; i < n; i++) { x.save(); x.rotate(i * TAU / n); x.beginPath(); x.ellipse(0, -r - len / 2, wid, len / 2, 0, 0, TAU); x.fill(); x.restore(); } }
function starPath(x, n, R, r) { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r : R; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); }
function heart(x, s) { x.beginPath(); x.moveTo(0, s * .35); x.bezierCurveTo(-s, -s * .3, -s * .45, -s, 0, -s * .4); x.bezierCurveTo(s * .45, -s, s, -s * .3, 0, s * .35); x.fill(); }
function scatter(x, w, h, step, seed, fn) { const r = rng(seed); let row = 0; for (let y = -step / 2; y < h + step; y += step * .86, row++) for (let q = -step / 2 + (row % 2) * step / 2; q < w + step; q += step) { x.save(); x.translate(q + (r() - .5) * step * .18, y + (r() - .5) * step * .18); x.rotate((r() - .5) * 1.4); fn(x, r); x.restore(); } }

const WRAPS = {
  gingham: ['#fbf1e2', (x, w, h) => { x.fillStyle = 'rgba(190,40,34,.42)'; for (let i = 0; i < w; i += 56) x.fillRect(i, 0, 28, h); for (let i = 0; i < h; i += 56) x.fillRect(0, i, w, 28); }],
  midnight: ['#1c2a48', (x, w, h) => scatter(x, w, h, 78, 4, (x, r) => { const k = r(); if (k < .45) { x.fillStyle = '#e9c46a'; starPath(x, 5, 13, 5.4); x.fill(); } else if (k < .72) { x.fillStyle = '#f7ecd8'; petal(x, 5, 3, 12, 4.6); x.fillStyle = '#e9c46a'; x.beginPath(); x.arc(0, 0, 3.6, 0, TAU); x.fill(); } else { x.fillStyle = '#c9b27a'; x.beginPath(); x.arc(0, 0, 3, 0, TAU); x.fill(); } })],
  jasmine: ['#5f7a63', (x, w, h) => scatter(x, w, h, 84, 9, (x) => { x.fillStyle = '#3f5a46'; x.beginPath(); x.ellipse(20, 14, 13, 5, .6, 0, TAU); x.fill(); x.fillStyle = '#fdf8ec'; petal(x, 5, 4, 19, 6.6); x.fillStyle = '#eab54d'; x.beginPath(); x.arc(0, 0, 5, 0, TAU); x.fill(); })],
  citrus: ['#f7dfae', (x, w, h) => scatter(x, w, h, 100, 3, (x) => { x.fillStyle = '#e2792c'; x.beginPath(); x.arc(0, 0, 30, 0, TAU); x.fill(); x.fillStyle = '#fbe9c9'; x.beginPath(); x.arc(0, 0, 25.500, 0, TAU); x.fill(); x.fillStyle = '#ee9440'; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 23, i * TAU / 8 + .07, (i + 1) * TAU / 8 - .07); x.fill(); } })],
  hearts: ['#f3cfc4', (x, w, h) => scatter(x, w, h, 62, 7, (x) => { x.fillStyle = '#b3261e'; heart(x, 15); })],
  dots: ['#b3392f', (x, w, h) => { x.fillStyle = '#fbf1e2'; let r = 0; for (let y = 10; y < h; y += 34, r++) for (let q = 10 + (r % 2) * 20; q < w; q += 40) { x.beginPath(); x.arc(q, y, 6.5, 0, TAU); x.fill(); } }],
  stripes: ['#fbf1e2', (x, w, h) => { for (let i = 0; i < w; i += 60) { x.fillStyle = '#2f5561'; x.fillRect(i, 0, 26, h); x.fillStyle = '#d9a441'; x.fillRect(i + 36, 0, 4, h); } }],
  holly: ['#f4ead6', (x, w, h) => scatter(x, w, h, 88, 5, (x) => { x.fillStyle = '#2f5a41'; for (const a of [-.9, .9]) { x.save(); x.rotate(a); x.beginPath(); x.moveTo(0, 0); for (let i = 0; i < 4; i++) { x.quadraticCurveTo(5, -5 - i * 9, 11 - i * 2, -8 - i * 9); } x.lineTo(0, -40); for (let i = 3; i >= 0; i--) { x.lineTo(-11 + i * 2, -8 - i * 9); x.quadraticCurveTo(-5, -5 - i * 9, 0, -i * 9); } x.fill(); x.restore(); } x.fillStyle = '#b3261e'; for (const p of [[-5, 2], [5, 2], [0, 9]]) { x.beginPath(); x.arc(p[0], p[1], 5.500, 0, TAU); x.fill(); } })],
  kraft: ['#c49a6c', (x, w, h) => { const r = rng(2); for (let i = 0; i < 1600; i++) { x.strokeStyle = r() < .5 ? 'rgba(90,55,25,.16)' : 'rgba(255,235,205,.18)'; x.beginPath(); const a = r() * w, b = r() * h; x.moveTo(a, b); x.lineTo(a + (r() - .5) * 26, b + (r() - .5) * 8); x.stroke(); } }],
  scallop: ['#e9d3b4', (x, w, h) => { let k = 0; for (let y = h + 40; y > -40; y -= 24, k++) for (let q = -30 + (k % 2) * 30; q < w + 60; q += 60) for (const [r, c] of [[30, '#96423a'], [22, '#f2e2c6'], [14, '#c9785c'], [6, '#f2e2c6']]) { x.fillStyle = c; x.beginPath(); x.arc(q, y, r, 0, TAU); x.fill(); } }],
  confetti: ['#fbf4e6', (x, w, h) => scatter(x, w, h, 40, 11, (x, r) => { x.fillStyle = ['#b3261e', '#2f5561', '#e0a53c', '#d98a74', '#5f7a63'][r() * 5 | 0]; r() < .5 ? x.fillRect(-8, -3, 16, 6) : (x.beginPath(), x.arc(0, 0, 5, 0, TAU), x.fill()); })],
  plum: ['#5a2b3e', (x, w, h) => { x.strokeStyle = 'rgba(236,196,170,.7)'; x.lineWidth = 2; for (let y = 0; y < h + 60; y += 52) for (let q = 0; q < w + 60; q += 52) { x.save(); x.translate(q, y); x.rotate(Math.PI / 4); x.strokeRect(-18, -18, 36, 36); x.fillStyle = '#ecc4aa'; x.fillRect(-4, -4, 8, 8); x.restore(); } }],
};

function paper(w, h, id, seed = 1) {
  const [c, x] = cv(w, h), [base, draw] = WRAPS[id], r = rng(seed * 97);
  x.fillStyle = base; x.fillRect(0, 0, w, h); draw(x, w, h);
  // print grain and fibre
  const d = x.getImageData(0, 0, w, h), p = d.data;
  for (let i = 0; i < p.length; i += 4) { const n = (r() - .5) * 15; p[i] += n; p[i + 1] += n; p[i + 2] += n; }
  x.putImageData(d, 0, 0);
  // creases: a dark side and a light side, both soft
  for (let i = 0; i < 9; i++) {
    const a = r() * w, b = r() * h, ang = r() * TAU, len = 90 + r() * 260, bend = (r() - .5) * 60;
    for (const [o, col, bl] of [[0, 'rgba(30,12,5,.30)', 5], [3.5, 'rgba(255,250,240,.42)', 4]]) {
      x.save(); x.filter = `blur(${bl}px)`; x.strokeStyle = col; x.lineWidth = 5; x.beginPath(); x.moveTo(a + o, b + o); x.quadraticCurveTo(a + Math.cos(ang) * len / 2 + bend + o, b + Math.sin(ang) * len / 2 - bend + o, a + Math.cos(ang) * len + o, b + Math.sin(ang) * len + o); x.stroke(); x.restore();
    }
  }
  for (let i = 0; i < 6; i++) { const a = r() * w, b = r() * h, R = 90 + r() * 170, g = x.createRadialGradient(a, b, 0, a, b, R), k = i % 2; g.addColorStop(0, k ? 'rgba(255,250,235,.17)' : 'rgba(35,15,5,.13)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  // window light from the top left
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,248,230,.30)'); g.addColorStop(.45, 'rgba(255,248,230,0)'); g.addColorStop(1, 'rgba(35,12,5,.32)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  // box edges
  for (const [x0, y0, x1, y1, q] of [[0, 0, 16, 0, .30], [w, 0, w - 22, 0, .36], [0, h, 0, h - 26, .40]]) { const e = x.createLinearGradient(x0, y0, x1, y1); e.addColorStop(0, `rgba(25,8,2,${q})`); e.addColorStop(1, 'rgba(25,8,2,0)'); x.fillStyle = e; x.fillRect(0, 0, w, h); }
  const e = x.createLinearGradient(0, 0, 0, 10); e.addColorStop(0, 'rgba(255,255,255,.45)'); e.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = e; x.fillRect(0, 0, w, 10);
  return c;
}

function satin(x, x0, y0, x1, y1, c) { const g = x.createLinearGradient(x0, y0, x1, y1); [[0, dark(c, .42)], [.07, dark(c, .1)], [.24, lite(c, .16)], [.36, lite(c, .5)], [.44, lite(c, .2)], [.62, c], [.8, dark(c, .2)], [.93, dark(c, .06)], [1, dark(c, .5)]].forEach(s => g.addColorStop(...s)); return g; }
function band(x, X, Y, W, H, c) {
  const v = H > W; x.save(); x.shadowColor = 'rgba(25,8,2,.55)'; x.shadowBlur = 16; x.shadowOffsetX = 5; x.shadowOffsetY = 7; x.fillStyle = v ? satin(x, X, 0, X + W, 0, c) : satin(x, 0, Y, 0, Y + H, c); x.fillRect(X, Y, W, H); x.restore();
  const r = rng(5); x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip();
  for (let i = 0; i < 50; i++) { x.strokeStyle = r() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(40,0,0,.09)'; x.beginPath(); const k = r() * (v ? W : H); v ? (x.moveTo(X + k, Y), x.lineTo(X + k + (r() - .5) * 4, Y + H)) : (x.moveTo(X, Y + k), x.lineTo(X + W, Y + k + (r() - .5) * 4)); x.stroke(); }
  for (let i = 0; i < 3; i++) { const q = (.12 + i * .34 + r() * .08) * (v ? H : W), g = v ? x.createLinearGradient(0, Y + q - 50, 0, Y + q + 50) : x.createLinearGradient(X + q - 50, 0, X + q + 50, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,245,235,.26)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(X, Y, W, H); }
  x.restore();
}
function shape(x, path, fill, sh = 1) { x.save(); if (sh) { x.shadowColor = 'rgba(25,6,2,.5)'; x.shadowBlur = 18 * sh; x.shadowOffsetX = 5 * sh; x.shadowOffsetY = 9 * sh; } x.fillStyle = fill; x.fill(path); x.restore(); }
function folds(x, path, lines) { x.save(); x.clip(path); for (const [d, col, w, b] of lines) { x.save(); x.filter = `blur(${b}px)`; x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.stroke(new Path2D(d)); x.restore(); } x.restore(); }
function loop(x, c, m) {
  x.save(); x.scale(m, 1);
  const back = new Path2D('M8 0 C40 -34 96 -72 150 -78 C186 -80 196 -50 176 -22 C150 8 70 16 8 0Z');
  const g0 = x.createLinearGradient(0, -80, 190, 10); g0.addColorStop(0, dark(c, .62)); g0.addColorStop(.6, dark(c, .36)); g0.addColorStop(1, dark(c, .55)); shape(x, back, g0, 1);
  const front = new Path2D('M4 -10 C30 -30 60 -92 128 -104 C190 -112 222 -78 206 -34 C192 10 120 40 60 28 C34 24 14 14 4 10 C40 6 118 6 160 -26 C186 -48 178 -74 146 -72 C100 -68 60 -26 4 -10Z');
  const g = x.createLinearGradient(20, 40, 170, -110); [[0, dark(c, .45)], [.18, c], [.36, lite(c, .42)], [.46, lite(c, .14)], [.66, c], [.82, lite(c, .5)], [.92, lite(c, .1)], [1, dark(c, .25)]].forEach(s => g.addColorStop(...s)); shape(x, front, g, .5);
  folds(x, front, [['M0 8 C50 22 120 14 176 -20', 'rgba(255,240,232,.55)', 7, 5], ['M4 14 C60 34 140 26 200 -20', 'rgba(50,0,0,.42)', 9, 6], ['M8 -16 C40 -46 80 -92 140 -96', 'rgba(255,240,232,.5)', 6, 5], ['M0 2 C16 4 34 8 52 14', 'rgba(40,0,0,.65)', 6, 3], ['M4 -12 C16 -20 28 -32 40 -46', 'rgba(40,0,0,.5)', 6, 3], ['M206 -40 C206 -78 180 -98 150 -96', 'rgba(255,255,255,.3)', 5, 4]]);
  x.restore();
}
function tail(x, c, m, L = 1) {
  x.save(); x.scale(m, 1); const p = new Path2D(`M-6 0 C30 40 34 86 ${66 * L} ${150 * L} L${98 * L} ${128 * L} L${110 * L} ${164 * L} C84 ${100 * L} 74 40 22 -6Z`);
  const g = x.createLinearGradient(0, 90, 90, 40); [[0, dark(c, .4)], [.3, c], [.52, lite(c, .42)], [.68, c], [1, dark(c, .4)]].forEach(s => g.addColorStop(...s)); shape(x, p, g, .9);
  folds(x, p, [['M4 6 C44 50 54 90 84 140', 'rgba(255,240,232,.45)', 6, 5], ['M0 6 C20 20 26 34 34 60', 'rgba(40,0,0,.5)', 9, 5]]); x.restore();
}
function bow(ctx, cx, cy, s, c) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.rotate(-.05); tail(ctx, c, 1); tail(ctx, c, -1, .92); loop(ctx, c, 1); ctx.save(); ctx.rotate(-.06); loop(ctx, c, -1); ctx.restore();
  const k = new Path2D('M-24 -22 C-10 -31 12 -31 25 -21 C31 -8 31 10 24 21 C10 30 -12 29 -25 20 C-31 8 -31 -10 -24 -22Z'); const g = ctx.createLinearGradient(-26, -20, 26, 24);[[0, dark(c, .2)], [.3, lite(c, .5)], [.46, lite(c, .1)], [.75, c], [1, dark(c, .5)]].forEach(q => g.addColorStop(...q)); shape(ctx, k, g, .8);
  folds(ctx, k, [['M-12 -26 C-6 -8 -8 10 -14 26', 'rgba(40,0,0,.45)', 4, 2.5], ['M10 -28 C14 -8 12 10 8 28', 'rgba(40,0,0,.35)', 4, 2.5], ['M0 -26 C4 -8 2 10 -2 26', 'rgba(255,240,232,.45)', 4, 2.5]]); ctx.restore();
}
function tag(x, cx, cy, rot, l1, l2, font, rtl) {
  x.save(); x.translate(cx, cy); x.strokeStyle = '#8a5a34'; x.lineWidth = 3; x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 4; x.shadowOffsetY = 3; x.beginPath(); x.moveTo(-60, -76); x.bezierCurveTo(-30, -40, -10, -60, 6, -8); x.stroke(); x.rotate(rot);
  const p = new Path2D('M-20 -14 L24 -14 L86 26 L86 160 L-82 160 L-82 26Z'); const g = x.createLinearGradient(-80, 0, 90, 160); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#eadbc0'); shape(x, p, g, 1);
  x.fillStyle = '#5a3c26'; x.beginPath(); x.arc(2, 8, 8, 0, TAU); x.fill(); x.fillStyle = '#c8a27a'; x.beginPath(); x.arc(2, 8, 4.5, 0, TAU); x.fill(); x.strokeStyle = 'rgba(179,38,30,.55)'; x.lineWidth = 2; x.strokeRect(-70, 38, 144, 110);
  x.fillStyle = '#2b211c'; x.textAlign = 'center'; x.font = font; if (rtl) x.direction = 'rtl'; x.fillText(l1, 2, 84); x.fillText(l2, 2, 126); x.restore();
}
function tape(x, cx, cy, w, h, a) { x.save(); x.translate(cx, cy); x.rotate(a); x.shadowColor = 'rgba(30,10,0,.25)'; x.shadowBlur = 5; x.shadowOffsetY = 2; x.fillStyle = 'rgba(250,236,200,.62)'; x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(w / 2, -h / 2); for (let i = 0; i <= 6; i++) x.lineTo(w / 2 + (i % 2 ? 4 : 0), -h / 2 + i * h / 6); x.lineTo(-w / 2, h / 2); for (let i = 6; i >= 0; i--) x.lineTo(-w / 2 - (i % 2 ? 4 : 0), -h / 2 + i * h / 6); x.fill(); x.shadowColor = 'transparent'; const g = x.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(-w / 2, -h / 2, w, h); x.restore(); }

// ragged closed outline from a coarse polygon
function ragged(pts, seed, amp = 9, step = 7) { const r = rng(seed), out = []; let dr = 0; for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length], L = Math.hypot(bx - ax, by - ay), n = Math.max(2, L / step | 0), nx = -(by - ay) / L, ny = (bx - ax) / L; for (let k = 0; k < n; k++) { const t = k / n; dr = dr * .72 + (r() - .5) * amp; const e = Math.sin(t * Math.PI); out.push([ax + (bx - ax) * t + nx * (dr * (.4 + e) + (r() - .5) * 2), ay + (by - ay) * t + ny * (dr * (.4 + e) + (r() - .5) * 2)]); } } return out; }
function toPath(p) { const q = new Path2D(); p.forEach((a, i) => i ? q.lineTo(...a) : q.moveTo(...a)); q.closePath(); return q; }
function grow(p, seed, lo, hi) { const r = rng(seed); let cx = 0, cy = 0; p.forEach(a => { cx += a[0]; cy += a[1]; }); cx /= p.length; cy /= p.length; let w = 0; return p.map(a => { w = w * .7 + r() * .3; const d = Math.hypot(a[0] - cx, a[1] - cy), k = (d + lo + (hi - lo) * Math.min(1, w * 1.700)) / d; return [cx + (a[0] - cx) * k, cy + (a[1] - cy) * k]; }); }
function hole(x, wrapC, under, pts, seed, ox, oy) {
  const outer = ragged(pts, seed), inner = grow(outer, seed + 1, -22, -5), O = toPath(outer), I = toPath(inner);
  x.save(); x.translate(ox, oy); x.save(); x.shadowColor = 'rgba(20,5,0,.28)'; x.shadowBlur = 7; x.fillStyle = '#fffdf7'; x.fill(O); x.restore();
  x.save(); x.clip(O); const r = rng(seed + 3); for (let i = 0; i < 700; i++) { const a = outer[r() * outer.length | 0]; x.strokeStyle = r() < .6 ? 'rgba(120,95,70,.16)' : 'rgba(255,255,255,.9)'; x.beginPath(); x.moveTo(a[0] + (r() - .5) * 24, a[1] + (r() - .5) * 24); x.lineTo(a[0] + (r() - .5) * 34, a[1] + (r() - .5) * 34); x.stroke(); } x.restore();
  x.save(); x.clip(I); under(x); const W = 4000; x.shadowColor = 'rgba(25,6,0,.85)'; x.shadowBlur = 26; x.shadowOffsetX = 7; x.shadowOffsetY = 11; const ring = new Path2D(); ring.rect(-W, -W, 2 * W, 2 * W); ring.addPath(I); x.fillStyle = '#000'; x.fill(ring, 'evenodd'); x.restore(); x.restore();
}
function scrap(x, wrapC, cx, cy, s, rot, seed, back, sq = 1) {
  const r = rng(seed), n = 5 + (r() * 2 | 0), pts = []; for (let i = 0; i < n; i++) { const a = i * TAU / n + r() * .5, R = s * (.65 + r() * .5); pts.push([Math.cos(a) * R, Math.sin(a) * R]); }
  const o = ragged(pts, seed, 6, 6), i = grow(o, seed + 1, -9, -1); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(1, sq); x.save(); x.shadowColor = 'rgba(30,10,0,.4)'; x.shadowBlur = 14; x.shadowOffsetY = 12; x.fillStyle = '#fffdf6'; x.fill(toPath(o)); x.restore();
  x.save(); x.clip(toPath(back ? o : i)); if (back) { const g = x.createLinearGradient(-s, -s, s, s); g.addColorStop(0, '#fffdf8'); g.addColorStop(.5, '#efe5d5'); g.addColorStop(.55, '#d8cab4'); g.addColorStop(1, '#f7efe2'); x.fillStyle = g; x.fillRect(-2 * s, -2 * s, 4 * s, 4 * s); } else { x.drawImage(wrapC, -200 - seed * 17 % 120, -260); const g = x.createLinearGradient(-s, -s, s, s); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(30,10,0,.35)'); x.fillStyle = g; x.fillRect(-2 * s, -2 * s, 4 * s, 4 * s); } x.restore(); x.restore();
}
function boxShadow(x, X, Y, W, H) { for (const [b, o, a] of [[60, 40, .30], [22, 14, .30], [6, 4, .35]]) { x.save(); x.shadowColor = `rgba(60,30,10,${a})`; x.shadowBlur = b; x.shadowOffsetY = o; x.shadowOffsetX = o * .4; x.fillStyle = '#000'; x.fillRect(X, Y, W, H); x.restore(); } }
function stickerImg(x, img, cx, cy, s, rot) { const [c, y] = cv(s + 40, s + 40); for (let i = 0; i < 28; i++) { const a = i * TAU / 28; y.drawImage(img, 20 + Math.cos(a) * s * .055, 20 + Math.sin(a) * s * .055, s, s); } y.globalCompositeOperation = 'source-in'; y.fillStyle = '#fff'; y.fillRect(0, 0, s + 40, s + 40); y.globalCompositeOperation = 'source-over'; y.drawImage(img, 20, 20, s, s); x.save(); x.translate(cx, cy); x.rotate(rot); x.shadowColor = 'rgba(40,18,5,.42)'; x.shadowBlur = 9; x.shadowOffsetY = 5; x.shadowOffsetX = 2; x.drawImage(c, -(s + 40) / 2, -(s + 40) / 2); x.restore(); }
// A flat satin strip that twists as it falls: width and shade follow the twist.
function strip(x, d, c, wide = 56, twists = 2, phase = 0) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'path'); el.setAttribute('d', d); const L = el.getTotalLength(), N = Math.ceil(L / 3), q = [];
  for (let i = 0; i <= N; i++) { const t = i / N, p = el.getPointAtLength(t * L), n = el.getPointAtLength(Math.min(L, t * L + 1)), m = el.getPointAtLength(Math.max(0, t * L - 1)), a = Math.atan2(n.y - m.y, n.x - m.x), k = Math.cos(phase + t * twists * Math.PI), w = Math.max(.13, Math.abs(k)) * wide / 2; q.push([p.x - Math.sin(a) * w, p.y + Math.cos(a) * w, p.x + Math.sin(a) * w, p.y - Math.cos(a) * w, k, a]); }
  const o = new Path2D(); q.forEach((s, i) => i ? o.lineTo(s[0], s[1]) : o.moveTo(s[0], s[1])); o.lineTo((q[N][0] + q[N][2]) / 2 - Math.cos(q[N][5]) * 20, (q[N][1] + q[N][3]) / 2 - Math.sin(q[N][5]) * 20); for (let i = N; i >= 0; i--) o.lineTo(q[i][2], q[i][3]); o.closePath();
  shape(x, o, dark(c, .3), 1.1); x.save(); x.clip(o);
  for (let i = 0; i < N; i++) { const a = q[i], b = q[i + 1], k = a[4], back = k < 0, sheen = Math.pow(Math.abs(Math.sin(a[5] * 1.5 + k * 1.7)), 3), base = back ? dark(c, .34) : c; const g = x.createLinearGradient(a[0], a[1], a[2], a[3]); g.addColorStop(0, dark(base, .3)); g.addColorStop(.14, base); g.addColorStop(.45, lite(base, (back ? .1 : .16) + sheen * .34)); g.addColorStop(.8, base); g.addColorStop(1, dark(base, .34)); x.fillStyle = g; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0] + (b[0] - a[0]) * .6, b[1] + (b[1] - a[1]) * .6); x.lineTo(b[2] + (b[2] - a[2]) * .6, b[3] + (b[3] - a[3]) * .6); x.lineTo(a[2], a[3]); x.fill(); }
  x.restore();
}
