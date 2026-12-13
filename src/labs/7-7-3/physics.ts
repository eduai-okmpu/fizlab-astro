/** 7.7-3 Power of vehicles. N = A/t = Fs/t = Fv. */
export const work = (F: number, s: number): number => F * s;
export const power = (F: number, s: number, t: number): number => (F * s) / t;
export const powerFromSpeed = (F: number, v: number): number => F * v;

export const TRACK = 100; // m between the two light gates

/** Pulling (traction) force in N and steady speed in m/s. */
export const VEHICLES = [
  { key: 'bike', kk: 'Велосипедші', en: 'Cyclist', F: 25, v: 5 },
  { key: 'moped', kk: 'Мопед', en: 'Moped', F: 80, v: 10 },
  { key: 'car', kk: 'Жеңіл автомобиль', en: 'Car', F: 500, v: 20 },
  { key: 'truck', kk: 'Жүк көлігі', en: 'Lorry', F: 2500, v: 15 },
  { key: 'tractor', kk: 'Трактор (жер жыртқанда)', en: 'Tractor (ploughing)', F: 10000, v: 3 },
  { key: 'train', kk: 'Электровоз', en: 'Electric locomotive', F: 60000, v: 20 },
] as const;
