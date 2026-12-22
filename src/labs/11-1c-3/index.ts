/** 11.1C-3 Polarisation of electromagnetic waves: turn the receiving horn about the beam and read the detector current (Malus's law); put a wire grid in the beam and see it turn the plane of polarisation. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { meter, needleSpot, readOk } from '../_lib/B-circuit';
import { card } from '../_lib/QA-B';
import { cap, pu, fitRange, wireGrid, eArrow } from '../_lib/P-ac';
import { I0, RANGES, malus, received, field } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электромагниттік толқындардың көлденең толқын екенін дәлелдеу: қабылдағыш рупорды бұрағанда сигналдың өзгерісін зерттеу (Малюс заңы) және сым тордың поляризацияға әсерін бақылау.',
    equipment: ['Аса жоғары жиілікті таратқыш рупор ($λ = 3$ см)', 'Детекторы бар қабылдағыш рупор (шоқ осінен бұрылады)', 'Микроамперметр', 'Бұрылатын сым тор', 'Бұрыш өлшегіш'],
    theory: [
      'Электромагниттік толқында $E$ және $B$ векторлары толқынның таралу бағытына перпендикуляр тербеледі — толқын көлденең. Егер $E$ әрдайым бір жазықтықта тербелсе, толқын сызықтық поляризацияланған деп аталады. Таратқыш рупор осындай толқын шығарады.',
      'Қабылдағыш рупор $E$-нің өз осіне параллель құраушысын ғана қабылдайды: $E "cos" φ$. Детектор тогы қуатқа, яғни өріс кернеулігінің квадратына пропорционал, сондықтан (Малюс заңы): $$I = I_0 "cos"^2 φ$$',
      'Параллель сымдардан жасалған тор сымдар бойымен бағытталған өріс құраушысын шағылдырады (сымдарда ток тудырады), ал сымдарға перпендикуляр құраушыны өткізеді. Сымдар $E$-мен $β$ бұрыш жасаса, тордан $E "sin" β$ өтеді.',
    ],
    steps: [
      'Торсыз жұмыс істеңіз. Қабылдағыш рупорды $φ = 0°$-тан $180°$-қа дейін $15°$ сайын бұрап, әр жолы микроамперметр көрсетуін $I$ оқып, кестеге жазыңыз.',
      'Графикте өлшенген нүктелерді $I_0 "cos"^2 φ$ қисығымен салыстырыңыз.',
      'Рупорларды айқас қойыңыз ($φ = 90°$) — сигнал жоғалады. Енді шоқтың жолына торды қойып, оны бұраңыз. Сигнал қай бұрышта ең үлкен болады?',
      'Тор бар кезде де $I(φ)$ тәуелділігін өлшеңіз.',
    ],
    questions: [
      'Неліктен рупорларды айқас қойғанда сигнал жоғалады? Бұл толқын туралы не дәлелдейді?',
      'Өлшеулер Малюс заңына $I = I_0 "cos"^2 φ$ сәйкес келе ме?',
      'Айқас рупорлардың арасына $45°$ бұрышпен қойылған тор неліктен сигналды қайта пайда етеді?',
      'Дыбыс толқындарын поляризациялауға бола ма? Неліктен?',
    ],
  },
  en: {
    aim: 'To show that electromagnetic waves are transverse: study how the signal changes when the receiving horn is turned (Malus’s law) and see what a wire grid does to the polarisation.',
    equipment: ['A microwave transmitting horn ($λ = 3$ cm)', 'A receiving horn with a detector that turns about the beam', 'A microammeter', 'A wire grid that can be turned', 'A protractor'],
    theory: [
      'In an electromagnetic wave the vectors $E$ and $B$ oscillate at right angles to the direction of travel: the wave is transverse. If $E$ always oscillates in one plane, the wave is linearly polarised. The transmitting horn sends out such a wave.',
      'The receiving horn picks up only the part of $E$ along its own axis: $E "cos" φ$. The detector current is proportional to the power, that is to the square of the field, so (Malus’s law) $$I = I_0 "cos"^2 φ$$',
      'A grid of parallel wires reflects the part of the field along the wires (it drives currents in them) and lets through the part across them. If the wires are at an angle $β$ to $E$, the grid passes $E "sin" β$.',
    ],
    steps: [
      'Work without the grid. Turn the receiving horn from $φ = 0°$ to $180°$ in steps of $15°$; each time read the microammeter $I$ and record it.',
      'Compare the points on the graph with the curve $I_0 "cos"^2 φ$.',
      'Cross the horns ($φ = 90°$): the signal disappears. Now put the grid in the beam and turn it. At what angle is the signal largest?',
      'Measure $I(φ)$ with the grid in place as well.',
    ],
    questions: [
      'Why does the signal disappear when the horns are crossed? What does this show about the wave?',
      'Do your measurements agree with Malus’s law $I = I_0 "cos"^2 φ$?',
      'Why does a grid at $45°$ between crossed horns bring the signal back?',
      'Can sound waves be polarised? Why?',
    ],
  },
};

const W = 900, H = 470, BY = 130;
const MA = { x: 650, y: 20, w: 220, h: 170 };
const ZOOM: [number, number, number, number] = [650, 200, 220, 84];
type Row = { phi: number; grid: boolean; beta: number; I: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таратқыш рупор, сым тор және бұрылатын қабылдағыш рупор, шоқ бойынан көрініс, микроамперметр', phi: 'Қабылдағыштың бұрылу бұрышы φ', grid: 'Сым тор', grids: ['Жоқ', 'Шоқта тұр'], beta: 'Тор сымдарының бұрышы β', rg: 'Микроамперметр шегі', I: 'Детектор тогы I', need: 'Токты микроампермен енгізіңіз.', over: 'Тілше шкаладан шығып кетті — үлкенірек шекті таңдаңыз.', small: 'Тілше тым аз ауытқыған — кішірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} мкА.`, tx: 'Таратқыш', rx: 'Қабылдағыш', g: 'Тор', nog: 'тор жоқ', front: 'Шоқ бойынан қарағанда:', zoom: 'Ұлғайтқыш', col: { n: '№', phi: 'φ, °', g: 'Тор, β', I: 'I, мкА', th: 'I₀cos²φ, мкА', ch: 'Тексеру' }, chart: 'Детектор тогының қабылдағыштың бұрылу бұрышына тәуелділігі' },
      { scene: 'A transmitting horn, a wire grid and a receiving horn that turns, a view along the beam and a microammeter', phi: 'Receiver angle φ', grid: 'Wire grid', grids: ['None', 'In the beam'], beta: 'Angle of the grid wires β', rg: 'Microammeter range', I: 'Detector current I', need: 'Enter the current in microamperes.', over: 'The needle is off the scale: choose a larger range.', small: 'The needle moves too little: choose a smaller range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} µA.`, tx: 'Transmitter', rx: 'Receiver', g: 'Grid', nog: 'no grid', front: 'Seen along the beam:', zoom: 'Magnifier', col: { n: 'No.', phi: 'φ, °', g: 'Grid, β', I: 'I, µA', th: 'I₀cos²φ, µA', ch: 'Check' }, chart: 'Detector current against the angle of the receiver' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, uA = pu('uA', c.lang);
    let phi = 0, grid = false, beta = 45, ri = 2, shownPhi = 0;
    const Inow = () => received(phi, grid, beta);
    const pS = c.slider({ label: S.phi, unit: '°', min: 0, max: 180, step: 15, value: phi, onInput: (v) => { phi = v; iE.clear(); } });
    const gSel = c.select<string>({ label: S.grid, options: S.grids.map((q, i) => ({ value: String(i), text: q })), value: '0', onChange: (v) => { grid = v === '1'; iE.clear(); } });
    const bS = c.slider({ label: S.beta, unit: '°', min: 0, max: 90, step: 15, value: beta, onInput: (v) => { beta = v; iE.clear(); } });
    const rgSel = c.select<string>({ label: S.rg, options: RANGES.map((q, i) => ({ value: String(i), text: `${q.max} ${uA}` })), value: '2', onChange: (v) => { ri = Number(v); } });
    const iE = c.entry({ label: S.I, unit: uA });
    const recB = c.button(c.w.record, () => {
      const I = Inow(), rg = RANGES[ri];
      if (I > rg.max * 1.02) { c.msg.say(S.over); return; }
      if (ri > fitRange(I, RANGES) && I < rg.max / 5 && I > 0.5) { c.msg.say(S.small); return; }
      const a = iE.read();
      if (a === null || a < 0) { c.msg.say(S.need); return; }
      const ok = readOk(a, I, rg.minor);
      table.add({ phi, grid, beta, I: a, ok });
      const s = grid ? withGrid : noGrid;
      s.points.push([phi, a]); s.points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(I, 1)));
      c.result({ phi_deg: phi, grid: grid ? beta : 'none', I_uA: a, malus_uA: malus(phi) });
    }, 'pri');
    c.panel(c.group('', pS.el, gSel.el, bS.el), c.group('', rgSel.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.phi, cell: (r) => String(r.phi) },
      { head: S.col.g, cell: (r) => (r.grid ? `${r.beta}°` : '—') },
      { head: S.col.I, cell: (r) => c.n(r.I, 1) },
      { head: S.col.th, cell: (r) => c.n(malus(r.phi), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'φ, °', yLabel: c.t('I, мкА', 'I, µA'), x: [0, 180], y: [0, 100], legend: true });
    const curve: [number, number][] = [];
    for (let a = 0; a <= 180; a += 3) curve.push([a, malus(a)]);
    chart.add({ name: 'I₀cos²φ', color: '#adb5bd', points: curve, dash: [5, 4] });
    const noGrid = chart.add({ name: S.nog, color: '#2f6fdf', points: [], dots: true });
    const withGrid = chart.add({ name: c.t('тор бар', 'with grid'), color: '#d9822b', points: [], dots: true });

    const gx = 330;
    c.view3d(() => ({ phi, grid, beta, I: Inow() }));
    c.loop((dt, t) => {
      const I = Inow(), rg = RANGES[ri], shown = Math.min(I, rg.max * 1.05), fd = field(grid, beta);
      shownPhi += (phi - shownPhi) * Math.min(1, dt * 6);
      st.begin();
      // side view: the beam from the transmitter to the receiver, E drawn as oblique arrows (sideways tilts towards the viewer)
      kit.box(ctx, 20, BY + 70, 600, 8, D.table, D.line, 2);
      L.horn(ctx, 96, BY, 1, 1.2); kit.box(ctx, 44, BY + 15, 14, 65, D.metalDark, null, 1);
      L.horn(ctx, 564, BY, -1, 1.2); kit.box(ctx, 602, BY + 15, 14, 65, D.metalDark, null, 1);
      cap(ctx, S.tx, 96, BY - 58, D.ink, 12, 600); cap(ctx, S.rx, 564, BY - 58, D.ink, 12, 600);
      for (let x = 168; x <= 494; x += 14) {
        const past = grid && x > gx, A = Math.cos(0.09 * x - 6 * t) * (past ? fd.a : 1), d = ((past ? fd.dir : 0) * Math.PI) / 180;
        const ex = Math.sin(d) * 0.45 * 40 * A, ey = -Math.cos(d) * 40 * A;
        if (Math.abs(A) > 0.02) kit.line(ctx, x, BY, x + ex, BY + ey, D.red, 2);
      }
      kit.line(ctx, 164, BY, 498, BY, D.mute, 1, [4, 4]);
      if (grid) { kit.box(ctx, gx - 6, BY - 62, 12, 124, '#dfe2e8', D.line, 2); for (let y = BY - 56; y < BY + 60; y += 8) kit.line(ctx, gx - 6, y, gx + 6, y, D.metalDark, 0.8); kit.line(ctx, gx, BY + 62, gx, BY + 80, D.metalDark, 3); cap(ctx, `${S.g}: β = ${beta}°`, gx, BY - 74, D.ink, 11); }
      // the receiving horn turns about the beam: a small dial with its angle
      kit.circle(ctx, 564, BY + 112, 18, '#fff', D.line, 1.5);
      L.phasor(ctx, 564, BY + 112, 16, Math.PI / 2 - (shownPhi * Math.PI) / 180, D.ac);
      kit.txt(ctx, `φ = ${phi}°`, 538, BY + 112, { size: 13, weight: 600, align: 'right' });
      // front views along the beam
      kit.line(ctx, 20, 272, 620, 272, D.rule, 1);
      kit.txt(ctx, S.front, 24, 290, { size: 12, color: D.mute, align: 'left' });
      eArrow(ctx, 110, 360, 42, 0); kit.circle(ctx, 110, 360, 50, 'rgba(0,0,0,0)', D.line, 1.2); kit.txt(ctx, S.tx, 110, 428, { size: 11, color: D.mute });
      if (grid) wireGrid(ctx, 300, 360, 44, beta, S.g);
      else { kit.circle(ctx, 300, 360, 50, 'rgba(0,0,0,0)', D.rule, 1.2); kit.txt(ctx, S.nog, 300, 360, { size: 11, color: D.mute }); }
      if (grid) eArrow(ctx, 300, 360, 40 * fd.a, fd.dir, 'rgba(214,69,53,0.75)');
      ctx.save(); ctx.translate(490, 360); ctx.rotate((shownPhi * Math.PI) / 180);
      kit.box(ctx, -44, -34, 88, 68, '#eef0f3', D.line, 3); kit.box(ctx, -24, -12, 48, 24, '#d5d9e0', D.line, 2);
      ctx.restore();
      eArrow(ctx, 490, 360, 46, shownPhi, D.ac);
      eArrow(ctx, 490, 360, 36 * fd.a, fd.dir, 'rgba(214,69,53,0.8)');
      kit.txt(ctx, S.rx, 490, 428, { size: 11, color: D.mute });
      // legend
      kit.line(ctx, 30, 454, 52, 454, D.red, 3); kit.txt(ctx, c.t('E — толқынның электр өрісі', 'E — the electric field of the wave'), 58, 454, { size: 11, align: 'left' });
      kit.line(ctx, 300, 454, 322, 454, D.ac, 3); kit.txt(ctx, c.t('қабылдағыш рупор осі', 'axis of the receiving horn'), 328, 454, { size: 11, align: 'left' });
      // microammeter
      const pic = () => meter(ctx, MA, shown, rg, { letter: 'µA', unit: uA, lang: c.lang, title: '' });
      pic();
      kit.inset(ctx, needleSpot(MA, shown, rg), ZOOM, pic, S.zoom);
      card(ctx, 650, 300, 220, [`I₀ = ${I0} ${uA}`, `I = I₀ cos²φ`, grid ? `${S.g}: β = ${beta}°` : S.nog], { size: 13, gap: 26 });
    });
    c.msg.say(c.t('Қабылдағыш рупорды бұрап, әр бұрышта детектор тогын оқып жазыңыз.', 'Turn the receiving horn and read the detector current at each angle.'));
  },
});
