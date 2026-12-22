/**
 * Every sound of the site, made on the spot with Web Audio (no files to load). Two families:
 * short one-shots (S.metal(), S.ball()…) and steady beds that follow the experiment
 * (S.bed('boil', level, rate) is called every frame and fades by itself when it stops being called).
 * Nothing plays before the first tap, while the tab is hidden, or when the speaker button is off.
 */
type Node_ = AudioNode;
const KEY = 'fl-sound';
let on = true;
try { on = localStorage.getItem(KEY) !== '0'; } catch { /* private mode */ }
let ac: BaseAudioContext | null = null, out: GainNode, wet: GainNode, white: AudioBuffer, brown: AudioBuffer;
const subs = new Set<(v: boolean) => void>();
export const soundOn = () => on;
export const onSound = (f: (v: boolean) => void) => { subs.add(f); return () => { subs.delete(f); }; };

/** Builds the mixing desk: gentle limiter and the echo of a small room. */
export function useContext(ctx: BaseAudioContext): void {
  ac = ctx; const sr = ctx.sampleRate;
  const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -16; lim.knee.value = 14; lim.ratio.value = 5; lim.attack.value = .004; lim.release.value = .18;
  const soft = ctx.createBiquadFilter(); soft.type = 'highshelf'; soft.frequency.value = 6500; soft.gain.value = -5;
  out = ctx.createGain(); out.gain.value = on ? .8 : 0; out.connect(soft).connect(lim).connect(ctx.destination);
  const n = Math.floor(sr * .9), ir = ctx.createBuffer(2, n, sr);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { const t = i / sr; lp += ((Math.random() * 2 - 1) - lp) * (.5 - .35 * t / .9); d[i] = lp * Math.exp(-t * 7.5) * (t < .008 ? t / .008 : 1); } }
  const rv = ctx.createConvolver(); rv.buffer = ir; wet = ctx.createGain(); wet.gain.value = .32; wet.connect(rv).connect(out);
  const N = sr * 3; white = ctx.createBuffer(1, N, sr); brown = ctx.createBuffer(1, N, sr); const w = white.getChannelData(0), b = brown.getChannelData(0); let l = 0;
  for (let i = 0; i < N; i++) { w[i] = Math.random() * 2 - 1; l = (l + .02 * w[i]) / 1.02; b[i] = l * 3.4; }
  for (let i = 0; i < 2000; i++) { const q = i / 2000; b[i] = b[i] * q + b[N - 2000 + i] * (1 - q); } // no click where the loop closes
}
function wake(): boolean {
  if (!on || typeof document === 'undefined' || document.hidden) return false;
  if (!ac) return false;
  return (ac as AudioContext).state === 'running' || typeof OfflineAudioContext !== 'undefined' && ac instanceof OfflineAudioContext;
}
let armed = false;
/** Prepares sound after the visitor's first touch, as browsers require. */
export function armSound(): void {
  if (armed || typeof window === 'undefined') return; armed = true;
  const go = () => { if (!on) return; try { const A = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext; if (!A) return; if (!ac) useContext(new A({ latencyHint: 'interactive' })); void (ac as AudioContext).resume?.(); } catch { /* no sound */ } };
  for (const e of ['pointerup', 'touchend', 'keydown', 'click']) addEventListener(e, go, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { const c = ac as AudioContext | null; if (!c) return; if (document.hidden) { stopBeds(); void c.suspend?.(); } else if (on) void c.resume?.(); });
}
export function setSound(v: boolean): void {
  on = v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch { /* ignore */ }
  if (ac) { out.gain.setTargetAtTime(v ? .8 : 0, ac.currentTime, .03); if (v) void (ac as AudioContext).resume?.(); else stopBeds(); }
  subs.forEach((f) => f(v));
}

