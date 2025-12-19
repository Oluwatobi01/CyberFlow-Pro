import React from 'react';
import { PageProps, Page } from '../types';

const Insights: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl md:text-4xl font-bold leading-tight font-display">The Daily Drop</h1>
          <p className="text-gray-500 dark:text-text-muted mt-2 text-lg">Hey Sarah, here’s what your Luteal Phase needs right now.</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-sm font-medium text-primary uppercase tracking-wider">Cycle Day 24</p>
        </div>
      </div>

      {/* Featured Hero Card */}
      <div className="w-full">
        <div 
          onClick={() => onNavigate(Page.ARTICLE)}
          className="flex flex-col md:flex-row items-stretch justify-start rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-surface-dark group cursor-pointer hover:shadow-primary/20 transition-all duration-300 border border-transparent hover:border-primary/30"
        >
          <div className="w-full md:w-3/5 bg-center bg-no-repeat bg-cover min-h-[300px] relative" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBL0l2Cjs8SZfT2V0BGKRfKdIHOG5zwYTxHnTMoTsaac75VkOCAko48SuFYMcNYNqT5EICLZgsmgFe375binQn_G95D3IXc-H6h5rr0iJ-A2WcScE8CB-E90IMkIMUTMPwtW5ucEHXKdKHoB7cQWlv9HfYxCVGv_WQ8NuUpDY9BtpmhA3VErh_V3YffzRZqoaO2z4Abft00n8WEe7DnSLjOsqMxecFCRo9iyLA9sHnUKqqaLuydCF93yJT1c400PTLSbUQl5Fb2lw")' }}>
            <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">Editor's Pick</div>
          </div>
          <div className="flex w-full md:w-2/5 flex-col items-start justify-center gap-4 p-6 md:p-10 relative">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-lg">verified</span>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-text-muted">Expert Crafted</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-2xl md:text-3xl font-bold leading-tight tracking-tight group-hover:text-primary transition-colors font-display">5 Myths About Ovulation You Need to Stop Believing</h2>
            <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed line-clamp-3">Expert-crafted insight for your Luteal Phase. Stop guessing and start knowing exactly what your body is doing right now.</p>
            <div className="flex items-center gap-4 mt-4 w-full justify-between">
              <button className="flex items-center justify-center rounded-lg h-10 px-6 bg-primary hover:bg-primary-dark text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all transform active:scale-95">
                Get the Tea
              </button>
              <div className="flex gap-3">
                <button className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">bookmark</span></button>
                <button className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">share</span></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-5 shadow-lg shadow-primary/25 transition-transform hover:scale-105">
          <p className="text-sm font-bold whitespace-nowrap">For You</p>
        </button>
        {['Period Power', 'Fertility 101', 'Sex & Relationships', 'Myth Busting', 'Wellness'].map((filter, i) => (
          <button key={i} className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-transparent text-gray-600 dark:text-gray-300 px-5 hover:bg-gray-100 dark:hover:bg-surface-border transition-all whitespace-nowrap group">
            <p className="text-sm font-medium">{filter}</p>
          </button>
        ))}
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="col-span-1 md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
           {/* Quick Tip Card (Primary Color) */}
           <div className="sm:col-span-2 bg-primary rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/10 rounded-full blur-2xl"></div>
            <div className="relative z-10 flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-white">lightbulb</span>
                <span className="text-white/90 text-xs font-bold uppercase tracking-wider">Daily Wellness Tip</span>
              </div>
              <h3 className="text-white text-2xl font-bold leading-tight mb-2 font-display">Eat Magnesium-rich foods today.</h3>
              <p className="text-white/90 text-base">Dark chocolate, avocados, and nuts can help reduce upcoming PMS symptoms. You're welcome.</p>
            </div>
            <div className="relative z-10 shrink-0">
              <button 
                onClick={() => onNavigate(Page.ARTICLE)}
                className="bg-white text-primary hover:bg-gray-100 px-6 py-2.5 rounded-lg font-bold text-sm shadow-md transition-colors whitespace-nowrap"
              >
                See Nutrition Guide
              </button>
            </div>
          </div>
          
          {/* Article Card */}
          <div 
            onClick={() => onNavigate(Page.ARTICLE)}
            className="flex flex-col bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-gray-100 dark:border-transparent cursor-pointer"
          >
            <div className="h-48 bg-cover bg-center relative" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAiytHSW0TvapG6B8NrzVtoiaYlhghshbzhCsyy2Te9ZRdoX1gdtGUUXkYajosb80wm53Myonm8yWUnZy__5KnPxh0hCYfbu_kAY0qZszpDwSRjHS9gWo5veyJTB743eqQbIXJD9y0mgL0D9EjhgEPHp7aJ21FfwyDF987b2P6wm_YqIy_UjrNEJWsRwTglosx2DVi79pw_PPxGuAabkH3mAULlRF4htYDlYVJcvK2qLqr-53IymFDeyluCILDlYO_TSGDbcFjsZw")' }}>
              <div className="absolute top-3 right-3 bg-white dark:bg-[#22111f] rounded-full p-1.5 shadow-md">
                <span className="material-symbols-outlined text-primary text-sm">bookmark_border</span>
              </div>
            </div>
            <div className="p-5 flex flex-col flex-1 gap-3">
              <div className="flex items-center gap-2">
                <span className="text-primary text-xs font-bold uppercase tracking-wide">Fertility</span>
              </div>
              <h3 className="text-slate-900 dark:text-white text-xl font-bold leading-tight group-hover:text-primary transition-colors font-display">The Egg's Journey: What actually happens?</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">From follicle to fallopian tube, understand the biological magic happening inside you every month.</p>
              <div className="mt-auto pt-4 flex items-center justify-between">
                <span className="text-xs text-gray-400 dark:text-gray-500">5 min read</span>
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 hover:text-primary cursor-pointer">share</span>
              </div>
            </div>
          </div>

          {/* Article Card 2 */}
          <div 
            onClick={() => onNavigate(Page.ARTICLE)}
            className="flex flex-col bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-gray-100 dark:border-transparent cursor-pointer"
          >
            <div className="h-48 bg-cover bg-center relative" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCAYV_JkKa24NfvXFmYmHE1TGl17hTKpUnLu6JmM7zpGher916J1v05BG5JMC7oJcMqcH7FqdhKHFGbIBrKsd_kOqxe2MIikEW02JEzA6ZAOiNENbMih9s84JCT9iRON3TPl2M0T5iH3_48MMRFtox66DC4L6NEKL7d8ZObBJmfdAzFj6Mh1ttRUlpGEyagroZ_vtc63i-Y-nANM3jduOYwr8zBTw6IBrZGOJ485rmVNexkt3TJGdpCMuUFo-nHwrfRDW8Hlgp7BA")' }}>
            </div>
            <div className="p-5 flex flex-col flex-1 gap-3">
              <div className="flex items-center gap-2">
                <span className="text-primary text-xs font-bold uppercase tracking-wide">Relationships</span>
              </div>
              <h3 className="text-slate-900 dark:text-white text-xl font-bold leading-tight group-hover:text-primary transition-colors font-display">Navigating "The Talk" with a new partner</h3>
              <div className="mt-auto pt-4 flex items-center justify-between">
                <span className="text-xs text-gray-400 dark:text-gray-500">4 min read</span>
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 hover:text-primary cursor-pointer">share</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
           <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-transparent">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-900 dark:text-white text-lg font-bold font-display">Trending Now</h3>
              <span className="material-symbols-outlined text-primary">trending_up</span>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { title: 'Is Cycle Syncing actually real?', reads: '12.5k' },
                { title: 'Best yoga poses for cramps', reads: '8.2k' },
                { title: 'Understanding your discharge (TMI but needed)', reads: '6k' },
              ].map((item, i) => (
                <div key={i} className="group flex gap-3 items-start cursor-pointer" onClick={() => onNavigate(Page.ARTICLE)}>
                  <span className="text-2xl font-bold text-gray-700 dark:text-gray-600 group-hover:text-primary">{i + 1}</span>
                  <div>
                    <p className="text-gray-800 dark:text-gray-200 font-medium text-sm group-hover:text-primary transition-colors">{item.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.reads} reads</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-[#482342] to-[#22101f] border border-primary/20">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <span className="material-symbols-outlined text-6xl text-white">forum</span>
            </div>
            <h3 className="text-white text-lg font-bold mb-2 font-display">Community Buzz</h3>
            <p className="text-gray-300 text-sm mb-4">"Does anyone else get super energetic right before their period?"</p>
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                 <div className="size-8 rounded-full border-2 border-[#22101f] bg-gray-400"></div>
                 <div className="size-8 rounded-full border-2 border-[#22101f] bg-gray-600"></div>
                 <div className="size-8 rounded-full border-2 border-[#22101f] bg-gray-700 text-white text-xs flex items-center justify-center font-bold">+12</div>
              </div>
              <button 
                onClick={() => onNavigate(Page.COMMUNITY)}
                className="text-primary text-sm font-bold hover:underline"
              >
                Join Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;