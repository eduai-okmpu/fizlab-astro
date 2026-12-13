/** 8.6-7 Warm a magnet in water and watch its field fall; heat nickel in a flame and find where it stops being attracted. */
import * as kit from '../../kit';
import { MAGNETS, field, nickelM, RELEASE, releaseT } from './physics';
import { dialMeter } from '../_lib/C-magnet';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Магниттің магнит өрісінің температураға тәуелділігін зерттеу және никельдің магниттік қасиетін жоғалтатын температураны (Кюри нүктесін) анықтау.',
    equipment: ['Ферритті және неодимдік магниттер', 'Сұйық термометр ($0–100$ °C)', 'Тесламетр', 'Су құйылған стақан, электр плиткасы', 'Никель пластинка, жіңішке сым, штатив', 'Спиртовка, термопарамен өлшейтін термометр ($0–500$ °C)'],
    theory: [
      'Қыздырғанда заттың бөлшектерінің жылулық қозғалысы күшейеді де, домендердегі магниттік реттілікті бұзады. Сондықтан магнит қызғанда оның өрісі әлсірейді. Ферритті магниттің өрісі әр градус сайын шамамен $0,2$ %-ға, неодимдік магниттікі $0,12$ %-ға кемиді.',
      'Магниттің салыстырмалы өзгерісі: $$ε = {B - B_{20}}/{B_{20}}·100%$$ Неодимдік магнитті $80$ °C-тан жоғары қыздырса, ол салқындағаннан кейін де өрісінің бір бөлігін жоғалтады.',
      'Әр ферромагнетиктің Кюри нүктесі деп аталатын температурасы бар. Одан жоғары температурада зат ферромагниттік қасиетін жоғалтады. Никель үшін $t_К = 358$ °C, темір үшін $770$ °C.',
    ],
    steps: [
      '«Судағы магнит» тәжірибесін таңдаңыз. Термометр мен тесламетр көрсетулерін оқып, кестеге жазыңыз.',
      'Плитканы қосып, суды $20$ °C-тан $90$ °C-қа дейін қыздырыңыз. Әр $10$ °C сайын $t$ пен $B$ мәндерін жазыңыз. $B(t)$ графигін салыңыз.',
      'Суды салқын суға ауыстырып, магниттің өрісі қалпына келгенін тексеріңіз.',
      '«Никель және жалын» тәжірибесін таңдап, спиртовканы жағыңыз. Никель пластинка магниттен құлаған кездегі температураны оқып, жазыңыз.',
    ],
    questions: [
      'Температура артқанда магнит өрісі қалай өзгереді? Неге?',
      'Қай магниттің өрісі температураға көбірек тәуелді?',
      'Никель пластинка неге магниттен құлап, салқындаған соң қайта тартылады?',
      'Неге магниттерді қатты қыздыруға болмайды?',
    ],
  },
  en: {
    aim: 'To study how the field of a magnet depends on temperature and to find the temperature at which nickel loses its magnetic properties (the Curie point).',
    equipment: ['A ferrite magnet and a neodymium magnet', 'A liquid thermometer ($0–100$ °C)', 'A teslameter', 'A beaker of water and a hot plate', 'A nickel plate, thin wire and a stand', 'A spirit lamp and a thermocouple thermometer ($0–500$ °C)'],
    theory: [
      'Heating makes the particles of a substance move more and spoils the magnetic order in the domains. So a magnet gets weaker when it warms up. The field of a ferrite magnet falls by about $0.2$ % per degree, that of a neodymium magnet by $0.12$ %.',
      'The relative change of the field is $$ε = {B - B_{20}}/{B_{20}}·100%$$ If a neodymium magnet is heated above $80$ °C, it keeps part of the loss even after it cools down.',
      'Every ferromagnet has a temperature called its Curie point. Above it the substance is no longer ferromagnetic. For nickel $t_C = 358$ °C, for iron $770$ °C.',
    ],
    steps: [
      'Choose "Magnet in water". Read the thermometer and the teslameter and enter both.',
      'Turn the hot plate on and warm the water from $20$ °C to $90$ °C. Every $10$ °C enter $t$ and $B$. Plot $B(t)$.',
      'Replace the water with cold water and check whether the field comes back.',
      'Choose "Nickel in a flame" and light the spirit lamp. Read and enter the temperature at which the nickel plate falls away from the magnet.',
    ],
    questions: [
      'How does the field of a magnet change as the temperature rises? Why?',
      'Which magnet depends more on temperature?',
      'Why does the nickel plate fall away from the magnet and come back after it cools?',
      'Why must magnets not be heated strongly?',
    ],
  },
};

