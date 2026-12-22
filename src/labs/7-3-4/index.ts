/** 7.3-4 Relativity of motion: a passenger walking in a moving train, seen from the platform and from the train. */
import * as kit from '../../kit';
import { seen, treeSeen, type Frame } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Дененің жылдамдығы мен орын ауыстыруы санақ жүйесін таңдауға тәуелді екенін тәжірибе арқылы көрсету.',
    equipment: ['Перрон (жерге байланысты санақ жүйесі, метр белгілері бар)', 'Вагон (вагонға байланысты санақ жүйесі, еденінде метр белгілері)', 'Вагон ішінде жүрген жолаушы', 'Секундомер'],
    theory: [
      'Қозғалыс салыстырмалы: бір дене бір санақ жүйесінде қозғалып, екіншісінде тыныштықта болуы мүмкін.',
      'Жолаушының жерге қатысты жылдамдығы: $$v = v_"п" + u$$ мұндағы $v_"п"$ — пойыздың жылдамдығы, $u$ — жолаушының вагонға қатысты жылдамдығы (кері жүрсе, $u < 0$).',
      'Жылдамдықты орын ауыстырудан табамыз: $$v = {x_2 - x_1}/t$$',
    ],
    steps: [
      'Пойыздың жылдамдығын және жолаушының вагон ішіндегі жылдамдығын таңдаңыз.',
      'Санақ жүйесін таңдаңыз: перрон немесе вагон. Экран сол жүйемен бірге «қозғалады».',
      '«Бастау» батырмасын басыңыз. $5$ с өткенде таңдалған жүйенің сызғышынан жолаушының бастапқы $x_1$ және соңғы $x_2$ орнын оқыңыз.',
      'Жолаушының жылдамдығын есептеп жазыңыз. Сол тәжірибені екінші санақ жүйесінде қайталаңыз.',
    ],
    questions: [
      'Жолаушының жылдамдығы екі жүйеде бірдей болды ма? Неге?',
      'Вагон жүйесінен қарағанда ағаштар қалай қозғалады?',
      'Жолаушы жерге қатысты тыныштықта болуы үшін ол вагонда қалай жүруі керек?',
    ],
  },
  en: {
    aim: 'To show by experiment that the velocity and displacement of a body depend on the chosen frame of reference.',
    equipment: ['A platform (ground frame, marked in metres)', 'A carriage (train frame, floor marked in metres)', 'A passenger walking in the carriage', 'A stopwatch'],
    theory: [
      'Motion is relative: a body can move in one frame of reference and be at rest in another.',
      'The passenger’s velocity relative to the ground: $$v = v_"t" + u$$ where $v_"t"$ is the train’s velocity and $u$ is the passenger’s velocity relative to the carriage ($u < 0$ when walking backwards).',
      'Velocity is found from the displacement: $$v = {x_2 - x_1}/t$$',
    ],
    steps: [
      'Choose the train’s speed and the passenger’s speed inside the carriage.',
      'Choose the frame: platform or carriage. The view moves with that frame.',
      'Press "Start". After $5$ s read the passenger’s start $x_1$ and end $x_2$ on the ruler of the chosen frame.',
      'Work out the passenger’s velocity and enter it. Repeat the same run in the other frame.',
    ],
    questions: [
      'Was the passenger’s velocity the same in both frames? Why?',
      'How do the trees move when seen from the carriage?',
      'How must the passenger walk to be at rest relative to the ground?',
    ],
  },
};

