import React from 'react'
import TopBar from '../Layout/TopBar'
import NavBar from './NavBar'

const Header = () => {
  return (
    <header className='border-b border-purple-300'>
      {/* Topbar */}
      <TopBar />
      {/* navbar */}
      <NavBar />
      {/* card */}
    </header>
  )
}

export default Header
