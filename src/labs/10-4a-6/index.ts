/** 10.4A-6 Mass spectrograph (measure isotope masses from spots on a plate) and cyclotron (tune the generator to resonance, read its frequency and find q/m). */
import * as kit from '../../kit';
import { MIXES, PARTICLES, B1, DEE_R, MEV, selectorSpeed, spot, massFrom, cycFreq, maxEnergy, halfTurns, crossings, beamShare, qmFrom } from './physics';
import { fieldMarks, tag } from '../_lib/K-mag';
import { meter } from '../_lib/B-circuit';
import { generator } from '../_lib/L-osc';
import { zoom } from '../_lib/QA-A';
import { panel, axes, type Win, wx, wy } from '../_lib/QA-K';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Зарядталған бөлшектердің магнит өрісіндегі қозғалысының масс-спектрограф пен циклотронда қолданылуын зерттеу: изотоптардың массасын өлшеу, циклотрон генераторын резонансқа келтіріп, бөлшектің меншікті зарядын $q/m$ анықтау.',
    equipment: ['Масс-спектрограф моделі: иондар көзі, жылдамдық сүзгісі ($E$ және $B_1 = 0,1$ Тл), өрісі $B_2$ камера, фотопластинка және сызғыш', 'Циклотрон моделі: дуанттар радиусы $R = 0,5$ м, жиілігі дөрекі және дәл реттелетін жоғары жиілікті генератор, коллектор және оның тогын өлшейтін микроамперметр'],
    theory: [
      'Жылдамдық сүзгісінде (айқасқан электр және магнит өрістері) тек $qE = qvB_1$ шарты орындалатын иондар ғана түзу ұшып өтеді: $$v = E/{B_1}$$',
      'Өрісі $B_2$ камерада ион жарты шеңбер сызып, саңылаудан $x = 2r$ қашықтықта пластинкаға түседі: $$r = {m v}/{q B_2}$$ Бұдан ионның массасы $$m = {q B_2 x}/{2v}$$ Массасы үлкен изотоп алысырақ түседі.',
      'Циклотронда бөлшек дуанттар арасындағы саңылаудан әр өткенде $qU$ энергия алады. Айналу периоды жылдамдыққа тәуелсіз, сондықтан генератор жиілігі тұрақты болуы тиіс: $$f = {q B}/{2π m}$$ Жиілік дәл осы мәнге тең болғанда (резонанс) бөлшек дуант шетіне жетіп, коллекторға түседі. Жиілік сәл өзгеше болса, кернеу фазасы әр жарты айналымда ығысып, бөлшек тежеле бастайды да, шетке жетпейді.',
      'Резонанстық жиіліктен меншікті заряд табылады: $$q/m = {2π f}/B$$ Бөлшектің ең үлкен энергиясы: $$E_"max" = {(q B R)^2}/{2m}$$',
    ],
    steps: [
      '«Масс-спектрограф» режимінде қоспаны таңдаңыз. $E$ мен $B_2$-ні екі дақ та пластинкаға түсетіндей орнатыңыз.',
      'Екі дақтың саңылаудан қашықтығын $x_1$, $x_2$ ұлғайтқыштардан оқып, енгізіңіз де, кестеге жазыңыз. Изотоптардың массасы есептеледі.',
      '«Циклотрон» режимінде бөлшекті, индукцияны $B$ және кернеуді $U$ таңдаңыз. Генератор жиілігін алдымен «дөрекі», содан кейін «дәл» реттегішпен өзгертіп, коллектор тогы ең үлкен болатын жиілікті табыңыз. Төмендегі графикте ток пен жиіліктің байланысы көрінеді.',
      'Генератор таблосынан резонанстық жиілікті $f$ оқып, енгізіңіз де, кестеге жазыңыз. Әр бөлшек үшін $B$-ның $3$–$4$ мәнінде өлшеп, $f(B)$ графигін салыңыз. Кестедегі $q/m$ мәндерін салыстырыңыз.',
    ],
    questions: [
      'Неге жылдамдық сүзгісі барлық иондарды бірдей жылдамдықпен өткізеді?',
      'Изотоптардың дақтары арасындағы қашықтық неге тәуелді? Оны қалай үлкейтуге болады?',
      'Неге циклотронда генератор жиілігін бөлшек үдеген сайын өзгертудің қажеті жоқ? Жиілік резонанстан сәл ауытқығанда бөлшекке не болады? $U$ үлкен болғанда резонанс неге «кеңірек»?',
      'Өлшеулеріңізден $f(B)$ графиктері қандай болды? Неге дейтрон мен альфа-бөлшектің нүктелері дерлік бірдей сызықта жатыр?',
    ],
  },
  en: {
    aim: 'To study how the motion of charged particles in a magnetic field is used in the mass spectrograph and the cyclotron: to measure the masses of isotopes, and to tune a cyclotron generator to resonance and find the specific charge $q/m$ of a particle.',
    equipment: ['A mass spectrograph model: an ion source, a velocity selector ($E$ and $B_1 = 0.1$ T), a chamber with field $B_2$, a photographic plate and a scale', 'A cyclotron model: dees of radius $R = 0.5$ m, a high-frequency generator with coarse and fine tuning, a collector and a microammeter for its current'],
    theory: [
      'In a velocity selector (crossed electric and magnetic fields) only ions with $qE = qvB_1$ fly straight through: $$v = E/{B_1}$$',
      'In the chamber with field $B_2$ an ion moves on a semicircle and hits the plate at $x = 2r$ from the slit: $$r = {m v}/{q B_2}$$ so the mass of the ion is $$m = {q B_2 x}/{2v}$$ The heavier isotope lands farther away.',
      'In a cyclotron the particle gains energy $qU$ each time it crosses the gap between the dees. The period does not depend on the speed, so the generator frequency must stay constant: $$f = {q B}/{2π m}$$ Only at exactly this frequency (resonance) does the particle reach the edge of the dees and hit the collector. If the frequency is slightly off, the phase of the voltage shifts every half-turn, the particle starts to slow down and never reaches the edge.',
      'The resonance frequency gives the specific charge: $$q/m = {2π f}/B$$ The largest energy of the particle is $$E_"max" = {(q B R)^2}/{2m}$$',
    ],
    steps: [
      'In the "Mass spectrograph" mode choose a mixture. Set $E$ and $B_2$ so that both spots land on the plate.',
      'Read the distances of the two spots from the slit $x_1$, $x_2$ on the magnifiers, enter them and record them. The masses of the isotopes are worked out.',
      'In the "Cyclotron" mode choose a particle, the induction $B$ and the voltage $U$. Change the generator frequency, first with the "coarse" control and then with the "fine" one, to find the frequency at which the collector current is largest. The graph below shows the current against the frequency.',
      'Read the resonance frequency $f$ on the generator display, enter it and record it. For each particle measure at $3$–$4$ values of $B$ and plot $f(B)$. Compare the values of $q/m$ in the table.',
    ],
    questions: [
      'Why does the velocity selector let all ions through with the same speed?',
      'What does the distance between the spots of the isotopes depend on? How can it be made larger?',
      'Why does the generator frequency of a cyclotron not need to change as the particle speeds up? What happens to the particle when the frequency is slightly off resonance? Why is the resonance "wider" when $U$ is larger?',
      'What did your $f(B)$ graphs look like? Why do the points for the deuteron and the alpha particle lie almost on the same line?',
    ],
  },
};

