import { Hero } from "./Hero/Hero"
import { About } from "./About/About"
import { Product } from "./Product/Product"
import { Footer } from "./Footer/Footer"
import { Navbar } from "../components/Navbar/Navbar"
import { useEffect } from "react"



export function Home ({cart, setCart}) {
   
   useEffect(() => {
  console.log(cart)
}, [cart])

  return (
    <>
    <Navbar count={cart.reduce((total, item) => total + item.quantity, 0)}/>
    <Hero/>
    <About/>
    <Product setCart={setCart}/>
    <Footer/>
    </>
  )
}