import React, { Component } from 'react'

const Newsitem =(props)=> {
  
    let {title,discription,imageurl,newsurl,authors,time}=props;
    return (
      
      <div className="my-3">
        <div className="card" style={{ width: "18rem" }}>
        <img src={imageurl} className="card-img-top" alt="..." />
        <div className="card-body ">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">
          { discription}
          </p>
          <p className="card-text"><small className="text-body-secondary">By {!authors?"unknown":authors} UpdatedAt {new Date(time).toGMTString()}</small></p>
          <a href={newsurl} className="btn btn-sm btn-dark">
            Read More
          </a>
         
          </div>
        </div>
      </div>
      
    )
  
}
export default Newsitem