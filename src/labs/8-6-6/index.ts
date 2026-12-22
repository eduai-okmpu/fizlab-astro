/** 8.6-6 Magnetise a needle by stroking it with a magnet; measure how magnetised it is by the deflection of a compass. */
import * as kit from '../../kit';
import { RODS, moment, deflection, afterKnock } from './physics';
import { compass, drawBar } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Болат инені магнитпен үйкеу арқылы магниттеу, оның магниттелуінің үйкеу санына тәуелділігін компас арқылы зерттеу.',
    equipment: ['Жолақ магнит', 'Болат ине, жұмсақ темір шеге, мыс сым', 'Компас', 'Сызғыш'],
    theory: [
      'Болат пен темірдің ішінде өздігінен магниттелген кішкене аймақтар — домендер бар. Магниттелмеген денеде олар ретсіз орналасқан. Магнитпен бір бағытта үйкегенде домендер бір бағытқа бұрылып, дене магнитке айналады.',
      'Болат (қатты магниттік материал) магниттелуін ұзақ сақтайды. Жұмсақ темір магнит алынған соң магниттелуінің көп бөлігін жоғалтады. Мыс мүлдем магниттелмейді.',
      'Магниттелген инені компастың шығыс жағына қойсақ, компас тілшесі $α$ бұрышқа ауытқиды: $$"tg" α = B/{B_"Ж"}$$ $α$ неғұрлым үлкен болса, ине соғұрлым күшті магниттелген.',
    ],
    steps: [
      'Затты таңдаңыз. Үйкеу тәсілін таңдаңыз: бір бағытта немесе ары-бері.',
      '«1 рет үйкеу» немесе «5 рет үйкеу» батырмасын басыңыз. Ұлғайтылған компастан ауытқу бұрышын $α$ оқып, кестеге жазыңыз.',
      'Үйкеу санын $0$-ден $40$-қа дейін арттырып, өлшеуді қайталаңыз. $α(n)$ графигін салыңыз.',
      'Инені «еденге түсіріп», магниттелуінің қалай өзгергенін тексеріңіз. Шеге мен мыс сыммен қайталаңыз.',
    ],
    questions: [
      'Үйкеу саны артқанда ауытқу бұрышы қалай өзгереді? Неге ол шексіз өспейді?',
      'Неге инені ары-бері үйкесе, ол магниттелмейді?',
      'Неге тұрақты магниттер болаттан, ал электромагнит өзекшелері жұмсақ темірден жасалады?',
      'Соққы магниттелуге қалай әсер етеді? Неге?',
    ],
  },
  en: {
    aim: 'To magnetise a steel needle by stroking it with a magnet and to find with a compass how its magnetisation depends on the number of strokes.',
    equipment: ['A bar magnet', 'A steel needle, a soft-iron nail, a copper wire', 'A compass', 'A ruler'],
    theory: [
      'Inside steel and iron there are tiny regions that are magnetised on their own: domains. In an unmagnetised body they point every which way. Stroking in one direction with a magnet turns the domains one way, and the body becomes a magnet.',
      'Steel (a hard magnetic material) keeps its magnetisation for a long time. Soft iron loses most of it once the magnet is taken away. Copper is not magnetised at all.',
      'If the magnetised needle lies to the east of a compass, the needle of the compass turns by an angle $α$: $$"tan" α = B/{B_E}$$ The larger $α$, the stronger the needle is magnetised.',
    ],
    steps: [
      'Choose the rod and the way of stroking: in one direction, or back and forth.',
      'Press "Stroke once" or "Stroke 5 times". Read the deflection $α$ on the large compass and enter it.',
      'Increase the number of strokes from $0$ to $40$ and repeat. Plot $α(n)$.',
      '"Drop" the needle on the floor and check how its magnetisation has changed. Repeat with the nail and the copper wire.',
    ],
    questions: [
      'How does the deflection change as the number of strokes grows? Why does it not grow for ever?',
      'Why is a needle not magnetised if you stroke it back and forth?',
      'Why are permanent magnets made of steel, but electromagnet cores of soft iron?',
      'How does a knock affect the magnetisation? Why?',
    ],
  },
};

