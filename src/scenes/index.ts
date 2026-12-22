/** Which 3D scene belongs to which lab. Every file holds the scenes of a few modules and loads only when needed. */
type Scene = (k: any, get: () => any) => (dt: number, t: number) => unknown;
const files: [RegExp, () => Promise<{ default: Record<string, Scene> }>][] = [
  [/^11-1a/, () => import('./waves') as any], [/^11-1[bc]/, () => import('./current') as any],
  [/^11-2[ab]/, () => import('./optics') as any], [/^11-(2c|3a|3b)/, () => import('./quantum') as any],
  [/^11-(3c|4a)/, () => import('./nuclear') as any], [/^11-4b/, () => import('./space') as any],
  [/^10-1/, () => import('./g10-mech') as any], [/^10-2/, () => import('./g10-heat') as any],
  [/^10-3/, () => import('./g10-electric') as any], [/^10-4/, () => import('./g10-magnet') as any],
  [/^9-[12]/, () => import('./g9-motion') as any], [/^9-3/, () => import('./g9-waves') as any], [/^9-4/, () => import('./g9-atom') as any],
  [/^8-[1-3]/, () => import('./g8-heat') as any], [/^8-[45]/, () => import('./g8-electric') as any],
  [/^8-6/, () => import('./g8-magnet') as any], [/^8-7/, () => import('./g8-optics') as any],
  [/^7-[12]-/, () => import('./g7-measure') as any], [/^7-(3|5)-/, () => import('./g7-motion') as any],
  [/^7-(4-|6-[2-8]$)/, () => import('./g7-matter') as any], [/^7-[789]-/, () => import('./g7-energy') as any], [/^7-10-/, () => import('./g7-sky') as any],
  [/^7-6-1$/, () => import('./archimedes') as any],
];
export async function sceneFor(slug: string): Promise<Scene | undefined> {
  const f = files.find(([re]) => re.test(slug));
  return f ? (await f[1]()).default[slug] : undefined;
}
