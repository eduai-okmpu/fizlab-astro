/** 7.1-1 Observing physical phenomena: which kind of phenomenon is each one. */
export type ClassId = 'mech' | 'thermal' | 'sound' | 'light' | 'electric' | 'magnetic';

export const CLASSES: { id: ClassId; kk: string; en: string }[] = [
  { id: 'mech', kk: 'механикалық', en: 'mechanical' },
  { id: 'thermal', kk: 'жылулық', en: 'thermal' },
  { id: 'sound', kk: 'дыбыстық', en: 'sound' },
  { id: 'light', kk: 'жарық', en: 'light' },
  { id: 'electric', kk: 'электрлік', en: 'electrical' },
  { id: 'magnetic', kk: 'магниттік', en: 'magnetic' },
];

export type PhenId = 'fall' | 'melt' | 'bell' | 'prism' | 'magnet' | 'balloon' | 'boil' | 'shadow';

export const PHEN: { id: PhenId; cls: ClassId; kk: string; en: string }[] = [
  { id: 'fall', cls: 'mech', kk: 'Доп құлап түседі', en: 'A ball falls' },
  { id: 'melt', cls: 'thermal', kk: 'Мұз ериді', en: 'Ice melts' },
  { id: 'bell', cls: 'sound', kk: 'Қоңырау шылдырлайды', en: 'A bell rings' },
  { id: 'prism', cls: 'light', kk: 'Призма жарықты түрлі түске жіктейді', en: 'A prism splits light into colours' },
  { id: 'magnet', cls: 'magnetic', kk: 'Магнит шегені тартады', en: 'A magnet pulls a nail' },
  { id: 'balloon', cls: 'electric', kk: 'Үйкелген шар қағаз қиқымын тартады', en: 'A rubbed balloon lifts bits of paper' },
  { id: 'boil', cls: 'thermal', kk: 'Су қайнайды', en: 'Water boils' },
  { id: 'shadow', cls: 'light', kk: 'Шам жанғанда көлеңке пайда болады', en: 'A lamp casts a shadow' },
];

export const isCorrect = (id: PhenId, cls: ClassId): boolean => PHEN.find((p) => p.id === id)?.cls === cls;

/** Share of correct answers, in per cent. */
export const score = (answers: { id: PhenId; cls: ClassId }[]): number =>
  answers.length ? (100 * answers.filter((a) => isCorrect(a.id, a.cls)).length) / answers.length : 0;
