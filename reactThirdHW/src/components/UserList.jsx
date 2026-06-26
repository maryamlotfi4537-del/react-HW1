import React from 'react';
import UserCard from './UserCard'; 

function UserList({ users }) {
  return (
    <div className="container mx-auto p-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">User List</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <UserCard key={user.id} user={user} /> 
        ))}
      </div>
    </div>
  );
}

export default UserList;
