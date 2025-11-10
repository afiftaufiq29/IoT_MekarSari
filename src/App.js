// src/App.js
import React, { useState, useEffect } from 'react';
import Edukasi from './components/Edukasi';
import Monitoring from './components/Monitoring';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('monitoring');

  // Update document title berdasarkan halaman aktif
  useEffect(() => {
    const pageTitles = {
      monitoring: 'Dashboard Monitoring - Smart Farming Desa',
      edukasi: 'Pusat Edukasi - Smart Farming Desa'
    };
    
    document.title = pageTitles[currentPage] || 'Smart Farming Desa';
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'monitoring':
        return <Monitoring />;
      case 'edukasi':
        return <Edukasi />;
      default:
        return <Monitoring />;
    }
  };

  return (
    <div className="App">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;