import { useState } from "react"
const Like = () => {


    const [liked, setLiked] = useState(false)


    const handleLike = () => {

        setLiked(!liked)
    }

    const renderedHeart = liked ? <div
        style={{ cursor: "pointer" }}

        onClick={handleLike}>❤️</div> : <div style={{ cursor: "pointer" }}
            onClick={handleLike}>🤍</div>



    return <div>

        {
            renderedHeart
        }
    </div>



}

// react-dom_client.js?v=0051709d:5438 Uncaught Error: Objects are not valid as a React child (found: object with keys {name, age}). If you meant to render a collection of children, use an array instead.

export default Like