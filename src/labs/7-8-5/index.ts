/** 7.8-5 Forms of energy and how they change: name each stage of a chain and find its efficiency. */
import * as kit from '../../kit';
import { CHAINS, FORMS, efficiency, score, type Form } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Энергияның түрлерін және олардың бір-біріне айналуын анықтау, энергия тізбегінің пайдалы әсер коэффициентін есептеу.',
    equipment: ['Энергия түрлену тізбектерінің модельдері', 'Энергия есептегіштері'],
    theory: [
      'Энергия жоқтан пайда болмайды және жоғалмайды, тек бір түрден екінші түрге айналады.',
      'Механикалық энергия — потенциалдық (көтерілген дене, деформацияланған серіппе) және кинетикалық (қозғалыстағы дене). Сонымен қатар электр, химиялық, ішкі (жылу), жарық және дыбыс энергиясы бар.',
      'Әр түрленуде энергияның бір бөлігі пайдасыз жылуға айналады. Пайдалы әсер коэффициенті: $$η = {E_"пайд"}/{E_"толық"} · 100 "%"$$',
    ],
    steps: [
      'Тізбекті таңдап, «Іске қосу» батырмасын басыңыз. Энергияның қалай берілетінін бақылаңыз.',
      'Әр кезеңдегі энергия түрін тізімнен таңдап, «Тексеру» батырмасын басыңыз.',
      'Есептегіштерден толық және пайдалы энергияны оқып, ПӘК-ті $η$ пайызбен есептеп жазыңыз.',
      'Барлық тізбекті орындаңыз. Қай тізбектің ПӘК-і ең жоғары?',
    ],
    questions: [
      'Барлық тізбекте энергия қандай пайдасыз түрге айналады?',
      'Неге ешбір құрылғының ПӘК-і $100 %$-ке жетпейді?',
      'Үйіңіздегі бір құрылғының энергия тізбегін құрастырыңыз.',
    ],
  },
  en: {
    aim: 'To name forms of energy and how they change into each other, and to work out the efficiency of an energy chain.',
    equipment: ['Models of energy chains', 'Energy meters'],
    theory: [
      'Energy is never created or destroyed. It only changes from one form to another.',
      'Mechanical energy is potential (a raised body, a stretched spring) or kinetic (a moving body). There is also electrical, chemical, internal (thermal), light and sound energy.',
      'At every change, part of the energy turns into wasted heat. Efficiency is $$η = {E_"useful"}/{E_"total"} · 100 "%"$$',
    ],
    steps: [
      'Choose a chain and press "Run". Watch how the energy is passed on.',
      'Choose the form of energy at each stage from the list and press "Check".',
      'Read the total and useful energy on the meters, work out the efficiency $η$ in per cent and enter it.',
      'Do every chain. Which chain has the highest efficiency?',
    ],
    questions: [
      'In every chain, what wasted form does some of the energy turn into?',
      'Why is no device ever $100 %$ efficient?',
      'Draw the energy chain of one device in your home.',
    ],
  },
};

