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
