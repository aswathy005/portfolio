import React from 'react'
import "./card.css"
import Mern from "../components/Mern.jpg"
import DSA from "../components/DSA.jpg"

function Card({title,image}) {
  return (
    <div id='card'> 

<h1>{title}</h1>
<div className="hovercard">
  <img src={image} alt=""/>
</div>
    </div>
  )
}

export default Card