const W = 900, H = 330;

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      {
        scene: 'Энергия түрлену тізбегі', chain: 'Тізбек', run: 'Іске қосу', check: 'Тексеру', stage: (i: number) => `${i}-кезең`, pick: '— таңдаңыз —', eta: 'ПӘК η', need: 'Алдымен тізбекті іске қосып, ПӘК-ті жазыңыз.',
        right: (n: number, of: number) => `${of} кезеңнің ${n}-і дұрыс.`, all: 'Барлық кезең дұрыс!', ok: 'Дұрыс!', bad: (v: string) => `Қате. η = ${v} %.`,
        chains: { hydro: 'Су электр станциясы', solar: 'Күн батареясы', car: 'Автомобиль', bow: 'Садақ', kettle: 'Ысқырығы бар шәйнек' },
        things: { dam: 'Бөгеттегі су', turbine: 'Турбина', generator: 'Генератор', lamp: 'Шам', sun: 'Күн', panel: 'Күн панелі', battery: 'Аккумулятор', fuel: 'Жанармай', engine: 'Қозғалтқыш', wheels: 'Доңғалақтар', bow: 'Керілген садақ', arrow: 'Ұшқан жебе', top: 'Ең биік нүкте', socket: 'Розетка', heater: 'Қыздырғыш', whistle: 'Ысқырық' },
        forms: { grav: 'потенциалдық (биіктік)', elastic: 'потенциалдық (серпімділік)', kinetic: 'кинетикалық', electric: 'электр', chemical: 'химиялық', thermal: 'ішкі (жылу)', light: 'жарық', sound: 'дыбыс' },
        inM: 'Берілген энергия', outM: 'Пайдалы энергия', waste: 'жылуға шығын',
        col: { n: '№', c: 'Тізбек', s: 'Дұрыс кезең', in: 'Eтолық, Дж', u: 'Eпайд, Дж', e: 'η, %', ch: 'Тексеру' },
      },
      {
        scene: 'An energy chain', chain: 'Chain', run: 'Run', check: 'Check', stage: (i: number) => `Stage ${i}`, pick: '— choose —', eta: 'Efficiency η', need: 'First run the chain, then enter the efficiency.',
        right: (n: number, of: number) => `${n} of ${of} stages are right.`, all: 'Every stage is right!', ok: 'Correct!', bad: (v: string) => `Wrong. η = ${v} %.`,
        chains: { hydro: 'Hydroelectric station', solar: 'Solar charger', car: 'Car', bow: 'Bow and arrow', kettle: 'Whistling kettle' },
        things: { dam: 'Water behind a dam', turbine: 'Turbine', generator: 'Generator', lamp: 'Lamp', sun: 'Sun', panel: 'Solar panel', battery: 'Battery', fuel: 'Fuel', engine: 'Engine', wheels: 'Wheels', bow: 'Drawn bow', arrow: 'Flying arrow', top: 'Highest point', socket: 'Socket', heater: 'Heater', whistle: 'Whistle' },
        forms: { grav: 'potential (height)', elastic: 'potential (elastic)', kinetic: 'kinetic', electric: 'electrical', chemical: 'chemical', thermal: 'internal (heat)', light: 'light', sound: 'sound' },
        inM: 'Energy in', outM: 'Useful energy', waste: 'wasted as heat',
        col: { n: 'No.', c: 'Chain', s: 'Stages right', in: 'E total, J', u: 'E useful, J', e: 'η, %', ch: 'Check' },
      },
    );
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 0, t = 0, ran = false, checked: boolean[] | null = null, right = 0;
    const chain = () => CHAINS[ci];
    const answers: (Form | '')[] = ['', '', '', ''];
    const reset = () => { t = 0; ran = false; checked = null; right = 0; answers.fill(''); eE.clear(); for (const s of sels) s.el.querySelector('select')!.value = ''; show(); };
    const cSel = c.select<string>({ label: T.chain, options: CHAINS.map((ch, i) => ({ value: String(i), text: T.chains[ch.key as keyof typeof T.chains] })), value: '0', onChange: (v) => { ci = Number(v); reset(); } });
    const sels = [0, 1, 2, 3].map((i) => c.select<string>({ label: T.stage(i + 1), options: [{ value: '', text: T.pick }, ...FORMS.map((f) => ({ value: f, text: T.forms[f] }))], value: '', onChange: (v) => { answers[i] = v as Form | ''; checked = null; } }));
    const show = () => sels.forEach((s, i) => { s.el.style.display = i < chain().stages.length ? '' : 'none'; });
    const rB = c.button(T.run, () => { t = 0; ran = true; });
    const kB = c.button(T.check, () => {
      const ch = chain();
      checked = ch.stages.map((s, i) => answers[i] === s.form);
      right = score(ch, answers);
      c.msg.say(right === ch.stages.length ? T.all : T.right(right, ch.stages.length));
    });
    const eE = c.entry({ label: T.eta, unit: '%' });
    type Row = { c: number; r: number; e: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = eE.read();
      if (a === null || !ran) { c.msg.say(T.need); return; }
      const e = efficiency(chain().usefulJ, chain().inJ), ok = Math.abs(a - e) <= 1 + kit.slack(e);
      table.add({ c: ci, r: score(chain(), answers), e: a, ok });
      c.msg.say(ok ? T.ok : T.bad(c.n(e, 0)));
      c.result({ chain: chain().key, stagesRight: score(chain(), answers), eta: a });
    }, 'pri');
    c.panel(c.group('', cSel.el, c.acts(rB)), c.group('', ...sels.map((s) => s.el), c.acts(kB)), c.group('', eE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.c, cell: (r) => T.chains[CHAINS[r.c].key as keyof typeof T.chains] },
      { head: T.col.s, cell: (r) => `${r.r} / ${CHAINS[r.c].stages.length}` },
      { head: T.col.in, cell: (r) => c.n(CHAINS[r.c].inJ, 0) },
      { head: T.col.u, cell: (r) => c.n(CHAINS[r.c].usefulJ, 0) },
      { head: T.col.e, cell: (r) => c.n(r.e, 0) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    show();

    c.view3d(() => ({ ch: chain(), t, ran, checked, name: T.chains[chain().key as keyof typeof T.chains], things: chain().stages.map((q) => (T.things as Record<string, string>)[q.thing]) }));
    c.loop((dt) => {
      if (ran) t += dt;
      st.begin();
      const ch = chain(), n = ch.stages.length, bw = 160, gap = (W - 40 - n * bw) / (n - 1);
      ch.stages.forEach((s, i) => {
        const x = 20 + i * (bw + gap), y = 60;
        const lit = ran && t > i * 0.8;
        const ok = checked ? checked[i] : null;
        kit.box(ctx, x, y, bw, 90, lit ? '#fff9db' : '#f8f9fa', ok === null ? D.line : ok ? '#2b8a3e' : '#c92a2a', 8);
        kit.txt(ctx, T.things[s.thing as keyof typeof T.things], x + bw / 2, y + 26, { size: 14, weight: 600 });
        kit.txt(ctx, `${i + 1}`, x + 14, y + 14, { size: 11, color: D.mute });
        if (ok !== null) kit.txt(ctx, ok ? '✓' : '✗', x + bw - 14, y + 14, { size: 14, color: ok ? '#2b8a3e' : '#c92a2a', weight: 700 });
        if (ok) kit.txt(ctx, T.forms[s.form], x + bw / 2, y + 60, { size: 12, color: '#2b8a3e' });
        if (i < n - 1) {
          const ax = x + bw + 6, bx = x + bw + gap - 6, f = ran ? Math.min(1, Math.max(0, t - i * 0.8 - 0.3) / 0.5) : 0;
          kit.arrow(ctx, ax, y + 45, ax + (bx - ax) * Math.max(0.15, f), y + 45, f > 0 ? D.ac : '#ced4da', 3);
          if (f >= 1) { kit.arrow(ctx, (ax + bx) / 2, y + 50, (ax + bx) / 2, y + 80, '#fa5252', 1.5, 6); kit.txt(ctx, T.waste, (ax + bx) / 2, y + 92, { size: 10, color: '#fa5252' }); }
        }
      });
      if (ran && t > n * 0.8) {
        const meter = (x: number, label: string, v: number) => { kit.box(ctx, x, 220, 260, 70, '#212529', null, 8); kit.txt(ctx, label, x + 130, 238, { size: 11, color: '#adb5bd' }); kit.txt(ctx, `${c.n(v, 0)} ${c.t('Дж', 'J')}`, x + 130, 268, { size: 22, color: '#69db7c', weight: 700 }); };
        meter(140, T.inM, ch.inJ); meter(500, T.outM, ch.usefulJ);
      }
    });
    c.msg.say(c.t('Тізбекті таңдап, «Іске қосу» батырмасын басыңыз.', 'Choose a chain and press "Run".'));
  },
});
