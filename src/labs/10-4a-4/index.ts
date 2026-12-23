/** 10.4A-4 Magnetic field of a straight current and of a solenoid, measured with a Hall-probe teslameter. */
import * as kit from '../../kit';
import { zoom } from '../_lib/QA-A';
import { SOL, wireField, solenoidAxis, idealSolenoid, autoRange } from './physics';
import { dialMeter, drag } from '../_lib/C-magnet';
import { endOn, tag } from '../_lib/K-mag';
import { tidy } from '../_lib/B-circuit';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Тура токтың және соленоидтың магнит өрісін зерттеу: индукцияның токтан қашықтыққа, ток күшіне және соленоид осіндегі орынға тәуелділігін анықтау.',
    equipment: ['Ұзын тура өткізгіш (виртуалды модель)', 'Соленоид: $N = 400$ орам, ұзындығы $20$ см, радиусы $2$ см', 'Холл датчигі бар тесламетр (өлшеу шегі автоматты ауысады)', 'Реттелетін ток көзі'],
    theory: [
      'Тура токтың магнит өрісінің күш сызықтары — өткізгішті қоршаған шеңберлер. Олардың бағыты оң бұранда (оң қол) ережесімен анықталады. Токтан $r$ қашықтықта: $$B = {μ_0 I}/{2π r}$$',
      'Соленоидтың ішінде өріс біртекті дерлік, оның күш сызықтары оске параллель: $$B = μ_0 {N I}/l = μ_0 n I$$ мұндағы $n = N/l$ — бірлік ұзындықтағы орам саны. Соленоидтың шетінде индукция ортасындағыдан екі есеге жуық аз.',
      'Магниттік тұрақты $μ_0 = 4π · 10^{-7}$ Тл·м/А.',
    ],
    steps: [
      '«Тура ток» режимінде ток күшін $I$ орнатыңыз. Датчикті токтан әртүрлі $r$ қашықтыққа қойып, тесламетр көрсетуін $B$ жазыңыз.',
      'Ток күшін өзгертіп, өлшеуді қайталаңыз. $B$-ның $r$-ге және $I$-ға тәуелділігін графиктен анықтаңыз.',
      '«Соленоид» режимінде датчикті соленоидтың осі бойымен $x = -20$ см-ден $+20$ см-ге дейін жылжытып, $B(x)$ өлшеңіз.',
      'Соленоид ортасындағы өлшенген $B$-ны $B = μ_0 n I$ формуласымен салыстырыңыз.',
    ],
    questions: [
      'Токтан қашықтық екі есе артқанда индукция қалай өзгереді? $B · r$ көбейтіндісі туралы не айтуға болады?',
      'Ток бағыты өзгергенде өріс сызықтарының бағыты қалай өзгереді?',
      'Соленоидтың ішінде өріс неге біртекті? Оның шетінде индукция неге екі есеге жуық кем?',
      'Соленоид қай жағынан солтүстік полюс болатынын қалай анықтайсыз?',
    ],
  },
  en: {
    aim: 'To study the magnetic field of a straight current and of a solenoid: how the induction depends on the distance from the wire, on the current, and on the position along the axis of the solenoid.',
    equipment: ['A long straight wire (virtual model)', 'A solenoid: $N = 400$ turns, length $20$ cm, radius $2$ cm', 'A teslameter with a Hall probe (it changes range by itself)', 'An adjustable power supply'],
    theory: [
      'The field lines of a straight current are circles around the wire. Their direction is given by the right-hand grip rule. At a distance $r$ from the wire: $$B = {μ_0 I}/{2π r}$$',
      'Inside a solenoid the field is nearly uniform and its lines run along the axis: $$B = μ_0 {N I}/l = μ_0 n I$$ where $n = N/l$ is the number of turns per unit length. At the ends of the solenoid the induction is about half of that in the middle.',
      'The magnetic constant is $μ_0 = 4π · 10^{-7}$ T·m/A.',
    ],
    steps: [
      'In the "Straight wire" mode set the current $I$. Put the probe at different distances $r$ from the wire and record the teslameter reading $B$.',
      'Change the current and repeat. Use the graph to find how $B$ depends on $r$ and on $I$.',
      'In the "Solenoid" mode move the probe along the axis from $x = -20$ cm to $+20$ cm and measure $B(x)$.',
      'Compare the measured $B$ in the middle of the solenoid with the formula $B = μ_0 n I$.',
    ],
    questions: [
      'How does the induction change when the distance from the wire doubles? What can you say about the product $B · r$?',
      'How does the direction of the field lines change when the current is reversed?',
      'Why is the field inside the solenoid uniform? Why is the induction at its end about half as large?',
      'How can you tell which end of the solenoid is the north pole?',
    ],
  },
};

