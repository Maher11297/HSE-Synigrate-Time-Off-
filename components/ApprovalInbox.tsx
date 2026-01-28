
import React from 'react';

const ApprovalInbox: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark pb-24">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 pb-2 justify-between">
          <span className="material-symbols-outlined text-primary text-3xl">menu</span>
          <h2 className="text-[#0d141b] dark:text-white text-lg font-bold flex-1 text-center">Approval Inbox</h2>
          <div className="relative flex size-10 items-center justify-center rounded-full">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-red-500"></span>
          </div>
        </div>
        <div className="flex px-4 py-2">
          <div className="flex h-10 flex-1 items-center justify-center rounded-xl bg-[#e7edf3] dark:bg-slate-800 p-1">
            <button className="flex-1 bg-white dark:bg-slate-700 shadow-sm text-primary rounded-lg h-full text-sm font-semibold transition-all">Pending (3)</button>
            <button className="flex-1 text-[#4c739a] dark:text-slate-400 h-full text-sm font-semibold transition-all">Processed</button>
          </div>
        </div>
      </header>

      <main className="flex flex-col gap-4 p-4">
        <h3 className="text-[#0d141b] dark:text-white text-base font-bold">Recent Requests</h3>

        <RequestCard 
          name="Marcus Thompson"
          type="Annual Leave"
          dates="Oct 12 - Oct 15"
          days={4}
          description="Going on a family trip to the coast for my daughter's birthday celebration."
          avatar="https://picsum.photos/seed/marcus/200"
          conflict="Conflict: 2 team members (S. Jenkins, D. Chen) are also off during this period."
        />

        <RequestCard 
          name="Sarah Jenkins"
          type="Remote Work"
          dates="Oct 20 - Oct 21"
          days={2}
          description="Need to work from home to oversee some home repairs happening during the day."
          avatar="https://picsum.photos/seed/sarah/200"
          accent="purple"
        />

        <div className="flex flex-col items-center justify-center py-8 opacity-40">
          <span className="material-symbols-outlined text-4xl mb-2 animate-spin">sync</span>
          <p className="text-xs font-medium">Last synced with Odoo: Just now</p>
        </div>
      </main>
    </div>
  );
};

const RequestCard: React.FC<{ name: string; type: string; dates: string; days: number; description: string; avatar: string; conflict?: string; accent?: 'blue' | 'purple' }> = ({ name, type, dates, days, description, avatar, conflict, accent = 'blue' }) => {
  const accentClasses = accent === 'purple' 
    ? { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-600 dark:text-purple-400', border: 'border-purple-400/40' }
    : { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-primary', border: 'border-primary/40' };

  return (
    <div className="flex flex-col gap-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-all">
      <div className="flex items-start gap-4">
        <div className="size-14 shrink-0 rounded-full bg-cover bg-center border-2 border-primary/20" style={{ backgroundImage: `url("${avatar}")` }}></div>
        <div className="flex flex-col flex-1">
          <div className="flex items-center justify-between">
            <p className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight">{name}</p>
            <span className={`${accentClasses.bg} ${accentClasses.text} text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider`}>{type}</span>
          </div>
          <p className="text-[#4c739a] dark:text-slate-400 text-sm font-medium mt-1">
            <span className="material-symbols-outlined text-sm align-middle mr-1">calendar_month</span>{dates} <span className="mx-1">•</span> {days} days
          </p>
        </div>
      </div>
      
      {conflict && (
        <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-100 dark:border-amber-900/50 flex items-start gap-2">
          <span className="material-symbols-outlined text-amber-500 text-sm mt-0.5">warning</span>
          <p className="text-amber-700 dark:text-amber-400 text-xs leading-relaxed font-medium">{conflict}</p>
        </div>
      )}

      <div className={`bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border-l-4 ${accentClasses.border}`}>
        <p className="text-[#4c739a] dark:text-slate-300 text-sm italic leading-relaxed">"{description}"</p>
      </div>

      <div className="flex gap-3 mt-1">
        <button className="flex-1 flex cursor-pointer items-center justify-center rounded-xl h-12 bg-primary text-white text-sm font-bold shadow-md shadow-primary/20 active:scale-[0.98] transition-transform">
          <span className="material-symbols-outlined mr-2">check_circle</span> Approve
        </button>
        <button className="flex-1 flex cursor-pointer items-center justify-center rounded-xl h-12 border-2 border-slate-200 dark:border-slate-700 text-[#0d141b] dark:text-white text-sm font-bold active:scale-[0.98] transition-transform">
          <span className="material-symbols-outlined mr-2">cancel</span> Refuse
        </button>
      </div>
    </div>
  );
};

export default ApprovalInbox;
