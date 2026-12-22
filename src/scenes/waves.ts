// @ts-nocheck
/** 11.1A Mechanical oscillations and waves. */
import * as A1 from '../labs/11-1a-1/physics';
import * as A2 from '../labs/11-1a-2/physics';
import * as A3 from '../labs/11-1a-3/physics';
import * as A4 from '../labs/11-1a-4/physics';
import * as A5 from '../labs/11-1a-5/physics';
import * as A6 from '../labs/11-1a-6/physics';
const { PI, sin, cos, abs, min, max } = Math;

const hanging = (k, fluid) => {
  k.setup({ x: .1, y: 2.85, h: 6.5, w: 9, board: { x: 1.7, y: 3.6, w: 5.4, h: 2.9 }, near: { x: -1.7, y: 2.3, h: 4.7, w: 4.4, yaw: -.3, pitch: .1 } });
  k.stand(-3.3, -.3, 5.7, 1.5); k.sph(.1, k.m.brass, -1.8, 5.4, -.3);
  const sp = k.spring(-1.8, -.3, .17, 15), g = k.group(-1.8, 0, -.3), rod = k.cyl(.025, 1, k.m.steel, 0, 0, 0, g), hook = k.torus(.07, .018, k.m.steel, 0, 0, 0, g), disc = [];
  for (let i = 0; i < 4; i++) { const d = k.group(0, 0, 0, g); k.cyl(.44, .2, k.m.brass, 0, 0, 0, d); k.cyl(.45, .03, k.m.steel, 0, 0, 0, d); disc.push(d); }
  return { g, sp, place(y, m, len = .15) { const n = Math.round(m * 10); disc.forEach((d, i) => { d.visible = i < n; d.position.y = y - .1 - i * .22; }); rod.position.y = y + len / 2; rod.scale.y = len; hook.position.y = y + len + .05; sp.span(5.32, y + len + .09); } };
};

