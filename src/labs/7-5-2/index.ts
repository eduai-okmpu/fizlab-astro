/** 7.5-2 Sliding friction: pull a block at a steady speed with a spring balance. */
import * as kit from '../../kit';
import { SURFACES, normalForce, friction, startPull, coefficient } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Сырғанау үйкеліс күші неге тәуелді екенін зерттеу: денені беткі жаққа басатын күшке, беттердің түріне және жанасу ауданына.',
    equipment: ['Ағаш білеуше ($200$ г)', 'Әрқайсысы $100$ г жүктер', 'Динамометр ($5$ Н)', 'Әртүрлі беттер: ағаш, шыны, линолеум, зімпара қағазы'],
    theory: [
      'Бір дене екінші дененің бетімен сырғанағанда қозғалысқа кедергі жасайтын күш пайда болады: сырғанау үйкеліс күші.',
      'Білеуше тұрақты жылдамдықпен тартылса, динамометрдің көрсетуі үйкеліс күшіне тең. Үйкеліс күші басу күшіне тура пропорционал: $$F_"үйк" = μN$$ мұндағы $N = mg$, ал $μ$ — үйкеліс коэффициенті.',
      'Қозғалысты бастау үшін сәл үлкенірек күш керек: бұл тыныштық үйкелісі.',
    ],
    steps: [
      'Бетті таңдаңыз. «Тарту» батырмасын басып, білеуше бірқалыпты сырғанаған кездегі динамометр көрсетуін оқыңыз.',
      'Үйкеліс күшін жазыңыз. Кестеде $N$ мен $$μ = F/N$$ есептеледі.',
      'Жүктерді қосып (1, 2, 3), өлшеуді қайталаңыз. График $F(N)$ сызылады.',
      'Білеушені жіңішке қырына қойып тартыңыз. Сосын басқа бетпен қайталаңыз.',
    ],
    questions: [
      'Басу күші өскенде үйкеліс күші қалай өзгерді? График қандай?',
      'Жанасу ауданы үйкеліс күшіне әсер ете ме?',
      'Қай беттің үйкеліс коэффициенті ең үлкен? Мұны тұрмыста қайда пайдаланады?',
    ],
  },
  en: {
    aim: 'To find what the force of sliding friction depends on: the force pressing the bodies together, the kind of surfaces and the contact area.',
    equipment: ['A wooden block ($200$ g)', '$100$ g masses', 'A spring balance ($5$ N)', 'Different surfaces: wood, glass, linoleum, sandpaper'],
    theory: [
      'When one body slides over another, a force opposes the motion: the force of sliding friction.',
      'If the block is pulled at a steady speed, the spring balance reads the friction force. Friction is directly proportional to the force pressing the block on the surface: $$F_"fr" = μN$$ where $N = mg$ and $μ$ is the coefficient of friction.',
      'A slightly larger force is needed to start the block moving: this is static friction.',
    ],
    steps: [
      'Choose a surface. Press "Pull" and read the spring balance while the block slides steadily.',
      'Enter the friction force. The table works out $N$ and $$μ = F/N$$',
      'Add masses (1, 2, 3) and repeat. The $F(N)$ graph is drawn.',
      'Turn the block onto its narrow side and pull again. Then repeat with another surface.',
    ],
    questions: [
      'How did the friction force change as the pressing force grew? What does the graph look like?',
      'Does the contact area affect the friction force?',
      'Which surface has the largest coefficient of friction? Where is this used in everyday life?',
    ],
  },
};

