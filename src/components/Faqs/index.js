import {Component} from 'react'
import FaqItem from '../FaqItem'
import './index.css'

class Faqs extends Component {
  render() {
    const {faqsList} = this.props
    return (
      <div className="container">
        <div className="card">
          <h1 className="title">FAQs</h1>
          <ul className="faqs-container">
            {faqsList.map(eachFaq => (
              <FaqItem details={eachFaq} key={eachFaq.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default Faqs
