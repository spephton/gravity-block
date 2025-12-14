import type { Board, GamePiece, Position, RotationState } from './types';
import { BOARD_WIDTH, BOARD_HEIGHT } from './constants';

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null));
}

export function isValidPosition(board: Board, piece: GamePiece, position: Position): boolean {
  const shape = piece.tetromino.shapes[piece.rotation];

  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const boardX = position.x + col;
        const boardY = position.y + row;

        if (boardX < 0 || boardX >= BOARD_WIDTH || boardY >= BOARD_HEIGHT) {
          return false;
        }

        if (boardY >= 0 && board[boardY][boardX] !== null) {
          return false;
        }
      }
    }
  }

  return true;
}

export function movePiece(piece: GamePiece, dx: number, dy: number): GamePiece {
  return {
    ...piece,
    position: {
      x: piece.position.x + dx,
      y: piece.position.y + dy,
    },
  };
}

export function rotatePiece(piece: GamePiece, clockwise: boolean): GamePiece {
  const newRotation = clockwise
    ? ((piece.rotation + 1) % 4)
    : ((piece.rotation + 3) % 4);

  return {
    ...piece,
    rotation: newRotation as RotationState,
  };
}

export function lockPieceToBoard(board: Board, piece: GamePiece): Board {
  const newBoard = board.map(row => [...row]);
  const shape = piece.tetromino.shapes[piece.rotation];

  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col]) {
        const boardX = piece.position.x + col;
        const boardY = piece.position.y + row;

        if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
          newBoard[boardY][boardX] = piece.tetromino.color;
        }
      }
    }
  }

  return newBoard;
}

export function clearLines(board: Board): { newBoard: Board; linesCleared: number } {
  const linesToKeep = board.filter(row => row.some(cell => cell === null));
  const linesCleared = BOARD_HEIGHT - linesToKeep.length;

  const newBoard = [
    ...Array.from({ length: linesCleared }, () => Array(BOARD_WIDTH).fill(null)),
    ...linesToKeep,
  ];

  return { newBoard, linesCleared };
}

export function calculateScore(linesCleared: number, level: number, pointsPerLine: number[]): number {
  if (linesCleared === 0) return 0;
  return pointsPerLine[linesCleared - 1] * level;
}

export function getHardDropPosition(board: Board, piece: GamePiece): Position {
  let testPosition = { ...piece.position };

  while (isValidPosition(board, piece, { x: testPosition.x, y: testPosition.y + 1 })) {
    testPosition.y++;
  }

  return testPosition;
}

export function getGhostPiecePosition(board: Board, piece: GamePiece): Position {
  return getHardDropPosition(board, piece);
}

export function getInitialPiecePosition(): Position {
  return {
    x: Math.floor(BOARD_WIDTH / 2) - 2,
    y: 0,
  };
}
