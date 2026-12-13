/** 9.1A-4 A boat crosses a river: velocities add as vectors (water frame + bank frame). */
const rad = Math.PI / 180;
export const WIDTH = 60; // m, river width

/** Boat velocity relative to the bank [downstream, across], m/s; θ is the heading upstream from straight across, degrees. */
export const bankVelocity = (u: number, v: number, th: number): [number, number] => [v - u * Math.sin(th * rad), u * Math.cos(th * rad)];
/** Time to cross a river of width d: t = d/(u·cos θ). */
export const crossTime = (u: number, th: number, d = WIDTH): number => d / (u * Math.cos(th * rad));
/** Drift downstream on landing (negative: upstream), m. */
export const drift = (u: number, v: number, th: number, d = WIDTH): number => bankVelocity(u, v, th)[0] * crossTime(u, th, d);
/** Speed relative to the bank: |v⃗ + u⃗| = √(vx² + vy²). */
export const bankSpeed = (u: number, v: number, th: number): number => Math.hypot(...bankVelocity(u, v, th));
/** Heading upstream that lands straight across: sin θ = v/u (NaN if the current is too fast). */
export const straightHeading = (u: number, v: number): number => (v <= u ? Math.asin(v / u) / rad : NaN);
