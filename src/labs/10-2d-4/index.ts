/** 10.2D-4 Crystalline and amorphous solids: heating curves in a water bath; a crystal melts at a fixed temperature. */
import * as kit from '../../kit';
import * as A from '../_lib/A-heat';
import * as I from '../_lib/I-field';
import { SUBSTANCES, T_BATH, MASS, step, tempOf, meltedFraction } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Кристалдық және аморф денелердің қыздыру қисықтарын алып, олардың балқу ерекшеліктерін салыстыру.',
    equipment: ['$20$ г зат салынған сынауық (нафталин, гипосульфит, канифоль, битум)', 'Ыстық су моншасы ($95$ °C)', 'Термометр ($0…100$ °C)', 'Секундомер'],
    theory: [
      'Кристалдық денелерде бөлшектер ретті орналасып, кристалдық тор түзеді. Кристалл белгілі бір температурада — балқу температурасында $t_б$ балқиды. Балқу кезінде берілген жылу торды бұзуға жұмсалады да, температура өзгермейді: $$Q = λ m$$ мұндағы $λ$ — меншікті балқу жылуы.',
      'Аморф денелерде (шыны, канифоль, битум, пластмассалар) бөлшектер ретсіз орналасқан, оларды қатып қалған өте тұтқыр сұйық деп қарауға болады. Аморф дене белгілі бір температурада балқымайды: қыздырғанда біртіндеп жұмсарып, сұйыққа айналады.',
      'Сондықтан кристалдың қыздыру қисығында $T(t)$ горизонталь бөлік болады, ал аморф дененің қисығында ондай бөлік жоқ.',
    ],
    steps: [
      'Затты таңдап, «Қыздыру» батырмасын басыңыз. Уақыт жылдамдатылған.',
      'Шамамен әр $60$ с сайын «Кідірту» басып, термометр көрсетуін оқыңыз да, кестеге жазыңыз.',
      'Зат толық балқығанша (немесе $90$ °C-қа жеткенше) өлшеуді жалғастырыңыз. $T(t)$ графигін қараңыз.',
      'Тәжірибені аморф затпен қайталап, екі графикті салыстырыңыз. Кристалдың балқу температурасын графиктен анықтаңыз.',
    ],
    questions: [
      'Қай заттардың графигінде температура өзгермейтін бөлік бар? Ол неге сәйкес келеді?',
      'Нафталиннің балқу температурасы неге тең шықты?',
      'Балқу кезінде берілген жылу қайда жұмсалады?',
      'Неге аморф денелердің балқу температурасы жоқ? Аморф денелерге мысалдар келтіріңіз.',
    ],
  },
  en: {
    aim: 'To obtain the heating curves of crystalline and amorphous solids and to compare how they melt.',
    equipment: ['A test tube with $20$ g of a substance (naphthalene, sodium thiosulfate, rosin, bitumen)', 'A hot water bath ($95$ °C)', 'A thermometer ($0…100$ °C)', 'A stopwatch'],
    theory: [
      'In crystalline solids the particles are arranged in order and form a crystal lattice. A crystal melts at one definite temperature, the melting point $t_m$. While it melts, the heat given breaks up the lattice and the temperature stays the same: $$Q = λ m$$ where $λ$ is the specific latent heat of fusion.',
      'In amorphous solids (glass, rosin, bitumen, plastics) the particles are in disorder; they can be seen as a very thick liquid that has set. An amorphous body has no melting point: when heated it softens gradually and becomes liquid.',
      'So the heating curve $T(t)$ of a crystal has a flat part, while the curve of an amorphous body has none.',
    ],
    steps: [
      'Choose a substance and press "Heat". Time runs faster than real time.',
      'About every $60$ s press "Pause", read the thermometer and record the reading.',
      'Go on until the substance has melted completely (or reached $90$ °C). Look at the $T(t)$ graph.',
      'Repeat with an amorphous substance and compare the two graphs. Find the melting point of the crystal from its graph.',
    ],
    questions: [
      'Which substances have a part of the graph where the temperature does not change? What does it show?',
      'What melting point did you find for naphthalene?',
      'Where does the heat given during melting go?',
      'Why do amorphous bodies have no melting point? Give examples of amorphous bodies.',
    ],
  },
};

