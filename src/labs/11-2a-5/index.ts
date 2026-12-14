/** 11.2A-5 Malus's law: a polariser, a rotating analyser (and a third polaroid between crossed ones), a photocell and a microammeter. */
import * as kit from '../../kit';
import { LAMPS, malus, middle, current } from './physics';
import { polaroid } from '../_lib/M-wave';
import { drag, dialMeter } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Поляризатор мен анализатор арқылы өткен жарықтың интенсивтілігінің олардың өткізу осьтері арасындағы бұрышқа тәуелділігін зерттеу және Малюс заңын тексеру.',
    equipment: ['Жарық көзі (шам)', 'Екі поляроид: поляризатор және бұрыш шкаласы бар анализатор', 'Үшінші поляроид', 'Фотоэлемент және микроамперметр'],
    theory: [
      'Табиғи (поляризацияланбаған) жарықта электр өрісінің кернеулік векторы $vec E$ барлық бағытта тербеледі. Поляризатор тек оның өткізу осі бойындағы тербелістерді өткізеді: шыққан жарық сызықты поляризацияланған, интенсивтілігі екі есе азаяды.',
      'Анализатордың осі поляризатор осімен $φ$ бұрыш жасаса, тербеліс амплитудасының $E_0 "cos" φ$ құраушысы ғана өтеді. Интенсивтілік амплитуданың квадратына пропорционал, сондықтан Малюс заңы: $$I = I_0 "cos"^2 φ$$',
      'Фотоэлементтің фототогы оған түскен жарықтың интенсивтілігіне пропорционал, сондықтан микроамперметр көрсетуі $I$-ді өлшейді.',
      'Айқасқан поляроидтар ($φ = 90°$) жарықты өткізбейді. Олардың арасына осі $θ$ бұрышпен үшінші поляроид қойса, жарық қайта пайда болады: $$I = I_0 "cos"^2 θ "sin"^2 θ$$ ең үлкен мәні $θ = 45°$ кезінде, $I_0/4$.',
    ],
    steps: [
      'Анализаторды $φ = 0°$ қойыңыз. Микроамперметр көрсетуін ұлғайтқыштан оқып, енгізіңіз және кестеге жазыңыз. Бұл $I_0$.',
      'Анализаторды $15°$ сайын бұрап ($0°$-тан $180°$-қа дейін), әр жолы фототокты жазыңыз.',
      'Кестеде $"cos"^2 φ$ есептеледі. График $I("cos"^2 φ)$ түзу бола ма, тексеріңіз.',
      '«Үш поляроид» тәжірибесін таңдап, ортаңғы поляроидты бұраңыз. Ток ең үлкен болатын бұрышты табыңыз.',
    ],
    questions: [
      'Анализаторды бір толық айналдырғанда жарықтың интенсивтілігі неше рет нөлге айналады?',
      'Тәжірибеде алынған график Малюс заңын растай ма? Ауытқулардың себебі қандай болуы мүмкін?',
      'Неліктен айқасқан поляроидтардың арасына үшінші поляроид қойғанда жарық өте бастайды?',
      'Поляроидтар қайда қолданылады (күннен қорғайтын көзілдірік, фотосүзгі, сұйық кристалды экран)?',
    ],
  },
  en: {
    aim: 'To study how the intensity of light passing a polariser and an analyser depends on the angle between their transmission axes, and to check Malus’s law.',
    equipment: ['A light source (lamp)', 'Two polaroids: a polariser and an analyser with an angle scale', 'A third polaroid', 'A photocell and a microammeter'],
    theory: [
      'In natural (unpolarised) light the electric field vector $vec E$ oscillates in all directions. A polariser lets through only the oscillations along its transmission axis: the light leaving it is linearly polarised and half as intense.',
      'If the axis of the analyser makes an angle $φ$ with that of the polariser, only the component $E_0 "cos" φ$ of the amplitude gets through. Intensity is proportional to the square of the amplitude, which gives Malus’s law: $$I = I_0 "cos"^2 φ$$',
      'The photocurrent of a photocell is proportional to the intensity of the light falling on it, so the microammeter reading measures $I$.',
      'Crossed polaroids ($φ = 90°$) let no light through. A third polaroid between them with its axis at an angle $θ$ brings the light back: $$I = I_0 "cos"^2 θ "sin"^2 θ$$ largest at $θ = 45°$, equal to $I_0/4$.',
    ],
    steps: [
      'Set the analyser to $φ = 0°$. Read the microammeter in the magnifier, enter the reading and record it. This is $I_0$.',
      'Turn the analyser in steps of $15°$ (from $0°$ to $180°$) and record the photocurrent each time.',
      'The table works out $"cos"^2 φ$. Check whether the graph of $I$ against $"cos"^2 φ$ is a straight line.',
      'Choose the "Three polaroids" experiment and turn the middle polaroid. Find the angle at which the current is largest.',
    ],
    questions: [
      'How many times does the intensity drop to zero during one full turn of the analyser?',
      'Does your graph confirm Malus’s law? What could cause deviations?',
      'Why does light start to get through when a third polaroid is put between crossed polaroids?',
      'Where are polaroids used (sunglasses, camera filters, liquid crystal displays)?',
    ],
  },
};

