/** 9.4C-2 Research: physics and astronomy in our worldview. Put discoveries on a timeline, follow the growth of the known Universe and repeat three historical measurements. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { EVENTS, KNOWN_SIZE, eratosthenes, parallaxLy, hubbleDistance, matchScore } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Физика мен астрономиядағы негізгі ашылулардың адамның дүниетанымын қалай өзгерткенін зерттеу: ашылуларды уақыт шкаласына орналастыру, тарихи өлшеулерді қайталау және шағын зерттеу жобасын дайындау.',
    equipment: ['Ашылулар карточкалары және уақыт шкаласы', 'Тарихи өлшеулердің деректері', 'Жоба парағы'],
    theory: [
      'Ежелгі ғалымдар Жерді Әлемнің орталығы деп санады (Птолемей). Коперник, Кеплер, Галилей мен Ньютонның еңбектерінен кейін Жер Күнді айналатын көп планетаның бірі екені белгілі болды.',
      'Эратосфен (б.з.б. III ғ.) Жердің шеңберін алғаш өлшеді: $$C = {360°}/φ·s$$ мұндағы $φ$ — екі қаладағы Күн сәулелерінің бұрыштарының айырмасы, $s$ — қалалар арақашықтығы.',
      'Жұлдызға дейінгі қашықтық оның жылдық параллаксы $p$ бойынша табылады: $$d = 1/p$$ ($d$ — парсекпен, $p$ — доғалық секундпен; $1 "пк" = 3,26$ жарық жылы). Хаббл заңы бойынша галактикалар бізден қашықтығына пропорционал жылдамдықпен алыстайды: $$d = v/{H_0}$$ $H_0 ≈ 70 "км/(с·Мпк)"$.',
      'Әр ғасырда белгілі Әлемнің өлшемі артып отырды: Жер шеңберінен ($4·10^7 "м"$) бақыланатын Әлемге ($4·10^{26} "м"$) дейін.',
    ],
    steps: [
      'Ашылулар карточкаларын уақыт шкаласындағы тиісті жылға сүйреңіз (немесе тізімнен таңдап, «Орналастыру» батырмасын басыңыз). «Тексеру» батырмасымен тексеріңіз.',
      'Төмендегі графиктен белгілі Әлем өлшемінің қалай өскенін қараңыз: қай ғасырда ол ең күрт өсті?',
      'Тарихи өлшеулерді қайталаңыз: Эратосфен бойынша $C$, Бессель бойынша $d$, Хаббл заңы бойынша $d$ есептеп, жауабыңызды енгізіңіз.',
      'Жоба: бір ашылуды таңдап, ол адамзаттың дүниетанымын қалай өзгерткені туралы 1 беттік эссе немесе 3–5 слайдтан тұратын таныстырылым дайындаңыз.',
    ],
    questions: [
      'Гелиоцентрлік жүйе адамзаттың өзі туралы түсінігін қалай өзгертті?',
      'Неге Ньютонның тартылыс заңын бірінші «әмбебап» физикалық заң деп атайды?',
      'Әлемнің ұлғаюы және реликтілік сәуле Әлемнің тарихы туралы не айтады?',
      'Қазақстанның ғарышты зерттеудегі рөлі қандай (Байқоңыр, ғарышкерлер)?',
    ],
  },
  en: {
    aim: 'To study how the main discoveries of physics and astronomy changed people’s view of the world: place discoveries on a timeline, repeat historical measurements and prepare a short research project.',
    equipment: ['Discovery cards and a timeline', 'Data of historical measurements', 'A project sheet'],
    theory: [
      'Ancient scholars thought the Earth was the centre of the Universe (Ptolemy). After Copernicus, Kepler, Galileo and Newton it became clear that the Earth is one of many planets going round the Sun.',
      'Eratosthenes (3rd century BC) was the first to measure the Earth’s circumference: $$C = {360°}/φ·s$$ where $φ$ is the difference in the Sun’s angle at two towns and $s$ is the distance between them.',
      'The distance to a star follows from its yearly parallax $p$: $$d = 1/p$$ ($d$ in parsecs, $p$ in arcseconds; $1 "pc" = 3.26$ light years). By Hubble’s law galaxies move away from us with speeds proportional to their distance: $$d = v/{H_0}$$ with $H_0 ≈ 70 "km/(s·Mpc)"$.',
      'Century after century the known Universe grew: from the Earth’s circumference ($4·10^7 "m"$) to the observable Universe ($4·10^{26} "m"$).',
    ],
    steps: [
      'Drag the discovery cards onto the right years on the timeline (or choose them in the lists and press Place). Check with the Check button.',
      'Look at the graph below of how the size of the known Universe grew: in which century did it grow fastest?',
      'Repeat the historical measurements: work out $C$ by Eratosthenes, $d$ by Bessel and $d$ by Hubble’s law, and enter your answers.',
      'Project: choose one discovery and prepare a one-page essay or a talk of 3–5 slides on how it changed people’s view of the world.',
    ],
    questions: [
      'How did the Sun-centred system change how people saw themselves?',
      'Why is Newton’s law of gravitation called the first "universal" law of physics?',
      'What do the expansion of the Universe and the cosmic microwave background tell us about the history of the Universe?',
      'What part has Kazakhstan played in space exploration (Baikonur, cosmonauts)?',
    ],
  },
};

const W = 900, H = 470, LY0 = 262, CW = 132, CH = 44;
const slotX = (i: number) => 74 + i * 68;
const slotY = (i: number) => (i % 2 === 0 ? 168 : 312);
const CALCS = ['erat', 'bes', 'hub'] as const;
type Calc = (typeof CALCS)[number];

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Ашылулардың уақыт шкаласы және тарихи өлшеулердің деректері', ev: 'Ашылу', yr: 'Жыл', place: 'Орналастыру', check: 'Тексеру', calc: 'Тарихи өлшеу', ans: 'Жауап', checkA: 'Жауапты тексеру', none: 'Алдымен карточкаларды орналастырыңыз.', all: 'Тамаша! Барлық ашылу өз орнында.', part: (k: number) => `Дұрыс: ${k} / ${EVENTS.length}. Қызыл карточкаларды ауыстырыңыз.`, need: 'Жауапты енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс жауап ≈ ${v}.`, tray: 'Карточкаларды уақыт шкаласына сүйреңіз', bc: 'б.з.б.', match: 'Уақыт шкаласы', col: { n: '№', t: 'Тапсырма', a: 'Сіздің жауабыңыз', r: 'Дұрыс жауап', ch: 'Тексеру' }, chart: 'Белгілі Әлем өлшемінің өсуі (lg, метр)' },
      { scene: 'A timeline of discoveries and the data of historical measurements', ev: 'Discovery', yr: 'Year', place: 'Place', check: 'Check', calc: 'Historical measurement', ans: 'Answer', checkA: 'Check the answer', none: 'Place some cards first.', all: 'Excellent! Every discovery is in its place.', part: (k: number) => `Right: ${k} / ${EVENTS.length}. Move the red cards.`, need: 'Enter your answer.', ok: 'Correct!', bad: (v: string) => `Wrong. The right answer is about ${v}.`, tray: 'Drag the cards onto the timeline', bc: 'BC', match: 'Timeline', col: { n: 'No.', t: 'Task', a: 'Your answer', r: 'Right answer', ch: 'Check' }, chart: 'Growth of the known Universe (lg of size in metres)' },
    );
    const CN: Record<Calc, { name: string; data: string; ask: string; unit: string; v: number; d: number }> = {
      erat: { name: c.t('Эратосфен', 'Eratosthenes'), data: c.t('Сиенада күн тас төбеде, Александрияда φ = 7,2°; қалалар арасы s = 800 км', 'Sun overhead at Syene, φ = 7.2° at Alexandria; the towns are s = 800 km apart'), ask: c.t('Жердің шеңбері C = ? км', 'Earth’s circumference C = ? km'), unit: c.t('км', 'km'), v: eratosthenes(7.2, 800), d: 0 },
      bes: { name: c.t('Бессель', 'Bessel'), data: c.t('61 Аққу жұлдызының параллаксы p = 0,314″ (1838 ж.); 1 пк = 3,26 жарық жылы', 'Parallax of the star 61 Cygni p = 0.314″ (1838); 1 pc = 3.26 light years'), ask: c.t('Қашықтық d = ? жарық жылы', 'Distance d = ? light years'), unit: c.t('ж.ж.', 'ly'), v: parallaxLy(0.314), d: 1 },
      hub: { name: c.t('Хаббл', 'Hubble'), data: c.t('Галактика v = 7000 км/с жылдамдықпен алыстайды; H₀ = 70 км/(с·Мпк)', 'A galaxy moves away at v = 7000 km/s; H₀ = 70 km/(s·Mpc)'), ask: c.t('Қашықтық d = ? Мпк', 'Distance d = ? Mpc'), unit: c.t('Мпк', 'Mpc'), v: hubbleDistance(7000, 70), d: 0 },
    };
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const order = F.shuffle(EVENTS.map((_, i) => i), F.rng((Date.now() % 997) + 1));
    const where: number[] = EVENTS.map(() => -1); // event → slot
    let sel = -1, drag: { i: number; x: number; y: number; moved: boolean } | null = null, checked = false, calc: Calc = 'erat';
    const year = (y: number) => (y < 0 ? `${-y} ${S.bc}` : String(y));
    const rect = (i: number): [number, number] => {
      if (drag && drag.i === i) return [drag.x - CW / 2, drag.y - CH / 2];
      const s = where[i];
      if (s < 0) { const k = order.indexOf(i); return [18 + (k % 6) * 146, 36 + Math.floor(k / 6) * 52]; }
      return [slotX(s) - CW / 2, slotY(s)];
    };
    const put = (i: number, s: number) => {
      if (s >= 0) { const j = where.indexOf(s); if (j >= 0 && j !== i) where[j] = -1; }
      where[i] = s; checked = false; sel = i;
    };
    const slotAt = (x: number, y: number) => {
      for (let s = 0; s < EVENTS.length; s++) if (Math.abs(x - slotX(s)) <= CW / 2 && y >= slotY(s) - 8 && y <= slotY(s) + CH + 8) return s;
      return -1;
    };
    const eSel = c.select<string>({ label: S.ev, options: EVENTS.map((e, i) => ({ value: String(i), text: e[L] })).sort((a, b) => a.text.localeCompare(b.text)), value: '0', onChange: (v) => (sel = Number(v)) });
    const ySel = c.select<string>({ label: S.yr, options: EVENTS.map((e, i) => ({ value: String(i), text: year(e.year) })), value: '0', onChange: () => {} });
    const placeB = c.button(S.place, () => put(Number(eSel.value), Number(ySel.value)));
    type Row = { t: string; a: string; r: string; ok: boolean };
    const checkB = c.button(S.check, () => {
      const placed = where.filter((s) => s >= 0).length;
      if (!placed) { c.msg.say(S.none); return; }
      const bySlot = EVENTS.map((_, s) => { const i = where.indexOf(s); return i >= 0 ? EVENTS[i].id : null; });
      const k = matchScore(bySlot);
      checked = true;
      table.add({ t: S.match, a: `${k} / ${EVENTS.length}`, r: `${EVENTS.length} / ${EVENTS.length}`, ok: k === EVENTS.length });
      c.msg.say(k === EVENTS.length ? S.all : S.part(k));
      c.result({ task: 'timeline', right: k, total: EVENTS.length });
    }, 'pri');
    const cSel = c.select<Calc>({ label: S.calc, options: CALCS.map((k) => ({ value: k, text: CN[k].name })), value: calc, onChange: (v) => { calc = v; aE.clear(); } });
    const aE = c.entry({ label: S.ans, unit: '' });
    const ansB = c.button(S.checkA, () => {
      const v = aE.read();
      if (v === null) { c.msg.say(S.need); return; }
      const t = CN[calc].v, ok = Math.abs(v - t) <= 0.02 * t;
      table.add({ t: CN[calc].name, a: `${c.n(v, CN[calc].d)} ${CN[calc].unit}`, r: `${c.n(t, CN[calc].d)} ${CN[calc].unit}`, ok });
      c.msg.say(ok ? S.ok : S.bad(`${c.n(t, CN[calc].d)} ${CN[calc].unit}`));
      c.result({ task: calc, answer: v });
    });
    c.panel(c.group('', eSel.el, ySel.el, c.acts(placeB, checkB)), c.group('', cSel.el, aE.el, c.acts(ansB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => r.t },
      { head: S.col.a, cell: (r) => r.a },
      { head: S.col.r, cell: (r) => r.r },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('жыл', 'year'), yLabel: c.t('lg (өлшем, м)', 'lg (size, m)'), x: [-300, 2100], y: [6, 28] });
    chart.add({ name: '', color: '#1d2bd8', points: KNOWN_SIZE.map((k) => [k.year, Math.log10(k.m)] as [number, number]), dots: true });

    F.dragger(st, {
      pick: (x, y) => {
        for (let i = EVENTS.length - 1; i >= 0; i--) { const [rx, ry] = rect(i); if (x >= rx && x <= rx + CW && y >= ry && y <= ry + CH) return i; }
        return null;
      },
      move: (i, x, y) => { sel = i; if (!drag) drag = { i, x, y, moved: false }; else { drag.moved = drag.moved || Math.hypot(x - drag.x, y - drag.y) > 3; drag.x = Math.max(CW / 2, Math.min(W - CW / 2, x)); drag.y = Math.max(CH / 2, Math.min(H - CH / 2, y)); } },
      drop: (i, x, y) => { const moved = drag?.moved; drag = null; if (moved) put(i, slotAt(x, y)); },
    });

    const card = (i: number) => {
      const [x, y] = rect(i), s = where[i];
      const border = checked && s >= 0 ? (s === i ? D.green : D.red) : i === sel ? D.ac : D.line;
      kit.box(ctx, x, y, CW, CH, '#fff', border, 6);
      if (checked && s >= 0) { ctx.lineWidth = 2.5; ctx.strokeStyle = border; ctx.strokeRect(x + 1, y + 1, CW - 2, CH - 2); }
      ctx.font = kit.FONT(11);
      const lines: string[] = [];
      for (const wd of EVENTS[i][L].split(' ')) { const t = lines.length ? `${lines[lines.length - 1]} ${wd}` : wd; if (lines.length && ctx.measureText(t).width <= CW - 10) lines[lines.length - 1] = t; else lines.push(wd); }
      lines.forEach((l, k) => kit.txt(ctx, l, x + CW / 2, y + CH / 2 + (k - (lines.length - 1) / 2) * 13, { size: 11 }));
    };

    c.loop(() => {
      st.begin();
      kit.txt(ctx, S.tray, W / 2, 18, { size: 13, color: D.mute });
      // timeline
      kit.arrow(ctx, 20, LY0, 888, LY0, D.ink, 2.5, 10);
      EVENTS.forEach((e, s) => {
        const x = slotX(s), up = s % 2 === 0;
        kit.line(ctx, x, up ? slotY(s) + CH : LY0, x, up ? LY0 : slotY(s), D.metal, 1.2, [3, 3]);
        kit.circle(ctx, x, LY0, 5, '#fff', D.ink, 2);
        kit.txt(ctx, year(e.year), x, up ? LY0 + 16 : LY0 - 16, { size: 12, weight: 700, color: D.ac });
        if (!where.includes(s)) { ctx.setLineDash([5, 4]); ctx.strokeStyle = D.metal; ctx.lineWidth = 1.2; ctx.strokeRect(x - CW / 2, slotY(s), CW, CH); ctx.setLineDash([]); }
      });
      EVENTS.forEach((_, i) => { if (!drag || drag.i !== i) card(i); });
      if (drag) card(drag.i);
      // historical measurement
      const k = CN[calc];
      kit.box(ctx, 14, 376, W - 28, 86, '#fbfbfd', D.line, 8);
      kit.txt(ctx, k.name, 30, 396, { size: 14, weight: 700, align: 'left' });
      kit.txtWrap(ctx, k.data, 30, 420, 660, { size: 13, align: 'left' });
      kit.txt(ctx, k.ask, 30, 446, { size: 14, weight: 600, align: 'left', color: D.ac });
      // small sketch
      const sx = 800, sy = 420;
      if (calc === 'erat') {
        kit.circle(ctx, sx, sy + 10, 30, '#dfeee0', D.line, 1.5);
        kit.line(ctx, sx, sy + 10, sx, sy - 20, D.ink, 1); kit.line(ctx, sx, sy + 10, sx + 6, sy - 20, D.ink, 1);
        for (const dx of [-30, -10]) kit.line(ctx, sx + dx + 30, sy - 40, sx + dx + 30, sy - 22, '#e0b020', 1.5);
        kit.txt(ctx, 'φ', sx + 12, sy - 6, { size: 12 });
      } else if (calc === 'bes') {
        ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(sx - 40, sy + 15, 14, 24, 0, 0, Math.PI * 2); ctx.stroke();
        kit.circle(ctx, sx - 40, sy + 15, 4, '#f2c14e', null);
        kit.line(ctx, sx - 40, sy - 9, sx + 50, sy + 10, D.ink, 1); kit.line(ctx, sx - 40, sy + 39, sx + 50, sy + 10, D.ink, 1);
        kit.circle(ctx, sx + 50, sy + 10, 4, '#d64535', null); kit.txt(ctx, 'p', sx + 34, sy + 10, { size: 12 });
      } else {
        for (let j = 0; j < 3; j++) { ctx.fillStyle = 'rgba(122,79,194,0.35)'; ctx.beginPath(); ctx.ellipse(sx - 40 + j * 40, sy + 10, 12, 5, 0.4, 0, Math.PI * 2); ctx.fill(); kit.arrow(ctx, sx - 30 + j * 40, sy + 10, sx - 18 + j * 40 + j * 6, sy + 10, D.violet, 1.5, 5); }
      }
    });
    c.msg.say(c.t('Карточкаларды уақыт шкаласына сүйреңіз.', 'Drag the cards onto the timeline.'));
  },
});
