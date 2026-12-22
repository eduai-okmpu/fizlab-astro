/** 7.6-4 Showing that atmospheric pressure exists, and estimating it with a sealed syringe. */
import * as kit from '../../kit';
import { SYRINGES, area, pullForce, pressureFrom } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Атмосфералық қысымның бар екенін тәжірибемен көрсету және оны шприц пен динамометр арқылы бағалау.',
    equipment: ['Шприцтер ($5$, $10$, $20$ мл)', 'Динамометр ($50$ Н)', 'Шприц ұшына арналған тығын', 'Штангенциркуль (поршень диаметрі)'],
    theory: [
      'Жерді қоршаған ауа барлық денелерге қысым түсіреді: бұл атмосфералық қысым. Теңіз деңгейінде ол шамамен $100$ кПа.',
      'Шприц ұшы тығындалса, поршень астында ауа жоқ, ал сыртынан оны атмосфера басады. Поршеньді тарту үшін күш керек: $$F = pS + F_0$$ мұндағы $S = πd^2/4$ — поршень ауданы, $F_0$ — үйкеліс күші.',
      'Демек атмосфералық қысым: $$p = {F - F_0}/S$$',
    ],
    steps: [
      'Шприцті таңдаңыз. Ұшы ашық күйде «Тарту» батырмасын басып, поршень қозғалған кездегі күшті $F_0$ оқып жазыңыз.',
      'Ұшын тығындап, поршеньді қайта тартыңыз. Динамометр көрсетуін $F$ жазыңыз.',
      'Кестеде $S$ және $p$ есептеледі. Атмосфералық қысымды кПа-мен жазып тексеріңіз.',
      'Басқа шприцтермен қайталаңыз.',
    ],
    questions: [
      'Неге тығындалған шприцтің поршенін тарту қиын?',
      'Үлкен шприцте күш неге үлкен болды, ал қысым өзгерді ме?',
      'Сіздің нәтижеңіз $101,3$ кПа-дан қаншалықты өзгеше? Қателік неден болуы мүмкін?',
    ],
  },
  en: {
    aim: 'To show that atmospheric pressure exists, and to estimate it with a syringe and a spring balance.',
    equipment: ['Syringes ($5$, $10$, $20$ mL)', 'A spring balance ($50$ N)', 'A cap for the syringe nozzle', 'A caliper (piston diameter)'],
    theory: [
      'The air around the Earth presses on every body: this is atmospheric pressure. At sea level it is about $100$ kPa.',
      'With the nozzle sealed, there is no air under the piston, but the atmosphere presses on it from outside. Pulling the piston needs a force $$F = pS + F_0$$ where $S = πd^2/4$ is the piston area and $F_0$ is friction.',
      'So the atmospheric pressure is $$p = {F - F_0}/S$$',
    ],
    steps: [
      'Choose a syringe. With the nozzle open, press "Pull" and enter the force $F_0$ while the piston moves.',
      'Seal the nozzle and pull again. Enter the reading $F$.',
      'The table works out $S$ and $p$. Enter the atmospheric pressure in kPa and check it.',
      'Repeat with the other syringes.',
    ],
    questions: [
      'Why is it hard to pull the piston of a sealed syringe?',
      'Why was the force larger for the big syringe? Did the pressure change?',
      'How far is your result from $101.3$ kPa? What could cause the difference?',
    ],
  },
};

