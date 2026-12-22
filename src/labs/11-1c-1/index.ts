/** 11.1C-1 Emitting and receiving electromagnetic waves: a dipole transmitter and a receiving dipole with a detector; move the receiver, put plates between them and read the detector current. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { meter, needleSpot, readOk } from '../_lib/B-circuit';
import { cap, pu, fitRange } from '../_lib/P-ac';
import { card } from '../_lib/QA-B';
import { SCREENS, RANGES, type ScreenId, wavelength, detector, pattern } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электромагниттік толқындардың шығарылуын және қабылдануын бақылау: қабылданатын сигналдың қашықтыққа, таратқыш вибраторға қатысты бағытқа және жолдағы кедергіге тәуелділігін зерттеу.',
    equipment: ['Аса жоғары жиілікті генератор және таратқыш вибратор ($ν = 10$ ГГц)', 'Детекторы бар қабылдағыш вибратор', 'Микроамперметр', 'Шыны, ағаш және металл тақталар', 'Сызғыш және бұрыш өлшегіш'],
    theory: [
      'Электромагниттік толқынды үдемелі қозғалатын зарядтар шығарады. Ашық тербелмелі контур — вибратор (диполь): ондағы электрондар жоғары жиілікпен тербеліп, кеңістікке толқын таратады. Толқын ұзындығы: $$λ = c/ν$$',
      'Вибратор барлық бағытқа бірдей сәуле шығармайды: оның осіне перпендикуляр бағытта сәулелену ең күшті, ал осі бойымен мүлдем жоқ. Қуат $θ$ бұрышқа $"sin"^2 θ$ ретінде тәуелді.',
      'Нүктелік көзден алыстаған сайын толқын энергиясы үлкен бетке таралады, сондықтан интенсивтілік қашықтықтың квадратына кері пропорционал: $$I ∼ 1/{r^2}$$',
      'Қабылдағыш вибратордағы детектор жоғары жиілікті тербелістерді түзетеді; микроамперметрдің көрсетуі қабылданған толқын қуатына пропорционал.',
    ],
    steps: [
      'Қабылдағыш вибратор әрқашан таратқышқа қаратылған, оның стерженьдері толқынның $vec E$ векторы бойымен бағытталған. Қабылдағышты таратқыштың осіне перпендикуляр ($θ = 90°$) қойыңыз. Қашықтықты $r$ өзгерте отырып, микроамперметр көрсетуін $I$ оқып, кестеге жазыңыз.',
      'Кестеде $I r^2$ көбейтіндісін салыстырыңыз. Ол тұрақты ма?',
      'Қабылдағышты тышқанмен немесе сырғытпамен басқа бұрыштарға жылжытып, $I(θ)$ тәуелділігін бақылаңыз.',
      'Вибраторлардың арасына шыны, ағаш және металл тақталарды қойып, сигналдың қалай өзгеретінін тексеріңіз.',
    ],
    questions: [
      'Қашықтық $2$ есе артқанда қабылданатын сигнал неше есе кемиді? Неліктен?',
      'Қай бағытта вибратор ең күшті сәуле шығарады? Қай бағытта мүлдем шығармайды?',
      'Металл табақ неліктен электромагниттік толқынды өткізбейді? Бұл қай жерде қолданылады?',
      'Таратқыштың жиілігі $10$ ГГц болса, толқын ұзындығы қандай?',
    ],
  },
  en: {
    aim: 'To watch electromagnetic waves being emitted and received: study how the received signal depends on the distance, on the direction relative to the transmitting dipole and on obstacles in the way.',
    equipment: ['A microwave generator with a transmitting dipole ($f = 10$ GHz)', 'A receiving dipole with a detector', 'A microammeter', 'Glass, wooden and metal plates', 'A ruler and a protractor'],
    theory: [
      'Electromagnetic waves are emitted by accelerating charges. An open oscillating circuit is a dipole aerial: its electrons oscillate at a high frequency and send a wave into space. The wavelength is $$λ = c/f$$',
      'A dipole does not radiate equally in all directions: it radiates most strongly at right angles to its axis and not at all along the axis. The power depends on the angle $θ$ as $"sin"^2 θ$.',
      'Further from a small source the energy of the wave spreads over a larger surface, so the intensity is inversely proportional to the square of the distance: $$I ∼ 1/{r^2}$$',
      'The detector in the receiving dipole rectifies the high-frequency oscillations; the microammeter reading is proportional to the power received.',
    ],
    steps: [
      'The receiving dipole always faces the transmitter, its rods along the wave’s field $vec E$. Put the receiver at right angles to the transmitter’s axis ($θ = 90°$). Change the distance $r$, read the microammeter $I$ each time and record it.',
      'Compare the products $I r^2$ in the table. Are they constant?',
      'Drag the receiver (or use the sliders) to other angles and watch how $I$ depends on $θ$.',
      'Put glass, wooden and metal plates between the dipoles and see how the signal changes.',
    ],
    questions: [
      'How many times weaker is the signal when the distance is doubled? Why?',
      'In which direction does a dipole radiate most strongly? In which does it not radiate at all?',
      'Why does a metal sheet not let electromagnetic waves through? Where is this used?',
      'What is the wavelength if the transmitter frequency is $10$ GHz?',
    ],
  },
};

const W = 900, H = 460, K = 140;
const TX = { x: 220, y: 230 };
const MA = { x: 650, y: 20, w: 220, h: 170 };
const ZOOM: [number, number, number, number] = [650, 200, 220, 84];
const PLATE: Record<ScreenId, string> = { none: '', glass: 'rgba(140,200,230,0.55)', wood: '#c8a272', metal: '#8d939c' };
const COLORS = ['#2f6fdf', '#d9480f', '#2b8a3e', '#7a4fc2', '#d9a400', '#0b7285', '#868e96'];
type Row = { r: number; th: number; sc: ScreenId; I: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Таратқыш вибратор, жылжымалы қабылдағыш вибратор, тақта және микроамперметр, жоғарыдан көрініс', r: 'Қашықтық r', th: 'Бұрыш θ (вибратор осінен)', sc: 'Арадағы тақта', scs: ['Жоқ', 'Шыны', 'Ағаш тақта', 'Металл табақ'], rg: 'Микроамперметр шегі', I: 'Детектор тогы I', need: 'Токты микроампермен енгізіңіз.', over: 'Тілше шкаладан шығып кетті — үлкенірек шекті таңдаңыз.', small: 'Тілше тым аз ауытқыған — кішірек шекті таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} мкА.`, gen: 'АЖЖ генераторы', tx: 'таратқыш', rx: 'қабылдағыш', axis: 'вибратор осі', drag: 'қабылдағышты жылжытыңыз', zoom: 'Ұлғайтқыш', col: { n: '№', r: 'r, м', th: 'θ, °', sc: 'Тақта', I: 'I, мкА', Ir: 'I·r², мкА·м²', ch: 'Тексеру' }, chart: 'Детектор тогының қашықтыққа тәуелділігі' },
      { scene: 'Top view of a transmitting dipole, a movable receiving dipole, a plate and a microammeter', r: 'Distance r', th: 'Angle θ (from the dipole axis)', sc: 'Plate between them', scs: ['None', 'Glass', 'Wooden board', 'Metal sheet'], rg: 'Microammeter range', I: 'Detector current I', need: 'Enter the current in microamperes.', over: 'The needle is off the scale: choose a larger range.', small: 'The needle moves too little: choose a smaller range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} µA.`, gen: 'Microwave generator', tx: 'transmitter', rx: 'receiver', axis: 'dipole axis', drag: 'drag the receiver', zoom: 'Magnifier', col: { n: 'No.', r: 'r, m', th: 'θ, °', sc: 'Plate', I: 'I, µA', Ir: 'I·r², µA·m²', ch: 'Check' }, chart: 'Detector current against distance' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, uA = pu('uA', c.lang), m = L.u('m', c.lang);
    let r = 0.5, th = 90, sc: ScreenId = 'none', ri = 2, drag = false;
    const Inow = () => detector(r, th, sc);
    const rx = () => ({ x: TX.x + r * K * Math.sin((th * Math.PI) / 180), y: TX.y - r * K * Math.cos((th * Math.PI) / 180) });
    const rS = c.slider({ label: S.r, unit: m, min: 0.3, max: 1.5, step: 0.05, value: r, digits: 2, onInput: (v) => { r = v; iE.clear(); } });
    const tS = c.slider({ label: S.th, unit: '°', min: 30, max: 150, step: 5, value: th, onInput: (v) => { th = v; iE.clear(); } });
    const sSel = c.select<ScreenId>({ label: S.sc, options: SCREENS.map((q, i) => ({ value: q.id, text: S.scs[i] })), value: 'none', onChange: (v) => { sc = v; iE.clear(); } });
    const rgSel = c.select<string>({ label: S.rg, options: RANGES.map((q, i) => ({ value: String(i), text: `${q.max} ${uA}` })), value: '2', onChange: (v) => { ri = Number(v); } });
    const iE = c.entry({ label: S.I, unit: uA });
    const series = new Map<string, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const I = Inow(), rg = RANGES[ri];
      if (I > rg.max * 1.02) { c.msg.say(S.over); return; }
      if (ri > fitRange(I, RANGES) && I < rg.max / 5) { c.msg.say(S.small); return; }
      const a = iE.read();
      if (a === null || a < 0) { c.msg.say(S.need); return; }
      const ok = readOk(a, I, rg.minor);
      table.add({ r, th, sc, I: a, ok });
      const key = `${th}-${sc}`;
      if (!series.has(key)) series.set(key, chart.add({ name: `θ = ${th}°${sc === 'none' ? '' : ', ' + S.scs[SCREENS.findIndex((q) => q.id === sc)]}`, color: COLORS[series.size % COLORS.length], points: [], dots: true }));
      const s = series.get(key)!; s.points.push([r, a]); s.points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(I, 1)));
      c.result({ r_m: r, theta_deg: th, plate: sc, I_uA: a, Ir2: a * r * r });
    }, 'pri');
    c.panel(c.group('', rS.el, tS.el, sSel.el), c.group('', rgSel.el, iE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.th, cell: (r) => String(r.th) },
      { head: S.col.sc, cell: (r) => S.scs[SCREENS.findIndex((q) => q.id === r.sc)] },
      { head: S.col.I, cell: (r) => c.n(r.I, 1) },
      { head: S.col.Ir, cell: (r) => c.n(r.I * r.r * r.r, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, м', 'r, m'), yLabel: c.t('I, мкА', 'I, µA'), x: [0, 1.6], y: [0, 90], legend: true });

    // drag the receiver on the canvas
    const moveTo = (x: number, y: number) => {
      const dx = x - TX.x, dy = TX.y - y;
      const rr = kit.clamp(Math.round(Math.hypot(dx, dy) / K / 0.05) * 0.05, 0.3, 1.5);
      const tt = kit.clamp(Math.round((Math.atan2(dx, dy) * 180) / Math.PI / 5) * 5, 30, 150);
      if (rr !== r || tt !== th) { r = rr; th = tt; rS.set(r, true); tS.set(th, true); iE.clear(); }
    };
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e), p = rx(); if (Math.hypot(x - p.x, y - p.y) < 34) drag = true; });
    st.canvas.addEventListener('pointermove', (e) => { if (drag) { const [x, y] = st.point(e); moveTo(x, y); } });
    const stop = () => { drag = false; };
    st.canvas.addEventListener('pointerup', stop); st.canvas.addEventListener('pointerleave', stop);

    c.view3d(() => ({ r, th, sc, I: Inow() }));
    c.loop((_dt, t) => {
      const I = Inow(), rg = RANGES[ri], shown = Math.min(I, rg.max * 1.05), p = rx();
      st.begin();
      // grid of the bench (20 cm squares) and the dipole axis
      for (let x = 20; x <= 600; x += K / 10 * 2) kit.line(ctx, x, 20, x, 440, '#f1f2f5', 1);
      for (let y = 20; y <= 440; y += K / 10 * 2) kit.line(ctx, 20, y, 600, y, '#f1f2f5', 1);
      kit.line(ctx, TX.x, 24, TX.x, 436, D.mute, 1, [6, 4]);
      kit.txt(ctx, S.axis, TX.x + 6, 30, { size: 11, color: D.mute, align: 'left' });
      // radiation pattern sin²θ (dashed lobe) and outgoing wavefronts, brighter where the dipole radiates more
      ctx.strokeStyle = 'rgba(29,43,216,0.35)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath();
      for (let a = 0; a <= 360; a += 3) { const q = (a * Math.PI) / 180, R = 120 * Math.sin(q) ** 2, X = TX.x + R * Math.sin(q), Y = TX.y - R * Math.cos(q); a ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.save(); ctx.beginPath(); ctx.rect(150, 20, 450, 420); ctx.clip();
      for (let k = 0; k < 8; k++) {
        const R = ((t * 40 + k * 36) % 288) + 10;
        for (let a = 0; a < 180; a += 10) {
          const al = 0.45 * pattern(a + 5) * (1 - R / 300);
          ctx.strokeStyle = `rgba(29,43,216,${al.toFixed(3)})`; ctx.lineWidth = 2; ctx.beginPath();
          ctx.arc(TX.x, TX.y, R, ((a - 90) * Math.PI) / 180, ((a - 80) * Math.PI) / 180); ctx.stroke();
        }
      }
      ctx.restore();
      // generator and the transmitting dipole
      kit.box(ctx, 24, 190, 126, 80, '#e9eaee', D.line, 8);
      kit.txt(ctx, S.gen, 87, 206, { size: 11, color: D.mute });
      kit.txt(ctx, `10 ${L.u('GHz', c.lang)}`, 87, 232, { size: 15, weight: 600 });
      kit.txt(ctx, `λ = ${c.n(wavelength() * 100, 0)} ${L.u('cm', c.lang)}`, 87, 254, { size: 12, color: D.mute });
      kit.line(ctx, 150, 230, TX.x - 6, TX.y, D.ink, 2);
      L.dipole(ctx, TX.x, TX.y, 70, 0, D.ac);
      cap(ctx, S.tx, TX.x, TX.y + 50, D.ac, 11);
      // the plate halfway between the aerials, across the line joining them
      if (sc !== 'none') {
        const mx = (TX.x + p.x) / 2, my = (TX.y + p.y) / 2, a = Math.atan2(p.y - TX.y, p.x - TX.x);
        ctx.save(); ctx.translate(mx, my); ctx.rotate(a); kit.box(ctx, -5, -38, 10, 76, PLATE[sc], D.line, 2); ctx.restore();
      }
      // the receiver, parallel to the transmitter, with its detector box
      // the receiver is kept facing the transmitter, its rods along the wave's field E (square to the line joining them)
      L.dipole(ctx, p.x, p.y, 56, ((th - 90) * Math.PI) / 180, D.red);
      kit.box(ctx, p.x + 8, p.y - 9, 26, 18, '#f2f3f6', D.line, 3);
      kit.txt(ctx, '→|', p.x + 21, p.y + 1, { size: 10, weight: 700 });
      kit.circle(ctx, p.x, p.y, 32, drag ? 'rgba(214,69,53,0.08)' : 'rgba(0,0,0,0)', 'rgba(214,69,53,0.35)', 1);
      cap(ctx, S.rx, p.x, p.y > 300 ? p.y - 44 : p.y + 44, D.red, 11);
      kit.line(ctx, TX.x, TX.y, p.x, p.y, 'rgba(98,101,111,0.5)', 1, [3, 3]);
      // wire from the detector to the microammeter
      ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(p.x + 34, p.y); ctx.bezierCurveTo(p.x + 120, p.y, 560, 190, MA.x + 24, MA.y + MA.h - 7); ctx.stroke();
      kit.txt(ctx, `r = ${c.n(r, 2)} ${m},  θ = ${th}°`, 470, 420, { size: 13, weight: 600, bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, S.drag, 470, 440, { size: 11, color: D.mute });
      // microammeter with its magnifier
      const pic = () => meter(ctx, MA, shown, rg, { letter: 'µA', unit: uA, lang: c.lang, title: '' });
      pic();
      kit.inset(ctx, needleSpot(MA, shown, rg), ZOOM, pic, S.zoom);
      card(ctx, 650, 300, 220, [`I ∼ sin²θ / r²`, `θ = ${th}°:  sin²θ = ${c.n(pattern(th), 2)}`, `${c.t('Шкала шегі', 'Range')}: ${rg.max} ${uA}`], { size: 13, gap: 26 });
    });
    c.msg.say(c.t('Қабылдағышты жылжытып, микроамперметрдің көрсетуін оқыңыз және кестеге жазыңыз.', 'Move the receiver, read the microammeter and record it.'));
  },
});
