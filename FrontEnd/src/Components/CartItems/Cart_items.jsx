import React, { useContext } from "react";
import "../CartItems/Cart_items.css";
import { ShopContext } from "../../Context/ShopContext.jsx";
import remove_icon from "../Assests/cart_cross_icon.png";

const Cart_items = () => {
  const {all_product,cartItems,removeFromCart,totalCartAmount } = useContext(ShopContext);
  return (
    <div className="cart-items">
      <div className="format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      <hr />

      {all_product.map((e) => {
        if (cartItems[e.id]>0) 
        {
          return <div>
                    <div className="format format-main">
                        <img src={e.image} alt="" className="product-icon" />
                        <p>{e.name}</p>
                        <p>${e.new_price}</p>
                        <button className="cartitem-quantity">{cartItems[e.id]}</button>
                        <p>${e.new_price*cartItems[e.id]}</p>
                        <img src={remove_icon} alt="" onClick={()=>{removeFromCart(e.id)}} className="remove-icon"/>
                    </div>
              <hr />
            </div>
        }

        return null
      })}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals:</h1>
          <div>
            <div className="total-item">
              <p>SubTotal:</p>
              <p>${totalCartAmount()}</p>
            </div>

            <hr/>

            <div className="total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />

            <div className="total-item">
              <h3>Total</h3>
              <h3>${totalCartAmount()}</h3>
            </div>
          </div>

          <button>PROCEED TO CHECKOUT</button>
        </div>

        <div className="promo-code">
          <p>If you have promo code, Enter it here</p>

          <div className="promo-box">
            <input type="text" placeholder="Promo Code"/>
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart_items;
