
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Allocations: React.FC = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const employees = [
    { name: 'Aiden Pearce', dept: 'Engineering', balance: 24.5, role: 'Project Manager', avatar: 'https://picsum.photos/seed/aiden/200' },
    { name: 'Marcus Holloway', dept: 'Design', balance: 12.0, role: 'UX Designer', avatar: 'https://picsum.photos/seed/marcus/200' },
    { name: 'Clara Lille', dept: 'Analytics', balance: 8.5, role: 'Data Analyst', avatar: 'https://picsum.photos/seed/clara/200' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark pb-24 h-screen">
      <header className="sticky top-0 z-30 bg-background-light dark:bg-background-dark border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between">
          <div className="flex items-center gap-3">
            <div className="text-primary cursor-pointer" onClick={() => navigate(-1)}>
              <span className="material-symbols-outlined">arrow_back_ios</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight">Leave Allocations</h2>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
              <span className="material-symbols-outlined">sync</span>
            </button>
            <button className="p-2 text-[#0d141b] dark:text-slate-100">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="px-4 py-3">
          <label className="flex flex-col w-full">
            <div className="flex w-full items-stretch rounded-xl h-12 shadow-sm">
              <div className="text-[#4c739a] flex border-none bg-white dark:bg-slate-800 items-center justify-center pl-4 rounded-l-xl">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input className="flex w-full min-w-0 flex-1 border-none bg-white dark:bg-slate-800 rounded-r-xl h-full px-4 text-base focus:ring-0" placeholder="Search employee..."/>
            </div>
          </label>
        </div>

        <div className="flex gap-4 px-4 py-2 mb-4 overflow-x-auto no-scrollbar">
          <StatBox label="Total Active" value="124" primary />
          <StatBox label="Granted (MTD)" value="+42 d" color="text-emerald-600" bgColor="bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900/50" />
          <StatBox label="Pending" value="12" />
        </div>

        <div className="flex flex-col gap-2 px-4">
          {employees.map((emp, i) => (
            <div key={i} className="flex items-center gap-4 bg-white dark:bg-slate-800 px-4 min-h-[80px] py-3 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 justify-between">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full border border-slate-200 bg-cover bg-center" style={{ backgroundImage: `url("${emp.avatar}")` }}></div>
                <div className="flex flex-col justify-center">
                  <p className="text-[#0d141b] dark:text-white text-base font-semibold line-clamp-1">{emp.name}</p>
                  <p className="text-[#4c739a] text-xs">{emp.role} • {emp.dept}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-primary text-base font-bold">{emp.balance} d</p>
                <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold">Annual Bal.</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <button 
        onClick={() => setShowModal(true)}
        className="fixed bottom-24 right-6 flex h-14 w-auto px-6 items-center justify-center gap-2 rounded-full bg-primary text-white shadow-lg hover:shadow-xl transition-all active:scale-95 z-40">
        <span className="material-symbols-outlined">add</span>
        <span className="font-bold text-base">Grant Allocation</span>
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-end justify-center">
          <div className="bg-white dark:bg-slate-900 w-full max-w-[480px] rounded-t-[2.5rem] shadow-2xl p-6 pb-10 flex flex-col gap-6 animate-slide-up">
            <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto -mt-2"></div>
            <div className="flex justify-between items-center mt-2">
              <h3 className="text-xl font-bold">Grant Allocation</h3>
              <button className="text-slate-400" onClick={() => setShowModal(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 dark:text-slate-400">Target Employee / Group</label>
                <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl h-12 px-4 focus:ring-primary/20">
                  <option>Selected: Marcus Holloway</option>
                  <option>All Employees</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 dark:text-slate-400">Days to Add</label>
                  <div className="flex items-center bg-slate-50 dark:bg-slate-800 rounded-xl h-12 px-2">
                    <button className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center text-primary shadow-sm"><span className="material-symbols-outlined">remove</span></button>
                    <input className="w-full bg-transparent border-none text-center font-bold text-lg focus:ring-0" type="text" defaultValue="+5.0"/>
                    <button className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 flex items-center justify-center text-primary shadow-sm"><span className="material-symbols-outlined">add</span></button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 dark:text-slate-400">Validity End</label>
                  <div className="bg-slate-50 dark:bg-slate-800 rounded-xl h-12 px-4 flex items-center justify-between">
                    <span className="text-sm">Dec 31, 2024</span>
                    <span className="material-symbols-outlined text-slate-400 !text-[20px]">calendar_today</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="flex-1 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 font-bold text-slate-600 dark:text-slate-300" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="flex-[2] h-14 rounded-2xl bg-primary font-bold text-white shadow-md shadow-primary/20" onClick={() => setShowModal(false)}>Confirm Grant</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatBox: React.FC<{ label: string; value: string; color?: string; bgColor?: string; primary?: boolean }> = ({ label, value, color, bgColor, primary }) => (
  <div className={`flex-1 min-w-[140px] p-3 rounded-xl border ${primary ? 'bg-primary/10 border-primary/20' : bgColor || 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}>
    <p className={`text-[10px] uppercase font-bold tracking-wider ${primary ? 'text-primary' : color || 'text-slate-500'}`}>{label}</p>
    <p className={`text-xl font-bold ${primary ? 'text-primary' : color || 'text-slate-700 dark:text-slate-300'}`}>{value}</p>
  </div>
);

export default Allocations;
