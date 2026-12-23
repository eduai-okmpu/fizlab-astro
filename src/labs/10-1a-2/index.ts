/** 10.1A-2 Direct measurements (three edges on a ruler, mass on a balance) and the indirect measurement of density with its error. */
import * as kit from '../../kit';
import { BLOCKS, RULER, BALANCE, volume, massOf, density, densityRelError, densityAbsError } from './physics';
import { mark } from '../_lib/D-mech';
import { balance } from '../_lib/A-heat';
import { magnifier } from '../_lib/QA-E';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тура және жанама өлшеулердің айырмашылығын түсіну: білеушенің қырларын және массасын тура өлшеп, оның тығыздығын жанама жолмен анықтау және қателігін есептеу.',
    equipment: ['Миллиметрлік сызғыш (бөлік құны $1$ мм)', 'Электрондық таразы (дәлдігі $0,1$ г)', 'Ағаш, алюминий, жез білеушелер және органикалық шыны пластина'],
    theory: [
      'Тура өлшеуде шаманың мәнін аспаптан тікелей оқиды: сызғышпен ұзындықты, таразымен массаны. Жанама өлшеуде шаманы тура өлшенген шамалардан формула бойынша есептейді.',
      'Білеушенің көлемі мен тығыздығы — жанама шамалар: $$V = abc, ρ = m/V = m/{abc}$$',
      'Сызғыштың аспап қателігі бөлік құнының жартысына тең: $Δa = 0,5$ мм. Таразының қателігі $Δm = 0,1$ г.',
      'Көбейтінді мен бөліндінің салыстырмалы қателігі көбейткіштердің салыстырмалы қателіктерінің қосындысына тең: $$ε_ρ = {Δm}/m + {Δa}/a + {Δb}/b + {Δc}/c$$ Абсолют қателік $Δρ = ε_ρ ρ$.',
    ],
    steps: [
      'Білеушені таңдаңыз. Сызғыштан оның $a$, $b$, $c$ қырларын кезекпен өлшеңіз: білеушенің сол жақ шеті тұрған белгіні және оң жақ шетін ұлғайтқыштан оқып, айырмасын табыңыз.',
      'Таразыдан білеушенің массасын $m$ оқыңыз.',
      'Төрт тура өлшеудің нәтижесін енгізіп, кестеге жазыңыз. Кестеде $V$, $ρ$, $ε_ρ$ және $Δρ$ есептеледі.',
      'Барлық денелерді өлшеп, нәтижені $ρ = ρ̄ ± Δρ$ түрінде жазыңыз да, кестедегі тығыздықтармен салыстырыңыз.',
    ],
    questions: [
      'Бұл жұмыста қандай шамалар тура, қандайлары жанама өлшенді?',
      'Органикалық шыны пластинаның қай қыры тығыздықтың қателігіне ең үлкен үлес қосады? Неге?',
      'Тығыздықты дәлірек анықтау үшін қандай аспап қолданар едіңіз?',
      'Жанама өлшеудің салыстырмалы қателігі тура өлшеулердікінен неге үлкен?',
    ],
  },
  en: {
    aim: 'To understand the difference between direct and indirect measurements: measure the edges and the mass of a block directly, find its density indirectly and work out the error.',
    equipment: ['A millimetre ruler (division $1$ mm)', 'An electronic balance (accuracy $0.1$ g)', 'Pine, aluminium and brass blocks and an acrylic plate'],
    theory: [
      'In a direct measurement the value is read straight from an instrument: a length from a ruler, a mass from a balance. In an indirect measurement the quantity is calculated from directly measured ones by a formula.',
      'The volume and the density of a block are indirect quantities: $$V = abc, ρ = m/V = m/{abc}$$',
      'The instrument error of a ruler is half a division: $Δa = 0.5$ mm. The balance error is $Δm = 0.1$ g.',
      'The relative error of a product or a quotient is the sum of the relative errors of its factors: $$ε_ρ = {Δm}/m + {Δa}/a + {Δb}/b + {Δc}/c$$ The absolute error is $Δρ = ε_ρ ρ$.',
    ],
    steps: [
      'Choose a block. Measure its edges $a$, $b$, $c$ in turn on the ruler: read the mark at the left end of the block and at its right end in the magnifiers and subtract.',
      'Read the mass $m$ of the block on the balance.',
      'Enter the four direct measurements and record them. The table works out $V$, $ρ$, $ε_ρ$ and $Δρ$.',
      'Measure every body, write the result as $ρ = ρ̄ ± Δρ$ and compare with density tables.',
    ],
    questions: [
      'Which quantities were measured directly in this lab, and which indirectly?',
      'Which edge of the acrylic plate adds most to the error of the density? Why?',
      'Which instrument would you use to find the density more accurately?',
      'Why is the relative error of an indirect measurement larger than that of the direct ones?',
    ],
  },
};

