/**
 * The contract every interactive lab follows.
 *
 * A lab lives in src/labs/<slug>/index.ts and default-exports a LabModule.
 * The lab page loads it only when it is opened (dynamic import), so 293 labs
 * never slow each other down, and one broken lab cannot break the others.
 */
export type Lang = 'kk' | 'en';

export interface LabResult {
  /** What was measured, e.g. { period_s: 1.42, length_m: 0.5 } */
  values: Record<string, number | string>;
  /** Free-form note from the student or the lab itself. */
  note?: string;
}

export interface MountOptions {
  lang: Lang;
  /** Called when the student finishes a measurement; the page can save or export it. */
  onResult?: (r: LabResult) => void;
}

export interface LabModule {
  mount(el: HTMLElement, opts: MountOptions): void | Promise<void>;
  destroy(): void;
}
