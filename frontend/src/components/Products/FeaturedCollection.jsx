import React from 'react'
import { Link } from 'react-router-dom'
import featured from '../../assets/featured.webp'

const FeaturedCollection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>
        <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center 
        bg-gray-50 rounded-3xl">
            {/* Left content */}
            <div className="lg:w-1/2 p-8 text-center lg:text-left">
                <h2 className="text-lg font-semibold text-gray-700 mb-2">Comfort and Style</h2>
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">Made for everyday life</h2>
                <p className="text-lg text-gray-600 mb-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Delectus totam molestias minima odit nesciunt odio quas vel praesentium at. Et eum laudantium, dignissimos veritatis neque asperiores! Soluta, illo consequuntur! In?</p>
                <Link to="/collections/>all" className='bg-black text-white px-6 py-4 
                rounded-lg text-lg hover:bg-purple-700 hover:font-bold'>Shop Now</Link>
            </div>

            {/* Right content */}
            <div className="lg:w-1/2">
                <img src={featured} alt="Featured collection" 
                className='w-full h-full object-cover lg:rounded-tr-3xl lg:rounded-br-3xl' />
            </div>
        </div>
    </section>
  )
}

export default FeaturedCollection
