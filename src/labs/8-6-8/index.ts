/** 8.6-8 A DC motor: a coil between magnet poles, a commutator and brushes; speed against voltage. */
import * as kit from '../../kit';
import { R, SIDE, step, current, revs } from './physics';
import * as Bc from '../_lib/B-circuit';
import { meterZ } from '../_lib/QA-J';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрақты ток электр қозғалтқышының құрылысы мен жұмыс істеу принципін зерттеу, коллектордың рөлін анықтау және айналу жиілігінің кернеуге тәуелділігін өлшеу.',
    equipment: ['Электр қозғалтқыштың моделі (якорь-рамка, коллектор, щеткалар)', 'Тұрақты магниттер', 'Реттелетін ток көзі ($0–6$ В)', 'Амперметр', 'Тахометр (айн/с)'],
    theory: [
      'Магнит өрісіндегі тогы бар өткізгішке Ампер күші әсер етеді: $$F = N B I l$$ мұндағы $N$ — орам саны, $l$ — рамка қабырғасының ұзындығы. Рамканың қарама-қарсы қабырғаларына әсер ететін күштер қарама-қарсы бағытталған, сондықтан рамканы айналдыратын күш моменті пайда болады: $M = N B I S "cos" θ$.',
      'Рамка жазықтығы өріске перпендикуляр болғанда ($θ = 90°$) күш моменті нөлге тең. Осы сәтте коллектор (екі жарты сақина) рамкадағы токтың бағытын өзгертеді, сондықтан рамка бір бағытта айнала береді.',
      'Айналған рамкада индукцияның ЭҚК-і пайда болады. Ол ток көзінің кернеуіне қарсы бағытталып, токты азайтады. Сондықтан қозғалтқыш жылдам айналғанда ток кемиді. Айналу жиілігі $n$ кернеу артқанда өседі.',
    ],
    steps: [
      'Коллекторы бар қозғалтқышты таңдап, кернеуді $U = 3$ В етіп қойыңыз. Рамканың айналғанын, токтың бағыты мен Ампер күштерін (жоғарыдан көрініс) бақылаңыз.',
      'Тахометр тілі тұрақталғанда айналу жиілігін $n$ ұлғайтқыш арқылы оқып (бөлік құны $0,1$ айн/с), кестеге жазыңыз.',
      'Кернеуді $1$ В-тан $6$ В-қа дейін өзгертіп, өлшеуді қайталаңыз. Орам саны мен магнитті ауыстырып көріңіз. $n(U)$ графигін салыңыз.',
      '«Сырғанау сақиналары» (коллекторсыз) нұсқасын таңдап, рамканың неге айналмай, тербеліп тоқтайтынын түсіндіріңіз.',
    ],
    questions: [
      'Коллектор не үшін қажет? Онсыз рамка қалай қозғалады?',
      'Рамка қай күйде тұрғанда күш моменті ең үлкен, қай күйде нөлге тең?',
      'Айналу жиілігі кернеуге, орам санына және магнит өрісіне қалай тәуелді?',
      'Неге қозғалтқыш іске қосылған сәтте ток ең үлкен болады?',
    ],
  },
  en: {
    aim: 'To study how a DC electric motor is built and works, to find the role of the commutator and to measure how the speed of rotation depends on the voltage.',
    equipment: ['A model electric motor (coil on a rotor, commutator, brushes)', 'Permanent magnets', 'An adjustable power supply ($0–6$ V)', 'An ammeter', 'A tachometer (rev/s)'],
    theory: [
      'A current-carrying wire in a magnetic field feels the Ampère force: $$F = N B I l$$ where $N$ is the number of turns and $l$ is the length of a side of the coil. The forces on opposite sides point in opposite directions, so they turn the coil with a torque $M = N B I S "cos" θ$.',
      'When the plane of the coil is at right angles to the field ($θ = 90°$) the torque is zero. Just then the commutator (two half-rings) reverses the current in the coil, so the coil keeps turning the same way.',
      'A turning coil produces a back EMF that opposes the supply and reduces the current. That is why the current falls as the motor speeds up. The speed $n$ grows with the voltage.',
    ],
    steps: [
      'Choose the motor with a commutator and set $U = 3$ V. Watch the coil turn, the direction of the current and the Ampère forces (view from above).',
      'When the tachometer needle settles, read the speed $n$ in the magnifier (one division is $0.1$ rev/s) and enter it.',
      'Change the voltage from $1$ V to $6$ V and repeat. Try other numbers of turns and another magnet. Plot $n(U)$.',
      'Choose "Slip rings" (no commutator) and explain why the coil only rocks and stops instead of turning.',
    ],
    questions: [
      'What is the commutator for? How does the coil move without it?',
      'In which position of the coil is the torque largest, and in which is it zero?',
      'How does the speed depend on the voltage, the number of turns and the magnetic field?',
      'Why is the current largest at the moment the motor is switched on?',
    ],
  },
};

