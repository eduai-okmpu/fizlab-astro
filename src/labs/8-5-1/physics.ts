/** 8.5-1 Build a circuit (cells, switch, lamp, ammeter, voltmeter) and measure the current and the voltage. */
export const CELL = 1.5; // V, one cell
export const R_CELL = 0.5; // Ω, internal resistance of one cell
export const LAMP = { U: 3.5, I: 0.28 }; // rated voltage and current of the lamp

/** Current through a filament lamp at voltage U (a hot filament: I grows slower than U). */
export const lampCurrent = (U: number): number => LAMP.I * Math.pow(Math.max(0, U) / LAMP.U, 0.55);

/** Operating point of the lamp on a battery of n cells: voltage across the lamp and current. */
export function operate(n: number): { U: number; I: number } {
  const E = n * CELL, r = n * R_CELL;
  let lo = 0, hi = E;
  for (let i = 0; i < 60; i++) { const U = (lo + hi) / 2; U + lampCurrent(U) * r > E ? (hi = U) : (lo = U); }
  const U = (lo + hi) / 2;
  return { U, I: lampCurrent(U) };
}

export const TERMINALS = ['bat+', 'bat-', 'key1', 'key2', 'lamp1', 'lamp2', 'A+', 'A-', 'V+', 'V-'] as const;
export type Terminal = (typeof TERMINALS)[number];
export type Wire = [Terminal, Terminal];
export interface Verdict { state: 'ok' | 'open' | 'short' | 'wrong'; ampReversed: boolean; volt: -1 | 0 | 1 }

const ENDS = { bat: ['bat+', 'bat-'], key: ['key1', 'key2'], lamp: ['lamp1', 'lamp2'], A: ['A+', 'A-'] } as const;
type Part = keyof typeof ENDS;

/**
 * Checks a set of wires: is it one series loop of battery, switch, lamp and
 * ammeter? Is the ammeter the right way round? `volt` is what the voltmeter
 * shows in units of the lamp voltage (1 across the lamp, −1 reversed, 0 not connected).
 */
export function checkCircuit(wires: Wire[]): Verdict {
  const up = new Map<string, string>(TERMINALS.map((t) => [t, t]));
  const find = (x: string): string => { while (up.get(x) !== x) x = up.get(x)!; return x; };
  for (const [a, b] of wires) up.set(find(a), find(b));
  const bad = (state: Verdict['state']): Verdict => ({ state, ampReversed: false, volt: 0 });
  if (find('bat+') === find('bat-')) return bad('short');
  const parts = Object.keys(ENDS) as Part[];
  const high = new Set<string>([find('bat+')]);
  const seen: Part[] = ['bat'];
  const low = new Set<string>([find('bat-')]);
  let t: string = 'bat+', ampReversed = false, past = false;
  for (let step = 0; step < 5; step++) {
    const n = find(t);
    const next = parts.flatMap((p) => ENDS[p].filter((x) => x !== t && find(x) === n).map((x) => [p, x] as [Part, string]));
    if (next.length === 0) return bad('open');
    if (next.length > 1) return bad('wrong');
    const [p, x] = next[0];
    if (p === 'bat') { if (x === 'bat-' && seen.length === 4) break; return bad('wrong'); }
    if (seen.includes(p)) return bad('wrong');
    seen.push(p);
    if (p === 'A') ampReversed = x === 'A-';
    t = ENDS[p][0] === x ? ENDS[p][1] : ENDS[p][0];
    if (p === 'lamp') past = true;
    (past ? low : high).add(find(t));
  }
  if (seen.length !== 4) return bad('open');
  // only the lamp drops voltage: nets before it are "high", the rest are at 0
  const phi = (x: string) => (high.has(find(x)) ? 1 : low.has(find(x)) ? 0 : NaN);
  const v = phi('V+') - phi('V-');
  return { state: 'ok', ampReversed, volt: Number.isFinite(v) ? (v as -1 | 0 | 1) : 0 };
}
