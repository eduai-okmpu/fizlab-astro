/** 10.3B-4 Energy of the electric field of a capacitor, W = CU²/2, found by letting it lift a load through a motor. */
export const G = 9.81; // m/s²
export const ETA = 0.5; // efficiency of the motor and spool (given in the kit)
export const CS = [1000, 2200, 4700]; // µF
export const MASSES = [20, 50, 100]; // g

/** Energy of a charged capacitor, J (C in F, U in V). */
export const energy = (C: number, U: number): number => (C * U * U) / 2;
/** Height the load of mass m (kg) is lifted to when the capacitor gives energy W through a motor of efficiency eta, m. */
export const height = (W: number, m: number, eta = ETA): number => (eta * W) / (m * G);
/** Energy of the capacitor worked out from the height the load rose to, J. */
export const energyFromHeight = (h: number, m: number, eta = ETA): number => (m * G * h) / eta;
/** Fraction of the energy already given out when the voltage has fallen from U0 to U. */
export const given = (U: number, U0: number): number => (U0 > 0 ? 1 - (U / U0) ** 2 : 0);
