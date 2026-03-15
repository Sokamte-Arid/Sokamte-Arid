import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import {FiChevronLeft, FiChevronRight} from 'react-icons/fi'

const NewArrivals = () => {

    const scrollRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false); 
    // isDraggingto check is the container can be scrolled

    const [startX, setStartX] = useState(0);
    // the starting of the x axis where user graps and scrolls the container

    const [scrollLeft, setScrollLeft]=useState(false);
    // this is the initial position of the scroller of the container

    const [canScrollRight, setCanScrollRight] = useState(true);
    // to determine if the container can be scrolled to the right

    const [canScrollLeft, setCanScrollLeft] = useState(false);



    const newArrivals= [
        // these are the various products that will appear in the scroll bar menu
        {
            _id: "1",
            name: "Canon G2410",
            price: 120000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=1",
                    altText: "Canon G2410",
                },
            ],
        },
        {
            _id: "2",
            name: "Canon G3410",
            price: 125000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=2",
                    altText: "Canon G3410",
                },
            ],
        },
        {
            _id: "3",
            name: "Canon G2430",
            price: 115000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=3",
                    altText: "Canon G2430",
                },
            ],
        },
        {
            _id: "4",
            name: "Canon G3430",
            price: 130000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=4",
                    altText: "Canon G3430",
                },
            ],
        },
        {
            _id: "5",
            name: "Canon G3470",
            price: 150000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=5",
                    altText: "Canon G3470",
                },
            ],
        },
        {
            _id: "6",
            name: "HP 2720",
            price: 35000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=6",
                    altText: "HP 2720",
                },
            ],
        },
        {
            _id: "7",
            name: "HP 6022E",
            price: 50000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=7",
                    altText: "HP 6022E",
                },
            ],
        },
        {
            _id: "8",
            name: "HP 8023",
            price: 130000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=8",
                    altText: "HP 8023",
                },
            ],
        },
        {
            _id: "9",
            name: "HP 581",
            price: 120000,
            images: [
                {
                    url: "https://picsum.photos/500/500?random=9",
                    altText: "HP 581",
                },
            ],
        },
    ];

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
    };

    const handleMouseMove = (e) => {
        if(!isDragging) return;
        const X = e.pageX - scrollRef.current.offsetleft
        const walk = X - startX
        scrollRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUpOrLeave = () => {
        setIsDragging(false);

    }

    const scroll = (direction) =>{
        const scrollAmount = direction === "left" ? -300 : 300;
        scrollRef.current.scrollBy({left: scrollAmount, behavior: "smooth"});
    }

    // update scroll buttons
    const updateScrollButtons = () =>{
        // here we are defining the container
        const container = scrollRef.current;

        if (container){
            const leftScroll = container.scrollLeft;
            const rightScrollable = container.scrollWidth > leftScroll + container.clientWidth;

            // to enable or disablle left btn
            setCanScrollLeft(leftScroll > 0);
            setCanScrollRight(rightScrollable > 0)
        }
    };
    
    useEffect(() => {
        const container = scrollRef.current;
        if(container) {
            container.addEventListener("scroll", updateScrollButtons);
            updateScrollButtons();
            return () => container.removeEventListener("scroll", updateScrollButtons)
        } 
    }, []);

  return (
    <section className='py-16 px-4 lg:px-0'>
        <div className='container mx-auto text-center mb-10 relative'>
            <h2 className='text-3xl font-bold mb-4'>Explore new arrivals</h2>
            <p className='text-lg text-gray-600 mb-8'>
                Discover our latest products in terms of durable but less expensive printers
            </p>

            {/* scroll button */}
            <div className='absolute right-0 bottom-[-30px] flex space-x-2'>
                <button onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className={`p-2 rounded border ${canScrollLeft ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
                    <FiChevronLeft className='text-2xl'/>
                </button>
                <button onClick = {() => scroll("right")} 
                disabled={!canScrollRight}
                className={`p-2 rounded border ${canScrollRight ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
                    <FiChevronRight className='text-2xl'/>
                </button>
            </div>
        </div>

        {/* scrollable content */}
        <div ref={scrollRef} 
        className={`container mx-auto flex space-x-6 overflow-x-auto no-scrollbar relative ${
            isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        // with this event we can determine whether the user will drag using the container
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}>
            {newArrivals.map((product) => (
                <div key={(product._id)} className='min-w-[100%] sm:min-w-[40%] lg:min-w-[20%] relative'>
                    <img src={product.images[0]?.url} alt={product.images[0]?.altText || product.name} 
                    className='w-full object-cover rounded-lg'
                    draggable="false"/>
                    <div className='absolute bottom-0 left-0 right-0 bg-opacity-50 backdrop-blur-md text-white p-4 rounded-b-lg'>
                        <Link to={`/product/${product._id}`} className='block'>
                            <h4 className='font-medium'>{product.name}</h4>
                            <p className='mt-1'>{product.price} FCFA</p>
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    </section>
  )
}

export default NewArrivals
