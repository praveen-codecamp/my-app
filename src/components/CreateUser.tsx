import React, { useState } from 'react';
import { useGetUsersQuery } from '../store/userStore';
import { User } from '../types';

const CreateUser: React.FC = () => {
  const { data: users = [] } = useGetUsersQuery();
  const [localUsers, setLocalUsers] = useState<User[]>(users);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newUser: User = {
      id: localUsers.length + 1,
      name,
      email,
      username: 'default_user', // Default value
      phone: 'N/A', // Default value
      website: 'N/A', // Default value
    };

    setLocalUsers([...localUsers, newUser]); // Update local state
    setName('');
    setEmail('');
  };

  return (
    <div>
      <h2>Create User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Create</button>
      </form>

      <h3>Users</h3>
      <ul>
        {localUsers.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.email} - {user.phone}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CreateUser;
