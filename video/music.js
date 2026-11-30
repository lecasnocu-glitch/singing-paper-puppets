// 30 秒配乐：全部在代码里合成（人声共振峰 + bbox + 掌声），120 BPM
export const DUR = 30, SR = 48000;
const mtof = m => 440 * 2 ** ((m - 69) / 12), lerp = (a, b, t) => a + (b - a) * t;
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// 声部 0 大美 / 1 卷卷姨 / 2 眼镜仔 / 3 墩叔；每个音 {t 开始, d 时长, m 音高, h 口形 0乌–1啊}
export const NOTES = [[], [], [], []];
const N = (p, t, d, m, h = .85) => NOTES[p].push({ t, d, m, h });
// A 0–4：一个声音醒来（眼镜仔）
N(2, .8, 1.5, 55, .35); N(2, 2.3, 1.3, 60, .9);
// B 4–10：四人依次加入，再唱 F – G
N(3, 4, 4, 48, .6); N(2, 5, 3, 55, .7); N(1, 6, 2, 64, .8); N(0, 7, 1, 72, .95);
[[8, [77, 69, 60, 53]], [9, [79, 71, 62, 55]]].forEach(([t, c]) => c.forEach((m, p) => N(p, t, 1, m, .95)));
// C 10–16：bbox，大美只哼短句
[[12, 67], [12.375, 67], [12.75, 72], [14, 67], [14.375, 70], [14.75, 72], [15.25, 74], [15.5, 76]].forEach(([t, m]) => N(0, t, .22, m, .3));
// D 16–22：主旋律 + 和声
[[76, .5], [79, .5], [81, .5], [79, .5], [76, .5], [74, .5], [72, 1], [69, .5], [72, .5], [74, .5], [79, .5]].reduce((t, [m, d]) => { N(0, t, d * .95, m, .9); return t + d; }, 16);
[[16, 2, [67, 60, 48]], [18, 2, [64, 60, 45]], [20, 1, [65, 60, 41]], [21, 1, [67, 62, 43]]].forEach(([t, d, c]) => c.forEach((m, i) => N(i + 1, t, d * .97, m, .5)));
// E 22–24.4：大和弦 + 领唱跑句
[72, 74, 76, 77, 79, 81, 83].forEach((m, i) => N(0, 22 + i * .125, .125, m, .95)); N(0, 22.875, 1.6, 84, 1);
[67, 60, 48].forEach((m, i) => N(i + 1, 22, 2.45, m, .95));
// F 27–30：收尾
[[27, 48, 3], [27.25, 55, 2], [27.5, 64, 1]].forEach(([t, m, p]) => N(p, t, 2.0 - (t - 27), m, .8)); N(0, 27.75, 1.25, 72, .8);

// 鼓点：{t, kind, who}
export const HITS = [];
const H = (t, kind, acc = 1) => HITS.push({ t, kind, acc, who: { kick: 3, snare: 2, hat: 1, scratch: 0 }[kind] });
for (let bar = 0; bar < 6; bar++) {
  const b = 10 + bar * 2, fill = bar === 2 || bar === 5;
  [...'x..x..x...x..x..'].forEach((c, i) => c === 'x' && H(b + i * .125, 'kick'));
  [...(fill ? '....x.......xxxx' : '....x..g....x..g')].forEach((c, i) => c !== '.' && H(b + i * .125, 'snare', c === 'g' ? .4 : 1));
  [...'x.xxx.x.x.xxx.xo'].forEach((c, i) => c !== '.' && H(b + i * .125, 'hat', c === 'o' ? 1.2 : i % 4 ? .6 : 1));
}
[11.5, 11.75, 13.5, 13.75].forEach(t => H(t, 'scratch'));
[22, 27].forEach(t => H(t, 'kick', 1.2));

const FORM = [
  { u: [325, 700, 2700, 3800], o: [450, 800, 2830, 3800], a: [800, 1150, 2900, 3900] },
  { u: [325, 700, 2530, 3500], o: [450, 800, 2830, 3500], a: [800, 1150, 2800, 3500] },
  { u: [350, 600, 2700, 2900], o: [400, 800, 2600, 2800], a: [650, 1080, 2650, 2900] },
  { u: [350, 600, 2400, 2675], o: [400, 750, 2400, 2600], a: [600, 1040, 2250, 2450] }];
