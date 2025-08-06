import React, {useMemo, userState, useState} from 'react'

function Multiply() {
    const [a, setA] = useState(2);
    const [b, setB] = useState(3);
    const result=useMemo(()=>{
        return a*b;
    },[a,b]);
  return (
    <div>
      <p>the value of a is {a}</p>
      <p>the value of b is {b}</p>
      <p>the product of 2 numbers is {result}</p>
      <button onClick={()=>setA(a + 1)}>increaseA</button>
       <button onClick={()=>setB(a + 1)}>increaseB</button>
    </div>
  )
}

export default Multiply
