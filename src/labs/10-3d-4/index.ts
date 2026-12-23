/** 10.3D-4 Current in metals and superconductivity: cool a sample in a cryostat, read the four-probe microvoltmeter, find R(T) and the critical temperature. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as Q from '../_lib/QA-J';
import { SAMPLES, type SampleId, sample, resistance, probeU, fromU, I_PROBE } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Металл кедергісінің температураға тәуелділігін зерттеу және кейбір материалдарда критикалық температурадан төмен кедергінің нөлге дейін кемитінін (асқын өткізгіштікті) бақылау.',
    equipment: ['Криостат (сұйық азот және сұйық гелий)', 'Үлгілер: мыс сым, сынап, YBa₂Cu₃O₇ керамикасы', 'Тұрақты ток көзі ($I = 10$ мА)', 'Екі шекті микровольтметр ($120$ және $1200$ мкВ)', 'Температура датчигі'],
    theory: [
      'Металдағы ток — еркін электрондардың реттелген қозғалысы. Электрондар кристалдық тордың тербелетін иондарынан және қоспалардан шашырайды, сондықтан кедергі пайда болады.',
      'Бөлме температурасы маңында металдың кедергісі температураға сызықты тәуелді: $$R = R_0 (1 + α t)$$ Қатты салқындатқанда иондардың тербелісі басылып, кедергі тек қоспалар мен ақауларға байланысты қалдық мәнге дейін кемиді.',
      'Кейбір материалдардың кедергісі критикалық температурадан $T_"к"$ төмен секірмелі түрде нөлге тең болады. Бұл — асқын өткізгіштік. Оны $1911$ жылы Камерлинг-Оннес сынапта ($T_"к" = 4,15$ К) ашты. $YBa_2Cu_3O_7$ керамикасы үшін $T_"к" ≈ 92$ К — оны сұйық азотпен ($77$ К) салқындатуға болады.',
      'Үлгінің кедергісі өте аз (миллиомдар), сондықтан оны төрт зондты әдіспен өлшейді: шеткі екі контакт арқылы тұрақты ток $I$ жібереді, ал ішкі екі контакт арасындағы кернеуді $U$ микровольтметрмен өлшейді. Сонда сымдар мен контактілердің кедергісі өлшеуге әсер етпейді: $$R = U/I$$',
    ],
    steps: [
      'Үлгіні таңдаңыз. Температураны $300$ К-нен бастап біртіндеп төмендетіңіз (температура датчигінің көрсетуі тақтада).',
      'Әр температурада микровольтметрдің көрсетуін ұлғайтқыш арқылы оқып, микровольтпен енгізіңіз де, «Кестеге жазу» батырмасын басыңыз. Тілше аз ауытқыса, $120$ мкВ шегін таңдаңыз; шкаладан шықса — $1200$ мкВ шегін.',
      'Кестеде $R = U/I$ есептеледі ($I = 10$ мА). Асқын өткізгішке ауысу маңында (сынап үшін $3$–$6$ К, керамика үшін $85$–$100$ К) нүктелерді жиірек алыңыз, графиктің шкаласын өзгертіңіз.',
      'Графиктен критикалық температураны $T_"к"$ табыңыз. Тордағы иондар мен электрондардың қозғалысы температура төмендегенде және асқын өткізгіш күйде қалай өзгереді?',
    ],
    questions: [
      'Мыс сымның кедергісі $300$ К-нен $20$ К-ге дейін салқындағанда қалай өзгерді? Неге нөлге тең болмады?',
      'Сынап пен керамиканың критикалық температуралары қандай болып шықты?',
      'Неге жоғары температуралы асқын өткізгіштерді қолдану арзанырақ?',
      'Асқын өткізгіштер қайда қолданылады? (МРТ, магниттік жастықтағы пойыздар, үдеткіштер)',
    ],
  },
  en: {
    aim: 'To study how the resistance of a metal depends on temperature and to observe that in some materials the resistance drops to zero below a critical temperature (superconductivity).',
    equipment: ['A cryostat (liquid nitrogen and liquid helium)', 'Samples: copper wire, mercury, YBa₂Cu₃O₇ ceramic', 'A constant current source ($I = 10$ mA)', 'A microvoltmeter with two ranges ($120$ and $1200$ µV)', 'A temperature sensor'],
    theory: [
      'Current in a metal is the ordered motion of free electrons. The electrons are scattered by the vibrating ions of the crystal lattice and by impurities, and this gives the resistance.',
      'Near room temperature the resistance of a metal depends linearly on temperature: $$R = R_0 (1 + α t)$$ When it is cooled strongly the lattice vibrations die away and the resistance falls to a residual value due only to impurities and defects.',
      'In some materials the resistance drops suddenly to zero below a critical temperature $T_"c"$. This is superconductivity. Kamerlingh Onnes discovered it in mercury in $1911$ ($T_"c" = 4.15$ K). For the ceramic $YBa_2Cu_3O_7$, $T_"c" ≈ 92$ K, so it can be cooled with liquid nitrogen ($77$ K).',
      'The resistance of the sample is tiny (milliohms), so it is measured by four probes: a constant current $I$ is passed through the two outer contacts and the voltage $U$ between the two inner contacts is read on a microvoltmeter. Then the resistance of the leads and contacts does not affect the result: $$R = U/I$$',
    ],
    steps: [
      'Choose a sample. Starting from $300$ K, lower the temperature step by step (the temperature sensor reading is on the panel).',
      'At each temperature read the microvoltmeter through the magnifier, enter the reading in microvolts and press “Record in the table”. If the needle hardly moves, choose the $120$ µV range; if it goes off the scale, choose $1200$ µV.',
      'The table works out $R = U/I$ ($I = 10$ mA). Near the change to the superconducting state ($3$–$6$ K for mercury, $85$–$100$ K for the ceramic) take points closer together and change the scale of the graph.',
      'Find the critical temperature $T_"c"$ from the graph. How does the motion of the ions and electrons in the lattice change as the temperature falls, and in the superconducting state?',
    ],
    questions: [
      'How did the resistance of the copper wire change as it cooled from $300$ K to $20$ K? Why did it not reach zero?',
      'What critical temperatures did you find for mercury and for the ceramic?',
      'Why are high-temperature superconductors cheaper to use?',
      'Where are superconductors used? (MRI scanners, maglev trains, particle accelerators)',
    ],
  },
};

const W = 900, H = 460;
const COLORS: Record<SampleId, string> = { copper: '#c87533', mercury: '#7a4fc2', ybco: '#2f8a4a' };
const SPANS: Record<string, [number, number]> = { '300': [0, 300], '120': [0, 120], '20': [0, 20] };
const RANGES: Record<string, B.Scale> = { '1200': { max: 1200, minor: 20, major: 200 }, '120': { max: 120, minor: 2, major: 20 } };
const MV: B.MeterGeo = { x: 470, y: 14, w: 200, h: 160 };
type Row = { sid: SampleId; T: number; U: number; ok: boolean };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Криостаттағы үлгі, төрт зондты өлшеу сұлбасы, микровольтметр, ток көзі, температура датчигі және кристалдық тордағы электрондар', s: 'Үлгі', names: { copper: 'Мыс', mercury: 'Сынап', ybco: 'YBa₂Cu₃O₇' } as Record<SampleId, string>, T: 'Температура T', K: 'К', sc: 'График шкаласы', rg: 'Микровольтметр шегі', U: 'Микровольтметр көрсетуі U', uV: 'мкВ', zoom: 'Ұлғайтқыш', src: 'Ток көзі', sens: 'Температура датчигі', four: 'Төрт зондты әдіс', lat: 'Кристалдық тор және еркін электрондар', super: 'Асқын өткізгіш күй: R = 0', normal: 'Қалыпты күй: R > 0', liqHe: 'сұйық гелий', liqN: 'сұйық азот', gas: 'салқын газ', cryo: 'Криостат', need: 'Микровольтметрдің көрсетуін енгізіңіз.', over: 'Тілше шкаладан шықты — 1200 мкВ шегін таңдаңыз.', ok: 'Дұрыс!', bad: (v: string) => `Қате. Дұрыс мәні ${v} мкВ.`, col: { n: '№', s: 'Үлгі', T: 'T, К', U: 'U, мкВ', R: 'R = U/I, мОм', st: 'Күйі', ch: 'Тексеру' }, norm: 'қалыпты', scS: 'асқын өткізгіш', chart: 'Кедергінің температураға тәуелділігі' },
      { scene: 'A sample in a cryostat, the four-probe circuit, a microvoltmeter, a current source, a temperature sensor and electrons in the crystal lattice', s: 'Sample', names: { copper: 'Copper', mercury: 'Mercury', ybco: 'YBa₂Cu₃O₇' } as Record<SampleId, string>, T: 'Temperature T', K: 'K', sc: 'Graph scale', rg: 'Microvoltmeter range', U: 'Microvoltmeter reading U', uV: 'µV', zoom: 'Magnifier', src: 'Current source', sens: 'Temperature sensor', four: 'Four-probe method', lat: 'Crystal lattice and free electrons', super: 'Superconducting state: R = 0', normal: 'Normal state: R > 0', liqHe: 'liquid helium', liqN: 'liquid nitrogen', gas: 'cold gas', cryo: 'Cryostat', need: 'Enter the microvoltmeter reading.', over: 'The needle is off the scale: choose the 1200 µV range.', ok: 'Correct!', bad: (v: string) => `Wrong. The right value is ${v} µV.`, col: { n: 'No.', s: 'Sample', T: 'T, K', U: 'U, µV', R: 'R = U/I, mΩ', st: 'State', ch: 'Check' }, norm: 'normal', scS: 'superconducting', chart: 'Resistance against temperature' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let sid: SampleId = 'mercury', T = 300, rg = '1200', time = 0, shown = 0;
    const R = () => resistance(sample(sid), T), Uuv = () => probeU(R()) * 1000;
    const sS = c.select<SampleId>({ label: S.s, options: SAMPLES.map((s) => ({ value: s.id, text: S.names[s.id] })), value: sid, onChange: (v) => { sid = v; uE.clear(); } });
    const tS = c.slider({ label: S.T, unit: S.K, min: 2, max: 300, step: 0.5, value: T, digits: 1, onInput: (v) => { T = v; uE.clear(); } });
    const rS = c.select<string>({ label: S.rg, options: Object.keys(RANGES).reverse().map((k) => ({ value: k, text: `${k} ${S.uV}` })), value: rg, onChange: (v) => { rg = v; } });
    const scS = c.select<string>({ label: S.sc, options: Object.keys(SPANS).map((k) => ({ value: k, text: `0–${k} ${S.K}` })), value: '300', onChange: (v) => { chart.setX(...SPANS[v]); } });
    const uE = c.entry({ label: S.U, unit: S.uV });
    const series = new Map<SampleId, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const sc = RANGES[rg], U = Uuv();
      if (U > sc.max * 1.02) { c.msg.say(S.over); return; }
      const v = uE.read();
      if (v === null || v < 0) { c.msg.say(S.need); return; }
      const ok = B.readOk(v, U, sc.minor);
      table.add({ sid, T, U: v, ok });
      if (!series.has(sid)) series.set(sid, chart.add({ name: S.names[sid], color: COLORS[sid], points: [] }));
      const s = series.get(sid)!; s.points.push([T, fromU(v / 1000)]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(U, sc.minor), 0)));
      c.result({ sample: sid, T, U_uV: v, R_mOhm: fromU(v / 1000) });
    }, 'pri');
    c.panel(c.group('', sS.el, tS.el, scS.el), c.group('', rS.el, uE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => S.names[r.sid] },
      { head: S.col.T, cell: (r) => c.n(r.T, 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 0) },
      { head: S.col.R, cell: (r) => c.n(fromU(r.U / 1000), 1) },
      { head: S.col.st, cell: (r) => (r.U < 1 ? S.scS : S.norm) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('T, К', 'T, K'), yLabel: c.t('R, мОм', 'R, mΩ'), x: [0, 300], y: [0, 100], legend: true });

    // lattice panel: ions on a grid, free electrons drifting to the right
    const LX = 220, LY = 296, LW = 660, LH = 140;
    const ions: [number, number][] = [];
    for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) ions.push([LX + 40 + i * 52, LY + 40 + j * 36]);
    const el = Array.from({ length: 16 }, (_, i) => ({ x: LX + 10 + ((i * 97) % (LW - 20)), y: LY + 26 + ((i * 41) % (LH - 40)), vy: 0 }));
    c.view3d(() => ({ sid, T, R: R(), U: Uuv() }));
    c.loop((dt) => {
      time += dt;
      const s = sample(sid), r = R(), sc = r === 0, amp = 5 * Math.sqrt(T / 300), range = RANGES[rg];
      shown += (Uuv() - shown) * Math.min(1, dt * 5);
      st.begin();
      kit.box(ctx, 14, 14, 872, 432, '#fff', D.rule, 8);
      // cryostat (a Dewar vessel) with the sample at the bottom
      kit.txt(ctx, S.cryo, 116, 56, { size: 12, color: D.mute });
      kit.box(ctx, 36, 106, 160, 330, '#e3e6eb', D.line, 22);
      kit.box(ctx, 52, 122, 128, 298, '#fbfcfe', D.metalDark, 16);
      const liquid = T < 4.3 ? S.liqHe : Math.abs(T - 77) < 1 ? S.liqN : '';
      ctx.fillStyle = `rgba(170,200,250,${0.1 + 0.4 * (1 - T / 300)})`; ctx.fillRect(56, 128, 120, 286);
      if (liquid) { ctx.fillStyle = 'rgba(120,165,245,0.5)'; ctx.fillRect(56, 300, 120, 114); }
      kit.txt(ctx, liquid || S.gas, 116, 404, { size: 11, color: D.mute });
      kit.box(ctx, 66, 352, 100, 16, COLORS[sid], D.ink, 2);
      kit.txt(ctx, S.names[sid], 116, 384, { size: 12, weight: 600 });
      const leads: [number, string][] = [[72, D.red], [96, D.ac], [136, D.ac], [160, D.red]];
      // four leads from the sample up out of the cryostat to the circuit board
      leads.forEach(([x, col], i) => { B.wire(ctx, [[x, 352], [x, 78 + i * 5], [222, 78 + i * 5]], col, 1.6); kit.circle(ctx, x, 352, 3, col, null); });
      // four-probe circuit
      Q.panel(ctx, 222, 24, 232, 252, S.four);
      const sy = 222, cx = [252, 296, 380, 424];
      kit.box(ctx, 242, sy - 8, 192, 16, COLORS[sid], D.ink, 2);
      ctx.strokeStyle = D.mute; ctx.lineWidth = 1; ctx.setLineDash([4, 3]); ctx.strokeRect(234, sy - 22, 208, 44); ctx.setLineDash([]);
      kit.txt(ctx, S.cryo, 338, sy + 34, { size: 10, color: D.mute });
      B.wire(ctx, [[cx[0], sy - 8], [cx[0], 66], [318, 66]], D.red); B.wire(ctx, [[358, 66], [cx[3], 66], [cx[3], sy - 8]], D.red);
      kit.circle(ctx, 338, 66, 20, '#fff', D.ink, 2); kit.arrow(ctx, 326, 66, 352, 66, D.ink, 2, 8);
      kit.txt(ctx, `I = ${c.n(I_PROBE * 1000, 0)} ${c.t('мА', 'mA')}`, 338, 100, { size: 11, color: D.ink });
      B.wire(ctx, [[cx[1], sy - 8], [cx[1], 150], [324, 150]], D.ac); B.wire(ctx, [[352, 150], [cx[2], 150], [cx[2], sy - 8]], D.ac);
      kit.circle(ctx, 338, 150, 15, '#eef1ff', D.ac, 2); kit.txt(ctx, 'V', 338, 151, { size: 13, weight: 700, color: D.ac });
      for (const x of cx) kit.circle(ctx, x, sy - 8, 3, D.ink, null);
      // microvoltmeter, its magnifier, the source and the thermometer readouts
      Q.meterZ(ctx, MV, shown, range, { letter: c.t('мкВ', 'µV'), unit: S.uV, lang: c.lang }, [470, 204, 200, 76], S.zoom);
      if (shown > range.max * 1.02) kit.txt(ctx, '!', MV.x + MV.w - 22, MV.y + 26, { size: 16, weight: 700, color: D.red });
      Q.lcdBox(ctx, 785, 52, 170, S.src, `${c.n(I_PROBE * 1000, 1)} ${c.t('мА', 'mA')}`);
      Q.lcdBox(ctx, 785, 130, 170, S.sens, `${c.n(T, 1)} ${S.K}`);
      kit.txt(ctx, sc ? S.super : S.normal, 785, 196, { size: 12, weight: 700, color: sc ? D.green : D.mute });
      // lattice with electrons
      Q.panel(ctx, LX, LY, LW, LH, S.lat);
      ions.forEach(([x, y], i) => kit.circle(ctx, x + amp * Math.sin(time * 23 + i * 1.7), y + amp * Math.cos(time * 19 + i * 2.3), 9, '#c9ccd3', D.metalDark, 1));
      const rate = sc ? 0 : 0.4 + 6 * (r / s.R300);
      el.forEach((e, i) => {
        e.x += dt * 90; if (e.x > LX + LW - 8) e.x -= LW - 16;
        if (Math.random() < rate * dt) e.vy = (Math.random() - 0.5) * 160;
        e.y += e.vy * dt; e.vy *= 0.92;
        if (e.y < LY + 24 || e.y > LY + LH - 8) { e.vy = -e.vy; e.y = kit.clamp(e.y, LY + 24, LY + LH - 8); }
        if (sc && i % 2 === 0) { const f = el[i + 1]; if (f && Math.abs(f.x - e.x) < 200) kit.line(ctx, e.x, e.y, f.x, f.y, 'rgba(29,43,216,0.3)', 1, [3, 3]); }
        kit.circle(ctx, e.x, e.y, 4, D.ac, null);
      });
    });
    c.msg.say(c.t('Үлгіні таңдап, температураны біртіндеп төмендетіңіз де, микровольтметрдің көрсетуін жазыңыз.', 'Choose a sample, lower the temperature step by step and record the microvoltmeter reading.'));
  },
});
