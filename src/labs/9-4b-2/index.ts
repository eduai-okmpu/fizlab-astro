/** 9.4B-2 Nuclear composition and isotopes: build a nucleus from protons and neutrons, name it and find its isotopes. */
import * as kit from '../../kit';
import * as F from '../_lib/F-nuclear';
import { ELEMENTS, NUCLIDES, element, lookup, isotopesOf, shells, radiusFm, type Nuclide } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Атом ядросының протондар мен нейтрондардан тұратынын модельде көру, ядроның зарядтық және массалық санын анықтау, бір элементтің изотоптарын салыстыру.',
    equipment: ['Ядро құрастырғышы (протондар мен нейтрондар)', 'Ядролардың N–Z диаграммасы', 'Изотоптар кестесі (Z = 1–20)'],
    theory: [
      'Ядро протондар мен нейтрондардан (нуклондардан) тұрады. Протон саны $Z$ — зарядтық сан, ол элементті анықтайды. Нейтрон саны — $N$. Массалық сан: $$A = Z + N$$',
      'Ядроны ${}_Z^A X$ деп белгілейді, мысалы, көміртек-14: $A = 14$, $Z = 6$, $N = 8$. Бейтарап атомда электрон саны протон санына тең.',
      'Протон саны бірдей, ал нейтрон саны әр түрлі ядролар — изотоптар. Изотоптардың химиялық қасиеттері бірдей, бірақ массасы мен тұрақтылығы әр түрлі.',
      'Жеңіл тұрақты ядроларда $N ≈ Z$. Нейтрон артық болса, ядро $β^-$-ыдырайды, нейтрон жетпесе — $β^+$-ыдырайды. Ядро радиусы: $R ≈ 1,2·A^{1/3} "фм"$.',
    ],
    steps: [
      'Батырмалармен протондар мен нейтрондар қосып, ядро құрастырыңыз. Элементтің атауы мен белгіленуі өзі шығады.',
      'Протон санын өзгертпей, нейтрон санын өзгертіңіз: қандай изотоптар тұрақты, қайсысы радиоактивті? N–Z диаграммасында орнын табыңыз.',
      '«Тапсырма» батырмасын басып, көрсетілген ядроны құрастырыңыз және кестеге жазыңыз. Кемінде 6 тапсырма орындаңыз.',
      'Бір элементтің барлық изотоптарын кестеге жазып, $Z$, $N$, $A$ мәндерін салыстырыңыз.',
    ],
    questions: [
      'Элементті протон саны анықтайды ма, әлде нейтрон саны ма? Неге?',
      'Сутектің үш изотобы — протий, дейтерий, тритий — бір-бірінен немен ерекшеленеді?',
      'Неге көміртек-14 радиоактивті, ал көміртек-12 тұрақты? Диаграммадағы орындарын салыстырыңыз.',
      'Ауыр тұрақты ядроларда нейтрон саны протон санынан неге көп болады?',
    ],
  },
  en: {
    aim: 'To see in a model that a nucleus is made of protons and neutrons, find the charge number and the mass number of a nucleus, and compare the isotopes of one element.',
    equipment: ['A nucleus builder (protons and neutrons)', 'An N–Z chart of nuclei', 'A table of isotopes (Z = 1–20)'],
    theory: [
      'A nucleus is made of protons and neutrons (nucleons). The number of protons $Z$ is the charge number; it decides the element. The number of neutrons is $N$. The mass number is $$A = Z + N$$',
      'A nucleus is written ${}_Z^A X$; for example carbon-14 has $A = 14$, $Z = 6$, $N = 8$. In a neutral atom the number of electrons equals the number of protons.',
      'Nuclei with the same number of protons but different numbers of neutrons are isotopes. Isotopes behave the same in chemistry but differ in mass and stability.',
      'In light stable nuclei $N ≈ Z$. With too many neutrons a nucleus undergoes $β^-$ decay; with too few, $β^+$ decay. The radius of a nucleus is $R ≈ 1.2·A^{1/3} "fm"$.',
    ],
    steps: [
      'Add protons and neutrons with the buttons to build a nucleus. The name and symbol of the element appear by themselves.',
      'Keep the number of protons and change the number of neutrons: which isotopes are stable and which are radioactive? Find each on the N–Z chart.',
      'Press "Task", build the nucleus asked for and record it. Do at least 6 tasks.',
      'Record all isotopes of one element and compare their $Z$, $N$ and $A$.',
    ],
    questions: [
      'Is an element decided by the number of protons or of neutrons? Why?',
      'How do the three isotopes of hydrogen (protium, deuterium, tritium) differ?',
      'Why is carbon-14 radioactive while carbon-12 is stable? Compare their places on the chart.',
      'Why do heavy stable nuclei have more neutrons than protons?',
    ],
  },
};

