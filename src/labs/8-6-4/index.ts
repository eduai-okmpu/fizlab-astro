/** 8.6-4 Put sheets of different materials between a magnet and a paper clip (and a field probe): which ones block the field? */
import * as kit from '../../kit';
import { MATERIALS, B0, fieldBehind, clipHolds, screens } from './physics';
import { drawBar } from '../_lib/C-magnet';
import * as B from '../_lib/B-circuit';
import { meterZ } from '../_lib/QA-J';
import { paperClip, hallProbe, cable, label } from '../_lib/QA-R';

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
      'Пластинкасыз тесламетр көрсетуін $B_0$ ұлғайтқыштан оқып, кестеге жазыңыз (бөлік құны $1$ мТл). Қыстырғыш жіпте «қалқып» тұрғанына көз жеткізіңіз.',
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
      'With no sheet, read the teslameter $B_0$ in the magnifier and enter it (one division is $1$ mT). Check that the clip "floats" on its thread.',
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

const W = 900, H = 440, MX = 260, FACE = 150, CLIP = 214, FLOOR = 404;
const TM: B.MeterGeo = { x: 604, y: 34, w: 270, h: 200 };
const SC: B.Scale = { max: 50, minor: 1, major: 10 };
const LINES = [-60, -30, 0, 30, 60];
type Row = { m: number; n: number; B: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Штативтегі магнит, пластинкалар, жіптегі қыстырғыш, тесламетр зонды және ұлғайтқышы бар тесламетр', mat: 'Материал', n: 'Пластинкалар саны', B: 'Тесламетр көрсетуі B', need: 'Тесламетр көрсетуін жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. B = ${v} мТл.`, col: { n: '№', m: 'Материал', k: 'Пласт. саны', B: 'B, мТл', r: 'B/B₀', s: 'Экрандай ма?', h: 'Қыстырғыш', ch: 'Тексеру' }, yes: 'иә', no: 'жоқ', up: 'тұр', down: 'құлады', probe: 'Зонд', chart: 'Өріс индукциясының пластинкалар санына тәуелділігі', tm: 'Тесламетр', zoom: 'Ұлғайтқыш', none: 'Пластинка жоқ', fell: 'Қыстырғыш құлады!', thread: 'жіп' },
      { scene: 'A magnet on a stand, sheets, a clip on a thread, the probe of a teslameter and the teslameter with a magnifier', mat: 'Material', n: 'Number of sheets', B: 'Teslameter reading B', need: 'Enter the teslameter reading.', ok: 'Correct!', bad: (v: string) => `Wrong. B = ${v} mT.`, col: { n: 'No.', m: 'Material', k: 'Sheets', B: 'B, mT', r: 'B/B₀', s: 'Screens?', h: 'Clip', ch: 'Check' }, yes: 'yes', no: 'no', up: 'stays up', down: 'fell', probe: 'Probe', chart: 'Field against the number of sheets', tm: 'Teslameter', zoom: 'Magnifier', none: 'No sheet', fell: 'The clip fell!', thread: 'thread' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 0, n = 0, shown = B0, y = CLIP, v = 0;
    const mat = () => MATERIALS[mi];
    const Bt = () => fieldBehind(mat().t, n);
    const mS = c.select<string>({ label: S.mat, options: MATERIALS.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (x) => { mi = Number(x); bE.clear(); } });
    const nS = c.slider({ label: S.n, unit: '', min: 0, max: 4, step: 1, value: 0, onInput: (x) => { n = x; bE.clear(); } });
    const bE = c.entry({ label: S.B, unit: c.t('мТл', 'mT') });
    const recB = c.button(c.w.record, () => {
      const a = bE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = B.readOk(a, Bt(), SC.minor);
      table.add({ m: mi, n, B: a, ok });
      let s = series.get(mi);
      if (!s) { s = chart.add({ name: mat()[c.lang], color: ['#b08a3e', '#4dabf7', '#e64980', '#a0522d', '#868e96', '#d9480f', '#343a40'][mi], points: [], dots: true }); series.set(mi, s); }
      s.points.push([n, a]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(Bt(), 1), 0)));
      c.result({ material: mat().id, sheets: n, B_mT: a });
    }, 'pri');
    c.panel(c.group('', mS.el, nS.el), c.group('', bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MATERIALS[r.m][c.lang] },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.B, cell: (r) => c.n(r.B, 0) },
      { head: S.col.r, cell: (r) => c.n(r.B / B0, 2) },
      { head: S.col.s, cell: (r) => (screens(MATERIALS[r.m].t, r.n) ? S.yes : S.no) },
      { head: S.col.h, cell: (r) => (clipHolds(fieldBehind(MATERIALS[r.m].t, r.n)) ? S.up : S.down) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('пластинкалар саны', 'sheets'), yLabel: c.t('B, мТл', 'B, mT'), x: [0, 4], y: [0, 45], legend: true });
    const series = new Map<number, ReturnType<typeof chart.add>>();
    let wasUp = true;

    c.view3d(() => ({ mat: mat(), n, B: shown, y, up: clipHolds(Bt()) }));
    c.loop((dt) => {
      shown += (Bt() - shown) * Math.min(1, dt * 5);
      const hold = clipHolds(Bt());
      if (hold) { y += (CLIP - y) * Math.min(1, dt * 6); v = 0; } else { v += 900 * dt; y = Math.min(FLOOR - 28, y + v * dt); }
      if (wasUp && !hold) c.msg.say(S.fell);
      wasUp = hold;
      st.begin();
      // stand with the magnet, N pole down
      kit.box(ctx, 40, FLOOR, 500, 14, D.wood, D.woodDark, 2);
      kit.box(ctx, 76, 22, 12, FLOOR - 22, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, 70, 36, MX - 70 + 24, 10, '#c3c7cf', D.metalDark, 2);
      kit.box(ctx, MX - 24, 30, 48, 22, '#9aa1ab', D.metalDark, 3);
      drawBar(ctx, MX, FACE - 60, 120, 36, Math.PI / 2);
      // field lines from the N face: a steel stack leads most of them sideways, the rest reach the clip
      const sheetTop = FACE + 8, sheetBot = sheetTop + n * 7, pass = Math.round((LINES.length * Bt()) / B0);
      ctx.setLineDash([4, 4]);
      LINES.forEach((dx, k) => {
        const through = Math.abs(dx) <= ((pass - 1) / 2) * 30 + 1;
        ctx.strokeStyle = 'rgba(29,43,216,0.45)'; ctx.lineWidth = 1.4; ctx.beginPath();
        ctx.moveTo(MX + dx * 0.25, FACE);
        if (through || n === 0) ctx.quadraticCurveTo(MX + dx * 0.6, (FACE + CLIP) / 2, MX + dx * 0.35, CLIP + 30);
        else { ctx.lineTo(MX + dx * 0.4, sheetTop + 2); ctx.lineTo(MX + Math.sign(dx || (k - 2)) * 104, sheetTop + 3); }
        ctx.stroke();
      });
      ctx.setLineDash([]);
      // the stack of sheets in the gap; field lines led along a steel stack leave its ends and turn back to the S pole
      for (let i = 0; i < n; i++) kit.box(ctx, MX - 105, sheetTop + i * 7, 210, 6, mat().color, D.line, 1);
      if (n > 0 && pass < LINES.length) {
        ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(29,43,216,0.45)'; ctx.lineWidth = 1.4;
        for (const sd of [-1, 1]) for (let k = 0; k < Math.ceil((LINES.length - pass) / 2); k++) {
          const ey = sheetTop + 3 + k * 5;
          ctx.beginPath(); ctx.moveTo(MX + sd * 105, ey);
          ctx.bezierCurveTo(MX + sd * (150 + k * 22), ey + 10, MX + sd * (130 + k * 18), 50, MX + sd * 26, 44 + k * 8); ctx.stroke();
        }
        ctx.setLineDash([]);
      }
      label(ctx, n ? `${mat()[c.lang]} × ${n}` : S.none, MX + 112, sheetTop + Math.max(n, 1) * 3.5, { align: 'left', size: 12, color: D.ink });
      // thread from the table to the clip
      const cx = MX + (hold ? 0 : 34);
      kit.line(ctx, MX, FLOOR, cx, y + 24, '#555', 1);
      paperClip(ctx, cx, y, 0, 1.15);
      kit.circle(ctx, MX, FLOOR, 4, D.ink, null);
      label(ctx, S.thread, MX - 16, (FLOOR + CLIP) / 2 + 40, { align: 'right' });
      // probe right beside the clip, its cable to the teslameter
      hallProbe(ctx, MX + 20, CLIP + 12, 540, S.probe);
      cable(ctx, [540, CLIP + 12], [TM.x + TM.w / 2, TM.y + TM.h], 70);
      meterZ(ctx, TM, shown, SC, { letter: c.t('мТл', 'mT'), unit: S.tm, lang: c.lang }, [TM.x, TM.y + TM.h + 28, TM.w, 110], S.zoom);
    });
    c.msg.say(c.t('Материалды және пластинкалар санын таңдап, тесламетрді ұлғайтқыштан оқыңыз.', 'Choose a material and the number of sheets, then read the teslameter in the magnifier.'));
  },
});
