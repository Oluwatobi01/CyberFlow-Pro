import React from 'react';

const Profile: React.FC = () => {
  return (
    <div className="max-w-[960px] mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-500">
      {/* Profile Header Section */}
      <section className="mb-10">
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start md:justify-between bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-surface-border shadow-sm">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="relative group cursor-pointer">
              <div className="bg-center bg-no-repeat bg-cover rounded-full h-32 w-32 border-4 border-gray-100 dark:border-surface-border shadow-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDPsHjHLdLd4LV3594kC3S9x1Y3ERmO1B_h7SIuRYEV97XB1SzR0qjesdqTljFdEPNnmJ15JbW80NxxIab9jfY1-oiyl-g82-TGZSQw5IgFgDdHjt09ko5cfoczS3pDUX4HfApdE5GRE8OhbesAuEQpXAHqeHa3uvDkV8wFiEcjh_tDA2DSKjdZ5IcwNVQrjhw6ADbKTEA4bAcZtqsNTtBZlcUtHCOD6TBXpGtB_vxsS1DOUUgI5tRPCi3BCWVF8bqEEKf1XOxo1Q")' }}>
              </div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white">edit</span>
              </div>
              <div className="absolute bottom-1 right-1 bg-primary rounded-full p-1.5 border-2 border-white dark:border-surface-dark">
                <span className="material-symbols-outlined text-white text-[16px] block">photo_camera</span>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-1 font-display">Jessica Doe</h2>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider border border-primary/30">Pro Member</span>
                <span className="text-gray-500 dark:text-text-muted text-sm">Joined 2023</span>
              </div>
              <p className="text-gray-600 dark:text-text-muted text-sm text-center md:text-left max-w-xs">Tracking my cycle like a boss. Gen Z energy only.</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-6 bg-primary hover:bg-primary-dark text-white text-sm font-bold tracking-wide transition-all shadow-lg shadow-primary/20 w-full md:w-auto">
              <span>Save Changes</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-6 bg-gray-100 dark:bg-surface-border hover:bg-gray-200 dark:hover:bg-[#5a2c52] text-slate-900 dark:text-white text-sm font-bold tracking-wide transition-all w-full md:w-auto">
              <span>View Public Profile</span>
            </button>
          </div>
        </div>
      </section>

      {/* Personal Information Form */}
      <section className="mb-10">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2 font-display">
          <span className="material-symbols-outlined text-primary">badge</span>
          Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-surface-border shadow-sm">
          <label className="flex flex-col gap-2">
            <span className="text-gray-500 dark:text-text-muted text-sm font-medium uppercase tracking-wider">Display Name</span>
            <div className="relative">
              <input className="w-full bg-gray-50 dark:bg-[#1a0c17] border border-gray-200 dark:border-surface-border text-slate-900 dark:text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder:text-gray-400" type="text" defaultValue="Jessica Doe" />
              <span className="material-symbols-outlined absolute right-4 top-3.5 text-gray-400 dark:text-text-muted text-[20px]">edit</span>
            </div>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-gray-500 dark:text-text-muted text-sm font-medium uppercase tracking-wider">Email Address</span>
            <div className="relative">
              <input className="w-full bg-gray-50 dark:bg-[#1a0c17] border border-gray-200 dark:border-surface-border text-slate-900 dark:text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder:text-gray-400" type="email" defaultValue="jessica.doe@example.com" />
              <span className="material-symbols-outlined absolute right-4 top-3.5 text-gray-400 dark:text-text-muted text-[20px]">mail</span>
            </div>
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-gray-500 dark:text-text-muted text-sm font-medium uppercase tracking-wider">Bio</span>
            <textarea className="w-full bg-gray-50 dark:bg-[#1a0c17] border border-gray-200 dark:border-surface-border text-slate-900 dark:text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors placeholder:text-gray-400 h-24 resize-none" defaultValue="Tracking my cycle like a boss. Gen Z energy only."></textarea>
          </label>
        </div>
      </section>

      {/* Cycle Configuration */}
      <section className="mb-10">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2 font-display">
          <span className="material-symbols-outlined text-primary">tune</span>
          Cycle Configuration
        </h3>
        <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-surface-border shadow-sm flex flex-col gap-8">
          {/* Slider 1 */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <p className="text-slate-900 dark:text-white font-medium">Average Cycle Length</p>
              <p className="text-primary font-bold text-lg">28 Days</p>
            </div>
            <div className="relative h-2 bg-gray-200 dark:bg-[#1a0c17] rounded-full w-full">
              <div className="absolute top-0 left-0 h-full bg-primary rounded-full" style={{ width: '60%' }}></div>
              <div className="absolute top-1/2 -translate-y-1/2 left-[60%] w-5 h-5 bg-white border-2 border-primary rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform"></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-text-muted">
              <span>21 Days</span>
              <span>45 Days</span>
            </div>
          </div>
          {/* Slider 2 */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <p className="text-slate-900 dark:text-white font-medium">Period Duration</p>
              <p className="text-primary font-bold text-lg">5 Days</p>
            </div>
            <div className="relative h-2 bg-gray-200 dark:bg-[#1a0c17] rounded-full w-full">
              <div className="absolute top-0 left-0 h-full bg-primary rounded-full" style={{ width: '35%' }}></div>
              <div className="absolute top-1/2 -translate-y-1/2 left-[35%] w-5 h-5 bg-white border-2 border-primary rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform"></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-text-muted">
              <span>2 Days</span>
              <span>10 Days</span>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-end gap-4 mt-8 pb-8">
        <button className="px-6 py-2 rounded-lg text-gray-500 dark:text-text-muted hover:text-slate-900 dark:hover:text-white font-medium transition-colors">Cancel</button>
        <button className="px-8 py-2 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold shadow-neon transition-all">Save Changes</button>
      </div>
    </div>
  );
};

export default Profile;