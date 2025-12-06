import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import quicksightLogo from '../assets/quicksight.png'; 
import kafkaLogo from '../assets/snowflake.png';
import powerbiLogo from '../assets/powerbi.png';
import zapierLogo from '../assets/image348.png';
import tableauLogo from '../assets/tableau.png';
import measurablLogo from '../assets/measurable.png';

const getCardData = (service) => {
    switch (service) {
        case 'quicksight':
            return { title: 'Amazon QuickSight', description: 'Amazon BI service to create dashboards and interactive visualizations.', bgColor: 'bg-blue-100', iconColor: 'text-blue-600', logo:quicksightLogo };
        case 'kafka':
            return { title: 'Kafka', description: 'Real-time data streaming, event-driven architectures and messaging systems.', bgColor: 'bg-gray-100', iconColor: 'text-gray-800', logo:kafkaLogo};
        case 'powerbi':
            return { title: 'Power BI', description: 'Microsoft BI service to create dashboards and data visualizations.', bgColor: 'bg-yellow-100', iconColor: 'text-yellow-600', logo:powerbiLogo};
        case 'zapier':
            return { title: 'Zapier', description: 'Automation tool that connects various apps and services to automate workflows.', bgColor: 'bg-orange-100', iconColor: 'text-orange-600', logo:zapierLogo };
        case 'tableau':
             return { title: 'Tableau', description: 'BI service that helps seeing and transforming data into actionable insights.', bgColor: 'bg-red-100', iconColor: 'text-red-600', logo:tableauLogo };
        case 'measurabl':
             return { title: 'Measurabl', description: 'Enable the push and pull of data to and from Measurabl via an API.', bgColor: 'bg-green-100', iconColor: 'text-green-600', logo:measurablLogo };
        default:
            return {};
    }
};

export default function IntegrationCard({ service }) { 
    const data = getCardData(service);

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
                <div className={`p-3 rounded-lg w-12 h-12 flex items-center justify-center mb-3 ${data.bgColor}`}>
                    <img 
                        src={data.logo} 
                        alt={`${data.title} logo`} 
                        className="w-6 h-6 object-contain" 
                    />
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-1">{data.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{data.description}</p>
            </div>
            
            <button className="w-auto py-1 px-4 rounded-lg text-sm font-semibold text-white bg-gray-900 hover:bg-gray-700 transition-colors self-start">
                Add Connection
            </button>
        </div>
    );
}