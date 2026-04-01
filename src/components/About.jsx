// import React from 'react'
// import "./About.css"
// import Card from "./Card.jsx"
// import Mern from "../components/Mern.jpg"
// import DSA from "../components/DSA.jpg"

// function About() {
//   return (
//     <div id='about'>
//       <div className="leftabout">
//         <div className="cirlce-line">
//           <div className="circle"></div>
//           <div className="line"></div>
//           <div className="circle"></div>
//           <div className="line"></div>
//           <div className="circle"></div>
//         </div>
//         <div className="aboutdetails">
//           <div className="personalinfo">
//             <h1>Personal Info</h1>
//             <ul>
//               <li>
//                 <span>NAME</span>:ASWATHY
//               </li>

//               <li>
//                 <span>AGE</span>:20 YEARS
//               </li>
//               <li>
//                 <span>GENDER</span>:FEMALE
//               </li>
//               <li>
//                 <span>LANGUAGE KNOWN</span>:MALAYALAM,ENGLISH
//               </li>
//             </ul>
//           </div>
//           <div className="education">
//             <h1>Education</h1>
//             <ul>
//               <li>
//                 <span>DEGREE</span>:BSC
//               </li>
//               <li>
//                 <span>BRANCH</span>:COMPUTER SCIENCE
//               </li>
//               <li>
//                 <span>CGPA</span>:6.8
//               </li>
//             </ul>
//           </div>
//           <div className="skills">
//             <h1>Skills</h1>
//             <ul>
//               <li>MERN STACK WEB DEVELOPER</li>
//               <li>DSA</li>
//             </ul>
//           </div>
//         </div>
//       </div>

//       <div className="rightabout">
// <Card  title="MERN STACK WEB DEVELOPER" image={Mern}/>
// <Card title="DSA" image={DSA}/>

//       </div>
//     </div>
//   )
// }

// export default About






import React, { useEffect } from 'react'
import "./About.css"
import Card from "./Card.jsx"
import Mern from "../components/Mern.jpg"
import DSA from "../components/DSA.jpg"
import AOS from "aos"
import "aos/dist/aos.css"

function About() {

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div id='about'>
      <div className="leftabout" data-aos="fade-right" data-aos-offset="200" >
        <div className="cirlce-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>

        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li><span>NAME</span>: ASWATHY</li>
              <li><span>AGE</span>: 20 YEARS</li>
              <li><span>GENDER</span>: FEMALE</li>
              <li><span>LANGUAGE KNOWN</span>: MALAYALAM, ENGLISH</li>
            </ul>
          </div>

          <div className="education">
            <h1>Education</h1>
            <ul>
              <li><span>DEGREE</span>: BSC</li>
              <li><span>BRANCH</span>: COMPUTER SCIENCE</li>
              <li><span>CGPA</span>: 6.8</li>
            </ul>
          </div>

          <div className="skills">
            <h1>Skills</h1>
            <ul>
              <li>MERN STACK WEB DEVELOPER</li>
              <li>DSA</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="rightabout" data-aos="fade-left" data-aos-offset="400">
        <Card title="MERN STACK WEB DEVELOPER" image={Mern} />
        <Card title="DSA" image={DSA} />
      </div>

      <div className="details">

      </div>


    </div>


  );
}

export default About;
