/** 9.3B-7 Morse code: a radio message recorded on a tape is decoded, and its speed is measured from the time scale (τ = t / N). */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import * as M from '../_lib/QA-M';
import * as G from '../_lib/QA-G';
import { MORSE, encode, units, pulses, wpmFrom, TAUS, WORDS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Радио арқылы қабылданған Морзе хабарын оқу және таспаға жазылған сигналдың уақыт шкаласы бойынша хабардың берілу жылдамдығын өлшеу.',
    equipment: ['Радиоқабылдағыш', 'Сигналды таспаға жазатын құрылғы (уақыт шкаласы бар)', 'Ұлғайтқыш', 'Морзе әліпбиінің кестесі'],
    theory: [
      'Морзе әліпбиінде әр әріп пен цифр қысқа (нүкте) және ұзын (сызықша) сигналдардың тізбегімен беріледі. Радиостанция белгілі жиіліктегі тербелістерді қосып-өшіреді, ал қабылдағыш оларды шамның жарқылына, дыбысқа немесе таспадағы белгіге айналдырады.',
      'Уақыт бірлігі — нүктенің ұзақтығы $τ$. Сызықша $3τ$, бір әріптің ішіндегі белгілер арасы $τ$, әріптер арасы $3τ$, сөздер арасы $7τ$.',
      'Хабар $N$ бірліктен тұрса, оның ұзақтығы $t = Nτ$. Сондықтан бүкіл хабардың уақытын өлшеп, бір бірліктің ұзақтығын табамыз: $$τ = {t_2 - t_1}/N$$ мұндағы $t_1$ — бірінші импульстің басы, $t_2$ — соңғы импульстің соңы.',
      'Жылдамдық минутына берілген сөздер санымен өлшенеді. «PARIS» сөзі $50$ бірлік (сөз арасымен бірге), сондықтан $$v = {1,2 "с"}/τ$$ сөз/мин.',
    ],
    steps: [
      '«Жаңа хабар» батырмасын басыңыз. «Ойнату» арқылы шамның жарқылын бақылап, дыбысын тыңдаңыз.',
      'Таспадағы импульстерді Морзе кестесімен салыстырып, сөзді анықтаңыз да, оны латын әріптерімен жазыңыз.',
      'Ұлғайтқыштар арқылы бірінші импульстің басталу уақытын $t_1$ және соңғы импульстің аяқталу уақытын $t_2$ $0,01$ с дәлдікпен оқыңыз.',
      'Хабардағы бірліктер санын $N$ есептеңіз: нүкте $1$, сызықша $3$, белгілер арасы $1$, әріптер арасы $3$.',
      '«Кестеге жазу» батырмасын басыңыз: кестеде $τ$ және жылдамдық $v$ есептеледі. Тағы 3–4 хабар үшін қайталаңыз.',
    ],
    questions: [
      'Сіз қабылдаған хабарлардың жылдамдығы минутына неше сөз болды? Олардың $τ$ мәндері бірдей ме?',
      'Неге бір нүктенің ұзақтығын емес, бүкіл хабардың уақытын өлшеп, $N$-ге бөлеміз?',
      'SOS сигналы неше бірліктен тұрады? Сіз өлшеген ең үлкен жылдамдықта ол қанша уақыт алады?',
      'Морзе коды цифрлық сигналға жата ма? Жауабыңызды таспадағы сигналдың түрімен түсіндіріңіз.',
    ],
  },
  en: {
    aim: 'To read a Morse message received by radio and to measure the speed of the message from the time scale of the signal recorded on a tape.',
    equipment: ['A radio receiver', 'A recorder that writes the signal on a tape (with a time scale)', 'A magnifier', 'A table of Morse code'],
    theory: [
      'In Morse code each letter and digit is a sequence of short (dot) and long (dash) signals. A radio station switches oscillations of a set frequency on and off, and the receiver turns them into flashes of a lamp, a sound or marks on a tape.',
      'The time unit is the length of a dot, $τ$. A dash lasts $3τ$, the gap between signs inside a letter is $τ$, between letters $3τ$ and between words $7τ$.',
      'A message of $N$ units lasts $t = Nτ$. So we time the whole message and find the length of one unit: $$τ = {t_2 - t_1}/N$$ where $t_1$ is the start of the first pulse and $t_2$ the end of the last pulse.',
      'The speed is measured in words per minute. The word "PARIS" is $50$ units (with the gap after it), so $$v = {1.2 "s"}/τ$$ words per minute.',
    ],
    steps: [
      'Press "New message". Press "Play", watch the lamp flash and listen to the sound.',
      'Compare the pulses on the tape with the Morse table, find the word and type it in Latin letters.',
      'Through the magnifiers read the start time of the first pulse $t_1$ and the end time of the last pulse $t_2$, to $0.01$ s.',
      'Work out the number of units $N$ in the message: a dot $1$, a dash $3$, a gap between signs $1$, between letters $3$.',
      'Press "Record in the table": it works out $τ$ and the speed $v$. Repeat for 3–4 more messages.',
    ],
    questions: [
      'What were the speeds of your messages in words per minute? Was $τ$ the same for all of them?',
      'Why do we time the whole message and divide by $N$ instead of timing one dot?',
      'How many units is the SOS signal? How long does it take at the highest speed you measured?',
      'Is Morse code a digital signal? Explain using the shape of the signal on the tape.',
    ],
  },
};

