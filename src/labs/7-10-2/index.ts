/** 7.10-2 Earth's tilted axis and the seasons: read the Sun's noon height on a protractor and follow the day length through the year. */
import * as kit from '../../kit';
import { TILT, PLACES, declination, noonAltitude, dayLength, calendar } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жыл мезгілдерінің ауысу себебін модель арқылы зерттеу: Күннің түстегі биіктігі мен күннің ұзақтығы жыл бойы қалай өзгеретінін анықтау.',
    equipment: ['Жердің Күнді айналу моделі', 'Транспортир', 'Гномон (тік қойылған таяқша)'],
    theory: [
      'Жер өз осінен тәулігіне бір рет айналады, бұл күн мен түннің алмасуын тудырады. Күнді бір жылда айналып шығады.',
      'Жердің айналу осі орбита жазықтығына тік емес, $23,4°$-қа көлбеген және кеңістікте бағытын өзгертпейді. Сондықтан жыл бойы Күн сәулелерінің түсу бұрышы мен күннің ұзақтығы өзгереді.',
      'Түстегі Күннің биіктігі: $$h = 90° - |φ - δ|$$ Мұндағы $φ$ — жердің ендігі, $δ$ — Күннің ауытқуы ($-23,4°$-тан $+23,4°$-қа дейін).',
    ],
    steps: [
      'Мекенді таңдаңыз. Күнді жылжытып, күннің ұзақтығы мен Күннің түстегі биіктігінің өзгерісін бақылаңыз.',
      'Төрт күнді таңдаңыз: 21 наурыз, 22 маусым, 23 қыркүйек, 22 желтоқсан. Әр күні Күннің түстегі биіктігін $h$ транспортирден оқып жазыңыз.',
      'Кестеден күннің ұзақтығын қараңыз. Басқа мекендер үшін қайталаңыз.',
      'Графиктен Күн биіктігінің жыл бойы өзгерісін салыстырыңыз.',
    ],
    questions: [
      'Неліктен жазда күн ұзақ, Күн биік болады?',
      'Күн мен түннің теңелуі қай күндері болады? Сол күндері күннің ұзақтығы қандай?',
      'Экваторда және Аустралияда жыл мезгілдері қалай өзгереді?',
    ],
  },
  en: {
    aim: 'To use a model to find the cause of the seasons: how the Sun’s noon height and the length of the day change through the year.',
    equipment: ['A model of the Earth going round the Sun', 'A protractor', 'A gnomon (an upright stick)'],
    theory: [
      'The Earth spins on its axis once a day, which gives day and night. It goes round the Sun once a year.',
      'The Earth’s axis is not upright to its orbit: it is tilted by $23.4°$ and keeps pointing the same way in space. So the angle of the Sun’s rays and the length of the day change through the year.',
      'The Sun’s height at noon is $$h = 90° - |φ - δ|$$ where $φ$ is the latitude and $δ$ is the Sun’s declination (from $-23.4°$ to $+23.4°$).',
    ],
    steps: [
      'Choose a place. Move the date and watch how the day length and the Sun’s noon height change.',
      'Choose four dates: 21 March, 22 June, 23 September and 22 December. Each time read the Sun’s noon height $h$ on the protractor and enter it.',
      'Look up the day length in the table. Repeat for other places.',
      'Use the graph to compare how the Sun’s height changes through the year.',
    ],
    questions: [
      'Why are summer days long, with the Sun high in the sky?',
      'On which dates are day and night equal? How long is the day then?',
      'How do the seasons change at the equator and in Australia?',
    ],
  },
};

