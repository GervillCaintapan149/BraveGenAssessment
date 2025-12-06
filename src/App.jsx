// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout'; // <-- Imports the layout
import IntegrationsPage from './pages/IntegrationsPage'; // <-- This import must now resolve

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* The required path for the assessment */}
        <Route path="/Settings/Integrations" element={<IntegrationsPage />} />
        {/* Placeholder for the index route */}
        <Route index element={<div className="p-6 text-xl">Welcome to the Dashboard!</div>} />
      </Route>
    </Routes>
  );
}

export default App;