import React from 'react';
import { Activity, MessageSquare, Dumbbell, LayoutDashboard } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'dashboard' | 'generator' | 'coach';
  onTabChange: (tab: 'dashboard' | 'generator' | 'coach') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onTabChange('dashboard')}>
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              <Activity className="w-6 h-6 text-slate-950" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Pulse AI
            </span>
          </div>
          <nav className="hidden md:flex space-x-1 bg-slate-800/50 p-1 rounded-full">
            <NavButton 
              active={activeTab === 'dashboard'} 
              onClick={() => onTabChange('dashboard')} 
              icon={<LayoutDashboard size={18} />} 
              label="Dashboard" 
            />
            <NavButton 
              active={activeTab === 'generator'} 
              onClick={() => onTabChange('generator')} 
              icon={<Dumbbell size={18} />} 
              label="Workout Lab" 
            />
            <NavButton 
              active={activeTab === 'coach'} 
              onClick={() => onTabChange('coach')} 
              icon={<MessageSquare size={18} />} 
              label="AI Coach" 
            />
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 p-2 flex justify-around z-50 pb-safe">
         <MobileNavButton 
            active={activeTab === 'dashboard'} 
            onClick={() => onTabChange('dashboard')} 
            icon={<LayoutDashboard size={24} />} 
            label="Home" 
          />
          <MobileNavButton 
            active={activeTab === 'generator'} 
            onClick={() => onTabChange('generator')} 
            icon={<Dumbbell size={24} />} 
            label="Workouts" 
          />
          <MobileNavButton 
            active={activeTab === 'coach'} 
            onClick={() => onTabChange('coach')} 
            icon={<MessageSquare size={24} />} 
            label="Coach" 
          />
      </div>

      {/* Main Content */}
      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-6 pb-24 md:pb-6">
        {children}
      </main>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 font-medium text-sm ${
      active 
        ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' 
        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const MobileNavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
      active ? 'text-emerald-400' : 'text-slate-500'
    }`}
  >
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </button>
);

export default Layout;