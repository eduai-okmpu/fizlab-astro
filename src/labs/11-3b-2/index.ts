/** 11.3B-2 The Bohr model and the hydrogen spectrum: measure the diffraction angles of the Balmer lines with a grating goniometer, get λ = d·sinθ and find the Rydberg constant from the slope of 1/λ against (1/2² − 1/m²). */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as B from '../_lib/QA-B';
import * as Q from '../_lib/QA-F';
import { level, factor, BALMER, D_NM, LC, angleOf, lambdaFrom, lineAt, rydbergOrigin, R_BOHR } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Сутегі спектрінің Бальмер сериясы сызықтарының толқын ұзындықтарын дифракциялық торы бар гониометрмен өлшеу, Ридберг тұрақтысын тәжірибеден анықтап, оны Бор теориясы берген мәнмен салыстыру.',
    equipment: ['Сутегі толтырылған спектрлік түтік және жоғары вольтты қоректендіру көзі', 'Гониометр: коллиматор, айналмалы үстел, көру түтігі', 'Дифракциялық тор (1 мм-де 600 штрих)', 'Нониусы бар бұрыштар шкаласы және ұлғайтқыш'],
    theory: [
      'Бор постулаттары: электрон атомда тек стационар орбиталар бойымен қозғалады және бұл кезде сәуле шығармайды; атом бір стационар күйден екіншісіне ауысқанда ғана фотон шығарады. Сутегі атомының энергия деңгейлері: $$E_n = -{13,6 "эВ"}/{n^2}$$',
      'Электрон $m$ деңгейден $n = 2$ деңгейге ауысқанда көрінетін жарық шығады (Бальмер сериясы): $$hν = E_m - E_2, 1/λ = R(1/{2^2} - 1/{m^2})$$ Бор теориясы бойынша $$R = {m_e e^4}/{8ε_0^2 h^3 c} = 1,097·10^7 "м"^{-1}$$',
      'Тордан өткен жарықтың бірінші ретті максимумы $θ$ бұрышта байқалады: $$d "sin" θ = λ$$ Тордың 1 мм-інде 600 штрих бар: $d = {1 "мм"}/600 = 1666,7 "нм"$.',
      'Шкаланың бөлігі $0,5°$. Нониустың 10 бөлігі шкаланың 9 бөлігіне тең, сондықтан бұрыш $0,05°$ дәлдікпен оқылады: бұрыш = нониус нөлінің сол жағындағы шкала мәні + шкала сызығымен дәл келген нониус сызығының мәні.',
    ],
    steps: [
      'Көру түтігін $0°$ күйге қойыңыз: окулярда саңылаудың ақшыл-күлгін бейнесі (нөлдік максимум) көрінеді. Шкаланың нөлі осы бағытқа келтірілген.',
      '«Көру түтігін бұру» жүгірткісімен (немесе түтікті суретте сүйреп) түтікті түсті сызық окулярға кіргенше бұрыңыз. «Микрометрлік бұранда» жүгірткісімен айқас сызықты сызықтың дәл ортасына келтіріңіз.',
      'Ұлғайтқыштағы нониус бойынша $θ$ бұрышын оқып, енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Кесте $λ = d "sin" θ$ мәнін есептейді. Деңгейлер диаграммасында бұл сызықты беретін ауысу жанады.',
      'Бальмер сериясының төрт сызығын да өлшеңіз: $H_α$ (қызыл), $H_β$ (көкшіл-жасыл), $H_γ$ (көк), $H_δ$ (күлгін).',
      '$1/λ$ шамасының $(1/{2^2} - 1/{m^2})$-қа тәуелділік графигінің еңісінен $R$ табыңыз және оны Бор теориясының мәнімен салыстырыңыз.',
    ],
    questions: [
      'Графигіңізден Ридберг тұрақтысының қандай мәні шықты? Ол Бор теориясының мәнінен неше пайызға ауытқиды? Нониустың $0,05°$ дәлдігі $λ$-ны қаншалықты дәл анықтауға мүмкіндік береді?',
      'Өзіңіз өлшеген $H_α$ толқын ұзындығы бойынша фотон энергиясын $hν = {hc}/λ$ эВ-пен есептеп, оны диаграммадағы $E_3 - E_2$ айырымымен салыстырыңыз.',
      'Неге бірінші ретті спектрде күлгін сызық орталыққа ең жақын, қызыл сызық ең алыс? Өз өлшеуіңіз бойынша $H_α$ сызығы екінші ретте қандай бұрышта көрінер еді?',
      'Бальмер сериясы шексіз көп сызықтан тұрады, бірақ сіз тек төртеуін көрдіңіз. Өзіңіз тапқан $R$ бойынша серияның шекарасын $λ_∞ = 4/R$ есептеңіз. Ол спектрдің қай аймағында жатыр?',
    ],
  },
  en: {
    aim: 'To measure the wavelengths of the Balmer lines of hydrogen with a grating goniometer, find the Rydberg constant from experiment and compare it with the value given by Bohr’s theory.',
    equipment: ['A hydrogen spectrum tube with a high-voltage supply', 'A goniometer: collimator, turntable and telescope', 'A diffraction grating (600 lines per mm)', 'An angle scale with a vernier and a magnifier'],
    theory: [
      'Bohr’s postulates: an electron in an atom moves only along stationary orbits and gives off no radiation while it does; the atom emits a photon only when it goes from one stationary state to another. The energy levels of hydrogen are $$E_n = -{13.6 "eV"}/{n^2}$$',
      'When the electron goes from level $m$ down to level $n = 2$, visible light is given off (the Balmer series): $$hν = E_m - E_2, 1/λ = R(1/{2^2} - 1/{m^2})$$ Bohr’s theory gives $$R = {m_e e^4}/{8ε_0^2 h^3 c} = 1.097·10^7 "m"^{-1}$$',
      'Light passing through a grating gives its first-order maximum at the angle $θ$ where $$d "sin" θ = λ$$ The grating has 600 lines per mm: $d = {1 "mm"}/600 = 1666.7 "nm"$.',
      'One division of the scale is $0.5°$. The 10 divisions of the vernier span 9 divisions of the scale, so the angle is read to $0.05°$: angle = scale value to the left of the vernier zero + the value of the vernier mark that lines up exactly with a scale mark.',
    ],
    steps: [
      'Set the telescope at $0°$: the eyepiece shows the pinkish-violet image of the slit (the zero-order maximum). The zero of the scale is set in this direction.',
      'With the "Turn the telescope" slider (or by dragging the telescope in the picture) turn the telescope until a coloured line enters the eyepiece. With the "Fine screw" slider put the crosshair exactly on the middle of the line.',
      'Read the angle $θ$ on the vernier in the magnifier, enter it and press "Record in the table". The table works out $λ = d "sin" θ$. The level diagram lights up the transition that gives this line.',
      'Measure all four Balmer lines: $H_α$ (red), $H_β$ (blue-green), $H_γ$ (blue) and $H_δ$ (violet).',
      'Find $R$ from the slope of the graph of $1/λ$ against $(1/{2^2} - 1/{m^2})$ and compare it with the value from Bohr’s theory.',
    ],
    questions: [
      'What value of the Rydberg constant did your graph give? By what percentage does it differ from Bohr’s value? How precisely does a vernier reading to $0.05°$ let you find $λ$?',
      'From your measured wavelength of $H_α$ work out the photon energy $hν = {hc}/λ$ in eV and compare it with the difference $E_3 - E_2$ on the diagram.',
      'Why is the violet line nearest to the centre and the red line farthest from it in the first-order spectrum? From your measurement, at what angle would $H_α$ appear in the second order?',
      'The Balmer series has infinitely many lines, yet you saw only four. From your value of $R$ work out the series limit $λ_∞ = 4/R$. In which part of the spectrum does it lie?',
    ],
  },
};

