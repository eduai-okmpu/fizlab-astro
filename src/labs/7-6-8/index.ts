/** 7.6-8 Air pressure against altitude: carry an aneroid barometer up a mountain. */
import * as kit from '../../kit';
import { mmHgAt, metresPerMmHg, PLACES } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Атмосфералық қысымның теңіз деңгейінен биіктікке қарай қалай өзгеретінін анықтау.',
    equipment: ['Барометр-анероид (шкаласы мм сын. бағ.)', 'Биіктік көрсеткіші бар тау картасы'],
    theory: [
      'Атмосфералық қысым үстіңгі ауа қабатының салмағынан пайда болады. Жоғары көтерілген сайын үстіміздегі ауа азаяды, сондықтан қысым төмендейді.',
      'Теңіз деңгейінде қалыпты қысым $p_0 = 760$ мм сын. бағ. $= 101 325$ Па. $1$ мм сын. бағ. $= 133,3$ Па.',
      'Жер бетіне жақын жерде әр $11–12$ м көтерілгенде қысым шамамен $1$ мм сын. бағ. төмендейді: $${Δp}/{Δh} ≈ {1 "мм сын. бағ."}/{12 "м"}$$ Биікте ауа сиректейді, сондықтан қысым біркелкі емес, баяулай кемиді.',
    ],
    steps: [
      'Орынды таңдаңыз немесе биіктікті жүгірткімен өзгертіңіз.',
      'Барометр-анероидтың тілін ұлғайтқыш арқылы оқып, қысымды мм сын. бағ. жазыңыз.',
      'Каспий жағасынан Хан Тәңіріге дейінгі кемінде 6 биіктікте өлшеңіз.',
      'Графикті қараңыз: $p$ биіктікке қарай түзу бойымен бе, әлде баяулай кеми ме?',
    ],
    questions: [
      'Алматыда (800 м) қысым теңіз деңгейіндегіден шамамен қаншаға кем?',
      'Неге биік тауда қысым біркелкі кемімейді?',
      'Неге биік тауда су 100 °C-тан төмен температурада қайнайды?',
    ],
  },
  en: {
    aim: 'To find how atmospheric pressure changes with height above sea level.',
    equipment: ['An aneroid barometer (scale in mmHg)', 'A mountain map with heights'],
    theory: [
      'Atmospheric pressure comes from the weight of the air above. The higher you go, the less air is above you, so the pressure falls.',
      'Normal pressure at sea level is $p_0 = 760$ mmHg $= 101 325$ Pa. $1$ mmHg $= 133,3$ Pa.',
      'Near the ground the pressure falls by about $1$ mmHg for every $11–12$ m of climb: $${Δp}/{Δh} ≈ {1 "mmHg"}/{12 "m"}$$ Higher up the air is thinner, so the pressure falls more and more slowly.',
    ],
    steps: [
      'Choose a place, or change the height with the slider.',
      'Read the aneroid’s pointer through the magnifier and enter the pressure in mmHg.',
      'Measure at 6 or more heights from the Caspian shore up to Khan Tengri.',
      'Look at the graph: does $p$ fall along a straight line, or more and more slowly?',
    ],
    questions: [
      'In Almaty (800 m), by about how much is the pressure lower than at sea level?',
      'Why does the pressure not fall evenly as you climb a high mountain?',
      'Why does water boil below 100 °C high in the mountains?',
    ],
  },
};

