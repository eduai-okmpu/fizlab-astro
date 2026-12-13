/** 7.5-6 Resultant of two forces along one line. Forces in N; positive means to the right. */

/** Resultant of two forces that act along the same line (signed values). */
export const resultant = (F1: number, F2: number): number => F1 + F2;

/** Size of the resultant: F1 + F2 when they point the same way, |F1 − F2| when they point opposite ways. */
export const resultantSize = (F1: number, F2: number, same: boolean): number => (same ? F1 + F2 : Math.abs(F1 - F2));

/** The body stays at rest (or keeps moving steadily) when the resultant is zero. */
export const balanced = (F1: number, F2: number, same: boolean): boolean => resultantSize(F1, F2, same) < 1e-9;
