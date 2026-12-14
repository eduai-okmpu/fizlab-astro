/** 10.3D-4 Current in metals and superconductivity: cool a sample in a cryostat, measure R(T) by four probes, watch the lattice and the electrons. */
import * as kit from '../../kit';
import * as M from '../_lib/D-mech';
import { SAMPLES, type SampleId, sample, resistance, probeU, fromU, I_PROBE } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Металл кедергісінің температураға тәуелділігін зерттеу және кейбір материалдарда критикалық температурадан төмен кедергінің нөлге дейін кемитінін (асқын өткізгіштікті) бақылау.',
    equipment: ['Криостат (сұйық азот және сұйық гелий)', 'Үлгілер: мыс сым, сынап, YBa₂Cu₃O₇ керамикасы', 'Тұрақты ток көзі ($I = 10$ мА)', 'Цифрлық милливольтметр', 'Температура датчигі'],
    theory: [
      'Металдағы ток — еркін электрондардың реттелген қозғалысы. Электрондар кристалдық тордың тербелетін иондарынан және қоспалардан шашырайды, сондықтан кедергі пайда болады.',
      'Бөлме температурасы маңында металдың кедергісі температураға сызықты тәуелді: $$R = R_0 (1 + α t)$$ Қатты салқындатқанда иондардың тербелісі басылып, кедергі тек қоспалар мен ақауларға байланысты қалдық мәнге дейін кемиді.',
      'Кейбір материалдардың кедергісі критикалық температурадан $T_"к"$ төмен секірмелі түрде нөлге тең болады. Бұл — асқын өткізгіштік. Оны $1911$ жылы Камерлинг-Оннес сынапта ($T_"к" = 4,15$ К) ашты. $YBa_2Cu_3O_7$ керамикасы үшін $T_"к" ≈ 92$ К — оны сұйық азотпен ($77$ К) салқындатуға болады.',
      'Үлгінің кедергісін төрт зондты әдіспен өлшейді: үлгі арқылы тұрақты ток $I$ жібереді де, кернеуді $U$ өлшейді: $R = U/I$.',
    ],
    steps: [
      'Үлгіні таңдаңыз. Температураны $300$ К-нен бастап біртіндеп төмендетіңіз.',
      'Әр температурада милливольтметр көрсетуін кестеге жазыңыз: кедергі $R = U/I$ автоматты есептеледі.',
      'Асқын өткізгішке ауысу маңында (сынап үшін $3$–$6$ К, керамика үшін $85$–$100$ К) нүктелерді жиірек алыңыз. Графиктің шкаласын өзгертуге болады.',
      'Тордағы иондар мен электрондардың қозғалысын бақылаңыз: температура төмендегенде және асқын өткізгіш күйде не өзгереді?',
    ],
    questions: [
      'Мыс сымның кедергісі $300$ К-нен $20$ К-ге дейін салқындағанда қалай өзгерді? Неге нөлге тең болмады?',
      'Сынап пен керамиканың критикалық температуралары қандай болып шықты?',
      'Неге жоғары температуралы асқын өткізгіштерді қолдану арзанырақ?',
      'Асқын өткізгіштер қайда қолданылады? (МРТ, магниттік жастықтағы поездар, үдеткіштер)',
    ],
  },
  en: {
    aim: 'To study how the resistance of a metal depends on temperature and to observe that in some materials the resistance drops to zero below a critical temperature (superconductivity).',
    equipment: ['A cryostat (liquid nitrogen and liquid helium)', 'Samples: copper wire, mercury, YBa₂Cu₃O₇ ceramic', 'A constant current source ($I = 10$ mA)', 'A digital millivoltmeter', 'A temperature sensor'],
    theory: [
      'Current in a metal is the ordered motion of free electrons. The electrons are scattered by the vibrating ions of the crystal lattice and by impurities, and this gives the resistance.',
      'Near room temperature the resistance of a metal depends linearly on temperature: $$R = R_0 (1 + α t)$$ When it is cooled strongly the lattice vibrations die away and the resistance falls to a residual value due only to impurities and defects.',
      'In some materials the resistance drops suddenly to zero below a critical temperature $T_"c"$. This is superconductivity. Kamerlingh Onnes discovered it in mercury in $1911$ ($T_"c" = 4.15$ K). For the ceramic $YBa_2Cu_3O_7$, $T_"c" ≈ 92$ K, so it can be cooled with liquid nitrogen ($77$ K).',
      'The resistance of the sample is measured by four probes: a constant current $I$ is passed through the sample and the voltage $U$ is measured: $R = U/I$.',
    ],
    steps: [
      'Choose a sample. Starting from $300$ K, lower the temperature step by step.',
      'At each temperature record the millivoltmeter reading: the resistance $R = U/I$ is worked out automatically.',
      'Near the change to the superconducting state ($3$–$6$ K for mercury, $85$–$100$ K for the ceramic) take points closer together. You can change the scale of the graph.',
      'Watch the ions and electrons in the lattice: what changes as the temperature falls, and in the superconducting state?',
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
const SPANS: Record<string, [number, number, number]> = { '300': [0, 300, 50], '120': [0, 120, 20], '20': [0, 20, 2] };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Криостаттағы үлгі, милливольтметр, кристалдық тордағы электрондар және кедергінің температураға тәуелділік графигі', s: 'Үлгі', names: { copper: 'Мыс', mercury: 'Сынап', ybco: 'YBa₂Cu₃O₇' } as Record<SampleId, string>, T: 'Температура T', K: 'К', sc: 'График шкаласы', U: 'Кернеу U', I: 'Ток I', lat: 'Кристалдық тор және электрондар', super: 'Асқын өткізгіш күй: R = 0', liqHe: 'Сұйық гелий', liqN: 'Сұйық азот', gas: 'Салқын газ', col: { n: '№', s: 'Үлгі', T: 'T, К', U: 'U, мВ', R: 'R = U/I, мОм', ch: 'Күйі' }, norm: 'қалыпты', scS: 'асқын өткізгіш', chart: 'Кедергінің температураға тәуелділігі', mV: 'мВ', mA: 'мА', rec: (t: string, r: string) => `Жазылды: T = ${t} К, R = ${r} мОм.` },
      { scene: 'A sample in a cryostat, a millivoltmeter, electrons in the crystal lattice and a graph of resistance against temperature', s: 'Sample', names: { copper: 'Copper', mercury: 'Mercury', ybco: 'YBa₂Cu₃O₇' } as Record<SampleId, string>, T: 'Temperature T', K: 'K', sc: 'Graph scale', U: 'Voltage U', I: 'Current I', lat: 'Crystal lattice and electrons', super: 'Superconducting state: R = 0', liqHe: 'Liquid helium', liqN: 'Liquid nitrogen', gas: 'Cold gas', col: { n: 'No.', s: 'Sample', T: 'T, K', U: 'U, mV', R: 'R = U/I, mΩ', ch: 'State' }, norm: 'normal', scS: 'superconducting', chart: 'Resistance against temperature', mV: 'mV', mA: 'mA', rec: (t: string, r: string) => `Recorded: T = ${t} K, R = ${r} mΩ.` },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let sid: SampleId = 'mercury', T = 300, span = '300', time = 0;
    const R = () => resistance(sample(sid), T), Ushow = () => Math.round(probeU(R()) * 1000) / 1000;
    const sS = c.select<SampleId>({ label: S.s, options: SAMPLES.map((s) => ({ value: s.id, text: S.names[s.id] })), value: sid, onChange: (v) => { sid = v; } });
    const tS = c.slider({ label: S.T, unit: S.K, min: 2, max: 300, step: 0.5, value: T, digits: 1, onInput: (v) => { T = v; } });
    const scS = c.select<string>({ label: S.sc, options: [{ value: '300', text: `0–300 ${S.K}` }, { value: '120', text: `0–120 ${S.K}` }, { value: '20', text: `0–20 ${S.K}` }], value: span, onChange: (v) => { span = v; chart.setX(SPANS[v][0], SPANS[v][1]); } });
    type Row = { sid: SampleId; T: number; U: number };
    const series = new Map<SampleId, kit.Series>();
    const recB = c.button(c.w.record, () => {
      const U = Ushow();
      table.add({ sid, T, U });
      if (!series.has(sid)) series.set(sid, chart.add({ name: S.names[sid], color: COLORS[sid], points: [] }));
      const s = series.get(sid)!; s.points.push([T, fromU(U)]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      c.msg.say(S.rec(c.n(T, 1), c.n(fromU(U), 1)));
      c.result({ sample: sid, T, U_mV: U, R_mOhm: fromU(U) });
    }, 'pri');
    c.panel(c.group('', sS.el, tS.el, scS.el), c.group('', c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => S.names[r.sid] },
      { head: S.col.T, cell: (r) => c.n(r.T, 1) },
      { head: S.col.U, cell: (r) => c.n(r.U, 3) },
      { head: S.col.R, cell: (r) => c.n(fromU(r.U), 1) },
      { head: S.col.ch, cell: (r) => (r.U === 0 ? S.scS : S.norm) },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: c.t('T, К', 'T, K'), yLabel: c.t('R, мОм', 'R, mΩ'), x: [0, 300], y: [0, 100], legend: true });

    const ions: [number, number][] = [];
    for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) ions.push([380 + i * 58, 72 + j * 44]);
    const el = Array.from({ length: 14 }, (_, i) => ({ x: 360 + ((i * 97) % 500), y: 60 + ((i * 41) % 150), vy: 0 }));
    c.loop((dt) => {
      time += dt;
      const s = sample(sid), r = R(), sc = r === 0, amp = 5 * Math.sqrt(T / 300);
      st.begin();
      kit.box(ctx, 14, 14, 872, 432, '#fff', D.rule, 8);
      // cryostat
      kit.box(ctx, 50, 60, 150, 340, '#e9ebef', D.line, 20);
      kit.box(ctx, 66, 76, 118, 308, '#fbfcfe', D.metalDark, 14);
      const liquid = T < 4.3 || Math.abs(T - 77) < 1;
      ctx.fillStyle = `rgba(190,210,250,${0.15 + 0.35 * (1 - T / 300)})`; ctx.fillRect(68, 80, 114, 300);
      if (liquid) { ctx.fillStyle = 'rgba(140,180,250,0.55)'; ctx.fillRect(68, 200, 114, 180); }
      kit.txt(ctx, T < 4.3 ? S.liqHe : liquid ? S.liqN : S.gas, 125, 370, { size: 11, color: D.mute });
      kit.box(ctx, 105, 250, 40, 70, COLORS[sid], D.ink, 3);
      for (const x of [110, 120, 130, 140]) kit.line(ctx, x, 90, x, 250, x === 110 || x === 140 ? D.red : D.ac, 1.4);
      kit.txt(ctx, S.names[sid], 125, 336, { size: 11, weight: 600 });
      M.readout(ctx, 220, 70, 116, S.T, `${c.n(T, 1)} ${S.K}`);
      M.readout(ctx, 220, 136, 116, S.I, `${c.n(I_PROBE * 1000, 1)} ${S.mA}`);
      M.readout(ctx, 220, 202, 116, S.U, `${c.n(Ushow(), 3)} ${S.mV}`);
      // lattice with electrons
      kit.box(ctx, 350, 34, 530, 196, '#f7f8fb', D.rule, 6);
      kit.txt(ctx, S.lat, 360, 46, { size: 11, color: D.mute, align: 'left' });
      ions.forEach(([x, y], i) => kit.circle(ctx, x + amp * Math.sin(time * 23 + i * 1.7), y + 10 + amp * Math.cos(time * 19 + i * 2.3), 9, '#c9ccd3', D.metalDark, 1));
      const rate = sc ? 0 : 0.4 + 6 * (r / s.R300);
      el.forEach((e, i) => {
        e.x += dt * 90; if (e.x > 870) e.x -= 510;
        if (Math.random() < rate * dt) e.vy = (Math.random() - 0.5) * 160;
        e.y += e.vy * dt; e.vy *= 0.92; if (e.y < 56 || e.y > 220) { e.vy = -e.vy; e.y = kit.clamp(e.y, 56, 220); }
        kit.circle(ctx, e.x, e.y, 4, D.ac, null);
        if (sc && i % 2 === 0) { const f = el[i + 1]; if (f) kit.line(ctx, e.x, e.y, f.x, f.y, 'rgba(29,43,216,0.25)', 1, [3, 3]); }
      });
      if (sc) kit.txt(ctx, S.super, 615, 216, { size: 13, weight: 700, color: D.green, bg: 'rgba(255,255,255,0.85)' });
      // live graph
      const [x0, x1, xs] = SPANS[span], ymax = s.R300;
      const g = M.plot(ctx, { x: 420, y: 262, w: 440, h: 140, xr: [x0, x1], yr: [0, ymax], xStep: xs, yStep: ymax / 5, xLabel: c.t('T, К', 'T, K'), yLabel: c.t('R, мОм', 'R, mΩ'), fmt: (v) => kit.numShort(v, 0, c.lang), lines: [] });
      const done = series.get(sid)?.points ?? [];
      for (const [x, y] of done) if (x >= x0 && x <= x1) kit.circle(ctx, g.X(x), g.Y(y), 3.5, COLORS[sid], null);
      if (T >= x0 && T <= x1) kit.circle(ctx, g.X(T), g.Y(Math.min(r, ymax)), 6, 'rgba(214,69,53,0.25)', D.red, 1.5);
    });
    c.msg.say(c.t('Үлгіні таңдап, температураны біртіндеп төмендетіңіз.', 'Choose a sample and lower the temperature step by step.'));
  },
});
