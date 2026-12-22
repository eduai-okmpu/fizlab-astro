/** 7.7-3 Estimating the power of vehicles: time each one over 100 m and read its pulling force. */
import * as kit from '../../kit';
import { VEHICLES, TRACK, power } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әртүрлі көліктердің қуатын тарту күші, жол және уақыт бойынша бағалау және салыстыру.',
    equipment: ['Ұзындығы 100 м трасса', 'Екі жарық қақпасы бар секундомер', 'Тарту күшін өлшейтін құрал (динамометр)'],
    theory: [
      'Қуат — жұмыстың сол жұмыс істелген уақытқа қатынасы: $$N = A/t$$ Қуаттың бірлігі — ватт: $1$ Вт $= 1$ Дж/с. $1$ кВт $= 1000$ Вт.',
      'Тарту күші $F$ көлікті $s$ жолға жылжытса, жұмыс $A = Fs$. Сондықтан $$N = {Fs}/t = Fv$$',
    ],
    steps: [
      'Көлікті таңдап, «Бастау» батырмасын басыңыз. Көлік бірінші қақпадан өткенде секундомер іске қосылып, екіншісінде тоқтайды.',
      'Тарту күшін $F$ және уақытты $t$ жазып алыңыз. Жол $s = 100$ м.',
      'Жұмысты $A = Fs$, содан кейін қуатты $N = A/t$ есептеп, ватпен жазыңыз.',
      'Барлық көліктің қуатын салыстырыңыз.',
    ],
    questions: [
      'Қай көліктің қуаты ең үлкен? Неше есе үлкен?',
      'Трактор баяу жүрсе де, неге оның қуаты үлкен?',
      'Қуатты $N = Fv$ формуласымен есептеп, нәтижені тексеріңіз.',
    ],
  },
  en: {
    aim: 'To estimate and compare the power of different vehicles from their pulling force, the distance and the time.',
    equipment: ['A 100 m track', 'A stopwatch with two light gates', 'A gauge for the pulling force'],
    theory: [
      'Power is the work done divided by the time it takes: $$N = A/t$$ Power is measured in watts: $1$ W $= 1$ J/s. $1$ kW $= 1000$ W.',
      'When the pulling force $F$ moves a vehicle a distance $s$, the work is $A = Fs$. So $$N = {Fs}/t = Fv$$',
    ],
    steps: [
      'Choose a vehicle and press "Start". The stopwatch starts when the vehicle passes the first gate and stops at the second.',
      'Write down the pulling force $F$ and the time $t$. The distance is $s = 100$ m.',
      'Work out the work $A = Fs$, then the power $N = A/t$, and enter it in watts.',
      'Compare the power of all the vehicles.',
    ],
    questions: [
      'Which vehicle has the most power? How many times more?',
      'The tractor moves slowly. Why is its power still large?',
      'Check your result with the formula $N = Fv$.',
    ],
  },
};

