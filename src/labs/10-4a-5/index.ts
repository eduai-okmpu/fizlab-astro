/** 10.4A-5 The Lorentz force: an electron beam bent into a circle by the field of Helmholtz coils; the specific charge e/m is found. */
import * as kit from '../../kit';
import { helmholtz, radius, specificCharge, COIL, TUBE_R } from './physics';
import { meter } from '../_lib/B-circuit';
import { endOn } from '../_lib/K-mag';
import { zoom } from '../_lib/QA-A';
import { panel } from '../_lib/QA-K';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Магнит өрісінде қозғалатын электрондарға әсер ететін Лоренц күшін зерттеу, электрондар шоғының шеңбер радиусын өлшеп, электронның меншікті зарядын $e/m$ анықтау.',
    equipment: ['Жіңішке шоқты электрондық түтік (сиретілген газы бар шыны баллон, электрондық зеңбірек, ішкі шкала)', 'Гельмгольц катушкалары ($N = 130$ орам, $R = 15$ см)', 'Үдеткіш кернеу көзі ($100$–$300$ В), вольтметр, амперметр'],
    theory: [
      'Магнит өрісінде $v$ жылдамдықпен қозғалатын зарядқа Лоренц күші әсер етеді: $$F_Л = |q| v B "sin" α$$ Күш жылдамдыққа перпендикуляр, сондықтан ол жылдамдықтың модулін өзгертпей, тек бағытын өзгертеді. Бағыты сол қол ережесімен анықталады (теріс заряд үшін күш қарама-қарсы).',
      'Егер $v ⊥ B$ болса, бөлшек шеңбер бойымен қозғалады: $$e v B = {m v^2}/r$$ Бұдан шеңбер радиусы: $$r = {m v}/{e B}$$',
      'Электрондар $U$ кернеумен үдетіледі: $e U = {m v^2}/2$. Осыдан меншікті заряд: $$e/m = {2U}/{B^2 r^2}$$ Гельмгольц катушкаларының өрісі $B = (4/5)^{3/2} {μ_0 N I}/R$. Кестелік мәні $e/m = 1,76 · 10^{11}$ Кл/кг.',
    ],
    steps: [
      'Үдеткіш кернеуді $U$ және катушкалардағы ток күшін $I$ орнатыңыз. Өріс бағытын шоқ жоғары бұрылатындай таңдаңыз.',
      'Шоқ шеңберінің диаметрін $d$ ішкі шкаладан ұлғайтқыш арқылы оқып, кестеге жазыңыз.',
      '$U$ мен $I$-ды өзгертіп, өлшеуді бірнеше рет қайталаңыз. Әр жолы $e/m$ есептеледі.',
      'Нәтижелерді кестелік мәнмен салыстырыңыз. $r^2$-тың $U/B^2$-қа тәуелділік графигінің көлбеулігі бойынша да $e/m$ табыңыз.',
    ],
    questions: [
      'Неге Лоренц күші электронның жылдамдық модулін өзгертпейді?',
      'Үдеткіш кернеуді арттырғанда шеңбер радиусы қалай өзгереді? Ал индукцияны арттырғанда ше?',
      'Өріс бағытын өзгерткенде шоқ неге төмен бұрылады?',
      'Айналу периоды электронның жылдамдығына тәуелді ме? Бұл қасиет қай құрылғыда қолданылады?',
    ],
  },
  en: {
    aim: 'To study the Lorentz force on electrons moving in a magnetic field, to measure the radius of the circular electron beam and to find the specific charge of the electron $e/m$.',
    equipment: ['A fine-beam tube (a glass bulb with low-pressure gas, an electron gun and an inner scale)', 'Helmholtz coils ($N = 130$ turns, $R = 15$ cm)', 'An accelerating voltage supply ($100$–$300$ V), a voltmeter and an ammeter'],
    theory: [
      'A charge moving at speed $v$ in a magnetic field feels the Lorentz force: $$F_L = |q| v B "sin" α$$ The force is at right angles to the velocity, so it changes only the direction of the velocity, not its size. Its direction is given by the left-hand rule (for a negative charge the force is the other way).',
      'If $v ⊥ B$ the particle moves on a circle: $$e v B = {m v^2}/r$$ so the radius of the circle is $$r = {m v}/{e B}$$',
      'The electrons are accelerated by a voltage $U$: $e U = {m v^2}/2$. Hence the specific charge is $$e/m = {2U}/{B^2 r^2}$$ The field of Helmholtz coils is $B = (4/5)^{3/2} {μ_0 N I}/R$. The table value is $e/m = 1.76 · 10^{11}$ C/kg.',
    ],
    steps: [
      'Set the accelerating voltage $U$ and the current $I$ in the coils. Choose the field direction so that the beam bends upward.',
      'Read the diameter $d$ of the beam circle on the inner scale with the magnifier and record it.',
      'Change $U$ and $I$ and repeat several times. Each time $e/m$ is worked out.',
      'Compare the results with the table value. Also find $e/m$ from the slope of the graph of $r^2$ against $U/B^2$.',
    ],
    questions: [
      'Why does the Lorentz force not change the speed of the electron?',
      'How does the radius change when the accelerating voltage is increased? And when the field is increased?',
      'Why does the beam bend downward when the field is reversed?',
      'Does the period of revolution depend on the speed of the electron? Which device uses this?',
    ],
  },
};

