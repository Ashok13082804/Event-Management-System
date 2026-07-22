import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: LucideIcon;
  color?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, isPositive = true, icon: Icon, color = 'blue' }) => {
  return (
    <div className="glass-card-hover p-5 flex items-center justify-between">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-extrabold tracking-tight">{value}</h3>
        {change && (
          <p className={`text-xs font-bold flex items-center ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
            <span>{isPositive ? '↑' : '↓'} {change}</span>
            <span className="text-slate-400 font-normal ml-1">vs last month</span>
          </p>
        )}
      </div>

      <div className={`p-3 rounded-2xl bg-${color}-500/10 text-${color}-600 dark:text-${color}-400 border border-${color}-500/20`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
};
