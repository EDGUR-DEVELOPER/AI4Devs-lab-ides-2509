import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import AddCandidate from './pages/AddCandidate';
import './App.css';
import './styles/dashboard.css';
import './styles/forms.css';
import './styles/pages.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const navigateTo = (page: string) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={navigateTo} />;
      case 'add-candidate':
        return <AddCandidate onNavigate={navigateTo} />;
      default:
        return <Dashboard onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;
