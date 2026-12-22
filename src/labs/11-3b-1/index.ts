/** 11.3B-1 Observing continuous and line spectra: a spectroscope with a wavelength scale; read the positions of lines of H, He, Na, Hg, Ne and identify an unknown gas. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { GASES, ELEMENTS, LAM0, LAM1, lampBrightness, lineNear, candidates, type El } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Қыздыру шамының тұтас спектрін және газдардың сызықтық спектрлерін спектроскоппен бақылау, спектрлік сызықтардың толқын ұзындықтарын шкала бойынша өлшеу және белгісіз газды спектрі бойынша анықтау.',
    equipment: ['Толқын ұзындықтарының шкаласы бар спектроскоп', 'Қыздыру шамы', 'Сутегі, гелий, натрий, сынап және неон толтырылған спектрлік түтіктер', 'Натрий буы бар кювета', 'Белгісіз газы бар түтік'],
    theory: [
      'Қызған қатты денелер мен тығыз газдар тұтас (үздіксіз) спектр береді: онда барлық толқын ұзындықтары бар, түстер бір-біріне біртіндеп ауысады.',
      'Сиретілген газ атомдары тек белгілі бір толқын ұзындықтарын шығарады — сызықтық спектр. Әр химиялық элементтің сызықтары өзіне тән, сондықтан спектр бойынша заттың құрамын анықтауға болады (спектрлік талдау).',
      'Атом энергиясы $E_m$ деңгейден $E_n$ деңгейге ауысқанда фотон шығарады: $$hν = E_m - E_n, λ = c/ν$$',
      'Тұтас спектрі бар жарық салқын газ арқылы өтсе, газ өзі шығаратын толқындарды жұтады: тұтас спектрде қара сызықтар пайда болады — жұтылу спектрі.',
    ],
    steps: [
      'Қыздыру шамын таңдап, тұтас спектрді бақылаңыз. Түстердің ретін жазыңыз.',
      'Спектрлік түтіктерді кезекпен таңдаңыз. Көздеу сызығын сызыққа дәл келтіріп, ұлғайтқыштағы шкаладан толқын ұзындығын оқыңыз.',
      'Оны енгізіп, «Кестеге жазу» батырмасын басыңыз. Әр газдың ең жарық сызықтарын өлшеңіз.',
      '«Шам + натрий буы» режимінде қара сызықтың орнын натрийдің жарқын сызығымен салыстырыңыз.',
      '«Белгісіз газ» таңдап, кемінде 3 сызықты өлшеңіз де, газды анықтаңыз.',
    ],
    questions: [
      'Тұтас және сызықтық спектрлердің айырмашылығы неде? Олар қандай денелерден алынады?',
      'Неге әр элементтің спектрі өзіне тән?',
      'Неге натрий буының жұтылу сызығы оның шығару сызығымен дәл бір орында?',
      'Күн спектріндегі қара (Фраунгофер) сызықтар бойынша астрономдар не біледі?',
    ],
  },
  en: {
    aim: 'To observe the continuous spectrum of a filament lamp and the line spectra of gases with a spectroscope, measure the wavelengths of spectral lines on its scale, and identify an unknown gas by its spectrum.',
    equipment: ['A spectroscope with a wavelength scale', 'A filament lamp', 'Spectrum tubes filled with hydrogen, helium, sodium, mercury and neon', 'A cell with sodium vapour', 'A tube with an unknown gas'],
    theory: [
      'Hot solids and dense gases give a continuous spectrum: it contains every wavelength, and the colours change smoothly into one another.',
      'Atoms of a rarefied gas give off only certain wavelengths: a line spectrum. The lines of each chemical element are its own, so the spectrum tells what a substance is made of (spectral analysis).',
      'An atom going from level $E_m$ to level $E_n$ gives off a photon: $$hν = E_m - E_n, λ = c/ν$$',
      'When light with a continuous spectrum passes through a cool gas, the gas absorbs the wavelengths it would give off: dark lines appear in the continuous spectrum, an absorption spectrum.',
    ],
    steps: [
      'Choose the filament lamp and look at the continuous spectrum. Write down the order of the colours.',
      'Choose the spectrum tubes one by one. Put the crosshair exactly on a line and read its wavelength on the scale in the magnifier.',
      'Enter it and press "Record in the table". Measure the brightest lines of each gas.',
      'In the “lamp + sodium vapour” mode compare the place of the dark line with the bright line of sodium.',
      'Choose the “unknown gas”, measure at least 3 lines and identify the gas.',
    ],
    questions: [
      'How do continuous and line spectra differ? What sources give each of them?',
      'Why is the spectrum of each element its own?',
      'Why is the absorption line of sodium vapour exactly where its emission line is?',
      'What do astronomers learn from the dark (Fraunhofer) lines in the spectrum of the Sun?',
    ],
  },
};

const W = 900, H = 470;
const SX = 70, SW = 760, SY = 214, SH = 70;
type Src = 'lamp' | El | 'abs' | 'unk';
const TUBE: Record<string, string> = { lamp: '#ffe9b0', H: '#d78ad6', He: '#ffc7a1', Na: '#ffc23a', Hg: '#a9c6ff', Ne: '#ff6a3d' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Спектроскоп, жарық көзі және толқын ұзындығы шкаласы бар спектр', src: 'Жарық көзі', names: { lamp: 'Қыздыру шамы', H: 'Сутегі', He: 'Гелий', Na: 'Натрий', Hg: 'Сынап', Ne: 'Неон', abs: 'Шам + натрий буы', unk: 'Белгісіз газ' } as Record<string, string>, cross: 'Көздеу сызығының орны', lam: 'Толқын ұзындығы λ', nm: 'нм', need: 'Толқын ұзындығын енгізіңіз.', cont: 'Тұтас спектрде жеке сызықтар жоқ.', ok: (v: string) => `Дұрыс! Бұл ${v} нм сызығы.`, bad: 'Бұл жерде сызық жоқ немесе оқу дәл емес. Көздеу сызығын сызықтың ортасына келтіріңіз.', guess: 'Бұл газ —', check: 'Газды тексеру', few: 'Алдымен белгісіз газдың кемінде 3 сызығын өлшеңіз.', right: 'Дұрыс анықтадыңыз!', wrong: 'Жоқ. Өлшенген сызықтарды кестедегі мәндермен салыстырыңыз.', type: { lamp: 'Тұтас спектр', line: 'Сызықтық шығару спектрі', abs: 'Жұтылу спектрі' }, coll: 'коллиматор', prism: 'призма', tel: 'көру түтігі', mag: 'Ұлғайтқыш', col: { n: '№', s: 'Жарық көзі', l: 'λ (өлшеу), нм', t: 'λ (кесте), нм', ch: 'Тексеру' } },
      { scene: 'A spectroscope, a light source and the spectrum with a wavelength scale', src: 'Light source', names: { lamp: 'Filament lamp', H: 'Hydrogen', He: 'Helium', Na: 'Sodium', Hg: 'Mercury', Ne: 'Neon', abs: 'Lamp + sodium vapour', unk: 'Unknown gas' } as Record<string, string>, cross: 'Crosshair position', lam: 'Wavelength λ', nm: 'nm', need: 'Enter the wavelength.', cont: 'A continuous spectrum has no separate lines.', ok: (v: string) => `Correct! This is the ${v} nm line.`, bad: 'There is no line here, or the reading is off. Put the crosshair in the middle of a line.', guess: 'This gas is', check: 'Check the gas', few: 'First measure at least 3 lines of the unknown gas.', right: 'Correctly identified!', wrong: 'No. Compare your lines with the values in the table.', type: { lamp: 'Continuous spectrum', line: 'Line emission spectrum', abs: 'Absorption spectrum' }, coll: 'collimator', prism: 'prism', tel: 'telescope', mag: 'Magnifier', col: { n: 'No.', s: 'Source', l: 'λ (measured), nm', t: 'λ (table), nm', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let src: Src = 'lamp', unk: El = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)], cross = 589.3, unkRead: number[] = [];
    const gas = (): El | null => (src === 'unk' ? unk : src === 'lamp' || src === 'abs' ? null : src);
    const X = (nm: number) => SX + ((nm - LAM0) / (LAM1 - LAM0)) * SW;
    const sSel = c.select<Src>({ label: S.src, options: (['lamp', 'H', 'He', 'Na', 'Hg', 'Ne', 'abs', 'unk'] as Src[]).map((v) => ({ value: v, text: S.names[v] })), value: 'lamp', onChange: (v) => { src = v; if (v === 'unk') { unk = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)]; unkRead = []; } lE.clear(); } });
    const cS = c.slider({ label: S.cross, unit: '%', min: 0, max: 100, step: 0.1, value: 59.2, digits: 1, onInput: (v) => (cross = LAM0 + (v / 100) * (LAM1 - LAM0)) });
    cross = LAM0 + 0.592 * (LAM1 - LAM0);
    const lE = c.entry({ label: S.lam, unit: S.nm });
    type Row = { s: Src; l: number; t: number | null };
    const recB = c.button(c.w.record, () => {
      const a = lE.read();
      if (a === null) { c.msg.say(S.need); return; }
      if (src === 'lamp') { c.msg.say(S.cont); return; }
      const lines = src === 'abs' ? GASES.Na.slice(0, 2) : GASES[gas()!];
      const hit = lineNear(lines, a, 2.5);
      table.add({ s: src, l: a, t: hit && src !== 'unk' ? hit.nm : null });
      if (src === 'unk' && hit) unkRead.push(a);
      c.msg.say(hit ? S.ok(c.n(hit.nm, 1)) : S.bad);
      c.result({ source: src, lambda_nm: a });
    }, 'pri');
    const gSel = c.select<El>({ label: S.guess, options: ELEMENTS.map((e) => ({ value: e, text: S.names[e] })), value: 'H', onChange: () => {} });
    const chkB = c.button(S.check, () => {
      if (src !== 'unk' || unkRead.length < 3) { c.msg.say(S.few); return; }
      c.msg.say(gSel.value === unk ? S.right : S.wrong);
      c.result({ unknown: unk, guess: gSel.value, fits: candidates(unkRead, 2.5).join(',') });
    });
    c.panel(c.group('', sSel.el, cS.el), c.group('', lE.el, c.acts(recB), gSel.el, c.acts(chkB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => S.names[r.s] },
      { head: S.col.l, cell: (r) => c.n(r.l, 1) },
      { head: S.col.t, cell: (r) => (r.t === null ? '?' : c.n(r.t, 1)) },
      { head: S.col.ch, cell: (r) => (r.s === 'unk' ? '—' : r.t !== null ? '✓' : '✗') },
    ]);

    F.dragger(st, {
      pick: (x, y) => (x >= SX && x <= SX + SW && y >= SY - 10 && y <= SY + SH + 40 ? 1 : null),
      move: (_, x) => { const p = Math.max(0, Math.min(1, (x - SX) / SW)); cS.set(Math.round(p * 1000) / 10, true); cross = LAM0 + p * (LAM1 - LAM0); },
      drop: () => {},
    });

    const strip = () => {
      const g = gas();
      if (src === 'lamp' || src === 'abs') {
        ctx.fillStyle = '#101216'; ctx.fillRect(SX, SY, SW, SH);
        for (let i = 0; i < SW; i += 2) { const nm = LAM0 + (i / SW) * (LAM1 - LAM0); ctx.fillStyle = F.wavelengthColor(nm, Math.min(1, 0.15 + 0.85 * lampBrightness(nm))); ctx.fillRect(SX + i, SY, 2.2, SH); }
        if (src === 'abs') for (const l of GASES.Na.slice(0, 2)) { ctx.fillStyle = 'rgba(10,10,12,0.92)'; ctx.fillRect(X(l.nm) - 1.4, SY, 2.8, SH); }
        ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.strokeRect(SX, SY, SW, SH);
      } else N.spectrumStrip(ctx, { x: SX, y: SY, w: SW, h: SH, lam0: LAM0, lam1: LAM1, color: F.wavelengthColor, lines: GASES[g!], width: 1.3 });
    };
    const scale = (major: number, size: number) => kit.scale(ctx, { x: SX, y: SY + SH, from: LAM0, to: LAM1, px: SW / (LAM1 - LAM0), minor: 5, major, side: -1, tick: 10, size, color: '#14110f' });
    c.view3d(() => ({ src, unk, cross }));
    c.loop((dt, T) => {
      const g = gas(), colr = src === 'unk' ? '#e4dfee' : TUBE[src === 'abs' ? 'lamp' : g ?? 'lamp'];
      st.begin();
      // the spectroscope seen from above
      kit.box(ctx, 40, 66, 26, 70, colr, D.line, 10);
      ctx.fillStyle = colr; ctx.globalAlpha = 0.25 + 0.1 * Math.sin(T * 6); ctx.beginPath(); ctx.arc(53, 101, 30, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
      kit.txt(ctx, S.names[src], 53, 152, { size: 11, color: D.mute });
      if (src === 'abs') { kit.box(ctx, 80, 84, 26, 34, 'rgba(255,194,58,0.35)', D.line, 3); kit.txt(ctx, 'Na', 93, 101, { size: 10 }); }
      kit.box(ctx, 120, 90, 150, 22, '#c9ced6', D.line, 3); kit.box(ctx, 116, 92, 4, 18, '#3d4048', null, 0);
      kit.txt(ctx, S.coll, 195, 80, { size: 11, color: D.mute });
      ctx.fillStyle = 'rgba(190,215,240,0.7)'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(280, 140); ctx.lineTo(340, 140); ctx.lineTo(310, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
      kit.txt(ctx, S.prism, 310, 156, { size: 11, color: D.mute });
      ctx.save(); ctx.translate(345, 112); ctx.rotate(-0.35); kit.box(ctx, 0, -12, 160, 24, '#c9ced6', D.line, 3); kit.box(ctx, 160, -8, 22, 16, '#3d4048', null, 2); ctx.restore();
      kit.txt(ctx, S.tel, 478, 106, { size: 11, color: D.mute });
      for (let k = 0; k < 6; k++) { const nm = 420 + k * 55; kit.line(ctx, 310, 115, 345 + 40 * Math.cos(-0.35 - 0.06 + k * 0.024), 112 + 40 * Math.sin(-0.35 - 0.06 + k * 0.024), F.wavelengthColor(nm, 0.7), 1.5); }
      const kind = src === 'lamp' ? S.type.lamp : src === 'abs' ? S.type.abs : S.type.line;
      kit.txt(ctx, kind, 560, 80, { size: 15, weight: 700, align: 'left' });
      kit.txtWrap(ctx, src === 'unk' ? c.t('Түтіктегі газ белгісіз. Сызықтарды өлшеп, кестемен салыстырыңыз.', 'The gas in the tube is unknown. Measure its lines and compare them with the table.') : src === 'lamp' ? c.t('Қызған вольфрам қылы барлық толқын ұзындықтарын шығарады.', 'A hot tungsten filament gives off every wavelength.') : src === 'abs' ? c.t('Натрий буы шамның жарығынан өзі шығаратын толқындарды жұтады.', 'Sodium vapour absorbs from the lamp light the wavelengths it gives off itself.') : c.t('Сиретілген газдың атомдары тек белгілі бір толқындарды шығарады.', 'Atoms of a rarefied gas give off only certain wavelengths.'), 560, 108, 320, { size: 12, color: D.mute, align: 'left' });
      // field of view: spectrum, scale, crosshair
      kit.box(ctx, SX - 20, SY - 16, SW + 40, SH + 64, '#f7f7f9', D.line, 8);
      strip();
      scale(50, 11);
      kit.txt(ctx, S.nm, SX + SW + 4, SY + SH + 30, { size: 11, color: D.mute, align: 'left' });
      const cx = X(cross);
      kit.line(ctx, cx, SY - 10, cx, SY + SH + 12, '#ffffff', 1.2);
      kit.line(ctx, cx, SY - 10, cx, SY + SH + 12, D.red, 0.8, [3, 2]);
      // magnifier on the crosshair with 10 nm labels
      kit.inset(ctx, [cx - 60, SY + 44, 120, 48], [300, 340, 300, 120], () => { strip(); scale(10, 6); kit.line(ctx, cx, SY - 10, cx, SY + SH + 12, D.red, 0.5, [2, 1]); }, S.mag);
      kit.txtWrap(ctx, c.t('Көздеу сызығын жолақты сүйреп немесе жүгірткімен жылжытыңыз. Шкаланың ең кіші бөлігі — 5 нм.', 'Move the crosshair by dragging along the strip or with the slider. The smallest division is 5 nm.'), 40, 360, 240, { size: 12, color: D.mute, align: 'left' });
      // the student's own readings for this source, to compare sources and name the unknown gas
      const mine = table.rows.filter((r) => r.s === src).map((r) => r.l).slice(-6);
      kit.box(ctx, 640, 340, 240, 120, '#f7f7f9', D.line, 6);
      kit.txt(ctx, c.t('Осы көздің өлшенген сызықтары', 'Lines measured for this source'), 652, 356, { size: 12, weight: 600, align: 'left' });
      if (!mine.length) kit.txt(ctx, c.t('әзірге жоқ', 'none yet'), 652, 382, { size: 12, color: D.mute, align: 'left' });
      mine.forEach((l, i) => kit.txt(ctx, `${c.n(l, 1)} ${S.nm}`, 652 + (i % 2) * 112, 382 + Math.floor(i / 2) * 24, { size: 13, align: 'left' }));
    });
    c.msg.say(c.t('Жарық көзін таңдап, спектрді бақылаңыз.', 'Choose a light source and look at its spectrum.'));
  },
});
