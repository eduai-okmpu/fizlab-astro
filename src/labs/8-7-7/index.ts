/** 8.7-7 Ray paths in converging and diverging lenses: a parallel beam through a lens makes a light spot on a screen; its diameter against the distance gives the focal length. */
import * as kit from '../../kit';
import { spotD, focalFromSpot, randomDiv, power } from './physics';
import { ray, lens } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';
import { infoCard } from '../_lib/QA-G';
import { zoomAt, rail, holder, frame, withinHalf, linFit } from '../_lib/QA-S';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жинағыш және шашыратқыш линзалардағы сәулелер жолын зерттеу: параллель шоқтың линзадан кейін қалай жиналатынын немесе шашырайтынын экрандағы жарық дақтың диаметрі арқылы өлшеу және линзалардың фокус аралығын анықтау.',
    equipment: ['Шкаласы бар оптикалық орындық', 'Параллель жарық шоғын беретін шам және диаметрі $d_0 = 20$ мм тесігі бар диафрагма', 'Жинағыш және шашыратқыш линзалар', 'Миллиметрлік сызғышы бар экран'],
    theory: [
      'Жинағыш линза оське параллель сәулелерді линзаның артындағы бас фокусқа $F$ жинайды, ал фокустан кейін сәулелер қайтадан тарайды. Шашыратқыш линза параллель сәулелерді шашыратады: олардың созындылары линзаның алдындағы жалған фокуста қиылысады. Шашыратқыш линзаның фокус аралығы теріс деп алынады: $F < 0$.',
      'Линзадан $L$ қашықтықтағы экрандағы дақтың диаметрі $D$ ұқсас үшбұрыштардан табылады. Шашыратқыш линза үшін: $$D/d_0 = {L + |F|}/{|F|}$$ Жинағыш линза үшін фокусқа дейін $D/d_0 = {F - L}/F$, фокустан кейін $D/d_0 = {L - F}/F$. Бұдан $F$-ті есептеуге болады.',
      'Линзаның оптикалық күші $D = 1/F$ (диоптрия, дптр): жинағыш линзада ол оң, шашыратқышта теріс.',
    ],
    steps: [
      'Линзаны таңдаңыз. Экранды жүгірткімен немесе тінтуірмен жылжытып, линзадан экранға дейінгі қашықтықты $L$ орнатыңыз.',
      '«Экран» терезесінде дақтың диаметрін $D$ миллиметрлік сызғыш бойынша оқыңыз: сызғыштың нөлі дақтың центрінде, сондықтан $D$ — дақтың оң жақ шетінің көрсетуінің екі еселенгені. Шетті ұлғайтқыштан қараңыз.',
      '$D$ мәнін енгізіп, кестеге жазыңыз. Кестеде фокус аралығы $F$ пен оптикалық күш есептеледі.',
      'Әр линза үшін $L$-ді $2$-ден $40$ см-ге дейін өзгертіп, кемінде бес өлшеу жасаңыз. Графиктен жинағыш линза үшін дақтың ең кіші болатын жерін, шашыратқыш линза үшін түзудің $D = 0$ болатын нүктесін табыңыз.',
    ],
    questions: [
      'Сіздің өлшеулеріңізде жинағыш линзаның дағы экранды алыстатқанда қалай өзгерді? Шашыратқыш линзаныкі ше? Графиктерінің пішіндері неге әртүрлі?',
      'Жинағыш линзаның графигіндегі ең кіші дақтың орны мен кестеден есептелген $F$ сәйкес келе ме?',
      'Шашыратқыш линзаның графигін $D = 0$-ге дейін созғанда түзу $L$ осін қай жерде қияды? Бұл нүкте нені білдіреді?',
      'Белгісіз шашыратқыш линзаның фокус аралығы мен оптикалық күші неге тең болды?',
    ],
  },
  en: {
    aim: 'To study ray paths in converging and diverging lenses: to measure how a parallel beam comes together or spreads out behind a lens from the diameter of the light spot on a screen, and to find the focal lengths of the lenses.',
    equipment: ['An optical bench with a scale', 'A lamp giving a parallel beam and a stop with a hole of diameter $d_0 = 20$ mm', 'Converging and diverging lenses', 'A screen with a millimetre ruler'],
    theory: [
      'A converging lens brings rays parallel to its axis together at the principal focus $F$ behind the lens; beyond the focus the rays spread out again. A diverging lens spreads parallel rays out: their extensions meet at the virtual focus in front of the lens. The focal length of a diverging lens is taken as negative: $F < 0$.',
      'The diameter $D$ of the spot on a screen a distance $L$ from the lens follows from similar triangles. For a diverging lens: $$D/d_0 = {L + |F|}/{|F|}$$ For a converging lens, before the focus $D/d_0 = {F - L}/F$, and beyond the focus $D/d_0 = {L - F}/F$. From this $F$ can be worked out.',
      'The optical power of a lens is $D = 1/F$ (dioptres, D): positive for a converging lens, negative for a diverging one.',
    ],
    steps: [
      'Choose a lens. Move the screen with the slider or the mouse to set the distance $L$ from the lens to the screen.',
      'In the "Screen" window read the diameter $D$ of the spot on the millimetre ruler: the zero of the ruler is at the centre of the spot, so $D$ is twice the reading at the right edge of the spot. Look at the edge in the magnifier.',
      'Enter $D$ and record it. The table works out the focal length $F$ and the optical power.',
      'For each lens change $L$ from $2$ to $40$ cm and make at least five measurements. On the graph find where the spot of the converging lens is smallest, and where the line of the diverging lens reaches $D = 0$.',
    ],
    questions: [
      'In your measurements, how did the spot of the converging lens change as the screen moved away? And that of the diverging lens? Why are the shapes of their graphs different?',
      'Does the place of the smallest spot on the graph of the converging lens agree with the $F$ worked out in the table?',
      'When you extend the line of the diverging lens down to $D = 0$, where does it cut the $L$ axis? What does that point mean?',
      'What were the focal length and the optical power of the unknown diverging lens?',
    ],
  },
};

