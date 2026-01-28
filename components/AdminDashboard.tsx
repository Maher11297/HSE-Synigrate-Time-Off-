
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark pb-24">
      <header className="sticky top-0 z-10 flex items-center bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 justify-between border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" 
               style={{ backgroundImage: 'url("https://picsum.photos/seed/admin/200")' }}>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Welcome back,</p>
            <h2 className="text-[#0d141b] dark:text-white text-base font-bold leading-tight">HR Alex</h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-[#0d141b] dark:text-white">
            <span className="material-symbols-outlined">search</span>
          </button>
          <button className="relative flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-[#0d141b] dark:text-white">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
          </button>
        </div>
      </header>

      <main className="px-4 pt-6 space-y-8">
        {/* At a Glance */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#0d141b] dark:text-white text-lg font-bold tracking-tight">At a Glance</h3>
            <div className="flex items-center gap-1 text-xs text-primary font-semibold">
              <span className="material-symbols-outlined text-sm animate-spin">sync</span>
              Odoo Synced
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-5 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">pending_actions</span>
                <p className="text-[#078838] text-xs font-bold bg-[#078838]/10 px-2 py-0.5 rounded-full">+3%</p>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Pending Approvals</p>
              <p className="text-[#0d141b] dark:text-white tracking-tight text-3xl font-bold">12</p>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-5 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">event_available</span>
                <p className="text-slate-400 text-xs font-bold bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">0%</p>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Active Today</p>
              <p className="text-[#0d141b] dark:text-white tracking-tight text-3xl font-bold">8</p>
            </div>
          </div>
        </section>

        {/* Administrative Actions */}
        <section>
          <h3 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight tracking-tight mb-4">Administrative Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <AdminActionCard onClick={() => navigate('/global-day')} icon="calendar_today" label="Create Public Holiday" primary />
            <AdminActionCard onClick={() => {}} icon="lock_clock" label="Set Mandatory Day" />
            <AdminActionCard onClick={() => navigate('/allocations')} icon="account_balance_wallet" label="Manage Allocations" />
            <AdminActionCard onClick={() => {}} icon="bar_chart" label="Department Reports" />
          </div>
        </section>

        {/* Departmental Snapshot */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight tracking-tight">Departmental Snapshot</h3>
            <button className="text-primary text-sm font-bold">View Team</button>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700 space-y-4">
            <ProgressRow label="Engineering Availability" percentage={85} color="bg-primary" textClass="text-primary" />
            <ProgressRow label="Sales Availability" percentage={60} color="bg-orange-500" textClass="text-orange-500" />
          </div>
        </section>
      </main>
    </div>
  );
};

const AdminActionCard: React.FC<{ onClick: () => void; icon: string; label: string; primary?: boolean }> = ({ onClick, icon, label, primary }) => (
  <div 
    onClick={onClick}
    className={`${primary ? 'bg-primary/5 dark:bg-primary/10 border-primary/20' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700'} border flex flex-col gap-3 rounded-xl p-4 aspect-square justify-between group cursor-pointer active:scale-95 transition-transform shadow-sm`}
  >
    <div className={`size-10 rounded-lg flex items-center justify-center ${primary ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
      <span className="material-symbols-outlined">{icon}</span>
    </div>
    <p className="text-[#0d141b] dark:text-white text-sm font-bold leading-tight">{label}</p>
  </div>
);

const ProgressRow: React.FC<{ label: string; percentage: number; color: string; textClass: string }> = ({ label, percentage, color, textClass }) => (
  <div className="flex-1">
    <div className="flex justify-between items-end mb-2">
      <span className="text-xs font-semibold text-slate-500">{label}</span>
      <span className={`text-xs font-bold ${textClass}`}>{percentage}%</span>
    </div>
    <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
      <div className={`h-full ${color}`} style={{ width: `${percentage}%` }}></div>
    </div>
  </div>
);

export default AdminDashboard;