const W = 900, H = 500, TX0 = 40, TX1 = 860, TY = 118, TH = 46;
const KEYS = Object.keys(MORSE);

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Радиоқабылдағыш, шам, Морзе сигналы жазылған таспа, уақыт шкаласы, екі ұлғайтқыш және Морзе әліпбиінің кестесі', next: 'Жаңа хабар', play: 'Ойнату', stop: 'Тоқтату', word: 'Сөз', t1: 'Басталу уақыты t₁', t2: 'Аяқталу уақыты t₂', N: 'Бірліктер саны N', need: 'Сөзді, t₁ < t₂ уақыттарын және бүтін N санын жазыңыз.', ok: (v: string) => `Бәрі дұрыс! Жылдамдық минутына ${v} сөз.`, badR: (a: string, b: string) => `Уақыт дұрыс оқылмады: t₁ = ${a} с, t₂ = ${b} с. Ұлғайтқышқа қараңыз.`, badN: (n: number) => `Бірліктер саны қате: N = ${n}. Әріп арасы 3, белгі арасы 1 бірлік екенін ескеріңіз.`, badW: 'Сөз дұрыс оқылмады. Импульстерді кестемен салыстырыңыз.', radio: 'Радиоқабылдағыш', lamp: 'шам', tape: 'Жазатын құрылғының таспасы', sec: 'уақыт, с', z1: 'Ұлғайтқыш: бірінші импульстің басы', z2: 'Ұлғайтқыш: соңғы импульстің соңы', abc: 'Морзе әліпбиі', units: 'Бірліктер (τ)', u1: 'нүкте — 1,  сызықша — 3', u2: 'белгі арасы — 1,  әріп арасы — 3,  сөз арасы — 7', msgN: (k: number) => `Хабар № ${k}`, col: { n: '№', w: 'Сөз', t1: 't₁, с', t2: 't₂, с', N: 'N', tau: 'τ = (t₂ − t₁)/N, с', v: 'v, сөз/мин', c1: 'Оқу', c2: 'N', c3: 'Сөз' } },
      { scene: 'A radio receiver, a lamp, a tape with a recorded Morse signal, a time scale, two magnifiers and a table of Morse code', next: 'New message', play: 'Play', stop: 'Stop', word: 'Word', t1: 'Start time t₁', t2: 'End time t₂', N: 'Number of units N', need: 'Enter the word, the times t₁ < t₂ and a whole number N.', ok: (v: string) => `All correct! The speed is ${v} words per minute.`, badR: (a: string, b: string) => `The times are misread: t₁ = ${a} s, t₂ = ${b} s. Look through the magnifiers.`, badN: (n: number) => `The number of units is wrong: N = ${n}. Remember: 3 units between letters, 1 between signs.`, badW: 'The word is misread. Compare the pulses with the table.', radio: 'Radio receiver', lamp: 'lamp', tape: 'Tape of the recorder', sec: 'time, s', z1: 'Magnifier: start of the first pulse', z2: 'Magnifier: end of the last pulse', abc: 'Morse code', units: 'Units (τ)', u1: 'dot — 1,  dash — 3', u2: 'gap between signs — 1,  letters — 3,  words — 7', msgN: (k: number) => `Message no. ${k}`, col: { n: 'No.', w: 'Word', t1: 't₁, s', t2: 't₂, s', N: 'N', tau: 'τ = (t₂ − t₁)/N, s', v: 'v, words/min', c1: 'Reading', c2: 'N', c3: 'Word' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, tone = new E.Tone(), s_ = c.t('с', 's');
    c.onDestroy(() => tone.close());
    const words = WORDS[c.lang];
    let k = 0, word = '', code = '', tau = 0.1, t0 = 0.3, ps: [number, number][] = [], dur = 1, pxs = 100, playing = false, pos = 0;
    const fresh = () => {
      k++; playing = false; tone.off();
      word = words[Math.floor(Math.random() * words.length)];
      code = encode(word); tau = TAUS[Math.floor(Math.random() * TAUS.length)];
      t0 = kit.rand(0.2, 0.6, 0.01);
      ps = pulses(code, t0, tau);
      dur = Math.ceil((t0 + units(code) * tau + 0.3) * 2) / 2;
      pxs = (TX1 - TX0) / dur;
    };
    fresh();
    const nextB = c.button(S.next, fresh);
    const playB = c.button(S.play, () => { playing = !playing; pos = 0; if (!playing) tone.off(); });
    const wE = E.textBox(S.word, '8em');
    const e1 = c.entry({ label: S.t1, unit: s_ }), e2 = c.entry({ label: S.t2, unit: s_ }), nE = c.entry({ label: S.N, unit: '', width: '4em' });
    type Row = { w: string; t1: number; t2: number; n: number; okR: boolean; okN: boolean; okW: boolean };
    const recB = c.button(c.w.record, () => {
      const t1 = e1.read(), t2 = e2.read(), n = nE.read(), w = wE.value.trim().toUpperCase();
      if (t1 === null || t2 === null || n === null || t2 <= t1 || n < 1 || n !== Math.round(n) || !w) { c.msg.say(S.need); return; }
      const T1 = ps[0][0], T2 = ps[ps.length - 1][1], N = units(code);
      const okR = M.withinHalf(t1, T1, 0.01) && M.withinHalf(t2, T2, 0.01), okN = n === N, okW = w === word;
      table.add({ w, t1, t2, n, okR, okN, okW });
      c.msg.say(!okR ? S.badR(c.n(T1, 2), c.n(T2, 2)) : !okN ? S.badN(N) : !okW ? S.badW : S.ok(c.n(wpmFrom((t2 - t1) / n), 1)));
      c.result({ word: w, t1_s: t1, t2_s: t2, N: n, tau_s: (t2 - t1) / n, wpm: wpmFrom((t2 - t1) / n) });
    }, 'pri');
    c.panel(c.group('', c.acts(nextB, playB), wE.el), c.group('', e1.el, e2.el, nE.el, c.acts(recB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.w, cell: (r) => r.w },
      { head: S.col.t1, cell: (r) => c.n(r.t1, 2) },
      { head: S.col.t2, cell: (r) => c.n(r.t2, 2) },
      { head: S.col.N, cell: (r) => String(r.n) },
      { head: S.col.tau, cell: (r) => c.n((r.t2 - r.t1) / r.n, 3) },
      { head: S.col.v, cell: (r) => c.n(wpmFrom((r.t2 - r.t1) / r.n), 1) },
      { head: S.col.c1, cell: (r) => (r.okR ? '✓' : '✗') },
      { head: S.col.c2, cell: (r) => (r.okN ? '✓' : '✗') },
      { head: S.col.c3, cell: (r) => (r.okW ? '✓' : '✗') },
    ]);

    const X = (t: number) => TX0 + t * pxs;
    const glyph = (g: string, x: number, y: number, col: string = D.ink) => {
      const wd = [...g].reduce((s, ch) => s + (ch === '-' ? 9 : 4), 0) + (g.length - 1) * 3;
      let px = x - wd / 2;
      for (const ch of g) { if (ch === '-') kit.box(ctx, px, y - 2, 9, 4, col, null, 1); else kit.circle(ctx, px + 2, y, 2, col, null); px += (ch === '-' ? 9 : 4) + 3; }
    };
    /** A magnified piece of the tape around time tc: pulses on top, a scale with 0,01 s ticks below. */
    const zoomTape = (x: number, y: number, w: number, h: number, tc: number, label: string) => {
      const span = 0.3, q = w / span, T = (t: number) => x + w / 2 + (t - tc) * q;
      kit.box(ctx, x, y, w, h, '#fffdf4', D.line, 4);
      ctx.save(); ctx.beginPath(); ctx.rect(x + 1, y + 1, w - 2, h - 2); ctx.clip();
      for (const [a, b] of ps) if (b > tc - span && a < tc + span) kit.box(ctx, T(a), y + 10, T(b) - T(a), 26, '#343a40', null, 0);
      for (const v of M.tickValues(tc - span / 2 - 0.01, tc + span / 2 + 0.01, 0.01)) {
        const maj = M.onStep(v, 0.1), mid = !maj && M.onStep(v, 0.05), L = maj ? 18 : mid ? 13 : 8;
        kit.line(ctx, T(v), y + 44, T(v), y + 44 + L, D.ink, maj ? 1.8 : 1.1);
        if (maj && T(v) > x + 16 && T(v) < x + w - 30) kit.txt(ctx, c.n(v, 1), T(v), y + h - 12, { size: 15 });
      }
      kit.line(ctx, x, y + 44, x + w, y + 44, D.ink, 1);
      ctx.restore();
      kit.txt(ctx, `${s_}`, x + w - 8, y + h - 12, { size: 12, color: D.mute, align: 'right' });
      kit.txt(ctx, label, x + 2, y - 9, { size: 11, align: 'left', color: D.mute });
      ctx.strokeStyle = 'rgba(29,43,216,0.55)'; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
      ctx.strokeRect(X(tc) - 0.15 * pxs, TY - 4, 0.3 * pxs, TH + 30); ctx.setLineDash([]);
    };

    c.view3d(() => ({ word, code, tau, t0, ps, dur, playing, pos }));
    c.loop((dt) => {
      const total = t0 + units(code) * tau + 0.2;
      if (playing) { pos += dt; if (pos > total) { playing = false; tone.off(); } }
      const on = playing && ps.some(([a, b]) => pos >= a && pos < b);
      if (on) tone.set(700, 0.6); else if (playing) tone.off();
      st.begin();
      // the receiver with its antenna, loudspeaker grille and lamp
      kit.line(ctx, 70, 8, 70, 22, D.metalDark, 2); kit.line(ctx, 70, 8, 60, 2, D.metalDark, 2);
      kit.box(ctx, 40, 22, 230, 54, '#eef0f3', D.line, 8);
      for (let i = 0; i < 4; i++) kit.line(ctx, 54, 34 + i * 9, 104, 34 + i * 9, D.metalDark, 2);
      E.lcd(ctx, 168, 49, 100, S.msgN(k), { h: 22, size: 12 });
      kit.circle(ctx, 244, 44, 9, on ? '#ffd43b' : '#dee2e6', D.line, 1.5);
      if (on) kit.circle(ctx, 244, 44, 15, 'rgba(255,212,59,0.35)', null);
      kit.txt(ctx, S.radio, 284, 40, { size: 12, weight: 600, align: 'left' });
      kit.txt(ctx, S.lamp, 244, 70, { size: 10, color: D.mute });
      G.infoCard(ctx, 520, 8, 360, [S.u1, S.u2], { title: S.units, size: 12, gap: 20 });
      // tape with the recorded pulses and its time scale
      kit.txt(ctx, S.tape, TX0, TY - 16, { size: 12, weight: 600, align: 'left' });
      kit.box(ctx, TX0 - 10, TY - 6, TX1 - TX0 + 20, TH, '#fffdf4', D.rule, 3);
      for (const [a, b] of ps) kit.box(ctx, X(a), TY + 4, Math.max(1, X(b) - X(a)), TH - 20, playing && pos >= a ? '#f08c00' : '#343a40', null, 1);
      const minor = pxs > 120 ? 0.05 : 0.1, every = pxs > 120 ? 0.5 : 1;
      for (const v of M.tickValues(0, dur, minor)) {
        const maj = M.onStep(v, every), L = maj ? 10 : M.onStep(v, 0.5) ? 7 : 4;
        kit.line(ctx, X(v), TY + TH - 6, X(v), TY + TH - 6 + L, D.ink, maj ? 1.2 : 0.8);
        if (maj) kit.txt(ctx, c.n(v, every < 1 ? 1 : 0), X(v), TY + TH + 14, { size: 10, color: D.mute });
      }
      kit.txt(ctx, S.sec, TX1, TY - 16, { size: 11, align: 'right', color: D.mute });
      if (playing) kit.line(ctx, X(pos), TY - 8, X(pos), TY + TH + 2, D.red, 1.5);
      // magnifiers on the first and the last edge
      zoomTape(TX0, 214, 395, 86, ps[0][0], S.z1);
      zoomTape(TX1 - 395, 214, 395, 86, ps[ps.length - 1][1], S.z2);
      // the alphabet
      kit.txt(ctx, S.abc, TX0, 330, { size: 12, weight: 600, align: 'left' });
      KEYS.forEach((key, i) => {
        const x = TX0 - 10 + (i % 12) * 70, y = 342 + Math.floor(i / 12) * 52;
        kit.box(ctx, x + 2, y, 66, 40, '#f8f9fa', D.rule, 4);
        kit.txt(ctx, key, x + 35, y + 12, { size: 13, weight: 700 });
        glyph(MORSE[key], x + 35, y + 28);
      });
    });
    c.msg.say(c.t('Хабарды «Ойнату» арқылы тыңдап, сөзді кестеден анықтаңыз, сосын t₁, t₂ және N мәндерін өлшеңіз.', 'Play the message and decode the word with the table, then measure t₁, t₂ and N.'));
  },
});
