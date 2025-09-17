import React from 'react'
import '../Footer/Footer.css'
import footer_logo from '../Assests/logo_big.png'
import ig_icon from '../Assests/instagram_icon.png'
import pinterest from '../Assests/pintester_icon.png'
import whatsapp_icon from '../Assests/whatsapp_icon.png'
const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt="" />
        <p>SHOP<span className='ster'>STER</span></p>
      </div>

         <ul className="footer-links">
            <li>Company</li>
            <li>Products</li>
            <li>Offices</li>
            <li>About</li>
            <li>Contact</li>
         </ul>

         <div className="footer-social-icons">

            <div className="footer-icons-container">
                <img src={ig_icon} alt="" />
            </div>

            <div className="footer-icons-container">
                <img src={pinterest} alt="" />
            </div>

            <div className="footer-icons-container">
                <img src={whatsapp_icon} alt="" />
            </div>

         </div>

      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2025 - All Right Reserved</p>
      </div>

    </div>
  )
}

export default Footer
