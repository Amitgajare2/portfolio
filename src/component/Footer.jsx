import React from 'react'
import '../assets/css/Footer.css';

function Footer() {
  return (
    <>
    <div className="footer-box">
        <div className="footer-head">
            <h1>Contact</h1>
        </div>
        <div className="footer-list">
            <ul>
                <li><a href = "mailto: amitgajre7083@gmail.com">Mail</a></li>
                <li><a href="https://in.linkedin.com/in/amit-gajare-359139290?trk=people-guest_people_search-card" target="_blank" rel="noopener noreferrer">Linkedin</a></li>
                <li><a href="https://twitter.com/AmitGajare4" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                <li><a href="https://www.instagram.com/amitgajare_/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
        </div>
        <div className="footer-credit">
            <p>Made by Amit Gajare</p>
        </div>
    </div>
    </>
  )
}

export default Footer;