/** 7.10-3 Phases of the Moon. Day 0 is the new moon. */
export const SYNODIC = 29.53; // days from one new moon to the next
export const PHASES = ['new', 'waxingCrescent', 'firstQuarter', 'waxingGibbous', 'full', 'waningGibbous', 'lastQuarter', 'waningCrescent'] as const;
export type Phase = (typeof PHASES)[number];

/** Angle Sun–Earth–Moon measured from new moon, radians (0 … 2π). */
export const phaseAngle = (day: number): number => ((2 * Math.PI * day) / SYNODIC) % (2 * Math.PI);
/** Lit fraction of the disc seen from the Earth (0 … 1). It also equals the lit share of the Moon's middle line. */
export const litFraction = (day: number): number => (1 - Math.cos(phaseAngle(day))) / 2;
/** Name of the phase: the eight phases each take one eighth of the month. */
export const phaseOf = (day: number): Phase => PHASES[Math.round(phaseAngle(day) / (Math.PI / 4)) % 8];
/** True while the lit part grows. */
export const waxing = (day: number): boolean => phaseAngle(day) < Math.PI;
