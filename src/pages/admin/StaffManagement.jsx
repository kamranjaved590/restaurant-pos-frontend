// Staff Management
import { Users } from 'lucide-react';
const StaffManagement = () => {
  const staff = [
    { id: 1, name: 'Ahmed Khan', role: 'Waiter', phone: '0300-1234567', status: 'Active' },
    { id: 2, name: 'Sara Ali', role: 'Cashier', phone: '0321-7654321', status: 'Active' },
    { id: 3, name: 'Hassan Raza', role: 'Waiter', phone: '0333-9876543', status: 'Off' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Staff Management</h1>
        <button className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition shadow-lg">
          + Add Staff
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff.map((person) => (
          <div key={person.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-800">{person.name}</h3>
                <p className="text-sm text-gray-600">{person.role}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600">Phone: {person.phone}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                person.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {person.status}
              </span>
            </div>
            <div className="mt-4 flex space-x-2">
              <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Edit
              </button>
              <button className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default StaffManagement;
