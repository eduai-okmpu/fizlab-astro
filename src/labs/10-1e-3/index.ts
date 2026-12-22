/** 10.1E-3 Rocket motion: a rocket burns its fuel; its final speed is compared with Tsiolkovsky's formula. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { DRY, RATE, G as g0, tsiolkovsky, burnTime, thrust, speedAt, heightAt } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ракетаның реактивті қозғалысын модельдеу және оның отын жанып біткендегі жылдамдығын Циолковский формуласымен салыстыру.',
    equipment: ['Ракетаның компьютерлік моделі', 'Жылдамдық, биіктік және масса датчиктері', 'Секундомер'],
    theory: [
      'Ракета газды артқа $u$ жылдамдықпен лақтырады, ал газ ракетаны алға итереді (импульстің сақталу заңы). Секундына $μ$ кг отын жанса, реактивті тарту күші: $F = μu$.',
      'Ғарышта (ауырлық күші жоқ) ракетаның жылдамдығы Циолковский формуласымен анықталады: $$v = u "ln" {m_0/m}$$ мұндағы $m_0$ — ракетаның бастапқы массасы, $m$ — отын жанып біткендегі массасы.',
      'Жерден тік ұшқанда ауырлық күші жылдамдықты азайтады (ауаның кедергісін ескермейміз): $$v = u "ln" {m_0/m} - g t_"ж"$$ мұндағы $t_"ж" = m_"отын"/μ$ — отынның жану уақыты.',
    ],
    steps: [
      'Ұшу жерін (ғарыш немесе Жер), отын массасын және газдың ағып шығу жылдамдығын $u$ таңдаңыз.',
      'Циолковский формуласы бойынша отын жанып біткендегі жылдамдықты есептеп, жазыңыз.',
      '«Ұшыру» батырмасын басыңыз. Отын біткенде датчиктің көрсеткен жылдамдығын өзіңіздің есептеуіңізбен салыстырыңыз.',
      'Тәжірибені әр түрлі отын массасымен қайталаңыз. $v$-ның $"ln" {m_0/m}$-ге тәуелділік графигін салыңыз.',
    ],
    questions: [
      'Ракетаның соңғы жылдамдығы отын массасына сызықты тәуелді ме? Неге?',
      'Газдың ағып шығу жылдамдығын $2$ есе арттырғанда соңғы жылдамдық қалай өзгереді?',
      'Неге Жерден ұшқан ракетаның жылдамдығы ғарыштағыдан аз?',
      'Неге ғарыш ракеталары көп сатылы етіп жасалады?',
    ],
  },
  en: {
    aim: 'To model the jet propulsion of a rocket and to compare its speed when the fuel runs out with Tsiolkovsky’s formula.',
    equipment: ['A computer model of a rocket', 'Speed, height and mass sensors', 'A stopwatch'],
    theory: [
      'A rocket throws gas backwards at speed $u$, and the gas pushes the rocket forwards (conservation of momentum). If $μ$ kg of fuel burn each second, the thrust is $F = μu$.',
      'In space (no gravity) the speed of the rocket is given by Tsiolkovsky’s formula: $$v = u "ln" {m_0/m}$$ where $m_0$ is the starting mass and $m$ the mass when the fuel has burnt.',
      'When the rocket flies straight up from the Earth, gravity takes speed away (air resistance is neglected): $$v = u "ln" {m_0/m} - g t_b$$ where $t_b = m_"fuel"/μ$ is the burn time.',
    ],
    steps: [
      'Choose where the rocket flies (space or the Earth), the fuel mass and the exhaust speed $u$.',
      'Work out the speed when the fuel runs out from Tsiolkovsky’s formula and enter it.',
      'Press "Launch". When the fuel runs out, compare the speed on the sensor with your calculation.',
      'Repeat with other fuel masses. Plot $v$ against $"ln" {m_0/m}$.',
    ],
    questions: [
      'Does the final speed grow in proportion to the fuel mass? Why?',
      'How does the final speed change when the exhaust speed is doubled?',
      'Why is the speed of a rocket launched from the Earth lower than in space?',
      'Why are space rockets built with several stages?',
    ],
  },
};

const W = 900, H = 460, TS = 10, RX = 170, RY = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Отынын жағып ұшып бара жатқан ракета, датчиктер және жылдамдық графигі', where: 'Ұшу жері', space: 'ғарыш (g = 0)', earth: 'Жерден тік жоғары', fuel: 'Отын массасы', u: 'Газ жылдамдығы u', go: 'Ұшыру', back: 'Қайта қою', v: 'Есептелген жылдамдық v', need: 'Ракетаны ұшырып, отын біткенше күтіңіз де, есептеген жылдамдығыңызды жазыңыз.', ok: 'Дұрыс! Есептеу өлшеумен сәйкес.', bad: (v: string) => `Қате. Отын біткенде v = ${v} км/с.`, t: 't', m: 'm', h: 'h', fuelL: 'отын', plot: 'v(t)', time: `уақыт ×${TS}`, done: 'Отын бітті!', col: { n: '№', w: 'Ұшу', mf: 'mотын, т', u: 'u, км/с', r: 'ln(m₀/m)', v: 'v өлшенген, км/с', vc: 'v есептелген, км/с', ch: 'Тексеру' }, chart: 'Соңғы жылдамдықтың ln(m₀/m)-ге тәуелділігі' },
      { scene: 'A rocket burning its fuel, sensors and a speed graph', where: 'Flight', space: 'space (g = 0)', earth: 'straight up from the Earth', fuel: 'Fuel mass', u: 'Exhaust speed u', go: 'Launch', back: 'Put back', v: 'Calculated speed v', need: 'Launch the rocket, wait until the fuel runs out and enter your calculated speed.', ok: 'Correct! The calculation agrees with the measurement.', bad: (v: string) => `Wrong. When the fuel ran out v = ${v} km/s.`, t: 't', m: 'm', h: 'h', fuelL: 'fuel', plot: 'v(t)', time: `time ×${TS}`, done: 'Fuel used up!', col: { n: 'No.', w: 'Flight', mf: 'mfuel, t', u: 'u, km/s', r: 'ln(m₀/m)', v: 'v measured, km/s', vc: 'v calculated, km/s', ch: 'Check' }, chart: 'Final speed against ln(m₀/m)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, kms = c.t('км/с', 'km/s');
    let earth = false, mf = 4000, u = 3000, t = 0, running = false, done = false;
    const gg = () => (earth ? g0 : 0), m0 = () => DRY + mf, tb = () => burnTime(mf);
    const vNow = () => (t <= tb() ? speedAt(t, u, m0(), RATE, gg()) : speedAt(tb(), u, m0(), RATE, gg()) - gg() * (t - tb()));
    const hNow = () => {
      if (t <= tb()) return heightAt(t, u, m0(), RATE, gg());
      const vb = speedAt(tb(), u, m0(), RATE, gg()), d = t - tb();
      return heightAt(tb(), u, m0(), RATE, gg()) + vb * d - (gg() * d * d) / 2;
    };
    const vEnd = () => Math.round(speedAt(tb(), u, m0(), RATE, gg()) / 10) / 100; // km/s, as the sensor shows it
    const trace: [number, number][] = [];
    const reset = () => { t = 0; running = false; done = false; trace.length = 0; vE.clear(); };
    const wSel = c.select<string>({ label: S.where, options: [{ value: 's', text: S.space }, { value: 'e', text: S.earth }], value: 's', onChange: (q) => { earth = q === 'e'; reset(); } });
    const fS = c.slider({ label: S.fuel, unit: c.t('т', 't'), min: 1, max: 9, step: 0.5, value: 4, onInput: (q) => { mf = q * 1000; reset(); } });
    const uS = c.slider({ label: S.u, unit: kms, min: 1.5, max: 4.5, step: 0.5, value: 3, onInput: (q) => { u = q * 1000; reset(); } });
    const goB = c.button(S.go, () => { if (!running && !done) running = true; });
    const backB = c.button(S.back, reset, 'ghost');
    const vE = c.entry({ label: S.v, unit: kms });
    type Row = { earth: boolean; mf: number; u: number; v: number; vc: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = vE.read();
      if (a === null || !done) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - vEnd()) <= Math.abs(vEnd()) * 0.02 + 0.01 + kit.slack(vEnd());
      table.add({ earth, mf, u, v: vEnd(), vc: a, ok });
      (earth ? sE : sS).points.push([Math.log(m0() / DRY), vEnd()]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(vEnd(), 2)));
      c.result({ earth: earth ? 1 : 0, fuel_t: mf / 1000, u_kms: u / 1000, v_kms: vEnd(), v_calc: a });
    }, 'pri');
    c.panel(c.group('', wSel.el, fS.el, uS.el, c.acts(goB, backB)), c.group('', vE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.w, cell: (r) => (r.earth ? S.earth : S.space) },
      { head: S.col.mf, cell: (r) => c.n(r.mf / 1000, 1) },
      { head: S.col.u, cell: (r) => c.n(r.u / 1000, 1) },
      { head: S.col.r, cell: (r) => c.n(Math.log((DRY + r.mf) / DRY), 3) },
      { head: S.col.v, cell: (r) => c.n(r.v, 2) },
      { head: S.col.vc, cell: (r) => c.n(r.vc, 2) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'ln(m₀/m)', yLabel: c.t('v, км/с', 'v, km/s'), x: [0, 2.4], y: [0, 12], legend: true });
    const sS = chart.add({ name: S.space, color: D.ac, points: [], dots: true });
    const sE = chart.add({ name: c.t('Жер', 'Earth'), color: D.red, points: [], dots: true });
    chart.draw();

    const PX0 = 450, PY0 = 430, PW = 410, PH = 190;
    c.view3d(() => ({ earth, mf, u, t, running, v: vNow(), tb: tb() }));
    c.loop((dt, T) => {
      if (running) {
        t += dt * TS;
        if (t >= tb() && !done) { done = true; c.msg.say(S.done); }
        if (t >= tb() + 20) { t = tb() + 20; running = false; }
        trace.push([t, vNow()]);
      }
      const h = hNow(), burning = running && t < tb(), fuelLeft = Math.max(0, 1 - t / tb());
      st.begin();
      // the view around the rocket: sky (Earth) or space, with a height scale that scrolls
      ctx.fillStyle = earth ? D.sky : '#f1f0f8'; ctx.fillRect(40, 20, 260, 420);
      if (!earth) for (let i = 0; i < 40; i++) kit.circle(ctx, 45 + ((i * 97) % 250), 20 + ((i * 61 + h / 50) % 420), 1.2, '#9a98b0', null);
      const pxm = 0.02, ground = RY + 70 + h * pxm;
      if (earth && ground < 440) { ctx.fillStyle = D.grass; ctx.fillRect(40, ground, 260, 440 - ground); kit.box(ctx, RX - 40, ground - 6, 80, 6, D.metal, D.metalDark, 1); }
      const step = 2000;
      for (let y0 = Math.floor((h - 10000) / step) * step; y0 <= h + 10000; y0 += step) {
        const Y = RY + 70 - (y0 - h) * pxm;
        if (y0 < 0 || Y < 26 || Y > 434) continue;
        kit.line(ctx, 260, Y, 300, Y, D.mute, 1);
        kit.txt(ctx, `${c.n(y0 / 1000, 0)} ${c.t('км', 'km')}`, 256, Y, { size: 10, color: D.mute, align: 'right' });
      }
      // the rocket
      if (burning) {
        const fl = 40 + 12 * Math.sin(T * 40);
        ctx.fillStyle = 'rgba(255,170,40,0.85)'; ctx.beginPath(); ctx.moveTo(RX - 12, RY + 70); ctx.lineTo(RX, RY + 70 + fl * (u / 3000)); ctx.lineTo(RX + 12, RY + 70); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#e9ecf2'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(RX, RY - 90); ctx.quadraticCurveTo(RX + 22, RY - 60, RX + 20, RY - 40); ctx.lineTo(RX + 20, RY + 60); ctx.lineTo(RX - 20, RY + 60); ctx.lineTo(RX - 20, RY - 40); ctx.quadraticCurveTo(RX - 22, RY - 60, RX, RY - 90); ctx.fill(); ctx.stroke();
      kit.box(ctx, RX - 14, RY - 30, 28, 84, '#fff', D.line, 2);
      ctx.fillStyle = 'rgba(217,130,43,0.75)'; ctx.fillRect(RX - 12, RY + 52 - 80 * fuelLeft * (mf / 9000), 24, 80 * fuelLeft * (mf / 9000));
      kit.txt(ctx, S.fuelL, RX - 26, RY + 10, { size: 11, color: D.mute, align: 'right' });
      for (const s of [-1, 1]) { ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(RX + s * 20, RY + 30); ctx.lineTo(RX + s * 36, RY + 70); ctx.lineTo(RX + s * 20, RY + 60); ctx.closePath(); ctx.fill(); }
      kit.box(ctx, RX - 12, RY + 60, 24, 10, D.metalDark, null, 2);
      kit.txt(ctx, S.time, 48, 32, { size: 11, color: D.mute, align: 'left' });
      // sensors
      const tShow = Math.min(t, tb() + 20);
      E.lcd(ctx, 495, 46, 130, `${S.t} = ${c.n(tShow, 1)} ${c.t('с', 's')}`, { h: 28, size: 14, label: c.t('Уақыт', 'Time') });
      E.lcd(ctx, 495, 104, 130, `${S.h} = ${c.n(h / 1000, 1)} ${c.t('км', 'km')}`, { h: 28, size: 14, label: c.t('Биіктік', 'Height') });
      E.lcd(ctx, 495, 162, 130, `${S.m} = ${c.n((DRY + mf * fuelLeft) / 1000, 2)} ${c.t('т', 't')}`, { h: 28, size: 14, label: c.t('Ракета массасы', 'Rocket mass') });
      E.lcd(ctx, 690, 46, 210, `v = ${c.n(vNow() / 1000, 2)} ${kms}`, { h: 40, size: 20, label: c.t('Жылдамдық датчигі', 'Speed sensor') });
      Q.infoCard(ctx, 590, 82, 290, [[c.t('бастапқы масса', 'starting mass'), `m₀ = ${c.n(m0() / 1000, 1)} ${c.t('т', 't')}`], [c.t('отынсыз масса', 'mass without fuel'), `m = ${c.n(DRY / 1000, 1)} ${c.t('т', 't')}`], [c.t('отын шығыны', 'fuel burnt per second'), `μ = ${RATE} ${c.t('кг/с', 'kg/s')}`], [c.t('тарту күші', 'thrust'), `F = μu = ${c.n(thrust(u) / 1000, 0)} ${c.t('кН', 'kN')}`]], { gap: 21, size: 12 });
      // live graph of v(t)
      const tMax = 110, vMax = 12000;
      kit.line(ctx, PX0, PY0, PX0 + PW, PY0, D.line, 1.2); kit.line(ctx, PX0, PY0, PX0, PY0 - PH, D.line, 1.2);
      kit.scale(ctx, { x: PX0, y: PY0, from: 0, to: tMax, px: PW / tMax, minor: 10, major: 20, side: -1, tick: 5, size: 10 });
      kit.scale(ctx, { x: PX0, y: PY0, from: 0, to: vMax / 1000, px: PH / (vMax / 1000), minor: 1, major: 2, vertical: true, side: -1, tick: 5, size: 10 });
      kit.txt(ctx, c.t('t, с', 't, s'), PX0 + PW, PY0 - 12, { size: 11, color: D.mute, align: 'right' });
      kit.txt(ctx, `v, ${kms}`, PX0 + 8, PY0 - PH - 10, { size: 11, color: D.mute, align: 'left' });
      kit.line(ctx, PX0 + (tb() * PW) / tMax, PY0, PX0 + (tb() * PW) / tMax, PY0 - PH, D.orange, 1, [4, 3]);
      ctx.strokeStyle = D.ac; ctx.lineWidth = 2.2; ctx.beginPath();
      trace.forEach(([a, b], i) => { const X = PX0 + (Math.min(a, tMax) * PW) / tMax, Y = PY0 - (kit.clamp(b, 0, vMax) * PH) / vMax; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
      ctx.stroke();
    });
    c.msg.say(c.t('Отын массасы мен газ жылдамдығын таңдап, соңғы жылдамдықты есептеңіз, сосын ракетаны ұшырыңыз.', 'Choose the fuel mass and exhaust speed, work out the final speed, then launch the rocket.'));
  },
});
