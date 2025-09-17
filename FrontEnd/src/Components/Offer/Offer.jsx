import React from 'react'
import '../Offer/Offer.css'
import exclusive from '../Assests/exclusive_image.png'

const Offer = () => {
  return (
    <div className='offers'>
    <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offer For You</h1>
        <p>ONLY ON SHOPSTER </p>
        <button>Check Now</button>
    </div>

    <div className="offers-right">
        <img src={exclusive} alt="" />
    </div>
      
    </div>
  )
}

export default Offer
