/** 9.4C-1 Research: how new technologies affect the environment. A calculator comparing CO₂ and land use of energy sources for a town, plus a project plan. */
import * as kit from '../../kit';
import { SOURCES, TREE_KG, co2Tonnes, landKm2, installedMW, treesFor } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Әртүрлі энергия көздерінің қоршаған ортаға әсерін (көмірқышқыл газының шығарындылары, алып жатқан жер ауданы) нақты деректер бойынша салыстыру және жаңа технологиялардың әсері туралы шағын зерттеу жобасын дайындау.',
    equipment: ['Энергия көздерінің деректер кестесі (IPCC, БҰҰ ЕЭК бағалаулары)', 'Қала электр тұтынуының калькуляторы', 'Жоба парағы'],
    theory: [
      'Электр энергиясын өндірудің толық циклінде (құрылыс, отын өндіру, жұмыс, кәдеге жарату) көмірқышқыл газы бөлінеді. Оның $1 "кВт·сағ"$ энергияға келетін мөлшерін $k$ (г/кВт·сағ) деп белгілейік. Жылдық шығарынды: $$m = k·E$$ Егер $k$ г/кВт·сағ, ал $E$ ГВт·сағ болса, $m$ тоннамен шығады.',
      'Станция бір жыл бойы толық қуатпен жұмыс істемейді. Пайдалану коэффициенті $η_п$ ескерілсе, қажетті белгіленген қуат: $$P = E/{η_п·t}$$ мұндағы $t = 8760 "сағ"$ — бір жыл.',
      'Станция мен оның инфрақұрылымы алып жатқан жер: $S = s·E$, мұндағы $s$ — 1 МВт·сағ энергияға келетін аудан (м²). Жел станцияларында бұл ауданның көп бөлігі — турбиналар арасындағы бос жер, онда егін егуге болады.',
      'Қазақстанда электр энергиясының басым бөлігі көмірден өндіріледі, сондықтан жаңартылатын көздер мен атом энергетикасын дамыту шарттары зерттеудің маңызды тақырыбы.',
    ],
    steps: [
      'Қаланың жылдық электр тұтынуын $E$ таңдаңыз. Энергия көзін таңдап, жылдық CO₂ шығарындысын $m = k·E$ (мың тоннамен) есептеп, енгізіңіз.',
      'Барлық алты энергия көзі үшін есептеп, кестеге жазыңыз. Жер ауданын және қажетті қуатты салыстырыңыз.',
      'Жоба: бір жаңа технологияны таңдаңыз (электромобиль, LED шамдар, смартфондар, күн панельдері, деректер орталықтары т.б.). Оның пайдасы мен зиянын деректермен сипаттаңыз.',
      'Жобаны құрыңыз: мәселе → сандық деректер мен есептеу → салыстыру кестесі → қорытынды және ұсыныс. 3–5 слайдтан тұратын таныстырылым дайындаңыз.',
    ],
    questions: [
      'Қай энергия көзі $1 "кВт·сағ"$ үшін ең көп CO₂ бөледі? Ең азы қайсы?',
      'Көмір станциясын жел станциясымен алмастырғанда қаланың шығарындысы жылына қанша тоннаға азаяды? Бұл үшін қанша жер қажет?',
      'Неге күн станциясының белгіленген қуаты атом станциясынан бірнеше есе үлкен болуы керек?',
      'Сіздің ойыңызша, Қазақстан үшін қандай энергия көздерінің үйлесімі ең тиімді? Жауабыңызды деректермен негіздеңіз.',
    ],
  },
  en: {
    aim: 'To compare the effect of different energy sources on the environment (carbon dioxide emissions, land use) using real data, and to prepare a short research project on the impact of new technologies.',
    equipment: ['A data table of energy sources (IPCC and UNECE estimates)', 'A calculator for a town’s electricity use', 'A project sheet'],
    theory: [
      'Over the whole life cycle of making electricity (building, fuel, running, dismantling) carbon dioxide is released. Let $k$ (g/kWh) be the amount per $1 "kWh"$. The yearly emission is $$m = k·E$$ With $k$ in g/kWh and $E$ in GWh, $m$ comes out in tonnes.',
      'A power plant does not run at full power all year. With the capacity factor $η_c$ the installed power needed is $$P = E/{η_c·t}$$ where $t = 8760 "h"$ is one year.',
      'The land taken by a plant and its infrastructure is $S = s·E$, where $s$ is the area per MWh a year (m²). For wind farms most of this area is the space between turbines, which can still be farmed.',
      'Most of Kazakhstan’s electricity comes from coal, so the prospects of renewable and nuclear power are an important topic to research.',
    ],
    steps: [
      'Choose the town’s yearly electricity use $E$. Choose an energy source, work out the yearly CO₂ emission $m = k·E$ (in thousand tonnes) and enter it.',
      'Do this for all six sources and record them. Compare the land area and the installed power needed.',
      'Project: choose one new technology (electric cars, LED lamps, smartphones, solar panels, data centres, etc.). Describe its benefits and harms with data.',
      'Build the project: problem → numbers and calculations → a comparison table → conclusion and recommendation. Prepare a talk of 3–5 slides.',
    ],
    questions: [
      'Which energy source releases the most CO₂ per $1 "kWh"$? Which the least?',
      'If the town replaced a coal plant with a wind farm, by how many tonnes a year would its emission fall? How much land would be needed?',
      'Why must the installed power of a solar plant be several times larger than that of a nuclear plant?',
      'In your opinion, which mix of energy sources suits Kazakhstan best? Support your answer with data.',
    ],
  },
};

