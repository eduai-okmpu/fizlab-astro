/** 8.6-5 Test coins of different metals with a magnet; for the attracted ones, measure the gap from which they jump. */
import * as kit from '../../kit';
import { COINS, magnetic, jumpGap } from './physics';
import { drawBar } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әртүрлі металдан жасалған монеталардың магнитке тартылатынын тексеру және тартылатын монеталардың магнитке қандай қашықтықтан секіретінін өлшеу.',
    equipment: ['Жолақ магнит', 'Әртүрлі металдан жасалған монеталар', 'Миллиметрлік сызғыш', 'Үстел'],
    theory: [
      'Магнитке тек ферромагнетиктер — темір, болат, никель, кобальт және олардың қорытпалары — күшті тартылады. Мыс, жез, алюминий және мыс-никель қорытпасы магнитке тартылмайды.',
      'Монетаның сырты бір металмен қапталып, іші басқа металдан жасалуы мүмкін. Сондықтан монетаның түсіне қарап, оның магнитке тартылатынын білу қиын.',
      'Магнит жақындағанда монетаға тартылу күші әсер етеді. Ол монета мен үстел арасындағы үйкеліс күшінен асқанда монета секіріп, магнитке жабысады: $$F_"тарт" > F_"үйк" = μ m g$$',
    ],
    steps: [
      'Монетаны таңдап, «Магнитті жақындату» батырмасын басыңыз.',
      'Монета магнитке тартылды ма? Жауабыңызды таңдаңыз.',
      'Тартылса, магнит ұшы мен монетаның бастапқы жиегіне сызылған үзік сызықтардың орнын ұлғайтқыштан оқып, арақашықтықты $d$ миллиметрмен есептеңіз.',
      'Барлық монеталарды тексеріп, нәтижелерді кестеге жазыңыз.',
    ],
    questions: [
      'Қай монеталар магнитке тартылды? Олар қандай металдан жасалған?',
      'Неге массасы аз болат монета магнитке алыстан секіреді?',
      'Мыспен қапталған монета магнитке тартылса, оның ішінде қандай металл бар?',
    ],
  },
  en: {
    aim: 'To test which coins made of different metals are attracted by a magnet and to measure from how far the attracted ones jump to it.',
    equipment: ['A bar magnet', 'Coins made of different metals', 'A ruler with millimetres', 'A table'],
    theory: [
      'Only ferromagnetic metals are strongly attracted by a magnet: iron, steel, nickel, cobalt and their alloys. Copper, brass, aluminium and copper-nickel are not attracted.',
      'A coin may be plated with one metal on the outside and made of another inside. So the colour of a coin does not tell you whether a magnet attracts it.',
      'As the magnet comes closer, it pulls the coin. When the pull is larger than the friction between the coin and the table, the coin jumps to the magnet: $$F_"pull" > F_"fr" = μ m g$$',
    ],
    steps: [
      'Choose a coin and press "Bring the magnet closer".',
      'Was the coin attracted? Choose your answer.',
      'If it was, read on the magnifier where the dashed lines at the magnet face and at the coin’s starting edge cross the ruler, and work out the gap $d$ in millimetres.',
      'Test all the coins and enter the results.',
    ],
    questions: [
      'Which coins were attracted? What metal are they made of?',
      'Why does a light steel coin jump from farther away?',
      'If a copper-coloured coin is attracted, what metal is inside it?',
    ],
  },
};

