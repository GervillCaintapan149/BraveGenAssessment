import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { 
    faChartBar, faClock, faThumbsUp, faTreeCity, faCloud, faFileLines, faScrewdriverWrench, faGear
} from '@fortawesome/free-solid-svg-icons';
import bravegenLionLogo from '../assets/Logo.png'; 


const PrimaryNavItem = ({ icon, label }) => (
    <div className="flex flex-col items-center py-4 space-y-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
        <FontAwesomeIcon icon={icon} className="w-5 h-5" />
        <span className="text-xs font-medium">{label}</span>
    </div>
);

export default function Navigation() {
    return (
        <div className="w-16 bg-gray-800 flex flex-col items-center fixed left-0 top-0 bottom-0 shadow-xl z-30">            
            <div className="pt-4 pb-2">
                <img 
                    src={bravegenLionLogo} 
                    alt="BraveGen Logo" 
                    className="w-8 h-8 object-contain filter invert" // 'filter invert' makes the image white
                />
            </div>
            
            <div className="flex flex-col flex-grow w-full border-t border-gray-700 mt-2">
                <PrimaryNavItem icon={faChartBar} label="Insights" />
                <PrimaryNavItem icon={faClock} label="Collect" />
                <PrimaryNavItem icon={faThumbsUp} label="Reviews" />
                <PrimaryNavItem icon={faTreeCity} label="Carbon" /> // Close visual match for Carbon icon
                <PrimaryNavItem icon={faCloud} label="Utilities" /> // Close visual match for Utilities icon
                <PrimaryNavItem icon={faFileLines} label="Reports" />
                <PrimaryNavItem icon={faScrewdriverWrench} label="Actions" />
            </div>

            <div className="w-full border-t border-gray-700 py-3">
                <div className="flex flex-col items-center text-lime-500 hover:text-lime-400 cursor-pointer space-y-1">
                    <FontAwesomeIcon icon={faGear} className="w-5 h-5" />
                    <span className="text-xs font-medium">Settings</span>
                </div>
            </div>
        </div>
    );
}