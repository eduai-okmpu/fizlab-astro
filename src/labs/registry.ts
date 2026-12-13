import type { LabModule } from '../kit/types';

/**
 * Interactive labs that already exist, by slug (the lab's file name in
 * src/content/labs). Add a line here when a lab's simulation is ready:
 *
 *   '7-1a-1': () => import('./7-1a-1/index').then((m) => m.default),
 *
 * Labs not listed show the "being prepared" note.
 */
export const registry: Record<string, () => Promise<LabModule>> = {
  '7-1-1': () => import('./7-1-1/index').then((m) => m.default),
  '7-1-2': () => import('./7-1-2/index').then((m) => m.default),
  '7-1-3': () => import('./7-1-3/index').then((m) => m.default),
  '7-2-1': () => import('./7-2-1/index').then((m) => m.default),
  '7-2-2': () => import('./7-2-2/index').then((m) => m.default),
  '7-2-3': () => import('./7-2-3/index').then((m) => m.default),
  '7-2-4': () => import('./7-2-4/index').then((m) => m.default),
  '7-2-5': () => import('./7-2-5/index').then((m) => m.default),
  '7-2-6': () => import('./7-2-6/index').then((m) => m.default),
  '7-2-7': () => import('./7-2-7/index').then((m) => m.default),
  '7-3-1': () => import('./7-3-1/index').then((m) => m.default),
  '7-3-2': () => import('./7-3-2/index').then((m) => m.default),
  '7-3-3': () => import('./7-3-3/index').then((m) => m.default),
  '7-3-4': () => import('./7-3-4/index').then((m) => m.default),
  '7-3-5': () => import('./7-3-5/index').then((m) => m.default),
  '7-4-1': () => import('./7-4-1/index').then((m) => m.default),
  '7-4-2': () => import('./7-4-2/index').then((m) => m.default),
  '7-4-3': () => import('./7-4-3/index').then((m) => m.default),
  '7-4-4': () => import('./7-4-4/index').then((m) => m.default),
  '7-4-5': () => import('./7-4-5/index').then((m) => m.default),
  '7-5-1': () => import('./7-5-1/index').then((m) => m.default),
  '7-5-2': () => import('./7-5-2/index').then((m) => m.default),
  '7-5-3': () => import('./7-5-3/index').then((m) => m.default),
  '7-5-4': () => import('./7-5-4/index').then((m) => m.default),
  '7-5-5': () => import('./7-5-5/index').then((m) => m.default),
  '7-5-6': () => import('./7-5-6/index').then((m) => m.default),
  '7-5-7': () => import('./7-5-7/index').then((m) => m.default),
  '7-5-8': () => import('./7-5-8/index').then((m) => m.default),
  '7-6-1': () => import('./7-6-1/index').then((m) => m.default),
  '7-6-2': () => import('./7-6-2/index').then((m) => m.default),
  '7-6-3': () => import('./7-6-3/index').then((m) => m.default),
  '7-6-4': () => import('./7-6-4/index').then((m) => m.default),
  '7-6-5': () => import('./7-6-5/index').then((m) => m.default),
  '7-6-6': () => import('./7-6-6/index').then((m) => m.default),
  '7-6-7': () => import('./7-6-7/index').then((m) => m.default),
  '7-6-8': () => import('./7-6-8/index').then((m) => m.default),
  '7-7-1': () => import('./7-7-1/index').then((m) => m.default),
  '7-7-2': () => import('./7-7-2/index').then((m) => m.default),
  '7-7-3': () => import('./7-7-3/index').then((m) => m.default),
  '7-7-4': () => import('./7-7-4/index').then((m) => m.default),
  '7-7-5': () => import('./7-7-5/index').then((m) => m.default),
  '7-8-1': () => import('./7-8-1/index').then((m) => m.default),
  '7-8-2': () => import('./7-8-2/index').then((m) => m.default),
  '7-8-3': () => import('./7-8-3/index').then((m) => m.default),
  '7-8-4': () => import('./7-8-4/index').then((m) => m.default),
  '7-8-5': () => import('./7-8-5/index').then((m) => m.default),
  '8-1-1': () => import('./8-1-1/index').then((m) => m.default),
};