const W = 900, H = 480, AX = 230, TOP = 95, BOT = 255, HW = 60, TX = 560, TY = 150, TR = 58;
const TACH: Bc.MeterGeo = { x: 700, y: 34, w: 188, h: 150 }, AMM: Bc.MeterGeo = { x: 700, y: 318, w: 188, h: 132 };
const NS = [50, 100, 200], BS = [0.1, 0.2, 0.4], COLS = ['#2f6fdf', '#2b8a3e', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Магнит полюстерінің арасындағы рамка, коллектор, щеткалар, ток көзі, тахометр және амперметр', U: 'Кернеу U', N: 'Орам саны N', mag: 'Магнит', mags: ['Әлсіз (0,1 Тл)', 'Орташа (0,2 Тл)', 'Күшті (0,4 Тл)'], kind: 'Қозғалтқыш', kinds: { com: 'Коллекторы бар', ring: 'Сырғанау сақиналары (коллекторсыз)' }, push: 'Рамканы итеру', stop: 'Тоқтату', n: 'Айналу жиілігі n', need: 'Тахометр көрсетуін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. n = ${v} айн/с.`, ring: 'Коллекторсыз рамка айналмайды: тек тербеліп тоқтайды. Тахометр бұл жерде қажет емес.', front: 'Алдынан көрініс', top: 'Жоғарыдан көрініс', tach: 'Тахометр', amm: 'Амперметр', zoom: 'Ұлғайтқыш', unit: 'айн/с', dead: 'Рамка «өлі нүктеде» тұр: күш моменті нөл. Итеріп жіберіңіз.', col: { n: '№', U: 'U, В', N: 'N', B: 'B, Тл', r: 'n, айн/с', ch: 'Тексеру' }, chart: 'Айналу жиілігінің кернеуге тәуелділігі', V: 'В', A: 'А', Nm: 'Н·м', Nn: 'Н' },
      { scene: 'A coil between the poles of a magnet, a commutator, brushes, a power supply, a tachometer and an ammeter', U: 'Voltage U', N: 'Number of turns N', mag: 'Magnet', mags: ['Weak (0.1 T)', 'Medium (0.2 T)', 'Strong (0.4 T)'], kind: 'Motor', kinds: { com: 'With a commutator', ring: 'Slip rings (no commutator)' }, push: 'Push the coil', stop: 'Stop', n: 'Speed n', need: 'Enter the tachometer reading.', ok: 'Correct!', bad: (v: string) => `Wrong. n = ${v} rev/s.`, ring: 'Without a commutator the coil does not turn: it only rocks and stops. No need for the tachometer here.', front: 'Front view', top: 'View from above', tach: 'Tachometer', amm: 'Ammeter', zoom: 'Magnifier', unit: 'rev/s', dead: 'The coil is at the dead point: the torque is zero. Give it a push.', col: { n: 'No.', U: 'U, V', N: 'N', B: 'B, T', r: 'n, rev/s', ch: 'Check' }, chart: 'Speed of the motor against the voltage', V: 'V', A: 'A', Nm: 'N·m', Nn: 'N' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let U = 3, ni = 1, bi = 1, com = true, th = 0.5, w = 0, nShow = 0, iShow = 0, iNow = 0;
    const N = () => NS[ni], B = () => BS[bi];
    const uS = c.slider({ label: S.U, unit: S.V, min: 0, max: 6, step: 0.5, value: 3, onInput: (v) => { U = v; nE.clear(); } });
    const nS = c.select<string>({ label: S.N, options: NS.map((v, i) => ({ value: String(i), text: String(v) })), value: '1', onChange: (v) => { ni = Number(v); nE.clear(); } });
    const bS = c.select<string>({ label: S.mag, options: S.mags.map((t, i) => ({ value: String(i), text: t })), value: '1', onChange: (v) => { bi = Number(v); nE.clear(); } });
    const kS = c.select<'com' | 'ring'>({ label: S.kind, options: (['com', 'ring'] as const).map((k) => ({ value: k, text: S.kinds[k] })), value: 'com', onChange: (v) => { com = v === 'com'; if (!com) c.msg.say(S.ring); } });
    const pushB = c.button(S.push, () => { w += 6; });
    const stopB = c.button(S.stop, () => { w = 0; });
    const nE = c.entry({ label: S.n, unit: S.unit });
    type Row = { U: number; N: number; B: number; n: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!com) { c.msg.say(S.ring); return; }
      const a = nE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Bc.readOk(a, nShow, 0.1);
      table.add({ U, N: N(), B: B(), n: a, ok });
      series[ni].points.push([U, a]); series[ni].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(nShow, 0.1), 1)));
      c.result({ U_V: U, turns: N(), B_T: B(), n_rev_s: a });
    }, 'pri');
    c.panel(c.group('', uS.el, nS.el, bS.el, kS.el), c.group('', c.acts(pushB, stopB), nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 1) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.B, cell: (r) => c.n(r.B, 1) },
      { head: S.col.r, cell: (r) => c.n(r.n, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('n, айн/с', 'n, rev/s'), x: [0, 6], y: [0, 5], legend: true });
    const series = NS.map((v, i) => chart.add({ name: `N = ${v}`, color: COLS[i], points: [], dots: true }));

    const front = (sA: number) => {
      // magnet poles
      kit.box(ctx, 40, 80, 90, 190, '#d64535', D.ink, 4); kit.txt(ctx, 'N', 85, 175, { size: 22, weight: 700, color: '#fff' });
      kit.box(ctx, 330, 80, 90, 190, '#3b6fd8', D.ink, 4); kit.txt(ctx, 'S', 375, 175, { size: 22, weight: 700, color: '#fff' });
      for (const y of [110, 175, 240]) kit.arrow(ctx, 140, y, 165, y, 'rgba(98,101,111,0.45)', 1.5, 7);
      kit.txt(ctx, 'B', 152, 96, { size: 12, color: D.mute });
      kit.line(ctx, AX, 62, AX, 330, D.metalDark, 3);
      const xa = AX + HW * Math.cos(th), xb = AX - HW * Math.cos(th), aFront = Math.sin(th) < 0;
      const side = (x: number, front: boolean, up: boolean) => {
        for (const k of [-3, 0, 3]) kit.line(ctx, x + k, TOP, x + k, BOT, front ? '#b5651d' : '#d9a273', front ? 2 : 1.4);
        const y0 = up ? BOT - 40 : TOP + 40, y1 = up ? TOP + 40 : BOT - 40;
        if (Math.abs(iNow) > 0.02) kit.arrow(ctx, x + 12, y0, x + 12, y1, front ? D.ac : 'rgba(29,43,216,0.45)', 2, 8);
      };
      for (const k of [-3, 0, 3]) { kit.line(ctx, xa, TOP + k, xb, TOP + k, '#c07a3f', 1.4); kit.line(ctx, xa, BOT + k, xb, BOT + k, '#c07a3f', 1.4); }
      const up = sA * Math.sign(iNow || 1) > 0;
      if (aFront) { side(xb, false, !up); side(xa, true, up); } else { side(xa, false, up); side(xb, true, !up); }
      kit.line(ctx, AX, BOT, AX, 288, '#b5651d', 2);
      // commutator or slip rings
      if (com) {
        for (let k = 0; k < 16; k++) {
          const p = -1 + (k + 0.5) / 8, psi = -Math.acos(p);
          ctx.fillStyle = Math.cos(psi - th) > 0 ? '#d9a400' : '#b8860b'; ctx.fillRect(AX - 20 + k * 2.5, 290, 2.6, 24);
        }
      } else { kit.box(ctx, AX - 20, 288, 40, 11, '#d9a400', D.ink, 2); kit.box(ctx, AX - 20, 304, 40, 11, '#b8860b', D.ink, 2); }
      if (com) for (const g of [th + Math.PI / 2, th - Math.PI / 2]) if (Math.sin(g) < 0) kit.line(ctx, AX + 20 * Math.cos(g), 289, AX + 20 * Math.cos(g), 315, D.ink, 2);
      ctx.strokeStyle = D.ink; ctx.lineWidth = 1.2; ctx.strokeRect(AX - 20, 288, 40, 28);
      kit.box(ctx, AX - 44, 294, 22, 14, '#4a4f57', D.ink, 2); kit.box(ctx, AX + 22, com ? 294 : 307, 22, 14, '#4a4f57', D.ink, 2);
      kit.line(ctx, AX - 44, 301, 90, 301, D.red, 2); kit.line(ctx, 90, 301, 90, 420, D.red, 2);
      kit.line(ctx, AX + 44, com ? 301 : 314, 370, com ? 301 : 314, '#333', 2); kit.line(ctx, 370, com ? 301 : 314, 370, 420, '#333', 2);
      kit.box(ctx, 130, 400, 200, 50, '#eef0f3', D.line, 6);
      kit.line(ctx, 90, 420, 130, 420, D.red, 2); kit.line(ctx, 330, 420, 370, 420, '#333', 2);
      kit.txt(ctx, `+   U = ${c.n(U, 1)} ${S.V}   −`, 230, 425, { size: 14, weight: 600 });
      kit.txt(ctx, S.front, AX, 40, { size: 12, color: D.mute });
    };
    const topView = (sA: number, F: number) => {
      kit.box(ctx, TX - 120, TY - 55, 26, 110, '#d64535', D.ink, 3); kit.txt(ctx, 'N', TX - 107, TY, { size: 13, weight: 700, color: '#fff' });
      kit.box(ctx, TX + 94, TY - 55, 26, 110, '#3b6fd8', D.ink, 3); kit.txt(ctx, 'S', TX + 107, TY, { size: 13, weight: 700, color: '#fff' });
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(TX, TY, TR, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      const ax = TX + TR * Math.cos(th), ay = TY - TR * Math.sin(th), bx = TX - TR * Math.cos(th), by = TY + TR * Math.sin(th);
      kit.line(ctx, ax, ay, bx, by, '#c07a3f', 4);
      kit.circle(ctx, TX, TY, 4, D.metalDark, null);
      const dot = (x: number, y: number, out: boolean) => {
        kit.circle(ctx, x, y, 9, '#fff', D.ink, 1.5);
        if (out) kit.circle(ctx, x, y, 2.5, D.ink, null);
        else { kit.line(ctx, x - 5, y - 5, x + 5, y + 5, D.ink, 1.5); kit.line(ctx, x - 5, y + 5, x + 5, y - 5, D.ink, 1.5); }
      };
      const s = sA * Math.sign(iNow), L = Math.min(48, F * 60);
      dot(ax, ay, s >= 0); dot(bx, by, s < 0);
      if (Math.abs(iNow) > 0.02 && L > 4) { kit.arrow(ctx, ax, ay - s * 11, ax, ay - s * (11 + L), D.violet, 2.2, 8); kit.arrow(ctx, bx, by + s * 11, bx, by + s * (11 + L), D.violet, 2.2, 8); }
      kit.txt(ctx, S.top, TX, 24, { size: 12, color: D.mute });
      kit.txt(ctx, `F = NBIl = ${c.n(F, 2)} ${S.Nn}`, TX, 248, { size: 13, color: D.violet });
      kit.txt(ctx, `θ = ${c.n(((th * 180) / Math.PI % 360 + 360) % 360, 0)}°`, TX, 270, { size: 12, color: D.mute });
    };

    c.view3d(() => ({ U, N: N(), B: B(), com, th, w, I: iNow, n: nShow }));
    c.loop((dt) => {
      const n = 20;
      for (let k = 0; k < n; k++) [th, w] = step(th, w, U, N(), B(), com, dt / n);
      iNow = current(U, N(), B(), w, th, com);
      const a = Math.min(1, dt / 1.2);
      nShow += (revs(Math.abs(w)) - nShow) * a; iShow += (iNow - iShow) * Math.min(1, dt / 0.5);
      st.begin();
      const sA = com ? Math.sign(Math.cos(th)) || 1 : 1;
      front(sA);
      topView(sA, N() * B() * Math.abs(iNow) * SIDE);
      meterZ(ctx, TACH, nShow, { max: 5, minor: 0.1, major: 1 }, { letter: 'n', unit: S.unit, lang: c.lang }, [TACH.x, TACH.y + TACH.h + 26, TACH.w, 70], S.zoom);
      Bc.meter(ctx, AMM, Math.abs(iShow), { max: 2, minor: 0.05, major: 0.5 }, { letter: 'A', unit: S.A, lang: c.lang });
      kit.txt(ctx, S.tach, TACH.x + TACH.w / 2, TACH.y - 10, { size: 12, color: D.mute }); kit.txt(ctx, S.amm, AMM.x + AMM.w / 2, AMM.y - 10, { size: 12, color: D.mute });
      kit.txt(ctx, `${c.t('Тізбек кедергісі', 'Circuit resistance')} R = ${c.n(R, 0)} ${c.t('Ом', 'Ω')}`, AMM.x + AMM.w / 2, AMM.y + AMM.h + 16, { size: 11, color: D.mute });
      if (w === 0 && U > 0 && com && Math.abs(Math.cos(th)) < 0.08) kit.txt(ctx, S.dead, 450, 466, { size: 12, color: D.red });
    });
    c.msg.say(c.t('Кернеуді беріп, рамканың айналуын бақылаңыз. Тахометр тілі тұрақталғанда көрсетуін жазыңыз.', 'Set the voltage and watch the coil turn. When the tachometer needle settles, enter its reading.'));
  },
});