const W = 900, H = 460, RX = 300, RY = 330, PXMM = 4, NAMES = ['a', 'b', 'c'] as const;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Білеуше, оның қыры жатқан миллиметрлік сызғыш, ұлғайтқыштар және электрондық таразы', body: 'Дене', edge: 'Өлшенетін қыр', mm: 'мм', g: 'г', m: 'Масса m', need: 'a, b, c және m енгізіңіз.', ok: 'Барлық өлшеу дұрыс!', bad: (s: string) => `Қате бар. Дұрысы: ${s}.`, left: 'Сол жақ шеті', right: 'Оң жақ шеті', col: { n: '№', b: 'Дене', a: 'a, мм', bb: 'b, мм', c: 'c, мм', m: 'm, г', V: 'V = abc, см³', r: 'ρ = m/V, кг/м³', e: 'ερ, %', d: 'Δρ, кг/м³', ch: 'Тексеру' }, direct: 'тура', indirect: 'жанама', start: 'Білеушені таңдап, оның қырларын сызғыштан өлшеңіз.' },
      { scene: 'A block, a millimetre ruler under one of its edges, magnifiers and an electronic balance', body: 'Body', edge: 'Edge to measure', mm: 'mm', g: 'g', m: 'Mass m', need: 'Enter a, b, c and m.', ok: 'All measurements are correct!', bad: (s: string) => `Some are wrong. Correct: ${s}.`, left: 'Left end', right: 'Right end', col: { n: 'No.', b: 'Body', a: 'a, mm', bb: 'b, mm', c: 'c, mm', m: 'm, g', V: 'V = abc, cm³', r: 'ρ = m/V, kg/m³', e: 'ερ, %', d: 'Δρ, kg/m³', ch: 'Check' }, direct: 'direct', indirect: 'indirect', start: 'Choose a block and measure its edges on the ruler.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let bi = 0, ei = 0, off = 10 * kit.rand(1, 4, 1);
    const blk = () => BLOCKS[bi];
    const edges = () => [blk().a, blk().b, blk().c];
    const mass = () => massOf(blk().a, blk().b, blk().c, blk().rho);
    const bS = c.select<string>({ label: S.body, options: BLOCKS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { bi = Number(v); off = 10 * kit.rand(1, 4, 1); for (const e of E) e.clear(); mE.clear(); } });
    const eS = c.select<string>({ label: S.edge, options: NAMES.map((x, i) => ({ value: String(i), text: x })), value: '0', onChange: (v) => { ei = Number(v); off = 10 * kit.rand(1, 4, 1); } });
    const E = NAMES.map((x) => c.entry({ label: x, unit: S.mm }));
    const mE = c.entry({ label: S.m, unit: S.g });
    type Row = { b: number; a: number; bb: number; c: number; m: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = E.map((e) => e.read()), m = mE.read();
      if (v.some((x) => x === null || x <= 0) || m === null || m <= 0) { c.msg.say(S.need); return; }
      const [a, b, cc] = v as number[], tr = edges();
      const ok = [a, b, cc].every((x, i) => Math.abs(x - tr[i]) <= RULER + 1e-9) && Math.abs(m - mass()) <= BALANCE / 2 + 1e-9 + kit.slack(mass());
      table.add({ b: bi, a, bb: b, c: cc, m, ok });
      c.msg.say(ok ? S.ok : S.bad(`a = ${tr[0]}, b = ${tr[1]}, c = ${tr[2]} ${S.mm}, m = ${c.n(mass(), 1)} ${S.g}`));
      c.result({ body: blk().id, a, b, c: cc, m, V: volume(a, b, cc), rho: density(m, volume(a, b, cc)), eps: densityRelError(m, a, b, cc) * 100 });
    }, 'pri');
    c.panel(c.group('', bS.el, eS.el), c.group('', ...E.map((e) => e.el), mE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => BLOCKS[r.b][c.lang] },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.bb, cell: (r) => c.n(r.bb, 0) },
      { head: S.col.c, cell: (r) => c.n(r.c, 0) },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.V, cell: (r) => c.n(volume(r.a, r.bb, r.c), 2) },
      { head: S.col.r, cell: (r) => c.n(density(r.m, volume(r.a, r.bb, r.c)), 0) },
      { head: S.col.e, cell: (r) => c.n(densityRelError(r.m, r.a, r.bb, r.c) * 100, 1) },
      { head: S.col.d, cell: (r) => c.n(densityAbsError(r.m, r.a, r.bb, r.c), 0) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);

    const rulerDraw = (k = 1) => {
      kit.box(ctx, RX - 12, RY, 140 * PXMM + 24, 34, '#f3e3b9', D.woodDark, 2);
      for (let i = 0; i <= 140; i++) {
        const x = RX + i * PXMM, L = i % 10 === 0 ? 13 : i % 5 === 0 ? 9 : 5;
        kit.line(ctx, x, RY, x, RY + L, D.ink, (i % 10 ? 0.7 : 1) / Math.max(1, k * 0.5));
        if (i % 10 === 0) kit.txt(ctx, String(i / 10), x, RY + (k > 1 ? 16 + 8 / k : 23), { size: k > 1 ? 16 / k : 10 });
      }
      kit.txt(ctx, c.t('см', 'cm'), RX + 140 * PXMM + 20, RY + 44, { size: 10, color: D.mute, align: 'right' });
    };
    const piece = () => {
      const len = edges()[ei], other = edges()[(ei + 2) % 3], x0 = RX + off * PXMM, hgt = Math.min(70, Math.max(14, other * 1.4));
      kit.box(ctx, x0, RY - hgt, len * PXMM, hgt, blk().color, D.line, 1);
      kit.line(ctx, x0, RY - hgt, x0, RY + 2, D.ink, 1); kit.line(ctx, x0 + len * PXMM, RY - hgt, x0 + len * PXMM, RY + 2, D.ink, 1);
      return x0;
    };
    c.view3d(() => ({ blk: blk(), ei, e: edges(), mass: mass() }));
    c.loop(() => {
      st.begin();
      // the block in perspective with its edges named
      const [a, b, cc] = edges(), k = 110 / Math.max(a, b * 0.7 + a * 0.3), X0 = 40, Y0 = 210, dx = b * k * 0.55, dy = b * k * 0.35;
      const face = (pts: [number, number][], f: string) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = D.line; ctx.lineWidth = 1.4; ctx.stroke(); };
      const A = a * k, C = cc * k;
      face([[X0, Y0], [X0 + A, Y0], [X0 + A, Y0 - C], [X0, Y0 - C]], blk().color);
      face([[X0, Y0 - C], [X0 + A, Y0 - C], [X0 + A + dx, Y0 - C - dy], [X0 + dx, Y0 - C - dy]], '#ffffffaa');
      face([[X0 + A, Y0], [X0 + A + dx, Y0 - dy], [X0 + A + dx, Y0 - C - dy], [X0 + A, Y0 - C]], 'rgba(0,0,0,0.12)');
      const lab = (s: string, x: number, y: number) => kit.txt(ctx, s, x, y, { size: 14, weight: 700, color: NAMES[ei] === s ? D.red : D.ac });
      lab('a', X0 + A / 2, Y0 + 14); lab('b', X0 + A + dx / 2 + 12, Y0 - dy / 2 + 6); lab('c', X0 - 12, Y0 - C / 2);
      kit.txt(ctx, `a, b, c, m — ${S.direct};  V, ρ — ${S.indirect}`, 40, 40, { size: 12, align: 'left', color: D.mute });
      // the ruler with the chosen edge, and two magnifiers
      rulerDraw();
      const x0 = piece(), x1 = x0 + edges()[ei] * PXMM;
      magnifier(ctx, [x0 - 14, RY - 12, 28, 40], [300, 70, 230, 170], (k) => { rulerDraw(k); piece(); }, S.left);
      magnifier(ctx, [x1 - 14, RY - 12, 28, 40], [620, 70, 230, 170], (k) => { rulerDraw(k); piece(); }, S.right);
      const hg = Math.min(70, Math.max(14, edges()[(ei + 2) % 3] * 1.4));
      kit.txt(ctx, `${NAMES[ei]} = ?`, (x0 + x1) / 2, RY - hg - 14, { size: 14, weight: 600, color: D.red });
      // balance with the block
      const pan = balance(ctx, 150, 380, c.n(mass(), 1), S.g, 170);
      kit.box(ctx, 150 - Math.min(60, a * 0.9) / 2, pan - Math.min(40, cc * 1.4), Math.min(60, a * 0.9), Math.min(40, cc * 1.4), blk().color, D.line, 2);
    });
    c.msg.say(S.start);
  },
});
