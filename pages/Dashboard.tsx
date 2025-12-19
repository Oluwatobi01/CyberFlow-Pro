import React from 'react';
import { PageProps, Page } from '../types';

const Dashboard: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto animate-in fade-in zoom-in duration-300">
      
      {/* Bento Grid Row 1: Status & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Cycle Status Card */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-9xl text-white">water_drop</span>
          </div>
          <div className="flex justify-between items-start mb-8 relative z-10">
            <div>
              <p className="text-text-muted font-medium uppercase tracking-wider text-xs mb-1 font-display">Current Cycle Status</p>
              <h3 className="text-slate-900 dark:text-white text-5xl md:text-6xl font-black tracking-tighter font-display">
                DAY 12 <span className="text-2xl text-text-muted font-normal ml-2">/ 28</span>
              </h3>
            </div>
            <div className="px-3 py-1 rounded-full border border-accent-green/30 bg-accent-green/10 text-accent-green text-xs font-bold uppercase tracking-wider animate-pulse">
              Low Chance
            </div>
          </div>
          <div className="flex flex-col gap-4 relative z-10">
            <div className="flex justify-between items-end">
              <p className="text-slate-900 dark:text-white text-sm font-medium">Follicular Phase</p>
              <p className="text-primary text-sm font-bold">42% Complete</p>
            </div>
            <div className="w-full bg-surface-border rounded-full h-4 overflow-hidden shadow-inner">
              <div className="h-full bg-gradient-to-r from-primary-dark to-primary relative" style={{ width: '42%' }}>
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-20"></div>
              </div>
            </div>
            <p className="text-text-muted text-sm">Estrogen is rising. You might feel more energetic and social today.</p>
          </div>
        </div>

        {/* Side Stats Stack */}
        <div className="flex flex-col gap-6">
          {/* Prediction Card */}
          <div className="flex-1 glass-panel rounded-2xl p-6 flex flex-col justify-center border-l-4 border-l-primary">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary">event_upcoming</span>
              <p className="text-text-muted text-xs font-bold uppercase tracking-wider">Next Period</p>
            </div>
            <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight font-display">16 Days</p>
            <p className="text-text-muted text-sm mt-1">~ June 24th <span className="text-accent-green ml-2">98% Acc.</span></p>
          </div>
          {/* Secondary Stat */}
          <div className="flex-1 glass-panel rounded-2xl p-6 flex flex-col justify-center border-l-4 border-l-surface-border">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-accent-orange">egg_alt</span>
                  <p className="text-text-muted text-xs font-bold uppercase tracking-wider">Ovulation</p>
                </div>
                <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight font-display">4 Days</p>
              </div>
              <div className="bg-surface-border p-2 rounded-lg">
                <span className="material-symbols-outlined text-white">trending_up</span>
              </div>
            </div>
            <p className="text-text-muted text-sm mt-1">Window opens tomorrow</p>
          </div>
        </div>
      </div>

      {/* Row 2: The Forecast Strip */}
      <div className="w-full overflow-x-auto pb-2 no-scrollbar">
        <div className="flex min-w-max gap-4">
          <div className="glass-panel p-4 rounded-xl flex items-center justify-center flex-col min-w-[100px] border-primary border opacity-100 shadow-[0_0_15px_rgba(236,19,200,0.2)]">
            <p className="text-primary font-bold text-sm mb-2 font-display">TODAY</p>
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white mb-2 shadow-neon animate-bounce-slow">
              <span className="material-symbols-outlined text-lg">water_drop</span>
            </div>
            <p className="text-slate-900 dark:text-white text-xs font-medium">Spotting</p>
          </div>
          
          {[
            { day: 'THU 13', icon: 'sunny', label: 'High Energy' },
            { day: 'FRI 14', icon: 'favorite', label: 'High Libido' },
            { day: 'SAT 15', icon: 'fitness_center', label: 'Strength' },
            { day: 'SUN 16', icon: 'egg', label: 'Ovulation' },
            { day: 'MON 17', icon: 'mood', label: 'Stable' },
          ].map((item, i) => (
            <div key={i} className="glass-panel p-4 rounded-xl flex items-center justify-center flex-col min-w-[100px] hover:bg-surface-border/50 transition-colors cursor-pointer group">
              <p className="text-text-muted font-bold text-sm mb-2 group-hover:text-primary transition-colors font-display">{item.day}</p>
              <div className="h-10 w-10 rounded-full bg-surface-border flex items-center justify-center text-text-muted mb-2 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
              </div>
              <p className="text-text-muted text-xs group-hover:text-white transition-colors">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Row 3: Insights & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Vibe Check Chart */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 md:p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-slate-900 dark:text-white text-lg font-bold font-display">VIBE CHECK</h3>
              <p className="text-text-muted text-sm">Mood vs Cycle Phase</p>
            </div>
            <div className="flex gap-2">
              <button className="px-2 py-1 rounded bg-surface-border text-xs text-white">Week</button>
              <button className="px-2 py-1 rounded hover:bg-surface-border text-xs text-text-muted cursor-pointer transition-colors">Month</button>
            </div>
          </div>
          <div className="relative h-48 w-full">
            {/* SVG Chart */}
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 478 150">
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ec13c8" stopOpacity="0.2"></stop>
                  <stop offset="100%" stopColor="#ec13c8" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line stroke="#482342" strokeDasharray="4" strokeWidth="1" x1="0" x2="478" y1="30" y2="30"></line>
              <line stroke="#482342" strokeDasharray="4" strokeWidth="1" x1="0" x2="478" y1="75" y2="75"></line>
              <line stroke="#482342" strokeDasharray="4" strokeWidth="1" x1="0" x2="478" y1="120" y2="120"></line>
              {/* Area */}
              <path d="M0 109 C50 109, 80 40, 150 40 C220 40, 250 80, 320 80 C390 80, 420 20, 478 20 V150 H0 Z" fill="url(#chartGradient)"></path>
              {/* Line */}
              <path d="M0 109 C50 109, 80 40, 150 40 C220 40, 250 80, 320 80 C390 80, 420 20, 478 20" fill="none" stroke="#ec13c8" strokeLinecap="round" strokeWidth="3"></path>
              {/* Tooltip Point */}
              <circle className="animate-pulse" cx="150" cy="40" fill="#ec13c8" r="6" stroke="white" strokeWidth="2"></circle>
            </svg>
          </div>
          <div className="flex justify-between mt-2 px-2">
            <span className="text-xs text-text-muted">Mon</span>
            <span className="text-xs text-text-muted">Tue</span>
            <span className="text-xs text-slate-900 dark:text-white font-bold">Wed</span>
            <span className="text-xs text-text-muted">Thu</span>
            <span className="text-xs text-text-muted">Fri</span>
            <span className="text-xs text-text-muted">Sat</span>
            <span className="text-xs text-text-muted">Sun</span>
          </div>
        </div>

        {/* Insight/Article Card */}
        <div 
          className="glass-panel rounded-2xl p-0 overflow-hidden flex flex-col group cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => onNavigate(Page.ARTICLE)}
        >
          <div className="h-40 w-full bg-cover bg-center relative" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDoyZEMevBoU0-vif08W-_-T2rZ_H5ekLgF6gowhDS2Ps6DguuRozM0qkAybOSutKd5MIAC7gvq8Oq4__Q9dvzPBXhZG5Kw61in9xoT4cL1mAWk6oAz9EnvvH4zJzc5-FlJjJc5uXWz_ahIeif_s7PRq2Wjekivh3VMnJ9Erb6h0xObIJixd1HxBe9L59Iwl3RwTvdYL9uBcJlP-SWbg5tRZPncNqrD87TRuzGYCnkMVkUMGHkMt3DNtO1JmOAdeCli42mivBtSxw")' }}>
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10">
              BODY TALK
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between bg-surface-dark/50">
            <div>
              <h4 className="text-slate-900 dark:text-white text-lg font-bold leading-tight mb-2 font-display">Why you're feeling like a superhero today</h4>
              <p className="text-text-muted text-sm line-clamp-3">During the late follicular phase, rising estrogen levels can boost your mood, energy, and cognitive skills. It's the perfect time to tackle complex projects.</p>
            </div>
            <button className="mt-4 text-primary text-sm font-bold uppercase tracking-wider flex items-center gap-2 hover:gap-3 transition-all">
              Read Insight <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;