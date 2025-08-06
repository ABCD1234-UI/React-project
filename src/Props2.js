import React, { useContext } from 'react'
import { context } from './App';
function Props2(props) {
  const user=useContext(context);
  return (
    <div>
      <h1>am from Props2 file</h1>
      <h1><p>{user.id}</p></h1>
     <h1><p>{user.name}</p></h1> 
      <h1><p>{user.age}</p></h1>
    </div>
  )
}

export default Props2
