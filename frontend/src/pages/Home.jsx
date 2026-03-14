import React from 'react'
import Hero from '../components/Layout/Hero'
import GenderCollectionSection from '../components/Products/GenderCollectionSection'
import NewArrivals from '../components/Products/NewArrivals'
import ProductDetails from '../components/Products/ProductDetails'
import ProductGrid from '../components/Products/ProductGrid'
import FeaturedCollection from '../components/Products/FeaturedCollection'
import FeaturesSection from '../components/Products/FeaturesSection'

const placeholderProducts = [
  {
    _id: 6,
    name: "Product 6",
    price: 100,
    images: [{url: "https://picsum.photos/500/500?random=16"}]
  },
  {
    _id: 7,
    name: "Product 7",
    price: 100,
    images: [{url: "https://picsum.photos/500/500?random=17"}]
  },
  {
    _id: 8,
    name: "Product 8",
    price: 100,
    images: [{url: "https://picsum.photos/500/500?random=18"}]
  },
  {
    _id: 9,
    name: "Product 9",
    price: 100,
    images: [{url: "https://picsum.photos/500/500?random=19"}]
  },
  {
    _id: 10,
    name: "Product 10",
    price: 100,
    images: [{url: "https://picsum.photos/500/500?random=20"}]
  },
  
  {
    _id: 11,
    name: "Product 10",
    price: 100,
    images: [{url: "https://picsum.photos/500/500?random=21"}]
  },
  
  {
    _id: 12,
    name: "Product 10",
    price: 100,
    images: [{url: "https://picsum.photos/500/500?random=22"}]
  },
  
  {
    _id: 13,
    name: "Product 10",
    price: 100,
    images: [{url: "https://picsum.photos/500/500?random=23"}]
  },
];

const Home = () => {
  return (
    <div>
      <Hero />
      <GenderCollectionSection />
      <NewArrivals />
      
      {/* best seller sections */}
      <h2 className='text-3xl text-center font-bold mb-4'>Best Seller</h2>
      <ProductDetails />
      
      <div className="container mx-auto">
        <h2 className="text-2xl text-center font-bold mb-4">
          Other Gadgets
        </h2>
        <ProductGrid products={placeholderProducts} />
      </div>
      <FeaturedCollection />
      <FeaturesSection />
    </div>
  );
};

export default Home
