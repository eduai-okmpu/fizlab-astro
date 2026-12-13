/** 8.6-5 Which coins does a magnet attract, and from how far does a coin jump to the magnet? */
export const D_REF = 14; // mm, jump distance of a 4.5 g steel coin (model)
export const M_REF = 4.5; // g

/** Coins by metal (diameter mm, mass g, f: how strongly the metal is attracted compared with steel). */
export const COINS = [
  { id: 'steelNi', kk: 'Никельмен қапталған болат', en: 'Nickel-plated steel', d: 23, m: 4.5, f: 1, face: '#cfd4da', rim: '#8d939e' },
  { id: 'steelCu', kk: 'Мыспен қапталған болат', en: 'Copper-plated steel', d: 19, m: 2.5, f: 1, face: '#d9905a', rim: '#a5612f' },
  { id: 'brass', kk: 'Жез', en: 'Brass', d: 21, m: 4.0, f: 0, face: '#e2c25a', rim: '#ad8f2c' },
  { id: 'cuni', kk: 'Мыс-никель қорытпасы', en: 'Copper-nickel', d: 24, m: 5.7, f: 0, face: '#dfe1e3', rim: '#9fa4aa' },
  { id: 'al', kk: 'Алюминий', en: 'Aluminium', d: 22, m: 1.0, f: 0, face: '#eef0f2', rim: '#b6bcc4' },
  { id: 'ni', kk: 'Таза никель', en: 'Pure nickel', d: 21, m: 4.5, f: 0.45, face: '#d3d6d9', rim: '#868c93' },
  { id: 'bi', kk: 'Биметалл: болат өзек, жез сақина', en: 'Bimetal: steel centre, brass ring', d: 25, m: 7.0, f: 0.6, face: '#cfd4da', rim: '#d1ad45' },
] as const;

/** Does the magnet attract this metal? */
export const magnetic = (f: number): boolean => f > 0;

/**
 * Gap (mm) at which the pull of the magnet beats the friction on the coin.
 * Near the magnet the pull falls roughly as 1/x⁴, so the gap grows as (f/m)^(1/4).
 */
export const jumpGap = (f: number, m: number): number => (f > 0 ? D_REF * ((f * M_REF) / m) ** 0.25 : 0);
