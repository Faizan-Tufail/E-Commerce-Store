import React, { useState,useContext, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
import { ShopContext } from '../../Context/ShopContext'

// Assests
import dropdown from '../Assests/nav_dropdown.png'
import logo from '../Assests/logo.png'
import cart_icon from '../Assests/cart_icon.png'

const Navbar = () => {
    const [menu,setMenu] = useState('shop')
    const {totalCartItems}= useContext(ShopContext);
    const menuRef = useRef();

    const dropdown_toggle = (e)=>{
      menuRef.current.classList.toggle('nav-menu-visible');
      e.target.classList.toggle('open');
    }

  return (
    <div className='navbar'>
    <div className='navbar-logo'>
        <img src={logo} alt="" />
        <p>SHOP<span className='ster'>STER</span></p>
    </div>

    <img className='menu-dropdown' onClick={dropdown_toggle} src={dropdown} alt="" />

    <ul ref={menuRef} className="menu">
        <li onClick={() => setMenu('shop')}><Link to='/' style={{textDecoration: 'none'}}>Shop</Link>  {menu==='shop' ? <hr/> : <></>} </li>
        <li onClick={() => setMenu('gents')}><Link to='/gents' style={{textDecoration: 'none'}}>Gents</Link> {menu==='gents' ? <hr/> : <></>}</li>
        <li onClick={() => setMenu('ladies')}><Link to='/ladies' style={{textDecoration: 'none'}}>Ladies</Link> {menu==='ladies' ? <hr/> : <></>}</li>
        <li onClick={() => setMenu('kids')}><Link to='/kids' style={{textDecoration: 'none'}}>Kids</Link> {menu==='kids' ? <hr/> : <></>}</li>
    </ul>

    <div className="login-cart">
        <button><Link to='/login' style={{textDecoration: 'none'}}>Login</Link></button>
        <Link to='/cart'><img src={cart_icon} alt="" /></Link>
        <div className="cart-count">{totalCartItems()}</div>
    </div>

    </div>
  )
}

export default Navbar
