/** 11.4B-1 The Hertzsprung–Russell diagram: drag real stars to their temperature and luminosity, name their group, and find their radii. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { mark } from '../_lib/D-mech';
import { sci } from '../_lib/E-waves';
import { STARS, T_SUN, radius, msLum, spectralClass, type Group } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Нақты жұлдыздарды Герцшпрунг–Рассел диаграммасына орналастыру, олардың негізгі топтарын (бас тізбек, гиганттар, асқын гиганттар, ақ ергежейлілер) анықтау және жұлдыздардың радиусын есептеу.',
    equipment: ['Герцшпрунг–Рассел диаграммасының бланкісі (логарифмдік осьтер)', '21 жұлдыздың карточкасы (температурасы, жарқырауы, спектрлік класы)'],
    theory: [
      'Герцшпрунг–Рассел диаграммасы — жұлдыздардың жарқырауының $L$ олардың бетінің температурасына $T$ тәуелділігі. Температура осі оңнан солға қарай өседі, екі ось те логарифмдік. Спектрлік кластар: O, B, A, F, G, K, M (ыстықтан суыққа қарай).',
      'Жұлдыздардың көпшілігі (Күн де) бас тізбекте жатыр: онда сутегі гелийге айналады, массасы үлкен жұлдыз ыстығырақ әрі жарығырақ. Бас тізбектен жоғары — гиганттар мен асқын гиганттар, төменгі сол жақта — ақ ергежейлілер.',
      'Жұлдыздың жарқырауы Стефан–Больцман заңымен анықталады: $L = 4πR^2 σT^4$. Күннің бірліктерімен: $$L/{L_☉} = (R/{R_☉})^2·(T/{T_☉})^4$$ мұндағы $T_☉ = 5772$ К. Демек жұлдыздың радиусы $$R/{R_☉} = √{L/{L_☉}}·(T_☉/T)^2$$',
    ],
    steps: [
      'Тізімнен жұлдызды таңдап, оның карточкасындағы $T$ мен $L$ мәндерін оқыңыз.',
      'Жұлдыз белгісін диаграммадағы өз орнына сүйреп апарыңыз. Осьтер логарифмдік екенін ескеріңіз: көрші сызықтардың арасы 10 есе.',
      'Жұлдыздың тобын таңдаңыз. Оның радиусын $R/{R_☉} = √{L/{L_☉}}·(T_☉/T)^2$ формуласымен есептеп, енгізіңіз де, «Тексеру» батырмасын басыңыз. Орны, тобы және радиусы кестеде тексеріледі.',
      'Барлық жұлдыздарды орналастырыңыз. «Аймақтар» көрінісін қосып, тұрақты радиус сызықтарымен салыстырыңыз.',
    ],
    questions: [
      'Бетельгейзе мен Сириус B-ның радиустары неше есе ерекшеленеді? Мұны диаграммадан қалай байқауға болады?',
      'Неге суық (қызыл) жұлдыз ыстық жұлдыздан жарығырақ болуы мүмкін?',
      'Спика мен Проксима Кентавр — екеуі де бас тізбек жұлдыздары. Олардың массалары мен өмір сүру уақыттары туралы не айтуға болады?',
      'Күн болашақта қызыл гигантқа, соңында ақ ергежейліге айналады. Оның диаграммадағы жолын сипаттаңыз.',
    ],
  },
  en: {
    aim: 'To place real stars on the Hertzsprung–Russell diagram, to find their main groups (main sequence, giants, supergiants, white dwarfs) and to work out the radii of the stars.',
    equipment: ['A blank Hertzsprung–Russell diagram (logarithmic axes)', 'Cards for 21 stars (temperature, luminosity, spectral class)'],
    theory: [
      'The Hertzsprung–Russell diagram shows the luminosity $L$ of stars against their surface temperature $T$. Temperature grows from right to left and both axes are logarithmic. The spectral classes are O, B, A, F, G, K, M (from hot to cool).',
      'Most stars (the Sun too) lie on the main sequence, where hydrogen turns into helium; a more massive star is hotter and brighter. Above the main sequence are the giants and supergiants, at the lower left the white dwarfs.',
      'The luminosity of a star follows the Stefan–Boltzmann law $L = 4πR^2 σT^4$. In solar units $$L/{L_☉} = (R/{R_☉})^2·(T/{T_☉})^4$$ where $T_☉ = 5772$ K. So the radius of a star is $$R/{R_☉} = √{L/{L_☉}}·(T_☉/T)^2$$',
    ],
    steps: [
      'Choose a star in the list and read $T$ and $L$ on its card.',
      'Drag the star marker to its place on the diagram. Remember the axes are logarithmic: neighbouring grid lines differ 10 times.',
      'Choose the star’s group. Work out its radius from $R/{R_☉} = √{L/{L_☉}}·(T_☉/T)^2$, enter it and press Check. Its place, group and radius are checked in the table.',
      'Place all the stars. Turn on Regions and compare with the lines of equal radius.',
    ],
    questions: [
      'How many times does the radius of Betelgeuse differ from that of Sirius B? How can you see this on the diagram?',
      'Why can a cool (red) star be brighter than a hot one?',
      'Spica and Proxima Centauri are both main-sequence stars. What can you say about their masses and lifetimes?',
      'In future the Sun will become a red giant and finally a white dwarf. Describe its path on the diagram.',
    ],
  },
};

const W = 900, H = 520, PX0 = 82, PY0 = 30, PW = 516, PH = 430, LT0 = 4.65, LT1 = 3.38, LL0 = -4.5, LL1 = 6, RX = 620;
const GCOL: Record<Group, string> = { ms: '#2f8a4a', giant: '#d9822b', super: '#d64535', dwarf: '#1d6fd8' };
const CLASSES: [string, number, number][] = [['O', 44000, 30000], ['B', 30000, 10000], ['A', 10000, 7500], ['F', 7500, 6000], ['G', 6000, 4900], ['K', 4900, 3700], ['M', 3700, 2400]];
const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Герцшпрунг–Рассел диаграммасы және жұлдыз карточкасы', star: 'Жұлдыз', grp: 'Тобы', reg: 'Аймақтар', hide: 'жасыру', showR: 'көрсету', check: 'Тексеру', next: 'Келесі жұлдыз', g: { ms: 'бас тізбек', giant: 'гигант', super: 'асқын гигант', dwarf: 'ақ ергежейлі' } as Record<Group, string>, T: 'Температура T, К', Lum: 'Жарқырау L, L☉', K: 'К', card: 'Жұлдыз карточкасы', sp: 'спектрлік класы', drag: 'Белгіні диаграммаға сүйреңіз', out: 'Алдымен жұлдыз белгісін диаграммаға сүйреп апарыңыз.', ok: 'Тамаша! Орны да, тобы да дұрыс.', badP: 'Орны дұрыс емес: T мен L-ді логарифмдік осьтерден қайта табыңыз.', Rin: 'Радиусы R', needR: 'Жұлдыздың радиусын есептеп, енгізіңіз.', badR: (r: string) => `Орны мен тобы дұрыс, бірақ радиусы қате: R ≈ ${r} R☉.`, badG: (g: string) => `Орны дұрыс, бірақ тобы — ${g}.`, done: (k: number, n: number) => `Орналастырылды: ${k} / ${n}`, R: 'Радиусы', col: { n: '№', s: 'Жұлдыз', T: 'T, К', L: 'L, L☉', pos: 'Орны', g: 'Тобы', okg: 'Тобы дұрыс', R: 'R, R☉' }, start: 'Жұлдызды таңдап, белгісін диаграммадағы орнына сүйреңіз.' },
      { scene: 'The Hertzsprung–Russell diagram and a star card', star: 'Star', grp: 'Group', reg: 'Regions', hide: 'hidden', showR: 'shown', check: 'Check', next: 'Next star', g: { ms: 'main sequence', giant: 'giant', super: 'supergiant', dwarf: 'white dwarf' } as Record<Group, string>, T: 'Temperature T, K', Lum: 'Luminosity L, L☉', K: 'K', card: 'Star card', sp: 'spectral class', drag: 'Drag the marker onto the diagram', out: 'First drag the star marker onto the diagram.', ok: 'Excellent! Both the place and the group are right.', badP: 'Wrong place: find T and L on the logarithmic axes again.', Rin: 'Radius R', needR: 'Work out the radius of the star and enter it.', badR: (r: string) => `Right place and group, but the radius is wrong: R ≈ ${r} R☉.`, badG: (g: string) => `Right place, but the group is: ${g}.`, done: (k: number, n: number) => `Placed: ${k} / ${n}`, R: 'Radius', col: { n: 'No.', s: 'Star', T: 'T, K', L: 'L, L☉', pos: 'Place', g: 'Group', okg: 'Group right', R: 'R, R☉' }, start: 'Choose a star and drag its marker to its place on the diagram.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const X = (T: number) => PX0 + ((LT0 - Math.log10(T)) / (LT0 - LT1)) * PW;
    const Y = (Lum: number) => PY0 + ((LL1 - Math.log10(Lum)) / (LL1 - LL0)) * PH;
    const TRAY: [number, number] = [RX + 133, 268];
    let si = 0, mk: [number, number] = [...TRAY], regions = false;
    const placed = new Set<string>();
    const star = () => STARS[si];
    const inPlot = (x: number, y: number) => x >= PX0 && x <= PX0 + PW && y >= PY0 && y <= PY0 + PH;
    const lum = (v: number) => (v >= 1e4 || v < 0.01 ? sci(v, 2, L) : c.n(v, v < 1 ? 3 : v < 100 ? 1 : 0));
    const pick = (i: number) => { si = i; mk = [...TRAY]; rE.clear(); };
    const groupOf = new Map<string, Group>();
    const fmtR = (R: number) => (R < 0.1 ? c.n(R, 4) : c.n(R, R < 10 ? 2 : 0));

    const sS = c.select<string>({ label: S.star, options: STARS.map((s, i) => ({ value: String(i), text: s[L] })), value: '0', onChange: (v) => pick(Number(v)) });
    const gS = c.select<Group>({ label: S.grp, options: (['ms', 'giant', 'super', 'dwarf'] as Group[]).map((g) => ({ value: g, text: S.g[g] })), value: 'ms', onChange: () => {} });
    const rS = c.select<'0' | '1'>({ label: S.reg, options: [{ value: '0', text: S.hide }, { value: '1', text: S.showR }], value: '0', onChange: (v) => { regions = v === '1'; } });
    const rE = c.entry({ label: S.Rin, unit: 'R☉' });
    type Row = { s: string; T: number; L: number; pos: boolean; g: Group; okg: boolean; R: number; okR: boolean };
    const checkB = c.button(S.check, () => {
      const s = star();
      if (!inPlot(mk[0], mk[1])) { c.msg.say(S.out); return; }
      const Rs = rE.read();
      if (Rs === null) { c.msg.say(S.needR); return; }
      const Rt = radius(s.L, s.T), okR = Math.abs(Rs - Rt) <= 0.05 * Rt;
      const pos = Math.hypot(mk[0] - X(s.T), mk[1] - Y(s.L)) <= 14, okg = gS.value === s.group;
      table.add({ s: s[L], T: s.T, L: s.L, pos, g: gS.value, okg, R: Rs, okR });
      if (pos) { placed.add(s.id); groupOf.set(s.id, s.group); }
      c.msg.say(!pos ? S.badP : !okg ? S.badG(S.g[s.group]) : okR ? S.ok : S.badR(fmtR(Rt)));
      c.result({ star: s.id, T: s.T, L: s.L, place: pos ? 1 : 0, group: okg ? 1 : 0, R: radius(s.L, s.T) });
    }, 'pri');
    const nextB = c.button(S.next, () => {
      const k = STARS.findIndex((s, i) => i > si && !placed.has(s.id)), j = k >= 0 ? k : STARS.findIndex((s) => !placed.has(s.id));
      pick(j >= 0 ? j : (si + 1) % STARS.length);
      const el = sS.el.querySelector('select'); if (el) el.value = String(si); sS.value = String(si);
    });
    c.panel(c.group('', sS.el, gS.el, rS.el), c.group('', rE.el, c.acts(checkB, nextB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => r.s },
      { head: S.col.T, cell: (r) => c.n(r.T, 0) },
      { head: S.col.L, cell: (r) => lum(r.L) },
      { head: S.col.pos, cell: (r) => mark(r.pos) },
      { head: S.col.g, cell: (r) => S.g[r.g] },
      { head: S.col.okg, cell: (r) => mark(r.okg) },
      { head: S.col.R, cell: (r) => `${fmtR(r.R)} ${mark(r.okR)}` },
    ]);
    let grab = false;
    F.dragger(st, {
      pick: (x, y) => (Math.hypot(x - mk[0], y - mk[1]) < 16 ? 1 : null),
      move: (_, x, y) => { grab = true; mk = [Math.max(10, Math.min(W - 10, x)), Math.max(10, Math.min(H - 10, y))]; },
      drop: () => { grab = false; },
    });

    const starDot = (x: number, y: number, T: number, r: number, ring?: string) => {
      kit.circle(ctx, x, y, r, F.tempColor(T), ring ?? 'rgba(20,17,15,0.55)', ring ? 2 : 1);
    };
    c.loop(() => {
      st.begin();
      // ── the diagram
      kit.box(ctx, PX0, PY0, PW, PH, '#fff', D.line, 0);
      for (const [k, a, b] of CLASSES) {
        const x0 = Math.max(PX0, X(a)), x1 = Math.min(PX0 + PW, X(b));
        ctx.fillStyle = F.tempColor(Math.sqrt(a * b)); ctx.globalAlpha = 0.25; ctx.fillRect(x0, PY0, x1 - x0, 18); ctx.globalAlpha = 1;
        kit.txt(ctx, k, (x0 + x1) / 2, PY0 + 9, { size: 12, weight: 700, color: D.line });
      }
      for (let e = -4; e <= 6; e++) {
        const y = Y(10 ** e); kit.line(ctx, PX0, y, PX0 + PW, y, D.rule, 1);
        kit.txt(ctx, `10${String(e).split('').map((ch) => SUP[ch]).join('')}`, PX0 - 6, y, { size: 11, color: D.mute, align: 'right' });
      }
      for (const T of [40000, 30000, 20000, 10000, 7000, 5000, 4000, 3000]) {
        const x = X(T); kit.line(ctx, x, PY0 + 18, x, PY0 + PH, D.rule, 1);
        kit.txt(ctx, c.n(T, 0), x, PY0 + PH + 12, { size: 11, color: D.mute });
      }
      kit.txt(ctx, S.T, PX0 + PW, PY0 + PH + 30, { size: 12, align: 'right' });
      kit.txt(ctx, S.Lum, 8, 14, { size: 12, align: 'left' });
      ctx.save(); ctx.beginPath(); ctx.rect(PX0, PY0 + 18, PW, PH - 18); ctx.clip();
      if (regions) {
        // the main-sequence band and lines of equal radius
        ctx.fillStyle = 'rgba(47,138,74,0.12)'; ctx.beginPath();
        for (let lt = LT1; lt <= LT0; lt += 0.02) { const T = 10 ** lt; ctx.lineTo(X(T), Y(msLum(T) * 4)); }
        for (let lt = LT0; lt >= LT1; lt -= 0.02) { const T = 10 ** lt; ctx.lineTo(X(T), Y(msLum(T) / 4)); }
        ctx.fill();
        for (const R of [0.01, 0.1, 1, 10, 100, 1000]) {
          const l = (T: number) => R * R * (T / T_SUN) ** 4;
          kit.line(ctx, X(10 ** LT1), Y(l(10 ** LT1)), X(10 ** LT0), Y(l(10 ** LT0)), 'rgba(98,101,111,0.45)', 1, [5, 4]);
          const Tl = 10 ** (LT1 + 0.1), yl = Y(l(Tl));
          if (yl > PY0 + 30 && yl < PY0 + PH - 8) kit.txt(ctx, `${c.n(R, R < 1 ? 2 : 0)} R☉`, X(Tl) - 4, yl - 8, { size: 10, color: D.mute, align: 'right' });
        }
        kit.txt(ctx, S.g.ms, X(16000), Y(msLum(16000)) + 30, { size: 12, weight: 600, color: GCOL.ms });
        kit.txt(ctx, S.g.giant, X(4300), Y(300), { size: 12, weight: 600, color: GCOL.giant });
        kit.txt(ctx, S.g.super, X(7000), Y(2e5) - 18, { size: 12, weight: 600, color: GCOL.super });
        kit.txt(ctx, S.g.dwarf, X(14000), Y(0.0012), { size: 12, weight: 600, color: GCOL.dwarf });
      }
      for (const s of STARS) if (placed.has(s.id)) {
        starDot(X(s.T), Y(s.L), s.T, 5, GCOL[groupOf.get(s.id) ?? s.group]);
        const right = X(s.T) > PX0 + PW - 120;
        kit.txt(ctx, s[L], X(s.T) + (right ? -8 : 8), Y(s.L) - 7, { size: 9.5, align: right ? 'right' : 'left', color: D.line });
      }
      ctx.restore();

      // ── the card
      const s = star(), R = radius(s.L, s.T);
      kit.box(ctx, RX, PY0, W - RX - 14, 196, D.soft, D.rule, 8);
      kit.txt(ctx, S.card, RX + 14, PY0 + 16, { size: 12, color: D.mute, align: 'left' });
      kit.txt(ctx, s[L], RX + 14, PY0 + 42, { size: 17, weight: 700, align: 'left' });
      kit.txt(ctx, `${S.sp}: ${s.sp}`, RX + 14, PY0 + 70, { size: 13, align: 'left' });
      kit.txt(ctx, `T = ${c.n(s.T, 0)} ${S.K}`, RX + 14, PY0 + 98, { size: 15, weight: 600, align: 'left' });
      kit.txt(ctx, `L = ${lum(s.L)} L☉`, RX + 14, PY0 + 126, { size: 15, weight: 600, align: 'left' });
      starDot(W - 58, PY0 + 60, s.T, 22);
      kit.txt(ctx, `T☉ = ${c.n(T_SUN, 0)} ${S.K}`, RX + 14, PY0 + 152, { size: 12, color: D.mute, align: 'left' });
      if (placed.has(s.id)) kit.txt(ctx, `${S.R}: R = ${fmtR(R)} R☉`, RX + 14, PY0 + 178, { size: 13, color: GCOL[s.group], weight: 600, align: 'left' });
      kit.txt(ctx, spectralClass(s.T), W - 58, PY0 + 100, { size: 12, color: D.mute });
      // the tray and the marker
      ctx.setLineDash([4, 4]); kit.circle(ctx, TRAY[0], TRAY[1], 18, '#fff', D.mute, 1); ctx.setLineDash([]);
      kit.txt(ctx, S.drag, TRAY[0], TRAY[1] + 34, { size: 12, color: D.mute });
      if (inPlot(mk[0], mk[1])) { kit.line(ctx, mk[0], PY0 + PH, mk[0], mk[1], 'rgba(29,43,216,0.35)', 1, [3, 3]); kit.line(ctx, PX0, mk[1], mk[0], mk[1], 'rgba(29,43,216,0.35)', 1, [3, 3]); }
      starDot(mk[0], mk[1], s.T, grab ? 9 : 8, D.ac);
      // legend and progress
      (['ms', 'giant', 'super', 'dwarf'] as Group[]).forEach((g, k) => {
        kit.circle(ctx, RX + 20, 350 + k * 24, 6, GCOL[g], null);
        kit.txt(ctx, S.g[g], RX + 34, 350 + k * 24, { size: 12, align: 'left' });
      });
      kit.txt(ctx, S.done(placed.size, STARS.length), RX + 14, 466, { size: 13, weight: 600, align: 'left' });
    });
    c.msg.say(S.start);
  },
});
