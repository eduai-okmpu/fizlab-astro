/** 10.4B-1 Electromagnetic induction: the EMF in a coil is proportional to the rate of change of the magnetic flux through it. */
import * as kit from '../../kit';
import { N1, I_MAX, flux, emf, fieldIn } from './physics';
import { dial, dialSpot, meter, wire } from '../_lib/B-circuit';
import { coilSide, tag } from '../_lib/K-mag';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электромагниттік индукция құбылысын зерделеу: индукцияның ЭҚК-і магнит ағынының өзгеру жылдамдығына және катушканың орам санына қалай тәуелді екенін анықтап, Фарадей заңын тексеру.',
    equipment: ['Ұзын бірінші реттік катушка ($N_1 = 800$ орам, ұзындығы $20$ см)', 'Оның ішіндегі екінші реттік катушкалар ($N_2 = 100$, $200$, $400$ орам, радиусы $2$ см)', 'Тогы бірқалыпты өсетін немесе кемитін ток көзі, амперметр', 'Нөлі ортада тұрған милливольтметр'],
    theory: [
      'Тұйық контурды тесіп өтетін магнит ағыны $Φ = B S "cos" α$ өзгергенде, контурда индукцияның ЭҚК-і пайда болады (М. Фарадей, $1831$ ж.).',
      'Фарадей заңы: индукцияның ЭҚК-і ағынның өзгеру жылдамдығына тең, ал минус таңбасы Ленц ережесін білдіреді: $$ε_i = -N {ΔΦ}/{Δt}$$',
      'Ұзын катушканың ішінде $B = μ_0 {N_1 I}/{l}$, сондықтан ток бірқалыпты өзгергенде ағын да бірқалыпты өзгереді: $${ΔΦ}/{Δt} = μ_0 {N_1}/l S {ΔI}/{Δt}$$ Осы кезде ЭҚК тұрақты болады, оны милливольтметрмен өлшеуге болады.',
    ],
    steps: [
      'Екінші реттік катушканың орам санын $N_2$ және токтың өзгеру жылдамдығын ${ΔI}/{Δt}$ таңдаңыз.',
      '«Токты арттыру» батырмасын басыңыз. Ток өскен кезде милливольтметр көрсетуін $ε$ оқыңыз (көк белгі оны сақтайды) және кестеге жазыңыз.',
      '«Токты азайту» батырмасын басып, тілдің қай жаққа ауытқитынын байқаңыз. Ток өзгермегенде ЭҚК бар ма?',
      'Өлшеуді әр түрлі ${ΔI}/{Δt}$ және $N_2$ үшін қайталап, $ε$-ның ${ΔI}/{Δt}$-ға тәуелділік графигін салыңыз.',
    ],
    questions: [
      'Қандай жағдайда екінші реттік катушкада ЭҚК пайда болады?',
      'ЭҚК ағынның өзгеру жылдамдығына қалай тәуелді? Графиктен не байқадыңыз?',
      'Орам санын екі есе арттырғанда ЭҚК қалай өзгерді?',
      'Неге ток өскенде және кемігенде милливольтметр тілі әр жаққа ауытқиды?',
    ],
  },
  en: {
    aim: 'To study electromagnetic induction: to find how the induced EMF depends on the rate of change of the magnetic flux and on the number of turns of the coil, and to check Faraday’s law.',
    equipment: ['A long primary coil ($N_1 = 800$ turns, length $20$ cm)', 'Secondary coils inside it ($N_2 = 100$, $200$, $400$ turns, radius $2$ cm)', 'A power supply whose current rises or falls steadily, an ammeter', 'A centre-zero millivoltmeter'],
    theory: [
      'When the magnetic flux $Φ = B S "cos" α$ through a closed circuit changes, an EMF is induced in it (M. Faraday, $1831$).',
      'Faraday’s law: the induced EMF equals the rate of change of the flux; the minus sign stands for Lenz’s rule: $$ε_i = -N {ΔΦ}/{Δt}$$',
      'Inside a long coil $B = μ_0 {N_1 I}/{l}$, so when the current changes steadily the flux changes steadily too: $${ΔΦ}/{Δt} = μ_0 {N_1}/l S {ΔI}/{Δt}$$ The EMF is then constant and can be read on a millivoltmeter.',
    ],
    steps: [
      'Choose the number of turns $N_2$ of the secondary coil and the rate of change of the current ${ΔI}/{Δt}$.',
      'Press "Increase I". While the current rises, read the millivoltmeter $ε$ (the blue mark keeps it) and record it.',
      'Press "Decrease I" and see which way the needle moves. Is there an EMF while the current does not change?',
      'Repeat for different ${ΔI}/{Δt}$ and $N_2$ and plot $ε$ against ${ΔI}/{Δt}$.',
    ],
    questions: [
      'When is an EMF induced in the secondary coil?',
      'How does the EMF depend on the rate of change of the flux? What does the graph show?',
      'How did the EMF change when the number of turns was doubled?',
      'Why does the needle move one way when the current rises and the other way when it falls?',
    ],
  },
};