const W = 900, H = 480, X0 = 110, PY = 150, PXC = 10, CX = 245, CY = 232, DR = 188, GAP = 8;
type Mode = 'ms' | 'cy';
const ISO = ['#2f6fdf', '#d9822b'], PCOL = ['#2f6fdf', '#2b8a3e', '#d9822b'];
const BW: Win = { x: 552, y: 266, w: 316, h: 160, x0: 0, x1: 1, y0: 0, y1: 10 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Масс-спектрограф немесе циклотрон моделі', mode: 'Режим', modes: { ms: 'Масс-спектрограф', cy: 'Циклотрон' }, mix: 'Иондар қоспасы', E: 'Электр өрісі E', B2: 'Камера өрісі B₂', x1: 'Бірінші дақ x₁', x2: 'Екінші дақ x₂', part: 'Бөлшек', B: 'Индукция B', U: 'Саңылаудағы кернеу U', fc: 'Генератор жиілігі (дөрекі)', ff: 'Жиілікті дәл реттеу', f: 'Резонанстық жиілік f', need: 'Мәндерді жазыңыз.', off: 'Дақ пластинкадан тыс. E немесе B₂-ні өзгертіңіз.', ok: 'Дұрыс!', bad: (a: string, b: string) => `Қате. x₁ = ${a} см, x₂ = ${b} см.`, notSet: 'Енгізген жиілік генератор таблосындағы мәнмен сәйкес емес.', badF: (v: string) => `Генератор резонансқа келтірілмеген: коллектор тогы аз. Резонанс f = ${v} МГц маңында.`, okF: 'Дұрыс: генератор резонансқа келтірілді!', src: 'Иондар көзі', plate: 'Фотопластинка', zoom: 'Ұлғайтқыш', gen: 'Генератор', coll: 'Коллектор', meterT: 'Коллектор тогы', every: (m: number) => `Суретте әр ${m}-ші айналым көрсетілген`, all: 'Суретте барлық айналымдар көрсетілген', reach: 'Иондар дуант шетіне жетіп, коллекторға түседі', lost: 'Иондар фазадан ауытқып, тежеледі де, шетке жетпейді', beam: 'Коллектор тогының генератор жиілігіне тәуелділігі', col1: { n: '№', mix: 'Қоспа', v: 'v, 10⁵ м/с', B: 'B₂, Тл', x1: 'x₁, см', x2: 'x₂, см', m1: 'm₁, u', m2: 'm₂, u', ch: 'Тексеру' }, col2: { n: '№', p: 'Бөлшек', B: 'B, Тл', U: 'U, кВ', f: 'f, МГц', qm: 'q/m = 2πf/B, 10⁷ Кл/кг', E: 'Emax, МэВ', k: 'Жарты айналым саны', ch: 'Тексеру' }, t1: 'Масс-спектрограф', t2: 'Циклотрон', chart: 'Циклотрон: резонанстық жиіліктің индукцияға тәуелділігі', cm: 'см', T: 'Тл', kV: 'кВ', kVm: 'кВ/м', MHz: 'МГц', kHz: 'кГц', uA: 'мкА', m: 'м', kg: 'кг' },
      { scene: 'A mass spectrograph or a cyclotron model', mode: 'Mode', modes: { ms: 'Mass spectrograph', cy: 'Cyclotron' }, mix: 'Ion mixture', E: 'Electric field E', B2: 'Chamber field B₂', x1: 'First spot x₁', x2: 'Second spot x₂', part: 'Particle', B: 'Induction B', U: 'Gap voltage U', fc: 'Generator frequency (coarse)', ff: 'Fine tuning', f: 'Resonance frequency f', need: 'Enter the values.', off: 'A spot is off the plate. Change E or B₂.', ok: 'Correct!', bad: (a: string, b: string) => `Wrong. x₁ = ${a} cm, x₂ = ${b} cm.`, notSet: 'The frequency you entered is not the one on the generator display.', badF: (v: string) => `The generator is not at resonance: the collector current is small. Resonance is near f = ${v} MHz.`, okF: 'Correct: the generator is at resonance!', src: 'Ion source', plate: 'Photographic plate', zoom: 'Magnifier', gen: 'Generator', coll: 'Collector', meterT: 'Collector current', every: (m: number) => `Every ${m}th turn is drawn`, all: 'All the turns are drawn', reach: 'The ions reach the edge of the dees and hit the collector', lost: 'The ions get out of step, slow down and never reach the edge', beam: 'Collector current against the generator frequency', col1: { n: 'No.', mix: 'Mixture', v: 'v, 10⁵ m/s', B: 'B₂, T', x1: 'x₁, cm', x2: 'x₂, cm', m1: 'm₁, u', m2: 'm₂, u', ch: 'Check' }, col2: { n: 'No.', p: 'Particle', B: 'B, T', U: 'U, kV', f: 'f, MHz', qm: 'q/m = 2πf/B, 10⁷ C/kg', E: 'Emax, MeV', k: 'Half-turns', ch: 'Check' }, t1: 'Mass spectrograph', t2: 'Cyclotron', chart: 'Cyclotron: resonance frequency against the induction', cm: 'cm', T: 'T', kV: 'kV', kVm: 'kV/m', MHz: 'MHz', kHz: 'kHz', uA: 'µA', m: 'm', kg: 'kg' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'ms', xi = 0, Ef = 20e3, B2 = 0.2, pi = 0, B = 1, U = 50e3, fCo = 12, fFi = 0, ph = 0, Ib = 0;
    const v = () => selectorSpeed(Ef), xs = () => MIXES[xi].m.map((m) => spot(m, v(), B2) * 100);
    const P = () => PARTICLES[pi];
    // ---------- mass spectrograph ----------
    const mS = c.select<Mode>({ label: S.mode, options: (['ms', 'cy'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'ms', onChange: (val) => { mode = val; g1.style.display = val === 'ms' ? '' : 'none'; g2.style.display = val === 'cy' ? '' : 'none'; ph = 0; } });
    const xS = c.select<string>({ label: S.mix, options: MIXES.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (val) => { xi = Number(val); clr(); } });
    const eS = c.slider({ label: S.E, unit: S.kVm, min: 10, max: 40, step: 2, value: 20, digits: 0, onInput: (val) => { Ef = val * 1e3; clr(); } });
    const bS2 = c.slider({ label: S.B2, unit: S.T, min: 0.1, max: 0.6, step: 0.02, value: 0.2, digits: 2, onInput: (val) => { B2 = val; clr(); } });
    const x1E = c.entry({ label: S.x1, unit: S.cm }), x2E = c.entry({ label: S.x2, unit: S.cm });
    const clr = () => { x1E.clear(); x2E.clear(); };
    type R1 = { mix: number; v: number; B: number; x1: number; x2: number; ok: boolean };
    const rec1 = c.button(c.w.record, () => {
      const t = xs();
      if (t[1] > 60) { c.msg.say(S.off); return; }
      const a = x1E.read(), b = x2E.read();
      if (a === null || b === null || a <= 0 || b <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - t[0]) <= 0.26 + kit.slack(t[0]) && Math.abs(b - t[1]) <= 0.26 + kit.slack(t[1]);
      t1.add({ mix: xi, v: v(), B: B2, x1: a, x2: b, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(t[0], 1), c.n(t[1], 1)));
      c.result({ mix: MIXES[xi].id, v_m_s: v(), B2_T: B2, x1_cm: a, x2_cm: b });
    }, 'pri');
    // ---------- cyclotron: tune the generator ----------
    const fSet = () => fCo + fFi / 1000; // MHz
    const fRes = () => cycFreq(P().q, P().m, B) / 1e6, nH = () => halfTurns(P().q, P().m, B, U);
    let rel = 0, path: number[] = [], seen: [number, number][] = [];
    const tune = () => {
      rel = beamShare(fSet(), fRes(), nH()); path = crossings(fSet(), fRes(), nH(), 0);
      const f = fSet();
      if (!seen.some((p) => Math.abs(p[0] - f) < 1e-6)) { seen.push([f, 8 * rel]); seen.sort((a, b) => a[0] - b[0]); if (seen.length > 600) seen.shift(); }
    };
    const fresh = () => { seen = []; fE.clear(); tune(); };
    const pS = c.select<string>({ label: S.part, options: PARTICLES.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (val) => { pi = Number(val); ph = 0; fresh(); } });
    const bS = c.slider({ label: S.B, unit: S.T, min: 0.5, max: 1.5, step: 0.1, value: 1, digits: 1, onInput: (val) => { B = val; fresh(); } });
    const uS = c.slider({ label: S.U, unit: S.kV, min: 50, max: 150, step: 10, value: 50, digits: 0, onInput: (val) => { U = val * 1e3; fresh(); } });
    const fcS = c.slider({ label: S.fc, unit: S.MHz, min: 1, max: 25, step: 0.1, value: 12, digits: 1, onInput: (val) => { fCo = val; tune(); } });
    const ffS = c.slider({ label: S.ff, unit: S.kHz, min: -100, max: 100, step: 1, value: 0, digits: 0, onInput: (val) => { fFi = val; tune(); } });
    const fE = c.entry({ label: S.f, unit: S.MHz });
    type R2 = { p: number; B: number; U: number; f: number; ok: boolean };
    const rec2 = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      if (Math.abs(a - fSet()) > 0.0006) { c.msg.say(S.notSet); return; }
      const ok = rel >= 0.5;
      t2.add({ p: pi, B, U, f: a, ok });
      series[pi].points.push([B, a]); series[pi].points.sort((p, q) => p[0] - q[0]);
      if (!theo[pi].points.length) theo[pi].points.push([0, 0], [1.6, cycFreq(P().q, P().m, 1.6) / 1e6]);
      chart.draw();
      c.msg.say(ok ? S.okF : S.badF(c.n(fRes(), 1)));
      c.result({ particle: P().id, B_T: B, U_kV: U / 1e3, f_MHz: a, q_m_C_kg: qmFrom(a * 1e6, B) });
    }, 'pri');
    const g1 = c.group(S.t1, xS.el, eS.el, bS2.el, x1E.el, x2E.el, c.acts(rec1));
    const g2 = c.group(S.t2, pS.el, bS.el, uS.el, fcS.el, ffS.el, fE.el, c.acts(rec2));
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
      { head: S.col2.U, cell: (r) => c.n(r.U / 1e3, 0) },
      { head: S.col2.f, cell: (r) => c.n(r.f, 3) },
      { head: S.col2.qm, cell: (r) => c.n(qmFrom(r.f * 1e6, r.B) / 1e7, 2) },
      { head: S.col2.E, cell: (r) => c.n(maxEnergy(PARTICLES[r.p].q, PARTICLES[r.p].m, r.B) / MEV, 1) },
      { head: S.col2.k, cell: (r) => String(halfTurns(PARTICLES[r.p].q, PARTICLES[r.p].m, r.B, r.U)) },
      { head: S.col2.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ], S.t2);
    const chart = c.chart({ title: S.chart, xLabel: c.t('B, Тл', 'B, T'), yLabel: c.t('f, МГц', 'f, MHz'), x: [0, 1.6], y: [0, 25], legend: true });
    const theo = PARTICLES.map((_, i) => chart.add({ name: '', color: PCOL[i], points: [], dash: [5, 4] }));
    const series = PARTICLES.map((p, i) => chart.add({ name: p[c.lang], color: PCOL[i], points: [], dots: true }));
    tune();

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
        zoom(ctx, [X - 26, PY - 30, 52, 34], [330 + i * 285, 22, 270, 84], platePic, `${S.zoom} ${i + 1}`);
      });
    };
    const cyclo = () => {
      const p = P(), n = nH(), k = path.length, okRun = path[k - 1] >= n;
      // dees in a field into the screen
      for (const s of [-1, 1]) {
        ctx.fillStyle = 'rgba(201,204,211,0.55)'; ctx.strokeStyle = D.metalDark; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(CX + s * GAP, CY, DR, s > 0 ? -Math.PI / 2 : Math.PI / 2, s > 0 ? Math.PI / 2 : Math.PI * 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, DR, 0, Math.PI * 2); ctx.clip(); fieldMarks(ctx, CX - DR, CY - DR, 2 * DR, 2 * DR, -1, 50, 'rgba(29,43,216,0.2)'); ctx.restore();
      kit.txt(ctx, 'D₁', CX - DR + 36, CY + DR - 40, { size: 14, weight: 700, color: D.mute });
      kit.txt(ctx, 'D₂', CX + DR - 36, CY + DR - 40, { size: 14, weight: 700, color: D.mute });
      // the ion's path: half-turn j has the radius for the energy it has gained so far
      const every = k <= 44 ? 1 : 2 * Math.ceil(k / 44);
      const pts: [number, number][] = [[CX, CY]];
      for (let j = 0; j < k; j++) {
        if (every > 1 && j % every > 1 && j < k - 2) continue;
        const r = (DR - 12) * Math.sqrt(path[j] / n), right = j % 2 === 0, ox = right ? CX + GAP : CX - GAP;
        for (let q = 0; q <= 20; q++) { const a = (right ? Math.PI / 2 : -Math.PI / 2) - (q / 20) * Math.PI; pts.push([ox + r * Math.cos(a), CY + r * Math.sin(a)]); }
      }
      const COL_X = CX + DR + 4, COL_Y = 40, RR = DR - 12, EXIT = -Math.PI / 4;
      if (okRun) {
        // last turns at the edge, then the deflector sends the ions out to the collector
        if ((k - 1) % 2 === 0) for (let q = 0; q <= 20; q++) { const a = -Math.PI / 2 - (q / 20) * Math.PI; pts.push([CX - GAP + RR * Math.cos(a), CY + RR * Math.sin(a)]); }
        for (let q = 0; q <= 15; q++) { const a = Math.PI / 2 - (q / 15) * (Math.PI / 2 - EXIT); pts.push([CX + GAP + RR * Math.cos(a), CY + RR * Math.sin(a)]); }
        pts.push([COL_X + 2, COL_Y + 26]);
      }
      ctx.strokeStyle = D.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(CX + GAP, CY, RR + 8, EXIT - 0.32, EXIT + 0.02); ctx.stroke();
      ctx.strokeStyle = 'rgba(214,69,53,0.75)'; ctx.lineWidth = 1.6; ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      const [px, py] = pts[Math.floor((ph * 60) % pts.length)];
      kit.circle(ctx, px, py, 5, D.red, null);
      // collector with a lead to the microammeter
      kit.box(ctx, COL_X - 8, COL_Y, 30, 30, '#c9a54a', D.ink, 3);
      kit.txt(ctx, S.coll, COL_X - 14, COL_Y + 15, { size: 11, color: D.mute, align: 'right' });
      kit.line(ctx, COL_X + 22, COL_Y + 15, 484, COL_Y + 15, D.ink, 1.6); kit.line(ctx, 484, COL_Y + 15, 484, 134, D.ink, 1.6); kit.line(ctx, 484, 134, 740, 134, D.ink, 1.6); kit.line(ctx, 740, 134, 740, 141, D.ink, 1.6);
      // generator feeding the dees
      const gy = CY + DR + 30;
      kit.circle(ctx, CX, gy, 15, '#fff', D.line, 2); kit.txt(ctx, '~', CX, gy + 3, { size: 18, weight: 700 });
      kit.line(ctx, CX - 15, gy, CX - 60, gy); kit.line(ctx, CX - 60, gy, CX - 60, CY + DR - 6);
      kit.line(ctx, CX + 15, gy, CX + 60, gy); kit.line(ctx, CX + 60, gy, CX + 60, CY + DR - 6);
      kit.txt(ctx, `U = ${c.n(U / 1e3, 0)} ${S.kV}`, CX + 72, gy, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, every > 1 ? S.every(every / 2) : S.all, 12, H - 12, { size: 11, align: 'left', color: D.mute });
      kit.txtWrap(ctx, okRun ? S.reach : S.lost, CX, 20, 420, { size: 12, color: okRun ? D.green : D.red, align: 'center' });
      // instruments: generator display, collector microammeter, info
      generator(ctx, 500, 14, 200, S.gen, c.n(fSet(), 3), S.MHz, fCo / 4 + fFi / 30);
      meter(ctx, { x: 716, y: 14, w: 170, h: 140 }, Ib, { max: 10, minor: 0.5, major: 2, digits: 0 }, { letter: S.uA, unit: S.uA, lang: c.lang });
      kit.txt(ctx, S.meterT, 801, 166, { size: 11, color: D.mute });
      kit.txt(ctx, `${p[c.lang]}: q = ${p.q > 1.7e-19 ? '2e' : 'e'}`, 500, 150, { size: 13, align: 'left' });
      kit.txt(ctx, `B = ${c.n(B, 1)} ${S.T} (⊗), R = ${c.n(DEE_R, 1)} ${S.m}`, 500, 172, { size: 13, align: 'left' });
      // collector current against frequency: the points the student has visited
      panel(ctx, 500, 214, 386, 258, S.beam);
      const fs = seen.map((q) => q[0]), lo = Math.min(...fs), hi = Math.max(...fs), mid = (lo + hi) / 2, half = Math.max(0.05, (hi - lo) / 2 * 1.08);
      const win: Win = { ...BW, x0: mid - half, x1: mid + half };
      axes(ctx, win, { xl: `f, ${S.MHz}`, yl: `I, ${S.uA}`, lang: c.lang, dy: 2 });
      ctx.save(); ctx.beginPath(); ctx.rect(win.x, win.y - 4, win.w, win.h + 8); ctx.clip();
      ctx.strokeStyle = 'rgba(47,111,223,0.5)'; ctx.lineWidth = 1.2; ctx.beginPath();
      seen.forEach(([f, I], i) => (i ? ctx.lineTo(wx(win, f), wy(win, I)) : ctx.moveTo(wx(win, f), wy(win, I)))); ctx.stroke();
      for (const [f, I] of seen) kit.circle(ctx, wx(win, f), wy(win, I), 2.5, '#2f6fdf', null);
      kit.circle(ctx, wx(win, fSet()), wy(win, 8 * rel), 5, D.red, '#fff', 1.5);
      ctx.restore();
    };

    c.view3d(() => ({ mode, mix: MIXES[xi], Ef, B2, xs: xs(), P: P(), B, U, f: fSet(), fr: fRes(), nH: nH(), Ib }));
    c.loop((dt) => {
      ph += dt;
      Ib += (8 * rel - Ib) * Math.min(1, dt * 6);
      st.begin();
      if (mode === 'ms') spectro(); else cyclo();
    });
    c.msg.say(c.t('Қоспаны таңдап, дақтар пластинкаға түсетіндей E мен B₂-ні орнатыңыз.', 'Choose a mixture and set E and B₂ so that the spots land on the plate.'));
  },
});
