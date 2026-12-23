/** 8.6-9 Faraday's experiment: push a magnet into a coil and read the largest deflection of a galvanometer. */
import * as kit from '../../kit';
import { current, linkage, LENGTH, RADIUS } from './physics';
import { drawBar, drag } from '../_lib/C-magnet';
import * as B from '../_lib/B-circuit';
import { zoom } from '../_lib/QA-A';
import * as K from '../_lib/QA-K';
import { solenoid, peakMark, terminals } from '../_lib/QA-R';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электромагниттік индукция құбылысын зерттеу: индукциялық токтың пайда болу шартын, бағытын және оның шамасы магниттің қозғалыс жылдамдығы мен катушканың орам санына қалай тәуелді екенін анықтау.',
    equipment: ['Орам саны әртүрлі катушкалар ($100$, $200$, $400$ орам)', 'Жолақ магнит', 'Нөлі ортада тұрған гальванометр (микроамперметр)', 'Жалғағыш сымдар'],
    theory: [
      'Тұйық контурды тесіп өтетін магнит ағыны өзгергенде контурда индукциялық ток пайда болады. Бұл құбылысты $1831$ жылы М. Фарадей ашқан.',
      'Индукцияның ЭҚК-і ағынның өзгеру жылдамдығына пропорционал: $$ε = N {ΔΦ}/{Δt}$$ мұндағы $N$ — катушканың орам саны. Индукциялық ток: $I = ε/R$.',
      'Магнит неғұрлым жылдам қозғалса, ағын соғұрлым тез өзгереді және ток күшейеді. Магнитті енгізгенде және шығарғанда, сондай-ақ полюсін ауыстырғанда ток бағыты өзгереді (Ленц ережесі). Магнит қозғалмаса, ток болмайды.',
    ],
    steps: [
      'Магнитті тінтуірмен катушкаға енгізіп, шығарып көріңіз. Гальванометр тілі қай жағдайда және қай жаққа ауытқитынын байқаңыз.',
      'Орам санын $N$ және жылдамдықты $v$ таңдап, «Енгізу» батырмасын басыңыз. Магнит катушкаға тұрақты жылдамдықпен енеді.',
      'Көк белгі гальванометр тілінің ең үлкен ауытқуын сақтайды. Токтың ең үлкен мәнін $I_{max}$ гальванометрден (ұлғайтқыштан) оқып, кестеге жазыңыз. Экрандағы $I(t)$ графигінен ток импульсінің пішінін қараңыз.',
      'Жылдамдықты және орам санын өзгертіп, өлшеуді қайталаңыз. $I_{max}(v)$ графигін салыңыз.',
    ],
    questions: [
      'Қандай жағдайда катушкада индукциялық ток пайда болады?',
      'Индукциялық токтың бағыты неге тәуелді?',
      'Ток магниттің жылдамдығына қалай тәуелді? Графиктен не байқадыңыз?',
      'Орам санын екі есе арттырғанда ток неше есе өзгерді? Неге дәл екі есе емес?',
    ],
  },
  en: {
    aim: 'To study electromagnetic induction: to find when an induced current appears, which way it flows, and how its size depends on the speed of the magnet and the number of turns of the coil.',
    equipment: ['Coils with different numbers of turns ($100$, $200$, $400$)', 'A bar magnet', 'A centre-zero galvanometer (microammeter)', 'Connecting wires'],
    theory: [
      'When the magnetic flux through a closed circuit changes, an induced current flows in it. M. Faraday discovered this in $1831$.',
      'The induced EMF is proportional to the rate of change of the flux: $$ε = N {ΔΦ}/{Δt}$$ where $N$ is the number of turns of the coil. The induced current is $I = ε/R$.',
      'The faster the magnet moves, the faster the flux changes and the larger the current. The current reverses when the magnet goes in instead of out, or when the other pole leads (Lenz’s rule). A magnet at rest gives no current.',
    ],
    steps: [
      'Drag the magnet into the coil and out again with the mouse. Notice when the galvanometer needle moves and which way.',
      'Choose the number of turns $N$ and the speed $v$, and press "Push in". The magnet enters the coil at a steady speed.',
      'The blue mark keeps the largest deflection of the needle. Read the largest current $I_{max}$ on the galvanometer (use the magnifier) and enter it. Look at the shape of the current pulse on the $I(t)$ graph on the screen.',
      'Change the speed and the number of turns and repeat. Plot $I_{max}(v)$.',
    ],
    questions: [
      'When does an induced current flow in the coil?',
      'What does the direction of the induced current depend on?',
      'How does the current depend on the speed of the magnet? What does the graph show?',
      'How many times larger was the current with twice as many turns? Why not exactly twice?',
    ],
  },
};

