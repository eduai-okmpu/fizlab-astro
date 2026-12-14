/** 8.3-3 The four-stroke engine: an animated cylinder, crank and valves with its p–V diagram; name the stroke at any moment. */
import * as kit from '../../kit';
import { STROKES, strokeAt, valves, pistonX, volumeShare, pressure, ottoEfficiency, powerStrokes, type Stroke } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Төрт тактілі іштен жанатын қозғалтқыштың жұмыс циклін модельде зерттеу: әр тактіде поршень мен клапандардың күйін және газ қысымын анықтау.',
    equipment: ['Іштен жанатын қозғалтқыштың қимасының моделі', 'Цилиндрдегі газдың p–V диаграммасы'],
    theory: [
      'Іштен жанатын қозғалтқышта отын цилиндрдің ішінде жанады. Жанған газдың ішкі энергиясы поршеньді итеріп, механикалық жұмысқа айналады. Поршень шатун арқылы иінді білікті айналдырады.',
      'Бір цикл төрт тактіден тұрады, бұл кезде білік екі айналым жасайды. $1$ — сору: кіргізу клапаны ашық, поршень төмен жүріп, жанғыш қоспаны сорады. $2$ — сығу: клапандар жабық, қоспа сығылып, қызады. $3$ — жұмыс жүрісі: оталдыру шамының ұшқыны қоспаны тұтатады, ыстық газ поршеньді итереді. $4$ — шығару: шығару клапаны ашық, пайдаланылған газ шығарылады.',
      'Жұмысты тек үшінші такт жасайды. Цилиндрдің ең үлкен және ең кіші көлемдерінің қатынасы — сығу дәрежесі $ε = {V_1}/{V_2}$. Идеал циклдің ПӘК-і $$η = 1 − 1/{ε^{γ − 1}}$$ мұндағы ауа үшін $γ = 1,4$. Сығу дәрежесі неғұрлым үлкен болса, ПӘК соғұрлым жоғары.',
    ],
    steps: [
      'Қозғалтқышты іске қосып, поршень, клапандар мен иінді біліктің қозғалысын бақылаңыз. p–V диаграммасындағы нүктенің қозғалысын қадағалаңыз.',
      '«Тоқтату» батырмасымен кез келген сәтте моделді тоқтатыңыз. Клапандар мен поршеньге қарап, тактіні анықтаңыз да, тізімнен таңдаңыз.',
      '«Кестеге жазу» батырмасын басып, жауабыңызды тексеріңіз. Төрт тактінің әрқайсысын кемінде бір рет анықтаңыз.',
      'Сығу дәрежесін өзгертіп, газ қысымы мен ПӘК-тің қалай өзгеретінін бақылаңыз.',
    ],
    questions: [
      'Қай тактілерде клапандардың екеуі де жабық? Неге?',
      'Неге пайдалы жұмысты тек жұмыс жүрісі жасайды? Қалған тактілерде білік қандай энергия есебінен айналады?',
      'Бір цикл кезінде иінді білік неше айналым жасайды?',
      'Сығу дәрежесі артқанда қозғалтқыштың ПӘК-і қалай өзгереді?',
    ],
  },
  en: {
    aim: 'To study the cycle of a four-stroke internal combustion engine on a model: to find the position of the piston and valves and the gas pressure in each stroke.',
    equipment: ['A cross-section model of an internal combustion engine', 'A p–V diagram of the gas in the cylinder'],
    theory: [
      'In an internal combustion engine the fuel burns inside the cylinder. The internal energy of the burnt gas pushes the piston and turns into mechanical work. The piston turns the crankshaft through the connecting rod.',
      'One cycle has four strokes, while the shaft makes two turns. $1$ — intake: the intake valve is open, the piston moves down and draws in the fuel mixture. $2$ — compression: both valves are shut, the mixture is squeezed and gets hot. $3$ — power: a spark from the spark plug ignites the mixture and the hot gas pushes the piston. $4$ — exhaust: the exhaust valve is open and the burnt gas is pushed out.',
      'Only the third stroke does work. The ratio of the largest and smallest volumes of the cylinder is the compression ratio $ε = {V_1}/{V_2}$. The efficiency of the ideal cycle is $$η = 1 − 1/{ε^{γ − 1}}$$ where $γ = 1.4$ for air. The higher the compression ratio, the higher the efficiency.',
    ],
    steps: [
      'Start the engine and watch the piston, the valves and the crankshaft. Follow the point on the p–V diagram.',
      'Stop the model at any moment with "Pause". Look at the valves and the piston, decide which stroke it is and choose it in the list.',
      'Press "Record in the table" to check your answer. Identify each of the four strokes at least once.',
      'Change the compression ratio and watch how the gas pressure and the efficiency change.',
    ],
    questions: [
      'In which strokes are both valves shut? Why?',
      'Why does only the power stroke do useful work? What keeps the shaft turning in the other strokes?',
      'How many turns does the crankshaft make in one cycle?',
      'How does the efficiency of the engine change when the compression ratio grows?',
    ],
  },
};

