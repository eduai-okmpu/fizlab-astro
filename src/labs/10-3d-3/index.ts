/** 10.3D-3 Temperature characteristic of a thermistor: a water bath with a thermostat, a thermometer and an ohmmeter; copper coil for comparison. */
import * as kit from '../../kit';
import * as B from '../_lib/B-circuit';
import * as A from '../_lib/A-heat';
import * as J from '../_lib/J-circuit';
import * as Q from '../_lib/QA-J';
import { zoom } from '../_lib/QA-A';
import { type Sensor, rNtc, rCopper, bFrom, alphaFrom, approach } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Жартылай өткізгішті терморезистор кедергісінің температураға тәуелділігін зерттеп, оны металл (мыс) өткізгіштің кедергісінің тәуелділігімен салыстыру.',
    equipment: ['Терморезистор (NTC, $25$ °C-та $10$ кОм)', 'Мыс сымнан оралған катушка ($0$ °C-та $100$ Ом)', 'Термостаты бар электр плитасы, сулы стақан', 'Термометр ($0$–$100$ °C)', 'Цифрлық мультиметр (омметр режимі)'],
    theory: [
      'Металдарда температура артқанда кристалдық тор иондарының тербелісі күшейіп, электрондар жиірек шашырайды, сондықтан кедергі артады: $$R = R_0 (1 + α t)$$ Мыс үшін $α = 0,0043$ К⁻¹.',
      'Жартылай өткізгіште температура артқанда еркін заряд тасушылардың (электрондар мен кемтіктердің) саны күрт көбейеді, сондықтан кедергі кемиді. Терморезистордың кедергісі шамамен $$R = R_{25} e^{B (1/T - 1/{T_{25}})}$$ мұндағы $T$ — абсолют температура, $B$ — материал тұрақтысы.',
      'Екі нүкте бойынша $B$ тұрақтысын табуға болады: $$B = {"ln"{R_1/{R_2}}}/{1/{T_1} - 1/{T_2}}$$',
    ],
    steps: [
      'Датчикті таңдаңыз. Термостатты $20$ °C-қа қойып, температура тұрақталғанша күтіңіз.',
      'Термометр (ұлғайтқыш арқылы) мен мультиметр көрсетулерін енгізіп, кестеге жазыңыз.',
      'Термостатты $10$ °C-қа арттырып, өлшеуді $90$ °C-қа дейін қайталаңыз.',
      'Екінші датчикпен қайталаңыз. Графикте кедергінің бірінші өлшеудегі мәнге қатынасы $R/{R_1}$ салыстырылады.',
    ],
    questions: [
      'Температура артқанда терморезистор мен мыс катушканың кедергілері қалай өзгерді?',
      'Неге жартылай өткізгіштің кедергісі температура артқанда кемиді?',
      'Терморезистордың $B$ тұрақтысы мен мыстың $α$ коэффициенті қандай болып шықты?',
      'Терморезисторларды қайда қолданады? Мысалдар келтіріңіз.',
    ],
  },
  en: {
    aim: 'To study how the resistance of a semiconductor thermistor depends on temperature and to compare it with a metal (copper) conductor.',
    equipment: ['A thermistor (NTC, $10$ kΩ at $25$ °C)', 'A coil of copper wire ($100$ Ω at $0$ °C)', 'A hot plate with a thermostat and a beaker of water', 'A thermometer ($0$–$100$ °C)', 'A digital multimeter (ohmmeter mode)'],
    theory: [
      'In a metal, as the temperature rises the ions of the crystal lattice vibrate more and the electrons are scattered more often, so the resistance rises: $$R = R_0 (1 + α t)$$ For copper $α = 0.0043$ K⁻¹.',
      'In a semiconductor, as the temperature rises the number of free charge carriers (electrons and holes) grows sharply, so the resistance falls. The resistance of a thermistor is roughly $$R = R_{25} e^{B (1/T - 1/{T_{25}})}$$ where $T$ is the absolute temperature and $B$ is a constant of the material.',
      'Two points give the constant $B$: $$B = {"ln"{R_1/{R_2}}}/{1/{T_1} - 1/{T_2}}$$',
    ],
    steps: [
      'Choose the sensor. Set the thermostat to $20$ °C and wait until the temperature is steady.',
      'Enter the thermometer reading (use the magnifier) and the multimeter reading and record them.',
      'Raise the thermostat setting by $10$ °C and repeat up to $90$ °C.',
      'Repeat with the other sensor. The graph compares the ratio $R/{R_1}$ of each resistance to the first one measured.',
    ],
    questions: [
      'How did the resistances of the thermistor and of the copper coil change as the temperature rose?',
      'Why does the resistance of a semiconductor fall as the temperature rises?',
      'What values of the thermistor constant $B$ and of $α$ for copper did you find?',
      'Where are thermistors used? Give examples.',
    ],
  },
};

