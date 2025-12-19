import React from 'react';
import { PageProps, Page } from '../types';

const Calendar: React.FC<PageProps> = ({ onNavigate, onOpenLogModal }) => {
  return (
    <div className="flex flex-col xl:flex-row gap-6 h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Calendar Section */}
      <div className="flex-1 bg-white dark:bg-card-dark rounded-2xl border border-gray-200 dark:border-surface-border shadow-sm overflow-hidden flex flex-col">
        {/* Calendar Header */}
        <div className="p-6 flex items-center justify-between border-b border-gray-200 dark:border-surface-border">
          <div className="flex flex-col gap-1">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display">October 2023</h2>
            <div className="flex gap-4 text-xs font-medium text-gray-500 dark:text-text-muted">
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary"></span> Period</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-purple-400"></span> Ovulation</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full border border-primary border-dashed"></span> Prediction</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-surface-border rounded-lg p-1">
            <button className="p-2 rounded-md hover:bg-white dark:hover:bg-[#5d2d55] text-gray-600 dark:text-white transition-colors">
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>
            <button className="px-3 py-1 text-sm font-bold text-slate-900 dark:text-white">Today</button>
            <button className="p-2 rounded-md hover:bg-white dark:hover:bg-[#5d2d55] text-gray-600 dark:text-white transition-colors">
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="p-6">
          <div className="grid grid-cols-7 mb-4">
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
              <div key={day} className="text-center text-sm font-bold text-gray-400 dark:text-text-muted py-2">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2 lg:gap-4 auto-rows-fr">
            {/* Empty days */}
            {[1, 2, 3].map(i => <div key={`empty-${i}`} className="aspect-square"></div>)}
            
            {/* Days 1-3 */}
            {[1, 2, 3].map(d => (
              <button key={d} className="group aspect-square relative rounded-xl hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors border border-transparent hover:border-surface-border flex flex-col items-center justify-start pt-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{d}</span>
              </button>
            ))}

            {/* Day 4 - Period Start */}
            <button className="group aspect-square relative rounded-xl bg-primary/10 border border-primary/30 flex flex-col items-center justify-start pt-2">
              <span className="text-sm font-bold text-primary">4</span>
              <div className="mt-1 size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(236,19,200,0.6)]"></div>
              <span className="mt-2 text-[10px] text-primary hidden lg:block font-medium">Flow</span>
            </button>

            {/* Day 5 & 6 - Heavy */}
            {[5, 6].map(d => (
              <button key={d} className="group aspect-square relative rounded-xl bg-primary text-white shadow-[0_0_15px_rgba(236,19,200,0.4)] flex flex-col items-center justify-start pt-2">
                <span className="text-sm font-bold">{d}</span>
                <span className="material-symbols-outlined !text-base mt-1">water_drop</span>
              </button>
            ))}

            {/* Day 7 - Medium */}
            <button className="group aspect-square relative rounded-xl bg-primary/80 text-white flex flex-col items-center justify-start pt-2">
              <span className="text-sm font-bold">7</span>
              <div className="flex gap-0.5 mt-2">
                <span className="size-1.5 rounded-full bg-white"></span>
                <span className="size-1.5 rounded-full bg-white/50"></span>
              </div>
            </button>

             {/* Day 8 - Light */}
            <button className="group aspect-square relative rounded-xl bg-primary/40 text-white flex flex-col items-center justify-start pt-2">
              <span className="text-sm font-bold">8</span>
              <div className="mt-2 size-1.5 rounded-full bg-white"></div>
            </button>

            {/* Regular days */}
            {[9, 10, 11].map(d => (
              <button key={d} className="group aspect-square relative rounded-xl hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors flex flex-col items-center justify-start pt-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{d}</span>
              </button>
            ))}

            {/* Day 12 - Today */}
            <button 
              onClick={onOpenLogModal}
              className="group aspect-square relative rounded-xl bg-surface-dark dark:bg-gray-700 border-2 border-white dark:border-white text-white flex flex-col items-center justify-start pt-2 shadow-lg scale-105 z-10 cursor-pointer"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Today</span>
              <span className="text-xl font-bold">12</span>
            </button>

            {/* Fertile Window Start */}
            {[13, 14].map(d => (
              <button key={d} className="group aspect-square relative rounded-xl bg-purple-500/10 border border-purple-500/20 flex flex-col items-center justify-start pt-2">
                <span className="text-sm font-medium text-purple-400">{d}</span>
                <span className="material-symbols-outlined !text-xs mt-2 text-purple-400">favorite</span>
              </button>
            ))}

            {/* Ovulation */}
            <button className="group aspect-square relative rounded-xl bg-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] flex flex-col items-center justify-start pt-2">
              <span className="text-sm font-bold">15</span>
              <span className="text-[10px] font-bold mt-1 uppercase tracking-wide">Ovulation</span>
              <span className="material-symbols-outlined !text-sm mt-0.5 animate-bounce">egg_alt</span>
            </button>

             {/* Post Ovulation */}
             {[16, 17].map(d => (
              <button key={d} className="group aspect-square relative rounded-xl bg-purple-500/10 border border-purple-500/20 flex flex-col items-center justify-start pt-2">
                <span className="text-sm font-medium text-purple-400">{d}</span>
              </button>
            ))}

             {/* Rest of month */}
             {[18, 19, 20, 21, 22, 23, 24].map(d => (
              <button key={d} className="group aspect-square relative rounded-xl hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors flex flex-col items-center justify-start pt-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{d}</span>
                {d === 21 && <span className="material-symbols-outlined !text-xs mt-auto mb-2 text-yellow-500" title="Predicted PMS">mood_bad</span>}
                {d === 24 && <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-auto mb-2">PMS</span>}
              </button>
            ))}

             {/* Predictions */}
             {[25, 26, 27, 28, 29, 30, 31].map(d => (
               <button key={d} className={`group aspect-square relative rounded-xl flex flex-col items-center justify-start pt-2 ${d <= 29 ? 'border border-dashed border-primary bg-primary/5 opacity-70' : 'hover:bg-gray-100 dark:hover:bg-surface-dark'}`}>
                <span className={`text-sm font-medium ${d <= 29 ? 'text-primary' : 'text-gray-700 dark:text-gray-300'}`}>{d}</span>
                {d === 25 && <span className="material-symbols-outlined !text-xs mt-auto mb-2 text-primary">water_drop</span>}
              </button>
            ))}

          </div>
        </div>
      </div>

      {/* Right Sidebar / Widget Column */}
      <div className="w-full xl:w-80 flex flex-col gap-6">
        
        {/* Today's Log */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-gray-200 dark:border-surface-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-lg font-display">Today's Log</h3>
            <span 
              onClick={onOpenLogModal}
              className="text-xs text-primary font-medium cursor-pointer hover:underline"
            >
              Edit
            </span>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-surface-dark">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400">
                  <span className="material-symbols-outlined !text-xl">mood</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Mood</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Happy, Energetic</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-surface-dark">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
                  <span className="material-symbols-outlined !text-xl">ecg_heart</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Symptoms</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Mild Cramps</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-surface-dark">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                  <span className="material-symbols-outlined !text-xl">water_medium</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Flow</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">None</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Insight */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-gray-200 dark:border-surface-border p-5 overflow-hidden relative">
          <div className="absolute -right-6 -top-6 text-primary/5">
            <span className="material-symbols-outlined !text-9xl">lightbulb</span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-3 relative z-10 font-display">Daily Insight</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed relative z-10">
            You are in your <strong>Follicular Phase</strong>. Energy levels are rising! It's a great time to start new projects or hit a personal best in the gym. 
          </p>
          <button 
            onClick={() => onNavigate(Page.ARTICLE)}
            className="mt-4 text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all relative z-10"
          >
            Read more <span className="material-symbols-outlined !text-base">arrow_forward</span>
          </button>
        </div>

        {/* Shop Placeholder */}
        <div 
          onClick={() => onNavigate(Page.SHOP)}
          className="rounded-xl overflow-hidden relative h-40 group cursor-pointer shadow-lg"
        >
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAKDpi7R5yVjYE52tDrpg8MCCNRZXBNNSxxn__qJwBr_2OTG_shkxMqcHqME4H5mfa5FZ8YKByrmZO2VbHoJ01dNVG5wiCjOkGCMYBvxeYCwszCQ5WQZ5AsbbgnpUp4BjUHGWNlhMCvWK4ycP3E4PbuZ27rS1J9Sdt_70IMLFtdn_eiNnFbCjDLrEgDs1H5FAmJgogXOvSrLLxOSzFpo_-dZE8eIyh5NSkIb46Duhbr1qyRMQEOvkThva7ngN5MJ-pF1HaCA7UMrA")' }}></div>
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
          <div className="absolute bottom-0 left-0 p-5 w-full">
            <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Cycle Shop</p>
            <h4 className="text-white font-bold text-lg leading-tight font-display">Organic Care Essentials</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;