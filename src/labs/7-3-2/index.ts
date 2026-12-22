/** 7.3-2 Finding the speed of uniform motion with two light gates. */
import * as kit from '../../kit';
import { speed, timeFor, readTime } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Шардың бірқалыпты қозғалыс жылдамдығын анықтап, жүрілген жолдың уақытқа пропорционал екенін көрсету.',
    equipment: ['Горизонталь науа (2 м)', 'Шар', 'Екі фотодатчик және электрондық секундомер', 'Сызғыш'],
    theory: [
      'Бірқалыпты қозғалыста дене кез келген тең уақыт аралықтарында тең жолдар жүреді.',
      'Жылдамдық: $$v = s/t$$ мұндағы $s$ — датчиктер арасындағы қашықтық, $t$ — уақыт. ХБЖ-дағы бірлігі $1$ м/с.',
      'Бірқалыпты қозғалыста $s$ пен $t$ пропорционал: $s(t)$ графигі — басынан шығатын түзу.',
    ],
    steps: [
      'Шардың жылдамдығын (итеру күшін) таңдаңыз.',
      'Екінші датчикті $s$ қашықтыққа қойып, «Жіберу» батырмасын басыңыз. Секундомер уақытты $t$ көрсетеді.',
      'Қашықтықты өзгертіп, кемінде 4 өлшеу жасаңыз. Кестеде $v$ есептеледі.',
      'Графиктің түріне қарап, қозғалыс бірқалыпты ма, қорытынды жасаңыз.',
    ],
    questions: [
      'Әр түрлі $s$ үшін $v$ мәндері бірдей шықты ма? Неге?',
      '$s(t)$ графигі қандай сызық болды?',
      'Шарды қаттырақ итергенде график қалай өзгерді?',
    ],
  },
  en: {
    aim: 'To find the speed of a ball in uniform motion and show that the distance travelled is proportional to the time.',
    equipment: ['A horizontal channel (2 m)', 'A ball', 'Two light gates and an electronic stopwatch', 'A ruler'],
    theory: [
      'In uniform motion a body covers equal distances in any equal intervals of time.',
      'Speed: $$v = s/t$$ where $s$ is the distance between the gates and $t$ is the time. The SI unit is $1$ m/s.',
      'In uniform motion $s$ and $t$ are proportional: the $s(t)$ graph is a straight line through the origin.',
    ],
    steps: [
      'Choose how fast the ball goes (how hard it is pushed).',
      'Put the second gate at distance $s$ and press "Launch". The stopwatch shows the time $t$.',
      'Change the distance and make at least 4 measurements. The table works out $v$.',
      'Look at the graph and decide whether the motion is uniform.',
    ],
    questions: [
      'Were the values of $v$ the same for different $s$? Why?',
      'What kind of line was the $s(t)$ graph?',
      'How did the graph change when the ball was pushed harder?',
    ],
  },
};