/* ---- building blocks ---- */
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const last: Record<string, number> = {};
/** Keeps one kind of sound from firing in a burst. */
const gate = (id: string, gap: number) => { const t = ac!.currentTime; if (t - (last[id] ?? -9) < gap) return false; last[id] = t; return true; };
function env(g: GainNode, t: number, peak: number, a: number, d: number) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.gain.linearRampToValueAtTime(0, t + a + d + .01); }
function send(n: Node_, room = .5) { n.connect(out); if (room > 0) { const s = ac!.createGain(); s.gain.value = room; n.connect(s).connect(wet); } }
/** A plain partial with its own fade. */
function ping(f: number, vol: number, decay: number, o: { at?: number; a?: number; type?: OscillatorType; to?: number; room?: number } = {}) { const t = ac!.currentTime + (o.at ?? 0), q = ac!.createOscillator(), g = ac!.createGain(); q.type = o.type ?? 'sine'; q.frequency.setValueAtTime(f, t); if (o.to) q.frequency.exponentialRampToValueAtTime(o.to, t + decay * .8); env(g, t, vol, o.a ?? .003, decay); q.connect(g); send(g, o.room ?? .5); q.start(t); q.stop(t + (o.a ?? .003) + decay + .05); }
/** A puff of filtered noise. */
function puff(f: number, vol: number, decay: number, o: { at?: number; a?: number; q?: number; type?: BiquadFilterType; to?: number; room?: number; dark?: boolean } = {}) { const t = ac!.currentTime + (o.at ?? 0), s = ac!.createBufferSource(), b = ac!.createBiquadFilter(), g = ac!.createGain(); s.buffer = o.dark ? brown : white; b.type = o.type ?? 'bandpass'; b.Q.value = o.q ?? 1; b.frequency.setValueAtTime(f, t); if (o.to) b.frequency.exponentialRampToValueAtTime(o.to, t + (o.a ?? .002) + decay); env(g, t, vol, o.a ?? .002, decay); s.connect(b).connect(g); send(g, o.room ?? .4); s.start(t, rnd(0, 2)); s.stop(t + (o.a ?? .002) + decay + .05); }
const partials = (f: number, set: [number, number, number][], vol: number, room = .6) => { for (const [k, v, d] of set) ping(f * k * rnd(.997, 1.003), v * vol, d, { room }); };
/** Tests listen here to see what a lab asks for. */
let log: ((id: string, v: number) => void) | null = null;
export const onCue = (f: typeof log) => { log = f; };
type V = (v?: number, k?: number) => void;
const shot = (id: string, gap: number, fn: (v: number, k: number) => void): V => (v = 1, k = 1) => { log?.(id, v); if (!wake() || v <= .02 || !gate(id, gap)) return; try { fn(Math.min(1, v), k); } catch { /* ignore */ } };

