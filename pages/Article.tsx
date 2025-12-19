import React from 'react';
import { PageProps, Page } from '../types';

const Article: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-500 pb-20">
      
      {/* Navigation Breadcrumb */}
      <button 
        onClick={() => onNavigate(Page.INSIGHTS)}
        className="mb-6 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-primary transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Insights
      </button>

      {/* Hero Image */}
      <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl relative mb-8 group">
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBL0l2Cjs8SZfT2V0BGKRfKdIHOG5zwYTxHnTMoTsaac75VkOCAko48SuFYMcNYNqT5EICLZgsmgFe375binQn_G95D3IXc-H6h5rr0iJ-A2WcScE8CB-E90IMkIMUTMPwtW5ucEHXKdKHoB7cQWlv9HfYxCVGv_WQ8NuUpDY9BtpmhA3VErh_V3YffzRZqoaO2z4Abft00n8WEe7DnSLjOsqMxecFCRo9iyLA9sHnUKqqaLuydCF93yJT1c400PTLSbUQl5Fb2lw")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        <div className="absolute bottom-8 left-8 right-8">
          <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4 shadow-neon">Expert Intel</span>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight font-display mb-4">
            5 Myths About Ovulation You Need to Stop Believing
          </h1>
          <div className="flex items-center gap-4 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-cover bg-center border border-white/20" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkguvmGSQqP3gjF-6czAFuKq5u9aNboQvOrcUviikGnKqctHedsfn9-G2flTLVfWZ3Rx0C8R_n1-ZyLOUAYeQmH2TmZ7UqhVqIue1EcIyKpm9ehsBVRMxT6y_7IGP6rSY7yPE1zpw7WOUkC21lLM5jEkNi1rucr17KJdwVQMiLeMnXzt0jZ0Un3LNVu7M7M0Xn-yUGPmh7upFemLr3csBbgJpGEAT_lEGbnq2QrQ9oWJuSyqgLEO86VFFazuIbagH1DaBsy5571g")' }}></div>
              <span className="font-bold text-white">Dr. Sarah Chen</span>
            </div>
            <span>•</span>
            <span>6 min read</span>
            <span>•</span>
            <span>Oct 12, 2023</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Main Text */}
        <div className="lg:col-span-8">
          <div className="prose prose-lg dark:prose-invert prose-headings:font-display prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary-dark prose-img:rounded-2xl prose-img:shadow-lg">
            <p className="lead text-xl text-slate-600 dark:text-gray-300 font-medium">
              We've all heard the stories. "You can only get pregnant on day 14." "Pain implies fertility." Let's debunk the biology and get you the real data.
            </p>
            <p>
              Your body is not a clockwork machine; it's a dynamic biological system responsive to stress, nutrition, and environment. The "standard" 28-day cycle is actually a statistical average, not a rule.
            </p>
            <h3>Myth #1: Ovulation always happens on Day 14.</h3>
            <p>
              False. While textbooks love day 14, real-world data shows ovulation can occur anywhere from day 10 to day 22 in a healthy cycle. This is why calendar-only tracking methods (like the Rhythm Method) have such high failure rates.
            </p>
            <div className="bg-surface-dark/5 dark:bg-surface-border/30 p-6 rounded-xl border-l-4 border-primary my-8">
              <h4 className="text-primary font-bold uppercase tracking-wider text-sm mb-2">Pro Tip</h4>
              <p className="m-0 text-base italic">
                Track your cervical mucus and basal body temperature (BBT) for the most accurate window. The app's algorithm combines these for a 92% prediction accuracy.
              </p>
            </div>
            <h3>Myth #2: You can feel the egg release.</h3>
            <p>
              Mostly false. "Mittelschmerz" (middle pain) affects only about 20% of women. Relying on pain as a sign of fertility is unreliable. Instead, look for the "egg white" consistency in your discharge.
            </p>
            <p>
              Understanding your unique pattern is key. Use the <button onClick={() => onNavigate(Page.CALENDAR)} className="text-primary font-bold underline">Cycle Tracker</button> to log your specific symptoms and let our engine do the math.
            </p>
          </div>

          {/* Interaction Bar */}
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-white/10 flex items-center justify-between">
             <div className="flex gap-4">
                <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-surface-dark hover:bg-pink-100 dark:hover:bg-pink-900/20 text-slate-600 dark:text-gray-300 hover:text-pink-500 transition-colors">
                  <span className="material-symbols-outlined">favorite</span>
                  <span className="font-bold text-sm">1.2k</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-surface-dark hover:bg-blue-100 dark:hover:bg-blue-900/20 text-slate-600 dark:text-gray-300 hover:text-blue-500 transition-colors">
                  <span className="material-symbols-outlined">chat_bubble</span>
                  <span className="font-bold text-sm">48</span>
                </button>
             </div>
             <button className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
                <span className="material-symbols-outlined">share</span>
                <span className="font-bold text-sm">Share Article</span>
             </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="bg-white dark:bg-card-dark p-6 rounded-2xl border border-gray-200 dark:border-surface-border sticky top-8">
            <h3 className="font-display font-bold text-lg mb-4 text-slate-900 dark:text-white">Related Reads</h3>
            <div className="flex flex-col gap-4">
               {[
                 { title: "BBT Charting 101", time: "4 min" },
                 { title: "Foods to boost progesterone", time: "7 min" },
                 { title: "Understanding your luteal phase", time: "5 min" }
               ].map((item, i) => (
                 <div key={i} className="group cursor-pointer">
                   <h4 className="font-bold text-sm text-slate-700 dark:text-gray-300 group-hover:text-primary transition-colors mb-1">{item.title}</h4>
                   <p className="text-xs text-gray-400">{item.time} read</p>
                 </div>
               ))}
            </div>
             <button onClick={() => onNavigate(Page.INSIGHTS)} className="w-full mt-6 py-2.5 rounded-lg border border-primary text-primary font-bold text-sm hover:bg-primary hover:text-white transition-all">
                View All Insights
             </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Article;