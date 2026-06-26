import React from 'react';
import UserList from './components/UserList';
import './index.css'; 

function App() {
  
  const sampleUsers = [
    { id: 1, name: "Alice Smith", age: 30, city: "New York" },
    { id: 2, name: "Bob Johnson", age: 24, city: "Los Angeles" },
    { id: 3, name: "Charlie Brown", age: 35, city: "Chicago" },
    { id: 4, name: "Diana Prince", age: 29, city: "Themyscira" },
    { id: 5, name: "Ethan Hunt", age: 45, city: "Langley" },
    { id: 6, name: "Fiona Glenanne", age: 38, city: "Miami" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <UserList users={sampleUsers} />
    </div>
  );
}

export default App;
