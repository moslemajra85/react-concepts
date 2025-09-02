import React from 'react'

const List = (props) => {

    console.log(props);
    return (
        <div>
            <h2>{props.title}</h2>
            <ul>
                {

                    props.items.map((city) => <li>{city}</li>)
                }
            </ul>
        </div>
    )
}

export default List