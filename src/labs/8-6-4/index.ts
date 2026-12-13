/** 8.6-4 Put sheets of different materials between a magnet and a paper clip (and a field probe): which ones block the field? */
import * as kit from '../../kit';
import { MATERIALS, fieldBehind, clipHolds, screens } from './physics';
import { drawBar, dialMeter } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Магнит өрісінің әртүрлі материалдардан жасалған пластинкалар арқылы өтетінін не өтпейтінін тексеру.',
    equipment: ['Штативке бекітілген жолақ магнит', 'Жіпке байланған қағаз қыстырғыш', 'Тесламетр (магнит өрісінің индукциясын өлшейтін құрал)', 'Қалыңдығы $0,5$ мм пластинкалар: қағаз, шыны, пластмасса, фанера, алюминий, мыс, болат'],
    theory: [
      'Магнит өрісі көптеген заттар арқылы еркін өтеді: қағаз, шыны, ағаш, пластмасса, тіпті алюминий мен мыс өрісті әлсіретпейді.',
      'Темір, болат, никель сияқты ферромагнетиктер өрісте күшті магниттеледі де, күш сызықтарын өз ішінен «бұрып» өткізеді. Сондықтан болат пластинканың артында өріс әлсірейді. Бұл — магниттік экрандау.',
      'Өрістің қаншалықты әлсірегенін өріс индукцияларының қатынасымен бағалайды: $$k = B/{B_0}$$ мұндағы $B_0$ — пластинка жоқ кездегі өріс.',
    ],
    steps: [
      'Пластинкасыз тесламетр көрсетуін $B_0$ оқып, кестеге жазыңыз. Қыстырғыш жіпте «қалқып» тұрғанына көз жеткізіңіз.',
      'Материалды таңдап, магнит пен қыстырғыштың арасына $1$, $2$, $3$, $4$ пластинка салыңыз. Әр жолы тесламетр көрсетуін $B$ оқып, кестеге жазыңыз.',
      'Қыстырғыштың құлаған-құламағанын бақылаңыз.',
      'Барлық материалдармен қайталап, қай материал өрісті экрандайтынын анықтаңыз.',
    ],
    questions: [
      'Қандай материалдар магнит өрісін өткізеді?',
      'Неге болат пластинка қыстырғышты құлатып жібереді?',
      'Сезімтал құралдарды сыртқы магнит өрісінен қалай қорғауға болады?',
    ],
  },
  en: {
    aim: 'To test whether a magnetic field passes through sheets made of different materials.',
    equipment: ['A bar magnet on a stand', 'A paper clip on a thread', 'A teslameter (measures the magnetic field)', 'Sheets $0.5$ mm thick: paper, glass, plastic, plywood, aluminium, copper, steel'],
    theory: [
      'A magnetic field passes freely through most substances: paper, glass, wood, plastic, and even aluminium and copper do not weaken it.',
      'Ferromagnetic materials such as iron, steel and nickel become strongly magnetised and lead the field lines along inside themselves. So the field behind a steel sheet is weaker. This is magnetic screening.',
      'How much the field is weakened is judged by the ratio $$k = B/{B_0}$$ where $B_0$ is the field with no sheet.',
    ],
    steps: [
      'With no sheet, read the teslameter $B_0$ and enter it. Check that the clip "floats" on its thread.',
      'Choose a material and put $1$, $2$, $3$, $4$ sheets between the magnet and the clip. Each time read the teslameter $B$ and enter it.',
      'Watch whether the clip falls.',
      'Repeat with all the materials and find which material screens the field.',
    ],
    questions: [
      'Which materials let the magnetic field through?',
      'Why does a steel sheet make the clip fall?',
      'How can sensitive instruments be protected from outside magnetic fields?',
    ],
  },
};

