/** 11.4B-1 The Hertzsprung–Russell diagram: read the peak of each star's spectrum (Wien's law gives T) and its bolometric magnitude, with the parallax find L and R, and place the star on the diagram. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { mark } from '../_lib/D-mech';
import { sci } from '../_lib/E-waves';
import { magnifier, readoutStrip } from '../_lib/QA-E';
import { STARS, T_SUN, M_SUN, radius, msLum, spectrum, readPeak, peakNm, wienT, distPc, appMag, absFromApp, lumFrom, type Group } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жұлдыздардың спектрі мен жарқырауын өлшеу арқылы Герцшпрунг–Рассел диаграммасын құру: спектрдің максимумы бойынша температурасын, болометрлік жұлдыздық шамасы мен параллаксы бойынша жарқырауын, сосын радиусын анықтау және жұлдыздардың негізгі топтарын (бас тізбек, гиганттар, асқын гиганттар, ақ ергежейлілер) табу.',
    equipment: ['Ғарыштық телескоптың спектрометрі (курсоры және сандық табло бар)', 'Болометр — жұлдыздың барлық толқын ұзындықтарындағы сәулесін өлшейтін фотометр (шкаласы $0,1^m$)', 'Жұлдыздардың параллакстар каталогы', 'Герцшпрунг–Рассел диаграммасының бланкісі (логарифмдік осьтер)'],
    theory: [
      'Жұлдыз абсолют қара денеге жуық сәуле шығарады. Оның спектрінің максимумы Вин заңына бағынады: $λ_"max"T = b$, $b = 2,898·10^6$ нм·К. Демек жұлдыз бетінің температурасы $$T = b/{λ_"max"}$$ Ыстық жұлдыздың максимумы ультракүлгін аймақта, суық жұлдыздікі — инфрақызыл аймақта.',
      'Жұлдызға дейінгі қашықтық жылдық параллакс $p$ бойынша табылады: $d = 1/p$ (парсек, $p$ — доғалық секундпен). Болометрлік көрінерлік жұлдыздық шама $m$ мен қашықтық бойынша абсолют шама: $M = m + 5 - 5 "lg" d$. Жұлдыздың жарқырауы (Күннің бірлігімен): $$L/{L_☉} = 10^{0,4(M_☉ - M)}$$ мұндағы $M_☉ = 4,74$.',
      'Жарқырау Стефан–Больцман заңымен анықталады: $L = 4πR^2σT^4$. Күннің бірліктерімен $$R/{R_☉} = √{L/{L_☉}}·(T_☉/T)^2$$ мұндағы $T_☉ = 5772$ К.',
      'Герцшпрунг–Рассел диаграммасы — $L$-дің $T$-ға тәуелділігі; температура осі оңнан солға қарай өседі, екі ось те логарифмдік. Жұлдыздардың көпшілігі бас тізбекте жатыр; одан жоғары — гиганттар мен асқын гиганттар, төменгі сол жақта — ақ ергежейлілер.',
    ],
    steps: [
      'Жұлдызды таңдаңыз. Спектрометрде курсорды (жүгірткімен немесе графикте тінтуірмен) жылжытып, табло көрсететін қарқындылық $I$ ең үлкен болатын толқын ұзындығын $λ_"max"$ табыңыз. Максимумның маңында курсорды $0,5$ нм-ден жылжытыңыз.',
      'Болометрдің шкаласынан (ұлғайтқышпен) жұлдыздың көрінерлік шамасын $m$ $0,1^m$ дәлдікпен оқыңыз. Жұлдыздың параллаксын $p$ карточкадан алыңыз.',
      'Жұлдыздың тобын таңдап, $λ_"max"$ мен $m$ мәндерін енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Кестеде $T$, $d$, $L$ және $R$ есептеледі, жұлдыз диаграммада сіздің өлшеулеріңіз бойынша орналасады.',
      'Әр топтан жұлдыздар алып, кемінде 10 жұлдызды өлшеңіз. «Аймақтар» көрінісін қосып, тұрақты радиус сызықтарымен салыстырыңыз.',
    ],
    questions: [
      'Сіздің өлшеулеріңіз бойынша қай жұлдыз ең ыстық, қайсысы ең суық? Олардың спектр максимумдары спектрдің қай аймағында жатыр?',
      'Бетельгейзе мен Сириус B-ның радиустары неше есе ерекшеленеді? Мұны диаграммадан қалай байқауға болады?',
      'Антарес пен Барнард жұлдызы — екеуі де M класты суық жұлдыздар. Сіздің өлшеулеріңіз бойынша олардың жарқыраулары неше есе ерекшеленеді? Мұның себебі неде?',
      '$λ_"max"$-ты $1$ % қателікпен анықтау $T$ мен $R$-дің қателігіне қалай әсер етеді?',
    ],
  },
  en: {
    aim: 'To build the Hertzsprung–Russell diagram from measurements of the spectra and the brightness of stars: to find each star’s temperature from the peak of its spectrum, its luminosity from its bolometric magnitude and parallax, then its radius, and to find the main groups of stars (main sequence, giants, supergiants, white dwarfs).',
    equipment: ['The spectrometer of a space telescope (with a cursor and a digital display)', 'A bolometer: a photometer measuring a star’s light at all wavelengths (scale $0.1^m$)', 'A catalogue of stellar parallaxes', 'A blank Hertzsprung–Russell diagram (logarithmic axes)'],
    theory: [
      'A star radiates nearly like a black body. The peak of its spectrum obeys Wien’s law $λ_"max"T = b$, $b = 2.898·10^6$ nm·K, so the surface temperature of the star is $$T = b/{λ_"max"}$$ A hot star peaks in the ultraviolet, a cool one in the infrared.',
      'The distance to a star follows from its annual parallax $p$: $d = 1/p$ (parsecs, $p$ in seconds of arc). From the apparent bolometric magnitude $m$ and the distance, the absolute magnitude is $M = m + 5 - 5 "lg" d$, and the luminosity in solar units is $$L/{L_☉} = 10^{0.4(M_☉ - M)}$$ where $M_☉ = 4.74$.',
      'The luminosity follows the Stefan–Boltzmann law $L = 4πR^2σT^4$. In solar units $$R/{R_☉} = √{L/{L_☉}}·(T_☉/T)^2$$ where $T_☉ = 5772$ K.',
      'The Hertzsprung–Russell diagram shows $L$ against $T$; temperature grows from right to left and both axes are logarithmic. Most stars lie on the main sequence; above it are the giants and supergiants, at the lower left the white dwarfs.',
    ],
    steps: [
      'Choose a star. On the spectrometer move the cursor (with its slider or by dragging on the graph) to find the wavelength $λ_"max"$ at which the intensity $I$ on the display is largest. Near the peak move the cursor in $0.5$ nm steps.',
      'On the scale of the bolometer (with the magnifier) read the apparent magnitude $m$ of the star to $0.1^m$. Take the parallax $p$ of the star from its card.',
      'Choose the group of the star, enter $λ_"max"$ and $m$, and press Record in the table. The table works out $T$, $d$, $L$ and $R$, and the star appears on the diagram where your measurements put it.',
      'Measure at least 10 stars, some from each group. Turn on Regions and compare with the lines of equal radius.',
    ],
    questions: [
      'From your measurements, which star is the hottest and which the coolest? In which part of the spectrum do their peaks lie?',
      'How many times does the radius of Betelgeuse differ from that of Sirius B? How can you see this on the diagram?',
      'Antares and Barnard’s Star are both cool class M stars. From your measurements, how many times do their luminosities differ? Why?',
      'How does a $1$ % error in $λ_"max"$ affect the errors of $T$ and $R$?',
    ],
  },
};

const W = 900, H = 560, PX0 = 540, PY0 = 34, PW = 338, PH = 446, LT0 = 4.65, LT1 = 3.38, LL0 = -4.5, LL1 = 6;
const SX = 64, SY = 52, SW = 390, SH = 150, MX0 = 44, MX1 = 440, MY = 336, M0 = -2, M1 = 12;
const GCOL: Record<Group, string> = { ms: '#2f8a4a', giant: '#d9822b', super: '#d64535', dwarf: '#1d6fd8' };
const CLASSES: [string, number, number][] = [['O', 44000, 30000], ['B', 30000, 10000], ['A', 10000, 7500], ['F', 7500, 6000], ['G', 6000, 4900], ['K', 4900, 3700], ['M', 3700, 2400]];
const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶' };
const LIST = STARS.filter((s) => s.plx > 0);
/** Where the lines of equal radius are labelled (the luminosity on each line, chosen to keep clear of the stars). */
const RLAB = new Map([[0.01, 10 ** -2.6], [0.1, 10 ** -1.5], [1, 10 ** -0.5], [10, 10 ** 2.4], [100, 10 ** 4.3]]); // 1000 R☉ is labelled at the right edge
/** Labels of close neighbours on the diagram: side (−1 left of the dot) and shift down. */
const LPOS: Record<string, [number, number]> = { sirius: [-1, 3], antares: [-1, 9], deneb: [1, 2], pollux: [-1, 9] };
/** Width of the spectrometer's window for a peak at p nm. */
const spanFor = (p: number) => [250, 400, 600, 1000, 1500, 2000, 3000].find((v) => v >= 2.6 * p) ?? 3000;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Жұлдыздың спектрі курсорымен, болометр шкаласы ұлғайтқышпен, жұлдыз карточкасы және Герцшпрунг–Рассел диаграммасы', star: 'Жұлдыз', grp: 'Тобы', reg: 'Аймақтар', hide: 'жасыру', showR: 'көрсету', cur: 'Курсор λ', lam: 'λ_max', m: 'Шамасы m', nm: 'нм', mag: 'ᵐ', next: 'Келесі жұлдыз', g: { ms: 'бас тізбек', giant: 'гигант', super: 'асқын гигант', dwarf: 'ақ ергежейлі' } as Record<Group, string>, T: 'T, К', Lum: 'L, L☉', K: 'К', spec: 'Спектрометр: жұлдыздың спектрі', I: 'I, салыст. бірл.', uv: 'УК', ir: 'ИҚ', bolo: 'Болометр: көрінерлік болометрлік жұлдыздық шама m', zoom: 'Ұлғайтқыш', sp: 'Спектрлік класы', plx: 'Параллаксы (каталог)', consts: `b = 2,898·10⁶ нм·К,   T☉ = ${T_SUN} К,   M☉ = ${c.n(M_SUN, 2)}`, need: 'λ_max мен m мәндерін енгізіңіз.', ok: 'Тамаша! Көрсетулер да, тобы да дұрыс.', badR: (a: string, b: string) => `Көрсетулер дәл емес: λ_max ≈ ${a} нм, m ≈ ${b}ᵐ.`, badG: (g: string) => `Көрсетулер дұрыс, бірақ жұлдыздың тобы — ${g}.`, done: (k: number, n: number) => `Өлшенді: ${k} / ${n}`, sun: 'Күн', col: { n: '№', s: 'Жұлдыз', lam: 'λ_max, нм', T: 'T, К', m: 'm', d: 'd, пк', L: 'L, L☉', R: 'R, R☉', g: 'Тобы', r: 'Оқу', okg: 'Тобы ✓' }, start: 'Курсорды жылжытып, спектрдің максимумын табыңыз; болометрден m-ді оқыңыз.' },
      { scene: 'A star’s spectrum with a cursor, the bolometer scale with a magnifier, a star card and the Hertzsprung–Russell diagram', star: 'Star', grp: 'Group', reg: 'Regions', hide: 'hidden', showR: 'shown', cur: 'Cursor λ', lam: 'λ_max', m: 'Magnitude m', nm: 'nm', mag: 'mag', next: 'Next star', g: { ms: 'main sequence', giant: 'giant', super: 'supergiant', dwarf: 'white dwarf' } as Record<Group, string>, T: 'T, K', Lum: 'L, L☉', K: 'K', spec: 'Spectrometer: the spectrum of the star', I: 'I, arb. units', uv: 'UV', ir: 'IR', bolo: 'Bolometer: apparent bolometric magnitude m', zoom: 'Magnifier', sp: 'Spectral class', plx: 'Parallax (catalogue)', consts: `b = 2.898·10⁶ nm·K,   T☉ = ${T_SUN} K,   M☉ = ${c.n(M_SUN, 2)}`, need: 'Enter λ_max and m.', ok: 'Excellent! Both the readings and the group are right.', badR: (a: string, b: string) => `The readings are off: λ_max ≈ ${a} nm, m ≈ ${b} mag.`, badG: (g: string) => `The readings are right, but the star is a ${g}.`, done: (k: number, n: number) => `Measured: ${k} / ${n}`, sun: 'Sun', col: { n: 'No.', s: 'Star', lam: 'λ_max, nm', T: 'T, K', m: 'm', d: 'd, pc', L: 'L, L☉', R: 'R, R☉', g: 'Group', r: 'Readings', okg: 'Group ✓' }, start: 'Move the cursor to find the peak of the spectrum; read m on the bolometer.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const X = (T: number) => PX0 + ((LT0 - Math.log10(T)) / (LT0 - LT1)) * PW;
    const Y = (Lum: number) => PY0 + ((LL1 - Math.log10(Lum)) / (LL1 - LL0)) * PH;
    const MX = (m: number) => MX0 + ((m - M0) / (M1 - M0)) * (MX1 - MX0);
    let si = 0, regions = false, lam = 0;
    const star = () => LIST[si];
    const gain = (i: number) => 0.62 + 0.3 * ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const counts = () => Math.round(9000 * gain(si) * spectrum(lam, star().T));
    const span = () => spanFor(peakNm(star().T));
    const lumS = (v: number) => (v >= 1e4 || v < 0.01 ? sci(v, 2, L) : c.n(v, v < 1 ? 3 : v < 100 ? 1 : 0));
    const fmtR = (R: number) => (R < 0.1 ? c.n(R, 4) : c.n(R, R < 10 ? 2 : 0));
    const done = new Map<string, { T: number; L: number; g: Group }>();

    const sS = c.select<string>({ label: S.star, options: LIST.map((s, i) => ({ value: String(i), text: s[L] })), value: '0', onChange: (v) => pick(Number(v)) });
    const gS = c.select<Group>({ label: S.grp, options: (['ms', 'giant', 'super', 'dwarf'] as Group[]).map((g) => ({ value: g, text: S.g[g] })), value: 'ms', onChange: () => {} });
    const rS = c.select<'0' | '1'>({ label: S.reg, options: [{ value: '0', text: S.hide }, { value: '1', text: S.showR }], value: '0', onChange: (v) => { regions = v === '1'; } });
    const cS = c.slider({ label: S.cur, unit: S.nm, min: 10, max: 3000, step: 0.5, value: 100, digits: 1, onInput: (v) => { lam = Math.min(v, span()); if (v > span()) cS.set(lam, true); } });
    const lE = c.entry({ label: S.lam, unit: S.nm }), mE = c.entry({ label: S.m, unit: S.mag });
    const pick = (i: number) => { si = i; lam = Math.round(span() * 0.82); cS.set(lam, true); lE.clear(); mE.clear(); };
    type Row = { s: string; lam: number; m: number; T: number; d: number; L: number; R: number; g: Group; okR: boolean; okG: boolean };
    const recB = c.button(c.w.record, () => {
      const s = star(), l = lE.read(), m = mE.read();
      if (l === null || m === null || l <= 0) { c.msg.say(S.need); return; }
      const pk = readPeak(s.T), mt = appMag(s.L, s.plx);
      const okR = Math.abs(l - pk) <= 0.02 * pk + kit.slack(pk) && Math.abs(m - mt) <= 0.05 + 1e-9 + kit.slack(mt), okG = gS.value === s.group;
      const T = wienT(l), Lm = lumFrom(m, s.plx), R = radius(Lm, T);
      table.add({ s: s[L], lam: l, m, T, d: distPc(s.plx), L: Lm, R, g: gS.value, okR, okG });
      done.set(s.id, { T, L: Lm, g: gS.value });
      c.msg.say(!okR ? S.badR(c.n(pk, 1), c.n(mt, 2)) : okG ? S.ok : S.badG(S.g[s.group]));
      c.result({ star: s.id, lambda_nm: l, m, T_K: Math.round(T), L_sun: Lm, R_sun: R, readings: okR ? 1 : 0, group: okG ? 1 : 0 });
    }, 'pri');
    const nextB = c.button(S.next, () => {
      const k = LIST.findIndex((s, i) => i > si && !done.has(s.id)), j = k >= 0 ? k : LIST.findIndex((s) => !done.has(s.id));
      pick(j >= 0 ? j : (si + 1) % LIST.length);
      (sS.el.querySelector('select') as HTMLSelectElement).value = String(si); sS.value = String(si);
    });
    c.panel(c.group('', sS.el, cS.el, gS.el, rS.el), c.group('', lE.el, mE.el, c.acts(recB, nextB)));
    pick(0);
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => r.s },
      { head: S.col.lam, cell: (r) => c.n(r.lam, 1) },
      { head: S.col.T, cell: (r) => c.n(Math.round(r.T / 10) * 10, 0) },
      { head: S.col.m, cell: (r) => c.n(r.m, 2) },
      { head: S.col.d, cell: (r) => c.n(r.d, r.d < 10 ? 2 : r.d < 100 ? 1 : 0) },
      { head: S.col.L, cell: (r) => lumS(r.L) },
      { head: S.col.R, cell: (r) => fmtR(r.R) },
      { head: S.col.g, cell: (r) => S.g[r.g] },
      { head: S.col.r, cell: (r) => mark(r.okR) },
      { head: S.col.okg, cell: (r) => mark(r.okG) },
    ]);
    F.dragger(st, {
      pick: (x, y) => (x >= SX - 6 && x <= SX + SW + 6 && y >= SY && y <= SY + SH + 8 ? 1 : null),
      move: (_, x) => { lam = Math.max(10, Math.min(span(), Math.round(((x - SX) / SW) * span() * 2) / 2)); cS.set(lam, true); },
      drop: () => {},
    });

    const starDot = (x: number, y: number, T: number, r: number, ring?: string) => kit.circle(ctx, x, y, r, F.tempColor(T), ring ?? 'rgba(20,17,15,0.55)', ring ? 2 : 1);
    /** The bolometer's scale (thin lines inside the magnifier, k is its scale). */
    const boloScale = (k: number, m: number) => {
      ctx.fillStyle = '#fbfaf5'; ctx.fillRect(MX0 - 12, MY - 24, MX1 - MX0 + 24, 40);
      kit.line(ctx, MX0, MY, MX1, MY, D.ink, 1.2 / k);
      for (let i = 0; i <= (M1 - M0) * 10; i++) {
        const v = M0 + i / 10, x = MX(v), Lt = i % 10 === 0 ? 11 : i % 5 === 0 ? 8 : 5;
        kit.line(ctx, x, MY, x, MY - Lt, D.ink, (i % 10 === 0 ? 1.2 : 0.7) / k);
        if (i % 10 === 0) kit.txt(ctx, c.n(v, 0), x, MY - 18, { size: k > 1 ? 11 / k : 10, color: D.ink });
      }
      const x = MX(m);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(x, MY + 1); ctx.lineTo(x - 5, MY + 12); ctx.lineTo(x + 5, MY + 12); ctx.closePath(); ctx.fill();
      kit.line(ctx, x, MY + 4, x, MY - 13, D.red, 1.4 / k);
    };

    c.view3d(() => ({ star: star(), si, lam }));
    c.loop(() => {
      const s = star(), sp = span();
      st.begin();
      // ── the spectrometer
      kit.box(ctx, 14, 14, 456, 260, D.soft, D.rule, 8);
      kit.txt(ctx, S.spec, 28, 30, { size: 13, weight: 700, align: 'left' });
      ctx.fillStyle = '#fff'; ctx.fillRect(SX, SY, SW, SH);
      const step = [25, 50, 100, 200, 250, 500].find((v) => sp / v <= 8) ?? 500;
      for (let v = 0; v <= sp + 1e-9; v += step) { const x = SX + (v / sp) * SW; kit.line(ctx, x, SY, x, SY + SH, D.rule, 1); kit.txt(ctx, c.n(v, 0), x, SY + SH + 20, { size: 10, color: D.mute }); }
      for (let q = 1; q <= 4; q++) kit.line(ctx, SX, SY + SH - (q * SH) / 4.4, SX + SW, SY + SH - (q * SH) / 4.4, D.rule, 1);
      for (let x = 0; x < SW; x += 2) { const nm = ((x + 1) / SW) * sp; if (nm >= 380 && nm <= 750) { ctx.fillStyle = F.wavelengthColor(nm, 0.9); ctx.fillRect(SX + x, SY + SH + 2, 2.2, 6); } }
      if (sp > 300) { const xv = SX + (380 / sp) * SW; kit.txt(ctx, S.uv, Math.max(SX + 12, xv - 14), SY + SH + 6, { size: 9, color: D.violet }); }
      if (sp > 800) kit.txt(ctx, S.ir, Math.min(SX + SW - 10, SX + (750 / sp) * SW + 14), SY + SH + 6, { size: 9, color: D.red });
      const yOf = (v: number) => SY + SH - (v * SH) / 1.1;
      ctx.save(); ctx.beginPath(); ctx.rect(SX, SY, SW, SH); ctx.clip();
      ctx.beginPath(); ctx.moveTo(SX, SY + SH);
      for (let i = 0; i <= 700; i++) { const nm = Math.max(1, (i / 700) * sp); ctx.lineTo(SX + (i / 700) * SW, yOf(spectrum(nm, s.T))); }
      ctx.lineTo(SX + SW, SY + SH); ctx.closePath(); ctx.fillStyle = 'rgba(122,79,194,0.10)'; ctx.fill();
      ctx.strokeStyle = D.violet; ctx.lineWidth = 1.8; ctx.stroke();
      const xc = SX + (lam / sp) * SW;
      kit.line(ctx, xc, SY, xc, SY + SH, D.red, 1.4);
      kit.circle(ctx, xc, yOf(spectrum(lam, s.T)), 4, '#fff', D.red, 2);
      ctx.restore();
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.2; ctx.strokeRect(SX, SY, SW, SH);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(xc, SY - 1); ctx.lineTo(xc - 6, SY - 9); ctx.lineTo(xc + 6, SY - 9); ctx.closePath(); ctx.fill();
      kit.txt(ctx, S.I, SX + 5, SY + 9, { size: 10, color: D.mute, align: 'left', bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, `λ, ${S.nm}`, SX + SW, SY + SH + 34, { size: 11, align: 'right', color: D.ink });
      readoutStrip(ctx, 28, 238, 300, [[`λ = ${c.n(lam, 1)} ${S.nm}`, '#ffc078'], [`I = ${counts()}`, '#8ef58e']]);
      // ── the bolometer with a magnifier
      const m = appMag(s.L, s.plx);
      kit.box(ctx, 14, 286, 456, 156, D.soft, D.rule, 8);
      kit.txt(ctx, S.bolo, 28, 302, { size: 13, weight: 700, align: 'left' });
      boloScale(1, m);
      const zx = Math.max(MX0 + 50, Math.min(MX1 - 50, MX(m)));
      magnifier(ctx, [zx - 65, MY - 23, 130, 26], [MX0 - 4, 358, 400, 80], (k) => boloScale(k, m), '');
      // ── the star card
      kit.box(ctx, 14, 452, 456, 94, D.soft, D.rule, 8);
      kit.txt(ctx, s[L], 28, 470, { size: 16, weight: 700, align: 'left' });
      kit.txt(ctx, `${S.sp}: ${s.sp}`, 28, 492, { size: 12, align: 'left' });
      kit.txt(ctx, `${S.plx}: p = ${c.n(s.plx / 1000, s.plx < 10 ? 5 : 4)}″`, 28, 512, { size: 12, align: 'left' });
      kit.txt(ctx, S.consts, 28, 532, { size: 11, align: 'left', color: D.mute });
      starDot(432, 482, s.T, 18);
      kit.txt(ctx, S.done(done.size, LIST.length), 456, 532, { size: 11, align: 'right', color: D.mute });

      // ── the HR diagram
      kit.box(ctx, PX0, PY0, PW, PH, '#fff', D.line, 0);
      for (const [k, a, b] of CLASSES) {
        const x0 = Math.max(PX0, X(a)), x1 = Math.min(PX0 + PW, X(b));
        ctx.fillStyle = F.tempColor(Math.sqrt(a * b)); ctx.globalAlpha = 0.25; ctx.fillRect(x0, PY0, x1 - x0, 18); ctx.globalAlpha = 1;
        kit.txt(ctx, k, (x0 + x1) / 2, PY0 + 9, { size: 12, weight: 700, color: D.line });
      }
      for (let e = -4; e <= 6; e++) {
        const y = Y(10 ** e); kit.line(ctx, PX0, y, PX0 + PW, y, D.rule, 1);
        kit.txt(ctx, `10${String(e).split('').map((ch) => SUP[ch]).join('')}`, PX0 - 6, y, { size: 11, color: D.mute, align: 'right' });
      }
      for (const T of [30000, 20000, 10000, 7000, 5000, 3000]) {
        const x = X(T); kit.line(ctx, x, PY0 + 18, x, PY0 + PH, D.rule, 1);
        kit.txt(ctx, c.n(T, 0), x, PY0 + PH + 12, { size: 10, color: D.mute });
      }
      kit.txt(ctx, S.T, PX0 + PW, PY0 + PH + 28, { size: 12, align: 'right' });
      kit.txt(ctx, S.Lum, PX0 - 44, PY0 - 14, { size: 12, align: 'left' });
      ctx.save(); ctx.beginPath(); ctx.rect(PX0, PY0 + 18, PW, PH - 18); ctx.clip();
      if (regions) {
        ctx.fillStyle = 'rgba(47,138,74,0.12)'; ctx.beginPath();
        for (let lt = LT1; lt <= LT0; lt += 0.02) { const T = 10 ** lt; ctx.lineTo(X(T), Y(msLum(T) * 4)); }
        for (let lt = LT0; lt >= LT1; lt -= 0.02) { const T = 10 ** lt; ctx.lineTo(X(T), Y(msLum(T) / 4)); }
        ctx.fill();
        for (const R of [0.01, 0.1, 1, 10, 100, 1000]) {
          const l = (T: number) => R * R * (T / T_SUN) ** 4;
          kit.line(ctx, X(10 ** LT1), Y(l(10 ** LT1)), X(10 ** LT0), Y(l(10 ** LT0)), 'rgba(98,101,111,0.45)', 1, [5, 4]);
          const Ll = RLAB.get(R) ?? l(10 ** LT1), Tl = T_SUN * (Ll / (R * R)) ** 0.25, edge = !RLAB.has(R);
          kit.txt(ctx, `${c.n(R, R < 1 ? 2 : 0)} R☉`, edge ? PX0 + PW - 3 : X(Tl), Y(Ll) - (edge ? 8 : 0), { size: 10, color: D.mute, bg: 'rgba(255,255,255,0.85)', align: edge ? 'right' : 'center' });
        }
        kit.txt(ctx, S.g.ms, X(15000), Y(msLum(15000)) + 34, { size: 11, weight: 600, color: GCOL.ms });
        kit.txt(ctx, S.g.giant, X(5600), Y(1500), { size: 11, weight: 600, color: GCOL.giant });
        kit.txt(ctx, S.g.super, X(9000), Y(6e3), { size: 11, weight: 600, color: GCOL.super });
        kit.txt(ctx, S.g.dwarf, X(14000), Y(0.0006), { size: 11, weight: 600, color: GCOL.dwarf });
      }
      kit.circle(ctx, X(T_SUN), Y(1), 6, '#ffd43b', D.ink, 1.2); kit.circle(ctx, X(T_SUN), Y(1), 1.6, D.ink, null);
      kit.txt(ctx, S.sun, X(T_SUN) + 9, Y(1) + 9, { size: 10, align: 'left', color: D.mute });
      for (const q of LIST) {
        const r = done.get(q.id); if (!r) continue;
        starDot(X(r.T), Y(r.L), r.T, q.id === s.id ? 6.5 : 5, GCOL[r.g]);
        const [side, dy] = LPOS[q.id] ?? [X(r.T) > PX0 + PW - 110 ? -1 : 1, -8], right = side < 0;
        kit.txt(ctx, q[L], X(r.T) + (right ? -8 : 8), Y(r.L) + dy, { size: 9.5, align: right ? 'right' : 'left', color: D.line });
      }
      ctx.restore();
      let lx = PX0 - 40;
      (['ms', 'giant', 'super', 'dwarf'] as Group[]).forEach((g) => {
        kit.circle(ctx, lx + 6, 538, 5.5, GCOL[g], null);
        ctx.font = kit.FONT(11); const w = ctx.measureText(S.g[g]).width;
        kit.txt(ctx, S.g[g], lx + 16, 538, { size: 11, align: 'left' });
        lx += w + 34;
      });
    });
    c.msg.say(S.start);
  },
});
