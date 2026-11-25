<<<<<<< HEAD
=======
'use client'
import { useState } from "react";
import Add from "./AddCar/Add";
import Delete from "./DeleteCar/Delete";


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



let carsArray: car[] = [];

carsArray.push(car0,car1);

function deleteCar(id: number){
  for(let counter = 0; counter < carsArray.length ; counter++){
    if(id == carsArray[counter].id){
      carsArray.splice(counter, 1);
    }
  }

}

export default function HomePage() {

  const [carsArray, setCarsArray] = useState<car[]>([car0, car1]);

const handleAddCar = (newCar: any) => {
    setCarsArray([...carsArray, newCar]);
};

 return (
  <>
    
      
      <Add addCar={handleAddCar} />
    
    <main>
      {carsArray.map((car, index) => (
        
        <div key={car.id}>
          <img src={car.pictureLink} alt={car.model} />

          <h2>{car.model}</h2>

          <p>${car.price}</p>

          <p>
            <small>{car.yearMade}</small>
          </p>
          <h3>
            <Delete deleteFunction={deleteCar}/> 
            </h3>
        </div>
      ))
      }
    </main>
  </>
);


  // return (
  //   <>
    
  //     <main >
  //       <div key={carsArray[0].id}>
          
  //         <img src = {carsArray[0].pictureLink} alt={carsArray[0].model}></img>

  //         <h2>{carsArray[0].model}</h2>

  //         <p>${carsArray[0].price}</p>

  //         <p><small>{carsArray[0].yearMade}</small></p>

          
  //         {/* <button onClick = {() => deleteCar(0)} id="deleteBtn" >
  //         Delete 
  //       </button> */}

  //       </div>
  //       <div key={carsArray[1].id} className="box">

  //         <img src = {carsArray[1].pictureLink} alt={carsArray[0].model}></img>

  //         <h2>{carsArray[1].model}</h2>

  //         <p>${carsArray[1].price}</p>

  //         <p><small>{carsArray[1].yearMade}</small></p>


  //       </div>
  //     </main>

  //     <div>
        

          
        

        
  //     </div>
      
  //   </>
  // );
}
>>>>>>> 89cf2c4 (Done with Add on same page and trying delete functionality now)
