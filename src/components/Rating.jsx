import { useState } from "react"
const Rating = (props) => {

    const [rating, setRating] = useState(0)
    const [hover, setHover] = useState(0)

    const numbers = [1, 2, 3, 4, 5]


    const onHover = (star) => {

        setHover(star)
        

    }

    const handleClick = (number) => {

        setRating(number)

    }

    return (

        <div className="container">
            <h3 className="title">{props.title}</h3>

            <div className="stars">

                {
                    numbers.map((number) => <span
                        onMouseEnter={() => onHover(number)}
                        onMouseLeave={() => onHover()}
                        onClick={() => handleClick(number)}

                        className={`star ${number <= (hover || rating) ? 'active' : ''}`}
                        key={number}>{'\u2605'}</span>)
                }

            </div>
        </div>




    )
}



export default Rating