import React from 'react'
import { Link } from 'react-scroll'
import "./Footer.css"
import email from "./iconsimg/email.png"
import github from "./iconsimg/github.png"
import linkedin from "./iconsimg/linkedin.png"


function Footer() {
    return (
        <div>
            <footer className="foot-container">
                <div className='icons'>
                    <p>© 2025 Aswathy. All rights reserved.</p>

            

               
                    <img src={email} alt="email" id='email' />
                    <img src={github} alt="Github" />
                    <img src={linkedin} alt="LinkedIn" />
                </div>


            </footer>

        </div>
    )
}

export default Footer