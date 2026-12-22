/** 7.4-2 Measuring mass with a lever balance and an electronic balance. */
import * as kit from '../../kit';
import { WEIGHTS, total, tilt, balanced, display } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Иінтіректі (тұтқалы) және электрондық таразымен дененің массасын өлшеуді үйрену.',
    equipment: ['Иінтіректі таразы', 'Гірлер жиыны: $100$ г-нан $100$ мг-ға дейін', 'Электрондық таразы', 'Стақан, құм', 'Массасы белгісіз денелер'],
    theory: [
      'Иінтіректі таразыда дененің массасы гірлердің массасымен салыстырылады. Иінтірек түзу тұрғанда: $$m_"дене" = m_"гірлер"$$',
      'Денені сол табаққа, гірлерді оң табаққа қояды. Ең үлкен гірден бастап, кішілеріне көшеді.',
      'Электрондық таразыдағы «Тара» батырмасы ыдыстың массасын шегереді: $$m = m_"жалпы" - m_"ыдыс"$$',
    ],
    steps: [
      'Иінтіректі таразы: гірлер жиынынан гірді басып, оң табаққа қойыңыз. Табақтағы гірді басса, ол қайтып алынады.',
      'Иінтірек түзу тұрғанша гірлерді іріктеңіз. Гірлердің массасын қосып, дененің массасын жазыңыз.',
      'Электрондық таразы: бос стақанды қойып, «Тара» батырмасын басыңыз, сосын құм салып, құмның массасын оқыңыз.',
      'Әр өлшеуді кестеге жазыңыз.',
    ],
    questions: [
      'Неге гірлерді үлкенінен бастап қояды?',
      'Иінтіректі таразының дәлдігі неге тең болды?',
      'Электрондық таразыдағы «Тара» батырмасы не үшін керек?',
    ],
  },
  en: {
    aim: 'To learn to measure the mass of a body with a lever balance and an electronic balance.',
    equipment: ['Lever balance', 'Set of weights from $100$ g down to $100$ mg', 'Electronic balance', 'A beaker, sand', 'Bodies of unknown mass'],
    theory: [
      'A lever balance compares the mass of the body with the mass of the weights. When the beam is level: $$m_"body" = m_"weights"$$',
      'The body goes on the left pan and the weights on the right. Start with the largest weight and work down.',
      'The "Tare" button of an electronic balance subtracts the mass of the container: $$m = m_"total" - m_"container"$$',
    ],
    steps: [
      'Lever balance: click a weight in the box to put it on the right pan. Click a weight on the pan to take it back.',
      'Choose weights until the beam is level. Add up the weights and enter the mass of the body.',
      'Electronic balance: put the empty beaker on, press "Tare", pour in the sand and read the mass of the sand.',
      'Record every measurement in the table.',
    ],
    questions: [
      'Why do you start with the largest weight?',
      'How precise was the lever balance?',
      'What is the "Tare" button for?',
    ],
  },
};