const W = 900, H = 460, CX = 470, CY = 118, PX = 1400, X0 = -0.25;
const NS = [100, 200, 400], COLS = ['#2f6fdf', '#2b8a3e', '#d9822b'];
const GM: B.MeterGeo = { x: 636, y: 112, w: 244, h: 180 };
const GR: B.Range = { min: -200, max: 200, minor: 10, major: 100 };
const ZM: [number, number, number, number] = [636, 326, 244, 104];
const WIN: K.Win = { x: 74, y: 286, w: 500, h: 132, x0: 0, x1: 1, y0: -100, y1: 100 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Катушка, рельстегі жолақ магнит, нөлі ортада тұрған гальванометр және ток күшінің уақытқа тәуелділік графигі', N: 'Орам саны N', v: 'Жылдамдық v', pole: 'Катушкаға қараған полюс', poles: { N: 'Солтүстік (N)', S: 'Оңтүстік (S)' }, push: 'Енгізу', pull: 'Шығару', I: 'Ең үлкен ток Imax', need: 'Алдымен батырмамен магнитті енгізіңіз немесе шығарыңыз, сосын Imax мәнін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Imax = ${v} мкА.`, dragged: 'Тінтуірмен қозғағанда жылдамдық белгісіз. Өлшеу үшін батырманы қолданыңыз.', still: 'Магнит тыныштықта: ағын өзгермейді, ток жоқ.', galv: 'Гальванометр', ins: 'енгізу', outs: 'шығару', right: 'оңға', left: 'солға', col: { n: '№', N: 'N', v: 'v, м/с', m: 'Қозғалыс', p: 'Полюс', d: 'Ауытқу', I: 'Imax, мкА', ch: 'Тексеру' }, chart: 'Индукциялық токтың магнит жылдамдығына тәуелділігі', ms: 'м/с', uA: 'мкА', flux: 'Ілініс ағыны NΦ', mWb: 'мВб', zoom: 'Ұлғайтқыш', it: 'Индукциялық ток I(t)', ta: 't, с', ia: 'I, мкА', rail: 'Магнитті тінтуірмен сүйреуге болады', coilW: 'Катушка' },
      { scene: 'A coil, a bar magnet on a rail, a centre-zero galvanometer and a graph of the current against time', N: 'Number of turns N', v: 'Speed v', pole: 'Pole facing the coil', poles: { N: 'North (N)', S: 'South (S)' }, push: 'Push in', pull: 'Pull out', I: 'Largest current Imax', need: 'First push the magnet in or pull it out with the buttons, then enter Imax.', ok: 'Correct!', bad: (v: string) => `Wrong. Imax = ${v} μA.`, dragged: 'When you drag with the mouse the speed is unknown. Use the buttons to measure.', still: 'The magnet is at rest: the flux does not change, no current.', galv: 'Galvanometer', ins: 'in', outs: 'out', right: 'right', left: 'left', col: { n: 'No.', N: 'N', v: 'v, m/s', m: 'Motion', p: 'Pole', d: 'Deflection', I: 'Imax, μA', ch: 'Check' }, chart: 'Induced current against the speed of the magnet', ms: 'm/s', uA: 'μA', flux: 'Flux linkage NΦ', mWb: 'mWb', zoom: 'Magnifier', it: 'Induced current I(t)', ta: 't, s', ia: 'I, μA', rail: 'You can drag the magnet with the mouse', coilW: 'Coil' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ni = 1, v = 0.3, pole: 1 | -1 = 1, x = X0, target: number | null = null, I = 0, peak = 0, vNow = 0, quiet = 0, tRun = 0;
    let run: { N: number; v: number; pole: 1 | -1; dir: 1 | -1 } | null = null, dragX: number | null = null;
    let trace: [number, number][] = [];
    const N = () => NS[ni];
    const nS = c.select<string>({ label: S.N, options: NS.map((n, i) => ({ value: String(i), text: String(n) })), value: '1', onChange: (val) => { ni = Number(val); run = null; peak = 0; } });
    const vS = c.slider({ label: S.v, unit: S.ms, min: 0.1, max: 0.6, step: 0.05, value: 0.3, digits: 2, onInput: (val) => { v = val; } });
    const pS = c.select<'N' | 'S'>({ label: S.pole, options: (['N', 'S'] as const).map((p) => ({ value: p, text: S.poles[p] })), value: 'N', onChange: (val) => { pole = val === 'N' ? 1 : -1; run = null; peak = 0; } });
    const go = (to: number) => {
      if (target !== null || Math.abs(to - x) < 1e-6) return;
      dragX = null; target = to; peak = 0; trace = [[0, 0]]; tRun = 0;
      run = { N: N(), v, pole, dir: to > x ? 1 : -1 }; iE.clear();
    };
    const pushB = c.button(S.push, () => go(0));
    const pullB = c.button(S.pull, () => go(X0));
    const iE = c.entry({ label: S.I, unit: S.uA });
    type Row = { N: number; v: number; dir: 1 | -1; pole: 1 | -1; sign: number; I: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = iE.read();
      if (a === null || !run || target !== null) { c.msg.say(run ? S.need : S.dragged); return; }
      const tru = Math.abs(peak) * 1e6, ok = B.readOk(Math.abs(a), tru, GR.minor);
      table.add({ N: run.N, v: run.v, dir: run.dir, pole: run.pole, sign: Math.sign(peak), I: Math.abs(a), ok });
      const s = series[NS.indexOf(run.N)];
      s.points.push([run.v, Math.abs(a)]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(tru, 1), 0)));
      c.result({ turns: run.N, v_m_s: run.v, Imax_uA: Math.abs(a) });
    }, 'pri');
    c.panel(c.group('', nS.el, vS.el, pS.el, c.acts(pushB, pullB)), c.group('', iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.v, cell: (r) => c.n(r.v, 2) },
      { head: S.col.m, cell: (r) => (r.dir > 0 ? S.ins : S.outs) },
      { head: S.col.p, cell: (r) => (r.pole > 0 ? 'N' : 'S') },
      { head: S.col.d, cell: (r) => (r.sign > 0 ? S.right : S.left) },
      { head: S.col.I, cell: (r) => c.n(r.I, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('v, м/с', 'v, m/s'), yLabel: c.t('Imax, мкА', 'Imax, μA'), x: [0, 0.6], y: [0, 200], legend: true });
    const series = NS.map((n, i) => chart.add({ name: `N = ${n}`, color: COLS[i], points: [], dots: true }));
    const mx = () => CX + x * PX;
    drag(st, (px, py) => target === null && Math.abs(px - mx()) < 55 && Math.abs(py - CY) < 22, (px) => {
      if (dragX === null) { peak = 0; run = null; trace = [[0, 0]]; tRun = 0; }
      dragX = kit.clamp((px - CX) / PX, X0, 0.25);
    }, () => { dragX = null; });

    const L = LENGTH * PX, RC = RADIUS * PX + 10;
    c.view3d(() => ({ N: N(), v, pole, x, I, peak }));
    c.loop((dt) => {
      const x0 = x, sub = 10;
      if (dt > 0) {
        for (let k = 1; k <= sub; k++) {
          let xn = x;
          if (target !== null) { const d = target - x; xn = Math.abs(d) <= (v * dt) / sub ? target : x + Math.sign(d) * (v * dt) / sub; }
          else if (dragX !== null) xn = x + (dragX - x) * Math.min(1, (k / sub) * 0.5);
          const vel = (xn - x) / (dt / sub);
          x = xn;
          const i = current(N(), x, vel, pole);
          if (Math.abs(i) > Math.abs(peak)) peak = i;
          if (k === sub) I = i;
        }
        vNow = (x - x0) / dt;
        if (target !== null && x === target) target = null;
        if (trace.length && (target !== null || dragX !== null || quiet < 0.5) && tRun < 6) { tRun += dt; trace.push([tRun, I * 1e6]); }
      }
      quiet = Math.abs(vNow) < 1e-4 ? quiet + dt : 0;
      st.begin();
      // bench with a rail and a centimetre scale measured from the coil centre
      kit.box(ctx, 20, CY + RC + 6, 600, 14, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: CX - 25 * 14, y: CY + RC + 6, from: -25, to: 10, px: 14, minor: 1, major: 5, side: -1, tick: 6, size: 9, fmt: (q) => String(Math.round(q)) });
      kit.txt(ctx, c.t('x, см', 'x, cm'), 612, CY + RC + 36, { size: 10, color: D.mute, align: 'right' });
      solenoid(ctx, CX, CY, L, RC, N() / 12.5, 'back');
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
      drawBar(ctx, mx(), CY, 98, 24, pole > 0 ? 0 : Math.PI);
      ctx.restore();
      solenoid(ctx, CX, CY, L, RC, N() / 12.5, 'front');
      kit.txt(ctx, `${S.coilW}, N = ${N()}`, CX, CY - RC - 14, { size: 13, weight: 600 });
      if (target !== null) kit.arrow(ctx, mx() - (run && run.dir > 0 ? 70 : -70), CY - 30, mx() - (run && run.dir > 0 ? 30 : -30), CY - 30, D.ac, 2.5);
      // leads from the coil ends to the galvanometer terminals
      const [tl, tr] = terminals(GM);
      B.wire(ctx, [[CX - L / 2, CY + RC], [CX - L / 2, CY + RC + 4]], '#b5651d', 2);
      B.wire(ctx, [[CX - L / 2 - 6, CY + RC + 2], [CX - L / 2 - 6, 244], [604, 244], [604, 306], [tl[0], 306], [tl[0], tl[1]]], '#c0392b', 2);
      B.wire(ctx, [[CX + L / 2 + 6, CY + RC + 2], [CX + L / 2 + 6, 232], [892, 232], [892, 306], [tr[0], 306], [tr[0], tr[1]]], '#2c2f36', 2);
      kit.circle(ctx, CX - L / 2 - 6, CY + RC + 2, 3, D.ink, null); kit.circle(ctx, CX + L / 2 + 6, CY + RC + 2, 3, D.ink, null);
      // galvanometer, its peak mark and the magnifier on the needle
      const shown = I * 1e6;
      const face = () => { B.dial(ctx, GM, shown, GR, { letter: 'G', unit: S.uA, lang: c.lang }); if (peak !== 0) peakMark(ctx, GM, peak * 1e6, GR); };
      face();
      zoom(ctx, B.dialSpot(GM, Math.abs(peak) > Math.abs(I) ? peak * 1e6 : shown, GR), ZM, face, S.zoom);
      kit.txt(ctx, S.galv, GM.x + GM.w / 2, GM.y - 10, { size: 12, color: D.mute });
      // readouts and the current pulse I(t)
      kit.txt(ctx, `v = ${c.n(Math.abs(vNow), 2)} ${S.ms}`, 24, 26, { size: 13, align: 'left' });
      kit.txt(ctx, `${S.flux} = ${c.n(linkage(N(), x) * 1e3, 2)} ${S.mWb}`, 24, 48, { size: 13, align: 'left' });
      kit.txt(ctx, quiet > 0.6 ? S.still : S.rail, 620, 26, { size: 11, align: 'right', color: D.mute });
      const top = Math.max(25, ...trace.map((p) => Math.abs(p[1]))) * 1.15, yt = K.niceStep(top, 2);
      const tEnd = Math.max(0.5, Math.ceil((trace.length ? trace[trace.length - 1][0] : 0.5) / 0.5) * 0.5);
      const win = { ...WIN, x1: tEnd, y0: -Math.ceil(top / yt) * yt, y1: Math.ceil(top / yt) * yt };
      K.axes(ctx, win, { xl: S.ta, yl: S.ia, lang: c.lang, dy: yt, dx: K.niceStep(tEnd, 5) });
      K.plotPts(ctx, win, trace, D.red, 2);
      kit.txt(ctx, S.it, WIN.x + WIN.w, WIN.y - 9, { size: 11, align: 'right', color: D.mute });
    });
    c.msg.say(c.t('Магнитті тінтуірмен катушкаға енгізіп көріңіз немесе «Енгізу» батырмасын басыңыз.', 'Drag the magnet into the coil, or press "Push in".'));
  },
});
