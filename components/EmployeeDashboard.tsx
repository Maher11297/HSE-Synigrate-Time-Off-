
import React from 'react';
import { useNavigate } from 'react-router-dom';

const EmployeeDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark pb-24">
      {/* Top App Bar */}
      <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" 
                 style={{ backgroundImage: 'url("https://picsum.photos/seed/alex/200")' }}>
            </div>
            <div>
              <p className="text-xs text-[#4c739a] dark:text-slate-400 font-medium">Good morning,</p>
              <h2 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight tracking-tight">Alex Sterling</h2>
            </div>
          </div>
          <button className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-[#0d141b] dark:text-white">notifications</span>
          </button>
        </div>
      </div>

      {/* Leave Balances */}
      <div className="flex items-center justify-between px-4 pt-4">
        <h3 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight tracking-tight">Leave Balances</h3>
        <button className="text-primary text-sm font-semibold" onClick={() => navigate('/history')}>View History</button>
      </div>
      <div className="flex overflow-x-auto hide-scrollbar">
        <div className="flex items-stretch p-4 gap-4">
          <BalanceCard label="Annual Leave" days={12} progress={60} color="bg-primary" icon="calendar_today" />
          <BalanceCard label="Sick Leave" days={5} progress={25} color="bg-red-500" icon="medical_services" bgColor="bg-red-50 dark:bg-red-950/30 text-red-500" />
          <BalanceCard label="Compensatory" days={2} progress={40} color="bg-amber-500" icon="timer" bgColor="bg-amber-50 dark:bg-amber-950/30 text-amber-500" />
        </div>
      </div>

      {/* Upcoming Time Off */}
      <h3 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight tracking-tight px-4 pb-2 pt-4">Upcoming Time Off</h3>
      <div className="px-4 space-y-4">
        <div className="flex items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex flex-[2_2_0px] flex-col justify-between">
            <div className="flex flex-col gap-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 w-fit mb-1">Approved</span>
              <p className="text-[#0d141b] dark:text-white text-base font-bold leading-tight">Summer Vacation</p>
              <div className="flex items-center gap-1.5 text-[#4c739a] dark:text-slate-400 text-sm">
                <span className="material-symbols-outlined text-sm">event</span>
                <span>July 10 - July 15</span>
              </div>
            </div>
            <button className="flex items-center justify-center rounded-lg h-9 px-4 mt-3 bg-primary/10 text-primary text-sm font-semibold hover:bg-primary/20 transition-colors w-fit">
              View Details
            </button>
          </div>
          <div className="w-32 bg-center bg-no-repeat aspect-square bg-cover rounded-lg" 
               style={{ backgroundImage: 'url("https://picsum.photos/seed/beach/400")' }}>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex flex-col gap-1">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 w-fit mb-1">Pending</span>
            <p className="text-[#0d141b] dark:text-white text-base font-bold leading-tight">Dentist Appointment</p>
            <div className="flex items-center gap-1.5 text-[#4c739a] dark:text-slate-400 text-sm">
              <span className="material-symbols-outlined text-sm">schedule</span>
              <span>Aug 02 (09:00 - 11:00)</span>
            </div>
          </div>
          <div className="flex items-center justify-center p-3 rounded-full bg-slate-50 dark:bg-slate-800">
            <span className="material-symbols-outlined text-slate-400">hourglass_empty</span>
          </div>
        </div>
      </div>

      {/* FAB: Quick Request */}
      <button 
        onClick={() => navigate('/request')}
        className="fixed bottom-24 right-6 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center transition-transform active:scale-95 z-40">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
};

const BalanceCard: React.FC<{ label: string; days: number; progress: number; color: string; icon: string; bgColor?: string }> = ({ label, days, progress, color, icon, bgColor = 'bg-primary/10 text-primary' }) => (
  <div className="flex flex-col gap-3 rounded-xl min-w-[160px] bg-white dark:bg-slate-900 p-4 shadow-sm border border-slate-100 dark:border-slate-800">
    <div className={`p-2 rounded-lg w-fit ${bgColor}`}>
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <div>
      <p className="text-2xl font-bold text-[#0d141b] dark:text-white">{days} Days</p>
      <p className="text-[#4c739a] dark:text-slate-400 text-sm font-medium">{label}</p>
    </div>
    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
      <div className={`${color} h-full rounded-full`} style={{ width: `${progress}%` }}></div>
    </div>
  </div>
);

export default EmployeeDashboard;
