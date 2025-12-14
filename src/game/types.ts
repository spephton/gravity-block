export type Position = {
  x: number;
  y: number;
};

export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

export type Cell = string | null;

export type Board = Cell[][];

export type RotationState = 0 | 1 | 2 | 3;

export type TetrominoShape = boolean[][];

export type Tetromino = {
  type: TetrominoType;
  color: string;
  shapes: [TetrominoShape, TetrominoShape, TetrominoShape, TetrominoShape];
};

export type GamePiece = {
  tetromino: Tetromino;
  position: Position;
  rotation: RotationState;
};

export type GameStatus = 'playing' | 'paused' | 'gameOver';

export type GameState = {
  board: Board;
  currentPiece: GamePiece | null;
  nextPiece: Tetromino | null;
  status: GameStatus;
  score: number;
  level: number;
  linesCleared: number;
};

export type GameAction =
  | { type: 'MOVE_LEFT' }
  | { type: 'MOVE_RIGHT' }
  | { type: 'MOVE_DOWN' }
  | { type: 'ROTATE_CLOCKWISE' }
  | { type: 'ROTATE_COUNTERCLOCKWISE' }
  | { type: 'HARD_DROP' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'RESTART' };
