/** 8.6-2 Build an electromagnet: a coil on a nail, a battery, a rheostat and an ammeter; count the clips it lifts. */
import * as kit from '../../kit';
import { current, clips, topPole, MAX_CLIPS } from './physics';
import { compass } from '../_lib/C-magnet';
import * as B from '../_lib/B-circuit';
import { meterZ } from '../_lib/QA-J';
import { paperClip, terminals, label } from '../_lib/QA-R';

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
      'Амперметрден ток күшін $I$ ұлғайтқыш арқылы оқып, шегеге ілінген қыстырғыштар санын $n$ санаңыз. Екеуін де кестеге жазыңыз. Кестеде $N I$ көбейтіндісі есептеледі.',
      'Реостатпен ток күшін өзгертіп, өлшеуді 4–5 рет қайталаңыз.',
      'Орам санын өзгертіп, тәжірибені қайталаңыз. Графикте $n$-нің $N I$-ге тәуелділігін қараңыз. Өзекшесіз катушканы да тексеріңіз.',
      'Токтың бағытын өзгертіп, компас арқылы шегенің полюстерін анықтаңыз.',
    ],
    questions: [
      'Электромагниттің көтеру күші ток күшіне қалай тәуелді?',
      'Орам саны екі есе артса, бірдей ток кезінде қыстырғыштар саны қалай өзгереді? Әр түрлі $N$ үшін нүктелер $n(N I)$ графигінде неге бір түзудің бойында жатады?',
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
      'Read the current $I$ on the ammeter in the magnifier and count the clips $n$ hanging from the nail. Enter both. The table works out the product $N I$.',
      'Change the current with the rheostat and repeat 4–5 times.',
      'Change the number of turns and repeat. Look at the graph of $n$ against $N I$. Also try the coil without the core.',
      'Reverse the current and find the poles of the nail with the compass.',
    ],
    questions: [
      'How does the lifting power of the electromagnet depend on the current?',
      'If the number of turns doubles, how does the number of clips change at the same current? Why do the points for different $N$ lie on one line on the $n(N I)$ graph?',
      'Why is the iron core needed?',
      'Why do the poles change places when the current is reversed?',
    ],
  },
};

