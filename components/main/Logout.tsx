'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

const Logout: React.FC = () => {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    localStorage.removeItem('isLoggedIn');
    router.push('/');
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full bg-red-600 hover:bg-red-700 text-white rounded-lg px-4 py-2 mt-4"
    >
      Se déconnecter
    </button>
  );
};

export default Logout;
