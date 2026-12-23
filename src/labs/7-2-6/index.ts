/** 7.2-6 Measuring with a vernier caliper and a micrometer. */
import * as kit from '../../kit';
import { TOOLS, caliperParts, micrometerParts, readingOk, vernierLine, type Tool } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Штангенциркуль мен микрометрдің шкалаларын оқуды үйреніп, денелердің өлшемін $0,1$ мм және $0,01$ мм дәлдікпен өлшеу.',
    equipment: ['Штангенциркуль (нониус бойынша дәлдігі $0,1$ мм)', 'Микрометр (дәлдігі $0,01$ мм)', 'Өлшенетін денелер: білеуше, шайба, түтік, сым, қағаз, монета'],
    theory: [
      'Штангенциркульде негізгі шкала (мм) мен нониус бар. Нониустың 10 бөлігі $9$ мм-ге тең, сондықтан бір бөлігі $0,9$ мм. Нәтиже: $$L = N + k·0,1 "мм"$$ мұндағы $N$ — нониус нөлінің сол жағындағы бүтін миллиметрлер, $k$ — негізгі шкаланың бір сызығымен дәл келген нониус сызығының нөмірі.',
      'Микрометрде гильзадағы шкала $0,5$ мм сайын белгіленген, барабанда $50$ бөлік бар, бір айналым $0,5$ мм. Нәтиже: $$L = S + k·0,01 "мм"$$ мұндағы $S$ — барабан жиегінің сол жағындағы гильза көрсетуі, $k$ — барабанның гильза сызығымен дәл келген бөлігі.',
    ],
    steps: [
      'Құралды таңдаңыз. Дене құралдың тістерінің арасына қысылады.',
      'Ұлғайтқыштан бүтін бөлікті ($N$ немесе $S$) табыңыз.',
      'Дәл келген сызықтың нөмірін $k$ табыңыз да, $L$ мәнін есептеп жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз. Әр құралмен кемінде үш дене өлшеңіз.',
    ],
    questions: [
      'Неге нониус бөлігі негізгі шкала бөлігінен сәл қысқа жасалады?',
      'Сымның диаметрін өлшеуге қай құрал жарайды? Неге?',
      'Қарапайым сызғыштың, штангенциркульдің және микрометрдің дәлдігін салыстырыңыз.',
    ],
  },
  en: {
    aim: 'To learn to read a vernier caliper and a micrometer and to measure sizes to $0.1$ mm and $0.01$ mm.',
    equipment: ['Vernier caliper (reads to $0.1$ mm)', 'Micrometer (reads to $0.01$ mm)', 'Objects: a block, a washer, a tube, a wire, paper, a coin'],
    theory: [
      'A caliper has a main scale in millimetres and a vernier. Ten vernier divisions cover $9$ mm, so each is $0.9$ mm. The result: $$L = N + k·0.1 "mm"$$ where $N$ is the whole millimetres to the left of the vernier zero and $k$ is the number of the vernier line that lines up exactly with a main-scale line.',
      'A micrometer sleeve is marked every $0.5$ mm; the thimble has $50$ divisions and one turn moves $0.5$ mm. The result: $$L = S + k·0.01 "mm"$$ where $S$ is the sleeve reading left of the thimble edge and $k$ is the thimble division on the sleeve line.',
    ],
    steps: [
      'Choose an instrument. The object is clamped between its jaws.',
      'Find the whole part ($N$ or $S$) in the magnifier.',
      'Find the number $k$ of the line that lines up, work out $L$ and enter it.',
      'Press "Record in the table". Measure at least three objects with each instrument.',
    ],
    questions: [
      'Why are vernier divisions made slightly shorter than main-scale divisions?',
      'Which instrument would you use for the diameter of a wire? Why?',
      'Compare how precise a ruler, a caliper and a micrometer are.',
    ],
  },
};

