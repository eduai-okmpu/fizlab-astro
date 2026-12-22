/** 10.2B-2 Isobaric process: air in a tube is warmed in hot water, then cooled in cold water with the water levels made equal. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as A from '../_lib/A-heat';
import * as G from '../_lib/H-gas';
import { TUBE, kelvin, airLength, levelGap } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тұрақты қысымда газ көлемінің абсолют температураға тура пропорционал екенін (Гей-Люссак заңын) тексеру.',
    equipment: ['Бір ұшы дәнекерленген шыны түтік ($500$ мм)', 'Ыстық суы бар биік ыдыс', 'Суық суы бар ыдыс', 'Термометрлер', 'Миллиметрлік сызғыш', 'Резеңке тығын'],
    theory: [
      'Газ массасы мен қысымы тұрақты болғанда өтетін процесс изобаралық деп аталады. Гей-Люссак заңы: $$V/T = "const"$$ немесе $V_1/V_2 = T_1/T_2$.',
      'Түтіктің көлденең қимасы тұрақты, сондықтан көлемдердің қатынасы ауа бағаналарының ұзындықтарының қатынасына тең: $l_1/l_2 = T_1/T_2$.',
      'Түтікті суық суға батырғанда ауа суып, сығылады да, түтікке су кіреді. Түтік ішіндегі және сыртындағы су деңгейлері теңескенде ауаның қысымы қайтадан атмосфералық қысымға тең болады.',
    ],
    steps: [
      'Ыстық су температурасын $t_1$ және суық су температурасын $t_2$ таңдаңыз. Түтікті ашық ұшымен жоғары қаратып ыстық суда ұстаңыз: ішіндегі ауа ыстық судың температурасына дейін қызады, $l_1 = 500$ мм.',
      'Түтіктің ұшын тығынмен жауып, ашық ұшын төмен қаратып суық суға батырыңыз да, тығынды су астында алыңыз.',
      'Ауа суығанша күтіңіз. Түтікті жоғары-төмен жылжытып, ішкі және сыртқы су деңгейлерін теңестіріңіз.',
      'Ауа бағанасының ұзындығын $l_2$ сызғыш бойынша (дәнекерленген ұшынан бастап) өлшеңіз. $l_1/l_2$ және $T_1/T_2$ қатынастарын салыстырыңыз. Тәжірибені әр түрлі температурамен қайталаңыз.',
    ],
    questions: [
      'Неге $l_2$ өлшер алдында су деңгейлерін теңестіру керек?',
      'Түтікті тым терең батырсаңыз, $l_2$ қалай өзгереді? Неге?',
      '$l_1/l_2$ мен $T_1/T_2$ айырмашылығының себептері қандай болуы мүмкін?',
      'Ауаның $0$ °C кезіндегі көлемі $V_0$ болса, $100$ °C кезіндегі көлемі қандай?',
    ],
  },
  en: {
    aim: 'To check that at constant pressure the volume of a gas is directly proportional to its absolute temperature (named in our textbook after Gay-Lussac; many English books call it Charles’s law).',
    equipment: ['A glass tube sealed at one end ($500$ mm)', 'A tall vessel of hot water', 'A vessel of cold water', 'Thermometers', 'A millimetre rule', 'A rubber stopper'],
    theory: [
      'A change at constant mass and pressure is called isobaric. The law: $$V/T = "const"$$ or $V_1/V_2 = T_1/T_2$.',
      'The tube has the same cross-section all along, so the ratio of volumes equals the ratio of the lengths of the air column: $l_1/l_2 = T_1/T_2$.',
      'When the tube is put into cold water, the air cools and contracts and water enters the tube. When the water levels inside and outside the tube are equal, the air is at atmospheric pressure again.',
    ],
    steps: [
      'Choose the hot water temperature $t_1$ and the cold water temperature $t_2$. Hold the tube open end up in the hot water: the air inside warms to the water temperature, $l_1 = 500$ mm.',
      'Close the tube with the stopper, turn it open end down into the cold water and take the stopper out under water.',
      'Wait for the air to cool. Move the tube up or down until the water levels inside and outside are equal.',
      'Measure the length of the air column $l_2$ on the rule (from the sealed end). Compare $l_1/l_2$ with $T_1/T_2$. Repeat with other temperatures.',
    ],
    questions: [
      'Why must the water levels be equal before $l_2$ is measured?',
      'How does $l_2$ change if the tube is pushed too deep? Why?',
      'What could make $l_1/l_2$ differ from $T_1/T_2$?',
      'If air has volume $V_0$ at $0$ °C, what is its volume at $100$ °C?',
    ],
  },
};

const W = 900, H = 430, PX = 0.5, HX = 150, CXV = 400, BOT = 388, SURF = 290, TW = 14;
const MAG = { x: 570, y: 60, w: 290, h: 200, k: 5 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ыстық және суық суы бар ыдыстар, бір ұшы дәнекерленген түтік', t1: 'Ыстық су t₁', t2: 'Суық су t₂', d: 'Түтіктің батыру тереңдігі', move: 'Жауып, суық суға батыру', again: 'Қайта бастау', l2: 'Ауа бағанасы l₂', need: 'l₂ ұзындығын жазыңыз.', heat: 'Ауа әлі ыстық судың температурасына дейін қызған жоқ — күтіңіз.', first: 'Алдымен түтікті суық суға батырыңыз.', cool: 'Ауа әлі суыған жоқ — күтіңіз.', level: 'Алдымен ішкі және сыртқы су деңгейлерін теңестіріңіз.', ok: 'Дұрыс өлшедіңіз!', bad: (v: string) => `Қате. l₂ = ${v} мм.`, mag: 'Ұлғайтқыш: түтіктегі су деңгейі', inner: 'ішкі деңгей', outer: 'сыртқы деңгей', cooling: 'ауа суып жатыр…', warming: 'ауа қызып жатыр…', col: { n: '№', t1: 't₁, °C', t2: 't₂, °C', l1: 'l₁, мм', l2: 'l₂, мм', rl: 'l₁/l₂', rT: 'T₁/T₂', ch: 'Тексеру' }, chart: 'l₁/l₂ қатынасының T₁/T₂ қатынасына тәуелділігі', law: 'l₁/l₂ = T₁/T₂' },
      { scene: 'Vessels of hot and cold water and a tube sealed at one end', t1: 'Hot water t₁', t2: 'Cold water t₂', d: 'Depth of the tube', move: 'Close, put into cold water', again: 'Start again', l2: 'Air column l₂', need: 'Enter the length l₂.', heat: 'The air has not warmed to the hot water temperature yet: wait.', first: 'First put the tube into the cold water.', cool: 'The air has not cooled yet: wait.', level: 'First make the water levels inside and outside equal.', ok: 'Measured correctly!', bad: (v: string) => `Wrong. l₂ = ${v} mm.`, mag: 'Magnifier: water level in the tube', inner: 'inside', outer: 'outside', cooling: 'the air is cooling…', warming: 'the air is warming…', col: { n: 'No.', t1: 't₁, °C', t2: 't₂, °C', l1: 'l₁, mm', l2: 'l₂, mm', rl: 'l₁/l₂', rT: 'T₁/T₂', ch: 'Check' }, chart: 'l₁/l₂ against T₁/T₂', law: 'l₁/l₂ = T₁/T₂' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, mm = c.t('мм', 'mm');
    let t1 = 80, t2 = 20, d = 150, stage = 0, Ta = kelvin(80), T1 = kelvin(80);
    const l = () => (stage ? airLength(TUBE, T1, Ta, d) : TUBE);
    const t1S = c.slider({ label: S.t1, unit: '°C', min: 50, max: 90, step: 5, value: t1, onInput: (q) => { t1 = q; } });
    const t2S = c.slider({ label: S.t2, unit: '°C', min: 5, max: 25, step: 1, value: t2, onInput: (q) => { t2 = q; } });
    const dS = c.slider({ label: S.d, unit: mm, min: 20, max: 180, step: 1, value: d, onInput: (q) => { d = q; } });
    const setStage = (s: number) => { stage = s; t1S.setDisabled(s === 1); t2S.setDisabled(s === 1); dS.setDisabled(s === 0); moveB.disabled = s === 1; lE.clear(); };
    const moveB = c.button(S.move, () => {
      if (Math.abs(Ta - kelvin(t1)) > 0.5) { c.msg.say(S.heat); return; }
      T1 = Ta; d = 150; dS.set(d, true); setStage(1);
    });
    const againB = c.button(S.again, () => setStage(0));
    const lE = c.entry({ label: S.l2, unit: mm });
    type Row = { t1: number; t2: number; l2: number; T1: number; T2: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = lE.read();
      if (a === null) { c.msg.say(S.need); return; }
      if (!stage) { c.msg.say(S.first); return; }
      if (Math.abs(Ta - kelvin(t2)) > 0.2) { c.msg.say(S.cool); return; }
      if (Math.abs(levelGap(l(), d)) > 2) { c.msg.say(S.level); return; }
      const ok = Math.abs(a - l()) <= 1.5 + 1e-9 + kit.slack(l());
      const r: Row = { t1, t2, l2: a, T1, T2: kelvin(t2), ok };
      table.add(r);
      dots.points.push([r.T1 / r.T2, TUBE / a]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(l(), 0)));
      c.result({ t1_C: t1, t2_C: t2, l1_mm: TUBE, l2_mm: a });
    }, 'pri');
    c.panel(c.group('', t1S.el, t2S.el, c.acts(moveB, againB)), c.group('', dS.el, lE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.t1, cell: (r) => c.n(r.t1, 0) },
      { head: S.col.t2, cell: (r) => c.n(r.t2, 0) },
      { head: S.col.l1, cell: () => c.n(TUBE, 0) },
      { head: S.col.l2, cell: (r) => c.n(r.l2, 0) },
      { head: S.col.rl, cell: (r) => c.n(TUBE / r.l2, 3) },
      { head: S.col.rT, cell: (r) => c.n(r.T1 / r.T2, 3) },
      { head: S.col.ch, cell: (r) => G.mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'T₁/T₂', yLabel: 'l₁/l₂', x: [1, 1.35], y: [1, 1.35], legend: true });
    chart.add({ name: S.law, color: D.mute, points: [[1, 1], [1.35, 1.35]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: D.red, points: [], dots: true });
    chart.draw();
    setStage(0);

    /** The tube, sealed end at yTop; open end down (stage 1) or up (stage 0); water inside below yWater. */
    const tube = (x: number, yTop: number, yWater: number | null, plug: boolean) => {
      const yb = yTop + TUBE * PX;
      ctx.fillStyle = 'rgba(250,252,255,0.95)'; ctx.fillRect(x - TW / 2, yTop, TW, yb - yTop);
      if (yWater !== null) { ctx.fillStyle = D.water; ctx.fillRect(x - TW / 2, yWater, TW, yb - yWater); }
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath();
      if (stage) { ctx.moveTo(x - TW / 2, yb); ctx.lineTo(x - TW / 2, yTop + 6); ctx.arc(x, yTop + 6, TW / 2, Math.PI, 0); ctx.lineTo(x + TW / 2, yb); }
      else { ctx.moveTo(x - TW / 2, yTop); ctx.lineTo(x - TW / 2, yb - 6); ctx.arc(x, yb - 6, TW / 2, Math.PI, 0, true); ctx.lineTo(x + TW / 2, yTop); }
      ctx.stroke();
      if (plug) kit.box(ctx, x - TW / 2 - 2, yTop - 10, TW + 4, 12, '#5b5f68', null, 2);
      kit.scale(ctx, { x: x + TW / 2 + 2, y: stage ? yTop : yb, from: 0, to: TUBE, px: PX, minor: 10, major: 100, vertical: true, down: stage === 1, side: 1, size: 9, tick: 6 });
    };

    /** A magnified view of the tube around the inner water level, with a millimetre rule. */
    const magnifier = (lv: number) => {
      const { x, y, w, h, k } = MAG, cx = x + 110, rc = lv, rOut = TUBE - d;
      const Y = (r: number) => y + h / 2 + (r - rc) * k;
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      ctx.fillStyle = '#fff'; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = D.water; ctx.fillRect(x, Y(rOut), w, Math.max(0, y + h - Y(rOut))); ctx.fillStyle = 'rgba(250,252,255,1)'; ctx.fillRect(cx - 20, y, 40, h);
      ctx.fillStyle = D.water; ctx.fillRect(cx - 20, Y(lv), 40, Math.max(0, y + h - Y(lv)));
      ctx.fillStyle = D.glass; ctx.fillRect(cx - 26, y, 6, h); ctx.fillRect(cx + 20, y, 6, h);
      for (let r = Math.ceil(rc - h / 2 / k); r <= rc + h / 2 / k; r++) {
        const yy = Y(r), maj = r % 10 === 0, mid = r % 5 === 0;
        kit.line(ctx, cx + 26, yy, cx + 26 + (maj ? 16 : mid ? 11 : 6), yy, D.ink, maj ? 1.4 : 0.8);
        if (maj) kit.txt(ctx, String(r), cx + 50, yy, { size: 12, align: 'left' });
      }
      kit.line(ctx, x, Y(rOut), cx - 26, Y(rOut), D.waterLine, 2); kit.line(ctx, cx - 20, Y(lv), cx + 20, Y(lv), D.waterLine, 2);
      kit.line(ctx, cx + 20, Y(lv), cx + 26, Y(lv), D.waterLine, 2);
      ctx.restore();
      // labels: the outer level on the left, the inner one on the right of the rule; an arrow when a level is out of view
      const yo = Y(rOut), yi = Y(lv), inView = (q: number) => q > y + 8 && q < y + h - 8;
      if (inView(yo)) kit.txt(ctx, S.outer, x + 50, yo - 10, { size: 11, color: D.ink, bg: 'rgba(255,255,255,0.8)' });
      else {
        const up = yo < y, ay = up ? y + 18 : y + h - 18;
        kit.arrow(ctx, x + 22, up ? ay + 12 : ay - 12, x + 22, up ? ay - 10 : ay + 10, D.waterLine, 2.2, 8);
        kit.txt(ctx, S.outer, x + 34, ay, { size: 11, color: D.ink, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      }
      kit.txt(ctx, S.inner, x + w - 8, yi - 10, { size: 11, color: D.ink, align: 'right', bg: 'rgba(255,255,255,0.8)' });
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h);
      kit.txt(ctx, S.mag, x + w / 2, y - 12, { size: 12, color: D.mute });
      kit.txt(ctx, mm, x + w - 22, y + 14, { size: 11, color: D.mute });
    };

    c.view3d(() => ({ t1, t2, d, stage, l: l(), Ta }));
    c.loop((dt) => {
      const target = stage ? kelvin(t2) : kelvin(t1);
      Ta = target + (Ta - target) * Math.exp(-dt / 2.5);
      st.begin();
      kit.box(ctx, 30, BOT, 600, 8, D.table, null, 0);
      // hot water vessel
      A.beaker(ctx, HX, BOT, 110, 340, 318, A.waterColor(t1));
      if (!stage) tube(HX, 58, null, false);
      E.lcd(ctx, 270, 190, 112, `t₁ = ${c.n(t1, 0)} °C`, { label: c.t('Ыстық су', 'Hot water') });
      // cold water vessel
      A.beaker(ctx, CXV, BOT, 130, 125, BOT - SURF, A.waterColor(t2));
      const len = l(), yTop = SURF + d * PX - TUBE * PX;
      // a stand whose clamp holds the tube near its sealed end; the clamp slides with the tube
      kit.box(ctx, CXV + 92, BOT - 8, 70, 8, D.metalDark, null, 2);
      kit.line(ctx, CXV + 110, BOT - 8, CXV + 110, 30, D.metal, 6);
      if (stage) {
        tube(CXV, yTop, yTop + len * PX, false);
        const yc = yTop + 24;
        kit.line(ctx, CXV + 10, yc, CXV + 110, yc, D.metalDark, 4);
        kit.box(ctx, CXV + 102, yc - 9, 16, 18, D.metalDark, null, 3);
        kit.box(ctx, CXV - 12, yc - 6, 24, 12, 'rgba(111,117,128,0.85)', null, 3);
        magnifier(len);
        const gap = levelGap(len, d), eq = Math.abs(gap) <= 2;
        kit.txt(ctx, eq ? c.t('Деңгейлер теңескен', 'The levels are equal') : c.t('Деңгейлер әлі тең емес: түтікті жылжытыңыз', 'The levels are not equal yet: move the tube'), MAG.x + MAG.w / 2, MAG.y + MAG.h + 20, { size: 13, color: eq ? D.green : D.orange, weight: 600 });
      } else {
        const ready = Math.abs(Ta - kelvin(t1)) <= 0.5;
        kit.box(ctx, MAG.x, MAG.y + 20, MAG.w, 150, D.soft, D.rule, 6);
        kit.txt(ctx, c.t('1-кезең: ауаны ыстық суда қыздыру', 'Stage 1: warming the air in hot water'), MAG.x + 14, MAG.y + 42, { size: 13, weight: 600, align: 'left' });
        kit.txt(ctx, `${c.t('Ауа бағанасы', 'Air column')}: l₁ = ${c.n(TUBE, 0)} ${mm}`, MAG.x + 14, MAG.y + 72, { size: 13, align: 'left' });
        kit.txt(ctx, `${c.t('Ауаның температурасы', 'Air temperature')}: ${c.n(Ta - 273.15, 1)} °C`, MAG.x + 14, MAG.y + 98, { size: 13, align: 'left' });
        kit.txt(ctx, ready ? c.t('Дайын: түтікті суық суға ауыстырыңыз', 'Ready: move the tube into the cold water') : S.warming, MAG.x + 14, MAG.y + 132, { size: 13, align: 'left', weight: 600, color: ready ? D.green : D.orange });
      }
      E.lcd(ctx, 270, 250, 112, `t₂ = ${c.n(t2, 0)} °C`, { label: c.t('Суық су', 'Cold water') });
      if (stage && Math.abs(Ta - target) > 0.2) kit.txt(ctx, S.cooling, MAG.x + MAG.w / 2, MAG.y + MAG.h + 44, { size: 12, color: D.orange });
    });
    c.msg.say(c.t('Ауа ыстық суда қызғанша күтіп, түтікті суық суға ауыстырыңыз.', 'Wait for the air to warm in the hot water, then move the tube into the cold water.'));
  },
});