const W = 900, H = 300, MAX = 50, PXN = 8;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Динамометрмен тартылған шприц поршені', syr: 'Шприц', noz: 'Шприц ұшы', open: 'ашық', sealed: 'тығындалған', pull: 'Тарту', F: 'Күш', p: 'Атмосфералық қысым p', need: 'Поршень қозғалғанда күшті жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. F = ${v} Н.`, pNeed: 'Алдымен осы шприцпен ашық және тығындалған күйде өлшеңіз.', pOk: (v: string) => `Дұрыс! p ≈ ${v} кПа.`, pBad: (v: string) => `Қате. Өлшеулеріңізден p ≈ ${v} кПа шығады.`, col: { n: '№', s: 'Шприц', d: 'd, см', S: 'S, см²', z: 'Ұшы', F: 'F, Н', ch: 'Тексеру' }, zoom: 'Ұлғайтқыш', check: 'Тексеру', vac: 'бос кеңістік' },
      { scene: 'A syringe piston pulled by a spring balance', syr: 'Syringe', noz: 'Nozzle', open: 'open', sealed: 'sealed', pull: 'Pull', F: 'Force', p: 'Atmospheric pressure p', need: 'Enter the force while the piston moves.', ok: 'Correct!', bad: (v: string) => `Wrong. F = ${v} N.`, pNeed: 'First measure with this syringe open and sealed.', pOk: (v: string) => `Correct! p ≈ ${v} kPa.`, pBad: (v: string) => `Wrong. Your readings give p ≈ ${v} kPa.`, col: { n: 'No.', s: 'Syringe', d: 'd, cm', S: 'S, cm²', z: 'Nozzle', F: 'F, N', ch: 'Check' }, zoom: 'Magnifier', check: 'Check', vac: 'empty space' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 1, sealed = false, phase = 0, t = 0, Fshow = 0, pos = 0;
    const meas: Record<string, { open?: number; sealed?: number }> = {};
    const sy = () => SYRINGES[si];
    const F = () => pullForce(sy().d, sy().f0, sealed);
    const reset = () => { phase = 0; t = 0; pos = 0; fE.clear(); };
    const sS = c.select<string>({ label: S.syr, options: SYRINGES.map((x, i) => ({ value: String(i), text: `${x[c.lang]} (d = ${c.n(x.d, 1)} ${c.t('см', 'cm')})` })), value: '1', onChange: (v) => { si = Number(v); reset(); } });
    const zS = c.select<string>({ label: S.noz, options: [{ value: 'o', text: S.open }, { value: 's', text: S.sealed }], value: 'o', onChange: (v) => { sealed = v === 's'; reset(); } });
    const pB = c.button(S.pull, () => { reset(); phase = 1; });
    const fE = c.entry({ label: S.F, unit: c.t('Н', 'N') });
    type Row = { s: number; z: boolean; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null || phase < 2) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - F()) <= 0.3 + kit.slack(F());
      table.add({ s: si, z: sealed, F: a, ok });
      (meas[sy().id] ??= {})[sealed ? 'sealed' : 'open'] = a;
      c.msg.say(ok ? S.ok : S.bad(c.n(F(), 1)));
      c.result({ syringe: sy().id, sealed: sealed ? 1 : 0, F: a });
    }, 'pri');
    const pE = c.entry({ label: S.p, unit: c.t('кПа', 'kPa') });
    const pBt = c.button(S.check, () => {
      const a = pE.read(), m = meas[sy().id];
      if (a === null || m?.open === undefined || m.sealed === undefined) { c.msg.say(S.pNeed); return; }
      const p = pressureFrom(m.sealed, m.open, sy().d) / 1000;
      c.msg.say(Math.abs(a - p) <= 0.03 * p + kit.slack(p) ? S.pOk(c.n(p, 0)) : S.pBad(c.n(p, 0)));
      c.result({ syringe: sy().id, p_kPa: a });
    });
    c.panel(c.group('', sS.el, zS.el, c.acts(pB)), c.group('', fE.el, c.acts(recB)), c.group('', pE.el, c.acts(pBt)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SYRINGES[r.s][c.lang] },
      { head: S.col.d, cell: (r) => c.n(SYRINGES[r.s].d, 1) },
      { head: S.col.S, cell: (r) => c.n(area(SYRINGES[r.s].d) * 1e4, 2) },
      { head: S.col.z, cell: (r) => (r.z ? S.sealed : S.open) },
      { head: S.col.F, cell: (r) => c.n(r.F, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const balance = (x0: number, y: number, Fv: number) => {
      const len = MAX * PXN;
      kit.box(ctx, x0, y - 16, len + 40, 32, '#f2f3f6', D.line, 6);
      ctx.fillStyle = '#fff'; ctx.fillRect(x0 + 14, y - 10, len + 8, 14);
      kit.scale(ctx, { x: x0 + 18, y: y + 4, from: 0, to: MAX, px: PXN, minor: 0.5, major: 5, side: 1, tick: 9, size: 10 });
      const xp = x0 + 18 + Math.min(Fv, MAX) * PXN;
      kit.line(ctx, xp, y - 10, xp, y + 6, D.red, 2.5);
    };
    c.view3d(() => ({ sy: sy(), sealed, phase, pos, F: Fshow }));
    c.loop((dt) => {
      if (phase === 1) { t += dt; if (t > 1) phase = 2; }
      if (phase === 2) pos = Math.min(pos + dt * 30, 60);
      const target = phase === 0 ? 0 : Math.min(1, t) * F();
      Fshow += (target - Fshow) * Math.min(1, dt * 8);
      st.begin();
      const Y = 170, SX = 40, bore = 14 + sy().d * 14, bodyL = 220;
      // barrel with nozzle on the left
      kit.box(ctx, SX + 20, Y - bore / 2 - 4, bodyL, bore + 8, 'rgba(230,240,248,0.8)', D.glass, 4);
      kit.box(ctx, SX, Y - 4, 20, 8, '#e9ecef', D.glass, 2);
      if (sealed) kit.box(ctx, SX - 10, Y - 8, 12, 16, '#e03131', '#9c1c1c', 3);
      const px = SX + 40 + pos;
      if (sealed && pos > 0) kit.txt(ctx, S.vac, SX + 30 + pos / 2, Y - bore / 2 - 16, { size: 10, color: D.mute });
      kit.box(ctx, px, Y - bore / 2, 10, bore, '#343a40', '#212529', 2);
      kit.line(ctx, px + 10, Y, px + 200, Y, '#495057', 4);
      kit.line(ctx, px + 200, Y, px + 230, Y, '#555', 1.2);
      balance(px + 230, Y, Fshow);
      if (sealed) {
        for (let i = 0; i < 5; i++) kit.arrow(ctx, px + 60 - i * 0, Y - 50 + i * 25, px + 24, Y - 50 + i * 25, D.ac, 1.8, 7);
        kit.txt(ctx, c.t('атмосфера қысымы', 'air pressure'), px + 60, Y - 66, { size: 11, color: D.ac });
      }
      if (phase === 2) { const xp = px + 230 + 18 + Math.min(Fshow, MAX) * PXN; kit.inset(ctx, [xp - 34, Y - 14, 68, 32], [520, 10, 340, 120], () => balance(px + 230, Y, Fshow), S.zoom); }
      kit.txt(ctx, `S = πd²/4 = ${c.n(area(sy().d) * 1e4, 2)} ${c.t('см²', 'cm²')}`, 20, 30, { align: 'left', size: 14, weight: 600 });
    });
    c.msg.say(c.t('Алдымен ашық шприцпен үйкеліс күшін өлшеңіз.', 'First measure the friction with the nozzle open.'));
  },
});
