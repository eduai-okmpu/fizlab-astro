/** 10.1F-3 Dye in a pipe shows laminar, transitional and turbulent flow; the student names the flow and works out the Reynolds number. */
import * as kit from '../../kit';
import * as G from '../_lib/H-gas';
import { LIQUIDS, DIAMETERS, RE_LAM, RE_TURB, reynolds, regime, laminarProfile, turbulentProfile, type Regime } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Құбырдағы сұйық ағысының ламинарлық және турбуленттік түрлерін бақылау және ағыс түрінің Рейнольдс санына тәуелділігін анықтау.',
    equipment: ['Шыны құбыр және ағынды реттейтін шүмек', 'Бояу (сия) жіберетін жіңішке түтік', 'Су, күнбағыс майы, глицерин', 'Шығын өлшегіш'],
    theory: [
      'Ламинарлық ағыста сұйық қабаттары бір-бірімен араласпай, параллель ағады: бояу жіңішке түзу сызық болып созылады. Жылдамдық осьте ең үлкен, қабырғада нөлге тең (парабола).',
      'Турбуленттік ағыста сұйықта құйындар пайда болып, қабаттар араласады: бояу бүкіл құбырға жайылады. Жылдамдық профилі жалпақтау болады.',
      'Ағыс түрін Рейнольдс саны анықтайды: $$Re = {ρ v d}/η$$ мұндағы $v$ — орташа жылдамдық, $d$ — құбыр диаметрі, $η$ — тұтқырлық. Құбырда $Re < 2000$ болса ағыс ламинарлық, $Re > 4000$ болса турбуленттік, арасында — өтпелі.',
    ],
    steps: [
      'Сұйықты, құбыр диаметрін және ағыс жылдамдығын таңдаңыз.',
      'Бояу ағынын бақылаңыз да, «Байқалған ағыс» тізімінен ағыс түрін таңдаңыз: бояу жіңішке түзу сызық болса — ламинарлық, толқынданып, жекелеген құйындар пайда болса — өтпелі, бүкіл құбырға жайылса — турбуленттік.',
      'Рейнольдс санын $Re = {ρ v d}/η$ есептеп, «Рейнольдс саны Re» өрісіне енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Кесте ағыс түрін де, $Re$-ді де тексереді.',
      'Жылдамдықты біртіндеп арттырып, ағыс турбуленттік бола бастайтын жылдамдықты табыңыз. Басқа сұйықтармен қайталаңыз.',
    ],
    questions: [
      'Судағы ағыс қандай жылдамдықта турбуленттік бола бастады? Бұл қандай $Re$ мәніне сәйкес?',
      'Неге майда және глицеринде ағыс турбуленттік болмады?',
      'Ламинарлық және турбуленттік ағыстардың жылдамдық профильдері несімен ерекшеленеді?',
      'Қан тамырларындағы, су құбырларындағы ағыстар қандай болады деп ойлайсыз?',
    ],
  },
  en: {
    aim: 'To observe laminar and turbulent flow of a liquid in a pipe and to find how the kind of flow depends on the Reynolds number.',
    equipment: ['A glass pipe and a tap to control the flow', 'A thin tube that releases dye (ink)', 'Water, sunflower oil, glycerine', 'A flow meter'],
    theory: [
      'In laminar flow the layers of liquid slide past each other without mixing: the dye stretches into a thin straight line. The speed is greatest on the axis and zero at the wall (a parabola).',
      'In turbulent flow eddies appear and the layers mix: the dye spreads over the whole pipe. The speed profile is flatter.',
      'The kind of flow is decided by the Reynolds number: $$Re = {ρ v d}/η$$ where $v$ is the mean speed, $d$ the pipe diameter and $η$ the viscosity. In a pipe the flow is laminar for $Re < 2000$, turbulent for $Re > 4000$ and transitional in between.',
    ],
    steps: [
      'Choose the liquid, the pipe diameter and the flow speed.',
      'Watch the dye and choose the kind of flow in the "Flow you see" list: a thin straight line is laminar; a wavy line with separate puffs is transitional; dye spread over the whole pipe is turbulent.',
      'Work out the Reynolds number $Re = {ρ v d}/η$, enter it in the "Reynolds number Re" box and press "Record in the table". The table checks both the kind of flow and $Re$.',
      'Increase the speed step by step and find the speed at which the flow turns turbulent. Repeat with the other liquids.',
    ],
    questions: [
      'At what speed did the flow of water turn turbulent? What value of $Re$ is that?',
      'Why did the flow in oil and glycerine never become turbulent?',
      'How do the speed profiles of laminar and turbulent flow differ?',
      'What kind of flow do you expect in blood vessels and in water pipes?',
    ],
  },
};