const W = 900, H = 480, WX = 140, WY = 230, PXW = 30, SC = 300, SY = 230, PXS = 12, MX = 740, MY = 160, MR = 112;
type Mode = 'wire' | 'sol';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Тура ток немесе соленоид, Холл датчигі, сызғыш және тесламетр', mode: 'Режим', modes: { wire: 'Тура ток', sol: 'Соленоид' }, dir: 'Ток бағыты', dirs: { p: 'бізге қарай / оңға', m: 'бізден әрі / солға' }, I: 'Ток күші I', r: 'Токтан қашықтық r', x: 'Осьтегі орны x', B: 'Тесламетр көрсетуі B', need: 'Көрсетуді жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. B = ${v}.`, zoom: 'Ұлғайтқыш', tm: 'Тесламетр', probe: 'датчик', ideal: (v: string) => `μ0nI = ${v} мТл`, col: { n: '№', m: 'Режим', I: 'I, А', p: 'r немесе x, см', B: 'B', ch: 'Тексеру' }, chW: 'Тура ток: B(r)', chS: 'Соленоид осі: B(x)', cm: 'см', A: 'А', uT: 'мкТл', mT: 'мТл' },
      { scene: 'A straight wire or a solenoid, a Hall probe, a ruler and a teslameter', mode: 'Mode', modes: { wire: 'Straight wire', sol: 'Solenoid' }, dir: 'Current direction', dirs: { p: 'towards us / right', m: 'away from us / left' }, I: 'Current I', r: 'Distance from the wire r', x: 'Position on the axis x', B: 'Teslameter reading B', need: 'Enter the reading.', ok: 'Correct!', bad: (v: string) => `Wrong. B = ${v}.`, zoom: 'Magnifier', tm: 'Teslameter', probe: 'probe', ideal: (v: string) => `μ0nI = ${v} mT`, col: { n: 'No.', m: 'Mode', I: 'I, A', p: 'r or x, cm', B: 'B', ch: 'Check' }, chW: 'Straight wire: B(r)', chS: 'Solenoid axis: B(x)', cm: 'cm', A: 'A', uT: 'μT', mT: 'mT' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'wire', dir: 1 | -1 = 1, I = 10, r = 4, x = 0, shown = 0;
    // value in the teslameter's unit: μT for the wire, mT for the solenoid
    const B = () => (mode === 'wire' ? wireField(I, r / 100) * 1e6 : solenoidAxis(I, x / 100) * 1e3);
    const unit = () => (mode === 'wire' ? S.uT : S.mT);
    const rng = () => autoRange(B() * 1.08);
    const mS = c.select<Mode>({ label: S.mode, options: (['wire', 'sol'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'wire', onChange: (v) => {
      mode = v; const w = v === 'wire'; rS.setDisabled(!w); iS.setDisabled(!w); xS.setDisabled(w); jS.setDisabled(w); I = w ? iS.value : jS.value; bE.clear(); shown = 0;
    } });
    const dS = c.select<'p' | 'm'>({ label: S.dir, options: (['p', 'm'] as const).map((d) => ({ value: d, text: S.dirs[d] })), value: 'p', onChange: (v) => { dir = v === 'p' ? 1 : -1; } });
    const iS = c.slider({ label: S.I, unit: S.A, min: 0.5, max: 20, step: 0.5, value: 10, onInput: (v) => { I = v; bE.clear(); } });
    const jS = c.slider({ label: S.I, unit: S.A, min: 0.1, max: 2, step: 0.1, value: 1, onInput: (v) => { I = v; bE.clear(); } });
    const rS = c.slider({ label: S.r, unit: S.cm, min: 1, max: 10, step: 0.5, value: 4, onInput: (v) => { r = v; bE.clear(); } });
    const xS = c.slider({ label: S.x, unit: S.cm, min: -20, max: 20, step: 1, value: 0, digits: 0, onInput: (v) => { x = v; bE.clear(); } });
    xS.setDisabled(true); jS.setDisabled(true);
    const bE = c.entry({ label: S.B, unit: '' });
    const unitEl = bE.el.querySelector('.kit-unit');
    type Row = { m: Mode; I: number; p: number; B: number; u: string; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = bE.read();
      if (a === null) { c.msg.say(S.need); return; }
      const R = rng(), ok = Math.abs(a - B()) <= R.minor / 2 + 1e-12 + kit.slack(B());
      const p = mode === 'wire' ? r : x;
      table.add({ m: mode, I, p, B: a, u: unit(), ok });
      (mode === 'wire' ? ptsW : ptsS).points.push([p, a]);
      (mode === 'wire' ? ptsW : ptsS).points.sort((q, s) => q[0] - s[0]);
      (mode === 'wire' ? chW : chS).draw();
      c.msg.say(ok ? S.ok : S.bad(`${c.n(B(), digits(R.minor))} ${unit()}`));
      c.result({ mode, I_A: I, pos_cm: p, B: a, unit: mode === 'wire' ? 'uT' : 'mT' });
    }, 'pri');
    const digits = (minor: number) => Math.max(0, Math.min(3, -Math.floor(Math.log10(minor) + 1e-9)));
    c.panel(c.group('', mS.el, dS.el, iS.el, rS.el, jS.el, xS.el), c.group('', bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (q) => S.modes[q.m] },
      { head: S.col.I, cell: (q) => c.n(q.I, 1) },
      { head: S.col.p, cell: (q) => c.n(q.p, q.m === 'wire' ? 1 : 0) },
      { head: S.col.B, cell: (q) => `${tidy(q.B, 3, c.lang)} ${q.u}` },
      { head: S.col.ch, cell: (q) => (q.ok ? '✓' : '✗') },
    ]);
    const chW = c.chart({ title: S.chW, xLabel: c.t('r, см', 'r, cm'), yLabel: c.t('B, мкТл', 'B, μT'), x: [0, 10], y: [0, 100], autoY: true });
    const ptsW = chW.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    const chS = c.chart({ title: S.chS, xLabel: c.t('x, см', 'x, cm'), yLabel: c.t('B, мТл', 'B, mT'), x: [-20, 20], y: [0, 3], autoY: true });
    const ptsS = chS.add({ name: '', color: '#d9822b', points: [], dots: true });
    drag(st, (px, py) => px < 600 && Math.abs(py - (mode === 'wire' ? WY : SY)) < 20, (px) => {
      if (mode === 'wire') rS.set(kit.clamp((px - WX) / PXW, 1, 10));
      else xS.set(kit.clamp((px - SC) / PXS, -20, 20));
    });

    const meterPic = () => { const R = rng(); return dialMeter(ctx, MX, MY, MR, shown, { max: R.max, minor: R.minor, major: R.major, unit: unit(), lang: c.lang, digits: digits(R.major) }); };
    const probe = (tx: number, y: number) => {
      kit.box(ctx, tx, y - 3, 170, 6, '#5c6370', D.ink, 2);
      kit.box(ctx, tx - 1, y - 5, 7, 10, '#f2f3f6', D.ink, 1);
      kit.box(ctx, tx + 170, y - 9, 40, 18, '#2f3440', D.ink, 4);
      ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(tx + 210, y); ctx.bezierCurveTo(tx + 250, y, MX - 40, MY + 90, MX - 30, MY + 31); ctx.stroke();
    };
    c.view3d(() => ({ mode, dir, I, r, x, B: B() }));
    c.loop((dt) => {
      shown += (B() - shown) * Math.min(1, dt * 6);
      st.begin();
      kit.box(ctx, 14, 14, 586, 452, '#fbfbfc', D.rule, 6);
      ctx.save(); ctx.beginPath(); ctx.rect(14, 14, 586, 452); ctx.clip();
      if (mode === 'wire') {
        for (const rho of [40, 75, 115, 160, 210, 265, 330]) {
          ctx.strokeStyle = 'rgba(29,43,216,0.3)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(WX, WY, rho, 0, Math.PI * 2); ctx.stroke();
          for (let k = 0; k < 6; k++) {
            const t = k * Math.PI / 3 + rho / 90, px = WX + rho * Math.cos(t), py = WY + rho * Math.sin(t);
            const tx = dir * Math.sin(t), ty = -dir * Math.cos(t);
            kit.arrow(ctx, px - tx * 6, py - ty * 6, px + tx * 6, py + ty * 6, 'rgba(29,43,216,0.6)', 1.5, 7);
          }
        }
        ctx.restore();
        endOn(ctx, WX, WY, 14, dir, '#e9a86b');
        kit.txt(ctx, `I = ${c.n(I, 1)} ${S.A}`, WX, WY - 30, { size: 13, weight: 600, bg: 'rgba(255,255,255,0.85)' });
        kit.box(ctx, WX - 6, WY + 22, 10 * PXW + 12, 26, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: WX, y: WY + 22, from: 0, to: 10, px: PXW, minor: 0.5, major: 1, side: -1, tick: 9, size: 10 });
        kit.txt(ctx, `r, ${S.cm}`, WX + 10 * PXW + 30, WY + 36, { size: 11, color: D.mute });
        probe(WX + r * PXW, WY);
        tag(ctx, `r = ${c.n(r, 1)} ${S.cm}`, WX + r * PXW + 6, WY - 18, D.ink, 12);
      } else {
        const L = SOL.l * 100 * PXS, R = 34, x0 = SC - L / 2;
        for (const k of [-0.6, -0.3, 0.3, 0.6]) kit.line(ctx, x0 - 40, SY + k * R, x0 + L + 40, SY + k * R, 'rgba(29,43,216,0.35)', 1.3);
        for (const k of [1, 2, 3]) {
          ctx.strokeStyle = 'rgba(29,43,216,0.25)'; ctx.lineWidth = 1.3;
          for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(SC, SY + s * (R + k * 34), L / 2 + 40 + k * 20, k * 34, 0, s > 0 ? 0 : Math.PI, s > 0 ? Math.PI : Math.PI * 2); ctx.stroke(); }
        }
        ctx.restore();
        kit.arrow(ctx, SC - 30 * dir, SY + 0.3 * R, SC + 30 * dir, SY + 0.3 * R, 'rgba(29,43,216,0.8)', 2);
        kit.box(ctx, x0, SY - R - 8, L, 16, 'rgba(240,226,200,0.9)', D.woodDark, 3);
        kit.box(ctx, x0, SY + R - 8, L, 16, 'rgba(240,226,200,0.9)', D.woodDark, 3);
        for (let k = 0; k < 16; k++) {
          const X = x0 + (k + 0.5) * L / 16;
          endOn(ctx, X, SY - R, 6, dir, '#e9a86b'); endOn(ctx, X, SY + R, 6, dir > 0 ? -1 : 1, '#e9a86b');
        }
        kit.txt(ctx, dir > 0 ? 'S' : 'N', x0 - 18, SY - R - 18, { size: 15, weight: 700, color: dir > 0 ? '#3b6fd8' : '#d64535' });
        kit.txt(ctx, dir > 0 ? 'N' : 'S', x0 + L + 18, SY - R - 18, { size: 15, weight: 700, color: dir > 0 ? '#d64535' : '#3b6fd8' });
        kit.txt(ctx, `N = ${SOL.N}, l = ${c.n(SOL.l * 100, 0)} ${S.cm}, I = ${c.n(I, 1)} ${S.A}`, SC, 40, { size: 13, weight: 600 });
        kit.txt(ctx, S.ideal(c.n(idealSolenoid(SOL.N, I, SOL.l) * 1e3, 2)), SC, 62, { size: 12, color: D.mute });
        kit.box(ctx, SC - 20 * PXS - 6, 380, 40 * PXS + 12, 26, '#f3e3b9', D.woodDark, 2);
        kit.scale(ctx, { x: SC - 20 * PXS, y: 380, from: -20, to: 20, px: PXS, minor: 1, major: 5, side: -1, tick: 9, size: 10 });
        kit.txt(ctx, `x, ${S.cm}`, SC + 20 * PXS + 10, 420, { size: 11, color: D.mute, align: 'right' });
        const tx = SC + x * PXS;
        kit.line(ctx, tx, SY + 8, tx, 380, D.ac, 1, [3, 3]);
        probe(tx, SY);
        tag(ctx, `x = ${c.n(x, 0)} ${S.cm}`, tx + 6, 360, D.ink, 12);
      }
      const tip = meterPic();
      kit.txt(ctx, S.tm, MX, MY + 44, { size: 12, color: D.mute });
      zoom(ctx, [tip[0] - 42, tip[1] - 12, 84, 40], [620, 250, 250, 110], meterPic, S.zoom);
    });
    c.msg.say(c.t('Датчикті тінтуірмен немесе жүгірткімен жылжытып, тесламетр көрсетуін оқыңыз.', 'Move the probe with the mouse or the slider and read the teslameter.'));
    if (unitEl) c.loop(() => { if (unitEl.textContent !== unit()) unitEl.textContent = unit(); });
  },
});
