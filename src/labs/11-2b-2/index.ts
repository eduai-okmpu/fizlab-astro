/** 11.2B-2 Total internal reflection and the optical fibre: the critical angle on a disc, then the acceptance angle and bends of a fibre. */
import * as kit from '../../kit';
import { FIBRES, RAD, critical, acceptance, acceptanceFrom, refractDeg, fibreWalls, traceFibre, type Piece } from './physics';
import { ray, laser, disc, reflectance, LASER } from '../_lib/C-optics';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Талшық өзегі мен қабығы шекарасындағы толық ішкі шағылудың шекті бұрышын өлшеу, оптикалық талшықтың қабылдау бұрышын анықтау және талшық иілгенде жарықтың қалай жоғалатынын зерттеу.',
    equipment: ['Жартылай өзек, жартылай қабық материалынан жасалған дөңгелек дене және оптикалық шайба', 'Лазер', 'Шыны және пластик оптикалық талшықтар, шыны таяқша', 'Талшықтың шетіндегі фотоқабылдағыш'],
    theory: [
      'Жарық оптикалық тығыз ортадан ($n_1$) тығыздығы аз ортаға ($n_2 < n_1$) өткенде түсу бұрышы шекті бұрыштан $α_0$ үлкен болса, жарық толығымен шағылады. Шекті бұрыш: $$"sin" α_0 = {n_2}/{n_1}$$',
      'Оптикалық талшық — сыну көрсеткіші $n_1$ өзек және одан сәл кіші $n_2$ қабық. Өзектегі сәуле қабыққа шекті бұрыштан үлкен бұрышпен түсіп, мыңдаған рет толық шағылып, талшықпен алысқа жетеді.',
      'Талшықтың шетіне ауадан түскен сәуле өзекте ұсталып қалуы үшін ол талшық осімен $θ_"max"$-тан кіші бұрыш жасауы керек. Қабылдау бұрышы (сандық апертура $NA$): $$"sin" θ_"max" = √{n_1^2 - n_2^2} = n_1 "cos" α_0$$',
      'Талшық қатты иілсе, сыртқы қабырғаға түсу бұрышы кішірейіп, шекті бұрыштан кем болады да, жарық қабыққа шығып кетеді. $NA$ неғұрлым кіші болса, иілу радиусы соғұрлым үлкен болуы керек.',
    ],
    steps: [
      '«Шекті бұрыш» бөлімінде талшық түрін таңдаңыз. Лазерді жылжытып (тінтуірмен немесе жүгірткімен), түсу бұрышын $α$ арттырыңыз. Қабыққа өткен сәуле жоғалатын бұрышты табыңыз.',
      'Шекті бұрышты $α_0$ енгізіп, кестеге жазыңыз. Кестеде $"sin" α_0 = n_2/n_1$ және күтілетін қабылдау бұрышы есептеледі.',
      '«Талшық» бөлімінде түзу талшықты алыңыз. Лазердің бұрышын $θ$ арттырып, жарық талшықтың соңына жетпей қалатын ең үлкен бұрышты $θ_"max"$ тауып, кестеге жазыңыз.',
      'Иілген талшықты таңдаңыз. Иілу радиусын өзгертіп, жарықтың қашан жоғалатынын әр талшық үшін бақылаңыз.',
    ],
    questions: [
      'Неліктен өзек пен қабықтың сыну көрсеткіштері жақын болғанда шекті бұрыш $90°$-қа жақын?',
      'Қай талшықтың қабылдау бұрышы үлкен? Бұл неге пайдалы?',
      'Неліктен талшықты қатты бүгуге болмайды?',
      'Оптикалық талшық қайда қолданылады (интернет, медицинадағы эндоскоп, жарықтандыру)?',
    ],
  },
  en: {
    aim: 'To measure the critical angle of total internal reflection at the boundary between the core and the cladding of a fibre, to find the acceptance angle of an optical fibre and to study how light is lost when the fibre is bent.',
    equipment: ['A round block, half core material and half cladding material, on an optical disc', 'A laser', 'Glass and plastic optical fibres, a glass rod', 'A light detector at the end of the fibre'],
    theory: [
      'When light goes from an optically denser medium ($n_1$) into a less dense one ($n_2 < n_1$) and the angle of incidence is larger than the critical angle $α_0$, all the light is reflected. The critical angle is $$"sin" α_0 = {n_2}/{n_1}$$',
      'An optical fibre is a core of index $n_1$ inside a cladding of slightly smaller index $n_2$. A ray in the core meets the cladding at more than the critical angle, is totally reflected thousands of times and travels far along the fibre.',
      'A ray falling from air on the end of the fibre is trapped in the core only if it makes an angle with the axis smaller than $θ_"max"$. The acceptance angle (numerical aperture $NA$) is $$"sin" θ_"max" = √{n_1^2 - n_2^2} = n_1 "cos" α_0$$',
      'When the fibre is bent sharply, the angle of incidence on the outer wall gets smaller than the critical angle and light leaks into the cladding. The smaller the $NA$, the larger the bend radius must be.',
    ],
    steps: [
      'In the "Critical angle" part choose the fibre type. Move the laser (with the mouse or the slider) to increase the angle of incidence $α$. Find the angle at which the ray going into the cladding disappears.',
      'Enter the critical angle $α_0$ and record it. The table works out $"sin" α_0 = n_2/n_1$ and the expected acceptance angle.',
      'In the "Fibre" part take the straight fibre. Increase the laser angle $θ$ and find the largest angle $θ_"max"$ at which light still reaches the end; record it.',
      'Choose the bent fibre. Change the bend radius and watch when light is lost, for each fibre.',
    ],
    questions: [
      'Why is the critical angle close to $90°$ when the indices of the core and the cladding are close?',
      'Which fibre has the larger acceptance angle? Why is that useful?',
      'Why must a fibre not be bent sharply?',
      'Where are optical fibres used (the internet, endoscopes in medicine, lighting)?',
    ],
  },
};

