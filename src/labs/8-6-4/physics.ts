/** 8.6-4 Does a magnetic field pass through a sheet? Only ferromagnetic sheets (steel) screen a steady field noticeably. */
export const B0 = 40; // mT, field at the probe with nothing in the gap
export const HOLD = 15; // mT, the clip on its thread stays up above this field

/** Materials: share of the field one 0.5 mm sheet lets through (school model). */
export const MATERIALS = [
  { id: 'paper', kk: 'Қағаз', en: 'Paper', t: 1, color: '#f4f1e6' },
  { id: 'glass', kk: 'Шыны', en: 'Glass', t: 1, color: 'rgba(200,225,240,0.8)' },
  { id: 'plastic', kk: 'Пластмасса', en: 'Plastic', t: 1, color: '#f2c6d9' },
  { id: 'wood', kk: 'Ағаш (фанера)', en: 'Wood (plywood)', t: 1, color: '#d8b07a' },
  { id: 'al', kk: 'Алюминий', en: 'Aluminium', t: 1, color: '#d6dbe2' },
  { id: 'cu', kk: 'Мыс', en: 'Copper', t: 1, color: '#d08a55' },
  { id: 'steel', kk: 'Болат', en: 'Steel', t: 0.45, color: '#8d939e' },
] as const;

/** Field at the probe, mT, behind n sheets that each pass a share t of the field. */
export const fieldBehind = (t: number, n: number, b0 = B0): number => b0 * t ** n;

/** True if the clip on the thread stays up in a field B (mT). */
export const clipHolds = (B: number): boolean => B >= HOLD;

/** A material "screens" the field if n sheets cut it by more than a tenth. */
export const screens = (t: number, n: number): boolean => n > 0 && t ** n < 0.9;