export const S = {
  /* the page */
  tap: shot('tap', .03, (v) => { ping(620, .07 * v, .05, { to: 420, room: .2 }); puff(2400, .035 * v, .018, { room: .1 }); }),
  slide: shot('slide', .034, (v, k) => { ping(420 + 420 * k, .028 * v, .035, { room: .12 }); }),
  choose: shot('choose', .05, (v) => { ping(520, .05 * v, .06, { room: .25 }); ping(780, .045 * v, .08, { at: .045, room: .25 }); }),
  turnOn: shot('sw', .06, () => { puff(1900, .09, .02, { q: 1.6 }); ping(210, .11, .05, { to: 150 }); puff(3200, .05, .015, { at: .028, q: 2 }); }),
  turnOff: shot('sw', .06, () => { puff(1500, .08, .022, { q: 1.6 }); ping(170, .1, .06, { to: 110 }); }),
  start: shot('start', .15, () => { ping(392, .06, .16, { a: .01 }); ping(587, .06, .26, { at: .07, a: .01 }); }),
  done: shot('done', .3, () => { ping(784, .055, .3, { a: .006, room: .8 }); ping(1175, .04, .45, { at: .09, a: .006, room: .8 }); }),
  write: shot('write', .1, () => { for (let i = 0; i < 4; i++) puff(rnd(2600, 3800), .03, .05, { at: i * .062 + rnd(0, .012), a: .012, q: 1.2, room: .15 }); ping(880, .03, .16, { at: .27, room: .5 }); }),
  good: shot('good', .4, () => { [523.3, 659.3, 784, 1046.5].forEach((f, i) => { ping(f, .06, .5, { at: i * .075, a: .005, room: .9 }); ping(f * 2, .014, .28, { at: i * .075, room: .9 }); }); }),
  bad: shot('bad', .4, () => { for (const [f, at] of [[247, 0], [208, .13]] as const) { ping(f, .1, .24, { at, a: .006, room: .4 }); ping(f * 3.9, .012, .06, { at, room: .3 }); } }),
  /* things touching */
  wood: shot('wood', .03, (v, k) => { ping(230 * k, .16 * v, .07, { to: 180 * k, room: .4 }); ping(610 * k, .07 * v, .035); puff(1300 * k, .09 * v, .025, { q: 1.4 }); }),
  tock: shot('tock', .12, (v, k) => { ping(760 * k, .045 * v, .045, { room: .5 }); puff(2100 * k, .02 * v, .014, { q: 3 }); }),
  metal: shot('metal', .03, (v, k) => { partials(690 * k, [[1, .08, .42], [2.76, .06, .3], [5.4, .032, .18], [8.93, .014, .09]], v, .7); puff(3400, .06 * v, .012, { q: .8 }); }),
  clack: shot('clack', .03, (v, k) => { partials(1250 * k, [[1, .09, .11], [2.4, .05, .07], [4.2, .02, .04]], v, .5); puff(2600, .14 * v, .014, { q: 1 }); ping(260 * k, .1 * v, .04); }),
  glass: shot('glass', .04, (v, k) => { partials(1750 * k, [[1, .06, .5], [2.32, .042, .36], [4.25, .018, .2]], v, .8); puff(5200, .03 * v, .01); }),
  thud: shot('thud', .05, (v, k) => { ping(118 * k, .34 * v, .16, { to: 58 * k, room: .35 }); puff(320, .2 * v, .07, { type: 'lowpass', dark: true, room: .3 }); puff(900, .07 * v, .03, { q: .9 }); }),
  ball: shot('ball', .03, (v, k) => { ping(430 * k, .2 * v, .055, { to: 250 * k, room: .5 }); ping(1180 * k, .055 * v, .03); puff(2300 * k, .1 * v, .014, { q: 1.4 }); }),
  step: shot('step', .06, (v, k) => { ping(150 * k, .14 * v, .06, { to: 90 }); puff(700 * k, .09 * v, .05, { q: .8, dark: true }); }),
  spring: shot('spring', .06, (v, k) => { for (let i = 0; i < 5; i++) ping((300 + i * 173) * k, .032 * v, .34 - i * .04, { to: (210 + i * 160) * k, at: i * .006, type: i ? 'sine' : 'triangle', room: .6 }); }),
  boing: shot('boing', .1, (v, k) => { ping(170 * k, .13 * v, .42, { to: 420 * k, type: 'triangle', room: .5 }); puff(900, .06 * v, .12, { to: 2600, a: .02 }); }),
  pluck: shot('pluck', .06, (v, k) => { for (let i = 1; i < 7; i++) ping(147 * k * i, .1 * v / i, .9 / i + .1, { room: .6 }); }),
  bell: shot('bell', .12, (v, k) => { partials(660 * k, [[.5, .05, 1.6], [1, .1, 1.5], [1.19, .05, 1.1], [1.5, .035, .9], [2, .055, .8], [2.74, .025, .5], [3.76, .014, .3]], v, .9); }),
  /* water */
  drip: shot('drip', .05, (v, k) => { ping(520 * k, .1 * v, .075, { to: 1500 * k, a: .004, room: .8 }); ping(980 * k, .035 * v, .05, { at: .045, to: 1900 * k, room: .8 }); }),
  splash: shot('splash', .15, (v) => { puff(1700, .2 * v, .32, { to: 520, a: .008, q: .7, room: .7 }); puff(420, .22 * v, .16, { type: 'lowpass', dark: true }); for (let i = 0; i < 7; i++) ping(rnd(380, 900), .04 * v, .06, { at: rnd(.05, .38), to: rnd(1000, 1900), room: .7 }); }),
  ice: shot('ice', .06, (v) => { for (let i = 0; i < 4; i++) partials(rnd(2100, 3300), [[1, .035, .16], [2.7, .016, .09]], v * rnd(.5, 1)); }),
  /* air, sparks, particles */
  whoosh: shot('whoosh', .12, (v, k) => { puff(420 * k, .24 * v, .26, { a: .09, to: 1300 * k, q: .9, room: .5 }); }),
  pop: shot('pop', .05, (v, k) => { ping(340 * k, .22 * v, .06, { to: 95 * k, room: .6 }); puff(1500, .16 * v, .03, { q: .7 }); }),
  boom: shot('boom', .2, (v) => { ping(92, .4 * v, .5, { to: 34, room: .8 }); puff(380, .42 * v, .42, { type: 'lowpass', to: 90, dark: true, room: .9 }); puff(1300, .13 * v, .12, { q: .6 }); }),
  spark: shot('spark', .05, (v) => { for (let i = 0; i < 5; i++) puff(rnd(3200, 6000), .16 * v, .009, { at: i * rnd(.008, .022), q: .9 }); }),
  geiger: shot('geiger', .012, (v) => { puff(rnd(2100, 2600), .3 * v, .007, { q: 2.2, room: .25 }); ping(1700, .05 * v, .008, { room: .1 }); }),
  beep: shot('beep', .06, (v, k) => { ping(1250 * k, .045 * v, .09, { a: .004, room: .3 }); }),
  radar: shot('radar', .3, (v) => { ping(1150, .05 * v, .7, { a: .004, room: 1 }); ping(1150, .02 * v, .5, { at: .22, room: 1 }); }),
  sand: shot('sand', .08, (v) => { puff(4300, .085 * v, .14, { a: .03, q: .6, room: .2 }); }),
  rub: shot('rub', .12, (v, k) => { puff(1250 * k, .12 * v, .1, { a: .05, q: .8, room: .2 }); }),
  zap: shot('zap', .12, (v, k) => { ping(1500 * k, .05 * v, .24, { to: 320 * k, room: .7 }); ping(2250 * k, .02 * v, .2, { to: 500 * k, room: .7 }); }),
  /** A steady bed; call it every frame while it should sound. level 0…1, rate changes its character. */
  bed(name: BedName, level: number, rate = 1): void {
    log?.(`~${name}`, level); if (!wake()) return; const B = beds.get(name); if (!B) { if (level < .015) return; try { beds.set(name, make(name)); } catch { return; } }
    const b = beds.get(name)!; b.want = Math.max(0, Math.min(1, level)); b.seen = ac!.currentTime; b.set(b.want, rate);
  },
  /** Call once a frame: lets go of beds nobody asked for and drops random bubbles, crackles and clacks. */
  frame(dt: number): void { if (!ac) return; const t = ac.currentTime; for (const [n, b] of beds) { if (t - b.seen > .12) b.set(b.want = 0, 1); if (b.want < .01) { b.idle += dt; if (b.idle > 1.6) { b.stop(); beds.delete(n); } } else { b.idle = 0; b.tick?.(dt); } } },
};

