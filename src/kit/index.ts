/** Everything a lab needs, from one import: `import * as kit from '../../kit'`. */
// kit.css is loaded by the lab page itself (src/pages/[lang]/lab/[slug].astro).
export * from './types';
export * from './format';
export * from './dom';
export * from './loop';
export * from './stage';
export * from './controls';
export * from './table';
export * from './chart';
export * from './math';
export * from './draw';
export * from './lab';
export { slack } from './real';
