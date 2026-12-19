/**
 * 11.4A-1 The Standard Model: the 12 fundamental fermions (6 quarks, 6 leptons),
 * the force carriers and the Higgs boson, and hadrons built from quarks.
 * Masses in MeV/c² (PDG, rounded), charges in units of e. A quark written with
 * "~" in front is an antiquark.
 */
export type Kind = 'quark' | 'lepton' | 'gauge' | 'higgs';
export interface Fundamental { id: string; sym: string; kk: string; en: string; kind: Kind; gen: 0 | 1 | 2 | 3; q: number; mass: number; spin: number; forceKk?: string; forceEn?: string }

/** The table of the Standard Model, column by column (generations I–III, then bosons). */
export const FUNDAMENTAL: Fundamental[] = [
  { id: 'u', sym: 'u', kk: 'жоғарғы кварк', en: 'up quark', kind: 'quark', gen: 1, q: 2 / 3, mass: 2.16, spin: 0.5 },
  { id: 'd', sym: 'd', kk: 'төменгі кварк', en: 'down quark', kind: 'quark', gen: 1, q: -1 / 3, mass: 4.67, spin: 0.5 },
  { id: 'e', sym: 'e⁻', kk: 'электрон', en: 'electron', kind: 'lepton', gen: 1, q: -1, mass: 0.511, spin: 0.5 },
  { id: 've', sym: 'νₑ', kk: 'электрондық нейтрино', en: 'electron neutrino', kind: 'lepton', gen: 1, q: 0, mass: 0, spin: 0.5 },
  { id: 'c', sym: 'c', kk: 'сүйкімді кварк', en: 'charm quark', kind: 'quark', gen: 2, q: 2 / 3, mass: 1270, spin: 0.5 },
  { id: 's', sym: 's', kk: 'оғаш кварк', en: 'strange quark', kind: 'quark', gen: 2, q: -1 / 3, mass: 93.4, spin: 0.5 },
  { id: 'mu', sym: 'μ⁻', kk: 'мюон', en: 'muon', kind: 'lepton', gen: 2, q: -1, mass: 105.66, spin: 0.5 },
  { id: 'vm', sym: 'νμ', kk: 'мюондық нейтрино', en: 'muon neutrino', kind: 'lepton', gen: 2, q: 0, mass: 0, spin: 0.5 },
  { id: 't', sym: 't', kk: 'ақиқат кварк', en: 'top quark', kind: 'quark', gen: 3, q: 2 / 3, mass: 172690, spin: 0.5 },
  { id: 'b', sym: 'b', kk: 'сұлу кварк', en: 'bottom quark', kind: 'quark', gen: 3, q: -1 / 3, mass: 4180, spin: 0.5 },
  { id: 'tau', sym: 'τ⁻', kk: 'тау-лептон', en: 'tau', kind: 'lepton', gen: 3, q: -1, mass: 1776.86, spin: 0.5 },
  { id: 'vt', sym: 'ντ', kk: 'тау-нейтрино', en: 'tau neutrino', kind: 'lepton', gen: 3, q: 0, mass: 0, spin: 0.5 },
  { id: 'g', sym: 'g', kk: 'глюон', en: 'gluon', kind: 'gauge', gen: 0, q: 0, mass: 0, spin: 1, forceKk: 'күшті әсерлесу', forceEn: 'strong force' },
  { id: 'ph', sym: 'γ', kk: 'фотон', en: 'photon', kind: 'gauge', gen: 0, q: 0, mass: 0, spin: 1, forceKk: 'электромагниттік әсерлесу', forceEn: 'electromagnetic force' },
  { id: 'Z', sym: 'Z⁰', kk: 'Z-бозон', en: 'Z boson', kind: 'gauge', gen: 0, q: 0, mass: 91188, spin: 1, forceKk: 'әлсіз әсерлесу', forceEn: 'weak force' },
  { id: 'W', sym: 'W±', kk: 'W-бозон', en: 'W boson', kind: 'gauge', gen: 0, q: 1, mass: 80377, spin: 1, forceKk: 'әлсіз әсерлесу', forceEn: 'weak force' },
  { id: 'H', sym: 'H⁰', kk: 'Хиггс бозоны', en: 'Higgs boson', kind: 'higgs', gen: 0, q: 0, mass: 125250, spin: 0, forceKk: 'бөлшектерге масса береді', forceEn: 'gives particles mass' },
];

export const QUARK_IDS = ['u', 'd', 's', 'c', 'b', 't'] as const;

