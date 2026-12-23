/** 10.3A-2 Field strength and superposition: measure the field of q₁ alone, q₂ alone and both with a probe meter and a protractor, and check that the fields add as vectors. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as B from '../_lib/B-circuit';
import * as Q from '../_lib/QA-I';
import { fieldAt, direction, angleDiff, addPolar, RANGES, type Q as Charge } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Нүктелік зарядтар өрісінің кернеулігін зондпен өлшеп, оның қашықтыққа тәуелділігін тексеру және өрістердің суперпозиция принципін тәжірибе жүзінде дәлелдеу.',
    equipment: ['Оқшаулағыш тұғырлардағы екі нүктелік заряд ($±2…±8$ нКл)', 'Өріс кернеулігінің зонды: модулін көрсететін стрелкалы аспап және бағытын көрсететін бағыттауыш', 'Зонд айналасындағы транспортир (бұрыш $x$ осінен сағат тіліне қарсы саналады)', 'Сантиметрлік тор'],
    theory: [
      'Электр өрісінің кернеулігі — өрістің берілген нүктесіндегі сынақ зарядқа әсер ететін күштің сол зарядқа қатынасы: $$E = F/q$$ Нүктелік заряд өрісінің кернеулігі: $$E = k {|q|}/{r^2}$$ Ол оң зарядтан сыртқа, теріс зарядқа қарай бағытталған.',
      'Суперпозиция принципі: бірнеше заряд тудырған өрістің кернеулігі әр зарядтың жеке өрістерінің векторлық қосындысына тең: $$E = E_1 + E_2$$ (векторлар түрінде).',
      'Векторларды проекциялар арқылы қосады: $E_x = E_1 "cos" θ_1 + E_2 "cos" θ_2$, $E_y = E_1 "sin" θ_1 + E_2 "sin" θ_2$, $$E = √{E_x^2 + E_y^2}$$ мұндағы $θ$ — вектордың $x$ осімен жасайтын бұрышы.',
    ],
    steps: [
      'Зарядтарды $q_1$, $q_2$ таңдаңыз. Оларды және $P$ зондын тінтуірмен торға орналастырыңыз (зонд зарядтан кемінде $3$ см қашық болуы керек).',
      '«Әсер ететін зарядтар» тізімінен «тек $q_1$» таңдаңыз. Аспаптан $E$ модулін (ұлғайтқышты пайдаланыңыз), транспортирден бағыт бұрышын $θ$ оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз.',
      'Зондты қозғалтпай, «тек $q_2$», содан кейін «$q_1$ және $q_2$» күйлерінде өлшеуді қайталаңыз. Кесте алғашқы екі өлшеудің векторлық қосындысын есептеп, үшінші өлшеумен салыстырады.',
      'Тағы екі-үш нүктеде қайталаңыз (зарядтарды қосатын түзудің бойында, ортаңғы перпендикулярда). Жалғыз заряд өлшеулері бойынша $E$-нің $1/r^2$-ге тәуелділік графигін қараңыз.',
    ],
    questions: [
      'Кестеңіздегі өлшенген $E$ мен есептелген векторлық қосынды $E_1 + E_2$ қаншалықты жақын? Айырмашылық неден болуы мүмкін?',
      'Аттас екі тең зарядтың дәл ортасында аспап нені көрсетті? Әр аттас зарядтар үшін ше?',
      '$E(1/r^2)$ графигінің еңісі $k|q|$-ға тең. Өз графигіңізден зарядты есептеп, таңдалған мәнмен салыстырыңыз.',
      'Қай нүктелерде $E = E_1 + E_2$, ал қайсысында $E = |E_1 − E_2|$ болды? Неге?',
    ],
  },
  en: {
    aim: 'To measure the field strength of point charges with a probe, to test how it depends on distance and to show by experiment that fields add by the superposition principle.',
    equipment: ['Two point charges on insulating stands ($±2…±8$ nC)', 'A field probe: a dial meter for the size of the field and a pointer for its direction', 'A protractor around the probe (angles counted anticlockwise from the $x$ axis)', 'A centimetre grid'],
    theory: [
      'The electric field strength at a point is the force on a small test charge there divided by that charge: $$E = F/q$$ The field strength of a point charge is $$E = k {|q|}/{r^2}$$ It points away from a positive charge and towards a negative one.',
      'The superposition principle: the field of several charges is the vector sum of the fields of each charge alone: $$E = E_1 + E_2$$ (added as vectors).',
      'Vectors are added through their components: $E_x = E_1 "cos" θ_1 + E_2 "cos" θ_2$, $E_y = E_1 "sin" θ_1 + E_2 "sin" θ_2$, $$E = √{E_x^2 + E_y^2}$$ where $θ$ is the angle of a vector with the $x$ axis.',
    ],
    steps: [
      'Choose the charges $q_1$ and $q_2$. Drag them and the probe $P$ to places on the grid (the probe must be at least $3$ cm from a charge).',
      'In the list "Charges acting" choose "$q_1$ only". Read the size $E$ on the meter (use the magnifier) and the direction $θ$ on the protractor, type them in and press "Record in the table".',
      'Without moving the probe, repeat with "$q_2$ only" and then "$q_1$ and $q_2$". The table adds your first two readings as vectors and compares the sum with the third.',
      'Repeat at two or three more points (on the line through the charges, on the perpendicular bisector). Look at the graph of $E$ against $1/r^2$ from the one-charge readings.',
    ],
    questions: [
      'How close is your measured $E$ to the worked-out vector sum $E_1 + E_2$? What could cause the difference?',
      'What did the meter show exactly halfway between two equal like charges? And between unlike charges?',
      'The slope of the $E(1/r^2)$ graph is $k|q|$. Work out the charge from your graph and compare it with the value chosen.',
      'At which points was $E = E_1 + E_2$, and where was $E = |E_1 − E_2|$? Why?',
    ],
  },
};

const W = 900, H = 480, GX = 40, GY = 30, PX = 25, NX = 20, NY = 14, RR = 46;
const MG: B.MeterGeo = { x: 590, y: 30, w: 280, h: 170 };
type Mode = '1' | '2' | 'b';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тордағы екі нүктелік заряд, транспортирі бар зонд және өріс кернеулігін өлшейтін аспап', q1: 'Заряд q₁', q2: 'Заряд q₂', act: 'Әсер ететін зарядтар', modes: ['тек q₁', 'тек q₂', 'q₁ және q₂'], rng: 'Аспаптың өлшеу шегі', eE: 'Кернеулік E', eT: 'Бағыт бұрышы θ', need: 'E мен θ мәндерін енгізіңіз.', over: 'Тілше шкаладан шығып кетті: өлшеу шегін үлкейтіңіз.', ok: 'Дұрыс оқылды!', bad: (e: string, t: string) => `Қайта оқыңыз: E = ${e} кН/Кл, θ = ${t}°.`, sum: (m: string, s: string, d: string) => `Өлшенген E = ${m} кН/Кл, E₁ + E₂ векторлық қосындысы = ${s} кН/Кл, айырмасы ${d} %.`, near: 'Зонд зарядқа тым жақын (кемінде 3 см).', drag: 'Зарядтар мен P зондын тінтуірмен сырғытыңыз', u: 'кН/Кл', nC: 'нКл', meter: 'Өріс кернеулігінің зонды', zm: 'Ұлғайтқыш', zp: 'Транспортир', col: { n: '№', m: 'Зарядтар', P: 'P (x; y), см', r: 'r, см', E: 'E, кН/Кл', t: 'θ, °', sE: 'E₁+E₂, кН/Кл', st: 'θ (қосынды), °', ch: 'Тексеру' }, chart: 'Жалғыз заряд өрісінің кернеулігінің 1/r²-ге тәуелділігі', on: 'әсер етеді', off: 'алынған' },
      { scene: 'Two point charges on a grid, a probe with a protractor and a field strength meter', q1: 'Charge q₁', q2: 'Charge q₂', act: 'Charges acting', modes: ['q₁ only', 'q₂ only', 'q₁ and q₂'], rng: 'Meter range', eE: 'Field strength E', eT: 'Direction θ', need: 'Type in E and θ.', over: 'The needle is off the scale: choose a larger range.', ok: 'Read correctly!', bad: (e: string, t: string) => `Read again: E = ${e} kN/C, θ = ${t}°.`, sum: (m: string, s: string, d: string) => `Measured E = ${m} kN/C, vector sum E₁ + E₂ = ${s} kN/C, difference ${d} %.`, near: 'The probe is too close to a charge (at least 3 cm).', drag: 'Drag the charges and the probe P', u: 'kN/C', nC: 'nC', meter: 'Field probe', zm: 'Magnifier', zp: 'Protractor', col: { n: 'No.', m: 'Charges', P: 'P (x; y), cm', r: 'r, cm', E: 'E, kN/C', t: 'θ, °', sE: 'E₁+E₂, kN/C', st: 'θ of sum, °', ch: 'Check' }, chart: 'Field of one charge against 1/r²', on: 'acting', off: 'removed' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const pts = [{ x: 6, y: 7 }, { x: 14, y: 7 }, { x: 10, y: 11 }]; // q1, q2, probe (cm, y up)
    let q1 = 4, q2 = 4, mode: Mode = '1', ri = 0;
    const sx = (x: number) => GX + x * PX, sy = (y: number) => GY + (NY - y) * PX;
    const active = (): Charge[] => {
      const all = [{ x: pts[0].x / 100, y: pts[0].y / 100, q: q1 * 1e-9 }, { x: pts[1].x / 100, y: pts[1].y / 100, q: q2 * 1e-9 }];
      return mode === '1' ? [all[0]] : mode === '2' ? [all[1]] : all;
    };
    const Ev = () => fieldAt(active(), pts[2].x / 100, pts[2].y / 100);
    const Emag = () => Math.hypot(...Ev()) / 1000, Edir = () => direction(Ev());
    const rng = () => RANGES[ri];
    const qOpts = [-8, -6, -4, -2, 2, 4, 6, 8].map((v) => ({ value: String(v), text: `${v > 0 ? '+' : '−'}${Math.abs(v)} ${S.nC}` }));
    const clear = () => { eE.clear(); eT.clear(); };
    const q1S = c.select<string>({ label: S.q1, options: qOpts, value: '4', onChange: (v) => { q1 = Number(v); clear(); } });
    const q2S = c.select<string>({ label: S.q2, options: qOpts, value: '4', onChange: (v) => { q2 = Number(v); clear(); } });
    const mS = c.select<Mode>({ label: S.act, options: [{ value: '1', text: S.modes[0] }, { value: '2', text: S.modes[1] }, { value: 'b', text: S.modes[2] }], value: '1', onChange: (v) => { mode = v; clear(); } });
    const rS = c.select<string>({ label: S.rng, options: RANGES.map((r, i) => ({ value: String(i), text: `0…${r.max} ${S.u}` })), value: '0', onChange: (v) => { ri = Number(v); } });
    const eE = c.entry({ label: S.eE, unit: S.u }), eT = c.entry({ label: S.eT, unit: '°' });
    type Row = { m: Mode; q1: number; q2: number; x: number; y: number; r: number; E: number; t: number; ok: boolean; sum?: [number, number] };
    const res = c.note('');
    const recB = c.button(c.w.record, () => {
      const e = eE.read(), t = eT.read();
      if (e === null || t === null) { c.msg.say(S.need); return; }
      const Et = Emag(), Tt = Edir();
      if (Et > rng().max * 1.02) { c.msg.say(S.over); return; }
      const ok = B.readOk(e, Et, rng().minor) && angleDiff(t, Tt) <= 2.5 + 1e-9;
      const P = pts[2], qq = mode === '2' ? pts[1] : pts[0];
      const row: Row = { m: mode, q1, q2, x: P.x, y: P.y, r: mode === 'b' ? 0 : Math.hypot(P.x - qq.x, P.y - qq.y), E: e, t: ((t % 360) + 360) % 360, ok };
      if (mode === 'b') {
        const same = (r: Row, m: Mode) => r.m === m && r.x === P.x && r.y === P.y && r.q1 === q1 && r.q2 === q2;
        const a = [...table.rows].reverse().find((r) => same(r, '1')), b = [...table.rows].reverse().find((r) => same(r, '2'));
        if (a && b) {
          row.sum = addPolar(a.E, a.t, b.E, b.t);
          res.set(S.sum(c.n(e, 1), c.n(row.sum[0], 1), c.n((Math.abs(e - row.sum[0]) / Math.max(row.sum[0], 1e-9)) * 100, 1)));
        }
      } else {
        (mode === '1' ? s1 : s2).points.push([1e4 / (row.r * row.r), e]); chart.draw();
      }
      table.add(row);
      c.msg.say(ok ? S.ok : S.bad(c.n(Et, 1), c.n(Tt, 0)));
      c.result({ mode, q1_nC: q1, q2_nC: q2, x_cm: P.x, y_cm: P.y, E_kNC: e, theta_deg: t });
    }, 'pri');
    c.panel(c.group('', q1S.el, q2S.el, mS.el), c.group('', rS.el, eE.el, eT.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => (r.m === '1' ? `q₁ = ${c.n(r.q1, 0)}` : r.m === '2' ? `q₂ = ${c.n(r.q2, 0)}` : `q₁ + q₂`) },
      { head: S.col.P, cell: (r) => `${r.x}; ${r.y}` },
      { head: S.col.r, cell: (r) => (r.m === 'b' ? '—' : c.n(r.r, 2)) },
      { head: S.col.E, cell: (r) => c.n(r.E, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.sE, cell: (r) => (r.sum ? c.n(r.sum[0], 1) : '—') },
      { head: S.col.st, cell: (r) => (r.sum ? c.n(r.sum[1], 0) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/r², м⁻²', '1/r², m⁻²'), yLabel: `E, ${S.u}`, x: [0, 1200], y: [0, 20], autoX: true, autoY: true, legend: true });
    const s1 = chart.add({ name: 'q₁', color: D.red, points: [], dots: true });
    const s2 = chart.add({ name: 'q₂', color: D.ac, points: [], dots: true });

    let grab = -1;
    I.drag(st, (x, y) => {
      grab = [2, 0, 1].find((i) => Math.hypot(x - sx(pts[i].x), y - sy(pts[i].y)) < 18) ?? -1;
      return grab >= 0;
    }, (x, y) => {
      const nx = kit.clamp(Math.round((x - GX) / PX), 2, NX - 2), ny = kit.clamp(NY - Math.round((y - GY) / PX), 2, NY - 2);
      const p = { x: nx, y: ny }, others = pts.filter((_, i) => i !== grab);
      const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
      if (grab === 2 ? others.some((o) => dist(o, p) < 3) : dist(others[0], p) < 2 || dist(pts[2], p) < 3) { c.msg.say(S.near); return; }
      if (pts[grab].x !== nx || pts[grab].y !== ny) { pts[grab].x = nx; pts[grab].y = ny; clear(); }
    });

    c.view3d(() => ({ q1, q2, mode, pts, E: Emag(), dir: Edir() }));
    c.loop(() => {
      st.begin();
      I.grid(ctx, GX, GY, NX * PX, NY * PX, PX, { major: 5, label: (i) => String(i) });
      kit.txt(ctx, c.t('x, см', 'x, cm'), GX + NX * PX, GY + NY * PX + 26, { size: 11, align: 'right', color: D.mute });
      kit.txt(ctx, c.t('y, см', 'y, cm'), GX + 4, GY - 12, { size: 11, align: 'left', color: D.mute });
      const act = active();
      for (let i = 1; i < NX; i += 2) for (let j = 1; j < NY; j += 2) {
        if (pts.some((p) => Math.hypot(p.x - i, p.y - j) < 1.2)) continue;
        const [ex, ey] = fieldAt(act, i / 100, j / 100);
        I.logArrow(ctx, sx(i), sy(j), ex, -ey, 3000, 18, 'rgba(98,101,111,0.4)', 1.1);
      }
      // charges: a removed one is drawn faded
      [0, 1].forEach((i) => {
        const on = mode === 'b' || mode === String(i + 1), q = i ? q2 : q1;
        ctx.globalAlpha = on ? 1 : 0.28;
        I.charge(ctx, sx(pts[i].x), sy(pts[i].y), q, 12, `q${i ? '₂' : '₁'} = ${q > 0 ? '+' : '−'}${Math.abs(q)}`);
        ctx.globalAlpha = 1;
      });
      // probe with its protractor and direction pointer
      const P = { x: sx(pts[2].x), y: sy(pts[2].y) }, dir = Edir();
      Q.ring(ctx, P.x, P.y, RR);
      const [ex, ey] = Q.onRing(P.x, P.y, RR + 1, dir), [tx, ty] = Q.onRing(P.x, P.y, RR + 15, dir);
      kit.line(ctx, P.x, P.y, ex, ey, D.green, 1.6);
      kit.arrow(ctx, ex, ey, tx, ty, D.green, 2.2, 9);
      kit.circle(ctx, P.x, P.y, 6, '#fff', D.ink, 2);
      kit.txt(ctx, 'P', P.x - 13, P.y + 13, { size: 13, weight: 700, bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, S.drag, GX + (NX * PX) / 2, 446, { size: 12, color: D.mute });
      // meter and magnifiers
      const R = rng(), E = Emag();
      Q.caption(ctx, S.meter, MG.x + MG.w / 2, MG.y - 14);
      B.meter(ctx, MG, E, R, { letter: 'E', unit: S.u, lang: c.lang });
      const ns = B.needleSpot(MG, E, R);
      kit.inset(ctx, [ns[0], ns[1] - 14, 68, 44], [MG.x, 214, 134, 86], () => B.meter(ctx, MG, E, R, { letter: 'E', lang: c.lang }), S.zm);
      kit.inset(ctx, Q.ringSpot(P.x, P.y, RR, dir, 42, 27), [MG.x + 146, 214, 134, 86], () => {
        Q.ring(ctx, P.x, P.y, RR); kit.line(ctx, P.x, P.y, ex, ey, D.green, 0.7); kit.arrow(ctx, ex, ey, tx, ty, D.green, 1, 4);
      }, S.zp);
      // which charges act
      const yy = 330;
      [0, 1].forEach((i) => {
        const on = mode === 'b' || mode === String(i + 1);
        kit.circle(ctx, MG.x + 14, yy + i * 28, 6, on ? D.green : D.rule, null);
        kit.txt(ctx, `q${i ? '₂' : '₁'} (${c.n(pts[i].x, 0)}; ${c.n(pts[i].y, 0)}) ${c.t('см', 'cm')} — ${on ? S.on : S.off}`, MG.x + 28, yy + i * 28, { size: 12, align: 'left', color: on ? D.ink : D.mute });
      });
      kit.txt(ctx, `P (${c.n(pts[2].x, 0)}; ${c.n(pts[2].y, 0)}) ${c.t('см', 'cm')}`, MG.x + 28, yy + 56, { size: 12, align: 'left', weight: 600 });
      if (E > R.max * 1.02) kit.txt(ctx, S.over, MG.x + MG.w / 2, 420, { size: 12, color: D.red });
    });
    c.msg.say(c.t('Алдымен «тек q₁» күйінде өрісті өлшеңіз.', 'First measure the field with "q₁ only".'));
  },
});
