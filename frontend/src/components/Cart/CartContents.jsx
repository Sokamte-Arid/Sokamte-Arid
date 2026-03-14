import React from 'react'
import {RiDeleteBin3Line} from 'react-icons/ri'

const CartContents = () => {
  const cartProducts = [
    {
      productId: 1,
      name: "Canon G2410",
      color: "Black",
      quantity: 1,
      price: 125000 ,
      image: "https://picsum.photos/200?random=1",
    },
    {
      productId: 2,
      name: "Canon G3430",
      color: "Purple",
      quantity: 1,
      price: 130000 ,
      image: "https://picsum.photos/200?random=2",
    },
  ];
  


  return (
    <div>
        {
          cartProducts.map((product, index) => (
            <div key={index} className='flex items-start justify-between py-4 border-b'>
              <div className='flex items-start'>
                <img src={product.image} alt={product.name} className='w-24 h-24 object-cover mr-4 rounded'/>
                <div>
                  <h3 className='text-purple-700 font-black'>{product.name}</h3>
                  <p className='text-sm text-gray-600'>
                    color: {product.color}
                  </p>
                  <div className='flex items-center mt-2'>
                    <button className='border rounded px-2 py-1 text-xl font-medium'>-</button>
                    <span className='mx-4'>{product.quantity}</span>
                    <button className='border rounded px-2 py-1 text-xl font-medium'>+</button>
                  </div>
                </div>
                
              </div>

              <div>
                  <p>{product.price.toLocaleString()} FCFA</p>
                  <button>
                    <RiDeleteBin3Line className='h-6 w6 mt-2 text-red-700'/>
                  </button>
                </div>
            </div>
          ))
        }
    </div>
  )
}

export default CartContents
