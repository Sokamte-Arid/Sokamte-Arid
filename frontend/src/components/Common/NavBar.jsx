import React from 'react'
import { Link } from 'react-router-dom'
import {HiOutlineUser, HiOutlineShoppingBag, HiBars3BottomRight} from 'react-icons/hi2'
import {IoMdClose} from 'react-icons/io'
import SearchBar from './SearchBar'
import CartDrawer from '../Layout/CartDrawer'
import logo from '../../assets/logo.png/'
// import NavDrawer from '../Layout/NavDrawer'
import CartContents from "../Cart/CartContents";





import { useState } from "react";


const NavBar = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [navDrawerOpen, setNavDrawerOpen] = useState(false);
    
    const toggleNavDrawer = () => {
        setNavDrawerOpen(!navDrawerOpen);
    };
    

    const toggleCartDrawer = () => {
        setDrawerOpen(!drawerOpen);
    };
  return (
    <>
     <nav className='container mx-auto flex items-center justify-between px-4 py-6'>
        {/* Left-Logo */}
        <div>
            <Link to="/" className="flex items-center gap-2 text-1.7xl font-medium">
                <img src={logo} alt="KM-Com logo" className="w-8 h-8" />
                <span className='font-bold'><span className='text-purple-800'>KM</span>-Com</span>
            </Link>
        </div>

        {/* Center Navigation link */}
        <div className='hidden md:flex space-x-6 '>
            <Link to="/collections/all" className="relative inline-block text-gray-700 hover:text-purple-700 text-sm font-medium uppercase
            after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-purple-700
            after:transition-all after:duration-300 hover:after:w-full hover:font-bold">
                Menu
            </Link>
            <Link to="#" className="relative inline-block text-gray-700 hover:text-purple-700 text-sm font-medium uppercase
            after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-purple-700
            after:transition-all after:duration-300 hover:after:w-full hover:font-bold">
                Canon Printers
            </Link>
            <Link to="#" className="relative inline-block text-gray-700 hover:text-purple-700 text-sm font-medium uppercase
            after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-purple-700
            after:transition-all after:duration-300 hover:after:w-full hover:font-bold">
                HP Printers
            </Link>
            <Link to="#" className="relative inline-block text-gray-700 hover:text-purple-700 text-sm font-medium uppercase
            after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-purple-700
            after:transition-all after:duration-300 hover:after:w-full hover:font-bold">
                Consumables
            </Link>
            <Link to="#" className="relative inline-block text-gray-700 hover:text-purple-700 text-sm font-medium uppercase
            after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-purple-700
            after:transition-all after:duration-300 hover:after:w-full hover:font-bold">
                Others
            </Link>
        </div>

        {/* Right Icons */}
        <div className='flex items-center space-x-4'>
            <Link to="/admin" className='block bg-black px-2 rounded text-sm text-white'>Admin</Link>
            <Link to="/Profile" className='hover:text-black'>
                <HiOutlineUser className='w-6 text-gray-700' />
            </Link>

            {/* cart icon */}
            <button onClick={toggleCartDrawer}
            className='relative hover:text-black'>
                <HiOutlineShoppingBag className='h-6 w-6 text-gray-700' />
                <span className='absolute -top-1 bg-purple-700 text-white text-xs rounded-full px-2 py-0.5'>4</span>
            </button>

            {/* Search icon */}
            <div className='overflow-hidden'>
             <SearchBar />
            </div>

            <button onClick={toggleNavDrawer} className='md:hidden'>
                <HiBars3BottomRight className='h-6 w-6 text-gray-700' />
            </button>
        </div>
    </nav> 
    <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />


    {/* Mobile Navigation */}
    <div className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform
        transition-transform duration-300 z-50 ${
            navDrawerOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <div className='flex justify-end p-4'>
                    <button onClick={toggleNavDrawer}>
                        <IoMdClose className='h-6 w-6 text-gray-600'/>
                    </button>
                </div>
                <div className='p-4'>
                    <h2 className='text-xl font-semibold mb-4'> Menu</h2>
                    <nav className='space-y-3'>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-gray-600 hover:text-purple-700 hover:font-bold'>
                            CANON PRINTERS
                        </Link>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-gray-600 hover:text-purple-700 hover:font-bold'>
                            HP PRINTERS
                        </Link>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-gray-600 hover:text-purple-700 hover:font-bold'>
                            CONSUMABLES
                        </Link>
                        <Link to="#" onClick={toggleNavDrawer} className='block text-gray-600 hover:text-purple-700 hover:font-bold'>
                            OTHERS
                        </Link>
                    </nav>
                </div>
            </div>
    </>
  );
};

export default NavBar;
