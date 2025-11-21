import {Component} from 'react'
import './index.css'

class FaqItem extends Component {
  state = {isOpen: false}

  clickButton = () => {
    this.setState(prevState => ({isOpen: !prevState.isOpen}))
  }

  render() {
    const {isOpen} = this.state
    const url = isOpen
      ? 'https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png'
    const altText = isOpen ? 'minus' : 'plus'
    const {details} = this.props
    const {questionText, answerText} = details
    return (
      <li className="faq-box">
        <div className="question-container">
          <h1 className="question">{questionText}</h1>
          <button type="button" className="btn" onClick={this.clickButton}>
            <img src={url} alt={altText} className="op" />
          </button>
        </div>
        {isOpen&& 
        (<div className="answer-container">
          <hr />
          <p className="answer">{answerText}</p>
        </div>)}
      </li>
    )
  }
}
export default FaqItem
