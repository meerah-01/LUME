import './Sidebar.css'
import { HashLink } from 'react-router-hash-link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

export function Sidebar({isOpen, setIsOpen}) {
  return (
    <>
     <div className={`sidebar ${isOpen ? 'active' : ''}`}>
      <button onClick={() => setIsOpen(false)} className='close'>
      <FontAwesomeIcon icon="fa-solid fa-x"/>
      </button>
      <div className='sidebarLinks'>
        <p><HashLink smooth to="/home" className='navlink'>Home</HashLink></p>
        <p><HashLink smooth to="/home#about" className='navlink'>About</HashLink></p>
        <p><HashLink smooth to="/home#products" className='navlink'>Products</HashLink></p>
        <p><HashLink smooth to="/home#footer" className='navlink'>Contact Us</HashLink></p>
      </div>
     </div>
    </>
  )
}
