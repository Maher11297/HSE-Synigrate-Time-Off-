
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const History: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  const historyItems = [
    { type: 'Annual Leave', dates: 'Dec 20 - Dec 24, 2023', duration: '5.00 days', status: 'To Approve', icon: 'event_note', color: 'bg-primary/10 text-primary', statusColor: 'bg-odoo-to-approve/10 text-odoo-to-approve' },
    { type: 'Sick Leave', dates: 'Nov 12, 2023', duration: '1.00 day', status: 'Approved', icon: 'check_circle', color: 'bg-odoo-approved/10 text-odoo-approved', statusColor: 'bg-odoo-approved/10 text-odoo-approved' },
    { type: 'Unpaid Leave', dates: 'Oct 30 - Oct 31, 2023', duration: '1.50 days', status: 'Refused', icon: 'cancel', color: 'bg-odoo-refused/10 text-odoo-refused', statusColor: 'bg-odoo-refused/10 text-odoo-refused' },
    { type: 'Medical Appointment', dates: 'Sep 15, 2023', duration: '0.50 day', status: 'Approved', icon: 'local_hospital', color: 'bg-odoo-approved/10 text-odoo-approved', statusColor: 'bg-odoo-approved/10 text-odoo-approved' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark pb-24">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary cursor-pointer" onClick={() => navigate(-1)}>arrow_back_ios</span>
            <h1 className="text-xl font-bold tracking-tight">My Leave History</h1>
          </div>
          <button className="bg-primary hover:bg-primary/90 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95" onClick={() => navigate('/request')}>
            <span className="material-symbols-outlined">add</span>
          </button>
        </div>
      </header>

      <div className="px-4 py-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
          </div>
          <input className="block w-full pl-10 pr-3 py-3 bg-white dark:bg-slate-800 border-none rounded-xl text-sm placeholder-slate-400 focus:ring-2 focus:ring-primary shadow-sm" placeholder="Search leave types or dates..." type="text"/>
        </div>
      </div>

      <div className="flex gap-3 px-4 pb-4 overflow-x-auto hide-scrollbar">
        {['All', 'To Approve', 'Approved', 'Refused'].map((filter) => (
          <button 
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`flex h-9 shrink-0 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors ${
              activeFilter === filter ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="px-4 py-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Recent Requests</h3>
      </div>

      <div className="space-y-3 px-2">
        {historyItems.filter(item => activeFilter === 'All' || item.status === activeFilter).map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-transparent hover:border-primary/20 transition-all cursor-pointer">
            <div className={`flex items-center justify-center rounded-xl shrink-0 w-12 h-12 ${item.color}`}>
              <span className="material-symbols-outlined">{item.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <p className="text-slate-900 dark:text-slate-100 text-base font-semibold truncate">{item.type}</p>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border border-current/20 ${item.statusColor}`}>
                  {item.status}
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{item.dates}</p>
              <div className="flex items-center gap-1 mt-1">
                <span className="material-symbols-outlined text-xs text-slate-400">schedule</span>
                <span className="text-xs font-medium text-slate-500">{item.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="py-10 text-center">
        <p className="text-xs text-slate-400 font-medium">End of history • 2023</p>
      </div>
    </div>
  );
};

export default History;
