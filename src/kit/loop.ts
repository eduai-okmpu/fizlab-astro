/**
 * Animation loop. Calls fn(dt, t) once per frame, dt in seconds (capped so a
 * background tab does not make the simulation jump). Pauses while the tab is
 * hidden. Returns a function that stops it.
 */
export function startLoop(fn: (dt: number, t: number) => void, maxDt = 0.05): () => void {
  let raf = 0, last = 0, t = 0, on = true;
  const step = (now: number) => {
    if (!on) return;
    const dt = last ? Math.min(maxDt, (now - last) / 1000) : 0;
    last = now; t += dt;
    fn(dt, t);
    raf = requestAnimationFrame(step);
  };
  const vis = () => { if (document.hidden) { cancelAnimationFrame(raf); last = 0; } else if (on) raf = requestAnimationFrame(step); };
  document.addEventListener('visibilitychange', vis);
  raf = requestAnimationFrame(step);
  return () => { on = false; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); };
}

/** A promise-based tween driven by requestAnimationFrame. */
export function tween(ms: number, fn: (p: number) => void, ease: (p: number) => number = easeInOut): Promise<void> {
  return new Promise((res) => {
    if (ms <= 0) { fn(1); res(); return; }
    const t0 = performance.now();
    const st = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      fn(ease(p));
      p < 1 ? requestAnimationFrame(st) : res();
    };
    requestAnimationFrame(st);
  });
}

export const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
export const linear = (p: number) => p;
