import React,{useState}from 'react'

function ControlledForm() {
     const [name,setName]=useState();

   function handle(event) {
         event.preventDefault();
         console.log( name);
    }

  return (
    <div>
      <form >
        <label>Name:</label>
        <input type="text" onChange={(event)=> setName(event.target.value)}/>
        <button onClick={handle}>Submit</button>
      </form>

    </div>
  )
}

export default ControlledForm
