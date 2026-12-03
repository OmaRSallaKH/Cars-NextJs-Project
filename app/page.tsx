
'use client'
import { useState } from "react";
import Add from "./AddCar/Add";


class car{
  id: number;
  model: string;
  price: number;
  yearMade: number;
  pictureLink: string;

  constructor(id: number, model: string, price: number, yearMade: number, pictureLink: string){
    this.id = id;
    this.model = model;
    this.price = price;
    this.yearMade = yearMade;
    this.pictureLink = pictureLink;

  }
}

let car0 = new car(0,"Mercedes C200", 7500, 2009, "mercedesC200.webp");
let car1 = new car(1,"BYD Seagull", 12000, 2024, "seagull.webp")

export default function HomePage() {
    const [carArrayState, setCarArrayState] = useState([car0,car1])

    const handleAddCar = (newCar: car) => setCarArrayState([...carArrayState, newCar]);
    
    function deleteCar(deleteCarFunctionId: number){
        const newList = carArrayState.filter((car) => deleteCarFunctionId !=car.id)
        setCarArrayState(newList)
    }

  return (
    <>
        <Add addCar={handleAddCar} />
      <main>
        {carArrayState.map((car, index) => (
          <div key={index}>
              <img src={car.pictureLink} alt={car.model} />
              <h2>{car.model}</h2>
              <p>${car.price}</p>
              <p> <small>{car.yearMade}</small> </p>
              <h3> <button onClick={() => deleteCar(car.id)}> Delete</button> </h3>
          </div>
          
        ))}
      </main>
      {}
    </>
  );
}
