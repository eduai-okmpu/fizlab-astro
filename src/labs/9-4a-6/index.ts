/** 9.4A-6 Properties of α, β and γ radiation: bending in a magnetic field (measure the shift on a screen) and stopping by absorbers. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { RAYS, L as DIST, radius, deflection, radiusFrom, transmission, momentum, E as QE, type Kind, type Absorber } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'α, β және γ сәулелердің магнит өрісінде ауытқуын және әр түрлі заттардан өту қабілетін зерттеу: экрандағы ығысуды өлшеп, бөлшек траекториясының қисықтық радиусын табу.',
    equipment: ['Вакуумдық камера', 'Радиоактивті көздер: полоний-210 (α), стронций-90 (β), кобальт-60 (γ)', 'Индукциясы реттелетін магнит (0–1000 мТл)', 'Миллиметрлік шкаласы бар флуоресценттік экран', 'Жұтқыш қабаттар: қағаз, алюминий, қорғасын', 'Гейгер санағышы'],
    theory: [
      '1899 жылы Резерфорд радиоактивті сәуленің үш түрін ажыратты. α-сәуле — гелий ядролары ($q = +2e$), β-сәуле — электрондар ($q = −e$), γ-сәуле — қысқа толқынды электромагниттік толқын (заряды жоқ).',
      'Магнит өрісінде зарядталған бөлшекке Лоренц күші әсер етеді: $F = qvB$. Ол бөлшекті шеңбер доғасымен қозғалтады: $$r = p/{qB}$$ мұндағы $p$ — бөлшектің импульсі. γ-сәуле ауытқымайды, α мен β қарама-қарсы жаққа бұрылады.',
      'Көзден $L$ қашықтықтағы экранда бөлшек $y$-ке ығысса, доғаның радиусы: $$r = {L^2 + y^2}/{2y}$$',
      'α-бөлшектің импульсі β-бөлшектен шамамен 140 есе үлкен, сондықтан ол өрісте өте аз ауытқиды. Өту қабілеті керісінше: α-сәулені қағаз парағы тоқтатады, β-сәулені бірнеше миллиметр алюминий, ал γ-сәулені қорғасын тек әлсіретеді.',
    ],
    steps: [
      'Сәуле түрін таңдаңыз. Магнит индукциясын $B$ біртіндеп арттырып, шоқтың қалай бұрылатынын бақылаңыз.',
      'Бір түрді таңдап, дақтың экрандағы ығысуын $y$ (жоғары — оң, төмен — теріс) ұлғайтқыш әйнек арқылы 0,1 см дәлдікпен оқыңыз.',
      'Мәнді енгізіп, кестеге жазыңыз. Кесте $r = {L^2 + y^2}/{2y}$ радиусын және импульсті $p = qBr$ есептейді.',
      'α үшін $B$ = 400–1000 мТл, β үшін $B$ = 5–20 мТл алып, әрқайсысына кемінде 3 өлшеу жасаңыз.',
      '«Барлық үшеуі» режимінде жұтқышты ауыстырып, санағыш көрсетуі мен экрандағы дақтардың өзгерісін бақылаңыз.',
    ],
    questions: [
      'Неге α мен β-сәулелер магнит өрісінде қарама-қарсы жаққа ауытқиды, ал γ-сәуле ауытқымайды?',
      'α-бөлшектің ауытқуы β-бөлшектікінен неге әлдеқайда аз? Кестедегі импульстерді салыстырыңыз.',
      'Қай сәулені қағаз тоқтатады, қайсысын алюминий, ал қайсысы қорғасыннан да ішінара өтеді?',
      'Неліктен α-көзі тері сыртында қауіпсіз, ал ағзаға түссе өте қауіпті?',
    ],
  },
  en: {
    aim: 'To study how α, β and γ radiation is deflected by a magnetic field and how well it passes through different materials: measure the shift on a screen and find the radius of the particle’s path.',
    equipment: ['A vacuum chamber', 'Radioactive sources: polonium-210 (α), strontium-90 (β), cobalt-60 (γ)', 'A magnet with adjustable field (0–1000 mT)', 'A fluorescent screen with a millimetre scale', 'Absorbers: paper, aluminium, lead', 'A Geiger counter'],
    theory: [
      'In 1899 Rutherford found three kinds of radioactive radiation. α rays are helium nuclei ($q = +2e$), β rays are electrons ($q = −e$), and γ rays are short-wave electromagnetic waves (no charge).',
      'In a magnetic field a charged particle feels the Lorentz force $F = qvB$, which bends it along a circular arc: $$r = p/{qB}$$ where $p$ is the momentum of the particle. γ rays are not deflected; α and β bend to opposite sides.',
      'If the particle is shifted by $y$ on a screen at distance $L$ from the source, the radius of the arc is $$r = {L^2 + y^2}/{2y}$$',
      'An α particle has about 140 times more momentum than a β particle, so it is bent very little. Penetration is the other way round: a sheet of paper stops α rays, a few millimetres of aluminium stop β rays, and lead only weakens γ rays.',
    ],
    steps: [
      'Choose the kind of radiation. Raise the field $B$ step by step and watch how the beam bends.',
      'With one kind chosen, read the shift $y$ of the spot on the screen (up is positive, down is negative) with the magnifier, to 0.1 cm.',
      'Enter it and record it. The table works out the radius $r = {L^2 + y^2}/{2y}$ and the momentum $p = qBr$.',
      'Use $B$ = 400–1000 mT for α and $B$ = 5–20 mT for β; make at least 3 measurements for each.',
      'In "All three" mode change the absorber and watch the counter and the spots on the screen.',
    ],
    questions: [
      'Why are α and β rays deflected to opposite sides in a magnetic field, while γ rays are not deflected?',
      'Why is an α particle deflected so much less than a β particle? Compare the momenta in the table.',
      'Which radiation is stopped by paper, which by aluminium, and which partly gets through even lead?',
      'Why is an α source fairly safe outside the skin but very dangerous inside the body?',
    ],
  },
};

const W = 900, H = 500;
const SX = 110, SY = 250, KPX = 2500; // source position, px per metre
const XS = SX + DIST * KPX, YMAX = 0.08; // screen x, half-height of the ruler (m)
const COLR: Record<Kind, string> = { a: '#d64535', b: '#1d2bd8', g: '#7a4fc2' };

/** Points of the path (metres, y up) until the screen, the edge of the ruler or a turn back. */
function path(k: Kind, B: number): { pts: [number, number][]; hit: number | null } {
  const r = radius(k, B), sg = Math.sign(RAYS[k].q) || 1;
  if (!Number.isFinite(r)) return { pts: [[0, 0], [DIST, 0]], hit: 0 };
  const pts: [number, number][] = [];
  const end = r > DIST ? Math.asin(DIST / r) : Math.PI;
  for (let i = 0; i <= 80; i++) {
    const f = (end * i) / 80, x = r * Math.sin(f), y = sg * r * (1 - Math.cos(f));
    if (Math.abs(y) > YMAX + 0.01) return { pts, hit: null };
    pts.push([x, y]);
  }
  const d = deflection(r);
  return { pts, hit: d !== null && d <= YMAX ? sg * d : null };
}

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Радиоактивті сәуле шоғы магнит өрісінде, экран мен Гейгер санағышы', kind: 'Сәуле', kinds: { a: 'α-сәуле (полоний-210)', b: 'β-сәуле (стронций-90)', g: 'γ-сәуле (кобальт-60)', all: 'Барлық үшеуі' }, B: 'Магнит индукциясы B', abs: 'Жұтқыш', absN: { none: 'жоқ', paper: 'қағаз, 0,1 мм', al: 'алюминий, 3 мм', pb: 'қорғасын, 2 см' }, y: 'Дақтың ығысуы y', need: 'Бір сәуле түрін таңдап, ығысуды енгізіңіз.', miss: 'Шоқ экранға жетпейді: өрісті азайтыңыз.', stop: 'Сәуле жұтқышта тоқтады: жұтқышты алыңыз.', ok: 'Дұрыс!', sign: 'Ығысу бағытын (таңбасын) тексеріңіз.', bad: (v: string) => `Қате. y ≈ ${v} см.`, src: 'көз', screen: 'экран', field: 'B өрісі (бетке перпендикуляр)', curl: 'β-бөлшектер экранға жетпей бұралады', cnt: 'имп./10 с', mag: '×5', mT: 'мТл', cm: 'см', col: { n: '№', k: 'Сәуле', B: 'B, мТл', y: 'y, см', r: 'r, м', rt: 'r теория, м', p: 'p = qBr, 10⁻²¹ кг·м/с', ch: 'Тексеру' } },
      { scene: 'A beam of radioactive radiation in a magnetic field, a screen and a Geiger counter', kind: 'Radiation', kinds: { a: 'α rays (polonium-210)', b: 'β rays (strontium-90)', g: 'γ rays (cobalt-60)', all: 'All three' }, B: 'Magnetic field B', abs: 'Absorber', absN: { none: 'none', paper: 'paper, 0.1 mm', al: 'aluminium, 3 mm', pb: 'lead, 2 cm' }, y: 'Shift of the spot y', need: 'Choose one kind of radiation and enter the shift.', miss: 'The beam misses the screen: lower the field.', stop: 'The radiation is stopped by the absorber: remove it.', ok: 'Correct!', sign: 'Check the direction (sign) of the shift.', bad: (v: string) => `Wrong. y ≈ ${v} cm.`, src: 'source', screen: 'screen', field: 'B field (into the page)', curl: 'β particles curl round before the screen', cnt: 'counts/10 s', mag: '×5', mT: 'mT', cm: 'cm', col: { n: 'No.', k: 'Radiation', B: 'B, mT', y: 'y, cm', r: 'r, m', rt: 'r theory, m', p: 'p = qBr, 10⁻²¹ kg·m/s', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Kind | 'all' = 'a', B = 500, abs: Absorber = 'none', count = 0, tCount = 0, flash = 0;
    const kinds = (): Kind[] => (mode === 'all' ? ['a', 'b', 'g'] : [mode]);
    const kSel = c.select<Kind | 'all'>({ label: S.kind, options: (['a', 'b', 'g', 'all'] as const).map((v) => ({ value: v, text: S.kinds[v] })), value: mode, onChange: (v) => { mode = v; yE.clear(); } });
    const bS = c.slider({ label: S.B, unit: S.mT, min: 0, max: 1000, step: 1, value: B, onInput: (v) => { B = v; yE.clear(); } });
    const aSel = c.select<Absorber>({ label: S.abs, options: (['none', 'paper', 'al', 'pb'] as const).map((v) => ({ value: v, text: S.absN[v] })), value: abs, onChange: (v) => { abs = v; } });
    const yE = c.entry({ label: S.y, unit: S.cm });
    type Row = { k: Kind; B: number; y: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = yE.read();
      if (v === null || mode === 'all') { c.msg.say(S.need); return; }
      if (transmission(mode, abs) < 0.05) { c.msg.say(S.stop); return; }
      const { hit } = path(mode, B / 1000);
      if (hit === null) { c.msg.say(S.miss); return; }
      const t = hit * 100, ok = Math.abs(v - t) <= 0.1;
      table.add({ k: mode, B, y: v, ok });
      c.msg.say(ok ? S.ok : Math.abs(Math.abs(v) - Math.abs(t)) <= 0.1 ? S.sign : S.bad(c.n(t, 1)));
      c.result({ kind: mode, B_mT: B, y_cm: v });
    }, 'pri');
    c.panel(c.group('', kSel.el, bS.el, aSel.el), c.group('', yE.el, c.acts(recB)));
    const rOf = (r: Row) => (Math.abs(r.y) < 1e-9 ? Infinity : radiusFrom(Math.abs(r.y) / 100));
    const inf = (v: number, d: number) => (Number.isFinite(v) ? c.n(v, d) : '∞');
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => ({ a: 'α', b: 'β', g: 'γ' })[r.k] },
      { head: S.col.B, cell: (r) => c.n(r.B, 0) },
      { head: S.col.y, cell: (r) => c.n(r.y, 1) },
      { head: S.col.r, cell: (r) => inf(rOf(r), 3) },
      { head: S.col.rt, cell: (r) => inf(radius(r.k, r.B / 1000), 3) },
      { head: S.col.p, cell: (r) => (RAYS[r.k].q && Number.isFinite(rOf(r)) ? c.n((Math.abs(RAYS[r.k].q) * QE * (r.B / 1000) * rOf(r)) / 1e-21, 2) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const P = (x: number, y: number): [number, number] => [SX + x * KPX, SY - y * KPX];

    function scene(T: number) {
      // field region and the ruler on the screen
      ctx.fillStyle = B > 0 ? 'rgba(29,43,216,0.05)' : '#fbfbfd'; ctx.fillRect(SX + 14, SY - 215, XS - SX - 14, 430);
      if (B > 0) for (let x = SX + 40; x < XS; x += 44) for (let y = SY - 196; y < SY + 210; y += 44) kit.txt(ctx, '×', x, y, { size: 12, color: 'rgba(29,43,216,0.35)' });
      kit.txt(ctx, `${S.field}: ${c.n(B, 0)} ${S.mT}`, SX + 20, 22, { size: 12, align: 'left', color: D.ac });
      kit.box(ctx, XS, SY - 215, 8, 430, '#d5f2d0', D.line, 1);
      kit.scale(ctx, { x: XS + 8, y: SY + YMAX * KPX, from: -8, to: 8, px: KPX / 100, minor: 0.1, major: 1, vertical: true, side: 1, tick: 9, size: 10, fmt: (v) => c.n(v, 0) });
      kit.txt(ctx, `${S.screen}, ${S.cm}`, XS + 4, SY + 232, { size: 11, color: D.mute });
      // source in a lead block and the absorber
      kit.box(ctx, SX - 70, SY - 26, 70, 52, '#7d828c', D.ink, 3);
      kit.box(ctx, SX - 12, SY - 5, 14, 10, '#f2f3f6', null, 1);
      kit.txt(ctx, S.src, SX - 35, SY + 40, { size: 11, color: D.mute });
      if (abs !== 'none') {
        const w = { paper: 2, al: 5, pb: 16 }[abs], col = { paper: '#f6f1e2', al: '#c9ced6', pb: '#5f6470' }[abs];
        kit.box(ctx, SX + 22, SY - 40, w, 80, col, D.line, 1);
        kit.txt(ctx, S.absN[abs], SX + 30, SY - 52, { size: 11, color: D.mute });
      }
      // beams: each kind follows its own arc; dots move along it
      const xAbs = abs === 'none' ? 0 : (SX + 30 - SX) / KPX;
      for (const k of kinds()) {
        const tr = transmission(k, abs), pth = path(k, B / 1000);
        const stopAt = tr < 0.05 ? pth.pts.findIndex(([x]) => x >= xAbs) : -1;
        const pts = stopAt >= 0 ? pth.pts.slice(0, stopAt + 1) : pth.pts;
        ctx.strokeStyle = COLR[k]; ctx.globalAlpha = 0.35 + 0.5 * tr; ctx.lineWidth = 2; ctx.beginPath();
        pts.forEach(([x, y], i) => { const [X, Y] = P(x, y); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        ctx.stroke(); ctx.globalAlpha = 1;
        for (let i = 0; i < 6; i++) {
          const f = (T * 0.8 + i / 6) % 1, j = Math.floor(f * (pts.length - 1));
          if (pts.length > 1) { const [X, Y] = P(...pts[j]); kit.circle(ctx, X, Y, k === 'a' ? 3.5 : 2.5, COLR[k], null); }
        }
        if (tr >= 0.05 && pth.hit !== null) {
          const [, Y] = P(DIST, pth.hit);
          ctx.fillStyle = COLR[k]; ctx.globalAlpha = 0.3 + 0.7 * tr; ctx.beginPath(); ctx.ellipse(XS + 4, Y, 4, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        }
        if (k !== 'g' && pth.hit === null && tr >= 0.05) kit.txt(ctx, radius(k, B / 1000) <= DIST ? S.curl : S.miss, SX + 30, SY + 196, { size: 11, align: 'left', color: D.ac, bg: 'rgba(255,255,255,0.85)' });
        const lbl = pts[Math.min(pts.length - 1, 14)];
        if (lbl) { const [X, Y] = P(...lbl); kit.txt(ctx, ({ a: 'α', b: 'β', g: 'γ' })[k], X, Y + (k === 'b' ? 14 : -14), { size: 14, weight: 700, color: COLR[k] }); }
      }
    }

    c.loop((dt, T) => {
      // the counter behind the screen counts what reaches it, plus background
      tCount += dt; flash = Math.max(0, flash - dt);
      if (tCount > 1) {
        tCount = 0;
        const mean = 3 + kinds().reduce((s, k) => s + (path(k, B / 1000).hit !== null ? 500 * transmission(k, abs) : 0), 0);
        count = F.poisson(mean); flash = 0.15;
      }
      st.begin();
      scene(T);
      // magnifier around the spot of the chosen kind (or the centre)
      const k0 = kinds()[0], h0 = path(k0, B / 1000).hit, yc = SY - (h0 ?? 0) * KPX;
      kit.inset(ctx, [XS - 14, yc - 18, 40, 36], [700, 40, 180, 162], () => scene(T), S.mag);
      F.geiger(ctx, { x: 800, y: 380, count: String(count), label: S.cnt, tubeX: 690, tubeY: 280, flash });
      if (mode !== 'all') {
        const r = radius(mode, B / 1000);
        const p = momentum(RAYS[mode].T, RAYS[mode].mc2);
        kit.txt(ctx, `p = ${c.n(p / 1e-21, 2)}·10⁻²¹ ${c.t('кг·м/с', 'kg·m/s')}`, 700, 222, { size: 12, align: 'left', color: D.mute });
        if (Number.isFinite(r) && r < 100) kit.txt(ctx, `r = ${c.n(r, 3)} ${c.t('м', 'm')}`, 700, 240, { size: 12, align: 'left', color: D.mute });
      }
    });
    c.msg.say(c.t('Сәуле түрін таңдап, магнит индукциясын өзгертіңіз.', 'Choose the radiation and change the magnetic field.'));
  },
});
