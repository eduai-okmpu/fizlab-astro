/** 7.5-7 Inertia: a block on a braking trolley keeps moving forward. */
import * as kit from '../../kit';
import { braking, slip, safeTime, maxFrictionDecel } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Инерция құбылысын зерттеу: арба кенет тоқтағанда оның үстіндегі білеуше неге алға қарай жылжитынын және жылжу неге тәуелді екенін анықтау.',
    equipment: ['Арба (ұзындығы $40$ см, үстінде сызғыш)', 'Білеуше', 'Резеңке және тегіс төсеніштер', 'Секундомер'],
    theory: [
      'Дененің өз жылдамдығын сақтау қасиеті инерция деп аталады. Басқа денелер әсер етпесе, дене жылдамдығын өзгертпейді.',
      'Арба тежелгенде білеушені тек үйкеліс күші тежейді. Үйкеліс беретін ең үлкен тежелу: $$a_"max" = μg$$ Арба бұдан тезірек тежелсе, білеуше инерциясы бойынша алға сырғанайды.',
      'Арбаның тежелуі: $$a = v/t$$ мұндағы $t$ — тежелу уақыты.',
    ],
    steps: [
      'Арбаның жылдамдығын, тежелу уақытын және төсенішті таңдаңыз.',
      '«Жіберу» батырмасын басыңыз. Арба белгіге жеткенде тежеледі.',
      'Білеушенің арба бетімен қанша жылжығанын ұлғайтқыштан см-мен оқып жазыңыз.',
      'Тежелу уақытын өзгертіп (кемінде 5 мән), тәжірибені қайталаңыз. Сосын төсенішті ауыстырыңыз.',
    ],
    questions: [
      'Арба неғұрлым кенет тоқтаса, білеуше соғұрлым көп жылжиды ма? Неге?',
      'Қандай тежелу уақытында білеуше мүлде жылжымады?',
      'Автобус кенет тежелгенде жолаушылар неге алға қарай құлайды? Қауіпсіздік белдігі не үшін керек?',
    ],
  },
  en: {
    aim: 'To study inertia: to find why a block on a trolley moves forward when the trolley stops suddenly, and what the distance it slides depends on.',
    equipment: ['A trolley ($40$ cm long, with a ruler on top)', 'A block', 'Rubber and smooth mats', 'A stopwatch'],
    theory: [
      'The property of a body to keep its velocity is called inertia. If no other bodies act on it, a body does not change its velocity.',
      'When the trolley brakes, only friction slows the block. The largest deceleration friction can give is $$a_"max" = μg$$ If the trolley slows faster than this, the block keeps moving forward by inertia and slides.',
      'The trolley’s deceleration is $$a = v/t$$ where $t$ is the braking time.',
    ],
    steps: [
      'Choose the trolley’s speed, the braking time and the mat.',
      'Press "Start". The trolley brakes when it reaches the mark.',
      'Read in cm through the magnifier how far the block slid along the trolley, and enter it.',
      'Change the braking time (at least 5 values) and repeat. Then change the mat.',
    ],
    questions: [
      'Does the block slide further when the trolley stops more suddenly? Why?',
      'For which braking times did the block not slide at all?',
      'Why do passengers lurch forward when a bus brakes suddenly? What are seat belts for?',
    ],
  },
};

