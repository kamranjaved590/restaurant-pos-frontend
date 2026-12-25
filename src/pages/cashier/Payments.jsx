// Cashier Payments
const Payments = () => {
  const payments = [
    { id: 1, order: 1, table: 3, amount: 860, method: 'Cash', time: '10:30 AM' },
    { id: 2, order: 2, table: 5, amount: 1010, method: 'Card', time: '11:15 AM' },
    { id: 3, order: 3, table: 8, amount: 1350, method: 'Cash', time: '12:00 PM' },
    { id: 4, order: 4, table: 2, amount: 720, method: 'Card', time: '12:30 PM' },
  ];

  const totalCash = payments.filter(p => p.method === 'Cash').reduce((sum, p) => sum + p.amount, 0);
  const totalCard = payments.filter(p => p.method === 'Card').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Payments History</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-linear-to-r from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm opacity-90">Total Cash</p>
          <p className="text-3xl font-bold mt-2">Rs. {totalCash}</p>
        </div>
        <div className="bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm opacity-90">Total Card</p>
          <p className="text-3xl font-bold mt-2">Rs. {totalCard}</p>
        </div>
        <div className="bg-linear-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm opacity-90">Total</p>
          <p className="text-3xl font-bold mt-2">Rs. {totalCash + totalCard}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Order ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Table</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Amount</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Method</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map((payment) => (
              <tr key={payment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">#{payment.order}</td>
                <td className="px-6 py-4 text-gray-600">Table {payment.table}</td>
                <td className="px-6 py-4 text-gray-800 font-semibold">Rs. {payment.amount}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    payment.method === 'Cash' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {payment.method}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{payment.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Payments;