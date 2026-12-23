/** 10.1A-2 Direct measurements (edges with a ruler, mass on a balance) and an indirect one (density) with its error. */

/** Ruler instrument error (half a 1 mm division), mm. */
export const RULER = 0.5;
/** Electronic balance error, g. */
export const BALANCE = 0.1;

/** Blocks: edges a, b, c in mm, density in kg/m³. */
export const BLOCKS = [
  { id: 'wood', kk: 'Қарағай білеуше', en: 'Pine block', a: 62, b: 41, c: 28, rho: 520, color: '#d9b77e' },
  { id: 'al', kk: 'Алюминий білеуше', en: 'Aluminium block', a: 48, b: 32, c: 19, rho: 2700, color: '#c9ced6' },
  { id: 'brass', kk: 'Жез білеуше', en: 'Brass block', a: 36, b: 23, c: 14, rho: 8500, color: '#d4b04c' },
  { id: 'pl', kk: 'Органикалық шыны пластина', en: 'Acrylic plate', a: 74, b: 53, c: 9, rho: 1190, color: '#b9dcef' },
];

/** Volume of a rectangular block, cm³, from its edges in mm: V = abc. */
export const volume = (a: number, b: number, c: number): number => (a * b * c) / 1000;
/** Mass of a block in grams from its edges (mm) and density (kg/m³), rounded to the balance. */
export const massOf = (a: number, b: number, c: number, rho: number): number => Math.round(volume(a, b, c) * rho / 1000 / BALANCE) * BALANCE;
/** Density in kg/m³ from mass in grams and volume in cm³: ρ = m/V. */
export const density = (m: number, V: number): number => (m / V) * 1000;
/** Relative error of a product or quotient: the sum of the relative errors of the factors, ε = Σ Δxᵢ/xᵢ. */
export const relOfProduct = (terms: [number, number][]): number => terms.reduce((s, [x, dx]) => s + dx / x, 0);
/** Relative error of the density, ε = Δm/m + Δa/a + Δb/b + Δc/c (as a fraction). */
export const densityRelError = (m: number, a: number, b: number, c: number): number =>
  relOfProduct([[m, BALANCE], [a, RULER], [b, RULER], [c, RULER]]);
/** Absolute error of the density, kg/m³: Δρ = ερ. */
export const densityAbsError = (m: number, a: number, b: number, c: number): number => densityRelError(m, a, b, c) * density(m, volume(a, b, c));