const W = 900, H = 460, MX = 290, FACE = 150, CLIP = 196, FLOOR = 420;
type Row = { m: number; n: number; B: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативтегі магнит, пластинкалар, жіптегі қыстырғыш және тесламетр', mat: 'Материал', n: 'Пластинкалар саны', B: 'Тесламетр көрсетуі B', need: 'Тесламетр көрсетуін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. B = ${v} мТл.`, col: { n: '№', m: 'Материал', k: 'Пласт. саны', B: 'B, мТл', r: 'B/B₀', s: 'Экрандай ма?', h: 'Қыстырғыш', ch: 'Тексеру' }, yes: 'иә', no: 'жоқ', up: 'тұр', down: 'құлады', probe: 'Зонд', chart: 'Өріс индукциясының пластинкалар санына тәуелділігі', tm: 'Тесламетр' },
      { scene: 'A magnet on a stand, sheets, a clip on a thread and a teslameter', mat: 'Material', n: 'Number of sheets', B: 'Teslameter reading B', need: 'Enter the teslameter reading.', ok: 'Correct!', bad: (v: string) => `Wrong. B = ${v} mT.`, col: { n: 'No.', m: 'Material', k: 'Sheets', B: 'B, mT', r: 'B/B₀', s: 'Screens?', h: 'Clip', ch: 'Check' }, yes: 'yes', no: 'no', up: 'stays up', down: 'fell', probe: 'Probe', chart: 'Field against the number of sheets', tm: 'Teslameter' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, n = 0, shown = 40, y = CLIP, v = 0;
    const mat = () => MATERIALS[mi];
    const B = () => fieldBehind(mat().t, n);
    const mS = c.select<string>({ label: S.mat, options: MATERIALS.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (x) => { mi = Number(x); bE.clear(); } });
    const nS = c.slider({ label: S.n, unit: '', min: 0, max: 4, step: 1, value: 0, onInput: (x) => { n = x; bE.clear(); } });
    const bE = c.entry({ label: S.B, unit: c.t('мТл', 'mT') });
    const recB = c.button(c.w.record, () => {
      const a = bE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - B()) <= 0.5 + 1e-9;
      table.add({ m: mi, n, B: a, ok });
      let s = series.get(mi);
      if (!s) { s = chart.add({ name: mat()[c.lang], color: ['#b08a3e', '#4dabf7', '#e64980', '#a0522d', '#868e96', '#d9480f', '#343a40'][mi], points: [], dots: true }); series.set(mi, s); }
      s.points.push([n, a]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(B(), 1)));
      c.result({ material: mat().id, sheets: n, B_mT: a });
    }, 'pri');
    c.panel(c.group('', mS.el, nS.el), c.group('', bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MATERIALS[r.m][c.lang] },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.B, cell: (r) => c.n(r.B, 0) },
      { head: S.col.r, cell: (r) => c.n(fieldBehind(MATERIALS[r.m].t, r.n) / fieldBehind(1, 0), 2) },
      { head: S.col.s, cell: (r) => (screens(MATERIALS[r.m].t, r.n) ? S.yes : S.no) },
      { head: S.col.h, cell: (r) => (clipHolds(fieldBehind(MATERIALS[r.m].t, r.n)) ? S.up : S.down) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('пластинкалар саны', 'sheets'), yLabel: c.t('B, мТл', 'B, mT'), x: [0, 4], y: [0, 45], legend: true });
    const series = new Map<number, ReturnType<typeof chart.add>>();

    c.loop((dt) => {
      shown += (B() - shown) * Math.min(1, dt * 5);
      const hold = clipHolds(B());
      if (hold) { y += (CLIP - y) * Math.min(1, dt * 6); v = 0; } else { v += 900 * dt; y = Math.min(FLOOR - 30, y + v * dt); }
      st.begin();
      // stand
      kit.box(ctx, 90, FLOOR, 520, 14, D.wood, D.woodDark, 2);
      kit.box(ctx, 120, 20, 12, FLOOR - 20, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 120, 34, MX - 120, 10, '#c3c7cf', D.metalDark, 2);
      drawBar(ctx, MX, FACE - 60, 120, 34, Math.PI / 2);
      // sheets in the gap
      for (let i = 0; i < n; i++) kit.box(ctx, MX - 110, FACE + 6 + i * 6, 220, 5, mat().color, D.line, 1);
      // thread and clip
      kit.line(ctx, MX, FLOOR, MX + (hold ? 0 : 30), y + 22, '#555', 1);
      ctx.save(); ctx.translate(MX + (hold ? 0 : 30), y);
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(-6, 0, 12, 26, 6); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-3, 5, 6, 17, 3); ctx.stroke();
      ctx.restore();
      kit.circle(ctx, MX, FLOOR, 4, D.ink, null);
      // probe and meter
      kit.box(ctx, MX + 24, CLIP + 4, 330, 10, '#5b616b', D.ink, 4);
      kit.box(ctx, MX + 18, CLIP + 2, 12, 14, '#d9a400', D.ink, 2);
      kit.txt(ctx, S.probe, MX + 120, CLIP + 28, { size: 11, color: D.mute });
      kit.line(ctx, MX + 354, CLIP + 9, 740, 189, '#333', 2);
      dialMeter(ctx, 740, 160, 100, shown, { max: 50, minor: 1, major: 10, unit: c.t('мТл', 'mT'), lang: c.lang, digits: 0 });
      kit.txt(ctx, S.tm, 740, 40, { size: 12, color: D.mute });
      kit.txt(ctx, `${mat()[c.lang]}: ${n}`, MX + 130, FACE + 14, { size: 12, align: 'left', color: D.mute });
    });
    c.msg.say(c.t('Материалды және пластинкалар санын таңдап, тесламетрді оқыңыз.', 'Choose a material and the number of sheets, then read the teslameter.'));
  },
});
