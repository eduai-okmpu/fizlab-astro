/** 9.4C-2 Research: physics and astronomy in our worldview. Repeat Eratosthenes’ measurement of the Earth with noon shadows in two towns, and put the great discoveries on a timeline. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { EVENTS, KNOWN_SIZE, PAIRS, DATES, STICK, EARTH_C, noonZenith, shadow, rayAngle, eratosthenes, matchScore } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Эратосфеннің әдісін қайталап, екі қаладағы тал түстегі көлеңкенің ұзындығын өлшеу арқылы Жердің шеңберін анықтау; физика мен астрономиядағы негізгі ашылулардың адамның дүниетанымын қалай өзгерткенін уақыт шкаласы бойынша зерттеу.',
    equipment: ['Биіктігі $h = 1 "м"$ тік таяқ (гномон) және өлшеуіш таспа', 'Бір меридианға жақын жатқан екі қаланың картасы', 'Ашылулар карточкалары және уақыт шкаласы'],
    theory: [
      'Ежелгі ғалымдар Жерді Әлемнің орталығы деп санады (Птолемей). Коперник, Кеплер, Галилей мен Ньютонның еңбектерінен кейін Жер Күнді айналатын планеталардың бірі екені белгілі болды. Әр ғасырда белгілі Әлемнің өлшемі артып отырды: Жер шеңберінен ($4·10^7 "м"$) бақыланатын Әлемге ($4·10^{26} "м"$) дейін.',
      'Эратосфен (б.з.б. III ғ.) Күн өте алыс болғандықтан, оның сәулелері Жерге параллель түседі деп есептеді. Тал түсте таяқтың көлеңкесі бойынша Күн сәулесінің тіктен ауытқу бұрышын табуға болады: $$"tg" φ = L/h$$ мұндағы $L$ — көлеңке ұзындығы, $h$ — таяқтың биіктігі.',
      'Бір меридиандағы екі қалада бұрыштар әртүрлі, себебі Жер шар тәрізді. Бұрыштар айырмасы $Δφ = φ_2 - φ_1$ — екі қаланың Жер центрінен көрінетін бұрышы. Онда $$C = {360°}/{Δφ}·s$$ мұндағы $s$ — қалалар арақашықтығы.',
      'Бұл тәжірибе Жердің шар тәрізді екенін және оның өлшемін тек таяқ пен көлеңке арқылы табуға болатынын көрсетеді. Дәл осындай бұрыштық әдіспен кейін жұлдыздарға дейінгі қашықтық та өлшенді (параллакс, Бессель, 1838 ж.).',
    ],
    steps: [
      '«Эратосфен тәжірибесі» режимінде қалалар жұбын және күнді таңдаңыз. Оңтүстік қаланы таңдап, таяқ көлеңкесінің ұзындығын $L$ лупа арқылы таспадан сантиметрмен оқыңыз.',
      '$L$ мәнін енгізіп, «Кестеге жазу» батырмасын басыңыз. Кесте $φ$ бұрышын есептейді. Сол күні солтүстік қалада да өлшеңіз: кесте $Δφ$ және Жер шеңберін $C$ есептейді.',
      'Басқа жұп немесе басқа күн үшін тәжірибені қайталаңыз. Нәтижелеріңізді $40 000 "км"$-мен салыстырып, салыстырмалы қателікті табыңыз.',
      '«Ашылулар шкаласы» режиміне ауысып, карточкаларды уақыт шкаласындағы тиісті жылға сүйреңіз (немесе тізімнен таңдап, «Орналастыру» батырмасын басыңыз), сосын «Тексеру» батырмасын басыңыз.',
    ],
    questions: [
      'Сіздің өлшеулеріңіз бойынша Жер шеңбері қандай болды? Салыстырмалы қателік қанша пайыз? Оның негізгі себебі неде?',
      'Неге күн өзгергенде көлеңкелер өзгереді, ал $Δφ$ және $C$ өзгермейді? Кестеңіздегі мәндерді салыстырыңыз.',
      '21 маусымда Сиенада көлеңке қандай болды? Эратосфен неге дәл осы күнді таңдады?',
      'Уақыт шкаласындағы қай ашылу адамзаттың дүниетанымын ең қатты өзгертті деп ойлайсыз? Неге?',
    ],
  },
  en: {
    aim: 'To repeat Eratosthenes’ method: find the Earth’s circumference by measuring the length of noon shadows in two towns, and to study on a timeline how the main discoveries of physics and astronomy changed people’s view of the world.',
    equipment: ['A vertical stick (gnomon) of height $h = 1 "m"$ and a measuring tape', 'A map of two towns close to one meridian', 'Discovery cards and a timeline'],
    theory: [
      'Ancient scholars thought the Earth was the centre of the Universe (Ptolemy). After Copernicus, Kepler, Galileo and Newton it became clear that the Earth is one of the planets going round the Sun. Century after century the known Universe grew: from the Earth’s circumference ($4·10^7 "m"$) to the observable Universe ($4·10^{26} "m"$).',
      'Eratosthenes (3rd century BC) assumed that the Sun is so far away that its rays reach the Earth parallel. At noon the shadow of a stick gives the angle of the Sun’s rays from the vertical: $$"tan" φ = L/h$$ where $L$ is the length of the shadow and $h$ the height of the stick.',
      'In two towns on one meridian the angles differ because the Earth is round. The difference $Δφ = φ_2 - φ_1$ is the angle between the two towns seen from the Earth’s centre. Then $$C = {360°}/{Δφ}·s$$ where $s$ is the distance between the towns.',
      'This experiment shows that the Earth is round and that its size can be found with only a stick and a shadow. The same angle method was later used to measure the distance to the stars (parallax, Bessel, 1838).',
    ],
    steps: [
      'In the "Eratosthenes’ experiment" mode choose a pair of towns and a date. Choose the southern town and read the length $L$ of the stick’s shadow on the tape through the magnifier, in centimetres.',
      'Enter $L$ and press "Record in the table". The table works out the angle $φ$. Measure in the northern town on the same date: the table works out $Δφ$ and the Earth’s circumference $C$.',
      'Repeat for another pair or another date. Compare your results with $40 000 "km"$ and find the relative error.',
      'Switch to the "Timeline of discoveries" mode and drag the cards onto the right years (or choose them in the lists and press Place), then press Check.',
    ],
    questions: [
      'What circumference of the Earth did your measurements give? What is the relative error in per cent? What is its main cause?',
      'Why do the shadows change from one date to another while $Δφ$ and $C$ do not? Compare the values in your table.',
      'What was the shadow at Syene on 21 June? Why did Eratosthenes choose that day?',
      'Which discovery on the timeline do you think changed people’s view of the world most? Why?',
    ],
  },
};

const W = 900, H = 500;
// shadow scene
const GX = 110, GY = 410, PXC = 2.6; // stick foot, ground line, px per cm
const ZOOM: [number, number, number, number] = [326, 64, 204, 128];
// Earth diagram
const EX = 772, EY = 158, ER = 104;
// timeline
const LY0 = 300, CW = 132, CH = 44;
const slotX = (i: number) => 74 + i * 68;
const slotY = (i: number) => (i % 2 === 0 ? 196 : 350);

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Тал түстегі таяқ пен оның көлеңкесі, Жердің қимасы және ашылулардың уақыт шкаласы', mode: 'Режим', mE: 'Эратосфен тәжірибесі', mT: 'Ашылулар шкаласы', pair: 'Қалалар', date: 'Күні', town: 'Өлшеу орны', len: 'Көлеңке ұзындығы L', cm: 'см', need: 'Көлеңке ұзындығын енгізіңіз.', ok: 'Дұрыс оқылды.', bad: (v: string) => `Қате оқылды: L ≈ ${v} см. Лупаға қараңыз.`, noon: 'жергілікті тал түс', stick: 'таяқ h = 1 м', sh: 'көлеңке L', lup: 'Лупа (×4): көлеңкенің ұшы', s: 'меридиан бойымен s', rays: 'Күн сәулелері', centre: 'Жер центрі', wait: (t: string) => `Енді сол күні ${t} қаласында өлшеңіз.`, got: (v: string) => `Жер шеңбері C ≈ ${v} км.`, ev: 'Ашылу', yr: 'Жыл', place: 'Орналастыру', check: 'Тексеру', none: 'Алдымен карточкаларды орналастырыңыз.', all: 'Тамаша! Барлық ашылу өз орнында.', part: (k: number) => `Дұрыс: ${k} / ${EVENTS.length}. Қызыл карточкаларды ауыстырыңыз.`, tray: 'Карточкаларды уақыт шкаласына сүйреңіз', bc: 'б.з.б.', col: { n: '№', p: 'Қала', d: 'Күні', L: 'L, см', ch: 'Тексеру', f: 'φ, °', df: 'Δφ, °', s: 's, км', C: 'C, км' }, chart: 'Жер шеңберінің өлшенген мәні', chart2: 'Белгілі Әлем өлшемінің өсуі (lg, метр)', true: 'шын мәні', meas: 'өлшеу' },
      { scene: 'A stick and its noon shadow, a cross-section of the Earth and a timeline of discoveries', mode: 'Mode', mE: 'Eratosthenes’ experiment', mT: 'Timeline of discoveries', pair: 'Towns', date: 'Date', town: 'Where you measure', len: 'Shadow length L', cm: 'cm', need: 'Enter the length of the shadow.', ok: 'Read correctly.', bad: (v: string) => `Wrong reading: L ≈ ${v} cm. Look in the magnifier.`, noon: 'local noon', stick: 'stick h = 1 m', sh: 'shadow L', lup: 'Magnifier (×4): the tip of the shadow', s: 'along the meridian s', rays: 'Sun’s rays', centre: 'Earth’s centre', wait: (t: string) => `Now measure in ${t} on the same date.`, got: (v: string) => `Earth’s circumference C ≈ ${v} km.`, ev: 'Discovery', yr: 'Year', place: 'Place', check: 'Check', none: 'Place some cards first.', all: 'Excellent! Every discovery is in its place.', part: (k: number) => `Right: ${k} / ${EVENTS.length}. Move the red cards.`, tray: 'Drag the cards onto the timeline', bc: 'BC', col: { n: 'No.', p: 'Town', d: 'Date', L: 'L, cm', ch: 'Check', f: 'φ, °', df: 'Δφ, °', s: 's, km', C: 'C, km' }, chart: 'Measured circumference of the Earth', chart2: 'Growth of the known Universe (lg of size in metres)', true: 'true value', meas: 'measured' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: 'E' | 'T' = 'E', pi = 1, di = 0, ti = 0, zShow = 40;
    const pair = () => PAIRS[pi], town = () => pair().towns[ti], decl = () => DATES[di].decl;
    const zTrue = () => noonZenith(town().lat, decl());
    const Ltrue = () => shadow(STICK, zTrue());

    // ---- controls: experiment ----
    const mSel = c.select<string>({ label: S.mode, options: [{ value: 'E', text: S.mE }, { value: 'T', text: S.mT }], value: 'E', onChange: (v) => { mode = v as 'E' | 'T'; gE.style.display = mode === 'E' ? '' : 'none'; gT.style.display = mode === 'T' ? '' : 'none'; } });
    const tSel = c.select<string>({ label: S.town, options: [0, 1].map((k) => ({ value: String(k), text: pair().towns[k][L] })), value: '0', onChange: (v) => { ti = Number(v); lE.clear(); } });
    const fillTowns = () => { const s = tSel.el.querySelector('select')!; [...s.options].forEach((o, k) => (o.textContent = pair().towns[k][L])); };
    const pSel = c.select<string>({ label: S.pair, options: PAIRS.map((p, i) => ({ value: String(i), text: p[L] })), value: '1', onChange: (v) => { pi = Number(v); fillTowns(); lE.clear(); } });
    const dSel = c.select<string>({ label: S.date, options: DATES.map((d, i) => ({ value: String(i), text: d[L] })), value: '0', onChange: (v) => { di = Number(v); lE.clear(); } });
    const lE = c.entry({ label: S.len, unit: S.cm });
    type Row = { p: number; d: number; t: number; L: number; ok: boolean; phi: number; dphi?: number; C?: number };
    const recB = c.button(c.w.record, () => {
      const v = lE.read();
      if (v === null || v < 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(v - Ltrue()) <= 0.5 + kit.slack(Ltrue()), phi = rayAngle(v, STICK);
      const row: Row = { p: pi, d: di, t: ti, L: v, ok, phi };
      const mate = [...table.rows].reverse().find((r) => r.p === pi && r.d === di && r.t !== ti);
      if (mate) {
        row.dphi = Math.abs(phi - mate.phi);
        row.C = row.dphi > 0.05 ? eratosthenes(row.dphi, pair().s) : undefined;
        if (row.C) { cPts.points.push([cPts.points.length + 1, row.C / 1000]); chartC.setX(0, Math.max(6, cPts.points.length + 1)); }
      }
      table.add(row);
      c.msg.say([ok ? S.ok : S.bad(c.n(Ltrue(), 0)), row.C ? S.got(c.n(row.C, 0)) : !mate ? S.wait(pair().towns[1 - ti][L]) : ''].join(' '));
      c.result({ pair: pair().id, date: DATES[di].id, town: town().en, L_cm: v, phi_deg: Math.round(phi * 100) / 100, ...(row.C ? { C_km: Math.round(row.C) } : {}) });
    }, 'pri');
    const gE = c.group('', pSel.el, dSel.el, tSel.el, lE.el, c.acts(recB));

    // ---- controls: timeline ----
    const year = (y: number) => (y < 0 ? `${-y} ${S.bc}` : String(y));
    const order = F.shuffle(EVENTS.map((_, i) => i), F.rng((Date.now() % 997) + 1));
    const where: number[] = EVENTS.map(() => -1); // event → slot
    let sel = -1, drag: { i: number; x: number; y: number; moved: boolean } | null = null, checked = false, score = -1;
    const put = (i: number, s: number) => {
      if (s >= 0) { const j = where.indexOf(s); if (j >= 0 && j !== i) where[j] = -1; }
      where[i] = s; checked = false; sel = i;
    };
    const eSel = c.select<string>({ label: S.ev, options: EVENTS.map((e, i) => ({ value: String(i), text: e[L] })).sort((a, b) => a.text.localeCompare(b.text)), value: '0', onChange: (v) => (sel = Number(v)) });
    const ySel = c.select<string>({ label: S.yr, options: EVENTS.map((e, i) => ({ value: String(i), text: year(e.year) })), value: '0', onChange: () => {} });
    const placeB = c.button(S.place, () => put(Number(eSel.value), Number(ySel.value)));
    const checkB = c.button(S.check, () => {
      const placed = where.filter((s) => s >= 0).length;
      if (!placed) { c.msg.say(S.none); return; }
      score = matchScore(EVENTS.map((_, s) => { const i = where.indexOf(s); return i >= 0 ? EVENTS[i].id : null; }));
      checked = true;
      c.msg.say(score === EVENTS.length ? S.all : S.part(score));
      c.result({ task: 'timeline', right: score, total: EVENTS.length });
    }, 'pri');
    const gT = c.group('', eSel.el, ySel.el, c.acts(placeB, checkB));
    gT.style.display = 'none';
    c.panel(c.group('', mSel.el), gE, gT);

    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PAIRS[r.p].towns[r.t][L] },
      { head: S.col.d, cell: (r) => DATES[r.d][L] },
      { head: S.col.L, cell: (r) => c.n(r.L, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
      { head: S.col.f, cell: (r) => c.n(r.phi, 1) },
      { head: S.col.df, cell: (r) => (r.dphi !== undefined ? c.n(r.dphi, 1) : '—') },
      { head: S.col.s, cell: (r) => (r.dphi !== undefined ? c.n(PAIRS[r.p].s, 0) : '—') },
      { head: S.col.C, cell: (r) => (r.C ? c.n(r.C, 0) : '—') },
    ]);
    const chartC = c.chart({ title: S.chart, xLabel: c.t('өлшеу №', 'measurement no.'), yLabel: c.t('C, мың км', 'C, thousand km'), x: [0, 6], y: [0, 60], legend: true });
    chartC.add({ name: S.true, color: '#9aa1ad', points: [[0, EARTH_C / 1000], [100, EARTH_C / 1000]], dash: [6, 4] });
    const cPts = chartC.add({ name: S.meas, color: '#d64535', points: [], dots: true });
    const chart2 = c.chart({ title: S.chart2, xLabel: c.t('жыл', 'year'), yLabel: c.t('lg (өлшем, м)', 'lg (size, m)'), x: [-300, 2100], y: [6, 28] });
    chart2.add({ name: '', color: '#1d2bd8', points: KNOWN_SIZE.map((k) => [k.year, Math.log10(k.m)] as [number, number]), dots: true });

    // ---- timeline cards ----
    const rect = (i: number): [number, number] => {
      if (drag && drag.i === i) return [drag.x - CW / 2, drag.y - CH / 2];
      const s = where[i];
      if (s < 0) { const k = order.indexOf(i); return [18 + (k % 6) * 146, 40 + Math.floor(k / 6) * 52]; }
      return [slotX(s) - CW / 2, slotY(s)];
    };
    const slotAt = (x: number, y: number) => {
      for (let s = 0; s < EVENTS.length; s++) if (Math.abs(x - slotX(s)) <= CW / 2 && y >= slotY(s) - 8 && y <= slotY(s) + CH + 8) return s;
      return -1;
    };
    F.dragger(st, {
      pick: (x, y) => {
        if (mode !== 'T') return null;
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
    const timeline = () => {
      kit.txt(ctx, S.tray, W / 2, 20, { size: 13, color: D.mute });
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
      kit.box(ctx, 14, 420, W - 28, 66, D.soft, null, 8);
      const placed = where.filter((s) => s >= 0).length;
      kit.txt(ctx, c.t(`Орналастырылды: ${placed} / ${EVENTS.length}`, `Placed: ${placed} of ${EVENTS.length}`), 30, 442, { size: 13, weight: 600, align: 'left' });
      if (score >= 0) kit.txt(ctx, c.t(`Соңғы тексеру: ${score} / ${EVENTS.length} дұрыс`, `Last check: ${score} of ${EVENTS.length} right`), 30, 466, { size: 13, align: 'left', color: score === EVENTS.length ? D.green : D.mute });
      kit.txt(ctx, c.t('Жасыл — дұрыс, қызыл — басқа жылға ауыстырыңыз', 'Green is right, red needs another year'), W - 30, 454, { size: 12, align: 'right', color: D.mute });
    };

    // ---- the shadow scene ----
    const scene = (z: number) => {
      const Lpx = shadow(STICK, z) * PXC, top = GY - STICK * PXC;
      ctx.save(); ctx.beginPath(); ctx.rect(20, 30, 520, GY + 40); ctx.clip();
      const sky = ctx.createLinearGradient(0, 30, 0, GY); sky.addColorStop(0, '#dfeafb'); sky.addColorStop(1, '#f6f9fe');
      ctx.fillStyle = sky; ctx.fillRect(20, 30, 520, GY - 30);
      ctx.fillStyle = D.sand; ctx.fillRect(20, GY, 520, 70);
      // rays through the top of the stick
      const ux = Math.sin((z * Math.PI) / 180), uy = Math.cos((z * Math.PI) / 180);
      for (const off of [-70, 0, 70]) {
        const x1 = GX + Lpx + off / uy, k = (GY - 30) / uy;
        kit.line(ctx, x1, GY, x1 - ux * k, GY - uy * k, off ? 'rgba(217,130,43,0.35)' : D.orange, off ? 1.2 : 1.8, off ? [6, 5] : undefined);
      }
      // the tape on the ground, 0…160 cm, and the shadow lying across it
      ctx.fillStyle = '#fff6c8'; ctx.fillRect(GX, GY + 1, 160 * PXC + 8, 22); ctx.strokeStyle = D.woodDark; ctx.lineWidth = 1; ctx.strokeRect(GX, GY + 1, 160 * PXC + 8, 22);
      for (let v = 0; v <= 160; v++) {
        const x = GX + v * PXC, Lt = v % 10 === 0 ? 11 : v % 5 === 0 ? 8 : 4.5;
        kit.line(ctx, x, GY + 1, x, GY + 1 + Lt, D.ink, v % 10 === 0 ? 1 : 0.6);
        if (v % 10 === 0) kit.txt(ctx, String(v), x, GY + 17, { size: 8.5 });
      }
      ctx.fillStyle = 'rgba(30,34,42,0.38)'; ctx.fillRect(GX - 3, GY - 2, Lpx + 3, 27);
      kit.box(ctx, GX - 3, top, 6, GY - top, D.wood, D.woodDark, 2);
      ctx.restore();
    };

    c.view3d(() => ({ mode, pair: pair(), town: town(), z: zTrue(), L: Ltrue(), date: DATES[di] }));
    c.loop((dt) => {
      st.begin();
      if (mode === 'T') { timeline(); return; }
      zShow += (zTrue() - zShow) * Math.min(1, dt * 5);
      const z = zShow, Lt = Ltrue();
      scene(z);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.strokeRect(20, 30, 520, GY + 70 - 30);
      kit.txt(ctx, `${town()[L]}, ${DATES[di][L]}, ${S.noon}`, 32, 48, { size: 14, weight: 700, align: 'left', bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, S.stick, GX + 10, GY - STICK * PXC + 8, { size: 11, color: D.woodDark, align: 'left' });
      kit.txt(ctx, S.sh, GX + Math.max(30, (Lt * PXC) / 2), GY + 40, { size: 11, color: D.mute });
      const ux = Math.sin((z * Math.PI) / 180), uy = Math.cos((z * Math.PI) / 180), top = GY - STICK * PXC;
      const ks = Math.min(ux > 1e-3 ? (GX - 44) / ux : 1e9, (top - 84) / uy);
      kit.circle(ctx, GX - ux * ks, top - uy * ks, 16, '#ffd43b', '#e0a800', 1.5);
      // magnifier on the tip of the shadow
      const tip = GX + Lt * PXC, sw = ZOOM[2] / 4, sh = ZOOM[3] / 4;
      kit.inset(ctx, [tip - sw / 2, GY - 7, sw, sh], ZOOM, () => scene(zTrue()));
      kit.txt(ctx, S.lup, ZOOM[0], ZOOM[1] - 10, { size: 11, color: D.mute, align: 'left' });
      // the Earth turned so that the Sun's rays come level from the left: a town sits z degrees above the left point
      const p = pair(), R = Math.PI / 180;
      ctx.fillStyle = '#e3efe1'; ctx.beginPath(); ctx.arc(EX, EY, ER, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.stroke();
      const eq = decl() * R;
      kit.line(ctx, EX - (ER + 8) * Math.cos(eq), EY + (ER + 8) * Math.sin(eq), EX + (ER + 8) * Math.cos(eq), EY - (ER + 8) * Math.sin(eq), D.rule, 1, [4, 3]);
      kit.txt(ctx, c.t('экватор', 'equator'), EX + 0.6 * ER * Math.cos(eq), EY - 0.6 * ER * Math.sin(eq) - 9, { size: 10, color: D.mute });
      const zs = [0, 1].map((k) => noonZenith(p.towns[k].lat, decl()));
      const pos = (zk: number): [number, number] => [EX - ER * Math.cos(zk * R), EY - ER * Math.sin(zk * R)];
      for (const k of [0, 1]) {
        const [x, y] = pos(zs[k]), lx = (x - EX) / ER, ly = (y - EY) / ER, on = k === ti;
        kit.line(ctx, EX, EY, x + lx * 20, y + ly * 20, on ? D.ac : D.metalDark, 1.3, [4, 3]);
        kit.line(ctx, x, y, x + lx * 11, y + ly * 11, D.woodDark, 3);
        kit.arrow(ctx, EX - ER - 76, y, x - 3, y, D.orange, 1.6, 7);
        kit.circle(ctx, x, y, 3.5, on ? D.ac : D.ink, null);
        kit.txt(ctx, p.towns[k][L], x + 10, y + (k ? -9 : 9), { size: 11, align: 'left', weight: on ? 700 : 400, color: on ? D.ac : D.ink });
      }
      const a1 = Math.PI + zs[0] * R, a2 = Math.PI + zs[1] * R, am = (a1 + a2) / 2;
      ctx.strokeStyle = D.violet; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(EX, EY, 30, Math.min(a1, a2), Math.max(a1, a2)); ctx.stroke();
      kit.txt(ctx, 'Δφ', EX + 30 * Math.cos(am) + 20, EY + 30 * Math.sin(am) - 2, { size: 12, weight: 700, color: D.violet, align: 'left' });
      kit.txt(ctx, S.rays, EX - ER - 76, EY - ER + 4, { size: 11, color: D.orange, align: 'left' });
      kit.circle(ctx, EX, EY, 2.5, D.ink, null);
      kit.txt(ctx, S.centre, EX + 6, EY + 14, { size: 10, color: D.mute, align: 'left' });
      // the pair card
      const y0 = 296;
      kit.box(ctx, 560, y0, 326, 184, '#fbfcfd', D.rule, 8);
      kit.txt(ctx, p[L], 576, y0 + 20, { size: 13, weight: 700, align: 'left' });
      kit.txt(ctx, `${S.s} = ${c.n(p.s, 0)} ${c.t('км', 'km')}`, 576, y0 + 46, { size: 13, align: 'left' });
      kit.txt(ctx, `h = ${STICK} ${c.t('см', 'cm')}`, 870, y0 + 46, { size: 13, align: 'right', color: D.mute });
      const rows = table.rows.filter((r) => r.p === pi && r.d === di);
      [0, 1].forEach((k) => {
        const r = [...rows].reverse().find((q) => q.t === k), y = y0 + 76 + k * 26;
        kit.txt(ctx, p.towns[k][L], 576, y, { size: 12, align: 'left', color: k === ti ? D.ac : D.ink });
        kit.txt(ctx, r ? `L = ${c.n(r.L, 0)} ${c.t('см', 'cm')},  φ = ${c.n(r.phi, 1)}°` : '—', 870, y, { size: 12, align: 'right' });
      });
      const last = [...rows].reverse().find((r) => r.C);
      kit.line(ctx, 576, y0 + 126, 870, y0 + 126, D.rule, 1);
      if (last) {
        kit.txt(ctx, `Δφ = ${c.n(last.dphi!, 1)}°`, 576, y0 + 146, { size: 13, align: 'left', weight: 600 });
        kit.txt(ctx, `C = ${c.n(last.C!, 0)} ${c.t('км', 'km')}`, 870, y0 + 146, { size: 15, align: 'right', weight: 700, color: D.green });
        const err = (100 * Math.abs(last.C! - EARTH_C)) / EARTH_C;
        kit.txt(ctx, c.t(`шын мәнінен ${c.n(err, 1)} % айырмашылық`, `${c.n(err, 1)} % from the true value`), 870, y0 + 168, { size: 11, align: 'right', color: D.mute });
      } else kit.txt(ctx, c.t('Екі қалада да өлшеңіз → Δφ, C', 'Measure in both towns → Δφ, C'), 576, y0 + 150, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Көлеңке ұзындығын лупа арқылы оқып, кестеге жазыңыз.', 'Read the length of the shadow in the magnifier and record it.'));
  },
});
