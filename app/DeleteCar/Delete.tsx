import React from 'react'

type Props = {
    deleteFunction: Function
}

export default function Delete({deleteFunction}: Props) {
    function deleteCar(id: number){
        alert("batata")

        deleteFunction(0);
    }
  return (
    <>
    <button onClick={() => deleteCar(1)}>DELETE</button>
    </>   
  )
}   
