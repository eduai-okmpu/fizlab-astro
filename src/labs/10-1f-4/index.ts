/** 10.1F-4 A model wing in a wind tunnel: measure its lift for different air speeds and angles of attack. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as G from '../_lib/H-gas';
import * as Q from '../_lib/QA-H';
import { zoom } from '../_lib/QA-A';
import { WING, RHO_AIR, STALL, liftCoeff, lift, coeffFrom, pressureDiff, dynamicPressure } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Ұшақ қанаты моделінің көтеру күшін өлшеу және оның ауа ағынының жылдамдығы мен шабуыл бұрышына тәуелділігін зерттеу.',
    equipment: ['Аэродинамикалық құбыр (желдеткіш)', 'Қанат моделі ($S = 0,05$ м²)', 'Көтеру күшін өлшейтін динамометр', 'Анемометр (ауа жылдамдығын өлшегіш)'],
    theory: [
      'Қанаттың үстіңгі беті дөңес, сондықтан оның үстінен ауа жылдамырақ ағады. Бернулли заңы бойынша онда қысым төмен, ал қанаттың астында жоғары болады. Қысымдар айырмасы көтеру күшін тудырады: $F = Δp S$.',
      'Көтеру күші ауа тығыздығына, ағын жылдамдығының квадратына және қанат ауданына пропорционал: $$F = C_y {ρ v^2 S}/2$$ мұндағы $C_y$ — көтеру коэффициенті, ол шабуыл бұрышына $α$ тәуелді.',
      'Шабуыл бұрышы артқанда $C_y$ артады. Бірақ белгілі бір бұрыштан кейін ($≈ 14°$) ағын қанат бетінен ажырап, көтеру күші кенет азаяды (қанаттың «тұрып қалуы»).',
    ],
    steps: [
      'Ауа ағынының жылдамдығын $v$ және шабуыл бұрышын $α$ орнатыңыз.',
      'Динамометрдің көрсетуін — көтеру күшін $F$ оқып, жазыңыз.',
      'Кестеде көтеру коэффициенті $C_y = {2F}/{ρ v^2 S}$ есептеледі.',
      'Алдымен бұрышты тұрақты ұстап, жылдамдықты өзгертіңіз; сосын жылдамдықты тұрақты ұстап, бұрышты өзгертіңіз. $C_y(α)$ графигін талдаңыз.',
    ],
    questions: [
      'Жылдамдықты $2$ есе арттырғанда көтеру күші қалай өзгерді?',
      'Көтеру коэффициенті жылдамдыққа тәуелді ме? Ал шабуыл бұрышына ше?',
      'Неге шабуыл бұрышы тым үлкен болғанда көтеру күші азаяды?',
      'Ұшақ неге ұшу алдында жерде ұзақ жүгіріп, жылдамдық алады?',
    ],
  },
  en: {
    aim: 'To measure the lift on a model aircraft wing and to find how it depends on the air speed and the angle of attack.',
    equipment: ['A wind tunnel (fan)', 'A model wing ($S = 0.05$ m²)', 'A spring balance that measures lift', 'An anemometer (air speed meter)'],
    theory: [
      'The top of a wing is curved, so the air flows faster over it. By Bernoulli’s law the pressure above the wing is lower than below it. The pressure difference gives the lift: $F = Δp S$.',
      'Lift is proportional to the air density, the square of the air speed and the wing area: $$F = C_L {ρ v^2 S}/2$$ where $C_L$ is the lift coefficient, which depends on the angle of attack $α$.',
      'As the angle of attack grows, $C_L$ grows. But beyond a certain angle ($≈ 14°$) the air breaks away from the top of the wing and the lift falls suddenly (the wing stalls).',
    ],
    steps: [
      'Set the air speed $v$ and the angle of attack $α$.',
      'Read the lift $F$ on the balance and enter it.',
      'The table works out the lift coefficient $C_L = {2F}/{ρ v^2 S}$.',
      'First keep the angle and change the speed; then keep the speed and change the angle. Study the $C_L(α)$ graph.',
    ],
    questions: [
      'How did the lift change when the speed was doubled?',
      'Does the lift coefficient depend on the speed? And on the angle of attack?',
      'Why does the lift fall when the angle of attack is too large?',
      'Why does a plane need a long run along the ground before take-off?',
    ],
  },
};

const W = 900, H = 440, TX0 = 30, TX1 = 620, TY0 = 40, TY1 = 300, WX = 330, WY = 170, CH = 200, GX = 760, GY = 190, GR = 90;

/** Upper and lower surfaces of a cambered wing section (NACA 2412 shape), chord 1, nose at 0. */
function foil(n = 40): [number, number][] {
  const up: [number, number][] = [], lo: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = (1 - Math.cos((Math.PI * i) / n)) / 2;
    const yt = 0.6 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1015 * t ** 4);
    const yc = t < 0.4 ? (0.02 / 0.16) * (0.8 * t - t * t) : (0.02 / 0.36) * (0.2 + 0.8 * t - t * t);
    up.push([t, yc + yt]); lo.push([t, yc - yt]);
  }
  return [...up, ...lo.reverse()];
}
const FOIL = foil();

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Аэродинамикалық құбырдағы қанат моделі, ағын сызықтары және көтеру күшін өлшейтін динамометр', v: 'Ауа жылдамдығы v', a: 'Шабуыл бұрышы α', F: 'Көтеру күші F', need: 'Динамометр көрсетуін жазыңыз.', ok: 'Дұрыс оқылды!', bad: (v: string) => `Қате. F = ${v} Н.`, fan: 'желдеткіш', low: 'қысым төмен', high: 'қысым жоғары', stall: 'ағын ажырады!', gauge: 'Көтеру күші', zoom: 'Ұлғайтқыш', col: { n: '№', v: 'v, м/с', a: 'α, °', F: 'F, Н', C: 'Cy', dp: 'Δp, Па', ch: 'Тексеру' }, chart: 'Көтеру коэффициентінің шабуыл бұрышына тәуелділігі', Cy: 'Cy' },
      { scene: 'A model wing in a wind tunnel, streamlines and a balance that measures lift', v: 'Air speed v', a: 'Angle of attack α', F: 'Lift F', need: 'Enter the balance reading.', ok: 'Read correctly!', bad: (v: string) => `Wrong. F = ${v} N.`, fan: 'fan', low: 'low pressure', high: 'high pressure', stall: 'flow breaks away!', gauge: 'Lift', zoom: 'Magnifier', col: { n: 'No.', v: 'v, m/s', a: 'α, °', F: 'F, N', C: 'CL', dp: 'Δp, Pa', ch: 'Check' }, chart: 'Lift coefficient against angle of attack', Cy: 'CL' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let v = 15, alpha = 6, shown = 0, phase = 0;
    const F = () => lift(v, alpha);
    const vS = c.slider({ label: S.v, unit: c.t('м/с', 'm/s'), min: 5, max: 30, step: 1, value: v, onInput: (q) => { v = q; fE.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: -2, max: 20, step: 1, value: alpha, onInput: (q) => { alpha = q; fE.clear(); } });
    const fE = c.entry({ label: S.F, unit: c.t('Н', 'N') });
    type Row = { v: number; a: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - F()) <= 0.5 + 1e-9 + kit.slack(F());
      table.add({ v, a: alpha, F: a, ok });
      pts.points.push([alpha, coeffFrom(a, v)]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(F(), 1)));
      c.result({ v, alpha, F: a });
    }, 'pri');
    c.panel(c.group('', vS.el, aS.el), c.group('', fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.v, cell: (r) => c.n(r.v, 0) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.F, cell: (r) => c.n(r.F, 1) },
      { head: S.col.C, cell: (r) => c.n(coeffFrom(r.F, r.v), 2) },
      { head: S.col.dp, cell: (r) => c.n(pressureDiff(r.F), 0) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'α, °', yLabel: S.Cy, x: [-2, 20], y: [0, 2] });
    const pts = chart.add({ name: '', color: D.red, points: [], dots: true });

    const lines = [-105, -80, -58, -38, -20, 20, 38, 58, 80, 105];
    const path = (y0: number, x: number) => {
      const CL = liftCoeff(alpha), f = Math.exp(-(((x - WX) / 95) ** 2)), fade = Math.exp(-Math.abs(y0) / 110);
      let y = WY + y0 + (y0 < 0 ? -(12 + 10 * CL) : 6 + 4 * alpha / 10) * f * fade;
      if (x > WX) y += (x - WX) * 0.12 * CL * fade * (1 - f);
      return y;
    };
    const parts = lines.flatMap((y0) => Array.from({ length: 7 }, (_, i) => ({ y0, x: TX0 + 40 + (i * (TX1 - TX0 - 40)) / 7 })));
    c.view3d(() => ({ v, alpha, F: F() }));
    c.loop((dt, T) => {
      shown += (F() - shown) * Math.min(1, dt * 3);
      phase += dt;
      const CL = liftCoeff(alpha), stalled = alpha > STALL;
      for (const p of parts) {
        const f = Math.exp(-(((p.x - WX) / 95) ** 2));
        p.x += 8 * v * dt * (p.y0 < 0 ? 1 + 0.5 * CL * f : 1 - 0.25 * CL * f);
        if (p.x > TX1 - 4) p.x -= TX1 - TX0 - 44;
      }
      st.begin();
      kit.box(ctx, TX0 - 6, TY0 - 8, TX1 - TX0 + 12, TY1 - TY0 + 16, '#f7f9fc', D.line, 6);
      // pressure tint above and below the wing
      const k = Math.min(0.35, 0.002 * CL * dynamicPressure(v) / 10);
      const g1 = ctx.createRadialGradient(WX, WY - 30, 10, WX, WY - 30, 140); g1.addColorStop(0, `rgba(47,111,223,${k})`); g1.addColorStop(1, 'rgba(47,111,223,0)');
      ctx.fillStyle = g1; ctx.fillRect(TX0, TY0, TX1 - TX0, WY - TY0);
      const g2 = ctx.createRadialGradient(WX, WY + 30, 10, WX, WY + 30, 140); g2.addColorStop(0, `rgba(214,69,53,${k * 0.7})`); g2.addColorStop(1, 'rgba(214,69,53,0)');
      ctx.fillStyle = g2; ctx.fillRect(TX0, WY, TX1 - TX0, TY1 - WY);
      for (const y0 of lines) {
        ctx.strokeStyle = 'rgba(98,101,111,0.35)'; ctx.lineWidth = 1; ctx.beginPath();
        for (let x = TX0 + 40; x <= TX1; x += 6) { const y = path(y0, x); x === TX0 + 40 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
        ctx.stroke();
      }
      for (const p of parts) {
        let y = path(p.y0, p.x);
        if (stalled && p.y0 < 0 && p.y0 > -60 && p.x > WX) y += 10 * Math.sin(p.x / 9 + T * 7) * Math.min(1, (p.x - WX) / 60);
        kit.circle(ctx, p.x, kit.clamp(y, TY0 + 2, TY1 - 2), 2.4, D.ac, null);
      }
      // fan
      kit.box(ctx, TX0 + 2, WY - 70, 26, 140, '#e3e5ea', D.line, 4);
      for (let i = 0; i < 3; i++) { const a = phase * v * 0.8 + (i * 2 * Math.PI) / 3; ctx.fillStyle = D.metalDark; ctx.beginPath(); ctx.ellipse(TX0 + 15, WY + 45 * Math.sin(a), 6, 22 * Math.abs(Math.cos(a)) + 2, 0, 0, Math.PI * 2); ctx.fill(); }
      kit.txt(ctx, S.fan, TX0 + 15, TY1 + 22, { size: 11, color: D.mute });
      // strut, wing and balance
      kit.line(ctx, WX, WY + 8, WX, TY1 + 40, D.metalDark, 4);
      ctx.save(); ctx.translate(WX, WY); ctx.rotate((-alpha * Math.PI) / 180); ctx.translate(-CH * 0.3, 0);
      ctx.fillStyle = '#c9ced6'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.6; ctx.beginPath();
      FOIL.forEach(([x, y], i) => (i ? ctx.lineTo(x * CH, -y * CH) : ctx.moveTo(x * CH, -y * CH))); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      kit.circle(ctx, WX, WY, 4, D.metalDark, null);
      kit.box(ctx, WX - 60, TY1 + 40, 120, 34, '#e9ebf0', D.line, 6);
      kit.txt(ctx, c.t('аэродинамикалық таразы', 'wind-tunnel balance'), WX, TY1 + 88, { size: 11, color: D.mute });
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(WX + 60, TY1 + 57); ctx.lineTo(640, TY1 + 57); ctx.lineTo(640, GY); ctx.lineTo(GX - GR - 7, GY); ctx.stroke();
      if (k > 0.02) { kit.txt(ctx, S.low, WX + 120, WY - 80, { size: 11, color: '#2f6fdf' }); kit.txt(ctx, S.high, WX + 120, WY + 80, { size: 11, color: D.red }); }
      // the lift acts on the wing, straight up (across the oncoming air)
      const fl = Math.min(110, shown * 2.4);
      if (fl > 8) { kit.arrow(ctx, WX + 10, WY - 6, WX + 10, WY - 6 - fl, D.green, 3.2, 11); kit.txt(ctx, 'F', WX + 22, WY - 6 - fl / 2, { size: 14, weight: 700, color: D.green, align: 'left', bg: 'rgba(247,249,252,0.85)' }); }
      if (stalled) kit.txt(ctx, S.stall, WX + 170, TY0 + 14, { size: 12, weight: 600, color: D.orange, bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, `α = ${c.n(alpha, 0)}°`, WX - 40, TY1 - 14, { size: 13, weight: 600 });
      E.lcd(ctx, 500, TY1 + 105, 160, `v = ${c.n(v, 0)} ${c.t('м/с', 'm/s')}`, { label: c.t('Анемометр', 'Anemometer') });
      G.gauge(ctx, GX, GY, GR, shown, { max: 50, minor: 1, major: 10, unit: c.t('Н', 'N'), lang: c.lang, title: S.gauge });
      zoom(ctx, Q.gaugeSpotWide(GX, GY, GR, shown, 0, 50), [660, 330, 200, 100], () => G.gauge(ctx, GX, GY, GR, shown, { max: 50, minor: 1, major: 10, unit: '', lang: c.lang }), S.zoom);
      kit.txt(ctx, `S = ${c.n(WING, 2)} ${c.t('м²', 'm²')},  ρ = ${c.n(RHO_AIR, 1)} ${c.t('кг/м³', 'kg/m³')}`, TX0, TY1 + 110, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Жылдамдық пен шабуыл бұрышын орнатып, көтеру күшін оқыңыз.', 'Set the speed and the angle of attack, then read the lift.'));
  },
});
