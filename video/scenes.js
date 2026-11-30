// 画面：draw(ctx, t) 是时间的纯函数，同一时刻永远画出同一帧
import { NOTES, HITS } from './music.js';
export const W = 1920, H = 1080;
const C = { velvet: '#2A1018', plum: '#4A1C2B', red: '#C22F3C', gold: '#F3C74A', paper: '#FFF6E4', blush: '#F7C9CF', ink: '#2B1D14', wood: '#B4713F' };
const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const ss = x => { x = cl(x); return x * x * (3 - 2 * x); };
const spring = x => x <= 0 ? 0 : 1 - Math.exp(-6.5 * x) * Math.cos(13 * x);           // Q 弹
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const KAI = '"ZCOOL KuaiLe","Microsoft YaHei",sans-serif', YH = '"Microsoft YaHei",sans-serif';
let g;
const circ = (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, Math.max(.01, r), 0, TAU); g.fill(); };
const ell = (x, y, a, b, f, rot = 0) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, Math.max(.01, a), Math.max(.01, b), rot, 0, TAU); g.fill(); };
const rect = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
const poly = (pts, f) => { g.fillStyle = f; g.beginPath(); pts.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill(); };
const starP = (x, y, R, rot, f) => { const p = []; for (let k = 0; k < 10; k++) { const a = rot + k / 10 * TAU - Math.PI / 2, r = k % 2 ? R * .45 : R; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } poly(p, f); };
function text(s, x, y, px, f, { font = KAI, al = 1, align = 'center', stroke = null, sp = 0, rot = 0, sc = 1 } = {}) {
  if (al <= .003 || sc <= .003) return; g.save(); g.globalAlpha *= al; g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.font = (font === YH ? 'bold ' : '') + px + 'px ' + font; g.textAlign = align; g.textBaseline = 'middle'; if (sp) g.letterSpacing = sp + 'px';
  if (stroke) { g.lineJoin = 'round'; g.lineWidth = px * .2; g.strokeStyle = stroke; g.strokeText(s, 0, 0); } g.fillStyle = f; g.fillText(s, 0, 0); g.restore();
}
// 一个字一个字弹出来
function pop(s, x, y, px, f, t, o = {}) {
  g.save(); g.font = px + 'px ' + KAI; const ws = [...s].map(c => g.measureText(c).width); g.restore(); let cx = x - ws.reduce((a, b) => a + b, 0) / 2;
  [...s].forEach((c, i) => { const k = t - i * .045, e = spring(k); text(c, cx + ws[i] / 2, y + (1 - ss(k * 4)) * 40, px, f, { ...o, sc: e, rot: (1 - e) * .5, al: cl(k * 12) * (o.al ?? 1) }); cx += ws[i]; });
}
// ---- 由乐谱驱动的表演数据 ----
function sing(p, t) {
  let open = 0, h = .6, m = null, pulse = 0;
  for (const n of NOTES[p]) if (t >= n.t - .02 && t < n.t + n.d + .25) { const v = cl((t - n.t + .02) / .07) * (t < n.t + n.d ? 1 : 1 - cl((t - n.t - n.d) / .2)); if (v >= open) { open = v; h = n.h; m = n.m; pulse = Math.exp(-Math.max(0, t - n.t) * 7); } }
  return { open, h, m, pulse };
}
const beat = (who, t, kind) => { let v = 0; for (const x of HITS) if (x.who === who && (!kind || x.kind === kind) && t >= x.t && t < x.t + .6) v = Math.max(v, Math.exp(-(t - x.t) * 11) * Math.min(1, x.acc)); return v; };
const MID = [74, 66, 57, 47], K = ['diva', 'auntie', 'kid', 'uncle'];
const ST = p => (t => { let a = 0; for (let i = 0; i < 8; i++) { const q = sing(p, t - i * .022); a += q.m == null ? 0 : q.open * cl((q.m - MID[p]) * .055 + .25, -.3, 1.1); } return a / 8; });
const stretchOf = [0, 1, 2, 3].map(ST);
const SK = { uncle: ['#EFC29A', '#4F6FA8', '#6B5642', '#3A2C22'], kid: ['#F6D3B2', '#79A468', '#3D5F8F', '#D94B3D'], auntie: ['#F1C6A2', '#E3B23F', '#8A6A9E', '#7A4FA0'], diva: ['#F6D0B0', '#E2654F', '#F6D0B0', '#C8283C'] };
const EDGE = '#FFFAF0';
function hose(x0, y0, cx, cy, x1, y1, w, col) { g.lineCap = 'round'; for (const [ww, c] of [[w + 9, EDGE], [w, col]]) { g.strokeStyle = c; g.lineWidth = ww; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke(); } }
function pathFill(p, col, lw = 9) { g.lineJoin = 'round'; g.strokeStyle = EDGE; g.lineWidth = lw; g.stroke(p); g.fillStyle = col; g.fill(p); }
function head(kind, x, y, r, { open = 0, h = .6, t = 0, brow = 0, smile = 1, kindHit = '', st = 0, happy = 0 } = {}) {
  const [skin] = SK[kind]; g.save(); g.translate(x, y);
  const P = (a, b, c, d) => { const p = new Path2D(); p.ellipse(a, b, c, d, 0, 0, TAU); return p; };
  if (kind === 'auntie') for (const pass of [1, 0]) for (let i = 0; i < 9; i++) { const a = -Math.PI * .97 + i / 8 * Math.PI * .94; circ(Math.cos(a) * r, -r * .12 + Math.sin(a) * r * .95, r * (pass ? .31 : .27), pass ? EDGE : '#9583AD'); }
  if (kind === 'diva') pathFill(P(r * .04, -r * (1.12 + st * .25), r * .7, r * (.82 + st * .3)), '#3B2A3F');
  if (kind === 'uncle' || kind === 'kid') for (const s of [-1, 1]) pathFill(P(s * r * 1.0, r * .05, r * .2, r * .25), skin, 7);
  pathFill(P(0, 0, r * 1.04, r * .95), skin, 10); ell(-r * .4, -r * .5, r * .17, r * .08, 'rgba(255,255,255,.4)', -.5);
  if (kind === 'uncle') { g.strokeStyle = C.ink; g.lineWidth = r * .03; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-r * .25 + k * r * .12, -r * .9); g.quadraticCurveTo(r * (.1 + k * .12), -r * 1.3, r * (.35 + k * .08), -r * .88); g.stroke(); } }
  if (kind === 'kid') { const p = new Path2D(); p.moveTo(-r * 1.06, -r * .12); p.bezierCurveTo(-r * 1.1, -r * 1.35, r * 1.1, -r * 1.35, r * 1.06, -r * .12); for (let k = 0; k <= 8; k++) p.lineTo(r * 1.06 - k * r * .265, -r * .28 + (k % 2 ? r * .08 : 0)); p.closePath(); pathFill(p, '#4A3423', 6); }
  if (kind === 'auntie') ['#F39AB5', '#9FD3E6', '#F39AB5'].forEach((c, k) => { g.save(); g.translate((k - 1) * r * .4, -r * .98 + Math.abs(k - 1) * r * .08); g.rotate((k - 1) * .35); rect(-r * .18, -r * .11, r * .36, r * .22, EDGE); rect(-r * .15, -r * .08, r * .3, r * .16, c); g.restore(); });
  if (kind === 'diva') { starP(r * .46, -r * (1.6 + st * .45), r * .27, .2, EDGE); starP(r * .46, -r * (1.6 + st * .45), r * .21, .2, C.gold); }
  for (const s of [-1, 1]) ell(s * r * .56, r * .3, r * (.15 + (kindHit === 'kick' ? open * .12 : 0)), r * .1, 'rgba(255,110,110,.42)');
  const bl = (t * .37 + r * .013 + K.indexOf(kind) * .31) % 1 > .955 ? .1 : 1, ey = -r * .02, ex = r * .36; g.strokeStyle = C.ink; g.lineCap = 'round';
  if (happy > .5) { g.lineWidth = r * .075; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * ex, ey + r * .06, r * .13, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); } }
  else for (const s of [-1, 1]) { const er = { uncle: .075, kid: .12, auntie: .09, diva: .095 }[kind] * r; if (kind === 'diva') { g.fillStyle = 'rgba(90,140,220,.6)'; g.beginPath(); g.ellipse(s * ex, ey - r * .03, r * .17, r * .13, 0, Math.PI, 0); g.fill(); } ell(s * ex, ey, er, er * bl, C.ink); if (bl > .5) circ(s * ex + er * .35, ey - er * .35, er * .32, '#fff'); }
  if (kind === 'kid') { g.lineWidth = r * .06; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * ex * .97, ey + r * .02, r * .28, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(-r * .08, ey); g.lineTo(r * .08, ey); g.stroke(); }
  if (kind === 'auntie' || kind === 'diva') { g.lineWidth = r * .032; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(s * (ex + r * (.03 + k * .05)), ey - r * .07); g.lineTo(s * (ex + r * (.08 + k * .08)), ey - r * .17); g.stroke(); } }
  const by = ey - r * .27 - brow * r * .14; if (kind === 'uncle') { g.lineWidth = r * .13; g.beginPath(); g.moveTo(-r * .55, by + r * .02); g.quadraticCurveTo(0, by + r * .1 - brow * r * .2, r * .55, by + r * .02); g.stroke(); circ(0, r * .2, r * .18, '#E5826C'); circ(-r * .05, r * .15, r * .05, 'rgba(255,255,255,.6)'); }
  else { g.lineWidth = r * .05; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * (ex - r * .14), by - brow * r * .05); g.lineTo(s * (ex + r * .14), by + r * .01); g.stroke(); } }
  if (kind === 'auntie') circ(r * .32, r * .6, r * .035, C.ink); if (kind === 'diva') circ(-r * .38, r * .52, r * .035, C.ink);
  const my = r * (kind === 'uncle' ? .56 : .5), lip = { diva: '#C8283C', auntie: '#D9607A' }[kind] || '#7A3B2E';
  if (open < .06) { g.strokeStyle = lip; g.lineWidth = r * .06; g.beginPath(); if (smile < 0) g.arc(0, my + r * .1, r * .14, Math.PI * 1.2, Math.PI * 1.8); else g.arc(0, my - r * .1, r * .17, Math.PI * .2, Math.PI * .8); g.stroke(); if (kind === 'kid') rect(-r * .09, my + r * .05, r * .18, r * .1, '#FFFDF5'); }
  else { let mw = r * (.12 + .24 * h) * (.75 + .25 * open), mh = r * (.1 + .3 * h) * open + r * .03; if (kindHit === 'kick') { mw = r * .12; mh = r * .12 * open + r * .02; } if (kindHit === 'hat') { mw = r * .32; mh = r * (.06 + .08 * open); } ell(0, my, mw + r * .05, mh + r * .05, lip); ell(0, my, mw, mh, '#3B1616'); g.save(); g.beginPath(); g.ellipse(0, my, mw, mh, 0, 0, TAU); g.clip(); ell(0, my + mh * .85, mw * .7, mh * .55, '#E48A87'); if (kindHit === 'hat') { rect(-mw, my - mh * .6, mw * 2, mh * 1.2, '#FFFDF5'); g.fillStyle = 'rgba(0,0,0,.25)'; for (let k = -2; k <= 2; k++) g.fillRect(k * mw * .33, my - mh, 2, mh * 2); } else if (kind === 'kid') rect(-r * .09, my - mh, r * .18, r * .12, '#FFFDF5'); g.restore(); }
  g.restore();
}
// 全身：x 脚的位置，y 地面
function puppet(p, x, y, w, t, { st = 0, lean = 0, open = 0, h = .6, arms = 0, hop = 0, kindHit = '', happy = 0, bow = 0 } = {}) {
  const kind = K[p], [skin, shirt, pants, shoe] = SK[kind], r = w * .5; g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(30,10,10,.22)'; g.beginPath(); g.ellipse(0, 4, w * .5, w * .08, 0, 0, TAU); g.fill();
  const legs = w * (.4 + Math.max(st, -.3) * .35), tor = w * Math.max(.3, .52 + st * .75), neck = w * Math.max(.04, .07 + st * .5), ws = 1 / Math.sqrt(1 + Math.max(-.3, st) * .55), tw = w * .68 * ws;
  const hipY = -legs - hop, a = lean + bow * .0, hx = lean * w * .1, tx = hx + Math.sin(a) * tor, ty = hipY - Math.cos(a) * tor, nx = tx + Math.sin(a) * neck, ny = ty - Math.cos(a) * neck;
  for (const s of [-1, 1]) { const f = [s * w * .2, -w * .06 - Math.max(0, hop * (s > 0 ? 1 : .8))]; hose(hx + s * tw * .2, hipY, s * (tw * .2 + w * .07), (hipY + f[1]) / 2, f[0], f[1], w * (kind === 'diva' ? .085 : .125), pants); const sh = new Path2D(); sh.ellipse(f[0] + s * w * .06, f[1], w * .15, w * .075, 0, 0, TAU); pathFill(sh, shoe, 8); }
  for (const s of [-1, 1]) { const sx = tx + s * tw * .3, sy = ty + w * .12, up = arms * (1 + .12 * Math.sin(t * 9 + s + p)), X = sx + s * w * (.2 + .24 * up), Y = sy + w * .42 - up * w * .85; hose(sx, sy, sx + s * w * .3, (sy + Y) / 2 + w * .14, X, Y, w * .105, shirt); const hd = new Path2D(); hd.arc(X, Y, w * .08, 0, TAU); pathFill(hd, skin, 7); }
  g.save(); g.translate(hx, hipY); g.rotate(a); const fl = { diva: 1.4, auntie: 1.15 }[kind] || 1, b = tw * .5 * fl, B = new Path2D(); B.moveTo(-tw * .3, -tor); B.lineTo(tw * .3, -tor); B.bezierCurveTo(tw * .42, -tor * .5, b, -tor * .2, b, 0); B.quadraticCurveTo(0, w * .07, -b, 0); B.bezierCurveTo(-b, -tor * .2, -tw * .42, -tor * .5, -tw * .3, -tor); B.closePath(); pathFill(B, shirt, 10);
  g.save(); g.clip(B); if (kind === 'uncle') for (let k = 1; k < 6; k++) rect(-w, -tor * k / 6, w * 2, w * .05, 'rgba(255,255,255,.75)'); if (kind === 'kid') for (let k = 0; k < 14; k++) circ((hash(k) - .5) * tw, -hash(k + 40) * tor, w * .035, 'rgba(255,255,255,.65)'); if (kind === 'auntie') [.25, .5, .75].forEach(k => circ(0, -tor * k, w * .032, EDGE)); if (kind === 'diva') starP(0, -tor * .6, w * .09, 0, C.gold); ell(-tw * .22, -tor * .55, tw * .06, tor * .25, 'rgba(255,255,255,.25)'); g.restore(); g.restore();
  g.strokeStyle = skin; g.lineCap = 'butt'; g.lineWidth = w * .14; g.beginPath(); g.moveTo(tx - Math.sin(a) * 6, ty + Math.cos(a) * 6); g.lineTo(nx + Math.sin(a) * r * .3, ny - Math.cos(a) * r * .3); g.stroke();
  const hxp = nx + Math.sin(a) * r * .8, hyp = ny - Math.cos(a) * r * .8 + bow * w * .35; g.save(); g.translate(hxp, hyp); g.rotate(a * .6 + Math.sin(t * 3 + p) * .05 * (open + .3)); head(kind, 0, 0, r, { open, h, t, st: Math.max(0, st), brow: open * .7, smile: kind === 'uncle' ? -1 : 1, kindHit, happy }); g.restore(); g.restore();
}
function singer(p, x, y, w, t, o = {}) { const s = sing(p, t), st = stretchOf[p](t); puppet(p, x, y, w, t, { st: st * (o.sk ?? 1), open: s.open, h: s.h, arms: s.open * .9 + (o.arms || 0), lean: Math.sin(t * 3.1 + p * 1.3) * .07 * (.3 + s.open) + (o.lean || 0), hop: s.pulse * w * .06 + (o.hop || 0), happy: o.happy || 0, kindHit: o.kindHit || '' }); }
function rays(cx, cy, a, b, n, rot) { rect(0, 0, W, H, a); g.fillStyle = b; for (let i = 0; i < n; i++) { const t0 = rot + i / n * TAU, t1 = t0 + TAU / n / 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(t0) * 2400, cy + Math.sin(t0) * 2400); g.lineTo(cx + Math.cos(t1) * 2400, cy + Math.sin(t1) * 2400); g.fill(); } }
function torn(y, col, seed, amp = 9) { for (const [d, c] of [[-9, EDGE], [0, col]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 24) g.lineTo(x, y + d + (hash(x + seed) - .5) * amp); g.lineTo(W, H); g.fill(); } }
const XS = [1460, 1120, 800, 460];            // 大美在右
// ===== A 0–4：先有一声 =====
function sceneA(t) {
  rect(0, 0, W, H, C.velvet); const gl = g.createRadialGradient(W / 2, 620, 10, W / 2, 620, 900); gl.addColorStop(0, 'rgba(194,47,60,.55)'); gl.addColorStop(1, 'rgba(194,47,60,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
  const s = sing(2, t), y0 = 640, amp = t < .8 ? 0 : 150 * s.open * (.55 + .45 * s.pulse) + 10 * Math.exp(-(t - .8) * 2), f = t < 2.3 ? 5 : 8;
  for (const [k, al, lw] of [[2, .16, 26], [1, .35, 12], [0, 1, 6]]) { g.strokeStyle = C.gold; g.globalAlpha = al; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); const ext = ss(t / .7); for (let i = 0; i <= 400; i++) { const u = i / 400, x = W / 2 + (u - .5) * 1640 * ext, e = Math.sin(Math.PI * u) ** 1.4, v = Math.sin(u * TAU * f - t * 26) * .62 + Math.sin(u * TAU * f * 2 + t * 18) * .27 + Math.sin(u * TAU * f * 3 - t * 33) * .16; const y = y0 + v * e * amp * (1 + k * .06); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.globalAlpha = 1;
  const b = spring((t - 1.0) * 1.1); if (t > 1) { g.save(); g.translate(W / 2, y0); g.scale(b, b); head('kid', 0, 0, 150, { open: s.open, h: s.h, t, brow: s.open, smile: 1 }); g.restore(); }
  for (let i = 0; i < 26; i++) { const q = t - .9 - i * .1; if (q > 0 && q < 2) { const a = hash(i) * TAU, d = 180 + q * 330; g.globalAlpha = (1 - q / 2) * s.open; circ(W / 2 + Math.cos(a) * d * 1.5, y0 + Math.sin(a) * d * .7, 5 + hash(i + 9) * 6, C.gold); } } g.globalAlpha = 1;
  pop('先有一声', W / 2, 250, 130, C.paper, t - 1.15, {});
}
// ===== B 4–10：一支合唱团 =====
const IN = [7, 6, 5, 4], LAB = ['大美 · 领唱', '卷卷姨 · 中音', '眼镜仔 · 次中音', '墩叔 · 低音'];
function sceneB(t) {
  rays(W / 2, 900, '#F9D5D2', '#F4BFC0', 18, t * .06); torn(880, C.wood, 3);
  for (let p = 3; p >= 0; p--) { const q = t - IN[p] + .12; if (q <= 0) continue; const e = spring(q); g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip(); singer(p, XS[p], 930 + (1 - e) * 620, 235, t); g.restore(); const l = ss((q - .2) * 4); if (l > 0) { g.save(); g.translate(XS[p], 1000); g.rotate(-.03 + p * .02); g.globalAlpha = l; rect(-125, -27, 250, 54, EDGE); g.restore(); text(LAB[p], XS[p], 1002, 30, p ? C.ink : C.red, { font: YH, al: l, rot: -.03 + p * .02 }); } }
  const cnt = IN.filter(x => t >= x).length; if (t < 8) { const k = t - Math.floor(t); pop(['', '一个', '两个', '三个', '四个'][cnt], W / 2, 130, 120, C.red, k, { stroke: EDGE }); } else pop('就是一支合唱团', W / 2, 130, 120, C.red, t - 8, { stroke: EDGE });
}
// ===== C 10–16：嘴巴就是鼓机 =====
const ROW = [[3, 'kick', '#4F6FA8', '动'], [2, 'snare', '#79A468', '咔'], [1, 'hat', '#E3B23F', '次'], [0, 'scratch', '#E2654F', '嗯']];
function sceneC(t) {
  rect(0, 0, W, H, '#3A1522'); const kb = beat(3, t, 'kick'); g.strokeStyle = 'rgba(243,199,74,.12)'; for (let k = 0; k < 6; k++) { g.lineWidth = 4; g.beginPath(); g.arc(W / 2, 560, ((t * 240 + k * 240) % 1440) + kb * 40, 0, TAU); g.stroke(); }
  const bar = Math.floor((t - 10) / 2), b0 = 10 + bar * 2, ph = (t - b0) / 2;
  ROW.forEach(([p, kind, col, ch], r) => {
    const y = 235 + r * 175, s = sing(0, t), hit = p === 0 ? Math.max(beat(0, t), s.open * .8) : beat(p, t, kind), e = spring(t - 10 - r * .08);
    g.save(); g.translate(250, y); g.scale(e * (1 + hit * .1), e * (1 - hit * .06)); head(K[p], 0, 0, 56, { open: hit, h: p === 2 ? 1 : .3, t, kindHit: kind === 'kick' ? 'kick' : kind === 'hat' ? 'hat' : '', brow: -hit * .4 + .1, smile: p === 3 ? -1 : 1 }); g.restore();
    if (hit > .3 && t > 10.3) text(ch, 372, y - 30 - hit * 14, 44 + hit * 30, col, { al: hit, stroke: EDGE, rot: -.15 });
    for (let i = 0; i < 16; i++) { const tt = b0 + i * .125, x = 470 + i * 84, on = p === 0 ? (NOTES[0].some(n => n.t >= 10 && n.t < 16 && Math.abs(n.t - tt) < .05) || HITS.some(h => h.kind === 'scratch' && Math.abs(h.t - tt) < .05)) : HITS.some(h => h.who === p && h.kind === kind && Math.abs(h.t - tt) < .02); const lit = on ? Math.exp(-Math.max(0, t - tt) * 6) * (t >= tt ? 1 : 0) : 0, k = ss((t - 10 - i * .02 - r * .05) * 5), sz = 62 * k * (1 + lit * .3); g.save(); g.translate(x, y); g.beginPath(); g.roundRect(-sz / 2, -sz / 2, sz, sz, 16); g.fillStyle = on ? col : 'rgba(255,246,228,.09)'; g.globalAlpha = on ? .55 + .45 * lit : 1; g.fill(); if (lit > .05) { g.globalAlpha = lit; g.strokeStyle = EDGE; g.lineWidth = 6; g.stroke(); } g.restore(); }
  });
  rect(470 - 42 + ph * 84 * 16 - 3, 145, 6, 700, 'rgba(255,250,240,.75)');
  pop('嘴巴就是鼓机', W / 2, 970, 112, C.gold, t - 10.4);
}
// ===== D 16–22：八个剧场 =====
const TH = ['红丝绒', '星空露天', '纸箱木偶', '糖果歌剧院', '海底剧场', '樱花戏台', '雪夜音乐盒', '蘑菇森林'];
const FL = ['#8A5A36', '#8D8FB8', '#C89A63', '#B9E3C6', '#E8D3A2', '#C48A5A', '#F4F8FF', '#5D8A3A'];
function backdrop(i, t) {
  if (i === 0) { rect(0, 0, W, H, '#7A2433'); for (let x = 0; x < W; x += 110) rect(x, 0, 8, H, '#93303F'); for (const s of [-1, 1]) { const x0 = s < 0 ? 0 : W; for (let k = 0; k < 5; k++) { g.fillStyle = k % 2 ? '#A8232F' : C.red; g.beginPath(); const a = x0 - s * (330 - k * 70) + Math.sin(t * 2 + k) * 6; g.moveTo(x0, 0); g.lineTo(a, 0); g.quadraticCurveTo(x0 - s * 120, 480, a, 900); g.lineTo(x0, 900); g.fill(); } } for (let k = 0; k < 13; k++) { circ(75 + k * 148, 40, 92, k % 2 ? '#A8232F' : C.red); circ(75 + k * 148, 132, 9, C.gold); } }
  if (i === 1) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1D2550'); gr.addColorStop(1, '#8A5F97'); g.fillStyle = gr; g.fillRect(0, 0, W, H); for (let k = 0; k < 120; k++) { g.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 3 + k)); circ(hash(k) * W, hash(k + 7) * 640, 2 + hash(k + 3) * 3, '#FFF6D8'); } g.globalAlpha = 1; circ(1560, 190, 110, '#FFF3C4'); circ(1515, 165, 100, '#2A2F60'); for (let k = 0; k < 8; k++) { rect(70 + k * 250, 330, 56, 570, '#B9B6CF'); rect(50 + k * 250, 310, 96, 34, '#CFCCE2'); g.strokeStyle = '#CFCCE2'; g.lineWidth = 34; if (k < 7) { g.beginPath(); g.arc(223 + k * 250, 316, 108, Math.PI, 0); g.stroke(); } } }
  if (i === 2) { rect(0, 0, W, H, '#BFE3D6'); g.save(); g.translate(1430, 250); g.rotate(t * .6); for (let k = 0; k < 12; k++) { g.rotate(TAU / 12); poly([[-26, -120], [26, -120], [0, -185]], '#FFBF3A'); } circ(0, 0, 118, '#FFD36E'); g.restore(); for (const [y, c, o] of [[620, '#8FCBB2', 0], [740, '#74B79B', 2]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 20) g.lineTo(x, y - Math.sin(x / 300 + o) * 70); g.lineTo(W, H); g.fill(); } for (let k = 0; k < 12; k++) { const x = k * 160; rect(x, 0, 160, 90, k % 2 ? EDGE : '#E2564A'); ell(x + 80, 90, 80, 46 + Math.sin(t * 5 + k) * 6, k % 2 ? EDGE : '#E2564A'); } }
  if (i === 3) { for (let k = 0; k < 24; k++) rect(k * 80, 0, 80, H, k % 2 ? '#FBD0DE' : '#FDE8EF'); for (let k = 0; k < 13; k++) { const x = 120 + k * 140, y = 150 + Math.sin(k / 12 * Math.PI) * 130, s = 1 + .12 * Math.sin(t * 6 + k); g.save(); g.translate(x, y); g.rotate(Math.sin(t * 4 + k) * .25); g.scale(s, s); g.fillStyle = ['#F07FA5', '#9FD3E6', '#FFD36E', '#B9E3A8'][k % 4]; g.beginPath(); g.moveTo(0, 42); g.bezierCurveTo(-70, -10, -34, -56, 0, -18); g.bezierCurveTo(34, -56, 70, -10, 0, 42); g.fill(); g.restore(); } for (const x of [130, 1790]) { rect(x - 10, 420, 20, 480, EDGE); circ(x, 400, 110, '#FFB3C9'); g.strokeStyle = EDGE; g.lineWidth = 16; g.beginPath(); for (let a = 0; a < 18; a += .2) g.lineTo(x + Math.cos(a + t * 3) * a * 5.4, 400 + Math.sin(a + t * 3) * a * 5.4); g.stroke(); } }
  if (i === 4) { rect(0, 0, W, H, '#0F4569'); for (let k = 0; k < 13; k++) { g.save(); g.translate(W / 2, 900); g.rotate((k / 12 - .5) * 2.7); g.fillStyle = k % 2 ? '#F6B3C4' : '#F9D2DC'; g.beginPath(); g.ellipse(0, -420, 66, 400, 0, 0, TAU); g.fill(); g.restore(); } for (let k = 0; k < 8; k++) { const x = [90, 180, 270, 360, 1560, 1650, 1740, 1830][k]; g.strokeStyle = k % 2 ? '#3FA96B' : '#2E8B57'; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); for (let y = 0; y <= 480; y += 20) g.lineTo(x + Math.sin(t * 2.5 + y / 70 + k) * y * .1, 900 - y); g.stroke(); } for (let k = 0; k < 30; k++) { const y = 900 - ((t * 160 + hash(k) * 900) % 900); circ(hash(k + 5) * W + Math.sin(t * 2 + k) * 16, y, 6 + hash(k + 2) * 14, 'rgba(255,255,255,.3)'); } for (let k = 0; k < 4; k++) { const d = k % 2 ? 1 : -1, x = ((t * 260 + k * 500) % 2300) - 180, X = d > 0 ? x : W - x, y = 180 + k * 95, c = ['#FFB347', '#FF6F7F', '#FFE066', '#6FD3FF'][k]; ell(X, y, 62, 36, c); poly([[X - d * 55, y], [X - d * 105, y - 34], [X - d * 105, y + 34]], c); circ(X + d * 34, y - 8, 7, C.ink); } }
  if (i === 5) { rect(0, 0, W, H, '#F6CBD8'); circ(620, 190, 120, '#FFF6E0'); rect(300, 260, 1320, 640, '#F8ECD8'); for (let k = 0; k < 5; k++) { rect(300 + k * 264, 260, 8, 640, '#7A3B2E'); g.strokeStyle = '#6B4A3A'; g.lineWidth = 8; g.beginPath(); g.moveTo(340 + k * 264, 760); g.quadraticCurveTo(380 + k * 264, 560, 500 + k * 264, 400); g.stroke(); for (let j = 0; j < 16; j++) circ(360 + k * 264 + hash(j + k) * 160, 380 + hash(j + k * 9) * 300, 11, j % 2 ? '#FFB7CC' : '#FF9FBE'); } for (const x of [210, 1640]) rect(x, 60, 70, 840, C.red); rect(0, 0, W, 80, '#2F5D62'); rect(0, 80, W, 12, C.gold); for (let k = 0; k < 5; k++) { g.save(); g.translate(380 + k * 290, 92); g.rotate(Math.sin(t * 3 + k) * .1); rect(-3, 0, 6, 40, '#6B4A3A'); ell(0, 95, 62, 64, '#FF5A46'); rect(-30, 24, 60, 14, C.gold); rect(-30, 152, 60, 14, C.gold); g.restore(); } }
  if (i === 6) { rect(0, 0, W, H, '#1B2A4A'); for (const [x, s] of [[150, 1.2], [380, .8], [1560, .85], [1790, 1.25]]) for (let k = 0; k < 3; k++) { const y = 900 - k * 150 * s, w = (190 - k * 42) * s; poly([[x - w, y], [x + w, y], [x, y - 250 * s]], '#1F5D3F'); poly([[x - w * .38, y - 155 * s], [x + w * .38, y - 155 * s], [x, y - 250 * s]], '#F4F8FF'); } rect(W / 2 - 18, 300, 36, 600, EDGE); for (let k = 0; k < 9; k++) rect(W / 2 - 18, 320 + k * 66 - (t * 60 % 66) + 20, 36, 30, '#D8282E'); for (let k = 0; k < 12; k++) poly([[W / 2, 120], [W / 2 - 380 + k * 63.4, 320], [W / 2 - 380 + (k + 1) * 63.4, 320]], (k + Math.floor(t * 6)) % 2 ? EDGE : '#D8282E'); for (let k = 0; k < 110; k++) circ((hash(k) * W + Math.sin(t + k) * 40), (hash(k + 4) * 1080 + t * (90 + hash(k + 8) * 120)) % 1080, 3 + hash(k + 1) * 6, 'rgba(255,255,255,.85)'); }
  if (i === 7) { rect(0, 0, W, H, '#1D3A2A'); for (let k = 0; k < 8; k++) rect(60 + k * 250 + hash(k) * 60, 0, 70 + hash(k + 2) * 50, 900, '#4A3423'); for (let k = 0; k < 16; k++) circ(k * 130, 40 + hash(k) * 90, 150, k % 2 ? '#2E5A33' : '#3B6E3F'); for (const [x, y, r, c] of [[170, 560, 170, '#D8402F'], [1750, 520, 180, '#B98CFF'], [640, 660, 90, '#7FE3FF'], [1290, 680, 80, '#FF9EC4']]) { const b = 1 + Math.sin(t * 5 + x) * .04; rect(x - r * .26, y, r * .52, 900 - y, '#F3E6CC'); g.fillStyle = c; g.beginPath(); g.ellipse(x, y + 8, r * b, r * .72 * b, 0, Math.PI, 0); g.fill(); for (let j = 0; j < 4; j++) circ(x + (j - 1.5) * r * .38, y - r * (.25 + .12 * (j % 2)), r * .1, EDGE); } for (let k = 0; k < 40; k++) { g.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 3 + k * 2)); circ(hash(k) * W + Math.sin(t * 1.3 + k) * 60, 140 + hash(k + 5) * 720 + Math.cos(t * 1.1 + k) * 40, 7, '#EAFF7A'); } g.globalAlpha = 1; }
}
function sceneD(t) {
  const u = (t - 16) / .75, i = cl(Math.floor(u), 0, 7), q = (u - i) * .75; backdrop(i, t); torn(900, FL[i], i * 50);
  for (let p = 3; p >= 0; p--) singer(p, XS[p], 975, 225, t, { sk: .8, hop: Math.abs(Math.sin((t - 16) * TAU)) * 22, arms: .15 });
  const tg = spring(q * 1.6); g.save(); g.translate(W / 2, 1022); g.scale(tg, tg); g.beginPath(); g.roundRect(-260, -48, 520, 96, 18); g.fillStyle = C.velvet; g.fill(); g.restore(); text(TH[i], W / 2, 1024, 60, C.gold, { sc: tg });
  if (t < 17.6) pop('换个剧场，接着唱', W / 2, 190, 110, EDGE, t - 16.1, { stroke: C.velvet, al: 1 - ss((t - 17.2) / .35) });
  if (q < .12 && i > 0) { g.globalAlpha = .22 * (1 - q / .12); rect(0, 0, W, H, EDGE); g.globalAlpha = 1; }
}
// ===== E 22–27：全场欢呼 =====
const CONF = ['#F07FA5', '#9FD3E6', '#FFD36E', '#B9E3A8', '#C9A7F0', '#FF8A5C', '#FFFAF0'];
function confetti(t, t0, n) { const q = t - t0; if (q < 0) return; for (let k = 0; k < n; k++) { const s = k % 2 ? 1 : -1, v = 900 + hash(k) * 900, a = -Math.PI / 2 - s * (.15 + hash(k + 3) * .75), x = (s < 0 ? 60 : W - 60) + Math.cos(a) * v * (1 - Math.exp(-q * 1.5)) * .9 * 1, y = 980 + Math.sin(a) * v * (1 - Math.exp(-q * 1.9)) * .95 + 115 * q * q * (.6 + hash(k + 5) * .6) + Math.sin(q * 3 + k) * 22; if (y > H + 40) continue; g.save(); g.translate(x + Math.sin(q * 2 + k) * 30, y); g.rotate(q * (3 + hash(k + 7) * 5) + k); g.scale(1, Math.cos(q * (6 + hash(k) * 6) + k)); rect(-13, -8, 26, 16, CONF[k % 7]); g.restore(); } }
function sceneE(t) {
  backdrop(0, t); torn(700, FL[0], 11); const bow = ss((t - 24.9) / .35) * (1 - ss((t - 26.2) / .4)), gl = g.createRadialGradient(W / 2, 420, 40, W / 2, 420, 820); gl.addColorStop(0, 'rgba(255,230,160,.45)'); gl.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
  for (let p = 3; p >= 0; p--) { const s = sing(p, t), st = stretchOf[p](t); puppet(p, 960 + (XS[p] - 960) * .8, 740, 180, t, { st: st * .9 * (1 - bow) - bow * .12, open: s.open, h: s.h, arms: s.open * (1 - bow), lean: Math.sin(t * 3 + p) * .06 * (1 - bow), bow, happy: t > 24.6 ? 1 : 0 }); }
  confetti(t, 22.05, 150); confetti(t, 23.6, 190); confetti(t, 25, 150);
  const ch = ss((t - 23.4) / .5);
  for (let row = 0; row < 3; row++) for (let k = 0; k < 15; k++) { const id = row * 20 + k, x = k * 136 + (row % 2) * 68 - 10, j = Math.max(0, Math.sin(t * 9 + hash(id) * 6)) * 46 * ch + Math.abs(Math.sin((t - 22) * TAU)) * 8, y = 850 + row * 92 - j + (1 - ss((t - 22) / .5)) * 260, sk = ['#F6D3B2', '#EFC29A', '#E0A87E', '#C98B62'][Math.floor(hash(id + 1) * 4)], hr = ['#2B1D14', '#4A3423', '#8A5A2B', '#D9A441', '#B0B0B8', '#C0503A'][Math.floor(hash(id + 2) * 6)], sh = ['#E2654F', '#4F6FA8', '#79A468', '#E3B23F', '#9A7BC4', '#4FB3B0'][Math.floor(hash(id + 4) * 6)];
    for (const s of [-1, 1]) { const up = ch * (1 + .15 * Math.sin(t * 12 + id + s)), X = x + s * (44 + 14 * up), Y = y + 62 - 120 * up; g.strokeStyle = sh; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + s * 34, y + 72); g.lineTo(X, Y); g.stroke(); circ(X, Y, 14, sk); if (s > 0 && hash(id + 6) < .4) { g.save(); g.translate(X, Y); g.rotate(Math.sin(t * 8 + id) * .4); g.beginPath(); g.roundRect(-7, -74, 14, 70, 7); g.fillStyle = ['#FF5FA2', '#5FE3FF', '#FFE95F', '#8DFF6A'][id % 4]; g.fill(); g.restore(); } }
    ell(x, y + 110, 56, 66, sh); circ(x, y, 52, sk); g.fillStyle = hr; g.beginPath(); g.arc(x, y - 3, 54, Math.PI * .88, Math.PI * 2.12); g.quadraticCurveTo(x, y + 34, x - 50, y + 16); g.fill(); if (hash(id + 8) < .25) circ(x, y - 58, 20, hr); }
  pop('唱完，全场为你欢呼', W / 2, 150, 116, EDGE, t - 23.5, { stroke: C.velvet });
}
// ===== F 27–30：片尾 =====
function sceneF(t) {
  rays(W / 2, 1150, C.velvet, '#341520', 22, t * .05); const q = t - 27;
  pop('会唱歌的丑萌纸偶团', W / 2, 330, 150, C.gold, q - .1); text('来拉一把', W / 2, 500, 76, C.paper, { al: ss((q - .9) / .3) }); text('粥粥 / 小雨 / 叶子', W / 2, 600, 42, '#E9CFC6', { font: YH, al: ss((q - 1.15) / .3) });
  const en = [.75, .5, .25, 0]; for (let p = 3; p >= 0; p--) { const e = spring((q - en[p] + .1) * 1), s = sing(p, t); g.save(); g.translate([1470, 1130, 790, 450][p], 1140 - e * 200); g.rotate(Math.sin(t * 2 + p) * .06); head(K[p], 0, 0, 124, { open: s.open, h: s.h, t, brow: s.open * .6, smile: p === 3 ? -1 : 1, happy: t > 29 ? 1 : 0 }); g.restore(); }
  text('画面与音乐全部由代码生成', W / 2, 672, 28, '#C9A59C', { font: YH, al: ss((q - 1.4) / .3) });
}
const SC = [[0, sceneA], [4, sceneB], [10, sceneC], [16, sceneD], [22, sceneE], [27, sceneF]], WC = ['', C.red, C.gold, '#79A468', '#E2654F', C.red];
let grain = null;
export function draw(ctx, t) {
  g = ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.save(); let i = SC.length - 1; while (SC[i][0] > t) i--; SC[i][1](t); g.restore(); g.globalAlpha = 1;
  // 转场：一条撕纸斜带扫过
  for (let k = 1; k < SC.length; k++) { const u = (t - SC[k][0] + .26) / .52; if (u > 0 && u < 1) { const e = ss(u), x = lerp(-3300, W + 900, e); g.save(); g.transform(1, 0, -.28, 1, 150, 0); for (const [d, c] of [[0, EDGE], [26, WC[k]]]) { g.fillStyle = c; g.beginPath(); g.moveTo(x + d, -20); for (let y = -20; y <= H + 20; y += 30) g.lineTo(x + d + hash(y + k) * 18, y); for (let y = H + 20; y >= -20; y -= 30) g.lineTo(x + 2450 - d + hash(y * 2 + k) * 18, y); g.fill(); } g.restore(); } }
  if (!grain) { grain = new OffscreenCanvas(480, 270); const q = grain.getContext('2d'), im = q.createImageData(480, 270); for (let k = 0; k < im.data.length; k += 4) { const v = hash(k) * 255; im.data[k] = im.data[k + 1] = im.data[k + 2] = v; im.data[k + 3] = 13; } q.putImageData(im, 0, 0); }
  g.drawImage(grain, 0, 0, W, H);
  if (t > 29.6) { g.globalAlpha = ss((t - 29.6) / .4); rect(0, 0, W, H, '#140709'); g.globalAlpha = 1; }
}
export async function loadFonts() { try { await document.fonts.load('100px "ZCOOL KuaiLe"', '先有一声一二两三四个就是支合唱团嘴巴鼓机换剧场接着红丝绒星空露天纸箱木偶糖果歌剧院海底樱花戏台雪夜音乐盒蘑菇森林完全为你欢呼会的丑萌来拉把动咔次嗯，'); } catch (e) { } return document.fonts.check('100px "ZCOOL KuaiLe"', '唱'); }