const W = 900, H = 240, X0 = 70, PX = 370, Y = 150;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Науадағы шар, екі фотодатчик және секундомер', push: 'Шардың жылдамдығы', slow: 'баяу', mid: 'орташа', fast: 'жылдам', s: 'Датчиктер арасы s', go: 'Жіберу', col: { n: '№', s: 's, м', t: 't, с', v: 'v = s/t, м/с' }, chart: 'Жолдың уақытқа тәуелділігі', cx: 't, с', cy: 's, м', done: (t: string, v: string) => `t = ${t} с, v = ${v} м/с.` },
      { scene: 'A ball in a channel, two light gates and a stopwatch', push: 'Ball speed', slow: 'slow', mid: 'medium', fast: 'fast', s: 'Gap between gates s', go: 'Launch', col: { n: 'No.', s: 's, m', t: 't, s', v: 'v = s/t, m/s' }, chart: 'Distance against time', cx: 't, s', cy: 's, m', done: (t: string, v: string) => `t = ${t} s, v = ${v} m/s.` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const V = { slow: 0.25, mid: 0.45, fast: 0.7 } as const;
    type P = keyof typeof V;
    let p: P = 'mid', v: number = V.mid * kit.rand(0.92, 1.08, 0.001), s = 1, x = -0.15, running = false, tClock = 0, timing = false;
    const G1 = 0.2;
    const pS = c.select<P>({ label: S.push, options: [{ value: 'slow', text: S.slow }, { value: 'mid', text: S.mid }, { value: 'fast', text: S.fast }], value: p, onChange: (a) => { p = a; v = V[p] * kit.rand(0.92, 1.08, 0.001); } });
    const sS = c.slider({ label: S.s, unit: c.t('м', 'm'), min: 0.2, max: 1.6, step: 0.1, value: s, digits: 1, onInput: (a) => { s = a; } });
    const goB = c.button(S.go, () => { x = -0.15; tClock = 0; timing = false; running = true; sync(); }, 'pri');
    c.panel(c.group('', pS.el, sS.el, c.acts(goB)));
    type Row = { s: number; t: number; p: P };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => c.n(r.s, 1) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.v, cell: (r) => c.n(speed(r.s, r.t), 2) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: S.cx, yLabel: S.cy, x: [0, 8], y: [0, 1.8], autoX: true, legend: true });
    const ser: Partial<Record<P, kit.Series>> = {};
    chart.draw();
    function sync() { pS.setDisabled(running); sS.setDisabled(running); goB.disabled = running; }

    c.view3d(() => ({ p, s, x, v, t: tClock, running, timing }));
    c.loop((dt) => {
      if (running) {
        const nx = x + v * dt;
        if (!timing && x < G1 && nx >= G1) { timing = true; tClock = (nx - G1) / v; }
        else if (timing) tClock += dt;
        if (timing && nx >= G1 + s) {
          const tt = readTime(timeFor(s, v));
          tClock = tt; timing = false;
          table.add({ s, t: tt, p });
          const name = p === 'slow' ? S.slow : p === 'mid' ? S.mid : S.fast;
          const se = ser[p] ?? (ser[p] = chart.add({ name, color: p === 'slow' ? '#2b8a3e' : p === 'mid' ? D.ac : '#d9480f', points: [], dots: true }));
          se.points.push([tt, s]); se.points.sort((a, b) => a[0] - b[0]); chart.draw();
          c.msg.say(S.done(c.n(tt, 2), c.n(speed(s, tt), 2)));
          c.result({ s_m: s, t_s: tt });
        }
        x = nx;
        if (x > 2.05) { running = false; sync(); }
      }
      st.begin();
      // channel
      kit.box(ctx, X0 - 10, Y + 12, 2 * PX + 20, 14, '#d8dbe1', D.metalDark, 2);
      kit.scale(ctx, { x: X0, y: Y + 26, from: 0, to: 2, px: PX, minor: 0.05, major: 0.5, side: -1, tick: 10, size: 12, fmt: (a) => c.n(a, 1) });
      // gates
      for (const [g, lab] of [[G1, '1'], [G1 + s, '2']] as const) {
        const X = X0 + g * PX;
        kit.box(ctx, X - 6, Y - 70, 12, 82, '#495057', '#212529', 2);
        ctx.strokeStyle = 'rgba(224,49,49,0.6)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X, Y - 60); ctx.lineTo(X, Y + 10); ctx.stroke(); ctx.setLineDash([]);
        kit.txt(ctx, lab, X, Y - 80, { size: 12, weight: 600 });
      }
      // gap marker
      kit.line(ctx, X0 + G1 * PX, Y - 92, X0 + (G1 + s) * PX, Y - 92, D.ac, 1.2);
      kit.txt(ctx, `s = ${c.n(s, 1)} ${c.t('м', 'm')}`, X0 + (G1 + s / 2) * PX, Y - 102, { size: 12, color: D.ac, bg: '#fff' });
      // ball
      if (x > -0.1 && x < 2.05) kit.circle(ctx, X0 + x * PX, Y, 12, '#868e96', '#495057');
      // stopwatch display
      kit.box(ctx, W - 190, 12, 170, 44, '#1b1e23', '#1b1e23', 6);
      kit.txt(ctx, `${c.n(tClock, 2)} ${c.t('с', 's')}`, W - 105, 35, { size: 22, weight: 600, color: '#69db7c' });
    });
    c.msg.say(c.t('Датчиктер арасын қойып, «Жіберу» батырмасын басыңыз.', 'Set the gap between the gates and press "Launch".'));
  },
});