/** Charge of a quark or (with "~") an antiquark, in units of e. */
export function quarkCharge(q: string): number {
  const p = FUNDAMENTAL.find((x) => x.id === q.replace('~', '') && x.kind === 'quark');
  if (!p) throw new Error(`unknown quark ${q}`);
  return q.startsWith('~') ? -p.q : p.q;
}
/** Total charge Q = Σ qᵢ of a set of quarks, in e. */
export const charge = (qs: string[]): number => qs.reduce((s, q) => s + quarkCharge(q), 0);
/** Baryon number B = (number of quarks − number of antiquarks)/3. */
export const baryonNumber = (qs: string[]): number => qs.reduce((s, q) => s + (q.startsWith('~') ? -1 : 1), 0) / 3;
/** Strangeness S: −1 for every s quark, +1 for every anti-s. */
export const strangeness = (qs: string[]): number => qs.reduce((s, q) => s + (q === 's' ? -1 : q === '~s' ? 1 : 0), 0);
/** Charm C: +1 for every c quark, −1 for every anti-c. */
export const charm = (qs: string[]): number => qs.reduce((s, q) => s + (q === 'c' ? 1 : q === '~c' ? -1 : 0), 0);
/** Which hadron (if any) these quarks make: three quarks a baryon, three antiquarks an antibaryon, a quark and an antiquark a meson. */
export function hadronKind(qs: string[]): 'baryon' | 'antibaryon' | 'meson' | null {
  const anti = qs.filter((q) => q.startsWith('~')).length;
  if (qs.length === 3 && anti === 0) return 'baryon';
  if (qs.length === 3 && anti === 3) return 'antibaryon';
  if (qs.length === 2 && anti === 1) return 'meson';
  return null;
}
/** True when two quark lists hold the same quarks, in any order. */
export const sameContent = (a: string[], b: string[]): boolean => a.length === b.length && [...a].sort().join() === [...b].sort().join();
/** Charge as a whole number of thirds of e: +2/3 → 2, −1 → −3. */
export const thirds = (q: number): number => Math.round(q * 3);

export interface Hadron { id: string; sym: string; kk: string; en: string; quarks: string[]; mass: number }
/** Hadrons to build, with their quark content (PDG). */
export const HADRONS: Hadron[] = [
  { id: 'p', sym: 'p', kk: 'протон', en: 'proton', quarks: ['u', 'u', 'd'], mass: 938.27 },
  { id: 'n', sym: 'n', kk: 'нейтрон', en: 'neutron', quarks: ['u', 'd', 'd'], mass: 939.57 },
  { id: 'pi+', sym: 'π⁺', kk: 'оң пи-мезон', en: 'positive pion', quarks: ['u', '~d'], mass: 139.57 },
  { id: 'pi-', sym: 'π⁻', kk: 'теріс пи-мезон', en: 'negative pion', quarks: ['d', '~u'], mass: 139.57 },
  { id: 'D++', sym: 'Δ⁺⁺', kk: 'дельта-барион', en: 'delta baryon', quarks: ['u', 'u', 'u'], mass: 1232 },
  { id: 'D-', sym: 'Δ⁻', kk: 'теріс дельта-барион', en: 'negative delta baryon', quarks: ['d', 'd', 'd'], mass: 1232 },
  { id: 'K+', sym: 'K⁺', kk: 'оң К-мезон', en: 'positive kaon', quarks: ['u', '~s'], mass: 493.68 },
  { id: 'K-', sym: 'K⁻', kk: 'теріс К-мезон', en: 'negative kaon', quarks: ['s', '~u'], mass: 493.68 },
  { id: 'K0', sym: 'K⁰', kk: 'бейтарап К-мезон', en: 'neutral kaon', quarks: ['d', '~s'], mass: 497.61 },
  { id: 'L0', sym: 'Λ⁰', kk: 'лямбда-барион', en: 'lambda baryon', quarks: ['u', 'd', 's'], mass: 1115.68 },
  { id: 'S+', sym: 'Σ⁺', kk: 'оң сигма-барион', en: 'positive sigma baryon', quarks: ['u', 'u', 's'], mass: 1189.37 },
  { id: 'S-', sym: 'Σ⁻', kk: 'теріс сигма-барион', en: 'negative sigma baryon', quarks: ['d', 'd', 's'], mass: 1197.45 },
  { id: 'X0', sym: 'Ξ⁰', kk: 'кси-барион', en: 'xi baryon', quarks: ['u', 's', 's'], mass: 1314.86 },
  { id: 'X-', sym: 'Ξ⁻', kk: 'теріс кси-барион', en: 'negative xi baryon', quarks: ['d', 's', 's'], mass: 1321.71 },
  { id: 'O-', sym: 'Ω⁻', kk: 'омега-барион', en: 'omega baryon', quarks: ['s', 's', 's'], mass: 1672.45 },
  { id: 'pbar', sym: 'p̄', kk: 'антипротон', en: 'antiproton', quarks: ['~u', '~u', '~d'], mass: 938.27 },
  { id: 'Lc', sym: 'Λc⁺', kk: 'сүйкімді лямбда-барион', en: 'charmed lambda baryon', quarks: ['u', 'd', 'c'], mass: 2286.46 },
  { id: 'D0', sym: 'D⁰', kk: 'D-мезон', en: 'D meson', quarks: ['c', '~u'], mass: 1864.84 },
  { id: 'Ds', sym: 'Ds⁺', kk: 'оғаш D-мезон', en: 'strange D meson', quarks: ['c', '~s'], mass: 1968.35 },
  { id: 'Jpsi', sym: 'J/ψ', kk: 'джей-пси мезоны', en: 'J/psi meson', quarks: ['c', '~c'], mass: 3096.9 },
  { id: 'B+', sym: 'B⁺', kk: 'B-мезон', en: 'B meson', quarks: ['u', '~b'], mass: 5279.34 },
  { id: 'Ups', sym: 'Υ', kk: 'ипсилон мезоны', en: 'upsilon meson', quarks: ['b', '~b'], mass: 9460.3 },
];
/** Mass excess of a hadron over its quarks' rest masses (mostly the energy of the gluon field), in MeV. */
export const bindingShare = (h: Hadron): number => h.mass - h.quarks.reduce((s, q) => s + (FUNDAMENTAL.find((f) => f.id === q.replace('~', ''))?.mass ?? 0), 0);
/** Bottomness B′: −1 for every b quark, +1 for every anti-b. */
export const bottomness = (qs: string[]): number => qs.reduce((s, q) => s + (q === 'b' ? -1 : q === '~b' ? 1 : 0), 0);

