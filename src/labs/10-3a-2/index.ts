/** 10.3A-2 Field strength and superposition: two point charges and a probe; add E₁ and E₂ as vectors and check with the sensor. */
import * as kit from '../../kit';
import * as I from '../_lib/I-field';
import * as Dm from '../_lib/D-mech';
import { fieldOf, fieldAt, angleBetween, type Q } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Нүктелік зарядтардың электр өрісінің кернеулігін зерттеп, өрістердің суперпозиция принципін тексеру.',
    equipment: ['Жазықтықта қозғалатын екі нүктелік заряд', 'Өріс кернеулігінің датчигі (зонд)', 'Сантиметрлік тор'],
    theory: [
      'Электр өрісінің кернеулігі — өрістің берілген нүктесіндегі сынақ зарядқа әсер ететін күштің сол зарядқа қатынасы: $$E = {F}/q$$ Нүктелік заряд өрісінің кернеулігі: $$E = k {|q|}/{r^2}$$ Ол оң зарядтан шығатын, теріс зарядқа кіретін бағытта.',
      'Суперпозиция принципі: бірнеше заряд тудырған өрістің кернеулігі әр зарядтың жеке өрістерінің векторлық қосындысына тең: $$E = E_1 + E_2$$ (векторлар түрінде қосылады).',
      'Екі вектордың арасындағы бұрыш $α$ болса, қосындының модулі косинустар теоремасы бойынша: $$E = √{E_1^2 + E_2^2 + 2 E_1 E_2 "cos" α}$$',
    ],
    steps: [
      'Зарядтарды $q_1$, $q_2$ таңдап, оларды және зондты $P$ тышқанмен торға орналастырыңыз.',
      'Тақтадан әр зарядтың жеке өрісінің кернеулігін $E_1$, $E_2$ және олардың арасындағы бұрышты $α$ оқыңыз.',
      'Қорытқы кернеулікті $E$ формуламен есептеп, енгізіңіз. «Кестеге жазу» батырмасы оны датчик өлшеген мәнмен салыстырады.',
      'Әртүрлі орындарда қайталаңыз: зарядтарды қосатын түзудің бойында, ортаңғы перпендикулярда.',
    ],
    questions: [
      'Аттас екі тең зарядтың дәл ортасындағы өріс кернеулігі неге тең? Неге?',
      'Әр аттас тең зарядтардың ортасында кернеулік қалай бағытталған?',
      'Зарядтан қашықтық $2$ есе артқанда оның өрісінің кернеулігі қалай өзгереді?',
      'Қай жағдайда $E = E_1 + E_2$, ал қай жағдайда $E = |E_1 − E_2|$ болады?',
    ],
  },
  en: {
    aim: 'To study the electric field strength of point charges and to test the superposition principle.',
    equipment: ['Two point charges that can be moved in a plane', 'A field strength sensor (probe)', 'A centimetre grid'],
    theory: [
      'The electric field strength at a point is the force on a small test charge there divided by that charge: $$E = {F}/q$$ The field strength of a point charge is $$E = k {|q|}/{r^2}$$ It points away from a positive charge and towards a negative one.',
      'The superposition principle: the field of several charges is the vector sum of the fields of each charge alone: $$E = E_1 + E_2$$ (added as vectors).',
      'If the angle between the two vectors is $α$, the size of the sum follows from the cosine rule: $$E = √{E_1^2 + E_2^2 + 2 E_1 E_2 "cos" α}$$',
    ],
    steps: [
      'Choose the charges $q_1$, $q_2$, then drag them and the probe $P$ to places on the grid.',
      'Read on the panel the field of each charge alone, $E_1$ and $E_2$, and the angle $α$ between them.',
      'Work out the resultant $E$ with the formula and type it in. "Record in the table" compares it with the sensor reading.',
      'Repeat at different places: on the line through the charges and on its perpendicular bisector.',
    ],
    questions: [
      'What is the field strength exactly halfway between two equal like charges? Why?',
      'Which way does the field point halfway between two equal unlike charges?',
      'How does the field of a charge change when the distance from it doubles?',
      'When is $E = E_1 + E_2$, and when is $E = |E_1 − E_2|$?',
    ],
  },
};

