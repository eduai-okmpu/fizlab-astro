/** 9.1B-4 Parallax: watch a near object shift against the distant background from the two ends of a baseline, read the parallax p in the eyepiece and find the distance. */
import * as kit from '../../kit';
import { STARS, MARKS, parsecs, lightYears, groundAngle, groundDistance, eyepiece, within } from './physics';
import { mark, readout } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Параллакс әдісімен алдымен жердегі нысанға, содан соң жақын жұлдыздарға дейінгі қашықтықты анықтау, парсек бірлігімен танысу.',
    equipment: ['Базис сызығы бар теодолит (бұрыш өлшегіш) моделі', 'Шкаласы бар окуляры бар телескоп моделі', 'Жұлдыздардың параллакс кестесі'],
    theory: [
      'Параллакс — бақылаушы орнын ауыстырғанда жақын нысанның алыс фонға қатысты көрінетін ығысуы. Ұзындығы $b$ базистің екі шетінен нысанға бағыттар өлшенеді. Нысаннан базистің жартысы көрінетін $p$ бұрышы параллакс деп аталады: $$d = {b/2}/{"tg" p}$$',
      'Жұлдыздар өте алыс, сондықтан базис ретінде Жер орбитасының диаметрі алынады: жұлдызды жарты жыл аралықпен (қаңтарда және шілдеде) бақылайды. Жылдық параллакс $p$ — жұлдыздан Жер орбитасының радиусы ($1$ а.б.) көрінетін бұрыш.',
      'Параллаксы $1″$ болатын жұлдызға дейінгі қашықтық $1$ парсек (пк) деп аталады: $1 "пк" ≈ 206 265 "а.б." ≈ 3,26 "жарық жылы" ≈ 3,086·10^{16}$ м. $p$ доғалық секундпен өлшенсе: $$d = 1/p$$',
      'Ең жақын жұлдыз — Проксима Кентавр, оның параллаксы $0,768″$. Жерден өлшенетін параллакстың шегі шамамен $0,01″$, сондықтан бұл әдіспен тек жақын жұлдыздардың қашықтығы анықталады (ғарыштық телескоптар әлдеқайда дәл).',
    ],
    steps: [
      'Нысанды таңдаңыз (алдымен өзеннің арғы бетіндегі нысан). Базис $b$ ұзындығын орнатыңыз. Бақылаушы базистің $A$ және $B$ шеттерінің арасында жүреді.',
      'Окулярдағы нысан бейнесі шкала бойымен ығысады. Шеткі орындары белгіленеді. Ұлғайтқыштан $p$ параллакс бұрышын оқыңыз: ол шкаланың нөлінен шеткі бейнеге дейінгі бұрыш.',
      '$p$ мәнін енгізіп, кестеге жазыңыз: қашықтық $d$ есептеледі. $b$-ны өзгертіп, $d$ тұрақты болатынын тексеріңіз.',
      'Жұлдыздарды таңдап, Жер орбитасындағы қаңтар және шілде орындарынан бақылаңыз. Әр жұлдыздың $p$ параллаксын оқып, оның парсек пен жарық жылымен қашықтығын табыңыз.',
    ],
    questions: [
      'Базис неғұрлым ұзын болса, параллакс бұрышы қалай өзгереді? Неліктен жұлдыздар үшін Жер орбитасын базис ретінде алады?',
      'Сириустың параллаксы $0,379″$. Оған дейінгі қашықтық неше парсек және неше жарық жылы?',
      'Параллаксы $0,01″$-тан кіші жұлдыздардың қашықтығын неге дәл өлшеу қиын?',
      'Параллакс өлшемдеріңізден $d$ мен $p$ арасындағы тәуелділікті графиктен сипаттаңыз.',
    ],
  },
  en: {
    aim: 'To measure by parallax first the distance to an object on the ground and then to nearby stars, and to get to know the parsec.',
    equipment: ['A model of a theodolite (angle meter) with a baseline', 'A model telescope with a scale in the eyepiece', 'A table of stellar parallaxes'],
    theory: [
      'Parallax is the apparent shift of a near object against a distant background when the observer moves. The directions to the object are measured from both ends of a baseline of length $b$. The angle $p$ at which half the baseline is seen from the object is the parallax: $$d = {b/2}/{"tan" p}$$',
      'Stars are very far away, so the diameter of the Earth’s orbit is used as the baseline: the star is observed half a year apart (in January and in July). The annual parallax $p$ is the angle at which the radius of the Earth’s orbit ($1$ AU) is seen from the star.',
      'The distance to a star whose parallax is $1″$ is one parsec (pc): $1 "pc" ≈ 206 265 "AU" ≈ 3.26 "light years" ≈ 3.086·10^{16}$ m. With $p$ in arcseconds: $$d = 1/p$$',
      'The nearest star, Proxima Centauri, has a parallax of $0.768″$. From the ground parallaxes down to about $0.01″$ can be measured, so the method gives the distances of nearby stars only (space telescopes do much better).',
    ],
    steps: [
      'Choose an object (start with one across the river). Set the baseline length $b$. The observer walks between the ends $A$ and $B$ of the baseline.',
      'The image of the object moves along the eyepiece scale; its end positions are marked. Read the parallax angle $p$ in the magnifier: the angle from the zero of the scale to an end image.',
      'Enter $p$ and record it: the distance $d$ is worked out. Change $b$ and check that $d$ stays the same.',
      'Choose stars and watch them from the January and July places of the Earth on its orbit. Read the parallax $p$ of each star and find its distance in parsecs and light years.',
    ],
    questions: [
      'How does the parallax angle change when the baseline is longer? Why is the Earth’s orbit used as the baseline for stars?',
      'The parallax of Sirius is $0.379″$. How far away is it in parsecs and in light years?',
      'Why is it hard to measure the distance of stars whose parallax is smaller than $0.01″$?',
      'Describe from the graph how $d$ depends on $p$ in your measurements.',
    ],
  },
};

