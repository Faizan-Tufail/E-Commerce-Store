import React,{createContext, useState} from "react";
import all_product from '../Components/Assests/all_product.js';

export const ShopContext = createContext(null);

const getDefaultCart = ()=>{
    let cart = {}
    for (let i = 0; i < all_product.length +1; i++) {
        cart[i] = 0;
    }
    return cart;
}
const ShopContextProvider = (props)=>{
    const [cartItems,setCartItems] = useState(getDefaultCart())
    
    const addToCart =(itemId) =>{
        setCartItems((prev) =>({...prev, [itemId]: prev[itemId]+1}))
    }
    
    const removeFromCart =(itemId) =>{
        setCartItems((prev) =>({...prev, [itemId]: prev[itemId]-1}))
    }

    const totalCartAmount =()=>{
        let totalAmount = 0;
        for (const item in cartItems) 
            {
                if (cartItems[item]>0) 
                {
                    let itm = all_product.find((product)=>product.id===Number(item));
                    totalAmount += itm.new_price * cartItems[item];
                }
            }
            return totalAmount;
    }

    const totalCartItems = ()=>{
        let totalItem = 0;
        for (let item in cartItems) {
            if (cartItems[item]>0) 
                {
                    totalItem  += cartItems[item];
                }
        }
        return totalItem
    }
    
    const ContextValue = {totalCartAmount,all_product,cartItems,addToCart,removeFromCart,totalCartItems}
    return (
    <ShopContext.Provider value={ContextValue}>
        {props.children}
    </ShopContext.Provider>
)
}


export default ShopContextProvider