import React from 'react';

function UserCard({ user }) {
  return (
    <> 
      <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
        <p className="text-gray-600">Age: {user.age}</p>
        <p className="text-gray-600">City: {user.city}</p>
      </div>
    </>
  );
}

export default UserCard;
