/** 10.3A-4 Gauss's theorem: move and resize a closed surface among charges, read the flux meter and find ε₀ = q_enc/Φ. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as Dm from '../_lib/D-mech';
import { flux, enclosed, gap, field3, EPS0, type Q, type Shape } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұйық бет арқылы өтетін кернеулік ағыны тек беттің ішіндегі зарядқа тәуелді екенін тексеріп, электр тұрақтысын $ε_0$ анықтау.',
    equipment: ['Жазықтықта орналасқан нүктелік зарядтар', 'Жылжымалы тұйық бет (сфера немесе куб) және ағын өлшегіш', 'Сантиметрлік тор'],
    theory: [
      'Ауданы $S$ жазық бет арқылы өтетін біртекті өріс кернеулігінің ағыны: $$Φ = E S "cos" α$$ мұндағы $α$ — $E$ мен беттің нормалі арасындағы бұрыш. Сыртқа шығатын ағын оң, ішке кіретін ағын теріс.',
      'Гаусс теоремасы: кез келген тұйық бет арқылы өтетін кернеулік ағыны беттің ішіндегі зарядтардың алгебралық қосындысының $ε_0$-ге қатынасына тең: $$Φ = {q_"іш"}/{ε_0}$$ Беттің сыртындағы зарядтың өріс сызықтары бетке қанша кірсе, сонша шығады.',
      'Осыдан электр тұрақтысы: $$ε_0 = {q_"іш"}/Φ$$ Кестелік мәні $ε_0 = 8,85 · 10^{−12}$ Ф/м. Зарядтар беттің центрі арқылы өтетін жазықтықта жатыр; суретте беттің қимасы көрсетілген.',
    ],
    steps: [
      'Бетті (оның ішінен) тінтуірмен сырғытып, өлшемін жүгірткімен өзгертіңіз. Зарядтарды да сырғытуға болады.',
      'Ағын өлшегіштен $Φ$ оқыңыз. Беттің ішіндегі зарядтарды қосып, $q_"іш"$ табыңыз.',
      '$ε_0 = {q_"іш"}/Φ$ есептеп, екі мәнді енгізіңіз де, «Кестеге жазу» батырмасын басыңыз.',
      'Бет пішінін, өлшемін өзгертіп, сыртқы зарядтарды жылжытып, ағынның өзгермейтінін тексеріңіз. Графикте $Φ$-дің $q_"іш"$-ке тәуелділігін қараңыз.',
    ],
    questions: [
      'Беттің сыртындағы заряд неге ағынға үлес қоспайды?',
      'Ішінде $+3$ нКл және $−3$ нКл заряд бар беттің ағыны неге тең? Беттің бойындағы кернеулік нөлге тең бе?',
      'Сфераның радиусын $2$ есе арттырса, ағын қалай өзгереді? Неге?',
      'Гаусс теоремасынан нүктелік заряд өрісінің кернеулігінің формуласын шығарыңыз.',
    ],
  },
  en: {
    aim: 'To test that the flux of the electric field through a closed surface depends only on the charge inside it, and to find the electric constant $ε_0$.',
    equipment: ['Point charges lying in a plane', 'A movable closed surface (sphere or cube) with a flux meter', 'A centimetre grid'],
    theory: [
      'The flux of a uniform field through a flat surface of area $S$ is $$Φ = E S "cos" α$$ where $α$ is the angle between $E$ and the normal to the surface. Flux going out is positive, flux going in is negative.',
      'Gauss’s theorem: the flux of the field through any closed surface equals the algebraic sum of the charges inside divided by $ε_0$: $$Φ = {q_"in"}/{ε_0}$$ Field lines of a charge outside the surface leave it as often as they enter it.',
      'So the electric constant is $$ε_0 = {q_"in"}/Φ$$ The table value is $ε_0 = 8.85 · 10^{−12}$ F/m. The charges lie in the plane through the centre of the surface; the picture shows a cross-section of the surface.',
    ],
    steps: [
      'Drag the surface (from inside it) and change its size with the slider. The charges can be dragged too.',
      'Read $Φ$ on the flux meter. Add up the charges inside the surface to get $q_"in"$.',
      'Work out $ε_0 = {q_"in"}/Φ$, type in both values and press "Record in the table".',
      'Change the shape and size of the surface and move the outside charges: check that the flux does not change. See on the graph how $Φ$ depends on $q_"in"$.',
    ],
    questions: [
      'Why does a charge outside the surface add nothing to the flux?',
      'What is the flux through a surface with $+3$ nC and $−3$ nC inside? Is the field zero on the surface?',
      'How does the flux change when the radius of the sphere doubles? Why?',
      'Derive the field strength of a point charge from Gauss’s theorem.',
    ],
  },
};

const W = 900, H = 470, GX = 40, GY = 40, PX = 25, NX = 20, NY = 14;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тордағы нүктелік зарядтар, жылжымалы тұйық бет және ағын өлшегіш', shape: 'Бет', sphere: 'Сфера', cube: 'Куб', size: 'Сфераның радиусы / кубтың жарты қыры', qE: 'Ішкі заряд q', eE: 'Электр тұрақтысы ε₀', need: 'Ішкі зарядты енгізіңіз.', needE: 'ε₀ мәнін де енгізіңіз.', on: 'Заряд беттің дәл үстінде — бетті жылжытыңыз.', ok: 'Дұрыс!', bad: (q: string, e: string) => `Тексеріңіз: ішкі заряд ${q} нКл, ε₀ = ${e} · 10⁻¹² Ф/м.`, nC: 'нКл', uE: '· 10⁻¹² Ф/м', meter: 'Ағын өлшегіш Φ', vm: 'В·м', drag: 'Бетті және зарядтарды сырғытыңыз', out: 'ағын сыртқа', inn: 'ағын ішке', chart: 'Ағынның ішкі зарядқа тәуелділігі', meas: 'Өлшеу', th: 'Φ = q/ε₀', col: { n: '№', s: 'Бет', R: 'R, см', F: 'Φ, В·м', q: 'q ішкі, нКл', e: 'ε₀, 10⁻¹² Ф/м', ch: 'Тексеру' } },
      { scene: 'Point charges on a grid, a movable closed surface and a flux meter', shape: 'Surface', sphere: 'Sphere', cube: 'Cube', size: 'Sphere radius / cube half side', qE: 'Charge inside q', eE: 'Electric constant ε₀', need: 'Type in the charge inside.', needE: 'Type in ε₀ as well.', on: 'A charge lies right on the surface: move the surface.', ok: 'Correct!', bad: (q: string, e: string) => `Check: charge inside ${q} nC, ε₀ = ${e} · 10⁻¹² F/m.`, nC: 'nC', uE: '· 10⁻¹² F/m', meter: 'Flux meter Φ', vm: 'V·m', drag: 'Drag the surface and the charges', out: 'flux out', inn: 'flux in', chart: 'Flux against the charge inside', meas: 'Measured', th: 'Φ = q/ε₀', col: { n: 'No.', s: 'Surface', R: 'R, cm', F: 'Φ, V·m', q: 'q inside, nC', e: 'ε₀, 10⁻¹² F/m', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const ch = [{ x: 9, y: 6, q: 3 }, { x: 12, y: 9, q: -2 }, { x: 3, y: 3, q: 1 }, { x: 16, y: 11, q: 4 }, { x: 15, y: 3, q: -3 }];
    const sf = { x: 10, y: 7, R: 4.5 };
    let shape: Shape = 'sphere';
    const qs = (): Q[] => ch.map((p) => ({ x: p.x / 100, y: p.y / 100, q: p.q * 1e-9 }));
    const args = () => [shape, sf.x / 100, sf.y / 100, sf.R / 100] as const;
    const onSurface = () => ch.some((p) => Math.abs(gap(...args(), p.x / 100, p.y / 100)) < 0.003);
    const Phi = () => flux(qs(), ...args());
    const qIn = () => enclosed(qs(), ...args()) * 1e9;
    const changed = () => { eq.clear(); ee.clear(); };
    const shS = c.select<Shape>({ label: S.shape, options: [{ value: 'sphere', text: S.sphere }, { value: 'cube', text: S.cube }], value: 'sphere', onChange: (v) => { shape = v; changed(); } });
    const rS = c.slider({ label: S.size, unit: c.t('см', 'cm'), min: 2, max: 6, step: 0.5, value: 4.5, digits: 1, onInput: (v) => { sf.R = v; changed(); } });
    const eq = c.entry({ label: S.qE, unit: S.nC });
    const ee = c.entry({ label: S.eE, unit: S.uE });
    type Row = { s: Shape; R: number; F: number; q: number; e: number | null; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (onSurface()) { c.msg.say(S.on); return; }
      const q = eq.read();
      if (q === null) { c.msg.say(S.need); return; }
      const F = Phi(), qt = qIn(), e = ee.read();
      if (Math.abs(qt) > 1e-9 && e === null) { c.msg.say(S.needE); return; }
      const et = EPS0 * 1e12, okE = Math.abs(qt) < 1e-9 || (e !== null && Math.abs(e - et) <= 0.02 * et + kit.slack(et));
      const ok = Math.abs(q - qt) < 0.01 + kit.slack(qt) && okE;
      table.add({ s: shape, R: sf.R, F, q, e: Math.abs(qt) < 1e-9 ? null : e, ok });
      meas.points.push([q, F]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(qt, 0), c.n(et, 2)));
      c.result({ shape, R_cm: sf.R, flux_Vm: F, q_in_nC: q, ...(e === null ? {} : { eps0_e12: e }) });
    }, 'pri');
    c.panel(c.group('', shS.el, rS.el), c.group('', eq.el, ee.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => S[r.s] },
      { head: S.col.R, cell: (r) => c.n(r.R, 1) },
      { head: S.col.F, cell: (r) => c.n(r.F, 0) },
      { head: S.col.q, cell: (r) => c.n(r.q, 0) },
      { head: S.col.e, cell: (r) => (r.e === null ? '—' : c.n(r.e, 2)) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('q ішкі, нКл', 'q inside, nC'), yLabel: c.t('Φ, В·м', 'Φ, V·m'), x: [-6, 8], y: [-700, 1000], legend: true });
    chart.add({ name: S.th, color: D.mute, points: [[-6, -6e-9 / EPS0], [8, 8e-9 / EPS0]], dash: [5, 4] });
    const meas = chart.add({ name: S.meas, color: '#2f6fdf', points: [], dots: true });
    chart.draw();
    let grab = -1;
    const SX = () => GX + sf.x * PX, SY = () => GY + sf.y * PX;
    I.drag(st, (x, y) => {
      grab = ch.findIndex((p) => Math.hypot(x - (GX + p.x * PX), y - (GY + p.y * PX)) < 15);
      if (grab < 0 && Math.hypot(x - SX(), y - SY()) < sf.R * PX) grab = 99;
      return grab >= 0;
    }, (x, y) => {
      const nx = Math.round((x - GX) / PX), ny = Math.round((y - GY) / PX);
      if (grab === 99) { sf.x = kit.clamp(nx, 1, NX - 1); sf.y = kit.clamp(ny, 1, NY - 1); }
      else {
        const qx = kit.clamp(nx, 1, NX - 1), qy = kit.clamp(ny, 1, NY - 1);
        if (ch.some((p, i) => i !== grab && p.x === qx && p.y === qy)) return;
        ch[grab].x = qx; ch[grab].y = qy;
      }
      changed();
    });

    c.view3d(() => ({ shape, ch, sf, Phi: Phi(), qIn: qIn() }));
    c.loop(() => {
      st.begin();
      I.grid(ctx, GX, GY, NX * PX, NY * PX, PX, { major: 5, label: (i) => String(i) });
      kit.txt(ctx, c.t('x, см', 'x, cm'), GX + NX * PX, GY + NY * PX + 26, { size: 11, align: 'right', color: D.mute });
      const cs = qs(), [, cx, cy, R] = args(), r = sf.R * PX;
      ctx.save(); ctx.beginPath(); ctx.rect(GX, GY, NX * PX, NY * PX); ctx.clip();
      for (let i = 1; i < NX; i += 2) for (let j = 1; j < NY; j += 2) {
        if (ch.some((p) => Math.hypot(p.x - i, p.y - j) < 0.8)) continue;
        const [ex, ey] = field3(cs, i / 100, j / 100, 0);
        I.logArrow(ctx, GX + i * PX, GY + j * PX, ex, ey, 3000, 16, 'rgba(98,101,111,0.35)', 1.1);
      }
      // the surface and E·n ticks on it
      ctx.fillStyle = 'rgba(47,111,223,0.07)'; ctx.strokeStyle = '#2f6fdf'; ctx.lineWidth = 2.5; ctx.beginPath();
      if (shape === 'sphere') ctx.arc(SX(), SY(), r, 0, Math.PI * 2); else ctx.rect(SX() - r, SY() - r, 2 * r, 2 * r);
      ctx.fill(); ctx.stroke();
      const N = 40;
      for (let k = 0; k < N; k++) {
        let x: number, y: number, nx: number, ny: number;
        if (shape === 'sphere') { const a = (k / N) * Math.PI * 2; nx = Math.cos(a); ny = Math.sin(a); x = cx + R * nx; y = cy + R * ny; }
        else { const side = Math.floor(k / 10), s = ((k % 10) + 0.5) / 10 * 2 - 1; [nx, ny] = [[1, 0], [0, 1], [-1, 0], [0, -1]][side]; x = cx + R * (nx || s); y = cy + R * (ny || s); }
        if (cs.some((q) => Math.hypot(q.x - x, q.y - y) < 0.006)) continue;
        const [ex, ey] = field3(cs, x, y, 0), en = ex * nx + ey * ny, m = Math.hypot(ex, ey);
        if (m < 1) continue;
        const L = kit.clamp(6 + 4 * Math.log10(Math.abs(en) / 1000 + 1) * 3, 4, 22) * Math.sign(en);
        const X = GX + x * 100 * PX, Y = GY + y * 100 * PX;
        kit.arrow(ctx, X, Y, X + nx * L, Y + ny * L, en > 0 ? D.red : D.ac, 1.8, 5);
      }
      ctx.restore();
      for (const p of ch) I.charge(ctx, GX + p.x * PX, GY + p.y * PX, p.q, 12, `${p.q > 0 ? '+' : '−'}${Math.abs(p.q)}`);
      kit.txt(ctx, `${S.drag} (q, ${S.nC})`, GX + NX * PX / 2, 430, { size: 12, color: D.mute });
      // flux meter
      Dm.readout(ctx, 590, 44, 280, S.meter, onSurface() ? '—' : `${c.n(Phi(), 1)} ${S.vm}`);
      if (onSurface()) kit.txtWrap(ctx, S.on, 730, 120, 280, { size: 12, color: D.red, align: 'center' });
      kit.arrow(ctx, 610, 170, 632, 170, D.red, 1.8, 5); kit.txt(ctx, S.out, 640, 170, { size: 12, align: 'left' });
      kit.arrow(ctx, 632, 196, 610, 196, D.ac, 1.8, 5); kit.txt(ctx, S.inn, 640, 196, { size: 12, align: 'left' });
      kit.txtWrap(ctx, c.t('Қысқа нұсқамалар беттің әр нүктесіндегі кернеуліктің нормаль құраушысын көрсетеді.', 'The short arrows show the normal part of the field at points of the surface.'), 730, 240, 280, { size: 12, color: D.mute, align: 'center' });
      kit.txtWrap(ctx, c.t('Сурет — беттің зарядтар жатқан жазықтықпен қимасы.', 'The picture is a cross-section of the surface in the plane of the charges.'), 730, 300, 280, { size: 12, color: D.mute, align: 'center' });
    });
    c.msg.say(c.t('Бетті жылжытып, ағынды оқыңыз да, ішкі зарядты есептеңіз.', 'Move the surface, read the flux and add up the charge inside.'));
  },
});
