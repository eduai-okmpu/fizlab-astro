/** 9.3B-11 The electromagnetic spectrum: an interactive scale of wavelengths and frequencies, and sorting real sources into bands (an activity). */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { C, freq, wave, photonEV, BANDS, bandOf, ITEMS, itemLambda } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электромагниттік толқындар шкаласымен танысу: толқын ұзындығы, жиілік және фотон энергиясы арасындағы байланысты түсіну, түрлі сәуле көздерін шкаладағы орнына қою.',
    equipment: ['Электромагниттік толқындар шкаласы (интерактивті)', 'Сәуле көздерінің карточкалары', 'Калькулятор'],
    theory: [
      'Барлық электромагниттік толқындар вакуумде бірдей жылдамдықпен таралады: $c ≈ 3·10^8$ м/с. Толқын ұзындығы мен жиілік байланысы: $$c = λν, " " ν = c/λ$$',
      'Толқын ұзындығы бойынша шкала: радиотолқындар ($λ > 1$ мм), микротолқындар, инфрақызыл сәуле ($780$ нм – $1$ мм), көрінетін жарық ($380$–$780$ нм), ультракүлгін сәуле, рентген сәулесі және гамма-сәуле.',
      'Жиілік артқан сайын фотон энергиясы артады: $$E = hν = {hc}/λ$$ мұндағы $h = 6,63·10^{-34}$ Дж·с. Сондықтан ультракүлгін, рентген және гамма-сәулелер тірі ағзаға қауіпті.',
    ],
    steps: [
      'Зонд жүгірткісін жылжытып, шкаланың әр аймағында толқын ұзындығын, жиілікті және фотон энергиясын бақылаңыз.',
      'Төмендегі карточкаларды тышқанмен шкалаға сүйреп апарыңыз (немесе тізімнен объект пен аймақты таңдап, «Орналастыру» батырмасын басыңыз).',
      'Әр объект үшін жетпейтін шаманы есептеңіз: берілгені $ν$ болса $λ = c/ν$, берілгені $λ$ болса $ν = c/λ$. «Есептеуді тексеру» батырмасын басыңыз.',
      '«Тексеру» батырмасын басыңыз: кестеде дұрыс және қате орналастырылған объектілер көрсетіледі.',
    ],
    questions: [
      'Ұялы телефонның толқын ұзындығы қандай? Ол шкаланың қай аймағына жатады?',
      'Көрінетін жарық шкаланың қандай үлесін алады? Неліктен адам көзі тек осы аймақты сезеді?',
      'Неліктен рентген сәулесінің бір фотонының энергиясы радиотолқын фотонынан миллиондаған есе үлкен?',
      'Микротолқынды пеш пен Wi-Fi жиіліктері неге жақын? Олар бір-біріне кедергі жасауы мүмкін бе?',
    ],
  },
  en: {
    aim: 'To get to know the electromagnetic spectrum: understand how wavelength, frequency and photon energy are related, and place different sources on the scale.',
    equipment: ['An interactive scale of electromagnetic waves', 'Cards with sources of radiation', 'A calculator'],
    theory: [
      'All electromagnetic waves travel through a vacuum at the same speed $c ≈ 3·10^8$ m/s. The wavelength and the frequency are related by $$c = λν, " " ν = c/λ$$',
      'The bands from long to short waves are radio waves ($λ > 1$ mm), microwaves, infrared ($780$ nm – $1$ mm), visible light ($380$–$780$ nm), ultraviolet, X-rays and gamma rays.',
      'The higher the frequency, the larger the energy of a photon: $$E = hν = {hc}/λ$$ where $h = 6.63·10^{-34}$ J·s. That is why ultraviolet, X-rays and gamma rays are harmful to living things.',
    ],
    steps: [
      'Move the probe slider and watch the wavelength, frequency and photon energy in each part of the scale.',
      'Drag the cards below onto the scale with the mouse (or choose a source and a band in the lists and press "Place").',
      'For each source calculate the missing quantity: if $ν$ is given, $λ = c/ν$; if $λ$ is given, $ν = c/λ$. Press "Check the calculation".',
      'Press "Check": the table shows which sources were placed correctly.',
    ],
    questions: [
      'What is the wavelength of a mobile phone signal? Which band does it belong to?',
      'What part of the scale does visible light take up? Why does the human eye sense only this band?',
      'Why is the energy of one X-ray photon millions of times larger than that of a radio photon?',
      'Why are the frequencies of a microwave oven and Wi-Fi close? Could they interfere with each other?',
    ],
  },
};

