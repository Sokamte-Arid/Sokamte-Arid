import React from 'react'
import { Link } from 'react-router-dom'
import {TbBrandMeta} from 'react-icons/tb'
import { IoLogoFacebook, IoLogoInstagram } from 'react-icons/io'
import { RiFacebookCircleLine, RiFacebookLine, RiTwitterXLine } from 'react-icons/ri'
import {FiPhoneCall} from 'react-icons/fi'



const Footer = () => {
  return (
    <footer className='border-t py-12'>
        <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0'>
            <div>
              <h3 className='text-lg text-gray-800 mb-4'>Newsletter</h3>
              <p className='text-gray-500 mb-4'>Be the first to hear about new products, exclusive events and online offers.</p>
              <p className='font-medium text-sm text-gray-600 mb-6'>Sign up and get 10% off your first Order.</p>

              {/* Newsletter form */}
              <form className='flex'>
                  <input
                      type="email"
                      placeholder='Enter your Email' 
                      className='p-3 w-full text-sm border-t border-l border-b border-purple-300 rounded-l-md
                      focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all' 
                      required/>
                      <button type='submit' className='bg-black text-white px-5 py-3 text-sm rounded-r-md hover:bg-purple-700 transition-all'>Subscribe</button>
              </form>
            </div>

            {/* Shop list */}
            <div>
              <h3 className='text-lg text-gray-800 mb-4'> Shop</h3>
              <ul className='space-y-2 text-gray-600'>
                <li>
                  <Link to="#" className='hover:text-purple-500 transition-colors'>Canon Printer</Link>
                </li>
                <li>
                  <Link to="#" className='hover:text-purple-500 transition-colors'>HP Printer</Link>
                </li>
                <li>
                  <Link to="#" className='hover:text-purple-500 transition-colors'>Consumables</Link>
                </li>
                <li>
                  <Link to="#" className='hover:text-purple-500 transition-colors'>Others</Link>
                </li>
              </ul>
            </div>

            {/* support links */}
            <div>
              <h3 className='text-lg text-gray-800 mb-4'> Support</h3>
              <ul className='space-y-2 text-gray-600'>
                <li>
                  <Link to="#" className='hover:text-purple-500 transition-colors'>Contact Us</Link>
                </li>
                <li>
                  <Link to="#" className='hover:text-purple-500 transition-colors'>About Us</Link>
                </li>
                <li>
                  <Link to="#" className='hover:text-purple-500 transition-colors'>FAQs</Link>
                </li>
                <li>
                  <Link to="#" className='hover:text-purple-500 transition-colors'>Features</Link>
                </li>
              </ul>
            </div>

            {/* Follow us section */}
            <div>
              <h3 className='text-lg text-gray-800 mb-4'>Follow us</h3>
              <div className="flex items-center space-x-4 mb-6">
                <a href="https://facebook.com" target='_blank' rel='KM Com' className='hover:text-purple-500'>
                  <TbBrandMeta className='h-5 w-5'/>
                </a>
                <a href="https://facebook.com" target='_blank' rel='KM Com' className='hover:text-purple-500'>
                  <RiFacebookLine className='h-5 w-5'/>
                </a>
                <a href="https://facebook.com" target='_blank' rel='KM Com' className='hover:text-purple-500'>
                  <IoLogoInstagram className='h-5 w-5'/>
                </a>
                <a href="https://facebook.com" target='_blank' rel='KM Com' className='hover:text-purple-500'>
                  <RiTwitterXLine className='h-4 w-4'/>
                </a>
              </div>
              <p className='text-gray-500'>Call Us</p>
              <p>
                <FiPhoneCall className='inline-block mr-2' /> +237 683 174 015
              </p>
            </div>
        </div>

        {/* footer bottom */}
        <div className='container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6'>
          <p className='text-gray-500 text-sm tracking-tighter text-center'>
          © 2025, CompileTab, All Rights Reserved
          </p>
        </div>
    </footer>
  )
}

export default Footer