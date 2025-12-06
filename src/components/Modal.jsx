import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faExclamationTriangle, faTimesCircle } from '@fortawesome/free-solid-svg-icons';

export default function Modal({ isOpen, onClose, title, message, children, type = 'remove' }) {
    if (!isOpen) return null;

    const isRemove = type === 'remove';
    const icon = isRemove ? faTimesCircle : faExclamationTriangle;
    const iconColor = isRemove ? 'text-red-600' : 'text-yellow-500';
    const iconBg = isRemove ? 'bg-red-100' : 'bg-yellow-100';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-white rounded-xl shadow-2xl w-full max-w-md" 
                onClick={e => e.stopPropagation()} 
            >
                <div className="p-6">
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                        <FontAwesomeIcon icon={faTimes} />
                    </button>
                    
                    <div className="flex flex-col items-center text-center">
                        <div className={`p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4 ${iconBg}`}>
                            <FontAwesomeIcon icon={icon} className={`w-8 h-8 ${iconColor}`} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                        {message && (
                            <p className="text-gray-600 mb-4" dangerouslySetInnerHTML={{ __html: message }} />
                        )}
                        
                        <div className="w-full">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}