const W = 900, H = 440;
const MONTHS = {
  kk: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const COLORS = ['#2f6fdf', '#2b8a3e', '#e8590c', '#9c36b5', '#0b7285'];
const rad = Math.PI / 180;

export default kit.defineLab({
  sheet,
  mount(c) {
    const T = c.t(
      { scene: 'Жердің Күнді айналуы, Жердің бүйірлік көрінісі және түстегі Күн биіктігін өлшейтін транспортир', place: 'Мекен', places: { oral: 'Орал (51,2° с.е.)', almaty: 'Алматы (43,2° с.е.)', equator: 'Экватор (0°)', arctic: 'Мурманск (69° с.е.)', sydney: 'Сидней (33,9° о.е.)' }, day: 'Күн', play: 'Ойнату', stop: 'Тоқтату', h: 'Күннің түстегі биіктігі h', need: 'Транспортирден Күн биіктігін оқып жазыңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. h = ${v}°.`, len: 'Күннің ұзақтығы', hr: 'сағ', min: 'мин', polarDay: 'полярлық күн', polarNight: 'полярлық түн', col: { n: '№', d: 'Күн', p: 'Мекен', h: 'h, °', L: 'Күн ұзақтығы, сағ', ch: 'Тексеру' }, chart: 'Күннің түстегі биіктігі жыл бойы', orbit: 'Жердің орбитасы', side: 'Түс кезі', horizon: 'көкжиек', N: 'С' },
      { scene: 'The Earth going round the Sun, a side view of the Earth and a protractor for the Sun’s noon height', place: 'Place', places: { oral: 'Oral (51.2° N)', almaty: 'Almaty (43.2° N)', equator: 'Equator (0°)', arctic: 'Murmansk (69° N)', sydney: 'Sydney (33.9° S)' }, day: 'Date', play: 'Play', stop: 'Stop', h: 'Sun’s noon height h', need: 'Read the Sun’s height on the protractor and enter it.', ok: 'Correct!', bad: (v: string) => `Wrong. h = ${v}°.`, len: 'Day length', hr: 'h', min: 'min', polarDay: 'polar day', polarNight: 'polar night', col: { n: 'No.', d: 'Date', p: 'Place', h: 'h, °', L: 'Day length, h', ch: 'Check' }, chart: 'Sun’s noon height through the year', orbit: 'The Earth’s orbit', side: 'At noon', horizon: 'horizon', N: 'N' },
    );
    type PK = keyof typeof T.places;
    const months = MONTHS[c.lang];
    const dateText = (d: number) => { const [m, dd] = calendar(d); return c.lang === 'kk' ? `${dd} ${months[m]}` : `${dd} ${months[m]}`; };
    const st = c.stage(W, H, T.scene);
    const ctx = st.ctx, D = kit.COL;
    let pi = 0, day = 80, playing = false;
    const pSel = c.select<string>({ label: T.place, options: PLACES.map((p, i) => ({ value: String(i), text: T.places[p.key as PK] })), value: '0', onChange: (v) => { pi = Number(v); hE.clear(); } });
    const dS = c.slider({ label: T.day, unit: '', min: 1, max: 365, step: 1, value: day, onInput: (v) => { day = v; hE.clear(); } });
    const plB = c.button(T.play, () => { playing = !playing; plB.textContent = playing ? T.stop : T.play; });
    const hE = c.entry({ label: T.h, unit: '°' });
    type Row = { d: number; p: number; h: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const a = hE.read();
      if (a === null) { c.msg.say(T.need); return; }
      const lat = PLACES[pi].lat, hh = noonAltitude(lat, declination(day)), ok = Math.abs(a - hh) <= 1.5 + kit.slack(hh);
      table.add({ d: day, p: pi, h: a, ok });
      series[pi].points.push([day, a]); series[pi].points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? T.ok : T.bad(c.n(hh, 1)));
      c.result({ place: PLACES[pi].key, day, h: a, dayLength: dayLength(lat, declination(day)) });
    }, 'pri');
    c.panel(c.group('', pSel.el, dS.el, c.acts(plB)), c.group('', hE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: T.col.n, cell: (_, i) => String(i + 1) },
      { head: T.col.d, cell: (r) => dateText(r.d) },
      { head: T.col.p, cell: (r) => T.places[PLACES[r.p].key as PK] },
      { head: T.col.h, cell: (r) => c.n(r.h, 0) },
      { head: T.col.L, cell: (r) => c.n(dayLength(PLACES[r.p].lat, declination(r.d)), 1) },
      { head: T.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: T.chart, xLabel: c.t('жыл басынан бергі күн', 'day of the year'), yLabel: 'h, °', x: [0, 365], y: [-30, 90], legend: true });
    const series = PLACES.map((p, i) => chart.add({ name: T.places[p.key as PK], color: COLORS[i], points: [], dots: true }));
    PLACES.forEach((p, i) => { const q: [number, number][] = []; for (let d = 1; d <= 365; d += 4) q.push([d, noonAltitude(p.lat, declination(d))]); chart.add({ name: '', color: COLORS[i], points: q, dash: [4, 4] }); });
    chart.draw();

    let acc = 0;
    c.view3d(() => ({ pi, day, lat: PLACES[pi].lat, date: dateText(day), place: T.places[PLACES[pi].key as PK], L: dayLength(PLACES[pi].lat, declination(day)) }));
    c.loop((dt) => {
      if (playing) { acc += dt * 20; while (acc >= 1) { acc -= 1; day = day >= 365 ? 1 : day + 1; } dS.set(day, true); }
      const lat = PLACES[pi].lat, dec = declination(day), hh = noonAltitude(lat, dec), L = dayLength(lat, dec);
      st.begin();
      // 1. orbit, seen at a slant from above
      const ox = 150, oy = 120, rx = 120, ry = 50;
      kit.txt(ctx, T.orbit, ox, 20, { size: 12, color: D.mute });
      ctx.strokeStyle = D.rule; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(ox, oy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
      kit.circle(ctx, ox, oy, 16, '#ffcc33', null);
      ([[172, 'VI'], [266, 'IX'], [355, 'XII'], [80, 'III']] as [number, string][]).forEach(([d, s]) => { const ps = Math.PI + (2 * Math.PI * (d - 172)) / 365; kit.txt(ctx, s, ox + (rx + 18) * Math.cos(ps), oy + (ry + 14) * Math.sin(ps), { size: 10, color: D.mute }); });
      const ps = Math.PI + (2 * Math.PI * (day - 172)) / 365, ex = ox + rx * Math.cos(ps), ey = oy + ry * Math.sin(ps);
      kit.circle(ctx, ex, ey, 10, '#2f6fdf', null);
      const ax = Math.sin(TILT * rad) * 20, ay = Math.cos(TILT * rad) * 20;
      kit.line(ctx, ex - ax, ey + ay, ex + ax, ey - ay, D.ink, 1.5);
      kit.txt(ctx, T.N, ex + ax + 6, ey - ay - 4, { size: 10 });
      kit.txt(ctx, dateText(day), ox, 40, { size: 15, weight: 600 });
      // 2. side view: sunlight from the left
      const sx = 150, sy = 330, R = 70;
      kit.txt(ctx, T.side, sx, 214, { size: 12, color: D.mute });
      for (let k = -2; k <= 2; k++) kit.arrow(ctx, 10, sy + k * 28, sx - R - 14, sy + k * 28, '#f2b705', 1.5, 6);
      ctx.save(); ctx.beginPath(); ctx.arc(sx, sy, R, 0, Math.PI * 2); ctx.fillStyle = '#273452'; ctx.fill();
      ctx.beginPath(); ctx.arc(sx, sy, R, Math.PI / 2, (3 * Math.PI) / 2); ctx.fillStyle = '#7fb3ef'; ctx.fill(); ctx.restore();
      const d = dec * rad, n: [number, number] = [-Math.sin(d), -Math.cos(d)], e: [number, number] = [-Math.cos(d), Math.sin(d)];
      kit.line(ctx, sx - n[0] * (R + 16), sy - n[1] * (R + 16), sx + n[0] * (R + 16), sy + n[1] * (R + 16), D.ink, 1.5);
      kit.line(ctx, sx - e[0] * R, sy - e[1] * R, sx + e[0] * R, sy + e[1] * R, 'rgba(255,255,255,0.5)', 1, [3, 3]);
      const f = lat * rad, z: [number, number] = [Math.cos(f) * e[0] + Math.sin(f) * n[0], Math.cos(f) * e[1] + Math.sin(f) * n[1]];
      const zb: [number, number] = [-Math.cos(f) * e[0] + Math.sin(f) * n[0], -Math.cos(f) * e[1] + Math.sin(f) * n[1]];
      kit.line(ctx, sx + zb[0] * R, sy + zb[1] * R, sx + z[0] * R, sy + z[1] * R, '#ffd43b', 1.5);
      kit.circle(ctx, sx + z[0] * R, sy + z[1] * R, 4, D.red, null);
      kit.txt(ctx, T.N, sx + n[0] * (R + 24), sy + n[1] * (R + 24), { size: 11 });
      // 3. protractor at the place, at noon
      const px = 520, py = 370, PR = 150;
      kit.box(ctx, px - PR - 30, py, 2 * PR + 60, 6, D.grass, null, 0);
      kit.txt(ctx, T.horizon, px + PR + 24, py + 16, { size: 11, color: D.mute, align: 'right' });
      ctx.beginPath(); ctx.arc(px, py, PR, Math.PI, 2 * Math.PI); ctx.fillStyle = 'rgba(240,244,250,0.9)'; ctx.fill(); ctx.strokeStyle = D.line; ctx.lineWidth = 1.2; ctx.stroke();
      for (let a = 0; a <= 180; a++) {
        const L2 = a % 10 === 0 ? 14 : a % 5 === 0 ? 9 : 5, an = Math.PI + a * rad;
        kit.line(ctx, px + PR * Math.cos(an), py + PR * Math.sin(an), px + (PR - L2) * Math.cos(an), py + (PR - L2) * Math.sin(an), D.line, 1);
        if (a % 10 === 0) kit.txt(ctx, String(a <= 90 ? a : 180 - a), px + (PR - 26) * Math.cos(an), py + (PR - 26) * Math.sin(an), { size: 9, color: D.mute });
      }
      // the Sun is in the south for the north and in the north for the south: draw it on the side the light comes from
      const sunLeft = lat >= dec;
      if (hh > 0) {
        const an = sunLeft ? Math.PI + hh * rad : -hh * rad;
        kit.line(ctx, px, py, px + (PR + 40) * Math.cos(an), py + (PR + 40) * Math.sin(an), '#f2b705', 2.5);
        kit.circle(ctx, px + (PR + 52) * Math.cos(an), py + (PR + 52) * Math.sin(an), 12, '#ffcc33', null);
      }
      kit.circle(ctx, px, py, 4, D.ink, null);
      kit.txt(ctx, sunLeft ? c.t('оңтүстік', 'south') : c.t('солтүстік', 'north'), px - PR - 10, py + 16, { size: 11, color: D.mute, align: 'left' });
      // readouts
      kit.box(ctx, 720, 20, 165, 74, '#212529', null, 8);
      kit.txt(ctx, T.len, 802, 38, { size: 11, color: '#adb5bd' });
      const txtL = L >= 24 ? T.polarDay : L <= 0 ? T.polarNight : `${Math.floor(L)} ${T.hr} ${Math.round((L % 1) * 60)} ${T.min}`;
      kit.txt(ctx, txtL, 802, 68, { size: 18, color: '#69db7c', weight: 700 });
      kit.txt(ctx, T.places[PLACES[pi].key as PK], 802, 110, { size: 12, color: D.mute });
    });
    c.msg.say(c.t('Мекен мен күнді таңдап, Күннің түстегі биіктігін транспортирден оқыңыз.', 'Choose a place and a date, then read the Sun’s noon height on the protractor.'));
  },
});
