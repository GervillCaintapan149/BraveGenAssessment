import React from 'react';
import UserProfileDropdown from './UserProfileDropdown';

export default function Header() {
  return (
    <header className="flex justify-between items-center h-16 px-6 border-b bg-white shadow-sm sticky top-0 z-10">
      
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-semibold text-gray-800 border-l pl-4">Integrations</h1>
      </div>

      <div className="flex items-center space-x-4">
        <UserProfileDropdown />
      </div>
    </header>
  );
}