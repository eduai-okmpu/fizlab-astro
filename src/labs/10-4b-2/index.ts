/** 10.4B-2 Lenz's rule: a magnet falls through tubes of different metals; time the fall between two light gates, see the coil current change sign, and find the braking coefficient k = mg/v. */
import * as kit from '../../kit';
import { TUBES, H_TUBE, M_MAG, G, R_LOOP, SIGMA_CU, braking, terminal, speedAt, fallen, fallTime, coilEmf, brakingFrom } from './physics';
import { dial, wire } from '../_lib/B-circuit';
import { panel, ringCurrent, timerBox, axes, plotPts, cylMagnet, type Win } from '../_lib/QA-K';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ленц ережесін тексеру: металл құбырдың ішімен құлаған магниттің тежелуін өлшеу және катушкадағы индукциялық токтың бағытын анықтау.',
    equipment: ['Ұзындығы $1$ м-ден асатын мыс, алюминий, жез, тот баспайтын болат, тілігі бар мыс және пластик құбырлар', 'Неодим магнит (цилиндр, $m = 10,2$ г)', 'Арақашықтығы $h = 1,00$ м екі фотодатчик және электрондық секундомер', 'Құбырдың ортасына кигізілген катушка ($200$ орам) және центрі нөлдік гальванометр'],
    theory: [
      'Ленц ережесі: индукциялық токтың магнит өрісі осы токты тудырған магнит ағынының өзгерісіне қарсы әрекет етеді: $$ε_i = -{ΔΦ}/{Δt}$$',
      'Магнит металл құбырдың ішімен құлағанда құбыр қабырғасында сақина тәрізді құйынды токтар пайда болады. Магниттің астындағы сақиналар оны тебеді, үстіндегілері тартады: екеуі де қозғалысқа қарсы әрекет етеді. Тежеу күші жылдамдыққа пропорционал: $F = kv$, ал $k$ коэффициенті құбыр материалының меншікті электр өткізгіштігіне $σ$ және қабырғаның қалыңдығына $d$ пропорционал.',
      'Жылдамдық тез тұрақталады: $kv = mg$. Сонда магнит бірқалыпты құлайды, және $$v = h/t, k = {mg}/v = {mgt}/h$$',
      'Магнит катушкаға жақындағанда катушка арқылы өтетін ағын артады, алыстағанда кемиді, сондықтан гальванометр тілі алдымен бір жаққа, сосын екінші жаққа ауытқиды. Магнит жақындағанда катушканың жоғарғы беті магниттің төменгі полюсімен аттас полюске айналады.',
    ],
    steps: [
      '«Мыс» құбырын, $d = 1,5$ мм қалыңдықты және «N полюсі төменде» күйін таңдаңыз. «Жіберу» батырмасын басып, магниттің құлауын, құйынды токтарды және гальванометрді бақылаңыз.',
      'Магнит төменгі фотодатчиктен өткенде секундомерден уақытты $t$ оқып, енгізіңіз. $i(t)$ графигінен гальванометрдің алғашқы ауытқу таңбасын ($+$ немесе $−$) таңдап, «Кестеге жазу» батырмасын басыңыз.',
      'Магнитті аударып («S полюсі төменде»), тәжірибені қайталаңыз. Уақыт пен ауытқу таңбасы өзгерді ме?',
      'Басқа құбырлар мен қалыңдықтар үшін кемінде $6$ өлшеу жасаңыз. $k(σd)$ графигіндегі нүктелерді теориялық түзумен салыстырыңыз.',
    ],
    questions: [
      'Неге магнит мыс құбырда баяу, ал пластик құбырда еркін құлайды? Өз өлшеген уақыттарыңызды келтіріңіз.',
      'Гальванометрдің алғашқы ауытқу таңбасы магниттің қай полюсі төменде екеніне қалай тәуелді? Ленц ережесімен түсіндіріңіз: магнит жақындағанда катушканың жоғарғы бетінде қай полюс пайда болды?',
      'Құлау уақыты магниттің қай полюсі төменде екеніне тәуелді ме? Неге?',
      'Неге тілігі бар мыс құбырдың нүктесі түзуден алыс жатыр? Мыс құбырда магниттің потенциалдық энергиясы неге айналады?',
    ],
  },
  en: {
    aim: 'To test Lenz’s rule: to measure how a metal tube brakes a magnet falling through it, and to find the direction of the current induced in a coil.',
    equipment: ['Tubes more than $1$ m long: copper, aluminium, brass, stainless steel, copper with a lengthwise slit, and plastic', 'A neodymium magnet (a cylinder, $m = 10.2$ g)', 'Two light gates $h = 1.00$ m apart and an electronic stopwatch', 'A coil ($200$ turns) round the middle of the tube and a centre-zero galvanometer'],
    theory: [
      'Lenz’s rule: the magnetic field of the induced current opposes the change of magnetic flux that causes it: $$ε_i = -{ΔΦ}/{Δt}$$',
      'When a magnet falls through a metal tube, ring-shaped eddy currents are induced in the wall. The rings below the magnet repel it and the rings above attract it: both act against the motion. The braking force is proportional to the speed, $F = kv$, and the coefficient $k$ is proportional to the electrical conductivity $σ$ of the metal and to the wall thickness $d$.',
      'The speed soon becomes steady, when $kv = mg$. Then the magnet falls uniformly, and $$v = h/t, k = {mg}/v = {mgt}/h$$',
      'As the magnet approaches the coil the flux through it grows, and as it leaves the flux falls, so the galvanometer needle swings first one way and then the other. While the magnet approaches, the upper face of the coil becomes a pole like the lower pole of the magnet.',
    ],
    steps: [
      'Choose the copper tube, $d = 1.5$ mm and "N pole down". Press "Start the drop" and watch the magnet fall, the eddy currents and the galvanometer.',
      'When the magnet passes the lower light gate, read the time $t$ on the stopwatch and enter it. From the $i(t)$ graph choose the sign ($+$ or $−$) of the first swing of the galvanometer and press "Record in the table".',
      'Turn the magnet over ("S pole down") and repeat. Did the time change? Did the sign of the swing change?',
      'Make at least $6$ runs with other tubes and thicknesses. Compare the points on the $k(σd)$ graph with the theoretical line.',
    ],
    questions: [
      'Why does the magnet fall slowly in the copper tube and freely in the plastic one? Quote the times you measured.',
      'How does the sign of the first swing depend on which pole of the magnet is down? Explain with Lenz’s rule which pole appeared on the upper face of the coil as the magnet approached.',
      'Does the fall time depend on which pole is down? Why?',
      'Why does the point for the slit copper tube lie far from the line? In the copper tube, what does the magnet’s potential energy turn into?',
    ],
  },
};

