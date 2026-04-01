// import React from 'react'
// import "./card.css"
// import Mern from "../components/Mern.jpg"
// import DSA from "../components/DSA.jpg"

// function Card({title,image}) {
//   return (
//     <div id='card'> 

// <h1>{title}</h1>
// <div className="hovercard">
//   <img src={image} alt=""/>
// </div>
//     </div>
//   )
// }

// export default Card


import React from 'react'
import "./card.css"

function Card({ title, image, link }) {
  return (
    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer"
      id='card'
      className="card-link"
    >
      <h1>{title}</h1>

      <div className="hovercard">
        <img src={image} alt={title} />
      </div>
    </a>
  )
}

export default Card
