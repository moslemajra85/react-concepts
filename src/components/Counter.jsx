
import { useState } from "react";
const Counter = () => {

    const [count, setCount] = useState(0)



    const incrementCount = () => {
        setCount(count + 1)

    }


    const decrementCount = () => {

        setCount(count - 1)

    }


    return (

        <div className='counter'>     
            <h3 className='count'>{count}</h3>
            <div className="actions">
                <button onClick={incrementCount} className="btn plus">+</button>
                <button onClick={decrementCount} className="btn minus">-</button>
            </div>
        </div >
    )
}

export default Counter