// New Order
import { useState } from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
const NewOrder = () => {
  const [orderItems, setOrderItems] = useState([]);
  const [selectedTable, setSelectedTable] = useState(1);
  
  const menuItems = [
    { id: 1, name: 'Biryani', price: 350, category: 'Main' },
    { id: 2, name: 'Karahi', price: 450, category: 'Main' },
    { id: 3, name: 'Pulao', price: 280, category: 'Main' },
    { id: 4, name: 'Cold Drink', price: 80, category: 'Beverage' },
    { id: 5, name: 'Raita', price: 100, category: 'Side' },
    { id: 6, name: 'Salad', price: 120, category: 'Side' },
  ];

  const addItem = (item) => {
    const existing = orderItems.find(i => i.id === item.id);
    if (existing) {
      setOrderItems(orderItems.map(i => 
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setOrderItems([...orderItems, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, change) => {
    setOrderItems(orderItems.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (id) => {
    setOrderItems(orderItems.filter(item => item.id !== id));
  };

  const total = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">New Order</h1>
      
      <div className="bg-white rounded-xl shadow-lg p-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Table</label>
        <select
          value={selectedTable}
          onChange={(e) => setSelectedTable(Number(e.target.value))}
          className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i} value={i + 1}>Table {i + 1}</option>
          ))}
        </select>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Menu Items</h2>
          <div className="grid grid-cols-2 gap-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => addItem(item)}
                className="bg-orange-50 hover:bg-orange-100 border-2 border-orange-200 rounded-lg p-4 text-left transition"
              >
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">{item.category}</p>
                <p className="text-orange-600 font-bold mt-1">Rs. {item.price}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4">Order Details</h2>
          {orderItems.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Koi item select nahi kiya gaya</p>
          ) : (
            <>
              <div className="space-y-3 mb-6">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-600">Rs. {item.price} x {item.quantity}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="bg-gray-200 hover:bg-gray-300 p-1 rounded"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="bg-gray-200 hover:bg-gray-300 p-1 rounded"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="bg-red-100 hover:bg-red-200 text-red-600 p-1 rounded ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-orange-600">Rs. {total}</span>
                </div>
              </div>

              <button className="w-full mt-4 bg-linear-to-r from-orange-600 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 transition shadow-lg">
                Place Order
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
export default NewOrder;