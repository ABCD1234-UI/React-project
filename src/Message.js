import React from 'react'

function Message(props) {
    if(props.name==="kiran"){
        throw new Error(" errer"); 
        
    }
  return (
    <div>
      <h1>Hello {props.name}</h1>
     
    </div>
  )
}

export default Message
