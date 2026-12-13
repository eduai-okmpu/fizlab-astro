/** 7.8-1 Bounce height. Each bounce keeps a fixed share k of the height: h₁ = k·h₀. */
export const BALLS = [
  { key: 'pingpong', kk: 'Теннис шары (үстел теннисі)', en: 'Table-tennis ball', k: 0.78, r: 2, color: '#fff4e6' },
  { key: 'rubber', kk: 'Резеңке доп', en: 'Rubber ball', k: 0.85, r: 2.5, color: '#e03131' },
  { key: 'tennis', kk: 'Үлкен теннис добы', en: 'Lawn-tennis ball', k: 0.55, r: 3.3, color: '#d8f5a2' },
  { key: 'clay', kk: 'Ермексаз шар', en: 'Plasticine ball', k: 0, r: 2, color: '#9775fa' },
] as const;

/** Surface multiplies the share of height kept. */
export const SURFACES = [
  { key: 'table', kk: 'Үстел (қатты)', en: 'Table (hard)', f: 1 },
  { key: 'mat', kk: 'Кілемше (жұмсақ)', en: 'Mat (soft)', f: 0.55 },
] as const;

export const bounceHeight = (h0: number, k: number, f = 1): number => h0 * k * f;
/** Height after n bounces. */
export const nthBounce = (h0: number, k: number, n: number, f = 1): number => h0 * (k * f) ** n;
/** Share of mechanical energy lost in one bounce, %. */
export const lossPercent = (h0: number, h1: number): number => (1 - h1 / h0) * 100;
