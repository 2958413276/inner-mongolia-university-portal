import React, { useState } from 'react';
import { Header, Footer } from './components/Navigation';
import { Home } from './pages/Home';
import { Organization } from './pages/Organization';
import { Talent } from './pages/Talent';
import { Research } from './pages/Research';
import { Admissions } from './pages/Admissions';
import { Services } from './pages/Services';
import { International } from './pages/International';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'org': return <Organization />;
      case 'talent': return <Talent />;
      case 'research': return <Research />;
      case 'admissions': return <Admissions />;
      case 'services': return <Services />;
      case 'intl': return <International />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}
