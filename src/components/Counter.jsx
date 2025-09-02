import React from 'react'

const Counter = () => {
    return (
        <div className='counter'>
            <h3 className='count'>0</h3>
            <div className="actions">
                <button className="btn plus">+</button>
                <button className="btn minus">-</button>
            </div>
        </div>
    )
}

export default Counter