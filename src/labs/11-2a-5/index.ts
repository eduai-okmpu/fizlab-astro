/** 11.2A-5 Malus's law: a polariser, a rotating analyser (and a third polaroid between crossed ones), a photocell and a microammeter. */
import * as kit from '../../kit';
import { LAMPS, malus, middle, current } from './physics';
import { polaroid } from '../_lib/M-wave';
import { drag } from '../_lib/C-magnet';
import { meter, needleSpot } from '../_lib/B-circuit';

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

const W = 900, H = 450, AY = 112, P1 = 240, P2 = 400, PA = 560, PC = 720, R = 44, VY = 250;
const MA = { x: 640, y: 278, w: 240, h: 162 };
const ZOOM: [number, number, number, number] = [340, 290, 280, 140];
const SCALE = { max: 100, minor: 2, major: 20 };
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
      const ok = Math.abs(I - reading()) <= 1 + 1e-9 + kit.slack(reading());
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
    drag(st, (x, y) => Math.hypot(x - (mode === 'two' ? PA : P2), y - AY) < R + 26, (x, y) => {
      if (mode === 'two') pS.set(turnTo(x, y, PA)); else tS.set(Math.min(90, turnTo(x, y, P2)));
    });

    // a degree ring around a polaroid: 0° at the top, clockwise, with a pointer at the axis
    const ring = (x: number, deg: number) => {
      const r0 = R + 9;
      for (let g = 0; g < 360; g += 5) {
        const a = (g * Math.PI) / 180, L = g % 30 === 0 ? 8 : 4;
        kit.line(ctx, x + Math.sin(a) * r0, AY - Math.cos(a) * r0, x + Math.sin(a) * (r0 + L), AY - Math.cos(a) * (r0 + L), D.ink, g % 30 === 0 ? 1.2 : 0.7);
        if (g % 30 === 0 && g <= 150) kit.txt(ctx, String(g), x + Math.sin(a) * (r0 + 17), AY - Math.cos(a) * (r0 + 17), { size: 9, color: D.mute });
      }
      const a = (deg * Math.PI) / 180;
      ctx.fillStyle = D.red; ctx.beginPath();
      ctx.moveTo(x + Math.sin(a) * (r0 - 1), AY - Math.cos(a) * (r0 - 1));
      ctx.lineTo(x + Math.sin(a - 0.07) * (r0 - 10), AY - Math.cos(a - 0.07) * (r0 - 10));
      ctx.lineTo(x + Math.sin(a + 0.07) * (r0 - 10), AY - Math.cos(a + 0.07) * (r0 - 10)); ctx.closePath(); ctx.fill();
    };
    // the oscillation of E in a gap, seen along the beam: one line (polarised) or a star (natural light)
    const vib = (x: number, degs: number[], amp: number) => {
      kit.circle(ctx, x, VY, 20, '#fff', D.rule, 1.2);
      if (amp < 0.08) { kit.txt(ctx, '0', x, VY, { size: 12, color: D.mute }); return; }
      for (const g of degs) {
        const r = (g * Math.PI) / 180, ux = Math.sin(r) * 16 * amp, uy = -Math.cos(r) * 16 * amp;
        kit.arrow(ctx, x, VY, x + ux, VY + uy, D.orange, 1.8, 6); kit.arrow(ctx, x, VY, x - ux, VY - uy, D.orange, 1.8, 6);
      }
    };
    const pic = () => meter(ctx, MA, shown, SCALE, { letter: 'µA', unit: S.uA, lang: c.lang, title: '' });

    c.view3d(() => ({ mode, phi, th, I: reading(), i0: i0() }));
    c.loop((dt) => {
      shown += (reading() - shown) * Math.min(1, dt * 6);
      st.begin();
      const aDeg = mode === 'two' ? phi : 90, k2 = mode === 'two' ? 0.5 : 0.5 * malus(th), k3 = 0.5 * share();
      // optical bench rail and the beam, fainter after each polaroid
      kit.box(ctx, 20, AY + 66, 760, 10, '#e9eaee', D.line, 3);
      const beam = (x1: number, x2: number, k: number) => { ctx.fillStyle = `rgba(255,200,50,${(0.06 + 0.7 * k).toFixed(3)})`; ctx.fillRect(x1, AY - 13, x2 - x1, 26); };
      beam(110, P1, 1); beam(P1, mode === 'three' ? P2 : PA, 0.5);
      if (mode === 'three') beam(P2, PA, k2);
      beam(PA, PC - 22, k3);
      // stands
      for (const x of [70, P1, ...(mode === 'three' ? [P2] : []), PA, PC]) kit.box(ctx, x - 4, AY + 30, 8, 36, D.metal, D.metalDark, 1);
      // lamp in a housing
      kit.box(ctx, 30, AY - 30, 80, 60, '#e9ebef', D.line, 8); kit.circle(ctx, 66, AY, 16, '#ffe066', D.orange, 1.5);
      kit.box(ctx, 104, AY - 16, 8, 32, '#cfe1f3', D.line, 2);
      kit.txt(ctx, LAMPS[li][c.lang], 70, AY + 88, { size: 11, color: D.mute });
      polaroid(ctx, P1, AY, R, 0);
      kit.txt(ctx, S.pol, P1, AY + 88, { size: 11, color: D.mute });
      if (mode === 'three') { polaroid(ctx, P2, AY, R, th); ring(P2, th); kit.txt(ctx, `${S.mid}, θ = ${th}°`, P2, AY + 88, { size: 11, color: D.mute }); }
      polaroid(ctx, PA, AY, R, aDeg); if (mode === 'two') ring(PA, phi);
      kit.txt(ctx, mode === 'two' ? `${S.an}, φ = ${phi}°` : `${S.an}, 90°`, PA, AY + 88, { size: 11, color: D.mute });
      // photocell
      kit.box(ctx, PC - 22, AY - 30, 48, 60, '#dfe4ec', D.line, 6); kit.circle(ctx, PC + 2, AY, 15, '#9fb3c8', D.line, 1.5);
      kit.txt(ctx, S.cell, PC + 2, AY + 88, { size: 11, color: D.mute });
      // wires to the microammeter terminals
      ctx.lineWidth = 2;
      ctx.strokeStyle = D.red; ctx.beginPath(); ctx.moveTo(PC + 26, AY - 12); ctx.lineTo(805, AY - 12); ctx.lineTo(805, 230); ctx.lineTo(MA.x + 24, 230); ctx.lineTo(MA.x + 24, MA.y + MA.h - 8); ctx.stroke();
      ctx.strokeStyle = D.ink; ctx.beginPath(); ctx.moveTo(PC + 26, AY + 12); ctx.lineTo(820, AY + 12); ctx.lineTo(820, 245); ctx.lineTo(MA.x + MA.w - 24, 245); ctx.lineTo(MA.x + MA.w - 24, MA.y + MA.h - 8); ctx.stroke();
      // E in each gap
      kit.txt(ctx, c.t('E тербелісі:', 'E oscillation:'), 30, VY, { size: 12, align: 'left', color: D.orange, weight: 600 });
      vib((110 + P1) / 2 + 10, [0, 45, 90, 135], 1);
      if (mode === 'two') vib((P1 + PA) / 2, [0], Math.SQRT1_2);
      else { vib((P1 + P2) / 2, [0], Math.SQRT1_2); vib((P2 + PA) / 2, [th], Math.sqrt(k2)); }
      vib((PA + PC) / 2 - 10, [aDeg], Math.sqrt(k3));
      // the microammeter and its magnifier
      pic();
      kit.inset(ctx, needleSpot(MA, shown, SCALE), ZOOM, pic, S.zoom);
      const rows = mode === 'two'
        ? [`φ = ${phi}°`, `cos φ = ${c.n(Math.cos((phi * Math.PI) / 180), 3)}`, `cos²φ = ${c.n(malus(phi), 3)}`]
        : [`θ = ${th}°`, `cos²θ = ${c.n(malus(th), 3)}`, `cos²θ·sin²θ = ${c.n(middle(th), 3)}`];
      kit.box(ctx, 30, 300, 280, 120, D.soft, D.rule, 6);
      rows.forEach((r, i) => kit.txt(ctx, r, 48, 326 + i * 32, { size: i === 2 ? 16 : 14, align: 'left', weight: i === 2 ? 600 : 400 }));
    });
    c.msg.say(c.t('Анализаторды бұрап (тінтуірмен немесе жүгірткімен), микроамперметр көрсетуін ұлғайтқыштан оқыңыз.', 'Turn the analyser (with the mouse or the slider) and read the microammeter in the magnifier.'));
  },
});
