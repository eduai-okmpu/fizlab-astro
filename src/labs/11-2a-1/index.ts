/** 11.2A-1 Observing interference (two slits), diffraction (one slit) and polarisation (two polaroids) on a screen. */
import * as kit from '../../kit';
import { SOURCES, SEEN, L_MM, lambdaFromFringes, lambdaFromCentral, twoSlits, oneSlit, spacing, centralWidth, malus, seen, type Mode } from './physics';
import { nmRgb, nmColor, whiteMix, strip, mmRuler, polaroid, type RGB } from '../_lib/M-wave';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жарықтың толқындық қасиеттерін бақылау: екі саңылаудан интерференцияны, бір саңылаудан дифракцияны және екі поляроид арқылы өткен жарықтың поляризациясын көру, бақылауларды түсіндіру.',
    equipment: ['Қызыл, жасыл және күлгін лазерлер, ақ жарық шамы', 'Екі саңылауы бар және бір саңылауы бар пластиналар', 'Екі поляроид (поляризатор және анализатор)', 'Миллиметрлік шкаласы бар экран'],
    theory: [
      'Интерференция — когерентті толқындардың қабаттасуы кезінде жарықтың кеңістікте қайта таралуы. Екі саңылаудан шыққан толқындардың жол айырымы $Δ = kλ$ болса, экранда жарық жолақ (максимум), $Δ = (2k + 1) λ/2$ болса, күңгірт жолақ (минимум) пайда болады. Жолақтар арақашықтығы: $$Δx = {λL}/d$$',
      'Дифракция — толқынның кедергіні орауы, жарықтың геометриялық көлеңке аймағына енуі. Ені $a$ бір саңылаудан кейін экранда ені $${2λL}/a$$ болатын жарық орталық жолақ және әлсіз бүйір жолақтар көрінеді. Саңылау неғұрлым тар болса, орталық жолақ соғұрлым кең.',
      'Ақ жарықта әр түстің жолақтары әр жерде болады: ортасы ақ, ал шеттері түрлі түсті (ішкі жағы күлгін, сыртқы жағы қызыл), себебі $Δx$ толқын ұзындығына пропорционал.',
      'Поляризация жарықтың көлденең толқын екенін көрсетеді. Поляризатордан өткен жарық сызықты поляризацияланады. Анализаторды $φ$ бұрышқа бұрғанда өткен жарықтың интенсивтілігі: $$I = I_0 "cos"^2 φ$$ Поляроидтар айқасқанда ($φ = 90°$) жарық өтпейді.',
    ],
    steps: [
      '«Құбылыс» тізімінен екі саңылауды таңдаңыз. Жарық көзін ауыстырып, экрандағы суретті бақылаңыз. Саңылаулар арақашықтығын $d$ өзгертіңіз.',
      'Экранда не көргеніңізді «Не байқадыңыз?» тізімінен таңдаңыз. Лазер жарығында экранның миллиметрлік шкаласы бойынша бес жолақ аралығының ұзындығын $l = 5Δx$ өлшеп, енгізіңіз де, кестеге жазыңыз. Кестеде $λ = {Δx d}/L$ есептеледі. Әр жарық көзі үшін қайталаңыз.',
      'Бір саңылауға ауысыңыз. Саңылау енін $a$ өзгертіп, орталық жолақтың енін бақылаңыз. Орталық жолақтың енін $l$ (екі жағындағы бірінші күңгірт жолақтардың арасы) шкаламен өлшеп, бақылаумен бірге кестеге жазыңыз. Кестеде $λ = {a l}/{2L}$ есептеледі.',
      'Поляроидтарға ауысыңыз. Анализаторды бұрып (тінтуірмен немесе жүгірткімен), $φ = 0°$, $45°$, $90°$ кезінде экранның жарықтығын бақылаңыз және жазыңыз.',
    ],
    questions: [
      'Саңылаулар арақашықтығы $d$ артқанда интерференциялық жолақтар қалай өзгереді? Толқын ұзындығы артқанда ше?',
      'Кестедегі интерференция мен дифракция бойынша табылған $λ$ мәндерін лазердің толқын ұзындығымен салыстырыңыз. Неліктен саңылау тарылған сайын орталық жолақ кеңейеді?',
      'Ақ жарықта неге орталық жолақ ақ, ал қалғандары түрлі түсті болады?',
      'Поляризация құбылысы жарық туралы не дәлелдейді? Дыбыс толқынын поляризациялауға бола ма?',
    ],
  },
  en: {
    aim: 'To observe the wave properties of light: interference from two slits, diffraction from one slit and polarisation of light passing through two polaroids, and to explain what is seen.',
    equipment: ['Red, green and violet lasers, a white lamp', 'Plates with two slits and with one slit', 'Two polaroids (a polariser and an analyser)', 'A screen with a millimetre scale'],
    theory: [
      'Interference is the redistribution of light in space when coherent waves overlap. Where the path difference of the waves from two slits is $Δ = kλ$ the screen shows a bright fringe (maximum); where $Δ = (2k + 1) λ/2$, a dark fringe (minimum). The fringe spacing is $$Δx = {λL}/d$$',
      'Diffraction is the bending of a wave round an obstacle, light going into the region of geometric shadow. Behind a single slit of width $a$ the screen shows a bright central band of width $${2λL}/a$$ and weak side fringes. The narrower the slit, the wider the central band.',
      'In white light the fringes of each colour lie in different places: the centre is white and the other fringes are coloured (violet inside, red outside), because $Δx$ is proportional to the wavelength.',
      'Polarisation shows that light is a transverse wave. Light that has passed a polariser is linearly polarised. When the analyser is turned by an angle $φ$, the intensity of the light getting through is $$I = I_0 "cos"^2 φ$$ With crossed polaroids ($φ = 90°$) no light gets through.',
    ],
    steps: [
      'Choose two slits in the "Phenomenon" list. Change the light source and watch the screen. Change the slit separation $d$.',
      'Choose what you see on the screen in the "What do you see?" list. With a laser, measure on the millimetre scale of the screen the length of five fringe spacings $l = 5Δx$, enter it and record it. The table works out $λ = {Δx d}/L$. Repeat for each light source.',
      'Switch to one slit. Change the slit width $a$ and watch the width of the central band. Measure the width $l$ of the central band (between the first dark fringes on either side) on the scale and record it with what you see. The table works out $λ = {a l}/{2L}$.',
      'Switch to polaroids. Turn the analyser (with the mouse or the slider) and watch the brightness of the screen at $φ = 0°$, $45°$, $90°$. Record it.',
    ],
    questions: [
      'How do the interference fringes change when the slit separation $d$ grows? When the wavelength grows?',
      'Compare the values of $λ$ found from interference and from diffraction in your table with the wavelength of the laser. Why does the central band get wider when the slit gets narrower?',
      'Why is the central fringe white in white light while the others are coloured?',
      'What does polarisation prove about light? Can a sound wave be polarised?',
    ],
  },
};

