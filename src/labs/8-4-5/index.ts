/** 8.4-5 Field lines of point charges; a movable test charge shows E and F, the field meter is read. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as J from '../_lib/QA-J';
import { Q_TEST, field, mag, pointField, trace, type Charge } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Нүктелік зарядтар мен олардың жүйелері өрісінің күш сызықтарын зерттеу, сынақ зарядына әсер ететін күштің бағытын анықтау және өріс кернеулігінің қашықтыққа тәуелділігін өлшеу.',
    equipment: ['Нүктелік зарядтар моделі ($1$–$5$ нКл)', 'Сынақ заряды $q_0 = 0,1$ нКл', 'Өріс кернеулігін өлшегіш ($0$–$10$ кН/Кл)', 'Сантиметрлік тор'],
    theory: [
      'Электр өрісінің кернеулігі — өрістің берілген нүктесіне орналастырылған сынақ зарядына әсер ететін күштің сол зарядқа қатынасы: $$E = F/{q_0}$$ Өлшем бірлігі — Н/Кл.',
      'Нүктелік заряд өрісінің кернеулігі: $$E = k {|q|}/{r^2}$$ Қашықтық $2$ есе артса, кернеулік $4$ есе кемиді.',
      'Күш сызықтары — әр нүктесіндегі жанама кернеулік векторының бағытымен сәйкес келетін сызықтар. Олар оң зарядтан басталып, теріс зарядта аяқталады; сызықтар жиі орналасқан жерде өріс күштірек.',
      'Оң сынақ зарядына әсер ететін күш $F = q_0 E$ кернеулік бағытымен, теріс зарядқа қарама-қарсы бағытталады.',
    ],
    steps: [
      'Зарядтар жүйесін таңдап, күш сызықтарының суретін қарастырыңыз. Сызықтар қай жерде жиі?',
      'Сынақ зарядын тінтуірмен немесе $x$, $y$ жүгірткілерімен жылжытыңыз. Көк нұсқар $E$, қызыл нұсқар $F$ бағытын көрсетеді.',
      'Бір нүктелік заряд жүйесінде зарядтан әртүрлі $r$ қашықтықта өлшегіштің көрсетуін $E$ оқып, енгізіңіз және кестеге жазыңыз.',
      'Кестедегі $E r^2$ мәндерін салыстырыңыз. Сынақ зарядының таңбасын өзгертіп, күштің бағытын бақылаңыз.',
    ],
    questions: [
      'Оң және теріс нүктелік зарядтардың күш сызықтары қалай ерекшеленеді?',
      'Қашықтық екі есе артқанда өріс кернеулігі қалай өзгерді? Бұл $E = k {|q|}/{r^2}$ формуласына сәйкес пе?',
      'Әр аттас екі зарядтың ортасында және аттас екі зарядтың ортасында өріс кернеулігі неге тең?',
      'Күш сызықтары неге қиылыспайды?',
    ],
  },
  en: {
    aim: 'To study the field lines of point charges and of pairs of charges, to find the direction of the force on a test charge and to measure how the field strength depends on distance.',
    equipment: ['A model of point charges ($1$–$5$ nC)', 'A test charge $q_0 = 0.1$ nC', 'A field strength meter ($0$–$10$ kN/C)', 'A centimetre grid'],
    theory: [
      'The electric field strength at a point is the force on a small test charge placed there divided by that charge: $$E = F/{q_0}$$ It is measured in N/C.',
      'The field strength of a point charge is $$E = k {|q|}/{r^2}$$ If the distance doubles, the field becomes $4$ times weaker.',
      'Field lines are drawn so that at every point the field vector is along the line. They start on positive charges and end on negative ones; where the lines are close together the field is strong.',
      'The force on a positive test charge $F = q_0 E$ points along the field; on a negative charge it points the opposite way.',
    ],
    steps: [
      'Choose a set of charges and look at the field lines. Where are the lines closest together?',
      'Move the test charge with the mouse or with the $x$ and $y$ sliders. The blue arrow shows $E$, the red arrow shows $F$.',
      'With a single point charge, read the meter $E$ at several distances $r$ from the charge, enter it and record it.',
      'Compare the $E r^2$ values in the table. Change the sign of the test charge and watch the direction of the force.',
    ],
    questions: [
      'How do the field lines of a positive and of a negative point charge differ?',
      'How did the field strength change when the distance doubled? Does this agree with $E = k {|q|}/{r^2}$?',
      'What is the field strength halfway between two unlike charges, and halfway between two like charges?',
      'Why do field lines never cross?',
    ],
  },
};

const W = 900, H = 480, OX = 20, OY = 452, K = 10; // field origin (px) and px per cm
const RNG: B.Range = { min: 0, max: 10, minor: 0.2, major: 2, digits: 1 };
const MG: B.MeterGeo = { x: 664, y: 14, w: 222, h: 176 };
type Cfg = 'p' | 'n' | 'pn' | 'pp';
const toPx = (x: number, y: number): [number, number] => [OX + x * 100 * K, OY - y * 100 * K]; // metres → px

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Нүктелік зарядтардың күш сызықтары, жылжымалы сынақ заряды және өріс кернеулігін өлшегіш', cfg: 'Зарядтар', p: 'Бір оң заряд', n: 'Бір теріс заряд', pn: 'Оң және теріс заряд', pp: 'Екі оң заряд', Q: 'Заряд модулі |q|', sign: 'Сынақ заряды', plus: 'Оң, +0,1 нКл', minus: 'Теріс, −0,1 нКл', x: 'Сынақ заряды: x', y: 'Сынақ заряды: y', cm: 'см', nC: 'нКл', kNC: 'кН/Кл', E: 'Өлшегіш көрсетуі E', zoom: 'Ұлғайтқыш', zoomE: 'Ұлғайтқыш: өлшегіш', meter: 'Кернеулік', near: 'Сынақ зарядын зарядтан кемінде 3 см қашықтыққа қойыңыз.', over: 'Өлшегіш шкаласынан тыс: зарядтан алыстаңыз немесе |q| кемітіңіз.', need: 'Өлшегіш көрсетуін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. E = ${v} кН/Кл.`, col: { n: '№', c: 'Зарядтар', r: 'r, см', E: 'E, кН/Кл', F: 'F = |q₀|E, мкН', Er: 'E·r², кН·см²/Кл', ch: 'Тексеру' }, chart: 'Кернеуліктің қашықтыққа тәуелділігі', Ev: 'E — кернеулік', Fv: 'F — сынақ зарядына әсер ететін күш', drag: 'Сынақ зарядын сүйреңіз' },
      { scene: 'Field lines of point charges, a movable test charge and a field strength meter', cfg: 'Charges', p: 'One positive charge', n: 'One negative charge', pn: 'Positive and negative', pp: 'Two positive charges', Q: 'Size of each charge |q|', sign: 'Test charge', plus: 'Positive, +0.1 nC', minus: 'Negative, −0.1 nC', x: 'Test charge: x', y: 'Test charge: y', cm: 'cm', nC: 'nC', kNC: 'kN/C', E: 'Meter reading E', zoom: 'Magnifier', zoomE: 'Magnifier: field meter', meter: 'Field strength', near: 'Place the test charge at least 3 cm from a charge.', over: 'Off the scale: move away from the charge or make |q| smaller.', need: 'Enter the meter reading.', ok: 'Correct!', bad: (v: string) => `Wrong. E = ${v} kN/C.`, col: { n: 'No.', c: 'Charges', r: 'r, cm', E: 'E, kN/C', F: 'F = |q₀|E, μN', Er: 'E·r², kN·cm²/C', ch: 'Check' }, chart: 'Field strength against distance', Ev: 'E, the field strength', Fv: 'F, the force on the test charge', drag: 'Drag the test charge' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let cfg: Cfg = 'p', Q = 2, sgn = 1, tx = 0.31, ty = 0.33, shown = 0, drag = false;
    let qs: Charge[] = [], lines: { pts: [number, number][]; dir: 1 | -1 }[] = [];
    const build = () => {
      const q = Q * 1e-9;
      qs = cfg === 'p' ? [{ x: 0.31, y: 0.21, q }] : cfg === 'n' ? [{ x: 0.31, y: 0.21, q: -q }]
        : cfg === 'pn' ? [{ x: 0.21, y: 0.21, q }, { x: 0.41, y: 0.21, q: -q }] : [{ x: 0.21, y: 0.21, q }, { x: 0.41, y: 0.21, q }];
      const src = qs.some((s) => s.q > 0) ? qs.filter((s) => s.q > 0) : qs;
      lines = [];
      for (const s of src) {
        const n = 4 + 2 * Q, dir: 1 | -1 = s.q > 0 ? 1 : -1;
        for (let i = 0; i < n; i++) {
          const a = (2 * Math.PI * (i + 0.5)) / n;
          lines.push({ pts: trace(qs, s.x + 0.013 * Math.cos(a), s.y + 0.013 * Math.sin(a), dir, 0.004, [0, 0, 0.61, 0.43], 0.011), dir });
        }
      }
    };
    const E = () => field(qs, tx, ty);
    const nearest = () => qs.reduce((b, s) => (Math.hypot(tx - s.x, ty - s.y) < Math.hypot(tx - b.x, ty - b.y) ? s : b), qs[0]);
    const rNear = () => { const s = nearest(); return Math.hypot(tx - s.x, ty - s.y) * 100; }; // cm
    const kE = () => mag(E()) / 1000; // kN/C
    const sCfg = c.select<Cfg>({ label: S.cfg, options: (['p', 'n', 'pn', 'pp'] as Cfg[]).map((v) => ({ value: v, text: S[v] })), value: cfg, onChange: (v) => { cfg = v; build(); eE.clear(); } });
    const sQ = c.slider({ label: S.Q, unit: S.nC, min: 1, max: 5, step: 1, value: Q, onInput: (v) => { Q = v; build(); eE.clear(); theory(); } });
    const sS = c.select<string>({ label: S.sign, options: [{ value: '1', text: S.plus }, { value: '-1', text: S.minus }], value: '1', onChange: (v) => { sgn = Number(v); } });
    const sx = c.slider({ label: S.x, unit: S.cm, min: 1, max: 60, step: 0.5, value: tx * 100, digits: 1, onInput: (v) => { tx = v / 100; eE.clear(); } });
    const sy = c.slider({ label: S.y, unit: S.cm, min: 1, max: 42, step: 0.5, value: ty * 100, digits: 1, onInput: (v) => { ty = v / 100; eE.clear(); } });
    const eE = c.entry({ label: S.E, unit: S.kNC });
    type Row = { cfg: Cfg; r: number; E: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = eE.read();
      if (rNear() < 3) { c.msg.say(S.near); return; }
      if (kE() > RNG.max) { c.msg.say(S.over); return; }
      if (v === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(v, kE(), RNG.minor);
      table.add({ cfg, r: rNear(), E: v, ok });
      if (cfg === 'p' || cfg === 'n') { dots.points.push([rNear(), v]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(kE(), RNG.minor), 1)));
      c.result({ config: cfg, r_cm: rNear(), E_kNC: v, F_uN: Q_TEST * v * 1e3 * 1e6 });
    }, 'pri');
    c.panel(c.group('', sCfg.el, sQ.el, sS.el), c.group('', sx.el, sy.el, eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => S[r.cfg] },
      { head: S.col.r, cell: (r) => c.n(r.r, 1) },
      { head: S.col.E, cell: (r) => c.n(r.E, 1) },
      { head: S.col.F, cell: (r) => c.n(Q_TEST * r.E * 1e3 * 1e6, 2) },
      { head: S.col.Er, cell: (r) => c.n(r.E * r.r * r.r, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('r, см', 'r, cm'), yLabel: c.t('E, кН/Кл', 'E, kN/C'), x: [0, 30], y: [0, 10] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    const curve = chart.add({ name: '', color: '#2f6fdf', points: [], dash: [5, 4] });
    const theory = () => {
      const r0 = Math.max(3, Math.sqrt((8.99e9 * Q * 1e-9) / 1e4) * 100);
      curve.points = Array.from({ length: 60 }, (_, i) => { const r = r0 + (i * (30 - r0)) / 59; return [r, pointField(Q * 1e-9, r / 100) / 1000] as [number, number]; });
      chart.draw();
    };
    build(); theory();

    // drag the test charge
    const setPos = (e: PointerEvent) => { const [x, y] = st.point(e); sx.set((x - OX) / K, true); sy.set((OY - y) / K, true); tx = sx.value / 100; ty = sy.value / 100; eE.clear(); };
    st.canvas.style.cursor = 'grab';
    st.canvas.addEventListener('pointerdown', (e) => { const [x, y] = st.point(e); if (x < 630 && y < 466) { drag = true; setPos(e); } });
    const move = (e: PointerEvent) => { if (drag) setPos(e); };
    const up = () => { drag = false; };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    c.onDestroy(() => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); });

    const vecLen = (v: number) => 18 + 22 * Math.log10(1 + v / 100);
    c.view3d(() => ({ cfg, qs, tx, ty, E: E(), kE: kE() }));
    c.loop((dt) => {
      shown += (kE() - shown) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 14, 14, 616, 452, '#fff', D.rule, 8);
      ctx.save(); ctx.beginPath(); ctx.rect(15, 15, 614, 450); ctx.clip();
      for (let x = OX; x <= 630; x += 2 * K) kit.line(ctx, x, 14, x, 466, '#f0f1f4', 1);
      for (let y = OY; y >= 14; y -= 2 * K) kit.line(ctx, 14, y, 630, y, '#f0f1f4', 1);
      for (const l of lines) {
        const p = l.pts.map(([x, y]) => toPx(x, y));
        B.wire(ctx, p, '#8a93a6', 1.3);
        const m = Math.floor(p.length * 0.35);
        if (p.length > 8) { const [a, b] = l.dir > 0 ? [p[m], p[m + 3]] : [p[m + 3], p[m]]; kit.arrow(ctx, a[0], a[1], b[0], b[1], '#8a93a6', 1.3, 8); }
      }
      for (const s of qs) {
        const [x, y] = toPx(s.x, s.y);
        kit.circle(ctx, x, y, 13, s.q > 0 ? '#fde3df' : '#e2e6ff', s.q > 0 ? D.red : D.ac, 2);
        kit.txt(ctx, s.q > 0 ? '+' : '−', x, y + 1, { size: 18, weight: 700, color: s.q > 0 ? D.red : D.ac });
      }
      // test charge with E and F
      const [px, py] = toPx(tx, ty), e = E(), em = mag(e);
      const s = nearest(), [nx, ny] = toPx(s.x, s.y);
      kit.line(ctx, nx, ny, px, py, D.green, 1, [4, 3]);
      kit.txt(ctx, `r = ${c.n(rNear(), 1)} ${S.cm}`, (nx + px) / 2, (ny + py) / 2 - 10, { size: 11, color: D.green, bg: 'rgba(255,255,255,0.85)' });
      if (em > 0) {
        const ux = e[0] / em, uy = -e[1] / em, L = vecLen(em);
        // E from the charge; F drawn beside it (shifted sideways) so that both stay visible
        kit.arrow(ctx, px, py, px + ux * L, py + uy * L, D.ac, 2.4, 10);
        const ox = -uy * 8, oy = ux * 8;
        kit.arrow(ctx, px + ox, py + oy, px + ox + sgn * ux * L * 0.75, py + oy + sgn * uy * L * 0.75, D.red, 2.4, 10);
        kit.txt(ctx, 'E', px + ux * (L + 10) - ox, py + uy * (L + 10) - oy, { size: 12, weight: 700, color: D.ac });
        kit.txt(ctx, 'F', px + ox * 2 + sgn * ux * (L * 0.75 + 10), py + oy * 2 + sgn * uy * (L * 0.75 + 10), { size: 12, weight: 700, color: D.red });
      }
      kit.circle(ctx, px, py, 7, sgn > 0 ? '#fff4d6' : '#e8ecff', D.ink, 1.5);
      kit.txt(ctx, sgn > 0 ? '+' : '−', px, py + 1, { size: 11, weight: 700 });
      ctx.restore();
      kit.txt(ctx, S.drag, 620, 452, { size: 11, color: D.mute, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      // meter and legend
      J.dialZ(ctx, MG, shown, RNG, { letter: 'E', unit: S.kNC, lang: c.lang, title: S.meter }, [664, 216, 222, 92], S.zoomE);
      kit.arrow(ctx, 668, 330, 712, 330, D.ac, 2.4, 10); kit.txt(ctx, S.Ev, 720, 330, { size: 12, align: 'left' });
      kit.arrow(ctx, 668, 358, 712, 358, D.red, 2.4, 10); kit.txtWrap(ctx, S.Fv, 720, 358, 166, { size: 12, align: 'left' });
      kit.txt(ctx, `q₀ = ${sgn > 0 ? '+' : '−'}${c.n(0.1, 1)} ${S.nC}`, 668, 410, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `|q| = ${Q} ${S.nC}`, 668, 432, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Зарядтар жүйесін таңдап, сынақ зарядын өрісте жылжытыңыз.', 'Choose the charges and move the test charge around the field.'));
  },
});
