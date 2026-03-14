import React from 'react'
import slide1 from '../../assets/slide1.png';
import { Link } from 'react-router-dom';


const Hero = () => {
  return (
    <section className='relative'>
      <img src={slide1} alt="Materiel Informatique" className='w-full has-[400px] md:has-[600px] lg:has-[750px] object-cover:' />
      <div className='absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center'>
        <div className='text-center text-white p-6'>
          <h1 className='text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4'>
            Your printer
            <br />
            is waiting for you
          </h1>
          <p className='text-sm tracking-tighter md:text-lg mb-6'>
              Explore our IT products with fast nation wide shipping
            </p>
            <Link to="#" className='bg-white text-gray-950 px-6 py-2 rounded-sm text-lg'>
              Shop Now
            </Link>
        </div>
      </div>

    </section>
  );
};

export default Hero