/* ---- beds ---- */
export type BedName = 'boil' | 'flame' | 'pour' | 'roll' | 'scrape' | 'motor' | 'engine' | 'steam' | 'wind' | 'hum' | 'train' | 'rocket' | 'space' | 'waves' | 'gas' | 'whir' | 'reactor' | 'tone';
interface Bed { want: number; seen: number; idle: number; set(level: number, rate: number): void; stop(): void; tick?(dt: number): void }
const beds = new Map<string, Bed>();
export function stopBeds(): void { for (const b of beds.values()) b.stop(); beds.clear(); }
function make(name: BedName): Bed {
  const c = ac!, g = c.createGain(), src: (AudioBufferSourceNode | OscillatorNode)[] = []; g.gain.value = 0; send(g, .3);
  const noise = (dark: boolean, type: BiquadFilterType, f: number, q = .7, to: Node_ = g) => { const s = c.createBufferSource(), b = c.createBiquadFilter(); s.buffer = dark ? brown : white; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b).connect(to); s.start(0, rnd(0, 2)); src.push(s); return b; };
  const osc = (type: OscillatorType, f: number, v: number, to: Node_ = g) => { const o = c.createOscillator(), a = c.createGain(); o.type = type; o.frequency.value = f; a.gain.value = v; o.connect(a).connect(to); o.start(); src.push(o); return { o, a }; };
  const lp = (f: number, q = .6) => { const b = c.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; b.Q.value = q; b.connect(g); return b; };
  const lfo = (f: number, depth: number, to: AudioParam) => { const o = c.createOscillator(), a = c.createGain(); o.frequency.value = f; a.gain.value = depth; o.connect(a).connect(to); o.start(); src.push(o); return o; };
  const go = (p: AudioParam, v: number, k = .08) => p.setTargetAtTime(v, c.currentTime, k);
  let lv = 0, rt = 1, acc = 0; const every = (dt: number, hz: number, fn: () => void) => { acc += dt * hz * rnd(.4, 1.6); let n = 0; while (acc > 1 && n++ < 3) { acc -= 1; fn(); } };
  let vol = .1, on2: (r: number) => void = () => {}, tick: ((dt: number) => void) | undefined;
  switch (name) {
    case 'boil': { noise(true, 'lowpass', 420); vol = .2; tick = (dt) => every(dt, 6 + 26 * lv, () => ping(rnd(240, 620), .05 * lv * rnd(.3, 1), .05, { to: rnd(500, 1150), a: .006, room: .35 })); break; }
    case 'flame': { const b = noise(true, 'lowpass', 520); lfo(5.3, 130, b.frequency); lfo(1.7, 90, b.frequency); vol = .17; tick = (dt) => every(dt, 2.2, () => puff(rnd(1400, 3200), .022 * lv, .012, { q: 1.5, room: .2 })); break; }
    case 'pour': { const b = noise(false, 'bandpass', 900, .8); lfo(3.1, 260, b.frequency); vol = .035; tick = (dt) => every(dt, 22, () => ping(rnd(420, 1100) * rt, .032 * lv, .045, { to: rnd(900, 1900) * rt, room: .5 })); break; }
    case 'roll': { const b = noise(true, 'bandpass', 210, .6), h = noise(true, 'highpass', 900, .5); void h; vol = .32; on2 = (r) => go(b.frequency, 130 + 190 * Math.min(3, r)); break; }
    case 'scrape': { const b = noise(false, 'bandpass', 760, 1.1); lfo(11, 160, b.frequency); vol = .062; on2 = (r) => go(b.frequency, 520 + 420 * r); break; }
    case 'motor': { const f = lp(620), a = osc('sawtooth', 90, .3, f), b = osc('triangle', 180, .3, f), n = noise(true, 'bandpass', 900, .8); void n; vol = .085; on2 = (r) => { go(a.o.frequency, 46 + 70 * r); go(b.o.frequency, 93 + 141 * r); go(f.frequency, 380 + 420 * r); }; break; }
    case 'whir': { const f = lp(1500), a = osc('triangle', 220, .3, f), n = noise(true, 'bandpass', 700, .7); void n; vol = .08; on2 = (r) => go(a.o.frequency, 110 + 160 * r); break; }
    case 'engine': { const am = c.createGain(); am.gain.value = .5; am.connect(g); const f = noise(true, 'lowpass', 300, .8, am), l = lfo(9, .5, am.gain), a = osc('triangle', 42, .35, am); vol = .27; on2 = (r) => { l.frequency.setTargetAtTime(5 + 14 * r, c.currentTime, .1); go(a.o.frequency, 34 + 26 * r); go(f.frequency, 240 + 240 * r); }; break; }
    case 'steam': { const am = c.createGain(); am.gain.value = .45; am.connect(g); const b = noise(false, 'bandpass', 1500, .5, am), l = lfo(2, .45, am.gain); void b; vol = .08; on2 = (r) => l.frequency.setTargetAtTime(1.2 + 3.4 * r, c.currentTime, .1); break; }
    case 'train': { const b = noise(true, 'lowpass', 320); void b; vol = .22; tick = (dt) => { acc += dt * (.5 + .16 * rt); if (acc > 1) { acc = 0; for (const at of [0, .1, .32, .42]) { ping(165, .07 * lv, .05, { at, to: 105 }); puff(900, .045 * lv, .02, { at, q: 1.5 }); } } }; break; }
    case 'rocket': { const b = noise(true, 'lowpass', 520), h = noise(false, 'bandpass', 1500, .4, (() => { const q = c.createGain(); q.gain.value = .06; q.connect(g); return q; })()); void h; lfo(13, 90, b.frequency); vol = .32; break; }
    case 'wind': { const b = noise(false, 'bandpass', 480, 1.4); lfo(.23, 170, b.frequency); lfo(.61, 70, b.frequency); vol = .12; on2 = (r) => go(b.frequency, 320 + 330 * r, .3); break; }
    case 'waves': { const am = c.createGain(); am.gain.value = .5; am.connect(g); noise(true, 'bandpass', 420, .5, am); lfo(.34, .38, am.gain); vol = .3; break; }
    case 'gas': { noise(false, 'bandpass', 2600, .4); vol = .02; tick = (dt) => every(dt, 9 * rt, () => ping(rnd(1500, 3200), .008 * lv, .018, { room: .4 })); break; }
    case 'hum': { osc('sine', 100, .6); osc('sine', 200, .28); osc('sine', 300, .07); vol = .05; break; }
    case 'reactor': { const f = lp(260); osc('triangle', 55, .6, f); osc('sine', 82.5, .4, f); osc('sine', 165, .22, f); noise(true, 'lowpass', 180, .6); lfo(.5, 40, f.frequency); vol = .1; break; }
    case 'space': { const f = lp(620, .3); for (const [q, v] of [[110, .3], [164.8, .22], [220.6, .16], [277.6, .1], [329.2, .08]] as const) { osc('triangle', q, v, f); osc('sine', q * 1.004, v * .8, f); } lfo(.07, 260, f.frequency); vol = .05; break; }
    case 'tone': { const a = osc('sine', 440, .8), b = osc('sine', 880, .06); vol = .11; on2 = (r) => { go(a.o.frequency, r, .012); go(b.o.frequency, r * 2, .012); }; break; }
  }
  return { want: 0, seen: 0, idle: 0, set(l, r) { lv = l; rt = r; go(g.gain, l * vol, l > .01 ? .09 : .14); if (l > .01) on2(r); }, stop() { try { g.gain.setTargetAtTime(0, c.currentTime, .03); for (const s of src) s.stop(c.currentTime + .2); } catch { /* already stopped */ } }, tick };
}
