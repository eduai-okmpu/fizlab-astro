/** 11.1C-4 Radar: a rotating aerial shows aircraft on a round screen; point it at one, read the delay of the echo on the range scope and find the distance s = ct/2. */
import * as kit from '../../kit';
import * as L from '../_lib/L-osc';
import { scopeScreen } from '../_lib/K-mag';
import { cap, pu, radarScreen, radarSweep, aircraft } from '../_lib/P-ac';
import { PULSE, PRF, TIMEBASES, distance, delay, minRange, maxRange, echoHeight, makeTargets, delayOk, type Target } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Радиолокацияның принципімен танысу: шағылған импульстің кешігу уақытын өлшеп, нысанаға дейінгі қашықтықты анықтау.',
    equipment: ['Импульстік радиолокатор (импульс ұзақтығы $1$ мкс, жиілігі $1000$ Гц)', 'Айналмалы бағытталған антенна', 'Шолу индикаторы (дөңгелек экран)', 'Қашықтық индикаторы (осциллограф, $50$; $100$; $200$ мкс/бөл.)'],
    theory: [
      'Радиолокация — электромагниттік толқындардың шағылуы арқылы денелердің орнын анықтау. Радиолокатор антеннасы қысқа радиоимпульс жібереді. Импульс нысанадан шағылып, сол антеннаға қайтады.',
      'Радиотолқын жарық жылдамдығымен $c = 3 · 10^8$ м/с таралады және нысанаға дейінгі жолды екі рет жүреді, сондықтан қашықтық: $$s = {ct}/2$$ мұндағы $t$ — импульс жіберілген сәт пен жаңғырық келген сәт арасындағы уақыт.',
      'Ең кіші қашықтықты импульс ұзақтығы $τ$ шектейді: $s_"min" = {cτ}/2$. Ең үлкен қашықтық — жаңғырық келесі импульске дейін оралуы керек: $$s_"max" = c/{2F}$$ мұндағы $F$ — импульстердің қайталану жиілігі.',
      'Нысананың бағытын антеннаның сол сәттегі бұрылу бұрышы көрсетеді. Шағылған сигнал қуаты қашықтықтың төртінші дәрежесіне кері пропорционал, сондықтан алыстағы нысанадан жаңғырық әлсіз.',
    ],
    steps: [
      'Шолу индикаторында ұшақтарды табыңыз. Антеннаны бір ұшаққа бағыттаңыз.',
      'Қашықтық индикаторында жаңғырық экранға сиятындай уақыт масштабын таңдаңыз. Жіберілген импульс пен жаңғырық шыңының арасындағы уақытты $t$ мкс-пен оқыңыз.',
      'Уақытты енгізіп, кестеге жазыңыз. Кестеде $s = {ct}/2$ қашықтығы есептеледі. Оны шолу индикаторының қашықтық шеңберлерімен салыстырыңыз.',
      'Қалған ұшақтар үшін қайталаңыз. «Жаңа нысаналар» батырмасымен тәжірибені жаңадан бастаңыз.',
    ],
    questions: [
      'Неліктен қашықтық формуласында $2$-ге бөлеміз?',
      'Радиолокатордың ең үлкен қашықтығы $s_"max" = c/{2F}$ неге тең? Импульстер жиілігін арттырса, ол қалай өзгереді?',
      'Неліктен алыстағы ұшақтың жаңғырығы әлсіз болады?',
      'Радиолокация қай жерлерде қолданылады? Үш мысал келтіріңіз.',
    ],
  },
  en: {
    aim: 'To learn how radar works: measure the delay of a reflected pulse and find the distance to the target.',
    equipment: ['A pulse radar (pulse length $1$ µs, $1000$ pulses per second)', 'A rotating directional aerial', 'A plan display (round screen)', 'A range display (oscilloscope, $50$, $100$ and $200$ µs/div)'],
    theory: [
      'Radar finds where objects are by reflecting electromagnetic waves from them. The radar aerial sends out a short radio pulse. The pulse is reflected by the target and comes back to the same aerial.',
      'Radio waves travel at the speed of light $c = 3 · 10^8$ m/s and cover the distance to the target twice, so the distance is $$s = {ct}/2$$ where $t$ is the time between sending the pulse and receiving the echo.',
      'The shortest distance is limited by the pulse length $τ$: $s_"min" = {cτ}/2$. For the longest one, the echo must return before the next pulse: $$s_"max" = c/{2F}$$ where $F$ is the number of pulses per second.',
      'The direction of the target is the direction of the aerial at that moment. The power of the echo is inversely proportional to the fourth power of the distance, so echoes from far targets are weak.',
    ],
    steps: [
      'Find the aircraft on the plan display. Point the aerial at one of them.',
      'On the range display choose a time base so that the echo is on the screen. Read the time $t$ in µs between the transmitted pulse and the peak of the echo.',
      'Enter the time and record it. The table works out the distance $s = {ct}/2$. Compare it with the range rings on the plan display.',
      'Repeat for the other aircraft. Press "New targets" to start again.',
    ],
    questions: [
      'Why do we divide by $2$ in the formula for the distance?',
      'What is the largest range $s_"max" = c/{2F}$ of this radar? How does it change if more pulses are sent per second?',
      'Why is the echo from a distant aircraft weak?',
      'Where is radar used? Give three examples.',
    ],
  },
};

