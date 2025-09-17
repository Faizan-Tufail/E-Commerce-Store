import React from 'react'
import '../Item/Item.css'
import { Link } from 'react-router-dom'

const Item = (item) => {
  return (
    <div className='item'>

    {/* When the user click on the image it directly routes it to the Product page and Display it on the top. (window.scrollTo(0,0) ka matlab ye ha k x or y direction may 0 margin screen(window) k according place krdo) */}

      <Link to={`/product/${item.id}`}><img onClick={window.scrollTo(0,0)} src={item.image} alt="" /></Link>
      <p>{item.name}</p>

      <div className="item-prices">    
            <div className="new-price">
                {item.new_price} Rs
            </div>

            <div className="old-price">
                {item.old_price} Rs
            </div>
      </div>

    </div>
  )
}

export default Item
