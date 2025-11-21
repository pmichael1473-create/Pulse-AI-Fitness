import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import WorkoutGenerator from './components/WorkoutGenerator';
import AICoach from './components/AICoach';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'generator' | 'coach'>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />;
      case 'generator':
        return <WorkoutGenerator />;
      case 'coach':
        return <AICoach />;
      default:
        return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;