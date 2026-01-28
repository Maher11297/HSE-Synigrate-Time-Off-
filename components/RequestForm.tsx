
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RequestForm: React.FC = () => {
  const navigate = useNavigate();
  const [leaveType, setLeaveType] = useState('');
  const [startDate, setStartDate] = useState('Oct 24, 2023');
  const [endDate, setEndDate] = useState('Oct 26, 2023');
  const [isHalfDay, setIsHalfDay] = useState(false);
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    navigate('/history');
  };

  return (
    <div className="flex-1 flex flex-col bg-background-light dark:bg-background-dark min-h-screen">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center px-4 py-3 justify-between">
          <div className="flex items-center gap-1 cursor-pointer" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined text-primary text-[28px]">chevron_left</span>
            <span className="text-primary text-lg font-medium">Cancel</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight text-center">Request Time Off</h2>
          <div className="flex items-center justify-end">
            <span className="text-primary text-lg font-medium cursor-pointer">Help</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-4 pt-4 pb-32 space-y-6 overflow-y-auto">
        {/* Info Box */}
        <div className="bg-primary/10 dark:bg-primary/20 p-4 rounded-xl border border-primary/20">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">info</span>
            <div>
              <p className="text-sm font-medium text-primary">Available Balance</p>
              <p className="text-lg font-bold text-primary">14.5 Days</p>
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-2">
          <label className="flex flex-col flex-1">
            <p className="text-sm font-semibold pb-1.5 ml-1">Leave Type</p>
            <div className="relative">
              <select 
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value)}
                className="form-select appearance-none flex w-full min-w-0 flex-1 rounded-xl text-[#0d141b] dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 h-14 px-4 pr-10 text-base font-normal transition-all"
              >
                <option value="" disabled>Select Odoo Category</option>
                <option value="vacation">Paid Vacation</option>
                <option value="sick">Sick Leave</option>
                <option value="personal">Personal Leave</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                <span className="material-symbols-outlined text-slate-400">unfold_more</span>
              </div>
            </div>
          </label>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
          <DateField label="Start Date" date={startDate} icon="calendar_today" border />
          <DateField label="End Date" date={endDate} icon="calendar_month" border />
          <div className="flex items-center gap-4 px-4 min-h-[64px] justify-between">
            <div className="flex items-center gap-4">
              <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <p className="text-base font-medium flex-1 truncate">Half Day</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={isHalfDay}
                onChange={(e) => setIsHalfDay(e.target.checked)}
              />
              <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold pb-1.5 ml-1">Description</p>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-base focus:ring-primary focus:border-primary p-4 placeholder:text-slate-400 dark:text-slate-200" 
            placeholder="Provide details about your request (optional)" 
            rows={3}
          />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold pb-1.5 ml-1">Attachments</p>
          <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center bg-white dark:bg-slate-800 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer">
            <span className="material-symbols-outlined text-slate-400 text-3xl mb-2">cloud_upload</span>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center font-medium">Click to upload medical certificate or documents</p>
            <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG (Max 5MB)</p>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 pb-8 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md max-w-[480px] mx-auto z-40 border-t border-slate-200 dark:border-slate-800">
        <div className="mb-4 flex justify-between items-center px-2">
          <span className="text-slate-500 dark:text-slate-400 font-medium">Total Duration:</span>
          <span className="text-lg font-bold text-primary">3.0 Days</span>
        </div>
        <button 
          onClick={handleSubmit}
          className="w-full h-14 bg-primary text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/25 hover:bg-primary/90 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">send</span>
          Submit Request
        </button>
      </footer>
    </div>
  );
};

const DateField: React.FC<{ label: string; date: string; icon: string; border?: boolean }> = ({ label, date, icon, border }) => (
  <div className={`flex items-center gap-4 px-4 min-h-[64px] justify-between ${border ? 'border-b border-slate-100 dark:border-slate-700' : ''}`}>
    <div className="flex items-center gap-4">
      <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <p className="text-base font-medium flex-1 truncate">{label}</p>
    </div>
    <p className="text-slate-600 dark:text-slate-400 text-base font-normal">{date}</p>
  </div>
);

export default RequestForm;