const W = 900, H = 440, BASE = 400, TOP = 50, HMAX = 7500;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тау, биіктік шкаласы және барометр-анероид', place: 'Орын', free: 'Өз биіктігім', hgt: 'Биіктік h', p: 'Қысым p', need: 'Қысымды жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. p = ${v} мм сын. бағ.`, col: { n: '№', h: 'h, м', p: 'p, мм сын. бағ.', kpa: 'p, кПа', d: '760 − p', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', unit: 'мм сын. бағ.', chart: 'Қысымның биіктікке тәуелділігі', theory: 'теория', me: 'өлшеу' },
      { scene: 'A mountain, a height scale and an aneroid barometer', place: 'Place', free: 'My own height', hgt: 'Height h', p: 'Pressure p', need: 'Enter the pressure.', ok: 'Correct!', bad: (v: string) => `Wrong. p = ${v} mmHg.`, col: { n: 'No.', h: 'h, m', p: 'p, mmHg', kpa: 'p, kPa', d: '760 − p', ch: 'Check' }, zoom: 'Magnifier', unit: 'mmHg', chart: 'Pressure against height', theory: 'theory', me: 'measured' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let h = 30, shown = mmHgAt(30);
    const placeSel = c.select<string>({
      label: S.place,
      options: [...PLACES.map((p) => ({ value: p.key, text: `${c.lang === 'kk' ? p.kk : p.en} (${p.h} ${c.t('м', 'm')})` })), { value: 'free', text: S.free }],
      value: 'oral',
      onChange: (v) => { const p = PLACES.find((q) => q.key === v); if (p) { h = p.h; hS.set(h, true); } pE.clear(); },
    });
    const hS = c.slider({ label: S.hgt, unit: c.t('м', 'm'), min: -30, max: 7000, step: 10, value: h, onInput: (v) => { h = v; pE.clear(); } });
    const pE = c.entry({ label: S.p, unit: S.unit });
    type Row = { h: number; p: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = pE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const p = mmHgAt(h), ok = Math.abs(a - p) <= 3 + kit.slack(p);
      table.add({ h, p: a, ok });
      meas.points.push([h, a]); meas.points.sort((x, y) => x[0] - y[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(p, 0)));
      c.result({ h, p: a });
    }, 'pri');
    c.panel(c.group('', placeSel.el, hS.el), c.group('', pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.h, cell: (r) => String(r.h) },
      { head: S.col.p, cell: (r) => c.n(r.p, 0) },
      { head: S.col.kpa, cell: (r) => c.n((r.p * 133.322) / 1000, 1) },
      { head: S.col.d, cell: (r) => c.n(760 - r.p, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('h, м', 'h, m'), yLabel: c.t('p, мм сын. бағ.', 'p, mmHg'), x: [0, 7000], y: [300, 800], legend: true });
    const th: [number, number][] = [];
    for (let x = 0; x <= 7000; x += 250) th.push([x, mmHgAt(x)]);
    chart.add({ name: S.theory, color: '#868e96', points: th, dash: [6, 4] });
    const meas = chart.add({ name: S.me, color: '#2f6fdf', points: [], dots: true });

    const yOf = (m: number) => BASE - ((m + 100) / (HMAX + 100)) * (BASE - TOP);
    const PEAK_X = 430, FOOT_X = 70;
    const xOf = (m: number) => FOOT_X + (Math.max(0, m) / 7010) * (PEAK_X - FOOT_X);
    const MIN = 300, MAX = 800;
    const dial = (x: number, y: number, R: number, v: number) => {
      kit.circle(ctx, x, y, R + 6, '#e9ecef', D.metalDark, 3);
      kit.circle(ctx, x, y, R, '#fff', D.line, 1);
      const a0 = Math.PI * 0.75, span = Math.PI * 1.5;
      for (let m = MIN; m <= MAX; m += 5) {
        const a = a0 + ((m - MIN) / (MAX - MIN)) * span, major = m % 50 === 0, mid = m % 10 === 0;
        const L = major ? 13 : mid ? 8 : 5;
        kit.line(ctx, x + Math.cos(a) * (R - 3), y + Math.sin(a) * (R - 3), x + Math.cos(a) * (R - 3 - L), y + Math.sin(a) * (R - 3 - L), D.ink, major ? 1.5 : 0.8);
        if (major && m % 100 === 0) kit.txt(ctx, String(m), x + Math.cos(a) * (R - 28), y + Math.sin(a) * (R - 28), { size: 11 });
      }
      kit.txt(ctx, S.unit, x, y + R * 0.42, { size: 11, color: D.mute });
      const a = a0 + ((Math.min(MAX, Math.max(MIN, v)) - MIN) / (MAX - MIN)) * span;
      kit.line(ctx, x - Math.cos(a) * 12, y - Math.sin(a) * 12, x + Math.cos(a) * (R - 6), y + Math.sin(a) * (R - 6), D.red, 2);
      kit.circle(ctx, x, y, 4, D.ink, null);
    };
    c.view3d(() => ({ h, p: shown }));
    c.loop((dt) => {
      shown += (mmHgAt(h) - shown) * Math.min(1, dt * 3);
      st.begin();
      // sea, mountain and height scale
      ctx.fillStyle = 'rgba(116,192,252,0.35)'; ctx.fillRect(0, yOf(0), 70, BASE - yOf(0) + 30);
      ctx.fillStyle = '#e9ecef'; ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1.5; ctx.beginPath();
      ctx.moveTo(FOOT_X - 10, BASE + 30); ctx.lineTo(FOOT_X, yOf(0)); ctx.lineTo(PEAK_X, yOf(7010)); ctx.lineTo(470, yOf(4200)); ctx.lineTo(500, yOf(4600)); ctx.lineTo(545, BASE + 30); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(PEAK_X, yOf(7010)); ctx.lineTo(PEAK_X - 30, yOf(5200)); ctx.lineTo(PEAK_X + 22, yOf(5600)); ctx.closePath(); ctx.fill();
      kit.box(ctx, 8, TOP - 10, 44, BASE - TOP + 40, '#fff', D.rule, 4);
      kit.scale(ctx, { x: 46, y: yOf(0), from: 0, to: 7, px: (yOf(0) - yOf(1000)), minor: 0.5, major: 1, vertical: true, side: -1, tick: 8, size: 10, fmt: (v: number) => String(v) });
      kit.txt(ctx, c.t('км', 'km'), 26, TOP - 22, { size: 11, color: D.mute });
      for (const p of PLACES) {
        const x = p.h < 0 ? 62 : xOf(p.h), y = yOf(p.h);
        kit.circle(ctx, x, y, 3, D.mute, null);
        if (p.key !== 'oral' && p.key !== 'caspian') kit.txt(ctx, c.lang === 'kk' ? p.kk : p.en, x + 6, y - 8, { size: 10, align: 'left', color: D.mute });
      }
      // the climber with the barometer
      const mx = h < 0 ? 62 : xOf(h), my = yOf(h);
      kit.line(ctx, 52, my, mx, my, D.ac, 1, [4, 3]);
      kit.circle(ctx, mx, my, 7, D.ac, '#fff', 2);
      kit.txt(ctx, `${h} ${c.t('м', 'm')}`, mx + 12, my + 12, { size: 12, align: 'left', color: D.ac, weight: 600, bg: '#fff' });
      dial(700, 170, 105, shown);
      const ang = Math.PI * 0.75 + ((Math.min(MAX, Math.max(MIN, shown)) - MIN) / (MAX - MIN)) * Math.PI * 1.5;
      const tx = 700 + Math.cos(ang) * 92, ty = 170 + Math.sin(ang) * 92;
      kit.inset(ctx, [tx - 45, ty - 26, 90, 52], [600, 300, 200, 116], () => dial(700, 170, 105, shown), S.zoom);
    });
    c.msg.say(c.t('Орынды таңдап, барометрдің көрсетуін жазыңыз.', 'Choose a place and enter what the barometer shows.'));
  },
});
