import { indexed } from './sub';

/**
 * A Canvas 2D stage with a fixed logical size (e.g. 900×420) that scales to
 * the width of its box and stays sharp on high-DPI screens. Draw in logical
 * units; the stage handles the rest.
 */
export interface Stage {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  /** Logical width and height you draw in. */
  w: number;
  h: number;
  /** Call at the start of every frame: resets the transform and clears. */
  begin(): CanvasRenderingContext2D;
  /** Pointer position in logical units. */
  point(e: { clientX: number; clientY: number }): [number, number];
  /** Called after the canvas is resized (which clears it); still pictures redraw here. */
  onResize?: () => void;
  destroy(): void;
}

export function createStage(parent: HTMLElement, w: number, h: number, label: string): Stage {
  const canvas = document.createElement('canvas');
  canvas.className = 'kit-canvas';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', label);
  canvas.style.aspectRatio = `${w} / ${h}`;
  canvas.style.setProperty('--ar', String(w / h));
  parent.append(canvas);
  const ctx = indexed(canvas.getContext('2d')!);
  let scale = 1;
  const fit = () => {
    const cw = canvas.clientWidth || w;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round((cw * h / w) * dpr);
    scale = canvas.width / w;
    api?.onResize?.();
  };
  let api: Stage | undefined;
  const ro = new ResizeObserver(fit);
  ro.observe(canvas);
  fit();
  return api = {
    canvas, ctx, w, h,
    begin() {
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, w, h);
      return ctx;
    },
    point(e) {
      const r = canvas.getBoundingClientRect();
      if (!r.width) return [e.clientX, e.clientY]; // hidden behind the 3D room, which speaks in logical units
      return [((e.clientX - r.left) / (r.width || 1)) * w, ((e.clientY - r.top) / (r.height || 1)) * h];
    },
    destroy() { ro.disconnect(); canvas.remove(); },
  };
}
