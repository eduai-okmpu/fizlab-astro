/**
 * 7.1-3 Safety rules in the physics lab. Not a physics simulation: a picture
 * of a lab bench with eight hazards to find (and three safe things that are
 * not hazards). Hit-testing is plain geometry, kept here so it can be tested.
 */
export interface Spot { id: string; x: number; y: number; r: number; hazard: boolean; kk: string; en: string; ruleKk: string; ruleEn: string }

export const SPOTS: Spot[] = [
  { id: 'socket', x: 92, y: 168, r: 34, hazard: true, kk: 'Ылғал қолмен розеткаға тию', en: 'Touching a socket with wet hands', ruleKk: 'Электр құралдарына тек құрғақ қолмен тиіңіз.', ruleEn: 'Touch electrical equipment only with dry hands.' },
  { id: 'wire', x: 172, y: 286, r: 26, hazard: true, kk: 'Оқшаулауы бүлінген сым', en: 'A wire with damaged insulation', ruleKk: 'Оқшаулауы бүлінген сымды пайдаланбаңыз, мұғалімге хабарлаңыз.', ruleEn: 'Never use a wire with damaged insulation; tell the teacher.' },
  { id: 'burner', x: 318, y: 262, r: 30, hazard: true, kk: 'Қараусыз жанып тұрған спирт шамы', en: 'A spirit lamp burning with nobody watching', ruleKk: 'Жанып тұрған спирт шамын қараусыз қалдырмаңыз, қақпағымен сөндіріңіз.', ruleEn: 'Never leave a burning spirit lamp; put it out with its cap.' },
  { id: 'tube', x: 430, y: 226, r: 34, hazard: true, kk: 'Қыздырылған пробирканың аузы адамға қаратылған', en: 'A heated test tube pointing at a person', ruleKk: 'Қыздырғанда пробирканың аузын өзіңізден және басқалардан аулақ ұстаңыз.', ruleEn: 'When heating, point the test tube away from yourself and others.' },
  { id: 'glass', x: 588, y: 280, r: 26, hazard: true, kk: 'Үстелдегі сынған шыны', en: 'Broken glass on the bench', ruleKk: 'Сынған шыныны қолмен жинамаңыз, мұғалімге хабарлаңыз.', ruleEn: 'Do not pick up broken glass by hand; tell the teacher.' },
  { id: 'food', x: 706, y: 268, r: 30, hazard: true, kk: 'Зертхана үстелінде тамақ ішу', en: 'Food and drink on the lab bench', ruleKk: 'Физика кабинетінде тамақ ішуге болмайды.', ruleEn: 'No eating or drinking in the physics lab.' },
  { id: 'edge', x: 838, y: 262, r: 24, hazard: true, kk: 'Үстел шетінде тұрған стакан', en: 'A beaker on the very edge of the bench', ruleKk: 'Ыдыстарды үстелдің шетіне қоймаңыз.', ruleEn: 'Keep glassware away from the edge of the bench.' },
  { id: 'bag', x: 470, y: 392, r: 32, hazard: true, kk: 'Өтетін жолдағы сөмке', en: 'A bag in the aisle', ruleKk: 'Сөмкені өтетін жолға қоймаңыз: шүдірініп құлауға болады.', ruleEn: 'Keep bags out of the aisle: someone could trip.' },
  { id: 'ext', x: 790, y: 150, r: 30, hazard: false, kk: 'Өрт сөндіргіш', en: 'Fire extinguisher', ruleKk: 'Бұл қауіп емес: өрт сөндіргіш орнында болуы керек.', ruleEn: 'Not a hazard: the extinguisher belongs here.' },
  { id: 'kit', x: 650, y: 120, r: 28, hazard: false, kk: 'Алғашқы көмек қобдишасы', en: 'First-aid kit', ruleKk: 'Бұл қауіп емес: қобдиша көрінетін жерде тұруы керек.', ruleEn: 'Not a hazard: the kit should be easy to see.' },
  { id: 'goggles', x: 510, y: 280, r: 22, hazard: false, kk: 'Қорғаныш көзілдірік', en: 'Safety goggles', ruleKk: 'Бұл қауіп емес: көзілдірік көзді қорғайды.', ruleEn: 'Not a hazard: goggles protect your eyes.' },
];

/** The spot under (x, y), or null. */
export const hit = (x: number, y: number): Spot | null =>
  SPOTS.find((s) => (x - s.x) ** 2 + (y - s.y) ** 2 <= s.r ** 2) ?? null;

export const HAZARDS = SPOTS.filter((s) => s.hazard).length;
