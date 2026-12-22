/** 9.2A-6 Universal gravitation: two lead spheres of real masses; read the distance between centres, take the force from the meters, and check F ∝ m₁m₂/r² and G. */
import * as kit from '../../kit';
import { force, radiusOf, gFrom, sci, EARTH, surfaceG } from './physics';
import { mark, readout } from '../_lib/D-mech';
import { zoomScale } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бүкіләлемдік тартылыс заңын зерттеу: екі дененің тартылыс күшінің олардың массаларына және арақашықтығына тәуелділігін анықтау, гравитациялық тұрақтыны табу.',
    equipment: ['Қорғасын шарлар (массалары 10–200 кг және 0,5–20 кг)', 'Сезімталдығы өте жоғары күш өлшегіштер (Кавендиш таразысы сияқты)', 'Сызғыш (бөлік құны 1 см)'],
    theory: [
      'Бүкіләлемдік тартылыс заңы (Ньютон, 1687): кез келген екі материялық нүкте массаларының көбейтіндісіне тура, арақашықтығының квадратына кері пропорционал күшпен тартылады: $$F = G {m_1 m_2}/{r^2}$$',
      '$G = 6,67·10^{-11}$ Н·м²/кг² — гравитациялық тұрақты. Оны алғаш рет 1798 жылы Г. Кавендиш қорғасын шарлармен және бұралу таразысымен өлшеді. Шар тәрізді денелер үшін $r$ — олардың центрлерінің арақашықтығы.',
      'Ньютонның үшінші заңы бойынша шарлар бір-біріне тең күштермен әсер етеді: $F_{12} = F_{21}$. Тұрмыстағы денелердің тартылысы өте әлсіз, ал Жер массасы орасан үлкен болғандықтан, оның тартылысы — ауырлық күші — сезіледі: $$g = {G M_Ж}/{R_Ж^2} ≈ 9,8 "м/с"^2$$',
      'Өлшеулерден: $$G = {F r^2}/{m_1 m_2}$$',
    ],
    steps: [
      'Шарлардың массаларын $m_1$, $m_2$ таңдаңыз. Шарлардың өлшемі массасына сәйкес (қорғасынның тығыздығы $11 340$ кг/м³).',
      'Кіші шарды тінтуірмен жылжытып, центрлер арақашықтығын $r$ сызғыштан (ұлғайтқыштан) оқыңыз. Күш өлшегіштерден $F$-ті қараңыз.',
      '$r$-ді енгізіп, кестеге жазыңыз: $G$ есептеледі. Арақашықтықты 4–5 рет өзгертіп, $F$-тің $1/{r^2}$-ге тәуелділігін графиктен тексеріңіз.',
      'Бір массаны екі есе арттырып, күштің қалай өзгергенін тексеріңіз.',
    ],
    questions: [
      'Арақашықтықты екі есе арттырғанда тартылыс күші қалай өзгереді?',
      'Неліктен екі шардың тартылысын байқау өте қиын, ал Жердің тартылысын әрдайым сезінеміз?',
      'Массасы $70$ кг адамды Жер қандай күшпен тартады? Адам Жерді ше?',
      'Өлшеулеріңізден $G$ мәнін табыңыз. Ол кестелік мәннен қанша өзгеше?',
    ],
  },
  en: {
    aim: 'To study the law of universal gravitation: to find how the attraction of two bodies depends on their masses and on the distance between them, and to find the gravitational constant.',
    equipment: ['Lead spheres (masses 10–200 kg and 0.5–20 kg)', 'Very sensitive force meters (like a Cavendish balance)', 'A ruler (division 1 cm)'],
    theory: [
      'The law of universal gravitation (Newton, 1687): any two point masses attract each other with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them: $$F = G {m_1 m_2}/{r^2}$$',
      '$G = 6.67·10^{-11}$ N·m²/kg² is the gravitational constant. It was first measured in 1798 by H. Cavendish with lead spheres and a torsion balance. For spherical bodies $r$ is the distance between their centres.',
      'By Newton’s third law the spheres act on each other with equal forces: $F_{12} = F_{21}$. The attraction of everyday bodies is very weak, but the mass of the Earth is so huge that its attraction, gravity, is easy to feel: $$g = {G M_E}/{R_E^2} ≈ 9.8 "m/s"^2$$',
      'From the measurements: $$G = {F r^2}/{m_1 m_2}$$',
    ],
    steps: [
      'Choose the masses $m_1$ and $m_2$. The sizes of the spheres match their masses (the density of lead is $11 340$ kg/m³).',
      'Drag the small sphere with the mouse and read the distance between the centres $r$ on the ruler (in the magnifier). Look at $F$ on the force meters.',
      'Enter $r$ and record: $G$ is worked out. Change the distance 4–5 times and check on the graph how $F$ depends on $1/{r^2}$.',
      'Double one of the masses and check how the force changes.',
    ],
    questions: [
      'How does the force of attraction change when the distance is doubled?',
      'Why is the attraction of two spheres very hard to notice while we always feel the Earth’s attraction?',
      'With what force does the Earth pull a person of mass $70$ kg? And the person the Earth?',
      'Find $G$ from your measurements. How far is it from the table value?',
    ],
  },
};

