import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: LucideIcon;
  color?: 'blue' | 'emerald' | 'purple' | 'amber' | 'rose' | 'indigo';
}

const colorMap: Record<string, string> = {
  blue: 'stat-icon-blue',
  emerald: 'stat-icon-emerald',
  purple: 'stat-icon-purple',
  amber: 'stat-icon-amber',
  rose: 'stat-icon-rose',
  indigo: 'stat-icon-indigo',
};

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, isPositive = true, icon: Icon, color = 'blue' }) => {
  return (
    <div className="glass-card-hover p-5 flex items-center justify-between group">
      <div className="space-y-1">
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-extrabold tracking-tight">{value}</h3>
        {change && (
          <p className={`text-[11px] font-bold flex items-center gap-1 ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
            <span>{isPositive ? '↑' : '↓'} {change}</span>
            <span className="text-slate-400 font-normal">vs last month</span>
          </p>
        )}
      </div>

      <div className={`p-3 rounded-2xl ${colorMap[color] || colorMap.blue}`}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
  );
};