const W = 900, H = 420, RX = 300, RY = 200, CX = 480;
const RAND = Array.from({ length: 24 }, (_, i) => (i * 2.39996) % (2 * Math.PI)), RANK = Array.from({ length: 24 }, (_, i) => ((i * 7) % 24 + 0.5) / 24);

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Үстелдегі ине, компас және магнит (жоғарыдан көрініс)', rod: 'Зат', way: 'Үйкеу тәсілі', ways: { one: 'Бір бағытта', both: 'Ары-бері' }, s1: '1 рет үйкеу', s5: '5 рет үйкеу', drop: 'Еденге түсіру', fresh: 'Жаңа зат', a: 'Ауытқу бұрышы α', need: 'Бұрышты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. α = ${v}°.`, n: 'Үйкеу саны', knocks: 'Түсірілді', big: 'Компас (ұлғайтылған)', col: { n: '№', r: 'Зат', w: 'Тәсіл', s: 'Үйкеу саны', k: 'Түсірілді', a: 'α, °', ch: 'Тексеру' }, chart: 'Ауытқу бұрышының үйкеу санына тәуелділігі', north: 'Солтүстік', cm: '5 см', dom: 'Заттағы домендер (ұлғайтылған)', noDom: 'Мыста домендер жоқ: ол магниттелмейді' },
      { scene: 'A needle, a compass and a magnet on a table (view from above)', rod: 'Rod', way: 'Way of stroking', ways: { one: 'In one direction', both: 'Back and forth' }, s1: 'Stroke once', s5: 'Stroke 5 times', drop: 'Drop on the floor', fresh: 'New rod', a: 'Deflection α', need: 'Enter the angle.', ok: 'Correct!', bad: (v: string) => `Wrong. α = ${v}°.`, n: 'Strokes', knocks: 'Dropped', big: 'Compass (close-up)', col: { n: 'No.', r: 'Rod', w: 'Way', s: 'Strokes', k: 'Dropped', a: 'α, °', ch: 'Check' }, chart: 'Deflection against the number of strokes', north: 'North', cm: '5 cm', dom: 'Domains in the rod (close-up)', noDom: 'Copper has no domains: it is not magnetised' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ri = 0, one = true, n = 0, knocks = 0, queue = 0, t = -1, needle = -Math.PI / 2, shake = 0;
    const rod = () => RODS[ri];
    const m = () => { let v = moment(rod().mSat, rod().keep, rod().n0, n, one); for (let i = 0; i < knocks; i++) v = afterKnock(v); return v; };
    const alpha = () => deflection(m());
    const fresh = () => { n = 0; knocks = 0; queue = 0; t = -1; aE.clear(); };
    const rS = c.select<string>({ label: S.rod, options: RODS.map((r, i) => ({ value: String(i), text: r[c.lang] })), value: '0', onChange: (v) => { ri = Number(v); fresh(); } });
    const wS = c.select<'one' | 'both'>({ label: S.way, options: (['one', 'both'] as const).map((v) => ({ value: v, text: S.ways[v] })), value: 'one', onChange: (v) => { one = v === 'one'; fresh(); } });
    const b1 = c.button(S.s1, () => { queue += 1; });
    const b5 = c.button(S.s5, () => { queue += 5; });
    const dB = c.button(S.drop, () => { if (queue || t >= 0) return; knocks++; shake = 0.5; aE.clear(); });
    const fB = c.button(S.fresh, fresh);
    const aE = c.entry({ label: S.a, unit: '°' });
    type Row = { ri: number; one: boolean; n: number; k: number; a: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = aE.read();
      if (a === null || queue || t >= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - alpha()) <= 1 + kit.slack(alpha());
      table.add({ ri, one, n, k: knocks, a, ok });
      if (!knocks) { series[ri].points.push([n, a]); series[ri].points.sort((p, q) => p[0] - q[0]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(alpha(), 0)));
      c.result({ rod: rod().id, oneWay: one ? 1 : 0, strokes: n, dropped: knocks, alpha: a });
    }, 'pri');
    c.panel(c.group('', rS.el, wS.el, c.acts(b1, b5), c.acts(dB, fB)), c.group('', aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.r, cell: (r) => RODS[r.ri][c.lang] },
      { head: S.col.w, cell: (r) => S.ways[r.one ? 'one' : 'both'] },
      { head: S.col.s, cell: (r) => String(r.n) },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.a, cell: (r) => c.n(r.a, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'n', yLabel: 'α, °', x: [0, 40], y: [0, 70], legend: true });
    const series = RODS.map((r, i) => chart.add({ name: r[c.lang], color: ['#2f6fdf', '#9a6b3f', '#d9480f'][i], points: [], dots: true }));

    c.view3d(() => ({ rod: rod(), one, n, t, needle, knocks, shake, al: alpha() }));
    c.loop((dt) => {
      if (t < 0 && queue > 0) { t = 0; queue--; }
      if (t >= 0) { t += dt / 0.45; if (t >= 1) { t = -1; n++; } }
      shake = Math.max(0, shake - dt);
      const target = -Math.PI / 2 - alpha() * Math.PI / 180;
      needle += (target - needle) * Math.min(1, dt * 4);
      st.begin();
      kit.box(ctx, 20, 60, 600, 330, '#efe3cf', null, 6);
      const y = RY + Math.sin(shake * 60) * shake * 10;
      kit.box(ctx, RX - 90, y - 4, 180, 8, rod().color, D.ink, 3);
      if (ri === 0) { ctx.strokeStyle = D.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(RX - 80, y, 5, 2, 0, 0, Math.PI * 2); ctx.stroke(); }
      if (t >= 0) {
        const dirR = one || n % 2 === 0, s = dirR ? t : 1 - t;
        drawBar(ctx, RX - 90 + 180 * s, y - 44, 70, 24, Math.PI / 2);
        kit.arrow(ctx, RX - 60, y + 30, RX + 60, y + 30, D.mute, 1.5);
        if (!dirR) kit.arrow(ctx, RX + 60, y + 30, RX - 60, y + 30, D.mute, 1.5);
      }
      compass(ctx, CX, RY, 46, needle, { lang: c.lang });
      kit.line(ctx, RX, RY + 70, CX, RY + 70, D.mute, 1); kit.line(ctx, RX, RY + 62, RX, RY + 78, D.mute, 1); kit.line(ctx, CX, RY + 62, CX, RY + 78, D.mute, 1);
      kit.txt(ctx, S.cm, (RX + CX) / 2, RY + 84, { size: 11, color: D.mute });
      kit.arrow(ctx, 590, 130, 590, 80, D.mute, 2); kit.txt(ctx, S.north, 590, 144, { size: 11, color: D.mute });
      kit.txt(ctx, `${S.n}: ${n}    ${S.knocks}: ${knocks}`, 40, 84, { size: 13, align: 'left' });
      // a close-up of the domains in the rod: the share lined up follows the kept magnetisation
      const near = t >= 0, sat = rod().mSat, f = sat > 0 ? kit.clamp(near ? Math.max(Math.abs(m()) / sat, 0.85 * (1 - Math.exp(-(n + 1) / rod().n0))) : Math.abs(m()) / sat, 0, 1) : 0;
      kit.box(ctx, 40, 300, 330, 78, '#fff', D.rule, 6);
      kit.txt(ctx, S.dom, 50, 312, { size: 11, align: 'left', color: D.mute });
      if (sat === 0) kit.txt(ctx, S.noDom, 205, 344, { size: 12, color: D.mute });
      else for (let i = 0; i < 24; i++) {
        const gx = 62 + (i % 12) * 25, gy = 334 + Math.floor(i / 12) * 26, lined = RANK[i] < f, ang = lined ? Math.PI : RAND[i];
        kit.box(ctx, gx - 11, gy - 11, 22, 22, lined ? '#e7ecfb' : '#f5f6f8', D.rule, 2);
        kit.arrow(ctx, gx - Math.cos(ang) * 8, gy - Math.sin(ang) * 8, gx + Math.cos(ang) * 8, gy + Math.sin(ang) * 8, lined ? D.ac : D.mute, 1.6, 6);
      }
      kit.txt(ctx, S.big, 765, 30, { size: 12, color: D.mute });
      compass(ctx, 765, 160, 105, needle, { dial: true });
    });
    c.msg.say(c.t('Затты таңдап, оны магнитпен үйкеңіз.', 'Choose a rod and stroke it with the magnet.'));
  },
});
