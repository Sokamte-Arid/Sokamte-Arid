import React from 'react'

const checkout = {
    _id: "123123",
    createdAt: new Date(),
    checkoutItems:[
        {
            productId: "1",
            name: "Printer",
            color: "Black",
            price: 135,
            quantity: 1,
            image: "https://picsum.photos/150?random=4"
        },
        {
            productId: "2",
            name: "Modem",
            color: "Black",
            price: 10,
            quantity: 5,
            image: "https://picsum.photos/150?random=5"
        },
        {
            productId: "6",
            name: "Anivirus",
            color: "Black",
            price: 20,
            quantity: 2,
            image: "https://picsum.photos/150?random=4"
        },
    ],
    shippingAddress:{
        adress: "Simbok",
        city: "Yaounde",
        Region: "Center",
    }
}

const OrderConfirmationPage = () => {

  const CalculateEstimateDelivery = (createdAt) => {
    const orderDate = new Date(createdAt);
    orderDate.setDate(orderDate.getDate() + 1); //Adds 4day after ordering to be delivered
    return orderDate.toLocaleDateString();
  };


  return (
    <div className='max-w-4xl mx-auto p-6 bg-white'>
      <h1 className="text-4xl font-bold text-center text-emerald-700 mb-8">Thank you for your order</h1>

      {checkout && (
        <div className="p-6 rounded-lg border">
          <div className="flex justify-between mb-20">
            {/* order ID and date */}
            <div className="">
              <h2 className="text-xl font-semibold">Order ID: {checkout._id}</h2>
              <p className="text=gray-600">Order Date: {new Date(checkout.createdAt).toLocaleDateString()}</p>
            </div>

            {/* Estimated Delivery */}
            <div className="flex flex-col items-start sm:items-center mt-4 sm:mt-0">
              <p className="text-emerald-700 text-sm">
                Estimated Delivery: {CalculateEstimateDelivery(checkout.createdAt)}
              </p>
            </div>
          </div>

          {/* ordered items */}
          <div className="mb-20">
            {checkout.checkoutItems.map((item) => (
              <div key={item.productId} className="flex items-center mb-4">
                <img src={item.image} alt={item.name} 
                className='w-16 h-16 object-cover rounded-md mr-4' />
                <div>
                  <h4 className="text-md font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.color}</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-md">${item.price}</p>
                  <p className="text-sm text-gray-500">{item.quantity}</p>
                </div>

              </div>
            ))}
          </div>
          {/* Payment delivery info */}
          <div className="grid grid-cols-2 gap-8">
                  {/* Payement info */}
                  <div className="">
                    <h4 className="text-lg font-semibold mb-2">Payment</h4>
                    <p className="text-gray-600">PayPal</p>
                  </div>

                  {/* Delivery info */}
                  <div className="">
                    <h4 className="text-lg font-semibold mb-2">Delivery</h4>
                    <p className="text-gray-600">{checkout.shippingAddress.adress}</p>
                    <p className="text-gray-600">{checkout.shippingAddress.Region}</p>
                  </div>
                </div>
                3.26.02
        </div>
      )}
    </div>
  )
}

export default OrderConfirmationPage
