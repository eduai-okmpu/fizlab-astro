/** 10.4A-7 Para-, dia- and ferromagnets on a Gouy balance: the sample is pulled into or pushed out of the field of an electromagnet. */
import * as kit from '../../kit';
import { SAMPLES, CAPACITY, kind, permeability, balanceShift, chiFrom, type Kind } from './physics';
import { coilSide, lcd, tag } from '../_lib/K-mag';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Заттардың магниттік қасиеттерін Гуи таразысымен зерттеу: үлгінің магнит өрісіне тартылатынын немесе одан ығыстырылатынын анықтап, оның магниттік қабылдағыштығын есептеу және затты диа-, пара- немесе ферромагнетикке жатқызу.',
    equipment: ['Аналитикалық электрондық таразы ($0,1$ мг дәлдікпен)', 'Полюстерінің арасы тар электромагнит ($B$ = $0$…$1$ Тл)', 'Көлденең қимасы $A = 0,25$ см² өзекше үлгілер: висмут, мыс, графит, алюминий, платина, темір'],
    theory: [
      'Сыртқы өрісте зат магниттеледі. Магниттік өтімділігі $μ < 1$ заттар — диамагнетиктер (висмут, мыс, графит): олар өрістен ығыстырылады. $μ > 1$ заттар — парамагнетиктер (алюминий, платина): өріске әлсіз тартылады. $μ ≫ 1$ заттар — ферромагнетиктер (темір, никель, кобальт): өріске өте күшті тартылады.',
      'Магниттік қабылдағыштық $χ = μ - 1$. Гуи әдісінде ұзын үлгінің төменгі ұшы күшті өрісте, жоғарғы ұшы өрістен тыс. Оған әсер ететін күш: $$F = {χ A B^2}/{2 μ_0}$$',
      'Күшті таразы көрсетуінің өзгерісінен табамыз: $F = Δm · g$. Бұдан $$χ = {2 μ_0 g Δm}/{A B^2}$$ Парамагнетикте $Δm > 0$, диамагнетикте $Δm < 0$.',
    ],
    steps: [
      'Үлгіні таңдаңыз. Электромагнит өшірулі тұрғанда ($B = 0$) таразыны нөлдеңіз.',
      'Электромагниттің өрісін $B$ орнатып, таразы көрсетуінің өзгерісін $Δm$ (мг) оқып, кестеге жазыңыз.',
      'Әр үлгі үшін $B$-ның бірнеше мәнінде өлшеңіз. $Δm$-нің $B^2$-қа тәуелділік графигін салыңыз.',
      'Кестеден әр заттың $χ$ мәнін тауып, оны диа-, пара- немесе ферромагнетикке жатқызыңыз.',
    ],
    questions: [
      'Диамагнетик пен парамагнетик өрісте қалай әрекет етеді? Неге?',
      'Неге $Δm$ индукцияның квадратына пропорционал?',
      'Неге темір үлгіде өлшеу мүмкін болмады? Ферромагнетиктердің ерекшелігі неде?',
      'Ферромагнетиктер техникада қайда қолданылады?',
    ],
  },
  en: {
    aim: 'To study the magnetic properties of substances with a Gouy balance: to find out whether a sample is pulled into or pushed out of a magnetic field, to work out its magnetic susceptibility, and to class it as a dia-, para- or ferromagnet.',
    equipment: ['An analytical electronic balance reading to $0.1$ mg', 'An electromagnet with a narrow gap ($B$ = $0$…$1$ T)', 'Sample rods of cross-section $A = 0.25$ cm²: bismuth, copper, graphite, aluminium, platinum, iron'],
    theory: [
      'A substance in an external field becomes magnetised. Substances with permeability $μ < 1$ are diamagnets (bismuth, copper, graphite): they are pushed out of the field. Substances with $μ > 1$ are paramagnets (aluminium, platinum): they are weakly pulled in. Substances with $μ ≫ 1$ are ferromagnets (iron, nickel, cobalt): they are pulled in very strongly.',
      'The magnetic susceptibility is $χ = μ - 1$. In the Gouy method the lower end of a long sample is in a strong field and its upper end is outside the field. The force on it is $$F = {χ A B^2}/{2 μ_0}$$',
      'We find the force from the change of the balance reading: $F = Δm · g$. Hence $$χ = {2 μ_0 g Δm}/{A B^2}$$ For a paramagnet $Δm > 0$, for a diamagnet $Δm < 0$.',
    ],
    steps: [
      'Choose a sample. With the electromagnet off ($B = 0$) tare the balance.',
      'Set the field of the electromagnet $B$, read the change of the balance reading $Δm$ (mg) and record it.',
      'Measure each sample at several values of $B$. Plot $Δm$ against $B^2$.',
      'Find $χ$ for each substance from the table and class it as a dia-, para- or ferromagnet.',
    ],
    questions: [
      'How do a diamagnet and a paramagnet behave in the field? Why?',
      'Why is $Δm$ proportional to the square of the induction?',
      'Why could the iron sample not be measured? What is special about ferromagnets?',
      'Where are ferromagnets used in technology?',
    ],
  },
};

