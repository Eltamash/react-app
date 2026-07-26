// defines a Card component that receives props
import './Card.css'
import Button from './Buttons.jsx'

function Card(props) {

// shows the card name dynamically
// shows the description dynamically
  return (
    <div className="card">
      <h2>{props.cardName}</h2>
      <p>{props.cardDescription}</p>
      <Button />
    </div>
  )
}

export default Card

