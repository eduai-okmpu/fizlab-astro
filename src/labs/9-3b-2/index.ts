/** 9.3B-2 Finding the speed of surface waves in a ripple tank: λ from a ruler, ν from the generator, v = λν. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { wavelength, shallow, DEPTHS } from './physics';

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
      'Сызғышты тышқанмен жылжытып, нөлін бір ашық жолаққа келтіріңіз. Бірнеше ($N$) толқынның ұзындығын $L$ өлшеп, $λ = L/N$ табыңыз (ұлғайтқыш әйнекті пайдаланыңыз).',
      '$λ$ мәнін см-мен жазып, «Кестеге жазу» батырмасын басыңыз. Кестеде $v = λν$ есептеледі.',
      'Әр түрлі жиіліктер мен тереңдіктер үшін қайталап, $v(ν)$ графигін қарастырыңыз.',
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
      'Drag the ruler so that its zero is on a bright stripe. Measure the length $L$ of several ($N$) waves and find $λ = L/N$ (use the magnifier).',
      'Enter $λ$ in cm and press "Record in the table". The table works out $v = λν$.',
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
      { scene: 'Толқындық ванна: жазық толқындар, жылжымалы сызғыш, ұлғайтқыш, генератор', h: 'Су тереңдігі h', f: 'Генератор жиілігі ν', strobe: 'Стробоскоп: қосу / өшіру', lam: 'Толқын ұзындығы λ', need: 'Толқын ұзындығын см-мен жазыңыз.', ok: (v: string) => `Дұрыс! v = ${v} см/с.`, bad: (l: string) => `Алшақ: λ ≈ ${l} см болуы керек. Бірнеше толқынды қайта өлшеңіз.`, gen: 'Генератор', side: 'Бүйірінен (тереңдігі үлкейтілген)', lens: 'Ұлғайтқыш', frozen: 'Стробоскоп қосулы', col: { n: '№', h: 'h, мм', f: 'ν, Гц', l: 'λ, см', v: 'v = λν, см/с', ch: 'Тексеру' }, chart: 'Толқын жылдамдығының жиілікке тәуелділігі' },
      { scene: 'A ripple tank with plane waves, a sliding ruler, a magnifier and the generator', h: 'Depth of water h', f: 'Generator frequency ν', strobe: 'Stroboscope: on / off', lam: 'Wavelength λ', need: 'Enter the wavelength in cm.', ok: (v: string) => `Correct! v = ${v} cm/s.`, bad: (l: string) => `Too far off: λ should be about ${l} cm. Measure several waves again.`, gen: 'Generator', side: 'Side view (depth enlarged)', lens: 'Magnifier', frozen: 'Stroboscope on', col: { n: 'No.', h: 'h, mm', f: 'ν, Hz', l: 'λ, cm', v: 'v = λν, cm/s', ch: 'Check' }, chart: 'Speed of the waves against frequency' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, cm = c.t('см', 'cm'), Hz = c.t('Гц', 'Hz'), mm = c.t('мм', 'mm');
    let di = 1, f = 10, t = 0, frozen = false, rx = 120, lx = 160, grabbed = 0;
    const hSel = c.select<string>({ label: S.h, options: DEPTHS.map((d, i) => ({ value: String(i), text: `${c.n(d * 1000, 0)} ${mm}` })), value: '1', onChange: (v) => { di = Number(v); } });
    const fS = c.slider({ label: S.f, unit: Hz, min: 4, max: 30, step: 1, value: f, onInput: (v) => { f = v; } });
    const sB = c.button(S.strobe, () => { frozen = !frozen; });
    const lE = c.entry({ label: S.lam, unit: cm });
    type Row = { di: number; f: number; l: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const l = lE.read();
      if (l === null || l <= 0) { c.msg.say(S.need); return; }
      const lt = wavelength(f, DEPTHS[di]) * 100, ok = Math.abs(l - lt) <= Math.max(0.05, 0.03 * lt);
      table.add({ di, f, l, ok });
      pts[di].points.push([f, l * f]); pts[di].points.sort((a, b) => a[0] - b[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(l * f, 1)) : S.bad(c.n(lt, 2)));
      c.result({ h_mm: DEPTHS[di] * 1000, f_Hz: f, lambda_cm: l, v_cm_s: l * f });
    }, 'pri');
    c.panel(c.group('', hSel.el, fS.el, c.acts(sB)), c.group('', lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.h, cell: (r) => c.n(DEPTHS[r.di] * 1000, 0) },
      { head: S.col.f, cell: (r) => String(r.f) },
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
      // side view: same wavelength scale, depth enlarged ×4
      const sx0 = 270, sx1 = 590, base = 448, top = base - h * 1000 * 4;
      kit.txt(ctx, S.side, (sx0 + sx1) / 2, 338, { size: 11, color: D.mute });
      ctx.fillStyle = 'rgba(126,186,236,0.7)'; ctx.beginPath(); ctx.moveTo(sx0, base);
      for (let x = sx0; x <= sx1; x += 2) ctx.lineTo(x, top - 4 * shade(X0 + (x - sx0)));
      ctx.lineTo(sx1, base); ctx.closePath(); ctx.fill();
      kit.line(ctx, sx0 - 4, base, sx1 + 4, base, D.glass, 2);
      kit.line(ctx, sx0 - 14, base, sx0 - 14, top, D.mute, 1);
      kit.txt(ctx, 'h', sx0 - 22, (base + top) / 2, { size: 12, color: D.mute });
      kit.txt(ctx, `√(gh) = ${c.n(shallow(h) * 100, 0)} ${cm}/${c.t('с', 's')}`, sx1, 360, { size: 11, color: D.mute, align: 'right' });
    });
    c.msg.say(c.t('Стробоскопты қосып, сызғышпен бірнеше толқынның ұзындығын өлшеңіз.', 'Switch on the stroboscope and measure several wavelengths with the ruler.'));
  },
});
