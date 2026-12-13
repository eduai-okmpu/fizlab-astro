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
  '8-1-1': () => import('./8-1-1/index').then((m) => m.default),
};
