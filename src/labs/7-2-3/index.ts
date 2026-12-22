/** 7.2-3 Finding the scale division of an instrument from its dial. */
import * as kit from '../../kit';
import { GAUGES, division, pointerOn, same } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әртүрлі өлшеу құралдарының бөлік құнын анықтауды және көрсетуін оқуды үйрену.',
    equipment: ['Амперметр, вольтметр, манометр, спидометр, тұрмыстық таразы шкалалары'],
    theory: [
      'Бөлік құнын табу үшін шкаладағы көршілес екі санды $a_1$ және $a_2$ алып, олардың айырмасын арасындағы бөліктер санына $n$ бөледі: $$c = {a_2 - a_1}/n$$',
      'Көрсету: $a = a_1 + k·c$, мұндағы $a_1$ — тілшеге дейінгі соңғы сан, $k$ — одан тілшеге дейінгі бөліктер саны.',
    ],
    steps: [
      'Шкаладан көршілес екі санды тауып, арасындағы бөліктерді санаңыз.',
      'Бөлік құнын $c$ есептеп, жазыңыз.',
      'Тілшенің көрсетуін жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз. «Жаңа құрал» арқылы кемінде бес шкаламен жұмыс істеңіз.',
    ],
    questions: [
      'Бөліктер саны көп болса, бөлік құны қалай өзгереді?',
      'Шкаласы бірдей, бірақ бөлік құны әртүрлі екі құралдың қайсысы дәлірек?',
      'Неге алдымен бөлік құнын анықтап, содан кейін ғана көрсетуді оқиды?',
    ],
  },
  en: {
    aim: 'To learn to find the scale division of different instruments and to read them.',
    equipment: ['Dials of an ammeter, a voltmeter, a pressure gauge, a speedometer and a kitchen scale'],
    theory: [
      'To find the scale division, take two neighbouring numbers $a_1$ and $a_2$ and divide their difference by the number of divisions $n$ between them: $$c = {a_2 - a_1}/n$$',
      'The reading is $a = a_1 + k·c$, where $a_1$ is the last number before the pointer and $k$ is the number of divisions from it to the pointer.',
    ],
    steps: [
      'Find two neighbouring numbers on the dial and count the divisions between them.',
      'Work out the scale division $c$ and enter it.',
      'Enter the pointer’s reading.',
      'Press "Record in the table". Use "New instrument" to work with at least five dials.',
    ],
    questions: [
      'If there are more divisions, how does the scale division change?',
      'Two instruments have the same range but different divisions. Which is more precise?',
      'Why do you find the division first and only then read the pointer?',
    ],
  },
};