const W = 900, H = 460, LX = 232, AY = 196, PXH = 9, VK = 2.4, D0 = 20, RAIL = 410, SH = 132;
const COLS = ['#2f6fdf', '#1c7ed6', '#0b7285', '#e8590c', '#d9822b', '#c2255c', '#7a4fc2'];
const KV = 2.1, VX = 616, VY = 30, VW = 274, VH = 230;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Параллель жарық шоғы, линза және экран бүйірінен; экрандағы жарық дақ және миллиметрлік сызғыш', lens: 'Линза', conv: 'Жинағыш', div: 'Шашыратқыш', unk: 'Белгісіз шашыратқыш линза', L: 'Линзадан экранға дейін L', D: 'Дақтың диаметрі D', need: 'Дақтың диаметрін D миллиметрмен жазыңыз.', ok: (F: string) => `Дұрыс! Осы өлшеуден F = ${F} см.`, bad: (v: string) => `Дәл емес. Сызғыш бойынша D ≈ ${v} мм.`, focus: 'Экран фокуста: дақтың диаметрін өлшеу қиын. Экранды жылжытыңыз.', view: 'Экран (алдынан), сызғыш миллиметрмен', zoom: 'Ұлғайтқыш: дақтың оң жақ шеті', lamp: 'шам', stop: 'диафрагма', scr: 'экран', card: 'Линза', col: { n: '№', l: 'Линза', L: 'L, см', D: 'D, мм', F: 'F, см', P: 'Оптикалық күш, дптр', ch: 'Тексеру' }, chart: 'Дақ диаметрінің экранға дейінгі қашықтыққа тәуелділігі', ax: ['L, см', 'D, мм'] },
      { scene: 'A parallel beam, a lens and a screen from the side; the light spot on the screen and a millimetre ruler', lens: 'Lens', conv: 'Converging', div: 'Diverging', unk: 'Unknown diverging lens', L: 'Lens to screen L', D: 'Spot diameter D', need: 'Enter the spot diameter D in millimetres.', ok: (F: string) => `Correct! From this reading F = ${F} cm.`, bad: (v: string) => `Too far off. On the ruler D ≈ ${v} mm.`, focus: 'The screen is at the focus: the spot is too small to measure. Move the screen.', view: 'Screen (front view), ruler in millimetres', zoom: 'Magnifier: the right edge of the spot', lamp: 'lamp', stop: 'stop', scr: 'screen', card: 'Lens', col: { n: 'No.', l: 'Lens', L: 'L, cm', D: 'D, mm', F: 'F, cm', P: 'Optical power, D', ch: 'Check' }, chart: 'Spot diameter against the distance to the screen', ax: ['L, cm', 'D, mm'] },
    );
    const cm = c.t('см', 'cm'), mm = c.t('мм', 'mm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const FS = [10, 15, 20, -10, -15, -20, randomDiv()];
    const name = (i: number) => (i === 6 ? S.unk : `${FS[i] > 0 ? S.conv : S.div}, F = ${FS[i] > 0 ? '+' : '−'}${Math.abs(FS[i])} ${cm}`);
    let li = 1, L = 12;
    const F = () => FS[li];
    const lS = c.select<string>({ label: S.lens, options: FS.map((_, i) => ({ value: String(i), text: name(i) })), value: '1', onChange: (v) => { li = Number(v); dE.clear(); } });
    const LS = c.slider({ label: S.L, unit: cm, min: 2, max: 40, step: 0.5, value: L, digits: 1, onInput: (v) => { L = v; dE.clear(); } });
    const dE = c.entry({ label: S.D, unit: mm });
    type Row = { l: number; L: number; D: number; ok: boolean };
    const Fof = (r: Row) => focalFromSpot(D0, r.D, r.L, FS[r.l] > 0 && r.L > FS[r.l]);
    const recB = c.button(c.w.record, () => {
      const d = dE.read(), dt = spotD(D0, F(), L);
      if (d === null || d < 0) { c.msg.say(S.need); return; }
      if (dt < 2) { c.msg.say(S.focus); return; }
      const ok = withinHalf(d, dt, 2);
      const r = { l: li, L, D: d, ok };
      table.add(r);
      dots[li].points.push([L, d]); dots[li].points.sort((p, q) => p[0] - q[0]);
      const fit = F() < 0 ? linFit(dots[li].points) : null;
      if (fit && dots[li].points.length > 1) lines[li].points = [[-fit[0] / fit[1], 0], [40, fit[0] + 40 * fit[1]]];
      chart.draw();
      c.msg.say(ok ? S.ok(c.n(Fof(r), 1)) : S.bad(c.n(dt, 0)));
      c.result({ lens: li, L_cm: L, D_mm: d, F_cm: Number(Fof(r).toFixed(2)) });
    }, 'pri');
    c.panel(c.group('', lS.el, LS.el), c.group('', dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => name(r.l) },
      { head: S.col.L, cell: (r) => c.n(r.L, 1) },
      { head: S.col.D, cell: (r) => c.n(r.D, 0) },
      { head: S.col.F, cell: (r) => c.n(Fof(r), 1) },
      { head: S.col.P, cell: (r) => c.n(power(Fof(r)), 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.ax[0], yLabel: S.ax[1], x: [-25, 40], y: [0, 100], legend: true });
    const dots = FS.map((_, i) => chart.add({ name: name(i), color: COLS[i], points: [], dots: true }));
    const lines = FS.map((_, i) => chart.add({ name: '', color: COLS[i], points: [], dash: [6, 4] }));

    const xs = () => LX + L * PXH;
    drag(st, (x, y) => Math.abs(x - xs()) < 20 && y > AY - SH - 10 && y < RAIL + 26, (x) => LS.set(kit.clamp(Math.round(((x - LX) / PXH) * 2) / 2, 2, 40)));

    /** The front view of the screen: the spot and a millimetre ruler with its zero at the centre. */
    const cx = VX + VW / 2, cy = VY + 116, ry = cy;
    const face = (k = 1) => {
      ctx.save(); ctx.beginPath(); ctx.rect(VX + 2, VY + 2, VW - 4, VH - 4); ctx.clip();
      ctx.fillStyle = '#fbfbf8'; ctx.fillRect(VX, VY, VW, VH);
      const d = Math.max(0.6, spotD(D0, F(), L)), r = (d / 2) * KV, al = Math.min(1, 0.25 + 22 / (d + 6));
      ctx.fillStyle = `rgba(255,200,70,${al})`; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(220,150,20,0.9)'; ctx.lineWidth = 1 / k; ctx.stroke();
      kit.box(ctx, VX + 8, ry, VW - 16, 30, 'rgba(255,250,225,0.55)', 'rgba(150,130,70,0.8)', 2);
      for (let v = -60; v <= 60; v++) {
        const X = cx + v * KV, L2 = v % 10 === 0 ? 12 : v % 5 === 0 ? 8 : 5;
        if (X < VX + 10 || X > VX + VW - 10) continue;
        kit.line(ctx, X, ry, X, ry + L2, D.ink, (v % 10 === 0 ? 1 : 0.6) / Math.max(1, k * 0.6));
        if (v % 10 === 0) kit.txt(ctx, String(Math.abs(v)), X, ry + 21, { size: k > 1 ? 4 : 9, color: D.ink });
      }
      ctx.restore();
    };

    c.view3d(() => ({ li, F: F(), L, unk: li === 6 }));
    c.loop(() => {
      st.begin();
      const X = xs(), Fv = F();
      rail(ctx, LX, RAIL, 40, PXH, 5);
      kit.box(ctx, 20, RAIL, LX - 32, 26, '#eceef2', D.line, 3);
      kit.line(ctx, 18, AY, X + 20, AY, D.mute, 1, [8, 5]);
      // lamp, stop, lens, screen
      kit.box(ctx, 22, AY - 32, 44, 64, '#4a4f58', D.ink, 6);
      kit.circle(ctx, 60, AY, 14, '#fff3bf', '#c88a00');
      kit.box(ctx, 88, AY - 60, 6, 60 - D0 / 2 * VK, '#3d4048', null, 1); kit.box(ctx, 88, AY + D0 / 2 * VK, 6, 60 - D0 / 2 * VK, '#3d4048', null, 1);
      kit.txt(ctx, S.lamp, 44, AY - 44, { size: 11, color: D.mute }); kit.txt(ctx, S.stop, 91, AY - 72, { size: 11, color: D.mute });
      for (const [x, top] of [[44, AY + 32], [91, AY + 60], [LX, AY + 52]] as const) holder(ctx, x, top, RAIL);
      // rays at five heights of the beam; after the lens y = h·(1 − x/F)
      ctx.save(); ctx.beginPath(); ctx.rect(0, AY - SH - 6, W, 2 * SH + 12); ctx.clip();
      for (const h of [-1, -0.5, 0, 0.5, 1]) {
        const y0 = AY - h * (D0 / 2) * VK, yS = AY - h * (D0 / 2) * VK * (1 - L / Fv);
        ray(ctx, 72, y0, LX, y0, { color: '#e8a10c', w: 1.5, mid: h !== 0 });
        ray(ctx, LX, y0, X, yS, { color: '#e8a10c', w: 1.5, mid: false });
        if (Fv < 0 && h) { const xf = Math.max(100, LX + Fv * PXH), t = (xf - LX) / (Fv * PXH); kit.line(ctx, LX, y0, xf, y0 + (AY - y0) * t, '#e8a10c', 1, [4, 4]); }
      }
      ctx.restore();
      lens(ctx, LX, AY, 50, Fv > 0 ? 'conv' : 'div');
      holder(ctx, X, AY + SH, RAIL);
      kit.box(ctx, X - 4, AY - SH, 8, 2 * SH, '#fbfbf8', D.line, 2);
      kit.txt(ctx, S.scr, X, AY - SH - 10, { size: 11, color: D.mute });
      infoCard(ctx, 20, 12, 228, [[name(li), D.ink, true], `L = ${c.n(L, 1)} ${cm}`], { title: S.card, size: 13, gap: 21 });
      // the screen from the front and the magnifier on the edge of the spot
      face();
      frame(ctx, VX, VY, VW, VH, '', 'rgba(0,0,0,0)');
      kit.txt(ctx, S.view, VX + 2, VY - 9, { size: 11, align: 'left', color: D.mute });
      const r = (Math.max(0.6, spotD(D0, Fv, L)) / 2) * KV;
      zoomAt(ctx, Math.min(cx + r, VX + VW - 20), ry + 8, 3.4, [VX, VY + VH + 26, VW, 112], face, S.zoom);
    });
    c.msg.say(c.t('Экранды жылжытып, дақтың диаметрін миллиметрлік сызғыштан оқыңыз.', 'Move the screen and read the spot diameter on the millimetre ruler.'));
  },
});
