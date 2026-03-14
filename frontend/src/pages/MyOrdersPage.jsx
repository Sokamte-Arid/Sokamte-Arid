import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  // to simulate the fetching of orders
  useEffect(() => {
    setTimeout(() => {
      const mockOrders =[
        {
          _id: "1234",
          createdAt: new Date(),
          shippingAddress: {ville: "Yaounde", quartier: "Biyem-assi"},
          orderitems: [
            {
              name: "Product 1",
              image: "https://picsum.photos/500/500?random=25",
            },
          ],
          totatPrice: 100,
          isPaid: true,
        },
        {
          _id: "34567",
          createdAt: new Date(),
          shippingAddress: {ville: "Douala", quartier: "Makepe"},
          orderitems: [
            {
              name: "Product 2",
              image: "https://picsum.photos/500/500?random=26",
            },
          ],
          totatPrice: 125,
          isPaid: true,
        },
      ];

      setOrders(mockOrders);
    }, 1000);
  }, []);

  const handleRowClick = (orderId) =>{
    navigate(`/order/${orderId}`);
  };

  return (
    <div className='max-w-7xl mx-auto p-4 sm:p-6'>
      <h2 className="text-xl sm:text-2xl font-bold mb-6">My Orders</h2>
      <div className="relative shadow-md sm:rounded-lg overflow-hidden">
        <table className="min-w-full text-left text-gray-500">
          <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
            <tr>
              <th className='px-4 py-2 sm:py-3'>Image</th>
              <th className='px-4 py-2 sm:py-3'>Order ID</th>
              <th className='px-4 py-2 sm:py-3'>Created</th>
              <th className='px-4 py-2 sm:py-3'>Shipping Address</th>
              <th className='px-4 py-2 sm:py-3'>Items</th>
              <th className='px-4 py-2 sm:py-3'>Price</th>
              <th className='px-4 py-2 sm:py-3'>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              // We look through the orders
              orders.map((orders) => (
                <tr key={orders._id} onClick={() => handleRowClick(orders._id)}
                className='border-b hover: border-purple-50 cursor-pointer'>
                  
                  <td className="px-2 py-2 sm:py-4 sm:px-4">
                    <img src={orders.orderitems[0].image} alt={orders.orderitems[0].name} 
                    className='w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-lg' />
                  </td>
                  <td className='py-2 px-2 sm:py-4 sm:px-4 font font-medium text-gray-900
                  whitespace-nowrap'>#{orders._id}</td>
                  <td className="py-2 px-2 sm:py-4 sm:px-4">
                    {new Date(orders.createdAt).toLocaleDateString()} {" "}
                    {new Date(orders.createdAt).toLocaleTimeString()}
                  </td>
                  <td className="py-2 px-2 sm:py-4 sm:px-4">
                    {orders.shippingAddress ? `${orders.shippingAddress.ville}, ${orders.shippingAddress.quartier}` : "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:py-4 sm:px-4">
                    {/* this is to desplay the number of Items */}
                    {orders.orderitems.length}
                    </td>
                    <td className="py-2 px-2 sm:py-4 sm:px-4">
                      {orders.totatPrice} FCFA
                    </td>
                    <td className="py-2 px-2 sm:py-4 sm:px-4">
                      <span className={`${orders.isPaid ? 
                        "bg-green-100 text-green-700" : 
                        "bg-red-100 text-red-700"
                        } px-2 py-1 rounded-full text-xs sm:text-sm font-medium `}>
                          {orders.isPaid ? "Paid" : "Pending"}
                      </span>
                    </td>
                
                </tr>
              ))
            ): (
              <tr>
                <td colSpan={7} className='py-4 px-4 text-center text-gray-500'>
                  You have no orders
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MyOrdersPage
