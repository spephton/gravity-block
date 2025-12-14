import { useEffect, useRef, useReducer } from 'react'
import './App.css'
import { BOARD_WIDTH, BOARD_HEIGHT, CELL_SIZE, BASE_FALL_SPEED, SPEED_MULTIPLIER } from './game/constants'
import { renderGame } from './game/renderer'
import { createInitialState, gameReducer } from './game/gameState'

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, dispatch] = useReducer(gameReducer, null, createInitialState)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    renderGame(ctx, gameState)
  }, [gameState])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          dispatch({ type: 'MOVE_LEFT' })
          break
        case 'ArrowRight':
          e.preventDefault()
          dispatch({ type: 'MOVE_RIGHT' })
          break
        case 'ArrowDown':
          e.preventDefault()
          dispatch({ type: 'MOVE_DOWN' })
          break
        case 'ArrowUp':
        case 'x':
        case 'X':
          e.preventDefault()
          dispatch({ type: 'ROTATE_CLOCKWISE' })
          break
        case 'z':
        case 'Z':
          e.preventDefault()
          dispatch({ type: 'ROTATE_COUNTERCLOCKWISE' })
          break
        case ' ':
          e.preventDefault()
          dispatch({ type: 'HARD_DROP' })
          break
        case 'p':
        case 'P':
          e.preventDefault()
          if (gameState.status === 'playing') {
            dispatch({ type: 'PAUSE' })
          } else if (gameState.status === 'paused') {
            dispatch({ type: 'RESUME' })
          }
          break
        case 'r':
        case 'R':
          e.preventDefault()
          dispatch({ type: 'RESTART' })
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [gameState.status])

  useEffect(() => {
    if (gameState.status !== 'playing') {
      return
    }

    const fallSpeed = BASE_FALL_SPEED * Math.pow(SPEED_MULTIPLIER, gameState.level - 1)
    const interval = setInterval(() => {
      dispatch({ type: 'MOVE_DOWN' })
    }, fallSpeed)

    return () => clearInterval(interval)
  }, [gameState.status, gameState.level])

  return (
    <div className="app">
      <h1>Tetris</h1>
      <div className="game-container">
        <div className="game-board">
          <canvas
            ref={canvasRef}
            width={BOARD_WIDTH * CELL_SIZE}
            height={BOARD_HEIGHT * CELL_SIZE}
            style={{
              border: '2px solid #333',
              display: 'block',
            }}
          />
          {gameState.status === 'paused' && (
            <div className="overlay">
              <h2>PAUSED</h2>
              <p>Press P to resume</p>
            </div>
          )}
          {gameState.status === 'gameOver' && (
            <div className="overlay">
              <h2>GAME OVER</h2>
              <p>Score: {gameState.score}</p>
              <p>Press R to restart</p>
            </div>
          )}
        </div>
        <div className="sidebar">
          <div className="info-panel">
            <h3>Score</h3>
            <p className="stat">{gameState.score}</p>
          </div>
          <div className="info-panel">
            <h3>Level</h3>
            <p className="stat">{gameState.level}</p>
          </div>
          <div className="info-panel">
            <h3>Lines</h3>
            <p className="stat">{gameState.linesCleared}</p>
          </div>
          <div className="info-panel">
            <h3>Controls</h3>
            <ul className="controls">
              <li>← →: Move</li>
              <li>↓: Soft drop</li>
              <li>↑/X: Rotate</li>
              <li>Z: Rotate CCW</li>
              <li>Space: Hard drop</li>
              <li>P: Pause</li>
              <li>R: Restart</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
