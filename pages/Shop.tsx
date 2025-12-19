import React from 'react';
import { PageProps, Page } from '../types';

const Shop: React.FC<PageProps> = ({ onNavigate }) => {
  const products = [
    { id: 1, name: 'Organic Cotton Tampons', price: '$12.00', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800', tag: 'Essentials' },
    { id: 2, name: 'Magnesium Bath Flakes', price: '$24.00', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=800', tag: 'Self Care' },
    { id: 3, name: 'PMS Relief Tea Blend', price: '$18.50', image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80&w=800', tag: 'Wellness' },
    { id: 4, name: 'Smart Basal Thermometer', price: '$89.00', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800', tag: 'Tech' },
    { id: 5, name: 'Heating Pad Pro', price: '$45.00', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800', tag: 'Relief' },
    { id: 6, name: 'Cycle Syncing Cookbook', price: '$32.00', image: 'https://images.unsplash.com/photo-1589301760580-f8da9536f71d?auto=format&fit=crop&q=80&w=800', tag: 'Books' },
  ];

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-8 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <button onClick={() => onNavigate(Page.CALENDAR)} className="text-xs font-bold text-gray-500 hover:text-primary mb-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">arrow_back</span> Back to Calendar
          </button>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white font-display">CYCLE SHOP</h1>
          <p className="text-gray-500 dark:text-text-muted mt-1">Curated essentials for your current phase.</p>
        </div>
        <div className="flex gap-4">
          <button className="p-3 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-surface-border text-slate-900 dark:text-white hover:text-primary transition-colors relative">
            <span className="material-symbols-outlined">shopping_bag</span>
            <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-[10px] font-bold text-white rounded-full flex items-center justify-center">2</span>
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
         {['All', 'Period Care', 'Supplements', 'Pain Relief', 'Tech', 'Books'].map((cat, i) => (
           <button key={i} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${i === 0 ? 'bg-primary text-white shadow-neon' : 'bg-white dark:bg-card-dark text-slate-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-surface-border'}`}>
             {cat}
           </button>
         ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="group bg-white dark:bg-card-dark rounded-2xl overflow-hidden border border-gray-200 dark:border-surface-border shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 relative">
             <div className="aspect-square relative overflow-hidden bg-gray-100 dark:bg-black/20">
               <div className="absolute top-3 left-3 bg-black/50 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider z-10">{product.tag}</div>
               <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
               <button className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-lg translate-y-20 group-hover:translate-y-0 transition-transform duration-300 hover:bg-primary hover:text-white">
                 <span className="material-symbols-outlined">add_shopping_cart</span>
               </button>
             </div>
             <div className="p-5">
               <div className="flex justify-between items-start mb-2">
                 <h3 className="font-bold text-slate-900 dark:text-white text-lg font-display leading-tight">{product.name}</h3>
                 <span className="font-bold text-primary">{product.price}</span>
               </div>
               <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Premium quality, eco-friendly materials.</p>
               <button className="w-full py-2.5 rounded-lg bg-gray-100 dark:bg-surface-border text-slate-900 dark:text-white font-bold text-sm hover:bg-primary hover:text-white transition-colors">
                 View Details
               </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;