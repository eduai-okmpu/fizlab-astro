/** 9.3B-7 Morse code: coding and decoding a message, a telegraph key, a lamp, a sound and the signal in time (an activity). */
import * as kit from '../../kit';
import * as E from '../_lib/E-waves';
import { MORSE, encode, decode, timeline, units, unitSec, WORDS } from './physics';

const sheet: Record<kit.Lang, kit.Sheet> = {
  kk: {
    aim: 'Морзе әліпбиімен танысу: мәтінді нүкте мен сызықшаға айналдыру, жарық пен дыбыс сигналын оқу, хабардың ұзақтығын есептеу.',
    equipment: ['Телеграф кілті', 'Шам (жарық сигналы)', 'Дыбыс шығарғыш', 'Морзе әліпбиінің кестесі'],
    theory: [
      'Морзе әліпбиінде әр әріп пен цифр қысқа (нүкте) және ұзын (сызықша) сигналдардың тізбегімен беріледі. Оны 1838 жылы С. Морзе ұсынған. Сигналды сыммен, радиотолқынмен, жарықпен немесе дыбыспен жіберуге болады.',
      'Уақыт бірлігі — нүктенің ұзақтығы $τ$. Сызықша $3τ$, бір әріптің ішіндегі белгілер арасындағы үзіліс $τ$, әріптер арасы $3τ$, сөздер арасы $7τ$.',
      'Хабарда $N$ бірлік болса, оның ұзақтығы $$t = N·τ$$ «PARIS» сөзі $50$ бірлік, сондықтан минутына $v$ сөз жылдамдықта $$τ = {1,2 "с"}/v$$',
      'Морзе әліпбиіндегі SOS сигналы («· · · — — — · · ·») бүгін де халықаралық апат сигналы ретінде қолданылады.',
    ],
    steps: [
      '«Кодтау» режимінде мәтінді (латын әріптерімен) жазып, «Ойнату» батырмасын басыңыз. Шам мен дыбысты бақылап, кодты кестемен салыстырыңыз.',
      'Хабардың неше бірліктен тұратынын санап, жылдамдыққа сәйкес ұзақтығын $t = N·τ$ формуласымен есептеңіз. «Кестеге жазу» арқылы тексеріңіз.',
      '«Кодты оқу» режимінде «Жаңа сигнал» батырмасын басыңыз. Шамның жыпылықтауынан сөзді анықтап жазыңыз да, «Тексеру» батырмасын басыңыз.',
      'Тышқанмен телеграф кілтін басып, өз атыңызды жіберіп көріңіз: қысқа басу — нүкте, ұзақ басу — сызықша.',
    ],
    questions: [
      'Неліктен E және T сияқты жиі кездесетін әріптердің коды ең қысқа?',
      'SOS сигналы неше бірліктен тұрады? Минутына $10$ сөз жылдамдықта ол қанша уақыт алады?',
      'Морзе сигналын жарықпен беру мен дыбыспен берудің қандай артықшылықтары мен кемшіліктері бар?',
      'Морзе коды цифрлық сигналға жата ма? Жауабыңызды түсіндіріңіз.',
    ],
  },
  en: {
    aim: 'To learn Morse code: turn a text into dots and dashes, read a light and sound signal, and calculate how long a message lasts.',
    equipment: ['A telegraph key', 'A lamp (light signal)', 'A sounder', 'A table of Morse code'],
    theory: [
      'In Morse code each letter and digit is a sequence of short (dot) and long (dash) signals. It was proposed by S. Morse in 1838. The signal can be sent along a wire, by radio waves, by light or by sound.',
      'The time unit is the length of a dot, $τ$. A dash lasts $3τ$, the gap between signs inside a letter is $τ$, between letters $3τ$ and between words $7τ$.',
      'A message of $N$ units lasts $$t = N·τ$$ The word "PARIS" is $50$ units, so at a speed of $v$ words per minute $$τ = {1.2 "s"}/v$$',
      'Morse code is still used for the international distress signal SOS: "· · · — — — · · ·".',
    ],
    steps: [
      'In "Encode" mode type a text (Latin letters) and press "Play". Watch the lamp, listen to the sound and compare the code with the table.',
      'Count how many units the message has and calculate its duration with $t = N·τ$ for the chosen speed. Check it with "Record in the table".',
      'In "Decode" mode press "New signal". Read the word from the flashes of the lamp, type it and press "Check".',
      'Press the telegraph key with the mouse and send your own name: a short press is a dot, a long press is a dash.',
    ],
    questions: [
      'Why do the most common letters, such as E and T, have the shortest codes?',
      'How many units is the SOS signal? How long does it take at $10$ words per minute?',
      'What are the advantages and drawbacks of sending Morse code by light and by sound?',
      'Is Morse code a digital signal? Explain your answer.',
    ],
  },
};

