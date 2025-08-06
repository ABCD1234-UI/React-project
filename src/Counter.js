import React, { useState, memo } from 'react'


const MemoChild=memo(Child);
function Counter() {
    const [a, setA]=useState(0);
  return (
    <div>
      <p>{a}</p>
      <button onClick={()=>setA(a+1)}>increaseA</button>
      <MemoChild/>
    </div>
  )
}

function Child(){
    console.log("am from child");
}

export default Counter
