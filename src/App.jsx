import { useState } from 'react'
import './App.css'
import Board from './components/Board'
import { calculateWinner } from './utils/calculateWinner'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)

  const winner = calculateWinner(board)
  const winningLine = winner ? winner.line : null
  const isDraw = !winner && board.every(cell => cell !== null)

  const handleCellClick = (index) => {
    // Don't allow clicking if there's a winner or draw
    if (winner || isDraw) {
      return
    }

    // Don't allow clicking on filled cells
    if (board[index]) {
      return
    }

    // Create a new board array with the move
    const newBoard = [...board]
    newBoard[index] = isXNext ? 'X' : 'O'
    
    setBoard(newBoard)
    setIsXNext(!isXNext)
  }

  const handleRestart = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
  }

  const statusText = winner 
    ? `Winner: ${winner.winner}`
    : isDraw
    ? 'Draw!'
    : `Next turn: ${isXNext ? 'X' : 'O'}`

  return (
    <div className="app">
      <h1>Tic-Tac-Toe</h1>
      <p className="subtitle">2 Players • Same Browser</p>
      <p className="status">{statusText}</p>
      <Board board={board} onCellClick={handleCellClick} winningLine={winningLine} />
      <button className="restart-button" onClick={handleRestart}>
        Restart
      </button>
    </div>
  )
}

export default App
