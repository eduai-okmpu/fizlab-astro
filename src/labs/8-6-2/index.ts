/** 8.6-2 Build an electromagnet: a coil on a nail, a battery, a rheostat and an ammeter; count the clips it lifts. */
import * as kit from '../../kit';
import { current, clips, topPole, MAX_CLIPS } from './physics';
import { compass, dialMeter } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Электромагнит құрастырып, оның магниттік әсерінің ток күшіне, орам санына және темір өзекшеге тәуелділігін зерттеу.',
    equipment: ['Ток көзі ($4,5$ В)', 'Реостат ($20$ Ом)', 'Амперметр ($0–3$ А)', 'Кілт, жалғағыш сымдар', 'Оқшауланған сым орамдары бар катушка', 'Темір шеге (өзекше)', 'Қағаз қыстырғыштар', 'Компас'],
    theory: [
      'Ток өтіп тұрған катушканың айналасында магнит өрісі пайда болады. Катушка ішіне темір өзекше салсақ, өзекше магниттеліп, өріс бірнеше жүз есе күшейеді. Мұндай құрылғыны электромагнит деп атайды.',
      'Катушка ішіндегі өріс орам саны $N$ мен ток күшіне $I$ тура пропорционал: $$B = {μ_0 N I}/l$$ Сондықтан электромагниттің әсерін $N I$ көбейтіндісімен (ампер-орам) салыстырады.',
      'Тізбектегі ток күші: $$I = "ℰ"/{r + R_"к" + R_"р"}$$ Реостат кедергісін $R_"р"$ азайтқанда ток артады.',
    ],
    steps: [
      'Орам санын $N$ және өзекшені таңдап, кілтті тұйықтаңыз.',
      'Амперметрден ток күшін $I$ оқып, көтерілген қыстырғыштар санын $n$ санаңыз. Екеуін де кестеге жазыңыз.',
      'Реостатпен ток күшін өзгертіп, өлшеуді 4–5 рет қайталаңыз.',
      'Орам санын өзгертіп, тәжірибені қайталаңыз. Өзекшесіз катушканы да тексеріңіз.',
      'Токтың бағытын өзгертіп, компас арқылы шегенің полюстерін анықтаңыз.',
    ],
    questions: [
      'Электромагниттің көтеру күші ток күшіне қалай тәуелді?',
      'Орам саны екі есе артса, бірдей ток кезінде қыстырғыштар саны қалай өзгереді?',
      'Темір өзекше не үшін қажет?',
      'Ток бағыты өзгергенде электромагниттің полюстері неге ауысады?',
    ],
  },
  en: {
    aim: 'To build an electromagnet and to find how its strength depends on the current, on the number of turns and on the iron core.',
    equipment: ['A power supply ($4.5$ V)', 'A rheostat ($20$ Ω)', 'An ammeter ($0–3$ A)', 'A switch and leads', 'A coil of insulated wire', 'An iron nail (core)', 'Paper clips', 'A compass'],
    theory: [
      'A coil carrying a current has a magnetic field around it. An iron core inside the coil becomes magnetised and makes the field hundreds of times stronger. This device is an electromagnet.',
      'The field inside the coil is proportional to the number of turns $N$ and to the current $I$: $$B = {μ_0 N I}/l$$ So electromagnets are compared by the product $N I$ (ampere-turns).',
      'The current in the circuit is $$I = "ℰ"/{r + R_"c" + R_"rh"}$$ Lowering the rheostat resistance $R_"rh"$ raises the current.',
    ],
    steps: [
      'Choose the number of turns $N$ and the core, then close the switch.',
      'Read the current $I$ on the ammeter and count the clips $n$ that are lifted. Enter both.',
      'Change the current with the rheostat and repeat 4–5 times.',
      'Change the number of turns and repeat. Also try the coil without the core.',
      'Reverse the current and find the poles of the nail with the compass.',
    ],
    questions: [
      'How does the lifting power of the electromagnet depend on the current?',
      'If the number of turns doubles, how does the number of clips change at the same current?',
      'Why is the iron core needed?',
      'Why do the poles change places when the current is reversed?',
    ],
  },
};

