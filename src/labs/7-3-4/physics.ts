/** 7.3-4 Relativity of motion: velocities add along a line. */
export type Frame = 'ground' | 'train';

/** Velocity of the passenger relative to the ground (train speed + walking speed in the train). */
export const groundVelocity = (vTrain: number, u: number): number => vTrain + u;

/** Velocity of a body in a frame that itself moves with vFrame (all relative to the ground). */
export const relative = (vBody: number, vFrame: number): number => vBody - vFrame;

/** Passenger's velocity as seen from the chosen frame. */
export const seen = (frame: Frame, vTrain: number, u: number): number =>
  frame === 'ground' ? groundVelocity(vTrain, u) : relative(groundVelocity(vTrain, u), vTrain);

/** Velocity of a tree (at rest on the ground) as seen from the chosen frame. */
export const treeSeen = (frame: Frame, vTrain: number): number => (frame === 'ground' ? 0 : -vTrain);
