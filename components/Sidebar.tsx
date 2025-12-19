import React from 'react';
import { Page, NavItem } from '../types';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  darkMode: boolean;
  toggleTheme: () => void;
  onOpenLogModal: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { id: Page.DASHBOARD, label: 'Dashboard', icon: 'dashboard' },
  { id: Page.CALENDAR, label: 'Cycle Tracker', icon: 'track_changes' },
  { id: Page.PREGNANCY, label: 'Pregnancy Hub', icon: 'child_care' },
  { id: Page.INSIGHTS, label: 'Insights', icon: 'lightbulb' },
  { id: Page.COMMUNITY, label: 'Community', icon: 'forum' },
  { id: Page.PROFILE, label: 'Profile & Settings', icon: 'settings' },
];

const Sidebar: React.FC<SidebarProps> = ({ 
  currentPage, 
  onNavigate, 
  isMobileOpen, 
  onCloseMobile,
  darkMode,
  toggleTheme,
  onOpenLogModal
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed md:relative top-0 left-0 h-full w-64 bg-background-dark border-r border-surface-border
        z-50 transition-transform duration-300 ease-in-out flex flex-col justify-between
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="flex flex-col gap-8 p-4 h-full">
          {/* Brand */}
          <div className="flex gap-3 items-center px-2 mt-2">
            <div 
              className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10 border-2 border-primary shadow-neon" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCUAy_T8fPhhnzwPD3Y19LXnLwEroG-k_SMLx8J9WtyeHgrXyrQsOsy6MqCk6aW698k-UNgrsSIIFwMGDaeQYebqO8NPa1RfZ2l35BCrzIhn2bFhY7iZK4YoKoICK4pwjS8i2WkrbBXdItim09FnwYbMHUJZKbBmhTZo8ojwnI6N02-60W25Jh6ITfP6zhVC811EFp42fWR2Oe3srmPjPZ70LkjbuSbvAK73PIHdzIw7zkUuoUv0awZgHZLY_wGRgsWOIPkC7CZWA")' }}
            ></div>
            <div className="flex flex-col">
              <h1 className="text-white text-lg font-bold tracking-widest leading-none font-display">CYBERFLOW</h1>
              <p className="text-text-muted text-xs font-normal tracking-wide">PRO v2.4</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    onCloseMobile();
                  }}
                  className={`
                    flex items-center gap-3 px-3 py-3 rounded-lg transition-all group w-full text-left
                    ${isActive 
                      ? 'bg-surface-border border border-primary/30' 
                      : 'hover:bg-surface-border/50 border border-transparent'}
                  `}
                >
                  <span className={`
                    material-symbols-outlined transition-transform duration-300
                    ${isActive ? 'text-primary scale-110' : 'text-text-muted group-hover:text-white'}
                  `}>
                    {item.icon}
                  </span>
                  <p className={`
                    text-sm font-medium transition-colors font-display
                    ${isActive ? 'text-white' : 'text-text-muted group-hover:text-white'}
                  `}>
                    {item.label}
                  </p>
                </button>
              );
            })}
          </nav>

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* CTA & Theme */}
          <div className="flex flex-col gap-4">
            <button 
              onClick={toggleTheme}
              className="flex items-center justify-between p-3 rounded-lg bg-surface-dark border border-surface-border hover:border-primary/50 transition-colors"
            >
              <span className="text-white text-sm font-medium">Theme</span>
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-sm ${!darkMode ? 'text-yellow-400' : 'text-text-muted'}`}>light_mode</span>
                <div className={`w-10 h-5 rounded-full p-0.5 transition-colors ${darkMode ? 'bg-primary' : 'bg-gray-400'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </div>
                <span className={`material-symbols-outlined text-sm ${darkMode ? 'text-blue-400' : 'text-text-muted'}`}>dark_mode</span>
              </div>
            </button>

            <div className="p-4 rounded-xl bg-surface-dark border border-surface-border">
              <div className="flex justify-between items-start mb-2">
                <span className="text-white font-bold text-sm">Daily Streak</span>
                <span className="text-primary font-bold">🔥 12</span>
              </div>
              <div className="w-full bg-surface-border rounded-full h-1.5">
                <div className="bg-primary h-1.5 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            
            <button 
              onClick={() => {
                onOpenLogModal();
                onCloseMobile();
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg h-12 px-4 bg-primary hover:bg-primary-dark shadow-neon transition-all text-white text-sm font-bold tracking-wide uppercase"
            >
              <span className="material-symbols-outlined text-lg">edit_calendar</span>
              <span>Log Symptoms</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;