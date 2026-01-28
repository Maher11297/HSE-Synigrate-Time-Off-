
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { UserRole } from './types';
import EmployeeDashboard from './components/EmployeeDashboard';
import RequestForm from './components/RequestForm';
import History from './components/History';
import ApprovalInbox from './components/ApprovalInbox';
import AdminDashboard from './components/AdminDashboard';
import Allocations from './components/Allocations';
import CalendarView from './components/CalendarView';
import CreateGlobalDay from './components/CreateGlobalDay';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.EMPLOYEE);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col max-w-[480px] mx-auto bg-background-light dark:bg-background-dark shadow-2xl relative overflow-hidden">
        {/* Role Switcher for Demo Purposes */}
        <div className="fixed top-20 -right-12 z-[100] transform rotate-90 bg-primary text-white px-4 py-1 rounded-t-lg shadow-lg cursor-pointer text-xs font-bold" onClick={() => {
          const roles = [UserRole.EMPLOYEE, UserRole.MANAGER, UserRole.ADMIN];
          const nextIndex = (roles.indexOf(role) + 1) % roles.length;
          setRole(roles[nextIndex]);
        }}>
          SWITCH TO {role === UserRole.EMPLOYEE ? 'MANAGER' : role === UserRole.MANAGER ? 'ADMIN' : 'EMPLOYEE'}
        </div>

        <Routes>
          {/* Employee Routes */}
          <Route path="/dashboard" element={<EmployeeDashboard />} />
          <Route path="/request" element={<RequestForm />} />
          <Route path="/history" element={<History />} />
          
          {/* Shared Routes */}
          <Route path="/calendar" element={<CalendarView />} />

          {/* Manager Routes */}
          <Route path="/approvals" element={<ApprovalInbox />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/allocations" element={<Allocations />} />
          <Route path="/global-day" element={<CreateGlobalDay />} />

          <Route path="*" element={<Navigate to={role === UserRole.ADMIN ? "/admin" : role === UserRole.MANAGER ? "/approvals" : "/dashboard"} replace />} />
        </Routes>

        <BottomNav role={role} />
      </div>
    </HashRouter>
  );
};

const BottomNav: React.FC<{ role: UserRole }> = ({ role }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const navItems = useMemo(() => {
    if (role === UserRole.ADMIN) {
      return [
        { label: 'Dashboard', icon: 'dashboard', path: '/admin' },
        { label: 'Allocations', icon: 'account_balance_wallet', path: '/allocations' },
        { label: 'Staff', icon: 'group', path: '/history' },
        { label: 'Settings', icon: 'settings', path: '#' },
      ];
    }
    if (role === UserRole.MANAGER) {
      return [
        { label: 'Home', icon: 'home', path: '/dashboard' },
        { label: 'Approvals', icon: 'task_alt', path: '/approvals' },
        { label: 'Team', icon: 'group', path: '#' },
        { label: 'Profile', icon: 'person', path: '#' },
      ];
    }
    return [
      { label: 'Home', icon: 'dashboard', path: '/dashboard' },
      { label: 'Requests', icon: 'list_alt', path: '/history' },
      { label: 'Calendar', icon: 'calendar_month', path: '/calendar' },
      { label: 'Profile', icon: 'person', path: '#' },
    ];
  }, [role]);

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 px-6 pb-6 pt-3 z-50 max-w-[480px] mx-auto">
      <div className="flex justify-between items-center">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive(item.path) ? 'text-primary' : 'text-slate-400'
            }`}
          >
            <span className={`material-symbols-outlined text-2xl ${isActive(item.path) ? 'fill-1' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] font-bold">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default App;
