import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Ticket, Bot, MapPin, Award, Settings, Sparkles, X } from 'lucide-react';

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
        else {
          // Trigger open via custom dispatch or parent
        }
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
    { name: 'View Executive Dashboard', path: '/', icon: Calendar, cat: 'Navigation' },
    { name: 'Browse Events & Schedules', path: '/events', icon: Calendar, cat: 'Events' },
    { name: 'Smart Registrations & CSV Upload', path: '/registrations', icon: Ticket, cat: 'Registrations' },
    { name: 'Open Local AI & RAG Knowledge Base', path: '/ai-assistant', icon: Bot, cat: 'AI Tools' },
    { name: 'Real-Time QR & Face Attendance', path: '/attendance', icon: Search, cat: 'Operations' },
    { name: 'Certificate Generator & Verification', path: '/certificates', icon: Award, cat: 'Certificates' },
    { name: 'Venue Booking & Floor Layout', path: '/venues', icon: MapPin, cat: 'Venues' },
    { name: 'AI Models & Ollama Settings', path: '/settings', icon: Settings, cat: 'System' },
  ];

  const filtered = actions.filter((a) =>
    a.name.toLowerCase().includes(query.toLowerCase()) || a.cat.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4 animate-in fade-in">
      <div className="w-full max-w-xl glass-card overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl">
        <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, page, or search query (e.g. 'Hackathon')..."
            className="flex-1 bg-transparent text-sm focus:outline-none placeholder-slate-400"
            autoFocus
          />
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-slate-400 text-sm">
              No matching commands or search results found.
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
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-600/10 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left text-sm"
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded">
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
