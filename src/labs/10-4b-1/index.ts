/** 10.4B-1 Electromagnetic induction: the EMF in a coil is proportional to the rate of change of the magnetic flux through it. */
import * as kit from '../../kit';
import { N1, I_MAX, flux, emf, fieldIn } from './physics';
import { dial, dialSpot, meter, wire } from '../_lib/B-circuit';
import { coilSide, tag } from '../_lib/K-mag';
import { zoom } from '../_lib/QA-A';
import { panel, axes, plotPts, type Win } from '../_lib/QA-K';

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
const SPAN = 8, AM = { x: 200, y: 236, w: 170, h: 140 };
const WI: Win = { x: 504, y: 338, w: 360, h: 36, x0: -SPAN, x1: 0, y0: 0, y1: 3 }, WE: Win = { ...WI, y: 410, h: 34, y0: -10, y1: 10 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ішінде екінші реттік катушкасы бар ұзын катушка, ток көзі, амперметр және милливольтметр', N: 'Орам саны N₂', r: 'Токтың өзгеру жылдамдығы ΔI/Δt', up: 'Токты арттыру', down: 'Токты азайту', e: 'ЭҚК ε (модулі)', need: 'Алдымен токты арттырыңыз немесе азайтыңыз, сосын ε мәнін жазыңыз.', busy: 'Ток әлі өзгеріп жатыр. Ол тоқтағанша күтіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. |ε| = ${v} мВ.`, src: 'Ток көзі', zoom: 'Ұлғайтқыш', prim: 'Бірінші реттік катушка', sec: 'Екінші реттік', plot: 'Ток I(t) және ЭҚК ε(t)', now: 'қазір', col: { n: '№', N: 'N₂', r: 'ΔI/Δt, А/с', f: 'ΔΦ/Δt, мкВб/с', d: 'Ток', e: '|ε|, мВ', k: '|ε|/(N₂·ΔΦ/Δt)', ch: 'Тексеру' }, rise: 'өседі', fall: 'кемиді', chart: 'ЭҚК-тің токтың өзгеру жылдамдығына тәуелділігі', As: 'А/с', mV: 'мВ', A: 'А' },
      { scene: 'A long coil with a secondary coil inside, a power supply, an ammeter and a millivoltmeter', N: 'Number of turns N₂', r: 'Rate of change of current ΔI/Δt', up: 'Increase I', down: 'Decrease I', e: 'EMF ε (size)', need: 'First increase or decrease the current, then enter ε.', busy: 'The current is still changing. Wait until it stops.', ok: 'Correct!', bad: (v: string) => `Wrong. |ε| = ${v} mV.`, src: 'Power supply', zoom: 'Magnifier', prim: 'Primary coil', sec: 'Secondary', plot: 'Current I(t) and EMF ε(t)', now: 'now', col: { n: 'No.', N: 'N₂', r: 'ΔI/Δt, A/s', f: 'ΔΦ/Δt, μWb/s', d: 'Current', e: '|ε|, mV', k: '|ε|/(N₂·ΔΦ/Δt)', ch: 'Check' }, rise: 'rises', fall: 'falls', chart: 'EMF against the rate of change of the current', As: 'A/s', mV: 'mV', A: 'A' },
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
      const si = NS.indexOf(run.N), s = series[si]; s.points.push([run.rate, Math.abs(a)]); s.points.sort((p, q) => p[0] - q[0]);
      if (!theo[si].points.length) theo[si].points.push([0, 0], [3, Math.abs(emf(run.N, 3)) * 1e3]);
      chart.draw();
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
    const theo = NS.map((_, i) => chart.add({ name: '', color: COLS[i], points: [], dash: [5, 4] }));
    const series = NS.map((n, i) => chart.add({ name: `N₂ = ${n}`, color: COLS[i], points: [], dots: true }));

    const mvPic = () => dial(ctx, MV, eNow * 1e3, RNG, { letter: S.mV, unit: S.mV, lang: c.lang });
    c.view3d(() => ({ N2: NS[ni], I, e: eNow, rate }));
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
      // primary solenoid (cut-away) with the secondary coil inside; arrows show its field
      const k = I / I_MAX;
      coilSide(ctx, 40, 70, 400, 100, 44, '#b5651d', 'rgba(240,226,200,0.5)');
      for (const dy of [-34, 34]) kit.arrow(ctx, 60, 120 + dy, 90 + 320 * k, 120 + dy, `rgba(29,43,216,${0.12 + 0.7 * k})`, 1.8, 9);
      coilSide(ctx, 170, 96, 140, 48, 14, '#2f6fdf', 'rgba(225,233,252,0.95)');
      kit.txt(ctx, `${S.prim}, N₁ = ${N1}`, 240, 52, { size: 12, weight: 600 });
      kit.txt(ctx, `${S.sec}: N₂ = ${NS[ni]}`, 240, 192, { size: 12, color: '#2f6fdf', weight: 600 });
      tag(ctx, `B = ${c.n(fieldIn(I) * 1e3, 1)} ${c.t('мТл', 'mT')}`, 458, 120, D.ac, 12);
      // secondary leads to the millivoltmeter terminals
      wire(ctx, [[214, 96], [214, 30], [626, 30], [626, MV.y + MV.h - 13], [MV.x + 24, MV.y + MV.h - 13]], '#2f6fdf', 2);
      wire(ctx, [[266, 96], [266, 40], [616, 40], [616, MV.y + MV.h + 6], [MV.x + MV.w - 24, MV.y + MV.h + 6], [MV.x + MV.w - 24, MV.y + MV.h - 13]], '#2f6fdf', 2);
      // supply and ammeter in series with the primary
      kit.box(ctx, 24, 236, 150, 70, '#e9eaee', D.line, 6);
      kit.txt(ctx, S.src, 99, 252, { size: 11, color: D.mute });
      kit.txt(ctx, target === null ? '—' : run && run.dir > 0 ? '↗' : '↘', 99, 276, { size: 18, weight: 700, color: D.red });
      kit.txt(ctx, `ΔI/Δt = ${c.n(rate, 1)} ${S.As}`, 99, 296, { size: 11, color: D.ink });
      meter(ctx, AM, I, { max: 3, minor: 0.1, major: 0.5, digits: 1 }, { letter: 'A', unit: S.A, lang: c.lang });
      wire(ctx, [[44, 170], [44, 236]]);
      wire(ctx, [[99, 306], [99, 400], [AM.x + 24, 400], [AM.x + 24, AM.y + AM.h - 13]]);
      wire(ctx, [[AM.x + AM.w - 24, AM.y + AM.h - 13], [AM.x + AM.w - 24, 400], [436, 400], [436, 170]]);
      // millivoltmeter with the memory mark and the magnifier
      mvPic();
      for (const X of [MV.x + 24, MV.x + MV.w - 24]) kit.circle(ctx, X, MV.y + MV.h - 13, 5, '#c9ccd3', D.ink, 1.2);
      if (mark !== null) {
        const sp = dialSpot(MV, mark * 1e3, RNG);
        kit.circle(ctx, sp[0] + 34, sp[1] + 16, 4, D.ac, null);
      }
      zoom(ctx, dialSpot(MV, eNow * 1e3, RNG), [640, 232, 240, 70], mvPic, S.zoom);
      // data logger: I(t) and ε(t) over the last 8 s
      panel(ctx, 460, 304, 420, 170, S.plot);
      axes(ctx, { ...WI }, { xl: '', yl: `I, ${S.A}`, lang: c.lang, dx: 2, dy: 1.5 });
      axes(ctx, { ...WE }, { xl: `t, ${c.t('с', 's')}`, yl: `ε, ${S.mV}`, lang: c.lang, dx: 2, dy: 10 });
      const n = hist.length, at = (i: number) => -((n - 1 - i) * 0.05);
      plotPts(ctx, WI, hist.map((h, i) => [at(i), h[0]] as [number, number]), D.red, 2);
      plotPts(ctx, WE, hist.map((h, i) => [at(i), h[1] * 1e3] as [number, number]), D.green, 2);
    });
    c.msg.say(c.t('Орам санын және жылдамдықты таңдап, «Токты арттыру» батырмасын басыңыз.', 'Choose the number of turns and the rate, then press "Increase I".'));
  },
});
