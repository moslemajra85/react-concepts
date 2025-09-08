import React from 'react'

const Button = ({ bgColor, radius, color, onClick, children }) => {
    return (
        <button
            onClick={onClick}
            style={{

                backgroundColor: bgColor,
                borderRadius: radius,
                color: color,
                border: "none",
                padding: "12px 24px",
                cursor: "pointer",
                fontSize: "16px",
            }}>

            {children}
        </button >
    )
}

export default Button