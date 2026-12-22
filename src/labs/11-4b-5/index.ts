/** 11.4B-5 Latest discoveries in astronomy (research): analyse transit light curves of recently studied exoplanets — period, depth, planet size, orbit and habitable zone — as the core of a short project. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { mark } from '../_lib/D-mech';
import { EXOS, R_SUN, R_EARTH, depth, planetRadius, semiMajor, starLum, insolation, habitable, kind, duration, flux } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Астрономиядағы соңғы жаңалықтармен танысу және шағын зерттеу жобасын орындау: жаңа ашылған экзопланеталардың транзиттік жарқырау қисықтарын талдап, олардың өлшемін, орбитасын анықтау және тіршілік белдеуінде орналасқанын тексеру.',
    equipment: ['Транзиттік фотометрия моделі (жұлдыз жарығының уақытқа тәуелділігі)', 'Экзопланеталар каталогы (NASA Exoplanet Archive деректері)', 'Ғылыми жаңалықтар көздері (NASA, ESA, Джеймс Уэбб телескопы)'],
    theory: [
      'Соңғы онжылдықтардың маңызды жаңалықтары: Күн тәрізді жұлдыздың алғашқы экзопланетасы (1995, Нобель сыйлығы 2019), гравитациялық толқындардың тіркелуі (LIGO, 2015), қара құрдым көлеңкесінің алғашқы суреті (EHT, M87*, 2019), Джеймс Уэбб ғарыштық телескопының ұшырылуы (2021). 2025 жылы расталған экзопланеталар саны 6 мыңнан асты.',
      'Транзит әдісі: планета жұлдыздың алдынан өткенде жұлдыз жарығы аздап әлсірейді. Жарықтың салыстырмалы кемуі (транзит тереңдігі) $$δ = {ΔF}/F = (R_п/R_*)^2$$ сондықтан $R_п = R_* √δ$. Көрші транзиттердің арасындағы уақыт — планетаның айналу периоды $P$.',
      'Кеплердің үшінші заңынан орбитаның үлкен жарты осі: $a^3 = M_* P^2$ ($a$ — а.б., $P$ — жыл, $M_*$ — Күн массасымен). Жұлдыздың жарқырауы $L = R_*^2 (T_*/T_☉)^4$, ал планетаға түсетін жарық Жерге түсетін жарықпен салыстырғанда $$S = L/a^2$$',
      'Тіршілік белдеуі — планета бетінде сұйық су болуы мүмкін аймақ. Шамамен $0,3 ≤ S ≤ 1,2$.',
    ],
    steps: [
      'Экзопланетаны таңдаңыз да, оның ашылу тарихын оқыңыз. Жұлдыздың алдынан өтетін планетаны бақылаңыз.',
      'Толық жарқырау қисығынан екі көрші транзиттің (жарықтың құлауының) арасындағы уақытты — $P$ периодын оқып, енгізіңіз.',
      'Ұлғайтылған транзит графигінен жарықтың қаншаға кемитінін — $δ$ тереңдігін пайызбен оқып, енгізіңіз.',
      'Кестеге жазыңыз: $R_п$, $a$, $S$ есептеліп, планетаның түрі мен тіршілік белдеуінде екені анықталады. Кемінде төрт планетаны зерттеңіз.',
      'Жоба: теориядағы жаңалықтардың бірін немесе зерттеген планетаңызды таңдап, 1–2 беттік баяндама (немесе 5 слайд) дайындаңыз: не ашылды, кім және қандай құралмен, қалай өлшенді, неге маңызды. Өз нәтижелеріңізді каталогпен салыстырыңыз.',
    ],
    questions: [
      'Неліктен Жер өлшемді планетаның транзиті алып планетаның транзитінен әлдеқайда таяз? $δ$ планета радиусына қалай тәуелді?',
      'Неліктен тіршілік белдеуіндегі планеталардың көбі Күннен суық қызыл ергежейлі жұлдыздардың маңынан табылған?',
      'Транзит әдісі бойынша планетаның массасын табуға бола ма? Массаны қандай әдіспен анықтайды?',
      'Сіз таңдаған жаңалық Әлем туралы түсінігімізді қалай өзгертті? Жобаңыздың басты қорытындысын жазыңыз.',
    ],
  },
  en: {
    aim: 'To get to know the latest discoveries in astronomy and carry out a short research project: to analyse transit light curves of recently studied exoplanets, find their size and orbit, and check whether they lie in the habitable zone.',
    equipment: ['A model of transit photometry (star brightness against time)', 'A catalogue of exoplanets (data of the NASA Exoplanet Archive)', 'Sources of science news (NASA, ESA, the James Webb Space Telescope)'],
    theory: [
      'Key discoveries of recent decades: the first exoplanet of a Sun-like star (1995, Nobel Prize 2019), the detection of gravitational waves (LIGO, 2015), the first image of a black hole’s shadow (EHT, M87*, 2019), the launch of the James Webb Space Telescope (2021). In 2025 the number of confirmed exoplanets passed 6 thousand.',
      'The transit method: when a planet passes in front of its star the starlight dims a little. The relative drop of light (the transit depth) is $$δ = {ΔF}/F = (R_p/R_*)^2$$ so $R_p = R_* √δ$. The time between neighbouring transits is the planet’s period $P$.',
      'Kepler’s third law gives the semi-major axis: $a^3 = M_* P^2$ ($a$ in AU, $P$ in years, $M_*$ in solar masses). The star’s luminosity is $L = R_*^2 (T_*/T_☉)^4$, and the light reaching the planet compared with the Earth is $$S = L/a^2$$',
      'The habitable zone is where liquid water could exist on a planet’s surface, roughly $0.3 ≤ S ≤ 1.2$.',
    ],
    steps: [
      'Choose an exoplanet and read the story of its discovery. Watch the planet cross its star.',
      'Read on the full light curve the time between two neighbouring transits (dips in brightness) — the period $P$ — and enter it.',
      'Read on the zoomed transit how much the light drops — the depth $δ$ in per cent — and enter it.',
      'Record: $R_p$, $a$ and $S$ are worked out, and the kind of planet and whether it is in the habitable zone are found. Study at least four planets.',
      'Project: choose one of the discoveries in the theory or a planet you studied and prepare a 1–2 page report (or 5 slides): what was found, by whom and with what instrument, how it was measured, why it matters. Compare your results with the catalogue.',
    ],
    questions: [
      'Why is the transit of an Earth-sized planet much shallower than that of a giant planet? How does $δ$ depend on the planet’s radius?',
      'Why have many planets in habitable zones been found around red dwarfs, stars cooler than the Sun?',
      'Can the transit method give the planet’s mass? Which method is used to find it?',
      'How did the discovery you chose change our picture of the Universe? Write the main conclusion of your project.',
    ],
  },
};