const W = 900, H = 480, SX = 20, SW = 860, HALF = 30, PXMM = SW / (2 * HALF), BX = 300, SCR = 560, AY = 110, AX = 400;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жарық көзі, саңылаулар немесе поляроидтар, экран және ондағы сурет', mode: 'Құбылыс', modes: { two: 'Интерференция (екі саңылау)', one: 'Дифракция (бір саңылау)', pol: 'Поляризация (екі поляроид)' }, src: 'Жарық көзі', d: 'Саңылаулар арақашықтығы d', a: 'Саңылау ені a', phi: 'Анализатор бұрышы φ', seen: 'Не байқадыңыз?', l: 'Өлшенген ұзындық l', l2: 'l = 5Δx (бес жолақ аралығы)', l1: 'l — орталық жолақтың ені', needL: 'Шкала бойынша l ұзындығын миллиметрмен жазыңыз.', badL: (v: string) => `Ұзындық дәл емес: l ≈ ${v} мм.`, ok: 'Дұрыс!', bad: (s: string) => `Қате. Экранда: ${s}.`, face: 'Экран (алдынан көрінісі), мм', curve: 'Экрандағы интенсивтілік I(x)', curveP: 'Интенсивтіліктің анализатор бұрышына тәуелділігі I(φ)', pol: 'поляризатор', an: 'анализатор', lamp: 'шам', col: { n: '№', m: 'Құбылыс', s: 'Жарық көзі', p: 'Параметр', o: 'Бақылау', l: 'l, мм', lam: 'λ, нм', ch: 'Тексеру' } },
      { scene: 'A light source, slits or polaroids, a screen and the picture on it', mode: 'Phenomenon', modes: { two: 'Interference (two slits)', one: 'Diffraction (one slit)', pol: 'Polarisation (two polaroids)' }, src: 'Light source', d: 'Slit separation d', a: 'Slit width a', phi: 'Analyser angle φ', seen: 'What do you see?', l: 'Measured length l', l2: 'l = 5Δx (five fringe spacings)', l1: 'l is the width of the central band', needL: 'Enter the length l from the scale in millimetres.', badL: (v: string) => `The length is off: l ≈ ${v} mm.`, ok: 'Correct!', bad: (s: string) => `Wrong. The screen shows: ${s}.`, face: 'Screen (front view), mm', curve: 'Intensity on the screen I(x)', curveP: 'Intensity against the analyser angle I(φ)', pol: 'polariser', an: 'analyser', lamp: 'lamp', col: { n: 'No.', m: 'Phenomenon', s: 'Source', p: 'Setting', o: 'Observation', l: 'l, mm', lam: 'λ, nm', ch: 'Check' } },
    );
    const mm = c.t('мм', 'mm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'two', si = 0, d = 0.25, a = 0.1, phi = 0, oi = 0;
    const nm = () => (mode === 'pol' ? 0 : SOURCES[si].nm);
    const sync = () => {
      srcS.setDisabled(mode === 'pol'); dS.setDisabled(mode !== 'two'); aS.setDisabled(mode !== 'one'); phS.setDisabled(mode !== 'pol');
      const on = mode !== 'pol' && nm() !== 0; lE.el.classList.toggle('is-off', !on); lNote.set(on ? (mode === 'two' ? S.l2 : S.l1) : '');
    };
    const mS = c.select<Mode>({ label: S.mode, options: (['two', 'one', 'pol'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'two', onChange: (v) => { mode = v; sync(); } });
    const srcS = c.select<string>({ label: S.src, options: SOURCES.map((s, i) => ({ value: String(i), text: s[c.lang] })), value: '0', onChange: (v) => { si = Number(v); sync(); } });
    const dS = c.slider({ label: S.d, unit: mm, min: 0.1, max: 0.5, step: 0.01, value: d, digits: 2, onInput: (v) => { d = v; } });
    const aS = c.slider({ label: S.a, unit: mm, min: 0.05, max: 0.3, step: 0.01, value: a, digits: 2, onInput: (v) => { a = v; } });
    const phS = c.slider({ label: S.phi, unit: '°', min: 0, max: 180, step: 1, value: phi, digits: 0, onInput: (v) => { phi = v; } });
    const oS = c.select<string>({ label: S.seen, options: SEEN.map((s, i) => ({ value: String(i), text: s[c.lang] })), value: '0', onChange: (v) => { oi = Number(v); } });
    const lE = c.entry({ label: S.l, unit: mm });
    const lNote = c.note('');
    /** The length the student measures: five fringe spacings, or the width of the central band; null if nothing to measure. */
    const lTrue = () => (mode === 'pol' || nm() === 0 ? null : mode === 'two' ? 5 * spacing(nm(), d) : centralWidth(nm(), a));
    type Row = { m: Mode; s: string; p: string; o: number; l: number | null; lam: number | null; ok: boolean };
    const setting = () => (mode === 'two' ? `d = ${c.n(d, 2)} ${mm}` : mode === 'one' ? `a = ${c.n(a, 2)} ${mm}` : `φ = ${c.n(phi, 0)}°`);
    const recB = c.button(c.w.record, () => {
      const truth = seen(mode, nm(), phi), okSeen = SEEN[oi].id === truth, lt = lTrue();
      let l: number | null = null, lam: number | null = null, okL = true;
      if (lt !== null) {
        l = lE.read();
        if (l === null || l <= 0) { c.msg.say(S.needL); return; }
        okL = Math.abs(l - lt) <= 1 + 1e-9 + kit.slack(lt);
        lam = mode === 'two' ? lambdaFromFringes(l, 5, d) : lambdaFromCentral(l, a);
      }
      table.add({ m: mode, s: mode === 'pol' ? S.lamp : SOURCES[si][c.lang], p: setting(), o: oi, l, lam, ok: okSeen && okL });
      c.msg.say(!okSeen ? S.bad(SEEN.find((x) => x.id === truth)![c.lang].toLowerCase()) : !okL ? S.badL(c.n(lt!, 1)) : S.ok);
      c.result({ mode, source: mode === 'pol' ? 'lamp' : SOURCES[si].id, setting: setting(), seen: SEEN[oi].id, l_mm: l ?? '', lambda_nm: lam === null ? '' : Math.round(lam), correct: okSeen && okL ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', mS.el, srcS.el, dS.el, aS.el, phS.el), c.group('', oS.el, lE.el, lNote.el, c.acts(recB)));
    sync();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S.modes[r.m] },
      { head: S.col.s, cell: (r) => r.s },
      { head: S.col.p, cell: (r) => r.p },
      { head: S.col.o, cell: (r) => SEEN[r.o][c.lang] },
      { head: S.col.l, cell: (r) => (r.l === null ? '—' : c.n(r.l, 1)) },
      { head: S.col.lam, cell: (r) => (r.lam === null ? '—' : c.n(r.lam, 0)) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    drag(st, (x, y) => mode === 'pol' && Math.hypot(x - AX, y - AY) < 55, (x, y) => {
      let g = (Math.atan2(x - AX, AY - y) * 180) / Math.PI;
      if (g < 0) g += 180;
      phS.set(Math.round(kit.clamp(g, 0, 180)));
    });

    /** Relative intensity at x mm on the screen for one wavelength. */
    const I = (x: number, l: number) => (mode === 'two' ? twoSlits(x, d, l) : oneSlit(x, a, l));
    const colourAt = (x: number): RGB => {
      if (mode === 'pol') { const k = 0.5 * malus(phi) * Math.exp(-(x * x) / 120); return [k * 2, k * 1.85, k * 1.5]; }
      if (nm() === 0) { const m = whiteMix((l) => I(x, l)); return [m[0] * 1.2, m[1] * 1.2, m[2] * 1.2]; }
      const q = nmRgb(nm()), v = I(x, nm()) * 1.3;
      return [q[0] * v, q[1] * v, q[2] * v];
    };

    const schematic = (t: number) => {
      const col = mode === 'pol' || nm() === 0 ? '#c9a227' : nmColor(nm());
      kit.box(ctx, 30, AY - 16, 70, 32, '#3d4048', D.ink, 4);
      kit.circle(ctx, 92, AY, 5, mode === 'pol' || nm() === 0 ? '#ffe066' : nmColor(nm()), null);
      kit.txt(ctx, mode === 'pol' ? S.lamp : SOURCES[si][c.lang], 24, AY + 32, { size: 11, color: D.mute, align: 'left' });
      kit.box(ctx, SCR, 30, 12, 160, '#f2f3f6', D.line, 2);
      if (mode === 'pol') {
        const k = malus(phi);
        ctx.fillStyle = 'rgba(255,214,90,0.35)'; ctx.fillRect(100, AY - 10, 200, 20);
        ctx.fillStyle = 'rgba(255,214,90,0.35)'; ctx.fillRect(300, AY - 10, AX - 300, 20);
        ctx.fillStyle = `rgba(255,214,90,${0.35 * k})`; ctx.fillRect(AX, AY - 10, SCR - AX, 20);
        for (let i = 0; i < 4; i++) { const g = (i * Math.PI) / 4; kit.line(ctx, 160 - 12 * Math.sin(g), AY - 12 * Math.cos(g), 160 + 12 * Math.sin(g), AY + 12 * Math.cos(g), D.orange, 1.6); }
        kit.line(ctx, 350, AY - 13, 350, AY + 13, D.orange, 2);
        const r = (phi * Math.PI) / 180, A = 13 * Math.abs(Math.cos(r)), ux = Math.sin(r), uy = -Math.cos(r);
        if (A > 0.5) kit.line(ctx, 480 - A * ux, AY - A * uy, 480 + A * ux, AY + A * uy, D.orange, 2);
        polaroid(ctx, 250, AY, 34, 0, S.pol);
        polaroid(ctx, AX, AY, 34, phi, `${S.an}, φ = ${c.n(phi, 0)}°`);
        return;
      }
      kit.txt(ctx, `L = ${c.n(L_MM / 1000, 1)} ${c.t('м', 'm')}`, (BX + SCR) / 2, 196, { size: 11, color: D.mute });
      for (let x = 110 + ((t * 40) % 16); x < BX; x += 16) kit.line(ctx, x, AY - 40, x, AY + 40, col, 1.2);
      const gaps = mode === 'two' ? [AY - 6 - d * 40, AY + 6 + d * 40] : [AY];
      ctx.fillStyle = D.metalDark; ctx.fillRect(BX - 4, 30, 8, 160);
      ctx.fillStyle = '#fff'; const g = mode === 'two' ? 4 : 3 + a * 20;
      for (const y of gaps) ctx.fillRect(BX - 5, y - g / 2, 10, g);
      ctx.save(); ctx.beginPath(); ctx.rect(BX + 4, 30, SCR - BX - 4, 160); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.globalAlpha = 0.6;
      for (const y of gaps) for (let r = (t * 40) % 16; r < 300; r += 16) { ctx.beginPath(); ctx.arc(BX, y, r, -1.2, 1.2); ctx.stroke(); }
      ctx.restore();
      for (let y = 32; y < 188; y += 2) { const x = ((y - AY) / 80) * HALF; ctx.fillStyle = rgbOf(colourAt(x)); ctx.fillRect(SCR + 1, y, 10, 2); }
    };
    const rgbOf = (q: RGB) => `rgb(${q.map((v) => Math.round(255 * Math.pow(kit.clamp(v, 0, 1), 0.7))).join(',')})`;

    const plot = () => {
      const X0 = SX, Y0 = 460, PH = 100;
      kit.line(ctx, X0, Y0, X0 + SW, Y0, D.line, 1); kit.line(ctx, X0 + SW / 2, Y0, X0 + SW / 2, Y0 - PH - 6, D.rule, 1);
      kit.txt(ctx, mode === 'pol' ? S.curveP : S.curve, X0 + 4, Y0 - PH - 4, { size: 11, align: 'left', color: D.mute });
      const lines: [number, string][] = mode === 'pol' ? [] : nm() === 0 ? [[450, nmColor(450)], [550, nmColor(550)], [650, nmColor(650)]] : [[nm(), nmColor(nm())]];
      for (const [l, col] of lines) {
        ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
        for (let i = 0; i <= SW; i += 2) { const x = (i / SW - 0.5) * 2 * HALF, y = Y0 - I(x, l) * PH; i ? ctx.lineTo(X0 + i, y) : ctx.moveTo(X0 + i, y); }
        ctx.stroke();
      }
      if (mode === 'pol') {
        ctx.strokeStyle = D.orange; ctx.lineWidth = 1.8; ctx.beginPath();
        for (let g = 0; g <= 180; g += 2) { const px = X0 + (g / 180) * SW, py = Y0 - malus(g) * PH; g ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
        ctx.stroke();
        kit.circle(ctx, X0 + (phi / 180) * SW, Y0 - malus(phi) * PH, 5, D.red, null);
        for (const g of [0, 45, 90, 135, 180]) kit.txt(ctx, `${g}°`, X0 + (g / 180) * SW, Y0 + 10, { size: 10, color: D.mute });
        kit.txt(ctx, `I/I₀ = cos²φ = ${c.n(malus(phi), 2)}`, X0 + SW - 4, Y0 - PH - 4, { size: 12, align: 'right', weight: 600 });
      }
    };

    c.view3d(() => ({ mode, nm: nm(), d, a, phi, colourAt, HALF }));
    c.loop((_, t) => {
      st.begin();
      schematic(t);
      const info = mode === 'two' ? (nm() ? [`λ = ${nm()} ${c.t('нм', 'nm')}`, `d = ${c.n(d, 2)} ${mm}`, `L = ${c.n(L_MM / 1000, 1)} ${c.t('м', 'm')}`, 'Δx = λL / d'] : [`λ ≈ 400–700 ${c.t('нм', 'nm')}`, `d = ${c.n(d, 2)} ${mm}`])
        : mode === 'one' ? (nm() ? [`λ = ${nm()} ${c.t('нм', 'nm')}`, `a = ${c.n(a, 2)} ${mm}`, `L = ${c.n(L_MM / 1000, 1)} ${c.t('м', 'm')}`, c.t('ені = 2λL / a', 'width = 2λL / a')] : [`λ ≈ 400–700 ${c.t('нм', 'nm')}`, `a = ${c.n(a, 2)} ${mm}`])
        : [`φ = ${c.n(phi, 0)}°`, `I/I₀ = ${c.n(malus(phi), 2)}`];
      info.forEach((s, i) => kit.txt(ctx, s, 600, 60 + i * 26, { size: 14, align: 'left', weight: i === info.length - 1 ? 600 : 400 }));
      kit.txt(ctx, S.face, SX, 214, { size: 11, align: 'left', color: D.mute });
      strip(ctx, SX, 222, SW, 60, (u) => colourAt((u - 0.5) * 2 * HALF), 2);
      mmRuler(ctx, SX + 0, 282, -HALF, HALF, PXMM, 5);
      plot();
    });
    c.msg.say(c.t('Құбылысты және жарық көзін таңдап, экранды бақылаңыз; не көргеніңізді тізімнен таңдап жазыңыз.', 'Choose a phenomenon and a light source and watch the screen; choose what you see from the list and record it.'));
  },
});
