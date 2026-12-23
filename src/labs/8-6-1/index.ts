/** 8.6-1 Permanent magnets: iron-filing pictures of the field, and a compass that measures the field on the magnet's axis. */
import * as kit from '../../kit';
import { B_EARTH, MOMENT, POLE_GAP, axialField, deflection, fieldFromAngle } from './physics';
import { barPoles, drawBar, drawHorseshoe, drawFilings, compass, drag, fieldAt, type Pole } from '../_lib/C-magnet';
import { filingsDense, label } from '../_lib/QA-R';
import { miniPlot } from '../_lib/QA-J';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрақты магниттің қасиеттерін зерттеу, магнит өрісінің бейнесін темір үгінділерімен алу және магнит өрісінің магниттен қашықтыққа қалай тәуелді екенін компас арқылы анықтау.',
    equipment: ['Жолақ магниттер (2 дана) және таға тәрізді магнит', 'Темір үгінділері, картон парақ', 'Компас', 'Сызғыш'],
    theory: [
      'Магниттің екі полюсі бар: солтүстік (N) және оңтүстік (S). Аттас полюстер тебіседі, әр аттас полюстер тартылады. Магнит өрісінің күш сызықтары N полюстен шығып, S полюске кіреді.',
      'Темір үгінділері магнит өрісінде кішкене магнит тілшелеріне айналып, күш сызықтарының бойымен тізіледі. Сызықтар жиі орналасқан жерде өріс күшті.',
      'Компас тілшесі Жердің магнит өрісі $B_"Ж"$ мен магнит өрісінің $B$ қосындысы бағытымен орналасады. Егер магнит өрісі Жер өрісіне перпендикуляр болса: $$"tg" α = B/{B_"Ж"}$$ мұндағы $B_"Ж" ≈ 20$ мкТл.',
    ],
    steps: [
      'Суретті таңдап, «Үгінді себу» батырмасын басыңыз. Күш сызықтарының пішінін сызып алыңыз.',
      'Компасты тінтуірмен жылжытып, оның тілшесі күш сызықтарына жанама бағытталатынын тексеріңіз.',
      '«Бір магнит» суретінде компасты магниттің осіне (сызғышқа) қойыңыз. Ұлғайтылған компастан ауытқу бұрышын $α$ оқып, кестеге жазыңыз.',
      'Компасты $10$ см-ден $26$ см-ге дейін жылжытып, өлшеуді қайталаңыз. Әр өлшеуде $B = B_"Ж" "tg" α$ есептеледі.',
    ],
    questions: [
      'Күш сызықтары магниттің қай жерінде ең жиі? Неге?',
      'Аттас және әр аттас полюстер жақындағанда өріс бейнесі қалай өзгереді?',
      'Қашықтық екі есе артқанда магнит өрісі шамамен неше есе кемиді?',
      'Неге компаспен өлшеу кезінде магниттің осі шығыс–батыс бағытында болуы керек?',
    ],
  },
  en: {
    aim: 'To study the properties of permanent magnets, to see the shape of their field with iron filings, and to find with a compass how the field depends on the distance from the magnet.',
    equipment: ['Two bar magnets and a horseshoe magnet', 'Iron filings and a sheet of card', 'A compass', 'A ruler'],
    theory: [
      'A magnet has two poles: north (N) and south (S). Like poles repel, unlike poles attract. Magnetic field lines leave the N pole and enter the S pole.',
      'In a magnetic field iron filings become tiny compass needles and line up along the field lines. Where the lines are close together, the field is strong.',
      'A compass needle points along the sum of the Earth’s field $B_E$ and the field of the magnet $B$. If the field of the magnet is at right angles to the Earth’s field: $$"tan" α = B/{B_E}$$ where $B_E ≈ 20$ μT.',
    ],
    steps: [
      'Choose a picture and press "Sprinkle filings". Sketch the shape of the field lines.',
      'Drag the compass with the mouse and check that its needle lies along the field lines.',
      'In the "One magnet" picture put the compass on the axis of the magnet (on the ruler). Read the deflection angle $α$ on the large compass and enter it.',
      'Move the compass from $10$ cm to $26$ cm and repeat. For each reading $B = B_E "tan" α$ is worked out.',
    ],
    questions: [
      'Where near the magnet are the field lines closest together? Why?',
      'How does the picture change when like poles and unlike poles face each other?',
      'About how many times weaker is the field when the distance doubles?',
      'Why must the magnet point east–west when you measure with the compass?',
    ],
  },
};