const FG = [1, .5, .16, .12], LV = [.30, .2, .22, .3];

export async function renderMusic() {
  const C = new OfflineAudioContext(2, DUR * SR, SR), r = rng(7);
  const comp = C.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = .005; comp.release.value = .18;
  const master = C.createGain(); master.gain.value = .9; master.connect(comp); comp.connect(C.destination);
  // 简单混响，让合唱有空间
  const ir = C.createBuffer(2, SR * 1.6, SR); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (r() * 2 - 1) * (1 - i / d.length) ** 3; }
  const rev = C.createConvolver(); rev.buffer = ir; const revG = C.createGain(); revG.gain.value = .16; rev.connect(revG); revG.connect(master);
  const noise = C.createBuffer(1, SR * 2, SR); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1; }
  const nz = (t, d) => { const s = C.createBufferSource(); s.buffer = noise; s.loop = true; s.start(t, r() * 1.5); s.stop(t + d + .05); return s; };
  const filt = (ty, f, q) => { const b = C.createBiquadFilter(); b.type = ty; b.frequency.value = f; if (q) b.Q.value = q; return b; };
  const envG = (t, pk, dec, dst, hold = 0) => { const e = C.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(pk, t + .003); e.gain.setTargetAtTime(0, t + .004 + hold, dec); e.connect(dst); return e; };
  const pan = x => { const p = C.createStereoPanner(); p.pan.value = x; p.connect(master); return p; };
  // 声门脉冲波形
  const L = 1024, M = 70, flow = [], re = new Float32Array(M), im = new Float32Array(M);
  for (let i = 0; i < L; i++) { const x = i / L; flow[i] = x < .42 ? .5 * (1 - Math.cos(Math.PI * x / .42)) : x < .6 ? Math.cos(Math.PI / 2 * (x - .42) / .18) : 0; }
  for (let n = 1; n < M; n++) for (let i = 0; i < L; i++) { const d = flow[i] - flow[(i + L - 1) % L], ph = 2 * Math.PI * n * i / L; re[n] += d * Math.cos(ph); im[n] += d * Math.sin(ph); }
  const wave = C.createPeriodicWave(re, im);
  NOTES.forEach((list, p) => {
    const o = C.createOscillator(); o.setPeriodicWave(wave);
    const lfo = (f, d) => { const l = C.createOscillator(); l.frequency.value = f; const g = C.createGain(); g.gain.value = d; l.connect(g); g.connect(o.detune); l.start(); };
    lfo(5.4 + p * .2, 22); lfo(1.1 + p * .23, 5); lfo(3.3 + p * .4, 3);
    const br = nz(0, DUR), brF = filt('bandpass', 2200, .5), brG = C.createGain(); brG.gain.value = .05; br.connect(brF); brF.connect(brG);
    const mix = C.createGain(); o.connect(mix); brG.connect(mix);
    const sum = C.createGain(); sum.gain.value = 3.2;
    const fs = FG.map(g => { const f = filt('bandpass', 800, 5), fg = C.createGain(); fg.gain.value = g; mix.connect(f); f.connect(fg); fg.connect(sum); return f; });
    const lp = filt('lowpass', 5200), env = C.createGain(); env.gain.value = 0; sum.connect(lp); lp.connect(env); env.connect(pan([.35, .12, -.12, -.35][p])); env.connect(rev);
    list.forEach((n, i) => {
      const f = mtof(n.m), prev = list[i - 1], leg = prev && n.t - (prev.t + prev.d) < .06;
      if (leg) o.frequency.setTargetAtTime(f, n.t, .022); else { o.frequency.setValueAtTime(f * .94, Math.max(0, n.t - .001)); o.frequency.setTargetAtTime(f, n.t, .03); }
      const A = n.h < .5 ? 'u' : 'o', B = n.h < .5 ? 'o' : 'a', k = n.h < .5 ? n.h * 2 : (n.h - .5) * 2;
      fs.forEach((F, j) => { let fr = lerp(FORM[p][A][j], FORM[p][B][j], k); if (j === 0) fr = Math.max(fr, f * 1.03); F.frequency.setTargetAtTime(fr, n.t, .03); F.Q.setTargetAtTime(fr / ([80, 90, 120, 140][j] * 1.7), n.t, .03); });
      env.gain.setTargetAtTime(LV[p], n.t, n.d < .3 ? .015 : .06);
      const nx = list[i + 1]; if (!nx || nx.t - (n.t + n.d) > .06) env.gain.setTargetAtTime(0, n.t + n.d, .07); else if (n.d > .3) { env.gain.setTargetAtTime(LV[p] * .7, n.t + n.d - .04, .015); }
    });
    o.start();
  });
  const BB = [.3, .12, -.12, -.3].map(pan);
  HITS.forEach(({ t, kind, acc, who }) => {
    const d = BB[who];
    if (kind === 'kick') { const o = C.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + .13); o.connect(envG(t, .62 * acc, .07, d)); o.start(t); o.stop(t + .5); const n = nz(t, .03), l = filt('lowpass', 1100); n.connect(l); l.connect(envG(t, .25 * acc, .008, d)); }
    if (kind === 'snare') { const n = nz(t, .25), b = filt('bandpass', 2100, .8); n.connect(b); b.connect(envG(t, .6 * acc, .05, d)); const o = C.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(230, t); o.frequency.exponentialRampToValueAtTime(150, t + .08); o.connect(envG(t, .18 * acc, .03, d)); o.start(t); o.stop(t + .25); }
    if (kind === 'hat') { const op = acc > 1.1, n = nz(t, .3), h = filt('highpass', 7000); n.connect(h); h.connect(envG(t, .2 * acc, op ? .08 : .016, d)); }
    if (kind === 'scratch') { const o = C.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(900, t + .1); o.frequency.exponentialRampToValueAtTime(240, t + .2); const b = filt('bandpass', 1200, 3); o.connect(b); b.connect(envG(t, .25, .03, d, .14)); o.start(t); o.stop(t + .4); }
  });
  // 掌声与欢呼
  const bus = C.createGain(); bus.gain.setValueAtTime(1, 0); bus.gain.setValueAtTime(1, 27.4); bus.gain.linearRampToValueAtTime(0, 29.6); bus.connect(master);
  for (let i = 0; i < 620; i++) { const t = 23.6 + r() * 4.8, pn = C.createStereoPanner(); pn.pan.value = r() * 1.8 - .9; pn.connect(bus); const n = nz(t, .05), b = filt('bandpass', 900 + r() * 1900, 1.4); n.connect(b); b.connect(envG(t, (.2 + r() * .3), .014, pn)); }
  const cr = nz(23.6, 5.5), cl = filt('lowpass', 700), cg = C.createGain(); cg.gain.setValueAtTime(0, 23.6); cg.gain.linearRampToValueAtTime(.3, 24.2); cr.connect(cl); cl.connect(cg); cg.connect(bus);
  for (let i = 0; i < 12; i++) { const t = 23.8 + r() * 2.6, o = C.createOscillator(); o.type = 'sawtooth'; const f0 = (r() < .5 ? 210 : 320) * (.9 + r() * .3); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 1.9, t + .25); o.frequency.exponentialRampToValueAtTime(f0 * 1.25, t + .75); const b = filt('bandpass', 380 + r() * 400, 4), e = C.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.16, t + .06); e.gain.setTargetAtTime(0, t + .5, .12); const pn = C.createStereoPanner(); pn.pan.value = r() * 1.6 - .8; o.connect(b); b.connect(e); e.connect(pn); pn.connect(bus); o.start(t); o.stop(t + 1.4); }
  [24.1, 25.2].forEach(t => { const o = C.createOscillator(); o.frequency.setValueAtTime(1700, t); o.frequency.exponentialRampToValueAtTime(2700, t + .22); o.frequency.exponentialRampToValueAtTime(2100, t + .55); const e = C.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.04, t + .04); e.gain.setTargetAtTime(0, t + .45, .06); o.connect(e); e.connect(bus); o.start(t); o.stop(t + .9); });
  const buf = await C.startRendering();
  let pk = 0; for (let c = 0; c < 2; c++) for (const x of buf.getChannelData(c)) pk = Math.max(pk, Math.abs(x));
  const g = .84 / pk, n = buf.length; for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) d[i] *= g * Math.min(1, (n - i) / (SR * .5)); }
  return buf;
}