const W = 900, H = 300, PX = 9, T = 5, CAR = 30, GROUND = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Перрон бойымен жүріп бара жатқан вагон және оның ішіндегі жолаушы', vt: 'Пойыз жылдамдығы', u: 'Жолаушының вагонға қатысты жылдамдығы', frame: 'Санақ жүйесі', fg: 'перрон (жер)', ft: 'вагон', vEnt: 'Жолаушының жылдамдығы', check: 'Тексеру', need: 'Алдымен тәжірибе жасаңыз, сосын жылдамдықты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Бұл жүйеде жолаушының жылдамдығы ${v} м/с.`, start: 'басы', end: 'соңы', col: { n: '№', f: 'Жүйе', vt: 'v п, м/с', u: 'u, м/с', v: 'v (сіздікі), м/с', ch: 'Тексеру' }, fin: 'Таңдалған жүйенің сызғышынан x₁ мен x₂-ні оқыңыз.' },
      { scene: 'A carriage moving along a platform with a passenger walking inside it', vt: 'Train speed', u: 'Passenger speed relative to the carriage', frame: 'Frame of reference', fg: 'platform (ground)', ft: 'carriage', vEnt: 'Passenger velocity', check: 'Check', need: 'Run the experiment first, then enter the velocity.', ok: 'Correct!', bad: (v: string) => `Wrong. In this frame the passenger’s velocity is ${v} m/s.`, start: 'start', end: 'end', col: { n: 'No.', f: 'Frame', vt: 'v t, m/s', u: 'u, m/s', v: 'v (yours), m/s', ch: 'Check' }, fin: 'Read x₁ and x₂ on the ruler of the chosen frame.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let vt = 6, u = 1.5, frame: Frame = 'ground', t = 0, running = false, done = false;
    const trainX0 = 6, pass0 = 8; // train rear at 6 m (ground), passenger 8 m from the rear
    const vS = c.slider({ label: S.vt, unit: c.t('м/с', 'm/s'), min: 0, max: 10, step: 1, value: vt, onInput: (a) => { vt = a; reset(); } });
    const uS = c.slider({ label: S.u, unit: c.t('м/с', 'm/s'), min: -1.5, max: 2.5, step: 0.5, value: u, digits: 1, onInput: (a) => { u = a; reset(); } });
    const fS = c.select<Frame>({ label: S.frame, options: [{ value: 'ground', text: S.fg }, { value: 'train', text: S.ft }], value: frame, onChange: (a) => { frame = a; reset(); } });
    function reset() { t = 0; done = false; }
    const goB = c.button(c.w.start, () => { reset(); running = true; sync(); }, 'pri');
    const vE = c.entry({ label: S.vEnt, unit: c.t('м/с', 'm/s') });
    type Row = { f: Frame; vt: number; u: number; v: number; ok: boolean };
    const chB = c.button(S.check, () => {
      const a = vE.read();
      if (a === null || !done) { c.msg.say(S.need); return; }
      const r = seen(frame, vt, u), ok = Math.abs(a - r) < 0.15 + kit.slack(r);
      table.add({ f: frame, vt, u, v: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(r, 1)));
      c.result({ frame, v: a });
    }, 'pri');
    c.panel(c.group('', vS.el, uS.el), c.group('', fS.el, c.acts(goB)), c.group('', vE.el, c.acts(chB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => (r.f === 'ground' ? S.fg : S.ft) },
      { head: S.col.vt, cell: (r) => c.n(r.vt, 0) },
      { head: S.col.u, cell: (r) => c.n(r.u, 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    function sync() { for (const s of [vS, uS, fS]) s.setDisabled(running); goB.disabled = running; }

    const trainAt = (tt: number) => trainX0 + vt * tt;           // rear of the carriage, ground metres
    const passAt = (tt: number) => trainAt(tt) + pass0 + u * tt; // passenger, ground metres
    c.view3d(() => ({ vt, u, frame, t, running, done }));
    c.loop((dt) => {
      if (running) { t = Math.min(T, t + dt); if (t >= T) { running = false; done = true; sync(); c.msg.say(S.fin); } }
      st.begin();
      // camera: ground frame fixed; train frame follows the carriage
      const cam = frame === 'ground' ? 0 : trainAt(t) - trainX0;
      const X = (gx: number) => 40 + (gx - cam) * PX;
      // sky band and trees (fixed to the ground)
      for (let k = -20; k < 40; k++) {
        const gx = k * 7 + 3, x = X(gx);
        if (x < -30 || x > W + 30) continue;
        kit.line(ctx, x, GROUND - 120, x, GROUND - 92, '#8d6e4f', 4);
        kit.circle(ctx, x, GROUND - 132, 16, '#b2d8a6', '#6a9f5b', 1);
      }
      // platform with the ground ruler
      kit.box(ctx, 0, GROUND, W, 30, '#e9ecef', '#adb5bd', 0);
      for (let m = -40; m <= 140; m += 1) {
        const x = X(m); if (x < 0 || x > W) continue;
        kit.line(ctx, x, GROUND, x, GROUND + (m % 5 ? 6 : 12), frame === 'ground' ? D.ink : '#adb5bd', 1);
        if (m % 10 === 0) kit.txt(ctx, String(m), x, GROUND + 22, { size: 11, color: frame === 'ground' ? D.ink : '#adb5bd' });
      }
      // carriage
      const rx = X(trainAt(t));
      kit.box(ctx, rx, GROUND - 86, CAR * PX, 70, '#dbe4ff', '#364fc7', 6);
      for (let k = 0; k < 6; k++) kit.box(ctx, rx + 14 + k * 44, GROUND - 76, 32, 22, '#fff', '#364fc7', 3);
      kit.circle(ctx, rx + 30, GROUND - 10, 10, '#495057', null); kit.circle(ctx, rx + CAR * PX - 30, GROUND - 10, 10, '#495057', null);
      // floor ruler inside the carriage (train metres from the rear)
      for (let m = 0; m <= CAR; m++) {
        const x = rx + m * PX;
        kit.line(ctx, x, GROUND - 16, x, GROUND - 16 - (m % 5 ? 4 : 9), frame === 'train' ? D.ink : '#9aa6d6', 1);
        if (m % 5 === 0) kit.txt(ctx, String(m), x, GROUND - 32, { size: 10, color: frame === 'train' ? D.ink : '#9aa6d6' });
      }
      // start mark on the chosen ruler, and the passenger
      const fx = (gx: number, tt: number) => (frame === 'ground' ? gx : gx - trainAt(tt) + 0); // frame coordinate
      const x1 = fx(passAt(0), 0), x2 = fx(passAt(t), t);
      const markX = (v: number) => (frame === 'ground' ? X(v) : rx + v * PX);
      if (t > 0) {
        kit.line(ctx, markX(x1), GROUND - 50, markX(x1), frame === 'ground' ? GROUND + 6 : GROUND - 16, D.ac, 1.5, [3, 3]);
        kit.txt(ctx, S.start, markX(x1), GROUND - 56, { size: 11, color: D.ac, bg: '#fff' });
      }
      if (done) {
        kit.line(ctx, markX(x2), GROUND - 50, markX(x2), frame === 'ground' ? GROUND + 6 : GROUND - 16, D.red, 1.5, [3, 3]);
        kit.txt(ctx, S.end, markX(x2), GROUND - 100, { size: 11, color: D.red, bg: '#fff' });
      }
      const px = X(passAt(t));
      kit.circle(ctx, px, GROUND - 60, 6, '#ffd8a8', '#a4400a', 1);
      kit.line(ctx, px, GROUND - 54, px, GROUND - 34, '#e8590c', 4);
      const leg = Math.sin(t * 8) * (u ? 5 : 0);
      kit.line(ctx, px, GROUND - 34, px - leg, GROUND - 18, '#495057', 3); kit.line(ctx, px, GROUND - 34, px + leg, GROUND - 18, '#495057', 3);
      // velocity arrows in the chosen frame
      const vp = seen(frame, vt, u), vtree = treeSeen(frame, vt);
      if (Math.abs(vp) > 0.01) kit.arrow(ctx, px, GROUND - 74, px + vp * 9, GROUND - 74, D.red, 2, 7);
      kit.txt(ctx, `${c.t('Жүйе', 'Frame')}: ${frame === 'ground' ? S.fg : S.ft}`, 16, 20, { align: 'left', size: 14, weight: 600 });
      kit.txt(ctx, `${c.t('ағаштар', 'trees')}: ${c.n(vtree, 0)} ${c.t('м/с', 'm/s')}`, 16, 42, { align: 'left', size: 12, color: D.mute });
      kit.txt(ctx, `t = ${c.n(t, 1)} ${c.t('с', 's')}`, W - 20, 24, { align: 'right', size: 16, weight: 600 });
    });
    c.msg.say(c.t('Жылдамдықтар мен санақ жүйесін таңдап, «Бастау» батырмасын басыңыз.', 'Choose the speeds and the frame, then press "Start".'));
  },
});
