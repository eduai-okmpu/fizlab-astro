/** 10.4A-6 Mass spectrograph (measure isotope masses from spots on a plate) and cyclotron (find the generator frequency). */
import * as kit from '../../kit';
import { MIXES, PARTICLES, B1, DEE_R, MEV, selectorSpeed, spot, massFrom, cycFreq, maxEnergy, halfTurns } from './physics';
import { fieldMarks, tag } from '../_lib/K-mag';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Зарядталған бөлшектердің магнит өрісіндегі қозғалысының масс-спектрограф пен циклотронда қолданылуын зерттеу: изотоптардың массасын анықтау және циклотрон генераторының жиілігін есептеу.',
    equipment: ['Масс-спектрограф моделі: иондар көзі, жылдамдық сүзгісі ($E$ және $B_1 = 0,1$ Тл), өрісі $B_2$ камера, фотопластинка және сызғыш', 'Циклотрон моделі: дуанттар радиусы $R = 0,5$ м, жоғары жиілікті генератор'],
    theory: [
      'Жылдамдық сүзгісінде (айқасқан электр және магнит өрістері) тек $qE = qvB_1$ шарты орындалатын иондар ғана түзу ұшып өтеді: $$v = E/{B_1}$$',
      'Өрісі $B_2$ камерада ион жарты шеңбер сызып, саңылаудан $x = 2r$ қашықтықта пластинкаға түседі: $$r = {m v}/{q B_2}$$ Бұдан ионның массасы $$m = {q B_2 x}/{2v}$$ Массасы үлкен изотоп алысырақ түседі.',
      'Циклотронда бөлшек дуанттар арасындағы саңылаудан әр өткенде $qU$ энергия алады. Айналу периоды жылдамдыққа тәуелсіз, сондықтан генератор жиілігі тұрақты: $$f = {q B}/{2π m}$$ Ең үлкен энергия: $$E_"max" = {(q B R)^2}/{2m}$$',
    ],
    steps: [
      '«Масс-спектрограф» режимінде қоспаны таңдаңыз. $E$ мен $B_2$-ні дақтар пластинкаға түсетіндей орнатыңыз.',
      'Екі дақтың саңылаудан қашықтығын $x_1$, $x_2$ ұлғайтқыштан оқып, кестеге жазыңыз. Изотоптардың массасы есептеледі.',
      '«Циклотрон» режимінде бөлшекті және индукцияны $B$ таңдаңыз. Генератор жиілігін $f$ есептеп, енгізіңіз.',
      'Ең үлкен энергияның $B$-ға тәуелділігін кестеден және графиктен зерттеңіз.',
    ],
    questions: [
      'Неге жылдамдық сүзгісі барлық иондарды бірдей жылдамдықпен өткізеді?',
      'Изотоптардың дақтары арасындағы қашықтық неге тәуелді? Оны қалай үлкейтуге болады?',
      'Неге циклотронда генератор жиілігін бөлшек үдеген сайын өзгертудің қажеті жоқ?',
      'Циклотронда бөлшектің ең үлкен энергиясы саңылаудағы кернеуге тәуелді ме? Неге?',
    ],
  },
  en: {
    aim: 'To study how the motion of charged particles in a magnetic field is used in the mass spectrograph and the cyclotron: to measure the masses of isotopes and to work out the frequency of the cyclotron generator.',
    equipment: ['A mass spectrograph model: an ion source, a velocity selector ($E$ and $B_1 = 0.1$ T), a chamber with field $B_2$, a photographic plate and a scale', 'A cyclotron model: dees of radius $R = 0.5$ m and a high-frequency generator'],
    theory: [
      'In a velocity selector (crossed electric and magnetic fields) only ions with $qE = qvB_1$ fly straight through: $$v = E/{B_1}$$',
      'In the chamber with field $B_2$ an ion moves on a semicircle and hits the plate at $x = 2r$ from the slit: $$r = {m v}/{q B_2}$$ so the mass of the ion is $$m = {q B_2 x}/{2v}$$ The heavier isotope lands farther away.',
      'In a cyclotron the particle gains energy $qU$ each time it crosses the gap between the dees. The period does not depend on the speed, so the generator frequency stays constant: $$f = {q B}/{2π m}$$ The largest energy is $$E_"max" = {(q B R)^2}/{2m}$$',
    ],
    steps: [
      'In the "Mass spectrograph" mode choose a mixture. Set $E$ and $B_2$ so that the spots land on the plate.',
      'Read the distances of the two spots from the slit $x_1$, $x_2$ on the magnifiers and record them. The masses of the isotopes are worked out.',
      'In the "Cyclotron" mode choose a particle and the induction $B$. Work out the generator frequency $f$ and enter it.',
      'Use the table and the graph to see how the largest energy depends on $B$.',
    ],
    questions: [
      'Why does the velocity selector let all ions through with the same speed?',
      'What does the distance between the spots of the isotopes depend on? How can it be made larger?',
      'Why does the generator frequency of a cyclotron not need to change as the particle speeds up?',
      'Does the largest energy in a cyclotron depend on the gap voltage? Why?',
    ],
  },
};