const W = 900, H = 460, TX0 = 40, TX1 = 860, BAR = 196;
const KEYS = Object.keys(MORSE);
type Mode = 'enc' | 'dec';
type Seg = { a: number; b: number; g: string };

/** Letter groups of a code with their start and end in time units (same rules as `timeline`). */
function segments(code: string): Seg[] {
  const out: Seg[] = [];
  let p = 0;
  code.trim().split(/\s*\/\s*/).filter(Boolean).forEach((w, wi) => {
    if (wi) p += 7;
    w.split(/\s+/).filter(Boolean).forEach((g, gi) => {
      if (gi) p += 3;
      const len = [...g].reduce((s, ch) => s + (ch === '-' ? 3 : 1), 0) + g.length - 1;
      out.push({ a: p, b: p + len, g }); p += len;
    });
  });
  return out;
}

export default kit.defineLab({
  sheet,
  mount(c) {
    const S = c.t(
      { scene: 'Телеграф кілті, шам, дыбыс шығарғыш, сигналдың уақыт бойынша сызбасы және Морзе әліпбиінің кестесі', mode: 'Режим', modes: { enc: 'Кодтау', dec: 'Кодты оқу' }, text: 'Мәтін', wpm: 'Жылдамдық', play: 'Ойнату', stopP: 'Тоқтату', next: 'Жаңа сигнал', ans: 'Сөз', check: 'Тексеру', clearK: 'Кілтті тазарту', key: 'Телеграф кілті (басыңыз)', lamp: 'шам', snd: 'дыбыс', strip: (t: string) => `Сигнал уақыт бойынша (1 бірлік = ${t} с)`, abc: 'Морзе әліпбиі', sent: 'Кілт', none: 'Кодталатын әріп жоқ: латын әріптерін немесе цифрларды жазыңыз.', noW: 'Алдымен «Жаңа сигнал» батырмасын басыңыз.', listen: 'Шамды бақылап, сөзді жазыңыз.', ok: 'Дұрыс оқылды!', bad: (w: string) => `Қате. Жіберілген сөз: ${w}.`, rec: (n: number, t: string) => `${n} бірлік, ұзақтығы ${t} с.`, col: { n: '№', m: 'Режим', w: 'Мәтін', code: 'Код', N: 'N, бірлік', t: 't, с', ch: 'Тексеру' } },
      { scene: 'A telegraph key, a lamp, a sounder, the signal against time and a table of Morse code', mode: 'Mode', modes: { enc: 'Encode', dec: 'Decode' }, text: 'Text', wpm: 'Speed', play: 'Play', stopP: 'Stop', next: 'New signal', ans: 'Word', check: 'Check', clearK: 'Clear the key', key: 'Telegraph key (press it)', lamp: 'lamp', snd: 'sound', strip: (t: string) => `Signal against time (1 unit = ${t} s)`, abc: 'Morse code', sent: 'Key', none: 'Nothing to encode: type Latin letters or digits.', noW: 'Press "New signal" first.', listen: 'Watch the lamp and type the word.', ok: 'Read correctly!', bad: (w: string) => `Wrong. The word sent was ${w}.`, rec: (n: number, t: string) => `${n} units, duration ${t} s.`, col: { n: 'No.', m: 'Mode', w: 'Text', code: 'Code', N: 'N, units', t: 't, s', ch: 'Check' } },
    );
    const st = c.stage(W, H, S.scene);
    const ctx = st.ctx, D = kit.COL, tone = new E.Tone();
    c.onDestroy(() => tone.close());
    let mode: Mode = 'enc', wpm = 10, text = 'SOS', secret = '', shown = false;
    let code = encode(text), tl = timeline(code), segs = segments(code), total = units(code);
    let playing = false, pos = 0, keyDown = false, keyT = 0, gapT = 0, keyGroup = '', keyCode = '';
    const tau = () => unitSec(wpm);
    const load = (s: string) => { code = encode(s); tl = timeline(code); segs = segments(code); total = units(code); pos = 0; };
    const play = () => {
      if (!code) { c.msg.say(mode === 'dec' ? S.noW : S.none); return; }
      pos = 0; playing = true; playB.textContent = S.stopP;
    };
    const stop = () => { playing = false; playB.textContent = S.play; tone.off(); };

    const mSel = c.select<Mode>({ label: S.mode, options: (['enc', 'dec'] as Mode[]).map((m) => ({ value: m, text: S.modes[m] })), value: mode, onChange: (v) => {
      mode = v; stop(); shown = false;
      if (mode === 'enc') load(text); else { secret = ''; load(''); c.msg.say(c.t('«Жаңа сигнал» батырмасын басыңыз.', 'Press "New signal".')); }
    } });
    const tBox = E.textBox(S.text, '10em'); tBox.value = text; tBox.box.maxLength = 24;
    tBox.box.addEventListener('input', () => { text = tBox.value; if (mode === 'enc') { stop(); load(text); } });
    const sS = c.slider({ label: S.wpm, unit: c.t('сөз/мин', 'wpm'), min: 5, max: 20, step: 1, value: wpm, onInput: (v) => { wpm = v; } });
    const playB = c.button(S.play, () => (playing ? stop() : play()));
    const nextB = c.button(S.next, () => {
      if (mode !== 'dec') { mSel.el.querySelector('select')!.value = 'dec'; mode = 'dec'; }
      const list = WORDS[c.lang]; secret = list[Math.floor(Math.random() * list.length)]; shown = false;
      load(secret); play(); c.msg.say(S.listen);
    });
    const aBox = E.textBox(S.ans, '8em');
    const checkB = c.button(S.check, () => {
      if (!secret) { c.msg.say(S.noW); return; }
      const ok = aBox.value.trim().toUpperCase() === secret; shown = true;
      table.add({ m: 'dec', w: `${aBox.value.trim().toUpperCase() || '—'} (${secret})`, code, t: total * tau(), ok });
      c.msg.say(ok ? S.ok : S.bad(secret));
      c.result({ word: secret, answer: aBox.value.trim().toUpperCase(), correct: ok ? 1 : 0 });
    });
    type Row = { m: Mode; w: string; code: string; t: number; ok: boolean | null };
    const recB = c.button(c.w.record, () => {
      if (mode !== 'enc' || !code) { c.msg.say(S.none); return; }
      table.add({ m: 'enc', w: decode(code), code, t: total * tau(), ok: null });
      c.msg.say(S.rec(total, c.n(total * tau(), 2)));
      c.result({ text: decode(code), units: total, wpm, duration_s: total * tau() });
    }, 'pri');
    const clrB = c.button(S.clearK, () => { keyCode = ''; keyGroup = ''; });
    c.panel(c.group('', mSel.el, tBox.el, sS.el, c.acts(playB, recB)), c.group('', aBox.el, c.acts(nextB, checkB, clrB)));
    const table = c.table<Row>([
      { head: S.col.n, cell: (_, i) => String(i + 1) },
      { head: S.col.m, cell: (r) => S.modes[r.m] },
      { head: S.col.w, cell: (r) => r.w },
      { head: S.col.code, cell: (r) => r.code.replace(/\./g, '·').replace(/-/g, '—') },
      { head: S.col.N, cell: (r) => String(units(r.code)) },
      { head: S.col.t, cell: (r) => c.n(r.t, 2) },
      { head: S.col.ch, cell: (r) => (r.ok === null ? '—' : r.ok ? '✓' : '✗') },
    ]);

    // telegraph key on the canvas: a short press is a dot, a long one a dash
    const onKey = (x: number, y: number) => x > 30 && x < 270 && y > 40 && y < 150;
    const release = () => {
      if (!keyDown) return;
      keyDown = false; keyGroup += keyT < 2 * tau() ? '.' : '-'; keyT = 0; gapT = 0;
    };
    E.drag(st, (x, y) => { if (!onKey(x, y)) return false; keyDown = true; keyT = 0; return true; }, () => {}, release);

    /** Dots and dashes of a group, centred at (x, y). */
    const glyph = (g: string, x: number, y: number, k = 1, col: string = D.ink) => {
      const wd = [...g].reduce((s, ch) => s + (ch === '-' ? 10 : 4) * k, 0) + (g.length - 1) * 3 * k;
      let px = x - wd / 2;
      for (const ch of g) {
        if (ch === '-') kit.box(ctx, px, y - 2 * k, 10 * k, 4 * k, col, null, 1); else kit.circle(ctx, px + 2 * k, y, 2 * k, col, null);
        px += (ch === '-' ? 10 : 4) * k + 3 * k;
      }
    };

    c.loop((dt) => {
      if (playing) { pos += dt / tau(); if (pos >= total) stop(); }
      if (keyDown) keyT += dt;
      else if (keyGroup) { gapT += dt; if (gapT > 3 * tau()) { keyCode = (keyCode + ' ' + keyGroup).trim().slice(-40); keyGroup = ''; } }
      let on = keyDown, cum = 0;
      if (playing) for (const p of tl) { if (pos < cum + p.u) { on = on || p.on; break; } cum += p.u; }
      if (on) tone.set(600, 1); else tone.off();
      st.begin();
      // telegraph key, wires, lamp and sounder
      kit.box(ctx, 40, 118, 220, 18, D.wood, D.woodDark, 3);
      kit.circle(ctx, 225, 104, 9, D.metal, D.metalDark);
      const ky = keyDown ? 96 : 82;
      kit.line(ctx, 225, 104, 80, ky, D.metalDark, 6);
      kit.circle(ctx, 70, ky - 2, 15, '#343a40', null);
      kit.box(ctx, 64, 108, 12, 10, D.metal, D.metalDark, 1);
      kit.txt(ctx, S.key, 150, 152, { size: 12, color: D.mute });
      kit.line(ctx, 260, 127, 340, 127, D.line, 2); kit.line(ctx, 340, 127, 340, 104, D.line, 2);
      if (on) { ctx.fillStyle = 'rgba(255,212,59,0.35)'; ctx.beginPath(); ctx.arc(370, 66, 46, 0, Math.PI * 2); ctx.fill(); }
      kit.circle(ctx, 370, 66, 26, on ? '#ffd43b' : '#f1f3f5', D.line, 1.5);
      kit.box(ctx, 358, 92, 24, 16, D.metal, D.metalDark, 2);
      kit.line(ctx, 382, 100, 470, 100, D.line, 2);
      kit.txt(ctx, S.lamp, 370, 124, { size: 12, color: D.mute });
      E.speaker(ctx, 500, 76, 1.1);
      if (on) for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(29,43,216,0.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(510, 76, 26 + k * 10, -0.7, 0.7); ctx.stroke(); }
      kit.txt(ctx, S.snd, 500, 124, { size: 12, color: D.mute });
      E.lcd(ctx, 720, 56, 220, `${wpm} ${c.t('сөз/мин', 'wpm')} · τ = ${c.n(tau(), 3)} ${c.t('с', 's')}`, { size: 14, label: S.wpm });
      const keyTxt = `${keyCode} ${keyGroup}`.trim();
      kit.txt(ctx, `${S.sent}: ${keyTxt ? keyTxt.replace(/\./g, '·').replace(/-/g, '—') : '—'}`, 610, 104, { size: 12, align: 'left' });
      kit.txt(ctx, `→ ${keyCode ? decode(keyCode) : '—'}`, 610, 126, { size: 14, weight: 600, align: 'left', color: D.ac });
      // signal against time
      kit.txt(ctx, S.strip(c.n(tau(), 3)), TX0, 172, { size: 13, weight: 600, align: 'left' });
      kit.box(ctx, TX0 - 6, 182, TX1 - TX0 + 12, 86, '#fbfcfd', D.rule, 4);
      kit.line(ctx, TX0, BAR + 26, TX1, BAR + 26, D.rule, 1);
      const px = total ? Math.min(24, (TX1 - TX0) / total) : 1;
      cum = 0;
      for (const p of tl) { if (p.on) kit.box(ctx, TX0 + cum * px, BAR, Math.max(1, p.u * px - 0.5), 26, pos > cum && playing ? '#f59f00' : '#495057', null, 1); cum += p.u; }
      for (const s of segs) {
        const ch = mode === 'dec' && !shown ? '?' : decode(s.g);
        kit.txt(ctx, ch, TX0 + ((s.a + s.b) / 2) * px, BAR + 44, { size: 12, weight: 600, color: D.mute });
      }
      if (playing) kit.line(ctx, TX0 + pos * px, 186, TX0 + pos * px, 264, D.red, 1.5);
      kit.txt(ctx, total ? `N = ${total} · t = ${c.n(total * tau(), 2)} ${c.t('с', 's')}` : '—', TX1, 172, { size: 12, align: 'right', color: D.mute });
      // the alphabet; the letter being played is highlighted (not while decoding)
      const cur = playing && !(mode === 'dec' && !shown) ? segs.find((s) => pos >= s.a && pos <= s.b + 3) : undefined;
      kit.txt(ctx, S.abc, TX0, 290, { size: 13, weight: 600, align: 'left' });
      KEYS.forEach((k, i) => {
        const x = 30 + (i % 12) * 70, y = 302 + Math.floor(i / 12) * 48, hi = cur && decode(cur.g) === k;
        kit.box(ctx, x + 2, y, 66, 42, hi ? '#fff3bf' : '#f8f9fa', hi ? D.orange : D.rule, 4);
        kit.txt(ctx, k, x + 35, y + 13, { size: 13, weight: 700 });
        glyph(MORSE[k], x + 35, y + 30, 0.9, hi ? D.orange : D.ink);
      });
    });
    c.msg.say(c.t('Мәтінді жазып, «Ойнату» батырмасын басыңыз немесе телеграф кілтін басып көріңіз.', 'Type a text and press "Play", or try pressing the telegraph key.'));
  },
});
