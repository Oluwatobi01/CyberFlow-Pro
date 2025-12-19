import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import LogSymptomsModal from './components/LogSymptomsModal';
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import Pregnancy from './pages/Pregnancy';
import Insights from './pages/Insights';
import Community from './pages/Community';
import Profile from './pages/Profile';
import Article from './pages/Article';
import Shop from './pages/Shop';
import Chat from './pages/Chat';
import { Page } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  // Initialize Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(prev => !prev);

  const handleOpenLogModal = () => setIsLogModalOpen(true);

  const renderContent = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard onNavigate={setCurrentPage} onOpenLogModal={handleOpenLogModal} />;
      case Page.CALENDAR:
        return <Calendar onNavigate={setCurrentPage} onOpenLogModal={handleOpenLogModal} />;
      case Page.PREGNANCY:
        return <Pregnancy onNavigate={setCurrentPage} onOpenLogModal={handleOpenLogModal} />;
      case Page.INSIGHTS:
        return <Insights onNavigate={setCurrentPage} onOpenLogModal={handleOpenLogModal} />;
      case Page.COMMUNITY:
        return <Community onNavigate={setCurrentPage} onOpenLogModal={handleOpenLogModal} />;
      case Page.PROFILE:
        return <Profile />;
      case Page.ARTICLE:
        return <Article onNavigate={setCurrentPage} />;
      case Page.SHOP:
        return <Shop onNavigate={setCurrentPage} />;
      case Page.CHAT:
        return <Chat onNavigate={setCurrentPage} />;
      default:
        return <Dashboard onNavigate={setCurrentPage} onOpenLogModal={handleOpenLogModal} />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case Page.DASHBOARD: return 'Dashboard';
      case Page.CALENDAR: return 'Cycle Tracker';
      case Page.PREGNANCY: return 'Pregnancy Hub';
      case Page.INSIGHTS: return 'Insights';
      case Page.COMMUNITY: return 'Community';
      case Page.PROFILE: return 'Profile';
      case Page.ARTICLE: return 'Deep Dive';
      case Page.SHOP: return 'Cycle Shop';
      case Page.CHAT: return 'Cyber Oracle';
      default: return 'Flow';
    }
  };

  return (
    <div className="flex h-screen w-full bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        onOpenLogModal={handleOpenLogModal}
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Background Glow (Desktop) */}
        <div className="absolute top-0 left-0 w-full h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

        {/* Header */}
        <header className="flex-none px-6 py-4 md:px-10 md:py-6 z-10 flex items-center justify-between border-b border-transparent md:border-gray-200 dark:md:border-surface-border">
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="text-xl font-bold font-display">{getPageTitle()}</h1>
          </div>

          {/* Desktop Title / Welcome */}
          <div className="hidden md:flex flex-col">
             {currentPage === Page.DASHBOARD ? (
                 <h2 className="text-2xl font-bold font-display">Welcome back, Alex</h2>
             ) : (
                <h2 className="text-2xl font-bold font-display">{getPageTitle()}</h2>
             )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
             <div className="hidden md:block relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 dark:text-text-muted text-[20px]">search</span>
                <input className="pl-10 pr-4 py-2 rounded-lg bg-white dark:bg-surface-dark border border-gray-200 dark:border-surface-border text-sm focus:ring-2 focus:ring-primary focus:outline-none w-64 transition-all" placeholder="Search..." />
             </div>
             <button className="p-2 rounded-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-surface-border hover:border-primary text-gray-500 dark:text-text-muted hover:text-primary transition-all relative">
               <span className="material-symbols-outlined">notifications</span>
               <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
             </button>
             <div 
               className="h-10 w-10 rounded-full bg-cover bg-center border border-gray-200 dark:border-surface-border cursor-pointer hover:ring-2 hover:ring-primary transition-all" 
               style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCL2lzR0nRpfyTPVdBJAcgcSoGuQtxckXA-RJN3ELVqokHvp_ooFqd6XvZ90NvO395ZoEblF2RicH_fpFObiI4yqgC80t7bI7ltfeade1icRj8QGOOhJI5p0LGIvGxRiLjLLHaiRLpND1ae4rFOlMMe-MgjdIlUGgHRMhDGZ-iYx6WQxQVQtvdOOJ6t-bUSwaCsrU6c4ZIWYffX-8tlxX4HyqDR6Rx5Tx40zTW2sTBsMiIG1zbrNLv2DIiMvX1dwQwhUt9n2mF4aA")' }}
               onClick={() => setCurrentPage(Page.PROFILE)}
             ></div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 z-10 scroll-smooth">
          {renderContent()}
        </main>
      </div>

      {/* Global Modals */}
      <LogSymptomsModal 
        isOpen={isLogModalOpen} 
        onClose={() => setIsLogModalOpen(false)} 
      />
    </div>
  );
}

export default App;