const Rating = (props) => {
    const numbers = [1, 2, 3, 4, 5]


    const onHover = (desc) => {

        console.log(desc)
    }

    const handleClick = () => {

        console.log("Star is clicked");
    }

    return (

        <div className="container">
            <h3 className="title">{props.title}</h3>

            <div className="stars">

                {
                    numbers.map((number) => <span
                        onMouseEnter={() => onHover('MouseEntered')}
                        onMouseLeave={() => onHover('MouseLeft')}
                        onClick={handleClick}

                        className="star"
                        key={number}>{'\u2605'}</span>)
                }

            </div>
        </div>




    )
}



export default Rating