import './Navbar.css'
import { Sidebar } from '../Sidebar/Sidebar'
import { useNavigate } from 'react-router-dom'
import { HashLink } from 'react-router-hash-link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { useState } from 'react'

library.add(fas, far, fab)

export function Navbar ({count}) {
  const [isOpen, setIsOpen] = useState(false)

  const navigate = useNavigate()
  
  return (
     <>
       <nav className="nav">
        <div className='icon'>
         <h1>LUME</h1>
        </div>
        <div className='links'>
          <ul className="nav-links">
            <HashLink smooth to="/home" className='navlink'> Home </HashLink>
            <HashLink smooth to="/home#about" className='navlink'> About </HashLink>
            <HashLink smooth to="/home#products" className='navlink'> Products </HashLink>
            <HashLink smooth to="/home#footer" className='navlink'> Contact Us </HashLink>
          </ul>
          <button onClick={() => setIsOpen(true)}>
            <FontAwesomeIcon icon="fa-solid fa-bars" className='hamburger'/>
          </button>
          <div className='cart'>
            <p className='increment'>{count}</p>
             <button className='cartBtn'
             onClick={() => navigate('/checkout')}><FontAwesomeIcon icon="fa-solid fa-cart-shopping" />
          </button>
          </div>
        </div>
       </nav>

       <Sidebar isOpen={isOpen} setIsOpen={setIsOpen}/>
     </>
  )
}
