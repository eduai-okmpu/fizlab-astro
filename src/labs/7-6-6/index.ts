/** 7.6-6 How liquid pressure depends on depth: a probe in a tank and a water manometer. */
import * as kit from '../../kit';
import { LIQUIDS, pressureAt, manometer, fromManometer } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Сұйық қысымының тереңдікке, сұйықтың тығыздығына тәуелділігін және бағытқа тәуелсіздігін зерттеу.',
    equipment: ['Биік ыдыс', 'Жарғақты (мембраналы) қорапша', 'Сулы U-тәрізді манометр', 'Су, тұзды су, керосин'],
    theory: [
      'Сұйық өз салмағымен ыдыс түбіне және қабырғаларына, ішіндегі денелерге қысым түсіреді. Тереңдіктегі қысым: $$p = ρgh$$',
      'Паскаль заңы бойынша бір тереңдікте қысым барлық бағытта бірдей.',
      'Манометр иіндеріндегі су деңгейлерінің айырмасы $Δh$ қысымды көрсетеді: $$p = ρ_"су" g Δh$$',
    ],
    steps: [
      'Сұйықты таңдап, қорапшаны $h$ тереңдікке батырыңыз.',
      'Манометр деңгейлерінің айырмасын $Δh$ ұлғайтқыш арқылы оқып жазыңыз. Кестеде $p$ есептеледі.',
      'Тереңдікті $5$ см-ден арттырып, кемінде 5 өлшеу жасаңыз. Бір тереңдікте қорапшаны жоғары, төмен, бүйірге бұрып көріңіз.',
      'Басқа сұйықпен қайталаңыз. Графиктерді салыстырыңыз.',
    ],
    questions: [
      'Тереңдік екі есе артқанда қысым қалай өзгерді?',
      'Қорапшаны бұрғанда манометр көрсетуі өзгерді ме? Бұл нені дәлелдейді?',
      'Бір тереңдікте қай сұйықтың қысымы ең үлкен? Неге?',
    ],
  },
  en: {
    aim: 'To find how liquid pressure depends on depth and on the density of the liquid, and to show it does not depend on direction.',
    equipment: ['A tall tank', 'A probe box with a rubber membrane', 'A water U-tube manometer', 'Water, salt water, kerosene'],
    theory: [
      'Because of its weight, a liquid presses on the bottom and walls of its container and on bodies inside it. The pressure at depth $h$ is $$p = ρgh$$',
      'By Pascal’s law, at one depth the pressure is the same in all directions.',
      'The difference $Δh$ between the water levels in the manometer arms shows the pressure: $$p = ρ_"water" g Δh$$',
    ],
    steps: [
      'Choose a liquid and lower the probe to depth $h$.',
      'Read the difference $Δh$ between the manometer levels through the magnifier and enter it. The table works out $p$.',
      'Increase the depth $5$ cm at a time and take at least 5 readings. At one depth, turn the probe up, down and sideways.',
      'Repeat with another liquid. Compare the graphs.',
    ],
    questions: [
      'How did the pressure change when the depth doubled?',
      'Did the manometer reading change when you turned the probe? What does that show?',
      'At one depth, which liquid gives the largest pressure? Why?',
    ],
  },
};

