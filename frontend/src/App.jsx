import './App.css'
import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { Login } from './Pages/Login/Login'
import { Signup } from './Pages/Signup/Signup'
import { Checkout } from './Pages/Checkout/Checkout'
import { Home } from './Pages/Home'

function App () {
 const [active, setActive] = useState(true);
 const [cart, setCart] = useState([])

  return (
    <>
    <Routes>
      <Route path='/' element={<Signup active={active} setActive={setActive}/>}/>
      <Route path='login' element={<Login active={active} setActive={setActive}/>}/>
      <Route path='home' element={<Home cart={cart} setCart={setCart}/>}/>
      <Route path='checkout' element={<Checkout cart={cart} setCart={setCart}/>}/> 
    </Routes>
    </>
  )
}
  
export default App