const W = 900, H = 480, CX = 280, CY = 240, R = 170, LD = R + 40, FX = 130, FY = 110, CW = 24;
type Mode = 'crit' | 'fibre';
type Shape = 'straight' | 'bent';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Өзек пен қабық материалынан жасалған дөңгелек дене және лазер немесе иілген оптикалық талшық', mode: 'Бөлім', modes: { crit: 'Шекті бұрыш', fibre: 'Талшық' }, fib: 'Талшық түрі', a: 'Түсу бұрышы α', shape: 'Талшық пішіні', shapes: { straight: 'Түзу', bent: 'Екі рет иілген' }, th: 'Лазер бұрышы θ', rb: 'Иілу радиусы R/D', ang: 'Өлшенген бұрыш', need: 'Бұрышты градуспен жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Дәл емес. Дұрыс мәні ≈ ${v}°.`, bentRec: 'Бақылау жазылды.', zoom: 'Ұлғайтқыш', core: 'өзек', clad: 'қабық', tir: 'Толық ішкі шағылу!', refr: 'Қабыққа сынған сәуле бар', inside: 'өзекте', refl: 'Шағылу саны', end: (k: number) => `Соңына жетті: ${k} сәуле (3-тен)`, cone: 'қабылдау конусы', det: 'фотоқабылдағыш', kinds: { crit: 'шекті бұрыш α₀', acc: 'қабылдау бұрышы θmax', bent: 'иілген талшық' }, col: { n: '№', f: 'Талшық', k: 'Өлшеу', a: 'Бұрыш, °', s: 'sin', t: 'θmax (есеп), °', ch: 'Тексеру' } },
      { scene: 'A round block of core and cladding material with a laser, or a bent optical fibre', mode: 'Part', modes: { crit: 'Critical angle', fibre: 'Fibre' }, fib: 'Fibre type', a: 'Angle of incidence α', shape: 'Fibre shape', shapes: { straight: 'Straight', bent: 'Bent twice' }, th: 'Laser angle θ', rb: 'Bend radius R/D', ang: 'Measured angle', need: 'Enter the angle in degrees.', ok: 'Correct!', bad: (v: string) => `Too far off. The right value is ≈ ${v}°.`, bentRec: 'Observation recorded.', zoom: 'Magnifier', core: 'core', clad: 'cladding', tir: 'Total internal reflection!', refr: 'A ray goes into the cladding', inside: 'in the core', refl: 'Reflections', end: (k: number) => `Reached the end: ${k} of 3 rays`, cone: 'acceptance cone', det: 'detector', kinds: { crit: 'critical angle α₀', acc: 'acceptance angle θmax', bent: 'bent fibre' }, col: { n: 'No.', f: 'Fibre', k: 'Measurement', a: 'Angle, °', s: 'sin', t: 'θmax (calc.), °', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'crit', fi = 1, a = 50, shape: Shape = 'straight', th = 10, rb = 3;
    const f = () => FIBRES[fi];
    const sync = () => { aS.setDisabled(mode !== 'crit'); shS.setDisabled(mode !== 'fibre'); tS.setDisabled(mode !== 'fibre'); rS.setDisabled(mode !== 'fibre' || shape !== 'bent'); };
    const mS = c.select<Mode>({ label: S.mode, options: (['crit', 'fibre'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'crit', onChange: (v) => { mode = v; sync(); aE.clear(); } });
    const fS = c.select<string>({ label: S.fib, options: FIBRES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '1', onChange: (v) => { fi = Number(v); aE.clear(); } });
    const aS = c.slider({ label: S.a, unit: '°', min: 30, max: 89.5, step: 0.5, value: a, digits: 1, onInput: (v) => { a = v; } });
    const shS = c.select<Shape>({ label: S.shape, options: (['straight', 'bent'] as Shape[]).map((m) => ({ value: m, text: S.shapes[m] })), value: 'straight', onChange: (v) => { shape = v; sync(); } });
    const tS = c.slider({ label: S.th, unit: '°', min: 0, max: 60, step: 0.5, value: th, digits: 1, onInput: (v) => { th = v; } });
    const rS = c.slider({ label: S.rb, unit: '', min: 1, max: 6, step: 0.5, value: rb, digits: 1, onInput: (v) => { rb = v; } });
    const aE = c.entry({ label: S.ang, unit: '°' });
    type Row = { fi: number; k: 'crit' | 'acc' | 'bent'; a: number; ok: boolean | null; note?: string };
    const recB = c.button(c.w.record, () => {
      if (mode === 'fibre' && shape === 'bent') {
        const r = rays();
        table.add({ fi, k: 'bent', a: th, ok: null, note: `R/D = ${c.n(rb, 1)}; ${S.end(r.filter((q) => q.fate === 'end').length)}` });
        c.msg.say(S.bentRec); return;
      }
      const v = aE.read();
      if (v === null || v <= 0 || v > 90) { c.msg.say(S.need); return; }
      const k = mode === 'crit' ? 'crit' : 'acc', tr = k === 'crit' ? critical(f().n1, f().n2) : acceptance(f().n1, f().n2);
      const ok = Math.abs(v - tr) <= 1 + 1e-9 + kit.slack(tr);
      table.add({ fi, k, a: v, ok });
      c.msg.say(ok ? S.ok : S.bad(c.n(tr, 1)));
      c.result({ fibre: f().id, measured: k, angle: v });
    }, 'pri');
    c.panel(c.group('', mS.el, fS.el, aS.el), c.group('', shS.el, tS.el, rS.el), c.group('', aE.el, c.acts(recB)));
    sync();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.f, cell: (r) => FIBRES[r.fi][c.lang] },
      { head: S.col.k, cell: (r) => S.kinds[r.k] + (r.note ? ` (${r.note})` : '') },
      { head: S.col.a, cell: (r) => c.n(r.a, 1) },
      { head: S.col.s, cell: (r) => (r.k === 'bent' ? '—' : c.n(Math.sin(r.a * RAD), 3)) },
      { head: S.col.t, cell: (r) => (r.k === 'crit' ? c.n(acceptanceFrom(r.a, FIBRES[r.fi].n1), 1) : '—') },
      { head: S.col.ch, cell: (r) => (r.ok === null ? '—' : r.ok ? '✓' : '✗') },
    ]);

    const laserAt = (): [number, number] => [CX - Math.sin(a * RAD) * LD, CY - Math.cos(a * RAD) * LD];
    drag(st, (x, y) => mode === 'crit' && Math.hypot(x - laserAt()[0], y - laserAt()[1]) < 40, (x, y) => {
      aS.set(kit.clamp(Math.round((Math.atan2(CX - x, CY - y) / RAD) * 2) / 2, 30, 89.5));
    });

    // ---- part 1: the critical angle on a disc
    const block = () => {
      disc(ctx, CX, CY, R);
      ctx.fillStyle = 'rgba(150,200,235,0.45)'; ctx.beginPath(); ctx.moveTo(CX - R + 20, CY); ctx.arc(CX, CY, R - 20, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(200,225,200,0.45)'; ctx.beginPath(); ctx.moveTo(CX - R + 20, CY); ctx.arc(CX, CY, R - 20, Math.PI, 0, true); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(CX, CY, R - 20, 0, Math.PI * 2); ctx.stroke(); kit.line(ctx, CX - R + 20, CY, CX + R - 20, CY, '#4b7fb8', 1.5);
      const ar = a * RAD, b = refractDeg(a, f().n1, f().n2), Rf = reflectance(f().n1, f().n2, ar), [lx, ly] = laserAt();
      ray(ctx, lx, ly, CX, CY);
      ray(ctx, CX, CY, CX + Math.sin(ar) * (R + 16), CY - Math.cos(ar) * (R + 16), { alpha: Math.max(0.15, Math.min(1, Rf * 2.5)) });
      if (b !== null) ray(ctx, CX, CY, CX + Math.sin(b * RAD) * (R + 16), CY + Math.cos(b * RAD) * (R + 16), { alpha: Math.max(0.12, 1 - Rf) });
      laser(ctx, lx, ly, Math.atan2(Math.cos(ar), Math.sin(ar)));
      return b;
    };
    const part1 = () => {
      const b = block();
      kit.txt(ctx, `${S.core}, n₁ = ${c.n(f().n1, 2)}`, CX - 70, CY - 40, { size: 12, color: '#2c5d8f', bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, `${S.clad}, n₂ = ${c.n(f().n2, 2)}`, CX - 70, CY + 40, { size: 12, color: '#2f6b3a', bg: 'rgba(255,255,255,0.8)' });
      const ar = a * RAD, px = CX - Math.sin(ar) * (R + 8), py = CY - Math.cos(ar) * (R + 8);
      kit.inset(ctx, [px - 26, py - 18, 52, 36], [560, 24, 300, 200], block, `${S.zoom}: α`);
      kit.txt(ctx, `α = ${c.n(a, 1)}°`, 570, 262, { size: 16, align: 'left', weight: 600 });
      if (b === null) kit.txt(ctx, S.tir, 570, 296, { size: 16, align: 'left', weight: 700, color: D.red });
      else kit.txt(ctx, `${S.refr}: β = ${c.n(b, 1)}°`, 570, 296, { size: 13, align: 'left', color: b > 80 ? D.orange : D.ink });
      // how the light divides between the reflected and the refracted ray
      const Rf = b === null ? 1 : reflectance(f().n1, f().n2, a * RAD);
      kit.txt(ctx, c.t('Жарық энергиясының бөлінуі', 'How the light energy divides'), 570, 336, { size: 12, align: 'left', color: D.mute });
      [[c.t('шағылған', 'reflected'), Rf, D.red], [c.t('сынған', 'refracted'), 1 - Rf, D.orange]].forEach(([lbl, v, col], i) => {
        const y = 352 + i * 30;
        kit.box(ctx, 650, y, 200, 18, D.soft, D.rule, 3);
        if ((v as number) > 0.002) kit.box(ctx, 650, y, 200 * (v as number), 18, col as string, null, 3);
        kit.txt(ctx, lbl as string, 644, y + 9, { size: 12, align: 'right' });
        kit.txt(ctx, `${c.n(100 * (v as number), 0)} %`, 856, y + 9, { size: 12, align: 'left' });
      });
    };

    // ---- part 2: the fibre
    const geom = () => {
      const Rp = rb * CW;
      const pieces: Piece[] = shape === 'straight' ? [{ line: 660 }] : [{ line: 120 }, { turn: 90, R: Rp }, { line: 40 }, { turn: -90, R: Rp }, { line: 660 - 120 - 2 * Rp }];
      return fibreWalls([FX, FY], 0, CW, pieces);
    };
    const rays = () => {
      const { walls } = geom(), t1 = Math.asin(Math.sin(th * RAD) / f().n1);
      return [-0.3, 0, 0.3].map((o) => traceFibre(walls, [FX + 0.01, FY + o * CW], [Math.cos(t1), Math.sin(t1)], f().n1, f().n2));
    };
    const part2 = () => {
      const g = geom(), rs = rays(), tm = acceptance(f().n1, f().n2);
      const band = (wd: number, col: string) => { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineJoin = 'round'; ctx.beginPath(); g.axis.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
      band(CW + 20, 'rgba(200,225,200,0.9)'); band(CW, 'rgba(150,200,235,0.75)');
      const [ex, ey] = g.axis[g.axis.length - 1];
      // the acceptance cone and the laser
      if (tm < 90) for (const s of [-1, 1]) kit.line(ctx, FX, FY, FX - 90 * Math.cos(tm * RAD), FY - s * 90 * Math.sin(tm * RAD), D.green, 1.2, [5, 4]);
      kit.txt(ctx, S.cone, FX - 70, FY + 64, { size: 11, color: D.green });
      const lr = th * RAD, lx = FX - 80 * Math.cos(lr), ly = FY - 80 * Math.sin(lr);
      for (const o of [-0.3, 0, 0.3]) ray(ctx, lx, ly + o * CW, FX, FY + o * CW, { mid: false, w: 1.6 });
      laser(ctx, lx, ly, lr);
      let reached = 0, hits = 0;
      for (const r of rs) {
        ctx.strokeStyle = LASER; ctx.lineWidth = 1.4; ctx.globalAlpha = 0.85; ctx.beginPath(); r.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.globalAlpha = 1;
        const last = r.pts[r.pts.length - 1];
        if (r.fate === 'escape' && r.out) kit.arrow(ctx, last[0], last[1], last[0] + r.out[0] * 40, last[1] + r.out[1] * 40, LASER, 1.4, 7);
        if (r.fate === 'end') reached++;
        hits = Math.max(hits, r.hits);
      }
      // detector at the far end
      kit.box(ctx, ex + 4, ey - 22, 40, 44, '#3d4048', D.ink, 4);
      kit.circle(ctx, ex + 24, ey, 9, reached ? `rgba(224,50,43,${0.35 + 0.65 * reached / 3})` : '#6f7580', null);
      kit.txt(ctx, S.det, ex + 24, ey + 36, { size: 11, color: D.mute });
      const t1 = Math.asin(Math.sin(th * RAD) / f().n1) / RAD;
      [`θ = ${c.n(th, 1)}°, ${S.inside}: ${c.n(t1, 1)}°`, `θmax = ? (NA)`, `α₀ = ${c.n(critical(f().n1, f().n2), 1)}°`, `${S.refl}: ${hits}`, S.end(reached)].forEach((s, i) => {
        if (i !== 1) kit.txt(ctx, s, 20, 330 + i * 26, { size: 13, align: 'left', weight: i === 4 ? 700 : 400, color: i === 4 ? (reached ? D.green : D.red) : D.ink });
      });
      kit.txt(ctx, `${S.core}: n₁ = ${c.n(f().n1, 2)}, ${S.clad}: n₂ = ${c.n(f().n2, 2)}`, 20, 356, { size: 12, align: 'left', color: D.mute });
    };

    c.view3d(() => ({ mode, f: f(), a, shape, th, rb }));
    c.loop(() => { st.begin(); if (mode === 'crit') part1(); else part2(); });
    c.msg.say(c.t('Лазерді жылжытып, қабыққа өткен сәуле жоғалатын шекті бұрышты табыңыз.', 'Move the laser and find the critical angle at which the ray into the cladding disappears.'));
  },
});
