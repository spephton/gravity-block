export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

export const CELL_SIZE = 30;

export const INITIAL_LEVEL = 1;
export const INITIAL_SCORE = 0;

export const POINTS = {
  SINGLE: 100,
  DOUBLE: 300,
  TRIPLE: 500,
  TETRIS: 800,
  SOFT_DROP: 1,
  HARD_DROP: 2,
} as const;

export const LINES_PER_LEVEL = 10;

export const BASE_FALL_SPEED = 1000;
export const SPEED_MULTIPLIER = 0.9;

export const SOFT_DROP_SPEED = 50;

export const COLORS = {
  I: '#00f0f0',
  O: '#f0f000',
  T: '#a000f0',
  S: '#00f000',
  Z: '#f00000',
  J: '#0000f0',
  L: '#f0a000',
  GHOST: 'rgba(255, 255, 255, 0.3)',
  GRID: '#2a2a2a',
  BACKGROUND: '#1a1a1a',
} as const;