const W = 900, H = 460, PX = 11;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сұйықтағы жарғақты қорапша және U-тәрізді манометр', liq: 'Сұйық', h: 'Тереңдік h', dir: 'Жарғақ бағыты', up: 'жоғары', down: 'төмен', side: 'бүйірге', dh: 'Деңгейлер айырмасы Δh', need: 'Δh-ты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Δh = ${v} см.`, col: { n: '№', l: 'Сұйық', h: 'h, см', d: 'Бағыты', dh: 'Δh, см', p: 'p, Па', ch: 'Тексеру' }, chart: 'Сұйық қысымының тереңдікке тәуелділігі', zoom: 'Ұлғайтқыш' },
      { scene: 'A probe in a liquid and a U-tube manometer', liq: 'Liquid', h: 'Depth h', dir: 'Membrane faces', up: 'up', down: 'down', side: 'sideways', dh: 'Level difference Δh', need: 'Enter Δh.', ok: 'Correct!', bad: (v: string) => `Wrong. Δh = ${v} cm.`, col: { n: 'No.', l: 'Liquid', h: 'h, cm', d: 'Faces', dh: 'Δh, cm', p: 'p, Pa', ch: 'Check' }, chart: 'Liquid pressure against depth', zoom: 'Magnifier' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let li = 0, h = 10, dir = 'down', shownH = 10, shownDh = 0;
    const dh = () => manometer(pressureAt(LIQUIDS[li].rho, h));
    const lS = c.select<string>({ label: S.liq, options: LIQUIDS.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { li = Number(v); dE.clear(); } });
    const hS = c.slider({ label: S.h, unit: c.t('см', 'cm'), min: 0, max: 20, step: 1, value: h, onInput: (v) => { h = v; dE.clear(); } });
    const oS = c.select<string>({ label: S.dir, options: [{ value: 'down', text: S.down }, { value: 'up', text: S.up }, { value: 'side', text: S.side }], value: 'down', onChange: (v) => { dir = v; } });
    const dE = c.entry({ label: S.dh, unit: c.t('см', 'cm') });
    type Row = { l: number; h: number; d: string; dh: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = dE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - dh()) <= 0.2 + kit.slack(dh());
      table.add({ l: li, h, d: dir, dh: a, ok });
      series[li].points.push([h, fromManometer(a)]); series[li].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(dh(), 1)));
      c.result({ liquid: LIQUIDS[li].id, h, dh: a });
    }, 'pri');
    c.panel(c.group('', lS.el, hS.el, oS.el), c.group('', dE.el, c.acts(recB)));
    const dirName = (d: string) => (d === 'up' ? S.up : d === 'side' ? S.side : S.down);
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.l, cell: (r) => LIQUIDS[r.l][c.lang] },
      { head: S.col.h, cell: (r) => c.n(r.h, 0) },
      { head: S.col.d, cell: (r) => dirName(r.d) },
      { head: S.col.dh, cell: (r) => c.n(r.dh, 1) },
      { head: S.col.p, cell: (r) => c.n(fromManometer(r.dh), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('h, см', 'h, cm'), yLabel: c.t('p, Па', 'p, Pa'), x: [0, 20], y: [0, 2500], legend: true });
    const series = LIQUIDS.map((x, i) => chart.add({ name: x[c.lang], color: ['#2f6fdf', '#0b7285', '#9c36b5'][i], points: [], dots: true }));

    c.view3d(() => ({ l: LIQUIDS[li], h: shownH, dh: shownDh, dir, dirName: dirName(dir) }));
    c.loop((dt) => {
      shownH += (h - shownH) * Math.min(1, dt * 4);
      shownDh += (dh() - shownDh) * Math.min(1, dt * 4);
      st.begin();
      const TX = 80, TW = 240, SURF = 110, BOT = SURF + 24 * PX;
      ctx.fillStyle = LIQUIDS[li].color; ctx.fillRect(TX, SURF, TW, BOT - SURF);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(TX, SURF - 40); ctx.lineTo(TX, BOT); ctx.lineTo(TX + TW, BOT); ctx.lineTo(TX + TW, SURF - 40); ctx.stroke();
      // depth ruler on the tank wall, zero at the surface
      kit.scale(ctx, { x: TX + 4, y: SURF, from: 0, to: 24, px: PX, minor: 1, major: 5, vertical: true, down: true, side: 1, tick: 9, size: 10 });
      // probe: a box with a membrane, on a tube
      const py = SURF + shownH * PX, px = TX + TW / 2 + 10;
      ctx.save(); ctx.translate(px, py);
      ctx.rotate(dir === 'up' ? Math.PI : dir === 'side' ? -Math.PI / 2 : 0);
      kit.box(ctx, -16, -12, 32, 12, '#adb5bd', D.metalDark, 2);
      kit.line(ctx, -16, 0, 16, 0, '#d9480f', 3);
      ctx.restore();
      kit.line(ctx, px, py - 12, px, SURF - 70, '#868e96', 3);
      kit.line(ctx, px, SURF - 70, 560, SURF - 70, '#868e96', 3);
      kit.line(ctx, 560, SURF - 70, 560, 150, '#868e96', 3);
      kit.line(ctx, px - 20, py, px + 20, py, D.red, 1, [4, 3]);
      // U-tube manometer: left arm joined to the probe, right arm open
      const ML = 560, MR = 680, ZERO = 300, MPX = 9, TWm = 18, Ytop = ZERO - 16 * MPX;
      const lTop = ZERO + (shownDh / 2) * MPX, rTop = ZERO - (shownDh / 2) * MPX, bottom = ZERO + 120;
      const water = 'rgba(126,186,236,0.7)';
      ctx.fillStyle = water;
      ctx.fillRect(ML - TWm / 2, lTop, TWm, bottom - lTop); ctx.fillRect(MR - TWm / 2, rTop, TWm, bottom - rTop); ctx.fillRect(ML - TWm / 2, bottom, MR - ML + TWm, 16);
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(ML - TWm / 2, 150); ctx.lineTo(ML - TWm / 2, bottom + 16); ctx.lineTo(MR + TWm / 2, bottom + 16); ctx.lineTo(MR + TWm / 2, Ytop);
      ctx.moveTo(ML + TWm / 2, 150); ctx.lineTo(ML + TWm / 2, bottom); ctx.lineTo(MR - TWm / 2, bottom); ctx.lineTo(MR - TWm / 2, Ytop); ctx.stroke();
      const mScale = () => {
        kit.box(ctx, ML + 16, ZERO - 13 * MPX - 8, 80, 26 * MPX + 16, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: ML + 30, y: ZERO, from: 0, to: 13, px: MPX, minor: 0.1, major: 1, vertical: true, side: 1, tick: 8, size: 9 });
        kit.scale(ctx, { x: ML + 30, y: ZERO, from: 0, to: 13, px: MPX, minor: 0.1, major: 1, vertical: true, down: true, side: 1, tick: 8, size: 9 });
      };
      mScale();
      kit.line(ctx, ML - 14, lTop, MR + 14, lTop, D.red, 1, [4, 3]);
      kit.line(ctx, ML - 14, rTop, MR + 14, rTop, D.red, 1, [4, 3]);
      const zoomM = () => { mScale(); kit.line(ctx, ML - 14, lTop, MR + 14, lTop, D.red, 1, [4, 3]); kit.line(ctx, ML - 14, rTop, MR + 14, rTop, D.red, 1, [4, 3]); };
      kit.inset(ctx, [ML + 22, rTop - 6, 30, 12], [730, 40, 160, 64], zoomM, S.zoom);
      kit.inset(ctx, [ML + 22, lTop - 6, 30, 12], [730, 140, 160, 64], zoomM, S.zoom);
      kit.txt(ctx, 'Δh', MR + 40, ZERO, { size: 13, weight: 600, color: D.red });
      kit.txt(ctx, `h = ${c.n(h, 0)} ${c.t('см', 'cm')}`, TX + TW + 16, SURF + h * PX, { size: 12, align: 'left', color: D.red });
    });
    c.msg.say(c.t('Қорапшаны батырып, манометрден Δh-ты оқыңыз.', 'Lower the probe and read Δh on the manometer.'));
  },
});
