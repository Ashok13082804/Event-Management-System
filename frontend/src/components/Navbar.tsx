import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  Sun, Moon, Monitor, Search, Bell, Sparkles, User as UserIcon, LogOut, ShieldAlert
} from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette, onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="glass-nav px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <button 
          onClick={onToggleSidebar}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="flex items-center space-x-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-lg font-extrabold gradient-text tracking-tight">EventPulse AI</span>
            <span className="ml-2 px-2 py-0.5 text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 rounded-full">100% Offline</span>
          </div>
        </div>
      </div>

      {/* Global Search Bar Trigger */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
        <button 
          onClick={onOpenCommandPalette}
          className="w-full flex items-center justify-between px-4 py-2 bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 text-sm hover:border-blue-500/50 transition-all duration-200"
        >
          <div className="flex items-center space-x-2">
            <Search className="w-4 h-4 text-slate-400" />
            <span>Search events, venues, documents, AI prompts...</span>
          </div>
          <kbd className="px-2 py-0.5 text-xs bg-slate-200 dark:bg-slate-800 text-slate-500 rounded font-mono">⌘K</kbd>
        </button>
      </div>

      <div className="flex items-center space-x-3">
        {/* Theme Toggle */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button 
            onClick={() => setTheme('light')}
            className={`p-1.5 rounded-lg transition-colors ${theme === 'light' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow' : 'text-slate-400 hover:text-slate-600'}`}
            title="Light Theme"
          >
            <Sun className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setTheme('dark')}
            className={`p-1.5 rounded-lg transition-colors ${theme === 'dark' ? 'bg-slate-800 text-blue-400 shadow' : 'text-slate-400 hover:text-slate-600'}`}
            title="Dark Theme"
          >
            <Moon className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setTheme('system')}
            className={`p-1.5 rounded-lg transition-colors ${theme === 'system' ? 'bg-white dark:bg-slate-800 text-blue-500 shadow' : 'text-slate-400 hover:text-slate-600'}`}
            title="System Theme"
          >
            <Monitor className="w-4 h-4" />
          </button>
        </div>

        {/* User Role Badge & Profile Dropdown */}
        {user ? (
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-3 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold flex items-center justify-center text-sm shadow">
                {user.full_name.charAt(0)}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold leading-tight">{user.full_name}</p>
                <p className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">{user.role}</p>
              </div>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 glass-card p-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="p-2 border-b border-slate-200 dark:border-slate-800">
                  <p className="text-sm font-bold">{user.full_name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-md">
                    {user.department || 'General Member'}
                  </span>
                </div>
                <div className="py-1">
                  <button 
                    onClick={logout}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <a href="/login" className="px-4 py-2 bg-blue-600 text-white font-medium rounded-xl text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25">
            Sign In
          </a>
        )}
      </div>
    </nav>
  );
};
