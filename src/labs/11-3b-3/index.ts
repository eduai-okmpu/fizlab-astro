/** 11.3B-3 De Broglie waves: electron diffraction rings on graphite; measure the ring diameter at several voltages, check λ = h/√(2meU) and find the lattice spacing. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { L, D_PLANES, lambda, speed, ringRadius, spacingFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электрондардың толқындық қасиетін бақылау: графиттегі электрон дифракциясы сақиналарының диаметрін әртүрлі үдетуші кернеуде өлшеп, де Бройль формуласын тексеру және графит кристалындағы жазықтықтар арақашықтығын анықтау.',
    equipment: ['Электрон дифракциясы түтігі (электрон зеңбірегі, жұқа графит қабыршағы, люминесценттік экран)', 'Жоғары вольтты ток көзі (2–10 кВ) және киловольтметр', 'Экрандағы миллиметрлік сызғыш'],
    theory: [
      'Де Бройль (1924) кез келген бөлшектің толқындық қасиеті бар деп болжады: $$λ = h/p = h/{mv}$$ $U$ кернеумен үдетілген электрон үшін $eU = {mv^2}/2$, сондықтан $$λ = h/{√{2meU}}$$',
      'Графит — ұсақ кристалдардан тұрады. Электрон толқыны кристалл жазықтықтарынан Брэгг шарты орындалған бағытта шағылады: $$2d "sin" θ = λ$$ Шағылған электрондар $2θ$ бұрышпен конус бойымен ұшып, экранда сақина береді.',
      'Экранға дейінгі қашықтық $L = 13,5 "см"$, сақина радиусы $r = D/2$. Кіші бұрыштарда $2θ ≈ r/L$, сондықтан $$d ≈ {Lλ}/r = {2Lλ}/D$$',
      'Графитте екі сақина көрінеді: $d_1 = 0,213 "нм"$ және $d_2 = 0,123 "нм"$ жазықтықтарынан. Кернеу артқанда $λ$ кемиді, сақиналар кішірейеді: $D ∼ 1/{√U}$.',
    ],
    steps: [
      'Кернеуді $U = 3 "кВ"$ етіп қойыңыз. Экрандағы сақиналарды бақылаңыз.',
      'Сақинаны (ішкі немесе сыртқы) таңдап, оның сызғышпен қиылысқан екі нүктесін ұлғайтқыштан оқыңыз. Диаметрін $D$ енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. 2-ден 10 кВ-қа дейінгі кемінде 5 кернеуде екі сақина үшін қайталаңыз.',
      'Кестеде $λ$ мен $d$ есептеледі. $D(1/{√U})$ графигі түзу бола ма?',
    ],
    questions: [
      'Бұл тәжірибе электрондардың толқындық қасиетін неге дәлелдейді?',
      'Кернеу 4 есе артса, сақиналардың диаметрі қалай өзгереді?',
      'Неге дифракция нүктелер емес, сақиналар береді?',
      'Неге кәдімгі доп үшін де Бройль толқыны байқалмайды? ($m = 0,1 "кг"$, $v = 10 "м/с"$ үшін $λ$ есептеңіз.)',
    ],
  },
  en: {
    aim: 'To observe the wave properties of electrons: measure the diameters of the electron diffraction rings from graphite at several accelerating voltages, check the de Broglie formula and find the spacing of the planes in a graphite crystal.',
    equipment: ['An electron diffraction tube (electron gun, thin graphite film, fluorescent screen)', 'A high-voltage supply (2–10 kV) with a kilovoltmeter', 'A millimetre ruler on the screen'],
    theory: [
      'De Broglie (1924) proposed that every particle has wave properties: $$λ = h/p = h/{mv}$$ For an electron accelerated by a voltage $U$, $eU = {mv^2}/2$, so $$λ = h/{√{2meU}}$$',
      'Graphite consists of tiny crystals. The electron wave is reflected by crystal planes in the direction where the Bragg condition holds: $$2d "sin" θ = λ$$ The reflected electrons fly along a cone turned by $2θ$ and make a ring on the screen.',
      'The screen is $L = 13.5 "cm"$ away and the ring radius is $r = D/2$. For small angles $2θ ≈ r/L$, so $$d ≈ {Lλ}/r = {2Lλ}/D$$',
      'Graphite gives two rings: from planes with $d_1 = 0.213 "nm"$ and $d_2 = 0.123 "nm"$. A higher voltage gives a shorter $λ$ and smaller rings: $D ∼ 1/{√U}$.',
    ],
    steps: [
      'Set the voltage to $U = 3 "kV"$. Look at the rings on the screen.',
      'Choose a ring (inner or outer) and read the two points where it crosses the ruler in the magnifiers. Enter its diameter $D$.',
      'Press "Record in the table". Repeat for both rings at at least 5 voltages from 2 to 10 kV.',
      'The table works out $λ$ and $d$. Is the graph of $D$ against $1/{√U}$ a straight line?',
    ],
    questions: [
      'Why does this experiment prove that electrons behave as waves?',
      'How does the diameter of the rings change if the voltage becomes 4 times higher?',
      'Why does the diffraction give rings rather than spots?',
      'Why do we see no de Broglie waves for an ordinary ball? (Work out $λ$ for $m = 0.1 "kg"$ and $v = 10 "m/s"$.)',
    ],
  },
};

const W = 900, H = 480;
const SCX = 650, SCY = 220, PXMM = 4.2, SCR = 40;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электрон дифракциясы түтігі, графит қабыршағы және сызғышы бар экрандағы сақиналар', U: 'Үдетуші кернеу U', kV: 'кВ', ring: 'Сақина', rings: ['ішкі (d₁)', 'сыртқы (d₂)'], D: 'Сақина диаметрі D', mm: 'мм', need: 'Сақина диаметрін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. D ≈ ${v} мм. Сақинаның сызғышпен екі қиылысуын оқыңыз.`, gun: 'электрон зеңбірегі', foil: 'графит', screen: 'экран', front: 'Экран (алдынан көрініс)', kvm: 'Киловольтметр', mag: (s: string) => `Ұлғайтқыш: ${s}`, left: 'сол жақ', right: 'оң жақ', col: { n: '№', U: 'U, кВ', r: 'Сақина', D: 'D, мм', l: 'λ, пм', d: 'd, нм', ch: 'Тексеру' }, chart: 'Сақина диаметрінің 1/√U-ға тәуелділігі' },
      { scene: 'An electron diffraction tube, a graphite film and rings on a screen with a ruler', U: 'Accelerating voltage U', kV: 'kV', ring: 'Ring', rings: ['inner (d₁)', 'outer (d₂)'], D: 'Ring diameter D', mm: 'mm', need: 'Enter the ring diameter.', ok: 'Correct!', bad: (v: string) => `Wrong. D ≈ ${v} mm. Read the two points where the ring crosses the ruler.`, gun: 'electron gun', foil: 'graphite', screen: 'screen', front: 'Screen (front view)', kvm: 'Kilovoltmeter', mag: (s: string) => `Magnifier: ${s}`, left: 'left', right: 'right', col: { n: 'No.', U: 'U, kV', r: 'Ring', D: 'D, mm', l: 'λ, pm', d: 'd, nm', ch: 'Check' }, chart: 'Ring diameter against 1/√U' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let U = 3, ri = 0;
    const uS = c.slider({ label: S.U, unit: S.kV, min: 2, max: 10, step: 0.5, value: U, onInput: (v) => { U = v; dE.clear(); } });
    const rSel = c.select<string>({ label: S.ring, options: S.rings.map((t, i) => ({ value: String(i), text: t })), value: '0', onChange: (v) => { ri = Number(v); dE.clear(); } });
    const dE = c.entry({ label: S.D, unit: S.mm });
    type Row = { U: number; r: number; D: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = dE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const t = 2 * ringRadius(U * 1000, D_PLANES[ri]), ok = Math.abs(a - t) <= 0.6 + kit.slack(t);
      table.add({ U, r: ri, D: a, ok });
      series[ri].points.push([1 / Math.sqrt(U), a]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 1)));
      c.result({ U_kV: U, ring: ri + 1, D_mm: a });
    }, 'pri');
    c.panel(c.group('', uS.el, rSel.el), c.group('', dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.r, cell: (r) => S.rings[r.r] },
      { head: S.col.D, cell: (r) => c.n(r.D, 1) },
      { head: S.col.l, cell: (r) => c.n(lambda(r.U * 1000) * 1000, 2) },
      { head: S.col.d, cell: (r) => c.n(spacingFrom(r.D, r.U * 1000), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('1/√U, кВ^(−1/2)', '1/√U, kV^(−1/2)'), yLabel: c.t('D, мм', 'D, mm'), x: [0, 0.75], y: [0, 70], legend: true });
    const series = [chart.add({ name: 'd₁', color: '#2f8a4a', points: [], dots: true }), chart.add({ name: 'd₂', color: '#1d2bd8', points: [], dots: true })];

    const screen = () => {
      kit.circle(ctx, SCX, SCY, SCR * PXMM + 8, '#e9ecf1', D.line, 2);
      kit.circle(ctx, SCX, SCY, SCR * PXMM, '#0f1a12', null);
      const r1 = ringRadius(U * 1000, D_PLANES[0]) * PXMM, r2 = ringRadius(U * 1000, D_PLANES[1]) * PXMM;
      for (const [r, a] of [[r1, 0.85], [r2, 0.6]] as [number, number][]) {
        if (r > SCR * PXMM) continue;
        for (const [dw, al] of [[7, 0.12], [4, 0.3], [1.8, 1]] as [number, number][]) { ctx.strokeStyle = `rgba(120,255,140,${a * al})`; ctx.lineWidth = dw; ctx.beginPath(); ctx.arc(SCX, SCY, r, 0, Math.PI * 2); ctx.stroke(); }
      }
      const g = ctx.createRadialGradient(SCX, SCY, 0, SCX, SCY, 18); g.addColorStop(0, 'rgba(200,255,200,1)'); g.addColorStop(1, 'rgba(120,255,140,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(SCX, SCY, 18, 0, Math.PI * 2); ctx.fill();
      // the ruler across the screen
      ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.fillRect(SCX - SCR * PXMM, SCY + 2, 2 * SCR * PXMM, 18);
      kit.scale(ctx, { x: SCX - SCR * PXMM, y: SCY + 2, from: -SCR, to: SCR, px: PXMM, minor: 1, major: 10, side: -1, tick: 9, size: 9, fmt: (v) => c.n(Math.abs(v), 0), color: '#14110f' });
    };
    c.view3d(() => ({ U }));
    c.loop((dt, T) => {
      const rr = ringRadius(U * 1000, D_PLANES[ri]) * PXMM;
      st.begin();
      // the tube from the side
      kit.box(ctx, 20, 192, 150, 56, 'rgba(220,232,245,0.5)', D.glass, 10);
      ctx.fillStyle = 'rgba(220,232,245,0.35)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(270, 220, 112, Math.PI * 1.13, Math.PI * 0.87); ctx.fill(); ctx.stroke();
      kit.box(ctx, 30, 208, 40, 24, '#8d939e', D.metalDark, 3);
      kit.txt(ctx, S.gun, 75, 268, { size: 11, color: D.mute });
      kit.line(ctx, 160, 206, 160, 234, '#3f3f46', 4);
      kit.txt(ctx, S.foil, 160, 180, { size: 11, color: D.mute });
      ctx.strokeStyle = 'rgba(120,200,140,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(270, 220, 112, -0.45, 0.45); ctx.stroke();
      kit.txt(ctx, S.screen, 392, 150, { size: 11, color: D.mute });
      for (let k = 0; k < 6; k++) { const p = (T * 1.5 + k / 6) % 1; kit.circle(ctx, 72 + p * 86, 220, 2.2, '#2f6fdf', null); }
      const half = [ringRadius(U * 1000, D_PLANES[0]), ringRadius(U * 1000, D_PLANES[1])].map((r) => Math.atan(r / 1000 / L));
      for (const a of half) for (const s of [-1, 1]) kit.line(ctx, 160, 220, 160 + 220 * Math.cos(a), 220 + s * 220 * Math.sin(a), 'rgba(47,111,223,0.35)', 1.2);
      kit.line(ctx, 160, 220, 380, 220, 'rgba(47,111,223,0.5)', 1.2);
      kit.arrow(ctx, 160, 300, 380, 300, D.mute, 1, 7); kit.arrow(ctx, 380, 300, 160, 300, D.mute, 1, 7);
      kit.txt(ctx, `L = ${c.n(L * 100, 1)} ${c.t('см', 'cm')}`, 270, 314, { size: 11, color: D.mute });
      N.lcd(ctx, 40, 340, 130, `${c.n(U, 1)} ${S.kV}`, S.kvm);
      kit.txt(ctx, `λ = h/√(2meU) = ${c.n(lambda(U * 1000) * 1000, 2)} ${c.t('пм', 'pm')}`, 210, 357, { size: 12, align: 'left' });
      kit.txt(ctx, `v = ${c.n(speed(U * 1000) / 1e7, 2)}·10⁷ ${c.t('м/с', 'm/s')}`, 210, 380, { size: 12, align: 'left' });
      // screen, front view, and two magnifiers on the crossings of the chosen ring
      screen();
      kit.txt(ctx, S.front, SCX, 24, { size: 12, weight: 600 });
      kit.txt(ctx, S.mm, SCX + SCR * PXMM + 20, SCY + 28, { size: 10, color: D.mute });
      if (rr < SCR * PXMM) {
        kit.inset(ctx, [SCX - rr - 36, SCY - 4, 72, 26], [462, 404, 196, 72], screen, S.mag(S.left));
        kit.inset(ctx, [SCX + rr - 36, SCY - 4, 72, 26], [670, 404, 196, 72], screen, S.mag(S.right));
      }
      kit.txtWrap(ctx, c.t('Экрандағы сызғыштың нөлі — сақиналардың центрі. Диаметр = сол жақ + оң жақ көрсетулер.', 'The ruler’s zero is at the centre of the rings. Diameter = left reading + right reading.'), 20, 430, 400, { size: 12, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Кернеуді өзгертіп, сақиналардың өлшемін бақылаңыз.', 'Change the voltage and watch the size of the rings.'));
  },
});