const W = 900, H = 480, NX = 520, TOP = 100, TIP = 290, FLOOR = 440;
const NS = [50, 100, 150, 200];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электромагнит тізбегі: ток көзі, кілт, реостат, амперметр, шегедегі катушка және қыстырғыштар', N: 'Орам саны N', core: 'Өзекше', cores: { iron: 'Темір шеге', none: 'Пластик түтік (өзекшесіз)' }, rh: 'Реостат кедергісі', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', rev: 'Ток бағытын өзгерту', I: 'Ток күші I', n: 'Қыстырғыштар саны n', need: 'Кілтті тұйықтап, I мен n мәндерін жазыңыз.', ok: 'Дұрыс!', bad: (i: string, n: number) => `Қате. I = ${i} А, n = ${n}.`, col: { n: '№', N: 'N', c: 'Өзекше', I: 'I, А', NI: 'N·I, А', k: 'n', ch: 'Тексеру' }, chart: 'Көтерілген қыстырғыштар санының ток күшіне тәуелділігі', yes: 'бар', no: 'жоқ', bat: 'Ток көзі', key: 'Кілт', rheo: 'Реостат', top: 'Жоғарғы ұшы' },
      { scene: 'Electromagnet circuit: power supply, switch, rheostat, ammeter, coil on a nail and paper clips', N: 'Number of turns N', core: 'Core', cores: { iron: 'Iron nail', none: 'Plastic tube (no core)' }, rh: 'Rheostat resistance', on: 'Close the switch', off: 'Open the switch', rev: 'Reverse the current', I: 'Current I', n: 'Number of clips n', need: 'Close the switch and enter I and n.', ok: 'Correct!', bad: (i: string, n: number) => `Wrong. I = ${i} A, n = ${n}.`, col: { n: 'No.', N: 'N', c: 'Core', I: 'I, A', NI: 'N·I, A', k: 'n', ch: 'Check' }, chart: 'Number of clips lifted against the current', yes: 'yes', no: 'no', bat: 'Supply', key: 'Switch', rheo: 'Rheostat', top: 'Top end' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let N = 100, core = true, p = 0.5, on = false, dir: 1 | -1 = 1, needle = -Math.PI / 2, shownI = 0;
    const lift = Array.from({ length: MAX_CLIPS }, () => 0);
    const I = () => (on ? current(N, p) : 0);
    const n = () => clips(N, I(), core);
    const nS = c.select<string>({ label: S.N, options: NS.map((v) => ({ value: String(v), text: String(v) })), value: '100', onChange: (v) => { N = Number(v); } });
    const cS = c.select<'iron' | 'none'>({ label: S.core, options: (['iron', 'none'] as const).map((v) => ({ value: v, text: S.cores[v] })), value: 'iron', onChange: (v) => { core = v === 'iron'; } });
    const rS = c.slider({ label: S.rh, unit: c.t('Ом', 'Ω'), min: 0, max: 20, step: 1, value: 10, onInput: (v) => { p = v / 20; } });
    const swB = c.button(S.on, () => { on = !on; swB.textContent = on ? S.off : S.on; });
    const revB = c.button(S.rev, () => { dir = dir > 0 ? -1 : 1; });
    const iE = c.entry({ label: S.I, unit: c.t('А', 'A') });
    const kE = c.entry({ label: S.n, unit: '' });
    type Row = { N: number; core: boolean; I: number; n: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = iE.read(), k = kE.read();
      if (!on || a === null || k === null) { c.msg.say(S.need); return; }
      const ok = Math.abs(a - I()) <= 0.051 && k === n();
      table.add({ N, core, I: a, n: k, ok });
      if (core) { series[NS.indexOf(N)].points.push([a, k]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(I(), 2), n()));
      c.result({ N, core: core ? 1 : 0, I: a, clips: k });
    }, 'pri');
    c.panel(c.group('', nS.el, cS.el, rS.el, c.acts(swB, revB)), c.group('', iE.el, kE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.c, cell: (r) => (r.core ? S.yes : S.no) },
      { head: S.col.I, cell: (r) => c.n(r.I, 2) },
      { head: S.col.NI, cell: (r) => c.n(r.N * r.I, 0) },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('I, А', 'I, A'), yLabel: 'n', x: [0, 3], y: [0, 12], legend: true });
    const series = NS.map((v, i) => chart.add({ name: `N = ${v}`, color: ['#868e96', '#2f6fdf', '#2b8a3e', '#d9480f'][i], points: [], dots: true }));

    const wire = (pts: number[]) => { ctx.strokeStyle = '#2c2f36'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]); ctx.stroke(); };
    const clip = (x: number, y: number) => { ctx.strokeStyle = '#7d8490'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - 4, y, 8, 20, 4); ctx.stroke(); ctx.beginPath(); ctx.roundRect(x - 2, y + 4, 4, 13, 2); ctx.stroke(); };
    c.loop((dt) => {
      const k = n();
      lift.forEach((v, i) => { lift[i] = kit.clamp(v + (i < k ? 1 : -1) * dt * 2.5, 0, 1); });
      shownI += (I() - shownI) * Math.min(1, dt * 6);
      const s = core ? N * I() / 25 : N * I() / 500, ang = Math.atan2(110 - TOP, 620 - NX) + (topPole(dir) === 'N' ? 0 : Math.PI);
      const tx = Math.cos(ang) * s, ty = Math.sin(ang) * s - 1;
      let d = Math.atan2(ty, tx) - needle; d = Math.atan2(Math.sin(d), Math.cos(d)); needle += d * Math.min(1, dt * 5);
      st.begin();
      kit.box(ctx, 380, FLOOR, 300, 14, D.wood, D.woodDark, 2);
      // circuit
      wire([500, 130, 420, 130, 420, 60, 160, 60, 160, 150]);
      wire([160, 200, 160, 250]);
      wire([160, 300, 160, 380, 230, 380]); wire([270, 380, 470, 380, 470, 250, 500, 250]);
      kit.box(ctx, 130, 250, 60, 50, '#e9ecef', D.line, 4);
      kit.line(ctx, 150, 262, 150, 288, D.ink, 3); kit.line(ctx, 170, 268, 170, 282, D.ink, 3);
      kit.txt(ctx, '+', 143, 258, { size: 11 }); kit.txt(ctx, '−', 178, 258, { size: 11 });
      kit.txt(ctx, S.bat, 110, 275, { size: 11, color: D.mute, align: 'right' });
      kit.circle(ctx, 160, 150, 4, D.ink, null); kit.circle(ctx, 160, 200, 4, D.ink, null);
      const sa = on ? 0 : -0.6; kit.line(ctx, 160, 200, 160 + Math.sin(sa) * 50, 200 - Math.cos(sa) * 50, D.ink, 3);
      kit.txt(ctx, S.key, 175, 175, { size: 11, color: D.mute, align: 'left' });
      kit.box(ctx, 230, 46, 130, 28, '#f1e3c8', D.woodDark, 4);
      for (let x = 236; x < 356; x += 5) kit.line(ctx, x, 48, x, 72, '#b0894f', 1);
      const sx = 236 + p * 118; kit.box(ctx, sx - 5, 36, 10, 14, D.metalDark, D.ink, 2);
      kit.txt(ctx, S.rheo, 295, 92, { size: 11, color: D.mute });
      kit.circle(ctx, 250, 380, 20, '#fff', D.ink, 2); kit.txt(ctx, c.t('А', 'A'), 250, 380, { size: 14, weight: 700 });
      // nail or tube, coil
      if (core) {
        ctx.fillStyle = '#9aa1ab'; ctx.beginPath(); ctx.ellipse(NX, TOP, 22, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(NX - 5, TOP, 10, TIP - TOP - 10); ctx.beginPath(); ctx.moveTo(NX - 5, TIP - 10); ctx.lineTo(NX + 5, TIP - 10); ctx.lineTo(NX, TIP); ctx.closePath(); ctx.fill();
      } else kit.box(ctx, NX - 7, TOP, 14, TIP - TOP, 'rgba(230,236,245,0.9)', '#aab4c3', 2);
      const turns = N / 10;
      for (let i = 0; i < turns; i++) { const y = 130 + (i + 0.5) * (120 / turns); ctx.strokeStyle = '#b8732e'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(NX, y, 20, 4, 0, 0, Math.PI); ctx.stroke(); }
      kit.txt(ctx, on ? topPole(dir) : '', NX - 34, TOP, { size: 14, weight: 700, color: topPole(dir) === 'N' ? D.red : '#3b6fd8' });
      // clips: lifted ones hang in three chains under the tip, the rest lie on the table
      for (let i = 0; i < MAX_CLIPS; i++) {
        const hx = NX + ((i % 3) - 1) * 12, hy = TIP + 2 + Math.floor(i / 3) * 20;
        const px = 410 + (i % 6) * 40 + Math.floor(i / 6) * 18, py = FLOOR - 22 - Math.floor(i / 6) * 4;
        const q = lift[i]; clip(kit.lerp(px, hx, q), kit.lerp(py, hy, q));
      }
      compass(ctx, 620, 110, 26, needle, { lang: c.lang });
      dialMeter(ctx, 770, 150, 80, shownI, { max: 3, minor: 0.1, major: 0.5, unit: c.t('А', 'A'), lang: c.lang });
      kit.txt(ctx, `N = ${N}`, 770, 270, { size: 13 });
    });
    c.msg.say(c.t('Кілтті тұйықтап, амперметр көрсетуін және көтерілген қыстырғыштарды қараңыз.', 'Close the switch and look at the ammeter and at the clips that are lifted.'));
  },
});
