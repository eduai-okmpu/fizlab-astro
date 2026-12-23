// @ts-nocheck
/** 11.1B Electromagnetic oscillations, alternating current; 11.1C electromagnetic waves. */
import { as } from '../kit3d/names';
import * as B1 from '../labs/11-1b-1/physics';
import * as B3 from '../labs/11-1b-3/physics';
import * as B4 from '../labs/11-1b-4/physics';
import * as B5 from '../labs/11-1b-5/physics';
import * as B6 from '../labs/11-1b-6/physics';
import * as C2 from '../labs/11-1c-2/physics';
import * as C4 from '../labs/11-1c-4/physics';
const { PI, sin, cos, min, max, abs } = Math;
const cap = as('cap', (k, x, y, z, c = '#2f6fdf') => { const g = k.group(x, y, z); k.cyl(.24, .62, k.col(c, .35), 0, 0, 0, g, 'x'); k.cyl(.245, .08, k.m.steel, -.27, 0, 0, g, 'x'); k.cyl(.025, 1.2, k.m.steel, 0, 0, 0, g, 'x'); return g; });
const coilOn = as('coil', (k, x, z, n = 14, y = .5) => { k.cyl(.2, 1.15, k.m.wood, x, y, z, null, 'x'); for (const q of [-.6, .6]) k.cyl(.42, .07, k.m.black, x + q, y, z, null, 'x'); return k.coil(x, y, z, .27, 1.02, n, 'x', k.m.copper, null, .04); });
const plate = as('base', (k, x, z, w = 1.7) => { k.box(w, .12, 1.1, k.m.wood, x, .06, z, null, .03); for (const q of [-1, 1]) { k.cyl(.07, .16, k.m.brass, x + q * (w / 2 - .14), .2, z); } });
const spark = as('spark', (k, path, n = 26) => { const c = new k.T.CatmullRomCurve3(path.map((p) => new k.T.Vector3(...p)), true), d = k.dots(n, k.glow('#ffd23a', 1.2)); return (sh, r = .04) => { for (let i = 0; i < n; i++) { const p = c.getPointAt((((i / n + sh) % 1) + 1) % 1); d.set(i, p.x, p.y, p.z, r); } d.flush(); }; });

