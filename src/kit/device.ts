/**
 * Works out what the page is being used on, and keeps it up to date: <html data-input="touch|mouse">
 * follows the last pointer used, data-screen="phone|tablet|desktop" follows the size of the window.
 */
export type Input = 'touch' | 'mouse';
let started = false;
const subs = new Set<() => void>();

const mq = (q: string) => typeof matchMedia === 'function' && matchMedia(q).matches;
export const isTouch = (): boolean => document.documentElement.dataset.input === 'touch';
/** How much public/fit.js enlarges the page on a phone that shows the "desktop site"; 1 everywhere else. */
export const fit = (): number => (typeof document === 'undefined' ? 1 : +(document.documentElement.dataset.fit ?? 1) || 1);
export const screenKind = (): 'phone' | 'tablet' | 'desktop' => {
  const short = Math.min(innerWidth, innerHeight) / fit(), touch = isTouch();
  return short < 560 && (touch || innerWidth / fit() < 700) ? 'phone' : touch && short < 1100 ? 'tablet' : 'desktop';
};

export function watchDevice(): void {
  if (started || typeof document === 'undefined') return;
  started = true;
  const root = document.documentElement;
  const paint = (input?: Input) => {
    const was = `${root.dataset.input}|${root.dataset.screen}`;
    root.dataset.input = input ?? root.dataset.input ?? (mq('(pointer:coarse)') ? 'touch' : 'mouse');
    root.dataset.screen = screenKind();
    if (was !== `${root.dataset.input}|${root.dataset.screen}`) subs.forEach((f) => f());
  };
  paint();
  addEventListener('resize', () => paint());
  addEventListener('pointerdown', (e) => paint(e.pointerType === 'mouse' ? 'mouse' : 'touch'), true);
}
export function onDevice(fn: () => void): () => void { subs.add(fn); return () => subs.delete(fn); }

/** A short tap of the phone's motor, where there is one. */
export function buzz(ms = 8): void { try { if (isTouch()) navigator.vibrate?.(ms); } catch { /* not allowed */ } }

/** Instructions written for a mouse, reworded for a finger when there is one. */
export function forHand(text: string): string {
  if (typeof document === 'undefined' || !isTouch()) return text;
  return text.replace(/(тінтуір|тінтуір)мен/g, 'саусақпен').replace(/(тінтуір|тінтуір)ды|тінтуірді/g, 'саусақты').replace(/Тінтуірды/g, 'Саусақты')
    .replace(/\bthe mouse\b/g, 'your finger').replace(/\bClick\b/g, 'Tap').replace(/\bclicking\b/g, 'tapping').replace(/\bclick\b/g, 'tap');
}