const W = 900, H = 500, X0 = 40, X1 = 860, LMAX = 4, LMIN = -14, BY = 74, BH = 40;
const CW = 158, CH = 72, TY = 300;
const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const p10 = (e: number) => '10' + String(e).split('').map((ch) => SUP[ch] ?? ch).join('');
const X = (l: number) => X0 + ((LMAX - Math.log10(l)) / (LMAX - LMIN)) * (X1 - X0);
const lamAt = (x: number) => 10 ** (LMAX - ((x - X0) / (X1 - X0)) * (LMAX - LMIN));
const RAIN = ['#7a3fc8', '#2b4bd8', '#1c9cc4', '#2f9e44', '#e8c100', '#f07a1a', '#e0312a'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электромагниттік толқындар шкаласы толқын ұзындығы мен жиілік осьтерімен және сәуле көздерінің карточкалары', probe: 'Зонд: толқын ұзындығы (дәреже көрсеткіші)', item: 'Объект', band: 'Аймақ', place: 'Орналастыру', check: 'Тексеру', again: 'Қайта бастау', calc: 'Есептелген шама', calcB: 'Есептеуді тексеру', lamQ: 'λ, м', nuQ: 'ν, Гц', needC: 'Санды жазыңыз, мысалы 3,3e-1 немесе 0,33.', okC: 'Есептеу дұрыс!', badC: (v: string) => `Қате. Дұрыс жауабы: ${v}.`, none: 'Алдымен карточкаларды шкалаға орналастырыңыз.', score: (a: number, b: number) => `${b} объектінің ${a}-і дұрыс орналастырылды.`, lam: 'Толқын ұзындығы λ, м', nu: 'Жиілік ν, Гц', ph: 'Фотон энергиясы', tray: 'Карточкаларды шкалаға сүйреңіз', col: { n: '№', it: 'Объект', g: 'Берілгені', l: 'λ, м', f: 'ν, Гц', e: 'E, эВ', b: 'Таңдалған аймақ', r: 'Дұрыс аймақ', ch: 'Тексеру' } },
      { scene: 'The electromagnetic spectrum with wavelength and frequency axes, and cards with sources of radiation', probe: 'Probe: wavelength (power of ten)', item: 'Source', band: 'Band', place: 'Place', check: 'Check', again: 'Start again', calc: 'Calculated value', calcB: 'Check the calculation', lamQ: 'λ, m', nuQ: 'ν, Hz', needC: 'Enter a number, e.g. 3.3e-1 or 0.33.', okC: 'The calculation is correct!', badC: (v: string) => `Wrong. The answer is ${v}.`, none: 'Place some cards on the scale first.', score: (a: number, b: number) => `${a} of ${b} sources placed correctly.`, lam: 'Wavelength λ, m', nu: 'Frequency ν, Hz', ph: 'Photon energy', tray: 'Drag the cards onto the scale', col: { n: 'No.', it: 'Source', g: 'Given', l: 'λ, m', f: 'ν, Hz', e: 'E, eV', b: 'Band chosen', r: 'Correct band', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, Hz = c.t('Гц', 'Hz'), eV = c.t('эВ', 'eV'), mU = c.t('м', 'm');
    const bandName = (id: string) => BANDS.find((b) => b.id === id)![c.lang];
    const sci = (v: number) => E.sci(v, 2, c.lang);
    const given = (it: (typeof ITEMS)[number]) => (it.f ? `ν = ${sci(it.f)} ${Hz}` : `λ = ${sci(it.l!)} ${mU}`);
    // placement: x on the bar (or null in the tray), and whether it has been checked
    const placed: (number | null)[] = ITEMS.map(() => null);
    const shown: (boolean | null)[] = ITEMS.map(() => null);
    let probe = -6.3, drag = -1, dx = 0, dy = 0, sel = 0, selBand = BANDS[0].id, dragAt: [number, number] = [0, 0];
    const cardPos = (i: number): [number, number] => [X0 + (i % 5) * (CW + 6), TY + Math.floor(i / 5) * (CH + 10)];
    const bandMid = (id: string) => {
      const k = BANDS.findIndex((b) => b.id === id), hi = k === 0 ? 10 ** LMAX : BANDS[k - 1].min, lo = BANDS[k].min || 10 ** LMIN;
      return (X(hi) + X(lo)) / 2;
    };
    const put = (i: number, x: number | null) => { placed[i] = x; shown[i] = null; };

    const pS = c.slider({ label: S.probe, unit: '', min: -13, max: 3, step: 0.1, value: probe, digits: 1, onInput: (v) => { probe = v; } });
    const iSel = c.select<string>({ label: S.item, options: ITEMS.map((it, i) => ({ value: String(i), text: `${i + 1}. ${it[c.lang]}` })), value: '0', onChange: (v) => { sel = Number(v); relabel(); } });
    const bSel = c.select<string>({ label: S.band, options: BANDS.map((b) => ({ value: b.id, text: b[c.lang] })), value: selBand, onChange: (v) => { selBand = v; } });
    const placeB = c.button(S.place, () => put(sel, bandMid(selBand)));
    type Row = { i: number; band: string };
    const checkB = c.button(S.check, () => {
      let ok = 0, n = 0;
      ITEMS.forEach((it, i) => {
        const x = placed[i]; if (x === null) return;
        const band = bandOf(lamAt(x)), right = band === bandOf(itemLambda(it));
        n++; if (right) ok++;
        if (shown[i] === null) table.add({ i, band });
        shown[i] = right;
      });
      c.msg.say(n ? S.score(ok, n) : S.none);
      if (n) c.result({ placed: n, correct: ok });
    }, 'pri');
    const againB = c.button(S.again, () => ITEMS.forEach((_, i) => put(i, null)));
    const cE = c.entry({ label: S.calc, unit: '', width: '7em' });
    const relabel = () => { const lb = cE.el.querySelector('label'); if (lb) lb.textContent = `${S.calc}: ${ITEMS[sel].f ? S.lamQ : S.nuQ}`; };
    const calcB = c.button(S.calcB, () => {
      const v = cE.read(), it = ITEMS[sel];
      if (v === null || v <= 0) { c.msg.say(S.needC); return; }
      const truth = it.f ? wave(it.f) : freq(it.l!), ok = Math.abs(v - truth) <= 0.03 * truth;
      c.msg.say(ok ? S.okC : S.badC(`${sci(truth)} ${it.f ? mU : Hz}`));
      c.result({ source: it.id, answer: v, correct: ok ? 1 : 0 });
    });
    c.panel(c.group('', pS.el), c.group('', iSel.el, bSel.el, c.acts(placeB, checkB, againB)), c.group('', cE.el, c.acts(calcB)));
    relabel();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, k) => String(k + 1) },
      { head: S.col.it, cell: (r) => `${r.i + 1}. ${ITEMS[r.i][c.lang]}` },
      { head: S.col.g, cell: (r) => given(ITEMS[r.i]) },
      { head: S.col.l, cell: (r) => sci(itemLambda(ITEMS[r.i])) },
      { head: S.col.f, cell: (r) => sci(freq(itemLambda(ITEMS[r.i]))) },
      { head: S.col.e, cell: (r) => sci(photonEV(itemLambda(ITEMS[r.i]))) },
      { head: S.col.b, cell: (r) => bandName(r.band) },
      { head: S.col.r, cell: (r) => bandName(bandOf(itemLambda(ITEMS[r.i]))) },
      { head: S.col.ch, cell: (r) => (r.band === bandOf(itemLambda(ITEMS[r.i])) ? '✓' : '✗') },
    ]);

    // drag a card from the tray onto the bar, or a pin back off it
    E.drag(st, (x, y) => {
      for (let i = ITEMS.length - 1; i >= 0; i--) {
        const p = placed[i];
        if (p !== null && Math.abs(x - p) < 10 && y > 190 && y < 275) { drag = i; dx = 0; dy = 0; return true; }
        const [cx, cy] = cardPos(i);
        if (x > cx && x < cx + CW && y > cy && y < cy + CH) { drag = i; dx = x - cx; dy = y - cy; return true; }
      }
      return false;
    }, (x, y) => { if (drag >= 0) { dragAt = [x - dx, y - dy]; } }, (x, y) => {
      if (drag < 0) return;
      put(drag, y < 280 && x > X0 && x < X1 ? x : null);
      sel = drag; (iSel.el.querySelector('select') as HTMLSelectElement).value = String(drag); relabel();
      drag = -1;
    });

    const card = (i: number, x: number, y: number, ghost = false) => {
      const st2 = shown[i];
      kit.box(ctx, x, y, CW, CH, ghost ? '#f8f9fa' : '#fff', st2 === true ? D.green : st2 === false ? D.red : ghost ? D.rule : D.line, 6);
      kit.circle(ctx, x + 14, y + 15, 10, ghost ? '#ced4da' : D.ac, null);
      kit.txt(ctx, String(i + 1), x + 14, y + 15, { size: 11, weight: 700, color: '#fff' });
      kit.txtWrap(ctx, ITEMS[i][c.lang], x + 30, y + 14, CW - 36, { size: 12, weight: 600, align: 'left', color: ghost ? D.mute : D.ink, lineH: 14 });
      kit.txt(ctx, given(ITEMS[i]), x + 10, y + CH - 12, { size: 12, align: 'left', color: ghost ? D.mute : D.ac });
    };

    c.loop(() => {
      st.begin();
      // frequency axis above, the bands, the wavelength axis below
      for (let e = 4; e <= 22; e += 2) { const x = X(C / 10 ** e); if (x >= X0 && x <= X1) { kit.line(ctx, x, BY - 8, x, BY, D.mute, 1); kit.txt(ctx, p10(e), x, BY - 18, { size: 10, color: D.mute }); } }
      kit.txt(ctx, S.nu, X0, BY - 38, { size: 12, weight: 600, align: 'left' });
      BANDS.forEach((b, k) => {
        const hi = k === 0 ? 10 ** LMAX : BANDS[k - 1].min, lo = b.min || 10 ** LMIN, xa = X(hi), xb = X(lo);
        if (b.id === 'vis') { for (let j = 0; j < 7; j++) { ctx.fillStyle = RAIN[j]; ctx.fillRect(xb + ((xa - xb) * j) / 7, BY, (xa - xb) / 7 + 0.5, BH); } kit.line(ctx, (xa + xb) / 2, BY - 2, (xa + xb) / 2 + 30, BY - 28, D.ink, 1); kit.txt(ctx, b[c.lang], (xa + xb) / 2 + 34, BY - 30, { size: 11, weight: 600, align: 'left', bg: 'rgba(255,255,255,0.9)' }); return; }
        ctx.fillStyle = b.color; ctx.fillRect(xa, BY, xb - xa, BH);
        kit.txtWrap(ctx, b[c.lang], (xa + xb) / 2, BY + (xb - xa < 90 ? 12 : 20), xb - xa - 6, { size: 11, weight: 600, lineH: 13 });
      });
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.strokeRect(X0, BY, X1 - X0, BH);
      for (let e = LMAX; e >= LMIN; e--) { const x = X(10 ** e); kit.line(ctx, x, BY + BH, x, BY + BH + (e % 2 ? 4 : 8), D.ink, 1); if (!(e % 2)) kit.txt(ctx, p10(e), x, BY + BH + 18, { size: 10 }); }
      kit.txt(ctx, S.lam, X1, BY + BH + 34, { size: 12, weight: 600, align: 'right' });
      // the probe
      const pl = 10 ** probe, px = X(pl);
      kit.line(ctx, px, BY - 4, px, BY + BH + 4, D.red, 2);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(px, BY + BH + 2); ctx.lineTo(px - 6, BY + BH + 12); ctx.lineTo(px + 6, BY + BH + 12); ctx.closePath(); ctx.fill();
      kit.txt(ctx, `λ = ${sci(pl)} ${mU}   ν = ${sci(freq(pl))} ${Hz}   ${S.ph}: ${sci(photonEV(pl))} ${eV}   (${bandName(bandOf(pl))})`, W / 2, 172, { size: 13, weight: 600, color: D.red });
      // pins of placed cards
      let lv = 0;
      ITEMS.forEach((_, i) => {
        const x = placed[i]; if (x === null || i === drag) return;
        const y = 202 + (lv++ % 4) * 20, s2 = shown[i];
        kit.line(ctx, x, BY + BH, x, y - 9, D.mute, 1, [2, 2]);
        kit.circle(ctx, x, y, 9, s2 === true ? D.green : s2 === false ? D.red : D.ac, null);
        kit.txt(ctx, String(i + 1), x, y, { size: 10, weight: 700, color: '#fff' });
      });
      // the tray
      kit.txt(ctx, S.tray, X0, TY - 14, { size: 12, color: D.mute, align: 'left' });
      ITEMS.forEach((_, i) => { if (i !== drag) { const [x, y] = cardPos(i); card(i, x, y, placed[i] !== null); } });
      if (drag >= 0) card(drag, kit.clamp(dragAt[0], 0, W - CW), kit.clamp(dragAt[1], 0, H - CH));
    });
    c.msg.say(c.t('Карточкаларды шкаладағы өз аймағына сүйреп апарыңыз да, «Тексеру» батырмасын басыңыз.', 'Drag each card to its band on the scale and press "Check".'));
  },
});
