/** 7.2-1 Measuring the size of small objects by laying them in a row along a ruler. */
import * as kit from '../../kit';
import { OBJECTS, rowLength, diameter, diameterError, readingOk, type ObjId } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Кішкентай денелердің өлшемін қатар тәсілімен анықтау.',
    equipment: ['Сызғыш (бөлік құны 1 мм)', 'Бұршақ, моншақ, тары дәндері', 'Жіңішке сым және қарындаш'],
    theory: [
      'Дене өлшемі сызғыштың бөлік құнынан кіші болса, оны тікелей дәл өлшеу қиын. Сондықтан $N$ денені бір-біріне тығыз қатар қойып, қатардың ұзындығын $L$ өлшейді.',
      'Бір дененің өлшемі: $$d = L/N$$',
      'Өлшеу қателігі $N$ есе азаяды: $Δd = {ΔL}/N$, мұндағы $ΔL$ — сызғыштың бөлік құнының жартысы.',
    ],
    steps: [
      'Денені таңдап, қатардағы санын $N$ орнатыңыз.',
      'Үлкейтілген терезеден қатардың соңын қарап, ұзындығын $L$ миллиметрмен жазыңыз.',
      '«Кестеге жазу» батырмасын басыңыз: $d$ мен $Δd$ есептеледі.',
      'Санын өзгертіп, тағы өлшеңіз. Басқа денелерді де өлшеңіз.',
    ],
    questions: [
      'Неге көп дәнді қатарға қойған жөн?',
      '$N$ артқанда $Δd$ қалай өзгерді?',
      'Сымның диаметрін өлшеу үшін орамдарды неге тығыз орау керек?',
    ],
  },
  en: {
    aim: 'To measure the size of small objects by the row method.',
    equipment: ['Ruler (scale division 1 mm)', 'Peas, beads, millet grains', 'Thin wire and a pencil'],
    theory: [
      'When an object is smaller than the ruler’s division, it is hard to measure directly. So $N$ objects are laid in a tight row and the length of the row $L$ is measured.',
      'The size of one object: $$d = L/N$$',
      'The uncertainty becomes $N$ times smaller: $Δd = {ΔL}/N$, where $ΔL$ is half of the ruler’s division.',
    ],
    steps: [
      'Choose the objects and set how many are in the row, $N$.',
      'Look at the end of the row in the magnifier and enter its length $L$ in millimetres.',
      'Press "Record in the table": $d$ and $Δd$ are calculated.',
      'Change the number and measure again. Measure the other objects too.',
    ],
    questions: [
      'Why is it better to put many grains in the row?',
      'How did $Δd$ change as $N$ grew?',
      'Why must the turns of wire be wound tightly?',
    ],
  },
};