const W = 900, H = 480, X0 = 110, PY = 150, PXC = 10, CX = 290, CY = 228, DR = 190;
type Mode = 'ms' | 'cy';
const ISO = ['#2f6fdf', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Масс-спектрограф немесе циклотрон моделі', mode: 'Режим', modes: { ms: 'Масс-спектрограф', cy: 'Циклотрон' }, mix: 'Иондар қоспасы', E: 'Электр өрісі E', B2: 'Камера өрісі B₂', x1: 'Бірінші дақ x₁', x2: 'Екінші дақ x₂', part: 'Бөлшек', B: 'Индукция B', U: 'Саңылаудағы кернеу U', f: 'Генератор жиілігі f', need: 'Мәндерді жазыңыз.', off: 'Дақ пластинкадан тыс. E немесе B₂-ні өзгертіңіз.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Қате. x₁ = ${a} см, x₂ = ${b} см.`, badF: (v: string) => `Қате. f = ${v} МГц.`, src: 'Иондар көзі', plate: 'Фотопластинка', zoom: 'Ұлғайтқыш', gen: 'Генератор', shown: (n: number, real: number) => `Суретте ${n} жарты айналым, шын мәнінде ${real}`, col1: { n: '№', mix: 'Қоспа', v: 'v, 10⁵ м/с', B: 'B₂, Тл', x1: 'x₁, см', x2: 'x₂, см', m1: 'm₁, u', m2: 'm₂, u', ch: 'Тексеру' }, col2: { n: '№', p: 'Бөлшек', B: 'B, Тл', f: 'f, МГц', fr: 'f (дәл), МГц', E: 'Emax, МэВ', k: 'Жарты айналым', ch: 'Тексеру' }, t1: 'Масс-спектрограф', t2: 'Циклотрон', chart: 'Циклотрон: ең үлкен энергияның индукцияға тәуелділігі', cm: 'см', T: 'Тл', kV: 'кВ', kVm: 'кВ/м', MHz: 'МГц' },
      { scene: 'A mass spectrograph or a cyclotron model', mode: 'Mode', modes: { ms: 'Mass spectrograph', cy: 'Cyclotron' }, mix: 'Ion mixture', E: 'Electric field E', B2: 'Chamber field B₂', x1: 'First spot x₁', x2: 'Second spot x₂', part: 'Particle', B: 'Induction B', U: 'Gap voltage U', f: 'Generator frequency f', need: 'Enter the values.', off: 'A spot is off the plate. Change E or B₂.', ok: 'Correct!', bad: (a: string, b: string) => `Wrong. x₁ = ${a} cm, x₂ = ${b} cm.`, badF: (v: string) => `Wrong. f = ${v} MHz.`, src: 'Ion source', plate: 'Photographic plate', zoom: 'Magnifier', gen: 'Generator', shown: (n: number, real: number) => `${n} half-turns drawn, really ${real}`, col1: { n: 'No.', mix: 'Mixture', v: 'v, 10⁵ m/s', B: 'B₂, T', x1: 'x₁, cm', x2: 'x₂, cm', m1: 'm₁, u', m2: 'm₂, u', ch: 'Check' }, col2: { n: 'No.', p: 'Particle', B: 'B, T', f: 'f, MHz', fr: 'f (exact), MHz', E: 'Emax, MeV', k: 'Half-turns', ch: 'Check' }, t1: 'Mass spectrograph', t2: 'Cyclotron', chart: 'Cyclotron: largest energy against the induction', cm: 'cm', T: 'T', kV: 'kV', kVm: 'kV/m', MHz: 'MHz' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'ms', xi = 0, Ef = 20e3, B2 = 0.4, pi = 0, B = 1, U = 20e3, ph = 0;
    const v = () => selectorSpeed(Ef), xs = () => MIXES[xi].m.map((m) => spot(m, v(), B2) * 100);
    const P = () => PARTICLES[pi];
    const mS = c.select<Mode>({ label: S.mode, options: (['ms', 'cy'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'ms', onChange: (val) => { mode = val; g1.style.display = val === 'ms' ? '' : 'none'; g2.style.display = val === 'cy' ? '' : 'none'; ph = 0; } });
    const xS = c.select<string>({ label: S.mix, options: MIXES.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (val) => { xi = Number(val); clr(); } });
    const eS = c.slider({ label: S.E, unit: S.kVm, min: 10, max: 40, step: 2, value: 20, digits: 0, onInput: (val) => { Ef = val * 1e3; clr(); } });
    const bS2 = c.slider({ label: S.B2, unit: S.T, min: 0.1, max: 0.6, step: 0.02, value: 0.4, digits: 2, onInput: (val) => { B2 = val; clr(); } });
    const x1E = c.entry({ label: S.x1, unit: S.cm }), x2E = c.entry({ label: S.x2, unit: S.cm });
    const clr = () => { x1E.clear(); x2E.clear(); };
    type R1 = { mix: number; v: number; B: number; x1: number; x2: number; ok: boolean };
    const rec1 = c.button(c.w.record, () => {
      const t = xs();
      if (t[1] > 60) { c.msg.say(S.off); return; }
      const a = x1E.read(), b = x2E.read();
      if (a === null || b === null || a <= 0 || b <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - t[0]) <= 0.26 && Math.abs(b - t[1]) <= 0.26;
      t1.add({ mix: xi, v: v(), B: B2, x1: a, x2: b, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(t[0], 1), c.n(t[1], 1)));
      c.result({ mix: MIXES[xi].id, v_m_s: v(), B2_T: B2, x1_cm: a, x2_cm: b });
    }, 'pri');
    const pS = c.select<string>({ label: S.part, options: PARTICLES.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (val) => { pi = Number(val); fE.clear(); ph = 0; } });
    const bS = c.slider({ label: S.B, unit: S.T, min: 0.5, max: 1.5, step: 0.1, value: 1, digits: 1, onInput: (val) => { B = val; fE.clear(); } });
    const uS = c.slider({ label: S.U, unit: S.kV, min: 10, max: 50, step: 5, value: 20, digits: 0, onInput: (val) => { U = val * 1e3; } });
    const fE = c.entry({ label: S.f, unit: S.MHz });
    type R2 = { p: number; B: number; U: number; f: number; ok: boolean };
    const rec2 = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const tru = cycFreq(P().q, P().m, B) / 1e6, ok = Math.abs(a - tru) <= Math.max(0.1, tru * 0.01);
      t2.add({ p: pi, B, U, f: a, ok });
      series[pi].points.push([B, maxEnergy(P().q, P().m, B) / MEV]); series[pi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.badF(c.n(tru, 2)));
      c.result({ particle: P().id, B_T: B, f_MHz: a });
    }, 'pri');
    const g1 = c.group(S.t1, xS.el, eS.el, bS2.el, x1E.el, x2E.el, c.acts(rec1));
    const g2 = c.group(S.t2, pS.el, bS.el, uS.el, fE.el, c.acts(rec2));
    g2.style.display = 'none';
    c.panel(c.group('', mS.el), g1, g2);
    const t1 = c.table<R1>([
      { head: S.col1.n, cell: (_, i) => String(i + 1) },
      { head: S.col1.mix, cell: (r) => MIXES[r.mix][c.lang] },
      { head: S.col1.v, cell: (r) => c.n(r.v / 1e5, 1) },
      { head: S.col1.B, cell: (r) => c.n(r.B, 2) },
      { head: S.col1.x1, cell: (r) => c.n(r.x1, 1) },
      { head: S.col1.x2, cell: (r) => c.n(r.x2, 1) },
      { head: S.col1.m1, cell: (r) => c.n(massFrom(r.x1 / 100, r.v, r.B), 1) },
      { head: S.col1.m2, cell: (r) => c.n(massFrom(r.x2 / 100, r.v, r.B), 1) },
      { head: S.col1.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ], S.t1);
    const t2 = c.table<R2>([
      { head: S.col2.n, cell: (_, i) => String(i + 1) },
      { head: S.col2.p, cell: (r) => PARTICLES[r.p][c.lang] },
      { head: S.col2.B, cell: (r) => c.n(r.B, 1) },
      { head: S.col2.f, cell: (r) => c.n(r.f, 2) },
      { head: S.col2.fr, cell: (r) => c.n(cycFreq(PARTICLES[r.p].q, PARTICLES[r.p].m, r.B) / 1e6, 2) },
      { head: S.col2.E, cell: (r) => c.n(maxEnergy(PARTICLES[r.p].q, PARTICLES[r.p].m, r.B) / MEV, 1) },
      { head: S.col2.k, cell: (r) => String(halfTurns(PARTICLES[r.p].q, PARTICLES[r.p].m, r.B, r.U)) },
      { head: S.col2.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ], S.t2);
    const chart = c.chart({ title: S.chart, xLabel: c.t('B, Тл', 'B, T'), yLabel: c.t('Emax, МэВ', 'Emax, MeV'), x: [0, 1.6], y: [0, 30], autoY: true, legend: true });
    const series = PARTICLES.map((p, i) => chart.add({ name: p[c.lang], color: ['#2f6fdf', '#2b8a3e', '#d9822b'][i], points: [], dots: true }));

    const platePic = () => {
      kit.box(ctx, X0 - 10, PY - 8, 640, 8, '#e3dccb', D.line, 1);
      kit.box(ctx, X0 - 6, PY - 34, 612, 26, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: X0, y: PY - 8, from: 0, to: 60, px: PXC, minor: 0.5, major: 5, side: 1, tick: 9, size: 10 });
      xs().forEach((x, i) => { if (x <= 61) { ctx.fillStyle = 'rgba(30,30,40,0.8)'; ctx.beginPath(); ctx.ellipse(X0 + x * PXC, PY - 4, 2.2, 4, 0, 0, Math.PI * 2); ctx.fill(); kit.txt(ctx, String(i + 1), X0 + x * PXC, PY + 10, { size: 10, color: ISO[i] }); } });
    };
    const spectro = () => {
      fieldMarks(ctx, X0 - 20, PY + 4, 650, H - PY - 10, -1, 46);
      kit.box(ctx, X0 - 24, 6, 48, 24, '#6f7580', D.ink, 4);
      kit.txt(ctx, S.src, X0 + 32, 18, { size: 11, color: D.mute, align: 'left' });
      kit.box(ctx, X0 - 24, 40, 6, 80, '#d64535', D.ink, 1); kit.box(ctx, X0 + 18, 40, 6, 80, '#3b6fd8', D.ink, 1);
      kit.txt(ctx, '+', X0 - 34, 50, { size: 14, weight: 700, color: D.red }); kit.txt(ctx, '−', X0 + 34, 50, { size: 14, weight: 700, color: D.ac });
      for (let y = 52; y < 120; y += 26) { ctx.fillStyle = 'rgba(29,43,216,0.5)'; ctx.beginPath(); ctx.arc(X0, y, 2, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(29,43,216,0.5)'; ctx.beginPath(); ctx.arc(X0, y, 6, 0, Math.PI * 2); ctx.stroke(); }
      kit.txt(ctx, 'E,', X0 - 40, 76, { size: 11, color: D.mute, align: 'right' }); kit.txt(ctx, `B₁ = ${c.n(B1, 1)} ${S.T}`, X0 - 40, 92, { size: 10, color: D.mute, align: 'right' });
      kit.line(ctx, X0 - 8, 34, X0 + 2, 70, 'rgba(120,120,120,0.5)', 1.5); kit.line(ctx, X0 + 6, 34, X0 + 14, 60, 'rgba(120,120,120,0.5)', 1.5);
      kit.line(ctx, X0, 30, X0, PY, 'rgba(214,69,53,0.8)', 2);
      xs().forEach((x, i) => {
        const r = (x * PXC) / 2, cx = X0 + r;
        ctx.save(); ctx.beginPath(); ctx.rect(0, PY, W, H - PY); ctx.clip();
        ctx.strokeStyle = ISO[i]; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, PY, r, Math.PI, 0, true); ctx.stroke();
        const a = Math.PI - ((ph * 0.8 + i * 0.4) % 1) * Math.PI;
        kit.circle(ctx, cx + r * Math.cos(a), PY + r * Math.sin(a), 4, ISO[i], null);
        ctx.restore();
      });
      platePic();
      kit.txt(ctx, S.plate, X0 + 300, PY + 22, { size: 11, color: D.mute, bg: 'rgba(255,255,255,0.85)' });
      tag(ctx, `B₂ = ${c.n(B2, 2)} ${S.T} (⊗)`, 620, PY + 44, D.ac);
      tag(ctx, `v = E/B₁ = ${c.n(v() / 1e5, 1)} · 10⁵ ${c.t('м/с', 'm/s')}`, 560, H - 24, D.ink);
      xs().forEach((x, i) => {
        const X = X0 + Math.min(x, 61) * PXC;
        kit.inset(ctx, [X - 26, PY - 30, 52, 34], [330 + i * 285, 6, 270, 98], platePic, `${S.zoom} ${i + 1}`);
      });
    };
    const cyclo = () => {
      const p = P(), n = halfTurns(p.q, p.m, B, U), k = Math.min(n, 16), gap = 8;
      for (const s of [-1, 1]) {
        ctx.fillStyle = 'rgba(201,204,211,0.55)'; ctx.strokeStyle = D.metalDark; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(CX + s * gap, CY, DR, s > 0 ? -Math.PI / 2 : Math.PI / 2, s > 0 ? Math.PI / 2 : Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, DR, 0, Math.PI * 2); ctx.clip(); fieldMarks(ctx, CX - DR, CY - DR, 2 * DR, 2 * DR, -1, 50, 'rgba(29,43,216,0.22)'); ctx.restore();
      kit.txt(ctx, 'D₁', CX - DR + 40, CY - DR + 50, { size: 14, weight: 700, color: D.mute });
      kit.txt(ctx, 'D₂', CX + DR - 40, CY - DR + 50, { size: 14, weight: 700, color: D.mute });
      // spiral: half-turn j has radius ∝ √j
      const path: [number, number][] = [[CX, CY]];
      for (let j = 1; j <= k; j++) {
        const r = (DR - 14) * Math.sqrt(j / k), odd = j % 2 === 1, ox = odd ? CX + gap : CX - gap;
        for (let q = 0; q <= 24; q++) { const a = (odd ? Math.PI / 2 : -Math.PI / 2) - (q / 24) * Math.PI; path.push([ox + r * Math.cos(a), CY + r * Math.sin(a)]); }
      }
      ctx.strokeStyle = 'rgba(214,69,53,0.75)'; ctx.lineWidth = 1.8; ctx.beginPath();
      path.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      const idx = Math.floor((ph * 40) % path.length), [px, py] = path[idx];
      kit.circle(ctx, px, py, 5, D.red, null);
      kit.circle(ctx, CX, CY + DR + 34, 16, '#fff', D.line, 2);
      kit.txt(ctx, '~', CX, CY + DR + 39, { size: 18, weight: 700 });
      kit.line(ctx, CX - 16, CY + DR + 34, CX - 60, CY + DR + 34); kit.line(ctx, CX - 60, CY + DR + 34, CX - 60, CY + DR - 10);
      kit.line(ctx, CX + 16, CY + DR + 34, CX + 60, CY + DR + 34); kit.line(ctx, CX + 60, CY + DR + 34, CX + 60, CY + DR - 10);
      kit.txt(ctx, S.gen, CX + 80, CY + DR + 34, { size: 11, color: D.mute, align: 'left' });
      const lines = [
        `${p[c.lang]}: m = ${c.n(p.m * 1e27, 3)} · 10⁻²⁷ ${c.t('кг', 'kg')}, q = ${p.q > 1.7e-19 ? '2e' : 'e'}`,
        `B = ${c.n(B, 1)} ${S.T} (⊗), R = ${c.n(DEE_R, 1)} ${c.t('м', 'm')}, U = ${c.n(U / 1e3, 0)} ${S.kV}`,
        `Emax = ${c.n(maxEnergy(p.q, p.m, B) / MEV, 1)} ${c.t('МэВ', 'MeV')}`,
        S.shown(k, n),
      ];
      lines.forEach((s, i) => kit.txt(ctx, s, 520, 80 + i * 28, { size: 13, align: 'left', color: i === 3 ? D.mute : D.ink }));
    };

    c.loop((dt) => {
      ph += dt;
      st.begin();
      if (mode === 'ms') spectro(); else cyclo();
    });
    c.msg.say(c.t('Қоспаны таңдап, дақтар пластинкаға түсетіндей E мен B₂-ні орнатыңыз.', 'Choose a mixture and set E and B₂ so that the spots land on the plate.'));
  },
});