const W = 900, H = 460, AY = 120, P1 = 230, P2 = 345, PA = 460, PC = 570, MX = 760, MY = 330, MR = 110;
type Mode = 'two' | 'three';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Шам, поляризатор, анализатор, фотоэлемент және микроамперметр', mode: 'Тәжірибе', modes: { two: 'Поляризатор + анализатор', three: 'Үш поляроид (шеткілері айқасқан)' }, lamp: 'Жарық көзі', phi: 'Анализатор бұрышы φ', th: 'Ортаңғы поляроид бұрышы θ', I: 'Микроамперметр көрсетуі I', need: 'Микроамперметр көрсетуін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. I = ${v} мкА.`, zoom: 'Ұлғайтқыш', pol: 'поляризатор', an: 'анализатор', mid: 'ортаңғы', cell: 'фотоэлемент', uA: 'мкА', col: { n: '№', m: 'Тәжірибе', a: 'Бұрыш, °', f: 'Теория: I/I₀', I: 'I, мкА', r: 'I/I₀ (өлшеу)', ch: 'Тексеру' }, chart: 'Фототоктың cos²φ-ге тәуелділігі' },
      { scene: 'A lamp, a polariser, an analyser, a photocell and a microammeter', mode: 'Experiment', modes: { two: 'Polariser + analyser', three: 'Three polaroids (outer ones crossed)' }, lamp: 'Light source', phi: 'Analyser angle φ', th: 'Middle polaroid angle θ', I: 'Microammeter reading I', need: 'Enter the microammeter reading.', ok: 'Correct!', bad: (v: string) => `Wrong. I = ${v} µA.`, zoom: 'Magnifier', pol: 'polariser', an: 'analyser', mid: 'middle', cell: 'photocell', uA: 'µA', col: { n: 'No.', m: 'Experiment', a: 'Angle, °', f: 'Theory: I/I₀', I: 'I, µA', r: 'I/I₀ (measured)', ch: 'Check' }, chart: 'Photocurrent against cos²φ' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'two', li = 0, phi = 0, th = 45, shown = 0;
    const i0 = () => LAMPS[li].i0;
    const share = () => (mode === 'two' ? malus(phi) : middle(th));
    const reading = () => current(i0(), share());
    const sync = () => { pS.setDisabled(mode !== 'two'); tS.setDisabled(mode !== 'three'); };
    const mS = c.select<Mode>({ label: S.mode, options: (['two', 'three'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'two', onChange: (v) => { mode = v; sync(); iE.clear(); } });
    const lS = c.select<string>({ label: S.lamp, options: LAMPS.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (v) => { li = Number(v); iE.clear(); } });
    const pS = c.slider({ label: S.phi, unit: '°', min: 0, max: 180, step: 5, value: 0, digits: 0, onInput: (v) => { phi = v; iE.clear(); } });
    const tS = c.slider({ label: S.th, unit: '°', min: 0, max: 90, step: 5, value: 45, digits: 0, onInput: (v) => { th = v; iE.clear(); } });
    const iE = c.entry({ label: S.I, unit: S.uA });
    type Row = { m: Mode; a: number; f: number; I: number; i0: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const I = iE.read();
      if (I === null || I < 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(I - reading()) <= 1 + 1e-9;
      table.add({ m: mode, a: mode === 'two' ? phi : th, f: share(), I, i0: i0(), ok });
      if (mode === 'two') { series[li].points.push([malus(phi), I]); series[li].points.sort((p, q) => p[0] - q[0]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(reading(), 0)));
      c.result({ mode, lamp: LAMPS[li].id, angle: mode === 'two' ? phi : th, I_uA: I });
    }, 'pri');
    c.panel(c.group('', mS.el, lS.el, pS.el, tS.el), c.group('', iE.el, c.acts(recB)));
    sync();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S.modes[r.m] },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.f, cell: (r) => c.n(r.f, 3) },
      { head: S.col.I, cell: (r) => c.n(r.I, 0) },
      { head: S.col.r, cell: (r) => c.n(r.I / r.i0, 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'cos²φ', yLabel: c.t('I, мкА', 'I, µA'), x: [0, 1], y: [0, 100], legend: true });
    const series = LAMPS.map((q, i) => chart.add({ name: q[c.lang], color: ['#d9480f', '#1c7ed6'][i], points: [], dots: true }));

    const turnTo = (x: number, y: number, cx: number) => { let g = (Math.atan2(x - cx, AY - y) / Math.PI) * 180; if (g < 0) g += 180; return Math.round(g / 5) * 5; };
    drag(st, (x, y) => Math.hypot(x - (mode === 'two' ? PA : P2), y - AY) < 50, (x, y) => {
      if (mode === 'two') pS.set(turnTo(x, y, PA)); else tS.set(Math.min(90, turnTo(x, y, P2)));
    });

    const meter = () => dialMeter(ctx, MX, MY, MR, shown, { max: 100, minor: 2, major: 10, unit: S.uA, lang: c.lang, digits: 0 });

    c.loop((dt) => {
      shown += (reading() - shown) * Math.min(1, dt * 6);
      st.begin();
      const aDeg = mode === 'two' ? phi : 90, k1 = 0.5, k2 = mode === 'two' ? 0.5 : 0.5 * malus(th), k3 = 0.5 * share();
      const beam = (x1: number, x2: number, k: number) => { ctx.fillStyle = `rgba(255,205,60,${0.08 + 0.6 * k})`; ctx.fillRect(x1, AY - 12, x2 - x1, 24); };
      beam(105, P1, 1); beam(P1, mode === 'three' ? P2 : PA, k1);
      if (mode === 'three') beam(P2, PA, k2);
      beam(PA, PC - 20, k3);
      // vibration of E before and after each polaroid
      const vib = (x: number, deg: number, amp: number) => { const r = deg * Math.PI / 180, ux = Math.sin(r) * amp, uy = -Math.cos(r) * amp; if (amp > 0.6) kit.line(ctx, x - ux, AY + 72 - uy, x + ux, AY + 72 + uy, D.orange, 2); };
      for (let i = 0; i < 4; i++) vib(165, i * 45, 12);
      vib(mode === 'three' ? 290 : 345, 0, 12);
      if (mode === 'three') vib(400, th, 12 * Math.sqrt(malus(th)));
      vib(515, aDeg, 12 * Math.sqrt(share()));
      kit.txt(ctx, 'E', 140, AY + 72, { size: 12, weight: 700, color: D.orange });
      // lamp
      kit.box(ctx, 30, AY - 26, 76, 52, '#e9ebef', D.line, 6); kit.circle(ctx, 68, AY, 14, '#ffe066', D.orange, 1.5);
      kit.txt(ctx, LAMPS[li][c.lang], 68, AY + 44, { size: 11, color: D.mute });
      polaroid(ctx, P1, AY, 36, 0, S.pol);
      if (mode === 'three') polaroid(ctx, P2, AY, 36, th, `${S.mid}, θ = ${th}°`);
      polaroid(ctx, PA, AY, 36, aDeg, mode === 'two' ? `${S.an}, φ = ${phi}°` : `${S.an}, 90°`);
      // photocell and wires to the meter
      kit.box(ctx, PC - 20, AY - 28, 44, 56, '#dfe4ec', D.line, 6); kit.circle(ctx, PC + 2, AY, 14, '#9fb3c8', D.line, 1.5);
      kit.txt(ctx, S.cell, PC + 2, AY + 44, { size: 11, color: D.mute });
      ctx.strokeStyle = D.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(PC + 24, AY - 10); ctx.lineTo(MX - 40, AY - 10); ctx.lineTo(MX - 40, MY - MR - 12); ctx.stroke();
      ctx.strokeStyle = D.ink; ctx.beginPath(); ctx.moveTo(PC + 24, AY + 10); ctx.lineTo(MX + 40, AY + 10); ctx.lineTo(MX + 40, MY - MR - 12); ctx.stroke();
      const tip = meter();
      kit.inset(ctx, [tip[0] - 45, tip[1] - 26, 90, 57], [40, 230, 330, 210], meter, S.zoom);
      kit.txt(ctx, mode === 'two' ? `cos²φ = ${c.n(malus(phi), 3)}` : `cos²θ·sin²θ = ${c.n(middle(th), 3)}`, 400, 420, { size: 14, align: 'left', weight: 600 });
    });
    c.msg.say(c.t('Анализаторды бұрап (тышқанмен немесе сырғытпамен), микроамперметр көрсетуін ұлғайтқыштан оқыңыз.', 'Turn the analyser (with the mouse or the slider) and read the microammeter in the magnifier.'));
  },
});
