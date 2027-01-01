import './Checkout.css'
import { useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/Navbar/Navbar'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'


library.add(fas, far, fab)

export function Checkout ({ cart, setCart }) {

  const navigate = useNavigate()

  const [ design, setDesign ] = useState(false)

  const changeLayout = () => {
    if (design) {
      setDesign(false)
    } else {
      setDesign(true)
    }
  }

  const increaseQuantity = (id) => {
  setCart(prevCart =>
    prevCart.map(item =>
      item.id === id
        ? {...item, quantity: item.quantity + 1}
        : item
    )
  )
}

const decreaseQuantity = (id) => {
  setCart(prevCart =>
    prevCart.map(item =>
      item.id === id
        ? {...item, quantity: Math.max(1, item.quantity - 1)}
        : item
    )
  )
}

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      return total + (item.price * item.quantity)
    }, 0)
  }

  const shippingFee = () => {
    return calculateTotal() * 0.005
  }

  const totalFee = () => {
    return calculateTotal() + shippingFee()
  }

  const removeFromCart = (id) => {
  setCart(prevCart =>
    prevCart.filter(item => item.id !== id)
  );
};

  return (
    <>
     <Navbar/>
    <div className='checkoutPage'>
      <div className='checkoutHeading'>
        <h1>Shopping Cart</h1>
        <button onClick={changeLayout} className='layoutBtn'>
          {design ? <FontAwesomeIcon icon="fa-solid fa-grip-vertical"/>:<FontAwesomeIcon icon="fa-solid fa-list-ul"/>  }
          </button>
      </div>

      <div className='cartContainer'>
        <div className='cartGrid'>
          {cart.map((item) => (
            <div className={design ? 'cartItem1' : 'cartItem2'} key={item.id}>

              <img src={item.image} alt={item.name}/>
              
              
              <div className={design ? 'cartDetails1' : 'cartDetails2'}>
                <h3>{item.name}</h3>
                <p className='itemPrice'>${item.price}</p>
                <div className='quantity'>
                   <button onClick={() => decreaseQuantity(item.id)} className='quantityBtn'>
                    <FontAwesomeIcon icon="fa-solid fa-minus"/>
                  </button>
                  <p className= 'itemQuantity'>Quantity: {item.quantity}</p>
                  <button onClick={() => increaseQuantity(item.id)} className='quantityBtn'>
                    <FontAwesomeIcon icon="fa-solid fa-plus"/>
                  </button>
                 <button className='delBtn' onClick={() => removeFromCart(item.id)}>
                <FontAwesomeIcon icon="fa-solid fa-trash" />
              </button>
                </div>
              </div>
            </div>
          ))}

        </div>
        <div className='totalPrice'>
          <h2>Order Summary</h2>
          <div className='summaryRow'>
            <p>Subtotal</p>
            <p>${calculateTotal()}</p>
          </div>
          <div className='summaryRow'>
            <p>Shipping</p>
            <p>${shippingFee()}</p>
          </div>
          <div className='summaryTotal'>
            <h3>Total</h3>
            <h3>${totalFee()}</h3>
          </div>

          <button className='checkoutBtn'>PROCEED TO CHECKOUT</button>

          <button className='continueBtn' onClick={() => navigate('/home')}>CONTINUE SHOPPING</button>

        </div>
      </div>

    </div>
    </>
    
  )
}