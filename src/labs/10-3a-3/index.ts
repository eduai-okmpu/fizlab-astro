/** 10.3A-3 Potential and equipotential surfaces: read φ with a probe voltmeter, test φ ∝ 1/r and trace equipotential lines. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as B from '../_lib/B-circuit';
import * as QI from '../_lib/QA-I';
import { potential, field, equipotential, K, type Q } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Нүктелік зарядтар өрісінің потенциалын өлшеп, оның қашықтыққа тәуелділігін тексеру және эквипотенциал беттерді салу.',
    equipment: ['Нүктелік зарядтар (бір заряд, диполь, екі аттас заряд)', 'Зонд пен вольтметр (потенциал шексіздікке қатысты)', 'Сантиметрлік тор'],
    theory: [
      'Потенциал — өрістің берілген нүктесіндегі сынақ зарядтың потенциалдық энергиясының сол зарядқа қатынасы: $$φ = {W_p}/q$$ Нүктелік заряд өрісінің потенциалы: $$φ = k {q}/r$$ мұндағы $k = 9 · 10^9$ Н·м²/Кл².',
      'Бірнеше заряд өрісінің потенциалы — әр заряд потенциалдарының алгебралық қосындысы: $$φ = φ_1 + φ_2$$',
      'Потенциалы бірдей нүктелер эквипотенциал бетті құрайды. Онымен заряд орын ауыстырғанда өріс жұмыс істемейді: $$A = q(φ_1 − φ_2) = 0$$ Сондықтан кернеулік сызықтары эквипотенциал беттерге перпендикуляр.',
    ],
    steps: [
      '«Бір заряд» күйін таңдаңыз. $P$ зондын зарядтан әртүрлі қашықтыққа сырғытыңыз.',
      'Вольтметрдің ұлғайтқышынан потенциалды $φ$ оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Кестеде $r$ қашықтығы жазылады.',
      'Графикте $φ$-дің $1/r$-ге тәуелділігі түзу екенін тексеріңіз; оның еңісі $kq$-ға тең.',
      'Диполь мен аттас зарядтар үшін бірнеше нүктеде «Эквипотенциалды салу» батырмасын басып, сызықтардың кернеулік векторларына перпендикуляр екенін байқаңыз.',
    ],
    questions: [
      'Нүктелік заряд өрісінің эквипотенциал беттері қандай пішінді?',
      'Неге эквипотенциал бет пен кернеулік сызығы перпендикуляр?',
      'Дипольдің ортасындағы потенциал неге тең? Ал кернеулік?',
      'Қашықтық $2$ есе артқанда потенциал қалай өзгереді? Кернеулік ше?',
    ],
  },
  en: {
    aim: 'To measure the potential of the field of point charges, to test how it depends on distance and to draw equipotential surfaces.',
    equipment: ['Point charges (one charge, a dipole, two like charges)', 'A probe and a voltmeter (potential relative to infinity)', 'A centimetre grid'],
    theory: [
      'The potential at a point of a field is the potential energy of a test charge there divided by that charge: $$φ = {W_p}/q$$ The potential of the field of a point charge is $$φ = k {q}/r$$ where $k = 9 · 10^9$ N·m²/C².',
      'The potential of several charges is the algebraic sum of the potentials of each: $$φ = φ_1 + φ_2$$',
      'Points with the same potential form an equipotential surface. Moving a charge along it, the field does no work: $$A = q(φ_1 − φ_2) = 0$$ So field lines are perpendicular to equipotential surfaces.',
    ],
    steps: [
      'Choose "One charge". Drag the probe $P$ to different distances from the charge.',
      'Read the potential $φ$ in the voltmeter magnifier, type it in and press "Record in the table". The table shows the distance $r$.',
      'Check on the graph that $φ$ against $1/r$ is a straight line; its slope equals $kq$.',
      'For the dipole and the like charges, press "Draw the equipotential" at several points and see that the lines are perpendicular to the field vectors.',
    ],
    questions: [
      'What shape are the equipotential surfaces of a point charge?',
      'Why are an equipotential surface and a field line perpendicular?',
      'What is the potential halfway between the charges of a dipole? And the field strength?',
      'How does the potential change when the distance doubles? And the field strength?',
    ],
  },
};

const W = 900, H = 470, GX = 40, GY = 40, PX = 25, NX = 20, NY = 14, QN = 1; // nC
type Cfg = 'one' | 'dip' | 'like';
const CHARGES: Record<Cfg, [number, number, number][]> = { one: [[10, 7, QN]], dip: [[6, 7, QN], [14, 7, -QN]], like: [[6, 7, QN], [14, 7, QN]] };
const RANGES: Record<Cfg, B.Range> = {
  one: { min: 0, max: 600, minor: 10, major: 100 },
  dip: { min: -600, max: 600, minor: 20, major: 200 },
  like: { min: 0, max: 600, minor: 10, major: 100 },
};
const M: B.MeterGeo = { x: 580, y: 30, w: 300, h: 200 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тордағы нүктелік зарядтар, зонд, вольтметр және эквипотенциал сызықтар', cfg: 'Зарядтар', one: 'Бір заряд', dip: 'Диполь', like: 'Екі аттас заряд', eP: 'Потенциал φ', need: 'Потенциалды енгізіңіз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Тексеріңіз: φ = ${v} В.`, zoom: 'Ұлғайтқыш', trace: 'Эквипотенциалды салу', clr: 'Сызықтарды өшіру', drag: 'P зондын сырғытыңыз', near: 'Зонд зарядқа тым жақын', u: 'В', chart: 'Бір заряд: потенциалдың 1/r-ге тәуелділігі', th: 'φ = kq/r', meas: 'Өлшеу', col: { n: '№', c: 'Зарядтар', p: 'x; y, см', r: 'r, см', v: 'φ (оқу), В', t: 'φ (дәл), В', ch: 'Тексеру' } },
      { scene: 'Point charges on a grid, a probe, a voltmeter and equipotential lines', cfg: 'Charges', one: 'One charge', dip: 'Dipole', like: 'Two like charges', eP: 'Potential φ', need: 'Type in the potential.', ok: 'Read correctly!', bad: (v: string) => `Check: φ = ${v} V.`, zoom: 'Magnifier', trace: 'Draw the equipotential', clr: 'Clear the lines', drag: 'Drag the probe P', near: 'The probe is too close to a charge', u: 'V', chart: 'One charge: potential against 1/r', th: 'φ = kq/r', meas: 'Measured', col: { n: 'No.', c: 'Charges', p: 'x; y, cm', r: 'r, cm', v: 'φ (read), V', t: 'φ (true), V', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let cfg: Cfg = 'one';
    const P = { x: 14, y: 4 };
    let lines: { pts: [number, number][]; v: number }[] = [];
    const qs = (): Q[] => CHARGES[cfg].map(([x, y, q]) => ({ x: x / 100, y: y / 100, q: q * 1e-9 }));
    const phi = () => potential(qs(), P.x / 100, P.y / 100);
    const rOne = () => Math.hypot(P.x - 10, P.y - 7);
    const cfgS = c.select<Cfg>({ label: S.cfg, options: (['one', 'dip', 'like'] as Cfg[]).map((v) => ({ value: v, text: S[v] })), value: 'one', onChange: (v) => { cfg = v; lines = []; eP.clear(); } });
    const eP = c.entry({ label: S.eP, unit: S.u });
    type Row = { c: Cfg; x: number; y: number; r: number | null; v: number; t: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = eP.read();
      if (v === null) { c.msg.say(S.need); return; }
      const t = phi(), ok = B.readOk(v, t, RANGES[cfg].minor), r = cfg === 'one' ? rOne() : null;
      table.add({ c: cfg, x: P.x, y: P.y, r, v, t, ok });
      if (r !== null) { meas.points.push([100 / r, v]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 0)));
      c.result({ config: cfg, x_cm: P.x, y_cm: NY - P.y, ...(r === null ? {} : { r_cm: r }), phi_read_V: v, phi_true_V: t });
    }, 'pri');
    const trB = c.button(S.trace, () => {
      const pts = equipotential(qs(), P.x / 100, P.y / 100, [0, 0, NX / 100, NY / 100]);
      lines.push({ pts, v: phi() });
      if (lines.length > 8) lines.shift();
    });
    const clB = c.button(S.clr, () => { lines = []; }, 'ghost');
    c.panel(c.group('', cfgS.el, c.acts(trB, clB)), c.group('', eP.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => S[r.c] },
      { head: S.col.p, cell: (r) => `${r.x}; ${NY - r.y}` },
      { head: S.col.r, cell: (r) => (r.r === null ? '—' : c.n(r.r, 1)) },
      { head: S.col.v, cell: (r) => c.n(r.v, 0) },
      { head: S.col.t, cell: (r) => c.n(r.t, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/r, м⁻¹', '1/r, m⁻¹'), yLabel: c.t('φ, В', 'φ, V'), x: [0, 50], y: [0, 500], legend: true });
    chart.add({ name: S.th, color: D.mute, points: [[0, 0], [50, K * QN * 1e-9 * 50]], dash: [5, 4] });
    const meas = chart.add({ name: S.meas, color: '#2f6fdf', points: [], dots: true });
    chart.draw();
    I.drag(st, (x, y) => Math.hypot(x - (GX + P.x * PX), y - (GY + P.y * PX)) < 18, (x, y) => {
      const nx = kit.clamp(Math.round((x - GX) / PX), 1, NX - 1), ny = kit.clamp(Math.round((y - GY) / PX), 1, NY - 1);
      if (CHARGES[cfg].some(([qx, qy]) => Math.hypot(nx - qx, ny - qy) < 2)) { c.msg.say(S.near); return; }
      P.x = nx; P.y = ny; eP.clear();
    });

    c.view3d(() => ({ cfg, P, phi: phi(), ch: CHARGES[cfg] }));
    c.loop(() => {
      st.begin();
      I.grid(ctx, GX, GY, NX * PX, NY * PX, PX, { major: 5, label: (i) => String(i) });
      kit.txt(ctx, c.t('x, см', 'x, cm'), GX + NX * PX, GY + NY * PX + 26, { size: 11, align: 'right', color: D.mute });
      kit.txt(ctx, c.t('y, см', 'y, cm'), GX + 4, GY - 12, { size: 11, align: 'left', color: D.mute });
      ctx.save(); ctx.beginPath(); ctx.rect(GX, GY, NX * PX, NY * PX); ctx.clip();
      for (let i = 1; i < NX; i += 2) for (let j = 1; j < NY; j += 2) {
        if (CHARGES[cfg].some(([qx, qy]) => Math.hypot(qx - i, qy - j) < 0.8)) continue;
        const [ex, ey] = field(qs(), i / 100, j / 100);
        I.logArrow(ctx, GX + i * PX, GY + j * PX, ex, ey, 3000, 18, 'rgba(98,101,111,0.45)', 1.2);
      }
      for (const l of lines) {
        ctx.strokeStyle = D.green; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
        l.pts.forEach(([x, y], i) => (i ? ctx.lineTo(GX + x * 100 * PX, GY + y * 100 * PX) : ctx.moveTo(GX + x * 100 * PX, GY + y * 100 * PX)));
        ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
      if (cfg === 'one') kit.line(ctx, GX + 10 * PX, GY + 7 * PX, GX + P.x * PX, GY + P.y * PX, D.mute, 1, [3, 3]);
      for (const [qx, qy, q] of CHARGES[cfg]) I.charge(ctx, GX + qx * PX, GY + qy * PX, q, 12, `${q > 0 ? '+' : '−'}${QN} ${c.t('нКл', 'nC')}`);
      const px = GX + P.x * PX, py = GY + P.y * PX;
      kit.circle(ctx, px, py, 6, '#fff', D.ink, 2); kit.txt(ctx, 'P', px + 12, py - 12, { size: 13, weight: 700, bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, S.drag, GX + NX * PX / 2, 430, { size: 12, color: D.mute });
      const v = phi(), R = RANGES[cfg];
      QI.caption(ctx, c.t('Вольтметр: зонд потенциалы φ', 'Voltmeter: potential φ of the probe'), M.x + M.w / 2, M.y - 14);
      B.dial(ctx, M, v, R, { letter: 'V', unit: S.u, lang: c.lang });
      const ds = B.dialSpot(M, v, R);
      kit.inset(ctx, [ds[0] - 8, ds[1] - 10, ds[2] + 16, ds[3] + 12], [M.x, 250, M.w, 110], () => B.dial(ctx, M, v, R, { letter: 'V', unit: S.u, lang: c.lang }), S.zoom);
      kit.txtWrap(ctx, c.t('Жасыл сызық — эквипотенциал; сұр нұсқамалар — кернеулік бағыты.', 'Green line: equipotential; grey arrows: field direction.'), 730, 392, 290, { size: 12, color: D.mute, align: 'center' });
    });
    c.msg.say(c.t('Зондты орналастырып, вольтметрден потенциалды оқыңыз.', 'Place the probe and read the potential on the voltmeter.'));
  },
});