// ── Part 1: V-shaped decays of neutral strange particles in a bubble chamber ──

/** Masses of the particles in the V-events, MeV/c² (PDG). */
export const M = { pi: 139.570, p: 938.272, K0: 497.611, L0: 1115.683 } as const;
/** Magnetic field of the model bubble chamber, T (pointing into the photograph). */
export const B_CH = 1.5;
/** Momentum of a unit charge from the radius of its track: p = qBr, i.e. p = 2,998·B·r in MeV/c with B in T and r in cm. */
export const pFromR = (r: number, B: number = B_CH): number => 2.99792458 * B * r;
/** Radius of the track (cm) of a unit charge with momentum p (MeV/c): r = p/(qB). */
export const rFromP = (p: number, B: number = B_CH): number => p / (2.99792458 * B);
/** Sagitta (cm) of an arc of radius r over a chord of length L: s = r − √(r² − L²/4). */
export const sagitta = (r: number, L: number): number => r - Math.sqrt(r * r - (L * L) / 4);
/** Radius from a chord L and its sagitta s: r = L²/(8s) + s/2. */
export const rFromSagitta = (L: number, s: number): number => (L * L) / (8 * s) + s / 2;
/** Total energy E = √(p² + m²) (MeV, momentum in MeV/c, mass in MeV/c²). */
export const energy = (p: number, m: number): number => Math.sqrt(p * p + m * m);
/** Invariant mass of two particles with opening angle θ (rad): M² = m₁² + m₂² + 2(E₁E₂ − p₁p₂·cos θ). */
export const invMass = (m1: number, p1: number, m2: number, p2: number, th: number): number =>
  Math.sqrt(Math.max(0, m1 * m1 + m2 * m2 + 2 * (energy(p1, m1) * energy(p2, m2) - p1 * p2 * Math.cos(th))));
/** Momentum of each daughter in the rest frame of a particle of mass m0 decaying into m1 + m2. */
export const pStar = (m0: number, m1: number, m2: number): number =>
  Math.sqrt((m0 * m0 - (m1 + m2) ** 2) * (m0 * m0 - (m1 - m2) ** 2)) / (2 * m0);

/** The three V-decays: the parent, and the masses of the positive and the negative daughter. */
export const DECAYS = {
  K: { parent: 'K0', sym: 'K⁰', m0: M.K0, mPos: M.pi, mNeg: M.pi, pos: 'π⁺', neg: 'π⁻', quarks: [['d', '~s'], ['u', '~d'], ['d', '~u']] },
  L: { parent: 'L0', sym: 'Λ⁰', m0: M.L0, mPos: M.p, mNeg: M.pi, pos: 'p', neg: 'π⁻', quarks: [['u', 'd', 's'], ['u', 'u', 'd'], ['d', '~u']] },
  Lbar: { parent: 'Lbar', sym: 'Λ̄⁰', m0: M.L0, mPos: M.pi, mNeg: M.p, pos: 'π⁺', neg: 'p̄', quarks: [['~u', '~d', '~s'], ['u', '~d'], ['~u', '~u', '~d']] },
} as const;
export type DecayId = keyof typeof DECAYS;