const W = 900, H = 340, PXM = 300, LEN = 0.4, BLK = 0.06, START = 0.02, BRAKE_X = 1.25;
const MATS = [{ mu: 0.5 }, { mu: 0.2 }];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстінде білеуше бар арба тежеледі', v: 'Жылдамдық v', tb: 'Тежелу уақыты t', mat: 'Төсеніш', rough: 'резеңке (μ = 0,5)', smooth: 'тегіс (μ = 0,2)', go: 'Жіберу', s: 'Жылжу s', need: 'Тәжірибе біткенде жылжуды жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. s = ${v} см.`, fell: 'Білеуше арбадан құлап түсті! Тежелу уақытын ұлғайтыңыз.', none: 'Білеуше орнынан жылжымады: үйкеліс оны арбамен бірге тежеп үлгерді.', col: { n: '№', m: 'Төсеніш', v: 'v, м/с', t: 't, с', a: 'a, м/с²', s: 's, см', ch: 'Тексеру' }, chart: 'Білеуше жылжуының тежелу уақытына тәуелділігі', zoom: 'Ұлғайтқыш' },
      { scene: 'A trolley with a block on top brakes', v: 'Speed v', tb: 'Braking time t', mat: 'Mat', rough: 'rubber (μ = 0.5)', smooth: 'smooth (μ = 0.2)', go: 'Start', s: 'Slide s', need: 'Enter the slide when the run is over.', ok: 'Correct!', bad: (v: string) => `Wrong. s = ${v} cm.`, fell: 'The block fell off the trolley! Make the braking time longer.', none: 'The block did not slide: friction slowed it together with the trolley.', col: { n: 'No.', m: 'Mat', v: 'v, m/s', t: 't, s', a: 'a, m/s²', s: 's, cm', ch: 'Check' }, chart: 'Block’s slide against braking time', zoom: 'Magnifier' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let v = 1, tb = 0.2, mi = 0, state: 'idle' | 'run' | 'done' = 'idle';
    let xc = 0, vc = 0, xb = 0, vb = 0, fell = false;
    const reset = () => { state = 'idle'; xc = 0.1; vc = 0; xb = xc + START; vb = 0; fell = false; sE.clear(); };
    const vS = c.slider({ label: S.v, unit: c.t('м/с', 'm/s'), min: 0.5, max: 2, step: 0.1, value: v, onInput: (x) => { v = x; reset(); } });
    const tS = c.slider({ label: S.tb, unit: c.t('с', 's'), min: 0.05, max: 1, step: 0.05, value: tb, onInput: (x) => { tb = x; reset(); } });
    const mS = c.select<string>({ label: S.mat, options: [{ value: '0', text: S.rough }, { value: '1', text: S.smooth }], value: '0', onChange: (x) => { mi = Number(x); reset(); } });
    const gB = c.button(S.go, () => { reset(); state = 'run'; vc = v; vb = v; });
    const sE = c.entry({ label: S.s, unit: c.t('см', 'cm') });
    type Row = { m: number; v: number; t: number; s: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = sE.read();
      if (a === null || state !== 'done' || fell) { c.msg.say(fell ? S.fell : S.need); return; }
      const s = slip(v, tb, MATS[mi].mu) * 100, ok = Math.abs(a - s) <= 0.6 + kit.slack(s);
      table.add({ m: mi, v, t: tb, s: a, ok });
      const pts = series[mi].points; pts.push([tb, a]); pts.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(s, 1)));
      c.result({ mu: MATS[mi].mu, v, t: tb, s_cm: a });
    }, 'pri');
    c.panel(c.group('', vS.el, tS.el, mS.el, c.acts(gB)), c.group('', sE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => (r.m ? S.smooth : S.rough) },
      { head: S.col.v, cell: (r) => c.n(r.v, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.a, cell: (r) => c.n(braking(r.v, r.t), 1) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: c.t('s, см', 's, cm'), x: [0, 1], y: [0, 35], legend: true });
    const series = [chart.add({ name: S.rough, color: '#2b8a3e', points: [], dots: true }), chart.add({ name: S.smooth, color: '#2f6fdf', points: [], dots: true })];
    reset();

    const step = (h: number) => {
      const af = maxFrictionDecel(MATS[mi].mu);
      let ac = 0;
      if (xc >= BRAKE_X && vc > 0) { ac = -braking(v, tb); vc = Math.max(0, vc + ac * h); if (vc === 0) ac = 0; }
      xc += vc * h;
      const vr = vb - vc;
      if (Math.abs(vr) < 1e-6 && Math.abs(ac) <= af) vb = vc;
      else { const nb = vb - Math.sign(vr) * af * h; vb = Math.sign(nb - vc) !== Math.sign(vr) ? vc : nb; }
      xb += vb * h;
      if (xb - xc + BLK > LEN + 0.02) fell = true;
    };
    c.view3d(() => ({ v, tb, mi, state, xc, xb, vc, vb, fell }));
    c.loop((dt) => {
      if (state === 'run') {
        for (let i = 0; i < 40; i++) step((dt * 0.35) / 40);
        if ((xc >= BRAKE_X && vc === 0 && Math.abs(vb - vc) < 1e-6) || fell) {
          state = 'done';
          if (fell) c.msg.say(S.fell); else if (slip(v, tb, MATS[mi].mu) < 1e-6) c.msg.say(S.none);
        }
      }
      st.begin();
      const X = (m: number) => 40 + m * PXM, Y = 240;
      kit.line(ctx, 20, Y + 18, W - 20, Y + 18, D.line, 2);
      kit.line(ctx, X(BRAKE_X + LEN), Y + 18, X(BRAKE_X + LEN), Y - 70, D.red, 1.5, [5, 4]);
      kit.txt(ctx, c.t('тежеу басталады', 'braking starts'), X(BRAKE_X + LEN), Y - 80, { size: 11, color: D.red });
      // trolley: xc is its back end
      const L = LEN * PXM;
      const drawCart = () => {
        kit.box(ctx, X(xc), Y - 14, L, 18, '#dee2e6', D.line, 3);
        kit.box(ctx, X(xc), Y - 24, L, 10, mi ? '#e9ecef' : '#5c5f66', D.line, 2);
        kit.circle(ctx, X(xc) + 22, Y + 9, 9, '#495057', '#212529');
        kit.circle(ctx, X(xc) + L - 22, Y + 9, 9, '#495057', '#212529');
        kit.scale(ctx, { x: X(xc), y: Y - 4, from: 0, to: 40, px: PXM / 100, minor: 1, major: 10, side: 1, tick: 7, size: 9 });
        const bx = fell ? X(xc) + L + 4 : X(xb);
        kit.box(ctx, bx, Y - 24 - 26, BLK * PXM, 26, '#c8964f', D.woodDark, 2);
        // start mark of the block's back edge on the trolley
        kit.line(ctx, X(xc + START), Y - 24, X(xc + START), Y - 56, D.ac, 1.5, [3, 3]);
      };
      drawCart();
      if (state === 'done' && !fell) kit.inset(ctx, [X(xc) + 4, Y - 64, L - 4, 66], [430, 20, 440, 130], drawCart, S.zoom);
      kit.txt(ctx, `a = v/t = ${c.n(braking(v, tb), 1)} ${c.t('м/с²', 'm/s²')}    μg = ${c.n(maxFrictionDecel(MATS[mi].mu), 1)} ${c.t('м/с²', 'm/s²')}`, 20, 30, { align: 'left', size: 13, weight: 600 });
      kit.txt(ctx, c.t(`Жылжымайтын ең қысқа уақыт: ${c.n(safeTime(v, MATS[mi].mu), 2)} с`, `Shortest time with no slide: ${c.n(safeTime(v, MATS[mi].mu), 2)} s`), 20, 54, { align: 'left', size: 12, color: D.mute });
    });
    c.msg.say(c.t('Мәндерді таңдап, «Жіберу» батырмасын басыңыз.', 'Choose the values and press "Start".'));
  },
});
