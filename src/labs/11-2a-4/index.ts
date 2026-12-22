/** 11.2A-4 Thin-film interference: Newton's rings under a measuring microscope, and the colours of a draining soap film. */
import * as kit from '../../kit';
import { SOURCES, LENSES, N_SOAP, newton, darkRadius, radiusFrom, film, strengthened, filmThickness, randomR } from './physics';
import { nmRgb, nmColor, whiteMix, rgbCss, type RGB } from '../_lib/M-wave';
import { lcd } from '../_lib/E-waves';
import { drag } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жұқа пленкалардағы жарық интерференциясын зерттеу: Ньютон сақиналарының радиустарын өлшеп, линзаның қисықтық радиусын анықтау және сабын пленкасының түстерін түсіндіру.',
    equipment: ['Жазық-дөңес линза және жазық шыны пластинка', 'Өлшегіш микроскоп (жылжымалы айқас сызықты)', 'Натрий және сынап шамдары, жарық сүзгілері', 'Сымды рамадағы сабын пленкасы'],
    theory: [
      'Жұқа пленканың екі бетінен шағылған толқындар когерентті және интерференцияланады. Пленка қалыңдығы $t$, сыну көрсеткіші $n$ болса, жол айырымы $2nt$; оптикалық тығыз ортадан шағылғанда толқын қосымша $λ/2$-ге кешігеді.',
      'Линза мен пластинка арасындағы ауа қабатының қалыңдығы центрден $r$ қашықтықта $$t = {r^2}/{2R}$$ Шағылған жарықта күңгірт сақиналар $2t = kλ$ шартымен анықталады, сондықтан $k$-ші күңгірт сақинаның радиусы $$r_k = √{kλR}$$',
      'Сақина радиусын өлшеп, линзаның қисықтық радиусын табамыз: $$R = {r_k^2}/{kλ}$$ $r_k^2$-тың $k$-ға тәуелділік графигі — түзу, көлбеулігі $λR$.',
      'Ауадағы сабын пленкасы ($n = 1,33$) шағылған жарықта $2nt = (k + 1/2) λ$ болатын толқындарды күшейтеді. Қалыңдығы әр жерде әртүрлі болғандықтан, ақ жарықта пленка түрлі түсті болады. Өте жұқа пленка ($t ≪ λ$) қара болып көрінеді.',
    ],
    steps: [
      '«Ньютон сақиналары» бөлімінде жарық көзін және линзаны таңдаңыз. Микроскоп көру өрісінде центрі күңгірт сақиналар көрінеді.',
      'Сақина нөмірін $k$ таңдаңыз. Айқас сызықты (сырғытпамен немесе тышқанмен) $k$-ші күңгірт сақинаның сол жағына, сосын оң жағына қойып, санақтарды жазып алыңыз. Радиус $r_k = (x_"оң" - x_"сол")/2$.',
      '$r_k$ мәнін енгізіп, кестеге жазыңыз. Бірнеше $k$ үшін қайталаңыз; кестеде $R$ есептеледі. Белгісіз линзаның радиусын анықтаңыз.',
      '«Сабын пленкасы» бөлімінде пленканың жасын өзгертіп, ақ және монохромат жарықтағы жолақтарды бақылаңыз. Зондты жылжытып, қай толқындар күшейетінін қараңыз.',
    ],
    questions: [
      'Неліктен Ньютон сақиналарының центрі шағылған жарықта күңгірт болады?',
      'Сақиналар центрден алыстаған сайын неге жиілей түседі?',
      'Қызыл жарықта сақиналар жасыл жарықтағыдан үлкен бе, кіші ме? Неге?',
      'Сабын көпіршігінің жоғарғы жағы жарылар алдында неге қараяды?',
    ],
  },
  en: {
    aim: 'To study interference of light in thin films: to measure the radii of Newton’s rings and find the radius of curvature of a lens, and to explain the colours of a soap film.',
    equipment: ['A plano-convex lens and a flat glass plate', 'A measuring microscope with a movable cross-hair', 'Sodium and mercury lamps, colour filters', 'A soap film on a wire frame'],
    theory: [
      'Waves reflected from the two surfaces of a thin film are coherent and interfere. For a film of thickness $t$ and refractive index $n$ the path difference is $2nt$; a wave reflected from an optically denser medium is also delayed by $λ/2$.',
      'The air gap between the lens and the plate at a distance $r$ from the centre is $$t = {r^2}/{2R}$$ In reflected light dark rings satisfy $2t = kλ$, so the radius of the $k$-th dark ring is $$r_k = √{kλR}$$',
      'Measuring a ring radius gives the radius of curvature of the lens: $$R = {r_k^2}/{kλ}$$ The graph of $r_k^2$ against $k$ is a straight line with slope $λR$.',
      'A soap film in air ($n = 1.33$) strengthens in reflection the waves with $2nt = (k + 1/2) λ$. Its thickness differs from place to place, so in white light the film is coloured. A very thin film ($t ≪ λ$) looks black.',
    ],
    steps: [
      'In the "Newton’s rings" part choose a light source and a lens. The microscope shows rings with a dark centre.',
      'Choose the ring number $k$. Put the cross-hair (with the slider or the mouse) on the left side of the $k$-th dark ring, then on the right side, and note both readings. The radius is $r_k = (x_"right" - x_"left")/2$.',
      'Enter $r_k$ and record it. Repeat for several $k$; the table works out $R$. Find the radius of the unknown lens.',
      'In the "Soap film" part change the age of the film and watch the bands in white and in monochromatic light. Move the probe to see which wavelengths are strengthened.',
    ],
    questions: [
      'Why is the centre of Newton’s rings dark in reflected light?',
      'Why do the rings get closer together farther from the centre?',
      'Are the rings larger or smaller in red light than in green light? Why?',
      'Why does the top of a soap bubble turn black just before it bursts?',
    ],
  },
};

