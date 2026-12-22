/** 9.4C-1 Research: how new technologies affect the environment. Measure the power and the light of four kinds of lamp (incandescent to LED) and find the energy and CO₂ each uses in a year; compare the CO₂ of power plants for a town. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as QJ from '../_lib/QA-J';
import { SOURCES, TREE_KG, LAMPS, RANGES, LAMP_HOURS, COAL_KG, co2Tonnes, installedMW, treesFor, illuminance, fluxFromLux, efficacy, yearKWh } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жаңа технологияның (жарықдиодты шамның) қоршаған ортаға әсерін өлшеу арқылы бағалау: бірдей жарық беретін әртүрлі шамдардың қуатын және жарықталынуын өлшеп, жарық беру тиімділігін, жылдық энергия шығынын және CO₂ шығарындысын салыстыру; әртүрлі электр станцияларының CO₂ шығарындысын есептеу.',
    equipment: ['Төрт шам: қыздыру шамы, галоген шам, люминесцентті үнемді шам, жарықдиодты (LED) шам', 'Ваттметр (өлшеу шегі 20 Вт және 100 Вт)', 'Люксметр және шамға дейінгі қашықтықты өлшейтін сызғыш', 'Электр станцияларының CO₂ деректері (IPCC, 2014)'],
    theory: [
      'Шамның қуаты $P$ — ол бір секундта тұтынатын электр энергиясы. Шамның жарығы жарық ағынымен $Φ$ (люмен, лм) сипатталады. Жарық беру тиімділігі $$η = Φ/P$$ (лм/Вт) неғұрлым үлкен болса, шам энергияны соғұрлым үнемді жұмсайды.',
      'Шамнан $r$ қашықтықта люксметр жарықталынуды $E$ (люкс, лк) көрсетеді. Шам жарықты барлық бағытқа бірдей таратса, жарық ағыны $4πr^2$ ауданы бар сфераға тарайды: $$Φ = 4πr^2E$$',
      'Бір жылда шам тұтынатын энергия: $W = Pt$. Тәулігіне 4 сағаттан $t = 1460 "сағ"$. Электр энергиясы көмір станциясында өндірілсе, әр $1 "кВт·сағ"$ үшін шамамен $0,82 "кг"$ CO₂ бөлінеді (IPCC медианасы): $$m = kW$$',
      'Станция бір жыл бойы толық қуатпен жұмыс істемейді. Пайдалану коэффициенті $η_п$ ескерілсе, қажетті белгіленген қуат $$P = E/{η_п·t}$$ мұндағы $t = 8760 "сағ"$. UNECE (2021) бағалауы бойынша атом станциясы $1 "кВт·сағ"$ үшін көмір станциясынан шамамен 50 есе аз жер алады.',
    ],
    steps: [
      '«Шамдарды өлшеу» режимінде шамды таңдаңыз. Ваттметрдің өлшеу шегін таңдаңыз (тілі шкаладан шықпауы және мүмкіндігінше көбірек ауытқуы керек). Қуатты $P$ лупа арқылы оқыңыз.',
      'Шам мен люксметр арасындағы қашықтықты $r$ орнатып, люксметрдің көрсетуін $E$ оқыңыз. $P$ және $E$ мәндерін енгізіп, «Кестеге жазу» батырмасын басыңыз: кесте $Φ$, $η$, жылдық энергия $W$ және CO₂ массасын есептейді.',
      'Төрт шамның бәрін өлшеңіз. Графикте $Φ(P)$ нүктелерін салыстырыңыз: жарығы бірдей болғанда қай шам аз қуат тұтынады?',
      '«Электр станциялары» режимінде қаланың жылдық тұтынуын $E$ және энергия көзін таңдап, жылдық CO₂ шығарындысын $m = k·E$ (мың тоннамен) есептеп, енгізіңіз. Бірнеше көз үшін қайталаңыз.',
    ],
    questions: [
      'Өлшеулеріңіз бойынша қай шамның жарық беру тиімділігі $η$ ең үлкен? Ол қыздыру шамынан неше есе тиімді?',
      'Қыздыру шамын LED шаммен алмастырғанда бір шам жылына қанша кВт·сағ энергия және қанша кг CO₂ үнемдейді? Сыныптағы 20 шам үшін есептеңіз.',
      'Неге $r$ қашықтығын өзгерткенде $E$ өзгереді, ал есептелген $Φ$ өзгермейді? Кестеңіздегі мәндермен тексеріңіз.',
      'Қай электр станциясы $1 "кВт·сағ"$ үшін ең көп CO₂ бөледі? Энергияны үнемдейтін технологиялар мен таза энергия көздері қоршаған ортаға қалай әсер етеді?',
    ],
  },
  en: {
    aim: 'To judge the effect of a new technology (the LED lamp) on the environment by measuring: measure the power and the illuminance of lamps that give similar light, and compare their luminous efficacy, yearly energy use and CO₂ emission; work out the CO₂ emission of different power plants.',
    equipment: ['Four lamps: incandescent, halogen, compact fluorescent and LED', 'A wattmeter (ranges 20 W and 100 W)', 'A lux meter and a ruler for the distance to the lamp', 'CO₂ data of power plants (IPCC, 2014)'],
    theory: [
      'The power $P$ of a lamp is the electric energy it uses each second. Its light is described by the luminous flux $Φ$ (lumen, lm). The luminous efficacy $$η = Φ/P$$ (lm/W) tells how well the lamp turns energy into light: the larger, the better.',
      'At a distance $r$ from the lamp a lux meter shows the illuminance $E$ (lux, lx). If the lamp sends light equally in all directions, its flux spreads over a sphere of area $4πr^2$: $$Φ = 4πr^2E$$',
      'The energy a lamp uses in a year is $W = Pt$. At 4 hours a day $t = 1460 "h"$. If the electricity comes from a coal plant, each $1 "kWh"$ releases about $0.82 "kg"$ of CO₂ (IPCC median): $$m = kW$$',
      'A power plant does not run at full power all year. With the capacity factor $η_c$ the installed power needed is $$P = E/{η_c·t}$$ where $t = 8760 "h"$. By the UNECE (2021) estimate, a nuclear plant needs about 50 times less land per $1 "kWh"$ than a coal plant.',
    ],
    steps: [
      'In the "Measuring lamps" mode choose a lamp. Choose the wattmeter range (the needle must stay on the scale and move as far as possible). Read the power $P$ through the magnifier.',
      'Set the distance $r$ between the lamp and the lux meter and read the lux meter $E$. Enter $P$ and $E$ and press "Record in the table": the table works out $Φ$, $η$, the yearly energy $W$ and the mass of CO₂.',
      'Measure all four lamps. On the graph compare the points $Φ(P)$: for the same light, which lamp uses the least power?',
      'In the "Power plants" mode choose the town’s yearly use $E$ and an energy source, work out the yearly CO₂ emission $m = k·E$ (in thousand tonnes) and enter it. Repeat for several sources.',
    ],
    questions: [
      'From your measurements, which lamp has the largest luminous efficacy $η$? How many times more efficient is it than the incandescent bulb?',
      'How many kWh of energy and how many kg of CO₂ does one lamp save in a year when an incandescent bulb is replaced by an LED lamp? Work it out for the 20 lamps of a classroom.',
      'Why does $E$ change when you change the distance $r$, while the calculated $Φ$ does not? Check with the values in your table.',
      'Which power plant releases the most CO₂ per $1 "kWh"$? How do energy-saving technologies and clean energy sources affect the environment?',
    ],
  },
};

const W = 900, H = 480;
const SX = 230, SY = 436, PXM = 200; // lux sensor, px per metre of height
const WM: B.MeterGeo = { x: 470, y: 26, w: 200, h: 160 };
const WZ: [number, number, number, number] = [470, 214, 200, 76];
const LCOL: Record<string, string> = { inc: '#d9822b', hal: '#e0b020', cfl: '#1d6fd8', led: '#2f8a4a' };
const GLOW: Record<string, string> = { inc: '255,190,90', hal: '255,215,120', cfl: '220,232,255', led: '255,244,214' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const L = c.lang;
    const S = c.t(
      { scene: 'Штативтегі шам, люксметр және ваттметр; қала, электр станциясы және CO₂ диаграммасы', mode: 'Режим', mL: 'Шамдарды өлшеу', mP: 'Электр станциялары', lamp: 'Шам', range: 'Ваттметрдің өлшеу шегі', r: 'Қашықтық r', P: 'Қуат P', Ev: 'Жарықталыну E', W: 'Вт', lx: 'лк', m: 'м', needP: 'P және E мәндерін енгізіңіз.', over: 'Тіл шкаладан шығып кетті — үлкенірек өлшеу шегін таңдаңыз.', okP: 'P дұрыс', badP: (v: string) => `P қате (≈ ${v} Вт)`, okE: 'E дұрыс', badE: (v: string) => `E қате (${v} лк)`, zoom: 'Лупа: ваттметр тілі', luxm: 'люксметр', wm: 'Ваттметр', sock: '~ 220 В', life: 'Қызмет мерзімі ≈', h: 'сағ', todo: 'P мен E-ні өлшеп, кестеге жазыңыз', year: 'Жылына (4 сағ/тәул.)', coal: 'CO₂ (көмір ЭС)', kg: 'кг', kWh: 'кВт·сағ', colL: { n: '№', l: 'Шам', r: 'r, м', P: 'P, Вт', pc: '✓', E: 'E, лк', ec: '✓', F: 'Φ, лм', eta: 'η, лм/Вт', Wy: 'W, кВт·сағ/жыл', m: 'CO₂, кг/жыл' }, chartL: 'Жарық ағынының қуатқа тәуелділігі', E: 'Қаланың жылдық тұтынуы E', src: 'Энергия көзі', mm: 'Жылдық CO₂ шығарындысы m', GWh: 'ГВт·сағ', kt: 'мың т', need: 'm мәнін енгізіңіз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. m = k·E ≈ ${v} мың т.`, co2: 'CO₂, г/кВт·сағ (толық цикл)', yr: 'жылына', town: 'Қала', Pi: 'Қажетті қуат', trees: 'Осы CO₂-ні сіңіру үшін ағаш', mln: 'млн', MW: 'МВт', cf: 'пайдалану коэфф. шамамен', ask: 'CO₂ = ? (есептеңіз)', colP: { n: '№', s: 'Көз', E: 'E, ГВт·сағ', m: 'm (сіздің), мың т', mt: 'm, мың т', P: 'P, МВт', ch: 'Тексеру' }, chartP: 'Жылдық CO₂ шығарындысы мен тұтынудың байланысы' },
      { scene: 'A lamp on a stand, a lux meter and a wattmeter; a town, a power plant and a CO₂ bar chart', mode: 'Mode', mL: 'Measuring lamps', mP: 'Power plants', lamp: 'Lamp', range: 'Wattmeter range', r: 'Distance r', P: 'Power P', Ev: 'Illuminance E', W: 'W', lx: 'lx', m: 'm', needP: 'Enter P and E.', over: 'The needle is off the scale — choose a larger range.', okP: 'P right', badP: (v: string) => `P wrong (≈ ${v} W)`, okE: 'E right', badE: (v: string) => `E wrong (${v} lx)`, zoom: 'Magnifier: the wattmeter needle', luxm: 'lux meter', wm: 'Wattmeter', sock: '~ 220 V', life: 'Life ≈', h: 'h', todo: 'Measure P and E and record them', year: 'A year (4 h a day)', coal: 'CO₂ (coal plant)', kg: 'kg', kWh: 'kWh', colL: { n: 'No.', l: 'Lamp', r: 'r, m', P: 'P, W', pc: '✓', E: 'E, lx', ec: '✓', F: 'Φ, lm', eta: 'η, lm/W', Wy: 'W, kWh/year', m: 'CO₂, kg/year' }, chartL: 'Luminous flux against power', E: 'Town’s yearly use E', src: 'Energy source', mm: 'Yearly CO₂ emission m', GWh: 'GWh', kt: 'thousand t', need: 'Enter m.', ok: 'Correct!', bad: (v: string) => `Wrong. m = k·E ≈ ${v} thousand t.`, co2: 'CO₂, g/kWh (whole life cycle)', yr: 'a year', town: 'Town', Pi: 'Installed power', trees: 'Trees to take up this CO₂', mln: 'million', MW: 'MW', cf: 'capacity factor about', ask: 'CO₂ = ? (work it out)', colP: { n: 'No.', s: 'Source', E: 'E, GWh', m: 'm (yours), thousand t', mt: 'm, thousand t', P: 'P, MW', ch: 'Check' }, chartP: 'Yearly CO₂ emission against electricity use' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let mode: 'L' | 'P' = 'L', li = 0, ri = 1, r = 1, pShow = 0, si = 0, E = 500;
    const done = new Set<string>(), measured = new Map<string, { F: number; eta: number; Wy: number; m: number }>();
    const lamp = () => LAMPS[li], rg = () => RANGES[ri];
    const lux = () => Math.round(illuminance(lamp().flux, r) * 10) / 10;

    // ---- lamp controls ----
    const lSel = c.select<string>({ label: S.lamp, options: LAMPS.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { li = Number(v); pE.clear(); eE.clear(); } });
    const rSel = c.select<string>({ label: S.range, options: RANGES.map((x, i) => ({ value: String(i), text: `0…${x.max} ${S.W}` })), value: '1', onChange: (v) => { ri = Number(v); pE.clear(); } });
    const rS = c.slider({ label: S.r, unit: S.m, min: 0.4, max: 1.5, step: 0.05, value: 1, digits: 2, onInput: (v) => { r = v; eE.clear(); } });
    const pE = c.entry({ label: S.P, unit: S.W });
    const eE = c.entry({ label: S.Ev, unit: S.lx });
    type RowL = { l: number; r: number; P: number; pOk: boolean; E: number; eOk: boolean };
    const recL = c.button(c.w.record, () => {
      const P = pE.read(), Ev = eE.read();
      if (P === null || Ev === null || P <= 0 || Ev <= 0) { c.msg.say(S.needP); return; }
      if (lamp().P > rg().max) { c.msg.say(S.over); return; }
      const pOk = B.readOk(P, lamp().P, rg().minor), eOk = Math.abs(Ev - lux()) <= Math.max(0.06, 0.01 * lux()) + kit.slack(lux());
      tL.add({ l: li, r, P, pOk, E: Ev, eOk });
      const F = fluxFromLux(Ev, r), Wy = yearKWh(P);
      if (pOk && eOk) measured.set(lamp().id, { F, eta: efficacy(F, P), Wy, m: Wy * COAL_KG });
      lSer[li].points.push([P, F]); chL.draw();
      c.msg.say(`${pOk ? S.okP : S.badP(c.n(lamp().P, 0))}; ${eOk ? S.okE : S.badE(c.n(lux(), 1))}.`);
      c.result({ lamp: lamp().id, r_m: r, P_W: P, E_lx: Ev, flux_lm: Math.round(F), efficacy: Math.round(efficacy(F, P)) });
    }, 'pri');
    const gL = c.group('', lSel.el, rSel.el, rS.el, pE.el, eE.el, c.acts(recL));

    // ---- power plant controls ----
    const key = () => `${si}:${E}`, src = () => SOURCES[si];
    const eS = c.slider({ label: S.E, unit: S.GWh, min: 50, max: 2000, step: 10, value: E, digits: 0, onInput: (v) => { E = v; mE.clear(); } });
    const sSel = c.select<string>({ label: S.src, options: SOURCES.map((x, i) => ({ value: String(i), text: x[L] })), value: '0', onChange: (v) => { si = Number(v); mE.clear(); } });
    const mE = c.entry({ label: S.mm, unit: S.kt });
    type RowP = { s: number; E: number; m: number; ok: boolean };
    const recP = c.button(c.w.record, () => {
      const v = mE.read();
      if (v === null) { c.msg.say(S.need); return; }
      const t = co2Tonnes(src().co2, E) / 1000, ok = Math.abs(v - t) <= 0.02 * t + 0.05 + kit.slack(t);
      tP.add({ s: si, E, m: v, ok });
      if (ok) done.add(key());
      pSer[si].points.push([E, v]); chP.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(t, 1)));
      c.result({ source: src().id, E_GWh: E, co2_kt: v });
    }, 'pri');
    const gP = c.group('', eS.el, sSel.el, mE.el, c.acts(recP));
    gP.style.display = 'none';

    const tL = c.table<RowL>([
      { head: S.colL.n, cell: (_, i) => String(i + 1) },
      { head: S.colL.l, cell: (x) => LAMPS[x.l][L] },
      { head: S.colL.r, cell: (x) => c.n(x.r, 2) },
      { head: S.colL.P, cell: (x) => c.n(x.P, 1) },
      { head: S.colL.pc, cell: (x) => (x.pOk ? '✓' : '✗') },
      { head: S.colL.E, cell: (x) => c.n(x.E, 1) },
      { head: S.colL.ec, cell: (x) => (x.eOk ? '✓' : '✗') },
      { head: S.colL.F, cell: (x) => c.n(fluxFromLux(x.E, x.r), 0) },
      { head: S.colL.eta, cell: (x) => c.n(efficacy(fluxFromLux(x.E, x.r), x.P), 0) },
      { head: S.colL.Wy, cell: (x) => c.n(yearKWh(x.P), 1) },
      { head: S.colL.m, cell: (x) => c.n(yearKWh(x.P) * COAL_KG, 1) },
    ]);
    const chL = c.chart({ title: S.chartL, xLabel: c.t('P, Вт', 'P, W'), yLabel: c.t('Φ, лм', 'Φ, lm'), x: [0, 70], y: [0, 1000], legend: true });
    const lSer = LAMPS.map((x) => chL.add({ name: x[L], color: LCOL[x.id], points: [], dots: true }));
    const tP = c.table<RowP>([
      { head: S.colP.n, cell: (_, i) => String(i + 1) },
      { head: S.colP.s, cell: (x) => SOURCES[x.s][L] },
      { head: S.colP.E, cell: (x) => c.n(x.E, 0) },
      { head: S.colP.m, cell: (x) => c.n(x.m, 1) },
      { head: S.colP.mt, cell: (x) => c.n(co2Tonnes(SOURCES[x.s].co2, x.E) / 1000, 1) },
      { head: S.colP.P, cell: (x) => c.n(installedMW(x.E, SOURCES[x.s].cf), 0) },
      { head: S.colP.ch, cell: (x) => (x.ok ? '✓' : '✗') },
    ]);
    const chP = c.chart({ title: S.chartP, xLabel: c.t('E, ГВт·сағ', 'E, GWh'), yLabel: c.t('m, мың т', 'm, thousand t'), x: [0, 2000], y: [0, 1700], legend: true });
    const COLS = ['#3d4048', '#d9822b', '#1d6fd8', '#e0b020', '#2f8a4a', '#7a4fc2'];
    const pSer = SOURCES.map((x, i) => chP.add({ name: x[L], color: COLS[i], points: [], dots: true }));
    const show = () => {
      const a = mode === 'L';
      gL.style.display = a ? '' : 'none'; gP.style.display = a ? 'none' : '';
      tL.el.style.display = a ? '' : 'none'; tP.el.style.display = a ? 'none' : '';
      (chL.el.parentElement as HTMLElement).style.display = a ? '' : 'none'; (chP.el.parentElement as HTMLElement).style.display = a ? 'none' : '';
    };
    const mSel = c.select<string>({ label: S.mode, options: [{ value: 'L', text: S.mL }, { value: 'P', text: S.mP }], value: 'L', onChange: (v) => { mode = v as 'L' | 'P'; show(); } });
    c.panel(c.group('', mSel.el), gL, gP);
    show();

    // ---- drawing: lamps ----
    const bulb = (x: number, y: number, id: string, on: number) => {
      kit.box(ctx, x - 9, y - 34, 18, 16, '#b9bec7', D.metalDark, 2);
      for (let k = 0; k < 3; k++) kit.line(ctx, x - 9, y - 30 + k * 5, x + 9, y - 28 + k * 5, D.metalDark, 1);
      if (id === 'cfl') {
        for (let k = 0; k < 4; k++) { ctx.strokeStyle = '#f4f6fb'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y - 12 + k * 8, 12, 4, 0, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = D.metal; ctx.lineWidth = 1; ctx.stroke(); }
        return;
      }
      ctx.fillStyle = id === 'led' ? '#fffaf0' : 'rgba(255,255,255,0.75)'; ctx.strokeStyle = D.line; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x - 8, y - 18); ctx.bezierCurveTo(x - 24, y - 6, x - 22, y + 22, x, y + 22); ctx.bezierCurveTo(x + 22, y + 22, x + 24, y - 6, x + 8, y - 18); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (id === 'led') { kit.box(ctx, x - 10, y - 2, 20, 6, '#f2c14e', null, 2); return; }
      ctx.strokeStyle = on ? '#ff8c1a' : D.mute; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let k = 0; k <= 8; k++) ctx.lineTo(x - 8 + k * 2, y + 4 + (k % 2 ? -3 : 3));
      ctx.stroke(); kit.line(ctx, x - 8, y + 4, x - 4, y - 18, D.mute, 1); kit.line(ctx, x + 8, y + 4, x + 4, y - 18, D.mute, 1);
    };
    const lampScene = (t: number) => {
      const lp = lamp(), by = SY - r * PXM, ay = by - 44;
      ctx.fillStyle = D.soft; ctx.fillRect(20, 26, 430, SY + 10 - 26);
      // light
      const g = ctx.createRadialGradient(SX, by, 6, SX, by, 150);
      const a = Math.min(0.75, lp.flux / 1100);
      g.addColorStop(0, `rgba(${GLOW[lp.id]},${a})`); g.addColorStop(1, `rgba(${GLOW[lp.id]},0)`);
      ctx.fillStyle = g; ctx.fillRect(SX - 150, by - 150, 300, 300);
      // the stand and the table
      kit.box(ctx, 20, SY + 6, 430, 14, D.wood, D.woodDark, 2);
      kit.box(ctx, 44, SY - 4, 60, 10, D.metalDark, null, 2);
      kit.line(ctx, 74, SY - 4, 74, 70, D.metal, 6);
      kit.box(ctx, 66, ay - 7, 18, 14, D.metalDark, null, 2);
      kit.line(ctx, 82, ay, SX, ay, D.metal, 5);
      kit.line(ctx, SX, ay, SX, by - 34, D.ink, 1.5);
      bulb(SX, by, lp.id, 1);
      // the cable: socket → wattmeter → lamp
      ctx.strokeStyle = '#2b2f36'; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(WM.x + 24, WM.y + WM.h - 13); ctx.bezierCurveTo(WM.x + 24, 60, 300, 44, 90, 44); ctx.lineTo(80, 44); ctx.lineTo(80, ay - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(WM.x + WM.w - 24, WM.y + WM.h - 13); ctx.bezierCurveTo(WM.x + WM.w + 30, WM.y + WM.h - 13, 734, 120, 734, 78); ctx.stroke();
      kit.box(ctx, 702, 34, 64, 42, '#f2f3f6', D.line, 6); kit.circle(ctx, 724, 55, 3, D.ink, null); kit.circle(ctx, 744, 55, 3, D.ink, null);
      kit.txt(ctx, S.sock, 790, 55, { size: 11, color: D.mute, align: 'left' });
      // the distance scale
      kit.line(ctx, 300, SY, 300, SY - 1.5 * PXM, D.line, 1);
      for (let v = 0; v <= 150; v += 5) { const y = SY - (v / 100) * PXM; kit.line(ctx, 300, y, 300 + (v % 10 === 0 ? 9 : 5), y, D.line, 1); if (v % 20 === 0) kit.txt(ctx, String(v), 314, y, { size: 9.5, color: D.mute, align: 'left' }); }
      kit.txt(ctx, c.t('см', 'cm'), 314, SY - 1.5 * PXM - 14, { size: 10, color: D.mute, align: 'left' });
      kit.line(ctx, SX + 26, by, 300, by, D.ac, 1, [4, 3]);
      kit.arrow(ctx, 176, (by + SY) / 2, 176, by + 2, D.ac, 1.4, 7); kit.arrow(ctx, 176, (by + SY) / 2, 176, SY - 6, D.ac, 1.4, 7);
      kit.line(ctx, 170, by, SX - 24, by, D.ac, 1, [3, 3]);
      kit.txt(ctx, `r = ${c.n(r, 2)} ${S.m}`, 170, (by + SY) / 2, { size: 12, weight: 700, color: D.ac, align: 'right', bg: 'rgba(245,246,248,0.9)' });
      // lux meter
      kit.box(ctx, SX - 22, SY - 8, 44, 10, '#3a3f48', null, 3); kit.circle(ctx, SX, SY - 8, 9, '#f4f4f0', D.line, 1);
      ctx.strokeStyle = '#2b2f36'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(SX + 22, SY - 2); ctx.bezierCurveTo(300, SY, 330, SY - 30, 352, SY - 40); ctx.stroke();
      kit.box(ctx, 346, SY - 96, 96, 92, '#e9ecf1', D.line, 8);
      kit.box(ctx, 354, SY - 86, 80, 30, '#1f2a1f', null, 4);
      kit.txt(ctx, `${c.n(lux(), 1)}`, 428, SY - 71, { size: 16, weight: 700, color: '#8ef58e', align: 'right' });
      kit.txt(ctx, S.lx, 394, SY - 40, { size: 12, weight: 600 });
      kit.txt(ctx, S.luxm, 394, SY - 20, { size: 11, color: D.mute });
      // wattmeter with magnifier
      pShow += (lp.P - pShow) * Math.min(1, t * 6);
      QJ.meterZ(ctx, WM, pShow, rg(), { letter: 'W', unit: S.W, lang: L }, WZ, S.zoom);
      kit.txt(ctx, `${S.wm}: 0…${rg().max} ${S.W}`, WM.x + WM.w / 2, WM.y + WM.h + 14 + WZ[3] + 30, { size: 11, color: D.mute });
      // the lamp card
      const y0 = 150, mm = measured.get(lp.id);
      kit.box(ctx, 700, y0, 186, 320, '#fbfcfd', D.rule, 8);
      kit.circle(ctx, 716, y0 + 22, 6, LCOL[lp.id], null);
      kit.txtWrap(ctx, lp[L], 728, y0 + 22, 150, { size: 13, weight: 700, align: 'left', lineH: 17 });
      kit.txt(ctx, `${S.life} ${c.n(lp.life, 0)} ${S.h}`, 714, y0 + 64, { size: 12, align: 'left', color: D.mute });
      kit.line(ctx, 714, y0 + 82, 872, y0 + 82, D.rule, 1);
      if (mm) {
        const rows: [string, string][] = [['Φ', `${c.n(mm.F, 0)} ${c.t('лм', 'lm')}`], ['η', `${c.n(mm.eta, 0)} ${c.t('лм/Вт', 'lm/W')}`]];
        rows.forEach(([k, v], i) => { kit.txt(ctx, k, 714, y0 + 104 + i * 26, { size: 14, weight: 700, align: 'left' }); kit.txt(ctx, v, 872, y0 + 104 + i * 26, { size: 13, align: 'right' }); });
        kit.txt(ctx, S.year, 714, y0 + 170, { size: 12, align: 'left', color: D.mute });
        kit.txt(ctx, `W = ${c.n(mm.Wy, 1)} ${S.kWh}`, 714, y0 + 194, { size: 13, align: 'left', weight: 600 });
        kit.txt(ctx, S.coal, 714, y0 + 222, { size: 12, align: 'left', color: D.mute });
        kit.txt(ctx, `${c.n(mm.m, 1)} ${S.kg}`, 714, y0 + 246, { size: 15, align: 'left', weight: 700, color: D.red });
        const inc = measured.get('inc');
        if (inc && lp.id !== 'inc') kit.txtWrap(ctx, c.t(`Қыздыру шамымен салыстырғанда жылына ${c.n(inc.m - mm.m, 1)} кг CO₂ аз`, `${c.n(inc.m - mm.m, 1)} kg of CO₂ a year less than the incandescent bulb`), 714, y0 + 282, 160, { size: 12, align: 'left', color: D.green });
      } else kit.txtWrap(ctx, S.todo, 714, y0 + 108, 160, { size: 12, align: 'left', color: D.mute });
      kit.txt(ctx, c.t(`t = ${LAMP_HOURS} сағ/жыл`, `t = ${LAMP_HOURS} h/year`), 872, y0 + 302, { size: 11, align: 'right', color: D.mute });
    };

    // ---- drawing: power plants ----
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
    const plantScene = (T: number) => {
      const s = src();
      kit.box(ctx, 14, 30, 272, 260, D.sky, null, 10);
      for (let i = 0; i < 5; i++) { const x = 26 + i * 24, h = 30 + ((i * 17) % 40); kit.box(ctx, x, 240 - h, 20, h, '#dfe3ea', D.line, 2); for (let w = 0; w < h / 12 - 1; w++) kit.box(ctx, x + 6, 240 - h + 6 + w * 12, 8, 6, '#f2c14e', null, 1); }
      kit.box(ctx, 20, 240, 260, 8, D.grass, null, 2);
      kit.txt(ctx, S.town, 74, 262, { size: 12, color: D.mute });
      plant(210, 192, s.id, T);
      kit.txt(ctx, s[L], 210, 268, { size: 13, weight: 600 });
      kit.txt(ctx, `E = ${c.n(E, 0)} ${S.GWh} ${S.yr}`, 150, 50, { size: 15, weight: 700 });
      kit.txt(ctx, S.co2, 440, 46, { size: 12, weight: 600, align: 'left' });
      SOURCES.forEach((x, i) => {
        const y = 66 + i * 36, on = i === si;
        if (on) kit.box(ctx, 304, y - 4, 580, 30, '#eef1fb', null, 6);
        kit.txt(ctx, x[L], 430, y + 11, { size: 12, align: 'right', weight: on ? 700 : 400 });
        const w1 = (x.co2 / 820) * 380;
        kit.box(ctx, 440, y + 2, Math.max(2, w1), 18, on ? '#d64535' : '#e8a49c', null, 2);
        kit.txt(ctx, c.n(x.co2, 0), 440 + Math.max(2, w1) + 6, y + 11, { size: 12, align: 'left' });
      });
      kit.box(ctx, 14, 306, W - 28, 160, '#fbfbfd', D.line, 8);
      const P = installedMW(E, s.cf), m = co2Tonnes(s.co2, E);
      kit.txt(ctx, `${S.Pi}: ${c.n(P, 0)} ${S.MW}  (${S.cf} ${c.n(s.cf, 2)})`, 34, 336, { size: 14, align: 'left' });
      if (done.has(key())) {
        kit.txt(ctx, `CO₂: ${c.n(m / 1000, 1)} ${S.kt} ${S.yr}`, 34, 370, { size: 14, align: 'left', weight: 700, color: D.red });
        kit.txt(ctx, `${S.trees} (${TREE_KG} ${c.t('кг/жыл', 'kg/year')}): ≈ ${c.n(treesFor(m) / 1e6, 2)} ${S.mln}`, 34, 402, { size: 13, align: 'left', color: D.mute });
      } else kit.txt(ctx, S.ask, 34, 370, { size: 14, align: 'left', weight: 700, color: D.ac });
      kit.txt(ctx, `k = ${c.n(s.co2, 0)} ${c.t('г/кВт·сағ', 'g/kWh')}`, 870, 336, { size: 14, align: 'right', weight: 600 });
      kit.txt(ctx, c.t('CO₂: IPCC (2014) медианалары; пайдалану коэффициенттері — әдеттегі мәндер, дөңгелектелген', 'CO₂: IPCC (2014) medians; capacity factors are typical values, rounded'), 870, 448, { size: 11, align: 'right', color: D.mute });
    };

    c.view3d(() => ({ mode, lamp: lamp(), rg: rg(), r, src: src(), E, lux: lux() }));
    c.loop((dt, T) => {
      st.begin();
      if (mode === 'L') lampScene(dt); else plantScene(T);
    });
    c.msg.say(c.t('Шамды таңдап, ваттметр мен люксметрдің көрсетулерін оқыңыз.', 'Choose a lamp and read the wattmeter and the lux meter.'));
  },
});
