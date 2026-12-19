/** 11.3C-3 Particle detectors: take the counting curve of a Geiger counter and find its plateau; identify α particles, protons, electrons and positrons by their tracks in a cloud chamber in a magnetic field. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import * as N from '../_lib/N-quantum';
import { geigerRate, poisson, PARTICLES, radius, rangeCm, ionisation, workingVoltage, type Particle } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Бөлшектерді тіркеу әдістерімен танысу: Гейгер санауышының санау сипаттамасын алып, оның платосын және жұмыс кернеуін анықтау; магнит өрісіндегі Вильсон камерасында бөлшектерді іздері бойынша ажырату.',
    equipment: ['Гейгер–Мюллер санауышы және импульс санағышы', 'Реттелетін жоғары кернеу көзі (300–700 В)', 'β-сәуле көзі', 'Магнит өрісіндегі Вильсон камерасы ($B = 0,05 "Тл"$)'],
    theory: [
      'Гейгер санауышы — газ толтырылған түтік, оның ішіндегі жіпке жоғары кернеу берілген. Түтікке кірген бөлшек газды иондайды. Электрондар жіпке қарай үдеп, жаңа иондар туғызады — тасқынды разряд пайда болады, санағыш бір импульсті тіркейді.',
      'Кернеу аз болса, разряд болмайды. Белгілі бір кернеуден бастап санау жылдамдығы тез өсіп, кейін аз өзгереді — бұл плато. Платоның ортасы жұмыс кернеуі болады. Кернеу тым жоғары болса, түтікте үздіксіз разряд басталады.',
      'Вильсон камерасында асқын қаныққан бу бөлшектің жолындағы иондарда тамшыларға айналады — бөлшектің ізі (трек) көрінеді. Ізге қарап бөлшектің зарядын, энергиясын, массасын білуге болады.',
      'Магнит өрісінде зарядталған бөлшек шеңбер доғасымен қозғалады: $$r = p/{|q|B}$$ Иілу бағыты заряд таңбасын көрсетеді. Ауыр, баяу бөлшек газды күшті иондайды: оның ізі қалың әрі қысқа. Жылдам электронның ізі жіңішке, ұзын, оңай иіледі.',
    ],
    steps: [
      'Көзді орнатып, кернеуді 300 В-тан 700 В-қа дейін 20–40 В қадаммен арттырыңыз. Әр кернеуде «10 с санау» батырмасын басыңыз — нәтиже кестеге жазылады.',
      'Санау жылдамдығының $n = N/t$ кернеуге тәуелділік графигінен платоның басы мен соңын табыңыз. Жұмыс кернеуін таңдаңыз.',
      'Көзсіз (фон) өлшеу жасап, фонның санау жылдамдығын анықтаңыз.',
      'Вильсон камерасында «Жаңа бөлшек» басыңыз. Іздің қалыңдығына, ұзындығына және иілу бағытына қарап бөлшекті анықтап, «Тексеру» басыңыз. Кемінде 8 бөлшекті анықтаңыз.',
    ],
    questions: [
      'Неге платода санау жылдамдығы кернеуге аз тәуелді?',
      'Неге жұмыс кернеуі платоның ортасынан таңдалады?',
      'Электрон мен позитронның іздерін қалай ажыраттыңыз? Өріс бағыты өзгерсе не болар еді?',
      'Неге α-бөлшектің ізі қалың әрі қысқа, ал электронның ізі жіңішке әрі ұзын?',
    ],
  },
  en: {
    aim: 'To learn how particles are detected: take the counting curve of a Geiger counter and find its plateau and working voltage; identify particles by their tracks in a cloud chamber in a magnetic field.',
    equipment: ['A Geiger–Müller tube with a pulse counter', 'An adjustable high-voltage supply (300–700 V)', 'A β source', 'A cloud chamber in a magnetic field ($B = 0.05 "T"$)'],
    theory: [
      'A Geiger counter is a gas-filled tube with a high voltage on a thin wire inside. A particle entering the tube ionises the gas. The electrons accelerate towards the wire and make new ions: an avalanche discharge starts, and the counter records one pulse.',
      'At a low voltage there is no discharge. From a certain voltage the count rate grows quickly and then hardly changes: this is the plateau. The middle of the plateau is the working voltage. If the voltage is too high, a continuous discharge starts in the tube.',
      'In a cloud chamber supersaturated vapour condenses into droplets on the ions along the path of a particle, so its track becomes visible. From the track one can tell the charge, energy and mass of the particle.',
      'In a magnetic field a charged particle moves along an arc of a circle: $$r = p/{|q|B}$$ The way it bends shows the sign of the charge. A heavy, slow particle ionises the gas strongly: its track is thick and short. A fast electron leaves a thin, long track that bends easily.',
    ],
    steps: [
      'Put the source in place and raise the voltage from 300 V to 700 V in steps of 20–40 V. At each voltage press "Count for 10 s": the result goes into the table.',
      'From the graph of the count rate $n = N/t$ against the voltage find where the plateau starts and ends. Choose the working voltage.',
      'Measure without the source (background) and find the background count rate.',
      'In the cloud chamber press "New particle". From the thickness, length and bending of the track identify the particle and press "Check". Identify at least 8 particles.',
    ],
    questions: [
      'Why does the count rate depend little on the voltage on the plateau?',
      'Why is the working voltage chosen in the middle of the plateau?',
      'How did you tell an electron track from a positron track? What would happen if the field were reversed?',
      'Why is the track of an α particle thick and short, while the track of an electron is thin and long?',
    ],
  },
};

const W = 900, H = 470;
const CX = 690, CY = 235, CR = 170, PXCM = 17, B = 0.05, TC = 10;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Гейгер санауышы, жоғары кернеу көзі және магнит өрісіндегі Вильсон камерасы', src: 'Көз', beta: 'β-көз (стронций-90)', none: 'Көзсіз (фон)', U: 'Кернеу U', V: 'В', count: '10 с санау', counting: 'Санап жатыр…', newP: 'Жаңа бөлшек', is: 'Бұл бөлшек', chk: 'Тексеру', imp: 'импульстер', ts: 't, с', hv: 'Жоғары кернеу көзі', cham: 'Вильсон камерасы, B = 0,05 Тл (сызба жазықтығына перпендикуляр, бізден ары)', cm: '5 см', first: 'Алдымен «Жаңа бөлшек» басыңыз.', right: 'Дұрыс!', wrong: (s: string) => `Қате, бұл ${s}.`, score: (a: number, b: number) => `Дұрыс анықталды: ${a} / ${b}`, done: (n: string) => `Жазылды: n = ${n} 1/с.`, names: ['α-бөлшек', 'протон', 'электрон', 'позитрон'], col: { i: '№', s: 'Көз', U: 'U, В', N: 'N', t: 't, с', n: 'n, 1/с' }, chart: 'Санау жылдамдығының кернеуге тәуелділігі (санау сипаттамасы)', work: (u: string) => `Платоның ортасы ≈ ${u} В` },
      { scene: 'A Geiger counter, a high-voltage supply and a cloud chamber in a magnetic field', src: 'Source', beta: 'β source (strontium-90)', none: 'No source (background)', U: 'Voltage U', V: 'V', count: 'Count for 10 s', counting: 'Counting…', newP: 'New particle', is: 'This particle is', chk: 'Check', imp: 'counts', ts: 't, s', hv: 'High-voltage supply', cham: 'Cloud chamber, B = 0.05 T (perpendicular to the page, into it)', cm: '5 cm', first: 'Press "New particle" first.', right: 'Correct!', wrong: (s: string) => `Wrong, this is ${s}.`, score: (a: number, b: number) => `Identified correctly: ${a} of ${b}`, done: (n: string) => `Recorded: n = ${n} 1/s.`, names: ['α particle', 'proton', 'electron', 'positron'], col: { i: 'No.', s: 'Source', U: 'U, V', N: 'N', t: 't, s', n: 'n, 1/s' }, chart: 'Count rate against voltage (the counting curve)', work: (u: string) => `Middle of the plateau ≈ ${u} V` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let src = true, U = 300, counting = -1, cnt = 0, flash = 0;
    let track: { pts: [number, number][]; k: number; dot: number; gap: number; t: number } | null = null;
    let tries = 0, good = 0, answered = true;
    const sSel = c.select<'b' | 'n'>({ label: S.src, options: [{ value: 'b', text: S.beta }, { value: 'n', text: S.none }], value: 'b', onChange: (v) => { src = v === 'b'; } });
    const uS = c.slider({ label: S.U, unit: S.V, min: 300, max: 700, step: 10, value: 300, onInput: (v) => { U = v; } });
    const cntB = c.button(S.count, () => { if (counting >= 0) return; counting = 0; cnt = 0; c.msg.say(S.counting); }, 'pri');
    type Row = { src: boolean; U: number; N: number };
    const newB = c.button(S.newP, () => {
      const k = Math.floor(Math.random() * 4), p = PARTICLES[k], T = p.E[0] + Math.random() * (p.E[1] - p.E[0]);
      track = { pts: path(p, T), k, dot: 0, gap: 0, t: 0 };
      const ion = Math.log10(ionisation(p, T));
      track.dot = 0.9 + 0.45 * ion; track.gap = Math.max(1.4, 7 - 1.8 * ion);
      answered = false; c.msg.say('');
    });
    const pSel = c.select<string>({ label: S.is, options: S.names.map((s, i) => ({ value: String(i), text: s })), value: '0', onChange: () => {} });
    const score = c.note('');
    const chkB = c.button(S.chk, () => {
      if (!track || answered) { c.msg.say(S.first); return; }
      const ok = Number(pSel.value) === track.k;
      tries++; if (ok) good++; answered = true;
      c.msg.say(ok ? S.right : S.wrong(S.names[track.k]));
      score.set(S.score(good, tries));
      c.result({ particle: PARTICLES[track.k].id, correct: ok ? 1 : 0 });
    });
    const work = c.note('');
    c.panel(c.group('', sSel.el, uS.el, c.acts(cntB), work.el), c.group('', c.acts(newB), pSel.el, c.acts(chkB), score.el));
    const tab = c.table<Row>([
      { head: S.col.i, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => (r.src ? 'β' : '—') },
      { head: S.col.U, cell: (r) => c.n(r.U, 0) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.t, cell: () => c.n(TC, 0) },
      { head: S.col.n, cell: (r) => c.n(r.N / TC, 1) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('U, В', 'U, V'), yLabel: c.t('n, 1/с', 'n, 1/s'), x: [300, 700], y: [0, 60], autoY: true, legend: true });
    const serB = chart.add({ name: c.t('β-көз', 'β source'), color: D.red, points: [] });
    const serN = chart.add({ name: c.t('фон', 'background'), color: D.mute, points: [] });

    /** A track: starts at the left edge, bends in the field, stops at its range or at the wall. */
    function path(p: Particle, T: number): [number, number][] {
      const r = radius(p.m, T, p.q, B) * 100 * PXCM, len = rangeCm(p, T) * PXCM;
      let x = CX - CR + 8, y = CY + (Math.random() - 0.5) * 120, th = (Math.random() - 0.5) * 0.6;
      const out: [number, number][] = [[x, y]];
      for (let s = 0; s < len; s++) {
        th -= Math.sign(p.q) / r; // B into the page: positive charges turn anticlockwise on the screen
        if (p.m < 1) th += (Math.random() - 0.5) * 0.03;
        x += Math.cos(th); y += Math.sin(th);
        if (Math.hypot(x - CX, y - CY) > CR - 3) break;
        out.push([x, y]);
      }
      return out;
    }

    c.loop((dt, Tt) => {
      const R0 = src ? 40 : 0.4, rate = geigerRate(U, R0);
      if (counting >= 0) {
        const ds = Math.min(dt * 2, TC - counting);
        const k = poisson(rate * ds); cnt += k; if (k) flash = 0.06;
        counting += ds;
        if (counting >= TC - 1e-9) {
          counting = -1;
          tab.add({ src, U, N: cnt });
          const s = src ? serB : serN;
          const i = s.points.findIndex((q) => q[0] === U);
          if (i >= 0) s.points.splice(i, 1);
          s.points.push([U, cnt / TC]); s.points.sort((a, b) => a[0] - b[0]);
          chart.draw();
          if (serB.points.length >= 6) work.set(S.work(c.n(workingVoltage(), 0)));
          c.msg.say(S.done(c.n(cnt / TC, 1)));
          c.result({ source: src ? 'beta' : 'none', U_V: U, N: cnt, t_s: TC });
        }
      }
      flash = Math.max(0, flash - dt);
      st.begin();
      // Geiger counter
      kit.box(ctx, 40, 104, 44, 32, src ? '#c9a5e0' : '#eceef2', D.line, 4);
      kit.txt(ctx, src ? 'β' : '—', 62, 120, { size: 14, weight: 700, color: src ? D.violet : D.mute });
      if (src) for (let q = 0; q < 4; q++) { const f = (Tt / 0.6 + q / 4) % 1; kit.circle(ctx, 86 + f * 20, 120 + (q - 1.5) * 4, 1.6, D.violet, null); }
      F.geiger(ctx, { x: 330, y: 130, count: String(cnt), label: S.imp, tubeX: 110, tubeY: 120, flash });
      if (flash > 0) kit.line(ctx, 112, 120, 200, 120, 'rgba(255,90,60,0.8)', 2);
      kit.box(ctx, 30, 228, 230, 196, '#f2f3f6', D.line, 8);
      F.meter(ctx, { x: 145, y: 312, w: 170, value: U, max: 800, minor: 20, major: 200, unit: S.V, fmt: (v) => c.n(v, 0) });
      kit.txt(ctx, S.hv, 145, 410, { size: 12, color: D.mute });
      kit.line(ctx, 260, 300, 300, 300, D.line, 2); kit.line(ctx, 300, 300, 300, 170, D.line, 2);
      N.lcd(ctx, 330, 236, 110, c.n(Math.max(0, counting), 1), S.ts);
      if (counting >= 0) kit.txt(ctx, S.counting, 385, 320, { size: 12, color: D.orange });
      // cloud chamber
      kit.txtWrap(ctx, S.cham, CX, 22, 340, { size: 12, color: D.mute });
      kit.circle(ctx, CX, CY, CR + 6, '#d9dde4', D.line, 2);
      kit.circle(ctx, CX, CY, CR, '#eef2f7', null);
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const x = CX + i * 46, y = CY + j * 46; if (Math.hypot(x - CX, y - CY) < CR - 12) { ctx.strokeStyle = 'rgba(122,79,194,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - 4, y - 4); ctx.lineTo(x + 4, y + 4); ctx.moveTo(x + 4, y - 4); ctx.lineTo(x - 4, y + 4); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.stroke(); } }
      kit.box(ctx, CX - CR - 4, CY - 12, 12, 24, '#c9a5e0', D.line, 3);
      if (track) {
        track.t += dt;
        const n = Math.min(track.pts.length, Math.floor(track.t * 700));
        for (let s = 0; s < n; s += track.gap) {
          const [x, y] = track.pts[Math.floor(s)], j = PARTICLES[track.k].m < 1 ? 0.8 : 0.4;
          kit.circle(ctx, x + Math.sin(s * 12.9898) * j, y + Math.cos(s * 78.233) * j, track.dot, 'rgba(70,76,88,0.8)', null);
        }
      }
      kit.line(ctx, CX - 5 * PXCM / 2, CY + CR + 22, CX + 5 * PXCM / 2, CY + CR + 22, D.ink, 2);
      kit.txt(ctx, S.cm, CX, CY + CR + 36, { size: 11, color: D.mute });
    });
    c.msg.say(c.t('Кернеуді орнатып, «10 с санау» басыңыз.', 'Set the voltage and press "Count for 10 s".'));
  },
});
