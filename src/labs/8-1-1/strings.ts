import type { Lang, Sheet } from '../../kit';

const kk = {
  scene: 'Тәжірибе: сол жақта плиткадағы ыстық сұйықтық, ортада калориметр, оң жақта суық сұйықтық',
  hot: 'Ыстық сұйықтық', cold: 'Суық сұйықтық', cal: 'Калориметр',
  liquid: 'Сұйықтық', volume: 'Көлемі', temp: 'Бастапқы температурасы',
  heatOn: 'Плитканы қосу', heatOff: 'Плитканы өшіру', pour: 'Калориметрге құю', reset: 'Қайта бастау',
  time: 'уақыт',
  ready: 'Көлем мен температураны таңдап, плиткамен ыстық сұйықтықты қыздырыңыз, содан кейін екеуін де калориметрге құйыңыз.',
  heating: 'Плитка қосулы: ыстық сұйықтық қызып жатыр.',
  boiled: (name: string, bp: string) => `${name} қайнады: ${bp} °C. Плитка өшірілді.`,
  poured: (what: string) => `${what} калориметрге құйылды.`,
  mixing: 'Сұйықтықтар араласып жатыр, термометрді бақылаңыз.',
  eq: (theta: string) => `Жылулық тепе-теңдік орнады: θ = ${theta} °C. Нәтиже кестеге жазылды.`,
  again: 'Жаңа өлшеу үшін «Қайта бастау» батырмасын басыңыз.',
  chart: 'Калориметрдегі температура', chartX: 't, с', chartY: 'θ, °C',
  results: 'Нәтижелер кестесі', empty: 'Әр тәжірибенің нәтижесі осында жазылады',
  copy: 'Excel-ге көшіру', copied: 'Көшірілді', clear: 'Тазалау', copyFail: 'Көшіру болмады: кестені белгілеп, Ctrl+C басыңыз',
  col: { n: '№', l1: '1-сұйықтық', V1: 'V₁, л', t1: 't₁, °C', l2: '2-сұйықтық', V2: 'V₂, л', t2: 't₂, °C', th: 'θ, °C', q1: 'Q₁ (берген), кДж', q2: 'Q₂ (алған), кДж' },
};

const en: typeof kk = {
  scene: 'Experiment: hot liquid on a hot plate on the left, the calorimeter in the middle, cold liquid on the right',
  hot: 'Hot liquid', cold: 'Cold liquid', cal: 'Calorimeter',
  liquid: 'Liquid', volume: 'Volume', temp: 'Starting temperature',
  heatOn: 'Turn the hot plate on', heatOff: 'Turn the hot plate off', pour: 'Pour into the calorimeter', reset: 'Start again',
  time: 'time',
  ready: 'Choose the volumes and temperatures, warm the hot liquid on the hot plate, then pour both into the calorimeter.',
  heating: 'The hot plate is on: the hot liquid is warming up.',
  boiled: (name, bp) => `The ${name} is boiling at ${bp} °C. The hot plate is off.`,
  poured: (what) => `${what} poured into the calorimeter.`,
  mixing: 'The liquids are mixing; watch the thermometer.',
  eq: (theta) => `Thermal equilibrium: θ = ${theta} °C. The result is in the table.`,
  again: 'Press "Start again" for a new run.',
  chart: 'Temperature in the calorimeter', chartX: 't, s', chartY: 'θ, °C',
  results: 'Results table', empty: 'Each run is recorded here',
  copy: 'Copy for Excel', copied: 'Copied', clear: 'Clear', copyFail: 'Copy failed: select the table and press Ctrl+C',
  col: { n: 'No.', l1: 'Liquid 1', V1: 'V₁, L', t1: 't₁, °C', l2: 'Liquid 2', V2: 'V₂, L', t2: 't₂, °C', th: 'θ, °C', q1: 'Q₁ (given), kJ', q2: 'Q₂ (taken), kJ' },
};

export const STR: Record<Lang, typeof kk> = { kk, en };

