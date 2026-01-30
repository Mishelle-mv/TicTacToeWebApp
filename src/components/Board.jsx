import Cell from './Cell'
import './Board.css'

function Board({ board, onCellClick, winningLine }) {
  return (
    <div className="board">
      {Array.from({ length: 9 }, (_, index) => (
        <Cell 
          key={index} 
          index={index}
          value={board[index]}
          onClick={() => onCellClick(index)}
          isWinningCell={winningLine ? winningLine.includes(index) : false}
        />
      ))}
    </div>
  )
}

export default Board
