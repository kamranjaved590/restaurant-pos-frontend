// Order List
import { useState } from 'react';
const OrderList = () => {
  const orders = [
    { id: 1, table: 3, items: 'Biryani x2, Cold Drink x2', total: 860, status: 'Preparing' },
    { id: 2, table: 5, items: 'Karahi x1, Pulao x2', total: 1010, status: 'Ready' },
    { id: 3, table: 8, items: 'Biryani x3, Raita x3', total: 1350, status: 'Served' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Preparing': return 'bg-yellow-100 text-yellow-800';
      case 'Ready': return 'bg-blue-100 text-blue-800';
      case 'Served': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Order List</h1>
      
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Order #{order.id}</h3>
                <p className="text-gray-600">Table {order.table}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            <p className="text-gray-700 mb-3">{order.items}</p>
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-orange-600">Rs. {order.total}</span>
              <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition">
                Update Status
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default OrderList;