export default {
  '11-1a-1': (k, get) => {
    const H = hanging(k), Y0 = 2.35; let gx = 0;
    k.box(.7, .3, .6, k.m.black, -1.8, .15, -.3); for (const q of [-.16, .16]) k.cyl(.1, .06, k.m.steel, -1.8 + q, .32, -.3);
    const b = k.beam('#5aa0ff', .012); for (let i = -5; i <= 5; i++) k.box(i % 5 ? .16 : .3, .012, .02, k.m.white, -2.65, Y0 + i * .16, -.3, null, 0);
    k.box(.03, 1.8, .03, k.m.white, -2.75, Y0, -.3, null, 0); const zero = k.box(1.1, .012, .012, k.m.red, -2.2, Y0, -.3, null, 0);
    k.drag(H.g, () => { gx = get().x; }, (_, dy) => get().hold(gx + dy / .16), () => get().drop(), () => [0, Y0 + get().x * .16 - .2, .45]);
    return () => {
      const s = get(); H.place(Y0 + s.x * .16, s.m); b.put([-1.8, .34, -.3], [-1.8, Y0 + s.x * .16 - Math.round(s.m * 10) * .22, -.3], null, .5);
      const T = A1.period(s.m, s.k), on = s.run && s.x0;
      return { rows: [[k.t('Период T', 'Period T'), on ? `${k.n(T, 2)} ${k.t('с', 's')}` : '—'], [k.t('Амплитуда A', 'Amplitude A'), on ? `${k.n(abs(s.x0), 1)} ${k.t('см', 'cm')}` : '—'], [k.t('Ығысу x', 'Displacement x'), `${k.n(s.x, 1)} ${k.t('см', 'cm')}`], [k.t('Уақыт t', 'Time t'), `${k.n(s.ts, 1)} ${k.t('с', 's')}`]],
        graph: { x: [0, 4], y: [-5.5, 5.5], xl: k.t('t, с', 't, s'), yl: k.t('x, см', 'x, cm'), key: [s.k, s.m, s.x0], lines: on ? [{ f: (t) => A1.position(s.x0, s.m, s.k, t) }] : [], dots: on ? [[s.ts % 4, A1.position(s.x0, s.m, s.k, s.ts % 4)]] : [] } };
    };
  },
  '11-1a-2': (k, get) => {
    k.setup({ x: .1, y: 2.85, h: 6.5, w: 9, board: { x: 2.15, y: 3.6, w: 4.7, h: 2.9 }, near: { x: -2.3, y: 2.7, h: 5.4, w: 4.6, yaw: -.25 } });
    const X = -2.7, U = .036, y0 = 4.75, yb = y0 - 110 * U; let L0 = 8, rec = new Map(), rk = '';
    k.stand(X - .95, -.4, 5.6, .95); k.box(1, .16, 1, k.m.dark, X, .08, 0);
    k.lathe([[.3, 0], [.3, y0 - yb], [.27, y0 - yb], [.27, 0]], k.glassMat('#e6f1ee', .06, .6), X, yb, 0); k.cyl(.33, .2, k.m.rubber, X, yb, 0);
    const wM = new k.T.MeshPhysicalMaterial({ color: '#5cb6e6', roughness: .1, transparent: true, opacity: .75 }), wt = k.cyl(.265, 1, wM, X, 1, 0);
    const sc = k.pic(.3, 110 * U, 128, X - .48, (y0 + yb) / 2, .05); sc.draw((g, w, h) => { g.fillStyle = '#f7e8b8'; g.fillRect(0, 0, w, h); g.fillStyle = '#1c1a17'; g.strokeStyle = '#1c1a17'; g.font = '600 30px sans-serif'; g.textAlign = 'right'; for (let i = 0; i <= 110; i += 2) { const y = i / 110 * h; g.lineWidth = i % 10 ? 2 : 4; g.beginPath(); g.moveTo(w, y); g.lineTo(w - (i % 10 ? 18 : 34), y); g.stroke(); if (i % 10 === 0 && i) g.fillText(String(i), w - 42, y + 10); } });
    k.cyl(.12, .3, k.m.black, X, y0 + .75, 0, null, 'y', .12); const cone = k.cyl(.16, .3, k.m.dark, X, y0 + .5, 0, null, 'y', .16); cone.scale.set(1, 1, 1); const horn = k.cyl(.42, .26, k.m.black, X, y0 + .32, 0, null, 'y', .16, true); horn.material = k.std({ color: '#2b2d30', side: k.T.DoubleSide });
    const R = k.group(-1.35, 0, 0); k.lathe([[0, 0], [.33, 0], [.33, 1.1], [.3, 1.1], [.3, .05], [0, .05]], k.glassMat(), 0, 0, 0, R); k.cyl(.29, .5, wM, 0, .3, 0, R); k.torus(.36, .03, k.m.steel, 0, .8, 0, R).rotation.x = PI / 2; k.cyl(.06, 5, k.m.steel, -.85 + .0, 2.5, -.5); const hold = k.cyl(.035, .6, k.m.steel, -.32, .8, -.25, null, 'x');
    const hose = k.tube([[X, yb, 0], [X, .5, .3], [-1.9, .3, .4], [-1.35, 1, 0]], .06, k.m.rubber, null, 40), wave = k.tube([[X, 1, .1], [X, 2, .1], [X, 3, .1]], .022, k.glow('#ffb02e', 1.2), null, 90);
    k.device(1.2, .2, 1.8, 1.1, k.t('Дыбыс генераторы', 'Tone generator')); const dev = k.device(1.2, .2, 1.8, 1.1, k.t('Дыбыс генераторы', 'Tone generator'));
    k.drag(R, () => { L0 = get().L; }, (_, dy) => get().setL(L0 - dy / U), undefined, [0, .55, .3]);
    return (dt, t) => {
      const s = get(), yw = y0 - s.L * U, h = yw - yb; wt.scale.y = h; wt.position.y = yb + h / 2; R.position.y = max(.0, yw - .55); hold.position.y = R.position.y + .8; hold.position.x = -1.1; dev.set(`${s.f} ${k.t('Гц', 'Hz')}`);
      hose.set([[X, yb - .1, 0], [X + .3, .3, .3], [-1.75, .25 + R.position.y * .4, .45], [-1.35, R.position.y, 0]]);
      const lam = s.v / s.f * 100, pts = []; for (let i = 0; i <= 44; i++) { const d = s.L * i / 44; pts.push([X + .25 * min(1, s.g * 1.3 + .04) * sin(2 * PI * d / lam) * cos(t * 9), yw + d * U, .02]); } wave.set(pts);
      const dB = A2.level(s.g), key = s.f + '|' + s.v; if (key !== rk) { rk = key; rec = new Map(); } rec.set(Math.round(s.L), dB);
      return { rows: [[k.t('Ауа бағаны L', 'Air column L'), `${k.n(s.L, 1)} ${k.t('см', 'cm')}`], [k.t('Дыбыс деңгейі', 'Sound level'), `${k.n(dB, 0)} ${k.t('дБ', 'dB')}`], [k.t('Жиілік ν', 'Frequency f'), `${s.f} ${k.t('Гц', 'Hz')}`]],
        graph: { x: [0, 110], y: [38, 68], xl: k.t('L, см', 'L, cm'), yl: k.t('дБ', 'dB'), lines: [{ pts: [...rec].sort((a, b) => a[0] - b[0]) }], dots: [[s.L, dB]] } };
    };
  },
  '11-1a-3': (k, get) => {
    const H = hanging(k), Y0 = 1.35, c = '#5cb6e6';
    k.lathe([[0, 0], [.85, 0], [.88, .05], [.88, 2.25], [.92, 2.3], [.83, 2.27], [.83, .07], [0, .05]], k.glassMat(), -1.8, 0, -.3);
    const lm = k.phy({ color: c, roughness: .05, transparent: true, opacity: .55, depthWrite: false }), liq = k.cyl(.82, 1.95, lm, -1.8, 1.05, -.3);
    return () => {
      const s = get(), x = -A3.displacement(A3.A0, A3.K, s.m, s.b, s.ts), med = s.med; H.place(Y0 + x * .13, s.m, 1.6); liq.visible = med.id !== 'air'; lm.color.set({ water: '#5cb6e6', oil: '#e0a92e' }[med.id] ?? '#c98a2e'); lm.opacity = med.id === 'water' ? .5 : .68;
      const f = (t) => A3.displacement(A3.A0, A3.K, s.m, s.b, t), Td = A3.periodD(A3.K, s.m, s.b), n = Number.isFinite(Td) ? Math.floor(s.ts / Td + 1e-6) : 0;
      return { rows: [[k.t('Уақыт t', 'Time t'), `${k.n(s.ts, 2)} ${k.t('с', 's')}`], [k.t('Ығысу x', 'Displacement x'), `${k.n(-x, 1)} ${k.t('см', 'cm')}`], [k.t('Тербеліс саны', 'Oscillations'), String(n)], [k.t('Соңғы амплитуда', 'Last amplitude'), `${k.n(A3.nthMax(A3.A0, A3.K, s.m, s.b, n), 2)} ${k.t('см', 'cm')}`]],
        graph: { x: [0, 5], y: [-5.5, 5.5], xl: k.t('t, с', 't, s'), yl: k.t('x, см', 'x, cm'), key: [s.m, s.b], lines: [{ f }], dots: [[min(5, s.ts), f(min(5, s.ts))]] } };
    };
  },
  '11-1a-4': (k, get) => {
    k.setup({ near: { x: 0, y: 1.2, h: 2.9, w: 8, yaw: -.25, pitch: .2 } });
    const y = 1.55, cloud = [0, 1, 2].map((i) => k.tube([[-3, y, 0], [0, y, 0], [3, y, 0]], i ? .018 : .03, i ? k.phy({ color: '#e8b23a', transparent: true, opacity: .4 }) : k.col('#f0b42c', .35), null, 160));
    k.box(1, .9, .9, k.m.black, -3.75, .45, 0, null, .08); const pin = k.box(.1, .75, .16, k.m.steel, -3.35, 1.2, 0); k.box(.7, .06, .7, k.m.brass, -3.75, .93, 0);
    const P = k.group(3, 0, 0); k.box(.5, .12, 1, k.m.dark, 0, .06, 0, P); k.box(.14, 1.5, .3, k.m.steel, 0, .75, -.28, P); const wh = k.cyl(.26, .1, k.m.brass, 0, y - .26, 0, P, 'z'); k.cyl(.05, .4, k.m.steel, 0, y - .26, -.12, P, 'z');
    const cord = k.cyl(.02, .5, k.col('#f0b42c'), .26, 1.05, 0, P), ws = [0, 1, 2, 3].map((i) => k.cyl(.24, .13, k.m.brass, .26, .72 - i * .15, 0, P));
    const dev = k.device(-1.7, 1.7, 1.7, .9, k.t('Генератор', 'Generator'));
    return (_, t) => {
      const s = get(), x0 = -3.35, len = s.L / 1.5 * 6.1; P.position.x = x0 + len; let mxA = 0; const pr = []; for (let i = 0; i <= 90; i++) { const a = A4.profile(s.L * i / 90, s.f, s.L, s.v); pr.push(a); mxA = max(mxA, abs(a)); }
      [cos(t * 13), 1, -1].forEach((c, j) => cloud[j].set(pr.map((a, i) => [x0 + len * i / 90, y + min(.62, max(-.62, a * .035)) * c, 0]))); pin.position.y = 1.2 + .02 * cos(t * 13); wh.rotation.y = 0;
      ws.forEach((w, i) => { w.visible = i < [1, 2, 4][s.mi]; }); dev.set(`${k.n(s.f, 1)} ${k.t('Гц', 'Hz')}`); const n = A4.nearest(s.f, s.L, s.v);
      return { rows: [[k.t('Жиілік ν', 'Frequency f'), `${k.n(s.f, 1)} ${k.t('Гц', 'Hz')}`], [k.t('Шоқ саны n', 'Loops n'), mxA > 5 ? String(n) : '—'], [k.t('Шоқтағы амплитуда', 'Antinode amplitude'), `${k.n(mxA, 1)} ${k.t('мм', 'mm')}`], [k.t('Керілу күші F', 'Tension F'), `${k.n(s.F, 2)} ${k.t('Н', 'N')}`]] };
    };
  },
  '11-1a-5': (k, get) => {
    k.setup({ near: { x: 0, y: .95, h: 2.4, w: 6.4 } });
    const sp = [-3.1, 3.1].map((x, i) => { const g = k.group(x, 0, .1); g.rotation.y = x < 0 ? .35 : -.35; k.box(1.15, 1.7, .9, k.m.wood, 0, .85, 0, g, .05); const c = k.cyl(.42, .16, k.std({ color: '#2b2d30', side: k.T.DoubleSide, roughness: .7 }), 0, .7, .45, g, 'z', .14, true); k.torus(.44, .04, k.m.steel, 0, .7, .47, g); const d = k.sph(.13, k.m.dark, 0, .7, .42, g); k.cyl(.17, .05, k.m.dark, 0, 1.32, .46, g, 'z'); return { c, d }; }), o = k.scope(0, .1, 2.9, k.t('Осциллограф', 'Oscilloscope'));
    const rings = [0, 1].flatMap((s) => [0, 1, 2].map((i) => { const m = k.torus(1, .012, new k.T.MeshBasicMaterial({ color: '#ffd27a', transparent: true, opacity: .4 }), s ? 2.95 : -2.95, .7, .6); m.rotation.y = s ? -.35 : .35; return { m, s, i }; }));
    return (_, t) => {
      const s = get(), beat = s.mode !== 'phase', span = beat ? 2.5 : .15, ph = beat ? 0 : A5.rad(s.dp), a = (u) => A5.osc(s.A1, s.f1, 0, u), b = (u) => A5.osc(s.A2, s.F2, ph, u), M = s.A1 + s.A2 + .3;
      o.plot(beat ? [{ f: (u) => (a(u * span) + b(u * span)) / M, n: 900 }] : [{ c: '#ff9d7a', f: (u) => a(u * span) / M }, { c: '#7ac4ff', f: (u) => b(u * span) / M }, { f: (u) => (a(u * span) + b(u * span)) / M }]);
      const w = t * 1.2; sp[0].d.position.z = .42 + .03 * sin(w * 14); sp[1].d.position.z = .42 + .03 * sin(w * 14 * s.F2 / s.f1 + ph); rings.forEach(({ m, s: q, i }) => { const p = (t * .8 + i / 3) % 1; m.scale.setScalar(.3 + p * .9); m.position.z = .6 + p * .9; m.material.opacity = .5 * (1 - p) * (q ? s.A2 : s.A1) / 3; });
      const R = A5.resultant(s.A1, s.A2, ph), Tb = A5.beatPeriod(s.f1, s.F2);
      return { rows: beat ? [['ν₁', `${k.n(s.f1, 1)} ${k.t('Гц', 'Hz')}`], ['ν₂', `${k.n(s.F2, 1)} ${k.t('Гц', 'Hz')}`], [k.t('Соғу периоды', 'Beat period'), Number.isFinite(Tb) ? `${k.n(Tb, 2)} ${k.t('с', 's')}` : '—']] : [[k.t('Фаза айырымы Δφ', 'Phase difference Δφ'), `${k.n(s.dp, 0)}°`], ['A₁, A₂', `${k.n(s.A1, 1)} / ${k.n(s.A2, 1)} ${k.t('В', 'V')}`], [k.t('Қосынды амплитуда', 'Resultant amplitude'), `${k.n(R, 2)} ${k.t('В', 'V')}`]],
        graph: { x: [0, span], y: [-M, M], xl: k.t('t, с', 't, s'), yl: k.t('u, В', 'u, V'), key: [s.mode, s.A1, s.A2, s.f1, s.F2, s.dp], lines: [{ f: (u) => a(u) + b(u), w: beat ? 3 : 6 }] } };
    };
  },
  '11-1a-6': (k, get) => {
    k.setup({ pitch: .3, near: { x: 0, y: .7, h: 3, w: 7.4, pitch: .34, yaw: -.25 } });
    k.box(9.4, .05, 1.7, k.col('#4a4d50', .9), 0, .025, .3); for (let x = -4.3; x < 4.5; x += .9) k.box(.45, .01, .07, k.m.white, x, .056, .3, null, 0);
    const c = k.group(0, .05, .3), body = k.phy({ color: '#fbfaf6', roughness: .25, clearcoat: 1 }); k.box(1.55, .55, .72, body, -.12, .5, 0, c, .1); k.box(.6, .34, .7, body, .82, .4, 0, c, .1); const win = k.phy({ color: '#1d2b38', roughness: .05 }); k.box(.28, .26, .73, win, .6, .58, 0, c, .04); k.box(.7, .2, .73, win, -.3, .62, 0, c, .03); k.box(2.05, .09, .735, k.m.red, .06, .38, 0, c, .01); const rd = k.glow('#ff3b2a'), bl = k.glow('#3b7dff'); const l1 = k.box(.16, .1, .2, rd, .3, .82, .18, c), l2 = k.box(.16, .1, .2, bl, .3, .82, -.18, c), hl = k.halo('#ff5a48', .9, .3, .9, 0, c); const wh = []; for (const x of [-.55, .72]) for (const z of [-.36, .36]) { wh.push(k.cyl(.2, .14, k.m.rubber, x, .2, z, c, 'z')); k.cyl(.09, .15, k.m.steel, x, .2, z, c, 'z'); }
    for (const x of [-4, 4]) { k.cyl(.2, .08, k.m.dark, x, .04, -.95); k.cyl(.03, 1.1, k.m.steel, x, .55, -.95); k.sph(.13, k.m.black, x, 1.2, -.95); } const dv = [k.device(-3.1, -1.2, 1.35, .8, k.t('Артта', 'Behind')), k.device(3.1, -1.2, 1.35, .8, k.t('Алда', 'Ahead'))];
    const R = Array.from({ length: 16 }, () => { const m = k.torus(1, .012, new k.T.MeshBasicMaterial({ color: '#2f6fdf', transparent: true }), 0, .6, .3); m.rotation.x = PI / 2; m.r = 99; return m; }); let last = -1, ri = 0, px = 0;
    return (dt, t) => {
      const s = get(), x = (s.xs - 450) / 300 * 3.6; if (x < px - .5) R.forEach((m) => { m.r = 99; }); wh.forEach((w) => { w.rotation.y -= (x - px) / .2; }); px = x; c.position.x = x; const on = t * 3 % 1 < .5; rd.color.set(on ? '#ff3b2a' : '#5a1812'); bl.color.set(on ? '#16305e' : '#5b95ff'); hl.material.color.set(on ? '#ff5a48' : '#5b95ff');
      if (t - last > .3) { last = t; const m = R[ri++ % 16]; m.r = .15; m.position.x = x + .3; } for (const m of R) { m.r += dt * 1.7; m.visible = m.r < 5; m.scale.set(m.r, m.r, 1); m.material.opacity = max(0, .75 - m.r * .16); }
      const a = A6.heard(s.f0, s.vs, 1), b = A6.heard(s.f0, s.vs, -1); dv[0].set(k.n(b, 0)); dv[1].set(k.n(a, 0));
      return { rows: [[k.t('Алдындағы микрофон', 'Microphone ahead'), `${k.n(a, 0)} ${k.t('Гц', 'Hz')}`], [k.t('Артындағы микрофон', 'Microphone behind'), `${k.n(b, 0)} ${k.t('Гц', 'Hz')}`], [k.t('Сирена жиілігі ν₀', 'Siren frequency f₀'), `${s.f0} ${k.t('Гц', 'Hz')}`], [k.t('Көлік жылдамдығы', 'Car speed'), `${s.vs} ${k.t('м/с', 'm/s')}`]] };
    };
  },
};
