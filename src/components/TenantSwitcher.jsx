import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const MOCK_TENANTS = [
    { id: 'al', name: 'Adhesif Labels Ltd', logo: 'AL' },
    { id: 'as', name: 'AIA Services New Zealand Limited', logo: 'AS' },
    { id: 'an', name: 'Air New Zealand Ltd', logo: 'AN' },
    { id: 'ab', name: 'All Blacks Organization', logo: 'AB' },
    { id: 'ah', name: 'All Hands Demo Limited', logo: 'AH' },
];

export default function TenantSwitcher() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentTenant, setCurrentTenant] = useState({ id: 's2', name: 'Swathy Corp 2', logo: 'SC' });
    const [searchTerm, setSearchTerm] = useState('');

    const toggleDropdown = () => setIsOpen(!isOpen);

    const filteredTenants = MOCK_TENANTS.filter(tenant => 
        tenant.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative w-full">
            
            <button
            onClick={toggleDropdown}
            className={`flex items-center justify-between w-full p-2.5 
                        text-gray-800 font-normal transition-colors duration-150 
                        bg-white border border-gray-300 rounded-lg 
                        shadow-sm hover:border-gray-400 focus:outline-none 
                        ${isOpen ? 'ring-1 ring-lime-600' : ''}` 
            }>
                <span className="text-sm">{currentTenant.name}</span>
                
                <FontAwesomeIcon 
                    icon={isOpen ? faChevronUp : faChevronDown} 
                    className="w-3 h-3 ml-2 text-gray-500" 
                />
            </button>

            {isOpen && (
                <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl z-50">
                    
                    <div className="p-4 border-b border-gray-100 text-sm text-gray-700 space-y-2">
                        <a href="#" className="block hover:text-lime-600">Help & Guides</a>
                        <a href="#" className="block hover:text-lime-600">Terms of Use</a>
                        <a href="#" className="block hover:text-lime-600">Privacy Policy</a>
                    </div>

                    <div className="p-4 border-b border-gray-200">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Type to filter..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-lime-500"
                            />
                            <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    <div className="max-h-60 overflow-y-auto p-2 space-y-1">
                        {filteredTenants.map((tenant) => (
                            <button
                                key={tenant.id}
                                // Set the new tenant and close the dropdown
                                onClick={() => { setCurrentTenant(tenant); toggleDropdown(); }}
                                className="flex items-center w-full p-2 text-sm text-gray-800 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <span className={`flex items-center justify-center w-7 h-7 mr-3 text-white rounded text-xs 
                                                ${tenant.id === currentTenant.id ? 'bg-lime-600' : 'bg-blue-500'}`}
                                >
                                    {tenant.logo}
                                </span>
                                <span className={tenant.id === currentTenant.id ? 'font-semibold text-lime-700' : 'font-normal'}>
                                    {tenant.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}