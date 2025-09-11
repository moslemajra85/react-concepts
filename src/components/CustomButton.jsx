import React from 'react'

const CustomButton = (props) => {


    return (
        <button
            onClick={props.clickHandler}
            style={{

                backgroundColor: props.bgColor,
                color: props.color,
                border: "none",
                borderRadius: props.radius,
                padding: "15px 18px",
                cursor: "pointer"
            }}>

            {
                props.children
            }
        </button >
    )
}

export default CustomButton