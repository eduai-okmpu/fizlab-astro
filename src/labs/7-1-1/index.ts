/** 7.1-1 Observing physical phenomena: watch eight short experiments and sort them by kind. */
import * as kit from '../../kit';
import { CLASSES, PHEN, isCorrect, type ClassId, type PhenId } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Табиғаттағы физикалық құбылыстарды бақылап, оларды түрлеріне қарай топтауды үйрену.',
    equipment: ['Сегіз шағын тәжірибе: құлаған доп, еріген мұз, қоңырау, призма, магнит, үйкелген шар, қайнаған су, шам мен көлеңке'],
    theory: [
      'Физикалық құбылыс деп денелердің қасиеттерінің немесе күйінің өзгерісін айтады, бұл кезде заттың құрамы өзгермейді.',
      'Құбылыстар түрлері: механикалық (қозғалыс), жылулық (қызу, еру, қайнау), дыбыстық, жарық, электрлік және магниттік.',
    ],
    steps: [
      'Суреттегі бір тәжірибені басыңыз немесе тізімнен таңдаңыз: ол көз алдыңызда өтеді.',
      'Құбылыстың қай түрге жататынын таңдаңыз.',
      '«Кестеге жазу» батырмасын басыңыз. Кесте жауабыңыздың дұрыс-бұрысын көрсетеді.',
      'Сегіз құбылыстың бәрін бақылап, қорытынды жасаңыз.',
    ],
    questions: [
      'Бақылаған құбылыстардың қайсысында дене қозғалды?',
      'Мұздың еруі мен судың қайнауы неге бір топқа жатады?',
      'Күнделікті өмірден әр түрге бір-бір мысал келтіріңіз.',
    ],
  },
  en: {
    aim: 'To observe physical phenomena and learn to group them by kind.',
    equipment: ['Eight short experiments: a falling ball, melting ice, a bell, a prism, a magnet, a rubbed balloon, boiling water, a lamp and a shadow'],
    theory: [
      'A physical phenomenon is a change in the state or properties of bodies in which the substance itself stays the same.',
      'Kinds of phenomena: mechanical (motion), thermal (heating, melting, boiling), sound, light, electrical and magnetic.',
    ],
    steps: [
      'Click one experiment in the picture or choose it from the list: it runs in front of you.',
      'Choose which kind of phenomenon it is.',
      'Press "Record in the table". The table shows whether your answer is right.',
      'Observe all eight phenomena and write your conclusion.',
    ],
    questions: [
      'In which of the phenomena did a body move?',
      'Why do melting ice and boiling water belong to the same group?',
      'Give one example from everyday life for each kind.',
    ],
  },
};

