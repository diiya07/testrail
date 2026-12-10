import React, { useState } from 'react';
import './styles/design-tokens.css';
import { Navbar } from './components/Navbar';
import { DeveloperDashboard } from './pages/DeveloperDashboard';
import { CheckinMatrixView } from './pages/CheckinMatrixView';
import { RecruitmentKitView } from './pages/RecruitmentKitView';
import { CommunityDirectory } from './pages/CommunityDirectory';
import { TesterPortal } from './pages/TesterPortal';
import { CreateCampaignModal } from './components/CreateCampaignModal';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'matrix' | 'community' | 'share' | 'tester-portal'>('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isCreateCampaignOpen, setIsCreateCampaignOpen] = useState(false);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <div className="craft-grid-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        onOpenNewCampaign={() => setIsCreateCampaignOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main style={{ flex: 1 }}>
        {currentView === 'dashboard' && <DeveloperDashboard />}
        {currentView === 'matrix' && <CheckinMatrixView />}
        {currentView === 'share' && (
          <RecruitmentKitView 
            appName="ZipShift 64" 
            packageName="com.diya.zipshift" 
            testingUrl="https://play.google.com/apps/testing/com.diya.zipshift" 
          />
        )}
        {currentView === 'community' && <CommunityDirectory />}
        {currentView === 'tester-portal' && <TesterPortal />}
      </main>

      <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '16px', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        TestRail Open-Source Closed Testing Platform • Engineered for Google Play 14-Day Compliance
      </footer>

      <CreateCampaignModal
        isOpen={isCreateCampaignOpen}
        onClose={() => setIsCreateCampaignOpen(false)}
        onCreated={() => {
          setCurrentView('dashboard');
        }}
      />

    </div>
  );
};

export default App;
