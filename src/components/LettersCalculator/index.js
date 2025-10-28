// Write your code here.
import './index.css'
import {Component} from 'react'

class LettersCalculator extends Component {
  state = {
    text: '',
    count: 0,
  }

  handleChange = event => {
    const newText = event.target.value
    this.setState({
      text: newText,
      count: newText.length,
    })
  }

  render() {
    const {count} = this.state
    return (
      <div className="bg-container">
        <div className="card block1">
          <h1 className="main-heading">Calculate the Letters you enter</h1>
          <label htmlFor="phraseInput">Enter the phrase</label>
          <br />
          <input
            id="phraseInput"
            onChange={this.handleChange}
            type="text"
            placeholder="Enter the phrase"
          />
          <br />
          <p className="count">No.of letters: {count}</p>
        </div>
        <img
          className="block2"
          src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
          alt="letters calculator"
        />
      </div>
    )
  }
}

export default LettersCalculator
