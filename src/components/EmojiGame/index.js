import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    score: 0,
    topScore: 0,
    clickedList: [],
    isGameOver: false,
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onEmojiClick = id => {
    const {clickedList, score, topScore} = this.state
    const {emojisList} = this.props

    if (clickedList.includes(id)) {
      this.setState({
        isGameOver: true,
        topScore: Math.max(score, topScore),
      })
    } else {
      const newScore = score + 1
      const newClicked = [...clickedList, id]

      if (newScore === emojisList.length) {
        this.setState({
          score: newScore,
          clickedList: newClicked,
          isGameOver: true,
          topScore: newScore,
        })
      } else {
        this.setState({
          score: newScore,
          clickedList: newClicked,
        })
      }
    }
  }

  onPlayAgain = () => {
    this.setState({
      score: 0,
      clickedList: [],
      isGameOver: false,
    })
  }

  render() {
    const {score, topScore, isGameOver} = this.state
    const {emojisList} = this.props

    const shuffled = this.shuffledEmojisList([...emojisList])

    return (
      <div className="app-container">
        <NavBar score={score} topScore={topScore} />

        {isGameOver ? (
          <WinOrLoseCard
            score={score}
            isWon={score === emojisList.length}
            onPlayAgain={this.onPlayAgain}
          />
        ) : (
          <ul className="emoji-list">
            {shuffled.map(each => (
              <EmojiCard
                key={each.id}
                details={each}
                onEmojiClick={this.onEmojiClick}
              />
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default EmojiGame
