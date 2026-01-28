
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateGlobalDay: React.FC = () => {
  const navigate = useNavigate();
  const [type, setType] = useState('Public Holiday');
  const [name, setName] = useState('');

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#1a242f] h-screen pb-24 overflow-hidden">
      <header className="flex items-center bg-white dark:bg-[#1a242f] p-4 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
        <div className="text-[#0d141b] dark:text-slate-100 flex size-12 items-center" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined cursor-pointer">arrow_back_ios</span>
        </div>
        <h2 className="text-lg font-bold flex-1 text-center">Create Global Day</h2>
        <div className="flex w-12 items-center justify-end">
          <p className="text-primary text-base font-bold cursor-pointer" onClick={() => navigate(-1)}>Save</p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="px-4 py-6">
          <div className="flex h-12 items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            <button 
              onClick={() => setType('Public Holiday')}
              className={`flex-1 rounded-lg h-full text-sm font-semibold transition-all ${type === 'Public Holiday' ? 'bg-white dark:bg-slate-700 text-[#0d141b] dark:text-white shadow-sm' : 'text-[#4c739a]'}`}
            >
              Public Holiday
            </button>
            <button 
              onClick={() => setType('Mandatory Day')}
              className={`flex-1 rounded-lg h-full text-sm font-semibold transition-all ${type === 'Mandatory Day' ? 'bg-white dark:bg-slate-700 text-[#0d141b] dark:text-white shadow-sm' : 'text-[#4c739a]'}`}
            >
              Mandatory Day
            </button>
          </div>
        </div>

        <div className="px-4 py-3">
          <label className="flex flex-col w-full">
            <p className="text-[#0d141b] dark:text-slate-200 text-sm font-bold pb-2 uppercase tracking-wider opacity-70">Holiday Name</p>
            <input 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input flex w-full rounded-xl focus:ring-primary/20 border border-[#cfdbe7] dark:border-slate-700 bg-slate-50 dark:bg-slate-800 h-14 p-4 text-base font-medium" 
              placeholder="e.g. Christmas Day"
            />
          </label>
        </div>

        <div className="px-4 pt-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider opacity-70">Select Date</h3>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 text-center">
            <p className="text-lg font-bold mb-4">December 2023</p>
            <div className="flex justify-center">
              <div className="size-12 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">
                25
              </div>
            </div>
            <p className="text-xs text-primary font-medium bg-primary/10 mt-4 py-1 rounded-full">Date selected: Dec 25, 2023</p>
          </div>
        </div>

        <div className="px-4 py-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider opacity-70">Apply to All Employees</h3>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:bg-primary"></div>
            </label>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium">Specific Departments (Optional)</p>
            <div className="flex flex-wrap gap-2">
              <DeptChip label="Engineering" />
              <DeptChip label="Product" />
              <button className="flex items-center gap-1 px-3 py-2 rounded-lg bg-primary/10 border border-dashed border-primary text-xs font-bold text-primary">
                <span className="material-symbols-outlined text-sm">add</span> Add Dept
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 pb-12 pt-4">
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">event_available</span>
            Create Entry
          </button>
          <button className="w-full mt-3 bg-transparent text-[#4c739a] font-semibold py-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            Discard Changes
          </button>
        </div>
      </main>
    </div>
  );
};

const DeptChip: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#4c739a] dark:text-slate-300">
    {label} <span className="material-symbols-outlined text-sm cursor-pointer">close</span>
  </div>
);

export default CreateGlobalDay;