const W = 900, H = 340, MAX = 5, PXN = 60; // spring-balance scale, px per newton

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Беттің үстіндегі білеуше, оған жүктер және динамометр', surf: 'Бет', load: 'Қосымша жүктер', face: 'Білеушенің қыры', wide: 'кең қыры', narrow: 'жіңішке қыры', pull: 'Тарту', F: 'Үйкеліс күші F', need: 'Білеуше бірқалыпты сырғанағанда көрсетуді жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. F = ${v} Н.`, col: { n: '№', s: 'Бет', f: 'Қыры', m: 'm, г', N: 'N, Н', F: 'F, Н', mu: 'μ', ch: 'Тексеру' }, chart: 'Үйкеліс күшінің басу күшіне тәуелділігі', zoom: 'Ұлғайтқыш', start: 'Қозғалыс басталды: тыныштық үйкелісі сырғанау үйкелісінен сәл үлкен.' },
      { scene: 'A block with masses on a surface and a spring balance', surf: 'Surface', load: 'Extra masses', face: 'Side of the block', wide: 'wide side', narrow: 'narrow side', pull: 'Pull', F: 'Friction force F', need: 'Enter the reading while the block slides steadily.', ok: 'Correct!', bad: (v: string) => `Wrong. F = ${v} N.`, col: { n: 'No.', s: 'Surface', f: 'Side', m: 'm, g', N: 'N, N', F: 'F, N', mu: 'μ', ch: 'Check' }, chart: 'Friction force against pressing force', zoom: 'Magnifier', start: 'The block started to move: static friction is a little larger than sliding friction.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, k = 0, narrow = false, phase = 0, t = 0, pos = 0, Fshow = 0;
    const m = () => 200 + 100 * k;
    const Fk = () => friction(SURFACES[si].mu, normalForce(m()));
    const reset = () => { phase = 0; t = 0; pos = 0; fE.clear(); };
    const sS = c.select<string>({ label: S.surf, options: SURFACES.map((s, i) => ({ value: String(i), text: s[c.lang] })), value: '0', onChange: (v) => { si = Number(v); reset(); } });
    const kS = c.slider({ label: S.load, min: 0, max: 3, step: 1, value: 0, onInput: (v) => { k = v; reset(); } });
    const fS = c.select<string>({ label: S.face, options: [{ value: 'w', text: S.wide }, { value: 'n', text: S.narrow }], value: 'w', onChange: (v) => { narrow = v === 'n'; reset(); } });
    const pB = c.button(S.pull, () => { reset(); phase = 1; });
    const fE = c.entry({ label: S.F, unit: c.t('Н', 'N') });
    type Row = { s: number; n: boolean; m: number; F: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = fE.read();
      if (a === null || phase < 2) { c.msg.say(S.need); return; }
      const F = Fk(), ok = Math.abs(a - F) <= 0.06 + kit.slack(F);
      table.add({ s: si, n: narrow, m: m(), F: a, ok });
      const pts = series[si].points; pts.push([normalForce(m()), a]); pts.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(F, 2)));
      c.result({ surface: SURFACES[si].id, m_g: m(), F: a });
    }, 'pri');
    c.panel(c.group('', sS.el, kS.el, fS.el, c.acts(pB)), c.group('', fE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SURFACES[r.s][c.lang] },
      { head: S.col.f, cell: (r) => (r.n ? S.narrow : S.wide) },
      { head: S.col.m, cell: (r) => c.n(r.m, 0) },
      { head: S.col.N, cell: (r) => c.n(normalForce(r.m), 2) },
      { head: S.col.F, cell: (r) => c.n(r.F, 2) },
      { head: S.col.mu, cell: (r) => c.n(coefficient(r.F, normalForce(r.m)), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'N, ' + c.t('Н', 'N'), yLabel: 'F, ' + c.t('Н', 'N'), x: [0, 5], y: [0, 3.5], legend: true });
    const series = SURFACES.map((s, i) => chart.add({ name: s[c.lang], color: ['#a0522d', '#2f6fdf', '#2b8a3e', '#7c4dff'][i], points: [], dots: true }));

    // horizontal spring balance: body from x0, hook at the right end pulled to the right
    const balance = (x0: number, y: number, F: number) => {
      const len = MAX * PXN;
      kit.box(ctx, x0, y - 16, len + 40, 32, '#f2f3f6', D.line, 6);
      ctx.fillStyle = '#fff'; ctx.fillRect(x0 + 14, y - 10, len + 8, 14);
      kit.scale(ctx, { x: x0 + 18, y: y + 4, from: 0, to: MAX, px: PXN, minor: 0.1, major: 1, side: 1, tick: 9, size: 10 });
      const xp = x0 + 18 + Math.min(F, MAX) * PXN;
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(xp, y + 10); ctx.lineTo(xp - 5, y + 16); ctx.lineTo(xp + 5, y + 16); ctx.closePath(); ctx.fill();
      kit.line(ctx, xp, y + 4, xp, y + 10, D.red, 2);
      kit.txt(ctx, c.t('Н', 'N'), x0 + len + 30, y + 8, { size: 10, color: D.mute });
    };

    c.view3d(() => ({ s: SURFACES[si], k, narrow, phase, pos, F: Fshow, m: m() }));
    c.loop((dt) => {
      if (phase === 1) { t += dt; if (t > 1.2) { phase = 2; c.msg.say(S.start); } }
      if (phase === 2) pos = Math.min(pos + dt * 40, 180);
      const target = phase === 0 ? 0 : phase === 1 ? Math.min(t / 0.9, 1) * startPull(SURFACES[si].mu, normalForce(m())) : Fk();
      Fshow += (target - Fshow) * Math.min(1, dt * (phase === 2 ? 4 : 10));
      st.begin();
      const s = SURFACES[si], TY = 250;
      kit.box(ctx, 20, TY, W - 40, 24, s.color, D.line, 2);
      if (s.id === 'sand') for (let i = 0; i < 160; i++) { ctx.fillStyle = 'rgba(80,60,30,0.35)'; ctx.fillRect(24 + ((i * 53) % (W - 48)), TY + 3 + ((i * 7) % 18), 2, 2); }
      const bw = narrow ? 70 : 130, bh = narrow ? 70 : 40, bx = 60 + pos;
      kit.box(ctx, bx, TY - bh, bw, bh, '#c8964f', D.woodDark, 3);
      for (let i = 0; i < k; i++) kit.box(ctx, bx + bw / 2 - 22, TY - bh - 14 * (i + 1), 44, 13, '#9aa1ad', D.metalDark, 2);
      // thread to the balance
      const by = TY - bh / 2, bal = bx + bw + 30;
      kit.line(ctx, bx + bw, by, bal, by, '#555', 1.5);
      balance(bal, by, Fshow);
      kit.arrow(ctx, bal + MAX * PXN + 50, by, bal + MAX * PXN + 90, by, D.ac, 2.5);
      if (phase === 2) {
        kit.arrow(ctx, bx + bw / 2, TY + 4, bx + bw / 2 - 60 * Fshow, TY + 4, D.red, 2.5);
        kit.txt(ctx, c.t('Fүйк', 'Ffr'), bx + bw / 2 - 30, TY + 16, { size: 12, color: D.red });
        const xp = bal + 18 + Math.min(Fshow, MAX) * PXN;
        kit.inset(ctx, [xp - 40, by - 14, 80, 34], [560, 20, 300, 128], () => balance(bal, by, Fshow), S.zoom);
      }
      kit.txt(ctx, `m = ${m()} ${c.t('г', 'g')}   N = mg = ${c.n(normalForce(m()), 2)} ${c.t('Н', 'N')}`, 20, 30, { align: 'left', size: 14, weight: 600 });
    });
    c.msg.say(c.t('Бетті таңдап, «Тарту» батырмасын басыңыз.', 'Choose a surface and press "Pull".'));
  },
});
