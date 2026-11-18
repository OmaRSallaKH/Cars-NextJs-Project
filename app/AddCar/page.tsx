

export default function Add() {
  return (
    <>
    <form>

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
