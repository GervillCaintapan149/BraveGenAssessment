import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
    faMagnifyingGlass, 
    faBell, 
    faQuestionCircle 
} from '@fortawesome/free-solid-svg-icons';
export default function UserProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => setIsOpen(prev => !prev);

  return (
    <div className="relative inline-block text-left">
      <div className="flex items-center space-x-3">
      <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
                    <FontAwesomeIcon icon={faMagnifyingGlass} className="w-4 h-4" />
                </button>

        <button className="p-2 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700">
            <FontAwesomeIcon icon={faBell} />
        </button>

        <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
                    <FontAwesomeIcon icon={faQuestionCircle} className="w-4 h-4" />
                </button>

        <button 
          onClick={toggleDropdown}
          className="w-10 h-10 rounded-md bg-blue-500 text-white font-semibold text-sm shadow-md flex items-center justify-center hover:bg-blue-600 focus:outline-none"
        >
          JA
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
          <div className="py-1">
            <a href="#" className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 font-medium">Account Settings</a>
            <a href="#" className="block px-4 py-3 text-sm text-red-600 hover:bg-gray-100 font-medium border-t border-gray-100">Sign Out</a>
          </div>
        </div>
      )}
    </div>
  );
}