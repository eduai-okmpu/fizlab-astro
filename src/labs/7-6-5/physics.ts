/** 7.6-5 Pressure of a solid: p = F / S. A brick 20 × 10 × 5 cm can stand on three different faces. */
export const G = 9.8; // N/kg
export const BRICK = { a: 20, b: 10, c: 5, m: 1.8 }; // cm, kg

/** The three faces: their sides in cm. */
export const FACES = [
  { id: 'wide', kk: 'жалпақ қыры', en: 'largest face', x: 20, y: 10 },
  { id: 'side', kk: 'бүйір қыры', en: 'side face', x: 20, y: 5 },
  { id: 'end', kk: 'ұштық қыры', en: 'end face', x: 10, y: 5 },
];

/** Area of a face, m². */
export const faceArea = (xCm: number, yCm: number): number => (xCm / 100) * (yCm / 100);

/** Pressure, Pa. */
export const pressure = (F: number, S: number): number => F / S;

/** Weight of n bricks stacked on each other, N. */
export const stackWeight = (n: number): number => n * BRICK.m * G;

/** Dent in the foam, mm: the foam squashes in proportion to the pressure (1 mm per 500 Pa). */
export const dent = (p: number): number => p / 500;
