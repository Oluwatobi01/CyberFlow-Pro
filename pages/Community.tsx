import React from 'react';
import { PageProps, Page } from '../types';

const Community: React.FC<PageProps> = ({ onNavigate }) => {
  const posts = [
    {
      id: 1,
      user: 'Luna_Love',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoyZEMevBoU0-vif08W-_-T2rZ_H5ekLgF6gowhDS2Ps6DguuRozM0qkAybOSutKd5MIAC7gvq8Oq4__Q9dvzPBXhZG5Kw61in9xoT4cL1mAWk6oAz9EnvvH4zJzc5-FlJjJc5uXWz_ahIeif_s7PRq2Wjekivh3VMnJ9Erb6h0xObIJixd1HxBe9L59Iwl3RwTvdYL9uBcJlP-SWbg5tRZPncNqrD87TRuzGYCnkMVkUMGHkMt3DNtO1JmOAdeCli42mivBtSxw',
      time: '2h ago',
      content: 'Just realized my entire personality changes during ovulation. I am literally a goddess right now. Anyone else feel invincible? 💅✨ #OvulationEnergy #CycleSyncing',
      likes: 124,
      comments: 18,
      tag: 'Vibe Check'
    },
    {
      id: 2,
      user: 'FitGirl_99',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKDpi7R5yVjYE52tDrpg8MCCNRZXBNNSxxn__qJwBr_2OTG_shkxMqcHqME4H5mfa5FZ8YKByrmZO2VbHoJ01dNVG5wiCjOkGCMYBvxeYCwszCQ5WQZ5AsbbgnpUp4BjUHGWNlhMCvWK4ycP3E4PbuZ27rS1J9Sdt_70IMLFtdn_eiNnFbCjDLrEgDs1H5FAmJgogXOvSrLLxOSzFpo_-dZE8eIyh5NSkIb46Duhbr1qyRMQEOvkThva7ngN5MJ-pF1HaCA7UMrA',
      time: '4h ago',
      content: 'Is it worth upgrading to the premium tracking for basal body temp? I\'m trying to get super precise with my phases. Drop your experiences below! 👇',
      likes: 45,
      comments: 32,
      tag: 'Advice'
    },
    {
      id: 3,
      user: 'KetoQueen',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAYV_JkKa24NfvXFmYmHE1TGl17hTKpUnLu6JmM7zpGher916J1v05BG5JMC7oJcMqcH7FqdhKHFGbIBrKsd_kOqxe2MIikEW02JEzA6ZAOiNENbMih9s84JCT9iRON3TPl2M0T5iH3_48MMRFtox66DC4L6NEKL7d8ZObBJmfdAzFj6Mh1ttRUlpGEyagroZ_vtc63i-Y-nANM3jduOYwr8zBTw6IBrZGOJ485rmVNexkt3TJGdpCMuUFo-nHwrfRDW8Hlgp7BA',
      time: '6h ago',
      content: 'Luteal phase cravings are hitting HARD. 🍫🥜 If I eat one more jar of peanut butter I might turn into a legume. Send help (or more snacks).',
      likes: 892,
      comments: 156,
      tag: 'Rant'
    }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full animate-in fade-in slide-in-from-bottom-8 duration-500">
      
      {/* Main Feed */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Create Post Input */}
        <div className="bg-white dark:bg-card-dark p-4 rounded-xl border border-gray-200 dark:border-surface-border shadow-sm flex gap-4">
          <div className="h-10 w-10 rounded-full bg-cover bg-center shrink-0 border border-gray-200 dark:border-surface-border" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCL2lzR0nRpfyTPVdBJAcgcSoGuQtxckXA-RJN3ELVqokHvp_ooFqd6XvZ90NvO395ZoEblF2RicH_fpFObiI4yqgC80t7bI7ltfeade1icRj8QGOOhJI5p0LGIvGxRiLjLLHaiRLpND1ae4rFOlMMe-MgjdIlUGgHRMhDGZ-iYx6WQxQVQtvdOOJ6t-bUSwaCsrU6c4ZIWYffX-8tlxX4HyqDR6Rx5Tx40zTW2sTBsMiIG1zbrNLv2DIiMvX1dwQwhUt9n2mF4aA")' }}></div>
          <div className="flex-1">
            <input 
              type="text" 
              placeholder="Share your vibe, ask a question, or vent..." 
              className="w-full bg-gray-50 dark:bg-surface-dark border-none rounded-lg px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-gray-400 focus:ring-1 focus:ring-primary mb-3"
            />
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <button className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[20px]">image</span></button>
                <button className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span></button>
                <button className="text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[20px]">tag</span></button>
              </div>
              <button className="px-4 py-1.5 bg-primary hover:bg-primary-dark text-white text-xs font-bold rounded-full transition-colors">
                POST
              </button>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['Trending 🔥', 'My Squad', 'Pregnancy', 'TTC', 'Wellness', 'Rants'].map((tab, i) => (
            <button key={i} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${i === 0 ? 'bg-white dark:bg-white text-slate-900' : 'bg-white/5 dark:bg-card-dark text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-surface-border'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Posts Stream */}
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white dark:bg-card-dark p-6 rounded-xl border border-gray-200 dark:border-surface-border shadow-sm hover:border-primary/30 transition-colors group cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-full bg-cover bg-center border border-gray-200 dark:border-surface-border" style={{ backgroundImage: `url("${post.avatar}")` }}></div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-900 dark:text-white font-bold text-sm hover:underline">{post.user}</span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">• {post.time}</span>
                    </div>
                    <span className="inline-block px-2 py-0.5 rounded bg-surface-dark dark:bg-surface-border text-[10px] font-bold text-primary mt-1 uppercase tracking-wide">{post.tag}</span>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
              <p className="text-slate-800 dark:text-gray-200 text-sm leading-relaxed mb-4">
                {post.content}
              </p>
              <div className="flex items-center gap-6 border-t border-gray-100 dark:border-white/5 pt-3">
                <button className="flex items-center gap-1.5 text-gray-400 hover:text-pink-500 transition-colors group/like">
                  <span className="material-symbols-outlined text-[18px] group-hover/like:scale-110 transition-transform">favorite</span>
                  <span className="text-xs font-medium">{post.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 text-gray-400 hover:text-blue-400 transition-colors group/comment">
                  <span className="material-symbols-outlined text-[18px] group-hover/comment:scale-110 transition-transform">chat_bubble</span>
                  <span className="text-xs font-medium">{post.comments}</span>
                </button>
                <button className="flex items-center gap-1.5 text-gray-400 hover:text-green-400 transition-colors ml-auto">
                  <span className="material-symbols-outlined text-[18px]">share</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Sidebar - Trending & AI */}
      <div className="w-full lg:w-80 flex flex-col gap-6">
        
        {/* AI Oracle Card */}
        <div className="relative overflow-hidden rounded-2xl p-[1px] bg-gradient-to-br from-primary via-purple-500 to-blue-500">
           <div className="bg-slate-900 rounded-2xl p-6 h-full relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
             <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-primary/30 blur-3xl rounded-full"></div>
             
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-3">
                 <span className="material-symbols-outlined text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 font-bold animate-pulse">auto_awesome</span>
                 <h3 className="text-white font-bold font-display uppercase tracking-wider text-sm">Cyber Oracle</h3>
               </div>
               <p className="text-gray-300 text-xs mb-4 leading-relaxed">
                 AI-powered insights based on your cycle data. Ask me anything about your symptoms or phase.
               </p>
               <button 
                  onClick={() => onNavigate(Page.CHAT)}
                  className="w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
               >
                 Start Chat
                 <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
               </button>
             </div>
           </div>
        </div>

        {/* Trending Topics */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-gray-200 dark:border-surface-border p-5">
           <h3 className="text-slate-900 dark:text-white font-bold font-display mb-4">Trending Tags</h3>
           <div className="flex flex-col gap-3">
             {[
               { tag: '#CycleSyncing', posts: '12.5k posts' },
               { tag: '#PMSProblems', posts: '8.2k posts' },
               { tag: '#FertilityJourney', posts: '5k posts' },
               { tag: '#SelfCareSunday', posts: '3.4k posts' },
             ].map((item, i) => (
               <div key={i} className="flex justify-between items-center group cursor-pointer">
                 <div>
                   <p className="text-sm font-bold text-slate-700 dark:text-gray-300 group-hover:text-primary transition-colors">{item.tag}</p>
                   <p className="text-xs text-gray-400">{item.posts}</p>
                 </div>
                 <span className="material-symbols-outlined text-gray-400 text-[16px] group-hover:translate-x-1 transition-transform">chevron_right</span>
               </div>
             ))}
           </div>
        </div>

         {/* Squad Suggestions */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-gray-200 dark:border-surface-border p-5">
           <h3 className="text-slate-900 dark:text-white font-bold font-display mb-4">Suggested for You</h3>
           <div className="flex flex-col gap-4">
             {[
               { name: 'Dr. Sarah', role: 'OBGYN', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkguvmGSQqP3gjF-6czAFuKq5u9aNboQvOrcUviikGnKqctHedsfn9-G2flTLVfWZ3Rx0C8R_n1-ZyLOUAYeQmH2TmZ7UqhVqIue1EcIyKpm9ehsBVRMxT6y_7IGP6rSY7yPE1zpw7WOUkC21lLM5jEkNi1rucr17KJdwVQMiLeMnXzt0jZ0Un3LNVu7M7M0Xn-yUGPmh7upFemLr3csBbgJpGEAT_lEGbnq2QrQ9oWJuSyqgLEO86VFFazuIbagH1DaBsy5571g' },
               { name: 'YogaWithAdriene', role: 'Wellness', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFsxEWAEu7q8baEkGjpKzg4U6vDu9EwmdfGBUGAt9rmyyFhwr0N4gXgmCNx8U5RWI7ogD0DdcMJ7zeFpWsuMu2UDtp16hcjmrqQTQ5esma8yIH-lOq5xuSKFjxUUP1tqDMV7lEwxmX6juDeEm7pwCWmNREN_3tBKZw0mxwHvdocqI8UB5tJdw5xD1XIN4rNhREZeQmXES2GIsY7xX_ZSwo2zoCvNkq8AgZa-C53HuYi1QmNgEgsXa9ECibMaRnhmYqG68_o717dA' },
             ].map((item, i) => (
               <div key={i} className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                   <div className="h-9 w-9 rounded-full bg-cover bg-center" style={{ backgroundImage: `url("${item.img}")` }}></div>
                   <div>
                     <p className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</p>
                     <p className="text-xs text-gray-500">{item.role}</p>
                   </div>
                 </div>
                 <button className="text-primary text-xs font-bold border border-primary/30 px-3 py-1 rounded-full hover:bg-primary hover:text-white transition-all">
                   Follow
                 </button>
               </div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default Community;