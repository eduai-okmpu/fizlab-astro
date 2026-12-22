/** 9.1B-5 Local, zone and universal time: catch the mean Sun on the meridian of a Kazakhstan city, read the zone-time clock (UTC+5) and find the city's longitude. */
import * as kit from '../../kit';
import { CITIES, ZONE_KZ, zoneTime, noonZoneTime, lonFromNoon, sunHourAngleMin, wrap24, hm } from './physics';
import { mark, readout } from '../_lib/D-mech';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жергілікті, белдеулік және бүкіләлемдік уақыттың байланысын зерттеу: Қазақстан қалаларында жергілікті тал түстің белдеулік уақытын өлшеп, қаланың бойлығын анықтау.',
    equipment: ['Қазақстанның уақыт белдеулері бар сұлба картасы', 'Пассаждық құрал (меридиан қылы бар телескоп) моделі', 'Белдеулік уақытты көрсететін сағат', 'Бүкіләлемдік уақыт сағаты'],
    theory: [
      'Орташа Күн меридиан арқылы өткен сәт — жергілікті тал түс, сол кезде жергілікті орташа уақыт $12:00$. Жер $1$ сағатта $15°$-қа бұрылады, сондықтан шығысқа қарай әр $15°$ сайын жергілікті уақыт $1$ сағатқа артық, әр $1°$ — $4$ минут.',
      'Гринвич меридианының ($λ = 0°$) жергілікті уақыты — бүкіләлемдік уақыт $"UT"$. Шығыс бойлығы $λ$ болатын жердің жергілікті уақыты: $$T_λ = "UT" + λ/{15°}$$',
      'Жер беті ені $15°$ болатын $24$ уақыт белдеуіне бөлінген. $n$-белдеудің барлық жерінде бір уақыт — белдеулік уақыт: $T_n = "UT" + n$. 2024 жылғы 1 наурыздан бастап бүкіл Қазақстан бір белдеулік уақытпен өмір сүреді: $"UTC"+5$.',
      'Сондықтан қаладағы жергілікті тал түстің белдеулік уақыты бойлыққа тәуелді: $$T = 12 + n - λ/{15°}, λ = 15°·(12 + n - T)$$ Мысалы, Ақтауда Күн меридиан арқылы Өскеменге қарағанда шамамен екі сағат кешірек өтеді.',
    ],
    steps: [
      'Қаланы таңдаңыз. Картада оның меридианы үзік сызықпен, ал Күн тал түс болатын меридиан сары сызықпен көрсетілген.',
      '«Бастау» батырмасымен уақытты жүргізіңіз. Күн пассаждық құралдың көру өрісіне кіргенде тоқтатып, минуттық батырмалармен Күн дискісінің центрін меридиан қылына дәл келтіріңіз.',
      'Белдеулік уақыт сағатының тілдерінен тал түстің уақытын (сағат пен минут) оқып енгізіңіз және кестеге жазыңыз: қаланың бойлығы $λ$ есептеледі.',
      'Кемінде бес қала үшін қайталаңыз. Батыс және шығыс қалалардағы тал түс уақытын салыстырыңыз.',
    ],
    questions: [
      'Неліктен Ақтауда тал түс белдеулік уақыт бойынша Алматыға қарағанда кеш болады? Айырмасы неше минут?',
      'Бүкіләлемдік уақыт $07:00$ болғанда Астанадағы ($λ = 71,45°$) жергілікті уақыт және белдеулік уақыт қандай?',
      'Белдеулік уақыттың жергілікті уақыттан артықшылығы неде? Кемшілігі ше?',
      'Неліктен бүкіл елге бір белдеулік уақыт енгізгенде батыс өңірлерде күн кеш батады?',
    ],
  },
  en: {
    aim: 'To study how local, zone and universal time are related: to measure the zone time of local noon in cities of Kazakhstan and to find each city’s longitude from it.',
    equipment: ['An outline map of Kazakhstan with time zones', 'A model transit instrument (a telescope with a meridian wire)', 'A clock showing zone time', 'A universal time clock'],
    theory: [
      'The moment the mean Sun crosses the meridian is local noon; the local mean time is then $12:00$. The Earth turns by $15°$ in $1$ hour, so for every $15°$ to the east the local time is $1$ hour later, and $4$ minutes for every $1°$.',
      'The local time of the Greenwich meridian ($λ = 0°$) is universal time $"UT"$. At east longitude $λ$ the local time is $$T_λ = "UT" + λ/{15°}$$',
      'The Earth is divided into $24$ time zones $15°$ wide. The whole of zone $n$ keeps one time, the zone time $T_n = "UT" + n$. Since 1 March 2024 the whole of Kazakhstan has kept a single zone time: $"UTC"+5$.',
      'So the zone time of local noon in a city depends on its longitude: $$T = 12 + n - λ/{15°}, λ = 15°·(12 + n - T)$$ For example, the Sun crosses the meridian in Aktau about two hours later than in Oskemen.',
    ],
    steps: [
      'Choose a city. On the map its meridian is dashed, and the meridian where it is noon now is the yellow line.',
      'Run the time with “Start”. When the Sun enters the field of the transit instrument, stop and use the minute buttons to put the centre of the Sun’s disc exactly on the meridian wire.',
      'Read the time of noon (hours and minutes) from the hands of the zone time clock, enter it and record it: the longitude $λ$ of the city is worked out.',
      'Repeat for at least five cities. Compare the time of noon in the western and eastern cities.',
    ],
    questions: [
      'Why is noon in Aktau later by zone time than in Almaty? By how many minutes?',
      'When universal time is $07:00$, what are the local time and the zone time in Astana ($λ = 71.45°$)?',
      'What is the advantage of zone time over local time? And the drawback?',
      'Why does the Sun set late in the western regions when one zone time is used for the whole country?',
    ],
  },
};

