'use client'
import React, { useState } from 'react';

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

export default function Add() {
    const [id, setId] = useState(carsArray.length);
    
        function submitHandler(e: React.SyntheticEvent<HTMLFormElement>){
    
          setId(e.currentTarget.value);
    
    
      e.preventDefault();
      
    }
    return (
        <>
    <form onSubmit={submitHandler}>
            

        

        <div>
            <label>Enter Car's model: 
            <input id="modelInput" name="modelInput" type="text" placeholder='ex: Mercedes C200'  />
        </label>
        </div>

        <div>
            <label>Enter car's creation year:
                <input id="yearMadeInput" name="yearMadeInput" type="number" placeholder='ex: 2009' />
            </label>
        </div>

        <div>
            <label>Enter car's price:
                <input id= "priceInput" name="priceInput" type="number" placeholder='ex: 7500'/>
            </label>
        </div>

        

        <div>
            <label>Enter the car's image</label>
            <input type="file" id="imageInput" name="imageInput" />
        </div>

        <div>
        <button id="addBtn" type="submit">Add Car</button>
        </div>

    </form>
    
    
    
    </>
  )
}