const W = 900, H = 460;
const TH = { x: 190, top: 90, bottom: 360, min: 0, max: 100, minor: 1, major: 10 };
const COLORS: Record<Sensor, string> = { ntc: '#d64535', copper: '#c87533' };

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Термостаты бар плитадағы сулы стақан, термометр, датчик және мультиметр', sen: 'Датчик', names: { ntc: 'Терморезистор', copper: 'Мыс катушка' } as Record<Sensor, string>, set: 'Термостат', T: 'Термометр көрсетуі t', Rk: 'Мультиметр көрсетуі R', kOhm: 'кОм', ohm: 'Ом', zoom: 'Ұлғайтқыш', need: 'Екі көрсетуді енгізіңіз.', ok: 'Дұрыс!', bad: (t: string, r: string) => `Қате. t = ${t} °C, R = ${r}.`, col: { n: '№', s: 'Датчик', t: 't, °C', R: 'R', r: 'R/R₁', ch: 'Тексеру' }, chart: 'Кедергінің температураға тәуелділігі', bN: (b: string) => `Терморезистор: B ≈ ${b} К`, aN: (a: string) => `Мыс: α ≈ ${a} К⁻¹`, stat: 'Термостат', heat: 'Қызуда', steady: 'Тұрақты' },
      { scene: 'A beaker of water on a hot plate with a thermostat, a thermometer, a sensor and a multimeter', sen: 'Sensor', names: { ntc: 'Thermistor', copper: 'Copper coil' } as Record<Sensor, string>, set: 'Thermostat', T: 'Thermometer reading t', Rk: 'Multimeter reading R', kOhm: 'kΩ', ohm: 'Ω', zoom: 'Magnifier', need: 'Enter both readings.', ok: 'Correct!', bad: (t: string, r: string) => `Wrong. t = ${t} °C, R = ${r}.`, col: { n: 'No.', s: 'Sensor', t: 't, °C', R: 'R', r: 'R/R₁', ch: 'Check' }, chart: 'Resistance against temperature', bN: (b: string) => `Thermistor: B ≈ ${b} K`, aN: (a: string) => `Copper: α ≈ ${a} K⁻¹`, stat: 'Thermostat', heat: 'Heating', steady: 'Steady' },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL;
    let sen: Sensor = 'ntc', set = 20, T = 20, time = 0;
    const R = () => (sen === 'ntc' ? rNtc(T) : rCopper(T));
    const unit = () => (sen === 'ntc' ? S.kOhm : S.ohm), dig = () => (sen === 'ntc' ? 2 : 1);
    const shown = () => Math.round(R() * 10 ** dig()) / 10 ** dig();
    const sS = c.select<Sensor>({ label: S.sen, options: (['ntc', 'copper'] as Sensor[]).map((v) => ({ value: v, text: S.names[v] })), value: sen, onChange: (v) => { sen = v; tE.clear(); rkE.clear(); roE.clear(); show(); } });
    const tS = c.slider({ label: S.set, unit: '°C', min: 20, max: 90, step: 5, value: set, onInput: (v) => { set = v; tE.clear(); rkE.clear(); roE.clear(); } });
    const tE = c.entry({ label: S.T, unit: '°C' }), rkE = c.entry({ label: S.Rk, unit: S.kOhm }), roE = c.entry({ label: S.Rk, unit: S.ohm });
    const show = () => { rkE.el.style.display = sen === 'ntc' ? '' : 'none'; roE.el.style.display = sen === 'copper' ? '' : 'none'; };
    const note = c.note('');
    type Row = { sen: Sensor; t: number; R: number; ok: boolean };
    const series = new Map<Sensor, kit.Series>();
    const firstOf = (q: Sensor) => table.rows.find((x) => x.sen === q);
    const recB = c.button(c.w.record, () => {
      const t = tE.read(), r = (sen === 'ntc' ? rkE : roE).read();
      if (t === null || r === null || r <= 0) { c.msg.say(S.need); return; }
      const ok = A.readOk(t, T, TH.minor) && B.readOk(r, shown(), 10 ** -dig());
      const row = { sen, t, R: r, ok };
      table.add(row);
      const r1 = firstOf(sen)!;
      if (!series.has(sen)) series.set(sen, chart.add({ name: S.names[sen], color: COLORS[sen], points: [] }));
      const s = series.get(sen)!; s.points.push([t, r / r1.R]); s.points.sort((p, q) => p[0] - q[0]); chart.draw();
      const lines: string[] = [];
      const fN = firstOf('ntc'), fC = firstOf('copper');
      const lastOf = (q: Sensor) => [...table.rows].reverse().find((x) => x.sen === q);
      const lN = lastOf('ntc'), lC = lastOf('copper');
      if (fN && lN && Math.abs(lN.t - fN.t) >= 5) lines.push(S.bN(c.n(bFrom(fN.t, fN.R, lN.t, lN.R), 0)));
      if (fC && lC && Math.abs(lC.t - fC.t) >= 5) lines.push(S.aN(c.n(alphaFrom(fC.t, fC.R, lC.t, lC.R), 4)));
      note.set(lines.join(';  '));
      c.msg.say(ok ? S.ok : S.bad(c.n(kit.toDivision(T, TH.minor), 0), `${c.n(shown(), dig())} ${unit()}`));
      c.result({ sensor: sen, t, R: r, unit: sen === 'ntc' ? 'kOhm' : 'Ohm' });
    }, 'pri');
    c.panel(c.group('', sS.el, tS.el), c.group('', tE.el, rkE.el, roE.el, c.acts(recB), note.el));
    show();
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.s, cell: (r) => S.names[r.sen] },
      { head: S.col.t, cell: (r) => c.n(r.t, 0) },
      { head: S.col.R, cell: (r) => `${c.n(r.R, r.sen === 'ntc' ? 2 : 1)} ${r.sen === 'ntc' ? S.kOhm : S.ohm}` },
      { head: S.col.r, cell: (r) => c.n(r.R / (firstOf(r.sen)?.R ?? r.R), 3) },
      { head: S.col.ch, cell: (r) => (r.ok ? '✓' : '✗') },
    ]);
    const chart = c.chart({ title: S.chart, xLabel: 't, °C', yLabel: 'R/R₁', x: [20, 90], y: [0, 1.4], legend: true });

    c.view3d(() => ({ sen, T, set, R: shown() }));
    c.loop((dt) => {
      T = approach(T, set, dt); time += dt;
      const heating = set - T > 0.3;
      st.begin();
      kit.box(ctx, 14, 14, 872, 432, '#fff', D.rule, 8);
      A.hotplate(ctx, 250, 404, 240, heating, time);
      kit.box(ctx, 130, 426, 240, 14, '#3d4048', null, 3);
      A.beaker(ctx, 250, 404, 200, 240, 180, A.waterColor(T));
      A.thermometer(ctx, { ...TH, t: T });
      // sensor on its leads
      const sx = 300;
      B.wire(ctx, [[sx - 6, 300], [sx - 6, 60], [560, 60], [560, 240], [620, 240], [620, 194]], D.red, 2);
      B.wire(ctx, [[sx + 6, 300], [sx + 6, 72], [548, 72], [548, 252], [690, 252], [690, 194]], D.ink, 2);
      if (sen === 'ntc') kit.circle(ctx, sx, 310, 9, '#3a3f4a', D.ink, 1.2);
      else { kit.box(ctx, sx - 16, 300, 32, 60, '#e9ebef', D.line, 3); ctx.strokeStyle = '#c87533'; ctx.lineWidth = 2; for (let y = 304; y < 356; y += 4) { ctx.beginPath(); ctx.moveTo(sx - 15, y); ctx.lineTo(sx + 15, y + 2); ctx.stroke(); } }
      kit.txt(ctx, S.names[sen], sx + 24, 330, { size: 12, weight: 600, align: 'left', bg: 'rgba(255,255,255,0.8)' });
      Q.dmm(ctx, 590, 40, c.n(shown(), dig()), unit(), 'Ω');
      zoom(ctx, [TH.x - 18, A.thermoY({ ...TH, t: T }, T) - 30, 56, 60], [752, 52, 124, 134], () => A.thermometer(ctx, { ...TH, t: T }), S.zoom);
      // thermostat
      kit.box(ctx, 560, 280, 200, 90, '#eceef2', D.line, 6);
      kit.txt(ctx, S.stat, 660, 298, { size: 11, color: D.mute });
      kit.box(ctx, 600, 312, 120, 34, '#22303a', null, 4);
      kit.txt(ctx, `${set} °C`, 660, 329, { size: 17, weight: 700, color: '#7ef2a8' });
      kit.txt(ctx, heating ? S.heat : S.steady, 660, 360, { size: 11, color: heating ? D.red : D.green });
    });
    c.msg.say(c.t('Датчикті таңдап, температура тұрақталған соң көрсетулерді жазыңыз.', 'Choose a sensor and record the readings once the temperature is steady.'));
  },
});
