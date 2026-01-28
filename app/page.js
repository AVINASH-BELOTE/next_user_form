'use client';

import { useState } from 'react';
import UserForm from '@/components/UserForm';
import UserList from '@/components/UserList';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleFormSuccess = () => {
    // Increment refreshTrigger to trigger UserList refresh
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Next.js Form with MongoDB
          </h1>
          <p className="text-gray-600">
            Full-stack application using Next.js App Router and MongoDB
          </p>
        </div>

        <div className="space-y-8">
          <UserForm onSuccess={handleFormSuccess} />
          <UserList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </main>
  );
}
