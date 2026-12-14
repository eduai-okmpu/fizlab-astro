/** 10.4B-2 Lenz's rule: the induced current opposes the change of flux that causes it; a closed ring is repelled by an approaching magnet and attracted by a receding one. */
export type Pole = 'N' | 'S';
export type Motion = 'in' | 'out';
export type Ring = 'closed' | 'cut';
export type Turn = 'cw' | 'ccw' | 'none';
export type Force = 'repel' | 'attract' | 'none';

/** Change of the flux through the ring: +1 when it grows (magnet approaches), −1 when it falls. */
export const fluxChange = (m: Motion): 1 | -1 => (m === 'in' ? 1 : -1);

/** The pole that the ring's face turned to the magnet becomes, or null when no current can flow. */
export function facePole(p: Pole, m: Motion, r: Ring): Pole | null {
  if (r === 'cut') return null;
  return fluxChange(m) > 0 ? p : p === 'N' ? 'S' : 'N';
}

/** Direction of the induced current as seen from the magnet: a north face has an anticlockwise current. */
export function current(p: Pole, m: Motion, r: Ring): Turn {
  const f = facePole(p, m, r);
  return f === null ? 'none' : f === 'N' ? 'ccw' : 'cw';
}

/** What the ring does: like poles facing repel, unlike attract. */
export function force(p: Pole, m: Motion, r: Ring): Force {
  const f = facePole(p, m, r);
  return f === null ? 'none' : f === p ? 'repel' : 'attract';
}

/** All eight situations, for a quiz. */
export const SITUATIONS: { p: Pole; m: Motion; r: Ring }[] = (['N', 'S'] as Pole[]).flatMap((p) => (['in', 'out'] as Motion[]).flatMap((m) => (['closed', 'cut'] as Ring[]).map((r) => ({ p, m, r }))));