const W = 900, H = 470, TW = W / 4, TH = 215;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Сегіз тәжірибе тор түрінде', phen: 'Құбылыс', kind: 'Түрі', answer: 'Сіздің жауабыңыз', check: 'Тексеру', yes: 'дұрыс', no: 'қате, дұрысы: ', pick: 'Тәжірибені басып, оның түрін таңдаңыз.', run: 'Көрсету', score: (a: number, b: number) => `Дұрыс жауап: ${a} / ${b}.` },
      { scene: 'Eight experiments in a grid', phen: 'Phenomenon', kind: 'Kind', answer: 'Your answer', check: 'Check', yes: 'correct', no: 'wrong, it is: ', pick: 'Click an experiment, then choose its kind.', run: 'Show it', score: (a: number, b: number) => `Correct answers: ${a} of ${b}.` },
    );
    const name = (id: PhenId) => PHEN.find((p) => p.id === id)![c.lang];
    const cname = (id: ClassId) => CLASSES.find((k) => k.id === id)![c.lang];
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx;
    let sel: PhenId = 'fall';
    const prog: Record<string, number> = {};
    const pS = c.select<PhenId>({ label: S.phen, options: PHEN.map((p) => ({ value: p.id, text: p[c.lang] })), value: sel, onChange: (v) => { sel = v; prog[v] = 0; } });
    const kS = c.select<ClassId>({ label: S.kind, options: CLASSES.map((k) => ({ value: k.id, text: k[c.lang] })), value: 'mech', onChange: () => {} });
    const runB = c.button(S.run, () => { prog[sel] = 0; });
    type Row = { id: PhenId; cls: ClassId };
    const recB = c.button(c.w.record, () => {
      const r = { id: sel, cls: kS.value };
      table.add(r);
      const ok = table.rows.filter((x) => isCorrect(x.id, x.cls)).length;
      c.msg.say(`${name(sel)}: ${isCorrect(sel, kS.value) ? S.yes : S.no + cname(PHEN.find((p) => p.id === sel)!.cls)}. ${S.score(ok, table.rows.length)}`);
      c.result({ phenomenon: sel, answer: kS.value });
    }, 'pri');
    c.panel(c.group('', pS.el, kS.el, c.acts(runB, recB)));
    const table = c.table<Row>([
      { head: '№', cell: (_, i) => String(i + 1) },
      { head: S.phen, cell: (r) => name(r.id) },
      { head: S.answer, cell: (r) => cname(r.cls) },
      { head: S.check, cell: (r) => (isCorrect(r.id, r.cls) ? '✓' : '✗ ' + cname(PHEN.find((p) => p.id === r.id)!.cls)) },
    ]);
    st.canvas.addEventListener('click', (e) => {
      const [x, y] = st.point(e);
      const i = Math.floor(x / TW) + (y > TH + 20 ? 4 : 0);
      if (PHEN[i]) { sel = PHEN[i].id; (pS.el.querySelector('select') as HTMLSelectElement).value = sel; pS.value = sel; prog[sel] = 0; }
    });
    st.canvas.style.cursor = 'pointer';
    c.msg.say(S.pick);

    const D = kit.COL;
    const tiles: Record<PhenId, (p: number, T: number) => void> = {
      fall(p) {
        const y = 30 + 130 * Math.min(1, p * 1.4) ** 2;
        kit.line(ctx, 40, 176, 185, 176, D.line, 2);
        kit.circle(ctx, 112, Math.min(y, 162), 14, '#e08a3c');
      },
      melt(p) {
        kit.box(ctx, 52, 160, 120, 14, p > 0 ? '#e7a28f' : '#b9bec7');
        const s = 44 * (1 - 0.8 * p);
        ctx.fillStyle = 'rgba(126,186,236,0.55)'; ctx.beginPath(); ctx.ellipse(112, 158, 20 + 34 * p, 4 + 3 * p, 0, 0, Math.PI * 2); ctx.fill();
        kit.box(ctx, 112 - s / 2, 158 - s, s, s, 'rgba(214,236,250,0.95)', '#7fa9cc', 4);
      },
      bell(p, T) {
        const a = p > 0 && p < 1 ? 0.35 * Math.sin(T * 14) : 0;
        ctx.save(); ctx.translate(112, 50); ctx.rotate(a);
        ctx.fillStyle = '#d9b44a'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-12, 40, -36, 70); ctx.lineTo(36, 70); ctx.quadraticCurveTo(12, 40, 8, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        kit.circle(ctx, 0, 76, 7, '#8a6d1f');
        ctx.restore();
        kit.line(ctx, 112, 30, 112, 50, D.line, 2);
        if (p > 0 && p < 1) for (let k = 0; k < 3; k++) {
          const r = 50 + ((T * 60 + k * 25) % 75);
          ctx.strokeStyle = `rgba(29,43,216,${0.6 * (1 - (r - 50) / 75)})`; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(112, 95, r, -0.5, 0.5); ctx.stroke(); ctx.beginPath(); ctx.arc(112, 95, r, Math.PI - 0.5, Math.PI + 0.5); ctx.stroke();
        }
      },
      prism(p) {
        ctx.fillStyle = 'rgba(200,215,235,0.6)'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(112, 50); ctx.lineTo(150, 150); ctx.lineTo(74, 150); ctx.closePath(); ctx.fill(); ctx.stroke();
        const k = Math.min(1, p * 2);
        kit.line(ctx, 20, 120, 20 + 72 * k, 120 - 12 * k, '#555', 3);
        if (p > 0.5) {
          const q = (p - 0.5) * 2;
          ['#e03131', '#f08c00', '#e8c200', '#2f9e44', '#1c7ed6', '#5f3dc4'].forEach((col, i) => kit.line(ctx, 128, 105, 128 + 85 * q, 105 + (8 + i * 9) * q, col, 2.5));
        }
      },
      magnet(p) {
        ctx.lineWidth = 16; ctx.lineCap = 'butt';
        ctx.strokeStyle = '#c0392b'; ctx.beginPath(); ctx.arc(70, 110, 30, Math.PI / 2, Math.PI * 1.5); ctx.stroke();
        ctx.strokeStyle = '#2c5aa0'; ctx.beginPath(); ctx.moveTo(70, 80); ctx.lineTo(92, 80); ctx.stroke();
        ctx.strokeStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(70, 140); ctx.lineTo(92, 140); ctx.stroke();
        ctx.lineWidth = 1;
        kit.txt(ctx, 'N', 92, 80, { size: 11, color: '#fff', weight: 700, align: 'right' }); kit.txt(ctx, 'S', 92, 140, { size: 11, color: '#fff', weight: 700, align: 'right' });
        const x = 180 - 78 * Math.min(1, p * 1.3) ** 2;
        ctx.fillStyle = '#8a8f99'; ctx.fillRect(x, 106, 34, 6); ctx.fillRect(x + 32, 102, 4, 14);
        kit.line(ctx, 60, 176, 190, 176, D.line, 2);
      },
      balloon(p) {
        ctx.fillStyle = '#e2556b'; ctx.beginPath(); ctx.ellipse(112, 62, 30, 36, 0, 0, Math.PI * 2); ctx.fill();
        kit.line(ctx, 112, 98, 112, 112, D.line, 1);
        for (let i = 0; i < 7; i++) {
          const x0 = 70 + i * 13, y0 = 170, lift = p > 0.15 ? Math.min(1, (p - 0.15) * 1.6) * (i % 3 === 1 ? 0.55 : 1) : 0;
          ctx.fillStyle = '#fff'; ctx.strokeStyle = '#999';
          ctx.save(); ctx.translate(kit.lerp(x0, 112 + (i - 3) * 7, lift), kit.lerp(y0, 104, lift)); ctx.rotate(i);
          ctx.fillRect(-4, -3, 8, 6); ctx.strokeRect(-4, -3, 8, 6); ctx.restore();
        }
        kit.line(ctx, 50, 178, 175, 178, D.line, 2);
      },
      boil(p, T) {
        kit.box(ctx, 82, 150, 60, 26, '#6b6e76');
        if (p > 0) { ctx.fillStyle = '#4c8bf5'; ctx.beginPath(); ctx.moveTo(100, 150); ctx.quadraticCurveTo(112, 128 - 6 * Math.sin(T * 9), 124, 150); ctx.fill(); }
        ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.fillStyle = 'rgba(126,186,236,0.6)';
        ctx.beginPath(); ctx.moveTo(98, 50); ctx.lineTo(98, 80); ctx.lineTo(70, 130); ctx.lineTo(154, 130); ctx.lineTo(126, 80); ctx.lineTo(126, 50); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(82, 110); ctx.lineTo(70, 130); ctx.lineTo(154, 130); ctx.lineTo(142, 110); ctx.closePath(); ctx.fill();
        if (p > 0.35) for (let i = 0; i < 6; i++) { const ph = (T * 1.4 + i / 6) % 1; kit.circle(ctx, 84 + i * 11, 128 - ph * 20, 2 + ph * 2, 'rgba(255,255,255,0.9)', '#7fa9cc', 1); }
        if (p > 0.6) for (let i = 0; i < 3; i++) { const ph = (T * 0.7 + i / 3) % 1; ctx.strokeStyle = `rgba(140,145,155,${0.6 * (1 - ph)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(104 + i * 8, 46 - ph * 30); ctx.quadraticCurveTo(96 + i * 8, 36 - ph * 30, 106 + i * 8, 26 - ph * 30); ctx.stroke(); }
      },
      shadow(p) {
        const on = p > 0.1;
        kit.circle(ctx, 30, 100, 12, on ? '#ffd43b' : '#ddd');
        if (on) { ctx.fillStyle = 'rgba(255,212,59,0.18)'; ctx.beginPath(); ctx.moveTo(30, 100); ctx.lineTo(200, 30); ctx.lineTo(200, 170); ctx.closePath(); ctx.fill(); }
        kit.circle(ctx, 105, 100, 16, '#6c8ebf');
        ctx.fillStyle = '#d9dbe1'; ctx.fillRect(196, 30, 8, 140);
        if (on) { ctx.fillStyle = 'rgba(40,40,50,0.75)'; ctx.fillRect(196, 100 - 16 * 174 / 75, 8, 2 * 16 * 174 / 75); }
      },
    };

    c.view3d(() => ({ sel, p: prog[sel] ?? 0, name: name(sel), i: PHEN.findIndex((q) => q.id === sel) }));
    c.loop((dt, T) => {
      for (const k in prog) prog[k] = Math.min(1, prog[k] + dt / 2.6);
      st.begin();
      PHEN.forEach((ph, i) => {
        const x0 = (i % 4) * TW, y0 = i < 4 ? 0 : TH + 20;
        ctx.save(); ctx.translate(x0, y0);
        ctx.fillStyle = ph.id === sel ? '#eef0ff' : '#fbfbfc'; ctx.fillRect(6, 6, TW - 12, TH);
        ctx.strokeStyle = ph.id === sel ? D.ac : D.rule; ctx.lineWidth = ph.id === sel ? 2 : 1; ctx.strokeRect(6, 6, TW - 12, TH);
        tiles[ph.id](prog[ph.id] ?? 0, T);
        kit.txtWrap(ctx, `${i + 1}. ${ph[c.lang]}`, TW / 2, TH - 12, TW - 24, { size: 12, color: D.mute });
        ctx.restore();
      });
    });
    prog.fall = 0;
  },
});
