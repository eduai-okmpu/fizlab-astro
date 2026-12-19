/** 11.3B-2 The Bohr model and the hydrogen spectrum: make the electron jump between levels, compute the photon's wavelength from the level diagram, see the line in the spectrum and find R. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { level, radius, photon, wavelength, factor, series, rydbergFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бор моделі бойынша сутегі атомының энергия деңгейлерін және сәуле шығаруын зерттеу: деңгейлер диаграммасынан фотонның толқын ұзындығын есептеп, оны спектрдегі сызықпен салыстыру және Ридберг тұрақтысын анықтау.',
    equipment: ['Сутегі атомының Бор моделі', 'Энергия деңгейлерінің диаграммасы', 'Ультракүлгін, көрінетін және инфрақызыл аймақтарға арналған спектрометр'],
    theory: [
      'Бор постулаттары: электрон атомда тек белгілі бір стационар орбиталар бойымен ғана қозғалады және бұл кезде сәуле шығармайды. Сутегі атомы үшін $$E_n = -{13,6 "эВ"}/{n^2}, r_n = n^2 r_1$$ мұндағы $r_1 = 0,053 "нм"$.',
      'Электрон $m$ деңгейден төменгі $n$ деңгейге ауысқанда энергиясы $$hν = E_m - E_n$$ фотон шығарылады. Толқын ұзындығы $λ = {hc}/{E_m - E_n}$, мұндағы $hc = 1240 "эВ·нм"$.',
      'Бұдан Ридберг формуласы шығады: $$1/λ = R(1/{n^2} - 1/{m^2}), R = 1,097·10^7 "м"^{-1}$$',
      'Төменгі деңгейі $n = 1$ сызықтар — Лайман сериясы (ультракүлгін), $n = 2$ — Бальмер сериясы (көрінетін), $n = 3$ — Пашен сериясы (инфрақызыл).',
    ],
    steps: [
      'Жоғарғы деңгейді $m$ және төменгі деңгейді $n$ таңдап, «Фотон шығару» батырмасын басыңыз.',
      'Диаграммадан $E_m$ және $E_n$ мәндерін оқып, фотон энергиясын және толқын ұзындығын есептеңіз.',
      '$λ$ мәнін енгізіп, «Кестеге жазу» батырмасын басыңыз. Сызық спектрометрде пайда болады.',
      'Бальмер сериясының 4 сызығын және Лайман, Пашен серияларынан бір-бір сызық алыңыз.',
      '$1/λ$ шамасының $(1/{n^2} - 1/{m^2})$-қа тәуелділік графигінің еңісінен $R$ табыңыз.',
    ],
    questions: [
      'Неге сутегінің спектрі сызықтық болады?',
      'Бальмер сериясының қай сызығының толқын ұзындығы ең үлкен? Ол қандай түсті?',
      'Графигіңізден Ридберг тұрақтысының қандай мәні шықты? Ол $R = 1,097·10^7 "м"^{-1}$ мәнінен қаншалықты ауытқиды? Барлық сериялардың нүктелері бір түзудің бойында жата ма?',
      'Неге Бор моделі көп электронды атомдарды түсіндіре алмайды?',
    ],
  },
  en: {
    aim: 'To study the energy levels and radiation of the hydrogen atom in the Bohr model: compute the wavelength of the photon from the level diagram, compare it with the line in the spectrum, and find the Rydberg constant.',
    equipment: ['A Bohr model of the hydrogen atom', 'An energy level diagram', 'A spectrometer for the ultraviolet, visible and infrared ranges'],
    theory: [
      'Bohr’s postulates: an electron in an atom moves only along certain stationary orbits and gives off no radiation while it does. For hydrogen $$E_n = -{13.6 "eV"}/{n^2}, r_n = n^2 r_1$$ where $r_1 = 0.053 "nm"$.',
      'When the electron goes from level $m$ down to a lower level $n$, a photon of energy $$hν = E_m - E_n$$ is given off. Its wavelength is $λ = {hc}/{E_m - E_n}$, where $hc = 1240 "eV·nm"$.',
      'This gives the Rydberg formula: $$1/λ = R(1/{n^2} - 1/{m^2}), R = 1.097·10^7 "m"^{-1}$$',
      'Lines that end on $n = 1$ form the Lyman series (ultraviolet), on $n = 2$ the Balmer series (visible), on $n = 3$ the Paschen series (infrared).',
    ],
    steps: [
      'Choose the upper level $m$ and the lower level $n$, then press "Give off a photon".',
      'Read $E_m$ and $E_n$ on the diagram and work out the photon energy and wavelength.',
      'Enter $λ$ and press "Record in the table". The line appears on the spectrometer.',
      'Take the 4 lines of the Balmer series and one line each from the Lyman and Paschen series.',
      'Find $R$ from the slope of the graph of $1/λ$ against $(1/{n^2} - 1/{m^2})$.',
    ],
    questions: [
      'Why is the spectrum of hydrogen a line spectrum?',
      'Which Balmer line has the longest wavelength? What colour is it?',
      'What value of the Rydberg constant did your graph give? How far is it from $R = 1.097·10^7 "m"^{-1}$? Do the points of all the series lie on one line?',
      'Why can the Bohr model not explain atoms with many electrons?',
    ],
  },
};

const W = 900, H = 480;
const AX = 190, AY = 245, DX0 = 410, DX1 = 540, LBL = 560;
const LBLY = [446, 330, 190, 160, 134, 110, 86];
/** y of energy E on the diagram: −13.6…−3.4 eV squeezed (axis break), −3.4…0 eV stretched. */
const yE = (e: number) => (e < -3.4 ? 330 + ((-3.4 - e) / 10.2) * 116 : 330 - ((e + 3.4) / 3.4) * 262);
const BANDS = [
  { s: 'lyman', x0: 90, x1: 125, y: 70 },
  { s: 'balmer', x0: 380, x1: 700, y: 190 },
  { s: 'paschen', x0: 800, x1: 1900, y: 310 },
] as const;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сутегі атомының Бор моделі, энергия деңгейлері диаграммасы және спектрометр', m: 'Жоғарғы деңгей m', n: 'Төменгі деңгей n', emit: 'Фотон шығару', lam: 'Толқын ұзындығы λ', nm: 'нм', eV: 'эВ', need: 'Алдымен фотон шығарып, λ мәнін енгізіңіз.', bad_mn: 'Төменгі деңгей жоғарғыдан төмен болуы керек.', ok: 'Дұрыс!', bad: (v: string) => `Қате. λ = ${v} нм. hν = Em − En, λ = hc/(hν) екенін еске алыңыз.`, ser: { lyman: 'Лайман (УК)', balmer: 'Бальмер (көрінетін)', paschen: 'Пашен (ИҚ)' }, nucl: 'ядро', scale: 'масштабсыз', E: 'E, эВ', col: { n: '№', t: 'm → n', E: 'hν, эВ', l: 'λ, нм', il: '1/λ, мкм⁻¹', f: '1/n² − 1/m²', s: 'Серия', ch: 'Тексеру' }, chart: '1/λ шамасының (1/n² − 1/m²)-қа тәуелділігі', res: (v: string) => `Графиктен: $R ≈ ${v}·10^7 "м"^{-1}$`, spec: 'Спектрометр', ion: 'иондану' },
      { scene: 'A Bohr model of the hydrogen atom, an energy level diagram and a spectrometer', m: 'Upper level m', n: 'Lower level n', emit: 'Give off a photon', lam: 'Wavelength λ', nm: 'nm', eV: 'eV', need: 'First give off a photon and enter λ.', bad_mn: 'The lower level must be below the upper one.', ok: 'Correct!', bad: (v: string) => `Wrong. λ = ${v} nm. Remember hν = Em − En and λ = hc/(hν).`, ser: { lyman: 'Lyman (UV)', balmer: 'Balmer (visible)', paschen: 'Paschen (IR)' }, nucl: 'nucleus', scale: 'not to scale', E: 'E, eV', col: { n: 'No.', t: 'm → n', E: 'hν, eV', l: 'λ, nm', il: '1/λ, µm⁻¹', f: '1/n² − 1/m²', s: 'Series', ch: 'Check' }, chart: '1/λ against (1/n² − 1/m²)', res: (v: string) => `From the graph: $R ≈ ${v}·10^7 "m"^{-1}$`, spec: 'Spectrometer', ion: 'ionisation' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m = 3, n = 2, anim = -1, emitted = false, phase = 0;
    const seen: { m: number; n: number }[] = [];
    const lineCol = (nm: number) => (nm < 380 ? '#7a4fc2' : nm > 750 ? '#8a3324' : F.wavelengthColor(nm));
    const mSel = c.select<string>({ label: S.m, options: [2, 3, 4, 5, 6, 7].map((v) => ({ value: String(v), text: `m = ${v}` })), value: '3', onChange: (v) => { m = Number(v); emitted = false; lE.clear(); } });
    const nSel = c.select<string>({ label: S.n, options: [1, 2, 3].map((v) => ({ value: String(v), text: `n = ${v}` })), value: '2', onChange: (v) => { n = Number(v); emitted = false; lE.clear(); } });
    const emB = c.button(S.emit, () => { if (n >= m) { c.msg.say(S.bad_mn); return; } anim = 0; emitted = true; });
    const lE = c.entry({ label: S.lam, unit: S.nm });
    type Row = { m: number; n: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = lE.read();
      if (a === null || !emitted || n >= m) { c.msg.say(n >= m ? S.bad_mn : S.need); return; }
      const t = wavelength(m, n), ok = Math.abs(a - t) <= 0.005 * t;
      table.add({ m, n, l: a, ok });
      dots.points.push([factor(m, n), 1000 / a]);
      if (new Set(dots.points.map((p) => p[0])).size >= 2) { const R = rydbergFrom(dots.points.map(([x, y]) => [x, y * 1e6])); fit.points = [[0, 0], [1, R / 1e6]]; res.set(S.res(c.n(R / 1e7, 3))); }
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 1)));
      c.result({ m, n, lambda_nm: a });
    }, 'pri');
    const res = c.note('');
    c.panel(c.group('', mSel.el, nSel.el, c.acts(emB)), c.group('', lE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => `${r.m} → ${r.n}` },
      { head: S.col.E, cell: (r) => c.n(photon(r.m, r.n), 3) },
      { head: S.col.l, cell: (r) => c.n(r.l, 1) },
      { head: S.col.il, cell: (r) => c.n(1000 / r.l, 3) },
      { head: S.col.f, cell: (r) => c.n(factor(r.m, r.n), 4) },
      { head: S.col.s, cell: (r) => S.ser[series(r.n)] },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: '1/n² − 1/m²', yLabel: c.t('1/λ, мкм⁻¹', '1/λ, µm⁻¹'), x: [0, 1], y: [0, 11.5], legend: true });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });
    const fit = chart.add({ name: c.t('түзу', 'line'), color: '#9aa1ad', points: [], dash: [6, 4] });

    c.loop((dt) => {
      phase += dt;
      if (anim >= 0) { anim += dt / 1.6; if (anim > 1) { anim = -1; if (n < m && !seen.some((q) => q.m === m && q.n === n)) seen.push({ m, n }); } }
      const lam = n < m ? wavelength(m, n) : 0;
      const orbR = (k: number) => 16 + 25 * (k - 1);
      st.begin();
      // the atom: orbits (radii not to scale), nucleus, electron
      for (let k = 1; k <= 7; k++) { ctx.strokeStyle = k === m || k === n ? D.ac : D.rule; ctx.lineWidth = k === m || k === n ? 1.6 : 1; ctx.beginPath(); ctx.arc(AX, AY, orbR(k), 0, Math.PI * 2); ctx.stroke(); kit.txt(ctx, String(k), AX + orbR(k) * 0.71 + 5, AY - orbR(k) * 0.71 - 5, { size: 10, color: D.mute }); }
      kit.circle(ctx, AX, AY, 6, D.red, null); kit.txt(ctx, S.nucl, AX, AY + 16, { size: 10, color: D.mute });
      const onOrbit = anim < 0 ? (emitted ? n : m) : anim < 0.35 ? m : anim < 0.5 ? m + (n - m) * (anim - 0.35) / 0.15 : n;
      const ang = phase * 2.4 / Math.max(1, onOrbit);
      kit.circle(ctx, AX + Math.cos(ang) * orbR(onOrbit), AY + Math.sin(ang) * orbR(onOrbit), 5, '#2f6fdf', '#fff', 1.2);
      if (anim >= 0.5) {
        const p = (anim - 0.5) / 0.5, sx = AX + Math.cos(ang) * orbR(n), sy = AY + Math.sin(ang) * orbR(n), ex = 395, ey = 60;
        const x = sx + (ex - sx) * p, y = sy + (ey - sy) * p;
        ctx.strokeStyle = lineCol(lam); ctx.lineWidth = 2.2; ctx.beginPath();
        for (let q = 0; q <= 14; q++) { const t = q / 14 - 0.5; ctx.lineTo(x - 30 * t * (ex - sx) / 400 + Math.sin(q * 1.3 - phase * 20) * 4, y - 30 * t * (ey - sy) / 400); }
        ctx.stroke();
      }
      kit.txt(ctx, `rₙ = n²·${c.n(radius(1), 3)} ${S.nm} (${S.scale})`, AX, 462, { size: 11, color: D.mute });
      // level diagram
      kit.txt(ctx, S.E, DX0, 50, { size: 12, align: 'left', weight: 600 });
      kit.line(ctx, DX0 - 8, 446, DX0 - 8, 66, D.ink, 1.2);
      ctx.strokeStyle = D.ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(DX0 - 13, 384); ctx.lineTo(DX0 - 3, 380); ctx.moveTo(DX0 - 13, 390); ctx.lineTo(DX0 - 3, 386); ctx.stroke();
      kit.line(ctx, DX0, yE(0), DX1, yE(0), D.mute, 1, [4, 3]);
      kit.txt(ctx, `0 ${S.eV} (${S.ion})`, LBL, yE(0) - 4, { size: 11, align: 'left', color: D.mute });
      for (let k = 1; k <= 7; k++) {
        const y = yE(level(k)), hi = k === m || k === n;
        kit.line(ctx, DX0, y, DX1, y, hi ? D.ac : D.line, hi ? 2.5 : 1.5);
        kit.line(ctx, DX1, y, LBL - 4, LBLY[k - 1], D.rule, 1);
        kit.txt(ctx, `n = ${k}:  ${c.n(level(k), 3)} ${S.eV}`, LBL, LBLY[k - 1], { size: 11, align: 'left', color: hi ? D.ac : D.ink, weight: hi ? 700 : 400 });
      }
      if (n < m) kit.arrow(ctx, DX0 + 30 + 12 * n, yE(level(m)), DX0 + 30 + 12 * n, yE(level(n)), lineCol(lam), 2.5, 9);
      // spectrometer: three bands with the lines found so far
      kit.txt(ctx, S.spec, 790, 40, { size: 12, weight: 600 });
      for (const b of BANDS) {
        const bx = 700, bw = 180, X = (nm: number) => bx + ((nm - b.x0) / (b.x1 - b.x0)) * bw;
        ctx.fillStyle = '#101216'; ctx.fillRect(bx, b.y, bw, 44);
        if (b.s === 'balmer') for (let i = 0; i < bw; i += 3) { ctx.fillStyle = F.wavelengthColor(b.x0 + (i / bw) * (b.x1 - b.x0), 0.12); ctx.fillRect(bx + i, b.y, 3, 44); }
        for (const s of seen) if (series(s.n) === b.s) { const l = wavelength(s.m, s.n); ctx.fillStyle = lineCol(l); ctx.fillRect(X(l) - 1.5, b.y, 3, 44); }
        if (anim > 0.9 && series(n) === b.s && n < m) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(X(lam) - 1, b.y, 2, 44); }
        kit.txt(ctx, S.ser[b.s], bx, b.y - 10, { size: 11, align: 'left', color: D.mute });
        const sc = b.s === 'lyman' ? [1, 10] : b.s === 'balmer' ? [10, 100] : [50, 500];
        kit.scale(ctx, { x: bx, y: b.y + 44, from: b.x0, to: b.x1, px: bw / (b.x1 - b.x0), minor: sc[0], major: sc[1], side: -1, tick: 8, size: 9, fmt: (v) => c.n(v, 0) });
        kit.txt(ctx, S.nm, bx + bw + 4, b.y + 50, { size: 10, align: 'left', color: D.mute });
      }
      kit.txtWrap(ctx, c.t('hc = 1240 эВ·нм. Фотон энергиясы hν = Em − En, толқын ұзындығы λ = hc/(hν).', 'hc = 1240 eV·nm. Photon energy hν = Em − En, wavelength λ = hc/(hν).'), 700, 410, 185, { size: 11, color: D.mute, align: 'left' });
    });
    c.msg.say(c.t('Деңгейлерді таңдап, «Фотон шығару» батырмасын басыңыз.', 'Choose the levels and press "Give off a photon".'));
  },
});
