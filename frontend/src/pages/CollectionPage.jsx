import React, { useEffect, useRef, useState } from 'react'
import {FaFilter} from 'react-icons/fa'
import FilterSideBar from '../components/Products/FilterSideBar'
import SortOptions from '../components/Products/SortOptions';
import ProductGrid from '../components/Products/ProductGrid';

const CollectionPage = () => {

  const [products, setProducts] = useState([]);
  const sideBarRef = useRef(null);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);

  // function to toggle sidebar menu
  const toggleSideBar = () => {
    setIsSideBarOpen(!isSideBarOpen);
  }

  const handleClickOutside = (e) => {
    // close the side bar if clicked outside
    if(sideBarRef.current && !sideBarRef.current.contains(e.target)) {
      setIsSideBarOpen(false);
    }
  };

  useEffect(() => {
    // to make sure the toggle closes if the user cliks outside
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.addEventListener("mousedown", handleClickOutside);
    };

    // clean event listener
    document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // to populate the products
  useEffect(() => {
    // to simulate the fetching of products
    setTimeout(() => {
      const fetchProducts = [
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
        
      ]; setProducts(fetchProducts);
    }, 1000);
  }, [])

  return (
    <div className='flex flex-col lg:flex-row'>
      {/* Mobile filter button */}
      <button onClick={toggleSideBar} className="lg:hidden border p-2 flex justify-center items-center">
        <FaFilter className='mr-2' /> Filters
      </button>

      {/* Filter side bar */}
      <div ref={sideBarRef} className={`${isSideBarOpen ? "translate-x-0" : "-translate-x-full"}
      fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform
      duration-300 lg:static lg:translate-x-0`}>
        <FilterSideBar />
      </div>
      <div className="flex-row p-4">
        <h2 className="text-2xl uppercase mb-4">Our Stock</h2>

        {/* sort options */}
        <SortOptions />

        {/* Product Grid */}
        <ProductGrid products={products} />
      </div>
    </div>
  )
}

export default CollectionPage
