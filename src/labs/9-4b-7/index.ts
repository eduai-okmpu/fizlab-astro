/** 9.4B-7 Classifying elementary particles: measure the track of a charged particle in a cloud chamber in a magnetic field, find its charge sign and mass, name it and put it in its group. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { TRACKERS, KINDS, CATS, makeEvent, massFromTrack, nearestKind, type Event, type Cat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Магнит өрісіндегі Вильсон камерасында зарядталған бөлшектің ізін өлшеп, оның заряд таңбасын және массасын анықтау; осы бойынша бөлшекті тану және оны тиісті топқа (лептондар, мезондар, бариондар) жатқызу.',
    equipment: ['Вильсон камерасы (бөлшектің ізі тамшылар тізбегі болып көрінеді)', 'Камераны тесіп өтетін біртекті магнит өрісі', 'Миллиметрлік бөліктері бар сызғыш және лупа', 'Бөлшектер массаларының кестесі'],
    theory: [
      'Зарядталған бөлшек камерадағы аса қаныққан бу арқылы ұшқанда, оның жолында тамшылар пайда болады — біз бөлшектің ізін көреміз. Бейтарап бөлшектер (нейтрон, фотон, нейтрино) буды иондамайды, сондықтан із қалдырмайды.',
      'Магнит өрісінде бөлшекке жылдамдыққа перпендикуляр Лоренц күші әсер етеді: $F = qvB$. Ол бөлшекті шеңбер бойымен қозғалтады, сондықтан $$qvB = {mv^2}/r$$ Бұдан шеңбер радиусы $$r = {mv}/{qB}$$ Ауыр бөлшектің ізі аз иіледі.',
      'Радиусты өлшеп, бөлшектің массасын табамыз: $$m = {qBr}/v$$ мұнда $q = e = 1,6·10^{-19} "Кл"$. Массаны электрон массасымен $m_e = 9,11·10^{-31} "кг"$ салыстырамыз. Іздің қай жаққа иілгені заряд таңбасын көрсетеді.',
      'Бөлшектер топтары: лептондар (электрон, мюон, нейтрино) кварктардан тұрмайды; мезондар (пи-мезон, К-мезон) кварк пен антикварктан тұрады; бариондар (протон, нейтрон) үш кварктан тұрады. Мезондар мен бариондарды бірге адрондар деп атайды.',
    ],
    steps: [
      'Іздің толық сызылуын күтіңіз. Суреттегі $B$ мен $v$ мәндерін оқыңыз. Із жоғары иілсе — бөлшек оң, төмен иілсе — теріс (өріс бізден әрі бағытталған, ⊗).',
      'Сызғышты тінтуірмен сүйреп, оның жоғарғы жиегін шеңбер ортасы арқылы көлденең қойыңыз, нөлін іздің сол жақ шетіне келтіріңіз. Тінтуірды іздің оң жақ шетіне апарып, лупадан диаметрді $d$ миллиметрмен оқыңыз.',
      '$d$ мәнін енгізіп, заряд таңбасын, бөлшекті және оның тобын таңдаңыз. «Кестеге жазу» батырмасын басыңыз: кесте $r = d/2$ және $m = {eBr}/v$ массасын есептеп, жауабыңызды тексереді.',
      '«Жаңа оқиға» батырмасын басып, кемінде бес түрлі бөлшекті өлшеңіз. Графикте өлшенген массаларды белгілі бөлшектердің массаларымен салыстырыңыз.',
    ],
    questions: [
      'Кестеңіздегі өлшеулер бойынша протон электроннан неше есе ауыр? Оны $1836$ санымен салыстырыңыз.',
      'Мюон мен пи-мезонның массалары жақын. Өлшеулеріңіз оларды ажыратуға жеткілікті ме? Өлшеу дәлдігін не шектейді?',
      'Бірдей $B$ және $v$ кезінде электрон мен протон іздерінің радиустары қалай қатынасады? Неге нейтрон камерада із қалдырмайды?',
      'Сіз тапқан мезонның зарядын кварктық құрамы бойынша есептеңіз (мысалы, π⁺ = ud̄: $+{2}/{3} + {1}/{3} = +1$) және оны із бойынша анықталған таңбамен салыстырыңыз.',
    ],
  },
  en: {
    aim: 'To measure the track of a charged particle in a cloud chamber in a magnetic field, find the sign of its charge and its mass, and so name the particle and put it in its group (leptons, mesons, baryons).',
    equipment: ['A cloud chamber (a particle’s track shows as a line of droplets)', 'A uniform magnetic field through the chamber', 'A ruler with millimetre marks and a magnifier', 'A table of particle masses'],
    theory: [
      'A charged particle flying through the supersaturated vapour in the chamber leaves droplets along its path, so we see its track. Neutral particles (neutron, photon, neutrino) do not ionise the vapour and leave no track.',
      'In a magnetic field the Lorentz force acts at right angles to the velocity: $F = qvB$. It makes the particle move in a circle, so $$qvB = {mv^2}/r$$ and the radius of the circle is $$r = {mv}/{qB}$$ A heavier particle’s track bends less.',
      'Measuring the radius gives the mass: $$m = {qBr}/v$$ with $q = e = 1.6·10^{-19} "C"$. We compare it with the electron mass $m_e = 9.11·10^{-31} "kg"$. The direction in which the track bends shows the sign of the charge.',
      'Groups of particles: leptons (electron, muon, neutrino) are not made of quarks; mesons (pion, kaon) are made of a quark and an antiquark; baryons (proton, neutron) are made of three quarks. Mesons and baryons together are called hadrons.',
    ],
    steps: [
      'Wait until the track is complete. Read $B$ and $v$ in the picture. A track bending up means a positive particle, bending down a negative one (the field points away from you, ⊗).',
      'Drag the ruler with the mouse so that its top edge runs level through the middle of the circle and its zero is at the left edge of the track. Move the mouse to the right edge of the track and read the diameter $d$ in millimetres in the magnifier.',
      'Enter $d$, choose the sign of the charge, the particle and its group, and press "Record in the table". The table works out $r = d/2$ and the mass $m = {eBr}/v$ and checks your answer.',
      'Press "New event" and measure at least five different particles. On the graph compare the measured masses with those of known particles.',
    ],
    questions: [
      'From the measurements in your table, how many times heavier than the electron is the proton? Compare with $1836$.',
      'The muon and the pion have similar masses. Are your measurements good enough to tell them apart? What limits the accuracy?',
      'For the same $B$ and $v$, what is the ratio of the track radii of an electron and a proton? Why does a neutron leave no track?',
      'Work out the charge of the meson you found from its quarks (for example π⁺ = ud̄: $+{2}/{3} + {1}/{3} = +1$) and compare it with the sign found from its track.',
    ],
  },
};

const W = 900, H = 520;
const CX = 20, CY = 30, CWD = 560, CHT = 470, PXC = 40; // chamber box, px per cm
const TX = 250, TY = 265; // where the particle starts
const RL = 10, RW = RL * PXC; // ruler: 10 cm
const DST: [number, number, number, number] = [604, 150, 280, 140];
const KCOL: Record<string, string> = { e: '#1d2bd8', mu: '#2f8a4a', pi: '#d9822b', K: '#7a4fc2', p: '#d64535' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Магнит өрісіндегі Вильсон камерасы, бөлшек ізі, сызғыш, лупа және бөлшектер массаларының кестесі', next: 'Жаңа оқиға', d: 'Із диаметрі d', mm: 'мм', sign: 'Заряд таңбасы', pos: 'оң (+)', neg: 'теріс (−)', kind: 'Бөлшек', grp: 'Тобы', need: 'Із диаметрін енгізіңіз.', ev: 'Оқиға №', cham: 'Вильсон камерасы (жоғарыдан көрініс)', start: 'бөлшек осы жерден ұшып шығады', loupe: 'Лупа (×4): тінтуірды ізге апарыңыз', ref: 'Бөлшектердің массалары', mRel: 'm/mₑ', ruler: 'сызғышты сүйреңіз', col: { n: '№', B: 'B, мТл', v: 'v, 10⁶ м/с', d: 'd, мм', dc: 'd ✓', m: 'm/mₑ (өлшеу)', q: 'q', k: 'Бөлшек', g: 'Тобы', ch: 'Тексеру' }, chart: 'Өлшенген масса (электрон массасымен)', meas: 'өлшеу', dBad: (v: string) => `Диаметр дұрыс өлшенбеді (шамамен ${v} мм). Сызғыштың нөлі іздің сол жақ шетінде ме?`, res: (m: string, k: string) => `Сіздің d бойынша масса m ≈ ${m} mₑ, бұл — ${k} массасына жақын.`, allOk: 'Бәрі дұрыс!', wrong: (w: string) => `Қате: ${w}.`, wSign: 'заряд таңбасы', wKind: 'бөлшек', wGrp: 'тобы' },
      { scene: 'A cloud chamber in a magnetic field, a particle track, a ruler, a magnifier and a table of particle masses', next: 'New event', d: 'Track diameter d', mm: 'mm', sign: 'Sign of charge', pos: 'positive (+)', neg: 'negative (−)', kind: 'Particle', grp: 'Group', need: 'Enter the track diameter.', ev: 'Event no.', cham: 'Cloud chamber (seen from above)', start: 'the particle flies out from here', loupe: 'Magnifier (×4): move the mouse to the track', ref: 'Particle masses', mRel: 'm/mₑ', ruler: 'drag the ruler', col: { n: 'No.', B: 'B, mT', v: 'v, 10⁶ m/s', d: 'd, mm', dc: 'd ✓', m: 'm/mₑ (measured)', q: 'q', k: 'Particle', g: 'Group', ch: 'Check' }, chart: 'Measured mass (in electron masses)', meas: 'measured', dBad: (v: string) => `The diameter is not right (about ${v} mm). Is the ruler’s zero at the left edge of the track?`, res: (m: string, k: string) => `From your d the mass is m ≈ ${m} mₑ, close to the mass of a ${k}.`, allOk: 'All correct!', wrong: (w: string) => `Wrong: ${w}.`, wSign: 'the sign of charge', wKind: 'the particle', wGrp: 'the group' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ev: Event = makeEvent(), nEv = 1, prog = 0, seed = 1;
    let rx = CX + 30, ry = CY + CHT - 50, lx = 0, ly = 0;
    const found = new Set<string>();
    const tr = () => TRACKERS[ev.t];
    const geo = () => { const r = (ev.d / 20) * PXC, q = tr().q; return { r, cx: TX, cy: TY - q * r }; };
    const at = (s: number): [number, number] => { const { r, cx, cy } = geo(), q = tr().q; return [cx + r * Math.sin(s), cy + q * r * Math.cos(s)]; };
    const aimLoupe = () => { const { r, cx, cy } = geo(); lx = cx + r; ly = cy; };
    aimLoupe();
    const mT = (B: number) => c.n(B * 1000, 0);
    const vTxt = (v: number) => c.n(v / 1e6, 0);

    const dE = c.entry({ label: S.d, unit: S.mm });
    const sSel = c.select<string>({ label: S.sign, options: [{ value: '1', text: S.pos }, { value: '-1', text: S.neg }], value: '1', onChange: () => {} });
    const kSel = c.select<string>({ label: S.kind, options: KINDS.map((k) => ({ value: k.id, text: k[L] })), value: 'e', onChange: () => {} });
    const gSel = c.select<string>({ label: S.grp, options: CATS.filter((x) => x.id === 'lepton' || x.id === 'meson' || x.id === 'baryon').map((x) => ({ value: x.id, text: x[L] })), value: 'lepton', onChange: () => {} });
    const newEvent = () => { ev = makeEvent(); nEv++; prog = 0; seed++; dE.clear(); aimLoupe(); c.msg.say(''); };
    const nB = c.button(S.next, newEvent);
    type Row = { ev: Event; n: number; d: number; dOk: boolean; m: number; q: number; k: string; g: Cat; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const d = dE.read();
      if (d === null || d <= 0) { c.msg.say(S.need); return; }
      const t = tr(), q = Number(sSel.value), k = kSel.value, g = gSel.value as Cat;
      const dOk = Math.abs(d - ev.d) <= 1 + kit.slack(ev.d), m = massFromTrack(d, ev.B, ev.v);
      const errs = [q !== t.q && S.wSign, k !== t.base && S.wKind, g !== t.cat && S.wGrp].filter(Boolean) as string[];
      const ok = dOk && !errs.length;
      table.add({ ev, n: nEv, d, dOk, m, q, k, g, ok });
      meas.points.push([nEv, m]); chart.draw();
      if (ok) found.add(t.base);
      const kName = KINDS.find((x) => x.id === nearestKind(m))![L];
      c.msg.say([dOk ? S.res(c.n(m, 0), kName) : S.dBad(c.n(ev.d, 0)), errs.length ? S.wrong(errs.join(', ')) : dOk ? S.allOk : ''].join(' '));
      c.result({ event: nEv, B_T: ev.B, v_ms: ev.v, d_mm: d, m_rel: Math.round(m), particle: k, group: g, ok: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', dE.el, sSel.el, kSel.el), c.group('', gSel.el, c.acts(recB, nB)));
    const kindName = (id: string) => KINDS.find((x) => x.id === id)![L];
    const catName = (id: Cat) => CATS.find((x) => x.id === id)![L];
    const SYM: Record<string, string> = { e: 'e±', mu: 'μ±', pi: 'π±', K: 'K±', p: 'p' };
    const ONE: Record<string, string> = c.t({ lepton: 'лептон', meson: 'мезон', baryon: 'барион' }, { lepton: 'lepton', meson: 'meson', baryon: 'baryon' });
    const table = c.table<Row>([
      { head: S.col.n, cell: (r) => String(r.n) },
      { head: S.col.B, cell: (r) => mT(r.ev.B) },
      { head: S.col.v, cell: (r) => vTxt(r.ev.v) },
      { head: S.col.d, cell: (r) => c.n(r.d, 0) },
      { head: S.col.dc, cell: (r) => (r.dOk ? '✓' : '✗') },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.q, cell: (r) => (r.q > 0 ? '+' : '−') },
      { head: S.col.k, cell: (r) => kindName(r.k) },
      { head: S.col.g, cell: (r) => catName(r.g) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('оқиға №', 'event no.'), yLabel: 'm/mₑ', x: [0, 10], y: [0, 2000], legend: true });
    for (const k of KINDS) chart.add({ name: k.id === 'mu' ? 'μ' : k.id === 'pi' ? 'π' : k.id, color: KCOL[k.id], points: [[0, k.mRel], [10, k.mRel]], dash: [6, 4] });
    const meas = chart.add({ name: S.meas, color: D.ink, points: [], dots: true });

    F.dragger(st, {
      pick: (x, y) => (x >= rx - 10 && x <= rx + RW + 10 && y >= ry - 4 && y <= ry + 32 ? { ox: x - rx, oy: y - ry } : null),
      move: (o, x, y) => { rx = Math.max(CX + 10, Math.min(CX + CWD - RW - 10, x - o.ox)); ry = Math.max(CY + 4, Math.min(CY + CHT - 34, y - o.oy)); },
      drop: () => {},
    });
    st.canvas.addEventListener('pointermove', (e) => {
      if (e.buttons) return;
      const [x, y] = st.point(e);
      if (x > CX && x < CX + CWD && y > CY && y < CY + CHT) { lx = x; ly = y; }
    });

    // the droplets of the track: denser for slow, heavy particles; a seeded jitter keeps them steady
    const drops = (upto: number) => {
      const { r } = geo(), rnd = F.rng(seed * 7919 + ev.t);
      const gap = Math.max(2.2, Math.min(7, 1.6 + 5.4 * (ev.v / 3e7) * (tr().mRel < 2 ? 1.2 : 1))), n = Math.floor((2 * Math.PI * r) / gap);
      const rad = tr().mRel > 500 ? 2.1 : tr().mRel > 100 ? 1.8 : 1.5;
      for (let i = 0; i < n * upto; i++) {
        const [x, y] = at((i / n) * 2 * Math.PI);
        kit.circle(ctx, x + (rnd() - 0.5) * 1.4, y + (rnd() - 0.5) * 1.4, rad * (0.75 + 0.5 * rnd()), 'rgba(70,78,92,0.78)', null);
      }
    };
    const chamber = () => {
      ctx.fillStyle = '#eef2f7'; ctx.fillRect(CX, CY, CWD, CHT);
      for (let x = CX + 40; x < CX + CWD; x += 80) for (let y = CY + 40; y < CY + CHT; y += 80) kit.txt(ctx, '×', x, y, { size: 13, color: 'rgba(29,43,216,0.28)' });
      kit.circle(ctx, TX, TY, 4, D.orange, D.ink, 1);
      drops(prog);
      if (prog < 1) { const [x, y] = at(prog * 2 * Math.PI); kit.circle(ctx, x, y, 3.5, D.red, null); }
      kit.ruler(ctx, rx, ry, RL, PXC);
    };

    c.view3d(() => ({ ev, tr: tr(), prog, nEv }));
    c.loop((dt) => {
      prog = Math.min(1, prog + dt / 2.6);
      st.begin();
      chamber();
      ctx.strokeStyle = D.line; ctx.lineWidth = 2; ctx.strokeRect(CX, CY, CWD, CHT);
      kit.txt(ctx, S.cham, CX, CY - 14, { size: 12, color: D.mute, align: 'left' });
      kit.txt(ctx, '⊗ B', CX + CWD - 8, CY - 14, { size: 13, weight: 600, color: D.ac, align: 'right' });
      kit.arrow(ctx, TX, TY + 22, TX + 34, TY + 22, D.mute, 1.6, 7);
      kit.txt(ctx, 'v', TX + 42, TY + 22, { size: 12, color: D.mute, weight: 600 });
      if (nEv === 1 && prog < 1) kit.txt(ctx, S.start, TX - 12, TY + 44, { size: 11, color: D.mute, align: 'left' });
      kit.txt(ctx, S.ruler, rx + RW / 2, ry + 42, { size: 11, color: D.mute });
      // the event card
      kit.box(ctx, 604, 30, 280, 82, '#fbfcfd', D.rule, 8);
      kit.txt(ctx, `${S.ev} ${nEv}`, 618, 48, { size: 13, weight: 700, align: 'left' });
      kit.txt(ctx, `B = ${mT(ev.B)} ${c.t('мТл', 'mT')}${ev.B >= 1 ? ` = ${c.n(ev.B, 0)} ${c.t('Тл', 'T')}` : ''}`, 618, 72, { size: 14, weight: 600, align: 'left', color: D.ac });
      kit.txt(ctx, `v = ${vTxt(ev.v)}·10⁶ ${c.t('м/с', 'm/s')}`, 618, 96, { size: 14, weight: 600, align: 'left', color: D.ac });
      kit.txt(ctx, `mₑ = ${c.n(9.11, 2)}·10⁻³¹ ${c.t('кг', 'kg')}`, 870, 72, { size: 11, align: 'right', color: D.mute });
      kit.txt(ctx, `e = ${c.n(1.6, 2)}·10⁻¹⁹ ${c.t('Кл', 'C')}`, 870, 96, { size: 11, align: 'right', color: D.mute });
      // the magnifier
      const sw = DST[2] / 4, sh = DST[3] / 4;
      const sx = Math.max(CX, Math.min(CX + CWD - sw, lx - sw / 2)), sy = Math.max(CY, Math.min(CY + CHT - sh, ly - sh / 2));
      kit.inset(ctx, [sx, sy, sw, sh], DST, chamber);
      kit.txt(ctx, S.loupe, DST[0], DST[1] - 12, { size: 11, color: D.mute, align: 'left' });
      // the reference card
      const y0 = 318;
      kit.box(ctx, 604, y0, 280, 176, '#fbfcfd', D.rule, 8);
      kit.txt(ctx, S.ref, 618, y0 + 18, { size: 13, weight: 700, align: 'left' });
      kit.txt(ctx, S.mRel, 786, y0 + 40, { size: 11, color: D.mute, align: 'right' });
      KINDS.forEach((k, i) => {
        const y = y0 + 62 + i * 23;
        kit.circle(ctx, 622, y, 5, KCOL[k.id], null);
        kit.txt(ctx, SYM[k.id], 634, y, { size: 13, weight: 700, align: 'left' });
        kit.txt(ctx, k[L].replace(/ \(.*\)/, ''), 664, y, { size: 12, align: 'left' });
        kit.txt(ctx, c.n(k.mRel, 0), 786, y, { size: 12, align: 'right', weight: 600 });
        kit.txt(ctx, ONE[k.cat], 798, y, { size: 11, align: 'left', color: D.mute });
        if (found.has(k.id)) kit.txt(ctx, '✓', 878, y, { size: 13, weight: 700, color: D.green, align: 'right' });
      });
    });
    c.msg.say(c.t('Із сызылғанша күтіңіз, сосын сызғышпен оның диаметрін өлшеңіз.', 'Wait for the track to be drawn, then measure its diameter with the ruler.'));
  },
});
