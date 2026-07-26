// defines a new function component called ButtonExample
// adds a CSS class to style the button
// (use className instead of class)
import './Button.css'

function Button() {

// displays a button with text    
  return <button className="btn">Click Me!</button>
}

 // exports it so we can import it into App.js
export default Button;