const W = 900, H = 380;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тілшесі бар өлшеу құралының шкаласы', cB: 'Бөлік құны c', rB: 'Көрсетуі', newB: 'Жаңа құрал', need: 'Екі мәнді де жазыңыз.', ok: 'Дұрыс!', bad: (cv: string, rv: string) => `Қате: c = ${cv}, көрсету ${rv}.`, col: { n: '№', i: 'Құрал', ab: 'a₁ … a₂', nn: 'n', c: 'c (сіздікі)', r: 'Көрсету', ch: 'Тексеру' } },
      { scene: 'Dial of a measuring instrument with a pointer', cB: 'Scale division c', rB: 'Reading', newB: 'New instrument', need: 'Enter both values.', ok: 'Correct!', bad: (cv: string, rv: string) => `Not quite: c = ${cv}, reading ${rv}.`, col: { n: 'No.', i: 'Instrument', ab: 'a₁ … a₂', nn: 'n', c: 'c (yours)', r: 'Reading', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx;
    let g = GAUGES[0], o = g.options[0], v = 0, shownV = 0;
    const unit = () => (c.lang === 'kk' ? g.unitKk : g.unitEn);
    const dig = (x: number) => (Number.isInteger(Number(x.toFixed(6))) ? 0 : Number((x * 10).toFixed(6)) % 1 === 0 ? 1 : 2);
    const cB = c.entry({ label: S.cB, unit: '' }), rB = c.entry({ label: S.rB, unit: '' });
    const pick = () => {
      g = GAUGES[Math.floor(Math.random() * GAUGES.length)];
      o = g.options[Math.floor(Math.random() * g.options.length)];
      v = pointerOn(o.major, o.n, o.to, Math.random());
      for (const b of [cB, rB]) { (b.el.querySelector('.kit-unit') as HTMLElement).textContent = unit(); b.clear(); }
    };
    pick(); shownV = 0;
    const newB = c.button(S.newB, pick);
    type Row = { name: string; major: number; n: number; cIn: number; r: number; ok: boolean; u: string };
    const recB = c.button(c.w.record, () => {
      const ci = cB.read(), ri = rB.read();
      if (ci === null || ri === null) { c.msg.say(S.need); return; }
      const cv = division(o.major, o.n), ok = same(ci, cv) && same(ri, v);
      table.add({ name: g[c.lang], major: o.major, n: o.n, cIn: ci, r: ri, ok, u: unit() });
      c.msg.say(ok ? S.ok : S.bad(`${c.n(cv, dig(cv))} ${unit()}`, `${c.n(v, dig(cv))} ${unit()}`));
      c.result({ instrument: g.id, c: ci, reading: ri });
    }, 'pri');
    c.panel(c.group('', c.acts(newB)), c.group('', cB.el, rB.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.i, cell: (r) => r.name },
      { head: S.col.ab, cell: (r) => `${c.n(r.major, dig(r.major))} … ${c.n(2 * r.major, dig(r.major))}` },
      { head: S.col.nn, cell: (r) => String(r.n) },
      { head: S.col.c, cell: (r) => `${c.n(r.cIn, dig(r.cIn))} ${r.u}` },
      { head: S.col.r, cell: (r) => `${c.n(r.r, dig(r.r))} ${r.u}` },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const D = kit.COL;
    c.view3d(() => ({ id: g.id, o, v: shownV, unit: unit(), name: g[c.lang] }));
    c.loop((dt) => {
      shownV += (v - shownV) * Math.min(1, dt * 6);
      st.begin();
      const x = 450, y = 300, R = 240, a0 = -Math.PI * 0.8, a1 = -Math.PI * 0.2;
      ctx.fillStyle = '#fff'; ctx.strokeStyle = D.line; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x - R - 20, y + 30); ctx.lineTo(x - R - 20, y - 40); ctx.arc(x, y, R + 20, Math.PI + 0.17, -0.17); ctx.lineTo(x + R + 20, y + 30); ctx.closePath(); ctx.fill(); ctx.stroke();
      const cv = division(o.major, o.n), steps = Math.round(o.to / cv);
      const ang = (val: number) => a0 + (a1 - a0) * (val / o.to);
      ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, R - 30, a0, a1); ctx.stroke();
      for (let k = 0; k <= steps; k++) {
        const val = k * cv, a = ang(val);
        const maj = Math.abs(val / o.major - Math.round(val / o.major)) < 1e-6;
        const L = maj ? 22 : 11;
        kit.line(ctx, x + (R - 30) * Math.cos(a), y + (R - 30) * Math.sin(a), x + (R - 30 + L) * Math.cos(a), y + (R - 30 + L) * Math.sin(a), D.ink, maj ? 2 : 1.2);
        if (maj) kit.txt(ctx, c.n(val, dig(o.major)), x + (R - 52) * Math.cos(a), y + (R - 52) * Math.sin(a), { size: 15, weight: 600 });
      }
      kit.txt(ctx, unit(), x, y - 80, { size: 22, weight: 600, color: D.mute });
      kit.txt(ctx, g[c.lang], x, y - 50, { size: 14, color: D.mute });
      const a = ang(shownV);
      kit.line(ctx, x, y, x + (R - 10) * Math.cos(a), y + (R - 10) * Math.sin(a), D.red, 2.5);
      kit.circle(ctx, x, y, 9, D.line, null);
    });
    c.msg.say(c.t('Шкаланы қарап, бөлік құны мен көрсетуді жазыңыз.', 'Study the dial, then enter the division and the reading.'));
  },
});
