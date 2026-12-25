// Reports Page
const Reports = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Daily Sales</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Today</span>
              <span className="font-bold text-green-600">Rs. 45,000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Yesterday</span>
              <span className="font-bold">Rs. 38,500</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">This Week</span>
              <span className="font-bold">Rs. 285,000</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Popular Items</h2>
          <div className="space-y-3">
            {['Biryani', 'Karahi', 'Pulao'].map((item, i) => (
              <div key={i} className="flex justify-between items-center">
                <span className="text-gray-600">{item}</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {45 - i * 10} orders
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Reports;
