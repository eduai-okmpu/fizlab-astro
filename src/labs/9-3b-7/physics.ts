/** 9.3B-7 International Morse code: coding, decoding and the timing of the signal. */
export const MORSE: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--',
  N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
};
const BACK: Record<string, string> = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

/** Text to Morse: letters split by spaces, words by " / ". Unknown characters are skipped. */
export const encode = (text: string): string =>
  text.toUpperCase().trim().split(/\s+/).filter(Boolean)
    .map((w) => [...w].map((ch) => MORSE[ch]).filter(Boolean).join(' ')).filter(Boolean).join(' / ');

/** Morse back to text; an unknown group becomes "?". */
export const decode = (code: string): string =>
  code.trim().split(/\s*\/\s*/).map((w) => w.split(/\s+/).filter(Boolean).map((g) => BACK[g] ?? '?').join('')).join(' ');

/** On/off pieces of the signal in time units: dot 1, dash 3, gap in a letter 1, between letters 3, between words 7. */
export function timeline(code: string): { on: boolean; u: number }[] {
  const out: { on: boolean; u: number }[] = [];
  const words = code.trim().split(/\s*\/\s*/).filter(Boolean);
  words.forEach((w, wi) => {
    if (wi) out.push({ on: false, u: 7 });
    w.split(/\s+/).filter(Boolean).forEach((g, gi) => {
      if (gi) out.push({ on: false, u: 3 });
      [...g].forEach((s, si) => { if (si) out.push({ on: false, u: 1 }); out.push({ on: true, u: s === '-' ? 3 : 1 }); });
    });
  });
  return out;
}

/** Length of a message in time units. */
export const units = (code: string): number => timeline(code).reduce((a, p) => a + p.u, 0);

/** Duration of one unit, s, for a speed in words per minute ("PARIS" = 50 units). */
export const unitSec = (wpm: number): number => 1.2 / wpm;

export const WORDS = { kk: ['SOS', 'FIZIKA', 'TOLQYN', 'DYBYS', 'RADIO', 'ATOM', 'MAGNIT', 'JARYQ'], en: ['SOS', 'WAVE', 'SOUND', 'RADIO', 'ATOM', 'LIGHT', 'PHONE', 'MAGNET'] };

/** Transmission speed in words per minute from the unit τ (s): v = 1,2 / τ. */
export const wpmFrom = (tau: number): number => 1.2 / tau;

/** Units τ (s) used by the radio station: 6, 8, 10, 12 and 15 words per minute. */
export const TAUS = [0.2, 0.15, 0.12, 0.1, 0.08];

/** Start and end (s) of each "on" piece of a message that begins at t0 with unit τ. */
export function pulses(code: string, t0: number, tau: number): [number, number][] {
  const out: [number, number][] = [];
  let p = 0;
  for (const s of timeline(code)) { if (s.on) out.push([t0 + p * tau, t0 + (p + s.u) * tau]); p += s.u; }
  return out;
}
