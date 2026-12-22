/** 10.2D-1 Air humidity with a condensation hygrometer: cool the polished cup to the dew point, use the vapour-pressure table. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { satPressure, humidity, dewPoint, tableValue, vapourDensity, TABLE_T } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Конденсациялық гигрометрдің көмегімен шық нүктесін анықтап, ауаның салыстырмалы ылғалдылығын есептеу.',
    equipment: ['Конденсациялық гигрометр (жылтыр бетті металл ыдыс, эфир, резеңке алмұрт)', 'Екі термометр ($0…40$ °C)', 'Қаныққан су буы қысымының кестесі'],
    theory: [
      'Ауаны суытқанда ондағы су буы қанығады да, шық түседі. Бу қаныққан температура шық нүктесі $t_ш$ деп аталады. Шық нүктесінде ауадағы будың қысымы $p$ осы температурадағы қаныққан бу қысымына тең: $p = p_0(t_ш)$.',
      'Сондықтан салыстырмалы ылғалдылық: $$φ = {p_0(t_ш)}/{p_0(t)} · 100%$$ мұндағы $t$ — ауа температурасы. Екі қысымды да кестеден алады.',
      'Гигрометр ыдысындағы эфир арқылы ауа үрлегенде эфир тез буланып, ыдысты суытады. Ыдыстың жылтыр бетінде алғашқы шық тамшылары пайда болған сәттегі температура — шық нүктесі.',
    ],
    steps: [
      'Өлшеу орнын таңдаңыз. Бөлмедегі ауа температурасын $t$ оқыңыз.',
      '«Эфир арқылы үрлеу» батырмасын басып, ыдысты баяу суытыңыз. Жылтыр бет бұлдырай бастағанда бірден «Тоқтату» басыңыз.',
      'Гигрометр термометрінің көрсетуін $t_ш$ оқыңыз. Кестеден $p_0(t)$ мен $p_0(t_ш)$ мәндерін тауып, $φ$ есептеңіз.',
      'Үш мәнді енгізіп, кестеге жазыңыз. Басқа орындарда өлшеуді қайталаңыз.',
    ],
    questions: [
      'Неге шық түскен сәтте ауадағы бу қаныққан болады?',
      'Шық нүктесі ауа температурасына тең болса, салыстырмалы ылғалдылық қандай?',
      'Ыдысты тым тез суытсаңыз, өлшеу нәтижесі қалай өзгереді? Неге?',
      'Неге күзгі ашық түндерде шөпке шық түседі?',
    ],
  },
  en: {
    aim: 'To find the dew point with a condensation hygrometer and to work out the relative humidity of the air.',
    equipment: ['A condensation hygrometer (a metal cup with a polished face, ether, a rubber bulb)', 'Two thermometers ($0…40$ °C)', 'A table of saturated water vapour pressure'],
    theory: [
      'When air is cooled, the water vapour in it becomes saturated and dew forms. The temperature at which this happens is the dew point $t_d$. At the dew point the vapour pressure in the air $p$ equals the saturated vapour pressure at that temperature: $p = p_0(t_d)$.',
      'So the relative humidity is $$φ = {p_0(t_d)}/{p_0(t)} · 100%$$ where $t$ is the air temperature. Both pressures are taken from the table.',
      'Blowing air through the ether in the hygrometer makes the ether evaporate fast and cool the cup. The temperature at which the first droplets of dew appear on the polished face is the dew point.',
    ],
    steps: [
      'Choose a place. Read the air temperature $t$.',
      'Press "Blow through the ether" and cool the cup slowly. As soon as the polished face starts to mist over, press "Stop".',
      'Read the hygrometer thermometer $t_d$. Find $p_0(t)$ and $p_0(t_d)$ in the table and work out $φ$.',
      'Type in the three values and record them. Repeat in the other places.',
    ],
    questions: [
      'Why is the vapour in the air saturated at the moment dew appears?',
      'If the dew point equals the air temperature, what is the relative humidity?',
      'How does the result change if the cup is cooled too fast? Why?',
      'Why does dew form on grass on clear autumn nights?',
    ],
  },
};

const W = 900, H = 480, TH = { min: 0, max: 40, minor: 1, major: 5 }, CX = 170;
const PLACES = [
  { kk: 'Сынып бөлмесі', en: 'Classroom', t: [20, 23], phi: [40, 55] },
  { kk: 'Душтан кейінгі ванна бөлмесі', en: 'Bathroom after a shower', t: [23, 26], phi: [78, 90] },
  { kk: 'Қыста жылытылған бөлме', en: 'Heated room in winter', t: [22, 25], phi: [30, 36] },
  { kk: 'Жылыжай', en: 'Greenhouse', t: [25, 28], phi: [65, 75] },
];
const TBX = 560, TBY = 52, RH = 22;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Конденсациялық гигрометр, бөлме термометрі және қаныққан бу қысымының кестесі', place: 'Өлшеу орны', blow: 'Эфир арқылы үрлеу', stop: 'Тоқтату', fresh: 'Жаңа өлшеу', et: 'Ауа температурасы t', ed: 'Шық нүктесі tш', ep: 'Ылғалдылық φ', need: 'Үш мәнді де енгізіңіз.', dewNo: 'Алдымен ыдысты шық түскенше суытыңыз.', ok: (p: string) => `Дұрыс! Шын ылғалдылық φ = ${p} %.`, bad: (t: string, d: string) => `Тексеріңіз: t = ${t} °C, tш = ${d} °C, φ кесте бойынша есептеңіз.`, air: 'ауа', hyg: 'гигрометр', zoom: 'Ұлғайтқыш', title: 'Қаныққан бу қысымы', col: { n: '№', p: 'Орын', t: 't, °C', d: 'tш, °C', pd: 'p₀(tш), кПа', pt: 'p₀(t), кПа', f: 'φ, %', ft: 'φ шын, %', ch: 'Тексеру' }, kPa: 'кПа' },
      { scene: 'A condensation hygrometer, a room thermometer and a table of saturated vapour pressure', place: 'Place', blow: 'Blow through the ether', stop: 'Stop', fresh: 'New reading', et: 'Air temperature t', ed: 'Dew point td', ep: 'Humidity φ', need: 'Type in all three values.', dewNo: 'First cool the cup until dew appears.', ok: (p: string) => `Correct! The true humidity is φ = ${p} %.`, bad: (t: string, d: string) => `Check: t = ${t} °C, td = ${d} °C; work out φ from the table.`, air: 'air', hyg: 'hygrometer', zoom: 'Magnifier', title: 'Saturated vapour pressure', col: { n: 'No.', p: 'Place', t: 't, °C', d: 'td, °C', pd: 'p₀(td), kPa', pt: 'p₀(t), kPa', f: 'φ, %', ft: 'φ true, %', ch: 'Check' }, kPa: 'kPa' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, t = 22, phi = 50, td = 11, Tc = 22, blowing = false, seen = false, hover = -1;
    const fresh = () => {
      const p = PLACES[pi];
      t = kit.rand(p.t[0], p.t[1], 1); phi = kit.rand(p.phi[0], p.phi[1], 1); td = dewPoint(t, phi);
      Tc = t; blowing = false; seen = false; blowB.textContent = S.blow; eT.clear(); eD.clear(); eP.clear();
      c.msg.say(c.t('Ауа температурасын оқып, ыдысты баяу суытыңыз.', 'Read the air temperature and cool the cup slowly.'));
    };
    const pS = c.select<string>({ label: S.place, options: PLACES.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (v) => { pi = Number(v); fresh(); } });
    const blowB = c.button(S.blow, () => { blowing = !blowing; blowB.textContent = blowing ? S.stop : S.blow; });
    const newB = c.button(S.fresh, () => fresh(), 'ghost');
    const eT = c.entry({ label: S.et, unit: '°C' }), eD = c.entry({ label: S.ed, unit: '°C' }), eP = c.entry({ label: S.ep, unit: '%' });
    type Row = { p: number; t: number; d: number; f: number; truth: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!seen) { c.msg.say(S.dewNo); return; }
      const a = eT.read(), d = eD.read(), f = eP.read();
      if (a === null || d === null || f === null) { c.msg.say(S.need); return; }
      const fromTable = (tableValue(Math.round(d)) / tableValue(Math.round(a))) * 100;
      const ok = A.readOk(a, t, TH.minor) && A.readOk(d, Tc, TH.minor) && Math.abs(f - fromTable) <= 2.5 + kit.slack(fromTable);
      table.add({ p: pi, t: a, d, f, truth: phi, ok });
      c.msg.say(ok ? S.ok(c.n(phi, 0)) : S.bad(c.n(t, 0), c.n(Tc, 0)));
      c.result({ t_C: a, td_C: d, phi_pct: f, phi_true: phi, rho_gm3: vapourDensity(satPressure(td), t) });
    }, 'pri');
    c.panel(c.group('', pS.el, c.acts(blowB, newB)), c.group('', eT.el, eD.el, eP.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLACES[r.p][c.lang] },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.d, cell: (r) => c.n(r.d, 0) },
      { head: S.col.pd, cell: (r) => c.n(tableValue(Math.round(r.d)), 2) },
      { head: S.col.pt, cell: (r) => c.n(tableValue(Math.round(r.t)), 2) },
      { head: S.col.f, cell: (r) => c.n(r.f, 0) },
      { head: S.col.ft, cell: (r) => c.n(r.truth, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    st.canvas.addEventListener('pointermove', (e) => {
      const [x, y] = st.point(e), blk = x < TBX + 140 ? 0 : 1, row = Math.floor((y - TBY - RH) / RH);
      hover = x >= TBX && x < TBX + 300 && row >= 0 && row < 16 ? blk * 16 + row : -1;
    });
    st.canvas.addEventListener('pointerleave', () => { hover = -1; });

    c.view3d(() => ({ t, phi, td, Tc, blowing, pi }));
    c.loop((dt, T) => {
      Tc += blowing ? -0.35 * dt : (t - Tc) * Math.min(1, dt * 0.08);
      Tc = Math.max(TH.min + 0.5, Tc);
      const fog = kit.clamp((td - Tc) / 1.2, 0, 1);
      if (fog > 0.15 && !seen) seen = true;
      st.begin();
      // stand, cup with polished face, thermometer, rubber bulb
      kit.box(ctx, 60, 440, 220, 12, D.table, D.line, 2);
      kit.box(ctx, 250, 120, 8, 320, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, CX - 8, 250, 96, 8, '#c3c7cf', D.metalDark, 2);
      const thC = { x: CX + 24, top: 40, bottom: 262, t: Tc, ...TH };
      A.thermometer(ctx, thC);
      kit.box(ctx, CX - 50, 270, 100, 120, '#cfd4dc', D.metalDark, 4);
      const g = ctx.createLinearGradient(CX - 40, 0, CX + 40, 0);
      g.addColorStop(0, '#eef2f7'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, '#dfe5ee');
      ctx.fillStyle = g; ctx.fillRect(CX - 38, 296, 76, 76);
      if (fog > 0) {
        ctx.fillStyle = `rgba(160,170,185,${0.75 * fog})`; ctx.fillRect(CX - 38, 296, 76, 76);
        ctx.fillStyle = `rgba(255,255,255,${0.8 * fog})`;
        for (let i = 0; i < 40; i++) { const x = CX - 36 + ((i * 37) % 72), y = 298 + ((i * 53) % 72); ctx.beginPath(); ctx.arc(x, y, 1.2 + (i % 3) * 0.6, 0, Math.PI * 2); ctx.fill(); }
      }
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 3; ctx.strokeRect(CX - 40, 294, 80, 80);
      kit.txt(ctx, S.hyg, CX, 404, { size: 12, color: D.mute });
      // tube and rubber bulb
      ctx.strokeStyle = '#555'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(CX - 30, 270); ctx.bezierCurveTo(CX - 60, 230, 60, 260, 70, 330); ctx.stroke();
      const sq = blowing ? 1 + 0.18 * Math.sin(T * 10) : 1;
      ctx.fillStyle = '#7a3b2e'; ctx.beginPath(); ctx.ellipse(70, 360, 22 / sq, 30 * sq, 0, 0, Math.PI * 2); ctx.fill();
      if (blowing) A.bubbles(ctx, CX - 44, CX + 44, 276, 386, T, 0.4);
      // air thermometer
      const thA = { x: 330, top: 40, bottom: 330, t, ...TH, label: S.air };
      A.thermometer(ctx, thA);
      A.thermoZoom(ctx, thC, [400, 20, 120, 190], `${S.zoom}: ${c.t('tш', 'td')}`);
      A.thermoZoom(ctx, thA, [400, 230, 120, 190], `${S.zoom}: t`);
      // table of saturated vapour pressure
      kit.txt(ctx, `${S.title}, ${S.kPa}`, TBX + 150, 30, { size: 14, weight: 600 });
      for (let b = 0; b < 2; b++) {
        const x0 = TBX + b * 160;
        ctx.fillStyle = '#eef1f7'; ctx.fillRect(x0, TBY, 140, RH);
        kit.txt(ctx, 't, °C', x0 + 30, TBY + RH / 2, { size: 12, weight: 600 }); kit.txt(ctx, 'p₀', x0 + 100, TBY + RH / 2, { size: 12, weight: 600 });
        for (let i = 0; i < 16; i++) {
          const k = b * 16 + i, y = TBY + RH * (i + 1);
          if (hover === k) { ctx.fillStyle = 'rgba(29,43,216,0.12)'; ctx.fillRect(x0, y, 140, RH); }
          kit.txt(ctx, String(TABLE_T[k]), x0 + 30, y + RH / 2, { size: 12 });
          kit.txt(ctx, c.n(tableValue(TABLE_T[k]), 2), x0 + 100, y + RH / 2, { size: 12 });
          kit.line(ctx, x0, y, x0 + 140, y, D.rule, 1);
        }
        kit.line(ctx, x0 + 60, TBY, x0 + 60, TBY + RH * 17, D.rule, 1);
        ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.strokeRect(x0, TBY, 140, RH * 17);
      }
      kit.txt(ctx, PLACES[pi][c.lang], TBX + 150, 450, { size: 14, weight: 600, color: D.ac });
    });
    fresh();
  },
});