type Mode = 'lever' | 'digital';
const W = 900, H = 400;
const BODIES = [{ kk: 'алма', en: 'apple', col: '#e03131' }, { kk: 'тас', en: 'stone', col: '#868e96' }, { kk: 'бөрене', en: 'wooden block', col: '#d9a066' }, { kk: 'кілт', en: 'key', col: '#fab005' }];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Иінтіректі таразы мен гірлер жиыны немесе электрондық таразы', mode: 'Таразы', lever: 'иінтіректі', digital: 'электрондық', newB: 'Жаңа дене', tare: 'Тара', pour: 'Құм салу', beaker: 'Стақанды қою', m: 'Масса m', need: 'Массаны жазыңыз.', level: 'Иінтірек түзу тұр: гірлерді қосыңыз.', notLevel: 'Иінтірек әлі түзу емес.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрысы ${v} г.`, box: 'Гірлер жиыны', sum: 'Табақтағы гірлер', col: { n: '№', w: 'Таразы', o: 'Дене', m: 'm, г', ch: 'Тексеру' }, sand: 'құм', noTare: 'Алдымен бос стақанды қойып, «Тара» батырмасын басыңыз.' },
      { scene: 'A lever balance with a box of weights, or an electronic balance', mode: 'Balance', lever: 'lever', digital: 'electronic', newB: 'New body', tare: 'Tare', pour: 'Pour sand', beaker: 'Put the beaker on', m: 'Mass m', need: 'Enter the mass.', level: 'The beam is level: add up the weights.', notLevel: 'The beam is not level yet.', ok: 'Correct!', bad: (v: string) => `Wrong. It is ${v} g.`, box: 'Box of weights', sum: 'Weights on the pan', col: { n: 'No.', w: 'Balance', o: 'Body', m: 'm, g', ch: 'Check' }, sand: 'sand', noTare: 'Put the empty beaker on and press "Tare" first.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'lever', body = 0, mBody = 0, pan: number[] = [], ang = 0;
    let beakerOn = false, tareV = 0, sand = 0, sandTarget = 0, mBeaker = 0;
    const free = () => WEIGHTS.map((w, i) => i).filter((i) => !pan.includes(i));
    const fresh = () => {
      body = Math.floor(Math.random() * BODIES.length); mBody = kit.rand(12, 190, 0.1); pan = [];
      beakerOn = false; tareV = 0; sand = 0; sandTarget = 0; mBeaker = kit.rand(48, 95, 0.1); mE.clear();
    };
    const modeS = c.select<Mode>({ label: S.mode, options: [{ value: 'lever', text: S.lever }, { value: 'digital', text: S.digital }], value: mode, onChange: (a) => { mode = a; fresh(); sync(); } });
    const newB = c.button(S.newB, fresh);
    const bB = c.button(S.beaker, () => { beakerOn = true; });
    const tB = c.button(S.tare, () => { tareV = beakerOn ? mBeaker + sand : 0; });
    const pB = c.button(S.pour, () => { if (!beakerOn || tareV === 0) { c.msg.say(S.noTare); return; } sandTarget = kit.rand(20, 120, 0.1); });
    const mE = c.entry({ label: S.m, unit: c.t('г', 'g') });
    type Row = { mode: Mode; o: string; m: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = mE.read();
      if (a === null) { c.msg.say(S.need); return; }
      if (mode === 'lever' && !balanced(mBody, total(pan.map((i) => WEIGHTS[i])))) { c.msg.say(S.notLevel); return; }
      const right = mode === 'lever' ? mBody : sandTarget;
      const ok = Math.abs(a - right) < 0.051 + kit.slack(right) && (mode === 'lever' || tareV > 0);
      table.add({ mode, o: mode === 'lever' ? BODIES[body][c.lang] : S.sand, m: a, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(right, 1)));
      c.result({ balance: mode, m_g: a });
    }, 'pri');
    c.panel(c.group('', modeS.el, c.acts(newB, bB, tB, pB)), c.group('', mE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.w, cell: (r) => (r.mode === 'lever' ? S.lever : S.digital) },
      { head: S.col.o, cell: (r) => r.o },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    function sync() { for (const b of [bB, tB, pB]) b.style.display = mode === 'lever' ? 'none' : ''; }
    fresh(); sync();

    // geometry of the weights box and the pan
    const BOX = { x: 600, y: 60, w: 280, h: 300 };
    const slot = (i: number): [number, number] => [BOX.x + 30 + (i % 4) * 66, BOX.y + 50 + Math.floor(i / 4) * 64];
    const PIV = { x: 300, y: 120 }, ARM = 160;
    const panPos = (side: -1 | 1): [number, number] => {
      const a = (ang * Math.PI) / 180;
      return [PIV.x + side * ARM * Math.cos(a), PIV.y + side * -ARM * Math.sin(a) + 110];
    };
    const wSize = (w: number) => (w >= 1 ? 10 + Math.cbrt(w) * 6 : 9);
    const drawWeight = (w: number, x: number, y: number) => {
      if (w >= 1) {
        const r = wSize(w);
        kit.box(ctx, x - r * 0.7, y - r * 1.4, r * 1.4, r * 1.4, '#d4a64a', '#8a6a1e', 3);
        kit.box(ctx, x - r * 0.3, y - r * 1.4 - 6, r * 0.6, 7, '#d4a64a', '#8a6a1e', 2);
        kit.txt(ctx, `${w}${c.t('г', 'g')}`, x, y - r * 0.7, { size: 9, color: '#5c4510' });
      } else {
        kit.box(ctx, x - 12, y - 10, 24, 10, '#dee2e6', '#868e96', 1);
        kit.txt(ctx, `${Math.round(w * 1000)}`, x, y - 5, { size: 8, color: '#495057' });
      }
    };
    st.canvas.addEventListener('click', (e) => {
      if (mode !== 'lever') return;
      const [x, y] = st.point(e);
      for (const i of free()) { const [sx, sy] = slot(i); if (Math.abs(x - sx) < 28 && y > sy - 40 && y < sy + 8) { pan.push(i); pan.sort((a, b) => a - b); return; } }
      const [px, py] = panPos(1);
      if (Math.abs(x - px) < 75 && y > py - 70 && y < py + 10 && pan.length) {
        // take back the weight nearest to the click
        let best = -1, bd = 1e9;
        pan.forEach((i, k) => { const wx = px - 55 + (k % 6) * 22; const d = Math.abs(wx - x); if (d < bd) { bd = d; best = k; } });
        pan.splice(best, 1);
      }
    });
    c.view3d(() => ({ mode, body, m: mBody, pan, ang, beakerOn, tareV, sand, mb: mBeaker, name: BODIES[body][c.lang], put: (i: number) => { if (mode === 'lever' && !pan.includes(i)) { pan.push(i); pan.sort((a, b) => a - b); } }, take: (i: number) => { const j = pan.indexOf(i); if (j >= 0) pan.splice(j, 1); } }));
    c.loop((dt) => {
      st.begin();
      if (mode === 'lever') {
        const R = total(pan.map((i) => WEIGHTS[i]));
        ang += (tilt(mBody, R) - ang) * Math.min(1, dt * 4);
        // stand and beam
        kit.box(ctx, PIV.x - 70, 330, 140, 16, '#ced4da', D.metalDark, 4);
        kit.box(ctx, PIV.x - 8, PIV.y, 16, 212, '#dee2e6', D.metalDark, 3);
        const a = (ang * Math.PI) / 180;
        ctx.save(); ctx.translate(PIV.x, PIV.y); ctx.rotate(-a);
        kit.box(ctx, -ARM - 6, -5, 2 * ARM + 12, 10, '#adb5bd', D.metalDark, 4);
        kit.line(ctx, 0, 0, 0, 60, D.red, 2); // pointer
        ctx.restore();
        kit.circle(ctx, PIV.x, PIV.y, 6, D.metalDark, null);
        // scale for the pointer
        for (let k = -5; k <= 5; k++) kit.line(ctx, PIV.x + k * 6, PIV.y + 66, PIV.x + k * 6, PIV.y + (k ? 72 : 76), D.mute, 1);
        // pans hanging from the ends
        for (const side of [-1, 1] as const) {
          const [px, py] = panPos(side);
          const ex = PIV.x + side * ARM * Math.cos(a), ey = PIV.y - side * ARM * Math.sin(a);
          kit.line(ctx, ex, ey, px - 50, py, '#868e96', 1); kit.line(ctx, ex, ey, px + 50, py, '#868e96', 1);
          ctx.fillStyle = '#e9ecef'; ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.ellipse(px, py, 62, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (side === -1) {
            const b = BODIES[body];
            if (body === 0) kit.circle(ctx, px, py - 22, 20, b.col, '#a61e1e');
            else if (body === 1) { ctx.fillStyle = b.col; ctx.beginPath(); ctx.ellipse(px, py - 16, 28, 16, 0, 0, Math.PI * 2); ctx.fill(); }
            else if (body === 2) kit.box(ctx, px - 30, py - 30, 60, 26, b.col, '#8a5a2b', 3);
            else { kit.circle(ctx, px - 14, py - 12, 9, b.col, '#a87f00'); kit.box(ctx, px - 6, py - 15, 34, 6, b.col, '#a87f00', 2); }
          } else pan.forEach((i, k) => drawWeight(WEIGHTS[i], px - 55 + (k % 6) * 22, py - 4 - Math.floor(k / 6) * 26));
        }
        // box of weights
        kit.box(ctx, BOX.x, BOX.y, BOX.w, BOX.h, '#f8f1e4', '#b08850', 8);
        kit.txt(ctx, S.box, BOX.x + BOX.w / 2, BOX.y - 14, { size: 13, weight: 600 });
        for (const i of free()) { const [sx, sy] = slot(i); drawWeight(WEIGHTS[i], sx, sy); }
        kit.txt(ctx, `${S.sum}: ${pan.map((i) => (WEIGHTS[i] >= 1 ? `${WEIGHTS[i]} ${c.t('г', 'g')}` : `${Math.round(WEIGHTS[i] * 1000)} ${c.t('мг', 'mg')}`)).join(' + ') || '—'}`, 20, H - 16, { align: 'left', size: 12, color: D.mute });
        if (balanced(mBody, R)) kit.txt(ctx, S.level, 20, 22, { align: 'left', size: 13, color: '#2b8a3e', weight: 600 });
      } else {
        sand += (sandTarget - sand) * Math.min(1, dt * 2);
        const X = 380, Y = 300;
        kit.box(ctx, X - 150, Y, 300, 34, '#e9ecef', D.metalDark, 8);
        kit.box(ctx, X - 110, Y - 8, 220, 10, '#ced4da', D.metalDark, 3);
        const gross = beakerOn ? mBeaker + sand : 0;
        kit.box(ctx, X - 60, Y + 40, 120, 32, '#1b1e23', '#1b1e23', 5);
        kit.txt(ctx, `${c.n(display(gross, tareV), 1)} ${c.t('г', 'g')}`, X, Y + 56, { size: 18, weight: 600, color: '#69db7c' });
        if (tareV > 0) kit.txt(ctx, 'TARE', X + 90, Y + 56, { size: 10, color: D.mute });
        if (beakerOn) {
          ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(X - 45, Y - 128, 90, 120);
          if (sand > 0.05) { const h = (sand / 130) * 110; ctx.fillStyle = '#e9c46a'; ctx.fillRect(X - 44, Y - 9 - h, 88, h); }
          ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X - 45, Y - 128); ctx.lineTo(X - 45, Y - 8); ctx.lineTo(X + 45, Y - 8); ctx.lineTo(X + 45, Y - 128); ctx.stroke();
        }
      }
    });
    c.msg.say(c.t('Гірді басып, табаққа қойыңыз.', 'Click a weight to put it on the pan.'));
  },
});
