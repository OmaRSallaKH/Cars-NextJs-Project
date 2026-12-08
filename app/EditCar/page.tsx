// 'use client'
// import React from 'react'
// import { useState } from 'react';
// import type { SubmitEvent } from 'react'


// interface editProps{
//   getCarArray: {
//     id: number,
//     model: string,
//     yearMade: number,
//     price: number
//     pictureLink: string
//   }[]
// }


// export default function EditCar({getCarArray}: editProps) {

//   const [modelEditState, setModelEditState] = useState("");
//   const [yearMadeState, setYearMadeState] = useState("");
//   const [priceEditState, setPriceEditState] = useState("");
//   const [pictureEditState, setPictureEditState] = useState("");

//     function handleSubmit(e: SubmitEvent<HTMLFormElement>){
//       e.preventDefault();
      

//     }
//     function handleEdit(id: number, modelEdit: string, yearMadeEdit: number, priceEdit: number, pictureEdit: string){

//       console.log("model: " , modelEditState, "yearMade: ", yearMadeState, "price: ", priceEditState,"picture: ", pictureEditState, "id: ", id)

//       if(getCarArray.map((c) => c.id == id)){
        
//       }

//       modelEdit = modelEditState;
//       yearMadeEdit = parseInt(yearMadeState);
//       priceEdit = parseInt(priceEditState);
//       pictureEdit = pictureEditState;
//       console.log(modelEdit, yearMadeEdit, priceEdit,"lol: ", pictureEdit)

//     }
//   return (
//     <>
//     <main>
//       <form onSubmit={handleSubmit}>
        
//         <label>Car Model  
//         <input type="text" onChange={(e) => setModelEditState(e.target.value)} id='modelEditInput' />
//         </label>
        
//         <label>Car Year Made  
//         <input type="number" onChange={(e) => setYearMadeState(e.target.value)} id='yearMadeEditInput' />
//         </label>
        
//         <label>Car Price  
//         <input type="number" onChange={(e) => setPriceEditState(e.target.value)} id='priceEditInput' />
//         </label>
        
        
//         <label>  
//         <input type="file"  onChange={(e) => setPictureEditState(e.target.value)} id='pictureEditInput'/>
//         </label>
        
//         <button onClick={(c) => handleEdit(getCarArray[0].id , modelEditState, parseInt(yearMadeState), parseInt(priceEditState), pictureEditState)}>Edit</button>

//       </form>
//     </main>
    
//     </>


//   )
// }
