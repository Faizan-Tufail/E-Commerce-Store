import React, { useContext } from 'react'
import '../ProductDisplay/ProductDisplay.css'
import star_icon from '../Assests/star_icon.png'
import star_dull_icon from '../Assests/star_dull_icon.png'
import { ShopContext } from '../../Context/ShopContext'

const ProductDisplay = (props) => {
        const {product} = props;
       const {addToCart}= useContext(ShopContext)

  return (
    <div className='product-display'>
        <div className="display-left">
            <div className="img-list">
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
            </div>

            <div className="display-img">
                <img src={product.image} alt=""  className='display-main-img'/>
            </div>
        </div>

        <div className="display-right">
            <h1>{product.name}</h1>
            <div className='display-right-stars'>
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_dull_icon} alt="" />
                <p>(144)</p>
            </div>

            <div className="right-prices">
                <div className="right-price-new-price">${product.new_price}</div>
                <div className="right-price-old-price">${product.old_price}</div>
            </div>

            <div className="description">
                A light weight knitted, pull over shirt,close-fitting & with a round neckline & short sleeves, worn as an undershirt or outer garment.
            </div>

            <div className="size">
                <h1> Select Size</h1>
                <div className="sizes">
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
            </div>

            <button onClick={()=>{addToCart(product.id)} }>Add To Cart</button>
            <p className='category'>
                <span>Category:</span> Women, T-Shirt Crop Top
            </p>

            <p className="category">
                <span>Tags:</span> Modern,Latest
            </p>
        </div>
    </div>
  )
}

export default ProductDisplay
