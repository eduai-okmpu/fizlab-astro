/** 9.4B-7 Classifying elementary particles: sort particle cards into leptons, quarks, bosons, baryons and mesons. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { CATS, PARTICLES, hadronCharge, quarkCharge, isFermion, score, type Cat } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Элементар бөлшектердің негізгі топтарын (лептондар, кварктар, калибрлік бозондар, бариондар, мезондар) ажыратуды үйрену және адрондардың зарядын олардың кварктық құрамы бойынша анықтау.',
    equipment: ['26 бөлшектің карточкалары (заряды, массасы, спині көрсетілген)', 'Бөлшектер топтарына арналған бес «қорап»'],
    theory: [
      'Стандартты модель бойынша затты фермиондар (спині жартылай бүтін) құрайды: 6 кварк және 6 лептон. Лептондар (электрон, мюон, тау және үш нейтрино) күшті әсерлесуге қатыспайды.',
      'Өзара әсерлесулерді калибрлік бозондар тасымалдайды: фотон $γ$ — электромагниттік, глюон $g$ — күшті, $W$ және $Z$ бозондар — әлсіз әсерлесуді. Хиггс бозоны бөлшектерге масса береді.',
      'Кварктардан құралған бөлшектер — адрондар. Үш кварктан тұратындар — бариондар (протон $uud$, нейтрон $udd$), кварк пен антикварктан тұратындар — мезондар (пи-мезон π⁺ = ud̄).',
      'Кварктардың заряды бөлшек сан: $u$, $c$, $t$ үшін $+{2}/{3}e$, $d$, $s$, $b$ үшін $-{1}/{3}e$. Адронның заряды — кварктар зарядтарының қосындысы, мысалы протон үшін $${2}/{3} + {2}/{3} - {1}/{3} = 1$$',
    ],
    steps: [
      'Карточканы басып, бөлшектің заряды, массасы, спині және құрамы туралы мәліметті оқыңыз.',
      'Әр карточканы тиісті қорапқа сүйреп апарыңыз (немесе тізімнен бөлшек пен топты таңдап, «Орналастыру» батырмасын басыңыз).',
      '«Тексеру» батырмасын басыңыз: дұрыс карточкалар жасыл, қателері қызыл болады. Нәтиже кестеге жазылады.',
      'Қателерді түзетіп, барлық 26 бөлшек дұрыс орналасқанша қайталаңыз. Бариондар мен мезондардың зарядын кварктық құрамы бойынша тексеріңіз.',
    ],
    questions: [
      'Лептондар мен кварктардың басты айырмашылығы неде?',
      'Нейтронның кварктық құрамы $udd$. Оның заряды неге нөлге тең?',
      'Неге мезондар бозондар, ал бариондар фермиондар болып табылады?',
      'Қай бөлшектер өзара әсерлесулерді тасымалдайды? Әр әсерлесудің тасымалдаушысын атаңыз.',
    ],
  },
  en: {
    aim: 'To learn to tell apart the main groups of elementary particles (leptons, quarks, gauge bosons, baryons, mesons) and to find the charge of hadrons from their quark content.',
    equipment: ['Cards for 26 particles (with charge, mass and spin)', 'Five "boxes" for the groups of particles'],
    theory: [
      'In the Standard Model matter is made of fermions (half-integer spin): 6 quarks and 6 leptons. Leptons (electron, muon, tau and three neutrinos) do not feel the strong force.',
      'Forces are carried by gauge bosons: the photon $γ$ carries the electromagnetic force, the gluon $g$ the strong force, the $W$ and $Z$ bosons the weak force. The Higgs boson gives particles their mass.',
      'Particles made of quarks are hadrons. Those of three quarks are baryons (proton $uud$, neutron $udd$); those of a quark and an antiquark are mesons (pion π⁺ = ud̄).',
      'Quarks have fractional charges: $+{2}/{3}e$ for $u$, $c$, $t$ and $-{1}/{3}e$ for $d$, $s$, $b$. A hadron’s charge is the sum of its quark charges, for the proton $${2}/{3} + {2}/{3} - {1}/{3} = 1$$',
    ],
    steps: [
      'Click a card and read the particle’s charge, mass, spin and make-up.',
      'Drag each card into the right box (or choose a particle and a group in the lists and press Place).',
      'Press Check: right cards turn green, wrong ones red. The result is recorded in the table.',
      'Fix the mistakes and repeat until all 26 particles are in place. Check the charges of the baryons and mesons from their quarks.',
    ],
    questions: [
      'What is the main difference between leptons and quarks?',
      'The neutron is made of $udd$. Why is its charge zero?',
      'Why are mesons bosons while baryons are fermions?',
      'Which particles carry the forces? Name the carrier of each force.',
    ],
  },
};

const W = 900, H = 540, TRAY_Y = 44, BIN_Y = 262, BW = 168;
const CW = 100, CH = 40, SW = 78, SH = 34;
const CATCOL: Record<Cat, string> = { lepton: '#e3eefc', quark: '#fde7d9', boson: '#e9e2f7', baryon: '#dff2e4', meson: '#fbf3d0' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Бөлшектер карточкалары және топтарға арналған бес қорап', p: 'Бөлшек', g: 'Топ', place: 'Орналастыру', check: 'Тексеру', tray: 'Карточкаларды төмендегі қораптарға сүйреңіз', none: 'Карточкалар әлі орналастырылмаған.', ok: 'Тамаша! Барлық бөлшек дұрыс жіктелді.', part: (k: number, n: number) => `Дұрыс: ${k} / ${n}. Қызыл карточкаларды басқа қорапқа ауыстырыңыз.`, q: 'заряд', m: 'масса', s: 'спин', ferm: 'фермион', bos: 'бозон', nu: '< 1 эВ/c²', MeV: 'МэВ/c²', GeV: 'ГэВ/c²', col: { n: '№', pl: 'Орналастырылды', ok: 'Дұрыс', pc: 'Нәтиже, %' }, sel: 'Карточканы басыңыз: бөлшек туралы мәлімет осында шығады.' },
      { scene: 'Particle cards and five boxes for the groups', p: 'Particle', g: 'Group', place: 'Place', check: 'Check', tray: 'Drag the cards into the boxes below', none: 'No cards placed yet.', ok: 'Excellent! Every particle is classified correctly.', part: (k: number, n: number) => `Right: ${k} / ${n}. Move the red cards to another box.`, q: 'charge', m: 'mass', s: 'spin', ferm: 'fermion', bos: 'boson', nu: '< 1 eV/c²', MeV: 'MeV/c²', GeV: 'GeV/c²', col: { n: 'No.', pl: 'Placed', ok: 'Right', pc: 'Score, %' }, sel: 'Click a card: facts about the particle appear here.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const order = F.shuffle(PARTICLES.map((_, i) => i), F.rng(Date.now() % 1000 + 1));
    const place: (number | -1)[] = PARTICLES.map(() => -1);
    let sel = -1, drag: { i: number; x: number; y: number; moved: boolean } | null = null, checked = false;
    const frac = (v: number) => {
      const r = Math.round(v * 3), sg = r > 0 ? '+' : r < 0 ? '−' : '';
      const a = Math.abs(r);
      return a === 0 ? '0' : a % 3 === 0 ? `${sg}${a / 3}` : `${sg}${a === 1 ? '⅓' : a === 2 ? '⅔' : `${a}/3`}`;
    };
    const spin = (s: number) => (s === 0.5 ? '½' : s === 1.5 ? '³⁄₂' : String(s));
    const qs = (q: string) => (q.startsWith('~') ? `${q[1]}̄` : q);
    const mass = (i: number) => { const p = PARTICLES[i]; return p.cat === 'lepton' && p.q === 0 ? S.nu : p.mass >= 1000 ? `${c.n(p.mass / 1000, 1)} ${S.GeV}` : `${c.n(p.mass, p.mass < 10 ? 2 : 1)} ${S.MeV}`; };
    const rect = (i: number): [number, number, number, number] => {
      if (drag && drag.i === i) return [drag.x - SW / 2, drag.y - SH / 2, SW, SH];
      const b = place[i];
      if (b < 0) { const k = order.indexOf(i); return [22 + (k % 8) * 108, TRAY_Y + Math.floor(k / 8) * 44, CW, CH]; }
      const mates = PARTICLES.map((_, j) => j).filter((j) => place[j] === b), k = mates.indexOf(i), rows = Math.ceil(mates.length / 2);
      const step = Math.min(37, 188 / Math.max(rows - 1, 1));
      return [14 + b * 176 + 5 + (k % 2) * 80, BIN_Y + 44 + Math.floor(k / 2) * step, SW, SH];
    };
    const binAt = (x: number, y: number) => (y >= BIN_Y ? Math.max(0, Math.min(4, Math.floor((x - 14) / 176))) : -1);
    const put = (i: number, b: number) => { place[i] = b; checked = false; sel = i; };

    const pSel = c.select<string>({ label: S.p, options: PARTICLES.map((p, i) => ({ value: String(i), text: `${p.sym} — ${p[L]}` })), value: '0', onChange: (v) => { sel = Number(v); } });
    const gSel = c.select<string>({ label: S.g, options: CATS.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: () => {} });
    const placeB = c.button(S.place, () => put(Number(pSel.value), Number(gSel.value)));
    type Row = { pl: number; ok: number };
    const checkB = c.button(S.check, () => {
      const placed = place.filter((b) => b >= 0).length;
      if (!placed) { c.msg.say(S.none); return; }
      const map: Record<string, Cat | null> = {};
      PARTICLES.forEach((p, i) => (map[p.id] = place[i] >= 0 ? CATS[place[i]].id : null));
      const k = score(map);
      checked = true;
      table.add({ pl: placed, ok: k });
      c.msg.say(k === PARTICLES.length ? S.ok : S.part(k, PARTICLES.length));
      c.result({ placed, right: k, total: PARTICLES.length });
    }, 'pri');
    const resetB = c.button(c.w.reset, () => { place.fill(-1); checked = false; sel = -1; });
    c.panel(c.group('', pSel.el, gSel.el, c.acts(placeB)), c.group('', c.acts(checkB, resetB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.pl, cell: (r) => `${r.pl} / ${PARTICLES.length}` },
      { head: S.col.ok, cell: (r) => String(r.ok) },
      { head: S.col.pc, cell: (r) => c.n((100 * r.ok) / PARTICLES.length, 0) },
    ]);

    F.dragger(st, {
      pick: (x, y) => {
        for (let i = PARTICLES.length - 1; i >= 0; i--) { const [rx, ry, rw, rh] = rect(i); if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh) return i; }
        return null;
      },
      move: (i, x, y) => { sel = i; if (!drag) drag = { i, x, y, moved: false }; else { drag.moved = drag.moved || Math.hypot(x - drag.x, y - drag.y) > 3; drag.x = Math.max(SW / 2, Math.min(W - SW / 2, x)); drag.y = Math.max(SH / 2, Math.min(H - SH / 2, y)); } },
      drop: (i, x, y) => { const moved = drag?.moved; drag = null; if (moved) put(i, binAt(x, y)); },
    });

    const fit = (s: string, x: number, y: number, maxW: number, size: number, o: { weight?: number; color?: string } = {}) => {
      let sz = size; ctx.font = kit.FONT(sz, o.weight ?? 400);
      while (sz > 8 && ctx.measureText(s).width > maxW) { sz -= 0.5; ctx.font = kit.FONT(sz, o.weight ?? 400); }
      kit.txt(ctx, s, x, y, { size: sz, weight: o.weight, color: o.color });
    };
    const card = (i: number) => {
      const p = PARTICLES[i], [x, y, w, h] = rect(i), small = w < CW;
      const border = checked && place[i] >= 0 ? (CATS[place[i]].id === p.cat ? D.green : D.red) : i === sel ? D.ac : D.line;
      kit.box(ctx, x, y, w, h, '#ffffff', border, 6);
      if (checked && place[i] >= 0) { ctx.lineWidth = 2.5; ctx.strokeStyle = border; ctx.strokeRect(x + 1, y + 1, w - 2, h - 2); }
      fit(p.sym, x + w / 2, y + (small ? 12 : 14), w - 8, small ? 15 : 17, { weight: 700 });
      fit(p[L], x + w / 2, y + h - (small ? 8 : 9), w - 6, 10, { color: D.mute });
    };

    c.loop(() => {
      st.begin();
      kit.txt(ctx, S.tray, W / 2, 22, { size: 13, color: D.mute });
      // info line about the selected card
      kit.box(ctx, 14, 228, W - 28, 28, D.soft, null, 6);
      if (sel >= 0) {
        const p = PARTICLES[sel];
        let s = `${p.sym} — ${p[L]}:  ${S.q} ${frac(p.q)}e,  ${S.m} ${mass(sel)},  ${S.s} ${spin(p.spin)} (${isFermion(p) ? S.ferm : S.bos})`;
        if (p.quarks) s += `;  ${p.quarks.map(qs).join('')}: ${p.quarks.map((q) => frac(quarkCharge(q))).join(' ')} = ${frac(hadronCharge(p.quarks))}`;
        fit(s, W / 2, 242, W - 48, 13, { weight: 600 });
      } else kit.txt(ctx, S.sel, W / 2, 242, { size: 12, color: D.mute });
      // the five boxes
      CATS.forEach((cat, b) => {
        const x = 14 + b * 176;
        kit.box(ctx, x, BIN_Y, BW, H - BIN_Y - 8, CATCOL[cat.id], D.line, 10);
        fit(cat[L], x + BW / 2, BIN_Y + 15, BW - 10, 14, { weight: 700 });
        fit(L === 'kk' ? cat.hintKk : cat.hintEn, x + BW / 2, BIN_Y + 32, BW - 10, 11, { color: D.mute });
      });
      PARTICLES.forEach((_, i) => { if (!drag || drag.i !== i) card(i); });
      if (drag) card(drag.i);
    });
    c.msg.say(c.t('Карточкаларды топтарға сүйреңіз, содан кейін «Тексеру» батырмасын басыңыз.', 'Drag the cards into the groups, then press Check.'));
  },
});
