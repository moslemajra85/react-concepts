import React from 'react'

const Warning = (props) => {
    return (
        <div style={{ backgroundColor: props.bgColor }} className='warning'>

            <p style={{ color: props.color }}>
                {
                    props.children
                }
            </p>

        </div>
    )
}

export default Warning