import React, { useEffect, useState } from 'react'
import axios from 'axios';


function GitUser({username}) {
const [data,setData]=useState();
const [error,setError]=useState();

useEffect(()=>{
 const profile= async ()=>{
    try{
    const res= await axios.get(`https://api.github.com/users/${username}`);
    setData(res.data);
    setError('');
    }
    catch(err){
        setError("user is not found");
    }
 }

 profile();
},[username])

if(error){
   return <p>{error}</p>
}
if(!data){
    return <p>loading</p>
}

  return (
    <div>
      <p>{data.id}</p>
      <p>{data.type}</p>
      <p>{data.name}</p>
    </div>
  )
}

export default GitUser
