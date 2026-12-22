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

// ---- Cloud-chamber measurement: identify a charged particle from its track ----

/** Electron mass, kg. */
export const ME_KG = 9.1093837e-31;
/** Elementary charge, C. */
export const E_C = 1.602176634e-19;

/** A charged particle that leaves a track: sign of charge, mass in electron masses, group. */
export interface Tracker { id: string; base: string; sym: string; kk: string; en: string; q: 1 | -1; mRel: number; cat: Cat; quarks?: string }
/** Charged particles seen in the chamber (masses from PDG, in electron masses). */
export const TRACKERS: Tracker[] = [
  { id: 'e-', base: 'e', sym: 'e⁻', kk: 'электрон', en: 'electron', q: -1, mRel: 1, cat: 'lepton' },
  { id: 'e+', base: 'e', sym: 'e⁺', kk: 'позитрон', en: 'positron', q: 1, mRel: 1, cat: 'lepton' },
  { id: 'mu-', base: 'mu', sym: 'μ⁻', kk: 'мюон', en: 'muon', q: -1, mRel: 206.77, cat: 'lepton' },
  { id: 'mu+', base: 'mu', sym: 'μ⁺', kk: 'антимюон', en: 'antimuon', q: 1, mRel: 206.77, cat: 'lepton' },
  { id: 'pi+', base: 'pi', sym: 'π⁺', kk: 'пи-мезон', en: 'pion', q: 1, mRel: 273.13, cat: 'meson', quarks: 'ud̄' },
  { id: 'pi-', base: 'pi', sym: 'π⁻', kk: 'пи-мезон', en: 'pion', q: -1, mRel: 273.13, cat: 'meson', quarks: 'dū' },
  { id: 'K+', base: 'K', sym: 'K⁺', kk: 'К-мезон', en: 'kaon', q: 1, mRel: 966.1, cat: 'meson', quarks: 'us̄' },
  { id: 'K-', base: 'K', sym: 'K⁻', kk: 'К-мезон', en: 'kaon', q: -1, mRel: 966.1, cat: 'meson', quarks: 'sū' },
  { id: 'p', base: 'p', sym: 'p', kk: 'протон', en: 'proton', q: 1, mRel: 1836.15, cat: 'baryon', quarks: 'uud' },
];
/** The five kinds of charged particle the student can name (charge sign aside). */
export const KINDS = [
  { id: 'e', kk: 'электрон (позитрон)', en: 'electron (positron)', mRel: 1, cat: 'lepton' as Cat },
  { id: 'mu', kk: 'мюон', en: 'muon', mRel: 206.77, cat: 'lepton' as Cat },
  { id: 'pi', kk: 'пи-мезон', en: 'pion', mRel: 273.13, cat: 'meson' as Cat },
  { id: 'K', kk: 'К-мезон', en: 'kaon', mRel: 966.1, cat: 'meson' as Cat },
  { id: 'p', kk: 'протон', en: 'proton', mRel: 1836.15, cat: 'baryon' as Cat },
];

/** Radius of the track, m: r = mv/(|q|B) (v ≪ c, so the classical formula holds). */
export const trackRadius = (mRel: number, v: number, B: number): number => (mRel * ME_KG * v) / (E_C * B);
/** Mass in electron masses from a measured track diameter d (mm), field B (T) and speed v (m/s): m = eBr/v. */
export const massFromTrack = (dMm: number, B: number, v: number): number => (E_C * B * (dMm / 2000)) / (v * ME_KG);
/** The kind of particle whose mass is closest (by ratio) to a measured mass. */
export function nearestKind(mRel: number): string {
  let best = KINDS[0], bd = Infinity;
  for (const k of KINDS) { const d = Math.abs(Math.log(Math.max(mRel, 1e-6) / k.mRel)); if (d < bd) { bd = d; best = k; } }
  return best.id;
}

/** One event in the chamber: the particle, the field B (T), the speed v (m/s) and the true track diameter, mm. */
export interface Event { t: number; B: number; v: number; d: number }
/** Speeds (m/s) and fields (T) the chamber is run with. */
export const SPEEDS = [2e6, 3e6, 5e6, 1e7, 1.5e7, 2e7, 3e7];
export const FIELDS = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2];
/** A random event whose track diameter lies between 24 and 50 mm (fits the chamber, easy to read). */
export function makeEvent(r: () => number = Math.random, only = -1): Event {
  const t = only >= 0 ? only : Math.floor(r() * TRACKERS.length);
  const ok: Event[] = [];
  for (const v of SPEEDS) for (const B of FIELDS) {
    const d = 2000 * trackRadius(TRACKERS[t].mRel, v, B);
    if (d >= 24 && d <= 50) ok.push({ t, B, v, d });
  }
  return ok[Math.floor(r() * ok.length)];
}