/**
 * Decay in flight in the plane of the photograph: a parent of momentum P
 * (MeV/c) flying along x decays with its positive daughter at angle θ* (rad)
 * in the rest frame. Returns the momenta and the directions (rad, from the
 * flight line, counter-clockwise) of the positive and the negative daughter.
 */
export function decayInFlight(d: DecayId, P: number, thStar: number) {
  const { m0, mPos, mNeg } = DECAYS[d], ps = pStar(m0, mPos, mNeg);
  const g = energy(P, m0) / m0, bg = P / m0;
  const part = (m: number, cx: number, cy: number) => {
    const px = g * cx + bg * energy(ps, m), py = cy;
    return { p: Math.hypot(px, py), a: Math.atan2(py, px) };
  };
  const pos = part(mPos, ps * Math.cos(thStar), ps * Math.sin(thStar));
  const neg = part(mNeg, -ps * Math.cos(thStar), -ps * Math.sin(thStar));
  return { pos, neg, open: Math.abs(pos.a - neg.a) };
}

/**
 * Events on the film (lengths in cm on the photograph, x to the right, y down):
 * the decay, the parent momentum P (MeV/c), the rest-frame angle θ* (degrees),
 * the flight direction of the parent (degrees, clockwise on the photo from +x),
 * the primary vertex (x0, y0) and the flight path to the V (cm).
 */
export const EVENTS: { d: DecayId; P: number; ts: number; dir: number; x0: number; y0: number; gap: number }[] = [
  { d: 'L', P: 950, ts: 115, dir: -4, x0: 18, y0: 52, gap: 9 },
  { d: 'K', P: 620, ts: 70, dir: 6, x0: 22, y0: 44, gap: 7 },
  { d: 'L', P: 1250, ts: 60, dir: 8, x0: 14, y0: 40, gap: 14 },
  { d: 'K', P: 450, ts: 125, dir: -10, x0: 26, y0: 58, gap: 5 },
  { d: 'Lbar', P: 1100, ts: 100, dir: 3, x0: 18, y0: 48, gap: 10 },
  { d: 'K', P: 800, ts: 95, dir: 0, x0: 20, y0: 50, gap: 8 },
];

/** Size of the photograph, cm. */
export const FILM = { w: 108, h: 98 } as const;
/** Chord for the sagitta method: a whole number of 5 cm giving a sagitta of about 2 cm, at most 60 cm and under 1,6·r. */
export const chordFor = (r: number): number => Math.max(10, Math.min(60, 5 * Math.round(Math.sqrt(16 * r) / 5), 5 * Math.floor((1.6 * r) / 5)));
/** A point of a track that starts at (x, y) in direction a (screen radians, y down) and bends with sign σ (+1 to the left for a positive charge in B into the photo), after turning by ψ on a circle of radius r. */
export function onArc(x: number, y: number, a: number, r: number, sg: number, psi: number): [number, number] {
  const cx = x + sg * r * Math.sin(a), cy = y - sg * r * Math.cos(a), b = a - sg * psi;
  return [cx - sg * r * Math.sin(b), cy + sg * r * Math.cos(b)];
}
/** Everything about event i on the film: the V point, and for each daughter its charge sign, momentum, radius, start direction, chord and sagitta; and the opening angle (degrees). */
export function eventGeom(i: number) {
  const e = EVENTS[i], dir = (e.dir * Math.PI) / 180, k = decayInFlight(e.d, e.P, (e.ts * Math.PI) / 180);
  const vx = e.x0 + e.gap * Math.cos(dir), vy = e.y0 + e.gap * Math.sin(dir);
  const track = (sg: 1 | -1, t: { p: number; a: number }) => {
    const r = rFromP(t.p), L = chordFor(r), psi = 2 * Math.asin(L / (2 * r));
    return { sg, p: t.p, r, a: dir - t.a, L, s: sagitta(r, L), psi, end: onArc(vx, vy, dir - t.a, r, sg, psi), mid: onArc(vx, vy, dir - t.a, r, sg, psi / 2) };
  };
  return { e, vx, vy, dir, pos: track(1, k.pos), neg: track(-1, k.neg), open: (k.open * 180) / Math.PI };
}
