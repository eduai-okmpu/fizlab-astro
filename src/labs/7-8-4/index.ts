/** 7.8-4 Conservation of mechanical energy: a pendulum released from a height passes a light gate. */
import * as kit from '../../kit';
import { G, L, D as DIAM, bottomSpeed, gateTime, potential, kinetic, releaseAngle } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Механикалық энергияның сақталу заңын тексеру: маятниктің ең жоғары нүктедегі потенциалдық энергиясын ең төменгі нүктедегі кинетикалық энергиясымен салыстыру.',
    equipment: ['Ұзындығы 1 м жіпке ілінген шар (диаметрі 2 см)', 'Жарық қақпасы бар электрондық секундомер', 'Тік сызғыш', 'Таразы'],
    theory: [
      'Маятник $h$ биіктіктен жіберілгенде оның потенциалдық энергиясы $E_p = mgh$ ең төменгі нүктеде кинетикалық энергияға $E_k = {mv^2}/2$ айналады.',
      'Шар жарық қақпасын $t$ уақытта кесіп өтеді. Оның жылдамдығы: $$v = d/t$$ мұнда $d$ — шардың диаметрі.',
      'Кедергі болмаса $E_k = E_p$. Ауа кедергісі болса, энергияның бір бөлігі ішкі энергияға айналады.',
    ],
    steps: [
      'Шардың массасын $m$ және жіберу биіктігін $h$ таңдаңыз. «Жіберу» батырмасын басыңыз.',
      'Шар жарық қақпасынан өткенде секундомер $t$ уақытты миллисекундпен көрсетеді.',
      'Жылдамдықты $v = d/t$ есептеп жазыңыз ($d = 2$ см $= 0,02$ м).',
      'Кестеде $E_p$ мен $E_k$ салыстырылады. Ауа кедергісін қосып, тәжірибені қайталаңыз.',
    ],
    questions: [
      '$E_k$ мен $E_p$ тең бе? Айырмашылық неше пайыз?',
      'Шар массасына жылдамдық тәуелді ме? Неге?',
      'Ауа кедергісі бар кезде механикалық энергия қайда кетеді?',
    ],
  },
  en: {
    aim: 'To test the conservation of mechanical energy: compare a pendulum’s potential energy at the top with its kinetic energy at the bottom.',
    equipment: ['A ball (2 cm across) on a 1 m thread', 'An electronic timer with a light gate', 'An upright ruler', 'A balance'],
    theory: [
      'When a pendulum is released from a height $h$, its potential energy $E_p = mgh$ turns into kinetic energy $E_k = {mv^2}/2$ at the bottom.',
      'The ball blocks the light gate for a time $t$. Its speed is $$v = d/t$$ where $d$ is the ball’s diameter.',
      'With no resistance $E_k = E_p$. With air resistance, part of the energy turns into internal energy.',
    ],
    steps: [
      'Choose the ball’s mass $m$ and the release height $h$. Press "Release".',
      'As the ball passes the light gate, the timer shows the time $t$ in milliseconds.',
      'Work out the speed $v = d/t$ and enter it ($d = 2$ cm $= 0.02$ m).',
      'The table compares $E_p$ and $E_k$. Turn on air resistance and repeat.',
    ],
    questions: [
      'Are $E_k$ and $E_p$ equal? By what percentage do they differ?',
      'Does the speed depend on the ball’s mass? Why?',
      'With air resistance, where does the mechanical energy go?',
    ],
  },
};

