import './Cell.css'

function Cell({ value, onClick, isWinningCell }) {
  const cellClassName = `cell${isWinningCell ? ' cell--win' : ''}`
  
  return (
    <button className={cellClassName} onClick={onClick}>
      {value}
    </button>
  )
}

export default Cell
