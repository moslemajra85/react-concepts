const Test = () => {


    const cars = [
        {
            id: 1,
            name: "BMW",
            description: "German luxury car",
            price: 50000
        },
        {
            id: 2,
            name: "Mercedes",
            description: "German luxury and performance car",
            price: 60000
        },
        {
            id: 3,
            name: "Audi",
            description: "German luxury and performance car",
            price: 55000
        },
        {
            id: 4,
            name: "Jeep",
            description: "American SUV brand",
            price: 40000
        },
        {
            id: 5,
            name: "Dodge",
            description: "American performance car brand",
            price: 45000
        },
        {
            id: 6,
            name: "Maserati",
            description: "Italian luxury and sports car brand",
            price: 70000
        }
    ]



    return (
        <div>
            {
                cars.map((car) => <div className="car-card" key={car.id}>
                    <div className="car-card-header">
                        <h2 className="car-card-title">{car.name}</h2>
                        <p className="car-card-price">${car.price.toLocaleString()}</p>
                    </div>
                    <p className="car-card-description">{car.description}</p>
                </div>)


            }

        </div >
    )
}

export default Test