const W = 900, H = 480, SPEED = 30, TMAX = 1200, TH = { min: 0, max: 100, minor: 1, major: 10 };
const BXC = 170, PB = { x: 620, y: 40, w: 250, h: 220 };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ыстық су моншасындағы зат салынған сынауық, термометр, секундомер және бөлшектердің орналасуы', sub: 'Зат', heat: 'Қыздыру', pause: 'Кідірту', again: 'Жаңа үлгі', eT: 'Термометр T', need: 'Термометр көрсетуін енгізіңіз.', stopFirst: 'Алдымен «Кідірту» басыңыз.', done: 'Өлшеу аяқталды.', ok: 'Дұрыс!', bad: (t: string) => `Қате. T = ${t} °C.`, zoom: 'Ұлғайтқыш', bath: `су моншасы, ${T_BATH} °C`, inside: 'Бөлшектердің орналасуы', solid: 'қатты кристалл', melting: (p: string) => `балқып жатыр: ${p} %`, liquid: 'сұйық', glass: 'аморф: ретсіз орналасу', soft: (p: string) => `жұмсаруда: ${p} %`, col: { n: '№', s: 'Зат', t: 't, с', T: 'T, °C', ch: 'Тексеру' }, chart: 'Қыздыру қисықтары T(t)' },
      { scene: 'A test tube with a substance in a hot water bath, a thermometer, a stopwatch and the arrangement of the particles', sub: 'Substance', heat: 'Heat', pause: 'Pause', again: 'New sample', eT: 'Thermometer T', need: 'Type in the thermometer reading.', stopFirst: 'Press "Pause" first.', done: 'The run is over.', ok: 'Correct!', bad: (t: string) => `Wrong. T = ${t} °C.`, zoom: 'Magnifier', bath: `water bath, ${T_BATH} °C`, inside: 'Arrangement of the particles', solid: 'solid crystal', melting: (p: string) => `melting: ${p} %`, liquid: 'liquid', glass: 'amorphous: no order', soft: (p: string) => `softening: ${p} %`, col: { n: 'No.', s: 'Substance', t: 't, s', T: 'T, °C', ch: 'Check' }, chart: 'Heating curves T(t)' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, Hq = 0, t = 0, run = false;
    const sub = () => SUBSTANCES[si], Tnow = () => tempOf(sub(), Hq);
    const fresh = () => { run = false; t = 0; Hq = 0; heatB.textContent = S.heat; eT.clear(); };
    const sS = c.select<string>({ label: S.sub, options: SUBSTANCES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: '0', onChange: (v) => { si = Number(v); fresh(); } });
    const heatB = c.button(S.heat, () => { if (t >= TMAX) { c.msg.say(S.done); return; } run = !run; heatB.textContent = run ? S.pause : S.heat; });
    const newB = c.button(S.again, () => fresh(), 'ghost');
    const eT = c.entry({ label: S.eT, unit: '°C' });
    type Row = { s: number; t: number; T: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (run) { c.msg.say(S.stopFirst); return; }
      const T = eT.read();
      if (T === null) { c.msg.say(S.need); return; }
      const ok = A.readOk(T, Tnow(), TH.minor);
      table.add({ s: si, t, T, ok });
      series[si].points.push([t, T]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(Tnow(), 0)));
      c.result({ substance: sub().id, t_s: t, T_C: T });
      eT.clear();
    }, 'pri');
    c.panel(c.group('', sS.el, c.acts(heatB, newB)), c.group('', eT.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SUBSTANCES[r.s][c.lang] },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('t, с', 't, s'), yLabel: 'T, °C', x: [0, 1200], y: [0, 100], legend: true });
    const series = SUBSTANCES.map((x, i) => chart.add({ name: x[c.lang], color: ['#2f6fdf', '#0b7285', '#d9822b', '#5c6370'][i], points: [], dots: true }));

    c.view3d(() => ({ sub: sub(), Hq, t, run, T: Tnow() }));
    c.loop((dt, Tt) => {
      if (run) {
        let left = dt * SPEED;
        while (left > 1e-9 && t < TMAX) { const h = Math.min(0.5, left, TMAX - t); Hq = step(sub(), Hq, h); t += h; left -= h; }
        if (t >= TMAX || Tnow() >= 90) { run = false; heatB.textContent = S.heat; c.msg.say(S.done); }
      }
      st.begin();
      const s = sub(), T = Tnow(), f = meltedFraction(s, Hq);
      // water bath on a hot plate, test tube with the sample
      A.hotplate(ctx, BXC, 430, 180, true, Tt);
      A.beaker(ctx, BXC, 430, 150, 170, 140, A.waterColor(T_BATH, 0.6));
      kit.txt(ctx, S.bath, BXC, 462, { size: 12, color: D.mute });
      const tx = BXC - 30, ttop = 150, tbot = 400;
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(tx - 16, ttop, 32, tbot - ttop);
      const lvl = 70;
      ctx.save(); ctx.beginPath(); ctx.moveTo(tx - 15, ttop); ctx.lineTo(tx - 15, tbot); ctx.arc(tx, tbot, 15, Math.PI, 0, true); ctx.lineTo(tx + 15, ttop); ctx.closePath(); ctx.clip();
      if (s.crystal) {
        // solid grains at the bottom, clear melt above them
        const hs = lvl * (1 - f);
        ctx.fillStyle = 'rgba(250,240,200,0.75)'; ctx.fillRect(tx - 16, tbot - lvl, 32, lvl * f);
        ctx.fillStyle = s.color; ctx.fillRect(tx - 16, tbot - hs, 32, hs + 14);
        ctx.strokeStyle = '#a49c86'; ctx.lineWidth = 1;
        for (let gy = tbot + 8; gy > tbot - hs + 3; gy -= 7) for (let gx = tx - 13 + ((gy / 7) % 2) * 3; gx < tx + 13; gx += 7) {
          if (Math.hypot(gx - tx, Math.max(0, gy - tbot)) > 13) continue;
          ctx.strokeRect(gx - 2.5, gy - 2.5, 5, 5);
        }
      } else {
        ctx.fillStyle = s.color; ctx.globalAlpha = 1 - 0.25 * f; ctx.fillRect(tx - 16, tbot - lvl, 32, lvl + 14); ctx.globalAlpha = 1;
      }
      ctx.restore();
      kit.arrow(ctx, tx + 58, tbot - 34, tx + 20, tbot - 34, D.mute, 1.2, 6);
      kit.txt(ctx, c.t('үлгі', 'sample'), tx + 62, tbot - 34, { size: 11, align: 'left', color: D.ink, bg: 'rgba(255,255,255,0.8)' });
      ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx - 16, ttop); ctx.lineTo(tx - 16, tbot); ctx.arc(tx, tbot, 16, Math.PI, 0, true); ctx.lineTo(tx + 16, ttop); ctx.stroke();
      const th = { x: tx, top: 40, bottom: tbot - 40, t: T, ...TH };
      A.thermometer(ctx, th);
      A.thermoZoom(ctx, th, [360, 20, 150, 220], S.zoom);
      A.stopwatch(ctx, 435, 330, 54, t, c.t('с', 's'));
      kit.txt(ctx, `t = ${c.n(t, 0)} ${c.t('с', 's')}`, 435, 410, { size: 14, weight: 600, color: run ? D.red : D.ink });
      kit.txt(ctx, `m = ${c.n(MASS * 1000, 0)} ${c.t('г', 'g')}`, 435, 434, { size: 12, color: D.mute });
      // particle picture
      kit.box(ctx, PB.x, PB.y, PB.w, PB.h, '#fbfcfe', D.line, 6);
      kit.txt(ctx, S.inside, PB.x + PB.w / 2, PB.y - 14, { size: 13, weight: 600 });
      const amp = 1 + T / 30;
      for (let i = 0; i < 9; i++) for (let j = 0; j < 8; j++) {
        const k = i * 8 + j, ordered = s.crystal ? I.hash(k) >= f : false;
        const gx = PB.x + 28 + i * 25, gy = PB.y + 24 + j * 25;
        const rx = PB.x + 15 + I.hash(k + 7) * (PB.w - 30), ry = PB.y + 15 + I.hash(k + 91) * (PB.h - 30);
        const mob = s.crystal ? (ordered ? 0 : 1) : 0.15 + 0.85 * f;
        const x = (ordered ? gx : rx) + Math.sin(Tt * (3 + I.hash(k) * 4) + k) * (amp + mob * 6);
        const y = (ordered ? gy : ry) + Math.cos(Tt * (3 + I.hash(k + 3) * 4) + k) * (amp + mob * 6);
        kit.circle(ctx, x, y, 7, s.crystal ? '#7aa6e8' : '#d9a54a', D.line, 0.8);
      }
      const state = s.crystal ? (f <= 0 ? S.solid : f >= 1 ? S.liquid : S.melting(c.n(f * 100, 0))) : f < 0.02 ? S.glass : S.soft(c.n(f * 100, 0));
      kit.txt(ctx, state, PB.x + PB.w / 2, PB.y + PB.h + 22, { size: 13, weight: 600, color: D.ac });
      kit.txt(ctx, s[c.lang], PB.x + PB.w / 2, PB.y + PB.h + 48, { size: 13 });
    });
    c.msg.say(c.t('Затты таңдап, «Қыздыру» батырмасын басыңыз.', 'Choose a substance and press "Heat".'));
  },
});
