import React from 'react';
import { PageProps, Page } from '../types';

const Pregnancy: React.FC<PageProps> = ({ onNavigate, onOpenLogModal }) => {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-8 duration-500">
      
      {/* Welcome Header */}
      <div className="mb-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-primary mb-1 tracking-wider uppercase">Your Era · Week 24</p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            LEVEL 24 <span className="text-slate-400 dark:text-gray-600 font-normal">UNLOCKED</span>
          </h1>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => onNavigate(Page.CALENDAR)}
            className="h-10 px-4 rounded-lg border border-gray-200 dark:border-surface-border bg-white dark:bg-card-dark hover:bg-gray-50 dark:hover:bg-surface-dark text-slate-900 dark:text-white text-sm font-medium transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">calendar_month</span>
            Calendar
          </button>
          <button 
            onClick={onOpenLogModal}
            className="h-10 px-4 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-bold transition-colors flex items-center gap-2 shadow-neon"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Log Symptoms
          </button>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Main Tracker (Hero) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Hero Section */}
          <div className="bg-white dark:bg-card-dark rounded-xl overflow-hidden border border-gray-200 dark:border-surface-border relative group shadow-lg">
            <div className="absolute top-0 right-0 p-6 z-10">
              <span className="inline-flex items-center gap-1 bg-black/40 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/10">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                HEALTHY GROWTH
              </span>
            </div>
            <div className="flex flex-col md:flex-row h-full">
              {/* Visual */}
              <div className="w-full md:w-5/12 min-h-[300px] md:min-h-[400px] bg-black relative">
                <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAZNa2vag8JAkqfMswhaJ3EEP4lAsfZ_1eBn9PPajM1lT09Kr2vvNnJex610PJixHaLa7RCGpDFFkwM7pVtWbmR9iWedN1oj0VgPlFdlDGrEMkBqXMWxmUiXuQBsregw_SDDLcYgltL6DkdWxsbPtO9XEAIrc8bDh1h4zaTSpCyrGzR7RsO6thnQiOEGjiHoE8dKKe52OivorEUK16xPXI_KjMytuaSWqnUerc-xJcQyxjy6SSByYGY55vPKVi-tOjjvD5g7rFrpA")' }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xs font-bold tracking-widest uppercase text-primary mb-1">Comparison</p>
                  <h3 className="text-2xl font-bold leading-none mb-2 font-display">Retro Cassette</h3>
                  <p className="text-sm text-gray-300">Length: ~11.8 in • Weight: ~1.3 lbs</p>
                </div>
              </div>
              
              {/* Info */}
              <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between relative">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2 font-display">You're 60% through.</h2>
                    <p className="text-slate-600 dark:text-text-muted text-base leading-relaxed">
                      Baby is practicing breathing movements this week. Their brain is developing rapidly, and taste buds are starting to work. It's getting real.
                    </p>
                  </div>
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Trimester 2 Progress</span>
                      <span className="text-primary font-bold text-xl">24 <span className="text-sm text-slate-400 dark:text-text-muted font-normal">/ 40 wks</span></span>
                    </div>
                    <div className="h-4 bg-gray-100 dark:bg-[#381e35] rounded-full overflow-hidden relative">
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
                      <div className="h-full bg-primary relative w-[60%] shadow-[0_0_10px_#ec13c8]">
                        <div className="absolute top-0 right-0 bottom-0 w-1 bg-white/30"></div>
                      </div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs font-medium text-slate-400 dark:text-[#8a6584]">
                      <span>Week 1</span>
                      <span>Week 40</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 md:mt-0 flex gap-4">
                  <button className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-black h-12 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                    Full Weekly Report
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                  <button className="size-12 rounded-lg border border-gray-200 dark:border-surface-border flex items-center justify-center text-slate-500 dark:text-text-muted hover:text-primary dark:hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">share</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: 'timer', value: '112', label: 'Days Left', badge: 'ETA' },
              { icon: 'calendar_today', value: 'Oct 24', label: 'Next Appointment', badge: 'SOON' },
              { icon: 'monitor_weight', value: '145 lbs', label: 'Current Weight', trend: true },
              { icon: 'water_drop', value: '1.2/2.5L', label: 'Hydration', color: 'text-primary' }
            ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-card-dark p-5 rounded-lg border border-gray-200 dark:border-surface-border flex flex-col justify-between gap-4 group hover:border-primary/50 transition-colors shadow-sm">
                <div className="flex justify-between items-start">
                  <span className={`material-symbols-outlined text-slate-400 dark:text-text-muted group-hover:text-primary transition-colors ${stat.color ? stat.color : ''}`}>{stat.icon}</span>
                  {stat.badge && <span className="text-xs font-bold bg-gray-100 dark:bg-surface-dark text-slate-600 dark:text-text-muted px-2 py-0.5 rounded">{stat.badge}</span>}
                  {stat.trend && <span className="text-xs font-bold text-green-500 flex items-center"><span className="material-symbols-outlined text-[14px]">arrow_upward</span> 1.2</span>}
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white font-display">{stat.value}</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-text-muted uppercase tracking-wide">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Feed */}
           <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Expert Intel</h3>
              <button onClick={() => onNavigate(Page.INSIGHTS)} className="text-sm font-bold text-primary hover:text-primary-dark flex items-center gap-1">View All <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div 
                className="group cursor-pointer"
                onClick={() => onNavigate(Page.ARTICLE)}
              >
                <div className="rounded-lg overflow-hidden relative aspect-video mb-3 shadow-md">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkguvmGSQqP3gjF-6czAFuKq5u9aNboQvOrcUviikGnKqctHedsfn9-G2flTLVfWZ3Rx0C8R_n1-ZyLOUAYeQmH2TmZ7UqhVqIue1EcIyKpm9ehsBVRMxT6y_7IGP6rSY7yPE1zpw7WOUkC21lLM5jEkNi1rucr17KJdwVQMiLeMnXzt0jZ0Un3LNVu7M7M0Xn-yUGPmh7upFemLr3csBbgJpGEAT_lEGbnq2QrQ9oWJuSyqgLEO86VFFazuIbagH1DaBsy5571g" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Blog post" />
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur text-slate-900 dark:text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-primary">verified</span> DR. CHEN
                  </div>
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors font-display">Navigating work while expecting: A no-BS guide</h4>
              </div>
              <div 
                className="group cursor-pointer"
                onClick={() => onNavigate(Page.ARTICLE)}
              >
                <div className="rounded-lg overflow-hidden relative aspect-video mb-3 shadow-md">
                   <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFsxEWAEu7q8baEkGjpKzg4U6vDu9EwmdfGBUGAt9rmyyFhwr0N4gXgmCNx8U5RWI7ogD0DdcMJ7zeFpWsuMu2UDtp16hcjmrqQTQ5esma8yIH-lOq5xuSKFjxUUP1tqDMV7lEwxmX6juDeEm7pwCWmNREN_3tBKZw0mxwHvdocqI8UB5tJdw5xD1XIN4rNhREZeQmXES2GIsY7xX_ZSwo2zoCvNkq8AgZa-C53HuYi1QmNgEgsXa9ECibMaRnhmYqG68_o717dA" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity group-hover:scale-105 transition-transform duration-500" alt="Video thumb" />
                    <span className="material-symbols-outlined text-white text-[48px] absolute drop-shadow-lg group-hover:scale-110 transition-transform">play_circle</span>
                  </div>
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur text-slate-900 dark:text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-primary">verified</span> PHYSIO MARK
                  </div>
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors font-display">Pelvic Floor 101: Don't ignore this</h4>
              </div>
            </div>
           </div>
        </div>

        {/* Right Column: Quests */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-card-dark rounded-xl border border-gray-200 dark:border-surface-border p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">Daily Power-Ups</h3>
              <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">1/5 DONE</span>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Prenatal Vitamin', sub: 'With food, preferably' },
                { label: 'Drink 2.5L Water', sub: 'Hydration is key', checked: true },
                { label: '15 min Pelvic Floor', sub: 'Kegels or squats' },
                { label: 'Read "Week 24 Changes"', sub: '5 min read' }
              ].map((item, i) => (
                <label key={i} className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 dark:border-surface-border hover:bg-gray-50 dark:hover:bg-surface-dark transition-colors cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input type="checkbox" defaultChecked={item.checked} className="peer h-6 w-6 rounded border-2 border-slate-300 dark:border-slate-600 bg-transparent text-primary focus:ring-0 focus:ring-offset-0 transition-all checked:bg-primary checked:border-primary cursor-pointer" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 dark:text-white peer-checked:line-through peer-checked:text-slate-400 group-hover:text-primary transition-colors">{item.label}</p>
                    <p className="text-xs text-slate-500 dark:text-text-muted">{item.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-[#2a1326] to-card-dark rounded-xl border border-gray-200 dark:border-surface-border p-6 text-white relative overflow-hidden shadow-lg">
            <div className="absolute -right-4 -top-4 text-white/5 rotate-12">
              <span className="material-symbols-outlined text-[120px]">forum</span>
            </div>
            <h3 className="text-xl font-bold mb-4 relative z-10 font-display">Trending in Community</h3>
            <div className="space-y-4 relative z-10">
              <div className="flex gap-3 items-start border-b border-white/10 pb-3">
                <div className="size-8 rounded-full bg-pink-500 flex items-center justify-center text-xs font-bold">JD</div>
                <div>
                  <p className="text-sm font-medium leading-snug hover:text-primary cursor-pointer transition-colors">Has anyone tried pregnancy yoga for back pain?</p>
                  <p className="text-xs text-white/50 mt-1">24 replies • 2h ago</p>
                </div>
              </div>
              <button onClick={() => onNavigate(Page.COMMUNITY)} className="w-full py-2 text-sm font-bold text-center text-primary hover:text-white transition-colors">Join the Conversation</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pregnancy;