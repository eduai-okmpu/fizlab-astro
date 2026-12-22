/** 10.4A-3 Magnetic induction of a permanent magnet: a Hall-probe teslameter moved along the axis of the magnet. */
import * as kit from '../../kit';
import { MAGNETS, RANGES, axialField, remanenceFrom, bestRange } from './physics';
import { dialMeter, drag } from '../_lib/C-magnet';
import { tag } from '../_lib/K-mag';
import { zoom } from '../_lib/QA-A';
import { faceLines } from '../_lib/QA-K';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрақты магниттің полюсіндегі және оның осіндегі магнит индукциясын тесламетрмен өлшеу, индукцияның полюстен қашықтыққа тәуелділігін зерттеу және магнит материалының қалдық индукциясын бағалау.',
    equipment: ['Холл датчигі бар тесламетр (өлшеу шегі $20$, $200$, $1000$ мТл)', 'Феррит, неодим және алнико магниттері', 'Миллиметрлік сызғыш, штатив'],
    theory: [
      'Магнит индукциясы $B$ — магнит өрісінің күштік сипаттамасы, өлшем бірлігі тесла (Тл). Тесламетрдің датчигінде Холл эффектісі пайда болады: оның кернеуі $B$-ға пропорционал.',
      'Ұзындығы $L$, радиусы $R$ цилиндр магниттің осінде, полюстен $z$ қашықтықта: $$B(z) = {B_r}/2 ({L + z}/{√{R^2 + (L + z)^2}} - z/{√{R^2 + z^2}})$$ мұндағы $B_r$ — материалдың қалдық индукциясы.',
      'Полюстің дәл бетінде ($z = 0$): $$B_0 = {B_r}/2 · L/{√{R^2 + L^2}}$$ Бұдан $B_r = {2 B_0 √{R^2 + L^2}}/L$. Магниттен алыстаған сайын индукция тез кемиді.',
    ],
    steps: [
      'Магнитті таңдаңыз. Датчикті полюстің бетіне ($z = 0$) қойып, тесламетрдің қолайлы өлшеу шегін таңдаңыз.',
      'Тесламетрдің көрсетуін $B$ ұлғайтқыштан оқып, кестеге жазыңыз.',
      'Датчикті тышқанмен немесе жүгірткімен $2$ мм-ден жылжытып, $z = 40$ мм-ге дейін өлшеңіз. Өлшеу шегін көрсеткіш шкаланың ортасына жақын болатындай ауыстырып отырыңыз.',
      'Басқа магниттермен қайталаңыз. $B(z)$ графиктерін салыстырып, әр магнит үшін $B_r$ мәнін бағалаңыз.',
    ],
    questions: [
      'Магниттен қашықтаған сайын индукция қалай өзгереді? Қашықтық екі есе артса, $B$ неше есе кемиді?',
      'Қай магниттің полюсіндегі индукция ең үлкен? Неге?',
      'Неге неодим мен алнико магниттерінің $B_r$ мәндері жақын болса да, олардың полюсіндегі $B_0$ әр түрлі?',
      'Неге өлшеу шегін көрсеткіш шкаланың үлкен бөлігіне ауытқитындай таңдау керек?',
    ],
  },
  en: {
    aim: 'To measure the magnetic induction at the pole of a permanent magnet and along its axis with a teslameter, to study how it depends on the distance from the pole, and to estimate the remanence of the magnet material.',
    equipment: ['A teslameter with a Hall probe (ranges $20$, $200$, $1000$ mT)', 'Ferrite, neodymium and alnico magnets', 'A millimetre ruler and a stand'],
    theory: [
      'The magnetic induction $B$ describes how strongly a magnetic field acts; its unit is the tesla (T). In the teslameter probe the Hall effect gives a voltage proportional to $B$.',
      'On the axis of a cylinder magnet of length $L$ and radius $R$, at a distance $z$ from the pole: $$B(z) = {B_r}/2 ({L + z}/{√{R^2 + (L + z)^2}} - z/{√{R^2 + z^2}})$$ where $B_r$ is the remanence of the material.',
      'Right at the pole face ($z = 0$): $$B_0 = {B_r}/2 · L/{√{R^2 + L^2}}$$ so $B_r = {2 B_0 √{R^2 + L^2}}/L$. The induction falls off quickly away from the magnet.',
    ],
    steps: [
      'Choose a magnet. Put the probe at the pole face ($z = 0$) and choose a suitable teslameter range.',
      'Read the teslameter $B$ on the magnifier and record it.',
      'Move the probe in $2$ mm steps with the mouse or the slider up to $z = 40$ mm. Change the range so that the needle stays well up the scale.',
      'Repeat with the other magnets. Compare the $B(z)$ graphs and estimate $B_r$ for each magnet.',
    ],
    questions: [
      'How does the induction change as you move away from the magnet? How many times smaller is $B$ when the distance doubles?',
      'Which magnet has the largest induction at its pole? Why?',
      'Why is $B_0$ different for the neodymium and alnico magnets although their $B_r$ are close?',
      'Why should you choose a range on which the needle moves over a large part of the scale?',
    ],
  },
};