const W = 900, H = 440;
const OBJ: Record<Tool, { kk: string; en: string }[]> = {
  caliper: [{ kk: 'білеуше', en: 'block' }, { kk: 'шайба', en: 'washer' }, { kk: 'түтік', en: 'tube' }],
  micrometer: [{ kk: 'сым', en: 'wire' }, { kk: 'қағаз бумасы', en: 'paper stack' }, { kk: 'монета', en: 'coin' }],
};

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Дене қысылған штангенциркуль немесе микрометр және шкаланың ұлғайтылған көрінісі', tool: 'Құрал', cal: 'Штангенциркуль', mic: 'Микрометр', newB: 'Жаңа дене', hintOn: 'Дәл келген сызықты көрсету', hintOff: 'Көмекті жасыру', L: 'Өлшем L', need: 'L мәнін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрысы: ${v} мм.`, zoom: 'Ұлғайтқыш', col: { n: '№', t: 'Құрал', o: 'Дене', L: 'L, мм', ch: 'Тексеру' } },
      { scene: 'A vernier caliper or micrometer holding an object, with a magnified view of the scales', tool: 'Instrument', cal: 'Vernier caliper', mic: 'Micrometer', newB: 'New object', hintOn: 'Show the matching line', hintOff: 'Hide the hint', L: 'Size L', need: 'Enter L.', ok: 'Correct!', bad: (v: string) => `Wrong. It is ${v} mm.`, zoom: 'Magnifier', col: { n: 'No.', t: 'Instrument', o: 'Object', L: 'L, mm', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let tool: Tool = 'caliper', L = 0, obj = 0, shown = 0, hint = false;
    const fresh = () => {
      const T = TOOLS[tool];
      L = kit.rand(T.min, T.max, T.step);
      obj = Math.floor(Math.random() * 3);
      shown = Math.min(T.max + 4, L + 6);
      lB.clear();
    };
    const tS = c.select<Tool>({ label: S.tool, options: [{ value: 'caliper', text: S.cal }, { value: 'micrometer', text: S.mic }], value: tool, onChange: (v) => { tool = v; fresh(); } });
    const newB = c.button(S.newB, fresh);
    const hB = c.button(S.hintOn, () => { hint = !hint; hB.textContent = hint ? S.hintOff : S.hintOn; });
    const lB = c.entry({ label: S.L, unit: c.t('мм', 'mm') });
    type Row = { tool: Tool; obj: string; r: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = lB.read();
      if (v === null) { c.msg.say(S.need); return; }
      const ok = readingOk(tool, v, L), d = tool === 'caliper' ? 1 : 2;
      table.add({ tool, obj: OBJ[tool][obj][c.lang], r: v, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(L, d)));
      c.result({ instrument: tool, L_mm: v });
    }, 'pri');
    c.panel(c.group('', tS.el, c.acts(newB, hB)), c.group('', lB.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t, cell: (r) => (r.tool === 'caliper' ? S.cal : S.mic) },
      { head: S.col.o, cell: (r) => r.obj },
      { head: S.col.L, cell: (r) => c.n(r.r, r.tool === 'caliper' ? 1 : 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    fresh();

    // ---------- caliper ----------
    const X0 = 70, PX = 15, BT = 70, BB = 120;
    function caliper(x: number) {
      const xs = X0 + x * PX;
      // object between the jaws
      ctx.fillStyle = obj === 0 ? '#d9b27c' : obj === 1 ? '#b9bec7' : '#9fb7c9';
      ctx.fillRect(X0, 180, x * PX, 58);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.strokeRect(X0, 180, x * PX, 58);
      // beam
      kit.box(ctx, X0 - 40, BT, 760, BB - BT, '#eef0f3', D.metalDark, 2);
      kit.scale(ctx, { x: X0, y: BB, from: 0, to: 50, px: PX, minor: 1, major: 10, side: 1, tick: 16, size: 12, fmt: (v) => String(v / 10) });
      kit.txt(ctx, c.t('см', 'cm'), X0 + 50 * PX + 14, BT + 14, { size: 11, color: D.mute });
      // fixed jaw
      kit.box(ctx, X0 - 40, BB, 40, 140, '#dfe2e7', D.metalDark, 2);
      // slider with the vernier plate and the moving jaw
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 2; ctx.strokeRect(xs - 22, BT - 6, 186, BB - BT + 12);
      kit.box(ctx, xs - 22, BB, 186, 40, '#f7f7f9', D.metalDark, 2);
      kit.box(ctx, xs, BB + 40, 40, 100, '#dfe2e7', D.metalDark, 2);
      const { k } = caliperParts(L);
      for (let i = 0; i <= 10; i++) {
        const X = X0 + vernierLine(x, i) * PX, len = i % 5 === 0 ? 16 : 10;
        const hot = hint && i === k && Math.abs(x - L) < 1e-6;
        kit.line(ctx, X, BB, X, BB + len, hot ? D.red : D.ink, hot ? 2 : 1);
        if (i % 2 === 0) kit.txt(ctx, String(i), X, BB + 26, { size: 10, color: hot ? D.red : D.mute });
      }
    }

    // ---------- micrometer ----------
    const AN = 150, SL0 = 330, MP = 20, LINE = 120;
    function micrometer(x: number) {
      const face = AN + x * 8, xT = SL0 + x * MP;
      // frame
      ctx.strokeStyle = '#7d8592'; ctx.lineWidth = 16; ctx.beginPath();
      ctx.moveTo(AN - 18, LINE + 10); ctx.lineTo(AN - 18, LINE + 90); ctx.quadraticCurveTo(AN - 18, LINE + 124, AN + 24, LINE + 124);
      ctx.lineTo(SL0 - 30, LINE + 124); ctx.quadraticCurveTo(SL0 + 10, LINE + 124, SL0 + 10, LINE + 24); ctx.stroke();
      kit.box(ctx, AN - 36, LINE - 16, 36, 32, '#c9ccd3', D.metalDark, 2);
      // object
      ctx.fillStyle = obj === 0 ? '#c78b54' : obj === 1 ? '#f3f0e6' : '#d8b25a';
      ctx.fillRect(AN, LINE - 22, face - AN, 44); ctx.strokeStyle = D.line; ctx.lineWidth = 1; ctx.strokeRect(AN, LINE - 22, face - AN, 44);
      // spindle
      kit.box(ctx, face, LINE - 12, SL0 - face, 24, '#d8dbe1', D.metalDark, 1);
      // sleeve
      kit.box(ctx, SL0, LINE - 26, 22 * MP, 52, '#eceef1', D.metalDark, 2);
      kit.line(ctx, SL0, LINE, SL0 + 21 * MP, LINE, D.ink, 1.2);
      for (let m = 0; m <= 20; m++) {
        const X = SL0 + m * MP;
        kit.line(ctx, X, LINE, X, LINE - (m % 5 === 0 ? 16 : 11), D.ink, 1);
        if (m % 5 === 0) kit.txt(ctx, String(m), X, LINE - 22, { size: 11, color: D.mute });
        if (m < 20) kit.line(ctx, X + MP / 2, LINE, X + MP / 2, LINE + 9, D.ink, 1);
      }
      // thimble
      const TW = 120, TT = LINE - 70, TB = LINE + 70;
      const g = ctx.createLinearGradient(0, TT, 0, TB);
      g.addColorStop(0, '#c4c8cf'); g.addColorStop(0.5, '#f4f5f7'); g.addColorStop(1, '#c4c8cf');
      ctx.fillStyle = g; ctx.fillRect(xT, TT, TW, TB - TT);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1.5; ctx.strokeRect(xT, TT, TW, TB - TT);
      const turn = ((x % 0.5) + 0.5) % 0.5 / 0.01; // 0…50
      const { k } = micrometerParts(L);
      ctx.save(); ctx.beginPath(); ctx.rect(xT, TT + 2, TW, TB - TT - 4); ctx.clip();
      for (let j = Math.floor(turn) - 8; j <= Math.ceil(turn) + 8; j++) {
        const y = LINE + (turn - j) * 8, jj = ((j % 50) + 50) % 50;
        const hot = hint && jj === k && Math.abs(x - L) < 1e-6;
        kit.line(ctx, xT, y, xT + (jj % 5 === 0 ? 18 : 11), y, hot ? D.red : D.ink, hot ? 2 : 1);
        if (jj % 5 === 0) kit.txt(ctx, String(jj), xT + 30, y, { size: 10, color: hot ? D.red : D.mute });
      }
      ctx.restore();
      kit.box(ctx, xT + TW, LINE - 18, 50, 36, '#d0d3d9', D.metalDark, 3);
    }

    c.view3d(() => ({ tool, L, obj, shown, hint, name: OBJ[tool][obj][c.lang] }));
    c.loop((dt) => {
      if (shown > L) shown = Math.max(L, shown - dt * 8);
      st.begin();
      if (tool === 'caliper') {
        caliper(shown);
        const xs = X0 + shown * PX;
        kit.inset(ctx, [xs - 12, 98, 170, 60], [440, 282, 440, 150], () => caliper(shown), S.zoom);
      } else {
        micrometer(shown);
        const xT = SL0 + shown * MP;
        kit.inset(ctx, [xT - 110, LINE - 36, 200, 72], [300, 272, 560, 160], () => micrometer(shown), S.zoom);
      }
      kit.txt(ctx, `${tool === 'caliper' ? S.cal : S.mic}: ${OBJ[tool][obj][c.lang]}`, 16, 18, { align: 'left', size: 14, weight: 600 });
    });
    c.msg.say(c.t('Ұлғайтқышқа қарап, бүтін бөлікті және дәл келген сызықты табыңыз.', 'Use the magnifier: find the whole part and the line that matches.'));
  },
});
