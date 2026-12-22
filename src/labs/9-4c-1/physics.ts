/**
 * 9.4C-1 How new technologies affect the environment: life-cycle CO₂
 * emissions of power plants (IPCC AR5, 2014, medians, g CO₂-eq per kWh),
 * typical rounded capacity factors, and a measurement of the power and
 * light of four kinds of lamp.
 */
export interface Source { id: string; kk: string; en: string; co2: number; cf: number }
export const SOURCES: Source[] = [
  { id: 'coal', kk: 'Көмір ЖЭС', en: 'Coal', co2: 820, cf: 0.6 },
  { id: 'gas', kk: 'Газ ЖЭС', en: 'Natural gas', co2: 490, cf: 0.55 },
  { id: 'hydro', kk: 'Су ЭС', en: 'Hydro', co2: 24, cf: 0.4 },
  { id: 'solar', kk: 'Күн ЭС', en: 'Solar (ground)', co2: 48, cf: 0.17 },
  { id: 'wind', kk: 'Жел ЭС', en: 'Wind (onshore)', co2: 11, cf: 0.35 },
  { id: 'nuclear', kk: 'Атом ЭС', en: 'Nuclear', co2: 12, cf: 0.9 },
];
export const HOURS = 8760; // hours in a year
export const TREE_KG = 22; // kg of CO₂ one grown tree takes up in a year (typical estimate)

/** CO₂ emitted in a year, tonnes: g/kWh × GWh = tonnes. */
export const co2Tonnes = (gPerKWh: number, GWh: number): number => gPerKWh * GWh;
/** Land occupied, km², for a land intensity in m² per MWh a year: (m²/MWh) × MWh / 10⁶. */
export const landKm2 = (m2PerMWh: number, GWh: number): number => (m2PerMWh * GWh * 1000) / 1e6;
/** Installed power needed, MW, to give E (GWh a year) at capacity factor cf: P = E/(cf·8760 h). */
export const installedMW = (GWh: number, cf: number): number => (GWh * 1000) / (cf * HOURS);
/** Number of trees that would take up m tonnes of CO₂ in a year. */
export const treesFor = (tonnes: number): number => (tonnes * 1000) / TREE_KG;
/** CO₂ of a mix (shares add up to 1), g per kWh. */
export const mixCO2 = (shares: Record<string, number>): number => SOURCES.reduce((s, x) => s + (shares[x.id] ?? 0) * x.co2, 0);
/** CO₂ saved, tonnes a year, by replacing source a with source b for E GWh. */
export const saved = (a: Source, b: Source, GWh: number): number => co2Tonnes(a.co2 - b.co2, GWh);

// ---- Lamps of equal use: measure the power and the light ----

/** A lamp: electric power P (W), luminous flux (lm) and typical life (h); typical catalogue values, rounded. */
export interface Lamp { id: string; kk: string; en: string; P: number; flux: number; life: number }
export const LAMPS: Lamp[] = [
  { id: 'inc', kk: 'Қыздыру шамы', en: 'Incandescent bulb', P: 60, flux: 710, life: 1000 },
  { id: 'hal', kk: 'Галоген шам', en: 'Halogen bulb', P: 42, flux: 630, life: 2000 },
  { id: 'cfl', kk: 'Люминесцентті үнемді шам', en: 'Compact fluorescent lamp', P: 14, flux: 800, life: 8000 },
  { id: 'led', kk: 'Жарықдиодты (LED) шам', en: 'LED lamp', P: 9, flux: 806, life: 15000 },
];
/** Hours a lamp is on in a year at 4 hours a day. */
export const LAMP_HOURS = 4 * 365;
/** CO₂ per kWh when the electricity comes from a coal plant, kg (IPCC median 820 g/kWh). */
export const COAL_KG = 0.82;
/** Illuminance under a small lamp at distance r (m), lx: E = Φ/(4πr²), light spread evenly in all directions. */
export const illuminance = (flux: number, r: number): number => flux / (4 * Math.PI * r * r);
/** Luminous flux found from the illuminance E (lx) measured at distance r (m): Φ = 4πr²E. */
export const fluxFromLux = (E: number, r: number): number => 4 * Math.PI * r * r * E;
/** Luminous efficacy, lumens per watt: η = Φ/P. */
export const efficacy = (flux: number, P: number): number => flux / P;
/** Electric energy used in a year, kWh: W = P·t. */
export const yearKWh = (P: number, hours = LAMP_HOURS): number => (P * hours) / 1000;
/** Wattmeter ranges: full scale, minor and major divisions, W. */
export const RANGES = [
  { max: 20, minor: 0.5, major: 5 },
  { max: 100, minor: 2, major: 20 },
];
