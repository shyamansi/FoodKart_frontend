import React, { useEffect, useState } from 'react';
import Header from './Header';
const OrderHistory = ({ isAdmin }) => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:3000/orders', {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched orders:", data);
        setOrders(data);
      })
      .catch((error) => console.error('Error:', error));
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-6 px-4">
      <Header isAdmin={isAdmin} />

      <h1 className="text-3xl font-bold text-green-700 mb-8 text-center">
        Your Orders
      </h1>

     <div className="max-w-2xl mx-auto px-4 space-y-6">
  {orders.map((order) => {
    const orderDate = new Date(order.created_at);
    const formattedDate = orderDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
    });
    const formattedTime = orderDate.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const visibleItems = order.order_items.slice(0, 4);
    const extraCount = order.order_items.length - 4;

    return (
      <div
        key={order.id}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 space-y-3"
      >
         
        
        {/* Top status line */}
        <div className="flex items-center gap-2 text-green-600 font-semibold text-sm">
          <span className="text-xl">✔</span>
          <span>
            {order.status === 'paid' ? 'Arrived' : 'Pending'} —{' '}
            {Math.floor(Math.random() * 20) + 10} minutes
          </span>
        </div>

        {/* Total and date */}
        <div className="text-gray-600 text-sm">
          ₹{order.total_price} • {formattedDate}, {formattedTime}
        </div>

        {/* Product thumbnails */}
        <div className="flex items-center gap-3">
          {visibleItems.map((item, index) => (
            <img
              key={index}
              src={item.product.image_url || 'https://via.placeholder.com/50'}
              alt={item.product.name}
              style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
              className="w-12 h-12 rounded-md object-cover border"
            />
          ))}
          {extraCount > 0 && (
            <div className="w-12 h-12 rounded-md bg-gray-100 text-center flex items-center justify-center font-semibold text-gray-500 border">
              +{extraCount}
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex justify-between text-green-600 font-medium text-sm pt-2">
          <button>Reorder</button>
          <button>Rate order</button>
        </div>
      </div>
    );
  })}
</div>

    </div>
  );
};

export default OrderHistory;