const W = 900, H = 470, RX = 400, RY = 74, RH = 34, BX1 = 405, BW1 = 200, BX2 = 650, BW2 = 200;

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Қала, электр станциясы және энергия көздерін салыстыратын бағаналы диаграммалар', E: 'Қаланың жылдық тұтынуы E', src: 'Энергия көзі', m: 'Жылдық CO₂ шығарындысы m', GWh: 'ГВт·сағ', kt: 'мың т', need: 'm мәнін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. m = k·E ≈ ${v} мың т.`, co2: 'CO₂, г/кВт·сағ', land: 'Жер, м² / (МВт·сағ)', year: 'жылына', town: 'Қала', P: 'Қажетті қуат', S: 'Жер ауданы', fields: 'футбол алаңы', trees: 'Осы CO₂-ні сіңіру үшін ағаш', mln: 'млн', MW: 'МВт', km2: 'км²', cf: 'пайдалану коэфф.', ask: 'CO₂ = ? (есептеңіз)', col: { n: '№', s: 'Көз', E: 'E, ГВт·сағ', m: 'm (сіздің), мың т', mt: 'm, мың т', S: 'S, км²', P: 'P, МВт', ch: 'Тексеру' }, chart: 'Жылдық CO₂ шығарындысы мен тұтынудың байланысы' },
      { scene: 'A town, a power plant and bar charts comparing energy sources', E: 'Town’s yearly use E', src: 'Energy source', m: 'Yearly CO₂ emission m', GWh: 'GWh', kt: 'thousand t', need: 'Enter m.', ok: 'Correct!', bad: (v: string) => `Wrong. m = k·E ≈ ${v} thousand t.`, co2: 'CO₂, g/kWh', land: 'Land, m² / (MWh·year)', year: 'a year', town: 'Town', P: 'Installed power', S: 'Land area', fields: 'football pitches', trees: 'Trees to take up this CO₂', mln: 'million', MW: 'MW', km2: 'km²', cf: 'capacity factor', ask: 'CO₂ = ? (work it out)', col: { n: 'No.', s: 'Source', E: 'E, GWh', m: 'm (yours), thousand t', mt: 'm, thousand t', S: 'S, km²', P: 'P, MW', ch: 'Check' }, chart: 'Yearly CO₂ emission against electricity use' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let si = 0, E = 500, done = new Set<string>();
    const src = () => SOURCES[si];
    const key = () => `${si}:${E}`;
    const eS = c.slider({ label: S.E, unit: S.GWh, min: 50, max: 2000, step: 10, value: E, digits: 0, onInput: (v) => { E = v; mE.clear(); } });
    const sSel = c.select<string>({ label: S.src, options: SOURCES.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { si = Number(v); mE.clear(); } });
    const mE = c.entry({ label: S.m, unit: S.kt });
    type Row = { s: number; E: number; m: number; ok: boolean };
    const recB = c.button(c.w.record, () => {
      const v = mE.read();
      if (v === null) { c.msg.say(S.need); return; }
      const t = co2Tonnes(src().co2, E) / 1000, ok = Math.abs(v - t) <= 0.02 * t + 0.05;
      table.add({ s: si, E, m: v, ok });
      if (ok) done.add(key());
      (series[si].points as [number, number][]).push([E, v]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 1)));
      c.result({ source: src().id, E_GWh: E, co2_kt: v });
    }, 'pri');
    c.panel(c.group('', eS.el, sSel.el), c.group('', mE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => SOURCES[r.s][L] },
      { head: S.col.E, cell: (r) => c.n(r.E, 0) },
      { head: S.col.m, cell: (r) => c.n(r.m, 1) },
      { head: S.col.mt, cell: (r) => c.n(co2Tonnes(SOURCES[r.s].co2, r.E) / 1000, 1) },
      { head: S.col.S, cell: (r) => c.n(landKm2(SOURCES[r.s].land, r.E), 2) },
      { head: S.col.P, cell: (r) => c.n(installedMW(r.E, SOURCES[r.s].cf), 0) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('E, ГВт·сағ', 'E, GWh'), yLabel: c.t('m, мың т', 'm, thousand t'), x: [0, 2000], y: [0, 1700], legend: true });
    const COLS = ['#3d4048', '#d9822b', '#1d6fd8', '#e0b020', '#2f8a4a', '#7a4fc2'];
    const series = SOURCES.map((x, i) => chart.add({ name: x[L], color: COLS[i], points: [], dots: true }));

    const plant = (x: number, y: number, id: string, T: number) => {
      kit.box(ctx, x - 70, y + 40, 140, 8, D.grass, null, 2);
      if (id === 'coal' || id === 'gas') {
        kit.box(ctx, x - 50, y, 60, 40, '#c9ced6', D.line, 2);
        kit.box(ctx, x + 18, y - 40, 14, 80, id === 'coal' ? '#8a5a44' : '#a7adb7', D.line, 2);
        for (let i = 0; i < 4; i++) { const p = (T * 0.4 + i / 4) % 1; ctx.fillStyle = `rgba(110,110,120,${(id === 'coal' ? 0.45 : 0.2) * (1 - p)})`; ctx.beginPath(); ctx.arc(x + 25 + p * 30, y - 46 - p * 40, 6 + p * 14, 0, Math.PI * 2); ctx.fill(); }
      } else if (id === 'nuclear') {
        ctx.fillStyle = '#d9dbe1'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x - 55, y + 40); ctx.quadraticCurveTo(x - 40, y - 10, x - 50, y - 30); ctx.lineTo(x - 10, y - 30); ctx.quadraticCurveTo(x - 20, y - 10, x - 5, y + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
        for (let i = 0; i < 3; i++) { const p = (T * 0.3 + i / 3) % 1; ctx.fillStyle = `rgba(255,255,255,${0.9 * (1 - p)})`; ctx.strokeStyle = `rgba(180,190,200,${1 - p})`; ctx.beginPath(); ctx.arc(x - 30, y - 38 - p * 30, 10 + p * 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = '#c9ced6'; ctx.beginPath(); ctx.arc(x + 30, y + 40, 26, Math.PI, 0); ctx.fill(); ctx.stroke();
      } else if (id === 'wind') {
        for (const dx of [-38, 3, 44]) {
          kit.line(ctx, x + dx, y + 40, x + dx, y - 20, D.line, 3);
          for (let k = 0; k < 3; k++) { const a = T * 2 + (k * 2 * Math.PI) / 3; kit.line(ctx, x + dx, y - 20, x + dx + Math.cos(a) * 26, y - 20 + Math.sin(a) * 26, D.metalDark, 3); }
        }
      } else if (id === 'solar') {
        for (let k = 0; k < 4; k++) { ctx.fillStyle = '#2b4f8f'; ctx.beginPath(); ctx.moveTo(x - 65 + k * 34, y + 40); ctx.lineTo(x - 55 + k * 34, y + 10); ctx.lineTo(x - 35 + k * 34, y + 10); ctx.lineTo(x - 45 + k * 34, y + 40); ctx.closePath(); ctx.fill(); }
        kit.circle(ctx, x + 50, y - 40, 14, '#f2c14e', null);
      } else {
        ctx.fillStyle = '#b9bfb2'; ctx.beginPath(); ctx.moveTo(x - 10, y - 30); ctx.lineTo(x + 10, y - 30); ctx.lineTo(x + 25, y + 40); ctx.lineTo(x - 25, y + 40); ctx.closePath(); ctx.fill();
        kit.box(ctx, x - 70, y - 20, 58, 60, D.water, null, 2);
        ctx.strokeStyle = D.waterLine; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -T * 30;
        ctx.beginPath(); ctx.moveTo(x + 25, y + 34); ctx.lineTo(x + 70, y + 34); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
      }
    };

    c.loop((_, T) => {
      const s = src();
      st.begin();
      // town and plant
      kit.box(ctx, 14, 30, 272, 260, D.sky, null, 10);
      for (let i = 0; i < 5; i++) { const x = 26 + i * 24, h = 30 + ((i * 17) % 40); kit.box(ctx, x, 240 - h, 20, h, '#dfe3ea', D.line, 2); for (let w = 0; w < h / 12 - 1; w++) kit.box(ctx, x + 6, 240 - h + 6 + w * 12, 8, 6, '#f2c14e', null, 1); }
      kit.box(ctx, 20, 240, 260, 8, D.grass, null, 2);
      kit.txt(ctx, S.town, 74, 262, { size: 12, color: D.mute });
      plant(210, 192, s.id, T);
      kit.txt(ctx, s[L], 210, 268, { size: 13, weight: 600 });
      kit.txt(ctx, `E = ${c.n(E, 0)} ${S.GWh} ${S.year}`, 150, 50, { size: 15, weight: 700 });
      // bar charts
      kit.txt(ctx, S.co2, BX1, 50, { size: 12, weight: 600, align: 'left' });
      kit.txt(ctx, S.land, BX2, 50, { size: 12, weight: 600, align: 'left' });
      SOURCES.forEach((x, i) => {
        const y = RY + i * RH, on = i === si;
        if (on) kit.box(ctx, RX - 6, y - 4, 880 - RX + 6, RH - 6, '#eef1fb', null, 6);
        kit.txt(ctx, x[L], RX - 10 + 0, y + RH / 2 - 5, { size: 11, align: 'right', weight: on ? 700 : 400 });
        const w1 = (x.co2 / 820) * BW1, w2 = (x.land / 99) * BW2;
        kit.box(ctx, BX1, y + 2, Math.max(2, w1), RH - 14, on ? '#d64535' : '#e8a49c', null, 2);
        kit.txt(ctx, c.n(x.co2, 0), BX1 + Math.max(2, w1) + 4, y + RH / 2 - 5, { size: 11, align: 'left' });
        kit.box(ctx, BX2, y + 2, Math.max(2, w2), RH - 14, on ? '#2f8a4a' : '#a9d3b4', null, 2);
        kit.txt(ctx, c.n(x.land, x.land < 1 ? 1 : 0), BX2 + Math.max(2, w2) + 4, y + RH / 2 - 5, { size: 11, align: 'left' });
      });
      // results for the town
      kit.box(ctx, 14, 306, W - 28, 150, '#fbfbfd', D.line, 8);
      const P = installedMW(E, s.cf), A = landKm2(s.land, E), m = co2Tonnes(s.co2, E);
      kit.txt(ctx, `${S.P}: ${c.n(P, 0)} ${S.MW}  (${S.cf} ${c.n(s.cf, 2)})`, 34, 334, { size: 14, align: 'left' });
      kit.txt(ctx, `${S.S}: ${c.n(A, 2)} ${S.km2}  ≈ ${c.n(Math.round(A / 0.00714), 0)} ${S.fields}`, 34, 364, { size: 14, align: 'left' });
      if (done.has(key())) {
        kit.txt(ctx, `CO₂: ${c.n(m / 1000, 1)} ${S.kt} ${S.year}`, 34, 394, { size: 14, align: 'left', weight: 700, color: D.red });
        kit.txt(ctx, `${S.trees} (${TREE_KG} ${c.t('кг/жыл', 'kg/year')}): ≈ ${c.n(treesFor(m) / 1e6, 2)} ${S.mln}`, 34, 424, { size: 13, align: 'left', color: D.mute });
      } else kit.txt(ctx, S.ask, 34, 394, { size: 14, align: 'left', weight: 700, color: D.ac });
      kit.txt(ctx, `k = ${c.n(s.co2, 0)} ${c.t('г/кВт·сағ', 'g/kWh')}`, 870, 334, { size: 14, align: 'right', weight: 600 });
      kit.txt(ctx, c.t('IPCC (2014), БҰҰ ЕЭК (2021) деректері', 'Data: IPCC (2014), UNECE (2021)'), 870, 440, { size: 11, align: 'right', color: D.mute });
    });
    c.msg.say(c.t('Тұтынуды және энергия көзін таңдап, CO₂ шығарындысын есептеңіз.', 'Choose the use and the source, then work out the CO₂ emission.'));
  },
});
