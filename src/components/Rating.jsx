import { useState } from "react"
const Rating = (props) => {
    const [rating, setRating] = useState(0)
    const [hover, setHover] = useState(0)
    const [submitted, setSubmitted] = useState(false)

    const onSubmit = () => {
        setSubmitted(true)
    }

    const closeModal = () => {
        setSubmitted(false)
        setRating(0)
    }


    const numbers = [1, 2, 3, 4, 5]

    return (
        <div className="rating-container">
            <h3 className="rating-title">{props.title}</h3>
            <div className="rating-stars">
                {
                    numbers.map((number) => (
                        <span
                            key={number}
                            className={`star ${number <= (hover || rating) ? 'active' : ''}`}
                            onClick={() => setRating(number)}
                            onMouseEnter={() => setHover(number)}
                            onMouseLeave={() => setHover(0)}
                        >
                            {'\u2605'}
                        </span>
                    ))
                }
            </div>
            <button onClick={() => onSubmit(rating)} className="rating-submit-btn">Submit</button>

            {/* Modal */}
            {submitted && (
                <div className="rating-modal-overlay">
                    <div className="rating-modal">
                        <h2>Thanks For Rating</h2>
                        <p>You Rated Us {rating} Star{rating > 1 ? 's' : ''}</p>
                        <button onClick={closeModal}>Close</button>
                    </div>
                </div>
            )}
        </div>
    )
}
export default Rating