import { useState } from "react"

const Mood = () => {
    const [happy, setHappy] = useState(true)

    const handleClick = () => {

        setHappy(!happy)

    }
    return (
        <div className="mood-container">
            <h3 className="mood-emoji">{

                happy ? <span>🙂 </span> : <span> 🙁</span>

            } </h3>
            <button onClick={handleClick} className="mood-button">Change Mood</button>

        </div>
    )
}

export default Mood