const W = 900, H = 470, TX = 232, T0Y = 372, PXC = 2;
type Mode = 'water' | 'nickel';
type Row = { mode: Mode; mag: number; t: number; B: number | null; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Плиткадағы стақан, судағы магнит, термометр мен тесламетр; немесе спиртовка, никель пластинка және магнит', mode: 'Тәжірибе', modes: { water: 'Судағы магнит', nickel: 'Никель және жалын' }, mag: 'Магнит', heatOn: 'Қыздыруды қосу', heatOff: 'Қыздыруды өшіру', cold: 'Суық суға ауыстыру', fresh: 'Жаңа магнит', t: 'Температура t', B: 'Тесламетр көрсетуі B', needW: 't мен B мәндерін жазыңыз.', needN: 'Пластинка құлаған кездегі температураны жазыңыз.', ok: 'Дұрыс!', badW: (t: string, b: string) => `Қате. t = ${t} °C, B = ${b} мТл.`, badN: (t: string) => `Қате. Пластинка шамамен ${t} °C-та құлайды.`, zoom: 'Термометр (ұлғайтылған)', fell: 'Пластинка құлады! Қызыл белгі сол кездегі температураны көрсетеді.', col: { n: '№', e: 'Тәжірибе', m: 'Магнит', t: 't, °C', B: 'B, мТл', ch: 'Тексеру' }, chart: 'Магнит өрісінің температураға тәуелділігі', tc: 'Термопара', tm: 'Тесламетр', ni: 'Никель' },
      { scene: 'A beaker on a hot plate with a magnet in the water, a thermometer and a teslameter; or a spirit lamp, a nickel plate and a magnet', mode: 'Experiment', modes: { water: 'Magnet in water', nickel: 'Nickel in a flame' }, mag: 'Magnet', heatOn: 'Turn the heating on', heatOff: 'Turn the heating off', cold: 'Change to cold water', fresh: 'New magnet', t: 'Temperature t', B: 'Teslameter reading B', needW: 'Enter t and B.', needN: 'Enter the temperature at which the plate fell.', ok: 'Correct!', badW: (t: string, b: string) => `Wrong. t = ${t} °C, B = ${b} mT.`, badN: (t: string) => `Wrong. The plate falls at about ${t} °C.`, zoom: 'Thermometer (close-up)', fell: 'The plate fell! The red mark shows the temperature at that moment.', col: { n: 'No.', e: 'Experiment', m: 'Magnet', t: 't, °C', B: 'B, mT', ch: 'Check' }, chart: 'Field of the magnet against temperature', tc: 'Thermocouple', tm: 'Teslameter', ni: 'Nickel' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: Mode = 'water', mi = 0, heat = false, T = 20, tTop = 20, Tn = 20, held = true, th = 0.47, mark = -1, shown = 0;
    const mag = () => MAGNETS[mi];
    const B = () => field(mag().B20, mag().k, mag().tMax, T, tTop);
    const fresh = () => { T = 20; tTop = 20; Tn = 20; held = true; mark = -1; heat = false; hB.textContent = S.heatOn; tE.clear(); bE.clear(); };
    const mS = c.select<Mode>({ label: S.mode, options: (['water', 'nickel'] as Mode[]).map((v) => ({ value: v, text: S.modes[v] })), value: 'water', onChange: (v) => { mode = v; fresh(); magS.setDisabled(v === 'nickel'); bE.el.style.display = v === 'nickel' ? 'none' : ''; } });
    const magS = c.select<string>({ label: S.mag, options: MAGNETS.map((m, i) => ({ value: String(i), text: m[c.lang] })), value: '0', onChange: (v) => { mi = Number(v); fresh(); } });
    const hB = c.button(S.heatOn, () => { heat = !heat; hB.textContent = heat ? S.heatOff : S.heatOn; });
    const coldB = c.button(S.cold, () => { T = 20; Tn = 20; held = true; });
    const fB = c.button(S.fresh, fresh);
    const tE = c.entry({ label: S.t, unit: '°C' });
    const bE = c.entry({ label: S.B, unit: c.t('мТл', 'mT') });
    const recB = c.button(c.w.record, () => {
      const t = tE.read(), b = bE.read();
      if (mode === 'water') {
        if (t === null || b === null) { c.msg.say(S.needW); return; }
        const ok = Math.abs(t - T) <= 0.6 && Math.abs(b - B()) <= 0.6;
        table.add({ mode, mag: mi, t, B: b, ok });
        series[mi].points.push([t, b]); chart.draw();
        c.msg.say(ok ? S.ok : S.badW(c.n(T, 0), c.n(B(), 0)));
        c.result({ magnet: mag().id, t, B_mT: b });
      } else {
        if (t === null || mark < 0) { c.msg.say(S.needN); return; }
        const ok = Math.abs(t - releaseT()) <= 6;
        table.add({ mode, mag: -1, t, B: null, ok });
        c.msg.say(ok ? S.ok : S.badN(c.n(releaseT(), 0)));
        c.result({ nickel_release_C: t });
      }
    }, 'pri');
    c.panel(c.group('', mS.el, magS.el, c.acts(hB, coldB, fB)), c.group('', tE.el, bE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.e, cell: (r) => S.modes[r.mode] },
      { head: S.col.m, cell: (r) => (r.mag < 0 ? S.ni : MAGNETS[r.mag][c.lang]) },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.B, cell: (r) => (r.B === null ? '—' : c.n(r.B, 0)) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 't, °C', yLabel: c.t('B, мТл', 'B, mT'), x: [20, 100], y: [0, 90], legend: true });
    const series = MAGNETS.map((m, i) => chart.add({ name: m[c.lang], color: ['#9a6b3f', '#2f6fdf'][i], points: [], dots: true }));

    const thermo = () => {
      kit.box(ctx, TX - 13, 150, 26, 240, '#fff', D.line, 12);
      ctx.fillStyle = D.red; ctx.fillRect(TX - 3, T0Y - T * PXC, 6, T * PXC + 14); kit.circle(ctx, TX, T0Y + 14, 9, D.red, null);
      kit.scale(ctx, { x: TX + 5, y: T0Y, from: 0, to: 100, px: PXC, minor: 1, major: 10, vertical: true, side: 1, tick: 7, size: 8 });
    };
    c.loop((dt) => {
      if (mode === 'water') {
        T = heat ? Math.min(95, T + 1.5 * dt) : Math.max(20, T - 0.03 * (T - 20) * dt);
        tTop = Math.max(tTop, T);
      } else {
        const inFlame = held;
        Tn = heat && inFlame ? Tn + (520 - Tn) * 0.12 * dt : Tn - (Tn - 20) * 0.25 * dt;
        if (held && nickelM(Tn) < RELEASE) { held = false; mark = Tn; c.msg.say(S.fell); }
        else if (!held && nickelM(Tn) > 0.5) held = true;
        th += ((held ? 0.47 : 0) - th) * Math.min(1, dt * (held ? 3 : 1.5));
      }
      st.begin();
      if (mode === 'water') {
        shown += (B() - shown) * Math.min(1, dt * 5);
        kit.box(ctx, 150, 400, 230, 34, '#5b616b', D.ink, 4);
        kit.box(ctx, 175, 392, 180, 10, heat ? '#e8590c' : '#868e96', null, 2);
        ctx.fillStyle = `rgba(${126 + T},${186 - T * 0.6},${236 - T},0.55)`; ctx.fillRect(182, 250, 166, 140);
        ctx.strokeStyle = D.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(180, 200); ctx.lineTo(180, 391); ctx.lineTo(350, 391); ctx.lineTo(350, 200); ctx.stroke();
        kit.line(ctx, 316, 90, 316, 300, '#555', 1.2); kit.box(ctx, 300, 300, 46, 46, mi ? '#9aa1ab' : '#4a4f57', D.ink, 3);
        kit.txt(ctx, 'N', 323, 323, { size: 12, weight: 700, color: '#fff' });
        kit.box(ctx, 351, 316, 200, 12, '#5b616b', D.ink, 4); kit.line(ctx, 551, 322, 720, 210, '#333', 2);
        thermo();
        dialMeter(ctx, 720, 120, 90, shown, { max: 100, minor: 1, major: 10, unit: c.t('мТл', 'mT'), lang: c.lang, digits: 0 });
        kit.txt(ctx, S.tm, 720, 236, { size: 12, color: D.mute });
        const yT = T0Y - T * PXC;
        kit.inset(ctx, [TX - 16, yT - 22, 50, 44], [600, 280, 260, 170], thermo, S.zoom);
      } else {
        kit.box(ctx, 80, 430, 460, 14, D.wood, D.woodDark, 2);
        kit.box(ctx, 100, 30, 10, 400, '#c3c7cf', D.metalDark, 2); kit.box(ctx, 100, 30, 230, 10, '#c3c7cf', D.metalDark, 2);
        kit.box(ctx, 384, 180, 120, 40, '#4a4f57', D.ink, 3); kit.txt(ctx, 'N', 398, 200, { size: 13, weight: 700, color: '#fff' });
        kit.line(ctx, 504, 200, 520, 200, D.metalDark, 4); kit.box(ctx, 520, 170, 10, 260, '#c3c7cf', D.metalDark, 2);
        const px = 300 + Math.sin(th) * 170, py = 40 + Math.cos(th) * 170;
        kit.line(ctx, 300, 40, px, py, '#555', 1.2);
        const hot = kit.clamp((Tn - 200) / 300, 0, 1);
        kit.box(ctx, px - 10, py, 20, 34, `rgb(${170 + 80 * hot},${170 - 40 * hot},${170 - 90 * hot})`, D.ink, 2);
        kit.box(ctx, 340, 360, 60, 70, 'rgba(200,215,235,0.8)', D.glass, 6); kit.box(ctx, 364, 348, 12, 12, '#999', D.ink, 1);
        if (heat) { ctx.fillStyle = 'rgba(255,150,40,0.85)'; ctx.beginPath(); ctx.ellipse(370, 300, 11, 46 + 3 * Math.sin(Tn), 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(80,120,255,0.5)'; ctx.beginPath(); ctx.ellipse(370, 330, 6, 16, 0, 0, Math.PI * 2); ctx.fill(); }
        kit.line(ctx, px + 10, py + 30, 640, 260, '#c92a2a', 1.4);
        const tip = dialMeter(ctx, 720, 160, 110, Tn, { max: 500, minor: 10, major: 100, unit: '°C', lang: c.lang, digits: 0 });
        if (mark > 0) dialMeter(ctx, 720, 160, 110, mark, { max: 500, minor: 10, major: 100, unit: '°C', lang: c.lang, digits: 0, color: 'rgba(214,69,53,0.0)' });
        if (mark > 0) { const a = Math.PI * 1.2 + (mark / 500) * Math.PI * 0.6; kit.line(ctx, 720 + Math.cos(a) * 70, 160 + Math.sin(a) * 70, 720 + Math.cos(a) * 106, 160 + Math.sin(a) * 106, D.red, 4); }
        kit.line(ctx, 720, 160, tip[0], tip[1], D.ink, 2.2);
        kit.txt(ctx, S.tc, 720, 290, { size: 12, color: D.mute });
        kit.txt(ctx, S.ni, px + 18, py + 48, { size: 11, color: D.mute, align: 'left' });
      }
    });
    c.msg.say(c.t('Қыздыруды қосып, термометр мен тесламетрді бақылаңыз.', 'Turn the heating on and watch the thermometer and the teslameter.'));
  },
});