const W = 900, H = 480, MX = 640, MY = 235, MR = 195, PX = MR / 4.6, FX = 70, FY = 50, FW = 220, FH = 380;
type Mode = 'rings' | 'film';

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Линза мен пластинка, микроскоптағы Ньютон сақиналары немесе сымды рамадағы сабын пленкасы', mode: 'Бөлім', modes: { rings: 'Ньютон сақиналары', film: 'Сабын пленкасы' }, src: 'Жарық көзі', lens: 'Линза', k: 'Күңгірт сақина нөмірі k', x: 'Айқас сызық орны x', age: 'Пленканың жасы', r: 'Сақина радиусы r(k)', need: 'Сақина радиусын миллиметрмен жазыңыз.', white: 'Ақ жарықта сақиналар түрлі түсті. Өлшеу үшін монохромат жарық көзін таңдаңыз.', filmOnly: 'Бұл бөлімде бақылау жүргізіледі. Өлшеу үшін «Ньютон сақиналары» бөлімін таңдаңыз.', ok: (R: string) => `Дұрыс! R = ${R} м.`, bad: (v: string) => `Алшақ: r ≈ ${v} мм. Айқас сызықты күңгірт сақинаның ортасына қойыңыз.`, mic: 'микроскоп', plate: 'шыны пластинка', probe: 'зонд', spec: 'Шағылған жарықтың спектрі', thick: 'Пленка қалыңдығы', gain: 'Күшейетін толқындар', none: 'жоқ (көрінетін диапазонда)', col: { n: '№', s: 'Жарық көзі', l: 'Линза', k: 'k', r: 'r(k), мм', r2: 'r(k)², мм²', R: 'R, м', ch: 'Тексеру' }, chart: 'r(k)²-тың k-ға тәуелділігі' },
      { scene: 'A lens on a plate and Newton’s rings in a microscope, or a soap film on a wire frame', mode: 'Part', modes: { rings: 'Newton’s rings', film: 'Soap film' }, src: 'Light source', lens: 'Lens', k: 'Dark ring number k', x: 'Cross-hair position x', age: 'Age of the film', r: 'Ring radius r(k)', need: 'Enter the ring radius in millimetres.', white: 'In white light the rings are coloured. Choose a monochromatic source to measure.', filmOnly: 'This part is for observing. Choose "Newton’s rings" to measure.', ok: (R: string) => `Correct! R = ${R} m.`, bad: (v: string) => `Too far off: r ≈ ${v} mm. Put the cross-hair on the middle of the dark ring.`, mic: 'microscope', plate: 'glass plate', probe: 'probe', spec: 'Spectrum of the reflected light', thick: 'Film thickness', gain: 'Strengthened waves', none: 'none (in the visible range)', col: { n: 'No.', s: 'Source', l: 'Lens', k: 'k', r: 'r(k), mm', r2: 'r(k)², mm²', R: 'R, m', ch: 'Check' }, chart: 'r(k)² against k' },
    );
    const mm = c.t('мм', 'mm'), nmU = c.t('нм', 'nm');
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    const hiddenR = randomR();
    let mode: Mode = 'rings', si = 0, li = 1, k = 3, xc = 0, age = 30, probe = 0.6;
    const nm = () => SOURCES[si].nm, R = () => LENSES[li].R || hiddenR;
    const sync = () => { lS.setDisabled(mode !== 'rings'); kS.setDisabled(mode !== 'rings'); xS.setDisabled(mode !== 'rings'); aS.setDisabled(mode !== 'film'); };
    const mS = c.select<Mode>({ label: S.mode, options: (['rings', 'film'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: 'rings', onChange: (v) => { mode = v; sync(); } });
    const sS = c.select<string>({ label: S.src, options: SOURCES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '0', onChange: (v) => { si = Number(v); } });
    const lS = c.select<string>({ label: S.lens, options: LENSES.map((q, i) => ({ value: String(i), text: q[c.lang] })), value: '1', onChange: (v) => { li = Number(v); rE.clear(); } });
    const kS = c.select<string>({ label: S.k, options: [1, 2, 3, 4, 5, 6, 7, 8].map((q) => ({ value: String(q), text: String(q) })), value: '3', onChange: (v) => { k = Number(v); rE.clear(); } });
    const xS = c.slider({ label: S.x, unit: mm, min: -4.5, max: 4.5, step: 0.01, value: 0, digits: 2, onInput: (v) => { xc = v; } });
    const aS = c.slider({ label: S.age, unit: '%', min: 0, max: 100, step: 1, value: age, digits: 0, onInput: (v) => { age = v; } });
    const rE = c.entry({ label: S.r, unit: mm });
    type Row = { si: number; li: number; k: number; r: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      if (mode === 'film') { c.msg.say(S.filmOnly); return; }
      if (!nm()) { c.msg.say(S.white); return; }
      const r = rE.read(), tr = darkRadius(k, nm(), R());
      if (r === null || r <= 0) { c.msg.say(S.need); return; }
      const ok = Math.abs(r - tr) <= 0.05 + 1e-9 + kit.slack(tr);
      table.add({ si, li, k, r, ok });
      series[li].points.push([k, r * r]); series[li].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok(c.n(radiusFrom(r, k, nm()), 2)) : S.bad(c.n(tr, 2)));
      c.result({ source: SOURCES[si].id, lens: LENSES[li].id, k, r_mm: r, R_m: Number(radiusFrom(r, k, nm()).toFixed(3)) });
    }, 'pri');
    c.panel(c.group('', mS.el, sS.el, lS.el, aS.el), c.group('', kS.el, xS.el, rE.el, c.acts(recB)));
    sync();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SOURCES[r.si][c.lang] },
      { head: S.col.l, cell: (r) => LENSES[r.li][c.lang] },
      { head: S.col.k, cell: (r) => String(r.k) },
      { head: S.col.r, cell: (r) => c.n(r.r, 2) },
      { head: S.col.r2, cell: (r) => c.n(r.r * r.r, 3) },
      { head: S.col.R, cell: (r) => c.n(radiusFrom(r.r, r.k, SOURCES[r.si].nm), 2) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 'k', yLabel: c.t('r², мм²', 'r², mm²'), x: [0, 8], y: [0, 20], legend: true });
    const series = LENSES.map((q, i) => chart.add({ name: q[c.lang], color: ['#2f6fdf', '#2f9e44', '#e8590c', '#7048e8'][i], points: [], dots: true }));

    drag(st, (x, y) => (mode === 'rings' ? Math.hypot(x - MX, y - MY) < MR : x > FX && x < FX + FW && y > FY && y < FY + FH), (x, y) => {
      if (mode === 'rings') xS.set(kit.clamp((x - MX) / PX, -4.5, 4.5));
      else probe = kit.clamp((y - FY) / FH, 0, 1);
    });

    const lightAt = (f: (l: number) => number): RGB => { if (!nm()) return whiteMix(f); const q = nmRgb(nm()), v = f(nm()); return [q[0] * v, q[1] * v, q[2] * v]; };

    const rings = () => {
      // side view: lens resting on a plate, light from above
      kit.box(ctx, 40, 330, 290, 18, 'rgba(190,220,245,0.6)', D.glass, 2);
      ctx.fillStyle = 'rgba(170,205,240,0.55)'; ctx.strokeStyle = '#4b7fb8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(70, 285); ctx.lineTo(300, 285); ctx.quadraticCurveTo(185, 375, 70, 285); ctx.closePath(); ctx.fill(); ctx.stroke();
      kit.txt(ctx, S.plate, 185, 362, { size: 11, color: D.mute });
      kit.box(ctx, 165, 40, 40, 80, '#dfe2e8', D.line, 3); kit.box(ctx, 160, 116, 50, 14, '#9aa1ab', D.line, 2);
      kit.txt(ctx, S.mic, 215, 60, { size: 11, color: D.mute, align: 'left' });
      const col = nm() ? nmColor(nm()) : '#e0b000';
      for (const x of [110, 150, 220, 260]) kit.arrow(ctx, x, 150, x, 270, col, 1.6, 8);
      kit.txt(ctx, 't = r²/2R', 185, 395, { size: 13 });
      lcd(ctx, 185, 440, 190, `x = ${c.n(xc, 2)} ${mm}`, { size: 16, label: S.x });
      // the microscope field
      kit.circle(ctx, MX, MY, MR + 8, '#e9ebef', D.line, 2);
      for (let rp = MR; rp > 0; rp -= 1.5) {
        ctx.strokeStyle = rgbCss(lightAt((l) => newton(rp / PX, l, R()) * 1.25));
        ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(MX, MY, rp, 0, Math.PI * 2); ctx.stroke();
      }
      kit.circle(ctx, MX, MY, 1.5, rgbCss(lightAt(() => 0)), null);
      kit.line(ctx, MX - MR, MY, MX + MR, MY, 'rgba(255,255,255,0.55)', 1);
      for (let v = -4.5; v <= 4.5 + 1e-9; v += 0.1) {
        const X = MX + v * PX, r10 = Math.round(v * 10), L = r10 % 10 === 0 ? 9 : r10 % 5 === 0 ? 6 : 3;
        kit.line(ctx, X, MY, X, MY + L, 'rgba(255,255,255,0.8)', 1);
        if (r10 % 10 === 0 && r10 !== 0) kit.txt(ctx, String(Math.abs(r10 / 10)), X, MY + 19, { size: 10, color: '#fff', bg: 'rgba(20,22,28,0.6)' });
      }
      const X = MX + xc * PX;
      const hy = Math.sqrt(Math.max(0, MR * MR - (X - MX) ** 2));
      kit.line(ctx, X, MY - hy, X, MY + hy, 'rgba(255,255,255,0.9)', 4);
      kit.line(ctx, X, MY - hy, X, MY + hy, D.red, 1.6);
      ctx.fillStyle = D.red; ctx.beginPath(); ctx.moveTo(X, MY - MR - 9); ctx.lineTo(X - 7, MY - MR - 21); ctx.lineTo(X + 7, MY - MR - 21); ctx.closePath(); ctx.fill();
      kit.txt(ctx, `${S.modes.rings}, ${LENSES[li][c.lang]}`, MX, MY + MR + 22, { size: 12, color: D.mute });
    };

    const soap = () => {
      const s = age / 100;
      kit.line(ctx, FX + FW / 2, FY - 12, FX + FW / 2, 20, D.metalDark, 3);
      for (let y = 0; y < FH; y += 2) { ctx.fillStyle = rgbCss(lightAt((l) => film(filmThickness(y / FH, s), l) * 1.1)); ctx.fillRect(FX, FY + y, FW, 2.4); }
      ctx.strokeStyle = D.metalDark; ctx.lineWidth = 4; ctx.strokeRect(FX, FY, FW, FH);
      const py = FY + probe * FH, t = filmThickness(probe, s);
      kit.arrow(ctx, FX + FW + 40, py, FX + FW + 6, py, D.ink, 2, 9);
      kit.txt(ctx, S.probe, FX + FW + 44, py, { size: 12, align: 'left' });
      // spectrum of the reflected light at the probe
      const GX = 400, GY = 330, GW = 460, GH = 200;
      kit.txt(ctx, S.spec, GX, GY - GH - 20, { size: 12, align: 'left', color: D.mute });
      kit.line(ctx, GX, GY, GX + GW, GY, D.line, 1); kit.line(ctx, GX, GY, GX, GY - GH, D.line, 1);
      for (let l = 400; l <= 700; l += 2) { ctx.fillStyle = nmColor(l); ctx.fillRect(GX + ((l - 400) / 300) * GW, GY + 4, GW / 150 + 0.5, 10); }
      for (const l of [400, 500, 600, 700]) kit.txt(ctx, String(l), GX + ((l - 400) / 300) * GW, GY + 26, { size: 10, color: D.mute });
      kit.txt(ctx, `λ, ${nmU}`, GX + GW, GY + 40, { size: 11, align: 'right', color: D.mute });
      ctx.strokeStyle = D.ink; ctx.lineWidth = 2; ctx.beginPath();
      for (let l = 400; l <= 700; l += 2) { const x = GX + ((l - 400) / 300) * GW, y = GY - film(t, l) * GH; l === 400 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
      if (nm()) kit.line(ctx, GX + ((nm() - 400) / 300) * GW, GY, GX + ((nm() - 400) / 300) * GW, GY - GH, nmColor(nm()), 2, [4, 3]);
      const g = strengthened(t);
      kit.txt(ctx, `${S.thick}: t = ${c.n(t, 0)} ${nmU} (n = ${c.n(N_SOAP, 2)})`, GX, 400, { size: 14, align: 'left', weight: 600 });
      kit.txt(ctx, `${S.gain}: ${g.length ? g.map((l) => c.n(l, 0)).join(', ') + ' ' + nmU : S.none}`, GX, 428, { size: 13, align: 'left' });
      kit.txt(ctx, '2nt = (k + ½)λ', GX, 456, { size: 13, align: 'left', color: D.mute });
    };

    c.view3d(() => ({ mode, nm: nm(), R: R(), k, age }));
    c.loop(() => {
      st.begin();
      if (mode === 'rings') rings(); else soap();
    });
    c.msg.say(c.t('Айқас сызықты k-ші күңгірт сақинаның екі жағына қойып, радиусын табыңыз.', 'Put the cross-hair on both sides of the k-th dark ring to find its radius.'));
  },
});
