/** 8.1-6 Three kinds of heat transfer: conduction along rods, convection in water, radiation absorbed by cans. */
export const T_AIR = 20; // °C
export const T_HOT = 300; // °C, end of a rod held in the flame
export const WAX = 55; // °C, wax holding a pin melts
export const ROD_L = 0.2; // m
export const PINS = [0.03, 0.06, 0.09, 0.12, 0.15]; // m from the hot end
export const C_WATER = 4200;

/** Rods: thermal conductivity k, W/(m·°C), density ρ, kg/m³, specific heat c, J/(kg·°C). */
export const RODS = [
  { id: 'cu', kk: 'мыс', en: 'copper', k: 400, rho: 8900, c: 400, color: '#c7794a' },
  { id: 'al', kk: 'алюминий', en: 'aluminium', k: 237, rho: 2700, c: 920, color: '#c9ced6' },
  { id: 'steel', kk: 'болат', en: 'steel', k: 50, rho: 7800, c: 500, color: '#8d939e' },
  { id: 'glass', kk: 'шыны', en: 'glass', k: 0.8, rho: 2500, c: 840, color: '#cfe3ef' },
];

/** Thermal diffusivity a = k/(ρc), m²/s: how fast heat spreads along a rod. */
export const diffusivity = (k: number, rho: number, c: number): number => k / (rho * c);

/** Side-loss rate of a thin rod of radius r with surface coefficient h, 1/s. */
export const lossRate = (rho: number, c: number, h = 10, r = 0.003): number => (2 * h) / (rho * c * r);

/**
 * Advance the rod temperatures T (equal steps along the rod, T[0] in the flame)
 * by dt seconds with the heat equation, using stable sub-steps.
 */
export function rodStep(T: number[], a: number, beta: number, dt: number, L = ROD_L, hot = T_HOT, air = T_AIR): void {
  const n = T.length, dx = L / (n - 1), lim = (0.4 * dx * dx) / a;
  const steps = Math.max(1, Math.ceil(dt / lim)), h = dt / steps;
  const nx = new Array<number>(n);
  for (let s = 0; s < steps; s++) {
    T[0] = hot;
    for (let i = 1; i < n; i++) {
      const right = i === n - 1 ? T[i - 1] : T[i + 1];
      nx[i] = T[i] + h * (a * (T[i - 1] - 2 * T[i] + right) / (dx * dx) - beta * (T[i] - air));
    }
    for (let i = 1; i < n; i++) T[i] = nx[i];
  }
}

/** Temperature at distance x along the rod, by linear interpolation. */
export const rodAt = (T: number[], x: number, L = ROD_L): number => {
  const p = (x / L) * (T.length - 1), i = Math.min(T.length - 2, Math.floor(p));
  return T[i] + (T[i + 1] - T[i]) * (p - i);
};

/**
 * Two layers of water (top, bottom), each of mass m. The heater gives P; heated
 * from below, warm water rises, so most of the heat reaches the top layer.
 * Heated from above, the warm water stays on top and only slow conduction reaches the bottom.
 */
export function waterLayers(top: number, bot: number, P: number, from: 'below' | 'above', m: number, dt: number): [number, number] {
  const toTop = from === 'below' ? 0.75 : 1, k = from === 'below' ? 6 : 0.15; // W/°C exchange between layers
  const flow = k * (top - bot);
  return [top + ((toTop * P - flow) / (C_WATER * m)) * dt, bot + (((1 - toTop) * P + flow) / (C_WATER * m)) * dt];
}

export const SIGMA = 5.67e-8;
/** Cans of water near a lamp: absorptivity (equal to emissivity). */
export const CANS = [
  { id: 'black', kk: 'қара', en: 'black', a: 0.95, color: '#24262b' },
  { id: 'white', kk: 'ақ', en: 'white', a: 0.3, color: '#f4f5f7' },
  { id: 'shiny', kk: 'жылтыр', en: 'shiny', a: 0.1, color: '#c9ced6' },
];

/**
 * Rate of temperature rise of a can, °C/s: absorbed lamp power a·I·S minus
 * convection hA·(T − Tair) and its own radiation a·σ·A·(T⁴ − Tair⁴).
 */
export function canRate(a: number, T: number, I = 600, S = 0.01, A = 0.03, h = 10, m = 0.2, air = T_AIR): number {
  const K = (t: number) => t + 273.15;
  const P = a * I * S - h * A * (T - air) - a * SIGMA * A * (K(T) ** 4 - K(air) ** 4);
  return P / (C_WATER * m);
}
