import React from 'react'
import slide2 from '../../assets/slide2.jpg';
import slide1 from '../../assets/slide1.png';
import { Link } from 'react-router-dom';

const GenderCollectionSection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>
      <div className=' container mx-auto flex flex-col md:flex-row gap-8'>
        
        {/* canon facebook ad */}
        <div className='relative flex-1'>
          <img src={slide1} alt="Canon Facebook ad" 
          className='w-full h-[400px] object-cover'/>
          <div className='absolute bottom-8 left-8 bg-white bg-opacity-90 p-4'>
            <h2 className='text-2xl font-bold text-gray-800 mb-3'>
              Canon Printer Ad
            </h2>
            <Link to="/collections/all?gender=Women"
            className='text-gray-900 underline'>
              Shop Now
            </Link>
          </div>
        </div>
        {/* Hp collections */}
        <div className='relative flex-1'>
          <img src={slide2} alt="HP printers Facebook ad" 
          className='w-full h-[400px] object-cover'/>
          <div className='absolute bottom-8 left-8 bg-white bg-opacity-90 p-4'>
            <h2 className='text-2xl font-bold text-gray-800 mb-3'>
              HP Printer Ad
            </h2>
            <Link to="/collections/all?gender=Men"
            className='text-gray-900 underline'>
              Shop Now
            </Link>
          </div>
        </div>

      </div>
    </section>
  )
}

export default GenderCollectionSection