const W = 900, H = 540, AX0 = 74, AX1 = 880, AY = 212, AH = 110, BX0 = 74, BX1 = 560, BY = 386, BH = 116;
const niceUp = (v: number, list: number[]) => list.find((d) => d >= v - 1e-12) ?? list[list.length - 1];

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Экзопланетаның жұлдыз алдынан өтуі және жұлдыздың жарқырау қисықтары', pl: 'Экзопланета', P: 'Период P', dep: 'Тереңдік δ', day: 'тәул.', star: (r: string, m: string, t: string) => `Жұлдыз: R* = ${r} R☉,  M* = ${m} M☉,  T* = ${t} К`, full: 'Жарқырау қисығы (толық бақылау)', zoom: 'Бір транзит (ұлғайтылған)', t: 't, тәул.', th: 't, сағ', F: 'F, %', need: 'P мен δ мәндерін енгізіңіз.', ok: 'Дұрыс оқылды!', bad: (p: string, d: string) => `Қате. P = ${p} тәул., δ = ${d} %.`, kinds: { earth: 'жер өлшемді', super: 'супержер', neptune: 'нептун тәрізді', jupiter: 'юпитер тәрізді' }, hz: 'тіршілік белдеуінде', nohz: 'тіршілік белдеуінен тыс', yes: 'иә', no: 'жоқ', hint: ['Rп = R*·√δ', 'a³ = M*·P²  (а.б., жыл)', 'S = L / a²,  L = R*²·(T*/T☉)⁴'], res: 'Соңғы нәтиже', col: { n: '№', p: 'Планета', P: 'P, тәул.', d: 'δ, %', R: 'Rп, R⊕', a: 'a, а.б.', S: 'S, S⊕', k: 'Түрі', hz: 'Тіршілік белдеуі', ch: 'Тексеру' }, start: 'Экзопланетаны таңдап, P периоды мен δ тереңдігін графиктерден оқыңыз.' },
      { scene: 'An exoplanet crossing its star and the star’s light curves', pl: 'Exoplanet', P: 'Period P', dep: 'Depth δ', day: 'days', star: (r: string, m: string, t: string) => `Star: R* = ${r} R☉,  M* = ${m} M☉,  T* = ${t} K`, full: 'Light curve (whole record)', zoom: 'One transit (zoomed)', t: 't, days', th: 't, h', F: 'F, %', need: 'Enter P and δ.', ok: 'Read correctly!', bad: (p: string, d: string) => `Wrong. P = ${p} days, δ = ${d} %.`, kinds: { earth: 'Earth-sized', super: 'super-Earth', neptune: 'Neptune-like', jupiter: 'Jupiter-like' }, hz: 'in the habitable zone', nohz: 'outside the habitable zone', yes: 'yes', no: 'no', hint: ['Rp = R*·√δ', 'a³ = M*·P²  (AU, years)', 'S = L / a²,  L = R*²·(T*/T☉)⁴'], res: 'Last result', col: { n: 'No.', p: 'Planet', P: 'P, days', d: 'δ, %', R: 'Rp, R⊕', a: 'a, AU', S: 'S, S⊕', k: 'Kind', hz: 'Habitable zone', ch: 'Check' }, start: 'Choose an exoplanet and read the period P and the depth δ on the graphs.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let xi = 0, last = '';
    const exo = () => EXOS[xi];
    const axes = () => {
      const x = exo(), dp = 100 * depth(x.Rp * R_EARTH, x.Rs * R_SUN);
      const tMinor = niceUp((2.5 * x.P) / 60, [0.1, 0.2, 0.5, 1, 2, 5, 10, 20]);
      const tMajor = tMinor * (tMinor === 0.2 || tMinor === 2 || tMinor === 20 ? 5 : tMinor === 0.5 || tMinor === 5 ? 4 : 10);
      const fMinor = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2].filter((d) => d <= dp / 6).pop() ?? 0.001;
      const top = 100 + Math.ceil((0.35 * dp) / fMinor) * fMinor, bot = 100 - Math.ceil((1.35 * dp) / fMinor) * fMinor;
      return { dp, tMinor, tMajor, span: Math.ceil((2.5 * x.P) / tMajor) * tMajor, fMinor, top, bot, tau: duration(x) };
    };
    const xS = c.select<string>({ label: S.pl, options: EXOS.map((x, i) => ({ value: String(i), text: `${x.name} (${x.year})` })), value: '0', onChange: (v) => { xi = Number(v); pE.clear(); dE.clear(); } });
    const pE = c.entry({ label: S.P, unit: S.day }), dE = c.entry({ label: S.dep, unit: '%' });
    type Row = { i: number; P: number; d: number; ok: boolean };
    const props = (r: { i: number; P: number; d: number }) => {
      const x = EXOS[r.i], Rp = planetRadius(r.d / 100, x.Rs), a = semiMajor(r.P, x.Ms), Sv = insolation(starLum(x.Rs, x.Ts), a);
      return { Rp, a, Sv, k: S.kinds[kind(Rp)], hz: habitable(Sv) };
    };
    const recB = c.button(c.w.record, () => {
      const P = pE.read(), d = dE.read(), x = exo(), ax = axes();
      if (P === null || d === null || P <= 0 || d <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(P - x.P) <= ax.tMinor + 1e-9 + kit.slack(x.P) && Math.abs(d - ax.dp) <= ax.fMinor + 1e-9 + kit.slack(ax.dp);
      const r = { i: xi, P, d, ok }, p = props(r);
      table.add(r);
      last = `${x.name}: Rp = ${c.n(p.Rp, 2)} R⊕, a = ${c.n(p.a, p.a < 0.1 ? 4 : 3)}, S = ${c.n(p.Sv, 2)}; ${p.k}, ${p.hz ? S.hz : S.nohz}`;
      c.msg.say(ok ? S.ok : S.bad(c.n(x.P, 2), c.n(ax.dp, 3)));
      c.result({ planet: x.id, P, depth: d, Rp: p.Rp, a: p.a, S: p.Sv, habitable: p.hz ? 1 : 0, correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', xS.el), c.group('', pE.el, dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => EXOS[r.i].name },
      { head: S.col.P, cell: (r) => c.n(r.P, 2) },
      { head: S.col.d, cell: (r) => c.n(r.d, 3) },
      { head: S.col.R, cell: (r) => c.n(props(r).Rp, 2) },
      { head: S.col.a, cell: (r) => c.n(props(r).a, 4) },
      { head: S.col.S, cell: (r) => c.n(props(r).Sv, 2) },
      { head: S.col.k, cell: (r) => props(r).k },
      { head: S.col.hz, cell: (r) => (props(r).hz ? S.yes : S.no) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);

    const frame = (x0: number, x1: number, y: number, h: number, t0: number, t1: number, tStep: number, tLab: number, ax: ReturnType<typeof axes>, unitT: string) => {
      kit.box(ctx, x0, y, x1 - x0, h, '#fff', D.line, 0);
      const X = (t: number) => x0 + ((t - t0) / (t1 - t0)) * (x1 - x0), Y = (f: number) => y + ((ax.top - f) / (ax.top - ax.bot)) * h;
      for (let k = Math.ceil(t0 / tStep - 1e-9); k * tStep <= t1 + 1e-9; k++) {
        const t = k * tStep, maj = Math.abs(t / tLab - Math.round(t / tLab)) < 1e-6;
        kit.line(ctx, X(t), y, X(t), y + h, maj ? '#ced4da' : '#eef0f3', 1);
        if (maj) kit.txt(ctx, c.n(t, tLab < 1 ? 1 : 0), X(t), y + h + 12, { size: 11, color: D.mute });
      }
      const fd = Math.max(0, -Math.floor(Math.log10(ax.fMinor) + 1e-9)), nF = Math.round((ax.top - ax.bot) / ax.fMinor), lab = nF > 14 ? 5 : nF > 7 ? 2 : 1;
      for (let k = 0; k <= nF; k++) {
        const f = ax.bot + k * ax.fMinor;
        kit.line(ctx, x0, Y(f), x1, Y(f), Math.abs(f - 100) < 1e-9 ? '#adb5bd' : '#eef0f3', 1);
        if (Math.round((f - 100) / ax.fMinor) % lab === 0) kit.txt(ctx, c.n(f, fd), x0 - 5, Y(f), { size: 10, color: D.mute, align: 'right' });
      }
      kit.txt(ctx, unitT, x1, y + h + 27, { size: 12, align: 'right' });
      kit.txt(ctx, S.F, x0 - 52, y - 9, { size: 11, align: 'left', color: D.mute });
      return { X, Y };
    };

    c.view3d(() => ({ exo: exo() }));
    c.loop((_, time) => {
      const x = exo(), ax = axes(), rnd = F.rng(xi * 97 + 5);
      st.begin();
      // ── the star and the planet crossing it
      kit.box(ctx, 14, 14, 270, 164, '#eef2f8', D.line, 6);
      const R = 62, r = Math.max(1.2, (R * x.Rp * R_EARTH) / (x.Rs * R_SUN)), ph = ((time / 6) % 1) * 2 - 1;
      const g = ctx.createRadialGradient(149, 96, 0, 149, 96, R);
      g.addColorStop(0, F.tempColor(x.Ts)); g.addColorStop(1, F.tempColor(x.Ts * 0.8));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(149, 96, R, 0, Math.PI * 2); ctx.fill();
      kit.circle(ctx, 149 + ph * (R + r) * 1.6, 96, r, '#212529', null);
      // ── the card
      kit.txt(ctx, `${x.name} · ${x.year}`, 302, 30, { size: 18, weight: 700, align: 'left' });
      kit.txtWrap(ctx, L === 'kk' ? x.kk : x.en, 302, 58, 580, { size: 13, align: 'left' });
      kit.txt(ctx, S.star(c.n(x.Rs, 3), c.n(x.Ms, 3), c.n(x.Ts, 0)), 302, 112, { size: 12, align: 'left', color: D.mute });
      if (last) kit.txtWrap(ctx, `${S.res}: ${last}`, 302, 142, 580, { size: 12, align: 'left', color: D.green });
      // ── the whole record
      kit.txt(ctx, S.full, AX0, AY - 12, { size: 12, weight: 600, align: 'left' });
      const A = frame(AX0, AX1, AY, AH, 0, ax.span, ax.tMinor, ax.tMajor, ax, S.t);
      ctx.strokeStyle = '#1c7ed6'; ctx.lineWidth = 1.4; ctx.beginPath();
      for (let px = 0; px <= AX1 - AX0; px++) {
        const ta = (px / (AX1 - AX0)) * ax.span, tb = ((px + 1) / (AX1 - AX0)) * ax.span, tc = x.t0 + Math.round(((ta + tb) / 2 - x.t0) / x.P) * x.P;
        const f = 100 * Math.min(flux(x, ta), flux(x, tb), tc >= ta && tc <= tb ? flux(x, tc) : 1);
        px ? ctx.lineTo(AX0 + px, A.Y(f)) : ctx.moveTo(AX0, A.Y(f));
      }
      ctx.stroke();
      // ── one transit, zoomed
      const tc = x.t0 + x.P, wh = 1.6 * ax.tau * 24, hStep = niceUp((2 * wh) / 24, [0.1, 0.2, 0.5, 1, 2, 5]);
      kit.txt(ctx, S.zoom, BX0, BY - 12, { size: 12, weight: 600, align: 'left' });
      const B = frame(BX0, BX1, BY, BH, -wh, wh, hStep, hStep * (hStep === 0.2 || hStep === 2 ? 5 : hStep === 0.5 || hStep === 5 ? 4 : 2), ax, S.th);
      for (let k = 0; k <= 90; k++) {
        const th = -wh + (k / 90) * 2 * wh, f = 100 * flux(x, tc + th / 24) + (ax.fMinor / 5) * (rnd() + rnd() + rnd() - 1.5) * 2;
        kit.circle(ctx, B.X(th), B.Y(f), 2, '#1c7ed6', null);
      }
      // ── hints
      kit.box(ctx, 590, BY - 4, W - 604, BH + 34, D.soft, D.rule, 8);
      S.hint.forEach((s, k) => kit.txt(ctx, s, 606, BY + 22 + k * 36, { size: 14, align: 'left', weight: 600, color: D.line }));
    });
    c.msg.say(S.start);
  },
});
