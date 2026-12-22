/** 8.2-6 Relative humidity: read the dry and wet thermometers of a psychrometer, find φ in the psychrometric table. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import { ROWS, COLS, tableValue, humidity, dewPoint } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Психрометрдің құрғақ және ылғал термометрлерінің көрсетулері бойынша ауаның салыстырмалы ылғалдылығын анықтау.',
    equipment: ['Психрометр (құрғақ және ылғал термометрлер)', 'Дәке білте және су құйылған ыдыс', 'Психрометрлік кесте'],
    theory: [
      'Ауадағы су буы қаныққан будан неғұрлым алыс болса, ауа соғұрлым құрғақ. Салыстырмалы ылғалдылық: $$φ = p/{p_0} · 100%$$ мұндағы $p$ — ауадағы су буының парциал қысымы, $p_0$ — сол температурадағы қаныққан будың қысымы.',
      'Психрометрдің бір термометрінің ұшы су сіңген дәкемен оралған. Дәкеден су буланады, булану кезінде сұйық суиды, сондықтан ылғал термометр $t_ы$ құрғақ термометрден $t$ төмен көрсетеді. Ауа неғұрлым құрғақ болса, булану соғұрлым жылдам, ал айырма $Δt = t − t_ы$ соғұрлым үлкен.',
      'Ауа буға қаныққан болса ($φ = 100%$), су буланбайды да, екі термометр бірдей көрсетеді. Салыстырмалы ылғалдылықты психрометрлік кестеден табады: жол — құрғақ термометрдің көрсетуі $t$, баған — айырма $Δt$.',
    ],
    steps: [
      'Өлшеу орнын таңдап, «Білтені сулау» батырмасын басыңыз. Ылғал термометрдің көрсетуі тұрақталғанша күтіңіз.',
      'Құрғақ термометрдің $t$ және ылғал термометрдің $t_ы$ көрсетулерін оқып, жазыңыз. Айырманы есептеңіз: $Δt = t − t_ы$.',
      'Психрометрлік кестеден $t$ жолы мен $Δt$ бағанының қиылысындағы $φ$ мәнін тауып, енгізіңіз. «Кестеге жазу» батырмасын басыңыз.',
      '«Жаңа өлшеу» батырмасымен өлшеуді қайталаңыз, басқа орындарда да өлшеңіз.',
    ],
    questions: [
      'Неге ылғал термометр құрғақ термометрден төмен көрсетеді?',
      'Қай жерде ауа ең құрғақ болды? Мұны термометрлердің айырмасы бойынша қалай білдіңіз?',
      'Екі термометр бірдей көрсетсе, ауаның салыстырмалы ылғалдылығы қандай?',
      'Неге қыста жылытылатын бөлмедегі ауа құрғақ болады? Адамға қолайлы ылғалдылық қандай?',
    ],
  },
  en: {
    aim: 'To find the relative humidity of air from the readings of the dry and wet thermometers of a psychrometer.',
    equipment: ['A psychrometer (dry and wet thermometers)', 'A cloth wick and a cup of water', 'A psychrometric table'],
    theory: [
      'The further the water vapour in the air is from saturation, the drier the air. Relative humidity is $$φ = p/{p_0} · 100%$$ where $p$ is the partial pressure of water vapour in the air and $p_0$ the pressure of saturated vapour at the same temperature.',
      'The bulb of one thermometer of a psychrometer is wrapped in a wet cloth. Water evaporates from the cloth and evaporation cools the liquid, so the wet thermometer $t_w$ reads lower than the dry one $t$. The drier the air, the faster the evaporation and the larger the difference $Δt = t − t_w$.',
      'If the air is saturated ($φ = 100%$), no water evaporates and both thermometers read the same. Relative humidity is found in a psychrometric table: the row is the dry reading $t$, the column is the difference $Δt$.',
    ],
    steps: [
      'Choose a place and press "Wet the wick". Wait until the wet thermometer stops falling.',
      'Read the dry thermometer $t$ and the wet thermometer $t_w$. Work out the difference $Δt = t − t_w$.',
      'Find $φ$ in the psychrometric table where row $t$ meets column $Δt$, type it in and press "Record in the table".',
      'Repeat with "New reading" and measure in the other places too.',
    ],
    questions: [
      'Why does the wet thermometer read lower than the dry one?',
      'Where was the air driest? How did the difference of the readings show it?',
      'If both thermometers read the same, what is the relative humidity?',
      'Why is the air in a heated room dry in winter? What humidity is comfortable for people?',
    ],
  },
};

const W = 900, H = 480, PLACES = [
  { kk: 'Сынып бөлмесі', en: 'Classroom', t: [19, 23], d: [3, 5] },
  { kk: 'Душтан кейінгі ванна бөлмесі', en: 'Bathroom after a shower', t: [23, 27], d: [0, 2] },
  { kk: 'Қыста жылытылған бөлме', en: 'Heated room in winter', t: [22, 25], d: [7, 9] },
  { kk: 'Жазғы көше (Шымкент)', en: 'Summer street (Shymkent)', t: [27, 30], d: [8, 10] },
  { kk: 'Жаңбырдан кейінгі көктемгі аула', en: 'Spring yard after rain', t: [14, 17], d: [1, 2] },
];
const TH = { min: 10, max: 35, minor: 1, major: 5 }, TX = 330, TY = 74, CW = 46, RH = 20, LW = 44;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Психрометр: құрғақ және ылғал термометрлер, су ыдысы және психрометрлік кесте', place: 'Өлшеу орны', wet: 'Білтені сулау', fresh: 'Жаңа өлшеу', t: 'Құрғақ термометр t', tw: 'Ылғал термометр tы', phi: 'Кестедегі ылғалдылық φ', ready: 'Білтені сулап, ылғал термометрдің көрсетуі тұрақталғанша күтіңіз.', wait: 'Ылғал термометр әлі суып жатыр. Күтіңіз.', settled: 'Көрсетулер тұрақталды. Екі термометрді оқып, кестеден φ табыңыз.', need: 'Үш мәнді де енгізіңіз.', ok: (p: string) => `Бәрі дұрыс! φ = ${p} %.`, bad: (t: string, tw: string, p: string) => `Тексеріңіз: t = ${t} °C, tы = ${tw} °C, φ = ${p} %.`, dry: 'құрғақ', wetL: 'ылғал', title: 'Психрометрлік кесте, φ (%)', dt: 'Δt, °C', tc: 't, °C', col: { n: '№', p: 'Орын', t: 't, °C', tw: 'tы, °C', d: 'Δt, °C', a: 'φ, %', f: 'φ кесте, %', dp: 'Шық нүктесі, °C', ch: 'Тексеру' } },
      { scene: 'A psychrometer: dry and wet thermometers, a cup of water and a psychrometric table', place: 'Place', wet: 'Wet the wick', fresh: 'New reading', t: 'Dry thermometer t', tw: 'Wet thermometer tw', phi: 'Humidity from the table φ', ready: 'Wet the wick and wait until the wet thermometer stops falling.', wait: 'The wet thermometer is still cooling. Wait.', settled: 'The readings are steady. Read both thermometers and find φ in the table.', need: 'Type in all three values.', ok: (p: string) => `All correct! φ = ${p} %.`, bad: (t: string, tw: string, p: string) => `Check: t = ${t} °C, tw = ${tw} °C, φ = ${p} %.`, dry: 'dry', wetL: 'wet', title: 'Psychrometric table, φ (%)', dt: 'Δt, °C', tc: 't, °C', col: { n: 'No.', p: 'Place', t: 't, °C', tw: 'tw, °C', d: 'Δt, °C', a: 'φ, %', f: 'φ table, %', dp: 'Dew point, °C', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, t = 21, dt = 4, wet = false, since = 0, twNow = 21, hover: [number, number] | null = null;
    const tw = () => t - dt, settled = () => wet && Math.abs(twNow - tw()) < 0.04;
    const fresh = () => {
      const p = PLACES[pi];
      t = kit.rand(p.t[0], p.t[1], 1); dt = kit.rand(p.d[0], p.d[1], 1);
      wet = false; twNow = t; since = 0; eT.clear(); eW.clear(); eP.clear(); c.msg.say(S.ready);
    };
    const pSel = c.select<string>({ label: S.place, options: PLACES.map((p, i) => ({ value: String(i), text: p[c.lang] })), value: '0', onChange: (v) => { pi = Number(v); fresh(); } });
    const wetB = c.button(S.wet, () => { wet = true; since = 0; c.msg.say(S.wait); });
    const newB = c.button(S.fresh, () => fresh(), 'ghost');
    const eT = c.entry({ label: S.t, unit: '°C' }), eW = c.entry({ label: S.tw, unit: '°C' }), eP = c.entry({ label: S.phi, unit: '%' });
    type Row = { p: number; t: number; tw: number; phi: number; truth: number; dp: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (!settled()) { c.msg.say(S.wait); return; }
      const a = eT.read(), b = eW.read(), f = eP.read();
      if (a === null || b === null || f === null) { c.msg.say(S.need); return; }
      const truth = tableValue(t, dt), ok = A.readOk(a, t, TH.minor) && A.readOk(b, tw(), TH.minor) && Math.abs(f - truth) <= 1 + kit.slack(truth);
      table.add({ p: pi, t: a, tw: b, phi: f, truth, dp: dewPoint(t, humidity(t, tw())), ok });
      c.msg.say(ok ? S.ok(c.n(truth, 0)) : S.bad(c.n(t, 0), c.n(tw(), 0), c.n(truth, 0)));
      c.result({ t_C: a, tw_C: b, phi_pct: f, phi_true: truth, ok: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', pSel.el, c.acts(wetB, newB)), c.group('', eT.el, eW.el, eP.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.p, cell: (r) => PLACES[r.p][c.lang] },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.tw, cell: (r) => c.n(r.tw, 0) },
      { head: S.col.d, cell: (r) => c.n(r.t - r.tw, 0) },
      { head: S.col.a, cell: (r) => c.n(r.phi, 0) },
      { head: S.col.f, cell: (r) => c.n(r.truth, 0) },
      { head: S.col.dp, cell: (r) => c.n(r.dp, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    st.canvas.addEventListener('pointermove', (e) => {
      const [x, y] = st.point(e), ci = Math.floor((x - TX - LW) / CW), ri = Math.floor((y - TY - RH) / RH);
      hover = ci >= 0 && ci < COLS.length && ri >= 0 && ri < ROWS.length ? [ri, ci] : null;
    });
    st.canvas.addEventListener('pointerleave', () => { hover = null; });

    c.view3d(() => ({ t, wet, tw: twNow, ok: settled() }));
    c.loop((dtf, T) => {
      if (wet) {
        const was = settled(); since += dtf;
        twNow += (tw() - twNow) * Math.min(1, dtf * 0.6);
        if (!was && settled()) { twNow = tw(); c.msg.say(S.settled); }
      }
      st.begin();
      // psychrometer board
      kit.box(ctx, 40, 22, 250, 446, '#f3e3b9', D.woodDark, 8);
      const dry = { x: 100, top: 80, bottom: 380, t, ...TH, label: S.dry };
      const wt = { x: 220, top: 80, bottom: 380, t: twNow, ...TH, label: S.wetL };
      A.thermometer(ctx, dry); A.thermometer(ctx, wt);
      // the wick around the wet bulb, dipping into the cup
      const by = wt.bottom + 18;
      ctx.fillStyle = wet ? 'rgba(170,200,225,0.85)' : 'rgba(245,245,240,0.9)';
      ctx.beginPath(); ctx.roundRect(wt.x - 13, by - 16, 26, 30, 6); ctx.fill();
      ctx.fillRect(wt.x - 4, by + 12, 8, 30);
      ctx.strokeStyle = '#9aa0aa'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(wt.x - 13, by - 16, 26, 30, 6); ctx.stroke();
      A.beaker(ctx, wt.x, 460, 56, 34, 22);
      if (wet && !settled()) A.steam(ctx, wt.x, by - 18, T, 0.5, 24);
      // psychrometric table
      kit.txt(ctx, S.title, TX + (LW + CW * COLS.length) / 2, 40, { size: 15, weight: 600 });
      kit.txt(ctx, S.dt + ' →', TX + LW + 4, 60, { size: 11, color: D.mute, align: 'left' });
      kit.txt(ctx, S.tc + ' ↓', TX + LW - 4, 60, { size: 11, color: D.mute, align: 'right' });
      ctx.fillStyle = '#eef1f7'; ctx.fillRect(TX, TY, LW + CW * COLS.length, RH); ctx.fillRect(TX, TY, LW, RH * (ROWS.length + 1));
      if (hover) {
        ctx.fillStyle = 'rgba(29,43,216,0.08)';
        ctx.fillRect(TX, TY + RH * (hover[0] + 1), LW + CW * COLS.length, RH); ctx.fillRect(TX + LW + CW * hover[1], TY, CW, RH * (ROWS.length + 1));
        ctx.fillStyle = 'rgba(29,43,216,0.22)'; ctx.fillRect(TX + LW + CW * hover[1], TY + RH * (hover[0] + 1), CW, RH);
      }
      COLS.forEach((d, j) => kit.txt(ctx, String(d), TX + LW + CW * j + CW / 2, TY + RH / 2, { size: 12, weight: 600 }));
      ROWS.forEach((r, i) => {
        const y = TY + RH * (i + 1) + RH / 2;
        kit.txt(ctx, String(r), TX + LW / 2, y, { size: 12, weight: 600 });
        COLS.forEach((d, j) => kit.txt(ctx, String(tableValue(r, d)), TX + LW + CW * j + CW / 2, y, { size: 12 }));
      });
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1;
      for (let i = 0; i <= ROWS.length + 1; i++) kit.line(ctx, TX, TY + RH * i, TX + LW + CW * COLS.length, TY + RH * i, D.rule, 1);
      for (let j = 0; j <= COLS.length + 1; j++) { const x = j === 0 ? TX : TX + LW + CW * (j - 1); kit.line(ctx, x, TY, x, TY + RH * (ROWS.length + 1), D.rule, 1); }
      ctx.strokeStyle = D.line; ctx.strokeRect(TX, TY, LW + CW * COLS.length, RH * (ROWS.length + 1));
      kit.txt(ctx, PLACES[pi][c.lang], TX + (LW + CW * COLS.length) / 2, 448, { size: 14, weight: 600, color: D.ac });
    });
    fresh();
  },
});
