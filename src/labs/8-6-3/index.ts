/** 8.6-3 Make a water compass: magnetise a needle by stroking, float it on a cork and find the north; then bring a magnet near. */
import * as kit from '../../kit';
import { B_EARTH, afterStroke, magnetField, azimuth, step } from './physics';
import { compass, drawBar, drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Магниттелген инеден су компасын жасап, оның көмегімен солтүстік бағытты анықтау және жақын тұрған магниттің компасқа әсерін зерттеу.',
    equipment: ['Болат ине', 'Жолақ магнит', 'Тығын (пробка) кесегі', 'Су құйылған ыдыс', 'Бұрыштары белгіленген шкала', 'Дайын компас (салыстыру үшін)', 'Сызғыш'],
    theory: [
      'Болат инені магниттің бір полюсімен бір бағытта бірнеше рет үйкесе, ине магниттеледі. Магниттің N полюсі соңғы рет тиген ұшы S полюске айналады.',
      'Суда қалқып тұрған тығын үйкелісті өте аз етеді, сондықтан магниттелген ине Жердің магнит өрісінің бойымен — солтүстік–оңтүстік бағытта орналасады. Инеге әсер ететін айналдырушы момент: $$M = p_m B "sin" φ$$',
      'Шығыс жақтан магнит жақындатылса, ине Жер өрісі $B_"Ж"$ мен магнит өрісі $B$ қосындысының бағытымен бұрылады: $$"tg" α = B/{B_"Ж"}$$',
    ],
    steps: [
      'Үйкеу бағытын таңдап, «Инені үйкеу» батырмасын 10–15 рет басыңыз.',
      'Инені тышқанмен бұрып жіберіп, оның тербеліп барып тоқтағанын бақылаңыз.',
      'Инелердің қай ұшы солтүстікті көрсететінін анықтап, оның азимутын шкаладан оқыңыз. Дайын компаспен салыстырыңыз.',
      'Шығыс жақтан магнит қойып, қашықтықты өзгертіңіз. Әр жолы азимутты оқып, кестеге жазыңыз.',
    ],
    questions: [
      'Инені үйкегенде оның қай ұшы солтүстік полюс болады? Неге?',
      'Неге ине суда қалқып тұрғанда ғана жақсы бұрылады?',
      'Магнит жақындаған сайын компастың ауытқуы қалай өзгереді?',
      'Ине екі бағытта кезек үйкелсе, не болады?',
    ],
  },
  en: {
    aim: 'To make a water compass from a magnetised needle, to find the north with it and to see how a nearby magnet affects it.',
    equipment: ['A steel needle', 'A bar magnet', 'A piece of cork', 'A bowl of water', 'A scale marked in degrees', 'A ready-made compass (for comparison)', 'A ruler'],
    theory: [
      'Stroking a steel needle many times in one direction with one pole of a magnet magnetises it. The end that the N pole of the magnet leaves last becomes an S pole.',
      'A cork floating on water has almost no friction, so the magnetised needle lines up with the Earth’s magnetic field, north–south. The turning moment on the needle is $$M = p_m B "sin" φ$$',
      'If a magnet is brought up from the east, the needle turns along the sum of the Earth’s field $B_E$ and the magnet’s field $B$: $$"tan" α = B/{B_E}$$',
    ],
    steps: [
      'Choose the stroking direction and press "Stroke the needle" 10–15 times.',
      'Turn the needle with the mouse, let it go and watch it swing and settle.',
      'Find which end of the needle points north and read its bearing on the scale. Compare with the ready-made compass.',
      'Put a magnet on the east side and change its distance. Each time read the bearing and enter it.',
    ],
    questions: [
      'Which end of the needle becomes the north pole when you stroke it? Why?',
      'Why does the needle turn well only when it floats on water?',
      'How does the deflection change as the magnet comes closer?',
      'What happens if you stroke the needle in both directions in turn?',
    ],
  },
};

