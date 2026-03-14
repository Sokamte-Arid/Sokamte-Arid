import React from 'react'
import {TbBrandMeta} from "react-icons/tb";
import {IoLogoInstagram} from "react-icons/io"

const TopBar = () => {
  return (
    <div className='bg-purple-800 text-white'>
      <div className='container mx-auto flex justify-between items-center py-3 px-4'>
        <div className='hidden md:flex items-center space-x-4'>
            <a href="#" className="hover:text-gray-300">
                <TbBrandMeta className="h-6 w-6" />
            </a>
            <a href="#" className="hover:text-gray-300">
                <IoLogoInstagram className="h-6 w-6" />
            </a>
            {/* <a href="#" className="hover:text-gray-300"><TbBrandMeta className="h-6 w-6" /></a> */}
        </div>

        <div className='text-xl text-center flex-grow'>
            <span>We ship all over Cameroon - Fast and reliable shipping!</span>
        </div>
        
        <div className='text-xl hidden md:block'>
            <a href="tel: +237683174015" className='hover:text-gray-300'>
                (+237) 683 174 015
            </a>
        </div>
      </div>
    </div>
  )
}

export default TopBar
