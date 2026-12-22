/** 9.4B-3 Mass defect and binding energy: weigh a nucleus against its separate nucleons and find the binding energy per nucleon. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { ISOTOPES, M_H, M_N, U_MEV, partsMass, massDefect, bindingEnergy, perNucleon, joules } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Нақты изотоптардың массалары бойынша ядроның масса ақауын және байланыс энергиясын есептеу, меншікті байланыс энергиясының массалық санға тәуелділігін зерттеу.',
    equipment: ['Нуклондар мен ядроларды салыстыратын «таразы» моделі', 'Изотоптар массаларының кестесі (м.а.б.)', 'Калькулятор'],
    theory: [
      'Ядроның массасы оны құрайтын протондар мен нейтрондардың жеке массаларының қосындысынан кіші. Бұл айырма — масса ақауы: $$Δm = Z·m_H + N·m_n - M$$ мұндағы $M$ — атом массасы, $m_H = 1,007825 "м.а.б."$ (сутек атомы), $m_n = 1,008665 "м.а.б."$',
      'Ядроны нуклондарға ыдырату үшін жұмсалатын энергия — байланыс энергиясы. Эйнштейн формуласы бойынша: $$E_б = Δm·c^2$$ $1 "м.а.б."$ массаға $931,5 "МэВ"$ энергия сәйкес келеді.',
      'Меншікті байланыс энергиясы — бір нуклонға келетін байланыс энергиясы: $$ε = {E_б}/A$$ Ол темір мен никель маңында ең үлкен (шамамен $8,8 "МэВ"$).',
      'Сондықтан ауыр ядролар бөлінгенде (уран) және жеңіл ядролар бірігіп синтезделгенде (сутек, гелий) энергия бөлінеді.',
    ],
    steps: [
      'Изотопты таңдаңыз. Таразының сол табағында бөлек нуклондар, оң табағында — ядро. Таразы қай жаққа ауатынын байқаңыз.',
      'Экрандағы мәндер бойынша масса ақауын $Δm$ (м.а.б.) және байланыс энергиясын $E_б$ есептеңіз.',
      'Меншікті байланыс энергиясын $ε = {E_б}/A$ (МэВ, 0,01-ге дейін) енгізіп, кестеге жазыңыз.',
      'Кемінде 8 түрлі изотоп үшін қайталаңыз. $ε(A)$ графигінде ең үлкен мән қай ядрода екенін табыңыз.',
    ],
    questions: [
      'Неге ядроның массасы оны құрайтын нуклондардың массаларының қосындысынан кіші?',
      'Гелий-4 ядросын нуклондарға ыдырату үшін қанша энергия керек? Оны джоульмен өрнектеңіз.',
      'Қай ядроның меншікті байланыс энергиясы ең үлкен? Бұл ядро неге ең тұрақты?',
      'Графикті пайдаланып, неге уранның бөлінуі мен сутектің синтезі энергия бөлетінін түсіндіріңіз.',
    ],
  },
  en: {
    aim: 'To work out the mass defect and binding energy of nuclei from the real masses of isotopes, and study how the binding energy per nucleon depends on the mass number.',
    equipment: ['A "balance" model comparing nucleons and a nucleus', 'A table of isotope masses (u)', 'A calculator'],
    theory: [
      'The mass of a nucleus is less than the sum of the masses of its separate protons and neutrons. The difference is the mass defect: $$Δm = Z·m_H + N·m_n - M$$ where $M$ is the atomic mass, $m_H = 1.007825 "u"$ (hydrogen atom) and $m_n = 1.008665 "u"$.',
      'The energy needed to pull a nucleus apart into nucleons is its binding energy. By Einstein’s formula: $$E_b = Δm·c^2$$ A mass of $1 "u"$ corresponds to $931.5 "MeV"$.',
      'The binding energy per nucleon is $$ε = {E_b}/A$$ It is largest near iron and nickel (about $8.8 "MeV"$).',
      'That is why energy is released when heavy nuclei split (uranium) and when light nuclei join (hydrogen, helium).',
    ],
    steps: [
      'Choose an isotope. The left pan holds the separate nucleons, the right pan the nucleus. See which way the balance tips.',
      'Using the values on the screen, work out the mass defect $Δm$ (u) and the binding energy $E_b$.',
      'Enter the binding energy per nucleon $ε = {E_b}/A$ (MeV, to 0.01) and record it.',
      'Repeat for at least 8 isotopes. Find on the $ε(A)$ graph which nucleus has the largest value.',
    ],
    questions: [
      'Why is the mass of a nucleus less than the sum of the masses of its nucleons?',
      'How much energy is needed to pull a helium-4 nucleus apart into nucleons? Express it in joules.',
      'Which nucleus has the largest binding energy per nucleon? Why is it the most stable?',
      'Use the graph to explain why splitting uranium and joining hydrogen both release energy.',
    ],
  },
};

const W = 900, H = 460;
const PV = 290, PY = 120, ARM = 190; // balance pivot and arm length

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Бөлек нуклондар мен ядроны салыстыратын таразы және изотоп деректері', iso: 'Изотоп', eps: 'Меншікті байланыс энергиясы ε', need: 'ε мәнін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. ε ≈ ${v} МэВ. Δm-ді м.а.б.-мен есептеп, 931,5-ке көбейтіп, A-ға бөліңіз.`, parts: 'бөлек нуклондар', nuc: 'ядро (атом)', u: 'м.а.б.', MeV: 'МэВ', data: 'Деректер', p: 'протон', n: 'нейтрон', heavier: 'ауыр', col: { n: '№', x: 'Изотоп', A: 'A', dm: 'Δm, м.а.б.', E: 'Eб, МэВ', e: 'ε өлшенген, МэВ', et: 'ε, МэВ', ch: 'Тексеру' }, chart: 'Меншікті байланыс энергиясының A-ға тәуелділігі' },
      { scene: 'A balance comparing separate nucleons with a nucleus, and isotope data', iso: 'Isotope', eps: 'Binding energy per nucleon ε', need: 'Enter ε.', ok: 'Correct!', bad: (v: string) => `Wrong. ε ≈ ${v} MeV. Find Δm in u, multiply by 931.5 and divide by A.`, parts: 'separate nucleons', nuc: 'nucleus (atom)', u: 'u', MeV: 'MeV', data: 'Data', p: 'proton', n: 'neutron', heavier: 'heavier', col: { n: 'No.', x: 'Isotope', A: 'A', dm: 'Δm, u', E: 'Eb, MeV', e: 'ε yours, MeV', et: 'ε, MeV', ch: 'Check' }, chart: 'Binding energy per nucleon against A' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ii = 3, tilt = 0;
    const I = () => ISOTOPES[ii];
    const iSel = c.select<string>({ label: S.iso, options: ISOTOPES.map((x, i) => ({ value: String(i), text: `${x[L]} (Z = ${x.Z}, A = ${x.A})` })), value: String(ii), onChange: (v) => { ii = Number(v); eE.clear(); tilt = 0; } });
    const eE = c.entry({ label: S.eps, unit: S.MeV });
    type Row = { i: number; e: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = eE.read();
      if (v === null) { c.msg.say(S.need); return; }
      const x = I(), t = perNucleon(x.Z, x.A, x.M), ok = Math.abs(v - t) <= 0.03 + kit.slack(t);
      table.add({ i: ii, e: v, ok });
      dots.points.push([x.A, v]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 2)));
      c.result({ isotope: x.id, A: x.A, eps_MeV: v });
    }, 'pri');
    c.panel(c.group('', iSel.el), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.x, cell: (r) => ISOTOPES[r.i][L] },
      { head: S.col.A, cell: (r) => String(ISOTOPES[r.i].A) },
      { head: S.col.dm, cell: (r) => { const x = ISOTOPES[r.i]; return c.n(massDefect(x.Z, x.A, x.M), 6); } },
      { head: S.col.E, cell: (r) => { const x = ISOTOPES[r.i]; return c.n(bindingEnergy(x.Z, x.A, x.M), 1); } },
      { head: S.col.e, cell: (r) => c.n(r.e, 2) },
      { head: S.col.et, cell: (r) => { const x = ISOTOPES[r.i]; return c.n(perNucleon(x.Z, x.A, x.M), 2); } },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'A', yLabel: c.t('ε, МэВ', 'ε, MeV'), x: [0, 240], y: [0, 9.5] });
    const dots = chart.add({ name: '', color: '#d64535', points: [], dots: true });

    const pan = (x: number, y: number) => {
      kit.line(ctx, x - 55, y + 60, x, y, D.line, 1.2); kit.line(ctx, x + 55, y + 60, x, y, D.line, 1.2);
      ctx.fillStyle = '#c9ced6'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x - 70, y + 60); ctx.quadraticCurveTo(x, y + 84, x + 70, y + 60); ctx.closePath(); ctx.fill(); ctx.stroke();
      return y + 60;
    };

    c.view3d(() => ({ I: I(), tilt }));
    c.loop((dt) => {
      const x = I(), dm = massDefect(x.Z, x.A, x.M);
      // exaggerated tilt toward the heavier pan (the separate nucleons)
      const want = Math.min(0.14, (dm / x.M) * 12);
      tilt += (want - tilt) * Math.min(1, dt * 3);
      st.begin();
      // stand and beam
      kit.box(ctx, PV - 70, 400, 140, 14, D.woodDark, null, 2); kit.box(ctx, PV - 6, PY, 12, 280, D.metal, D.line, 2);
      const lx = PV - ARM * Math.cos(tilt), ly = PY + ARM * Math.sin(tilt), rx = PV + ARM * Math.cos(tilt), ry = PY - ARM * Math.sin(tilt);
      kit.line(ctx, lx, ly, rx, ry, D.metalDark, 6);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(PV, PY + 10); ctx.lineTo(PV - 6, PY - 18); ctx.lineTo(PV + 6, PY - 18); ctx.closePath(); ctx.fill();
      kit.circle(ctx, PV, PY, 6, D.ink, null);
      // left pan: separate protons and neutrons (at most 24 drawn, the rest is a count)
      const lb = pan(lx, ly), N = x.A - x.Z;
      const show = Math.min(x.A, 24);
      for (let i = 0; i < show; i++) {
        const isP = i < Math.round((show * x.Z) / x.A);
        F.nucleon(ctx, lx - 54 + (i % 8) * 15, lb - 8 - Math.floor(i / 8) * 15, 6.5, isP);
      }
      if (x.A > show) kit.txt(ctx, `${x.Z} p + ${N} n`, lx, lb - 60, { size: 12, weight: 600, bg: 'rgba(255,255,255,0.85)' });
      kit.txt(ctx, S.parts, lx, lb + 34, { size: 12, color: D.mute });
      // right pan: the nucleus
      const rb = pan(rx, ry), r = x.A > 60 ? 3.2 : 6;
      F.nucleus(ctx, rx, rb - 10 - Math.sqrt(x.A) * r * 0.55, x.Z, N, r);
      kit.txt(ctx, S.nuc, rx, rb + 34, { size: 12, color: D.mute });
      // mass readouts
      kit.box(ctx, 40, 18, 230, 52, '#fff', D.line, 6);
      kit.txt(ctx, `${x.Z}·m(¹H) + ${N}·mₙ =`, 155, 34, { size: 12 });
      kit.txt(ctx, `${c.n(partsMass(x.Z, x.A), 6)} ${S.u}`, 155, 54, { size: 15, weight: 700 });
      kit.box(ctx, 320, 18, 200, 52, '#fff', D.line, 6);
      kit.txt(ctx, `M(${x.id}) =`, 420, 34, { size: 12 });
      kit.txt(ctx, `${c.n(x.M, 6)} ${S.u}`, 420, 54, { size: 15, weight: 700 });
      // data card
      kit.box(ctx, 590, 40, 290, 250, '#fbfbfd', D.line, 8);
      kit.txt(ctx, `${S.data}: ${x[L]}`, 605, 62, { size: 14, weight: 600, align: 'left' });
      const lines = [
        `Z = ${x.Z},  N = ${N},  A = ${x.A}`,
        `M = ${c.n(x.M, 6)} ${S.u}`,
        `m(¹H) = ${c.n(M_H, 6)} ${S.u}`,
        `mₙ = ${c.n(M_N, 6)} ${S.u}`,
        `1 ${S.u} ↔ ${c.n(U_MEV, 1)} ${S.MeV}`,
        `1 ${S.MeV} = ${c.n(1.602, 3)}·10⁻¹³ ${c.t('Дж', 'J')}`,
      ];
      lines.forEach((s, i) => kit.txt(ctx, s, 605, 96 + i * 30, { size: 13, align: 'left' }));
      kit.txt(ctx, `E = Δm·c²`, 735, 320, { size: 16, weight: 700, color: D.ac });
      kit.txt(ctx, c.t('1 кг-ға шаққанда:', 'per 1 kg of nuclei:'), 735, 352, { size: 12, color: D.mute });
      { const v = joules(dm) / (x.M * 1.66054e-27), e = Math.floor(Math.log10(v)); kit.txt(ctx, `${c.n(v / 10 ** e, 2)}·10${String(e).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('')} ${c.t('Дж', 'J')}`, 735, 374, { size: 14, weight: 600 }); }
    });
    c.msg.say(c.t('Изотопты таңдап, масса ақауын есептеңіз.', 'Choose an isotope and work out its mass defect.'));
  },
});
