import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar'; 
import Header from '../components/Header';   
import Navigation  from '../components/Navigation';

export default function MainLayout() {
  return (
<div className="flex h-screen bg-gray-100">
    
      <Navigation/>
      <Sidebar/>

<div className="flex-1 ml-[320px] overflow-y-auto">
        <Header />

<main className="p-6">
            <Outlet /> 
        </main>
      </div>
    </div>
  );
}