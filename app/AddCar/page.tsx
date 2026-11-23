'use client'
import React, { useId, useState } from 'react';

import type { ChangeEvent, SubmitEvent } from 'react';


    let [modelState, setModel] = useState('VolksWagen');
    const [yearMadeState, setYearMade] = useState('2019');
    const [priceState, setPrice] = useState('22000');
    

export default function Add() {



    
let tempArray = [modelState, yearMadeState, priceState]

    function handleSubmit (e: SubmitEvent<HTMLFormElement>){
        e.preventDefault()   
    }
    
    
    return (
        <>
        
    <form onSubmit={handleSubmit} id="form">
            
        <div>
            <label>Enter Car's model: 
            <input id="modelInput" name="modelInput" type="text" placeholder='ex: Mercedes C200'  
            
            onChange={(e) => setModel(e.target.value)}
            value={modelState}
            />
        </label>
        </div>

        <div>
            <label>Enter car's creation year:
                <input id="yearMadeInput" name="yearMadeInput" type="number" placeholder='ex: 2009'
                
                onChange={(e) => setYearMade(e.target.value)}
                value={yearMadeState}
                />
            </label>
        </div>

        <div>
            <label>Enter car's price:
                <input id= "priceInput" name="priceInput" type="number" placeholder='ex: 7500'
                
                onChange={(e) => setPrice(e.target.value)}
                value={priceState}
                
                />
            </label>
        </div>

        

        <div>
            <label>Enter the car's image</label>
            <input type="file" id="imageInput" name="imageInput" />
        </div>

        <div>
        <button id="addBtn" type="submit" 
        >Add Car</button>
        </div>

    </form>
    
    </>
  )
}