const W = 900, H = 330, X0 = 45, PXC = 27, RY = 250;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сызғыш бойына қатар қойылған денелер және үлкейтілген терезе', obj: 'Дене', n: 'Қатардағы саны N', L: 'Қатар ұзындығы L', newB: 'Жаңа үлгі', zoom: 'Ұлғайтқыш ×5', ok: 'Өлшеу дұрыс.', bad: (t: string) => `Қатар ұзындығын қайта қараңыз (айырмасы 1 мм-ден асады). Кестеге жазылды: ${t}`, need: 'Алдымен L мәнін жазыңыз.', col: { n: '№', o: 'Дене', N: 'N', L: 'L, мм', d: 'd = L/N, мм', dd: 'Δd, мм', ch: 'Тексеру' }, ready: 'Үлкейтілген терезеден қатардың соңын тауып, L-ді жазыңыз.' },
      { scene: 'Objects in a row along a ruler, with a magnifier', obj: 'Objects', n: 'Number in the row N', L: 'Row length L', newB: 'New sample', zoom: 'Magnifier ×5', ok: 'Correct reading.', bad: (t: string) => `Look at the row length again (more than 1 mm off). Recorded: ${t}`, need: 'Enter L first.', col: { n: 'No.', o: 'Objects', N: 'N', L: 'L, mm', d: 'd = L/N, mm', dd: 'Δd, mm', ch: 'Check' }, ready: 'Find the end of the row in the magnifier and enter L.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx;
    let obj: ObjId = 'millet', N = 20;
    const dTrue: Record<ObjId, number> = {} as Record<ObjId, number>;
    const sample = () => { for (const o of OBJECTS) dTrue[o.id] = kit.rand(o.min, o.max, 0.01); };
    sample();
    const oS = c.select<ObjId>({ label: S.obj, options: OBJECTS.map((o) => ({ value: o.id, text: o[c.lang] })), value: obj, onChange: (v) => { obj = v; fitN(); } });
    const nS = c.slider({ label: S.n, unit: c.t('дана', 'pcs'), min: 5, max: 40, step: 1, value: N, onInput: (v) => { N = v; fitN(); } });
    const fitN = () => { const maxN = Math.floor(290 / dTrue[obj]); if (N > maxN) { N = maxN; nS.set(N, true); } };
    const Lbox = c.entry({ label: S.L, unit: c.t('мм', 'mm') });
    const newB = c.button(S.newB, () => { sample(); fitN(); Lbox.clear(); });
    type Row = { o: ObjId; N: number; L: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const L = Lbox.read();
      if (L === null || L <= 0) { c.msg.say(S.need); Lbox.focus(); return; }
      const ok = readingOk(L, rowLength(dTrue[obj], N));
      table.add({ o: obj, N, L, ok });
      c.msg.say(ok ? `${S.ok} d = ${c.n(diameter(L, N), 2)} ${c.t('мм', 'mm')}.` : S.bad(c.n(diameter(L, N), 2)));
      c.result({ object: obj, N, L_mm: L, d_mm: diameter(L, N) });
    }, 'pri');
    c.panel(c.group('', oS.el, nS.el, c.acts(newB)), c.group('', Lbox.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.o, cell: (r) => OBJECTS.find((o) => o.id === r.o)![c.lang] },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.L, cell: (r) => c.n(r.L, 0) },
      { head: S.col.d, cell: (r) => c.n(diameter(r.L, r.N), 2) },
      { head: S.col.dd, cell: (r) => c.n(diameterError(0.5, r.N), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);

    function row() {
      const d = dTrue[obj], o = OBJECTS.find((x) => x.id === obj)!;
      const pxmm = PXC / 10;
      if (obj === 'wire') {
        const L = rowLength(d, N) * pxmm;
        kit.box(ctx, X0 - 20, RY - 13, L + 70, 10, '#e9c46a', '#b8902f', 2);
        for (let i = 0; i < N; i++) {
          const x = X0 + (i + 0.5) * d * pxmm;
          ctx.strokeStyle = i % 2 ? '#b0652a' : o.color; ctx.lineWidth = Math.max(0.6, d * pxmm * 0.9);
          ctx.beginPath(); ctx.moveTo(x, RY - 16); ctx.lineTo(x, RY); ctx.stroke();
        }
      } else {
        for (let i = 0; i < N; i++) {
          const r = (d * pxmm) / 2;
          kit.circle(ctx, X0 + r + i * 2 * r, RY - r - 0.5, r, o.color, 'rgba(0,0,0,0.35)', 0.4);
        }
      }
    }
    c.view3d(() => ({ obj, N, d: dTrue[obj], color: OBJECTS.find((q) => q.id === obj)!.color, name: OBJECTS.find((q) => q.id === obj)![c.lang] }));
    c.loop(() => {
      st.begin();
      kit.ruler(ctx, X0, RY, 30, PXC);
      row();
      kit.inset(ctx, [X0 + rowLength(dTrue[obj], N) * PXC / 10 - 40, RY - 30, 80, 46], [430, 14, 456, 150], () => { kit.ruler(ctx, X0, RY, 30, PXC); row(); }, S.zoom);
      kit.txt(ctx, c.t('см', 'cm'), X0 + 30 * PXC + 14, RY + 21, { size: 10, color: kit.COL.mute });
    });
    c.msg.say(S.ready);
  },
});
