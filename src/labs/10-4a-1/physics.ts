/** 10.4A-1 Tangent galvanometer: the field of a circular coil turns a compass away from the magnetic meridian; tan α = B_coil / B_h. */
export const MU0 = 4e-7 * Math.PI; // T·m/A
export const RADIUS = 0.1; // m, radius of the coil

/** Horizontal component of the Earth's field in Kazakh cities, T (reference values, epoch 2025). */
export const CITIES = [
  { id: 'astana', kk: 'Астана', en: 'Astana', Bh: 19.6e-6 },
  { id: 'almaty', kk: 'Алматы', en: 'Almaty', Bh: 24.7e-6 },
  { id: 'aktobe', kk: 'Ақтөбе', en: 'Aktobe', Bh: 21.4e-6 },
  { id: 'atyrau', kk: 'Атырау', en: 'Atyrau', Bh: 23.3e-6 },
  { id: 'petropavl', kk: 'Петропавл', en: 'Petropavl', Bh: 18.3e-6 },
];

/** Field at the centre of a circular coil of N turns, radius R, current I: B = μ0·N·I/(2R), T. */
export const coilField = (N: number, I: number, R = RADIUS): number => (MU0 * N * I) / (2 * R);

/** Compass deflection from the meridian, degrees, when the coil field Bc is at right angles to Bh. */
export const deflection = (Bc: number, Bh: number): number => (Math.atan2(Bc, Bh) * 180) / Math.PI;

/** Horizontal component of the Earth's field found from a deflection α (degrees), T: B_h = B_coil / tan α. */
export const earthFromAngle = (N: number, I: number, deg: number, R = RADIUS): number => coilField(N, I, R) / Math.tan((deg * Math.PI) / 180);
