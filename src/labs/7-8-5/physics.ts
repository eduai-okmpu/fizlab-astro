/** 7.8-5 Forms of energy and how they change. Each chain is a list of energy forms, stage by stage. */
export type Form = 'grav' | 'elastic' | 'kinetic' | 'electric' | 'chemical' | 'thermal' | 'light' | 'sound';
export const FORMS: Form[] = ['grav', 'elastic', 'kinetic', 'electric', 'chemical', 'thermal', 'light', 'sound'];

export interface Chain { key: string; stages: { thing: string; form: Form }[]; inJ: number; usefulJ: number }

export const CHAINS: Chain[] = [
  { key: 'hydro', stages: [{ thing: 'dam', form: 'grav' }, { thing: 'turbine', form: 'kinetic' }, { thing: 'generator', form: 'electric' }, { thing: 'lamp', form: 'light' }], inJ: 1000, usefulJ: 250 },
  { key: 'solar', stages: [{ thing: 'sun', form: 'light' }, { thing: 'panel', form: 'electric' }, { thing: 'battery', form: 'chemical' }], inJ: 1000, usefulJ: 180 },
  { key: 'car', stages: [{ thing: 'fuel', form: 'chemical' }, { thing: 'engine', form: 'thermal' }, { thing: 'wheels', form: 'kinetic' }], inJ: 1000, usefulJ: 300 },
  { key: 'bow', stages: [{ thing: 'bow', form: 'elastic' }, { thing: 'arrow', form: 'kinetic' }, { thing: 'top', form: 'grav' }], inJ: 50, usefulJ: 40 },
  { key: 'kettle', stages: [{ thing: 'socket', form: 'electric' }, { thing: 'heater', form: 'thermal' }, { thing: 'whistle', form: 'sound' }], inJ: 2000, usefulJ: 1700 },
];

/** Efficiency, %: the useful share of the energy put in. */
export const efficiency = (useful: number, input: number): number => (useful / input) * 100;

/** How many stages were named correctly. */
export const score = (chain: Chain, answers: (Form | '')[]): number => chain.stages.reduce((n, s, i) => n + (answers[i] === s.form ? 1 : 0), 0);
