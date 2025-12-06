import React, { useState, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
    faSearch, faTrashCan, faPencil, faSortDown, faSortUp} from '@fortawesome/free-solid-svg-icons'; 
import { integrationData } from '../data/mockData';
import Modal from '../components/Modal'; 
import IntegrationCard from '../components/IntegrationCard'; 
import quicksightLogo from '../assets/quicksight.png'; 
import kafkaLogo from '../assets/snowflake.png';
import powerbiLogo from '../assets/powerbi.png';
import zapierLogo from '../assets/image348.png';
import tableauLogo from '../assets/tableau.png';
import measurablLogo from '../assets/measurable.png';

const ITEMS_PER_PAGE = 5;

const IMAGE_MAP = {
    'quicksight': quicksightLogo,
    'kafka': kafkaLogo,
    'powerbi': powerbiLogo,
    'zapier': zapierLogo,
    'tableau': tableauLogo,
    'measurabl': measurablLogo,
};



export default function IntegrationsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'integration', direction: 'ascending' }); 

  
  const filteredData = useMemo(() => {
    if (!searchTerm) return integrationData;

    return integrationData.filter(item =>
      item.integration.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.source.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const sortedData = useMemo(() => {
    let sortableItems = [...filteredData];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredData, sortConfig]);

  //  Pagination Logic

  const totalPages = Math.ceil(sortedData.length / ITEMS_PER_PAGE);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, sortedData]);


  
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
    setCurrentPage(1); 
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return null; 
    
    if (sortConfig.direction === 'ascending') {
      return <FontAwesomeIcon icon={faSortUp} className="ml-1" />; 
    } else {
      return <FontAwesomeIcon icon={faSortDown} className="ml-1" />;
    }
  };

  
  const handleOpenRemoveModal = (connection) => {
      setSelectedConnection(connection);
      setIsRemoveModalOpen(true);
  };

  const handleOpenEditModal = (connection) => {
      setSelectedConnection(connection);
      setIsEditModalOpen(true);
  };


  const headers = [
    { label: 'Integration', key: 'integration', sortable: true },
    { label: 'Name', key: 'name', sortable: true },
    { label: 'Source', key: 'source', sortable: true },
    { label: 'Entity/Group', key: 'entity', sortable: false },
    { label: 'Interval', key: 'interval', sortable: false },
    { label: 'Connector URL', key: 'connectorUrl', sortable: false },
    { label: 'Instructions', key: 'instructions', sortable: false },
    { label: '', key: 'actions', sortable: false },
  ];
  
  return (
    <div className="p-6">
      
      <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Choose a Service to Connect</h2>
          <p className="text-gray-500 mb-6">Connect BraveGen to other tools you use.</p>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <IntegrationCard service="quicksight" />
        <IntegrationCard service="kafka" />
        <IntegrationCard service="powerbi" />
        <IntegrationCard service="zapier" />
        <IntegrationCard service="tableau" />
        <IntegrationCard service="measurabl" />
    </div>
      </section>
      
      <hr className="mb-8 border-gray-200" />

      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Existing Connections</h2>
      
      <div className="relative mb-6 max-w-lg">
        <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Integration or Name"
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          className="w-full p-3 pl-10 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
        />
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {headers.map(header => (
                <th 
                  key={header.key} 
                  className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${header.sortable ? 'cursor-pointer hover:bg-gray-100' : ''}`}
                  onClick={() => header.sortable && requestSort(header.key)}
                >
                  {header.label} 
                  {header.sortable && getSortIcon(header.key)}
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.map(item => (
              <tr key={item.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 flex items-center">
                    {IMAGE_MAP[item.iconKey] && (
                        <img 
                            src={IMAGE_MAP[item.iconKey]} // Use the imported image path
                            alt={`${item.integration} logo`} 
                            className="w-4 h-4 mr-3 object-contain" // Tailwind classes for sizing
                        />
                    )}
                    {item.integration}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">{item.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-xs">
                    <span className={`px-2 inline-flex leading-5 font-semibold rounded-full ${item.source === 'Carbon' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                        {item.source}
                    </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.entity}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.interval}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 cursor-pointer hover:text-blue-800">Copy to Clipboard</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 cursor-pointer hover:text-blue-800">View</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <button onClick={() => handleOpenEditModal(item)} className="text-gray-500 hover:text-green-600 p-2 border rounded-md">
                        <FontAwesomeIcon icon={faPencil} />
                    </button>
                    <button onClick={() => handleOpenRemoveModal(item)} className="text-red-500 hover:text-red-700 p-2 border border-red-200 rounded-md">
                        <FontAwesomeIcon icon={faTrashCan} />
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


<div className="flex justify-end items-center space-x-2 mt-6">
    <button
      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
      disabled={currentPage === 1}
      className="px-4 py-2 border rounded-lg bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 flex items-center"
    >
      ← Previous
    </button>

    <span className="text-sm text-gray-700">Page **{currentPage}** of **{totalPages}**</span>
    
    {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 5).map(page => (
        <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${currentPage === page ? 'bg-gray-200 text-gray-900' : 'bg-white hover:bg-gray-100'}`}
        >
            {page}
        </button>
    ))}

    <button
      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
      disabled={currentPage === totalPages}
      className="px-4 py-2 border rounded-lg bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 flex items-center"
    >
      Next →
    </button>
</div>


      <Modal 
        isOpen={isRemoveModalOpen} 
        onClose={() => setIsRemoveModalOpen(false)} 
        title={`Remove "${selectedConnection?.name}" Connection?`} 
        message={`Are you sure you want to remove the **${selectedConnection?.integration}** connection for **${selectedConnection?.name}**?`}
        type="remove"
      >
        <div className="flex justify-center space-x-3 mt-4">
          <button
            onClick={() => setIsRemoveModalOpen(false)}
            className="px-6 py-2 border rounded-lg bg-white text-gray-700 hover:bg-gray-100 font-semibold"
          >
            Undo
          </button>
          <button
            onClick={() => setIsRemoveModalOpen(false)}
            className="px-6 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 font-semibold"
          >
            Remove
          </button>
        </div>
      </Modal>

      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)}
        title={`Change to Existing Connection`}
        message={`Changes may disrupt functionality and impact data flow.<br/>Are you sure you want to make changes to ${selectedConnection?.integration} "${selectedConnection?.name}" connection?`}
        type="edit"
      >
        <div className="flex justify-center space-x-3 pt-4">
            <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="px-6 py-2 border rounded-lg bg-white text-gray-700 hover:bg-gray-100 font-semibold"
            >
                Undo
            </button>
            <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-700 font-semibold"
            >
                Save Changes
            </button>
        </div>
      </Modal>
    </div>
  );
}