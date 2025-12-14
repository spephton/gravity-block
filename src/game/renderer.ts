import type { GameState, GamePiece, Tetromino, Position } from './types';
import { BOARD_WIDTH, BOARD_HEIGHT, CELL_SIZE, COLORS } from './constants';
import { getGhostPiecePosition } from './gameLogic';

export function drawCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string
): void {
  ctx.fillStyle = color;
  ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);

  ctx.strokeStyle = COLORS.GRID;
  ctx.lineWidth = 1;
  ctx.strokeRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
}

export function drawBoard(
  ctx: CanvasRenderingContext2D,
  board: GameState['board']
): void {
  for (let y = 0; y < BOARD_HEIGHT; y++) {
    for (let x = 0; x < BOARD_WIDTH; x++) {
      const cell = board[y][x];
      if (cell) {
        drawCell(ctx, x, y, cell);
      } else {
        drawCell(ctx, x, y, COLORS.BACKGROUND);
      }
    }
  }
}

export function drawPiece(
  ctx: CanvasRenderingContext2D,
  piece: GamePiece,
  isGhost = false
): void {
  const shape = piece.tetromino.shapes[piece.rotation];
  const color = isGhost ? COLORS.GHOST : piece.tetromino.color;

  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        const boardX = piece.position.x + x;
        const boardY = piece.position.y + y;

        if (boardY >= 0 && boardY < BOARD_HEIGHT &&
            boardX >= 0 && boardX < BOARD_WIDTH) {
          if (isGhost) {
            ctx.fillStyle = color;
            ctx.fillRect(
              boardX * CELL_SIZE,
              boardY * CELL_SIZE,
              CELL_SIZE,
              CELL_SIZE
            );
            ctx.strokeStyle = COLORS.GRID;
            ctx.lineWidth = 1;
            ctx.strokeRect(
              boardX * CELL_SIZE,
              boardY * CELL_SIZE,
              CELL_SIZE,
              CELL_SIZE
            );
          } else {
            drawCell(ctx, boardX, boardY, color);
          }
        }
      }
    }
  }
}

export function drawNextPiece(
  ctx: CanvasRenderingContext2D,
  tetromino: Tetromino | null
): void {
  if (!tetromino) return;

  const shape = tetromino.shapes[0];
  const padding = 2;

  ctx.fillStyle = COLORS.BACKGROUND;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        ctx.fillStyle = tetromino.color;
        ctx.fillRect(
          (x + padding) * CELL_SIZE * 0.6,
          (y + padding) * CELL_SIZE * 0.6,
          CELL_SIZE * 0.6,
          CELL_SIZE * 0.6
        );
        ctx.strokeStyle = COLORS.GRID;
        ctx.lineWidth = 1;
        ctx.strokeRect(
          (x + padding) * CELL_SIZE * 0.6,
          (y + padding) * CELL_SIZE * 0.6,
          CELL_SIZE * 0.6,
          CELL_SIZE * 0.6
        );
      }
    }
  }
}

export function renderGame(
  ctx: CanvasRenderingContext2D,
  gameState: GameState
): void {
  drawBoard(ctx, gameState.board);

  if (gameState.currentPiece && gameState.status === 'playing') {
    const ghostPosition = getGhostPiecePosition(gameState.board, gameState.currentPiece);
    const ghostPiece: GamePiece = {
      ...gameState.currentPiece,
      position: ghostPosition
    };
    drawPiece(ctx, ghostPiece, true);

    drawPiece(ctx, gameState.currentPiece);
  }
}
