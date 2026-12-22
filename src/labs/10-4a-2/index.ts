/** 10.4A-2 Current balance: the force of a magnet's field on a straight current-carrying wire, read on an electronic balance. */
import * as kit from '../../kit';
import { MAGNETS, reading, forceFromMass, inductionFrom, ampere } from './physics';
import { meter, wire } from '../_lib/B-circuit';
import { balance, endOn } from '../_lib/K-mag';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Магнит өрісінің тогы бар өткізгішке әсер ету күшін (Ампер күшін) өлшеу, оның ток күші мен өткізгіш ұзындығына тәуелділігін зерттеу және магнит индукциясын анықтау.',
    equipment: ['Электрондық таразы (0,01 г дәлдікпен)', 'Темір өзекке бекітілген тұрақты магниттер', 'Штативке бекітілген қатты мыс сым (өрістегі ұзындығы $2$, $4$, $6$ см)', 'Ток көзі, амперметр, ток бағытын ауыстырғыш'],
    theory: [
      'Магнит өрісіндегі тогы бар өткізгішке Ампер күші әсер етеді: $$F_А = B I L "sin" α$$ мұндағы $α$ — ток бағыты мен $B$ арасындағы бұрыш. Біздің тәжірибеде $α = 90°$.',
      'Күштің бағыты сол қол ережесімен анықталады: $B$ алақанға кіретіндей, төрт саусақ ток бойымен бағытталса, $90°$-қа ашылған бас бармақ күш бағытын көрсетеді.',
      'Ньютонның үшінші заңы бойынша сым магнитке дәл сондай, қарама-қарсы бағытталған күшпен әсер етеді. Сондықтан таразы көрсетуі $Δm$-ге өзгереді: $$F_А = Δm · g$$ Бұдан магнит индукциясы: $$B = {F_А}/{I L}$$',
    ],
    steps: [
      'Магнитті және сымның ұзындығын $L$ таңдаңыз. Ток жоқта таразыны нөлдеңіз.',
      'Ток күшін $I$ орнатып, таразы көрсетуін $Δm$ оқыңыз да, кестеге жазыңыз.',
      'Ток бағытын ауыстырып, көрсеткіштің қалай өзгергенін байқаңыз.',
      'Әр түрлі $I$ және $L$ үшін өлшеуді қайталап, $F(I)$ графигін салыңыз. Кестеден магнит индукциясын $B$ табыңыз.',
    ],
    questions: [
      'Ампер күші ток күшіне қалай тәуелді? График қандай?',
      'Сымның ұзындығын екі есе арттырғанда күш қалай өзгерді?',
      'Неге ток бағытын ауыстырғанда таразы көрсетуі азаяды?',
      'Үш магниттің қайсысының өрісі ең күшті? Индукция мәндерін салыстырыңыз.',
    ],
  },
  en: {
    aim: 'To measure the force of a magnetic field on a current-carrying wire (the Ampère force), to study how it depends on the current and on the length of the wire, and to find the magnetic induction.',
    equipment: ['An electronic balance reading to 0.01 g', 'Permanent magnets on a steel yoke', 'A stiff copper wire on a stand ($2$, $4$ or $6$ cm of it in the field)', 'A power supply, an ammeter and a reversing switch'],
    theory: [
      'A current-carrying wire in a magnetic field feels the Ampère force: $$F_A = B I L "sin" α$$ where $α$ is the angle between the current and $B$. In our experiment $α = 90°$.',
      'The direction of the force is given by the left-hand rule: if $B$ goes into the palm and the four fingers point along the current, the thumb held at $90°$ shows the force.',
      'By Newton’s third law the wire pushes the magnet with an equal and opposite force, so the balance reading changes by $Δm$: $$F_A = Δm · g$$ Hence the magnetic induction is $$B = {F_A}/{I L}$$',
    ],
    steps: [
      'Choose the magnet and the length of the wire $L$. Zero (tare) the balance with no current.',
      'Set the current $I$, read the change of the balance reading $Δm$ and record it.',
      'Reverse the current and see how the reading changes.',
      'Repeat for different $I$ and $L$ and plot $F(I)$. Find the magnetic induction $B$ from the table.',
    ],
    questions: [
      'How does the Ampère force depend on the current? What does the graph look like?',
      'How did the force change when the wire was twice as long?',
      'Why does the balance reading go down when the current is reversed?',
      'Which of the three magnets has the strongest field? Compare the values of the induction.',
    ],
  },
};

