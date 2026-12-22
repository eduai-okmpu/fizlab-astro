/** 9.4B-5 How a nuclear reactor works: control rods, moderator and coolant; find the thermal power from the coolant. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { MODERATORS, T_IN, P_NOM, P_SCRAM, LIFE, kOf, stepPower, outletT, fuelT, steadyPower, thermalPower } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ядролық реактордың негізгі бөліктерінің (отын, баяулатқыш, басқарушы стерженьдер, жылу тасымалдағыш) қызметін зерттеу және реактордың жылу қуатын жылу тасымалдағыш бойынша анықтау.',
    equipment: ['Сумен салқындатылатын зерттеу реакторының моделі', 'Кірістегі және шығыстағы термометрлер', 'Су шығынын өлшегіш', 'Нейтрон ағынының логарифмдік көрсеткіші'],
    theory: [
      'Реактордың белсенді аймағында уран отыны бар жылу бөлетін элементтер (ЖБЭ) орналасады. Баяулатқыш (су, графит) жылдам нейтрондарды баяулатады: баяу нейтрондар уран-235 ядроларын жақсы бөледі.',
      'Басқарушы стерженьдер (бор, кадмий) нейтрондарды жұтады. Оларды енгізгенде $k$ азаяды, шығарғанда артады. Реактор тұрақты жұмыс істеуі үшін $k = 1$ болуы керек.',
      'Отын қызған сайын $k$ азаяды (теріс температуралық кері байланыс), сондықтан стерженьдер белгілі бір күйде тұрғанда қуат өздігінен тұрақталады. Қуат шектен асса, апаттық қорғаныс барлық стерженьдерді түсіреді.',
      'Жылу тасымалдағыш (су) бөлінген жылуды алып кетеді. Реактордың жылу қуаты: $$P = c·q·(T_ш - T_к)$$ мұндағы $c = 4200 "Дж/(кг·К)"$, $q$ — су шығыны (кг/с), $T_к$ және $T_ш$ — кірістегі және шығыстағы су температурасы.',
    ],
    steps: [
      'Баяулатқышты таңдаңыз. Стерженьдерді толық енгізілген күйден біртіндеп шығарып, нейтрон ағынының өсуін бақылаңыз.',
      'Қуат тұрақталғанша («Стационар режим» шамы жанғанша) күтіңіз.',
      'Термометрлерден $T_к$, $T_ш$ және шығын өлшегіштен $q$ мәнін оқыңыз. Қуатты $P = c·q·(T_ш - T_к)$ формуласымен МВт-пен есептеп, кестеге жазыңыз.',
      'Стерженьдердің басқа күйлері, басқа су шығыны және басқа баяулатқыш үшін қайталаңыз. Баяулатқышсыз реакторды іске қосып көріңіз.',
    ],
    questions: [
      'Баяулатқыш не үшін керек? Баяулатқышсыз реакторда не болды?',
      'Стерженьдерді шығарғанда қуат неге шексіз өспей, жаңа мәнге тұрақталады?',
      'Су шығынын арттырғанда шығыстағы температура мен қуат қалай өзгерді?',
      'Реактор $6 "МВт"$ қуатпен бір тәулік жұмыс істегенде қанша уран-235 жұмсалады? (Бір бөліну $200 "МэВ"$ береді.)',
    ],
  },
  en: {
    aim: 'To study what the main parts of a nuclear reactor do (fuel, moderator, control rods, coolant) and to find the thermal power of the reactor from its coolant.',
    equipment: ['A model of a water-cooled research reactor', 'Inlet and outlet thermometers', 'A coolant flow meter', 'A logarithmic neutron flux indicator'],
    theory: [
      'The core of a reactor holds fuel elements containing uranium. The moderator (water, graphite) slows the fast neutrons down: slow neutrons split uranium-235 nuclei much more easily.',
      'Control rods (boron, cadmium) absorb neutrons. Pushing them in lowers $k$, pulling them out raises it. For steady operation $k = 1$.',
      'As the fuel heats up, $k$ falls (negative temperature feedback), so with the rods at a fixed position the power settles by itself. If the power is too high, the emergency protection drops all the rods.',
      'The coolant (water) carries the heat away. The thermal power of the reactor is $$P = c·q·(T_out - T_in)$$ where $c = 4200 "J/(kg·K)"$, $q$ is the coolant flow (kg/s), and $T_in$ and $T_out$ are the inlet and outlet water temperatures.',
    ],
    steps: [
      'Choose the moderator. Starting with the rods fully in, pull them out step by step and watch the neutron flux grow.',
      'Wait until the power settles (the "Steady" lamp lights).',
      'Read $T_in$, $T_out$ on the thermometers and $q$ on the flow meter. Work out the power $P = c·q·(T_out - T_in)$ in MW and record it.',
      'Repeat for other rod positions, another coolant flow and another moderator. Try to start the reactor without a moderator.',
    ],
    questions: [
      'What is the moderator for? What happened in the reactor without a moderator?',
      'When you pull the rods out, why does the power not grow without limit but settle at a new value?',
      'How did the outlet temperature and the power change when you increased the coolant flow?',
      'How much uranium-235 does a $6 "MW"$ reactor use in one day? (One fission gives $200 "MeV"$.)',
    ],
  },
};

const W = 900, H = 500;
const GX = 680, GY = 70, GW = 200, GH = 170; // log power strip chart

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Зерттеу реакторы: белсенді аймақ, басқарушы стерженьдер, жылу тасымалдағыш құбырлары және өлшеуіш құралдар', mod: 'Баяулатқыш', rods: 'Стерженьдердің енгізілуі', q: 'Су шығыны q', P: 'Жылу қуаты P', need: 'P мәнін енгізіңіз.', wait: 'Қуат әлі тұрақталған жоқ. «Стационар режим» шамын күтіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. P = c·q·(Tш − Tк) ≈ ${v} МВт.`, scram: 'Апаттық қорғаныс іске қосылды: стерженьдер түсірілді!', kgs: 'кг/с', MW: 'МВт', flux: 'Нейтрон ағыны (қуат, Вт)', steady: 'Стационар режим', up: 'Қуат өсуде', down: 'Қуат кемуде', off: 'Реактор тоқтатылған', tin: 'Tк', tout: 'Tш', fuel: 'Отын', hx: 'жылу алмастырғыш', pump: 'сорап', core: 'белсенді аймақ', drive: 'стерженьдер жетегі', sec: 'уақыт, 60 с', col: { n: '№', m: 'Баяулатқыш', x: 'Стерженьдер, %', q: 'q, кг/с', ti: 'Tк, °C', to: 'Tш, °C', p: 'P (сіздің), МВт', pt: 'P, МВт', ch: 'Тексеру' }, chart: 'Тұрақталған қуаттың стерженьдер күйіне тәуелділігі' },
      { scene: 'A research reactor: the core, control rods, coolant pipes and measuring instruments', mod: 'Moderator', rods: 'Control rods inserted', q: 'Coolant flow q', P: 'Thermal power P', need: 'Enter P.', wait: 'The power has not settled yet. Wait for the "Steady" lamp.', ok: 'Correct!', bad: (v: string) => `Wrong. P = c·q·(Tout − Tin) ≈ ${v} MW.`, scram: 'Emergency protection tripped: all rods dropped!', kgs: 'kg/s', MW: 'MW', flux: 'Neutron flux (power, W)', steady: 'Steady', up: 'Power rising', down: 'Power falling', off: 'Reactor shut down', tin: 'Tin', tout: 'Tout', fuel: 'Fuel', hx: 'heat exchanger', pump: 'pump', core: 'core', drive: 'rod drives', sec: 'time, 60 s', col: { n: 'No.', m: 'Moderator', x: 'Rods, %', q: 'q, kg/s', ti: 'Tin, °C', to: 'Tout, °C', p: 'P (yours), MW', pt: 'P, MW', ch: 'Check' }, chart: 'Steady power against rod position' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, x = 1, q = 150, P = 50, k = 0.9, scram = false, hist: number[] = [], acc = 0;
    const neu = Array.from({ length: 40 }, (_, i) => ({ x: 180 + ((i * 37) % 180), y: 205 + ((i * 53) % 185), a: i * 2.1 }));
    const k0 = () => MODERATORS[mi].k0;
    const mSel = c.select<string>({ label: S.mod, options: MODERATORS.map((m, i) => ({ value: String(i), text: m[L] })), value: '0', onChange: (v) => { mi = Number(v); pE.clear(); } });
    const rS = c.slider({ label: S.rods, unit: '%', min: 0, max: 100, step: 1, value: 100, digits: 0, onInput: (v) => { x = v / 100; if (v < 100) scram = false; pE.clear(); } });
    const qS = c.slider({ label: S.q, unit: S.kgs, min: 50, max: 300, step: 10, value: q, digits: 0, onInput: (v) => { q = v; pE.clear(); } });
    const pE = c.entry({ label: S.P, unit: S.MW });
    const isSteady = () => Math.abs(k - 1) / LIFE < 0.004 && P > 1e5;
    const tOut = () => Math.round(outletT(P, q) * 10) / 10;
    type Row = { m: number; x: number; q: number; to: number; p: number; pt: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = pE.read();
      if (v === null) { c.msg.say(S.need); return; }
      if (!isSteady()) { c.msg.say(S.wait); return; }
      const to = tOut(), pt = thermalPower(q, T_IN, to) / 1e6, ok = Math.abs(v - pt) <= 0.03 * pt + 0.02 + kit.slack(pt);
      table.add({ m: mi, x, q, to, p: v, pt, ok });
      dots.points.push([x * 100, v]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(pt, 2)));
      c.result({ moderator: MODERATORS[mi].id, rods_pct: x * 100, flow_kg_s: q, T_out: to, P_MW: v });
    }, 'pri');
    c.panel(c.group('', mSel.el, rS.el, qS.el), c.group('', pE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MODERATORS[r.m][L] },
      { head: S.col.x, cell: (r) => c.n(r.x * 100, 0) },
      { head: S.col.q, cell: (r) => c.n(r.q, 0) },
      { head: S.col.ti, cell: () => c.n(T_IN, 1) },
      { head: S.col.to, cell: (r) => c.n(r.to, 1) },
      { head: S.col.p, cell: (r) => c.n(r.p, 2) },
      { head: S.col.pt, cell: (r) => c.n(r.pt, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('стерженьдер, %', 'rods in, %'), yLabel: c.t('P, МВт', 'P, MW'), x: [0, 60], y: [0, 14], legend: true });
    const dots = chart.add({ name: c.t('өлшеу', 'measured'), color: '#d64535', points: [], dots: true });
    chart.add({ name: c.t('су, q = 150 кг/с', 'water, q = 150 kg/s'), color: '#9aa1ad', points: Array.from({ length: 31 }, (_, i) => [i * 2, Math.min(14, steadyPower(1.05, i / 50, 150) / 1e6)] as [number, number]), dash: [6, 4] });

    const digital = (cx: number, cy: number, label: string, val: string, w = 104) => {
      kit.box(ctx, cx - w / 2, cy - 15, w, 30, '#1f2a1f', D.line, 4);
      kit.txt(ctx, val, cx + w / 2 - 8, cy, { size: 15, weight: 700, color: '#8ef58e', align: 'right' });
      kit.txt(ctx, label, cx - w / 2 + 6, cy, { size: 11, color: '#cfe8cf', align: 'left' });
    };
    const pipe = (pts: [number, number][], col: string, T: number, dir: number) => {
      ctx.lineCap = 'round';
      for (let i = 1; i < pts.length; i++) kit.line(ctx, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], D.metalDark, 18);
      for (let i = 1; i < pts.length; i++) kit.line(ctx, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], col, 12);
      ctx.lineDashOffset = -dir * T * q * 0.3;
      for (let i = 1; i < pts.length; i++) kit.line(ctx, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], 'rgba(255,255,255,0.7)', 2, [8, 12]);
      ctx.lineDashOffset = 0; ctx.lineCap = 'butt';
    };

    c.view3d(() => ({ mod: MODERATORS[mi], x, q, P, k, scram, tOut: tOut(), steady: isSteady() }));
    c.loop((dt, T) => {
      // kinetics in small sub-steps
      const n = Math.ceil(dt / 0.01);
      for (let i = 0; i < n; i++) { k = kOf(k0(), x, P, q); P = Math.min(2 * P_SCRAM, stepPower(P, k, dt / n)); }
      if (P > P_SCRAM && !scram) { scram = true; x = 1; rS.set(100, true); c.msg.say(S.scram); }
      acc += dt; if (acc >= 0.25) { acc = 0; hist.push(Math.log10(Math.max(P, 1))); if (hist.length > 240) hist.shift(); }
      st.begin();
      // heat exchanger and pipes
      kit.box(ctx, 560, 110, 80, 330, '#eef1f5', D.line, 8);
      for (let i = 0; i < 9; i++) kit.line(ctx, 572, 140 + i * 32, 628, 156 + i * 32, '#c87533', 2);
      kit.txt(ctx, S.hx, 600, 100, { size: 11, color: D.mute });
      const to = outletT(P, q), hot = Math.min(1, (to - T_IN) / 30);
      pipe([[390, 130], [560, 130]], `rgb(${200 + hot * 40},${150 - hot * 90},${140 - hot * 100})`, T, 1);
      pipe([[560, 415], [390, 415]], '#7fb3e6', T, 1);
      kit.circle(ctx, 480, 415, 20, '#d9dbe1', D.line, 2); kit.arrow(ctx, 492, 415, 468, 415, D.ink, 2, 7);
      kit.txt(ctx, S.pump, 480, 385, { size: 11, color: D.mute });
      // vessel
      kit.box(ctx, 150, 90, 240, 350, '#f4f6f9', D.line, 22);
      const mod = MODERATORS[mi].id;
      kit.box(ctx, 168, 190, 204, 215, mod === 'water' ? 'rgba(126,186,236,0.55)' : mod === 'graphite' ? '#5b5f66' : '#f9fafb', null, 4);
      if (mod === 'graphite') for (let gx = 168; gx < 372; gx += 34) for (let gy = 190; gy < 405; gy += 36) ctx.strokeRect(gx, gy, 34, 36);
      kit.txt(ctx, S.core, 270, 178, { size: 11, color: D.mute });
      // neutrons
      const many = Math.max(0, Math.min(40, Math.round((Math.log10(Math.max(P, 1)) - 1) * 6)));
      const fast = mod === 'none';
      for (let i = 0; i < many; i++) {
        const p = neu[i];
        p.a += (fast ? 0 : (Math.sin(T * 7 + i) * 6)) * dt;
        const v = fast ? 240 : 60;
        p.x += Math.cos(p.a) * v * dt; p.y += Math.sin(p.a) * v * dt;
        if (p.x < 172 || p.x > 368) { p.x = Math.max(172, Math.min(368, p.x)); p.a = Math.PI - p.a; }
        if (p.y < 194 || p.y > 401) { p.y = Math.max(194, Math.min(401, p.y)); p.a = -p.a; }
        kit.circle(ctx, p.x, p.y, 2.5, '#1d2bd8', null);
      }
      // fuel elements and control rods
      const glow = Math.min(1, P / P_NOM);
      for (let i = 0; i < 5; i++) kit.box(ctx, 184 + i * 40, 200, 12, 195, `rgb(${200 + glow * 55},${140 - glow * 40},${60 - glow * 30})`, D.woodDark, 3);
      kit.txt(ctx, S.fuel, 190, 418, { size: 11, color: D.mute, align: 'left' });
      const bot = 195 + x * 200;
      kit.box(ctx, 176, 42, 188, 22, '#d9dbe1', D.line, 4);
      kit.txt(ctx, S.drive, 270, 30, { size: 11, color: D.mute });
      for (let i = 0; i < 4; i++) { const rx = 204 + i * 40, top = Math.max(64, bot - 205); kit.box(ctx, rx - 4, top, 8, bot - top, '#2b2e35', null, 2); }
      kit.txt(ctx, `${c.n(x * 100, 0)} %`, 384 - 6, Math.min(bot, 395), { size: 12, weight: 600, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      // legend
      const lg: [string, (y: number) => void][] = [
        [S.fuel, (y) => kit.box(ctx, 22, y - 9, 8, 18, 'rgb(230,130,50)', D.woodDark, 2)],
        [c.t('стержень', 'control rod'), (y) => kit.box(ctx, 22, y - 9, 8, 18, '#2b2e35', null, 2)],
        [c.t('нейтрон', 'neutron'), (y) => kit.circle(ctx, 26, y, 3, '#1d2bd8', null)],
        [MODERATORS[mi][L], (y) => kit.box(ctx, 18, y - 8, 16, 16, mod === 'water' ? 'rgba(126,186,236,0.55)' : mod === 'graphite' ? '#5b5f66' : '#f9fafb', D.line, 2)],
      ];
      lg.forEach(([t, f], i) => { const y = 214 + i * 30; f(y); kit.txtWrap(ctx, t, 42, y, 100, { size: 11, align: 'left', color: D.mute }); });
      // instruments
      digital(475, 95, S.tout, `${c.n(tOut(), 1)} °C`, 120);
      digital(420, 462, S.tin, `${c.n(T_IN, 1)} °C`, 110);
      digital(540, 462, 'q', `${c.n(q, 0)} ${S.kgs}`, 110);
      // log power strip chart
      const { X, Y } = F.plotFrame(ctx, { x: GX, y: GY, w: GW, h: GH, x0: 0, x1: 60, y0: 0, y1: 8, xStep: 60, yStep: 2, xLabel: S.sec, yLabel: S.flux, fmtX: () => '', fmtY: (v) => (v === 0 ? '1' : `10${'⁰¹²³⁴⁵⁶⁷⁸'[v]}`) });
      ctx.strokeStyle = D.red; ctx.lineWidth = 2; ctx.beginPath();
      hist.forEach((v, i) => { const xx = X(60 - (hist.length - 1 - i) * 0.25), yy = Y(Math.min(8, v)); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); });
      ctx.stroke();
      digital(GX + 100, 290, 'k', c.n(k, 4), 200);
      digital(GX + 100, 332, `${S.fuel}`, `${c.n(fuelT(P, q), 0)} °C`, 200);
      const rate = (k - 1) / LIFE;
      const [lamp, word] = scram ? [D.red, S.scram.split(':')[0]] : isSteady() ? [D.green, S.steady] : P < 1e4 && rate <= 0 ? ['#8a909b', S.off] : rate > 0 ? [D.orange, S.up] : ['#5c95c8', S.down];
      kit.circle(ctx, GX + 10, 380, 9, lamp, D.line, 1.5);
      kit.txtWrap(ctx, word, GX + 26, 380, 175, { size: 13, weight: 600, align: 'left' });
    });
    c.msg.say(c.t('Стерженьдерді біртіндеп шығарып, реакторды іске қосыңыз.', 'Pull the rods out step by step to start the reactor.'));
  },
});
