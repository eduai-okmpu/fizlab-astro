/** 7.4-3 Measuring the volume of liquid in a beaker; the eye must be level with the surface. */
import * as kit from '../../kit';
import { BEAKERS, apparent, readingOk } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Мензуркадағы сұйықтың көлемін дұрыс өлшеуді үйрену және көздің орнына байланысты қателікті (параллакс) зерттеу.',
    equipment: ['Әр түрлі мензуркалар ($50$, $100$, $250$, $500$ мл)', 'Су'],
    theory: [
      'Алдымен мензурканың бөлік құнын табады: $$c = {a_2 - a_1}/n$$',
      'Судың беті ортасында сәл ойыс болады (мениск). Көрсетуді мениск ортасының (төменгі нүктесінің) деңгейі бойынша оқиды.',
      'Көз сұйық бетімен бір деңгейде болуы керек. Көз жоғары тұрса көрсету артық, төмен тұрса кем шығады. Бұл — параллакс қателігі.',
    ],
    steps: [
      'Мензурканы таңдаңыз да, бөлік құнын анықтаңыз.',
      'Көздің биіктігін өзгертіп, көру сызығы шкаланы қай жерде қиятынын бақылаңыз.',
      'Көзді сұйық бетімен бір деңгейге қойып, көлемді ұлғайтқыштан оқып жазыңыз.',
      'Салыстыру үшін көзді жоғары және төмен қойып, тағы оқыңыз. Барлығын кестеге жазыңыз.',
    ],
    questions: [
      'Көз жоғары тұрғанда көрсету қалай өзгерді? Неге?',
      'Қай мензурка ең дәл өлшейді?',
      'Параллакс қателігінен қалай құтылуға болады?',
    ],
  },
  en: {
    aim: 'To learn to read the volume of liquid in a beaker correctly and to study the error that depends on where the eye is (parallax).',
    equipment: ['Beakers of different sizes ($50$, $100$, $250$, $500$ mL)', 'Water'],
    theory: [
      'First find the scale division of the beaker: $$c = {a_2 - a_1}/n$$',
      'The water surface dips slightly in the middle (the meniscus). Read the level at the middle (lowest point) of the meniscus.',
      'The eye must be level with the surface. An eye that is too high gives a reading that is too big; too low gives one that is too small. This is parallax error.',
    ],
    steps: [
      'Choose a beaker and find its scale division.',
      'Move the eye up and down and watch where the line of sight crosses the scale.',
      'Put the eye level with the surface, read the volume in the magnifier and enter it.',
      'To compare, read again with the eye too high and too low. Record everything in the table.',
    ],
    questions: [
      'How did the reading change when the eye was too high? Why?',
      'Which beaker measures most precisely?',
      'How can you avoid parallax error?',
    ],
  },
};