const W = 900, H = 500, G = { x: 205, y: 205 }, EP = { x: 565, y: 128, r: 92 }, FOV = 1; // eyepiece: ±1° field
const RAD = Math.PI / 180;
const yE = (e: number) => 478 - ((e + 3.4) / 3.4) * 122;
const LBLY: Record<number, number> = { 2: 478, 3: 412, 4: 394, 5: 380, 6: 366 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сутегі түтігі, дифракциялық торы бар гониометр, окулярдағы көрініс, нониус және сутегі атомының энергия деңгейлері', turn: 'Көру түтігін бұру', fine: 'Микрометрлік бұранда', th: 'Бұрыш θ', need: 'Нониус бойынша оқылған бұрышты енгізіңіз.', none: 'Айқас сызықта спектрлік сызық жоқ. Түтікті түсті сызық окулярға кіргенше бұрыңыз.', ok: (n: string, l: string) => `Дұрыс! ${n} сызығы, λ = ${l} нм.`, misread: 'Бұл оқу нониустың көрсетуіне сәйкес келмейді. Шкаламен дәл келетін нониус сызығын қайта іздеңіз.', offline: 'Айқас сызық сызықтың дәл ортасында емес. Микрометрлік бұрандамен түзетіңіз.', tube: 'H₂ түтігі', coll: 'коллиматор', tel: 'көру түтігі', grat: 'тор', ep: 'Окулярдағы көрініс', mag: 'Ұлғайтқыш: бұрыштар шкаласы және нониус', lev: 'Сутегінің энергия деңгейлері (Бальмер сериясы)', eV: 'эВ', ion: 'иондану', col: { i: '№', l: 'Сызық', m: 'm', th: 'θ, °', s: 'sin θ', lam: 'λ, нм', il: '1/λ, мкм⁻¹', f: '1/2² − 1/m²', ch: 'Тексеру' }, chart: '1/λ шамасының (1/2² − 1/m²)-қа тәуелділігі', res: (r: string, p: string) => `Графиктен: $R ≈ ${r}·10^7 "м"^{-1}$. Бор теориясы: $R = 1,097·10^7 "м"^{-1}$, айырмашылық ${p} %.` },
      { scene: 'A hydrogen tube, a grating goniometer, the view in the eyepiece, the vernier and the energy levels of the hydrogen atom', turn: 'Turn the telescope', fine: 'Fine screw', th: 'Angle θ', need: 'Enter the angle you read on the vernier.', none: 'There is no spectral line on the crosshair. Turn the telescope until a coloured line enters the eyepiece.', ok: (n: string, l: string) => `Correct! The ${n} line, λ = ${l} nm.`, misread: 'This reading does not match the vernier. Look again for the vernier mark that lines up with a scale mark.', offline: 'The crosshair is not exactly on the middle of the line. Correct it with the fine screw.', tube: 'H₂ tube', coll: 'collimator', tel: 'telescope', grat: 'grating', ep: 'View in the eyepiece', mag: 'Magnifier: angle scale and vernier', lev: 'Energy levels of hydrogen (Balmer series)', eV: 'eV', ion: 'ionisation', col: { i: 'No.', l: 'Line', m: 'm', th: 'θ, °', s: 'sin θ', lam: 'λ, nm', il: '1/λ, µm⁻¹', f: '1/2² − 1/m²', ch: 'Check' }, chart: '1/λ against (1/2² − 1/m²)', res: (r: string, p: string) => `From the graph: $R ≈ ${r}·10^7 "m"^{-1}$. Bohr’s theory: $R = 1.097·10^7 "m"^{-1}$, difference ${p} %.` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let coarse = 0, fine = 0, phase = 0;
    const tel = () => Math.max(-0.5, Math.min(27.5, coarse + fine));
    const done = new Set<number>();
    const hide = (s: kit.Slider) => { const b = s.el.querySelector('.kit-boxwrap') as HTMLElement | null; if (b) b.style.display = 'none'; return s; };
    const cS = hide(c.slider({ label: S.turn, unit: '°', min: 0, max: 27, step: 0.01, value: 0, onInput: (v) => (coarse = v) }));
    const fS = hide(c.slider({ label: S.fine, unit: '°', min: -0.5, max: 0.5, step: 0.005, value: 0, onInput: (v) => (fine = v) }));
    const tE = c.entry({ label: S.th, unit: '°' });
    type Row = { m: number; name: string; th: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = tE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const L = lineAt(tel(), 0.5);
      if (!L) { c.msg.say(S.none); return; }
      const ok = Math.abs(a - angleOf(L.nm)) <= LC + 1e-9 + kit.slack(angleOf(L.nm));
      table.add({ m: L.m, name: L.name, th: a, ok });
      if (ok) done.add(L.m);
      dots.points.push([factor(L.m, 2), 1000 / lambdaFrom(a)]);
      const R = rydbergOrigin(dots.points.map(([x, y]) => [x, y * 1e6]));
      fit.points = [[0, 0], [0.25, (0.25 * R) / 1e6]];
      res.set(S.res(c.n(R / 1e7, 3), c.n((Math.abs(R - R_BOHR) / R_BOHR) * 100, 1)));
      chart.draw();
      c.msg.say(ok ? S.ok(L.name, c.n(lambdaFrom(a), 1)) : Math.abs(a - tel()) > 0.03 ? S.misread : S.offline);
      c.result({ line: L.name, theta_deg: a, lambda_nm: Math.round(lambdaFrom(a) * 10) / 10 });
    }, 'pri');
    const res = c.note('');
    c.panel(c.group('', cS.el, fS.el), c.group('', tE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => r.name },
      { head: S.col.m, cell: (r) => String(r.m) },
      { head: S.col.th, cell: (r) => c.n(r.th, 2) },
      { head: S.col.s, cell: (r) => c.n(Math.sin(r.th * RAD), 4) },
      { head: S.col.lam, cell: (r) => c.n(lambdaFrom(r.th), 1) },
      { head: S.col.il, cell: (r) => c.n(1000 / lambdaFrom(r.th), 4) },
      { head: S.col.f, cell: (r) => c.n(factor(r.m, 2), 4) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: '1/2² − 1/m²', yLabel: S.col.il, x: [0, 0.25], y: [0, 2.8], legend: true });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });
    const fit = chart.add({ name: c.t('түзу 1/λ = R·x', 'line 1/λ = R·x'), color: '#9aa1ad', points: [], dash: [6, 4] });

    // drag the telescope by its body
    F.dragger(st, {
      pick: (x, y) => { const d = Math.hypot(x - G.x, y - G.y), a = -Math.atan2(y - G.y, x - G.x) / RAD; return d > 90 && d < 250 && Math.abs(a - tel()) < 6 + kit.slack(tel()) ? 1 : null; },
      move: (_, x, y) => { const a = -Math.atan2(y - G.y, x - G.x) / RAD; cS.set(Math.max(0, Math.min(27, a - fine)), true); coarse = cS.value; },
      drop: () => {},
    });

    const lineCol = (nm: number, a = 1) => F.wavelengthColor(nm, a);
    const slit = (x: number, rgb: string, I: number) => {
      const gr = ctx.createLinearGradient(x - 9, 0, x + 9, 0);
      gr.addColorStop(0, `rgba(${rgb},0)`); gr.addColorStop(0.5, `rgba(${rgb},${0.45 * I})`); gr.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = gr; ctx.fillRect(x - 9, EP.y - EP.r, 18, 2 * EP.r);
      ctx.fillStyle = `rgba(${rgb},${0.55 + 0.45 * I})`; ctx.fillRect(x - 1.5, EP.y - EP.r, 3, 2 * EP.r);
    };
    const rgbOf = (nm: number) => lineCol(nm).replace(/^rgba\(|,[\d.]+\)$/g, '');
    c.view3d(() => ({ tel: tel() }));
    c.loop((dt) => {
      phase += dt;
      const th = tel(), cur = lineAt(th, FOV);
      st.begin();
      // —— the goniometer seen from above ——
      const glow = 0.75 + 0.08 * Math.sin(phase * 9) + 0.05 * Math.sin(phase * 23);
      kit.box(ctx, 22, 140, 26, 130, `rgba(226,120,200,${0.25 * glow})`, D.line, 12);
      kit.box(ctx, 31, 150, 8, 110, `rgba(214,90,190,${glow})`, null, 4);
      kit.box(ctx, 27, 130, 16, 12, D.metalDark, null, 2); kit.box(ctx, 27, 268, 16, 12, D.metalDark, null, 2);
      kit.txt(ctx, S.tube, 35, 296, { size: 11, color: D.mute });
      kit.box(ctx, 60, G.y - 9, 92, 18, '#c9ced6', D.line, 3); kit.box(ctx, 56, G.y - 6, 5, 12, '#30333a', null, 1);
      kit.txt(ctx, S.coll, 106, G.y - 22, { size: 11, color: D.mute });
      kit.circle(ctx, G.x, G.y, 40, '#eef0f3', D.rule, 1);
      // diffracted rays (first order) and the straight-through beam
      kit.line(ctx, 152, G.y, G.x, G.y, 'rgba(226,120,200,0.6)', 3);
      kit.line(ctx, G.x, G.y, G.x + 236, G.y, 'rgba(226,120,200,0.45)', 2);
      for (const l of BALMER) { const a = angleOf(l.nm) * RAD; kit.line(ctx, G.x, G.y, G.x + 236 * Math.cos(a), G.y - 236 * Math.sin(a), lineCol(l.nm, 0.3 + 0.4 * l.I), 2); }
      // the scale ring, with numbers every 10°
      ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(G.x, G.y, 72, -40 * RAD, 10 * RAD); ctx.stroke();
      for (let d = -10; d <= 40; d += 5) {
        const a = -d * RAD, L = d % 10 ? 5 : 9;
        kit.line(ctx, G.x + 72 * Math.cos(a), G.y + 72 * Math.sin(a), G.x + (72 + L) * Math.cos(a), G.y + (72 + L) * Math.sin(a), D.ink, 1);
        if (d % 10 === 0 && d >= 0) kit.txt(ctx, String(d), G.x + 90 * Math.cos(a), G.y + 90 * Math.sin(a), { size: 10, color: D.mute });
      }
      kit.box(ctx, G.x - 3, G.y - 26, 6, 52, 'rgba(190,215,240,0.9)', D.line, 1);
      for (let y = G.y - 22; y <= G.y + 22; y += 4) kit.line(ctx, G.x - 2, y, G.x + 2, y, D.mute, 0.6);
      kit.txt(ctx, S.grat, G.x, G.y + 40, { size: 11, color: D.mute });
      // the telescope on its arm, with the vernier plate on the scale ring
      ctx.save(); ctx.translate(G.x, G.y); ctx.rotate(-th * RAD);
      kit.line(ctx, 40, 0, 96, 0, D.metalDark, 3);
      kit.box(ctx, 64, -7, 22, 14, '#f3efe0', D.line, 2); kit.line(ctx, 72, -7, 72, 7, D.red, 1.5);
      kit.box(ctx, 96, -11, 132, 22, '#c9ced6', D.line, 4);
      kit.box(ctx, 228, -7, 22, 14, '#3d4048', null, 2);
      ctx.restore();
      const tx = G.x + 165 * Math.cos(th * RAD), ty = G.y - 165 * Math.sin(th * RAD);
      kit.txt(ctx, S.tel, tx - 26 * Math.sin(th * RAD), ty - 26 * Math.cos(th * RAD), { size: 11, color: D.mute, bg: 'rgba(255,255,255,0.85)' });
      ctx.strokeStyle = D.ac; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(G.x, G.y, 112, -th * RAD, 0); ctx.stroke();
      if (th > 3) kit.txt(ctx, 'θ', G.x + 124 * Math.cos((th * RAD) / 2), G.y - 124 * Math.sin((th * RAD) / 2), { size: 14, color: D.ac, weight: 600 });
      kit.line(ctx, G.x + 75 * Math.cos(th * RAD), G.y - 75 * Math.sin(th * RAD) + 8, 440, 292, 'rgba(29,43,216,0.4)', 1, [4, 3]);

      // —— the view in the eyepiece ——
      kit.txt(ctx, S.ep, EP.x, 22, { size: 12, weight: 600 });
      ctx.save(); ctx.beginPath(); ctx.arc(EP.x, EP.y, EP.r, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#0d0f14'; ctx.fillRect(EP.x - EP.r, EP.y - EP.r, 2 * EP.r, 2 * EP.r);
      const X = (deg: number) => EP.x + ((deg - th) / FOV) * EP.r;
      slit(X(0), '236,150,215', 1);
      for (const l of BALMER) slit(X(angleOf(l.nm)), rgbOf(l.nm), l.I);
      ctx.restore();
      kit.line(ctx, EP.x, EP.y - EP.r, EP.x, EP.y + EP.r, 'rgba(255,255,255,0.75)', 0.8);
      kit.line(ctx, EP.x - EP.r, EP.y, EP.x + EP.r, EP.y, 'rgba(255,255,255,0.75)', 0.8);
      kit.circle(ctx, EP.x, EP.y, EP.r, 'rgba(0,0,0,0)', D.line, 6);
      B.card(ctx, 680, 40, 210, [c.t('Тор: 600 штрих/мм', 'Grating: 600 lines/mm'), `d = ${c.n(D_NM, 1)} ${c.t('нм', 'nm')}`, c.t('1-ретті спектр: λ = d·sin θ', '1st order: λ = d·sin θ'), c.t('Нониус дәлдігі: 0,05°', 'Vernier: 0.05° per mark')], { size: 13 });

      // —— magnifier on the scale and vernier ——
      kit.txt(ctx, S.mag, 440, 280, { size: 12, weight: 600, align: 'left' });
      Q.vernier(ctx, 440, 290, 450, th, { fmt: (v, d) => c.n(v, d) });
      kit.txtWrap(ctx, c.t('Нониус нөлі (қызыл) сол жағындағы шкала мәнін көрсетеді. Шкала сызығымен дәл келген нониус сызығы жүздік үлесті береді.', 'The red vernier zero shows the scale value to its left. The vernier mark that lines up with a scale mark gives the hundredths.'), 440, 412, 450, { size: 12, color: D.mute, align: 'left' });

      // —— energy levels: the transition of the line in view lights up ——
      kit.box(ctx, 20, 322, 395, 168, '#fbfbfc', D.line, 6);
      kit.txt(ctx, S.lev, 32, 338, { size: 12, weight: 600, align: 'left' });
      kit.line(ctx, 40, yE(0), 250, yE(0), D.mute, 1, [4, 3]);
      kit.txt(ctx, `0 ${S.eV} (${S.ion})`, 262, 352, { size: 10, align: 'left', color: D.mute });
      for (let k = 2; k <= 6; k++) {
        const y = yE(level(k));
        kit.line(ctx, 40, y, 250, y, D.line, 1.5);
        kit.line(ctx, 250, y, 258, LBLY[k], D.rule, 1);
        kit.txt(ctx, `n = ${k}:  ${c.n(level(k), 2)} ${S.eV}`, 262, LBLY[k], { size: 11, align: 'left' });
      }
      BALMER.forEach((l, i) => {
        const x = 70 + i * 46, y0 = yE(level(l.m)), y1 = yE(level(2)), on = cur?.m === l.m;
        if (on) { ctx.fillStyle = lineCol(l.nm, 0.18); ctx.fillRect(x - 12, y0, 24, y1 - y0); }
        if (on || done.has(l.m)) kit.arrow(ctx, x, y0, x, y1, lineCol(l.nm), on ? 3 : 2, 8);
        else kit.line(ctx, x, y0, x, y1 - 2, '#b9bdc6', 1.2, [3, 3]);
        kit.txt(ctx, l.name, x + 14, y1 - 26 - (i % 2) * 16, { size: 11, align: 'left', color: on ? D.ink : D.mute, weight: on ? 700 : 400 });
        if (on) { const p = (phase * 0.8) % 1; kit.circle(ctx, x, y0 + (y1 - y0) * p, 4, '#2f6fdf', '#fff', 1); }
      });
    });
    c.msg.say(c.t('Көру түтігін бұрып, окулярға сутегінің бірінші сызығын келтіріңіз.', 'Turn the telescope until the first hydrogen line enters the eyepiece.'));
  },
});