const W = 900, H = 450, BX = 280, BY = 225, R = 120, PX = 8, L = 180;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Су құйылған ыдыс, тығындағы ине, бұрыш шкаласы, компас және магнит', dir: 'Үйкеу бағыты', dirs: { '1': 'Құлақтан ұшына қарай', '-1': 'Ұшынан құлағына қарай' }, stroke: 'Инені үйкеу', mag: 'Шығыстағы магнит', mags: { off: 'Жоқ', on: 'Бар' }, d: 'Магнитке дейінгі қашықтық', end: 'Солтүстікті көрсететін ұшы', ends: { eye: 'Құлағы', point: 'Ұшы' }, az: 'Азимут', need: 'Ине магниттеліп, тоқтағаннан кейін азимутты жазыңыз.', ok: 'Дұрыс!', bad: (e: string, a: string) => `Қате. Солтүстікті ${e} көрсетеді, азимуты ${a}°.`, strokes: 'Үйкеу саны', ref: 'Компас', col: { n: '№', d: 'Магнит, см', e: 'Ұшы', a: 'Азимут, °', ch: 'Тексеру' }, none: '—', eyeW: 'құлағы', pointW: 'ұшы' },
      { scene: 'A bowl of water, a needle on a cork, a degree scale, a compass and a magnet', dir: 'Stroking direction', dirs: { '1': 'From the eye to the point', '-1': 'From the point to the eye' }, stroke: 'Stroke the needle', mag: 'Magnet on the east side', mags: { off: 'No', on: 'Yes' }, d: 'Distance to the magnet', end: 'End that points north', ends: { eye: 'The eye', point: 'The point' }, az: 'Bearing', need: 'Magnetise the needle, wait until it stops, then enter the bearing.', ok: 'Correct!', bad: (e: string, a: string) => `Wrong. The ${e} points north, bearing ${a}°.`, strokes: 'Strokes', ref: 'Compass', col: { n: 'No.', d: 'Magnet, cm', e: 'End', a: 'Bearing, °', ch: 'Check' }, none: '—', eyeW: 'eye', pointW: 'point' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let dir: 1 | -1 = 1, m = 0, strokes = 0, a = 0.9, w = 0, hold = false, mag = false, d = 30, sweep = -1, sweepDir: 1 | -1 = 1;
    const Bm = () => (mag ? magnetField(d / 100) : 0);
    const field = () => { const bx = -Bm(), by = -B_EARTH; return { B: Math.hypot(bx, by), b: Math.atan2(by, bx) }; };
    const northEnd = () => (m >= 0 ? 'eye' : 'point');
    const trueAz = () => azimuth(Bm());
    const dS = c.select<string>({ label: S.dir, options: ['1', '-1'].map((v) => ({ value: v, text: S.dirs[v as '1'] })), value: '1', onChange: (v) => { dir = v === '1' ? 1 : -1; } });
    const sB = c.button(S.stroke, () => { if (sweep >= 0) return; sweep = 0; sweepDir = dir; });
    const mS = c.select<'off' | 'on'>({ label: S.mag, options: (['off', 'on'] as const).map((v) => ({ value: v, text: S.mags[v] })), value: 'off', onChange: (v) => { mag = v === 'on'; } });
    const rS = c.slider({ label: S.d, unit: c.t('см', 'cm'), min: 26, max: 45, step: 1, value: d, onInput: (v) => { d = v; } });
    const eS = c.select<'eye' | 'point'>({ label: S.end, options: (['eye', 'point'] as const).map((v) => ({ value: v, text: S.ends[v] })), value: 'eye', onChange: () => {} });
    const aE = c.entry({ label: S.az, unit: '°' });
    type Row = { d: number | null; end: 'eye' | 'point'; az: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = aE.read();
      if (v === null || Math.abs(m) < 0.004 || Math.abs(w) > 0.05) { c.msg.say(S.need); return; }
      const t = trueAz(), diff = Math.abs(((v - t + 540) % 360) - 180), ok = diff <= 3 && eS.value === northEnd();
      table.add({ d: mag ? d : null, end: eS.value, az: v, ok });
      c.msg.say(ok ? S.ok : S.bad(northEnd() === 'eye' ? S.eyeW : S.pointW, c.n(t, 0)));
      c.result({ magnet_cm: mag ? d : 0, end: eS.value, bearing: v });
    }, 'pri');
    c.panel(c.group('', dS.el, c.acts(sB), mS.el, rS.el), c.group('', eS.el, aE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.d, cell: (r) => (r.d === null ? S.none : c.n(r.d, 0)) },
      { head: S.col.e, cell: (r) => S.ends[r.end] },
      { head: S.col.a, cell: (r) => c.n(r.az, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    drag(st, (x, y) => Math.hypot(x - BX, y - BY) < R, (x, y) => { hold = true; a = Math.atan2(y - BY, x - BX); w = 0; }, () => { hold = false; });

    const needle = (ang: number, L: number) => {
      ctx.save(); ctx.translate(BX, BY); ctx.rotate(ang);
      ctx.fillStyle = '#7c838f'; ctx.beginPath(); ctx.moveTo(L / 2, -2.5); ctx.lineTo(-L / 2 + 12, -2.5); ctx.lineTo(-L / 2, 0); ctx.lineTo(-L / 2 + 12, 2.5); ctx.lineTo(L / 2, 2.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#4b515b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(L / 2 - 6, 0, 4, 1.6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    };
    c.loop((dt) => {
      if (sweep >= 0) { sweep += dt / 0.6; if (sweep >= 1) { sweep = -1; m = afterStroke(m, sweepDir); strokes++; } }
      const f = field();
      if (!hold) for (let i = 0; i < 4; i++) [a, w] = step(a, w, m, f.B, f.b, dt / 4);
      st.begin();
      kit.circle(ctx, BX, BY, R + 28, '#f8f8fa', D.line, 1.5);
      for (let g = 0; g < 360; g += 5) {
        const t = (g - 90) * Math.PI / 180, L = g % 30 === 0 ? 12 : g % 10 === 0 ? 8 : 5;
        kit.line(ctx, BX + Math.cos(t) * (R + 28), BY + Math.sin(t) * (R + 28), BX + Math.cos(t) * (R + 28 - L), BY + Math.sin(t) * (R + 28 - L), D.ink, g % 30 ? 0.8 : 1.3);
        if (g % 30 === 0) kit.txt(ctx, String(g), BX + Math.cos(t) * (R + 40), BY + Math.sin(t) * (R + 40), { size: 11, color: D.mute });
      }
      kit.circle(ctx, BX, BY, R, 'rgba(150,196,236,0.55)', D.waterLine, 2);
      kit.circle(ctx, BX, BY, 22, '#d9b383', '#a27b4e', 1.5);
      // the eye end points along a: the eye is drawn at +L/2
      needle(a, L);
      if (sweep >= 0) { const q = kit.lerp(L / 2, -L / 2, sweepDir > 0 ? sweep : 1 - sweep); drawBar(ctx, BX + Math.cos(a) * q, BY + Math.sin(a) * q - 34, 64, 20, Math.PI / 2); }
      if (mag) { const mx = BX + d * PX; drawBar(ctx, mx, BY, 64, 22, Math.PI); kit.line(ctx, BX, BY + 185, mx, BY + 185, D.mute, 1, [4, 3]); kit.line(ctx, mx, BY + 14, mx, BY + 190, D.mute, 1, [4, 3]); kit.txt(ctx, `${c.n(d, 0)} ${c.t('см', 'cm')}`, (BX + mx) / 2, BY + 197, { size: 11, color: D.mute }); }
      kit.txt(ctx, c.t('С', 'N'), BX, BY - R - 60, { size: 14, weight: 700 });
      compass(ctx, 790, 90, 46, -Math.PI / 2, { lang: c.lang });
      kit.txt(ctx, S.ref, 790, 152, { size: 12, color: D.mute });
      kit.txt(ctx, `${S.strokes}: ${strokes}`, 700, 200, { size: 13, align: 'left' });
    });
    c.msg.say(c.t('Алдымен инені магнитпен бірнеше рет үйкеңіз.', 'First stroke the needle with the magnet several times.'));
  },
});
