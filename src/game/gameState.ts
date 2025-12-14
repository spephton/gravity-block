import type { GameState, GameAction, GamePiece } from './types';
import {
  createEmptyBoard,
  isValidPosition,
  movePiece,
  rotatePiece,
  lockPieceToBoard,
  clearLines,
  getHardDropPosition,
  getInitialPiecePosition,
} from './gameLogic';
import { getRandomTetromino } from './tetrominos';
import {
  INITIAL_LEVEL,
  INITIAL_SCORE,
  POINTS,
  LINES_PER_LEVEL,
} from './constants';

export function createInitialState(): GameState {
  const firstPiece = getRandomTetromino();
  const nextPiece = getRandomTetromino();

  return {
    board: createEmptyBoard(),
    currentPiece: {
      tetromino: firstPiece,
      position: getInitialPiecePosition(),
      rotation: 0,
    },
    nextPiece,
    status: 'playing',
    score: INITIAL_SCORE,
    level: INITIAL_LEVEL,
    linesCleared: 0,
  };
}

function spawnNextPiece(state: GameState): GameState {
  if (!state.nextPiece) {
    return state;
  }

  const newPiece: GamePiece = {
    tetromino: state.nextPiece,
    position: getInitialPiecePosition(),
    rotation: 0,
  };

  if (!isValidPosition(state.board, newPiece, newPiece.position)) {
    return {
      ...state,
      currentPiece: null,
      status: 'gameOver',
    };
  }

  return {
    ...state,
    currentPiece: newPiece,
    nextPiece: getRandomTetromino(),
  };
}

function lockCurrentPiece(state: GameState): GameState {
  if (!state.currentPiece) {
    return state;
  }

  const boardWithPiece = lockPieceToBoard(state.board, state.currentPiece);
  const { newBoard, linesCleared: clearedCount } = clearLines(boardWithPiece);

  const pointValues = [POINTS.SINGLE, POINTS.DOUBLE, POINTS.TRIPLE, POINTS.TETRIS];
  const lineScore = clearedCount > 0 ? pointValues[clearedCount - 1] * state.level : 0;

  const newLinesCleared = state.linesCleared + clearedCount;
  const newLevel = Math.floor(newLinesCleared / LINES_PER_LEVEL) + INITIAL_LEVEL;

  const stateAfterLock: GameState = {
    ...state,
    board: newBoard,
    score: state.score + lineScore,
    linesCleared: newLinesCleared,
    level: newLevel,
  };

  return spawnNextPiece(stateAfterLock);
}

export function moveDown(state: GameState): GameState {
  if (state.status !== 'playing' || !state.currentPiece) {
    return state;
  }

  const movedPiece = movePiece(state.currentPiece, 0, 1);

  if (isValidPosition(state.board, movedPiece, movedPiece.position)) {
    return {
      ...state,
      currentPiece: movedPiece,
      score: state.score + POINTS.SOFT_DROP,
    };
  }

  return lockCurrentPiece(state);
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'MOVE_LEFT': {
      if (state.status !== 'playing' || !state.currentPiece) {
        return state;
      }

      const movedPiece = movePiece(state.currentPiece, -1, 0);

      if (isValidPosition(state.board, movedPiece, movedPiece.position)) {
        return { ...state, currentPiece: movedPiece };
      }

      return state;
    }

    case 'MOVE_RIGHT': {
      if (state.status !== 'playing' || !state.currentPiece) {
        return state;
      }

      const movedPiece = movePiece(state.currentPiece, 1, 0);

      if (isValidPosition(state.board, movedPiece, movedPiece.position)) {
        return { ...state, currentPiece: movedPiece };
      }

      return state;
    }

    case 'MOVE_DOWN': {
      return moveDown(state);
    }

    case 'ROTATE_CLOCKWISE': {
      if (state.status !== 'playing' || !state.currentPiece) {
        return state;
      }

      const rotatedPiece = rotatePiece(state.currentPiece, true);

      if (isValidPosition(state.board, rotatedPiece, rotatedPiece.position)) {
        return { ...state, currentPiece: rotatedPiece };
      }

      return state;
    }

    case 'ROTATE_COUNTERCLOCKWISE': {
      if (state.status !== 'playing' || !state.currentPiece) {
        return state;
      }

      const rotatedPiece = rotatePiece(state.currentPiece, false);

      if (isValidPosition(state.board, rotatedPiece, rotatedPiece.position)) {
        return { ...state, currentPiece: rotatedPiece };
      }

      return state;
    }

    case 'HARD_DROP': {
      if (state.status !== 'playing' || !state.currentPiece) {
        return state;
      }

      const dropPosition = getHardDropPosition(state.board, state.currentPiece);
      const distance = dropPosition.y - state.currentPiece.position.y;
      const dropPoints = distance * POINTS.HARD_DROP;

      const droppedPiece = {
        ...state.currentPiece,
        position: dropPosition,
      };

      const stateWithDroppedPiece = {
        ...state,
        currentPiece: droppedPiece,
        score: state.score + dropPoints,
      };

      return lockCurrentPiece(stateWithDroppedPiece);
    }

    case 'PAUSE': {
      if (state.status === 'playing') {
        return { ...state, status: 'paused' };
      }
      return state;
    }

    case 'RESUME': {
      if (state.status === 'paused') {
        return { ...state, status: 'playing' };
      }
      return state;
    }

    case 'RESTART': {
      return createInitialState();
    }

    default:
      return state;
  }
}
