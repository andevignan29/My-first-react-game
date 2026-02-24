// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {score, isWon, onPlayAgain} = props

  const imgUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const text = isWon ? 'You Won' : 'You Lose'

  return (
    <div className="result">
      <h1>{text}</h1>
      <p>Score: {score}</p>
      <button type="button" onClick={onPlayAgain}>
        Play Again
      </button>
      <img src={imgUrl} alt="result" />
    </div>
  )
}

export default WinOrLoseCard
