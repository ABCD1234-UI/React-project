import React from 'react'
import {useForm} from 'react-hook-form';
function Form() {
    const {register,handleSubmit,formState:{errors}}=useForm();
    function handle(data){
        console.log(data);
    }
  return (
    <div>
       <form onSubmit={handleSubmit(handle)}>
        <label>Name:</label>
        <input type="text" {...register("username",{required:"this field is requird"})}/><br/>
        {(errors.username)&&<p style={{color:"red"}}>{errors.username.message}</p>}
         <label>emai:</label>
        <input type="text" {...register("email",{required:"this field is requird"})} /><br/>
        {(errors.email)&&<p style={{color:"orange"}}>{errors.email.message}</p>}
         <label>age:</label>
        <input type="text" {...register("age",{required:"this field is requird"})}/><br/>
        {(errors.age)&&<p style={{color:"yellow"}}>{errors.age.message}</p>}
         <label>Mobile:</label>
        <input type="tel"{...register("mobile",{minLength:{value:10,message:"10 se zada mat daliyo bete"},maxLength:{value:10,message:"10 se zada mat daliyo bete"}}) }/><br/>
        {(errors.mobile)&&<p style={{color:"green"}}>{errors.mobile.message}</p>}
         <button >Submit</button>
      </form>
    </div>
  )
}

export default Form
