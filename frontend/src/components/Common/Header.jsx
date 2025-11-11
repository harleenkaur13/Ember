import React from 'react'
import Topbar from '../Layout/Topbar'
import Navbar from './Navbar'
import CartDrawer from '../Layout/CartDrawer'

const Header = () => {
  return (
    <div className='border-b border-gray-300'>
        {/* Topbar */}
        <Topbar/>
        {/* Navbar */}
        <Navbar/>
        {/* Cart drawer */}
    </div>
  )
}

export default Header