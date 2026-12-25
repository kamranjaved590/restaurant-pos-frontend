// Admin Dashboard
const Dashboard = () => {
  const stats = [
    { label: 'Aaj ki Sales', value: 'Rs. 45,000', color: 'from-green-500 to-green-600' },
    { label: 'Total Orders', value: '128', color: 'from-blue-500 to-blue-600' },
    { label: 'Active Tables', value: '12/20', color: 'from-purple-500 to-purple-600' },
    { label: 'Staff', value: '8', color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`bg-linear-to-r ${stat.color} text-white rounded-xl p-6 shadow-lg`}
          >
            <p className="text-sm opacity-90">{stat.label}</p>
            <p className="text-3xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h2>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((order) => (
            <div key={order} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-semibold">Order #{order}234</p>
                <p className="text-sm text-gray-600">Table {order}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-orange-600">Rs. {order * 1200}</p>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  Completed
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;