const W = 900, H = 360, X0 = 90, X1 = 820, PXM = (X1 - X0) / TRACK, RY = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Трасса, жарық қақпалары, секундомер және көлік', veh: 'Көлік', go: 'Бастау', N: 'Қуат N', need: 'Алдымен көлікті жүргізіп, қуатты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. N ≈ ${v} Вт.`, force: 'Тарту күші', col: { n: '№', v: 'Көлік', F: 'F, Н', t: 't, с', A: 'A, Дж', N: 'N, Вт', kw: 'N, кВт', ch: 'Тексеру' } },
      { scene: 'A track, light gates, a stopwatch and a vehicle', veh: 'Vehicle', go: 'Start', N: 'Power N', need: 'First run the vehicle, then enter the power.', ok: 'Correct!', bad: (v: string) => `Wrong. N ≈ ${v} W.`, force: 'Pulling force', col: { n: 'No.', v: 'Vehicle', F: 'F, N', t: 't, s', A: 'A, J', N: 'N, W', kw: 'N, kW', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let vi = 0, x = -15, running = false, clock = 0, done = false;
    const veh = () => VEHICLES[vi];
    const reset = () => { x = -15; running = false; clock = 0; done = false; nE.clear(); };
    const vSel = c.select<string>({ label: S.veh, options: VEHICLES.map((v, i) => ({ value: String(i), text: v[c.lang] })), value: '0', onChange: (v) => { vi = Number(v); reset(); } });
    const gB = c.button(S.go, () => { reset(); running = true; });
    const nE = c.entry({ label: S.N, unit: c.t('Вт', 'W') });
    type Row = { i: number; t: number; N: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = nE.read();
      if (a === null || !done) { c.msg.say(S.need); return; }
      const N = power(veh().F, TRACK, TRACK / veh().v), ok = Math.abs(a - N) <= 0.03 * N + kit.slack(N);
      table.add({ i: vi, t: TRACK / veh().v, N: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(N, 0)));
      c.result({ vehicle: veh().key, N: a });
    }, 'pri');
    c.panel(c.group('', vSel.el, c.acts(gB)), c.group('', nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.v, cell: (r) => VEHICLES[r.i][c.lang] },
      { head: S.col.F, cell: (r) => c.n(VEHICLES[r.i].F, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.A, cell: (r) => c.n(VEHICLES[r.i].F * TRACK, 0) },
      { head: S.col.N, cell: (r) => c.n(r.N, 0) },
      { head: S.col.kw, cell: (r) => c.n(r.N / 1000, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const wheel = (X: number, Y: number, r: number) => { kit.circle(ctx, X, Y, r, '#343a40', null); kit.circle(ctx, X, Y, r * 0.45, '#adb5bd', null); };
    const drawVehicle = (key: string, X: number) => {
      const Y = RY;
      if (key === 'bike' || key === 'moped') {
        wheel(X - 18, Y - 12, 12); wheel(X + 18, Y - 12, 12);
        if (key === 'moped') kit.box(ctx, X - 16, Y - 30, 30, 14, '#2f6fdf', D.line, 4);
        kit.line(ctx, X - 18, Y - 12, X, Y - 30, D.ink, 2.5); kit.line(ctx, X, Y - 30, X + 18, Y - 12, D.ink, 2.5);
        kit.line(ctx, X, Y - 30, X - 4, Y - 52, D.ink, 3); kit.circle(ctx, X - 2, Y - 60, 7, '#f1c27d', D.ink, 1.5);
        kit.line(ctx, X - 4, Y - 46, X + 14, Y - 34, D.ink, 2.5);
      } else if (key === 'car') {
        kit.box(ctx, X - 36, Y - 32, 72, 20, '#e8590c', D.line, 6); kit.box(ctx, X - 20, Y - 46, 38, 16, '#ffc9a3', D.line, 5);
        wheel(X - 22, Y - 10, 10); wheel(X + 22, Y - 10, 10);
      } else if (key === 'truck') {
        kit.box(ctx, X - 56, Y - 56, 80, 42, '#868e96', D.line, 3); kit.box(ctx, X + 26, Y - 44, 30, 30, '#2b8a3e', D.line, 4);
        wheel(X - 40, Y - 11, 11); wheel(X - 12, Y - 11, 11); wheel(X + 40, Y - 11, 11);
      } else if (key === 'tractor') {
        kit.box(ctx, X - 20, Y - 40, 46, 22, '#f08c00', D.line, 4); kit.box(ctx, X - 18, Y - 62, 24, 22, '#ffe066', D.line, 3);
        wheel(X - 12, Y - 18, 18); wheel(X + 22, Y - 10, 10);
        kit.line(ctx, X - 30, Y - 18, X - 60, Y - 6, D.ink, 2); kit.box(ctx, X - 78, Y - 12, 22, 10, '#495057', null, 2);
      } else {
        kit.box(ctx, X - 70, Y - 54, 140, 40, '#1971c2', D.line, 6); kit.box(ctx, X + 40, Y - 48, 22, 16, '#d0ebff', null, 3);
        kit.line(ctx, X - 30, Y - 54, X - 10, Y - 74, D.ink, 2); kit.line(ctx, X - 10, Y - 74, X + 10, Y - 54, D.ink, 2);
        for (const dx of [-50, -30, 30, 50]) wheel(X + dx, Y - 9, 9);
      }
    };
    const gate = (X: number, on: boolean) => {
      kit.box(ctx, X - 4, RY - 110, 8, 110, '#495057', null, 2);
      kit.circle(ctx, X, RY - 118, 7, on ? '#fab005' : '#dee2e6', D.line, 1);
    };
    c.view3d(() => ({ veh: veh(), name: veh()[c.lang], x, t: clock, running, done }));
    c.loop((dt) => {
      const v = veh().v;
      if (running) {
        const before = x;
        x += v * dt;
        if (before < 0 && x >= 0) clock = x / v;
        else if (x > 0 && x < TRACK) clock += v * dt / v;
        if (before < TRACK && x >= TRACK) { clock = TRACK / v; done = true; }
        if (x > TRACK + 15) running = false;
      }
      st.begin();
      kit.box(ctx, 0, RY, W, 40, '#dee2e6', null, 0);
      for (let m = 0; m <= TRACK; m += 10) { kit.line(ctx, X0 + m * PXM, RY, X0 + m * PXM, RY + 10, D.ink, 1); kit.txt(ctx, String(m), X0 + m * PXM, RY + 22, { size: 10 }); }
      kit.txt(ctx, c.t('м', 'm'), X1 + 30, RY + 22, { size: 10, color: D.mute });
      gate(X0, running && x >= 0); gate(X1, done);
      drawVehicle(veh().key, X0 + Math.max(-15, Math.min(TRACK + 15, x)) * PXM);
      // stopwatch
      kit.box(ctx, 340, 20, 220, 74, '#212529', null, 10);
      kit.txt(ctx, `${c.n(clock, 2)} ${c.t('с', 's')}`, 450, 58, { size: 30, color: '#69db7c', weight: 700 });
      kit.box(ctx, 600, 20, 270, 74, '#f8f9fa', D.line, 10);
      kit.txt(ctx, S.force, 735, 40, { size: 12, color: D.mute });
      kit.txt(ctx, `F = ${c.n(veh().F, 0)} ${c.t('Н', 'N')}`, 735, 70, { size: 20, weight: 700 });
      kit.txt(ctx, `s = ${TRACK} ${c.t('м', 'm')}`, 30, 40, { size: 14, align: 'left', weight: 600 });
    });
    c.msg.say(c.t('Көлікті таңдап, «Бастау» батырмасын басыңыз.', 'Choose a vehicle and press "Start".'));
  },
});
