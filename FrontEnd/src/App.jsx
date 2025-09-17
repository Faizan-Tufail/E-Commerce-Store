import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import {BrowserRouter,Routes,Route} from 'react-router-dom'

// Pages
import Shop from './Pages/Shop'
import ShopCategory from './Pages/ShopCategory'
import LoginSignup from './Pages/LoginSignUp'
import Product from './Pages/Product'
import Cart from './Pages/Cart'

import men_banner from "./Components/Assests/banner_mens.png"
import women_banner from "./Components/Assests/banner_women.png"
import kids_banner from "./Components/Assests/banner_kids.png"
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='/' element={<Shop/>}/>    
          <Route path='/gents' element={<ShopCategory category='men' banner={men_banner}/>}/> 
          <Route path='/ladies' element={<ShopCategory category='women' banner={women_banner}/>}/> 
          <Route path='/kids' element={<ShopCategory category='kid' banner={kids_banner}/>}/>
          <Route path='/product' element={<Product/>}/>
          <Route path='/product/:id' element={<Product/>}/>       
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/login' element={<LoginSignup/>}/>                   
        </Routes>
      </BrowserRouter>
      <Footer/>
    </div>
  )
}

export default App
