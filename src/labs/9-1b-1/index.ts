/** 9.1B-1 A planisphere: turn the star disk under the horizon window to a date and a time and say whether a star is up. */
import * as kit from '../../kit';
import { STARS, LINES, CITIES, MONTH_DAYS, dayOfYear, siderealTime, hourAngle, altitude, azimuth, toEquatorial, eclipticPoint, side } from './physics';
import { mark } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жұлдызды аспанның жылжымалы картасымен жұмыс істеуді үйрену: берілген күні мен уақытта аспанның қандай бөлігі көрінетінін және жұлдыздың көкжиектен жоғары не төмен екенін анықтау.',
    equipment: ['Жұлдызды аспанның жылжымалы картасы (жұлдыз дискісі)', 'Көкжиек терезесі бар қабаттама (ендікке сәйкес)'],
    theory: [
      'Картаның ортасында әлем полюсі (Темірқазыққа жақын) тұр. Жұлдыздар экваторлық координаталармен салынған: шеңберлер — бірдей ауытқулар $δ$, радиустар — тура шығулар $α$.',
      'Жер өз осінен айналатындықтан, аспан бір жұлдыздық тәулікте бір рет айналады. Жергілікті жұлдыздық уақыт $S$ оңтүстік меридиандағы жұлдыздардың тура шығуына тең. Жұлдыздың сағаттық бұрышы: $t = S - α$.',
      'Жұлдыздың биіктігі: $$"sin "h = "sin "φ "sin "δ + "cos "φ "cos "δ "cos "t$$ $h > 0$ болса, жұлдыз көкжиектен жоғары. $δ > 90° - φ$ болса, жұлдыз батпайды.',
      'Картада жергілікті орташа уақыт қолданылады. Шеткі шкаладағы күнді қабаттамадағы сағатпен беттестіргенде, терезеде сол сәттегі аспан көрінеді.',
    ],
    steps: [
      'Қаланы таңдаңыз: көкжиек терезесінің пішіні ендікке тәуелді.',
      '«Жаңа сұрақ» батырмасын басыңыз. Сұрақтағы күнді, айды және уақытты картаға орнатыңыз.',
      'Сұрақтағы жұлдызды картадан тауып (ол қызыл шеңбермен белгіленген), оның көкжиектен жоғары не төмен екенін және аспанның қай жағында тұрғанын анықтаңыз.',
      'Жауапты таңдап, «Жауап беру» батырмасын басыңыз. Кемінде бес сұраққа жауап беріңіз.',
    ],
    questions: [
      'Неліктен Үлкен Аю шоқжұлдызы Қазақстанда ешқашан батпайды?',
      'Сириус қыста кешке көрінеді, ал жазда көрінбейді. Неге?',
      'Алматы мен Астанада көкжиек терезесінің пішіні неге әр түрлі?',
      'Бір жұлдыз келесі күні сол орынға қанша минут ертерек келеді?',
    ],
  },
  en: {
    aim: 'To learn to use a planisphere: find which part of the sky is visible on a given date and time and whether a star is above or below the horizon.',
    equipment: ['A planisphere (a rotating star disk)', 'An overlay with a horizon window for the latitude'],
    theory: [
      'The celestial pole (close to Polaris) is at the centre of the map. The stars are placed by equatorial coordinates: circles are equal declinations $δ$, radii are right ascensions $α$.',
      'Because the Earth spins, the sky turns once in a sidereal day. The local sidereal time $S$ equals the right ascension of the stars on the southern meridian. The hour angle of a star is $t = S - α$.',
      'The altitude of a star is $$"sin "h = "sin "φ "sin "δ + "cos "φ "cos "δ "cos "t$$ If $h > 0$ the star is above the horizon. If $δ > 90° - φ$ the star never sets.',
      'The map uses local mean time. When the date on the outer scale is turned to the hour on the overlay, the window shows the sky at that moment.',
    ],
    steps: [
      'Choose a city: the shape of the horizon window depends on the latitude.',
      'Press "New question". Set the date and the time of the question on the map.',
      'Find the star of the question on the map (it is circled in red). Decide whether it is above or below the horizon and on which side of the sky it is.',
      'Choose your answer and press "Answer". Answer at least five questions.',
    ],
    questions: [
      'Why does the Big Dipper never set in Kazakhstan?',
      'Sirius is seen on winter evenings but not in summer. Why?',
      'Why is the horizon window a different shape for Almaty and Astana?',
      'How many minutes earlier does a star reach the same place on the next day?',
    ],
  },
};

