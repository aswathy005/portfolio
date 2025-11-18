import React from 'react'
import "./Contact.css"
import contact from "../components/contact.png"


function Contact() {
  return (
    <div id='contacts'>
      <div className="leftcontact">
        <img src={contact} alt="" />
      </div>

      <div className="rightcontact">
        <form action="https://formspree.io/f/mgvrpkln" method='post'>
          <input name='Username' type="text" placeholder='Name' />
          <input name='Email' type="email" placeholder='Email' />
          <textarea name="messge" id="textarea" placeholder='message'></textarea>
          <input type="submit" id='btn'  value="Submit"/>
        </form>

      </div>

    </div>
  )
}

export default Contact