const W = 900, H = 440, X1 = 125, CY = 200, K = 700, RY = 318;
const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Екі қорғасын шар, олардың тартылыс күштері, күш өлшегіштер және сызғыш', m1: 'Үлкен шар m₁', m2: 'Кіші шар m₂', kg: 'кг', near: 'Жақындату', far: 'Алыстату', r: 'Арақашықтық r', m: 'м', need: 'r мәнін енгізіңіз.', ok: (g: string) => `Дұрыс оқылды. G = ${g} Н·м²/кг².`, bad: (r: string) => `Қате. r = ${r} м.`, F1: 'F₁₂ (1-шарға), Н', F2: 'F₂₁ (2-шарға), Н', zoom: 'Сызғыш (ұлғайтылған): 2-шардың центрі', drag: 'Кіші шарды тінтуірмен жылжытыңыз', pb: 'қорғасын', col: { n: '№', m1: 'm₁, кг', m2: 'm₂, кг', r: 'r, м', F: 'F, Н', G: 'G, Н·м²/кг²', ch: 'Тексеру' }, chart: 'Тартылыс күшінің 1/r² шамасына тәуелділігі', earth: (f: string) => `Салыстыру: Жер ${f} Н күшпен 1 кг жүкті тартады`, start: 'Кіші шарды жылжытып, центрлер арақашықтығын сызғыштан оқыңыз.' },
      { scene: 'Two lead spheres, their forces of attraction, force meters and a ruler', m1: 'Large sphere m₁', m2: 'Small sphere m₂', kg: 'kg', near: 'Move closer', far: 'Move away', r: 'Distance r', m: 'm', need: 'Enter r.', ok: (g: string) => `Read correctly. G = ${g} N·m²/kg².`, bad: (r: string) => `Wrong. r = ${r} m.`, F1: 'F₁₂ (on sphere 1), N', F2: 'F₂₁ (on sphere 2), N', zoom: 'Ruler (magnified): centre of sphere 2', drag: 'Drag the small sphere with the mouse', pb: 'lead', col: { n: 'No.', m1: 'm₁, kg', m2: 'm₂, kg', r: 'r, m', F: 'F, N', G: 'G, N·m²/kg²', ch: 'Check' }, chart: 'Force of attraction against 1/r²', earth: (f: string) => `Compare: the Earth pulls a 1 kg mass with ${f} N`, start: 'Drag the small sphere and read the distance between the centres on the ruler.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m1 = 158, m2 = 10, r = kit.rand(0.35, 0.8), drag = false;
    const fs = (v: number, d = 2) => { const [a, n] = sci(v); return `${c.n(a, d)}·10${String(n).split('').map((ch) => SUP[ch]).join('')}`; };
    const rmin = () => radiusOf(m1) + radiusOf(m2) + 0.01;
    const setR = (v: number) => { r = Math.max(rmin(), Math.min(1, v)); rE.clear(); };
    const m1S = c.slider({ label: S.m1, unit: S.kg, min: 10, max: 200, step: 1, value: m1, onInput: (v) => { m1 = v; setR(r); } });
    const m2S = c.slider({ label: S.m2, unit: S.kg, min: 0.5, max: 20, step: 0.5, value: m2, onInput: (v) => { m2 = v; setR(r); } });
    const nearB = c.button(S.near, () => setR(r - kit.rand(0.02, 0.07)));
    const farB = c.button(S.far, () => setR(r + kit.rand(0.02, 0.07)));
    const rE = c.entry({ label: S.r, unit: S.m });
    type Row = { m1: number; m2: number; r: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const rr = rE.read();
      if (rr === null || rr <= 0) { c.msg.say(S.need); return; }
      const F = force(m1, m2, r), ok = Math.abs(rr - r) <= 0.005 + 1e-9 + kit.slack(r);
      table.add({ m1, m2, r: rr, F, ok });
      dots.points.push([1 / (rr * rr), F * 1e8]); chart.draw();
      c.msg.say(ok ? S.ok(fs(gFrom(F, rr, m1, m2))) : S.bad(c.n(r, 3)));
      c.result({ m1, m2, r: rr, F, G: gFrom(F, rr, m1, m2), correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', m1S.el, m2S.el, c.acts(nearB, farB)), c.group('', rE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m1, cell: (r2) => c.n(r2.m1, 0) },
      { head: S.col.m2, cell: (r2) => c.n(r2.m2, 1) },
      { head: S.col.r, cell: (r2) => c.n(r2.r, 3) },
      { head: S.col.F, cell: (r2) => fs(r2.F) },
      { head: S.col.G, cell: (r2) => fs(gFrom(r2.F, r2.r, r2.m1, r2.m2)) },
      { head: S.col.ch, cell: (r2) => mark(r2.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/r², м⁻²', '1/r², m⁻²'), yLabel: c.t('F, 10⁻⁸ Н', 'F, 10⁻⁸ N'), x: [0, 12], y: [0, 10], autoX: true, autoY: true });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const x2 = () => X1 + r * K;
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e); if (Math.hypot(x - x2(), y - CY) < radiusOf(m2) * K + 14) drag = true; });
    st.canvas.addEventListener('pointermove', (e) => { if (drag) setR((st.point(e)[0] - X1) / K); });
    st.canvas.addEventListener('pointerup', () => { drag = false; });
    const ruler = () => {
      kit.box(ctx, X1 - 12, RY, K + 24, 30, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: X1, y: RY, from: 0, to: 1, px: K, minor: 0.01, major: 0.1, side: -1, tick: 11, size: 10, fmt: (v) => c.n(v, 1) });
    };
    const ball = (x: number, R: number, label: string) => {
      kit.circle(ctx, x, CY, R, '#868e96', '#495057', 1.5);
      kit.circle(ctx, x - R * 0.35, CY - R * 0.35, R * 0.25, 'rgba(255,255,255,0.35)', null);
      kit.txt(ctx, label, x, CY + R * 0.55, { size: Math.round(Math.max(10, Math.min(15, R / 3))), color: '#fff', weight: 700 });
      kit.line(ctx, x, CY + R, x, RY + 24, D.red, 1, [3, 3]);
      kit.circle(ctx, x, CY, 2.5, D.red, null);
    };
    c.view3d(() => ({ m1, m2, r }));
    c.loop(() => {
      const R1 = radiusOf(m1) * K, R2 = radiusOf(m2) * K, F = force(m1, m2, r), xb = x2();
      st.begin();
      ruler();
      kit.txt(ctx, S.m, X1 + K + 20, RY + 22, { size: 10, color: D.mute, align: 'left' });
      ball(X1, R1, '1'); ball(xb, R2, '2');
      kit.txt(ctx, `${S.pb}, ${c.n(m1, 0)} ${S.kg}`, X1, CY - R1 - 12, { size: 11, color: D.mute });
      kit.txt(ctx, `${c.n(m2, 1)} ${S.kg}`, xb, CY + R2 + 14, { size: 11, color: D.mute, bg: 'rgba(255,255,255,0.8)' });
      // equal and opposite forces (arrow length on a logarithmic scale)
      const L = Math.max(16, Math.min(22 * Math.log10(F / 1e-11), 96, (xb - X1) / 2 - 4));
      kit.arrow(ctx, X1, CY - 6, X1 + L, CY - 6, D.red, 3, 10);
      kit.arrow(ctx, xb, CY + 6, xb - L, CY + 6, D.ac, 3, 10);
      kit.txt(ctx, 'F₁₂', X1 + L / 2, CY - 20, { size: 12, weight: 700, color: D.red, bg: 'rgba(255,255,255,0.75)' });
      kit.txt(ctx, 'F₂₁', xb - L / 2, CY + 22, { size: 12, weight: 700, color: D.ac, bg: 'rgba(255,255,255,0.75)' });
      readout(ctx, 20, 14, 220, S.F1, fs(F));
      readout(ctx, 660, 14, 220, S.F2, fs(F));
      kit.txt(ctx, `r ≥ ${c.n(rmin(), 2)} ${S.m}`, 450, 30, { size: 11, color: D.mute });
      kit.txt(ctx, S.drag, 450, 52, { size: 11, color: D.mute });
      zoomScale(ctx, [560, 374, 320, 58], { value: r, span: 0.12, minor: 0.01, major: 0.1, every: 0.05, fmt: (v) => c.n(v, 2), unit: S.m, label: S.zoom, spot: [xb - 18, RY - 2, 36, 32], min: 0, max: 1, fill: '#f3e3b9', pointer: 'full' });
      kit.txt(ctx, S.earth(c.n(surfaceG(EARTH.m, EARTH.r), 2)), 20, 404, { size: 11, color: D.mute, align: 'left' });
    });
    c.msg.say(S.start);
  },
});
