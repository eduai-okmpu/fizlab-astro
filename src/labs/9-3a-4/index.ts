/** 9.3A-4 Jet propulsion: a rocket in free space throws out its fuel at once or in portions. */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { portions, burst, tsiolkovsky, DRY } from './physics';
import { zoomScale } from '../_lib/QA-M';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Реактивті қозғалысты импульстің сақталу заңы негізінде зерттеу: зымыранның жылдамдығы отынның массасына, газдың шығу жылдамдығына және отынның қалай жанатынына қалай тәуелді екенін анықтау.',
    equipment: ['Ғарыштағы зымыран моделі (құрғақ массасы $1000$ кг)', 'Отын бөліктері', 'Жылдамдық көрсеткіші (км/с)'],
    theory: [
      'Реактивті қозғалыс — дененің бір бөлігі одан белгілі бір жылдамдықпен бөлінгенде пайда болатын қозғалыс. Ұшқанға дейін зымыран мен отынның толық импульсі нөлге тең, сондықтан газ артқа ұшса, зымыран алға қозғалады.',
      'Барлық отын $m$ бір мезетте зымыранға қатысты $u$ жылдамдықпен шықса: $$v = {m u}/{M_0}$$ мұндағы $M_0$ — зымыранның отынмен бірге бастапқы массасы.',
      'Отын біртіндеп жанса, әр бөлік жеңілдеген зымыранды итереді, сондықтан соңғы жылдамдық үлкенірек. Шексіз көп кішкене бөліктер үшін Циолковский формуласы: $$v = u·"ln" {M_0}/M$$ мұндағы $M$ — отын біткеннен кейінгі масса.',
    ],
    steps: [
      'Отынның массасын $m$, газдың шығу жылдамдығын $u$ және отынның неше бөлікпен шығатынын таңдаңыз.',
      '«Ұшыру» батырмасын басыңыз. Отын біткенде жылдамдық көрсеткішінен $v$ мәнін оқып, жазыңыз.',
      'Бір отынды бір бөлікпен және көп бөлікпен шығарып, жылдамдықтарды салыстырыңыз.',
      'Графикте ${v}/u$ шамасының ${m}/{M_0}$ шамасына тәуелділігін қарастырыңыз.',
    ],
    questions: [
      'Неге зымыран вакуумда да қозғала алады?',
      'Отынды бөліктермен шығарғанда жылдамдық неге артады?',
      'Зымыранның жылдамдығын арттырудың қандай жолдары бар?',
      'Табиғаттағы реактивті қозғалысқа мысал келтіріңіз.',
    ],
  },
  en: {
    aim: 'To study jet propulsion using the conservation of momentum: to find how the speed of a rocket depends on the mass of fuel, the exhaust speed and how the fuel is burnt.',
    equipment: ['A model rocket in space (dry mass $1000$ kg)', 'Portions of fuel', 'A speed indicator (km/s)'],
    theory: [
      'Jet propulsion is the motion that appears when part of a body leaves it at some speed. Before launch the total momentum of the rocket and fuel is zero, so when gas flies backwards the rocket moves forwards.',
      'If all the fuel $m$ leaves at once at speed $u$ relative to the rocket: $$v = {m u}/{M_0}$$ where $M_0$ is the starting mass of the rocket with its fuel.',
      'If the fuel burns bit by bit, each portion pushes a lighter rocket, so the final speed is greater. For very many small portions this is Tsiolkovsky’s formula: $$v = u·"ln" {M_0}/M$$ where $M$ is the mass after the fuel has gone.',
    ],
    steps: [
      'Choose the mass of fuel $m$, the exhaust speed $u$ and the number of portions the fuel leaves in.',
      'Press "Launch". When the fuel has gone, read $v$ on the speed indicator and enter it.',
      'Burn the same fuel in one portion and in many portions and compare the speeds.',
      'Look at the graph of ${v}/u$ against ${m}/{M_0}$.',
    ],
    questions: [
      'Why can a rocket move in a vacuum?',
      'Why is the speed greater when the fuel leaves in portions?',
      'How can the speed of a rocket be increased?',
      'Give an example of jet propulsion in nature.',
    ],
  },
};