const W = 900, H = 500, LON0 = 44, LON1 = 90, MX = 30, MW = 840, LAT0 = 57, MY = 30, PXLAT = 10, PXMIN = 8;
const BORDER: [number, number][] = [[46.6, 48.4], [47.5, 50.4], [48.7, 50.6], [50.8, 51.6], [52.5, 51.5], [55, 50.6], [56.5, 51.1], [58.5, 50.8], [60, 51.9], [61, 53.9], [65, 54.6], [68.2, 55.3], [70.8, 55.2], [73.4, 53.6], [76.5, 54.2], [77.9, 53.3], [80, 50.8], [83.4, 51], [85, 50], [87.3, 49.1], [85.6, 47], [83, 47.2], [82.3, 45.5], [80.2, 45], [80, 42.9], [79.2, 42.7], [75, 42.8], [71, 42.6], [68.2, 40.6], [66.6, 41.2], [66, 42.9], [62, 43.5], [58.5, 45.6], [56, 45], [56, 41.3], [53, 42.1], [52.7, 42.5], [51.3, 43.2], [51, 44.5], [50.3, 44.5], [53, 45.3], [51.9, 47.1], [49.3, 46.5], [48.8, 47.4]];

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Қазақстанның уақыт белдеулері бар сұлба картасы, бүкіләлемдік уақыт, белдеулік уақыт сағаты және пассаждық құралдағы Күн', city: 'Қала', hh: 'Тал түс: сағат', mm: 'минут', h: 'сағ', min: 'мин', need: 'Сағат пен минутты енгізіңіз.', ok: 'Дұрыс оқылды!', bad: (t: string) => `Қате. Тал түс белдеулік уақыт бойынша ${t}.`, map: 'Қазақстанның сұлба картасы және уақыт белдеулері', noon: 'тал түс', ut: 'UT (Гринвич)', clock: 'Белдеулік уақыт, UTC+5', transit: 'Пассаждық құрал: меридиан қылы', east: 'Күн шығыс жақта', west: 'Күн батыс жақта', night: 'Түн', kz: 'Қазақстан: бүкіл елде UTC+5', col: { n: '№', c: 'Қала', t: 'Тал түс (UTC+5)', l: 'λ = 15°(17 − T)', lt: 'λ (карта)', d: 'Tλ − T5, мин', ch: 'Тексеру' }, chart: 'Тал түс уақытының бойлыққа тәуелділігі', start: 'Қаланы таңдап, уақытты жүргізіңіз. Күнді меридиан қылына келтіріп, сағаттан тал түсті оқыңыз.' },
      { scene: 'An outline map of Kazakhstan with time zones, universal time, a zone time clock and the Sun in a transit instrument', city: 'City', hh: 'Noon: hours', mm: 'minutes', h: 'h', min: 'min', need: 'Enter the hours and the minutes.', ok: 'Read correctly!', bad: (t: string) => `Wrong. Noon by zone time is at ${t}.`, map: 'Outline map of Kazakhstan with time zones', noon: 'noon', ut: 'UT (Greenwich)', clock: 'Zone time, UTC+5', transit: 'Transit instrument: meridian wire', east: 'The Sun is to the east', west: 'The Sun is to the west', night: 'Night', kz: 'Kazakhstan: UTC+5 in the whole country', col: { n: 'No.', c: 'City', t: 'Noon (UTC+5)', l: 'λ = 15°(17 − T)', lt: 'λ (map)', d: 'Tλ − T5, min', ch: 'Check' }, chart: 'Time of noon against longitude', start: 'Choose a city and run the time. Put the Sun on the meridian wire and read the time of noon on the clock.' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let ci = 7, ut = 6, run = false;
    const city = () => CITIES[ci];
    const X = (lon: number) => MX + ((lon - LON0) / (LON1 - LON0)) * MW;
    const Y = (lat: number) => MY + (LAT0 - lat) * PXLAT;
    const cS = c.select<string>({ label: S.city, options: CITIES.map((x, i) => ({ value: String(i), text: x[c.lang] })), value: String(ci), onChange: (v) => { ci = Number(v); hE.clear(); mE.clear(); } });
    const step = (m: number) => () => { ut = wrap24(ut + m / 60); };
    const runB = c.button(c.w.start, () => { run = !run; runB.textContent = run ? c.w.stop : c.w.start; }, 'pri');
    const hE = c.entry({ label: S.hh, unit: S.h, width: '4em' });
    const mE = c.entry({ label: S.mm, unit: S.min, width: '4em' });
    type Row = { name: string; T: number; lon: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const hh = hE.read(), mm = mE.read(), x = city();
      if (hh === null || mm === null || mm < 0 || mm >= 60) { c.msg.say(S.need); return; }
      const T = hh + mm / 60, truth = noonZoneTime(x.lon), ok = Math.abs(T - truth) <= 1 / 60 + 1e-9;
      table.add({ name: x[c.lang], T, lon: x.lon, ok });
      dots.points.push([T, lonFromNoon(T)]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(hm(truth)));
      c.result({ city: x.id, noon: T, lon: lonFromNoon(T), correct: ok ? 1 : 0 });
    }, 'pri');
    c.panel(c.group('', cS.el, c.acts(runB, c.button('◀ 10 ' + S.min, step(-10)), c.button('◀ 1 ' + S.min, step(-1)), c.button('1 ' + S.min + ' ▶', step(1)), c.button('10 ' + S.min + ' ▶', step(10)))), c.group('', hE.el, mE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.c, cell: (r) => r.name },
      { head: S.col.t, cell: (r) => hm(r.T) },
      { head: S.col.l, cell: (r) => c.n(lonFromNoon(r.T), 2) + '°' },
      { head: S.col.lt, cell: (r) => c.n(r.lon, 2) + '°' },
      { head: S.col.d, cell: (r) => c.n((12 - r.T) * 60, 0) },
      { head: S.col.ch, cell: (r) => mark(r.ok) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('T, сағ (UTC+5)', 'T, h (UTC+5)'), yLabel: c.t('λ, °', 'λ, °'), x: [11, 14], y: [45, 90] });
    chart.add({ name: '', color: '#adb5bd', points: [[11, lonFromNoon(11)], [14, lonFromNoon(14)]], dash: [5, 4] });
    const dots = chart.add({ name: '', color: '#2f6fdf', points: [], dots: true });
    chart.draw();

    const clock = (cx: number, cy: number, r: number, t: number) => {
      kit.circle(ctx, cx, cy, r + 8, '#dfe2e7', D.line, 1.5);
      kit.circle(ctx, cx, cy, r, '#fff', D.line, 1);
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * 2 * Math.PI - Math.PI / 2, L = i % 5 ? 5 : 11;
        kit.line(ctx, cx + (r - 2) * Math.cos(a), cy + (r - 2) * Math.sin(a), cx + (r - 2 - L) * Math.cos(a), cy + (r - 2 - L) * Math.sin(a), D.ink, i % 5 ? 1 : 2);
        if (i % 5 === 0) kit.txt(ctx, String(i / 5 || 12), cx + (r - 24) * Math.cos(a), cy + (r - 24) * Math.sin(a), { size: 14, weight: 600 });
      }
      const m = (t * 60) % 60, hA = ((t % 12) / 12) * 2 * Math.PI - Math.PI / 2, mA = (m / 60) * 2 * Math.PI - Math.PI / 2;
      kit.line(ctx, cx, cy, cx + r * 0.5 * Math.cos(hA), cy + r * 0.5 * Math.sin(hA), D.ink, 5);
      kit.line(ctx, cx, cy, cx + r * 0.85 * Math.cos(mA), cy + r * 0.85 * Math.sin(mA), D.ink, 2.5);
      kit.circle(ctx, cx, cy, 5, D.red, null);
    };

    c.view3d(() => ({ city: city(), ut, run }));
    c.loop((dt) => {
      if (run) ut = wrap24(ut + (dt * 4) / 60);
      const x = city();
      st.begin();
      // ── map with zone belts
      kit.txt(ctx, S.map, MX, 14, { size: 12, weight: 600, align: 'left' });
      kit.txt(ctx, S.kz, MX + MW, 14, { size: 11, color: D.red, align: 'right' });
      ctx.save(); ctx.beginPath(); ctx.rect(MX, MY, MW, 170); ctx.clip();
      for (let n = 3; n <= 6; n++) {
        const a = X(n * 15 - 7.5), b = X(n * 15 + 7.5);
        ctx.fillStyle = n % 2 ? '#eef3fb' : '#f6f1e6'; ctx.fillRect(a, MY, b - a, 170);
        kit.line(ctx, X(n * 15), MY, X(n * 15), MY + 170, D.rule, 1);
        kit.txt(ctx, `${n} (UTC+${n})`, Math.max(MX + 40, Math.min(MX + MW - 40, X(n * 15))), MY + 10, { size: 10, color: D.mute, bg: 'rgba(255,255,255,0.7)' });
        kit.line(ctx, b, MY, b, MY + 170, D.mute, 1, [6, 4]);
      }
      ctx.fillStyle = 'rgba(255,212,59,0.18)'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5; ctx.beginPath();
      BORDER.forEach(([lo, la], i) => (i ? ctx.lineTo(X(lo), Y(la)) : ctx.moveTo(X(lo), Y(la)))); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      for (let lon = 45; lon <= 90; lon += 15) kit.txt(ctx, `${lon}°`, X(lon), MY + 180, { size: 10, color: D.mute });
      kit.line(ctx, X(x.lon), MY, X(x.lon), MY + 170, D.red, 1.2, [4, 3]);
      const nl = ((15 * (12 - ut) + 540) % 360) - 180; // longitude where it is noon now
      if (nl >= LON0 && nl <= LON1) {
        kit.line(ctx, X(nl), MY, X(nl), MY + 170, '#f0b400', 2.5);
        kit.circle(ctx, X(nl), MY + 26, 8, '#ffd43b', D.orange, 1.5);
        const lft = X(nl) > MX + MW - 80;
        kit.txt(ctx, S.noon, X(nl) + (lft ? -12 : 12), MY + 26, { size: 10, color: D.orange, align: lft ? 'right' : 'left', weight: 600, bg: 'rgba(255,255,255,0.8)' });
      }
      for (const [i, q] of CITIES.entries()) {
        const sel = i === ci;
        kit.circle(ctx, X(q.lon), Y(q.lat), sel ? 5 : 3.5, sel ? D.red : D.ink, sel ? '#fff' : null, 1.5);
        kit.txt(ctx, q[c.lang], X(q.lon) + 6, Y(q.lat) - 8, { size: sel ? 12 : 10, align: 'left', weight: sel ? 700 : 400, color: sel ? D.red : D.ink });
      }
      // ── clocks
      readout(ctx, 30, 240, 190, S.ut, hm(ut));
      kit.txtWrap(ctx, c.t('Уақыт орташа Күн бойынша есептеледі (уақыт теңдеуі ескерілмейді).', 'Time is counted by the mean Sun (the equation of time is ignored).'), 30, 316, 190, { size: 11, color: D.mute, align: 'left' });
      const tz = zoneTime(ut, ZONE_KZ);
      clock(360, 362, 100, tz);
      kit.txt(ctx, S.clock, 360, 486, { size: 12, weight: 600 });
      // ── transit instrument
      const TX = 680, TY = 362, TR = 110, ha = sunHourAngleMin(ut, x.lon), day = Math.abs(ha) < 360;
      kit.txt(ctx, S.transit, TX, 238, { size: 12, weight: 600 });
      kit.circle(ctx, TX, TY, TR + 6, '#495057', null);
      kit.circle(ctx, TX, TY, TR, day ? '#dbe8f7' : '#1f2a44', null);
      ctx.save(); ctx.beginPath(); ctx.arc(TX, TY, TR, 0, Math.PI * 2); ctx.clip();
      if (day && Math.abs(ha * PXMIN) < TR + 20) kit.circle(ctx, TX + ha * PXMIN, TY, 8.5, '#ffd43b', D.orange, 1.5);
      kit.line(ctx, TX, TY - TR, TX, TY + TR, D.ink, 1);
      for (const k of [-1, 1]) kit.line(ctx, TX + k * 5 * PXMIN, TY - TR, TX + k * 5 * PXMIN, TY + TR, 'rgba(20,17,15,0.35)', 0.8, [3, 3]);
      kit.line(ctx, TX - TR, TY, TX + TR, TY, 'rgba(20,17,15,0.35)', 0.8);
      ctx.restore();
      kit.txt(ctx, c.t('Ш', 'E'), TX - TR - 14, TY, { size: 12, weight: 700, color: D.mute });
      kit.txt(ctx, c.t('Б', 'W'), TX + TR + 14, TY, { size: 12, weight: 700, color: D.mute });
      if (!day) kit.txt(ctx, S.night, TX, TY + 40, { size: 12, color: '#fff' });
      else if (Math.abs(ha * PXMIN) >= TR) kit.txt(ctx, ha < 0 ? '← ' + S.east : S.west + ' →', TX, TY + 40, { size: 12, color: D.ink, bg: 'rgba(255,255,255,0.8)' });
      kit.txt(ctx, x[c.lang], TX, TY + TR + 22, { size: 12, color: D.red, weight: 600 });
    });
    c.msg.say(S.start);
  },
});