const W = 900, H = 470, TX = 150, TW = 46, GT = 56, GB = 436, PXM = (GB - GT) / H_TUBE, YC = GT + PXM * 0.5, STOP = 1.03;
const GAL = { x: 250, y: 16, w: 200, h: 168 };
const LOG: Win = { x: 298, y: 252, w: 340, h: 168, x0: 0, x1: 1, y0: -1, y1: 1 };
const RANGES = [0.2, 0.5, 1, 2, 5, 10];
const SLOPE = ((M_MAG * G) / 0.12) / (SIGMA_CU * 1.5e-3); // N·s/m per siemens of σd
type Row = { tube: number; d: number; nd: boolean; t: number; sign: string; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тік құбыр, ішімен құлайтын магнит, екі фотодатчик, секундомер, құбырдың ортасындағы катушка, гальванометр, ток графигі және құйынды токтардың үлкейтілген суреті', tube: 'Құбыр', d: 'Қабырғаның қалыңдығы d', pole: 'Магниттің орналасуы', poles: ['N полюсі төменде', 'S полюсі төменде'], go: 'Жіберу', t: 'Құлау уақыты t', sw: 'Гальванометрдің алғашқы ауытқуы', sws: ['таңдаңыз', '+', '−'], need: 'Уақытты енгізіп, ауытқу таңбасын таңдаңыз.', notyet: 'Алдымен магнитті жіберіп, оның төменгі фотодатчиктен өтуін күтіңіз.', ok: 'Дұрыс!', bad: (t: string, s: string) => `Қате. t = ${t} с, алғашқы ауытқу: ${s}.`, done: 'Магнит төменгі фотодатчиктен өтті. Секундомерден уақытты оқыңыз.', timer: 'Секундомер (фотодатчиктер)', gal: 'Гальванометр', log: 'Катушкадағы ток i(t)', zoomT: 'Құйынды токтар (үлкейтілген)', coil: 'катушка', rep: 'тебеді', att: 'тартады', none: 'Құбыр ток өткізбейді: құйынды ток жоқ', slit: 'Тілік сақина токтарын үзеді', ready: 'Магнит жіберуге дайын', col: { n: '№', tube: 'Құбыр', d: 'd, мм', p: 'Төменгі полюс', t: 't, с', v: 'v = h/t, м/с', k: 'k = mgt/h, Н·с/м', s: 'Ауытқу', ch: 'Тексеру' }, chart: 'Тежеу коэффициентінің σd көбейтіндісіне тәуелділігі', theo: 'теория', s: 'с', mm: 'мм', ms: 'м/с', mA: 'мА', g: 'г', m: 'м', kSx: 'σd, кСм', ky: 'k, Н·с/м' },
      { scene: 'An upright tube with a magnet falling through it, two light gates, a stopwatch, a coil round the middle of the tube, a galvanometer, a current graph and a magnified view of the eddy currents', tube: 'Tube', d: 'Wall thickness d', pole: 'Magnet position', poles: ['N pole down', 'S pole down'], go: 'Start the drop', t: 'Fall time t', sw: 'First swing of the galvanometer', sws: ['choose', '+', '−'], need: 'Enter the time and choose the sign of the swing.', notyet: 'First drop the magnet and wait until it passes the lower light gate.', ok: 'Correct!', bad: (t: string, s: string) => `Wrong. t = ${t} s, first swing: ${s}.`, done: 'The magnet has passed the lower light gate. Read the time on the stopwatch.', timer: 'Stopwatch (light gates)', gal: 'Galvanometer', log: 'Current in the coil i(t)', zoomT: 'Eddy currents (magnified)', coil: 'coil', rep: 'repel', att: 'attract', none: 'The tube does not conduct: no eddy currents', slit: 'The slit breaks the current rings', ready: 'The magnet is ready to drop', col: { n: 'No.', tube: 'Tube', d: 'd, mm', p: 'Lower pole', t: 't, s', v: 'v = h/t, m/s', k: 'k = mgt/h, N·s/m', s: 'Swing', ch: 'Check' }, chart: 'Braking coefficient against the product σd', theo: 'theory', s: 's', mm: 'mm', ms: 'm/s', mA: 'mA', g: 'g', m: 'm', kSx: 'σd, kS', ky: 'k, N·s/m' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ti = 0, d = 1.5, nd = true, state: 'idle' | 'run' | 'done' = 'idle', t = 0, gi = 0, scroll = 0;
    const tube = () => TUBES[ti];
    const k = () => braking(tube(), d * 1e-3), vt = () => terminal(k());
    let T = fallTime(vt());
    const iAt = (q: number) => (coilEmf(fallen(q, vt()) - 0.5, speedAt(q, vt()), nd) / R_LOOP) * 1000; // mA
    const pickRange = () => { const p = Math.abs(iAt(fallTime(vt(), 0.5 - 0.0045))); return RANGES.find((r) => r >= p * 1.15) ?? 10; };
    let range = pickRange();
    const reset = () => { state = 'idle'; t = 0; gi = 0; T = fallTime(vt()); range = pickRange(); tE.clear(); };
    const tS = c.select<string>({ label: S.tube, options: TUBES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (v) => { ti = Number(v); reset(); } });
    const dS = c.slider({ label: S.d, unit: S.mm, min: 1, max: 3, step: 0.5, value: 1.5, digits: 1, onInput: (v) => { d = v; reset(); } });
    const pS = c.select<string>({ label: S.pole, options: S.poles.map((p, i) => ({ value: String(i), text: p })), value: '0', onChange: (v) => { nd = v === '0'; reset(); } });
    const goB = c.button(S.go, () => { reset(); state = 'run'; }, 'pri');
    const backB = c.button(c.w.reset, reset, 'ghost');
    const tE = c.entry({ label: S.t, unit: S.s });
    const sS = c.select<string>({ label: S.sw, options: S.sws.map((s, i) => ({ value: String(i), text: s })), value: '0', onChange: () => {} });
    const recB = c.button(c.w.record, () => {
      if (state !== 'done') { c.msg.say(S.notyet); return; }
      const a = tE.read(), sg = Number(sS.value);
      if (a === null || a <= 0 || sg === 0) { c.msg.say(S.need); return; }
      const shown = Math.round(T * 100) / 100, sign = nd ? '+' : '−';
      const ok = Math.abs(a - shown) <= 0.006 + kit.slack(shown) && S.sws[sg] === sign;
      table.add({ tube: ti, d, nd, t: a, sign: S.sws[sg], ok });
      dots[ti].points.push([(tube().sigma * d * 1e-3) / 1000, brakingFrom(a)]); dots[ti].points.sort((p, q) => p[0] - q[0]);
      if (!theo.points.length) theo.points.push([0, 0], [180, SLOPE * 180e3]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(shown, 2), sign));
      c.result({ tube: tube().id, d_mm: d, lower_pole: nd ? 'N' : 'S', t_s: a, v_m_s: H_TUBE / a, k_Ns_m: brakingFrom(a) });
    }, 'pri');
    c.panel(c.group('', tS.el, dS.el, pS.el, c.acts(goB, backB)), c.group('', tE.el, sS.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.tube, cell: (r) => TUBES[r.tube][c.lang] },
      { head: S.col.d, cell: (r) => c.n(r.d, 1) },
      { head: S.col.p, cell: (r) => (r.nd ? 'N' : 'S') },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.v, cell: (r) => c.n(H_TUBE / r.t, 3) },
      { head: S.col.k, cell: (r) => c.n(brakingFrom(r.t), 3) },
      { head: S.col.s, cell: (r) => r.sign },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.kSx, yLabel: S.ky, x: [0, 180], y: [0, 1.8], legend: true });
    const theo = chart.add({ name: S.theo, color: D.mute, points: [], dash: [5, 4] });
    const dots = TUBES.map((q) => chart.add({ name: q[c.lang], color: q.id === 'pvc' ? '#7a8ca3' : q.id === 'slit' ? D.violet : q.color, points: [], dots: true }));

    // ---------- drawing ----------
    const tubeWall = (x0: number, w: number, y0: number, y1: number, inner: number) => {
      const q = tube();
      kit.box(ctx, x0, y0, w, y1 - y0, q.id === 'pvc' ? 'rgba(214,224,236,0.7)' : q.color, D.line, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(x0 + inner, y0 + 1, w - 2 * inner, y1 - y0 - 2); // cut-away: the inside
      if (q.id === 'slit') kit.line(ctx, x0 + w / 2, y0, x0 + w / 2, y1, D.ink, 1.3, [6, 3]);
    };
    const gate = (y: number, n: number, on: boolean) => {
      kit.box(ctx, TX - TW / 2 - 20, y - 9, 14, 18, '#2f3440', D.ink, 3);
      kit.box(ctx, TX + TW / 2 + 6, y - 9, 14, 18, '#2f3440', D.ink, 3);
      kit.line(ctx, TX - TW / 2 - 6, y, TX + TW / 2 + 6, y, on ? 'rgba(214,69,53,0.95)' : 'rgba(214,69,53,0.5)', on ? 2.2 : 1.2, [4, 3]);
      kit.txt(ctx, String(n), TX - TW / 2 - 30, y, { size: 11, weight: 700, color: D.mute });
    };
    const coilPic = (back: boolean) => {
      ctx.strokeStyle = back ? '#8a4a16' : '#b5651d'; ctx.lineWidth = 2.6;
      for (let j = 0; j < 7; j++) {
        ctx.beginPath(); ctx.ellipse(TX, YC - 15 + j * 5, TW / 2 + 9, 5, 0, back ? Math.PI : 0, back ? 2 * Math.PI : Math.PI); ctx.stroke();
      }
    };
    /** Eddy-current rings round the magnet at (x, y): below it they repel (upper face like its lower pole), above it they attract. */
    const eddy = (x: number, y: number, amp: number, r: number, gap: number, lw: number) => {
      if (tube().id === 'pvc' || amp < 0.02) return;
      const below: 1 | -1 = nd ? 1 : -1, slit = tube().id === 'slit';
      for (const [dy, dir] of [[1, below], [1.75, below], [-1, -below], [-1.75, -below]] as [number, 1 | -1][]) {
        if (slit) { ctx.save(); ctx.setLineDash([lw * 3, lw * 3]); }
        ringCurrent(ctx, x, y + dy * gap, r, r * 0.26, dir, amp * (Math.abs(dy) > 1.5 ? 0.45 : 1), D.red, lw);
        if (slit) ctx.restore();
      }
    };

    let said = false;
    c.view3d(() => ({ tube: tube(), d, state, t, vt: vt(), T, i: iAt }));
    c.loop((dt) => {
      if (state === 'run') { t += dt; if (fallen(t, vt()) >= STOP) state = 'done'; }
      if (state === 'done' && !said) { said = true; c.msg.say(S.done); }
      if (state !== 'done') said = false;
      const x = state === 'idle' ? 0 : Math.min(STOP, fallen(t, vt()));
      const moving = state === 'run', v = moving ? speedAt(t, vt()) : 0;
      const amp = moving ? Math.min(1, (k() * v) / (M_MAG * G)) : 0;
      // galvanometer: mean current over the last frame (a quick pass gives only a short kick)
      let mean = 0;
      if (moving) { for (let j = 0; j < 12; j++) mean += iAt(Math.max(0, t - (dt * j) / 12)); mean /= 12; }
      gi += (mean - gi) * Math.min(1, dt * 25);
      scroll = (scroll + Math.min(v, 3) * dt * 160) % 40;
      st.begin();
      // tube, gates, coil, magnet
      kit.box(ctx, TX - 50, 452, 100, 10, D.table, D.line, 2);
      coilPic(true);
      tubeWall(TX - TW / 2, TW, 22, 452, 6);
      const my = GT + x * PXM;
      eddy(TX, my, amp, TW / 2 + 1, 26, 2);
      cylMagnet(ctx, TX, my, 30, 24, nd, 10);
      coilPic(false);
      gate(GT, 1, x < 0.03);
      gate(GB, 2, Math.abs(x - 1) < 0.03);
      kit.txt(ctx, S.coil, TX - TW / 2 - 14, YC, { size: 11, color: '#9b5a1f', align: 'right' });
      // height between the gates
      kit.arrow(ctx, 40, (GT + GB) / 2, 40, GT, D.mute, 1.4, 7); kit.arrow(ctx, 40, (GT + GB) / 2, 40, GB, D.mute, 1.4, 7);
      kit.line(ctx, 32, GT, TX - TW / 2 - 22, GT, D.mute, 1, [3, 3]); kit.line(ctx, 32, GB, TX - TW / 2 - 22, GB, D.mute, 1, [3, 3]);
      kit.txt(ctx, `h = ${c.n(H_TUBE, 2)} ${S.m}`, 44, YC + 70, { size: 12, bg: '#fff' });
      // cables: light gates → stopwatch, coil → galvanometer
      wire(ctx, [[TX + TW / 2 + 20, GT], [232, GT], [232, 8], [668, 8], [668, 60], [658, 60]], '#6f7580', 1.6);
      wire(ctx, [[TX + TW / 2 + 20, GB], [232, GB], [232, 462], [668, 462], [668, 90], [658, 90]], '#6f7580', 1.6);
      wire(ctx, [[TX + TW / 2 + 9, YC - 13], [212, YC - 13], [212, 196], [274, 196], [274, GAL.y + GAL.h - 13]]);
      wire(ctx, [[TX + TW / 2 + 9, YC + 15], [220, YC + 15], [220, 204], [426, 204], [426, GAL.y + GAL.h - 13]]);
      // galvanometer
      dial(ctx, GAL, Math.max(-range * 1.05, Math.min(range * 1.05, gi)), { min: -range, max: range, minor: range / 10, major: range / 2, digits: 2 }, { letter: c.t('Г', 'G'), unit: S.mA, lang: c.lang, title: S.gal });
      for (const X of [274, 426]) kit.circle(ctx, X, GAL.y + GAL.h - 13, 5, '#c9ccd3', D.ink, 1.2);
      // stopwatch
      const shownT = state === 'idle' ? 0 : t >= T ? Math.round(T * 100) / 100 : t;
      timerBox(ctx, 478, 24, 180, S.timer, c.n(shownT, 2), S.s, moving && t < T);
      kit.txt(ctx, `${tube()[c.lang]}, d = ${c.n(d, 1)} ${S.mm}`, 568, 138, { size: 12 });
      kit.txt(ctx, `m = ${c.n(M_MAG * 1000, 1)} ${S.g}`, 568, 158, { size: 12, color: D.mute });
      kit.txt(ctx, state === 'idle' ? S.ready : `v = ${c.n(v, 2)} ${S.ms}`, 568, 178, { size: 12, color: state === 'idle' ? D.mute : D.ac });
      // data logger: the coil current against time, drawn as far as the run has got
      panel(ctx, 250, 214, 408, 240, S.log);
      const win: Win = { ...LOG, x1: Math.max(0.5, T * 1.06), y0: -range, y1: range };
      axes(ctx, win, { xl: `t, ${S.s}`, yl: `i, ${S.mA}`, lang: c.lang, dy: range / 2 });
      if (state !== 'idle') {
        const tc = fallTime(vt(), 0.5), w = 0.072 / Math.max(0.05, speedAt(tc, vt())), end = Math.min(t, T);
        const pts: [number, number][] = [];
        const add = (a: number, b: number, n: number) => { for (let j = 0; j <= n; j++) { const q = a + ((b - a) * j) / n; if (q <= end) pts.push([q, iAt(q)]); } };
        add(0, Math.max(0, tc - w), 80); add(Math.max(0, tc - w), tc + w, 400); add(tc + w, T, 80);
        plotPts(ctx, win, pts, D.green, 2);
      }
      // magnified view of the eddy currents round the magnet (the tube slides up past it)
      panel(ctx, 680, 16, 204, 438, S.zoomT);
      const ZX = 782, ZY = 230, ZW = 92;
      ctx.save(); ctx.beginPath(); ctx.rect(684, 40, 196, 344); ctx.clip();
      tubeWall(ZX - ZW / 2, ZW, 20, 400, 11);
      ctx.strokeStyle = 'rgba(60,64,72,0.35)'; ctx.lineWidth = 1;
      for (let y = 20 - scroll; y < 420; y += 40) { ctx.beginPath(); ctx.moveTo(ZX - ZW / 2, y); ctx.lineTo(ZX - ZW / 2 + 11, y); ctx.moveTo(ZX + ZW / 2 - 11, y); ctx.lineTo(ZX + ZW / 2, y); ctx.stroke(); }
      eddy(ZX, ZY, amp, ZW / 2 + 2, 52, 3);
      cylMagnet(ctx, ZX, ZY, 60, 48, nd, 16);
      ctx.restore();
      const q = tube();
      if (q.id === 'pvc') kit.txtWrap(ctx, S.none, ZX, 404, 184, { size: 11, color: D.mute, align: 'center' });
      else if (q.id === 'slit') kit.txtWrap(ctx, S.slit, ZX, 404, 184, { size: 11, color: D.mute, align: 'center' });
      if (amp > 0.05 && q.id !== 'pvc') {
        kit.txt(ctx, S.rep, 832, ZY + 72, { size: 11, color: D.red, align: 'left' });
        kit.txt(ctx, S.att, 832, ZY - 72, { size: 11, color: D.red, align: 'left' });
      }
      // forces on the magnet: its weight and the braking force
      if (moving) {
        kit.arrow(ctx, ZX - 14, ZY + 6, ZX - 14, ZY + 76, D.ink, 2.6, 10);
        kit.txt(ctx, 'mg', ZX - 20, ZY + 36, { size: 12, weight: 700, align: 'right', bg: 'rgba(255,255,255,0.9)' });
        if (amp > 0.02) {
          kit.arrow(ctx, ZX + 14, ZY - 6, ZX + 14, ZY - 6 - 70 * amp, D.ac, 2.6, 10);
          kit.txt(ctx, 'F = kv', ZX + 20, ZY - 34, { size: 12, weight: 700, color: D.ac, align: 'left', bg: 'rgba(255,255,255,0.9)' });
        }
        kit.txt(ctx, `v = ${c.n(v, 2)} ${S.ms}`, ZX, 432, { size: 12, color: D.ac });
      }
    });
    c.msg.say(c.t('Құбырды таңдап, «Жіберу» батырмасын басыңыз. Магнит төменгі фотодатчиктен өткенде уақытты оқыңыз.', 'Choose a tube and press "Start the drop". Read the time when the magnet passes the lower light gate.'));
  },
});
