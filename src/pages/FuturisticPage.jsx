import React from 'react';
import Sidebar from '../components/Sidebar';
import FuturisticSmartCampus from '../components/FuturisticSmartCampus';

const FuturisticPage = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 overflow-y-auto">
        <FuturisticSmartCampus />
      </main>
    </div>
  );
};

export default FuturisticPage;
