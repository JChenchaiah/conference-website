"use client"
import { useState } from "react";

export default function Register(){

  const [name,setName] = useState("")
  const [email,setEmail] = useState("")

  const submitForm = async(e)=>{
    e.preventDefault()

    const res = await fetch("/api/register",{
      method:"POST",
      body:JSON.stringify({name,email})
    })

    const data = await res.json()

    alert(data.message)
  }

  return(
    <div style={{padding:"40px"}}>

      <h1>Conference Registration</h1>

      <form onSubmit={submitForm}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <br/><br/>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <br/><br/>

        <button type="submit">Register</button>

      </form>

    </div>
  )

}