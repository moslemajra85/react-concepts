import React from 'react'

const CarList = () => {
    const cars = [
        {
            name: "BMW",
            description: "German luxury car",
            img: "/images/bmw.jpg"
        },
        {
            name: "Mercedes",
            description: "German luxury and performance car",
            img: "/images/mercedes.jpg"
        },
        {
            name: "Audi",
            description: "German luxury and performance car",
            img: "/images/audi.jpg"
        },
        {
            name: "Jeep",
            description: "American SUV brand",
            img: "/images/jeep.jpg"
        },
        {
            name: "Dodge",
            description: "American performance car brand",
            img: "/images/dodge.jpg"
        },
        {
            name: "Maserati",
            description: "Italian luxury and sports car brand",
            img: "/images/maserati.jpg"
        }
    ]
    return (
        <div className='cars'>
            {cars.map((car) => <div className='car' key={car.name}>
                <img src={car.img} alt={car.name} />

                <div className='desc'>
                    <h2>{car.name}</h2>
                    <h3>{car.description}</h3>

                </div>
            </div>)}
        </div>
    )
}

export default CarList