const W = 900, H = 500, CX = 230, CY = 440, R = 45, L = 157.5, BORE = 110;
const PX = 580, PY = 380, PW = 290, PH = 300;
const COLR: Record<Stroke, string> = { intake: 'rgba(126,200,170,0.55)', compression: 'rgba(90,170,140,0.75)', power: 'rgba(235,130,60,0.7)', exhaust: 'rgba(150,150,160,0.6)' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Төрт тактілі қозғалтқыштың қимасы: цилиндр, поршень, клапандар, шатун, иінді білік және p–V диаграммасы', eps: 'Сығу дәрежесі ε', speed: 'Модель жылдамдығы', rev: 'айн/с', go: 'Іске қосу', pause: 'Тоқтату', step: '+15°', ans: 'Сіздің жауабыңыз', st: { intake: 'сору', compression: 'сығу', power: 'жұмыс жүрісі', exhaust: 'шығару' }, ready: 'Модельді тоқтатып, тактіні анықтаңыз.', paused: 'Клапандар мен поршеньге қарап, тактіні таңдаңыз.', run: 'Алдымен модельді тоқтатыңыз.', ok: 'Дұрыс!', bad: (s: string) => `Жоқ, бұл — ${s}.`, inV: 'кіргізу клапаны', exV: 'шығару клапаны', plug: 'оталдыру шамы', open: 'ашық', shut: 'жабық', piston: 'поршень', rod: 'шатун', shaft: 'иінді білік', mix: 'жанғыш қоспа', gas: 'шығатын газ', atm: 'атм', eta: 'Идеал циклдің ПӘК-і', at: (r: string) => `3000 айн/мин кезінде секундына ${r} жұмыс жүрісі`, col: { n: '№', phi: 'φ, °', v: 'V/V₁', p: 'p, атм', iv: 'Кіргізу', ev: 'Шығару', a: 'Жауап', s: 'Такт', ch: 'Тексеру' } },
      { scene: 'A cross-section of a four-stroke engine: cylinder, piston, valves, connecting rod, crankshaft and the p–V diagram', eps: 'Compression ratio ε', speed: 'Model speed', rev: 'rev/s', go: 'Run', pause: 'Pause', step: '+15°', ans: 'Your answer', st: { intake: 'intake', compression: 'compression', power: 'power', exhaust: 'exhaust' }, ready: 'Pause the model and name the stroke.', paused: 'Look at the valves and the piston and choose the stroke.', run: 'Pause the model first.', ok: 'Correct!', bad: (s: string) => `No, this is ${s}.`, inV: 'intake valve', exV: 'exhaust valve', plug: 'spark plug', open: 'open', shut: 'shut', piston: 'piston', rod: 'connecting rod', shaft: 'crankshaft', mix: 'fuel mixture', gas: 'exhaust gas', atm: 'atm', eta: 'Efficiency of the ideal cycle', at: (r: string) => `${r} power strokes per second at 3000 rpm`, col: { n: 'No.', phi: 'φ, °', v: 'V/V₁', p: 'p, atm', iv: 'Intake', ev: 'Exhaust', a: 'Answer', s: 'Stroke', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let eps = 9, spd = 0.25, phi = 30, run = true, ans: Stroke = 'intake';
    const trail: [number, number][] = [];
    const epsS = c.slider({ label: S.eps, unit: '', min: 6, max: 12, step: 0.5, value: eps, onInput: (v) => { eps = v; trail.length = 0; } });
    const spS = c.slider({ label: S.speed, unit: S.rev, min: 0.05, max: 1, step: 0.05, value: spd, digits: 2, onInput: (v) => { spd = v; } });
    const goB = c.button(S.pause, () => { run = !run; goB.textContent = run ? S.pause : S.go; c.msg.say(run ? S.ready : S.paused); });
    const stepB = c.button(S.step, () => { phi = (phi + 15) % 720; if (run) goB.click(); }, 'ghost');
    const aSel = c.select<Stroke>({ label: S.ans, options: STROKES.map((s) => ({ value: s, text: S.st[s] })), value: 'intake', onChange: (v) => { ans = v; } });
    type Row = { phi: number; a: Stroke; s: Stroke; eps: number };
    const recB = c.button(c.w.record, () => {
      if (run) { c.msg.say(S.run); return; }
      const s = strokeAt(phi);
      table.add({ phi, a: ans, s, eps });
      c.msg.say(s === ans ? S.ok : S.bad(S.st[s]));
      c.result({ phi_deg: Math.round(phi), answer: ans, stroke: s, ok: s === ans ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', epsS.el, spS.el, c.acts(goB, stepB)), c.group('', aSel.el, c.acts(recB)));
    const vs = (r: Row) => valves(r.phi);
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.phi, cell: (r) => c.n(r.phi, 0) },
      { head: S.col.v, cell: (r) => c.n(volumeShare(r.phi, r.eps), 2) },
      { head: S.col.p, cell: (r) => c.n(pressure(r.phi, r.eps), 1) },
      { head: S.col.iv, cell: (r) => (vs(r).intake ? S.open : S.shut) },
      { head: S.col.ev, cell: (r) => (vs(r).exhaust ? S.open : S.shut) },
      { head: S.col.a, cell: (r) => S.st[r.a] },
      { head: S.col.s, cell: (r) => S.st[r.s] },
      { head: S.col.ch, cell: (r) => (r.a === r.s ? '✓' : '✗') },
    ]);

    c.loop((dt, T) => {
      if (run) phi = (phi + dt * spd * 360) % 720;
      const s = strokeAt(phi), v = valves(phi), a = (phi * Math.PI) / 180;
      const pinY = CY - pistonX(phi, R, L), stroke = 2 * R, head = CY - (R + L) - 25 - stroke / (eps - 1);
      const topY = pinY - 25, pmax = pressure(360.01, eps) * 1.08, vx = (q: number) => PX + q * PW, py = (p: number) => PY - (p / pmax) * PH;
      st.begin();
      // cylinder block and head
      const xl = CX - BORE / 2, xr = CX + BORE / 2;
      kit.box(ctx, xl - 22, head - 40, BORE + 44, CY - R - 40 - head + 40, '#d5d8de', D.metalDark, 6);
      ctx.fillStyle = '#fff'; ctx.fillRect(xl, head, BORE, CY - R - 40 - head + 2);
      ctx.fillStyle = COLR[s]; ctx.fillRect(xl, head, BORE, topY - head);
      if (s === 'power' && phi < 400) { ctx.fillStyle = `rgba(255,200,60,${1 - (phi - 360) / 40})`; ctx.fillRect(xl, head, BORE, topY - head); }
      // ports and valves
      kit.box(ctx, xl - 80, head - 40, 80, 24, v.intake ? COLR.intake : '#eceef2', D.metalDark, 2);
      kit.box(ctx, xr, head - 40, 80, 24, v.exhaust ? COLR.exhaust : '#eceef2', D.metalDark, 2);
      const lift = (open: boolean, from: number) => (open ? 9 * Math.sin(((phi - from) / 180) * Math.PI) : 0);
      for (const [x, open, from] of [[xl + 26, v.intake, 0], [xr - 26, v.exhaust, 540]] as [number, boolean, number][]) {
        const y = head + lift(open, from);
        kit.line(ctx, x, y, x, head - 70, D.metalDark, 4);
        kit.box(ctx, x - 16, y - 4, 32, 6, D.metal, D.metalDark, 2);
      }
      kit.box(ctx, CX - 6, head - 46, 12, 42, '#f0e9d8', D.line, 2);
      if (phi > 355 && phi < 372) for (let i = 0; i < 5; i++) kit.line(ctx, CX, head, CX + 14 * Math.cos(i * 1.26 + T * 9), head + 14 * Math.sin(i * 1.26 + T * 9), D.orange, 2);
      // piston, rod and crank
      kit.box(ctx, xl + 2, topY, BORE - 4, 50, D.metal, D.metalDark, 3);
      for (let i = 0; i < 3; i++) kit.line(ctx, xl + 2, topY + 8 + 6 * i, xr - 2, topY + 8 + 6 * i, D.metalDark, 1);
      const kx = CX + R * Math.sin(a), ky = CY - R * Math.cos(a);
      kit.circle(ctx, CX, CY, R + 14, '#e4e6eb', D.metalDark, 1.5);
      kit.line(ctx, CX, pinY, kx, ky, D.metalDark, 10);
      kit.line(ctx, CX, CY, kx, ky, '#5b616b', 14);
      kit.circle(ctx, kx, ky, 6, '#fff', D.line); kit.circle(ctx, CX, pinY, 6, '#fff', D.line); kit.circle(ctx, CX, CY, 8, D.metalDark, null);
      // labels
      const lab = (t: string, x: number, y: number, al: CanvasTextAlign = 'left') => kit.txt(ctx, t, x, y, { size: 11, color: D.mute, align: al, bg: 'rgba(255,255,255,0.8)' });
      lab(`${S.inV}: ${v.intake ? S.open : S.shut}`, xl - 26, head - 2, 'right'); lab(S.plug, CX + 10, head - 80);
      lab(`${S.exV}: ${v.exhaust ? S.open : S.shut}`, xr + 26, head - 2);
      lab(S.piston, xr + 30, topY + 25); lab(S.rod, CX + 40, (pinY + ky) / 2 - 10); lab(S.shaft, CX + R + 22, CY + 8);
      kit.txt(ctx, `${STROKES.indexOf(s) + 1}. ${S.st[s]}`, CX, 30, { size: 20, weight: 600, color: s === 'power' ? D.orange : D.ac });
      kit.txt(ctx, `φ = ${c.n(phi, 0)}°`, 40, 30, { size: 13, align: 'left', color: D.mute });
      // p–V diagram
      kit.line(ctx, PX, PY, PX + PW, PY, D.line, 1.2); kit.line(ctx, PX, PY, PX, PY - PH, D.line, 1.2);
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let f = 0; f <= 720; f += 3) { const x = vx(volumeShare(f, eps)), y = py(pressure(f + 0.01, eps)); f ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
      trail.push([volumeShare(phi, eps), pressure(phi, eps)]); if (trail.length > 160) trail.shift();
      trail.forEach(([q, p], i) => kit.circle(ctx, vx(q), py(p), 1.6, `rgba(214,69,53,${i / trail.length})`, null));
      kit.circle(ctx, vx(volumeShare(phi, eps)), py(pressure(phi, eps)), 6, D.red, '#fff', 1.5);
      kit.txt(ctx, 'V', PX + PW + 8, PY, { size: 13, align: 'left' }); kit.txt(ctx, `p, ${S.atm}`, PX, PY - PH - 14, { size: 13 });
      kit.txt(ctx, 'V₂', vx(1 / eps), PY + 14, { size: 11, color: D.mute }); kit.txt(ctx, 'V₁', vx(1), PY + 14, { size: 11, color: D.mute });
      kit.line(ctx, PX - 4, py(1), PX + PW, py(1), D.mute, 1, [3, 3]); kit.txt(ctx, '1', PX - 8, py(1), { size: 10, color: D.mute, align: 'right' });
      kit.txt(ctx, c.n(pmax / 1.08, 0), PX - 8, py(pmax / 1.08), { size: 10, color: D.mute, align: 'right' });
      kit.txt(ctx, `p = ${c.n(pressure(phi, eps), 1)} ${S.atm}`, PX + PW, PY - PH - 14, { size: 13, weight: 600, align: 'right' });
      kit.txt(ctx, `${S.eta}: η = ${c.n(ottoEfficiency(eps) * 100, 0)} %`, PX, PY + 44, { size: 13, align: 'left' });
      kit.txt(ctx, S.at(c.n(powerStrokes(3000), 0)), PX, PY + 68, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(S.ready);
  },
});
