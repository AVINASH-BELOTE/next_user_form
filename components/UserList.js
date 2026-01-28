'use client';

import { useState, useEffect } from 'react';

export default function UserList({ refreshTrigger }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('/api/users');
      const data = await response.json();

      if (!response.ok) {
        // Show detailed error message from API
        const errorMsg = data.error || 'Failed to fetch users';
        const details = data.details ? ` (${data.details})` : '';
        throw new Error(errorMsg + details);
      }

      setUsers(data.users || []);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Users</h2>
        <div className="text-center py-8">
          <p className="text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Users</h2>
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Users</h2>
        <div className="text-center py-8">
          <p className="text-gray-600">No users found. Submit the form above to add users.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Users ({users.length})</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <div
            key={user._id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="mb-2">
              <p className="text-sm text-gray-500">Name</p>
              <p className="text-lg font-semibold text-gray-800">{user.name}</p>
            </div>
            <div className="mb-2">
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-base text-gray-700 break-words">{user.email}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">
                Added: {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
