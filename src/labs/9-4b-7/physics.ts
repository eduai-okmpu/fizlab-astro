/**
 * 9.4B-7 Classifying elementary particles (Standard Model plus common hadrons).
 * Masses in MeV/c² (PDG, rounded), charges in units of e. A quark written
 * with "~" in front is an antiquark.
 */
export type Cat = 'lepton' | 'quark' | 'boson' | 'baryon' | 'meson';
export const CATS: { id: Cat; kk: string; en: string; hintKk: string; hintEn: string }[] = [
  { id: 'lepton', kk: 'Лептондар', en: 'Leptons', hintKk: 'күшті әсерлеспейді', hintEn: 'no strong force' },
  { id: 'quark', kk: 'Кварктар', en: 'Quarks', hintKk: 'бөлшек заряд', hintEn: 'fractional charge' },
  { id: 'boson', kk: 'Калибрлік бозондар', en: 'Gauge and Higgs bosons', hintKk: 'әсер тасушылар, Хиггс', hintEn: 'force carriers, Higgs' },
  { id: 'baryon', kk: 'Бариондар', en: 'Baryons', hintKk: '3 кварк', hintEn: '3 quarks' },
  { id: 'meson', kk: 'Мезондар', en: 'Mesons', hintKk: 'кварк + антикварк', hintEn: 'quark + antiquark' },
];

export interface Particle { id: string; sym: string; kk: string; en: string; cat: Cat; q: number; mass: number; spin: number; quarks?: string[] }
export const PARTICLES: Particle[] = [
  { id: 'e', sym: 'e⁻', kk: 'электрон', en: 'electron', cat: 'lepton', q: -1, mass: 0.511, spin: 0.5 },
  { id: 'mu', sym: 'μ⁻', kk: 'мюон', en: 'muon', cat: 'lepton', q: -1, mass: 105.66, spin: 0.5 },
  { id: 'tau', sym: 'τ⁻', kk: 'тау-лептон', en: 'tau', cat: 'lepton', q: -1, mass: 1776.9, spin: 0.5 },
  { id: 've', sym: 'νₑ', kk: 'электрондық нейтрино', en: 'electron neutrino', cat: 'lepton', q: 0, mass: 0, spin: 0.5 },
  { id: 'vm', sym: 'νμ', kk: 'мюондық нейтрино', en: 'muon neutrino', cat: 'lepton', q: 0, mass: 0, spin: 0.5 },
  { id: 'vt', sym: 'ντ', kk: 'тау-нейтрино', en: 'tau neutrino', cat: 'lepton', q: 0, mass: 0, spin: 0.5 },
  { id: 'u', sym: 'u', kk: 'u-кварк', en: 'up quark', cat: 'quark', q: 2 / 3, mass: 2.2, spin: 0.5 },
  { id: 'd', sym: 'd', kk: 'd-кварк', en: 'down quark', cat: 'quark', q: -1 / 3, mass: 4.7, spin: 0.5 },
  { id: 's', sym: 's', kk: 's-кварк', en: 'strange quark', cat: 'quark', q: -1 / 3, mass: 93, spin: 0.5 },
  { id: 'c', sym: 'c', kk: 'c-кварк', en: 'charm quark', cat: 'quark', q: 2 / 3, mass: 1270, spin: 0.5 },
  { id: 'b', sym: 'b', kk: 'b-кварк', en: 'bottom quark', cat: 'quark', q: -1 / 3, mass: 4180, spin: 0.5 },
  { id: 't', sym: 't', kk: 't-кварк', en: 'top quark', cat: 'quark', q: 2 / 3, mass: 172600, spin: 0.5 },
  { id: 'ph', sym: 'γ', kk: 'фотон', en: 'photon', cat: 'boson', q: 0, mass: 0, spin: 1 },
  { id: 'g', sym: 'g', kk: 'глюон', en: 'gluon', cat: 'boson', q: 0, mass: 0, spin: 1 },
  { id: 'W', sym: 'W⁺', kk: 'W-бозон', en: 'W boson', cat: 'boson', q: 1, mass: 80377, spin: 1 },
  { id: 'Z', sym: 'Z⁰', kk: 'Z-бозон', en: 'Z boson', cat: 'boson', q: 0, mass: 91188, spin: 1 },
  { id: 'H', sym: 'H⁰', kk: 'Хиггс бозоны', en: 'Higgs boson', cat: 'boson', q: 0, mass: 125100, spin: 0 },
  { id: 'p', sym: 'p', kk: 'протон', en: 'proton', cat: 'baryon', q: 1, mass: 938.27, spin: 0.5, quarks: ['u', 'u', 'd'] },
  { id: 'n', sym: 'n', kk: 'нейтрон', en: 'neutron', cat: 'baryon', q: 0, mass: 939.57, spin: 0.5, quarks: ['u', 'd', 'd'] },
  { id: 'L', sym: 'Λ⁰', kk: 'лямбда-барион', en: 'lambda baryon', cat: 'baryon', q: 0, mass: 1115.7, spin: 0.5, quarks: ['u', 'd', 's'] },
  { id: 'D', sym: 'Δ⁺⁺', kk: 'дельта-барион', en: 'delta baryon', cat: 'baryon', q: 2, mass: 1232, spin: 1.5, quarks: ['u', 'u', 'u'] },
  { id: 'O', sym: 'Ω⁻', kk: 'омега-барион', en: 'omega baryon', cat: 'baryon', q: -1, mass: 1672.5, spin: 1.5, quarks: ['s', 's', 's'] },
  { id: 'pi+', sym: 'π⁺', kk: 'пи-мезон', en: 'pion', cat: 'meson', q: 1, mass: 139.57, spin: 0, quarks: ['u', '~d'] },
  { id: 'pi-', sym: 'π⁻', kk: 'теріс пи-мезон', en: 'negative pion', cat: 'meson', q: -1, mass: 139.57, spin: 0, quarks: ['d', '~u'] },
  { id: 'K', sym: 'K⁺', kk: 'К-мезон', en: 'kaon', cat: 'meson', q: 1, mass: 493.68, spin: 0, quarks: ['u', '~s'] },
  { id: 'J', sym: 'J/ψ', kk: 'джей-пси мезоны', en: 'J/psi meson', cat: 'meson', q: 0, mass: 3096.9, spin: 1, quarks: ['c', '~c'] },
];