const W = 900, H = 470, GX = 40, GY = 40, PX = 25, NX = 20, NY = 14;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тордағы екі нүктелік заряд, зонд және өріс кернеулігінің векторлары', q1: 'Заряд q₁', q2: 'Заряд q₂', eE: 'Қорытқы кернеулік E', need: 'Кернеулікті енгізіңіз.', ok: (e: string) => `Дұрыс! Датчик: E = ${e} кН/Кл.`, bad: (e: string) => `Тексеріңіз. Датчик: E = ${e} кН/Кл.`, nC: 'нКл', u: 'кН/Кл', panel: 'Зондтағы өрістер', alone: 'жеке', drag: 'Зарядтарды және P зондын сырғытыңыз', sum: 'Векторларды қосу', col: { n: '№', q: 'q₁; q₂, нКл', E1: 'E₁, кН/Кл', E2: 'E₂, кН/Кл', a: 'α, °', E: 'E (есеп), кН/Кл', Em: 'E (датчик), кН/Кл', ch: 'Тексеру' } },
      { scene: 'Two point charges on a grid, a probe and field strength vectors', q1: 'Charge q₁', q2: 'Charge q₂', eE: 'Resultant field E', need: 'Type in the field strength.', ok: (e: string) => `Correct! Sensor: E = ${e} kN/C.`, bad: (e: string) => `Check. Sensor: E = ${e} kN/C.`, nC: 'nC', u: 'kN/C', panel: 'Fields at the probe', alone: 'alone', drag: 'Drag the charges and the probe P', sum: 'Adding the vectors', col: { n: 'No.', q: 'q₁; q₂, nC', E1: 'E₁, kN/C', E2: 'E₂, kN/C', a: 'α, °', E: 'E (worked out), kN/C', Em: 'E (sensor), kN/C', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const pts = [{ x: 6, y: 7 }, { x: 14, y: 7 }, { x: 10, y: 3 }]; // q1, q2, probe (cm)
    let q1 = 4, q2 = 4, shown = false;
    const qs = (): Q[] => [{ x: pts[0].x / 100, y: pts[0].y / 100, q: q1 * 1e-9 }, { x: pts[1].x / 100, y: pts[1].y / 100, q: q2 * 1e-9 }];
    const at = () => [pts[2].x / 100, pts[2].y / 100] as const;
    const E1 = () => fieldOf(qs()[0], ...at()), E2 = () => fieldOf(qs()[1], ...at()), Et = () => fieldAt(qs(), ...at());
    const kN = (v: [number, number]) => Math.hypot(...v) / 1000;
    const qOpts = [-8, -6, -4, -2, 2, 4, 6, 8].map((v) => ({ value: String(v), text: `${v > 0 ? '+' : '−'}${Math.abs(v)} ${S.nC}` }));
    const q1S = c.select<string>({ label: S.q1, options: qOpts, value: '4', onChange: (v) => { q1 = Number(v); changed(); } });
    const q2S = c.select<string>({ label: S.q2, options: qOpts, value: '4', onChange: (v) => { q2 = Number(v); changed(); } });
    const eE = c.entry({ label: S.eE, unit: S.u });
    const changed = () => { shown = false; eE.clear(); };
    type Row = { q1: number; q2: number; E1: number; E2: number; a: number; E: number; Em: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const e = eE.read();
      if (e === null) { c.msg.say(S.need); return; }
      const Em = kN(Et()), ok = Math.abs(e - Em) <= 0.02 * Em + 0.05;
      table.add({ q1, q2, E1: kN(E1()), E2: kN(E2()), a: angleBetween(E1(), E2()), E: e, Em, ok });
      shown = true;
      c.msg.say(ok ? S.ok(c.n(Em, 1)) : S.bad(c.n(Em, 1)));
      c.result({ q1_nC: q1, q2_nC: q2, E1_kNC: kN(E1()), E2_kNC: kN(E2()), alpha_deg: angleBetween(E1(), E2()), E_kNC: e, E_sensor: Em });
    }, 'pri');
    c.panel(c.group('', q1S.el, q2S.el), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.q, cell: (r) => `${c.n(r.q1, 0)}; ${c.n(r.q2, 0)}` },
      { head: S.col.E1, cell: (r) => c.n(r.E1, 1) },
      { head: S.col.E2, cell: (r) => c.n(r.E2, 1) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.E, cell: (r) => c.n(r.E, 1) },
      { head: S.col.Em, cell: (r) => c.n(r.Em, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    let grab = -1;
    I.drag(st, (x, y) => {
      grab = [2, 0, 1].find((i) => Math.hypot(x - (GX + pts[i].x * PX), y - (GY + pts[i].y * PX)) < 18) ?? -1;
      return grab >= 0;
    }, (x, y) => {
      const nx = kit.clamp(Math.round((x - GX) / PX), 1, NX - 1), ny = kit.clamp(Math.round((y - GY) / PX), 1, NY - 1);
      if (pts.some((p, i) => i !== grab && p.x === nx && p.y === ny)) return;
      pts[grab].x = nx; pts[grab].y = ny; changed();
    });

    c.loop(() => {
      st.begin();
      I.grid(ctx, GX, GY, NX * PX, NY * PX, PX, { major: 5, label: (i) => String(i) });
      kit.txt(ctx, c.t('x, см', 'x, cm'), GX + NX * PX, GY + NY * PX + 26, { size: 11, align: 'right', color: D.mute });
      // faint field picture
      for (let i = 1; i < NX; i += 2) for (let j = 1; j < NY; j += 2) {
        const [ex, ey] = fieldAt(qs(), i / 100, j / 100);
        if (pts.some((p) => Math.hypot(p.x - i, p.y - j) < 0.8)) continue;
        I.logArrow(ctx, GX + i * PX, GY + j * PX, ex, ey, 3000, 18, 'rgba(98,101,111,0.45)', 1.2);
      }
      const P = { x: GX + pts[2].x * PX, y: GY + pts[2].y * PX };
      const e1 = E1(), e2 = E2(), m = Math.max(Math.hypot(...e1), Math.hypot(...e2), 1), k = 70 / m;
      kit.arrow(ctx, P.x, P.y, P.x + e1[0] * k, P.y + e1[1] * k, D.red, 2.2, 9);
      kit.arrow(ctx, P.x, P.y, P.x + e2[0] * k, P.y + e2[1] * k, D.ac, 2.2, 9);
      I.charge(ctx, GX + pts[0].x * PX, GY + pts[0].y * PX, q1, 12, 'q₁');
      I.charge(ctx, GX + pts[1].x * PX, GY + pts[1].y * PX, q2, 12, 'q₂');
      kit.circle(ctx, P.x, P.y, 7, '#fff', D.ink, 2); kit.txt(ctx, 'P', P.x + 12, P.y - 12, { size: 13, weight: 700, bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, S.drag, GX + NX * PX / 2, 430, { size: 12, color: D.mute });
      // panel with the separate fields and the angle
      kit.txt(ctx, S.panel, 730, 30, { size: 13, weight: 600 });
      Dm.readout(ctx, 590, 44, 280, `E₁ (q₁ ${S.alone})`, `${c.n(kN(e1), 1)} ${S.u}`);
      Dm.readout(ctx, 590, 104, 280, `E₂ (q₂ ${S.alone})`, `${c.n(kN(e2), 1)} ${S.u}`);
      Dm.readout(ctx, 590, 164, 280, c.t('E₁ мен E₂ арасындағы бұрыш α', 'Angle α between E₁ and E₂'), `${c.n(angleBetween(e1, e2), 0)}°`);
      // vector diagram (parallelogram)
      kit.txt(ctx, S.sum, 730, 236, { size: 12, color: D.mute });
      const O = { x: 730, y: 350 }, kk = 50 / m;
      const a = [e1[0] * kk, e1[1] * kk], b = [e2[0] * kk, e2[1] * kk];
      kit.line(ctx, O.x + a[0], O.y + a[1], O.x + a[0] + b[0], O.y + a[1] + b[1], D.mute, 1, [4, 3]);
      kit.line(ctx, O.x + b[0], O.y + b[1], O.x + a[0] + b[0], O.y + a[1] + b[1], D.mute, 1, [4, 3]);
      kit.arrow(ctx, O.x, O.y, O.x + a[0], O.y + a[1], D.red, 2.2, 9);
      kit.arrow(ctx, O.x, O.y, O.x + b[0], O.y + b[1], D.ac, 2.2, 9);
      if (shown) {
        kit.arrow(ctx, O.x, O.y, O.x + a[0] + b[0], O.y + a[1] + b[1], D.green, 2.8, 10);
        kit.txt(ctx, `E = ${c.n(kN(Et()), 1)} ${S.u}`, 730, 458, { size: 13, weight: 600, color: D.green });
      }
    });
    c.msg.say(c.t('Зарядтар мен зондты орналастырып, E₁, E₂ және α мәндерін оқыңыз.', 'Place the charges and the probe, then read E₁, E₂ and α.'));
  },
});
