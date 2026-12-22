/** 8.2-5 Three states of matter: a particle model; predict the state at a temperature and check. */
import * as kit from '../../kit';
import { SUBSTANCES, PHASES, phaseAt, rmsSpeed, type Phase } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Заттың қатты, сұйық және газ күйлеріндегі бөлшектерінің орналасуы мен қозғалысын модельде бақылап, күйдің температураға тәуелділігін зерттеу.',
    equipment: ['Заттың молекулалық моделі', 'Температура реттегіші (қыздырғыш және салқындатқыш)', 'Заттардың балқу және қайнау температураларының кестесі'],
    theory: [
      'Қатты денеде бөлшектер бір-біріне өте жақын орналасып, кристалдық тор түзеді және өз орнының маңында ғана тербеледі. Сондықтан қатты дене пішіні мен көлемін сақтайды.',
      'Сұйықта бөлшектер жақын орналасқан, бірақ бір-бірінің үстімен сырғанап, орын ауыстыра алады. Сұйық көлемін сақтайды, бірақ ыдыстың пішінін алады. Газда бөлшектер алыс орналасып, еркін қозғалады және бүкіл ыдысты толтырады.',
      'Температура артқанда бөлшектер шапшаңырақ қозғалады: $$v = √{{3 R T}/M}$$ мұндағы $T$ — абсолют температура, $M$ — мольдік масса. Зат $T < T_б$ кезде қатты, $T_б < T < T_қ$ кезде сұйық, $T > T_қ$ кезде газ күйінде болады ($T_б$ — балқу, $T_қ$ — қайнау температурасы).',
    ],
    steps: [
      'Затты таңдаңыз. Оның балқу және қайнау температураларын жазып алыңыз.',
      'Температураны орнатып, заттың күйін болжаңыз да, «Сіздің жауабыңыз» тізімінен таңдаңыз.',
      '«Кестеге жазу» батырмасын басып, болжамыңызды тексеріңіз. Модельдегі бөлшектердің қозғалысын сипаттаңыз.',
      'Әр заттың үш күйін де зерттеңіз. Бөлшектердің жылдамдығы температураға қалай тәуелді?',
    ],
    questions: [
      'Үш күйдегі бөлшектердің орналасуы мен қозғалысы немен ерекшеленеді?',
      'Неге газ берілген ыдыстың бүкіл көлемін толтырады, ал сұйық толтырмайды?',
      'Бөлме температурасында ($293$ К) сынап, су және оттегі қандай күйде болады?',
      'Неге аргонның сұйық күйі өте тар температура аралығында ғана болады?',
    ],
  },
  en: {
    aim: 'To watch how the particles are arranged and how they move in a solid, a liquid and a gas in a model, and to find how the state depends on temperature.',
    equipment: ['A particle model of a substance', 'A temperature control (heater and cooler)', 'A table of melting and boiling points'],
    theory: [
      'In a solid the particles are packed close together in a crystal lattice and only vibrate about their places. So a solid keeps its shape and volume.',
      'In a liquid the particles are still close, but they slide past each other and change places. A liquid keeps its volume but takes the shape of its container. In a gas the particles are far apart, move freely and fill the whole container.',
      'The higher the temperature, the faster the particles move: $$v = √{{3 R T}/M}$$ where $T$ is the absolute temperature and $M$ the molar mass. A substance is solid when $T < T_m$, liquid when $T_m < T < T_b$ and gas when $T > T_b$ ($T_m$ is the melting point, $T_b$ the boiling point).',
    ],
    steps: [
      'Choose a substance. Note its melting and boiling points.',
      'Set the temperature, predict the state and choose it in the "Your answer" list.',
      'Press "Record in the table" to check your prediction. Describe how the particles move in the model.',
      'Explore all three states of every substance. How does the speed of the particles depend on temperature?',
    ],
    questions: [
      'How do the arrangement and the motion of the particles differ in the three states?',
      'Why does a gas fill the whole of its container while a liquid does not?',
      'What state are mercury, water and oxygen in at room temperature ($293$ K)?',
      'Why does argon stay liquid only over a very narrow range of temperatures?',
    ],
  },
};

