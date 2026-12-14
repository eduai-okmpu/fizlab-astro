/** 8.4-1 Two balloons on threads: rub them with wool, read the angle of the threads and find the charge from F = mg·tg α. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import { M, L, D0, RB, G, rubCharge, equilibrium, separation, forceFromAngle, chargeFromAngle } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жүнмен үйкелген шарлардың өзара әрекеттесуін бақылау, жіптердің ауытқу бұрышын өлшеп, шарлардың әрекеттесу күші мен зарядын анықтау.',
    equipment: ['Жіпке ілінген екі жеңіл шар ($m = 2$ г, жіп ұзындығы $l = 50$ см, ілу нүктелерінің арақашықтығы $d_0 = 16$ см)', 'Жүн мата', 'Транспортир', 'Штатив'],
    theory: [
      'Шарды жүнмен үйкегенде жүннен шарға электрондар өтеді: шар теріс, жүн оң зарядталады. Аттас зарядталған денелер тебіседі, әр аттас зарядталған денелер тартылады.',
      'Тепе-теңдік күйде шарға ауырлық күші $mg$, жіптің керілу күші және электр күші $F$ әсер етеді. Олардан: $$F = mg·"tg"α$$ мұндағы $α$ — жіптің тік сызықтан ауытқу бұрышы.',
      'Шарлар центрлерінің арақашықтығы $r = d_0 + 2l "sin"α$. Кулон заңы бойынша $$F = k{q^2}/{r^2}$$ сондықтан әр шардың заряды $$q = r√{F/k}$$ мұндағы $k = 9·10^9$ Н·м²/Кл².',
    ],
    steps: [
      'Екі шарды да жүнмен бір рет үйкеңіз. Шарлардың тебілгенін байқаңыз.',
      'Жіптер тынышталғанша күтіңіз. Ұлғайтқыш арқылы оң жақ жіптің транспортирдегі бұрышын оқып, енгізіңіз.',
      'Кестеге жазыңыз: $F$ және $q$ есептеледі. Үйкеу санын арттырып, өлшеуді қайталаңыз.',
      'Екінші шарды оң зарядтап көріңіз: шарлар қалай әрекеттеседі?',
    ],
    questions: [
      'Үйкеу саны артқанда шарлардың заряды қалай өзгерді? $q(n)$ графигі қандай?',
      'Неге әр аттас зарядталған шарлар бір-біріне жабысып қалады?',
      'Шарлардың массасы үлкенірек болса, ауытқу бұрышы қалай өзгерер еді?',
    ],
  },
  en: {
    aim: 'To observe how balloons rubbed with wool interact, to measure the angle of the threads and to find the force between the balloons and their charge.',
    equipment: ['Two light balloons on threads ($m = 2$ g, thread length $l = 50$ cm, $d_0 = 16$ cm between the suspension points)', 'A wool cloth', 'A protractor', 'A stand'],
    theory: [
      'When a balloon is rubbed with wool, electrons pass from the wool to the balloon: the balloon becomes negative and the wool positive. Like charges repel, unlike charges attract.',
      'In equilibrium three forces act on a balloon: its weight $mg$, the tension of the thread and the electric force $F$. From them $$F = mg·"tan"α$$ where $α$ is the angle of the thread to the vertical.',
      'The distance between the centres is $r = d_0 + 2l "sin"α$. By Coulomb’s law $$F = k{q^2}/{r^2}$$ so the charge of each balloon is $$q = r√{F/k}$$ where $k = 9·10^9$ N·m²/C².',
    ],
    steps: [
      'Rub both balloons once with the wool. Watch them push each other apart.',
      'Wait until the threads stop swinging. Read the angle of the right thread on the protractor through the magnifier and enter it.',
      'Record it: the table works out $F$ and $q$. Rub more times and repeat.',
      'Charge the second balloon positively: how do the balloons interact now?',
    ],
    questions: [
      'How did the charge change with the number of strokes? What does the graph $q(n)$ look like?',
      'Why do balloons with unlike charges stick together?',
      'How would the angle change if the balloons were heavier?',
    ],
  },
};

const W = 900, H = 460;
const PX = 580; // px per metre
const TOP = 46, XL = 300 - (D0 / 2) * PX, XR = 300 + (D0 / 2) * PX, RP = 226; // protractor radius
const rad = (d: number) => (d * Math.PI) / 180, deg = (r: number) => (r * 180) / Math.PI;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативтегі жіптерге ілінген екі шар, транспортир және ұлғайтқыш', second: 'Екінші шар', same: 'Бұл да жүнмен үйкелген (−)', opp: 'Оң зарядталған (+)', rub: 'Жүнмен үйкеу', dis: 'Зарядсыздандыру (қолмен ұстау)', a: 'Оң жіптің бұрышы α', zoom: 'Ұлғайтқыш', n: (k: number) => `Үйкеу саны: ${k}`, ok: 'Дұрыс!', bad: (v: string) => `Қате. α = ${v}°.`, need: 'Шарларды үйкеп, бұрышты енгізіңіз.', att: 'Әр аттас зарядтар тартылады: шарлар жабысып қалды. Өлшеу үшін екеуін де жүнмен үйкеңіз.', many: 'Үйкеу жеткілікті: шарлар көп заряд жинады.', col: { n: '№', k: 'Үйкеу саны n', a: 'α, °', r: 'r, см', F: 'F, мН', q: 'q, нКл', ch: 'Тексеру' }, chart: 'Шар зарядының үйкеу санына тәуелділігі' },
      { scene: 'Two balloons on threads from a stand, a protractor and a magnifier', second: 'Second balloon', same: 'Also rubbed with wool (−)', opp: 'Charged positively (+)', rub: 'Rub with wool', dis: 'Discharge (touch with a hand)', a: 'Angle α of the right thread', zoom: 'Magnifier', n: (k: number) => `Strokes: ${k}`, ok: 'Correct!', bad: (v: string) => `Wrong. α = ${v}°.`, need: 'Rub the balloons and enter the angle.', att: 'Unlike charges attract: the balloons have stuck together. To measure, rub both with wool.', many: 'That is enough rubbing: the balloons carry a lot of charge.', col: { n: 'No.', k: 'Strokes n', a: 'α, °', r: 'r, cm', F: 'F, mN', q: 'q, nC', ch: 'Check' }, chart: 'Charge of a balloon against the number of strokes' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let n = 0, mode: 'same' | 'opp' = 'same', a = 0, v = 0, rubT = -1;
    const q1 = () => rubCharge(n), q2 = () => (mode === 'same' ? rubCharge(n) : -rubCharge(n));
    const eq = () => equilibrium(q1(), q2());
    const sel = c.select<'same' | 'opp'>({ label: S.second, options: [{ value: 'same', text: S.same }, { value: 'opp', text: S.opp }], value: 'same', onChange: (x) => { mode = x; aE.clear(); } });
    const rubB = c.button(S.rub, () => {
      if (n >= 8) { c.msg.say(S.many); return; }
      n++; rubT = 0; aE.clear(); c.msg.say(S.n(n));
    });
    const disB = c.button(S.dis, () => { n = 0; aE.clear(); c.msg.say(S.n(0)); });
    const aE = c.entry({ label: S.a, unit: '°' });
    type Row = { n: number; a: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const x = aE.read();
      if (n === 0 || x === null) { c.msg.say(S.need); return; }
      if (mode === 'opp') { c.msg.say(S.att); return; }
      const truth = deg(eq().alpha), ok = Math.abs(x - truth) <= 0.5 + 1e-9;
      table.add({ n, a: x, ok });
      dots.points.push([n, chargeFromAngle(rad(x)) * 1e9]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(truth, 1)));
      c.result({ strokes: n, alpha_deg: x, F_mN: forceFromAngle(rad(x)) * 1e3, q_nC: chargeFromAngle(rad(x)) * 1e9 });
    }, 'pri');
    c.panel(c.group('', sel.el, c.acts(rubB), c.acts(disB)), c.group('', aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.a, cell: (r) => c.n(r.a, 1) },
      { head: S.col.r, cell: (r) => c.n(separation(rad(r.a)) * 100, 1) },
      { head: S.col.F, cell: (r) => c.n(forceFromAngle(rad(r.a)) * 1e3, 2) },
      { head: S.col.q, cell: (r) => c.n(chargeFromAngle(rad(r.a)) * 1e9, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'n', yLabel: c.t('q, нКл', 'q, nC'), x: [0, 8], y: [0, 350] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });

    const balloon = (x: number, y: number, q: number, col: string) => {
      ctx.fillStyle = col; ctx.strokeStyle = D.line; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(x, y, RB * PX * 0.92, RB * PX, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(x - 9, y - 11, 6, 9, -0.5, 0, Math.PI * 2); ctx.fill();
      B.signs(ctx, x, y + 2, RB * PX * 0.8, q, 40e-9, 8);
    };
    const protractor = () => {
      ctx.fillStyle = 'rgba(232,238,250,0.75)'; ctx.strokeStyle = '#8ea0c8'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(XR, TOP, RP + 8, Math.PI / 2 - rad(32), Math.PI / 2 + rad(3)); ctx.arc(XR, TOP, RP - 34, Math.PI / 2 + rad(3), Math.PI / 2 - rad(32), true); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let d = 0; d <= 30; d++) {
        const s = Math.sin(rad(d)), co = Math.cos(rad(d)), Lt = d % 10 === 0 ? 14 : d % 5 === 0 ? 10 : 6;
        kit.line(ctx, XR + s * RP, TOP + co * RP, XR + s * (RP - Lt), TOP + co * (RP - Lt), D.ink, d % 5 === 0 ? 1.2 : 0.8);
        if (d % 5 === 0) kit.txt(ctx, String(d), XR + s * (RP - 24), TOP + co * (RP - 24), { size: 10 });
      }
    };
    const scene = () => {
      kit.box(ctx, 140, TOP - 12, 320, 12, D.wood, D.woodDark, 3);
      kit.box(ctx, 452, TOP - 12, 10, H - TOP - 2, D.metalDark, null, 2);
      kit.box(ctx, 420, H - 16, 90, 12, D.metalDark, null, 3);
      protractor();
      const sx = Math.sin(a), cy = TOP + L * PX * Math.cos(a), sgn = eq().repel ? 1 : -1;
      const xl = XL - sgn * L * PX * sx, xr = XR + sgn * L * PX * sx;
      kit.line(ctx, XL, TOP, xl, cy - RB * PX, D.ink, 1.2); kit.line(ctx, XR, TOP, xr, cy - RB * PX, D.ink, 1.2);
      kit.line(ctx, XR, TOP, XR, TOP + RP + 10, D.mute, 1, [4, 4]);
      balloon(xl, cy, q1(), '#ef8a7a'); balloon(xr, cy, q2(), mode === 'same' ? '#7fa8ef' : '#f2c25e');
      kit.circle(ctx, XL, TOP, 3, D.ink, null); kit.circle(ctx, XR, TOP, 3, D.ink, null);
      return { xr, cy };
    };
    c.loop((dt, t) => {
      const e = eq(), target = e.alpha;
      const acc = -(G / L) * (a - target) - 2.2 * v;
      v += acc * dt; a += v * dt;
      if (e.touch && a > target) { a = target; v = 0; }
      if (rubT >= 0) rubT += dt;
      st.begin();
      kit.box(ctx, 0, H - 6, W, 6, D.table, null, 0);
      const { xr, cy } = scene();
      // forces on the right balloon
      if (n > 0 && e.repel) {
        const F = forceFromAngle(a) / (M * G);
        kit.arrow(ctx, xr, cy, xr, cy + 60, D.green, 2); kit.txt(ctx, 'mg', xr + 16, cy + 56, { size: 12, color: D.green });
        if (F * 60 > 6) { kit.arrow(ctx, xr, cy, xr + F * 60, cy, D.red, 2); kit.txt(ctx, 'F', xr + F * 60 + 10, cy - 10, { size: 12, color: D.red }); }
      }
      if (rubT >= 0 && rubT < 0.9) {
        const p = rubT / 0.9, y = TOP + 220 + 140 * p;
        kit.box(ctx, XL - 60, y, XR - XL + 120, 26, '#b08a64', '#7a5d40', 8);
        for (let i = 0; i < 12; i++) kit.line(ctx, XL - 52 + i * 18, y + 4, XL - 48 + i * 18 + 4 * Math.sin(t * 30 + i), y + 22, '#d8bf9c', 1.5);
      }
      const ang = a * (e.repel ? 1 : -1);
      const tip: [number, number] = [XR + Math.sin(ang) * (RP - 6), TOP + Math.cos(ang) * (RP - 6)];
      kit.inset(ctx, [tip[0] - 40, tip[1] - 20, 80, 40], [540, 14, 340, 170], () => scene(), S.zoom);
      kit.txt(ctx, S.n(n), 540, 210, { size: 14, align: 'left', weight: 600 });
      kit.txt(ctx, `m = ${c.n(M * 1000, 0)} ${c.t('г', 'g')},  l = ${c.n(L * 100, 0)} ${c.t('см', 'cm')},  d₀ = ${c.n(D0 * 100, 0)} ${c.t('см', 'cm')}`, 540, 236, { size: 12, align: 'left', color: D.mute });
      if (n > 0 && e.touch) kit.txtWrap(ctx, S.att, 540, 270, 340, { size: 13, align: 'left', color: D.red });
    });
    c.msg.say(c.t('Шарларды жүнмен үйкеп, олардың әрекеттесуін бақылаңыз.', 'Rub the balloons with wool and watch how they interact.'));
  },
});
