import React from 'react'
import "./Home.css"
// import Avatars from "../components/Avatars.png"
import Typewriter from "typewriter-effect";

function Home() {
  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">ASWATHY</div>
          <div className="line3">
             <Typewriter
          options={{
            strings: ["MERNSTACK DEVELOPER","FRONTEND DEVELOPER","REACT DEVELOPER"],
            autoStart: true,
            loop: true,
          }}
        />
          </div>
          <button>HIRE ME</button>
        </div>
      </div>
      {/* <div className="righthome">
        <img src={Avatars} alt=""  />

      </div> */}
    </div>
  )
}

export default Home