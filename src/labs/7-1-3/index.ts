/** 7.1-3 Safety rules: find the eight hazards on a lab bench. */
import * as kit from '../../kit';
import { SPOTS, hit, HAZARDS, type Spot } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Физика кабинетіндегі қауіпсіздік ережелерін біліп, оларды бұзатын жағдайларды тани білу.',
    equipment: ['Физика кабинетінің суреті', 'Қауіпсіздік ережелері'],
    theory: [
      'Физика кабинетінде электр тогы, қыздырғыш құралдар және шыны ыдыстар қолданылады. Сондықтан жұмысты тек мұғалімнің рұқсатымен бастайды.',
      'Жұмыс орны таза және ретті болуы керек. Құралдың ақауын байқасаңыз, оны пайдаланбай, бірден мұғалімге хабарлайсыз.',
    ],
    steps: [
      'Суретті мұқият қараңыз: онда қауіпсіздік ережесі бұзылған 8 жағдай бар.',
      'Қауіпті жерді тапқанда, оны басыңыз. Кестеге қауіп пен ереже жазылады.',
      'Абайлаңыз: суретте қауіпсіз заттар да бар.',
      'Сегіз қауіптің бәрін тауып, қорытынды жасаңыз.',
    ],
    questions: [
      'Неге электр құралдарына ылғал қолмен тиюге болмайды?',
      'Спиртовканы қалай дұрыс сөндіреді?',
      'Жұмыс кезінде құрал сынса, не істеу керек?',
    ],
  },
  en: {
    aim: 'To know the safety rules of the physics lab and to recognise situations that break them.',
    equipment: ['A picture of the physics lab', 'The lab safety rules'],
    theory: [
      'The physics lab uses electric current, heaters and glassware, so work starts only with the teacher’s permission.',
      'Keep your workplace clean and tidy. If you notice that equipment is damaged, do not use it and tell the teacher at once.',
    ],
    steps: [
      'Look carefully at the picture: it shows 8 situations that break a safety rule.',
      'Click each hazard you find. The hazard and the rule go into the table.',
      'Careful: there are safe things in the picture too.',
      'Find all eight hazards and write your conclusion.',
    ],
    questions: [
      'Why must you not touch electrical equipment with wet hands?',
      'How do you put out a spirit lamp correctly?',
      'What should you do if equipment breaks during the work?',
    ],
  },
};

