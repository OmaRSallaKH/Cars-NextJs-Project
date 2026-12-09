'use client'
import { useState } from "react";
import Add from "./AddCar/Add";
import { SubmitEvent } from "react";

interface car{
  id: number,
  model?: string,
  price?: number,
  yearMade?: number,
  pictureLink?: string | null
}

let car0: car = {id: 0, model: "Mercedes C200", price: 7500, yearMade: 2009, pictureLink: "mercedesC200.webp"};
let car1: car = {id: 1, model: "BYD Seagull", price: 12000, yearMade: 2024, pictureLink: "seagull.webp"};

export default function HomePage() {

    const [modelEditState, setModelEditState] = useState("");
    const [yearMadeState, setYearMadeState] = useState("");
    const [priceEditState, setPriceEditState] = useState("");
    const [pictureEditState, setPictureEditState] = useState("");
    const [carArrayState, setCarArrayState] = useState([car0,car1])


    function handleSubmit(e: SubmitEvent<HTMLFormElement>){
      e.preventDefault();
    }
    
    function handleAddCar (newCar: car)  {
      setCarArrayState([...carArrayState, newCar])
      if(newCar.id == undefined){
        newCar.id = carArrayState.length;
      }
      console.log(newCar.id)
    };
    
    function deleteCar(deleteCarFunctionId: number){
        const newList = carArrayState.filter((car) => deleteCarFunctionId != car.id);
        setCarArrayState(newList);
    }
    function handleEdit(idEdit: number, modelEdit: string, yearMadeEdit: number, priceEdit: number, pictureEdit: string){

      console.log(idEdit, modelEdit, yearMadeEdit, priceEdit, pictureEdit)

      if(carArrayState.map((carId) => carId.id == idEdit )){
        let editedList = carArrayState.map((editedItem) => {
          if(editedItem.id == idEdit){
            
            
        //     return setCarArrayState([...carArrayState
        //   ,{id: idEdit, model: modelEdit? modelEdit: carArrayState[idEdit].model
        //   ,yearMade: yearMadeEdit? yearMadeEdit: carArrayState[idEdit].yearMade, price: priceEdit? priceEdit: carArrayState[idEdit].price
        //   ,pictureLink: pictureEdit? pictureEdit: carArrayState[idEdit].pictureLink
        // }])
          }
        })
        // setCarArrayState([...carArrayState
        //   ,{id: idEdit, model: modelEdit? modelEdit: carArrayState[idEdit].model
        //   ,yearMade: yearMadeEdit? yearMadeEdit: carArrayState[idEdit].yearMade, price: priceEdit? priceEdit: carArrayState[idEdit].price
        //   ,pictureLink: pictureEdit? pictureEdit: carArrayState[idEdit].pictureLink
        // }])
      }

    //   console.log(modelEdit, modelEditState)
    //   if(carArrayState.map((c) => c.id == id)){
    //     if(modelEdit != "" && undefined){
    //       setModelEditState(modelEdit);
    //     }
    //   setPriceEditState(priceEdit.toString());
    //   setYearMadeState(yearMadeEdit.toString());
    //   setPictureEditState(pictureEdit);
    //   console.log(carArrayState)
    //   setCarArrayState([...carArrayState, {id: id, model: modelEditState, price: parseInt(priceEditState), yearMade: parseInt(yearMadeState), pictureLink: pictureEditState}]);
    //   console.log(carArrayState)
    // }
    setModelEditState("");
    setPictureEditState("");
    setYearMadeState("");
    setPriceEditState("");
    setPictureEditState("");
    
  }

  return (
    <>
        <Add addCar={handleAddCar} />
        
        

      <main>
        {carArrayState.map((car, index) => (
          <div key={index}>
              <img src={car.pictureLink? car.pictureLink: "carPlaceholder.png"} alt={car.model} width={300} height={100} />
              <h2>{car.model}</h2>
              <p>${car.price}</p>
              <p><small>{car.yearMade}</small></p>
              <h3><button onClick={() => deleteCar(car.id)}> Delete</button></h3>              
              <h4><form onSubmit={handleSubmit}>
        
            <label>Car Model  
              <input type="text" onChange={(e) => setModelEditState(e.target.value)} id='modelEditInput' />
            </label>
        
            <label>Car Year Made  
              <input type="number" onChange={(e) => setYearMadeState(e.target.value)} id='yearMadeEditInput' />
            </label>
        
           <label>Car Price  
              <input type="number" onChange={(e) => setPriceEditState(e.target.value)} id='priceEditInput' />
            </label>
        
            <label>  
              <input type="file"  onChange={(e) => setPictureEditState(e.target.value)} id='pictureEditInput'/>
            </label>
        
            <button onClick={() => handleEdit(carArrayState[index].id , modelEditState, parseInt(yearMadeState), parseInt(priceEditState), pictureEditState)}>Edit</button>
            </form></h4>
          </div>
          
        ))}
      </main>
       
      
    </>
  );

}
