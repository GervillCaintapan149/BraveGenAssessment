import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGear, faHouse, faUsers, faTags, faPlug, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import TenantSwitcher from './TenantSwitcher';


export default function Sidebar() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(true); 
  const toggleSettings = () => setIsSettingsOpen(!isSettingsOpen);

  const linkClasses = "flex items-center p-3 text-sm font-medium rounded-lg hover:bg-gray-100 text-gray-700";
  const activeLinkClasses = "flex items-center p-3 text-sm font-bold rounded-lg bg-gray-200 text-green-700";

  return (
   <div className="flex flex-col h-full w-64 bg-white border-r border-gray-200 fixed left-16 top-0 bottom-0 shadow-md z-20">      
      <div className="p-3 border-b border-gray-200 bg-gray-50">
                  <TenantSwitcher />
              
      </div>

      <nav className="space-y-1">
        <NavLink to="/" className={({ isActive }) => isActive ? activeLinkClasses : linkClasses}>
            <FontAwesomeIcon icon={faHouse} className="w-5 h-5 mr-3" />
            Dashboard
        </NavLink>
        
        
        <div className="mt-6">
            <h3 className="uppercase text-xs font-semibold text-gray-400 mb-2">Settings</h3>

            <div className="cursor-pointer" onClick={toggleSettings}>
            <div className={`${linkClasses} justify-between pr-2 ${isSettingsOpen ? 'bg-gray-100' : ''}`}>
                <div className="flex items-center">
                <FontAwesomeIcon icon={faGear} className="w-5 h-5 mr-3" />
                Organisation
                </div>
                <span>{isSettingsOpen ? '▼' : '▶'}</span>
            </div>
            </div>

            {isSettingsOpen && (
            <div className="ml-4 border-l border-gray-200 pl-3 space-y-1">
                <NavLink to="/Settings/Manage" className={({ isActive }) => isActive ? activeLinkClasses : linkClasses}>
                    <FontAwesomeIcon icon={faShieldHalved} className="w-5 h-5 mr-3 opacity-0" />
                    Manage
                </NavLink>
                <NavLink to="/Settings/Users" className={({ isActive }) => isActive ? activeLinkClasses : linkClasses}>
                    <FontAwesomeIcon icon={faUsers} className="w-5 h-5 mr-3" />
                    Users
                </NavLink>
                <NavLink to="/Settings/Tags" className={({ isActive }) => isActive ? activeLinkClasses : linkClasses}>
                    <FontAwesomeIcon icon={faTags} className="w-5 h-5 mr-3" />
                    Tags
                </NavLink>
                <NavLink to="/Settings/Integrations" className={({ isActive }) => isActive ? activeLinkClasses.replace('bg-gray-200', 'bg-green-100 text-green-700') : linkClasses}>
                    <FontAwesomeIcon icon={faPlug} className="w-5 h-5 mr-3" />
                    Integrations
                </NavLink>
            </div>
            )}
        </div>
      </nav>
    </div>
  );
}