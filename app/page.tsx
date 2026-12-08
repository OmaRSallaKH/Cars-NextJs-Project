
'use client'
import { useState } from "react";
import Add from "./AddCar/Add";
import { SubmitEvent } from "react";
// import EditCar from "./EditCar/page";

class car{
  id: number;
  model?: string;
  price?: number;
  yearMade?: number;
  pictureLink?: string;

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
    const [modelEditState, setModelEditState] = useState("");
    const [yearMadeState, setYearMadeState] = useState("");
    const [priceEditState, setPriceEditState] = useState("");
    const [pictureEditState, setPictureEditState] = useState("");


    

    function handleSubmit(e: SubmitEvent<HTMLFormElement>){
      e.preventDefault();
      
      

    }
    
    

    const [carArrayState, setCarArrayState] = useState([car0,car1,])

    function handleAddCar (newCar: car)  {
      setCarArrayState([...carArrayState, newCar])
      if(newCar.id == undefined){
        newCar.id = carArrayState.length;
      }
      console.log(newCar.id)
    };
    
    function deleteCar(deleteCarFunctionId: number){
        const newList = carArrayState.filter((car) => deleteCarFunctionId !=car.id)
        setCarArrayState(newList)
    }
function handleEdit(id: number, modelEdit: string, yearMadeEdit: number, priceEdit: number, pictureEdit: string){

      // console.log("model: " , modelEditState, "yearMade: ", yearMadeState, "price: ", priceEditState,"picture: ", pictureEditState, "id: ", id)
      if(carArrayState.map((c) => c.id == id)){
      setModelEditState(modelEdit);
      setYearMadeState(yearMadeEdit.toString());
      setPriceEditState(priceEdit.toString());
      setPictureEditState(pictureEdit);
    }else{
      alert("Something has gone wrong.")
    }
        console.log(carArrayState);
        // carArrayState[id].model = modelEditState;
        setCarArrayState([...carArrayState, {id: id, model: modelEditState, price: parseInt(priceEditState), yearMade: parseInt(yearMadeState), pictureLink: pictureEditState}])
      

        // setCarArrayState([{id: id, yearMade: parseInt(yearMadeState)}])

      
      
        // setCarArrayState([{id: id, price: parseInt(priceEditState)}])


        // setCarArrayState([{id: id, pictureLink: pictureEditState}])
      

     
      console.log(carArrayState)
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
              <h3> <button onClick={() => deleteCar(index)}> Delete</button> </h3>
              {/* <h4><EditCar getCarArray={carArrayState} /></h4> */}
              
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
        
         <button onClick={() => handleEdit(carArrayState[index].id , modelEditState, parseInt(yearMadeState), parseInt(priceEditState), pictureEditState)}>Edit
         </button>
          
       </form></h4>
          </div>
          
        ))}
      </main>
       
      
    </>
  );
}