/** Charge of a quark or (with "~") antiquark, in units of e. */
export function quarkCharge(q: string): number {
  const anti = q.startsWith('~'), p = PARTICLES.find((x) => x.id === q.replace('~', '') && x.cat === 'quark');
  if (!p) throw new Error(`unknown quark ${q}`);
  return anti ? -p.q : p.q;
}
/** Total charge of a hadron from its quarks: Q = Σ qᵢ. */
export const hadronCharge = (quarks: string[]): number => quarks.reduce((s, q) => s + quarkCharge(q), 0);
/** Baryon number: B = (quarks − antiquarks)/3 (1 for baryons, 0 for mesons). */
export const baryonNumber = (quarks: string[]): number => quarks.reduce((s, q) => s + (q.startsWith('~') ? -1 : 1), 0) / 3;
/** Group of a hadron from its quarks: three quarks make a baryon, a quark and an antiquark a meson. */
export const hadronType = (quarks: string[]): Cat | null => (quarks.length === 3 && baryonNumber(quarks) === 1 ? 'baryon' : quarks.length === 2 && baryonNumber(quarks) === 0 ? 'meson' : null);
/** Fermions have half-integer spin (quarks, leptons, baryons), bosons whole spin. */
export const isFermion = (p: Particle): boolean => Math.abs((p.spin * 2) % 2) === 1;
/** Number of particles placed in their right group; placement maps particle id → group (or null). */
export const score = (placement: Record<string, Cat | null>): number => PARTICLES.filter((p) => placement[p.id] === p.cat).length;