const W = 900, H = 460, NX = 470, TOP = 104, TIP = 300, FLOOR = 430;
const NS = [50, 100, 150, 200];
const AM: B.MeterGeo = { x: 620, y: 20, w: 260, h: 190 };
const SC: B.Scale = { max: 3, minor: 0.1, major: 1, digits: 1 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Электромагнит тізбегі: ток көзі, кілт, реостат, амперметр, шегедегі катушка, компас және қыстырғыштар', N: 'Орам саны N', core: 'Өзекше', cores: { iron: 'Темір шеге', none: 'Пластик түтік (өзекшесіз)' }, rh: 'Реостат кедергісі', on: 'Кілтті тұйықтау', off: 'Кілтті ажырату', rev: 'Ток бағытын өзгерту', I: 'Ток күші I', n: 'Қыстырғыштар саны n', need: 'Кілтті тұйықтап, I мен n мәндерін жазыңыз.', ok: 'Дұрыс!', bad: (i: string, n: number) => `Қате. I = ${i} А, n = ${n}.`, col: { n: '№', N: 'N', c: 'Өзекше', I: 'I, А', NI: 'N·I, А', k: 'n', ch: 'Тексеру' }, chart: 'Көтерілген қыстырғыштар санының ампер-орамға (N·I) тәуелділігі', yes: 'бар', no: 'жоқ', bat: 'Ток көзі', key: 'Кілт', rheo: 'Реостат', zoom: 'Ұлғайтқыш', amm: 'Амперметр', dish: 'Қыстырғыштар' },
      { scene: 'Electromagnet circuit: power supply, switch, rheostat, ammeter, coil on a nail, a compass and paper clips', N: 'Number of turns N', core: 'Core', cores: { iron: 'Iron nail', none: 'Plastic tube (no core)' }, rh: 'Rheostat resistance', on: 'Close the switch', off: 'Open the switch', rev: 'Reverse the current', I: 'Current I', n: 'Number of clips n', need: 'Close the switch and enter I and n.', ok: 'Correct!', bad: (i: string, n: number) => `Wrong. I = ${i} A, n = ${n}.`, col: { n: 'No.', N: 'N', c: 'Core', I: 'I, A', NI: 'N·I, A', k: 'n', ch: 'Check' }, chart: 'Number of clips lifted against the ampere-turns N·I', yes: 'yes', no: 'no', bat: 'Supply', key: 'Switch', rheo: 'Rheostat', zoom: 'Magnifier', amm: 'Ammeter', dish: 'Paper clips' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let N = 100, core = true, p = 0.5, on = false, dir: 1 | -1 = 1, needle = -Math.PI / 2, shownI = 0, phase = 0;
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
      const ok = B.readOk(a, I(), SC.minor) && k === n();
      table.add({ N, core, I: a, n: k, ok });
      if (core) { const s = series[NS.indexOf(N)]; s.points.push([N * a, k]); s.points.sort((q, r) => q[0] - r[0]); chart.draw(); }
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(I(), 0.1), 1), n()));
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
    const chart = c.chart({ title: S.chart, xLabel: c.t('N·I, А', 'N·I, A'), yLabel: 'n', x: [0, 450], y: [0, 13], legend: true });
    const series = NS.map((v, i) => chart.add({ name: `N = ${v}`, color: ['#868e96', '#2f6fdf', '#2b8a3e', '#d9480f'][i], points: [], dots: true }));

    // the circuit: supply + → switch → rheostat → ammeter → top of the coil … bottom of the coil → supply −
    const [ta, tb] = terminals(AM);
    const loop = (sx: number): B.Pt[] => [[110, 300], [110, 222], [110, 172], [110, 120], [192, 120], [192, 96], [192, 84], [sx, 84], [sx, 52], [408, 52], [408, 48], [600, 48], [600, 222], [ta[0], 222], [ta[0], ta[1]], [tb[0], tb[1]], [tb[0], 222], [892, 222], [892, 344], [530, 344], [530, 146], [NX + 22, 146], [NX - 22, 262], [380, 262], [380, 390], [150, 390], [150, 346]];
    c.view3d(() => ({ N, core, p, on, dir, needle, I: I(), n: n() }));
    c.loop((dt) => {
      const k = n();
      lift.forEach((v, i) => { lift[i] = kit.clamp(v + (i < k ? 1 : -1) * dt * 2.5, 0, 1); });
      shownI += (I() - shownI) * Math.min(1, dt * 6);
      phase += I() * 30 * dt;
      const s = core ? N * I() / 25 : N * I() / 500, ang = Math.atan2(TOP - 104, 570 - NX) + (topPole(dir) === 'N' ? Math.PI : 0);
      const tx = Math.cos(ang) * s, ty = Math.sin(ang) * s - 1;
      let d = Math.atan2(ty, tx) - needle; d = Math.atan2(Math.sin(d), Math.cos(d)); needle += d * Math.min(1, dt * 5);
      st.begin();
      kit.box(ctx, 20, FLOOR, 580, 14, D.wood, D.woodDark, 2);
      // wires (the flow of charge is shown when the switch is closed)
      B.wire(ctx, [[110, 300], [110, 222]]); B.wire(ctx, [[110, 172], [110, 120], [192, 120], [192, 96]]);
      B.wire(ctx, [[408, 48], [600, 48], [600, 222], [ta[0], 222], [ta[0], ta[1]]]);
      B.wire(ctx, [[tb[0], tb[1]], [tb[0], 222], [892, 222], [892, 344], [530, 344], [530, 146], [NX + 22, 146]]);
      B.wire(ctx, [[NX - 22, 262], [380, 262], [380, 390], [150, 390], [150, 346]]);
      const sx = 206 + 188 * p;
      if (on) { const L = loop(sx); B.flow(ctx, dir > 0 ? L : [...L].reverse(), phase); }
      // power supply
      kit.box(ctx, 84, 300, 92, 60, '#e9ecef', D.line, 5);
      kit.txt(ctx, '4,5 V'.replace(',', c.lang === 'kk' ? ',' : '.').replace('V', c.t('В', 'V')), 130, 318, { size: 12, weight: 600 });
      kit.circle(ctx, 110, 340, 6, D.red, D.ink, 1); kit.circle(ctx, 150, 340, 6, '#2f3440', D.ink, 1);
      kit.txt(ctx, dir > 0 ? '+' : '−', 110, 326, { size: 11, weight: 700 }); kit.txt(ctx, dir > 0 ? '−' : '+', 150, 326, { size: 11, weight: 700 });
      kit.txt(ctx, S.bat, 130, 372, { size: 11, color: D.mute });
      // knife switch
      kit.circle(ctx, 110, 222, 4, D.ink, null); kit.circle(ctx, 110, 172, 4, D.ink, null);
      const sa = on ? 0 : -0.7; kit.line(ctx, 110, 222, 110 + Math.sin(sa) * 50, 222 - Math.cos(sa) * 50, D.ink, 3);
      kit.txt(ctx, S.key, 124, 200, { size: 11, color: D.mute, align: 'left' });
      // rheostat (the slider sets how much of the winding is in the circuit)
      B.rheostatPic(ctx, 200, 70, 200, p, `${S.rheo}: ${c.n(p * 20, 0)} ${c.t('Ом', 'Ω')}`);
      // the nail (or a plastic tube) with the coil wound on it
      if (core) {
        ctx.fillStyle = '#9aa1ab'; ctx.beginPath(); ctx.ellipse(NX, TOP, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = D.metalDark; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = '#9aa1ab'; ctx.fillRect(NX - 6, TOP, 12, TIP - TOP - 12); ctx.beginPath(); ctx.moveTo(NX - 6, TIP - 12); ctx.lineTo(NX + 6, TIP - 12); ctx.lineTo(NX, TIP); ctx.closePath(); ctx.fill();
      } else kit.box(ctx, NX - 8, TOP, 16, TIP - TOP, 'rgba(230,236,245,0.9)', '#aab4c3', 2);
      const turns = N / 10;
      for (let i = 0; i < turns; i++) { const y = 146 + (i + 0.5) * (116 / turns); ctx.strokeStyle = '#b8732e'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(NX, y, 22, 4, 0, 0, Math.PI); ctx.stroke(); }
      kit.txt(ctx, `N = ${N}`, NX - 34, 204, { size: 12, align: 'right' });
      if (on && N * I() > 1) {
        const top = topPole(dir), bot = top === 'N' ? 'S' : 'N';
        kit.txt(ctx, top, NX - 36, TOP, { size: 15, weight: 700, color: top === 'N' ? D.red : '#3b6fd8' });
        kit.txt(ctx, bot, NX - 24, TIP - 8, { size: 15, weight: 700, color: bot === 'N' ? D.red : '#3b6fd8' });
      }
      // clips: lifted ones hang in three chains under the tip, the rest lie in the dish
      kit.box(ctx, 396, FLOOR - 10, 168, 10, '#dee2e6', D.line, 4);
      label(ctx, S.dish, 480, FLOOR + 7, { size: 10 });
      for (let i = 0; i < MAX_CLIPS; i++) {
        const hx = NX + ((i % 3) - 1) * 13, hy = TIP + 1 + Math.floor(i / 3) * 24;
        const px = 404 + (i % 6) * 27 + Math.floor(i / 6) * 8, py = FLOOR - 24 - Math.floor(i / 6) * 7;
        const q = lift[i]; paperClip(ctx, kit.lerp(px, hx, q), kit.lerp(py, hy, q), kit.lerp(i % 2 ? 1.2 : 1.4, ((i % 3) - 1) * 0.12, q));
      }
      compass(ctx, 570, 104, 24, needle, { lang: c.lang });
      // ammeter with a magnifier on its needle
      meterZ(ctx, AM, shownI, SC, { letter: 'A', unit: c.t('А', 'A'), lang: c.lang }, [AM.x, AM.y + AM.h + 44, AM.w, 72], S.zoom);
    });
    c.msg.say(c.t('Кілтті тұйықтап, амперметр көрсетуін және шегеге ілінген қыстырғыштарды қараңыз.', 'Close the switch and look at the ammeter and at the clips that hang from the nail.'));
  },
});
