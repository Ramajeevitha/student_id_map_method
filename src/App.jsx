import React from 'react'
import Student from "./Student"
import Data from "./Data"
import "./App.css"

const App = () => {
  // console.log(Data)

  return (
    <div className ="App">
      {
         Data.map((e)=>{
            let {id,image,name,age,course,email,department}=e
          return(
            <>
            <Student id = {id} name = {name} img = {image} age = {age} course = {course} department ={department} email ={email}/>
            </>

          )
           

         })
      }
     
    </div>
  )
}

export default App