const W = 900, H = 480;
const AX = 200, AY = 240; // atom centre
const GX = 650, GY = 50, GW = 225, GH = 310; // N–Z chart
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
const sup = (n: number) => String(n).split('').map((d) => SUP[+d]).join('');
const sub = (n: number) => String(n).split('').map((d) => SUB[+d]).join('');

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Ядро құрастырғышы: атом, ядроның белгіленуі және N–Z диаграммасы', pAdd: '+ протон', pSub: '− протон', nAdd: '+ нейтрон', nSub: '− нейтрон', task: 'Тапсырма', stable: 'Тұрақты ядро', notIn: 'Кестеде жоқ: өте тұрақсыз немесе мүлде жоқ', radio: (m: string, t: string) => `Радиоактивті: ${m}, T½ = ${t}`, units: { s: 'с', min: 'мин', h: 'сағ', d: 'тәулік', y: 'жыл' }, iso: 'Изотоптары:', build: (t: string) => `Тапсырма: ${t} ядросын құрастырыңыз.`, ok: 'Дұрыс! Келесі тапсырманы алыңыз.', bad: 'Құрастырған ядро тапсырмаға сәйкес емес.', none: 'Алдымен ядро құрастырыңыз.', free: 'еркін', st: 'тұрақты', ra: 'радиоактивті', fm: 'фм', chart: 'N–Z диаграммасы', col: { n: '№', x: 'Ядро', Z: 'Z', N: 'N', A: 'A', s: 'Тұрақтылығы', t: 'Тапсырма', ch: 'Тексеру' } },
      { scene: 'Nucleus builder: the atom, the symbol of the nucleus and the N–Z chart', pAdd: '+ proton', pSub: '− proton', nAdd: '+ neutron', nSub: '− neutron', task: 'Task', stable: 'Stable nucleus', notIn: 'Not in the table: very unstable or does not exist', radio: (m: string, t: string) => `Radioactive: ${m}, T½ = ${t}`, units: { s: 's', min: 'min', h: 'h', d: 'days', y: 'years' }, iso: 'Its isotopes:', build: (t: string) => `Task: build the nucleus ${t}.`, ok: 'Correct! Take the next task.', bad: 'The nucleus you built does not match the task.', none: 'Build a nucleus first.', free: 'free', st: 'stable', ra: 'radioactive', fm: 'fm', chart: 'N–Z chart', col: { n: 'No.', x: 'Nucleus', Z: 'Z', N: 'N', A: 'A', s: 'Stability', t: 'Task', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let Z = 2, N = 2, task: Nuclide | null = null, pulse = 0;
    const name = (z: number, a: number) => `${element(z)?.[L] ?? '?'}-${a}`;
    const set = (z: number, n: number) => { Z = Math.max(0, Math.min(20, z)); N = Math.max(0, Math.min(28, n)); pulse = 0.4; };
    const b = (t: string, f: () => void) => c.button(t, f);
    const taskB = c.button(S.task, () => {
      const pool = NUCLIDES.filter((x) => !task || x.Z !== task.Z || x.A !== task.A);
      task = pool[Math.floor(Math.random() * pool.length)];
      c.msg.say(S.build(name(task.Z, task.A)));
    });
    type Row = { Z: number; N: number; task: Nuclide | null; ok: boolean | null };
    const recB = c.button(c.w.record, () => {
      if (Z < 1) { c.msg.say(S.none); return; }
      const ok = task ? task.Z === Z && task.A === Z + N : null;
      table.add({ Z, N, task, ok });
      c.msg.say(ok === null ? `${name(Z, Z + N)}` : ok ? S.ok : S.bad);
      c.result({ Z, N, A: Z + N, task: task ? name(task.Z, task.A) : '' });
      if (ok) task = null;
    }, 'pri');
    c.panel(c.group('', c.acts(b(S.pAdd, () => set(Z + 1, N)), b(S.pSub, () => set(Z - 1, N))), c.acts(b(S.nAdd, () => set(Z, N + 1)), b(S.nSub, () => set(Z, N - 1)))), c.group('', c.acts(taskB, recB)));
    const stab = (z: number, a: number) => { const x = lookup(z, a); return !x ? '—' : x.hl ? S.ra : S.st; };
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.x, cell: (r) => `${sup(r.Z + r.N)}${element(r.Z)?.sym}  (${name(r.Z, r.Z + r.N)})` },
      { head: S.col.Z, cell: (r) => String(r.Z) },
      { head: S.col.N, cell: (r) => String(r.N) },
      { head: S.col.A, cell: (r) => String(r.Z + r.N) },
      { head: S.col.s, cell: (r) => stab(r.Z, r.Z + r.N) },
      { head: S.col.t, cell: (r) => (r.task ? name(r.task.Z, r.task.A) : S.free) },
      { head: S.col.ch, cell: (r) => (r.ok === null ? '—' : r.ok ? '✓' : '✗') },
    ]);
    // clicking a cell of the N–Z chart builds that nucleus
    const cw = GW / 21, chh = GH / 29;
    st.canvas.addEventListener('click', (e) => {
      const [x, y] = st.point(e);
      if (x < GX || x > GX + GW || y < GY || y > GY + GH) return;
      set(Math.floor((x - GX) / cw), Math.floor((GY + GH - y) / chh));
    });
    const hl = (x: Nuclide) => `${c.n(x.hl![0], x.hl![0] < 10 ? 2 : 0)} ${S.units[x.hl![1]]}`;

    c.view3d(() => ({ Z, N, task, name: name(Z, Z + N), st: stab(Z, Z + N) }));
    c.loop((dt, T) => {
      pulse = Math.max(0, pulse - dt);
      st.begin();
      const A = Z + N, el = element(Z), nu = Z ? lookup(Z, A) : null;
      // atom: electron shells and the nucleus
      const sh = shells(Z);
      sh.forEach((ne, i) => {
        const R = 75 + i * 36;
        ctx.strokeStyle = D.rule; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(AX, AY, R, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < ne; k++) { const a = (k / ne) * 2 * Math.PI + T * (0.6 - i * 0.12); kit.circle(ctx, AX + Math.cos(a) * R, AY + Math.sin(a) * R, 4.5, '#2f6fdf', null); }
      });
      const r = A <= 4 ? 12 : A <= 12 ? 10 : A <= 24 ? 8.5 : 7, k = 1 + pulse * 0.25;
      ctx.save(); ctx.translate(AX, AY); ctx.scale(k, k); F.nucleus(ctx, 0, 0, Z, N, r); ctx.restore();
      kit.txt(ctx, c.t('электрондар', 'electrons') + `: ${Z}`, AX, 455, { size: 12, color: '#2f6fdf' });
      kit.txt(ctx, `${c.t('Ядро радиусы', 'Nuclear radius')} R ≈ ${c.n(radiusFm(Math.max(A, 1)), 1)} ${S.fm}`, AX, 25, { size: 12, color: D.mute });
      kit.txt(ctx, c.t('(ядро масштабсыз үлкейтіліп салынған)', '(nucleus drawn much larger than to scale)'), AX, 43, { size: 11, color: D.mute });
      // symbol card
      kit.box(ctx, 420, 40, 200, 150, '#fff', D.line, 8);
      if (el) {
        kit.txt(ctx, el.sym, 535, 120, { size: 64, weight: 700, color: nu?.hl ? D.orange : nu ? D.ink : D.mute });
        kit.txt(ctx, String(A), 488, 78, { size: 22, weight: 600, align: 'right' });
        kit.txt(ctx, String(Z), 488, 158, { size: 22, weight: 600, align: 'right', color: D.red });
        kit.txt(ctx, `${el[L]}-${A}`, 520, 210, { size: 15, weight: 600 });
      } else kit.txt(ctx, c.t('протон жоқ', 'no protons'), 520, 115, { size: 15, color: D.mute });
      kit.txt(ctx, `Z = ${Z}   N = ${N}   A = ${A}`, 520, 236, { size: 14 });
      const info = !Z ? '' : !nu ? S.notIn : nu.hl ? S.radio(nu.mode!, hl(nu)) : S.stable;
      kit.txtWrap(ctx, info, 520, 262, 210, { size: 12, align: 'center', color: !nu ? D.red : nu.hl ? D.orange : D.green });
      if (Z) {
        kit.txt(ctx, S.iso, 420, 318, { size: 12, align: 'left', color: D.mute });
        isotopesOf(Z).forEach((x, i) => {
          const bx = 420 + (i % 4) * 52, by = 344 + Math.floor(i / 4) * 30;
          kit.box(ctx, bx, by - 11, 48, 22, x.A === A ? '#e8ebff' : '#f5f6f8', x.hl ? D.orange : D.line, 4);
          kit.txt(ctx, `${sup(x.A)}${ELEMENTS[Z - 1].sym}`, bx + 24, by, { size: 13, weight: x.A === A ? 700 : 400 });
        });
      }
      if (task) kit.txtWrap(ctx, S.build(`${sup(task.A)}${sub(task.Z)}${element(task.Z)!.sym}`), 420, 418, 215, { size: 13, align: 'left', weight: 600, color: D.ac });
      // N–Z chart
      kit.txt(ctx, S.chart, GX + GW / 2, GY - 30, { size: 12, weight: 600 });
      ctx.fillStyle = '#fff'; ctx.fillRect(GX, GY, GW, GH);
      kit.line(ctx, GX, GY + GH, GX + Math.min(GW, (GH * cw) / chh), GY + GH - Math.min(GH, (GW * chh) / cw), D.ac, 1, [4, 4]);
      kit.line(ctx, GX, 437, GX + 14, 437, D.ac, 1.2, [4, 3]); kit.txt(ctx, 'N = Z', GX + 20, 437, { size: 11, color: D.ac, align: 'left' });
      for (const x of NUCLIDES) {
        const n = x.A - x.Z;
        ctx.fillStyle = x.hl ? 'rgba(217,130,43,0.75)' : D.ink;
        ctx.fillRect(GX + x.Z * cw + 1, GY + GH - (n + 1) * chh + 1, cw - 2, chh - 2);
      }
      ctx.strokeStyle = D.red; ctx.lineWidth = 2.5; ctx.strokeRect(GX + Z * cw - 1, GY + GH - (N + 1) * chh - 1, cw + 2, chh + 2);
      kit.line(ctx, GX, GY, GX, GY + GH, D.ink, 1.5); kit.line(ctx, GX, GY + GH, GX + GW, GY + GH, D.ink, 1.5);
      for (const z of [0, 5, 10, 15, 20]) kit.txt(ctx, String(z), GX + (z + 0.5) * cw, GY + GH + 12, { size: 10, color: D.mute });
      for (const n of [0, 10, 20, 28]) kit.txt(ctx, String(n), GX - 6, GY + GH - (n + 0.5) * chh, { size: 10, color: D.mute, align: 'right' });
      kit.txt(ctx, c.t('Z (протон)', 'Z (protons)'), GX + GW, GY + GH + 28, { size: 11, align: 'right' });
      kit.txt(ctx, c.t('N (нейтрон)', 'N (neutrons)'), GX - 4, GY - 10, { size: 11, align: 'left' });
      kit.box(ctx, GX, 410, 10, 10, D.ink, null, 1); kit.txt(ctx, S.st, GX + 16, 415, { size: 11, align: 'left' });
      kit.box(ctx, GX + 100, 410, 10, 10, 'rgba(217,130,43,0.75)', null, 1); kit.txt(ctx, S.ra, GX + 116, 415, { size: 11, align: 'left' });
    });
    c.msg.say(c.t('Протондар мен нейтрондарды қосып, ядро құрастырыңыз. N–Z диаграммасын да басуға болады.', 'Add protons and neutrons to build a nucleus. You can also click the N–Z chart.'));
  },
});