export default {
  '11-1b-1': (k, get) => {
    k.setup({ near: { x: 0, y: .8, h: 2.6, w: 8 } });
    const dev = k.device(-3.5, 0, 1.7, 1.05, k.t('Генератор', 'Generator')), dl = k.dial(3.55, 0, 'mA', 100, 1.35); plate(k, -1.75, .2); plate(k, .1, .2); plate(k, 1.95, .2, 1.5); k.resistor(-1.75, .3, .2); coilOn(k, .1, .2, 16, .56); const C = cap(k, 1.95, .42, .2);
    k.wire([-2.9, .3, .55], [-2.45, .24, .2]); k.wire([-1.05, .24, .2], [-.6, .24, .2]); k.wire([.8, .24, .2], [1.35, .24, .2]); k.wire([2.55, .24, .2], [3.2, .2, .3]); k.wire([3.9, .2, .3], [-3.9, .3, .55], '#1f5fbf');
    const run = spark(k, [[-3.3, .1, .6], [-2.4, .3, .25], [-1.7, .5, .3], [-.8, .35, .35], [.1, .95, .3], [1, .35, .35], [1.95, .75, .25], [2.8, .2, .5], [3.5, .1, .9], [0, .1, 1.35]]); let rec = {}, sh = 0;
    return (dt, t) => {
      const s = get(), I = s.I, key = s.C + '|' + s.R, r = (rec[key] ??= new Map()); r.set(Math.round(s.f / 20) * 20, I); dev.set(`${k.n(s.f, 0)} ${k.t('Гц', 'Hz')}`); dl.set(I); C.scale.setScalar(.75 + Math.log2(s.C / .5e-6) * .18); run(sin(t * 5) * .022 * min(1, I / 50), .03 + .03 * min(1, I / 80));
      const Rt = s.R + B1.RCOIL, u = k.t('В', 'V');
      return { rows: [[k.t('Ток күші I', 'Current I'), `${k.n(I, 1)} ${k.t('мА', 'mA')}`], [k.t('Жиілік ν', 'Frequency f'), `${k.n(s.f, 0)} ${k.t('Гц', 'Hz')}`], ['U_L'.replace('_L', 'ʟ'), `${k.n(B1.uL(s.f, Rt, B1.LH, s.C), 2)} ${u}`], ['Uᴄ', `${k.n(B1.uC(s.f, Rt, B1.LH, s.C), 2)} ${u}`]],
        graph: { x: [200, 2500], y: [0, 105], xl: k.t('ν, Гц', 'f, Hz'), yl: k.t('I, мА', 'I, mA'), lines: [{ pts: [...r].sort((a, b) => a[0] - b[0]) }], dots: [[s.f, I]] } };
    };
  },
  '11-1b-2': (k, get) => {
    k.setup({ near: { x: 0, y: 1.15, h: 3, w: 7 } });
    const core = k.group(0, 0, 0), lam = k.std({ color: '#5b6167', metalness: .7, roughness: .5 }); for (let i = -4; i <= 4; i++) { k.box(2.6, .5, .075, lam, 0, .3, i * .085, core, .005); for (const x of [-1.05, 1.05]) k.box(.5, 1.5, .075, lam, x, 1.25, i * .085, core, .005); }
    const yoke = k.group(0, 2.25, 0); for (let i = -4; i <= 4; i++) k.box(2.6, .5, .075, lam, 0, 0, i * .085, yoke, .005);
    const mk = (x, m) => { const g = k.group(x, 1.25, 0); for (const q of [-.62, .62]) k.box(1.12, .07, 1.3, k.m.black, 0, q, 0, g, .03); let c = null, was = -1; return (N) => { if (N === was) return; was = N; if (c) { g.remove(c); c.geometry.dispose(); } const n = Math.max(3, Math.round(N / 28)); c = k.coil(0, 0, 0, .52, 1.12, n, 'y', m, g, Math.min(.06, 1.12 / n * .46)); }; }, p = mk(-1.05, k.m.copper), q = mk(1.05, k.std({ color: '#a8432a', metalness: .8, roughness: .35 }));
    const src = k.device(-3.4, .2, 1.6, 1, k.t('Айнымалы ток көзі', 'AC supply')), dl = k.dial(3.4, .1, 'V', 24, 1.4); k.wire([-2.8, .3, .7], [-1.35, .7, .62]); k.wire([-3.6, .3, .7], [-.8, .7, .62], '#1f5fbf'); k.wire([1.3, .7, .62], [2.95, .2, .4]); k.wire([.8, .7, .62], [3.7, .2, .4], '#1f5fbf');
    const flux = k.dots(34, k.glow('#4aa3ff')), path = new k.T.CatmullRomCurve3([[-1.05, .3], [1.05, .3], [1.05, 2.25], [-1.05, 2.25]].flatMap(([x, y], i, a) => { const [u, v] = a[(i + 1) % 4]; return [new k.T.Vector3(x, y, .4), new k.T.Vector3((x + u) / 2, (y + v) / 2, .4)]; }), true, 'catmullrom', .1);
    return (_, t) => {
      const s = get(); p(s.N1); q(s.N2); core.visible = s.ci !== 2; yoke.visible = s.ci !== 2; yoke.position.y += ((s.ci === 0 ? 2.25 : 3.1) - yoke.position.y) * .12; yoke.rotation.z += ((s.ci === 0 ? 0 : .14) - yoke.rotation.z) * .12; src.set(`${k.n(s.U1, 1)} ${k.t('В', 'V')} ~`); dl.scaleTo([3, 6, 12, 24, 60].find((m) => m >= s.U2) ?? 60, 'V~'); dl.set(s.U2);
      const st = s.ci === 0 ? 1 : .35; for (let i = 0; i < 34; i++) { const v = path.getPointAt((i / 34 + sin(t * 3) * .06 + 1) % 1); flux.set(i, v.x, v.y, .42, s.ci === 2 ? 0 : .038 * st); } flux.flush();
      const u = k.t('В', 'V'); return { rows: [[k.t('Бірінші орама U₁', 'Primary U₁'), `${k.n(s.U1, 1)} ${u}`], [k.t('Екінші орама U₂', 'Secondary U₂'), `${k.n(s.U2, 2)} ${u}`], [k.t('Орам саны N₁', 'Turns N₁'), String(s.N1)], [k.t('Орам саны N₂', 'Turns N₂'), String(s.N2)]] };
    };
  },
  '11-1b-3': (k, get) => {
    k.setup({ near: { x: -.6, y: 1, h: 2.8, w: 6.6 } });
    k.box(2, .14, 1.5, k.m.wood, -2.9, .07, .1); let c = null, was = -1; const g = k.group(-2.9, .75, .1); k.cyl(.36, 1.3, k.m.white, 0, 0, 0, g, 'x'); for (const q of [-.68, .68]) k.box(.08, 1.1, 1, k.m.black, q, -.05, 0, g);
    const V = k.group(-.2, .95, .1), half = (r, m, z, p) => { const o = k.cyl(r, .035, m, 0, 0, z, p, 'z'); o.geometry.dispose(); o.geometry = new k.T.CylinderGeometry(r, r, .035, 40, 1, false, 0, PI); return o; }; k.box(1.9, .14, 1.5, k.m.wood, -.2, .07, .1); for (const z of [-.55, .55]) k.box(1.7, 1.7, .06, k.glassMat('#e6f1ee', .12, .4), 0, 0, z, V, .02); const rot = k.group(0, 0, 0, V); k.cyl(.06, 1.5, k.m.brass, 0, 0, .05, rot, 'z'); k.cyl(.2, .2, k.m.black, 0, 0, .85, rot, 'z'); k.box(.04, .16, .04, k.m.white, .1, .06, .96, rot); for (let i = 0; i < 6; i++) { half(.75, k.m.steel, -.42 + i * .16, V); half(.7, k.m.brass, -.34 + i * .16, rot); }
    const o = k.scope(2.9, .1, 2.5, k.t('Осциллограф', 'Oscilloscope')); k.wire([-2.2, .2, .7], [-1, .2, .7]); k.wire([.6, .2, .7], [2, .2, .7], '#1f5fbf');
    return (_, t) => {
      const s = get(); if (s.li !== was) { was = s.li; if (c) { g.remove(c); c.geometry.dispose(); } const n = [10, 16, 24][s.li]; c = k.coil(0, 0, 0, .4, 1.15, n, 'x', k.m.copper, g, .024); } rot.rotation.z = (180 - s.ang) * PI / 180;
      const T = B3.thomson(s.L, s.C), nu = 1 / T; o.plot([{ f: (u) => .85 * sin(2 * PI * (u * 4e-6 / T) + t) * Math.exp(-u * .25) }]);
      return { rows: [[k.t('Сыйымдылық C', 'Capacitance C'), `${k.n(s.C * 1e12, 0)} ${k.t('пФ', 'pF')}`], [k.t('Индуктивтілік L', 'Inductance L'), `${k.n(s.L * 1e6, 0)} ${k.t('мкГн', 'µH')}`], [k.t('Период T', 'Period T'), `${k.n(T * 1e6, 2)} ${k.t('мкс', 'µs')}`], [k.t('Жиілік ν', 'Frequency f'), `${k.n(nu / 1e3, 0)} ${k.t('кГц', 'kHz')}`]] };
    };
  },
  '11-1b-4': (k, get) => {
    k.setup({ pitch: .42, near: { x: 0, y: .6, h: 3, w: 7.4, pitch: .45 } });
    const dev = k.device(-3.4, 0, 1.7, 1.05, k.t('Генератор', 'Generator')), dl = k.dial(3.5, 0, 'mA', 60, 1.4), E = {}; [['R', -1.05], ['L', .35], ['C', 1.75]].forEach(([n, z]) => { plate(k, .2, z - .3, 2); if (n === 'R') k.resistor(.2, .3, z - .3); if (n === 'L') coilOn(k, .2, z - .3, 16, .54); if (n === 'C') cap(k, .2, .42, z - .3); E[n] = k.halo('#ffd23a', 2.6, .2, .45, z - .2); k.tag(n, 1.5, .55, z - .3, .55); });
    const arm = k.group(-1.55, .2, -.15); k.cyl(.1, .14, k.m.brass, 0, 0, 0, arm); k.box(.75, .06, .14, k.m.brass, .37, .06, 0, arm); k.sph(.1, k.m.black, .78, .1, 0, arm); k.box(.5, .1, 2.2, k.m.wood, -1.55, .05, -.1); k.wire([-2.8, .3, .55], [-1.6, .2, 0]); k.wire([1.2, .24, 1.0], [3, .2, .4]); k.wire([3.8, .2, .4], [-3.7, .3, .55], '#1f5fbf');
    return () => {
      const s = get(); dev.set(`${k.n(s.f, 0)} ${k.t('Гц', 'Hz')}`); dl.scaleTo([10, 25, 50, 100, 250].find((m) => m >= s.I) ?? 250); dl.set(s.I); const a = { R: .8, L: -.1, C: -.95 }[s.el]; arm.rotation.y += (a - arm.rotation.y) * .15; for (const q in E) E[q].material.opacity += ((q === s.el ? .55 : 0) - E[q].material.opacity) * .15;
      const ph = B4.phase(s.el, s.f) * 180 / PI, Z = B4.U / (s.I / 1000);
      return { rows: [[k.t('Ток күші I', 'Current I'), `${k.n(s.I, 1)} ${k.t('мА', 'mA')}`], [k.t('Кернеу U', 'Voltage U'), `${k.n(B4.U, 1)} ${k.t('В', 'V')}`], [k.t('Жиілік ν', 'Frequency f'), `${k.n(s.f, 0)} ${k.t('Гц', 'Hz')}`], [k.t('Ток фазасы', 'Phase of I'), `${k.n(ph, 0)}°`]],
        graph: { x: [0, 1000], y: [0, 160], xl: k.t('ν, Гц', 'f, Hz'), yl: k.t('I, мА', 'I, mA'), key: s.el, lines: [{ f: (f) => B4.current(s.el, max(20, f)) * 1000 }], dots: [[s.f, s.I]] } };
    };
  },
  '11-1b-5': (k, get) => {
    k.setup({ near: { x: 0, y: .9, h: 2.6, w: 7.4 } });
    const a = k.device(-3.4, 0, 1.6, 1, k.t('Айнымалы ток', 'AC source')), b = k.device(3.4, 0, 1.6, 1, k.t('Тұрақты ток', 'DC source')), L1 = k.bulb(-1.5, .3), L2 = k.bulb(1.5, .3), ph = k.group(0, 0, .2); k.box(.35, .9, .7, k.m.black, 0, .45, 0, ph, .06); for (const q of [-1, 1]) k.cyl(.14, .06, k.glow('#2a3f66'), q * .19, .72, .1, ph, 'x'); k.wire([-2.9, .3, .5], [-1.8, .1, .4]); k.wire([-3.6, .3, .5], [-1.2, .1, .4], '#1f5fbf'); k.wire([2.9, .3, .5], [1.8, .1, .4]); k.wire([3.6, .3, .5], [1.2, .1, .4], '#1f5fbf');
    return () => {
      const s = get(), P1 = B5.meanPower(s.Um), P2 = B5.dcPower(s.Udc), u = k.t('В', 'V'), w = k.t('Вт', 'W'); L1.set(Math.sqrt(P1 / 4)); L2.set(Math.sqrt(P2 / 4)); a.set(`${k.n(s.Um, 1)} ${u} ~`); b.set(`${k.n(s.Udc, 1)} ${u} =`);
      return { rows: [[k.t('Амплитуда Uₘ', 'Amplitude Uₘ'), `${k.n(s.Um, 1)} ${u}`], [k.t('Тұрақты U', 'Direct U'), `${k.n(s.Udc, 2)} ${u}`], [k.t('1-шам қуаты', 'Power of lamp 1'), `${k.n(P1, 2)} ${w}`], [k.t('2-шам қуаты', 'Power of lamp 2'), `${k.n(P2, 2)} ${w}`]],
        graph: { x: [0, 40], y: [-12, 12], xl: k.t('t, мс', 't, ms'), yl: k.t('u, В', 'u, V'), key: [s.Um, s.Udc], lines: [{ f: (t) => B5.voltage(s.Um, t / 1000) }, { f: () => s.Udc, c: '#8fd0ff' }] } };
    };
  },
  '11-1b-6': (k, get) => {
    k.setup({ pitch: .22, near: { x: 0, y: 1.2, h: 3, w: 8.8, pitch: .24, yaw: -.2 } });
    k.box(9.2, .08, 2.6, k.col('#7d9a5c', .95), 0, .04, .1, null, .04); const st = k.m.steel;
    const P = k.group(-3.9, .08, 0); k.box(1.2, .8, 1.1, k.m.white, 0, .4, 0, P); for (const z of [-.3, .3]) k.lathe([[.3, 0], [.2, .55], [.22, .95], [.2, .95], [.18, .55], [.28, 0]], k.col('#d8d3c6', .8), -.35, .8, z, P, 32); k.box(.9, .12, 1.12, k.m.red, .1, .3, .01, P); const smoke = k.dots(10, k.phy({ color: '#fff', transparent: true, opacity: .4 }));
    const tr = (x) => { const g = k.group(x, .08, .1); k.box(.6, .6, .5, k.col('#7f8c93', .5, .3), 0, .3, 0, g); for (const q of [-.15, .15]) { k.cyl(.05, .3, k.m.white, q, .72, 0, g); k.sph(.05, k.m.brass, q, .9, 0, g); } }; tr(-2.7); tr(2.6);
    for (const x of [-1.6, 0, 1.6]) { const g = k.group(x, .08, 0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.tube([[a * .26, 0, b * .26], [a * .1, 1.1, b * .1], [0, 2.1, 0]], .025, st, g, 12); for (const y of [1.35, 1.75]) k.box(.06, .06, 1.5 - y * .3, st, 0, y, 0, g, .01); for (const y of [.4, .8]) for (const q of [0, 1]) { const b = k.box(.5 - y * .25, .025, .025, st, 0, y, 0, g, 0); b.rotation.y = q * PI / 2; } }
    const wires = [-.42, .42].map((z) => k.tube([[-2.7, .95, .1], [-1.6, 1.42, z], [-.8, 1.22, z], [0, 1.42, z], [.8, 1.22, z], [1.6, 1.42, z], [2.6, .95, .1]], .02, k.std({ color: '#c8713f', emissive: '#ff3a0a', emissiveIntensity: 0, metalness: .6, roughness: .4 }), null, 90)), win = k.glow('#ffd27a'); const h = []; [[3.5, -.5, .9], [4.1, .2, 1.2], [3.5, .7, .7], [4.2, -.8, .6]].forEach(([x, z, H]) => { k.box(.55, H, .5, k.col('#e6dccb', .8), x, .08 + H / 2, z); for (let i = 0; i < H * 4 - 1; i++) for (const q of [-.13, .13]) h.push(k.box(.12, .12, .01, win, x + q, .28 + i * .24, z + .26, null, 0)); });
    const el = k.dots(20, k.glow('#fff08a'));
    return (_, t) => {
      const s = get(), q = B6.line(s.U, s.l, s.Sx), hot = min(1, q.share * 1.6); wires.forEach((w) => { w.material.emissiveIntensity = hot * 2.2; }); win.color.set('#ffd27a').multiplyScalar(.12 + 1.1 * (1 - q.share) ** 2); for (let i = 0; i < 10; i++) { const p = (t * .18 + i / 10) % 1; smoke.set(i, -4.25 + p * .5, 1.85 + p * 1.1, (i % 2 ? .3 : -.3), .08 + p * .2); } smoke.flush(); for (let i = 0; i < 20; i++) { const u = i / 20 * 5.2 - 2.6 + sin(t * 4) * .1; el.set(i, u, 1.42 - .2 * abs(sin((u + 1.6) * PI / 1.6)), .42, .028 + .03 * hot); } el.flush();
      return { rows: [[k.t('Желі кернеуі U', 'Line voltage U'), `${s.U} ${k.t('кВ', 'kV')}`], [k.t('Ток күші I', 'Current I'), `${k.n(q.I, 1)} ${k.t('А', 'A')}`], [k.t('Сым кедергісі R', 'Line resistance R'), `${k.n(q.R, 1)} ${k.t('Ом', 'Ω')}`], [k.t('Шығын', 'Loss'), `${k.n(q.share * 100, 1)} %`]] };
    };
  },
  '11-1c-1': (k, get) => {
    k.setup({ pitch: .36, near: { x: 0, y: .8, h: 3.2, w: 7, pitch: .4, yaw: -.2 } });
    const tx = k.group(-1.6, 0, .5); k.cyl(.28, .1, k.m.dark, 0, .05, 0, tx); k.cyl(.04, .8, k.m.steel, 0, .45, 0, tx); const rod = k.cyl(.05, .55, k.m.copper, 0, .92, -.36, tx, 'z'); k.cyl(.05, .55, k.m.copper, 0, .92, .36, tx, 'z'); k.sph(.09, k.glow('#ffd23a'), 0, .92, 0, tx); const hl = k.halo('#ffd98a', .9, 0, .92, 0, tx); k.device(-3.3, .2, 1.3, .8, k.t('Таратқыш', 'Transmitter')).set('10 ГГц'.replace('ГГц', k.t('ГГц', 'GHz')));
    const rx = k.group(); k.cyl(.28, .1, k.m.dark, 0, .05, 0, rx); k.cyl(.04, .8, k.m.steel, 0, .45, 0, rx); for (const q of [-.28, .28]) k.cyl(.045, .4, k.m.steel, 0, .92, q, rx, 'z'); const led = k.glow('#ff5a3a'); k.sph(.08, led, 0, .92, 0, rx); const dl = k.dial(3.6, -.6, 'µA', 100, 1.2);
    const sc = k.group(-1.4, .75, 1), mats = { glass: k.glassMat('#cfe6f2', .25, .6), wood: k.m.wood, metal: k.m.steel }; const plt = k.box(.08, 1.3, 1.3, k.m.wood, 0, 0, 0, sc, .02); k.box(.2, .1, 1, k.m.dark, 0, -.7, 0, sc);
    const W = Array.from({ length: 7 }, () => { const m = k.torus(1, .016, new k.T.MeshBasicMaterial({ color: '#2f6fdf', transparent: true }), -1.6, .92, .5); m.rotation.x = PI / 2; return m; });
    k.pull(rx, () => { const q = get(), a = q.th * PI / 180; return [220 + q.r * 140 * sin(a), 230 - q.r * 140 * cos(a)]; }, (m) => [m[0] / 1.8 * 140, m[2] / 1.8 * 140], { level: .9, off: [0, .92, 0] });
    return (_, t) => {
      const s = get(), a = s.th * PI / 180, d = s.r * 1.8 + .15; rx.position.set(-1.6 + d * sin(a), 0, .5 - d * cos(a)); rx.rotation.y = -(a - PI / 2) ; W.forEach((m, i) => { const p = (t * .5 + i / 7) % 1; m.scale.set(.15 + p * 3.4, .15 + p * 3.4, 1); m.material.opacity = .6 * (1 - p); }); hl.scale.setScalar(.7 + .25 * sin(t * 20));
      sc.visible = s.sc !== 'none'; plt.material = mats[s.sc] ?? k.m.steel; sc.position.set(-1.6 + d * .5 * sin(a), .75, .5 - d * .5 * cos(a)); sc.rotation.y = PI / 2 - a; led.color.set('#ff5a3a').multiplyScalar(.2 + min(1.5, s.I / 50)); dl.scaleTo([20, 50, 100].find((m) => m >= s.I) ?? 100); dl.set(s.I);
      return { rows: [[k.t('Детектор тогы I', 'Detector current I'), `${k.n(s.I, 1)} ${k.t('мкА', 'µA')}`], [k.t('Қашықтық r', 'Distance r'), `${k.n(s.r, 2)} ${k.t('м', 'm')}`], [k.t('Бұрыш θ', 'Angle θ'), `${k.n(s.th, 0)}°`]], graph: { x: [0, 180], y: [0, 1.05], xl: 'θ, °', yl: 'I / I₀', lines: [{ f: (q) => sin(q * PI / 180) ** 2 }], dots: [[s.th, sin(a) ** 2]] } };
    };
  },
  '11-1c-2': (k, get) => {
    k.setup({ near: { x: 0, y: 1, h: 2.8, w: 8 } });
    const a = k.scope(-2.1, .2, 2.2, k.t('Таратқыш', 'Transmitter')), b = k.scope(2.1, .2, 2.2, k.t('Қабылдағыш', 'Receiver')); for (const x of [-3.75, 3.75]) { k.cyl(.3, .1, k.m.dark, x, .05, 0); k.cyl(.035, 2.3, k.m.steel, x, 1.2, 0); for (const y of [1.5, 1.85, 2.15]) k.box(.9 - (y - 1.5) * .7, .03, .03, k.m.steel, x, y, 0, null, 0); k.sph(.07, k.m.red, x, 2.38, 0); }
    const W = Array.from({ length: 6 }, (_, i) => { const m = k.torus(1, .014, new k.T.MeshBasicMaterial({ color: '#2f6fdf', transparent: true }), -3.75, 2.35, 0); return m; });
    return (_, t) => {
      const s = get(), M = 5, am = (u) => C2.am(s.Uc, s.Um, s.fm * 1000, u * C2.SPAN), tau = C2.tau(C2.CAPS[s.ci]); a.plot([{ f: (u) => am(u) / M, n: 1100 }]); const ok = C2.follows(s.Uc, s.Um, s.fm * 1000, C2.CAPS[s.ci]); b.plot([{ c: '#ffd45e', f: (u) => { const e = max(0, C2.envelope(s.Uc, s.Um, s.fm * 1000, u * C2.SPAN)); return (s.ci === 0 ? abs(am(u)) * .8 + e * .2 : s.ci === 2 ? s.Uc + s.Um * .25 * sin(2 * PI * s.fm * 1000 * u * C2.SPAN - 1.3) : e) / M - .4; }, n: 700 }]);
      W.forEach((m, i) => { const p = (t * .4 + i / 6) % 1; m.scale.setScalar(.1 + p * 7); m.material.opacity = .45 * (1 - p) * (1 + s.Um / s.Uc * sin(t * 3 - p * 9)) / 1.6; });
      const u = k.t('В', 'V'), [hi, lo] = C2.extremes(s.Uc, s.Um); return { rows: [['Uₘₐₓ', `${k.n(hi, 1)} ${u}`], ['Uₘᵢₙ', `${k.n(lo, 1)} ${u}`], [k.t('Дыбыс жиілігі', 'Sound frequency'), `${k.n(s.fm, 1)} ${k.t('кГц', 'kHz')}`], [k.t('Детектор', 'Detector'), ok ? k.t('дұрыс', 'follows') : k.t('бұрмалайды', 'distorts')]] };
    };
  },
  '11-1c-3': (k, get) => {
    k.setup({ near: { x: 0, y: 1.2, h: 2.9, w: 7.4, yaw: -.4 } });
    const horn = (x, dir) => { const g = k.group(x, 1.2, 0), r = k.group(0, 0, 0, g), pts = [[.16, .12], [.62, .5]], geo = new k.T.CylinderGeometry(.72, .2, .95, 4, 1, true); const o = new k.T.Mesh(geo, k.std({ color: '#c99a4a', metalness: 1, roughness: .3, side: k.T.DoubleSide })); o.rotation.set(0, PI / 4, 0); const w = k.group(0, 0, 0, r); w.add(o); w.rotation.z = -dir * PI / 2; w.scale.z = .62; w.position.x = dir * .5; o.castShadow = true; k.box(.6, .3, .42, k.m.dark, -dir * .25, 0, 0, r); k.holder(x, .95, 0); return r; };
    horn(-3, 1); const rx = horn(3, -1), G = k.group(0, 1.2, 0), fr = k.torus(.95, .06, k.m.dark, 0, 0, 0, G); fr.rotation.y = PI / 2; const bars = k.group(0, 0, 0, G); for (let i = -6; i <= 6; i++) { const h = 2 * Math.sqrt(.9 - (i * .13) ** 2); k.cyl(.018, h, k.m.copper, 0, 0, i * .13, bars); } k.box(.3, .1, .9, k.m.dark, 0, -1.15, 0, G); const dl = k.dial(3.2, 1.6, 'µA', 100, 1.05);
    const w1 = k.tube([[-2, 1, 0], [0, 1, 0], [2, 1, 0]], .025, k.glow('#2f6fdf', 1.3), null, 120), w2 = k.tube([[-2, 1, 0], [0, 1, 0], [2, 1, 0]], .025, k.glow('#e0230f', 1.2), null, 120);
    return (_, t) => {
      const s = get(), be = s.beta * PI / 180; rx.rotation.x += (s.phi * PI / 180 - rx.rotation.x) * .15; G.visible = s.grid; bars.rotation.x = be; const wave = (x0, x1, A, dir) => { const p = []; for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60, v = A * .5 * sin(x * 5 - t * 6); p.push([x, 1.2 + v * cos(dir), v * sin(dir)]); } return p; }; const pass = s.grid ? abs(sin(be)) : 1; w1.set(wave(-2, s.grid ? 0 : 2, 1, 0)); w2.visible = s.grid && pass > .02; if (w2.visible) w2.set(wave(0, 2, pass, be + PI / 2)); dl.scaleTo([10, 30, 100].find((m) => m >= s.I) ?? 100); dl.set(s.I);
      return { rows: [[k.t('Детектор тогы I', 'Detector current I'), `${k.n(s.I, 1)} ${k.t('мкА', 'µA')}`], [k.t('Рупор бұрышы φ', 'Horn angle φ'), `${k.n(s.phi, 0)}°`], [k.t('Тор бұрышы β', 'Grid angle β'), s.grid ? `${k.n(s.beta, 0)}°` : k.t('тор жоқ', 'no grid')]], graph: s.grid ? undefined : { x: [0, 180], y: [0, 95], xl: 'φ, °', yl: k.t('I, мкА', 'I, µA'), lines: [{ f: (q) => 90 * cos(q * PI / 180) ** 2 }], dots: [[s.phi, s.I]] } };
    };
  },
  '11-1c-4': (k, get) => {
    k.setup({ pitch: .3, near: { x: 0, y: 1.2, h: 3.4, w: 8, pitch: .28, yaw: -.25 } });
    k.box(9.2, .08, 3, k.col('#7d9a5c', .95), 0, .04, 0); for (const [x, z, r] of [[-1.5, -1, .5], [.8, -1.1, .7], [2.4, -1, .45]]) { const m = k.cyl(r, r * .8, k.col('#8b9a6a', .95), x, .08 + r * .4, z, null, 'y', .02); }
    k.cyl(.5, .3, k.m.white, -3, .23, .2); k.cyl(.12, .9, k.m.steel, -3, .8, .2); const D = k.group(-3, 1.3, .2), dish = k.lathe([[0, 0], [.25, .05], [.5, .2], [.7, .42]], k.std({ color: '#f2efe8', side: k.T.DoubleSide, roughness: .4 }), 0, 0, 0, D); dish.rotation.z = -PI / 2; k.tube([[0, 0, 0], [.3, 0, 0], [.6, 0, 0]], .03, k.m.red, D, 6); k.sph(.07, k.m.red, .6, 0, 0, D);
    const planes = [0, 1, 2].map(() => { const g = k.group(), w = k.phy({ color: '#fbfaf6', roughness: .3, clearcoat: 1 }); k.cyl(.1, 1, w, 0, 0, 0, g, 'x', .06); k.sph(.1, w, -.5, 0, 0, g); k.box(.28, .025, 1.3, w, -.05, 0, 0, g, .01); k.box(.16, .02, .5, w, .42, .02, 0, g, .01); k.box(.18, .26, .02, k.m.red, .42, .14, 0, g, .01); return g; }); const o = k.scope(3.2, 1.3, 1.9, k.t('Радар экраны', 'Radar screen')), pulse = k.halo('#ffe14a', .5, 0, 0, 0), tg = k.tag('', 0, 0, 0, .26), ray = k.beam('#ffe14a', .01);
    return (_, t) => {
      const s = get(), pos = s.targets.map((q, i) => [-3 + 2.2 + q.s / 140000 * 4.3, 2.25 - i * .5 + .06 * sin(t + i), -.9 + i * .75]); planes.forEach((g, i) => { g.position.set(...pos[i]); g.scale.setScalar(i === s.k ? 1.05 : .75); }); const p = pos[s.k], dx = p[0] + 3, dy = p[1] - 1.3, dz = p[2] - .2; D.lookAt(p[0], p[1], p[2]); D.rotateY(-PI / 2); const ph = t * .7 % 1, f = ph < .5 ? ph * 2 : 2 - ph * 2; pulse.position.set(-3 + dx * f, 1.3 + dy * f, .2 + dz * f); pulse.material.color.set(ph < .5 ? '#ffe14a' : '#ff8a5a'); ray.put([-3, 1.3, .2], p, null, .15); tg.position.set(p[0], p[1] + .4, p[2]); tg.text(`№${s.k + 1}`);
      const dl = C4.delay(s.targets[s.k].s) * 1e6, span = 1000; o.plot([{ f: (u) => -.7 + 1.5 * Math.exp(-(((u - .03) / .012) ** 2)) + .9 * Math.exp(-(((u - .03 - dl / span * .95) / .014) ** 2)) + .02 * sin(u * 900 + t * 40) }]);
      return { rows: [[k.t('Нысана', 'Target'), `№${s.k + 1}`], [k.t('Кідіріс уақыты Δt', 'Echo delay Δt'), `${k.n(dl, 0)} ${k.t('мкс', 'µs')}`], [k.t('Импульс жылдамдығы', 'Pulse speed'), k.t('3·10⁸ м/с', '3·10⁸ m/s')]] };
    };
  },
};