const W = 900, H = 470, AY = 330, PF = 330, PX = 7, MX = 735, MY = 150, MR = 118, COLS = ['#868e96', '#2f6fdf', '#d9822b'];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Цилиндр магнит және оның өріс сызықтары, Холл датчигі, миллиметрлік сызғыш және тесламетр', mag: 'Магнит', z: 'Полюстен қашықтық z', rng: 'Өлшеу шегі', B: 'Тесламетр көрсетуі B', need: 'Көрсетуді жазыңыз.', over: 'Көрсеткіш шкаладан асып кетті. Үлкенірек өлшеу шегін таңдаңыз.', small: 'Көрсеткіш тым аз ауытқыды. Кішірек өлшеу шегін таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. B = ${v} мТл.`, probe: 'Холл датчигі', zoom: 'Ұлғайтқыш', tm: 'Тесламетр', cut: 'магнит қысқартып көрсетілген', br: (v: string) => `Полюстегі өлшеуден: Br ≈ ${v} Тл.`, col: { n: '№', m: 'Магнит', z: 'z, мм', r: 'Шек, мТл', B: 'B, мТл', Bt: 'Формула бойынша B, мТл', ch: 'Тексеру' }, chart: 'Магнит индукциясының полюстен қашықтыққа тәуелділігі', mm: 'мм', mT: 'мТл', theo: 'формула' },
      { scene: 'A cylinder magnet with its field lines, a Hall probe, a millimetre ruler and a teslameter', mag: 'Magnet', z: 'Distance from the pole z', rng: 'Range', B: 'Teslameter reading B', need: 'Enter the reading.', over: 'The needle is off the scale. Choose a larger range.', small: 'The needle hardly moved. Choose a smaller range.', ok: 'Correct!', bad: (v: string) => `Wrong. B = ${v} mT.`, probe: 'Hall probe', zoom: 'Magnifier', tm: 'Teslameter', cut: 'magnet shown shortened', br: (v: string) => `From the reading at the pole: Br ≈ ${v} T.`, col: { n: 'No.', m: 'Magnet', z: 'z, mm', r: 'Range, mT', B: 'B, mT', Bt: 'B from the formula, mT', ch: 'Check' }, chart: 'Induction against the distance from the pole', mm: 'mm', mT: 'mT', theo: 'formula' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mi = 1, z = 0, ri = 2, shown = 0;
    const mag = () => MAGNETS[mi], rng = () => RANGES[ri];
    const Bm = () => axialField(mag().Br, mag().R, mag().L, z / 1000) * 1000;
    const lines = MAGNETS.map((m) => faceLines(m.R * 1000 * PX, m.L * 1000 * PX, [-300, 900, -100, 760], PF, AY, [0.15, 0.35, 0.55, 0.75, 0.92]));
    const mS = c.select<string>({ label: S.mag, options: MAGNETS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '1', onChange: (v) => { mi = Number(v); bE.clear(); } });
    const zS = c.slider({ label: S.z, unit: S.mm, min: 0, max: 40, step: 2, value: 0, onInput: (v) => { z = v; bE.clear(); } });
    const rS = c.select<string>({ label: S.rng, options: RANGES.map((r, i) => ({ value: String(i), text: `0…${r.max} ${S.mT}` })), value: '2', onChange: (v) => { ri = Number(v); bE.clear(); } });
    const bE = c.entry({ label: S.B, unit: S.mT });
    const brN = c.note('');
    type Row = { m: number; z: number; r: number; B: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (Bm() > rng().max * 1.01) { c.msg.say(S.over); return; }
      if (ri > bestRange(Bm()) && Bm() < RANGES[ri - 1].max * 0.9) { c.msg.say(S.small); return; }
      const a = bE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - Bm()) <= rng().minor / 2 + 1e-9 + kit.slack(Bm());
      table.add({ m: mi, z, r: rng().max, B: a, ok });
      series[mi].points.push([z, a]); series[mi].points.sort((p, q) => p[0] - q[0]);
      if (!theo[mi].points.length) for (let q = 0; q <= 40; q += 0.5) theo[mi].points.push([q, axialField(mag().Br, mag().R, mag().L, q / 1000) * 1000]);
      chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Bm(), rng().minor < 1 ? 1 : 0)));
      if (z === 0) brN.set(S.br(c.n(remanenceFrom(a / 1000, mag().R, mag().L), 2)));
      c.result({ magnet: mag().id, z_mm: z, B_mT: a });
    }, 'pri');
    c.panel(c.group('', mS.el, zS.el, rS.el), c.group('', bE.el, c.acts(recB), brN.el));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => MAGNETS[r.m][c.lang] },
      { head: S.col.z, cell: (r) => c.n(r.z, 0) },
      { head: S.col.r, cell: (r) => c.n(r.r, 0) },
      { head: S.col.B, cell: (r) => c.n(r.B, r.r <= 20 ? 1 : 0) },
      { head: S.col.Bt, cell: (r) => c.n(axialField(MAGNETS[r.m].Br, MAGNETS[r.m].R, MAGNETS[r.m].L, r.z / 1000) * 1000, 1) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('z, мм', 'z, mm'), yLabel: c.t('B, мТл', 'B, mT'), x: [0, 40], y: [0, 100], autoY: true, legend: true });
    const theo = MAGNETS.map((_, i) => chart.add({ name: '', color: COLS[i], points: [], dash: [5, 4] }));
    const series = MAGNETS.map((x, i) => chart.add({ name: x[c.lang], color: COLS[i], points: [], dots: true }));
    const tipX = () => PF + z * PX;
    drag(st, (x, y) => Math.abs(y - AY) < 18 && x > tipX() - 10 && x < tipX() + 210, (x) => {
      zS.set(kit.clamp(Math.round((x - PF) / PX / 2) * 2, 0, 40));
    });

    const meterPic = () => dialMeter(ctx, MX, MY, MR, shown, { max: rng().max, minor: rng().minor, major: rng().major, unit: S.mT, lang: c.lang, digits: 0 });
    c.view3d(() => ({ mag: mag(), z, B: Bm() }));
    c.loop((dt) => {
      shown += (Bm() - shown) * Math.min(1, dt * 6);
      st.begin();
      // field lines of the magnet (traced from its north face), then the magnet itself
      const m = mag(), full = m.L * 1000 * PX, len = Math.min(full, 300), hh = m.R * 1000 * PX;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 206, W, H - 206); ctx.clip();
      ctx.strokeStyle = 'rgba(29,43,216,0.32)'; ctx.lineWidth = 1.3;
      for (const ln of lines[mi]) {
        ctx.beginPath(); ln.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
        const k = Math.min(ln.length - 2, 60);
        if (k > 2 && k < ln.length - 1) kit.arrow(ctx, ln[k - 2][0], ln[k - 2][1], ln[k][0], ln[k][1], 'rgba(29,43,216,0.55)', 1.3, 7);
      }
      ctx.restore();
      kit.box(ctx, PF - len, AY - hh, len, hh * 2, m.color, D.ink, 2);
      const nw = Math.min(len / 2, 60);
      kit.box(ctx, PF - nw, AY - hh, nw, hh * 2, '#d64535', D.ink, 2);
      kit.box(ctx, PF - len, AY - hh, Math.min(len - nw, 60), hh * 2, '#3b6fd8', D.ink, 2);
      kit.txt(ctx, 'N', PF - nw / 2, AY, { size: 13, weight: 700, color: '#fff' });
      kit.txt(ctx, 'S', PF - len + Math.min(len - nw, 60) / 2, AY, { size: 13, weight: 700, color: '#fff' });
      if (full > len) { // break marks: the long alnico rod is drawn shorter
        ctx.fillStyle = '#fff'; ctx.fillRect(PF - len + 72, AY - hh - 2, 10, hh * 2 + 4);
        kit.line(ctx, PF - len + 70, AY - hh - 4, PF - len + 76, AY + hh + 4, D.ink, 1.5); kit.line(ctx, PF - len + 78, AY - hh - 4, PF - len + 84, AY + hh + 4, D.ink, 1.5);
        kit.txt(ctx, S.cut, PF - len / 2, AY + hh + 32, { size: 10, color: D.mute });
      }
      kit.txt(ctx, m[c.lang], PF - len / 2, AY - hh - 16, { size: 12, weight: 600, color: D.ink, bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, `L = ${c.n(m.L * 1000, 0)} ${S.mm}, R = ${c.n(m.R * 1000, 1)} ${S.mm}`, PF - 8, AY + hh + 16, { size: 11, color: D.mute, align: 'right', bg: 'rgba(255,255,255,0.85)' });
      // ruler along the axis, zero at the pole face
      kit.box(ctx, PF - 6, AY + 14, 40 * PX + 12, 28, '#f3e3b9', D.woodDark, 2);
      kit.scale(ctx, { x: PF, y: AY + 14, from: 0, to: 40, px: PX, minor: 1, major: 10, side: -1, tick: 9, size: 10 });
      kit.txt(ctx, `z, ${S.mm}`, PF + 40 * PX + 28, AY + 28, { size: 11, color: D.mute });
      // Hall probe: the sensor at the tip, a thin rod and a handle; cable to the teslameter
      const tx = tipX();
      kit.line(ctx, tx + 3, AY + 5, tx + 3, AY + 14, D.ac, 1.2);
      kit.box(ctx, tx, AY - 3, 170, 6, '#5c6370', D.ink, 2);
      kit.box(ctx, tx + 170, AY - 10, 44, 20, '#2f3440', D.ink, 4);
      kit.box(ctx, tx - 1, AY - 5, 8, 10, '#f2f3f6', D.ink, 1);
      ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(tx + 214, AY); ctx.bezierCurveTo(tx + 260, AY, MX + 40, MY + 120, MX, MY + 38); ctx.stroke();
      tag(ctx, S.probe, tx + 20, AY - 20, D.mute, 11);
      tag(ctx, `z = ${c.n(z, 0)} ${S.mm}`, tx + 20, AY + 58, D.ink, 12);
      // teslameter and a magnifier over its needle
      const tip = meterPic();
      kit.txt(ctx, S.tm, MX, MY + 52, { size: 12, color: D.mute, bg: '#f7f7f9' });
      zoom(ctx, [tip[0] - 40, tip[1] - 12, 80, 40], [24, 34, 300, 150], meterPic, S.zoom);
    });
    c.msg.say(c.t('Датчикті полюске қойып, тесламетрдің көрсетуін оқыңыз. Сосын датчикті жылжытыңыз.', 'Put the probe at the pole and read the teslameter. Then move the probe away.'));
  },
});
