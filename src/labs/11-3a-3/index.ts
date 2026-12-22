/** 11.3A-3 The Compton effect: X-rays scattered at angle θ; read the shifted peak on the spectrometer, plot Δλ against 1 − cos θ and find λ_C and h. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { LC, L0, TARGETS, shift, scattered, keV, recoilEnergy, recoilAngle, hFromLC, signal, fitOrigin } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Рентген сәулесінің электрондардан шашырағанда толқын ұзындығының өзгеруін (Комптон эффектісін) зерттеу, ығысудың шашырау бұрышына тәуелділігін өлшеп, электронның комптондық толқын ұзындығын және Планк тұрақтысын анықтау.',
    equipment: ['Молибден анодты рентген түтігі ($λ_0 = 70,93 "пм"$)', 'Шашыратқыш (графит, алюминий, мыс)', 'Бұрылатын кристалды спектрометр және санауыш', 'Толқын ұзындығы курсоры'],
    theory: [
      'Комптон (1923) графиттен шашыраған рентген сәулесінде бастапқы толқын ұзындығынан басқа, ұзындау толқынды сызық пайда болатынын байқады. Толқындық теория мұны түсіндіре алмайды.',
      'Фотонның энергиясы $E = hν$ және импульсі $p = h/λ$ бар. Фотон бос электронмен бильярд шарлары сияқты соқтығысады. Энергия мен импульстің сақталу заңдарынан: $$Δλ = λ\' - λ = h/{m_e c}(1 - "cos" θ)$$',
      '$λ_C = h/{m_e c} = 2,43 "пм"$ — электронның комптондық толқын ұзындығы. Ығысу шашыратқыш затқа және бастапқы толқын ұзындығына тәуелді емес.',
      'Атомға берік байланысқан электрондардан шашыраған фотон энергиясын бүкіл атомға береді, сондықтан оның толқын ұзындығы өзгермейді. Ауыр элементтерде бұл ығыспаған сызық күштірек.',
    ],
    steps: [
      'Шашыратқышты таңдаңыз. Санауышты $θ = 30°$ бұрышқа қойыңыз. Спектрде екі шың бар: ығыспаған $λ_0$ және ығысқан $λ\'$.',
      'Курсорды ығысқан шыңның ең жоғары нүктесіне сүйреп, $λ\'$ мәнін оқыңыз да, енгізіңіз.',
      '«Кестеге жазу» батырмасын басыңыз. 30°-тан 150°-қа дейінгі кемінде 5 бұрышта қайталаңыз.',
      '$Δλ(1 - "cos" θ)$ графигінің еңісі $λ_C$-ға тең. Одан $h = λ_C m_e c$ есептеңіз.',
      'Шашыратқышты ауыстырып, ығысу шамасының өзгермейтінін, ал ығыспаған шыңның биіктігі өзгеретінін тексеріңіз.',
    ],
    questions: [
      'Неге Комптон эффектісі жарықтың корпускулалық қасиетін дәлелдейді?',
      'Қандай бұрышта ығысу ең үлкен болады? Ол неге тең?',
      'Неге көрінетін жарықта Комптон эффектісін байқау қиын? ($λ ≈ 500 "нм"$ үшін $Δλ/λ$ бағалаңыз.)',
      'Неге мыстан шашыраған сәуледе ығыспаған шың графиттікінен биік?',
    ],
  },
  en: {
    aim: 'To study how the wavelength of X-rays changes when they are scattered by electrons (the Compton effect), measure how the shift depends on the scattering angle, and find the Compton wavelength of the electron and the Planck constant.',
    equipment: ['An X-ray tube with a molybdenum anode ($λ_0 = 70.93 "pm"$)', 'A scatterer (graphite, aluminium, copper)', 'A rotating crystal spectrometer with a counter', 'A wavelength cursor'],
    theory: [
      'Compton (1923) found that X-rays scattered by graphite contain, besides the original wavelength, a line of longer wavelength. Wave theory cannot explain this.',
      'A photon has energy $E = hν$ and momentum $p = h/λ$. It collides with a free electron like a billiard ball. Conservation of energy and momentum give $$Δλ = λ\' - λ = h/{m_e c}(1 - "cos" θ)$$',
      '$λ_C = h/{m_e c} = 2.43 "pm"$ is the Compton wavelength of the electron. The shift does not depend on the scatterer or on the original wavelength.',
      'A photon scattered by an electron tightly bound in an atom gives its energy to the whole atom, so its wavelength does not change. In heavier elements this unshifted line is stronger.',
    ],
    steps: [
      'Choose the scatterer. Set the counter at $θ = 30°$. The spectrum has two peaks: the unshifted $λ_0$ and the shifted $λ\'$.',
      'Drag the cursor to the top of the shifted peak, read $λ\'$ and enter it.',
      'Press "Record in the table". Repeat for at least 5 angles from 30° to 150°.',
      'The slope of the graph of $Δλ$ against $(1 - "cos" θ)$ equals $λ_C$. Work out $h = λ_C m_e c$.',
      'Change the scatterer and check that the shift stays the same while the height of the unshifted peak changes.',
    ],
    questions: [
      'Why does the Compton effect prove that light behaves as particles?',
      'At which angle is the shift largest? How large is it?',
      'Why is the Compton effect hard to see with visible light? (Estimate $Δλ/λ$ for $λ ≈ 500 "nm"$.)',
      'Why is the unshifted peak higher for copper than for graphite?',
    ],
  },
};

const W = 900, H = 470;
const TX = 230, TY = 250, RD = 140;
const PX = 480, PY = 50, PW = 390, PH = 260, X0 = 69, X1 = 77;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Рентген түтігі, шашыратқыш, бұрылатын спектрометр және шашыраған сәуле спектрі', tg: 'Шашыратқыш', th: 'Шашырау бұрышы θ', lp: 'Ығысқан шың λ\'', pm: 'пм', need: 'λ\' мәнін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Ығысқан шың λ' ≈ ${v} пм.`, zero: 'θ = 0° кезінде ығысу жоқ. Бұрышты үлкейтіңіз.', tube: 'Рентген түтігі', det: 'спектрометр', el: 'электрон', cur: (v: string) => `Курсор: λ = ${v} пм`, x: 'λ, пм', y: (u: string) => `I, ${u}`, cps: 'имп/с', col: { n: '№', t: 'θ, °', l: 'λ\', пм', d: 'Δλ, пм', k: '1 − cos θ', ch: 'Тексеру' }, chart: 'Комптон ығысуының (1 − cos θ)-ға тәуелділігі', res: (l: string, h: string) => `Графиктен: $λ_C ≈ ${l} "пм"$, $h ≈ ${h}·10^{-34} "Дж·с"$`, kev: 'кэВ', e0: 'Түскен фотон', e1: 'Шашыраған фотон', ee: 'Электрон' },
      { scene: 'An X-ray tube, a scatterer, a rotating spectrometer and the spectrum of the scattered rays', tg: 'Scatterer', th: 'Scattering angle θ', lp: 'Shifted peak λ\'', pm: 'pm', need: 'Enter λ\'.', ok: 'Correct!', bad: (v: string) => `Wrong. The shifted peak is at λ' ≈ ${v} pm.`, zero: 'At θ = 0° there is no shift. Make the angle larger.', tube: 'X-ray tube', det: 'spectrometer', el: 'electron', cur: (v: string) => `Cursor: λ = ${v} pm`, x: 'λ, pm', y: (u: string) => `I, ${u}`, cps: 'counts/s', col: { n: 'No.', t: 'θ, °', l: 'λ\', pm', d: 'Δλ, pm', k: '1 − cos θ', ch: 'Check' }, chart: 'Compton shift against (1 − cos θ)', res: (l: string, h: string) => `From the graph: $λ_C ≈ ${l} "pm"$, $h ≈ ${h}·10^{-34} "J·s"$`, kev: 'keV', e0: 'Incident photon', e1: 'Scattered photon', ee: 'Electron' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ti = 0, th = 30, cur = 71.5;
    let noise: number[] = [];
    const makeNoise = () => { const r = F.rng(th * 7 + ti + 1); noise = Array.from({ length: 321 }, () => (r() - 0.5) * 12); };
    makeNoise();
    const tSel = c.select<string>({ label: S.tg, options: TARGETS.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { ti = Number(v); makeNoise(); } });
    const aS = c.slider({ label: S.th, unit: '°', min: 0, max: 150, step: 5, value: th, onInput: (v) => { th = v; makeNoise(); lE.clear(); } });
    const lE = c.entry({ label: S.lp, unit: S.pm });
    type Row = { t: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = lE.read();
      if (a === null) { c.msg.say(S.need); return; }
      if (th === 0) { c.msg.say(S.zero); return; }
      const t = scattered(th), ok = Math.abs(a - t) <= 0.1 + kit.slack(t);
      table.add({ t: th, l: a, ok });
      dots.points.push([1 - Math.cos((th * Math.PI) / 180), a - L0]);
      const k = fitOrigin(dots.points);
      line.points = [[0, 0], [2, 2 * k]];
      res.set(S.res(c.n(k, 2), c.n(hFromLC(k) / 1e-34, 2)));
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 2)));
      c.result({ target: TARGETS[ti].id, theta_deg: th, lambda_pm: a });
    }, 'pri');
    const res = c.note('');
    c.panel(c.group('', tSel.el, aS.el), c.group('', lE.el, c.acts(recB), res.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) },
      { head: S.col.d, cell: (r) => c.n(r.l - L0, 2) },
      { head: S.col.k, cell: (r) => c.n(1 - Math.cos((r.t * Math.PI) / 180), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: '1 − cos θ', yLabel: c.t('Δλ, пм', 'Δλ, pm'), x: [0, 2], y: [0, 5], legend: true });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });
    const line = chart.add({ name: c.t('түзу', 'line'), color: '#9aa1ad', points: [], dash: [6, 4] });

    F.dragger(st, {
      pick: (x, y) => (x >= PX - 6 && x <= PX + PW + 6 && y >= PY - 10 && y <= PY + PH + 10 ? 1 : null),
      move: (_, x) => { cur = Math.round((X0 + Math.max(0, Math.min(1, (x - PX) / PW)) * (X1 - X0)) * 100) / 100; },
      drop: () => {},
    });

    c.view3d(() => ({ th, ti }));
    c.loop((dt, T) => {
      const a = (th * Math.PI) / 180, dx = TX + RD * Math.cos(a), dy = TY - RD * Math.sin(a);
      const phi = (recoilAngle(th) * Math.PI) / 180;
      st.begin();
      // angle scale around the target
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(TX, TY, RD, -Math.PI * 150 / 180, 0); ctx.stroke();
      for (let d = 0; d <= 150; d += 15) { const q = (d * Math.PI) / 180; kit.line(ctx, TX + (RD - 5) * Math.cos(q), TY - (RD - 5) * Math.sin(q), TX + (RD + 5) * Math.cos(q), TY - (RD + 5) * Math.sin(q), D.mute, 1); if (d % 30 === 0) kit.txt(ctx, `${d}°`, TX + (RD - 18) * Math.cos(q), TY - (RD - 18) * Math.sin(q), { size: 10, color: D.mute }); }
      // tube and incident beam
      kit.box(ctx, 20, TY - 18, 90, 36, '#e9ecf1', D.line, 6);
      kit.txt(ctx, 'Mo', 65, TY, { size: 13, weight: 700 });
      kit.txt(ctx, S.tube, 65, TY + 32, { size: 11, color: D.mute });
      kit.line(ctx, 110, TY, TX - 12, TY, 'rgba(122,79,194,0.5)', 6);
      kit.line(ctx, TX + 12, TY, TX + RD + 40, TY, 'rgba(122,79,194,0.18)', 4, [5, 5]);
      // scatterer block
      kit.box(ctx, TX - 10, TY - 22, 20, 44, ti === 0 ? '#3f3f46' : ti === 1 ? '#c9ced6' : '#c87533', D.line, 2);
      kit.txt(ctx, TARGETS[ti].id, TX, TY + 36, { size: 12, weight: 600 });
      // scattered photon to the detector, recoil electron below
      const p = (T * 0.8) % 1;
      if (p < 0.5) { const q = p / 0.5; kit.circle(ctx, 110 + (TX - 110) * q, TY, 4, D.violet, null); }
      else {
        const q = (p - 0.5) / 0.5;
        kit.circle(ctx, TX + (dx - TX) * q * 0.85, TY + (dy - TY) * q * 0.85, 4, '#9a5fd0', null);
        if (th > 0) kit.circle(ctx, TX + Math.cos(phi) * 90 * q, TY + Math.sin(phi) * 90 * q, 3, '#2f6fdf', null);
      }
      if (th > 0) { kit.arrow(ctx, TX, TY, TX + Math.cos(phi) * 95, TY + Math.sin(phi) * 95, '#2f6fdf', 1.6, 8); kit.txt(ctx, `${S.el}, φ = ${c.n(recoilAngle(th), 0)}°`, TX + Math.cos(phi) * 100 + 4, TY + Math.sin(phi) * 100 + 10, { size: 11, color: '#2f6fdf', align: 'left' }); }
      kit.line(ctx, TX, TY, dx, dy, 'rgba(154,95,208,0.6)', 2, [4, 4]);
      ctx.save(); ctx.translate(dx, dy); ctx.rotate(-a);
      kit.box(ctx, 10, -14, 46, 28, '#dfe3ea', D.line, 4); kit.box(ctx, 56, -8, 18, 16, '#b7bcc6', D.line, 2);
      kit.line(ctx, 0, 0, 10, 0, D.line, 1.5);
      ctx.restore();
      kit.txt(ctx, `${S.det}: θ = ${c.n(th, 0)}°`, 20, 24, { size: 13, align: 'left', weight: 600 });
      // energies
      kit.txt(ctx, `${S.e0}: ${c.n(keV(L0), 2)} ${S.kev}`, 20, 412, { size: 12, align: 'left' });
      kit.txt(ctx, `${S.e1}: ${c.n(keV(scattered(th)), 2)} ${S.kev}`, 20, 434, { size: 12, align: 'left' });
      kit.txt(ctx, `${S.ee}: ${c.n(recoilEnergy(th) * 1000, 0)} ${c.t('эВ', 'eV')}`, 20, 456, { size: 12, align: 'left' });
      // spectrum
      const { X, Y } = F.plotFrame(ctx, { x: PX, y: PY, w: PW, h: PH, x0: X0, x1: X1, y0: 0, y1: 900, xStep: 1, yStep: 200, xLabel: S.x, yLabel: S.y(S.cps), fmtX: (v) => c.n(v, 0), fmtY: (v) => c.n(v, 0) });
      ctx.save(); ctx.beginPath(); ctx.rect(PX, PY, PW, PH); ctx.clip();
      ctx.strokeStyle = D.violet; ctx.lineWidth = 1.8; ctx.beginPath();
      for (let i = 0; i <= 320; i++) { const pm = X0 + (i / 320) * (X1 - X0), v = signal(pm, th, TARGETS[ti].bound) + noise[i]; i ? ctx.lineTo(X(pm), Y(v)) : ctx.moveTo(X(pm), Y(v)); }
      ctx.stroke(); ctx.restore();
      for (let v = X0; v <= X1; v += 0.2) kit.line(ctx, X(v), PY + PH, X(v), PY + PH - (Math.abs(v - Math.round(v)) < 0.01 ? 8 : 4), D.ink, 1);
      kit.txt(ctx, 'λ₀', X(L0), PY + 12, { size: 12, color: D.mute });
      kit.line(ctx, X(cur), PY, X(cur), PY + PH, D.ac, 1.5, [5, 4]);
      kit.txt(ctx, S.cur(c.n(cur, 2)), PX + PW, PY - 24, { size: 12, align: 'right', color: D.ac, weight: 600 });
      kit.txtWrap(ctx, c.t(`Түскен сәуле: λ₀ = ${c.n(L0, 2)} пм (Mo Kα). Ығысу Δλ = λ' − λ₀. Курсорды графикте сүйреңіз.`, `Incident rays: λ₀ = ${c.n(L0, 2)} pm (Mo Kα). Shift Δλ = λ' − λ₀. Drag the cursor along the graph.`), PX, PY + PH + 50, PW, { size: 12, color: D.mute, align: 'left' });
      kit.txt(ctx, `Δλ = ${c.n(cur - L0, 2)} ${S.pm} (${c.t('курсор', 'cursor')})`, PX, PY + PH + 100, { size: 12, align: 'left', color: D.ac });
    });
    c.msg.say(c.t('Курсорды ығысқан шыңға сүйреңіз.', 'Drag the cursor onto the shifted peak.'));
  },
});