const W = 900, H = 480, TX = 280, TY = 250, PXC = 26, TR = TUBE_R * 100 * PXC, GY = TY + 160;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Гельмгольц катушкалары ішіндегі жіңішке шоқты электрондық түтік, вольтметр және амперметр', U: 'Үдеткіш кернеу U', I: 'Катушкалардағы ток I', dir: 'Өріс бағыты', dirs: { o: 'бізге қарай (⊙)', i: 'бізден әрі (⊗)' }, d: 'Шеңбер диаметрі d', need: 'Диаметрді жазыңыз.', down: 'Шоқ төмен бұрылып, шыныға тиіп тұр. Өріс бағытын ауыстырыңыз.', glass: 'Шеңбер тым үлкен, шоқ шыныға тиеді. B-ны арттырыңыз немесе U-ны азайтыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. d = ${v} см.`, zoom: 'Ұлғайтқыш', coils: 'Гельмгольц катушкасы', info: 'Гельмгольц катушкаларының өрісі', hint: 'Индукция ток күші бойынша есептеледі. Шеңбердің диаметрін шкаладан оқыңыз.', col: { n: '№', U: 'U, В', I: 'I, А', B: 'B, мТл', d: 'd, см', em: 'e/m, 10¹¹ Кл/кг', ch: 'Тексеру' }, chart: 'r²-тың U/B²-қа тәуелділігі', V: 'В', A: 'А', cm: 'см' },
      { scene: 'A fine-beam tube inside Helmholtz coils, a voltmeter and an ammeter', U: 'Accelerating voltage U', I: 'Current in the coils I', dir: 'Field direction', dirs: { o: 'towards us (⊙)', i: 'away from us (⊗)' }, d: 'Diameter of the circle d', need: 'Enter the diameter.', down: 'The beam bends down and hits the glass. Reverse the field.', glass: 'The circle is too large and the beam hits the glass. Increase B or lower U.', ok: 'Correct!', bad: (v: string) => `Wrong. d = ${v} cm.`, zoom: 'Magnifier', coils: 'Helmholtz coil', info: 'Field of the Helmholtz coils', hint: 'The induction is worked out from the current. Read the diameter of the circle on the scale.', col: { n: 'No.', U: 'U, V', I: 'I, A', B: 'B, mT', d: 'd, cm', em: 'e/m, 10¹¹ C/kg', ch: 'Check' }, chart: 'r² against U/B²', V: 'V', A: 'A', cm: 'cm' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let U = 200, I = 1.5, dir: 1 | -1 = 1, ph = 0;
    const B = () => helmholtz(I), r = () => radius(U, B()), rpx = () => r() * 100 * PXC;
    const hitsGlass = () => dir < 0 || rpx() > (TR + 160) / 2 - 3;
    const uS = c.slider({ label: S.U, unit: S.V, min: 100, max: 300, step: 10, value: 200, onInput: (v) => { U = v; dE.clear(); } });
    const iS = c.slider({ label: S.I, unit: S.A, min: 0.8, max: 2.5, step: 0.1, value: 1.5, onInput: (v) => { I = v; dE.clear(); } });
    const fS = c.select<'o' | 'i'>({ label: S.dir, options: (['o', 'i'] as const).map((d) => ({ value: d, text: S.dirs[d] })), value: 'o', onChange: (v) => { dir = v === 'o' ? 1 : -1; } });
    const dE = c.entry({ label: S.d, unit: S.cm });
    type Row = { U: number; I: number; d: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (dir < 0) { c.msg.say(S.down); return; }
      if (hitsGlass()) { c.msg.say(S.glass); return; }
      const a = dE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const tru = 2 * r() * 100, ok = Math.abs(a - tru) <= 0.06 + kit.slack(tru);
      table.add({ U, I, d: a, ok });
      pts.points.push([U / (B() * 1e3) ** 2, (a / 2) ** 2]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tru, 1)));
      c.result({ U_V: U, I_A: I, d_cm: a, em: Number(specificCharge(U, B(), a / 200).toExponential(3)) });
    }, 'pri');
    c.panel(c.group('', uS.el, iS.el, fS.el), c.group('', dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.U, cell: (q) => c.n(q.U, 0) },
      { head: S.col.I, cell: (q) => c.n(q.I, 1) },
      { head: S.col.B, cell: (q) => c.n(helmholtz(q.I) * 1e3, 3) },
      { head: S.col.d, cell: (q) => c.n(q.d, 1) },
      { head: S.col.em, cell: (q) => c.n(specificCharge(q.U, helmholtz(q.I), q.d / 200) / 1e11, 2) },
      { head: S.col.ch, cell: (q) => (q.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U/B², В/мТл²', 'U/B², V/mT²'), yLabel: c.t('r², см²', 'r², cm²'), x: [0, 400], y: [0, 40], autoX: true, autoY: true });
    const pts = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });

    /** Points of the beam until it leaves the bulb. */
    const beam = (): [number, number][] => {
      const R = rpx(), out: [number, number][] = [];
      for (let k = 0; k <= 240; k++) {
        const t = (k / 240) * Math.PI * 2;
        const p: [number, number] = [TX + R * Math.sin(t), dir > 0 ? GY - R + R * Math.cos(t) : GY + R - R * Math.cos(t)];
        out.push(p);
        if (Math.hypot(p[0] - TX, p[1] - TY) > TR - 4) break;
      }
      return out;
    };
    const scalePic = () => {
      kit.box(ctx, TX - 3, GY - 13.2 * PXC, 6, 13.2 * PXC, 'rgba(255,255,255,0.7)', null, 1);
      kit.scale(ctx, { x: TX, y: GY, from: 0, to: 13, px: PXC, minor: 0.1, major: 1, vertical: true, side: -1, tick: 9, size: 10 });
    };
    const beamPic = (pts: [number, number][]) => {
      ctx.strokeStyle = 'rgba(32,170,160,0.75)'; ctx.lineWidth = 3; ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
    };

    c.view3d(() => ({ U, I, dir, r: r(), B: B() }));
    c.loop((dt) => {
      ph += dt * 1.2;
      st.begin();
      // Helmholtz coil (front one) around the bulb
      ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(181,101,29,0.55)'; ctx.beginPath(); ctx.arc(TX, TY, TR + 22, 0, Math.PI * 2); ctx.stroke();
      kit.txt(ctx, S.coils, TX, TY - TR - 40, { size: 12, color: '#9b5a1f' });
      // bulb
      ctx.fillStyle = 'rgba(232,240,250,0.65)'; ctx.beginPath(); ctx.arc(TX, TY, TR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.stroke();
      kit.box(ctx, TX - 22, TY + TR - 6, 44, 30, '#c9ccd3', D.glass, 3);
      kit.box(ctx, TX - 44, GY - 7, 40, 14, '#6f7580', D.ink, 2);
      kit.txt(ctx, 'e⁻', TX - 24, GY + 22, { size: 12, color: D.mute });
      for (const [ex, ey] of [[-120, -120], [130, 60], [-130, 90], [120, -110]]) endOn(ctx, TX + ex, TY + ey, 8, dir, '#eef1ff', 'rgba(29,43,216,0.7)');
            scalePic();
      const p = beam();
      beamPic(p);
      // an electron moving along the beam, with its velocity and the Lorentz force
      if (!hitsGlass()) {
        const t = ph % (Math.PI * 2), R = rpx(), x = TX + R * Math.sin(t), y = GY - R + R * Math.cos(t);
        kit.circle(ctx, x, y, 5, D.ac, null);
        kit.arrow(ctx, x, y, x + Math.cos(t) * 40, y - Math.sin(t) * 40, D.green, 2.2);
        kit.arrow(ctx, x, y, x - Math.sin(t) * 34, y - Math.cos(t) * 34, D.red, 2.2);
        kit.txt(ctx, 'v', x + Math.cos(t) * 50, y - Math.sin(t) * 50, { size: 13, weight: 700, color: D.green });
        kit.txt(ctx, 'F', x - Math.sin(t) * 44, y - Math.cos(t) * 44, { size: 13, weight: 700, color: D.red });
        zoom(ctx, [TX - 30, GY - 2 * R - 14, 60, 28], [560, 178, 320, 116], () => { scalePic(); beamPic(p); }, S.zoom);
      } else {
        kit.box(ctx, 560, 178, 320, 116, '#fbfbfc', D.rule, 4);
        kit.txtWrap(ctx, dir < 0 ? S.down : S.glass, 720, 210, 290, { size: 13, color: D.red });
      }
      meter(ctx, { x: 560, y: 14, w: 155, h: 132 }, U, { max: 300, minor: 10, major: 50, digits: 0 }, { letter: 'V', unit: S.V, lang: c.lang });
      meter(ctx, { x: 725, y: 14, w: 155, h: 132 }, I, { max: 3, minor: 0.1, major: 0.5, digits: 1 }, { letter: 'A', unit: S.A, lang: c.lang });
      // what the student knows without measuring: the coils and the field they make, the reference value hidden
      panel(ctx, 560, 312, 320, 150, S.info);
      const rows: [string, string][] = [
        [`N = ${COIL.N}, R = ${c.n(COIL.R * 100, 0)} ${S.cm}`, ''],
        [`U = ${c.n(U, 0)} ${S.V}`, `I = ${c.n(I, 1)} ${S.A}`],
        [`B = ${c.n(B() * 1e3, 3)} ${c.t('мТл', 'mT')}`, dir > 0 ? '⊙' : '⊗'],
      ];
      rows.forEach(([a, b], i) => { kit.txt(ctx, a, 574, 346 + i * 26, { size: 13, align: 'left' }); if (b) kit.txt(ctx, b, 866, 346 + i * 26, { size: 13, align: 'right' }); });
      kit.txtWrap(ctx, S.hint, 574, 426, 296, { size: 11, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Кернеу мен токты орнатып, шоқ шеңберінің диаметрін шкаладан оқыңыз.', 'Set the voltage and the current and read the diameter of the beam circle on the scale.'));
  },
});
