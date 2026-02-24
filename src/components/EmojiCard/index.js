// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {details, onEmojiClick} = props
  const {id, emojiName, emojiUrl} = details

  const onClick = () => {
    onEmojiClick(id)
  }

  return (
    <li className="emoji-card" onClick={onClick}>
      <img src={emojiUrl} alt={emojiName} />
    </li>
  )
}

export default EmojiCard