/** The worksheet: aim, equipment, theory, procedure and questions. */
export const SHEET: Record<Lang, Sheet> = {
  kk: {
    aim: 'Температуралары әртүрлі суды (сұйықтықтарды) араластырғанда ыстық сұйықтықтың берген жылу мөлшерін суық сұйықтықтың алған жылу мөлшерімен салыстыру.',
    equipment: ['Калориметр', 'Электр плиткасы', 'Ыстық және суық сұйықтық құйылған екі өлшеуіш стақан', 'Термометрлер (3 дана)', 'Сұйықтықтар: су, спирт, глицерин, керосин, күнбағыс майы, сүт'],
    theory: [
      'Температуралары әртүрлі денелер жанасқанда ыстық дене жылу береді, ал суық дене жылу алады. Жылу алмасу температуралар теңескенше, яғни жылулық тепе-теңдік орнағанша жүреді.',
      'Дене қызғанда алатын немесе суығанда беретін жылу мөлшері: $$Q = c m Δt$$ мұндағы $c$ — заттың меншікті жылу сыйымдылығы, $m$ — дененің массасы, $Δt$ — температураның өзгерісі. Сұйықтықтың массасы $m = ρV$.',
      'Ыстық сұйықтық берген жылу $Q_1 = c_1 m_1 (t_1 - θ)$, суық сұйықтық алған жылу $Q_2 = c_2 m_2 (θ - t_2)$, мұндағы $θ$ — қоспаның соңғы температурасы. Жылу сыртқа кетпесе, $Q_1 = Q_2$ (жылу балансының теңдеуі), бұдан $$θ = {c_1 m_1 t_1 + c_2 m_2 t_2}/{c_1 m_1 + c_2 m_2}$$',
      'Бұл тәжірибеде калориметрдің өзін қыздыруға кететін жылу мен қоршаған ортаға кететін жылу ескерілмейді.',
    ],
    steps: [
      'Ыстық және суық сұйықтықтың түрін, көлемін және бастапқы температурасын таңдаңыз. Ыстық сұйықтықты плиткамен қыздыруға болады.',
      'Екі сұйықтықты да калориметрге құйыңыз. Термометрді бақылап, температура тұрақталғанша күтіңіз.',
      'Қоспаның температурасы $θ$ кестеге жазылады. Кестеде ыстық сұйықтық берген $Q_1$ және суық сұйықтық алған $Q_2$ жылу мөлшерлері есептеледі.',
      '«Қайта бастау» батырмасын басып, көлемдерді, температураларды және сұйықтықтарды өзгертіп, тәжірибені кемінде 3 рет қайталаңыз. $Q_1$ мен $Q_2$-ні салыстырыңыз.',
    ],
    questions: [
      'Ыстық сұйықтық берген жылу мөлшері суық сұйықтық алған жылу мөлшеріне тең бе? Неге?',
      'Нақты тәжірибеде неліктен $Q_1$ әдетте $Q_2$-ден үлкен болып шығады?',
      'Бірдей көлемдегі $80$ °C және $20$ °C суды араластырса, қоспаның температурасы қандай болады?',
      'Суық суды сол көлемдегі спиртпен ауыстырса, қоспаның температурасы жоғары бола ма, әлде төмен бе? Неге?',
    ],
  },
  en: {
    aim: 'To compare the heat given out by a hot liquid with the heat taken in by a cold liquid when water (or other liquids) at different temperatures are mixed.',
    equipment: ['A calorimeter', 'An electric hot plate', 'Two measuring beakers with hot and cold liquid', 'Thermometers (3)', 'Liquids: water, alcohol, glycerin, kerosene, sunflower oil, milk'],
    theory: [
      'When bodies at different temperatures touch, the hot body gives out heat and the cold body takes it in. Heat flows until the temperatures are equal, that is until thermal equilibrium is reached.',
      'The heat a body takes in when it warms up, or gives out when it cools down, is $$Q = c m Δt$$ where $c$ is the specific heat capacity of the substance, $m$ the mass of the body and $Δt$ the change in temperature. The mass of a liquid is $m = ρV$.',
      'The hot liquid gives out $Q_1 = c_1 m_1 (t_1 - θ)$ and the cold liquid takes in $Q_2 = c_2 m_2 (θ - t_2)$, where $θ$ is the final temperature of the mixture. If no heat escapes, $Q_1 = Q_2$ (the heat balance equation), so $$θ = {c_1 m_1 t_1 + c_2 m_2 t_2}/{c_1 m_1 + c_2 m_2}$$',
      'In this experiment the heat needed to warm the calorimeter itself and the heat lost to the surroundings are neglected.',
    ],
    steps: [
      'Choose the kind, the volume and the starting temperature of the hot and the cold liquid. You can warm the hot liquid on the hot plate.',
      'Pour both liquids into the calorimeter. Watch the thermometer and wait until the temperature stops changing.',
      'The temperature of the mixture $θ$ is recorded in the table. The table works out the heat $Q_1$ given out by the hot liquid and the heat $Q_2$ taken in by the cold liquid.',
      'Press "Start again", change the volumes, the temperatures and the liquids, and repeat the experiment at least 3 times. Compare $Q_1$ and $Q_2$.',
    ],
    questions: [
      'Is the heat given out by the hot liquid equal to the heat taken in by the cold liquid? Why?',
      'Why does $Q_1$ usually come out larger than $Q_2$ in a real experiment?',
      'What is the temperature of the mixture when equal volumes of water at $80$ °C and $20$ °C are mixed?',
      'If the cold water is replaced by the same volume of alcohol, is the temperature of the mixture higher or lower? Why?',
    ],
  },
};