const W = 900, H = 460, PIV: [number, number] = [330, 40], PXL = 340, MASSES = [50, 100, 200];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Маятник, тік сызғыш және жарық қақпасы', m: 'Шар массасы', h: 'Жіберу биіктігі h', air: 'Ауа кедергісі', off: 'жоқ', on: 'бар', go: 'Жіберу', v: 'Жылдамдық v', need: 'Алдымен шарды жіберіп, жылдамдықты жазыңыз.', ok: 'Дұрыс!', bad: (x: string) => `Қате. v = ${x} м/с.`, timer: 'Жарық қақпасы', col: { n: '№', m: 'm, г', h: 'h, см', t: 't, мс', v: 'v, м/с', Ep: 'Eₚ, Дж', Ek: 'Eₖ, Дж', r: 'Eₖ/Eₚ', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', chart: 'Кинетикалық энергияның потенциалдық энергияға тәуелділігі', eq: 'Eₖ = Eₚ' },
      { scene: 'A pendulum, an upright ruler and a light gate', m: 'Ball mass', h: 'Release height h', air: 'Air resistance', off: 'off', on: 'on', go: 'Release', v: 'Speed v', need: 'First release the ball, then enter the speed.', ok: 'Correct!', bad: (x: string) => `Wrong. v = ${x} m/s.`, timer: 'Light gate', col: { n: 'No.', m: 'm, g', h: 'h, cm', t: 't, ms', v: 'v, m/s', Ep: 'Eₚ, J', Ek: 'Eₖ, J', r: 'Eₖ/Eₚ', ch: 'Check' }, zoom: 'Magnifier', chart: 'Kinetic energy against potential energy', eq: 'Eₖ = Eₚ' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 1, h = 0.2, air = false, th = releaseAngle(0.2), w = 0, running = false, gateMs = 0, passed = false;
    const kept = () => (air ? 0.93 : 1);
    const reset = () => { th = releaseAngle(h); w = 0; running = false; gateMs = 0; passed = false; vE.clear(); };
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((m, i) => ({ value: String(i), text: `${m} ${c.t('г', 'g')}` })), value: '1', onChange: (x) => { mi = Number(x); reset(); } });
    const hS = c.slider({ label: S.h, unit: c.t('см', 'cm'), min: 5, max: 40, step: 5, value: 20, onInput: (x) => { h = x / 100; reset(); } });
    const aSel = c.select<string>({ label: S.air, options: [{ value: '0', text: S.off }, { value: '1', text: S.on }], value: '0', onChange: (x) => { air = x === '1'; reset(); } });
    const gB = c.button(S.go, () => { reset(); running = true; });
    const vE = c.entry({ label: S.v, unit: c.t('м/с', 'm/s') });
    const vTrue = () => bottomSpeed(h, kept());
    type Row = { m: number; h: number; t: number; v: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = vE.read();
      if (a === null || !passed) { c.msg.say(S.need); return; }
      const t = Math.round(gateTime(vTrue()) * 1e4) / 10, v = DIAM / (t / 1000), ok = Math.abs(a - v) <= 0.03 * v + kit.slack(v);
      table.add({ m: MASSES[mi], h, t, v: a, ok });
      const m = MASSES[mi] / 1000;
      pts.points.push([potential(m, h), kinetic(m, a)]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(v, 2)));
      c.result({ m_g: MASSES[mi], h, t_ms: t, v: a });
    }, 'pri');
    c.panel(c.group('', mSel.el, hS.el, aSel.el, c.acts(gB)), c.group('', vE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => String(r.m) },
      { head: S.col.h, cell: (r) => c.n(r.h * 100, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 2) },
      { head: S.col.Ep, cell: (r) => c.n(potential(r.m / 1000, r.h), 3) },
      { head: S.col.Ek, cell: (r) => c.n(kinetic(r.m / 1000, r.v), 3) },
      { head: S.col.r, cell: (r) => c.n(kinetic(r.m / 1000, r.v) / potential(r.m / 1000, r.h), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('Eₚ, Дж', 'Eₚ, J'), yLabel: c.t('Eₖ, Дж', 'Eₖ, J'), x: [0, 0.8], y: [0, 0.8], legend: true });
    chart.add({ name: S.eq, color: '#adb5bd', points: [[0, 0], [0.8, 0.8]], dash: [6, 4] });
    const pts = chart.add({ name: c.t('өлшеу', 'measured'), color: '#2f6fdf', points: [], dots: true });

    const bob = (a: number): [number, number] => [PIV[0] + Math.sin(a) * PXL, PIV[1] + Math.cos(a) * PXL];
    const lowY = PIV[1] + PXL, R = 0.01 * PXL;
    const rulerDraw = () => {
      kit.box(ctx, 640, lowY - 0.45 * PXL, 34, 0.45 * PXL, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: 640, y: lowY, from: 0, to: 45, px: PXL / 100, minor: 1, major: 5, vertical: true, side: 1, tick: 8, size: 10 });
    };
    c.view3d(() => ({ m: MASSES[mi], mi, h, th, w, ms: gateMs, passed, air, running }));
    c.loop((dt) => {
      if (running) {
        const n = 20, s = dt / n;
        for (let i = 0; i < n; i++) {
          const before = th;
          w += -(G / L) * Math.sin(th) * s;
          if (air) w -= 0.11 * w * s;
          th += w * s;
          if (!passed && before > 0 && th <= 0) { passed = true; gateMs = Math.round(gateTime(vTrue()) * 1e4) / 10; }
        }
      }
      st.begin();
      kit.box(ctx, PIV[0] - 60, PIV[1] - 12, 120, 12, '#868e96', null, 2);
      const [bx, by] = bob(th);
      kit.line(ctx, PIV[0], PIV[1], bx, by, '#495057', 1.5);
      kit.circle(ctx, bx, by, Math.max(R, 6 + mi * 2), '#4dabf7', D.ink, 1.5);
      // release height guide and ruler on the right
      rulerDraw();
      const relY = PIV[1] + Math.cos(releaseAngle(h)) * PXL;
      kit.line(ctx, bob(releaseAngle(h))[0], relY, 640, relY, D.ac, 1, [4, 3]);
      kit.line(ctx, PIV[0], lowY, 640, lowY, '#ced4da', 1, [2, 3]);
      kit.txt(ctx, 'h', 622, (relY + lowY) / 2, { size: 13, weight: 600, color: D.ac });
      kit.inset(ctx, [630, relY - 18, 70, 36], [700, 170, 180, 92], rulerDraw, S.zoom);
      // light gate at the bottom
      kit.box(ctx, PIV[0] - 4, lowY + 16, 8, 40, '#495057', null, 2);
      kit.box(ctx, PIV[0] - 4, lowY - 56, 8, 40, '#495057', null, 2);
      kit.line(ctx, PIV[0], lowY - 16, PIV[0], lowY + 16, 'rgba(250,82,82,0.5)', 1.5);
      kit.box(ctx, 680, 40, 190, 70, '#212529', null, 8);
      kit.txt(ctx, S.timer, 775, 58, { size: 11, color: '#adb5bd' });
      kit.txt(ctx, `t = ${c.n(gateMs, 1)} ${c.t('мс', 'ms')}`, 775, 88, { size: 22, color: '#69db7c', weight: 700 });
      kit.txt(ctx, `d = 2 ${c.t('см', 'cm')}`, 700, 140, { size: 13, align: 'left', weight: 600 });
    });
    c.msg.say(c.t('Биіктікті таңдап, «Жіберу» батырмасын басыңыз.', 'Choose a height and press "Release".'));
  },
});
