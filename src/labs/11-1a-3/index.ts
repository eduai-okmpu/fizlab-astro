/** 11.1A-3 Damped oscillations: a load on a spring with a vane in air, water, oil or glycerol; read successive maxima and find the damping coefficient. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as L from '../_lib/L-osc';
import { zoomGraph, type Win } from '../_lib/QA-A';
import { K, A0, MEDIA, beta, periodD, displacement, nthMax, critical, betaFrom, decrement } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ортаның кедергісі әсерінен өшетін тербелістерді зерттеу: амплитуданың уақыт бойынша кемуін өлшеп, өшу коэффициентін анықтау.',
    equipment: ['Штатив, серіппе ($k = 20$ Н/м) және жүктер', 'Жүкке бекітілген қалақша (диск)', 'Су, май және глицерин құйылған ыдыстар', 'Қозғалыс датчигі және компьютер'],
    theory: [
      'Нақты тербелмелі жүйеде энергия ортаның кедергісіне жұмсалады, сондықтан тербелістер өшеді. Жылдамдық аз болғанда кедергі күші жылдамдыққа пропорционал: $F = -bv$.',
      'Өшетін тербелістің амплитудасы уақыт бойынша экспонента заңымен кемиді: $$A = A_0 e^{-βt}, β = b/{2m}$$ мұндағы $β$ — өшу коэффициенті.',
      'Өшетін тербелістің периоды еркін тербеліс периодынан сәл үлкен: $$T = {2π}/{√{ω_0^2 - β^2}}$$ Кедергі өте үлкен болса ($b ≥ 2√{km}$), тербеліс болмайды: дене тепе-теңдік күйіне баяу оралады (апериодты қозғалыс).',
      'Екі максимумның амплитудалары бойынша өшу коэффициенті: $$β = {ln(A_0/A_n)}/{t_n}$$',
    ],
    steps: [
      'Ортаны және жүктің массасын таңдаңыз. «Жүкті жіберу» батырмасын басыңыз: жүк $A_0 = 5$ см ауытқудан босатылады, датчик $8$ с бойы графикті жазады.',
      '«Максимум нөмірі $n$» жүгірткісімен максимумды таңдаңыз. Төмендегі ұлғайтылған графиктен оның уақытын $t_n$ және амплитудасын $A_n$ оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз.',
      'Әр орта үшін кемінде $4$ максимумды өлшеңіз. Кестеде $β = {ln(A_0/A_n)}/{t_n}$ есептеледі, графикте нүктелер теориялық экспонентамен салыстырылады.',
      'Массаны өзгертіп, өлшеулерді қайталаңыз. Соңында глицеринде тәжірибе жасап, қозғалыс сипатын бақылаңыз.',
    ],
    questions: [
      'Бір ортада әртүрлі максимумдар бойынша табылған $β$ мәндері бірдей ме? Бұл нені дәлелдейді?',
      'Ортаның тұтқырлығы артқанда өшу коэффициенті мен период қалай өзгереді?',
      'Неліктен глицеринде жүк тербелмейді? Мұндай қозғалыс қай жерде пайдалы (амортизатор, өлшеу аспабының тілшесі)?',
      'Масса артқанда өшу баяулай ма, жылдамдай ма? Неліктен?',
    ],
  },
  en: {
    aim: 'To study oscillations that die away because of the resistance of the medium: measure how the amplitude falls with time and find the damping coefficient.',
    equipment: ['A clamp stand, a spring ($k = 20$ N/m) and loads', 'A vane (disc) fixed to the load', 'Vessels with water, oil and glycerol', 'A motion sensor and a computer'],
    theory: [
      'In a real oscillating system energy is spent against the resistance of the medium, so the oscillations die away. At low speeds the resistance force is proportional to the speed: $F = -bv$.',
      'The amplitude of damped oscillations falls exponentially with time: $$A = A_0 e^{-βt}, β = b/{2m}$$ where $β$ is the damping coefficient.',
      'The period of damped oscillations is a little longer than the free period: $$T = {2π}/{√{ω_0^2 - β^2}}$$ If the resistance is very large ($b ≥ 2√{km}$) there are no oscillations: the body creeps back to its rest position (aperiodic motion).',
      'From the amplitudes of two maxima the damping coefficient is $$β = {ln(A_0/A_n)}/{t_n}$$',
    ],
    steps: [
      'Choose the medium and the mass of the load. Press "Release the load": it is let go from $A_0 = 5$ cm and the sensor records the graph for $8$ s.',
      'Choose a maximum with the "Number of the maximum n" slider. On the magnified graph below read its time $t_n$ and its amplitude $A_n$, enter them and press "Record in the table".',
      'Measure at least $4$ maxima in each medium. The table works out $β = {ln(A_0/A_n)}/{t_n}$, and the graph compares your points with the theoretical exponential.',
      'Change the mass and repeat. Finally try glycerol and watch how the load moves.',
    ],
    questions: [
      'Are the values of $β$ found from different maxima in one medium the same? What does this show?',
      'How do the damping coefficient and the period change as the medium becomes more viscous?',
      'Why does the load not oscillate in glycerol? Where is such motion useful (shock absorbers, the needle of a meter)?',
      'Does a heavier load lose its amplitude faster or more slowly? Why?',
    ],
  },
};

const W = 900, H = 500, SX = 170, YEQ = 190, PXC = 7, TMAX = 8;
const P: L.Plot = { x: 344, y: 50, w: 516, h: 200, x0: 0, x1: TMAX, y0: -5, y1: 5 };
const COLORS = ['#868e96', '#2f6fdf', '#d9822b', '#8f6b2f'];
const MASSES = [0.2, 0.4];
const WIN = 0.2; // s, half-width of the magnified graph
const Z: Win = { x: 400, y: 330, w: 460, h: 120, x0: 0, x1: 1, y0: 0, y1: 1 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қалақшасы сұйыққа батырылған серіппелі маятник, қозғалыс датчигі, x(t) графигі және ұлғайтқыш', med: 'Орта', m: 'Жүктің массасы m', go: 'Жүкті жіберу', n: 'Максимум нөмірі n', tn: 'Уақыт tₙ', A: 'Амплитуда Aₙ', need: 'Алдымен жүкті жіберіп, датчик осы максимумды жазып болғанша күтіңіз, сосын tₙ (с) мен Aₙ (см) мәндерін енгізіңіз.', wait: 'Датчик бұл максимумды әлі жазған жоқ', press: '«Жүкті жіберу» батырмасын басыңыз', far: 'Бұл максимум графиктен тыс. Кішірек n алыңыз.', aper: 'Глицеринде тербеліс жоқ — қозғалыс апериодты. Максимумдар болмайды.', ok: 'Дұрыс оқылды!', bad: (t: string, v: string) => `Дәл емес: tₙ ≈ ${t} с, Aₙ ≈ ${v} см.`, zoom: 'Ұлғайтылған график', xl: 't, с', yl: 'x, см', col: { n: '№', med: 'Орта', m: 'm, кг', k: 'n', t: 'tₙ, с', A: 'Aₙ, см', ln: 'ln(A₀/Aₙ)', b: 'β, 1/с', ch: 'Тексеру' }, chart: 'Максимумдар амплитудасының уақытқа тәуелділігі' },
      { scene: 'A mass on a spring with its vane in a liquid, a motion sensor, the x(t) graph and a magnifier', med: 'Medium', m: 'Mass of the load m', go: 'Release the load', n: 'Number of the maximum n', tn: 'Time tₙ', A: 'Amplitude Aₙ', need: 'First release the load and wait until the sensor has recorded this maximum, then enter tₙ in s and Aₙ in cm.', wait: 'The sensor has not recorded this maximum yet', press: 'Press "Release the load"', far: 'This maximum is off the graph. Take a smaller n.', aper: 'In glycerol there are no oscillations: the motion is aperiodic and has no maxima.', ok: 'Read correctly!', bad: (t: string, v: string) => `Too far off: tₙ ≈ ${t} s, Aₙ ≈ ${v} cm.`, zoom: 'Magnified graph', xl: 't, s', yl: 'x, cm', col: { n: 'No.', med: 'Medium', m: 'm, kg', k: 'n', t: 'tₙ, s', A: 'Aₙ, cm', ln: 'ln(A₀/Aₙ)', b: 'β, 1/s', ch: 'Check' }, chart: 'Amplitude of the maxima against time' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, cm = L.u('cm', c.lang);
    let mi = 1, m = 0.2, n = 1, ts = 0, run = false;
    const med = () => MEDIA[mi];
    const b = () => med().b;
    const reset = () => { run = false; ts = 0; aE.clear(); tnE.clear(); };
    const mdSel = c.select<string>({ label: S.med, options: MEDIA.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '1', onChange: (v) => { mi = Number(v); reset(); } });
    const mSel = c.select<string>({ label: S.m, options: MASSES.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${L.u('kg', c.lang)}` })), value: '0.2', onChange: (v) => { m = Number(v); reset(); } });
    const goB = c.button(S.go, () => { run = true; ts = 0; });
    const nS = c.slider({ label: S.n, unit: '', min: 1, max: 10, step: 1, value: 1, onInput: (v) => { n = v; aE.clear(); tnE.clear(); } });
    const tnE = c.entry({ label: S.tn, unit: L.u('s', c.lang) });
    const aE = c.entry({ label: S.A, unit: cm });
    type Row = { mi: number; m: number; n: number; t: number; A: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (b() >= critical(K, m)) { c.msg.say(S.aper); return; }
      const T = periodD(K, m, b()), tn = n * T, a = aE.read(), tr = tnE.read();
      if (tn + WIN > TMAX) { c.msg.say(S.far); return; }
      if (a === null || a <= 0 || tr === null || tr <= 0 || !run || ts < tn + WIN) { c.msg.say(S.need); return; }
      const At = nthMax(A0, K, m, b(), n), ok = Math.abs(a - At) <= 0.06 + kit.slack(At) && Math.abs(tr - tn) <= 0.02 + kit.slack(tn);
      table.add({ mi, m, n, t: tr, A: a, ok });
      pts[mi].points.push([tr, a]); pts[mi].points.sort((p, q) => p[0] - q[0]);
      env[mi].points = []; for (let t = 0; t <= TMAX; t += 0.1) env[mi].points.push([t, A0 * Math.exp(-beta(b(), m) * t)]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(tn, 2), c.n(At, 2)));
      c.result({ medium: med().id, m_kg: m, n, t_s: tr, A_cm: a, beta: betaFrom(A0, a, tr), decrement: decrement(K, m, b()) });
    }, 'pri');
    c.panel(c.group('', mdSel.el, mSel.el, c.acts(goB)), c.group('', nS.el, tnE.el, aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.med, cell: (r) => MEDIA[r.mi][c.lang] },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.A, cell: (r) => c.n(r.A, 2) },
      { head: S.col.ln, cell: (r) => c.n(Math.log(A0 / r.A), 3) },
      { head: S.col.b, cell: (r) => c.n(betaFrom(A0, r.A, r.t), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.xl, yLabel: c.t('Aₙ, см', 'Aₙ, cm'), x: [0, TMAX], y: [0, 5], legend: true });
    const env = MEDIA.map((_, i) => chart.add({ name: '', color: COLORS[i], points: [], dash: [5, 4] }));
    const pts = MEDIA.map((q, i) => chart.add({ name: q[c.lang], color: COLORS[i], points: [], dots: true }));

    const graph = () => {
      L.plotPanel(ctx, P, { mx: 1, my: 1, nx: 5, ny: 5, xl: S.xl, yl: S.yl, lang: c.lang, dx: 0 });
      if (run) L.plotFn(ctx, P, (t) => displacement(A0, K, m, b(), t), COLORS[mi] === '#868e96' ? '#495057' : COLORS[mi], 1.8, 0, Math.min(ts, TMAX), 800);
    };

    c.view3d(() => ({ m, ts, run, b: b(), i: mi, med: med() }));
    c.loop((dt) => {
      if (run) ts += dt;
      const x = run ? displacement(A0, K, m, b(), ts) : A0, top = YEQ - x * PXC;
      st.begin();
      // stand, spring, load and the vane in a beaker
      kit.box(ctx, 50, 20, 190, 12, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 50, 20, 12, 470, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 20, H - 20, 130, 14, '#9aa1ad', D.metalDark, 3);
      kit.spring(ctx, SX, 30, SX, top, 14, 22, '#2f6fdf');
      kit.weight(ctx, SX, top - 8, `${Math.round(m * 1000)} ${L.u('g', c.lang)}`, 20 + m * 50, 52);
      const bot = top + 20 + m * 50;
      kit.line(ctx, SX, bot, SX, bot + 170, D.metalDark, 3);
      kit.box(ctx, SX - 36, bot + 170, 72, 6, '#6f7580', D.ink, 2);
      const BT = 330, BB = 460;
      ctx.fillStyle = med().color; ctx.fillRect(SX - 70, BT + 12, 140, BB - BT - 12);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(SX - 70, BT); ctx.lineTo(SX - 70, BB); ctx.lineTo(SX + 70, BB); ctx.lineTo(SX + 70, BT); ctx.stroke();
      kit.txt(ctx, med()[c.lang], SX, BB + 16, { size: 12, weight: 600 });
      kit.txt(ctx, `k = ${K} ${L.u('Nm', c.lang)}`, 258, 396, { size: 12, align: 'left' });
      kit.txt(ctx, `A₀ = ${A0} ${cm}`, 258, 416, { size: 12, align: 'left' });
      // the graph, the chosen maximum and the magnifier
      graph();
      const T = periodD(K, m, b()), tn = n * T, col = COLORS[mi] === '#868e96' ? '#495057' : COLORS[mi];
      if (Number.isFinite(T) && tn + WIN <= TMAX) {
        L.cursor(ctx, P, tn, D.violet, `n = ${n}`);
        const An = nthMax(A0, K, m, b(), n), y0 = Math.floor(An * 2) / 2 - 0.5;
        const win: Win = { ...Z, x0: Math.round((tn - WIN) * 50) / 50, x1: Math.round((tn - WIN) * 50) / 50 + 2 * WIN, y0, y1: y0 + 1.5 };
        ctx.strokeStyle = 'rgba(122,79,194,0.6)'; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
        ctx.strokeRect(L.px(P, win.x0), L.py(P, win.y1), L.px(P, win.x1) - L.px(P, win.x0), L.py(P, win.y0) - L.py(P, win.y1)); ctx.setLineDash([]);
        const ready = run && ts >= tn + WIN;
        zoomGraph(ctx, win, (t) => (ready ? displacement(A0, K, m, b(), t) : NaN), { mx: 0.1, my: 0.5, nx: 5, ny: 5, dx: 1, dy: 1, lang: c.lang, color: col, xl: S.xl, yl: S.yl, title: `${S.zoom}, n = ${n}` });
        if (!ready) kit.txtWrap(ctx, run ? S.wait : S.press, Z.x + Z.w / 2, Z.y + Z.h / 2 - 8, Z.w - 30, { size: 12, color: D.mute, align: 'center' });
      } else {
        kit.box(ctx, Z.x - 44, Z.y - 24, Z.w + 58, Z.h + 52, '#f7f8fa', D.line, 6);
        kit.txtWrap(ctx, Number.isFinite(T) ? S.far : S.aper, Z.x + Z.w / 2 - 22, Z.y + Z.h / 2 - 8, Z.w + 10, { size: 12, color: D.mute, align: 'center' });
      }
      E.lcd(ctx, 298, 472, 86, `${c.n(Math.min(ts, TMAX), 1)} ${L.u('s', c.lang)}`, { size: 14 });
    });
    c.msg.say(c.t('Ортаны таңдап, жүкті жіберіңіз, сосын максимумдардың амплитудасын ұлғайтқыштан оқыңыз.', 'Choose a medium, release the load and read the amplitudes of the maxima in the magnifier.'));
  },
});