const W = 900, H = 470, SX = 330, GAPY = 330;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Гуи таразысы: таразыға ілінген үлгі электромагнит полюстерінің арасында', s: 'Үлгі', B: 'Магнит индукциясы B', tare: 'Таразыны нөлдеу', dm: 'Көрсетудің өзгерісі Δm', need: 'Таразы көрсетуін жазыңыз.', zero: 'Алдымен B = 0 кезінде таразыны нөлдеңіз.', noB: 'Электромагнитті қосыңыз (B > 0).', ok: 'Дұрыс!', bad: (v: string) => `Қате. Таразы ${v} мг көрсетіп тұр.`, ol: 'Таразы асқын жүктелді: темір полюске қатты тартылады. Бұл — ферромагнетик.', kinds: { dia: 'диамагнетик', para: 'парамагнетик', ferro: 'ферромагнетик' }, unknown: 'Үлгіні өлшеңіз: кесте оның диа-, пара- немесе ферромагнетик екенін көрсетеді.', pull: 'өріске тартылады', push: 'өрістен ығыстырылады', bal: 'Аналитикалық таразы', mag: 'Электромагнит', lines: 'Үлгідегі өріс сызықтары', col: { n: '№', s: 'Үлгі', B: 'B, Тл', dm: 'Δm, мг', F: 'F, мН', chi: 'χ', k: 'Түрі', ch: 'Тексеру' }, chart: 'Таразы көрсетуі өзгерісінің B²-қа тәуелділігі', mg: 'мг', T: 'Тл' },
      { scene: 'A Gouy balance: a sample hanging from a balance between the poles of an electromagnet', s: 'Sample', B: 'Magnetic induction B', tare: 'Tare the balance', dm: 'Change of reading Δm', need: 'Enter the balance reading.', zero: 'First tare the balance at B = 0.', noB: 'Switch on the electromagnet (B > 0).', ok: 'Correct!', bad: (v: string) => `Wrong. The balance shows ${v} mg.`, ol: 'The balance is overloaded: the iron is pulled hard to the poles. It is a ferromagnet.', kinds: { dia: 'diamagnet', para: 'paramagnet', ferro: 'ferromagnet' }, unknown: 'Measure the sample: the table will show whether it is a dia-, para- or ferromagnet.', pull: 'pulled into the field', push: 'pushed out of the field', bal: 'Analytical balance', mag: 'Electromagnet', lines: 'Field lines in the sample', col: { n: 'No.', s: 'Sample', B: 'B, T', dm: 'Δm, mg', F: 'F, mN', chi: 'χ', k: 'Kind', ch: 'Check' }, chart: 'Change of the balance reading against B²', mg: 'mg', T: 'T' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, B = 0, tared = false, drop = 0;
    const found: (Kind | null)[] = SAMPLES.map(() => null);
    const smp = () => SAMPLES[si], K = (): Kind => kind(smp().chi);
    const dmNow = () => balanceShift(smp().chi, B);
    const over = () => Math.abs(dmNow()) > CAPACITY;
    const sS = c.select<string>({ label: S.s, options: SAMPLES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { si = Number(v); tared = false; bS.set(0); } });
    const bS = c.slider({ label: S.B, unit: S.T, min: 0, max: 1, step: 0.1, value: 0, onInput: (v) => { B = v; dE.clear(); } });
    const tareB = c.button(S.tare, () => { tared = B === 0; c.msg.say(tared ? '' : S.zero); });
    const dE = c.entry({ label: S.dm, unit: S.mg });
    type Row = { s: number; B: number; dm: number | null; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!tared) { c.msg.say(S.zero); return; }
      if (B === 0) { c.msg.say(S.noB); return; }
      if (over()) { found[si] = 'ferro'; table.add({ s: si, B, dm: null, ok: true }); c.msg.say(S.ol); c.result({ sample: smp().id, B_T: B, dm_mg: 'OL' }); return; }
      const a = dE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - dmNow()) <= 0.051 + kit.slack(dmNow());
      table.add({ s: si, B, dm: a, ok });
      if (ok && a !== 0) found[si] = kind(chiFrom(a, B));
      series[si].points.push([B * B, a]); series[si].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? `${S.ok} ${smp()[c.lang]}: ${S.kinds[kind(chiFrom(a, B))]}.` : S.bad(c.n(dmNow(), 1)));
      c.result({ sample: smp().id, B_T: B, dm_mg: a, chi: Number(chiFrom(a, B).toExponential(2)) });
    }, 'pri');
    c.panel(c.group('', sS.el, bS.el, c.acts(tareB)), c.group('', dE.el, c.acts(recB)));
    const sci = (v: number) => { const e = Math.floor(Math.log10(Math.abs(v))); return `${c.n(v / 10 ** e, 2)}·10${String(e).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])}`; };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SAMPLES[r.s][c.lang] },
      { head: S.col.B, cell: (r) => c.n(r.B, 1) },
      { head: S.col.dm, cell: (r) => (r.dm === null ? 'OL' : c.n(r.dm, 1)) },
      { head: S.col.F, cell: (r) => (r.dm === null ? '—' : c.n(r.dm * 1e-6 * 9.81 * 1e3, 3)) },
      { head: S.col.chi, cell: (r) => (r.dm === null ? '≫ 1' : r.dm === 0 ? '0' : sci(chiFrom(r.dm, r.B))) },
      { head: S.col.k, cell: (r) => S.kinds[r.dm === null ? 'ferro' : kind(chiFrom(r.dm, r.B))] },
      { head: S.col.ch, cell: (r) => (r.dm === null ? '—' : r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('B², Тл²', 'B², T²'), yLabel: c.t('Δm, мг', 'Δm, mg'), x: [0, 1], y: [-20, 30], autoY: true, legend: true });
    const series = SAMPLES.map((x, i) => chart.add({ name: i < 5 ? x[c.lang] : '', color: ['#7a4fc2', '#d9822b', '#495057', '#2f6fdf', '#2b8a3e', '#868e96'][i], points: [], dots: true }));

    /** Field lines through a square sample: k < 0 bends them out, k > 0 pulls them in. */
    const linesPic = (x: number, y: number, s: number, k: number) => {
      kit.box(ctx, x - s / 2, y - s / 2, s, s, smp().color, D.line, 2);
      for (let j = -3; j <= 3; j++) {
        const y0 = y + j * s * 0.22, bend = -k * j * s * 0.06;
        ctx.strokeStyle = 'rgba(29,43,216,0.6)'; ctx.lineWidth = 1.4; ctx.beginPath();
        ctx.moveTo(x - s * 1.4, y0); ctx.bezierCurveTo(x - s * 0.7, y0, x - s * 0.5, y0 + bend, x, y0 + bend); ctx.bezierCurveTo(x + s * 0.5, y0 + bend, x + s * 0.7, y0, x + s * 1.4, y0); ctx.stroke();
      }
    };

    c.view3d(() => ({ smp: smp(), B, dm: dmNow(), kind: K(), over: over() }));
    c.loop((dt) => {
      const k = K(), target = k === 'ferro' && B > 0 ? 14 : 0;
      drop += (target - drop) * Math.min(1, dt * 8);
      st.begin();
      // balance with the sample hanging below it
      kit.box(ctx, SX - 150, 16, 300, 96, '#e9eaee', D.line, 8);
      kit.txt(ctx, S.bal, SX, 32, { size: 11, color: D.mute });
      lcd(ctx, SX - 90, 46, 180, 40, !tared ? '- - -' : over() ? 'OL' : c.n(dmNow(), 1), S.mg);
      kit.line(ctx, SX, 112, SX, 150 + drop, '#555', 1.2);
      const top = 150 + drop, bottom = GAPY + drop;
      kit.box(ctx, SX - 11, top, 22, bottom - top, smp().color, D.ink, 3);
      kit.txt(ctx, smp()[c.lang], SX - 20, top + 20, { size: 12, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      // electromagnet: yoke, coils, pole pieces
      kit.box(ctx, 130, 410, 400, 26, '#6f7580', D.ink, 3);
      kit.box(ctx, 130, 300, 36, 136, '#6f7580', D.ink, 3); kit.box(ctx, 494, 300, 36, 136, '#6f7580', D.ink, 3);
      kit.box(ctx, 166, 300, 130, 56, '#6f7580', D.ink, 3); kit.box(ctx, 364, 300, 130, 56, '#6f7580', D.ink, 3);
      coilSide(ctx, 180, 290, 70, 76, 14); coilSide(ctx, 410, 290, 70, 76, 14);
      kit.box(ctx, 296, 304, 16, 48, '#d64535', D.ink, 2); kit.box(ctx, 348, 304, 16, 48, '#3b6fd8', D.ink, 2);
      kit.txt(ctx, S.mag, 330, 450, { size: 11, color: D.mute });
      if (B > 0) for (const dy of [-16, 0, 16]) kit.line(ctx, 312, GAPY + dy, 348, GAPY + dy, `rgba(29,43,216,${0.2 + 0.5 * B})`, 1.4);
      // force on the sample
      const dm = dmNow(), len = k === 'ferro' ? 60 : Math.min(60, Math.abs(dm) * 0.8 + (dm ? 10 : 0));
      if (B > 0 && dm !== 0) {
        const down = dm > 0;
        kit.arrow(ctx, SX + 36, 220, SX + 36, 220 + (down ? len : -len), down ? D.green : D.orange, 3);
        tag(ctx, `F: ${down ? S.pull : S.push}`, SX + 46, 220 + (down ? len / 2 : -len / 2), down ? D.green : D.orange, 12);
      }
      kit.txt(ctx, `B = ${c.n(B, 1)} ${S.T}`, 330, 386, { size: 13, color: D.ac, weight: 600 });
      // right panel: what the measurement has shown about the sample (empty until it has been measured)
      kit.box(ctx, 600, 16, 284, 440, '#fbfbfc', D.rule, 6);
      kit.txt(ctx, smp()[c.lang], 742, 44, { size: 16, weight: 600 });
      const f = found[si];
      if (f === null) {
        kit.txt(ctx, '?', 742, 200, { size: 64, weight: 700, color: D.rule });
        kit.txtWrap(ctx, S.unknown, 742, 290, 240, { size: 12, color: D.mute, align: 'center' });
      } else {
        kit.txt(ctx, S.kinds[f], 742, 72, { size: 14, color: f === 'dia' ? D.orange : f === 'para' ? D.green : D.red, weight: 600 });
        kit.txt(ctx, `μ ${f === 'dia' ? '< 1' : f === 'para' ? '> 1' : '≫ 1'}`, 742, 98, { size: 14 });
        kit.txt(ctx, S.lines, 742, 150, { size: 12, color: D.mute });
        kit.box(ctx, 612, 205, 16, 110, '#d64535', D.ink, 2); kit.box(ctx, 856, 205, 16, 110, '#3b6fd8', D.ink, 2);
        linesPic(742, 260, 80, f === 'dia' ? -1.6 : f === 'para' ? 1.2 : 2.5);
        if (f === 'ferro') kit.txt(ctx, `μ ≈ ${c.n(permeability(smp().chi), 0)}`, 742, 380, { size: 13, color: D.mute });
      }
    });
    c.msg.say(c.t('Үлгіні таңдап, B = 0 кезінде таразыны нөлдеңіз, сосын өрісті қосыңыз.', 'Choose a sample, tare the balance at B = 0, then switch on the field.'));
  },
});
