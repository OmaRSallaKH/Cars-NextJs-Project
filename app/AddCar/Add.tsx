'use client'
import React, { useState } from 'react';
import type { SubmitEvent } from 'react';

interface Props {
    addCar: (newCar: any) => void;
}

export default function Add({addCar}: Props) {

    const [modelState, setModel] = useState('');
    const [yearMadeState, setYearMade] = useState('');
    const [priceState, setPrice] = useState('');
    const [pictureState, setPictureState] = useState('');

    function handleSubmit (e: SubmitEvent<HTMLFormElement>){
        e.preventDefault()
        let newCar = {
        "model": modelState, "yearMade": yearMadeState, "price": priceState, "pictureLink": pictureState
    }
    addCar(newCar);
    }

    return (
        <>
        
    <form action= "./page.tsx" onSubmit={handleSubmit} id="form">
            
        <div>
            <label>Enter Car's model: 
            <input id="modelInput" name="modelInput" type="text" placeholder='VolksWagen'  
            
            onChange={(e) => setModel(e.target.value)}
            value={modelState}
            
            />
        </label>
        </div>

        <div>
            <label>Enter car's creation year:
                <input id="yearMadeInput" name="yearMadeInput" type="number" placeholder='2019'
                
                onChange={(e) => setYearMade(e.target.value)}
                value={yearMadeState}
                />
            </label>
        </div>

        <div>
            <label>Enter car's price:
                <input id= "priceInput" name="priceInput" type="number" placeholder='22000'
                
                onChange={(e) => setPrice(e.target.value)}
                value={priceState}
                
                />
            </label>
        </div>

        <div>
            <label>Enter the car's image</label>
            <input type="file" id="imageInput" name="imageInput"
             onChange={(e) => setPictureState(e.target.value)}
                value= ""
            
            />
        </div>

        <div>
        <button id="addBtn" type="submit" name="addBtn" 
        >Add Car</button>
        </div>

    </form>
    
    </>
  )
}
