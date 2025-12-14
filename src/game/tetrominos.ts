import type { Tetromino, TetrominoType } from './types';
import { COLORS } from './constants';

const I_SHAPES: Tetromino['shapes'] = [
  [
    [false, false, false, false],
    [true, true, true, true],
    [false, false, false, false],
    [false, false, false, false],
  ],
  [
    [false, false, true, false],
    [false, false, true, false],
    [false, false, true, false],
    [false, false, true, false],
  ],
  [
    [false, false, false, false],
    [false, false, false, false],
    [true, true, true, true],
    [false, false, false, false],
  ],
  [
    [false, true, false, false],
    [false, true, false, false],
    [false, true, false, false],
    [false, true, false, false],
  ],
];

const O_SHAPES: Tetromino['shapes'] = [
  [
    [false, true, true, false],
    [false, true, true, false],
    [false, false, false, false],
  ],
  [
    [false, true, true, false],
    [false, true, true, false],
    [false, false, false, false],
  ],
  [
    [false, true, true, false],
    [false, true, true, false],
    [false, false, false, false],
  ],
  [
    [false, true, true, false],
    [false, true, true, false],
    [false, false, false, false],
  ],
];

const T_SHAPES: Tetromino['shapes'] = [
  [
    [false, true, false],
    [true, true, true],
    [false, false, false],
  ],
  [
    [false, true, false],
    [false, true, true],
    [false, true, false],
  ],
  [
    [false, false, false],
    [true, true, true],
    [false, true, false],
  ],
  [
    [false, true, false],
    [true, true, false],
    [false, true, false],
  ],
];

const S_SHAPES: Tetromino['shapes'] = [
  [
    [false, true, true],
    [true, true, false],
    [false, false, false],
  ],
  [
    [false, true, false],
    [false, true, true],
    [false, false, true],
  ],
  [
    [false, false, false],
    [false, true, true],
    [true, true, false],
  ],
  [
    [true, false, false],
    [true, true, false],
    [false, true, false],
  ],
];

const Z_SHAPES: Tetromino['shapes'] = [
  [
    [true, true, false],
    [false, true, true],
    [false, false, false],
  ],
  [
    [false, false, true],
    [false, true, true],
    [false, true, false],
  ],
  [
    [false, false, false],
    [true, true, false],
    [false, true, true],
  ],
  [
    [false, true, false],
    [true, true, false],
    [true, false, false],
  ],
];

const J_SHAPES: Tetromino['shapes'] = [
  [
    [true, false, false],
    [true, true, true],
    [false, false, false],
  ],
  [
    [false, true, true],
    [false, true, false],
    [false, true, false],
  ],
  [
    [false, false, false],
    [true, true, true],
    [false, false, true],
  ],
  [
    [false, true, false],
    [false, true, false],
    [true, true, false],
  ],
];

const L_SHAPES: Tetromino['shapes'] = [
  [
    [false, false, true],
    [true, true, true],
    [false, false, false],
  ],
  [
    [false, true, false],
    [false, true, false],
    [false, true, true],
  ],
  [
    [false, false, false],
    [true, true, true],
    [true, false, false],
  ],
  [
    [true, true, false],
    [false, true, false],
    [false, true, false],
  ],
];

export const TETROMINOS: Record<TetrominoType, Tetromino> = {
  I: { type: 'I', color: COLORS.I, shapes: I_SHAPES },
  O: { type: 'O', color: COLORS.O, shapes: O_SHAPES },
  T: { type: 'T', color: COLORS.T, shapes: T_SHAPES },
  S: { type: 'S', color: COLORS.S, shapes: S_SHAPES },
  Z: { type: 'Z', color: COLORS.Z, shapes: Z_SHAPES },
  J: { type: 'J', color: COLORS.J, shapes: J_SHAPES },
  L: { type: 'L', color: COLORS.L, shapes: L_SHAPES },
};

export const TETROMINO_TYPES: TetrominoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

export function getRandomTetromino(): Tetromino {
  const type = TETROMINO_TYPES[Math.floor(Math.random() * TETROMINO_TYPES.length)];
  return TETROMINOS[type];
}