const W = 900, H = 440, BX = 30, BY = 30, BW = 420, BH = 380, N = 49, R = 10;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ыдыстағы заттың бөлшектері, температура шкаласы және күй аймақтары', sub: 'Зат', T: 'Температура T', ans: 'Сіздің жауабыңыз', ph: { solid: 'қатты', liquid: 'сұйық', gas: 'газ' }, ok: 'Дұрыс!', bad: (p: string) => `Жоқ, бұл ${p} күй.`, ready: 'Температураны орнатып, заттың күйін болжаңыз.', col: { n: '№', s: 'Зат', T: 'T, К', t: 't, °C', a: 'Жауап', p: 'Күйі', v: 'v, м/с', ch: 'Тексеру' }, K: 'К', tm: 'балқу', tb: 'қайнау', v: 'Бөлшектердің орташа жылдамдығы', ms: 'м/с', state: 'Күйі' },
      { scene: 'Particles of a substance in a box, a temperature scale and the regions of the states', sub: 'Substance', T: 'Temperature T', ans: 'Your answer', ph: { solid: 'solid', liquid: 'liquid', gas: 'gas' }, ok: 'Correct!', bad: (p: string) => `No, it is ${p}.`, ready: 'Set the temperature and predict the state of the substance.', col: { n: 'No.', s: 'Substance', T: 'T, K', t: 't, °C', a: 'Answer', p: 'State', v: 'v, m/s', ch: 'Check' }, K: 'K', tm: 'melts', tb: 'boils', v: 'Average speed of the particles', ms: 'm/s', state: 'State' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, T = 293, ans: Phase = 'solid', clock = 0, checked = false;
    const sub = () => SUBSTANCES[si], phase = () => phaseAt(sub(), T);
    const x: number[] = [], y: number[] = [], vx: number[] = [], vy: number[] = [], ph: number[] = [];
    for (let i = 0; i < N; i++) { x[i] = BX + BW / 2 - 66 + (i % 7) * 22; y[i] = BY + BH - R - 1 - Math.floor(i / 7) * 22; vx[i] = vy[i] = 0; ph[i] = Math.random() * 6.3; }
    const sSel = c.select<string>({ label: S.sub, options: SUBSTANCES.map((s, i) => ({ value: String(i), text: s[c.lang] })), value: '0', onChange: (v) => { si = Number(v); checked = false; c.msg.say(S.ready); } });
    const tS = c.slider({ label: S.T, unit: S.K, min: 10, max: 700, step: 1, value: T, onInput: (v) => { T = v; checked = false; } });
    const aSel = c.select<Phase>({ label: S.ans, options: PHASES.map((p) => ({ value: p, text: S.ph[p] })), value: 'solid', onChange: (v) => { ans = v; } });
    type Row = { s: number; T: number; a: Phase; p: Phase };
    const recB = c.button(c.w.record, () => {
      const p = phase();
      table.add({ s: si, T, a: ans, p }); checked = true;
      c.msg.say(p === ans ? S.ok : S.bad(S.ph[p]));
      c.result({ substance: sub().id, T_K: T, answer: ans, state: p, ok: p === ans ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', sSel.el, tS.el), c.group('', aSel.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SUBSTANCES[r.s][c.lang] },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.t, cell: (r) => c.n(r.T - 273.15, 0) },
      { head: S.col.a, cell: (r) => S.ph[r.a] },
      { head: S.col.p, cell: (r) => S.ph[r.p] },
      { head: S.col.v, cell: (r) => c.n(rmsSpeed(r.T, SUBSTANCES[r.s].M), 0) },
      { head: S.col.ch, cell: (r) => (r.a === r.p ? '✓' : '✗') },
    ]);

    const step = (dt: number) => {
      const p = phase(), s = sub();
      if (p === 'solid') {
        const amp = 1 + 5 * Math.min(1, T / s.tm), order = x.map((_, i) => i).sort((a, b) => (y[b] - y[a]) || (x[a] - x[b]));
        order.forEach((i, k) => {
          const sx = BX + BW / 2 - 66 + (k % 7) * 22 + amp * Math.sin(clock * 17 + ph[i]), sy = BY + BH - R - 1 - Math.floor(k / 7) * 22 + amp * Math.cos(clock * 13 + ph[i] * 1.7);
          const q = Math.min(1, dt * 4); x[i] += (sx - x[i]) * q; y[i] += (sy - y[i]) * q; vx[i] = vy[i] = 0;
        });
        return;
      }
      const target = p === 'gas' ? 120 + 160 * Math.sqrt(T / s.tb) : 25 + 45 * Math.sqrt(T / s.tb);
      for (let i = 0; i < N; i++) {
        if (p === 'liquid') { vy[i] += 600 * dt; vx[i] += (Math.random() - 0.5) * 900 * dt; vy[i] += (Math.random() - 0.5) * 900 * dt; }
        const sp = Math.hypot(vx[i], vy[i]) || 1, k = 1 + (target / sp - 1) * Math.min(1, dt * (p === 'gas' ? 3 : 6));
        if (p === 'gas' && sp < 5) { const a = Math.random() * 6.3; vx[i] = Math.cos(a) * target; vy[i] = Math.sin(a) * target; } else { vx[i] *= k; vy[i] *= k; }
        x[i] += vx[i] * dt; y[i] += vy[i] * dt;
        if (x[i] < BX + R) { x[i] = BX + R; vx[i] = Math.abs(vx[i]); } if (x[i] > BX + BW - R) { x[i] = BX + BW - R; vx[i] = -Math.abs(vx[i]); }
        if (y[i] < BY + R) { y[i] = BY + R; vy[i] = Math.abs(vy[i]); } if (y[i] > BY + BH - R) { y[i] = BY + BH - R; vy[i] = -Math.abs(vy[i]) * (p === 'liquid' ? 0.3 : 1); }
      }
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy);
        if (d < 2 * R && d > 1e-6) {
          const nx = dx / d, ny = dy / d, push = (2 * R - d) / 2;
          x[i] -= nx * push; y[i] -= ny * push; x[j] += nx * push; y[j] += ny * push;
          const rel = (vx[j] - vx[i]) * nx + (vy[j] - vy[i]) * ny;
          if (rel < 0) { vx[i] += rel * nx; vy[i] += rel * ny; vx[j] -= rel * nx; vy[j] -= rel * ny; }
        }
      }
    };
    c.view3d(() => ({ sub: sub(), T, phase: phase(), checked }));
    c.loop((dt) => {
      clock += dt;
      for (let k = 0; k < 2; k++) step(dt / 2);
      st.begin();
      const p = phase(), s = sub();
      ctx.fillStyle = '#fbfcfe'; ctx.fillRect(BX, BY, BW, BH);
      for (let i = 0; i < N; i++) {
        x[i] = kit.clamp(x[i], BX + R, BX + BW - R); y[i] = kit.clamp(y[i], BY + R, BY + BH - R);
        kit.circle(ctx, x[i], y[i], R - 1, s.color, '#2b2f38', 1);
      }
      ctx.strokeStyle = D.glass; ctx.lineWidth = 3; ctx.strokeRect(BX, BY, BW, BH);
      // temperature strip with the three regions
      const sx = 520, top = 50, bot = 400, Tmax = 700, Y = (t: number) => bot - (t / Tmax) * (bot - top);
      ctx.fillStyle = 'rgba(126,186,236,0.35)'; ctx.fillRect(sx, Y(s.tm), 34, bot - Y(s.tm));
      ctx.fillStyle = 'rgba(47,138,74,0.3)'; ctx.fillRect(sx, Y(s.tb), 34, Y(s.tm) - Y(s.tb));
      ctx.fillStyle = 'rgba(217,130,43,0.25)'; ctx.fillRect(sx, top, 34, Y(s.tb) - top);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.2; ctx.strokeRect(sx, top, 34, bot - top);
      kit.scale(ctx, { x: sx + 34, y: bot, from: 0, to: Tmax, px: (bot - top) / Tmax, minor: 20, major: 100, vertical: true, side: 1, tick: 8, size: 10 });
      kit.txt(ctx, S.K, sx + 17, top - 14, { size: 12, color: D.mute });
      kit.line(ctx, sx - 10, Y(T), sx + 44, Y(T), D.red, 3);
      kit.txt(ctx, `${c.n(T, 0)} ${S.K}`, sx - 14, Y(T), { size: 12, weight: 600, color: D.red, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, `${S.tb}: ${c.n(s.tb, 1)} ${S.K} (${c.n(s.tb - 273.15, 1)} °C)`, 640, 70, { size: 13, align: 'left' });
      kit.txt(ctx, `${S.tm}: ${c.n(s.tm, 1)} ${S.K} (${c.n(s.tm - 273.15, 1)} °C)`, 640, 94, { size: 13, align: 'left' });
      if (checked) kit.txt(ctx, `${S.state}: ${S.ph[p]}`, 640, 170, { size: 20, weight: 600, align: 'left', color: p === 'solid' ? D.ac : p === 'liquid' ? D.green : D.orange });
      else kit.txt(ctx, `${S.state}: ?`, 640, 170, { size: 20, weight: 600, align: 'left', color: D.mute });
      kit.txt(ctx, S.v, 640, 230, { size: 13, align: 'left', color: D.mute });
      kit.txt(ctx, `v = ${c.n(rmsSpeed(T, s.M), 0)} ${S.ms}`, 640, 256, { size: 18, weight: 600, align: 'left' });
      kit.txt(ctx, `t = ${c.n(T - 273.15, 0)} °C`, 640, 290, { size: 14, align: 'left', color: D.mute });
    });
    c.msg.say(S.ready);
  },
});
