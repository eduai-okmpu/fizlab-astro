/** 8.6-9 Faraday's experiment: push a magnet into a coil and read the largest deflection of a galvanometer. */
import * as kit from '../../kit';
import { current, linkage, LENGTH, RADIUS } from './physics';
import { drawBar, dialMeter, drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электромагниттік индукция құбылысын зерттеу: индукциялық токтың пайда болу шартын, бағытын және оның шамасы магниттің қозғалыс жылдамдығы мен катушканың орам санына қалай тәуелді екенін анықтау.',
    equipment: ['Орам саны әр түрлі катушкалар ($100$, $200$, $400$ орам)', 'Жолақ магнит', 'Нөлі ортада тұрған гальванометр (микроамперметр)', 'Жалғағыш сымдар'],
    theory: [
      'Тұйық контурды тесіп өтетін магнит ағыны өзгергенде контурда индукциялық ток пайда болады. Бұл құбылысты $1831$ жылы М. Фарадей ашқан.',
      'Индукцияның ЭҚК-і ағынның өзгеру жылдамдығына пропорционал: $$ε = N {ΔΦ}/{Δt}$$ мұндағы $N$ — катушканың орам саны. Индукциялық ток: $I = ε/R$.',
      'Магнит неғұрлым жылдам қозғалса, ағын соғұрлым тез өзгереді және ток күшейеді. Магнитті енгізгенде және шығарғанда, сондай-ақ полюсін ауыстырғанда ток бағыты өзгереді (Ленц ережесі). Магнит қозғалмаса, ток болмайды.',
    ],
    steps: [
      'Магнитті тышқанмен катушкаға енгізіп, шығарып көріңіз. Гальванометр тілі қай жағдайда және қай жаққа ауытқитынын байқаңыз.',
      'Орам санын $N$ және жылдамдықты $v$ таңдап, «Енгізу» батырмасын басыңыз. Магнит катушкаға тұрақты жылдамдықпен енеді.',
      'Көк белгі гальванометр тілінің ең үлкен ауытқуын сақтайды. Токтың ең үлкен мәнін $I_{max}$ оқып, кестеге жазыңыз.',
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
      'The blue mark keeps the largest deflection of the needle. Read the largest current $I_{max}$ and enter it.',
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

const W = 900, H = 460, CX = 430, CY = 150, PX = 1400, X0 = -0.25;
const NS = [100, 200, 400], COLS = ['#2f6fdf', '#2b8a3e', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Катушка, жолақ магнит және нөлі ортада тұрған гальванометр', N: 'Орам саны N', v: 'Жылдамдық v', pole: 'Катушкаға қараған полюс', poles: { N: 'Солтүстік (N)', S: 'Оңтүстік (S)' }, push: 'Енгізу', pull: 'Шығару', I: 'Ең үлкен ток Imax', need: 'Алдымен батырмамен магнитті енгізіңіз немесе шығарыңыз, сосын Imax мәнін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Imax = ${v} мкА.`, dragged: 'Тышқанмен қозғағанда жылдамдық белгісіз. Өлшеу үшін батырманы қолданыңыз.', still: 'Магнит тыныштықта: ағын өзгермейді, ток жоқ.', galv: 'Гальванометр', ins: 'енгізу', outs: 'шығару', right: 'оңға', left: 'солға', col: { n: '№', N: 'N', v: 'v, м/с', m: 'Қозғалыс', p: 'Полюс', d: 'Ауытқу', I: 'Imax, мкА', ch: 'Тексеру' }, chart: 'Индукциялық токтың магнит жылдамдығына тәуелділігі', ms: 'м/с', uA: 'мкА', flux: 'Ілініс ағыны NΦ', mWb: 'мВб' },
      { scene: 'A coil, a bar magnet and a centre-zero galvanometer', N: 'Number of turns N', v: 'Speed v', pole: 'Pole facing the coil', poles: { N: 'North (N)', S: 'South (S)' }, push: 'Push in', pull: 'Pull out', I: 'Largest current Imax', need: 'First push the magnet in or pull it out with the buttons, then enter Imax.', ok: 'Correct!', bad: (v: string) => `Wrong. Imax = ${v} μA.`, dragged: 'When you drag with the mouse the speed is unknown. Use the buttons to measure.', still: 'The magnet is at rest: the flux does not change, no current.', galv: 'Galvanometer', ins: 'in', outs: 'out', right: 'right', left: 'left', col: { n: 'No.', N: 'N', v: 'v, m/s', m: 'Motion', p: 'Pole', d: 'Deflection', I: 'Imax, μA', ch: 'Check' }, chart: 'Induced current against the speed of the magnet', ms: 'm/s', uA: 'μA', flux: 'Flux linkage NΦ', mWb: 'mWb' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ni = 1, v = 0.3, pole: 1 | -1 = 1, x = X0, target: number | null = null, I = 0, peak = 0, vNow = 0, quiet = 0;
    let run: { N: number; v: number; pole: 1 | -1; dir: 1 | -1 } | null = null, dragX: number | null = null;
    const N = () => NS[ni];
    const nS = c.select<string>({ label: S.N, options: NS.map((n, i) => ({ value: String(i), text: String(n) })), value: '1', onChange: (val) => { ni = Number(val); run = null; } });
    const vS = c.slider({ label: S.v, unit: S.ms, min: 0.1, max: 0.6, step: 0.05, value: 0.3, digits: 2, onInput: (val) => { v = val; } });
    const pS = c.select<'N' | 'S'>({ label: S.pole, options: (['N', 'S'] as const).map((p) => ({ value: p, text: S.poles[p] })), value: 'N', onChange: (val) => { pole = val === 'N' ? 1 : -1; run = null; } });
    const go = (to: number) => { if (target !== null) return; dragX = null; target = to; peak = 0; run = { N: N(), v, pole, dir: to > x ? 1 : -1 }; iE.clear(); };
    const pushB = c.button(S.push, () => go(0));
    const pullB = c.button(S.pull, () => go(X0));
    const iE = c.entry({ label: S.I, unit: S.uA });
    type Row = { N: number; v: number; dir: 1 | -1; pole: 1 | -1; sign: number; I: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = iE.read();
      if (a === null || !run || target !== null) { c.msg.say(run ? S.need : S.dragged); return; }
      const tru = Math.abs(peak) * 1e6, ok = Math.abs(Math.abs(a) - tru) <= 5;
      table.add({ N: run.N, v: run.v, dir: run.dir, pole: run.pole, sign: Math.sign(peak), I: Math.abs(a), ok });
      series[NS.indexOf(run.N)].points.push([run.v, Math.abs(a)]); series[NS.indexOf(run.N)].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tru, 0)));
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
      if (dragX === null) { peak = 0; run = null; }
      dragX = kit.clamp((px - CX) / PX, X0, 0.25);
    }, () => { dragX = null; });

    const coil = (front: boolean) => {
      const L = (LENGTH * PX) / 2, R = RADIUS * PX + 8, n = 4 + N() / 25;
      if (!front) {
        kit.box(ctx, CX - L - 6, CY - R - 4, 2 * L + 12, 2 * R + 8, 'rgba(240,226,200,0.6)', D.woodDark, 3);
        return;
      }
      for (let k = 0; k < n; k++) {
        const xk = CX - L + ((k + 0.5) * 2 * L) / n;
        kit.line(ctx, xk - 3, CY - R, xk + 3, CY + R, '#b5651d', N() >= 400 ? 1.6 : 2.2);
      }
      kit.line(ctx, CX - L, CY + R, CX - L, 300, '#b5651d', 2); kit.line(ctx, CX + L, CY + R, CX + L, 260, '#b5651d', 2);
      kit.line(ctx, CX - L, 300, 600, 300, '#333', 2); kit.line(ctx, CX + L, 260, 560, 260, '#333', 2);
      kit.txt(ctx, `N = ${N()}`, CX, CY - R - 16, { size: 13, weight: 600 });
    };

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
      }
      quiet = Math.abs(vNow) < 1e-4 ? quiet + dt : 0;
      st.begin();
      kit.box(ctx, 20, CY + 52, 860, 10, D.table, null, 2);
      coil(false);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
      drawBar(ctx, mx(), CY, 98, 22, pole > 0 ? 0 : Math.PI);
      ctx.restore();
      coil(true);
      const tip = dialMeter(ctx, 700, 340, 110, I * 1e6, { min: -200, max: 200, minor: 10, major: 100, unit: S.uA, lang: c.lang, digits: 0 });
      if (Math.abs(peak) > 0) {
        const a = Math.PI * 1.2 + ((kit.clamp(peak * 1e6, -204, 204) + 200) / 400) * Math.PI * 0.6;
        kit.line(ctx, 700 + Math.cos(a) * 84, 340 + Math.sin(a) * 84, 700 + Math.cos(a) * 112, 340 + Math.sin(a) * 112, D.ac, 3);
      }
      kit.circle(ctx, tip[0], tip[1], 0.1, D.red, null);
      kit.txt(ctx, S.galv, 700, 446, { size: 12, color: D.mute });
      kit.txt(ctx, `v = ${c.n(Math.abs(vNow), 2)} ${S.ms}`, 40, 300, { size: 14, align: 'left' });
      kit.txt(ctx, `${S.flux} = ${c.n(linkage(N(), x) * 1e3, 2)} ${S.mWb}`, 40, 326, { size: 14, align: 'left' });
      if (quiet > 0.6) kit.txt(ctx, S.still, 40, 360, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Магнитті тышқанмен катушкаға енгізіп көріңіз немесе «Енгізу» батырмасын басыңыз.', 'Drag the magnet into the coil, or press "Push in".'));
  },
});
