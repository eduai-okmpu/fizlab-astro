import type { Lang } from '../../kit';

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
  col: { n: '№', l1: '1-сұйықтық', V1: 'V₁, л', t1: 't₁, °C', l2: '2-сұйықтық', V2: 'V₂, л', t2: 't₂, °C', th: 'θ, °C' },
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
  col: { n: 'No.', l1: 'Liquid 1', V1: 'V₁, L', t1: 't₁, °C', l2: 'Liquid 2', V2: 'V₂, L', t2: 't₂, °C', th: 'θ, °C' },
};

export const STR: Record<Lang, typeof kk> = { kk, en };