const W = 900, H = 520, CX = 280, CY = 260, RM = 190, DMIN = -50, rad = Math.PI / 180;
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const MONTHS = {
  kk: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
type Side = 'N' | 'E' | 'S' | 'W';
interface Q { star: number; m: number; d: number; T: number; city: number }

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Жұлдызды аспанның жылжымалы картасы: жұлдыз дискісі, көкжиек терезесі, күн мен сағат шкалалары', city: 'Қала', month: 'Ай', day: 'Күн', time: 'Жергілікті уақыт', h: 'сағ', nw: 'Жаңа сұрақ', vis: 'Жұлдыз', above: 'көкжиектен жоғары', below: 'көкжиектен төмен', side: 'Аспанның жағы', sides: { N: 'солтүстік', E: 'шығыс', S: 'оңтүстік', W: 'батыс' } as Record<Side, string>, ans: 'Жауап беру', ok: 'Дұрыс!', bad: 'Қате.', alt: (a: string, s: string) => `Жұлдыз биіктігі h = ${a}°, ${s} жақта.`, set: 'Карта сұрақтағы уақытқа орнатылды', unset: 'Картаны сұрақтағы күн мен уақытқа орнатыңыз', ask: (s: string, d: string, t: string, c2: string) => `${c2}, ${d}, сағат ${t}. ${s} көкжиектен жоғары ма? Аспанның қай жағында?`, col: { n: '№', q: 'Сұрақ', a: 'Жауабыңыз', r: 'Дұрыс жауап', ch: 'Тексеру' }, hor: { N: 'С', E: 'Ш', S: 'О', W: 'Б' } as Record<Side, string>, sid: 'Жұлдыздық уақыт S', zen: 'зенит', start: 'Қаланы таңдап, «Жаңа сұрақ» батырмасын басыңыз.' },
      { scene: 'A planisphere: the star disk, the horizon window, the date and hour scales', city: 'City', month: 'Month', day: 'Day', time: 'Local time', h: 'h', nw: 'New question', vis: 'The star is', above: 'above the horizon', below: 'below the horizon', side: 'Side of the sky', sides: { N: 'north', E: 'east', S: 'south', W: 'west' } as Record<Side, string>, ans: 'Answer', ok: 'Correct!', bad: 'Wrong.', alt: (a: string, s: string) => `The star is at altitude h = ${a}°, in the ${s}.`, set: 'The map is set to the time of the question', unset: 'Set the map to the date and time of the question', ask: (s: string, d: string, t: string, c2: string) => `${c2}, ${d}, ${t}. Is ${s} above the horizon? On which side of the sky?`, col: { n: 'No.', q: 'Question', a: 'Your answer', r: 'Right answer', ch: 'Check' }, hor: { N: 'N', E: 'E', S: 'S', W: 'W' } as Record<Side, string>, sid: 'Sidereal time S', zen: 'zenith', start: 'Choose a city and press "New question".' },
    );
    const months = MONTHS[c.lang];
    const named = STARS.map((s, i) => [s, i] as const).filter(([s]) => s.kk && s.id !== 'polaris').map(([, i]) => i);
    const hm = (T: number) => { const m = Math.round(T * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 4, mo = 0, dd = 15, T = 21, q: Q | null = null;
    const cS = c.select<string>({ label: S.city, options: CITIES.map((x, i) => ({ value: String(i), text: `${x[c.lang]} (${c.n(x.lat, 1)}°)` })), value: '4', onChange: (v) => { ci = Number(v); } });
    const mS = c.select<string>({ label: S.month, options: months.map((x, i) => ({ value: String(i), text: x })), value: '0', onChange: (v) => { mo = Number(v); dd = Math.min(dd, MONTH_DAYS[mo]); dS.set(dd, true); } });
    const dS = c.slider({ label: S.day, unit: '', min: 1, max: 31, step: 1, value: dd, onInput: (v) => { dd = Math.min(v, MONTH_DAYS[mo]); if (dd !== v) dS.set(dd, true); } });
    const tS = c.slider({ label: S.time, unit: S.h, min: 0, max: 23.5, step: 0.5, value: T, onInput: (v) => { T = v; } });
    const ask = () => {
      for (let k = 0; k < 200; k++) {
        const m = Math.floor(Math.random() * 12), cand: Q = { star: named[Math.floor(Math.random() * named.length)], m, d: 1 + Math.floor(Math.random() * MONTH_DAYS[m]), T: [19, 20, 21, 22, 23, 0, 1, 2, 3, 4][Math.floor(Math.random() * 10)] + (Math.random() < 0.5 ? 0.5 : 0), city: ci };
        const { alt, az } = truth(cand);
        if (Math.abs(alt) < 4) continue;
        if (alt > 0 && Math.min(...[45, 135, 225, 315].map((b) => Math.abs(az - b))) < 10) continue;
        q = cand; break;
      }
      if (q) c.msg.say(S.ask(STARS[q.star][c.lang] ?? '', `${q.d} ${months[q.m]}`, hm(q.T), CITIES[q.city][c.lang]));
    };
    const truth = (x: Q) => {
      const s = STARS[x.star], lat = CITIES[x.city].lat, Hh = hourAngle(siderealTime(dayOfYear(x.m, x.d), x.T), s.ra);
      return { alt: altitude(lat, s.dec, Hh), az: azimuth(lat, s.dec, Hh) };
    };
    const nB = c.button(S.nw, ask);
    const vS = c.select<'up' | 'down'>({ label: S.vis, options: [{ value: 'up', text: S.above }, { value: 'down', text: S.below }], value: 'up', onChange: () => {} });
    const sdS = c.select<Side>({ label: S.side, options: (['N', 'E', 'S', 'W'] as Side[]).map((x) => ({ value: x, text: S.sides[x] })), value: 'S', onChange: () => {} });
    type Row = { q: Q; up: boolean; sd: Side; ok: boolean; alt: number; rs: Side };
    const aB = c.button(S.ans, () => {
      if (!q) { ask(); return; }
      const { alt, az } = truth(q), up = vS.value === 'up', rs = side(az);
      const ok = up === alt > 0 && (!up || sdS.value === rs);
      table.add({ q, up, sd: sdS.value, ok, alt, rs });
      c.msg.say(`${ok ? S.ok : S.bad} ${S.alt(c.n(alt, 0), S.sides[rs])}`);
      c.result({ star: STARS[q.star].id, city: CITIES[q.city].id, day: dayOfYear(q.m, q.d), time: q.T, altitude: alt, correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', cS.el, mS.el, dS.el, tS.el), c.group('', c.acts(nB), vS.el, sdS.el, c.acts(aB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.q, cell: (r) => `${STARS[r.q.star][c.lang]}, ${r.q.d} ${months[r.q.m]}, ${hm(r.q.T)}, ${CITIES[r.q.city][c.lang]}` },
      { head: S.col.a, cell: (r) => (r.up ? `${S.above}, ${S.sides[r.sd]}` : S.below) },
      { head: S.col.r, cell: (r) => (r.alt > 0 ? `${S.above}, ${S.sides[r.rs]} (h = ${c.n(r.alt, 0)}°)` : `${S.below} (h = ${c.n(r.alt, 0)}°)`) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);

    const rOf = (dec: number) => (RM * (90 - dec)) / (90 - DMIN);
    const xy = (Hh: number, dec: number): [number, number] => [CX + rOf(dec) * Math.sin(Hh * 15 * rad), CY + rOf(dec) * Math.cos(Hh * 15 * rad)];
    const curve = (pts: [number, number][], close = false) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); if (close) ctx.closePath(); };
    const almucantar = (lat: number, h: number) => { const p: [number, number][] = []; for (let A = 0; A <= 360; A += 4) { const [Hh, d] = toEquatorial(lat, h, A); p.push(xy(Hh, Math.max(DMIN, d))); } return p; };
    c.view3d(() => ({ city: CITIES[ci], mo, dd, T, sel: q }));
    c.loop(() => {
      const lat = CITIES[ci].lat, Dn = dayOfYear(mo, dd), Sd = siderealTime(Dn, T);
      st.begin();
      // star disk
      kit.circle(ctx, CX, CY, RM + 18, '#e6ecf7', D.line, 1.5);
      kit.circle(ctx, CX, CY, RM, '#f7f9fd', '#9aa7bf', 1);
      ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, RM, 0, 2 * Math.PI); ctx.clip();
      for (const d of [60, 30, 0, -30]) kit.circle(ctx, CX, CY, rOf(d), 'rgba(0,0,0,0)', d ? '#d3dbea' : '#9aa7bf', d ? 0.8 : 1.3);
      for (let a = 0; a < 24; a += 2) { const [x, y] = xy(Sd - a, DMIN); kit.line(ctx, CX, CY, x, y, '#d3dbea', 0.8); }
      const ecl: [number, number][] = []; for (let l = 0; l <= 360; l += 5) { const [a, d] = eclipticPoint(l); ecl.push(xy(Sd - a, d)); }
      ctx.strokeStyle = 'rgba(217,130,43,0.7)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]); curve(ecl); ctx.stroke(); ctx.setLineDash([]);
      const pos = new Map(STARS.map((s) => [s.id, xy(hourAngle(Sd, s.ra), s.dec)]));
      for (const [a, b] of LINES) { const p = pos.get(a)!, r = pos.get(b)!; kit.line(ctx, p[0], p[1], r[0], r[1], 'rgba(47,111,223,0.45)', 1); }
      for (const s of STARS) { const [x, y] = pos.get(s.id)!; kit.circle(ctx, x, y, Math.max(1.3, 4.4 - s.mag * 0.9), '#1b2a4a', null); }
      for (const s of STARS) if (s.kk) { const [x, y] = pos.get(s.id)!; kit.txt(ctx, s[c.lang] ?? '', x + 6, y - 7, { size: 10, align: 'left', color: '#33415c', bg: 'rgba(247,249,253,0.75)' }); }
      ctx.restore();
      // date ring on the disk
      for (let k = 1; k <= 365; k++) {
        const [m] = [MONTH_DAYS.findIndex((_, i) => dayOfYear(i, MONTH_DAYS[i]) >= k)];
        const dm = k - dayOfYear(m, 0), aD = 6.6208 + 0.0657098 * k, ang = (Sd - aD) * 15 * rad;
        const L = dm === 1 ? 14 : dm % 5 === 0 ? 7 : 3;
        if (dm === 1 || dm % 5 === 0 || k % 1 === 0) kit.line(ctx, CX + RM * Math.sin(ang), CY + RM * Math.cos(ang), CX + (RM + L) * Math.sin(ang), CY + (RM + L) * Math.cos(ang), dm === 1 ? D.ink : '#8792a8', dm === 1 ? 1.4 : 0.6);
        if (dm === 16) kit.txt(ctx, ROMAN[m], CX + (RM + 11) * Math.sin(ang), CY + (RM + 11) * Math.cos(ang), { size: 10, weight: 700, color: '#33415c' });
      }
      // overlay with the horizon window
      const win = almucantar(lat, 0);
      // the overlay covers the disk outside the window and carries the hour ring; the date ring of the disk stays visible between them
      ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, RM, 0, 2 * Math.PI);
      win.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
      ctx.fillStyle = 'rgba(214,219,228,0.93)'; ctx.fill('evenodd');
      ctx.beginPath(); ctx.arc(CX, CY, RM + 46, 0, 2 * Math.PI); ctx.moveTo(CX + RM + 20, CY); ctx.arc(CX, CY, RM + 20, 2 * Math.PI, 0, true); ctx.fill();
      ctx.restore();
      kit.circle(ctx, CX, CY, RM + 20, 'rgba(0,0,0,0)', '#9aa7bf', 1);
      ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; curve(win, true); ctx.stroke();
      ctx.strokeStyle = 'rgba(47,138,74,0.6)'; ctx.lineWidth = 0.8; ctx.setLineDash([3, 3]);
      for (const h of [30, 60]) { curve(almucantar(lat, h), true); ctx.stroke(); }
      ctx.setLineDash([]);
      const [zx, zy] = xy(0, lat);
      kit.line(ctx, zx - 6, zy, zx + 6, zy, D.green, 1.5); kit.line(ctx, zx, zy - 6, zx, zy + 6, D.green, 1.5);
      kit.txt(ctx, S.zen, zx, zy + 14, { size: 9, color: D.green, bg: 'rgba(247,249,253,0.75)' });
      for (const [sd, A] of [['N', 0], ['E', 90], ['S', 180], ['W', 270]] as [Side, number][]) {
        const [Hh, d] = toEquatorial(lat, 0, A), [x, y] = xy(Hh, Math.max(DMIN, d)), dx = x - CX, dy = y - CY, k = 1 - 14 / Math.hypot(dx, dy);
        kit.txt(ctx, S.hor[sd], CX + dx * k, CY + dy * k, { size: 13, weight: 700, color: D.red });
      }
      // hour ring of the overlay
      for (let hh = 0; hh < 24; hh++) for (let q2 = 0; q2 < 4; q2++) {
        const ang = (hh + q2 / 4) * 15 * rad, L = q2 ? 4 : 8;
        kit.line(ctx, CX + (RM + 46) * Math.sin(ang), CY + (RM + 46) * Math.cos(ang), CX + (RM + 46 - L) * Math.sin(ang), CY + (RM + 46 - L) * Math.cos(ang), D.ink, q2 ? 0.6 : 1.2);
        if (!q2) kit.txt(ctx, String(hh), CX + (RM + 32) * Math.sin(ang), CY + (RM + 32) * Math.cos(ang), { size: 10, weight: hh === Math.floor(T) ? 700 : 400, color: hh === Math.floor(T) ? D.red : D.ink });
      }
      const ta = T * 15 * rad;
      kit.arrow(ctx, CX + (RM + 58) * Math.sin(ta), CY + (RM + 58) * Math.cos(ta), CX + (RM + 47) * Math.sin(ta), CY + (RM + 47) * Math.cos(ta), D.red, 2, 7);
      kit.circle(ctx, CX, CY, 3, D.ink, null);
      // question star
      if (q) {
        const s = STARS[q.star], [x, y] = xy(hourAngle(Sd, s.ra), s.dec);
        ctx.strokeStyle = D.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.stroke();
      }
      // side panel
      const px = 580;
      kit.box(ctx, px, 20, 300, 140, D.soft, D.rule, 8);
      kit.txt(ctx, `${CITIES[ci][c.lang]}, φ = ${c.n(CITIES[ci].lat, 1)}°`, px + 14, 42, { size: 13, align: 'left', weight: 600 });
      kit.txt(ctx, `${dd} ${months[mo]}, ${hm(T)}`, px + 14, 66, { size: 15, align: 'left', weight: 700 });
      const sm = Math.round(Sd * 60) % 1440;
      kit.txt(ctx, `${S.sid}: ${Math.floor(sm / 60)} ${c.t('сағ', 'h')} ${sm % 60} ${c.t('мин', 'min')}`, px + 14, 92, { size: 12, align: 'left', color: D.mute });
      if (q) {
        const okSet = q.m === mo && q.d === dd && Math.abs(q.T - T) < 0.01 && q.city === ci;
        kit.txt(ctx, okSet ? `✓ ${S.set}` : S.unset, px + 14, 118, { size: 11, align: 'left', color: okSet ? D.green : D.orange });
        kit.txtWrap(ctx, S.ask(STARS[q.star][c.lang] ?? '', `${q.d} ${months[q.m]}`, hm(q.T), CITIES[q.city][c.lang]), px, 186, 300, { size: 12, align: 'left', color: D.red });
      }
      kit.line(ctx, px, 330, px + 30, 330, 'rgba(217,130,43,0.8)', 1.5, [5, 4]); kit.txt(ctx, c.t('эклиптика', 'ecliptic'), px + 38, 330, { size: 11, align: 'left', color: D.mute });
      kit.line(ctx, px, 350, px + 30, 350, '#9aa7bf', 1.3); kit.txt(ctx, c.t('аспан экваторы', 'celestial equator'), px + 38, 350, { size: 11, align: 'left', color: D.mute });
      kit.line(ctx, px, 370, px + 30, 370, 'rgba(47,138,74,0.7)', 1, [3, 3]); kit.txt(ctx, c.t('биіктігі 30° және 60°', 'altitude 30° and 60°'), px + 38, 370, { size: 11, align: 'left', color: D.mute });
      kit.txtWrap(ctx, c.t('Шеткі шкала: айлар (жұлдыз дискісінде) және сағаттар (қабаттамада)', 'Outer scales: months (on the star disk) and hours (on the overlay)'), px, 400, 900 - px - 12, { size: 11, align: 'left', color: D.mute });
    });
    c.msg.say(S.start);
  },
});
