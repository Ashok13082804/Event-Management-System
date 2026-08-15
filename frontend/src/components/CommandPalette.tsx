import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Ticket, Bot, MapPin, Award, Settings, FileSpreadsheet, Users, DollarSign, X } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { name: 'Dashboard Overview', path: '/', icon: Calendar, cat: 'Navigation' },
    { name: 'Browse Events & Schedule', path: '/events', icon: Calendar, cat: 'Events' },
    { name: 'Create New Event', path: '/events/create', icon: Calendar, cat: 'Events' },
    { name: 'Smart Registrations & CSV Upload', path: '/registrations', icon: Ticket, cat: 'Registrations' },
    { name: 'Local AI & RAG Knowledge Hub', path: '/ai-assistant', icon: Bot, cat: 'AI Tools' },
    { name: 'Real-Time QR & Face Attendance', path: '/attendance', icon: Search, cat: 'Operations' },
    { name: 'Certificate Engine & Verification', path: '/certificates', icon: Award, cat: 'Certificates' },
    { name: 'Venue Booking & Seating Map', path: '/venues', icon: MapPin, cat: 'Venues' },
    { name: 'Sponsorships & AI Budget Plan', path: '/sponsors-budget', icon: DollarSign, cat: 'Finance' },
    { name: 'User Directory & Access Control (RBAC)', path: '/users', icon: Users, cat: 'Admin' },
    { name: 'Executive Reports & CSV Export', path: '/reports', icon: FileSpreadsheet, cat: 'Reports' },
    { name: 'Local AI Models & Telemetry Settings', path: '/settings', icon: Settings, cat: 'System' },
  ];

  const filtered = actions.filter((a) =>
    a.name.toLowerCase().includes(query.toLowerCase()) || a.cat.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-lg glass-card overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl animate-scale-in">
        <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, page, or search tool..."
            className="flex-1 bg-transparent text-sm focus:outline-none placeholder-slate-400 text-slate-900 dark:text-slate-100"
            autoFocus
          />
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-400 rounded font-mono">ESC</kbd>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-slate-400 text-xs">
              No matching actions or tools found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    navigate(item.path);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left text-xs font-medium group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-500/20 text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">{item.name}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded">
                    {item.cat}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
