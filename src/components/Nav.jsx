import React from 'react'
import "./Nav.css"
import { Link } from "react-scroll"

function Nav() {
    // const menu = useRef()
    // const mobile = useRef()



    return (
        <nav>
            <h1>PORTFOLIO</h1>
            <ul className='desktopmenu'>
                <Link to="home" activeClass='active' smooth={true} duration={500} spy={true}><li>Home</li></Link>
                <Link to="about" activeClass='active' smooth={true} duration={500} spy={true}><li>About</li></Link>
                <Link to="projects" activeClass='active' smooth={true} duration={500} spy={true}> <li>Projects</li></Link>
                <Link to="contacts" activeClass='active' spy={true} smooth={true} duration={500} ><li>Contact</li></Link>

            </ul>
            {/* <div className="hamburger" ref={menu} onClick={() => {
                mobile.current.classList.toggle("activemobile")
            }}>
                <div className="ham"></div>
                <div className="ham"></div>
                <div className="ham"></div>
            </div>

            <ul className='mobilemenu' ref={mobile}>
                <Link to="home" activeClass='active' smooth={true} duration={500} spy={true}><li>Home</li></Link>
                <Link to="about" activeClass='active' smooth={true} duration={500} spy={true}><li>About</li></Link>
                <Link to="projects" activeClass='active' smooth={true} duration={500} spy={true}> <li>Projects</li></Link>
                <Link to="contacts" activeClass='active' spy={true} smooth={true} duration={500} ><li>Contact</li></Link>

            </ul> */}

        </nav>
    )
}

export default Nav