const W = 900, H = 440;

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Физика кабинеті: зертхана үстелі, қабырға, еден', found: (a: number) => `Табылған қауіп: ${a} / ${HAZARDS}.`, safe: 'Бұл қауіп емес.', all: 'Бәрі табылды! Енді ережелерді қайталап, қорытынды жазыңыз.', start: 'Суреттен қауіпті жерлерді тауып, басыңыз.', col: { n: '№', what: 'Қауіп', rule: 'Ереже' }, show: 'Жауаптарды көрсету' },
      { scene: 'Physics lab: bench, wall and floor', found: (a: number) => `Hazards found: ${a} of ${HAZARDS}.`, safe: 'This is not a hazard.', all: 'All found! Now go over the rules and write your conclusion.', start: 'Find the hazards in the picture and click them.', col: { n: 'No.', what: 'Hazard', rule: 'Rule' }, show: 'Show the answers' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx;
    const found = new Set<string>();
    let flash: { s: Spot; t: number } | null = null, shown = false;
    const table = c.table<Spot>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.what, cell: (r) => r[c.lang] },
      { head: S.col.rule, cell: (r) => (c.lang === 'kk' ? r.ruleKk : r.ruleEn) },
    ]);
    const showB = c.button(S.show, () => { shown = !shown; });
    c.work.append(c.acts(showB));
    st.canvas.style.cursor = 'crosshair';
    st.canvas.addEventListener('click', (e) => {
      const [x, y] = st.point(e);
      const s = hit(x, y);
      if (s) tap(s);
    });
    function tap(s: Spot) {
      flash = { s, t: 0 };
      if (!s.hazard) { c.msg.say(`${s[c.lang]}. ${S.safe} ${c.lang === 'kk' ? s.ruleKk : s.ruleEn}`); return; }
      if (!found.has(s.id)) { found.add(s.id); table.add(s); c.result({ hazard: s.id }); }
      c.msg.say(found.size === HAZARDS ? S.all : `${s[c.lang]}. ${S.found(found.size)}`);
    }
    c.msg.say(S.start);
    const D = kit.COL;

    function scene(T: number) {
      ctx.fillStyle = '#f4f1ea'; ctx.fillRect(0, 0, W, 300);
      ctx.fillStyle = '#e6e1d6'; ctx.fillRect(0, 300, W, H - 300);
      // window
      kit.box(ctx, 300, 40, 180, 120, '#dceaf7', D.line, 2); kit.line(ctx, 390, 40, 390, 160, D.line, 2);
      // bench
      kit.box(ctx, 30, 292, 840, 16, '#b08a5a', D.woodDark, 2);
      ctx.fillStyle = '#9b7a4f'; ctx.fillRect(60, 308, 16, 110); ctx.fillRect(824, 308, 16, 110);
      // socket with water drops and wet hand
      kit.box(ctx, 70, 150, 44, 44, '#fff'); kit.circle(ctx, 84, 172, 4, D.line, null); kit.circle(ctx, 100, 172, 4, D.line, null);
      ctx.fillStyle = '#f0c8a8'; ctx.beginPath(); ctx.ellipse(132, 196, 26, 14, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#c49a7a'; ctx.stroke();
      for (let i = 0; i < 3; i++) { const y = 210 + ((T * 40 + i * 13) % 40); ctx.fillStyle = 'rgba(76,139,245,0.8)'; ctx.beginPath(); ctx.ellipse(122 + i * 9, y, 2.5, 4, 0, 0, Math.PI * 2); ctx.fill(); }
      // wire from socket to lamp, frayed
      ctx.strokeStyle = '#333'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(92, 194); ctx.quadraticCurveTo(110, 286, 160, 288); ctx.lineTo(240, 288); ctx.stroke();
      ctx.strokeStyle = '#c87533'; ctx.lineWidth = 1.5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(168, 288); ctx.lineTo(172 + i * 2, 280 + (i % 2) * 14); ctx.stroke(); }
      kit.box(ctx, 236, 272, 30, 18, '#555'); kit.line(ctx, 251, 272, 251, 236, '#555', 3); kit.circle(ctx, 251, 228, 12, '#ffe8a3');
      // spirit lamp
      kit.box(ctx, 300, 262, 36, 28, 'rgba(200,215,235,0.8)'); kit.box(ctx, 312, 254, 12, 8, '#999');
      ctx.fillStyle = `rgba(255,${150 + 40 * Math.sin(T * 8)},40,0.9)`; ctx.beginPath(); ctx.ellipse(318, 242, 6, 13 + 2 * Math.sin(T * 11), 0, 0, Math.PI * 2); ctx.fill();
      // test tube in holder, heated, pointing at a student
      ctx.save(); ctx.translate(410, 236); ctx.rotate(-0.35);
      kit.box(ctx, -40, -7, 80, 14, 'rgba(210,225,240,0.9)', D.glass, 7);
      ctx.fillStyle = 'rgba(214,69,53,0.6)'; ctx.fillRect(-38, -5, 30, 10);
      kit.line(ctx, -10, 7, -60, 50, '#7a5c3a', 4);
      ctx.restore();
      ctx.strokeStyle = 'rgba(214,69,53,0.6)'; ctx.lineWidth = 2; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(450, 222); ctx.lineTo(486, 200); ctx.stroke(); ctx.setLineDash([]);
      // student (simple)
      kit.circle(ctx, 520, 188, 20, '#f0c8a8'); ctx.fillStyle = '#4a6fa5'; ctx.beginPath(); ctx.roundRect(494, 210, 52, 82, 10); ctx.fill();
      // goggles (safe)
      ctx.strokeStyle = '#2f8a4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(500, 282, 9, 6, 0, 0, Math.PI * 2); ctx.ellipse(520, 282, 9, 6, 0, 0, Math.PI * 2); ctx.stroke();
      // broken glass
      ctx.fillStyle = 'rgba(200,215,235,0.95)'; ctx.strokeStyle = D.glass; ctx.lineWidth = 1;
      for (const [x, y, s] of [[572, 286, 10], [590, 282, 14], [604, 287, 8], [582, 276, 7]]) { ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s, y + 4); ctx.lineTo(x - s * 0.7, y + 5); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      // food
      kit.circle(ctx, 694, 278, 12, '#d9473b'); kit.line(ctx, 694, 266, 697, 258, '#5a3d1e', 2);
      kit.box(ctx, 712, 256, 20, 34, '#f2f3f6'); ctx.fillStyle = '#7a4a2a'; ctx.fillRect(714, 262, 16, 8);
      // first-aid kit (safe), extinguisher (safe)
      kit.box(ctx, 626, 100, 50, 40, '#fff'); ctx.fillStyle = '#2f8a4a'; ctx.fillRect(646, 106, 10, 28); ctx.fillRect(637, 115, 28, 10);
      kit.box(ctx, 778, 118, 24, 66, '#d64535'); kit.box(ctx, 782, 108, 16, 12, '#333');
      // beaker on the edge
      ctx.save(); ctx.translate(846, 270); ctx.rotate(0.12);
      ctx.fillStyle = 'rgba(126,186,236,0.7)'; ctx.fillRect(-12, -6, 24, 18); kit.box(ctx, -13, -22, 26, 34, 'rgba(255,255,255,0.3)', D.glass, 2);
      ctx.restore();
      // bag in the aisle
      kit.box(ctx, 440, 372, 62, 40, '#6d4c8f', '#4a3463', 8); ctx.strokeStyle = '#4a3463'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(471, 372, 16, Math.PI, 0); ctx.stroke();
    }

    c.view3d(() => ({ found: [...found], shown, n: HAZARDS, last: flash?.s[c.lang] ?? '', tap: (id: string) => tap(SPOTS.find((q) => q.id === id)!) }));
    c.loop((dt, T) => {
      st.begin();
      scene(T);
      for (const s of SPOTS) {
        if (found.has(s.id) || (shown && s.hazard)) {
          ctx.strokeStyle = found.has(s.id) ? D.green : D.red; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
        }
      }
      if (flash) {
        flash.t += dt;
        const a = Math.max(0, 1 - flash.t / 0.8);
        ctx.strokeStyle = flash.s.hazard ? `rgba(47,138,74,${a})` : `rgba(98,101,111,${a})`; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(flash.s.x, flash.s.y, flash.s.r + 10 * (1 - a), 0, Math.PI * 2); ctx.stroke();
        if (!a) flash = null;
      }
      kit.txt(ctx, S.found(found.size), 16, 20, { align: 'left', size: 14, weight: 600, bg: 'rgba(255,255,255,0.8)' });
    });
  },
});
