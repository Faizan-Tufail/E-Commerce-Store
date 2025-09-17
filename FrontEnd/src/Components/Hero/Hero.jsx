import React from 'react'
import './Hero.css'
import hand_icon from '../Assests/hand_icon.png'
import arrow from '../Assests/arrow.png'
import hero_img from '../Assests/hero_image.png'

const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
            <h2>NEW ARRIVAL ONLY</h2>
            <div className="hand-icon">
                <p>new</p>
                <img src={hand_icon} alt="" />
            </div>
            <p>collections</p>
            <p className='everyonr'>for everyone</p>
        <div className="latest-btn">
            <div>Latest Collection</div>
            <img src={arrow} alt="" />
        </div>
      </div>

      <div className="hero-right">
        <img src={hero_img} alt="" />
      </div>
    </div>
  )
}

export default Hero