const W = 900, H = 420, CX = 470, CW = 130, BOT = 390, CH = 340, EYE_X = 110;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Мензурка, оның шкаласы және оқушының көзі, көру сызығы', b: 'Мензурка', eye: 'Көздің биіктігі (сұйық бетінен)', newB: 'Жаңа көлем', V: 'Көлем V', need: 'Көлемді жазыңыз.', okL: 'Дұрыс! Көз сұйық бетімен бір деңгейде.', hi: (v: string) => `Көз жоғары тұр: көрсету ${v} мл артық шығады.`, lo: (v: string) => `Көз төмен тұр: көрсету ${v} мл кем шығады.`, bad: (v: string) => `Көрсету қате. Дұрысы ${v} мл.`, col: { n: '№', b: 'Мензурка', c: 'c, мл', e: 'Көз', V: 'V, мл', ch: 'Тексеру' }, el: 'деңгейде', eh: 'жоғары', elo: 'төмен', zoom: 'Ұлғайтқыш', div: 'бөлік' },
      { scene: 'A beaker with its scale, the student’s eye and the line of sight', b: 'Beaker', eye: 'Eye height (from the surface)', newB: 'New volume', V: 'Volume V', need: 'Enter the volume.', okL: 'Correct! The eye is level with the surface.', hi: (v: string) => `The eye is too high: the reading is ${v} mL too big.`, lo: (v: string) => `The eye is too low: the reading is ${v} mL too small.`, bad: (v: string) => `Wrong reading. It is ${v} mL.`, col: { n: 'No.', b: 'Beaker', c: 'c, mL', e: 'Eye', V: 'V, mL', ch: 'Check' }, el: 'level', eh: 'too high', elo: 'too low', zoom: 'Magnifier', div: 'div.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let bi = 1, level = 0, eyeDiv = 4;
    const ml = c.t('мл', 'mL');
    const fresh = () => { const b = BEAKERS[bi]; level = kit.rand(b.max * 0.3, b.max * 0.85, b.c / 5); vE.clear(); };
    const bS = c.select<string>({ label: S.b, options: BEAKERS.map((b, i) => ({ value: String(i), text: `${b.max} ${ml}` })), value: String(bi), onChange: (v) => { bi = Number(v); fresh(); } });
    const eS = c.slider({ label: S.eye, unit: S.div, min: -6, max: 6, step: 0.5, value: eyeDiv, digits: 1, onInput: (v) => { eyeDiv = v; } });
    const newB = c.button(S.newB, fresh);
    const vE = c.entry({ label: S.V, unit: ml });
    type Row = { b: number; cc: number; e: 'l' | 'h' | 'lo'; V: number; ok: boolean };
    const K = (CX - CW / 2 - EYE_X) / (CX - EYE_X);
    const recB = c.button(c.w.record, () => {
      const a = vE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const b = BEAKERS[bi], eyeV = level + eyeDiv * b.c;
      const e = Math.abs(eyeDiv) < 0.75 ? 'l' : eyeDiv > 0 ? 'h' : 'lo';
      const ok = e === 'l' && readingOk(a, level, b.c);
      table.add({ b: b.max, cc: b.c, e, V: a, ok });
      const err = apparent(level, eyeV, K) - level;
      c.msg.say(ok ? S.okL : e === 'h' ? S.hi(c.n(Math.abs(err), 1)) : e === 'lo' ? S.lo(c.n(Math.abs(err), 1)) : S.bad(c.n(Math.round(level / b.c) * b.c, b.c < 1 ? 1 : 0)));
      c.result({ beaker_mL: b.max, V_mL: a, eye: e });
    }, 'pri');
    c.panel(c.group('', bS.el, eS.el, c.acts(newB)), c.group('', vE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.b, cell: (r) => `${r.b} ${ml}` },
      { head: S.col.c, cell: (r) => c.n(r.cc, 0) },
      { head: S.col.e, cell: (r) => (r.e === 'l' ? S.el : r.e === 'h' ? S.eh : S.elo) },
      { head: S.col.V, cell: (r) => c.n(r.V, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    fresh();

    function scene(ix: boolean) {
      const b = BEAKERS[bi], px = CH / b.max, left = CX - CW / 2, yl = BOT - level * px;
      // glass and water
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(left, BOT - CH, CW, CH);
      ctx.fillStyle = 'rgba(126,186,236,0.55)';
      ctx.beginPath(); ctx.moveTo(left, yl - 6); ctx.quadraticCurveTo(CX, yl + 6, left + CW, yl - 6); ctx.lineTo(left + CW, BOT); ctx.lineTo(left, BOT); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.waterLine; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(left, yl - 6); ctx.quadraticCurveTo(CX, yl + 6, left + CW, yl - 6); ctx.stroke();
      kit.scale(ctx, { x: left, y: BOT, from: 0, to: b.max, px, minor: b.c, major: b.major, vertical: true, side: 1, tick: 14, size: 12 });
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(left - 8, BOT - CH - 4); ctx.lineTo(left, BOT - CH); ctx.lineTo(left, BOT); ctx.lineTo(left + CW, BOT); ctx.lineTo(left + CW, BOT - CH); ctx.stroke();
      kit.txt(ctx, ml, left + CW - 10, BOT - CH + 14, { size: 12, align: 'right', color: D.mute });
      // line of sight
      const ye = BOT - (level + eyeDiv * b.c) * px;
      const yHit = ye + (yl - ye) * K;
      kit.line(ctx, EYE_X + 16, ye, CX, yl, Math.abs(eyeDiv) < 0.75 ? '#2b8a3e' : D.red, ix ? 0.6 : 1.5, [6, 4]);
      kit.circle(ctx, left, yHit, ix ? 1.5 : 4, Math.abs(eyeDiv) < 0.75 ? '#2b8a3e' : D.red, null);
      return { ye, yHit };
    }
    c.view3d(() => ({ b: BEAKERS[bi], level, eye: eyeDiv }));
    c.loop(() => {
      st.begin();
      const { ye, yHit } = scene(false);
      // eye
      ctx.save(); ctx.translate(EYE_X, ye);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = D.ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.quadraticCurveTo(0, -14, 18, 0); ctx.quadraticCurveTo(0, 14, -18, 0); ctx.fill(); ctx.stroke();
      kit.circle(ctx, 6, 0, 5, '#3b5bdb', null); kit.circle(ctx, 7, 0, 2, '#111', null);
      ctx.restore();
      const left = CX - CW / 2;
      kit.inset(ctx, [left - 40, yHit - 22, 110, 44], [640, 40, 240, 96], () => scene(true), S.zoom);
    });
    c.msg.say(c.t('Көзді сұйық бетімен бір деңгейге қойыңыз.', 'Put the eye level with the liquid surface.'));
  },
});