const W = 900, H = 480, NS = [100, 200, 400], COLS = ['#2f6fdf', '#2b8a3e', '#d9822b'];
const MV = { x: 640, y: 16, w: 240, h: 180 }, RNG = { min: -10, max: 10, minor: 0.2, major: 2, digits: 0 };
const PLOT = { x: 440, y: 320, w: 440, h: 140 }, SPAN = 8;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ішінде екінші реттік катушкасы бар ұзын катушка, ток көзі, амперметр және милливольтметр', N: 'Орам саны N₂', r: 'Токтың өзгеру жылдамдығы ΔI/Δt', up: 'Токты арттыру', down: 'Токты азайту', e: 'ЭҚК ε (модулі)', need: 'Алдымен токты арттырыңыз немесе азайтыңыз, сосын ε мәнін жазыңыз.', busy: 'Ток әлі өзгеріп жатыр. Ол тоқтағанша күтіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. |ε| = ${v} мВ.`, src: 'Ток көзі', zoom: 'Ұлғайтқыш', prim: 'Бірінші реттік катушка', sec: 'Екінші реттік', plot: 'I(t) — қызыл, ε(t) — жасыл', col: { n: '№', N: 'N₂', r: 'ΔI/Δt, А/с', f: 'ΔΦ/Δt, мкВб/с', d: 'Ток', e: '|ε|, мВ', k: '|ε|/(N₂·ΔΦ/Δt)', ch: 'Тексеру' }, rise: 'өседі', fall: 'кемиді', chart: 'ЭҚК-тің токтың өзгеру жылдамдығына тәуелділігі', As: 'А/с', mV: 'мВ', A: 'А' },
      { scene: 'A long coil with a secondary coil inside, a power supply, an ammeter and a millivoltmeter', N: 'Number of turns N₂', r: 'Rate of change of current ΔI/Δt', up: 'Increase I', down: 'Decrease I', e: 'EMF ε (size)', need: 'First increase or decrease the current, then enter ε.', busy: 'The current is still changing. Wait until it stops.', ok: 'Correct!', bad: (v: string) => `Wrong. |ε| = ${v} mV.`, src: 'Power supply', zoom: 'Magnifier', prim: 'Primary coil', sec: 'Secondary', plot: 'I(t) red, ε(t) green', col: { n: 'No.', N: 'N₂', r: 'ΔI/Δt, A/s', f: 'ΔΦ/Δt, μWb/s', d: 'Current', e: '|ε|, mV', k: '|ε|/(N₂·ΔΦ/Δt)', ch: 'Check' }, rise: 'rises', fall: 'falls', chart: 'EMF against the rate of change of the current', As: 'A/s', mV: 'mV', A: 'A' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ni = 1, rate = 1, I = 0, target: number | null = null, eNow = 0, mark: number | null = null, acc = 0;
    let run: { N: number; rate: number; dir: 1 | -1 } | null = null;
    const hist: [number, number][] = [];
    const nS = c.select<string>({ label: S.N, options: NS.map((n, i) => ({ value: String(i), text: String(n) })), value: '1', onChange: (v) => { ni = Number(v); run = null; mark = null; } });
    const rS = c.slider({ label: S.r, unit: S.As, min: 0.5, max: 3, step: 0.5, value: 1, onInput: (v) => { rate = v; } });
    const go = (to: number) => { if (target !== null || Math.abs(to - I) < 1e-9) return; target = to; run = { N: NS[ni], rate, dir: to > I ? 1 : -1 }; mark = null; eE.clear(); };
    const upB = c.button(S.up, () => go(I_MAX));
    const downB = c.button(S.down, () => go(0));
    const eE = c.entry({ label: S.e, unit: S.mV });
    type Row = { N: number; rate: number; dir: 1 | -1; e: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (target !== null) { c.msg.say(S.busy); return; }
      const a = eE.read();
      if (!run || a === null) { c.msg.say(S.need); return; }
      const tru = Math.abs(emf(run.N, run.rate)) * 1e3, ok = Math.abs(Math.abs(a) - tru) <= RNG.minor / 2 + 1e-6;
      table.add({ N: run.N, rate: run.rate, dir: run.dir, e: Math.abs(a), ok });
      const s = series[NS.indexOf(run.N)]; s.points.push([run.rate, Math.abs(a)]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tru, 2)));
      c.result({ N2: run.N, rate_A_s: run.rate, emf_mV: Math.abs(a) });
    }, 'pri');
    c.panel(c.group('', nS.el, rS.el, c.acts(upB, downB)), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.r, cell: (r) => c.n(r.rate, 1) },
      { head: S.col.d, cell: (r) => (r.dir > 0 ? S.rise : S.fall) },
      { head: S.col.f, cell: (r) => c.n(flux(r.rate) * 1e6, 2) },
      { head: S.col.e, cell: (r) => c.n(r.e, 1) },
      { head: S.col.k, cell: (r) => c.n(r.e / 1e3 / (r.N * flux(r.rate)), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ΔI/Δt, А/с', 'ΔI/Δt, A/s'), yLabel: c.t('|ε|, мВ', '|ε|, mV'), x: [0, 3], y: [0, 8], autoY: true, legend: true });
    const series = NS.map((n, i) => chart.add({ name: `N₂ = ${n}`, color: COLS[i], points: [], dots: true }));

    const mvPic = () => dial(ctx, MV, eNow * 1e3, RNG, { letter: 'mV', unit: S.mV, lang: c.lang });
    c.loop((dt) => {
      let dIdt = 0;
      if (target !== null && dt > 0) {
        const step = Math.min(Math.abs(target - I), rate * dt);
        dIdt = Math.sign(target - I) * rate * (step / (rate * dt));
        I += Math.sign(target - I) * step;
        if (Math.abs(target - I) < 1e-9) { I = target; target = null; }
      }
      eNow = emf(NS[ni], dIdt);
      if (Math.abs(eNow) > 1e-6 && target !== null) mark = eNow;
      acc += dt;
      while (acc >= 0.05) { acc -= 0.05; hist.push([I, eNow]); if (hist.length > SPAN / 0.05) hist.shift(); }
      st.begin();
      // primary solenoid with the secondary coil inside (cut-away)
      const k = I / I_MAX;
      for (const dy of [-22, 0, 22]) kit.arrow(ctx, 70, 160 + dy, 70 + 60 + 300 * k, 160 + dy, `rgba(29,43,216,${0.15 + 0.6 * k})`, 1.6, 8);
      coilSide(ctx, 60, 120, 360, 80, 40, '#b5651d', 'rgba(240,226,200,0.55)');
      coilSide(ctx, 170, 140, 140, 40, 14, '#2f6fdf', 'rgba(225,233,252,0.95)');
      kit.txt(ctx, `${S.prim}, N₁ = ${N1}`, 240, 104, { size: 12, weight: 600 });
      kit.txt(ctx, `${S.sec}: N₂ = ${NS[ni]}`, 240, 222, { size: 12, color: '#2f6fdf', bg: 'rgba(255,255,255,0.85)' });
      tag(ctx, `B = ${c.n(fieldIn(I) * 1e3, 1)} ${c.t('мТл', 'mT')}`, 440, 150, D.ac, 12);
      wire(ctx, [[200, 140], [200, 60], [640, 60]], '#2f6fdf', 2);
      wire(ctx, [[280, 140], [280, 76], [640, 76]], '#2f6fdf', 2);
      // supply and ammeter
      kit.box(ctx, 30, 300, 160, 64, '#e9eaee', D.line, 6);
      kit.txt(ctx, S.src, 110, 318, { size: 11, color: D.mute });
      kit.txt(ctx, target === null ? '—' : run && run.dir > 0 ? '↗' : '↘', 110, 344, { size: 18, weight: 700, color: D.red });
      meter(ctx, { x: 220, y: 290, w: 180, h: 150 }, I, { max: 3, minor: 0.1, major: 0.5, digits: 1 }, { letter: 'A', unit: S.A, lang: c.lang });
      wire(ctx, [[60, 200], [60, 300]]); wire(ctx, [[420, 200], [420, 455], [376, 455], [376, 433]]);
      wire(ctx, [[110, 364], [110, 470], [244, 470], [244, 433]]);
      // millivoltmeter with the memory mark and the magnifier
      mvPic();
      if (mark !== null) {
        const sp = dialSpot(MV, mark * 1e3, RNG);
        kit.circle(ctx, sp[0] + 34, sp[1] + 16, 4, D.ac, null);
      }
      kit.inset(ctx, dialSpot(MV, eNow * 1e3, RNG), [640, 214, 240, 86], mvPic, S.zoom);
      // live plot of I(t) and ε(t)
      kit.box(ctx, PLOT.x, PLOT.y, PLOT.w, PLOT.h, '#fbfbfc', D.rule, 4);
      kit.line(ctx, PLOT.x, PLOT.y + PLOT.h / 2, PLOT.x + PLOT.w, PLOT.y + PLOT.h / 2, D.rule, 1);
      kit.txt(ctx, S.plot, PLOT.x + 8, PLOT.y + 12, { size: 11, color: D.mute, align: 'left' });
      const curves: [string, (h: [number, number]) => number][] = [[D.red, (h) => (h[0] / I_MAX) * 0.45], [D.green, (h) => ((h[1] * 1e3) / 10) * 0.45]];
      if (hist.length > 1) for (const [col, f] of curves) {
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
        hist.forEach((h, i) => { const X = PLOT.x + (i / (SPAN / 0.05)) * PLOT.w, Y = PLOT.y + PLOT.h / 2 - f(h) * PLOT.h; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        ctx.stroke();
      }
    });
    c.msg.say(c.t('Орам санын және жылдамдықты таңдап, «Токты арттыру» батырмасын басыңыз.', 'Choose the number of turns and the rate, then press "Increase I".'));
  },
});