const W = 900, H = 310, X0 = 70, X1 = 830, CY = 160, R = 52, NX = 104, PFX = 700;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сұйық ағып жатқан шыны құбыр, бояу жіберетін түтік және жылдамдық профилі', liq: 'Сұйық', d: 'Құбыр диаметрі', v: 'Орташа жылдамдық v', kind: 'Байқалған ағыс', kinds: { laminar: 'ламинарлық', transitional: 'өтпелі', turbulent: 'турбуленттік' }, Re: 'Рейнольдс саны Re', need: 'Рейнольдс санын есептеп жазыңыз.', ok: 'Дұрыс!', bad: (k: string, r: string) => `Қате. Ағыс ${k}, Re = ${r}.`, dye: 'бояу', prof: 'жылдамдық профилі', scaleNote: 'анимация масштабсыз', col: { n: '№', l: 'Сұйық', d: 'd, см', v: 'v, м/с', Re: 'Re', k: 'Ағыс', ch: 'Тексеру' }, chart: 'Рейнольдс санының ағыс жылдамдығына тәуелділігі' },
      { scene: 'A glass pipe with flowing liquid, a dye tube and the speed profile', liq: 'Liquid', d: 'Pipe diameter', v: 'Mean speed v', kind: 'Flow you see', kinds: { laminar: 'laminar', transitional: 'transitional', turbulent: 'turbulent' }, Re: 'Reynolds number Re', need: 'Work out and enter the Reynolds number.', ok: 'Correct!', bad: (k: string, r: string) => `Wrong. The flow is ${k}, Re = ${r}.`, dye: 'dye', prof: 'speed profile', scaleNote: 'animation not to scale', col: { n: 'No.', l: 'Liquid', d: 'd, cm', v: 'v, m/s', Re: 'Re', k: 'Flow', ch: 'Check' }, chart: 'Reynolds number against flow speed' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let li = 0, d = 0.01, v = 0.1, guess: Regime = 'laminar';
    const L = () => LIQUIDS[li], Re = () => reynolds(L().rho, v, d, L().eta), kind = () => regime(Re());
    type Dye = { x: number; y: number; vy: number; ph: number; burst: boolean };
    const dye: Dye[] = [];
    const lSel = c.select<string>({ label: S.liq, options: LIQUIDS.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (q) => { li = Number(q); reE.clear(); } });
    const dSel = c.select<string>({ label: S.d, options: DIAMETERS.map((q) => ({ value: String(q), text: `${c.n(q, 1)} ${c.t('см', 'cm')}` })), value: '1', onChange: (q) => { d = Number(q) / 100; reE.clear(); } });
    const vS = c.slider({ label: S.v, unit: c.t('м/с', 'm/s'), min: 0.01, max: 1, step: 0.01, value: v, digits: 2, onInput: (q) => { v = q; reE.clear(); } });
    const kSel = c.select<Regime>({ label: S.kind, options: (['laminar', 'transitional', 'turbulent'] as Regime[]).map((k) => ({ value: k, text: S.kinds[k] })), value: 'laminar', onChange: (q) => { guess = q; } });
    const reE = c.entry({ label: S.Re, unit: '' });
    type Row = { l: number; d: number; v: number; Re: number; k: Regime; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = reE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = guess === kind() && Math.abs(a - Re()) <= Re() * 0.03 + 0.5 + kit.slack(Re());
      table.add({ l: li, d, v, Re: a, k: guess, ok });
      (pts[kind()]).points.push([v, Re()]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(S.kinds[kind()], c.n(Re(), 0)));
      c.result({ liquid: L().id, d_cm: d * 100, v, Re: a, flow: guess });
    }, 'pri');
    c.panel(c.group('', lSel.el, dSel.el, vS.el), c.group('', kSel.el, reE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LIQUIDS[r.l][c.lang] },
      { head: S.col.d, cell: (r) => c.n(r.d * 100, 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 2) },
      { head: S.col.Re, cell: (r) => c.n(r.Re, 0) },
      { head: S.col.k, cell: (r) => S.kinds[r.k] },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('v, м/с', 'v, m/s'), yLabel: 'Re', x: [0, 1], y: [0, 8000], autoY: true, legend: true });
    chart.add({ name: '', color: D.mute, points: [[0, RE_LAM], [1, RE_LAM]], dash: [5, 4] });
    chart.add({ name: '', color: D.mute, points: [[0, RE_TURB], [1, RE_TURB]], dash: [2, 4] });
    const pts: Record<Regime, kit.Series> = {
      laminar: chart.add({ name: S.kinds.laminar, color: D.ac, points: [], dots: true }),
      transitional: chart.add({ name: S.kinds.transitional, color: D.orange, points: [], dots: true }),
      turbulent: chart.add({ name: S.kinds.turbulent, color: D.red, points: [], dots: true }),
    };
    chart.draw();

    c.view3d(() => ({ L: L(), d, v, Re: Re(), kind: kind() }));
    c.loop((dt, T) => {
      const re = Re(), k = kind(), mix = kit.clamp((re - RE_LAM) / (RE_TURB - RE_LAM), 0, 1), turb = re >= RE_TURB;
      const vis = 50 + 260 * Math.min(1, v); // px/s of the mean flow on screen
      for (let i = 0; i < 5; i++) dye.push({ x: NX + 10, y: (Math.random() - 0.5) * 0.03, vy: 0, ph: T, burst: k === 'transitional' && Math.random() < 0.35 * mix });
      for (const p of dye) {
        const u = turb ? turbulentProfile(1, p.y, 1) * (1 + 0.15 * G.gauss()) : laminarProfile(1, p.y, 1);
        p.x += u * vis * dt;
        const run = (p.x - NX) / (X1 - NX);
        if (turb || p.burst) {
          const s = turb ? 2.2 : 1.2 * mix;
          p.vy += G.gauss() * s * dt * 6 - p.vy * dt * 2;
          if (run > 0.05) p.y += p.vy * dt;
        } else if (k === 'transitional') p.y = 0.25 * mix * run * Math.sin(10 * run - 5 * T);
        if (Math.abs(p.y) > 0.95) { p.y = Math.sign(p.y) * 0.95; p.vy = -p.vy; }
      }
      // dye leaves through the open end of the pipe
      for (let i = dye.length - 1; i >= 0; i--) if (dye[i].x > X1 - 2) dye.splice(i, 1);
      while (dye.length > 1100) dye.shift();
      st.begin();
      ctx.fillStyle = L().color; ctx.fillRect(X0, CY - R, X1 - X0, 2 * R);
      kit.line(ctx, X0, CY - R, X1, CY - R, D.glass, 3); kit.line(ctx, X0, CY + R, X1, CY + R, D.glass, 3);
      kit.box(ctx, X0 - 14, CY - R - 12, 14, 2 * R + 24, D.metal, D.metalDark, 2);
      kit.box(ctx, X1, CY - R - 12, 14, 2 * R + 24, D.metal, D.metalDark, 2);
      kit.arrow(ctx, 20, CY, X0 - 18, CY, D.waterLine, 3, 10); kit.arrow(ctx, X1 + 16, CY, 885, CY, D.waterLine, 3, 10);
      // the dye tube
      kit.line(ctx, NX, 40, NX, CY, '#596070', 3); kit.line(ctx, NX, CY, NX + 10, CY, '#596070', 3);
      kit.box(ctx, NX - 12, 22, 24, 22, '#3949ab', D.line, 3);
      kit.txt(ctx, S.dye, NX + 18, 32, { size: 11, color: D.mute, align: 'left' });
      ctx.fillStyle = 'rgba(40,50,160,0.55)';
      for (const p of dye) { ctx.beginPath(); ctx.arc(p.x, CY + p.y * R, 2.2, 0, Math.PI * 2); ctx.fill(); }
      // speed profile
      kit.line(ctx, PFX, CY - R, PFX, CY + R, D.ink, 1.2);
      const prof = (r: number) => (turb ? turbulentProfile(1, r, 1) : laminarProfile(1, r, 1));
      // arrows first: kit.arrow starts its own paths, so the curve is drawn after them
      for (let i = -15; i <= 15; i += 5) { const Y = CY + (i / 20) * R; kit.arrow(ctx, PFX, Y, PFX + prof(i / 20) * 50, Y, 'rgba(214,69,53,0.6)', 1.5, 6); }
      ctx.strokeStyle = D.red; ctx.lineWidth = 2; ctx.beginPath();
      for (let i = -20; i <= 20; i++) { const X = PFX + prof(i / 20) * 50, Y = CY + (i / 20) * R; i === -20 ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); }
      ctx.stroke();
      kit.txt(ctx, S.prof, PFX + 50, CY - R - 14, { size: 11, color: D.red });
      kit.txt(ctx, `${L()[c.lang]}:  ρ = ${c.n(L().rho, 0)} ${c.t('кг/м³', 'kg/m³')},  η = ${c.n(L().eta, L().eta < 0.01 ? 4 : 2)} ${c.t('Па·с', 'Pa·s')}`, X0, 252, { size: 13, align: 'left' });
      kit.txt(ctx, `d = ${c.n(d * 100, 1)} ${c.t('см', 'cm')},  v = ${c.n(v, 2)} ${c.t('м/с', 'm/s')}`, X0, 278, { size: 13, align: 'left' });
      kit.txt(ctx, S.scaleNote, X1, 290, { size: 11, color: D.mute, align: 'right' });
    });
    c.msg.say(c.t('Жылдамдықты өзгертіп, бояу ағынын бақылаңыз.', 'Change the speed and watch the dye.'));
  },
});