const W = 900, H = 470, WX = 330, WY = 268, LS = [0.02, 0.04, 0.06], COLS = ['#2f6fdf', '#2b8a3e', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электрондық таразыдағы магнит, оның саңылауындағы тогы бар сым, ток көзі және амперметр', mag: 'Магнит', L: 'Сымның ұзындығы L', I: 'Ток күші I', rev: 'Ток бағытын ауыстыру', tare: 'Таразыны нөлдеу', m: 'Таразы көрсетуі Δm', need: 'Таразы көрсетуін жазыңыз.', zero: 'Алдымен ток жоқта таразыны нөлдеңіз.', noI: 'Ток жоқ. Ток күшін орнатыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Таразы ${v} г көрсетіп тұр.`, rule: 'Сол қол ережесі', wire: 'сым', fw: 'ток бізге қарай', bw: 'ток бізден әрі', col: { n: '№', m: 'Магнит', L: 'L, см', I: 'I, А', dm: 'Δm, г', F: 'F = Δm·g, мН', B: 'B = F/(IL), мТл', ch: 'Тексеру' }, chart: 'Ампер күшінің ток күшіне тәуелділігі', g: 'г', A: 'А' },
      { scene: 'A magnet on an electronic balance, a current-carrying wire in its gap, a power supply and an ammeter', mag: 'Magnet', L: 'Length of the wire L', I: 'Current I', rev: 'Reverse the current', tare: 'Tare the balance', m: 'Balance reading Δm', need: 'Enter the balance reading.', zero: 'First tare the balance with no current.', noI: 'No current. Set the current.', ok: 'Correct!', bad: (v: string) => `Wrong. The balance shows ${v} g.`, rule: 'Left-hand rule', wire: 'wire', fw: 'current towards us', bw: 'current away from us', col: { n: 'No.', m: 'Magnet', L: 'L, cm', I: 'I, A', dm: 'Δm, g', F: 'F = Δm·g, mN', B: 'B = F/(IL), mT', ch: 'Check' }, chart: 'Ampère force against the current', g: 'g', A: 'A' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, li = 1, I = 0, dir: 1 | -1 = 1, tare = 0, tared = false, shownF = 0;
    const mag = () => MAGNETS[mi], L = () => LS[li];
    const shown = () => reading(mag().B, I, L(), dir, tare);
    const mS = c.select<string>({ label: S.mag, options: MAGNETS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); tared = false; mE.clear(); } });
    const lS = c.select<string>({ label: S.L, options: LS.map((x, i) => ({ value: String(i), text: `${c.n(x * 100, 0)} ${c.t('см', 'cm')}` })), value: '1', onChange: (v) => { li = Number(v); mE.clear(); } });
    const iS = c.slider({ label: S.I, unit: S.A, min: 0, max: 5, step: 0.5, value: 0, onInput: (v) => { I = v; mE.clear(); } });
    const revB = c.button(S.rev, () => { dir = dir > 0 ? -1 : 1; mE.clear(); });
    const tareB = c.button(S.tare, () => { tare = reading(mag().B, I, L(), dir); tared = I === 0; mE.clear(); });
    const mE = c.entry({ label: S.m, unit: S.g });
    type Row = { m: number; L: number; I: number; dm: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!tared) { c.msg.say(S.zero); return; }
      if (I === 0) { c.msg.say(S.noI); return; }
      const a = mE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - shown()) <= 0.006 + kit.slack(shown());
      table.add({ m: mi, L: L(), I, dm: a, ok });
      series[li].points.push([I, forceFromMass(a) * 1000]); series[li].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(shown(), 2)));
      c.result({ magnet: mag().id, L_m: L(), I_A: I, dm_g: a, B_mT: Number((inductionFrom(forceFromMass(a), I, L()) * 1000).toFixed(1)) });
    }, 'pri');
    c.panel(c.group('', mS.el, lS.el, iS.el, c.acts(revB, tareB)), c.group('', mE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MAGNETS[r.m][c.lang] },
      { head: S.col.L, cell: (r) => c.n(r.L * 100, 0) },
      { head: S.col.I, cell: (r) => c.n(r.I, 1) },
      { head: S.col.dm, cell: (r) => c.n(r.dm, 2) },
      { head: S.col.F, cell: (r) => c.n(forceFromMass(r.dm) * 1000, 1) },
      { head: S.col.B, cell: (r) => c.n(inductionFrom(forceFromMass(r.dm), r.I, r.L) * 1000, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('I, А', 'I, A'), yLabel: c.t('F, мН', 'F, mN'), x: [0, 5], y: [0, 20], autoY: true, legend: true });
    const series = LS.map((x, i) => chart.add({ name: `L = ${c.n(x * 100, 0)} ${c.t('см', 'cm')}`, color: COLS[i], points: [], dots: true }));

    c.view3d(() => ({ mag: mag(), L: L(), I, dir, dm: shown() }));
    c.loop((dt) => {
      const F = ampere(mag().B, I, L()) * dir;
      shownF += (F - shownF) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 14, 440, 600, 10, D.table, null, 2);
      // stand and wire holder
      kit.box(ctx, 50, 426, 120, 14, '#8d939e', D.metalDark, 3);
      kit.box(ctx, 104, 40, 10, 386, '#b9bec7', D.metalDark, 2);
      kit.box(ctx, 104, 52, WX - 96, 10, '#b9bec7', D.metalDark, 2);
      kit.box(ctx, WX - 12, 46, 24, 22, '#5c6370', D.ink, 3);
      kit.box(ctx, WX - 4, 68, 8, WY - 78, '#c87533', '#7a3f12', 2);
      // balance and magnet
      balance(ctx, WX, 360, 230, c.n(shown(), 2), S.g);
      kit.box(ctx, WX - 85, 318, 170, 42, '#6f7580', D.ink, 4);
      kit.box(ctx, WX - 85, 214, 26, 106, '#6f7580', D.ink, 4);
      kit.box(ctx, WX + 59, 214, 26, 106, '#6f7580', D.ink, 4);
      kit.box(ctx, WX - 59, 230, 26, 76, '#d64535', D.ink, 2);
      kit.box(ctx, WX + 33, 230, 26, 76, '#3b6fd8', D.ink, 2);
      kit.txt(ctx, 'N', WX - 46, 268, { size: 15, weight: 700, color: '#fff' });
      kit.txt(ctx, 'S', WX + 46, 268, { size: 15, weight: 700, color: '#fff' });
      for (const dy of [-26, 0, 26]) kit.arrow(ctx, WX - 30, WY + dy, WX + 30, WY + dy, 'rgba(29,43,216,0.45)', 1.5, 7);
      endOn(ctx, WX, WY, 10, dir, '#e9a86b');
      kit.txt(ctx, `L = ${c.n(L() * 100, 0)} ${c.t('см', 'cm')}`, WX - 18, 86, { size: 13, align: 'right' });
      kit.txt(ctx, `${S.wire}: ${dir > 0 ? S.fw : S.bw}`, WX - 18, 108, { size: 12, align: 'right', color: D.mute });
      // forces: on the wire and on the magnet
      const k = 1600;
      if (Math.abs(shownF) * k > 3) {
        kit.arrow(ctx, WX + 16, WY - dir * 12, WX + 16, WY - shownF * k - dir * 12, D.green, 3);
        kit.txt(ctx, 'F', WX + 26, WY - shownF * k - dir * 8, { size: 14, weight: 700, color: D.green, align: 'left' });
        kit.arrow(ctx, WX - 108, 339, WX - 108, 339 + shownF * k * 0.6, D.orange, 3);
        kit.txt(ctx, '−F', WX - 116, 339 + shownF * k * 0.3, { size: 13, weight: 700, color: D.orange, align: 'right' });
      }
      // supply and ammeter
      kit.box(ctx, 500, 300, 110, 60, '#e9eaee', D.line, 6);
      kit.txt(ctx, c.t('Ток көзі', 'Supply'), 555, 318, { size: 11, color: D.mute });
      kit.txt(ctx, '+   −', 555, 340, { size: 13, weight: 700 });
      meter(ctx, { x: 650, y: 280, w: 200, h: 150 }, I, { max: 5, minor: 0.1, major: 1, digits: 0 }, { letter: 'A', unit: S.A, lang: c.lang });
      wire(ctx, [[WX + 12, 56], [480, 56], [480, 380], [520, 380], [520, 360]]);
      wire(ctx, [[590, 360], [590, 380], [620, 380], [620, 452], [674, 452], [674, 423]]);
      wire(ctx, [[826, 423], [826, 452], [870, 452], [870, 40], [WX + 6, 40], [WX + 6, 46]]);
      // left-hand rule picture
      kit.box(ctx, 630, 62, 220, 190, '#fbfbfc', D.rule, 6);
      kit.txt(ctx, S.rule, 740, 78, { size: 12, color: D.mute });
      kit.arrow(ctx, 660, 160, 820, 160, 'rgba(29,43,216,0.7)', 2.5);
      kit.txt(ctx, 'B', 820, 146, { size: 14, weight: 700, color: D.ac });
      endOn(ctx, 740, 160, 14, dir, '#e9a86b');
      kit.txt(ctx, 'I', 762, 180, { size: 14, weight: 700 });
      if (I > 0) { kit.arrow(ctx, 740, dir > 0 ? 142 : 178, 740, dir > 0 ? 96 : 238, D.green, 3); kit.txt(ctx, 'F', 756, dir > 0 ? 102 : 232, { size: 14, weight: 700, color: D.green }); }
    });
    c.msg.say(c.t('Ток жоқта таразыны нөлдеп, сосын ток күшін орнатыңыз.', 'Tare the balance with no current, then set the current.'));
  },
});
