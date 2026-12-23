/** 9.3B-2 Finding the speed of surface waves in a ripple tank: λ from a ruler, ν from the generator, v = λν. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { wavelength, DEPTHS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Толқындық ваннадағы су бетіндегі толқынның ұзындығын өлшеп, оның таралу жылдамдығын анықтау және жылдамдықтың жиілік пен тереңдікке тәуелділігін зерттеу.',
    equipment: ['Толқындық ванна (су құйылған шыны ыдыс)', 'Жазық толқын тербеткіші және дыбыс генераторы', 'Стробоскоп', 'Сызғыш'],
    theory: [
      'Толқын ұзындығы $λ$ — бір периодта толқынның жүрген жолы, яғни көршілес екі өркеш арасындағы қашықтық. Толқынның таралу жылдамдығы: $$v = λν = λ/T$$',
      'Толқынның жиілігі $ν$ көзге (тербеткішке) байланысты, ол генератордың шкаласында көрсетілген.',
      'Тайыз судағы ұзын толқындардың жылдамдығы тек тереңдікке тәуелді: $v = √{gh}$. Қысқа толқындарда беттік керілу маңызды болады, сондықтан жылдамдық жиілікке де тәуелді.',
      'Ваннаның астындағы экранда толқын өркештері ашық жолақ, ал ойыстары күңгірт жолақ болып көрінеді.',
    ],
    steps: [
      'Су тереңдігін $h$ және генератордың жиілігін $ν$ таңдаңыз.',
      'Стробоскопты қосып, толқынның суретін «тоқтатыңыз».',
      'Сызғышты тінтуірмен жылжытып, нөлін бір ашық жолаққа келтіріңіз. Бірнеше ($N$) толқын сыятын ұзындықты $L$ өлшеңіз (ұлғайтқышты пайдаланыңыз).',
      'Толқындар санын $N$ және ұзындықты $L$ (см) жазып, «Кестеге жазу» батырмасын басыңыз. Кестеде $λ = L/N$ және $v = λν$ есептеледі.',
      'Әртүрлі жиіліктер мен тереңдіктер үшін қайталап, $v(ν)$ графигін қарастырыңыз.',
    ],
    questions: [
      'Жиілік артқанда толқын ұзындығы қалай өзгереді? Неліктен?',
      'Тереңдік артқанда толқынның жылдамдығы қалай өзгерді?',
      'Неге бір толқынды емес, бірнеше толқынның ұзындығын өлшеу дәлірек?',
      'Төмен жиіліктерде өлшенген жылдамдықты $√{gh}$ формуласымен салыстырыңыз.',
    ],
  },
  en: {
    aim: 'To measure the wavelength of waves on water in a ripple tank, find their speed, and see how the speed depends on the frequency and the depth.',
    equipment: ['A ripple tank (a glass tray with water)', 'A plane-wave vibrator and a signal generator', 'A stroboscope', 'A ruler'],
    theory: [
      'The wavelength $λ$ is the distance a wave travels in one period, the distance between two neighbouring crests. The speed of the wave is $$v = λν = λ/T$$',
      'The frequency $ν$ is set by the source (the vibrator) and is shown on the generator.',
      'Long waves on shallow water travel at a speed that depends only on the depth: $v = √{gh}$. For short waves the surface tension matters, so the speed also depends on the frequency.',
      'On the screen under the tank the crests look like bright stripes and the troughs like dark stripes.',
    ],
    steps: [
      'Choose the depth of water $h$ and the generator frequency $ν$.',
      'Switch on the stroboscope to "freeze" the picture of the waves.',
      'Drag the ruler so that its zero is on a bright stripe. Measure the length $L$ that holds several ($N$) waves (use the magnifier).',
      'Enter the number of waves $N$ and the length $L$ (cm) and press "Record in the table". The table works out $λ = L/N$ and $v = λν$.',
      'Repeat for other frequencies and depths and look at the graph of $v$ against $ν$.',
    ],
    questions: [
      'How does the wavelength change when the frequency grows? Why?',
      'How did the speed of the waves change with the depth?',
      'Why is it more accurate to measure the length of several waves than of one?',
      'Compare the speed you measured at low frequencies with $√{gh}$.',
    ],
  },
};

const W = 900, H = 470, X0 = 80, X1 = 850, PX = 40, TY0 = 50, TY1 = 290, RY = 246, RCM = 15;
const COLORS = ['#e8590c', '#2f6fdf', '#2b8a3e'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Толқындық ванна: жазық толқындар, жылжымалы сызғыш, ұлғайтқыш, генератор', h: 'Су тереңдігі h', f: 'Генератор жиілігі ν', strobe: 'Стробоскоп: қосу / өшіру', nw: 'Толқындар саны N', L: 'N толқынның ұзындығы L', need: 'Толқындар санын (бүтін сан) және олардың ұзындығын см-мен жазыңыз.', ok: (v: string) => `Дұрыс! v = ${v} см/с.`, bad: (l: string) => `Дәл емес: λ ≈ ${l} см болуы керек. N толқынды ашық жолақтың ортасынан келесі ашық жолақтың ортасына дейін өлшеңіз.`, gen: 'Генератор', side: 'Бүйірінен (тереңдігі үлкейтілген)', lens: 'Ұлғайтқыш', frozen: 'Стробоскоп қосулы', col: { n: '№', h: 'h, мм', f: 'ν, Гц', L: 'L, см', l: 'λ = L/N, см', v: 'v = λν, см/с', ch: 'Тексеру' }, chart: 'Толқын жылдамдығының жиілікке тәуелділігі' },
      { scene: 'A ripple tank with plane waves, a sliding ruler, a magnifier and the generator', h: 'Depth of water h', f: 'Generator frequency ν', strobe: 'Stroboscope: on / off', nw: 'Number of waves N', L: 'Length of N waves L', need: 'Enter the number of waves (a whole number) and their length in cm.', ok: (v: string) => `Correct! v = ${v} cm/s.`, bad: (l: string) => `Too far off: λ should be about ${l} cm. Measure N waves from the middle of one bright stripe to the middle of another.`, gen: 'Generator', side: 'Side view (depth enlarged)', lens: 'Magnifier', frozen: 'Stroboscope on', col: { n: 'No.', h: 'h, mm', f: 'ν, Hz', L: 'L, cm', l: 'λ = L/N, cm', v: 'v = λν, cm/s', ch: 'Check' }, chart: 'Speed of the waves against frequency' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, cm = c.t('см', 'cm'), Hz = c.t('Гц', 'Hz'), mm = c.t('мм', 'mm');
    let di = 1, f = 10, t = 0, frozen = false, rx = 120, lx = 160, grabbed = 0;
    const hSel = c.select<string>({ label: S.h, options: DEPTHS.map((d, i) => ({ value: String(i), text: `${c.n(d * 1000, 0)} ${mm}` })), value: '1', onChange: (v) => { di = Number(v); } });
    const fS = c.slider({ label: S.f, unit: Hz, min: 4, max: 30, step: 1, value: f, onInput: (v) => { f = v; } });
    const sB = c.button(S.strobe, () => { frozen = !frozen; });
    const nE = c.entry({ label: S.nw, unit: '', width: '4em' }), lE = c.entry({ label: S.L, unit: cm });
    type Row = { di: number; f: number; n: number; L: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const n = nE.read(), L = lE.read();
      if (n === null || L === null || n < 1 || n !== Math.round(n) || L <= 0) { c.msg.say(S.need); return; }
      const l = L / n, lt = wavelength(f, DEPTHS[di]) * 100, ok = Math.abs(L - n * lt) <= 0.25 + 0.02 * n * lt + kit.slack(n * lt);
      table.add({ di, f, n, L, l, ok });
      pts[di].points.push([f, l * f]); pts[di].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(l * f, 1)) : S.bad(c.n(lt, 2)));
      c.result({ h_mm: DEPTHS[di] * 1000, f_Hz: f, N: n, L_cm: L, lambda_cm: l, v_cm_s: l * f });
    }, 'pri');
    c.panel(c.group('', hSel.el, fS.el, c.acts(sB)), c.group('', nE.el, lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.h, cell: (r) => c.n(DEPTHS[r.di] * 1000, 0) },
      { head: S.col.f, cell: (r) => String(r.f) },
      { head: 'N', cell: (r) => String(r.n) },
      { head: S.col.L, cell: (r) => c.n(r.L, 1) },
      { head: S.col.l, cell: (r) => c.n(r.l, 2) },
      { head: S.col.v, cell: (r) => c.n(r.l * r.f, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('ν, Гц', 'ν, Hz'), yLabel: c.t('v, см/с', 'v, cm/s'), x: [0, 30], y: [0, 40], autoY: true, legend: true });
    const pts = DEPTHS.map((d, i) => chart.add({ name: `h = ${c.n(d * 1000, 0)} ${mm}`, color: COLORS[i], points: [], dots: true }));

    E.drag(st, (x, y) => {
      if (y < TY0 || y > TY1 + 10) return false;
      grabbed = y >= RY - 4 && y <= RY + 34 && x >= rx - 10 && x <= rx + RCM * PX + 10 ? x - rx : -1;
      return true;
    }, (x) => {
      lx = kit.clamp(x, X0 + 40, X1 - 40);
      if (grabbed >= 0) rx = kit.clamp(x - grabbed, X0, X1 - RCM * PX);
    });

    // brightness of the screen under the tank at x px: crests focus light (bright)
    const shade = (x: number) => {
      const k = (2 * Math.PI) / (wavelength(f, DEPTHS[di]) * 100 * PX), d = (x - X0) / (PX * 100);
      return Math.cos(k * (x - X0) - 2 * Math.PI * f * t) * Math.exp(-d / 0.35);
    };
    const scene = () => {
      for (let x = X0; x < X1; x += 2) {
        const s = shade(x + 1), r = Math.round(150 + 95 * s), g = Math.round(185 + 62 * s), b = Math.round(215 + 38 * s);
        ctx.fillStyle = `rgb(${r},${g},${b})`; ctx.fillRect(x, TY0, 2, TY1 - TY0);
      }
      kit.ruler(ctx, rx, RY, RCM, PX);
    };

    c.view3d(() => ({ di, h: DEPTHS[di], f, t, frozen, rx, lx }));
    c.loop((dt) => {
      if (!frozen) t += dt;
      st.begin();
      const h = DEPTHS[di];
      kit.txt(ctx, `h = ${c.n(h * 1000, 0)} ${mm},   ν = ${f} ${Hz}`, 20, 18, { size: 14, weight: 600, align: 'left' });
      if (frozen) kit.txt(ctx, S.frozen, W - 20, 18, { size: 13, color: D.red, align: 'right' });
      // tank
      kit.box(ctx, 40, TY0 - 12, X1 - 40 + 12, TY1 - TY0 + 24, '#dfe7ef', D.glass, 6);
      scene();
      // vibrator bar and its arm
      const shake = frozen ? 0 : Math.sin(2 * Math.PI * f * t) * 1.5;
      kit.box(ctx, 58 + shake, TY0 + 6, 12, TY1 - TY0 - 12, '#596070', null, 2);
      kit.line(ctx, 64, TY1 + 12, 64, 320, D.metalDark, 3);
      // magnifier
      kit.circle(ctx, lx, RY - 20, 30, 'rgba(255,255,255,0.12)', D.ac, 1.5);
      kit.inset(ctx, [lx - 35, RY - 30, 70, 56], [620, 318, 250, 140], scene, S.lens);
      // generator
      kit.box(ctx, 40, 330, 190, 110, '#f2f3f6', D.line, 8);
      kit.txt(ctx, S.gen, 135, 348, { size: 12, color: D.mute });
      E.lcd(ctx, 135, 382, 120, `${f} ${Hz}`, { size: 18 });
      kit.circle(ctx, 80, 420, 9, '#ced4da', D.line); kit.circle(ctx, 190, 420, 9, '#ced4da', D.line);
      kit.line(ctx, 64, 320, 64, 330, D.metalDark, 3);
      // side view: the same wavelength scale, depth enlarged ×6
      const sx0 = 276, sx1 = 590, base = 448, top = base - h * 1000 * 6;
      kit.txt(ctx, S.side, (sx0 + sx1) / 2, 340, { size: 11, color: D.mute });
      ctx.fillStyle = 'rgba(126,186,236,0.75)'; ctx.beginPath(); ctx.moveTo(sx0, base);
      for (let x = sx0; x <= sx1; x += 2) ctx.lineTo(x, top - 4 * shade(X0 + (x - sx0)));
      ctx.lineTo(sx1, base); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.waterLine; ctx.lineWidth = 1.4; ctx.beginPath();
      for (let x = sx0; x <= sx1; x += 2) { const y = top - 4 * shade(X0 + (x - sx0)); x === sx0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(sx0 - 6, 360); ctx.lineTo(sx0 - 6, base + 3); ctx.lineTo(sx1 + 6, base + 3); ctx.lineTo(sx1 + 6, 360); ctx.stroke();
      kit.box(ctx, sx0 + 2 + shake, top - 20, 8, 22, '#596070', null, 2);
      kit.arrow(ctx, sx1 - 22, top + 1, sx1 - 22, base, D.mute, 1.2, 6);
      kit.arrow(ctx, sx1 - 22, base, sx1 - 22, top + 1, D.mute, 1.2, 6);
      kit.txt(ctx, `h = ${c.n(h * 1000, 0)} ${mm}`, sx1 - 30, top - 14, { size: 11, color: D.ink, align: 'right', bg: 'rgba(255,255,255,0.85)' });
    });
    c.msg.say(c.t('Стробоскопты қосып, сызғышпен бірнеше толқынның ұзындығын өлшеңіз.', 'Switch on the stroboscope and measure several wavelengths with the ruler.'));
  },
});
