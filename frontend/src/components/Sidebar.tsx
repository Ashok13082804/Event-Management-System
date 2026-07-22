import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Calendar, Ticket, Bot, QrCode, Award, MapPin, 
  DollarSign, Users, FileSpreadsheet, Settings, Cpu
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Events Lifecycle', path: '/events', icon: Calendar },
  { name: 'Smart Registrations', path: '/registrations', icon: Ticket },
  { name: 'AI & RAG Hub', path: '/ai-assistant', icon: Bot, badge: 'Ollama' },
  { name: 'Attendance & Face AI', path: '/attendance', icon: QrCode },
  { name: 'Certificates Engine', path: '/certificates', icon: Award },
  { name: 'Venues & Seat Layout', path: '/venues', icon: MapPin },
  { name: 'Sponsor & Budget', path: '/sponsors-budget', icon: DollarSign },
  { name: 'User Management', path: '/users', icon: Users },
  { name: 'Reports & Analytics', path: '/reports', icon: FileSpreadsheet },
  { name: 'Settings & Models', path: '/settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <aside 
      className={`fixed lg:static inset-y-0 left-0 z-40 w-64 glass-card rounded-none border-r border-t-0 border-b-0 border-l-0 p-4 transition-transform duration-300 transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      } flex flex-col justify-between`}
    >
      <div className="space-y-6">
        <div className="px-3 pt-2">
          <p className="text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
            Navigation Menu
          </p>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/20 text-indigo-400 rounded-md">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-3 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <Cpu className="w-4 h-4 text-emerald-500 animate-pulse" />
          <span>Local Engine Status</span>
        </div>
        <div className="text-[11px] text-slate-500 dark:text-slate-400">
          Ollama LLM + RAG Vector Store connected natively on port 11434.
        </div>
      </div>
    </aside>
  );
};
