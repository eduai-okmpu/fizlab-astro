/**
 * Labs whose apparatus would stand in front of the readings on the wall: how far the board is moved
 * aside, up, and how much it is scaled, on a phone and on a wide screen. Measured by casting rays from
 * the camera to the board with every control at its middle and at its end.
 */
export const BOARD_PLACE: Record<string, { phone?: number[]; wide?: number[] }> = {
  '7-1-2': { phone: [0.15, 0.0, 1] },
  '7-2-2': { phone: [0.0, 1.05, 0.7], wide: [0.45, 0.3, 1] },
  '7-4-3': { phone: [0.45, 0.0, 1] },
  '7-5-1': { phone: [0.15, 0.0, 1] },
  '7-6-6': { phone: [2.4, 0.75, 0.88] },
  '7-6-7': { phone: [0.0, 0.45, 1], wide: [0.75, 0.0, 1] },
  '7-7-5': { phone: [0.45, 0.0, 1] },
  '7-8-4': { phone: [0.75, 0.45, 1], wide: [0.0, 0.6, 1] },
  '7-9-1': { phone: [0.45, 0.0, 1] },
  '7-9-3': { phone: [0.0, 0.45, 1] },
  '8-2-6': { phone: [0.0, 0.6, 1] },
  '8-3-1': { phone: [0.9, 0.3, 1], wide: [0.6, 0.15, 1] },
  '8-7-1': { phone: [0.0, 0.45, 1] },
  '8-7-4': { wide: [0.0, 0.15, 1] },
  '8-7-10': { phone: [0.0, 0.45, 1] },
  '8-7-11': { phone: [0.0, 0.45, 1] },
  '9-1a-6': { phone: [0.3, 0.0, 1] },
  '9-3b-1': { phone: [0.3, 0.75, 1], wide: [0.0, 0.9, 1] },
  '9-3b-3': { phone: [0.9, 0.0, 1], wide: [0.0, 0.75, 1] },
  '10-1c-1': { phone: [0.0, 0.6, 0.88], wide: [-2.1, 0.3, 0.7] },
  '10-1c-7': { phone: [0.9, 0.6, 1], wide: [0.6, 0.0, 1] },
  '10-2b-4': { phone: [0.0, 0.45, 1], wide: [0.15, 0.15, 1] },
  '10-3a-4': { phone: [-0.45, 1.05, 0.94], wide: [-1.8, 0.8, 0.7] },
  '11-1a-2': { phone: [0.15, 0.0, 1] },
  '11-1b-2': { phone: [0.0, 0.45, 1], wide: [0.0, 0.45, 0.88] },
  '11-2b-4': { wide: [0.0, 0.45, 0.88] },
};