const W = 900, H = 460, CX = 200, CY = 230, R = 170, KM = 150;
const SC = { x: 450, y: 46, w: 420, h: 200, nx: 10, ny: 5 };
type Row = { k: number; t: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Радиолокатордың шолу индикаторы, қашықтық индикаторы және антенна', tg: 'Антенна бағыты', tgs: (k: number) => `${k}-ұшаққа`, tb: 'Уақыт масштабы', t: 'Жаңғырықтың кешігуі t', need: 'Уақытты микросекундпен енгізіңіз.', off: 'Жаңғырық экраннан тыс — үлкенірек уақыт масштабын таңдаңыз.', ok: 'Дұрыс өлшедіңіз!', bad: (v: string) => `Алшақ: t ≈ ${v} мкс.`, fresh: 'Жаңа нысаналар', ppi: 'Шолу индикаторы', ascope: 'Қашықтық индикаторы', pulse: 'импульс', echo: 'жаңғырық', aim: 'антенна', col: { n: '№', k: 'Ұшақ', t: 't, мкс', s: 's = ct/2, км', ch: 'Тексеру' }, chart: 'Нысанаға дейінгі қашықтықтың жаңғырық кешігуіне тәуелділігі' },
      { scene: 'The plan display and the range display of a radar, and its aerial', tg: 'Point the aerial at', tgs: (k: number) => `aircraft ${k}`, tb: 'Time base', t: 'Echo delay t', need: 'Enter the time in microseconds.', off: 'The echo is off the screen: choose a longer time base.', ok: 'Measured correctly!', bad: (v: string) => `Too far off: t ≈ ${v} µs.`, fresh: 'New targets', ppi: 'Plan display', ascope: 'Range display', pulse: 'pulse', echo: 'echo', aim: 'aerial', col: { n: 'No.', k: 'Aircraft', t: 't, µs', s: 's = ct/2, km', ch: 'Check' }, chart: 'Distance to the target against the echo delay' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, us = pu('us', c.lang), km = pu('km', c.lang);
    let targets: Target[] = makeTargets(), k = 0, tb = 200, beam = 0, aim = 0;
    const tE = c.entry({ label: S.t, unit: us });
    const tSel = c.select<string>({ label: S.tg, options: [0, 1, 2].map((i) => ({ value: String(i), text: S.tgs(i + 1) })), value: '0', onChange: (v) => { k = Number(v); tE.clear(); } });
    const bSel = c.select<string>({ label: S.tb, options: TIMEBASES.map((q) => ({ value: String(q), text: `${q} ${pu('usdiv', c.lang)}` })), value: '200', onChange: (v) => { tb = Number(v); } });
    const truth = () => delay(targets[k].s) * 1e6;
    const recB = c.button(c.w.record, () => {
      if (truth() > 10 * tb) { c.msg.say(S.off); return; }
      const a = tE.read();
      if (a === null || a <= 0) { c.msg.say(S.need); return; }
      const ok = delayOk(a, truth(), tb);
      table.add({ k: k + 1, t: a, ok });
      pts.points.push([a, distance(a * 1e-6) / 1000]); pts.points.sort((p, q) => p[0] - q[0]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(truth(), 0)));
      c.result({ aircraft: k + 1, t_us: a, s_km: distance(a * 1e-6) / 1000 });
    }, 'pri');
    const newB = c.button(S.fresh, () => { targets = makeTargets(); tE.clear(); });
    c.panel(c.group('', tSel.el, bSel.el), c.group('', tE.el, c.acts(recB, newB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.s, cell: (r) => c.n(distance(r.t * 1e-6) / 1000, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, мкс', 't, µs'), yLabel: c.t('s, км', 's, km'), x: [0, 1000], y: [0, 150], legend: true });
    chart.add({ name: 's = ct/2', color: '#adb5bd', points: [[0, 0], [1000, 150]], dash: [5, 4] });
    const pts = chart.add({ name: c.t('өлшеу', 'measured'), color: '#2f6fdf', points: [], dots: true });

    const at = (tg: Target) => { const b = (tg.bearing * Math.PI) / 180, r = (R * tg.s) / (KM * 1000); return { x: CX + r * Math.sin(b), y: CY - r * Math.cos(b), b }; };
    c.loop((dt, t) => {
      const tg = targets[k], goal = (tg.bearing * Math.PI) / 180;
      let d = goal - aim; d = Math.atan2(Math.sin(d), Math.cos(d));
      aim += d * Math.min(1, dt * 3);
      beam = (beam + dt * Math.PI / 2) % (2 * Math.PI);
      st.begin();
      // plan display: range rings every 25 km, the sweep, blips that fade after the beam passes
      radarScreen(ctx, CX, CY, R, 6, (q) => `${q * 25}`);
      radarSweep(ctx, CX, CY, R, beam);
      targets.forEach((g, i) => {
        const p = at(g), since = ((beam - p.b) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), glow = Math.exp(-since * 0.7);
        ctx.globalAlpha = 0.25 + 0.75 * glow; aircraft(ctx, p.x, p.y, p.b + Math.PI / 2, 9, D.green); ctx.globalAlpha = 1;
        kit.txt(ctx, String(i + 1), p.x + 12, p.y - 10, { size: 11, weight: 700, color: i === k ? D.red : '#3b6b3f' });
        if (i === k) kit.circle(ctx, p.x, p.y, 14, 'rgba(0,0,0,0)', D.red, 1.5);
      });
      kit.line(ctx, CX, CY, CX + R * Math.sin(aim), CY - R * Math.cos(aim), D.red, 1.5, [6, 4]);
      kit.txt(ctx, `${S.ppi}, ${km}`, CX, 26, { size: 12, weight: 600, color: D.mute });
      // range display: the outgoing pulse at t = 0 and the echo of the target the aerial points at
      const te = truth(), span = 10 * tb, w = 0.06 * tb, hE = echoHeight(tg.s, tg.sigma), lock = Math.abs(d) < 0.05;
      scopeScreen(ctx, SC, `${S.ascope}: ${tb} ${pu('usdiv', c.lang)}`);
      L.denseTrace(ctx, SC, (u) => {
        const tm = u * span, g = (x: number) => Math.exp(-0.5 * ((tm - x) / w) ** 2);
        const grass = 0.08 * (1 + Math.sin(tm * 0.91 + t * 37) * Math.sin(tm * 0.37 - t * 23));
        return -2.5 + 4.3 * g(0.5) + (lock ? hE * g(te) : 0) + grass;
      }, '#2b8a3e', 1600, 1.6);
      if (lock && te <= span) cap(ctx, S.echo, SC.x + (te / span) * SC.w, SC.y + 12, D.green, 11, 600);
      cap(ctx, S.pulse, SC.x + 30, SC.y + 12, D.ink, 11);
      // the aerial and the radar's data
      const ax = 520, ay = 380;
      kit.box(ctx, ax - 8, ay, 16, 50, D.metalDark, null, 2); kit.box(ctx, ax - 40, ay + 46, 80, 10, D.metal, D.line, 2);
      const sw = Math.cos(aim) * 34;
      ctx.fillStyle = '#dfe2e8'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(ax, ay - 14, Math.max(4, Math.abs(sw)), 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      kit.txt(ctx, S.aim, ax, ay + 70, { size: 11, color: D.mute });
      kit.txt(ctx, `τ = ${PULSE * 1e6} ${us}`, 620, 330, { size: 13, align: 'left' });
      kit.txt(ctx, `F = ${PRF} ${L.u('Hz', c.lang)}`, 620, 356, { size: 13, align: 'left' });
      kit.txt(ctx, `c = 3·10⁸ ${L.u('ms1', c.lang)}`, 620, 382, { size: 13, align: 'left' });
      kit.txt(ctx, c.t(`Ең кіші қашықтық ${c.n(minRange(), 0)} м, ең үлкені ${c.n(maxRange() / 1000, 0)} км`, `Shortest range ${c.n(minRange(), 0)} m, longest ${c.n(maxRange() / 1000, 0)} km`), 620, 408, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, `${c.t('Бағыт', 'Bearing')}: ${tg.bearing}°`, 620, 434, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Антеннаны ұшаққа бағыттап, жаңғырықтың кешігуін қашықтық индикаторынан оқыңыз.', 'Point the aerial at an aircraft and read the delay of the echo on the range display.'));
  },
});
