<<<<<<< HEAD
'use client'
import { SubmitEvent } from 'react'
import { useState } from 'react';
export default function AddCar() {
    // function handleSubmit(event: SubmitEvent<HTMLInputElement>){
    //     event.target.value;
    // }
    function handleSubmit(event: React.SubmitEvent<HTMLInputElement>){
        event.preventDefault;
    }
    const [inputValue, setInputValue] = useState([]);

  return (
    <>
    <form action="./page.tsx" onSubmit={() => handleSubmit}>
        <label htmlFor="modelInput">Enter car's model</label>
            <input type="text" id="modelInput" placeholder='Mercedes C200' 
            
            />
        <label htmlFor="yearMadeInput">Enter car's year of creation</label>
            <input type="number" id='yearMadeInput' placeholder='2013' />
        <label htmlFor="priceInput">Enter car's price</label>
            <input type="number" id='priceInput' placeholder='7500' />

        <button type='submit'>Add Car</button>

    </form>
=======
import React from 'react'
import Add from './Add'

const cars = [];

function addCar(){

}
export default function page() {
  return (
    <>
    <Add addCar={addCar}/>
>>>>>>> 89cf2c4 (Done with Add on same page and trying delete functionality now)
    </>
  )
}
