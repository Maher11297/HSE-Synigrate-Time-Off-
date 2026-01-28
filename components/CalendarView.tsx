
import React from 'react';

const CalendarView: React.FC = () => {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark h-screen pb-24">
      <header className="sticky top-0 z-10 bg-background-light dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between">
          <span className="material-symbols-outlined text-2xl">menu</span>
          <h2 className="text-lg font-bold flex-1 text-center">Calendar</h2>
          <span className="material-symbols-outlined text-primary text-2xl cursor-pointer">add_circle</span>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="py-4">
          <div className="flex h-11 items-center justify-center rounded-xl bg-slate-200 dark:bg-slate-800 p-1">
            <button className="flex-1 bg-white dark:bg-slate-700 shadow-sm text-primary rounded-lg h-full text-sm font-semibold">My Calendar</button>
            <button className="flex-1 text-slate-500 dark:text-slate-400 h-full text-sm font-semibold">Company</button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-4">
          <div className="flex items-center mb-4 justify-between">
            <span className="material-symbols-outlined text-slate-400">chevron_left</span>
            <p className="text-base font-bold">December 2023</p>
            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </div>
          <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-400 mb-2">
            <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
          </div>
          <div className="grid grid-cols-7 gap-y-1">
            {/* Simple spacer for the start of the month */}
            <div className="col-span-5"></div>
            {days.map(d => (
              <div key={d} className="h-12 flex items-center justify-center">
                <button className={`size-10 flex items-center justify-center rounded-full text-sm font-medium ${
                  d === 6 ? 'bg-primary text-white shadow-md' : 
                  d === 25 ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 font-bold' :
                  'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}>
                  {d}
                  {d === 5 && <span className="absolute bottom-1 size-1 bg-amber-500 rounded-full"></span>}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2 py-4 overflow-x-auto no-scrollbar">
          <LegendChip label="Public Holiday" icon="event_available" color="amber" />
          <LegendChip label="Approved Leave" icon="check_circle" color="primary" />
          <LegendChip label="Pending" icon="schedule" color="slate" />
        </div>

        <div className="flex items-center justify-between pt-4 pb-2">
          <h3 className="text-lg font-bold">Events - Dec 25, 2023</h3>
          <span className="text-xs text-slate-400 font-medium">Synced 2m ago</span>
        </div>

        <div className="space-y-3">
          <EventItem title="Christmas Day" subtitle="Public Holiday • All Day" icon="celebration" color="amber" />
          <EventItem title="Alex Johnson" subtitle="Approved Leave • 3 Days left" image="https://picsum.photos/seed/alex2/200" statusIcon="check_circle" />
        </div>
      </main>
    </div>
  );
};

const LegendChip: React.FC<{ label: string; icon: string; color: 'amber' | 'primary' | 'slate' }> = ({ label, icon, color }) => {
  const styles = {
    amber: 'bg-amber-100 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-400',
    primary: 'bg-primary/10 dark:bg-primary/20 border-primary/20 text-primary',
    slate: 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
  };
  return (
    <div className={`flex h-8 shrink-0 items-center gap-x-2 rounded-full px-3 border ${styles[color]}`}>
      <span className="material-symbols-outlined text-lg">{icon}</span>
      <p className="text-xs font-semibold">{label}</p>
    </div>
  );
};

const EventItem: React.FC<{ title: string; subtitle: string; icon?: string; image?: string; color?: 'amber' | 'primary'; statusIcon?: string }> = ({ title, subtitle, icon, image, color, statusIcon }) => (
  <div className="flex items-center p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
    <div className={`size-12 rounded-xl flex items-center justify-center mr-4 overflow-hidden ${
      icon ? (color === 'amber' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600' : 'bg-primary/10 text-primary') : ''
    }`}>
      {icon ? <span className="material-symbols-outlined">{icon}</span> : <img src={image} className="size-full object-cover" />}
    </div>
    <div className="flex-1">
      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
    </div>
    {statusIcon && <span className="material-symbols-outlined text-primary text-xl">{statusIcon}</span>}
  </div>
);

export default CalendarView;
