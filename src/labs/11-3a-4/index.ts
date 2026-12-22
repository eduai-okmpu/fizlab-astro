/** 11.3A-4 Light pressure: a laser pushes a vane of a torsion balance in vacuum; read the light spot, find the force and compare black and mirror vanes. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { VANES, force, angle, spot, forceFrom, K, ARM, LS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың қысымын бақылау: лазер сәулесінің бұралу таразысының қанатшасына әсер ету күшін өлшеп, оның сәуле қуатына тәуелділігін анықтау және қара мен айналы беттерге түсетін қысымды салыстыру.',
    equipment: ['Вакуумдалған шыны қалпақ ішіндегі бұралу таразысы (кварц жіп, иіні $r = 1 "см"$ екі қанатша, кішкене айна)', 'Қуаты реттелетін лазер және қуат өлшегіш', 'Жарық көрсеткіш және $L = 1 "м"$ қашықтықтағы миллиметрлік шкала'],
    theory: [
      'Фотонның импульсі $p = h/λ = E/c$. Жарық бетке жұтылғанда фотондар өз импульсін бетке береді, сондықтан жарық бетке қысым түсіреді. Мұны алғаш П. Н. Лебедев (1899) өлшеді.',
      'Қуаты $P$ сәуле бетке тік түссе, күш $$F = {(1 + ρ)P}/c$$ мұндағы $ρ$ — шағылу коэффициенті: қара бет үшін $ρ = 0$, айна үшін $ρ ≈ 1$ (айна фотон импульсін екі есе өзгертеді).',
      'Күш моменті $M = Fr$ жіпті бұрайды: $φ = M/k$. Айнадан шағылған жарық шоғы $2φ$ бұрышқа бұрылады, сондықтан шкаладағы дақ ығысуы $$x ≈ 2φL, F = {kx}/{2Lr}$$',
      'Таразы ауасы сорылған ыдыста тұрады: әйтпесе қызған қанатша маңындағы газ молекулаларының әсері жарық қысымынан әлдеқайда күшті болар еді.',
    ],
    steps: [
      'Қара қанатшаны таңдаңыз. Лазер өшірулі тұрғанда ($P = 0$) дақ шкаланың нөлінде екенін тексеріңіз.',
      'Лазер қуатын орнатыңыз. Таразының тербелісі басылғанша күтіп, ұлғайтқыштан дақтың орнын $x$ оқып, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. Кемінде 4 түрлі қуатта қайталаңыз.',
      'Айна қанатшаны таңдап, тәжірибені қайталаңыз. Екі түзудің еңістерін салыстырыңыз.',
    ],
    questions: [
      'Неге айнаға түсетін жарық қысымы қара бетке түсетін қысымнан шамамен екі есе үлкен?',
      'Күн сәулесінің Жер маңындағы қарқындылығы $1360 "Вт/м²"$. Қара бетке түсетін қысым қандай?',
      'Неге Лебедевтің тәжірибесін ауада жасау мүмкін емес?',
      'Жарық қысымы қай жерде маңызды рөл атқарады (кометалар құйрығы, күн желкені)?',
    ],
  },
  en: {
    aim: 'To observe light pressure: measure the force of a laser beam on a vane of a torsion balance, find how it depends on the beam power, and compare the pressure on black and mirror surfaces.',
    equipment: ['A torsion balance in an evacuated glass bell jar (quartz fibre, two vanes on an arm $r = 1 "cm"$, a small mirror)', 'A laser of adjustable power and a power meter', 'A light pointer and a millimetre scale at $L = 1 "m"$'],
    theory: [
      'A photon has momentum $p = h/λ = E/c$. When light is absorbed by a surface the photons give it their momentum, so light presses on the surface. P. N. Lebedev first measured this in 1899.',
      'If a beam of power $P$ falls normally on a surface, the force is $$F = {(1 + ρ)P}/c$$ where $ρ$ is the reflection coefficient: $ρ = 0$ for a black surface and $ρ ≈ 1$ for a mirror (a mirror reverses the photon’s momentum).',
      'The moment $M = Fr$ twists the fibre: $φ = M/k$. The ray reflected from the small mirror turns by $2φ$, so the spot on the scale moves by $$x ≈ 2φL, F = {kx}/{2Lr}$$',
      'The balance is kept in an evacuated jar: otherwise the gas molecules near a warmed vane would push far harder than the light does.',
    ],
    steps: [
      'Choose the black vane. With the laser off ($P = 0$) check that the spot is at zero on the scale.',
      'Set the laser power. Wait until the balance stops swinging, read the spot position $x$ in the magnifier and enter it.',
      'Press "Record in the table". Repeat for at least 4 powers.',
      'Choose the mirror vane and repeat. Compare the slopes of the two lines.',
    ],
    questions: [
      'Why is the light pressure on a mirror about twice that on a black surface?',
      'Sunlight near the Earth has an intensity of $1360 "W/m²"$. What pressure does it put on a black surface?',
      'Why could Lebedev’s experiment not be done in air?',
      'Where does light pressure play an important part (comet tails, solar sails)?',
    ],
  },
};

const W = 900, H = 500;
const CX = 450, CY = 290, ARMPX = 120, SY = 50, PXMM = 2;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Вакуумдағы бұралу таразысы, лазер және жарық көрсеткіш шкаласы (үстінен көрініс)', vane: 'Жарықталатын қанатша', P: 'Лазер қуаты P', Wt: 'Вт', x: 'Дақтың орны x', mm: 'мм', need: 'Дақтың орнын енгізіңіз.', wait: 'Таразы әлі тербеліп тұр. Тоқтағанын күтіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дақ x = ${v} мм-де тұр.`, jar: 'вакуум', laser: 'лазер', lamp: 'жарық көрсеткіш', meter: 'Қуат өлшегіш', mag: 'Ұлғайтқыш', col: { n: '№', v: 'Қанатша', P: 'P, Вт', x: 'x, мм', F: 'F, 10⁻⁹ Н', r: 'Fc/P', ch: 'Тексеру' }, chart: 'Дақ ығысуының лазер қуатына тәуелділігі', fiber: 'кварц жіп' },
      { scene: 'A torsion balance in vacuum, a laser and the light-pointer scale (view from above)', vane: 'Lit vane', P: 'Laser power P', Wt: 'W', x: 'Spot position x', mm: 'mm', need: 'Enter the spot position.', wait: 'The balance is still swinging. Wait until it stops.', ok: 'Correct!', bad: (v: string) => `Wrong. The spot is at x = ${v} mm.`, jar: 'vacuum', laser: 'laser', lamp: 'light pointer', meter: 'Power meter', mag: 'Magnifier', col: { n: 'No.', v: 'Vane', P: 'P, W', x: 'x, mm', F: 'F, 10⁻⁹ N', r: 'Fc/P', ch: 'Check' }, chart: 'Spot shift against laser power', fiber: 'quartz fibre' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let vi = 0, P = 1, phi = 0, om = 0;
    const target = () => angle(force(P, VANES[vi].rho));
    const vSel = c.select<string>({ label: S.vane, options: VANES.map((v, i) => ({ value: String(i), text: v[L] })), value: '0', onChange: (v) => { vi = Number(v); xE.clear(); } });
    const pS = c.slider({ label: S.P, unit: S.Wt, min: 0, max: 2, step: 0.1, value: P, onInput: (v) => { P = v; xE.clear(); } });
    const xE = c.entry({ label: S.x, unit: S.mm });
    type Row = { v: number; P: number; x: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = xE.read();
      if (a === null) { c.msg.say(S.need); return; }
      if (Math.abs(phi - target()) > 2e-4 || Math.abs(om) > 2e-4) { c.msg.say(S.wait); return; }
      const t = spot(target()), ok = Math.abs(a - t) <= 0.6 + kit.slack(t);
      table.add({ v: vi, P, x: a, ok });
      series[vi].points.push([P, a]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 1)));
      c.result({ vane: VANES[vi].id, P_W: P, x_mm: a });
    }, 'pri');
    c.panel(c.group('', vSel.el, pS.el), c.group('', xE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.v, cell: (r) => VANES[r.v][L] },
      { head: S.col.P, cell: (r) => c.n(r.P, 1) },
      { head: S.col.x, cell: (r) => c.n(r.x, 1) },
      { head: S.col.F, cell: (r) => c.n(forceFrom(r.x) / 1e-9, 2) },
      { head: S.col.r, cell: (r) => (r.P > 0 ? c.n((forceFrom(r.x) * N.C) / r.P, 2) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('P, Вт', 'P, W'), yLabel: c.t('x, мм', 'x, mm'), x: [0, 2], y: [0, 140], legend: true });
    const series = VANES.map((v, i) => chart.add({ name: c.t(i ? 'айна' : 'қара', i ? 'mirror' : 'black'), color: i ? '#1d2bd8' : '#14110f', points: [], dots: true }));

    const scaleAt = () => kit.scale(ctx, { x: CX - 150 * PXMM, y: SY, from: -150, to: 150, px: PXMM, minor: 1, major: 50, side: -1, tick: 12, size: 11, fmt: (v) => c.n(v, 0) });
    c.view3d(() => ({ P, phi, vi }));
    c.loop((dt, T) => {
      // damped swing of the balance (period 4 s)
      const w0 = (2 * Math.PI) / 4;
      for (let k = 0; k < 4; k++) { const h = dt / 4; om += (-w0 * w0 * (phi - target()) - 1.6 * om) * h; phi += om * h; }
      const x = spot(phi), sx = CX + x * PXMM;
      st.begin();
      // scale and light pointer
      kit.box(ctx, CX - 150 * PXMM - 10, SY - 4, 300 * PXMM + 20, 30, '#fbfaf4', D.line, 2);
      scaleAt();
      kit.txt(ctx, S.mm, CX + 150 * PXMM + 24, SY + 10, { size: 11, color: D.mute });
      kit.box(ctx, 720, 112, 60, 22, '#e9ecf1', D.line, 4); kit.txt(ctx, S.lamp, 750, 146, { size: 11, color: D.mute });
      kit.line(ctx, 720, 123, CX, CY, 'rgba(214,69,53,0.35)', 1.5);
      kit.line(ctx, CX, CY, sx, SY + 26, 'rgba(214,69,53,0.55)', 1.5);
      kit.box(ctx, sx - 2, SY - 2, 4, 26, 'rgba(214,69,53,0.9)', null, 1);
      // bell jar
      ctx.fillStyle = 'rgba(220,232,245,0.25)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(CX, CY, 160, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.txt(ctx, S.jar, CX - 118, CY + 118, { size: 12, color: D.mute });
      // the balance, turned by phi (counterclockwise on screen)
      const ca = Math.cos(phi), sa = Math.sin(phi);
      const end = (s: number): [number, number] => [CX + s * ARMPX * ca, CY - s * ARMPX * sa];
      const [rx, ry] = end(1), [lx, ly] = end(-1);
      kit.line(ctx, lx, ly, rx, ry, D.metalDark, 2.5);
      const vane = (x: number, y: number, fill: string) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-phi); kit.box(ctx, -22, -6, 44, 12, fill, D.line, 2); ctx.restore(); };
      vane(rx, ry, '#1f1f1f'); vane(lx, ly, '#dfe6f0');
      ctx.save(); ctx.translate(CX, CY); ctx.rotate(-phi); kit.box(ctx, -8, -3, 16, 6, '#cfd8e6', D.line, 1); ctx.restore();
      kit.circle(ctx, CX, CY, 4, D.ink, null);
      kit.txt(ctx, S.fiber, CX, CY + 22, { size: 11, color: D.mute });
      kit.txt(ctx, VANES[0][L], CX + 70, CY - 34, { size: 11, color: vi === 0 ? D.ink : D.mute, weight: vi === 0 ? 600 : 400, bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, VANES[1][L], CX - 80, CY + 46, { size: 11, color: vi === 1 ? D.ink : D.mute, weight: vi === 1 ? 600 : 400, bg: 'rgba(255,255,255,0.8)' });
      // laser on the chosen vane: black from below, mirror from above (both turn the arm the same way)
      const lit = vi === 0 ? [rx, ry + 6, CY + 168, 1] : [lx, ly - 6, CY - 168, -1];
      kit.box(ctx, lit[0] - 12, vi === 0 ? lit[2] : lit[2] - 34, 24, 34, '#3d4048', null, 4);
      kit.txt(ctx, S.laser, lit[0] + 20, vi === 0 ? lit[2] + 17 : lit[2] - 17, { size: 11, color: D.mute, align: 'left' });
      if (P > 0) {
        kit.line(ctx, lit[0], lit[2], lit[0], lit[1], `rgba(47,138,74,${0.3 + 0.3 * P})`, 2 + 2 * P);
        for (let k = 0; k < 3; k++) { const p = (T * 1.5 + k / 3) % 1; kit.circle(ctx, lit[0], lit[2] + (lit[1] - lit[2]) * p, 2.5, D.green, null); }
        kit.arrow(ctx, lit[0] + 30, lit[1] + lit[3] * 34, lit[0] + 30, lit[1] + lit[3] * 6, D.red, 2, 8);
        kit.txt(ctx, 'F', lit[0] + 40, lit[1] + lit[3] * 20, { size: 13, weight: 700, color: D.red, align: 'left' });
      }
      // instruments and data
      N.lcd(ctx, 40, 320, 130, `${c.n(P, 2)} ${S.Wt}`, S.meter);
      kit.inset(ctx, [sx - 24, SY - 6, 48, 30], [20, 150, 220, 130], () => {
        // the magnifier shows a label every 10 mm, so the reading needs no counting from the main scale
        kit.box(ctx, CX - 150 * PXMM - 10, SY - 4, 300 * PXMM + 20, 30, '#fbfaf4', null, 0);
        kit.scale(ctx, { x: CX - 150 * PXMM, y: SY, from: -150, to: 150, px: PXMM, minor: 1, major: 10, side: -1, tick: 6, size: 3, fmt: (v) => c.n(v, 0) });
        kit.box(ctx, sx - 0.5, SY - 2, 1, 26, 'rgba(214,69,53,0.9)', null, 0);
      }, S.mag);
      kit.txt(ctx, `k = ${c.n(K * 1e9, 1)}·10⁻⁹ ${c.t('Н·м/рад', 'N·m/rad')}`, 660, 220, { size: 12, align: 'left' });
      kit.txt(ctx, `r = ${c.n(ARM * 100, 1)} ${c.t('см', 'cm')}`, 660, 244, { size: 12, align: 'left' });
      kit.txt(ctx, `L = ${c.n(LS, 1)} ${c.t('м', 'm')}`, 660, 268, { size: 12, align: 'left' });
      kit.txt(ctx, `ρ = ${c.n(VANES[vi].rho, 1)}`, 660, 292, { size: 12, align: 'left' });
      kit.txtWrap(ctx, c.t('Жіптің бұрылу бұрышы өте кішкентай; оны шкаладағы дақтың ығысуы бойынша өлшейміз.', 'The fibre turns through a tiny angle; we measure it by the shift of the spot on the scale.'), 660, 340, 220, { size: 12, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Лазер қуатын орнатып, дақтың тоқтағанын күтіңіз.', 'Set the laser power and wait for the spot to stop.'));
  },
});