const W = 900, H = 480, SX = 250, BY = 405, EX = 705, EY = 165, ER = 150;
const MONTHS = { kk: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
const BG = Array.from({ length: 26 }, (_, i) => [((i * 97) % 280) - 140, ((i * 53) % 250) - 125, 1 + (i % 3)]);

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Параллакс: сол жақта базис пен нысан сызбасы, оң жақта шкаласы бар окулярдағы көрініс', obj: 'Нысан', b: 'Базис b', m: 'м', p: 'Параллакс p', need: 'p параллаксын енгізіңіз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате. p = ${v}.`, zoom: 'Ұлғайтқыш', eye: 'Окуляр', bgS: 'алыс жұлдыздар', bgG: 'алыс таулар', sun: 'Күн', au: '1 а.б.', river: 'өзен', note: 'Сызба масштабсыз', month: 'Ай', pos: 'Бақылаушы', col: { n: '№', o: 'Нысан', b: 'Базис', p: 'p', d: 'd', ly: 'd, жарық жылы', ch: 'Тексеру' }, chart: 'Жұлдызға дейінгі қашықтықтың параллакске тәуелділігі', start: 'Нысанды таңдаңыз. Бейненің шеткі орны мен шкала нөлінің арасындағы бұрышты оқыңыз.', pc: 'пк', two: '2 а.б.', sec: '″' },
      { scene: 'Parallax: on the left a diagram of the baseline and the object, on the right the view in an eyepiece with a scale', obj: 'Object', b: 'Baseline b', m: 'm', p: 'Parallax p', need: 'Enter the parallax p.', ok: 'Read correctly!', bad: (v: string) => `Wrong. p = ${v}.`, zoom: 'Magnifier', eye: 'Eyepiece', bgS: 'distant stars', bgG: 'distant mountains', sun: 'Sun', au: '1 AU', river: 'river', note: 'Diagram not to scale', month: 'Month', pos: 'Observer', col: { n: 'No.', o: 'Object', b: 'Baseline', p: 'p', d: 'd', ly: 'd, light years', ch: 'Check' }, chart: 'Distance to a star against its parallax', start: 'Choose an object. Read the angle between the zero of the scale and an end image.', pc: 'pc', two: '2 AU', sec: '″' },
    );
    const objs = [...MARKS.map((o) => ({ ...o, star: false, p: 0 })), ...STARS.map((o) => ({ ...o, star: true, d: 0 }))];
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let oi = 0, b = 30, ph = Math.PI;
    const o = () => objs[oi];
    const pTrue = () => (o().star ? o().p : groundAngle(b, o().d));
    const unit = () => (o().star ? S.sec : '°');
    const fmtP = (v: number) => c.n(v, o().star ? 3 : 2) + unit();
    const oS = c.select<string>({ label: S.obj, options: objs.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { oi = Number(v); bS.setDisabled(o().star); pE.clear(); } });
    const bS = c.slider({ label: S.b, unit: S.m, min: 5, max: 50, step: 1, value: b, onInput: (v) => { b = v; pE.clear(); } });
    const pE = c.entry({ label: S.p, unit: '° / ″' });
    type Row = { name: string; star: boolean; b: number; p: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const p = pE.read(), x = o();
      if (p === null || p <= 0) { c.msg.say(S.need); return; }
      const ok = within(p, pTrue(), eyepiece(pTrue(), x.star).div);
      table.add({ name: x[c.lang], star: x.star, b, p, ok });
      if (x.star) { dots.points.push([p, parsecs(p)]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(fmtP(pTrue())));
      c.result({ object: x.id, b: x.star ? 2 : b, p, d: x.star ? parsecs(p) : groundDistance(b, p), correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', oS.el, bS.el), c.group('', pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.o, cell: (r) => r.name },
      { head: S.col.b, cell: (r) => (r.star ? S.two : `${r.b} ${S.m}`) },
      { head: S.col.p, cell: (r) => c.n(r.p, r.star ? 3 : 2) + (r.star ? S.sec : '°') },
      { head: S.col.d, cell: (r) => (r.star ? `${c.n(parsecs(r.p), 2)} ${S.pc}` : `${c.n(groundDistance(r.b, r.p), 0)} ${S.m}`) },
      { head: S.col.ly, cell: (r) => (r.star ? c.n(lightYears(parsecs(r.p)), 1) : '—') },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('p, ″', 'p, ″'), yLabel: c.t('d, пк', 'd, pc'), x: [0, 1], y: [0, 10] });
    const curve: [number, number][] = []; for (let p = 0.1; p <= 1.0001; p += 0.01) curve.push([p, parsecs(p)]);
    chart.add({ name: '', color: '#adb5bd', points: curve, dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    // eyepiece scale along y = EY + 40; value v maps to x = EX + v / span · (ER − 12)
    const scaleY = EY + 40;
    const drawScale = (span: number, div: number) => {
      const px = (ER - 26) / span, n = Math.round(span / div);
      for (let i = -n; i <= n; i++) {
        const x = EX + i * div * px, L = i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4;
        kit.line(ctx, x, scaleY, x, scaleY + L, D.ink, i % 10 === 0 ? 1 : 0.6);
        if (i % 10 === 0) kit.txt(ctx, kit.num(Math.abs(i * div), 3, c.lang).replace(/([.,]\d*?)0+$/, '$1').replace(/[.,]$/, ''), x, scaleY + 20, { size: 9, color: D.mute });
      }
      kit.line(ctx, EX - ER + 12, scaleY, EX + ER - 12, scaleY, D.ink, 1);
    };
    const image = (x: number, y: number, star: boolean, col: string) => {
      if (star) { kit.circle(ctx, x, y, 4.5, '#fff3bf', col, 1.6); kit.line(ctx, x - 8, y, x + 8, y, col, 1); kit.line(ctx, x, y - 8, x, y + 8, col, 1); }
      else { kit.line(ctx, x, y + 14, x, y - 14, col, 2.5); kit.circle(ctx, x, y - 14, 4, col, null); }
    };

    c.view3d(() => ({ o: o(), b, ph, p: pTrue() }));
    c.loop((dt) => {
      const x = o(), p = pTrue(), { span, div } = eyepiece(p, x.star), px = (ER - 26) / span;
      ph = (ph + (dt * 2 * Math.PI) / 6) % (2 * Math.PI);
      const s = Math.cos(ph); // −1 at A (January), +1 at B (July)
      st.begin();
      // ── left: the diagram
      kit.box(ctx, 15, 15, 480, 450, D.soft, D.rule, 8);
      kit.txt(ctx, S.note, 482, 452, { size: 10, color: D.mute, align: 'right' });
      kit.txt(ctx, x.star ? S.bgS : S.bgG, SX, 32, { size: 11, color: D.mute });
      if (x.star) for (let i = 0; i < 18; i++) kit.circle(ctx, 40 + i * 25, 50 + ((i * 7) % 3) * 4, 1.8, D.mute, null);
      else { ctx.fillStyle = '#c9ccd3'; ctx.beginPath(); ctx.moveTo(25, 64); for (let i = 0; i <= 12; i++) ctx.lineTo(25 + i * 39, i % 2 ? 42 : 60); ctx.lineTo(485, 64); ctx.fill(); }
      const half = x.star ? 150 : 40 + 150 * (b / 50);
      const oy = x.star ? 265 - 165 * (1 - x.p / 0.8) : BY - 70 - 190 * (x.d / 420);
      const A: [number, number] = [SX - half, BY], B: [number, number] = [SX + half, BY];
      if (x.star) {
        ctx.strokeStyle = D.mute; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.ellipse(SX, BY, 150, 32, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        kit.circle(ctx, SX, BY, 11, '#ffd43b', D.orange, 1.5);
        kit.txt(ctx, S.sun, SX, BY + 22, { size: 11, color: D.orange, weight: 600 });
        kit.line(ctx, SX, BY, A[0], BY, D.orange, 1);
        kit.txt(ctx, S.au, SX - 75, BY - 9, { size: 10, color: D.orange });
      } else {
        ctx.fillStyle = 'rgba(126,186,236,0.45)'; ctx.fillRect(15, oy + 22, 480, BY - oy - 40);
        kit.txt(ctx, S.river, 455, (oy + BY) / 2, { size: 11, color: D.waterLine });
        kit.line(ctx, A[0], BY, B[0], BY, D.woodDark, 3);
        kit.txt(ctx, `b = ${b} ${S.m}`, SX, BY + 22, { size: 12, weight: 600 });
      }
      for (const [P, lab] of [[A, x.star ? MONTHS[c.lang][0] : 'A'], [B, x.star ? MONTHS[c.lang][6] : 'B']] as const) {
        kit.line(ctx, P[0], P[1], SX, oy, P === A ? D.ac : D.red, 1.2, [5, 3]);
        const k = (60 - oy) / (oy - P[1]); // extend the line of sight to the background
        ctx.save(); ctx.beginPath(); ctx.rect(15, 15, 480, 450); ctx.clip();
        kit.line(ctx, SX, oy, SX + (SX - P[0]) * k, 60, 'rgba(61,64,72,0.3)', 1, [2, 3]);
        ctx.restore();
        kit.circle(ctx, P[0], P[1], 5, P === A ? D.ac : D.red, null);
        kit.txt(ctx, lab, P[0] + (P === A ? -10 : 10), P[1], { size: 11, weight: 600, color: P === A ? D.ac : D.red, align: P === A ? 'right' : 'left' });
      }
      kit.line(ctx, SX, oy, SX, BY, D.mute, 1, [2, 3]);
      ctx.strokeStyle = D.green; ctx.lineWidth = 1.5; ctx.beginPath();
      ctx.arc(SX, oy, 34, Math.PI / 2, Math.PI / 2 + Math.atan2(half, BY - oy)); ctx.stroke();
      kit.txt(ctx, 'p', SX - 20, oy + 44, { size: 13, weight: 700, color: D.green });
      if (x.star) image(SX, oy, true, D.ink); else { ctx.fillStyle = D.green; ctx.beginPath(); ctx.arc(SX, oy - 6, 12, 0, Math.PI * 2); ctx.fill(); kit.line(ctx, SX, oy + 6, SX, oy + 18, D.woodDark, 3); }
      kit.txt(ctx, x[c.lang], SX + 22, oy - 12, { size: 11, align: 'left', weight: 600, bg: 'rgba(255,255,255,0.85)' });
      // the observer moving along the baseline
      const ox = SX + s * half, oyy = x.star ? BY - 32 * Math.sin(ph) : BY;
      kit.line(ctx, ox, oyy, SX, oy, 'rgba(47,138,74,0.6)', 1.2);
      if (x.star) kit.circle(ctx, ox, oyy, 7, '#4f7cc9', D.line, 1.2); else kit.circle(ctx, ox, oyy, 6, '#495057', null);
      // ── right: the eyepiece
      kit.txt(ctx, S.eye, EX - ER, 12, { size: 12, weight: 600, align: 'left' });
      kit.circle(ctx, EX, EY, ER, x.star ? '#f1f3f8' : '#f4f7ec', D.line, 2);
      ctx.save(); ctx.beginPath(); ctx.arc(EX, EY, ER - 1, 0, Math.PI * 2); ctx.clip();
      for (const [bx, by, r] of BG) kit.circle(ctx, EX + bx, EY + by - 20, r, '#868e96', null);
      drawScale(span, div);
      const imgY = scaleY - 20;
      for (const [sg, col, lab] of [[1, D.ac, x.star ? MONTHS[c.lang][0] : 'A'], [-1, D.red, x.star ? MONTHS[c.lang][6] : 'B']] as const) {
        const xx = EX + sg * p * px;
        kit.line(ctx, xx, imgY - 26, xx, scaleY, col, 1, [2, 2]);
        kit.txt(ctx, lab, xx, imgY - 34, { size: 10, color: col, weight: 600 });
      }
      image(EX - s * p * px, imgY, x.star, D.ink);
      ctx.restore();
      readout(ctx, 540, 336, 160, x.star ? S.month : S.pos, x.star ? MONTHS[c.lang][Math.floor(((ph - Math.PI + 4 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI) * 12) % 12] : `${c.n(((s + 1) / 2) * b, 0)} ${S.m}`);
      kit.txt(ctx, `${c.t('бөлік', 'division')}: ${c.n(div, div < 0.01 ? 3 : div < 0.1 ? 2 : div < 1 ? 1 : 0)}${unit()}`, 620, 410, { size: 11, color: D.mute });
      const mx = EX + p * px;
      kit.inset(ctx, [mx - 30, scaleY - 30, 60, 56], [720, 330, 160, 135], () => { drawScale(span, div); kit.line(ctx, mx, imgY - 26, mx, scaleY, D.ac, 1, [2, 2]); }, S.zoom);
    });
    c.msg.say(S.start);
  },
});
