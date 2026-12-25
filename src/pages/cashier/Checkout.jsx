// Cashier Checkout
import { useState } from 'react';

const Checkout = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  
  const pendingOrders = [
    { id: 1, table: 3, items: 'Biryani x2, Cold Drink x2', total: 860 },
    { id: 2, table: 5, items: 'Karahi x1, Pulao x2', total: 1010 },
    { id: 3, table: 8, items: 'Biryani x3, Raita x3', total: 1350 },
  ];

  const change = selectedOrder && paymentAmount ? Number(paymentAmount) - selectedOrder.total : 0;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Pending Orders</h2>
          <div className="space-y-3">
            {pendingOrders.map((order) => (
              <button
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className={`w-full text-left p-4 rounded-lg border-2 transition ${
                  selectedOrder?.id === order.id
                    ? 'border-orange-600 bg-orange-50'
                    : 'border-gray-200 hover:border-orange-300'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-800">Order #{order.id}</p>
                    <p className="text-sm text-gray-600">Table {order.table}</p>
                  </div>
                  <p className="text-xl font-bold text-orange-600">Rs. {order.total}</p>
                </div>
                <p className="text-sm text-gray-600 mt-2">{order.items}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Payment Details</h2>
          {!selectedOrder ? (
            <p className="text-gray-500 text-center py-8">Pehle order select karen</p>
          ) : (
            <div className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Order Total</p>
                <p className="text-3xl font-bold text-orange-600">Rs. {selectedOrder.total}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Amount
                </label>
                <input
                  type="number"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter amount"
                />
              </div>

              {paymentAmount && change >= 0 && (
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Change</p>
                  <p className="text-2xl font-bold text-green-600">Rs. {change}</p>
                </div>
              )}

              {paymentAmount && change < 0 && (
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-sm text-red-600">Amount kam hai!</p>
                </div>
              )}

              <button
                disabled={!paymentAmount || change < 0}
                className="w-full bg-linear-to-r from-orange-600 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Complete Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;