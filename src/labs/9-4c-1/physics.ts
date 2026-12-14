/**
 * 9.4C-1 How energy technologies affect the environment: life-cycle CO₂
 * emissions (IPCC AR5 medians, g CO₂-eq per kWh), land use (UNECE 2021
 * medians, m² per MWh a year) and typical capacity factors.
 */
export interface Source { id: string; kk: string; en: string; co2: number; land: number; cf: number }
export const SOURCES: Source[] = [
  { id: 'coal', kk: 'Көмір ЖЭС', en: 'Coal', co2: 820, land: 15, cf: 0.6 },
  { id: 'gas', kk: 'Газ ЖЭС', en: 'Natural gas', co2: 490, land: 1, cf: 0.55 },
  { id: 'hydro', kk: 'Су ЭС', en: 'Hydro', co2: 24, land: 14, cf: 0.4 },
  { id: 'solar', kk: 'Күн ЭС', en: 'Solar (ground)', co2: 48, land: 19, cf: 0.17 },
  { id: 'wind', kk: 'Жел ЭС', en: 'Wind (onshore)', co2: 11, land: 99, cf: 0.35 },
  { id: 'nuclear', kk: 'Атом ЭС', en: 'Nuclear', co2: 12, land: 0.3, cf: 0.9 },
];
export const HOURS = 8760; // hours in a year
export const TREE_KG = 22; // kg of CO₂ one grown tree takes up in a year (typical estimate)

/** CO₂ emitted in a year, tonnes: g/kWh × GWh = tonnes. */
export const co2Tonnes = (gPerKWh: number, GWh: number): number => gPerKWh * GWh;
/** Land occupied, km²: (m² per MWh) × MWh / 10⁶. */
export const landKm2 = (m2PerMWh: number, GWh: number): number => (m2PerMWh * GWh * 1000) / 1e6;
/** Installed power needed, MW, to give E (GWh a year) at capacity factor cf: P = E/(cf·8760 h). */
export const installedMW = (GWh: number, cf: number): number => (GWh * 1000) / (cf * HOURS);
/** Number of trees that would take up m tonnes of CO₂ in a year. */
export const treesFor = (tonnes: number): number => (tonnes * 1000) / TREE_KG;
/** CO₂ of a mix (shares add up to 1), g per kWh. */
export const mixCO2 = (shares: Record<string, number>): number => SOURCES.reduce((s, x) => s + (shares[x.id] ?? 0) * x.co2, 0);
/** CO₂ saved, tonnes a year, by replacing source a with source b for E GWh. */
export const saved = (a: Source, b: Source, GWh: number): number => co2Tonnes(a.co2 - b.co2, GWh);