const W = 900, H = 460, X0 = 120, PXMM = 5.5, CY = 290, RY = 360, COIN = 90, START = 20;
type Row = { ci: number; att: boolean; d: number | null; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстелдегі монета, жолақ магнит және сызғыш (жоғарыдан көрініс)', coin: 'Монета', go: 'Магнитті жақындату', back: 'Магнитті кері алу', att: 'Монета тартылды ма?', atts: { yes: 'Иә, тартылды', no: 'Жоқ, тартылмады' }, d: 'Секіру қашықтығы d', need: 'Алдымен магнитті жақындатыңыз.', needD: 'Қашықтықты миллиметрмен жазыңыз.', ok: 'Дұрыс!', bad: (s: string) => `Қате. ${s}`, isNot: 'Бұл монета тартылмайды.', is: (v: string) => `Монета тартылады, d = ${v} мм.`, jump: 'Монета магнитке секірді!', no: 'Магнит монетаға тиді, бірақ монета тартылмады.', zoom: 'Ұлғайтқыш', col: { n: '№', c: 'Монета', a: 'Тартылды ма?', d: 'd, мм', ch: 'Тексеру' }, yes: 'иә', nope: 'жоқ', mm: 'мм', cm: 'см' },
      { scene: 'A coin on a table, a bar magnet and a ruler (view from above)', coin: 'Coin', go: 'Bring the magnet closer', back: 'Move the magnet back', att: 'Was the coin attracted?', atts: { yes: 'Yes, attracted', no: 'No, not attracted' }, d: 'Jump distance d', need: 'First bring the magnet closer.', needD: 'Enter the gap in millimetres.', ok: 'Correct!', bad: (s: string) => `Wrong. ${s}`, isNot: 'This coin is not attracted.', is: (v: string) => `The coin is attracted, d = ${v} mm.`, jump: 'The coin jumped to the magnet!', no: 'The magnet touched the coin, but the coin was not attracted.', zoom: 'Magnifier', col: { n: 'No.', c: 'Coin', a: 'Attracted?', d: 'd, mm', ch: 'Check' }, yes: 'yes', nope: 'no', mm: 'mm', cm: 'cm' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 0, face = START, moving = false, done = false, jumped = false, coinX = COIN, faceAt = 0;
    const coin = () => COINS[ci];
    const edge = () => COIN - coin().d / 2;
    const px = (mm: number) => X0 + mm * PXMM;
    const reset = () => { face = START; moving = false; done = false; jumped = false; coinX = COIN; dE.clear(); };
    const cS = c.select<string>({ label: S.coin, options: COINS.map((k, i) => ({ value: String(i), text: k[c.lang] })), value: '0', onChange: (v) => { ci = Number(v); reset(); } });
    const goB = c.button(S.go, () => { if (!done) moving = true; });
    const backB = c.button(S.back, reset);
    const aS = c.select<'yes' | 'no'>({ label: S.att, options: (['yes', 'no'] as const).map((v) => ({ value: v, text: S.atts[v] })), value: 'yes', onChange: () => {} });
    const dE = c.entry({ label: S.d, unit: S.mm });
    const recB = c.button(c.w.record, () => {
      if (!done) { c.msg.say(S.need); return; }
      const att = aS.value === 'yes', d = dE.read();
      if (att && d === null) { c.msg.say(S.needD); return; }
      const real = magnetic(coin().f), gap = edge() - faceAt;
      const ok = att === real && (!real || Math.abs((d ?? 0) - gap) <= 1);
      table.add({ ci, att, d: att ? d : null, ok });
      c.msg.say(ok ? S.ok : S.bad(real ? S.is(c.n(gap, 0)) : S.isNot));
      c.result({ coin: coin().id, attracted: att ? 1 : 0, d_mm: d ?? 0 });
    }, 'pri');
    c.panel(c.group('', cS.el, c.acts(goB, backB)), c.group('', aS.el, dE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => COINS[r.ci][c.lang] },
      { head: S.col.a, cell: (r) => (r.att ? S.yes : S.nope) },
      { head: S.col.d, cell: (r) => (r.d === null ? '—' : c.n(r.d, 0)) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    const drawCoin = (xmm: number, ghost = false) => {
      const r = (coin().d / 2) * PXMM, x = px(xmm);
      if (ghost) { ctx.setLineDash([5, 4]); kit.circle(ctx, x, CY, r, 'rgba(0,0,0,0)', D.mute, 1.2); ctx.setLineDash([]); return; }
      kit.circle(ctx, x, CY, r, coin().rim, D.line, 1.5); kit.circle(ctx, x, CY, r * 0.82, coin().face, null);
      kit.circle(ctx, x, CY, r * 0.82, 'rgba(0,0,0,0)', 'rgba(0,0,0,0.15)', 1);
    };
    const scene = () => {
      kit.box(ctx, 20, 190, 860, 250, '#efe3cf', null, 6);
      kit.box(ctx, X0 - 10, RY, 125 * PXMM + 20, 34, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: X0, y: RY, from: 0, to: 12.5, px: PXMM * 10, minor: 0.1, major: 1, side: -1, tick: 12, size: 11 });
      kit.txt(ctx, S.cm, px(125) - 4, RY + 26, { size: 10, color: D.mute, align: 'right' });
      if (jumped || done) { drawCoin(COIN, true); kit.line(ctx, px(edge()), CY, px(edge()), RY + 14, D.ac, 1.4, [4, 3]); kit.line(ctx, px(faceAt), CY, px(faceAt), RY + 14, D.red, 1.4, [4, 3]); }
      drawCoin(coinX);
      drawBar(ctx, px(face) - 80, CY, 160, 60, 0);
    };
    c.loop((dt) => {
      if (moving) {
        face += 6 * dt;
        const gap = edge() - face;
        if (magnetic(coin().f) && gap <= jumpGap(coin().f, coin().m)) { moving = false; jumped = true; done = true; faceAt = face; c.msg.say(S.jump); }
        else if (gap <= 0) { face = edge(); moving = false; done = true; faceAt = face; c.msg.say(S.no); }
      }
      if (jumped) coinX = Math.max(face + coin().d / 2, coinX - 80 * dt);
      st.begin();
      scene();
      const a = Math.min(faceAt || face, edge()), b = edge();
      kit.inset(ctx, [px(a) - 30, RY - 6, px(b) - px(a) + 60, 44], [470, 16, 410, 160], scene, S.zoom);
    });
    c.msg.say(c.t('Монетаны таңдап, магнитті жақындатыңыз.', 'Choose a coin and bring the magnet closer.'));
  },
});