const W = 900, H = 480, PX = 15, TOM = 0.01 / PX, AX = 220, AY = 250;
type Pic = 'one' | 'attract' | 'repel' | 'horse';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Магнит, темір үгінділері, компас және сызғыш', pic: 'Сурет', pics: { one: 'Бір магнит', attract: 'Әр аттас полюстер', repel: 'Аттас полюстер', horse: 'Таға тәрізді магнит' }, sow: 'Үгінді себу', wipe: 'Үгіндіні алу', a: 'Ауытқу бұрышы α', need: 'Бұрышты жазыңыз.', onAxis: '«Бір магнит» суретінде компасты сызғышқа, 10 см-ден алыс қойыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. α = ${v}°.`, big: 'Компас (ұлғайтылған)', north: 'Солтүстік', earth: 'Жер өрісі', col: { n: '№', r: 'r, см', a: 'α, °', B: 'B = BЖ·tg α, мкТл', ch: 'Тексеру' }, chart: 'Магнит өрісінің осьтегі қашықтыққа тәуелділігі', cm: 'см', yours: 'Сіздің өлшеулеріңіз' },
      { scene: 'A magnet, iron filings, a compass and a ruler', pic: 'Picture', pics: { one: 'One magnet', attract: 'Unlike poles', repel: 'Like poles', horse: 'Horseshoe magnet' }, sow: 'Sprinkle filings', wipe: 'Remove filings', a: 'Deflection angle α', need: 'Enter the angle.', onAxis: 'In the "One magnet" picture put the compass on the ruler, farther than 10 cm.', ok: 'Correct!', bad: (v: string) => `Wrong. α = ${v}°.`, big: 'Compass (close-up)', north: 'North', earth: 'Earth’s field', col: { n: 'No.', r: 'r, cm', a: 'α, °', B: 'B = BE·tan α, μT', ch: 'Check' }, chart: 'Field on the axis against distance', cm: 'cm', yours: 'Your measurements' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pic: Pic = 'one', sown = false, fade = 0, cx = AX + 16 * PX, cy = AY, needle = -Math.PI / 2;
    let poles: Pole[] = [], bars: [number, number, number][] = [], strokes: number[][] = [[], [], []];
    const build = () => {
      const m = (x: number, y: number, a: number) => { bars.push([x, y, a]); poles.push(...barPoles(x * TOM, y * TOM, POLE_GAP, a, MOMENT)); };
      poles = []; bars = [];
      if (pic === 'one') m(AX, AY, 0);
      else if (pic === 'attract') { m(170, AY, 0); m(410, AY, 0); }
      else if (pic === 'repel') { m(170, AY, 0); m(410, AY, Math.PI); }
      else { const q = (MOMENT / POLE_GAP) * 1.2; poles = [{ x: 242 * TOM, y: 300 * TOM, q }, { x: 358 * TOM, y: 300 * TOM, q: -q }]; }
      strokes = filingsDense(poles, [20, 20, 590, 440], TOM, 5200, inside);
    };
    const inside = (x: number, y: number) => {
      if (pic === 'horse') { const d = Math.hypot(x - 300, y - 208); return (Math.abs(Math.abs(x - 300) - 58) < 15 && y > 208 && y < 302) || (y <= 208 && d > 43 && d < 73); }
      return bars.some(([bx, by]) => Math.abs(x - bx) < 62 && Math.abs(y - by) < 17);
    };
    const r = () => (cx - AX) / PX;
    const onAxis = () => pic === 'one' && cy === AY && r() >= 9.95;
    const target = () => { const [bx, by] = fieldAt(poles, cx * TOM, cy * TOM); return Math.atan2(by - B_EARTH, bx); };
    const picSel = c.select<Pic>({ label: S.pic, options: (['one', 'attract', 'repel', 'horse'] as Pic[]).map((p) => ({ value: p, text: S.pics[p] })), value: 'one', onChange: (v) => { pic = v; build(); if (inside(cx, cy) || cy === AY && pic !== 'one') { cx = 520; cy = 400; } } });
    const sowB = c.button(S.sow, () => { sown = !sown; sowB.textContent = sown ? S.wipe : S.sow; });
    const aE = c.entry({ label: S.a, unit: '°' });
    type Row = { r: number; a: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!onAxis()) { c.msg.say(S.onAxis); return; }
      const a = aE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const tru = deflection(axialField(r() / 100)), ok = Math.abs(a - tru) <= 1 + kit.slack(tru);
      table.add({ r: r(), a, ok });
      pts.points.push([r(), fieldFromAngle(a) * 1e6]); pts.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tru, 0)));
      c.result({ r_cm: r(), alpha_deg: a });
    }, 'pri');
    c.panel(c.group('', picSel.el, c.acts(sowB)), c.group('', aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.r, cell: (x) => c.n(x.r, 0) },
      { head: S.col.a, cell: (x) => c.n(x.a, 0) },
      { head: S.col.B, cell: (x) => c.n(fieldFromAngle(x.a) * 1e6, 0) },
      { head: S.col.ch, cell: (x) => (x.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, см', 'r, cm'), yLabel: c.t('B, мкТл', 'B, μT'), x: [8, 28], y: [0, 300], autoY: true });
    const pts = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    const ymax = () => { const m = Math.max(40, ...pts.points.map((p) => p[1])); return Math.ceil(m / 40) * 40; };
    drag(st, (x, y) => Math.hypot(x - cx, y - cy) < 26, (x, y) => {
      const nx = kit.clamp(x, 40, 600), ny = kit.clamp(y, 40, 440);
      if (inside(nx, ny)) return;
      cx = nx; cy = ny;
      if (pic === 'one' && Math.abs(cy - AY) < 20 && cx > AX + 9 * PX) { cy = AY; cx = AX + Math.round((cx - AX) / PX) * PX; }
    });
    build();

    c.view3d(() => ({ pic, sown, fade, cx, cy, needle, poles, strokes, bars, r: r(), O: [AX, AY, PX] }));
    c.loop((dt) => {
      fade = kit.clamp(fade + (sown ? dt : -dt) * 2, 0, 1);
      let d = target() - needle; d = Math.atan2(Math.sin(d), Math.cos(d)); needle += d * Math.min(1, dt * 5);
      st.begin();
      kit.box(ctx, 14, 14, 602, 452, '#fbf8f1', D.rule, 4);
      if (pic === 'one') {
        kit.box(ctx, AX - 8, AY + 22, 26 * PX + 16, 26, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: AX, y: AY + 22, from: 0, to: 26, px: PX, minor: 1, major: 2, side: -1, tick: 8, size: 9 });
        kit.txt(ctx, `r, ${S.cm}`, AX + 26 * PX + 4, AY + 58, { size: 11, color: D.mute, align: 'right' });
      }
      if (fade > 0) drawFilings(ctx, strokes, fade);
      if (pic === 'horse') drawHorseshoe(ctx, 300, 302, 90, 150);
      for (const [x, y, a] of bars) drawBar(ctx, x, y, 120, 30, a);
      compass(ctx, cx, cy, 20, needle, { lang: c.lang });
      if (pic === 'one' && cy === AY) kit.txt(ctx, `r = ${c.n(r(), 0)} ${S.cm}`, cx, cy - 32, { size: 12, bg: 'rgba(255,255,255,0.85)' });
      kit.arrow(ctx, 590, 90, 590, 40, D.mute, 2);
      label(ctx, S.earth, 582, 104, { align: 'right' });
      kit.txt(ctx, S.big, 765, 24, { size: 12, color: D.mute });
      kit.txt(ctx, S.north, 765, 42, { size: 11, color: D.mute });
      compass(ctx, 765, 150, 95, needle, { dial: true });
      kit.txt(ctx, `${c.t('BЖ', 'BE')} ≈ ${c.n(B_EARTH * 1e6, 0)} ${c.t('мкТл', 'μT')}`, 765, 264, { size: 12, color: D.mute });
      miniPlot(ctx, { x: 690, y: 318, w: 180, h: 110, xr: [8, 28], yr: [0, ymax()], xStep: 4, yStep: ymax() / 4, xLabel: c.t('r, см', 'r, cm'), yLabel: c.t('B, мкТл', 'B, μT'), lang: c.lang, title: S.yours, sets: [{ pts: pts.points as [number, number][], color: '#2f6fdf' }] });
    });
    c.msg.say(c.t('Үгінді себіп, өріс бейнесін қараңыз. Компасты тінтуірмен жылжытыңыз.', 'Sprinkle the filings and look at the field. Drag the compass with the mouse.'));
  },
});
