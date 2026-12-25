// Waiter Tables
import React from 'react';

const Tables = () => {
  const tables = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    status: i % 3 === 0 ? 'occupied' : i % 3 === 1 ? 'reserved' : 'available',
    guests: i % 3 === 0 ? Math.floor(Math.random() * 6) + 2 : 0,
  }));

  const getStatusColor = (status) => {
    switch (status) {
      case 'occupied': return 'bg-red-500';
      case 'reserved': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Tables</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`${getStatusColor(table.status)} text-white rounded-xl p-6 shadow-lg cursor-pointer hover:scale-105 transition`}
          >
            <h3 className="text-2xl font-bold mb-2">Table {table.id}</h3>
            <p className="text-sm opacity-90 capitalize">{table.status}</p>
            {table.guests > 0 && (
              <p className="text-sm mt-2">{table.guests} Guests</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
export default Tables;
