import React from 'react'
import "./Student.css"

const Student = (props) => {
    let {id,name,img,age,course,department,email}=props
  return (
    <div>
     

      <div className="card">
        <h6>ID:{id}</h6>
        <img src={img}></img>
        <h4>Name:{name}</h4>
        
        <h4>Age:{age}</h4>
        <h4>Course:{course}</h4>
        <h4>Department:{department}</h4>
        <h4>E-Mail:{email}</h4>
      </div>
    </div>
  
  )
}

export default Student