const W = 900, H = 420, RX = 300, RY = 190, BURN = 3, NS = [1, 2, 5, 10, 100];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Ғарыштағы зымыран, газ бөліктері және жылдамдық көрсеткіші', m: 'Отын массасы m', u: 'Газдың шығу жылдамдығы u', n: 'Отын шығады', ns: (n: number) => (n === 1 ? 'бір мезетте' : n === 100 ? 'біртіндеп (100 бөлік)' : `${n} бөлікпен`), go: 'Ұшыру', back: 'Қайта бастау', v: 'Зымыран жылдамдығы v', need: 'Алдымен зымыранды ұшырып, жылдамдықты жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. v = ${v} км/с.`, zoom: 'Жылдамдық шкаласы (ұлғайтылған)', left: 'Қалған отын бөліктері', mass: 'Масса', speed: 'Жылдамдық', col: { n: '№', m: 'm, кг', u: 'u, км/с', k: 'Бөлік', v: 'v, км/с', b: 'mu/M₀, км/с', t: 'u·ln(M₀/M), км/с', ch: 'Тексеру' }, chart: 'Зымыран жылдамдығының отын үлесіне тәуелділігі', one: 'бір мезетте', many: 'біртіндеп' },
      { scene: 'A rocket in space, portions of gas and a speed indicator', m: 'Fuel mass m', u: 'Exhaust speed u', n: 'Fuel leaves', ns: (n: number) => (n === 1 ? 'all at once' : n === 100 ? 'smoothly (100 portions)' : `in ${n} portions`), go: 'Launch', back: 'Start again', v: 'Rocket speed v', need: 'Launch the rocket first, then enter its speed.', ok: 'Correct!', bad: (v: string) => `Wrong. v = ${v} km/s.`, zoom: 'Speed scale (magnified)', left: 'Fuel portions left', mass: 'Mass', speed: 'Speed', col: { n: 'No.', m: 'm, kg', u: 'u, km/s', k: 'Portions', v: 'v, km/s', b: 'mu/M₀, km/s', t: 'u·ln(M₀/M), km/s', ch: 'Check' }, chart: 'Rocket speed against the share of fuel', one: 'at once', many: 'smoothly' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let m = 2000, u = 3000, n = 1, t = 0, k = 0, v = 0, flying = false, done = false, shift = 0;
    let puffs: { x: number; y: number; r: number; vx: number }[] = [];
    const stars = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * (H - 40), s: 0.4 + Math.random() }));
    const reset = () => { t = 0; k = 0; v = 0; flying = false; done = false; puffs = []; vE.clear(); };
    const mS = c.slider({ label: S.m, unit: c.t('кг', 'kg'), min: 500, max: 4000, step: 250, value: m, onInput: (q) => { m = q; reset(); } });
    const uS = c.slider({ label: S.u, unit: c.t('м/с', 'm/s'), min: 1000, max: 4000, step: 500, value: u, onInput: (q) => { u = q; reset(); } });
    const nSel = c.select<string>({ label: S.n, options: NS.map((q) => ({ value: String(q), text: S.ns(q) })), value: '1', onChange: (q) => { n = Number(q); reset(); } });
    const goB = c.button(S.go, () => { reset(); flying = true; });
    const backB = c.button(S.back, () => reset());
    const vE = c.entry({ label: S.v, unit: c.t('км/с', 'km/s') });
    type Row = { m: number; u: number; n: number; v: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = vE.read();
      if (a === null || !done) { c.msg.say(S.need); return; }
      const vt = portions(DRY + m, m, u, n) / 1000, ok = Math.abs(a - vt) <= 0.05 + 1e-9 + kit.slack(vt);
      table.add({ m, u, n, v: a, ok });
      (n === 1 ? s1 : sN).points.push([m / (DRY + m), (a * 1000) / u]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(vt, 2)));
      c.result({ m, u, portions: n, v_kms: a });
    }, 'pri');
    c.panel(c.group('', mS.el, uS.el, nSel.el, c.acts(goB, backB)), c.group('', vE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.u, cell: (r) => c.n(r.u / 1000, 1) },
      { head: S.col.k, cell: (r) => String(r.n) },
      { head: S.col.v, cell: (r) => c.n(r.v, 2) },
      { head: S.col.b, cell: (r) => c.n(burst(DRY + r.m, r.m, r.u) / 1000, 2) },
      { head: S.col.t, cell: (r) => c.n(tsiolkovsky(DRY + r.m, r.m, r.u) / 1000, 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'm/M₀', yLabel: 'v/u', x: [0, 1], y: [0, 2], legend: true });
    const xs = Array.from({ length: 41 }, (_, i) => (i / 40) * 0.82);
    chart.add({ name: '', color: '#2f6fdf', points: xs.map((x) => [x, x]), dash: [5, 4] });
    chart.add({ name: '', color: '#d9480f', points: xs.map((x) => [x, -Math.log(1 - x)]), dash: [5, 4] });
    const s1 = chart.add({ name: S.one, color: '#2f6fdf', points: [], dots: true });
    const sN = chart.add({ name: S.many, color: '#d9480f', points: [], dots: true });
    chart.draw();

    const PXV = 0.03; // px of star motion per (m/s · s)
    const dialOpts = () => ({ minor: 0.1, major: 1, unit: c.t('км/с', 'km/s'), lang: c.lang });
    const rocket = (fuel: number, flame: boolean) => {
      if (flame) { ctx.fillStyle = 'rgba(240,140,0,0.85)'; ctx.beginPath(); ctx.moveTo(RX - 90, RY - 12); ctx.lineTo(RX - 140, RY); ctx.lineTo(RX - 90, RY + 12); ctx.fill(); }
      kit.box(ctx, RX - 90, RY - 26, 170, 52, '#eef0f4', D.line, 6);
      ctx.fillStyle = '#dfe3ea'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(RX + 80, RY - 26); ctx.quadraticCurveTo(RX + 140, RY - 20, RX + 150, RY); ctx.quadraticCurveTo(RX + 140, RY + 20, RX + 80, RY + 26); ctx.fill(); ctx.stroke();
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(RX - 90, RY + s * 26); ctx.lineTo(RX - 110, RY + s * 46); ctx.lineTo(RX - 60, RY + s * 26); ctx.fillStyle = D.red; ctx.fill(); ctx.stroke(); }
      kit.box(ctx, RX - 70, RY - 14, 120, 28, '#fff', D.mute, 3);
      ctx.fillStyle = '#f2c14e'; ctx.fillRect(RX - 69, RY - 13, 118 * fuel, 26);
      kit.txt(ctx, c.t('отын', 'fuel'), RX - 10, RY, { size: 11, color: D.ink });
      kit.circle(ctx, RX + 100, RY, 9, '#c9e0f7', D.line);
    };
    c.view3d(() => ({ m, u, n, t, k, v, flying, done, shift }));
    c.loop((dt) => {
      if (flying && !done) {
        t += dt;
        const due = n === 1 ? (t > 0.3 ? 1 : 0) : Math.min(n, Math.floor((t / BURN) * n) + 1);
        while (k < due) {
          k++;
          v = portions(DRY + m, (m * k) / n, u, k);
          const r = Math.min(30, 6 + 30 * Math.sqrt(m / n / 4000));
          puffs.push({ x: RX - 100, y: RY + (Math.random() - 0.5) * 10, r, vx: -u * 0.06 });
        }
        if (k >= n && t > (n === 1 ? 0.6 : BURN + 0.3)) done = true;
      }
      shift += v * dt * PXV;
      for (const p of puffs) { p.x += p.vx * dt * 0.4; p.r += dt * 8; }
      puffs = puffs.filter((p) => p.x + p.r > -10);
      st.begin();
      ctx.fillStyle = '#f4f6fb'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
      for (const s of stars) { const x = (((s.x - shift * s.s) % W) + W) % W; kit.circle(ctx, x, s.y, 1.2 + s.s, '#b7bfd0', null); }
      for (const p of puffs) kit.circle(ctx, p.x, p.y, Math.min(p.r, 60), 'rgba(160,165,175,0.35)', null);
      ctx.restore();
      const left = 1 - k / n;
      rocket(left, flying && !done && left > 0);
      kit.arrow(ctx, RX + 160, RY, RX + 160 + Math.min(120, v * 0.02), RY, D.ac, 3);
      E.lcd(ctx, 120, 330, 190, `M = ${c.n(DRY + m * left, 0)} ${c.t('кг', 'kg')}`, { label: S.mass });
      E.lcd(ctx, 120, 390, 190, `u = ${c.n(u, 0)} ${c.t('м/с', 'm/s')}`);
      E.dial(ctx, 730, 140, 110, v / 1000, 7, dialOpts());
      kit.txt(ctx, S.speed, 730, 180, { size: 12, color: D.mute });
      const a = Math.PI + (Math.min(v / 1000, 7.14) / 7) * Math.PI, tx = 730 + 104 * Math.cos(a), ty = 140 + 104 * Math.sin(a);
      zoomScale(ctx, [596, 236, 268, 72], { value: v / 1000, span: 1.4, minor: 0.1, major: 1, every: 0.5, fmt: (q) => c.n(q, 1), unit: c.t('км/с', 'km/s'), label: S.zoom, spot: [tx - 16, ty - 14, 32, 28], min: 0, max: 7, fill: '#fff' });
      kit.txt(ctx, `${S.left}: ${n - k} / ${n}`, 730, 340, { size: 13, weight: 600 });
      kit.txt(ctx, S.ns(n), 730, 362, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Отын мен газ жылдамдығын таңдап, «Ұшыру» батырмасын басыңыз.', 'Choose the fuel and the exhaust speed, then press "Launch".'));
  },
});
