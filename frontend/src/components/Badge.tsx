import React from 'react';

interface BadgeProps {
  text: string;
  variant?: 'blue' | 'emerald' | 'amber' | 'rose' | 'purple' | 'indigo';
}

export const Badge: React.FC<BadgeProps> = ({ text, variant = 'blue' }) => {
  const styles = {
    blue: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    rose: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    indigo: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
  };

  return (
    <span className={`px-2.5 py-1 text-xs font-bold border rounded-full inline-flex items-center ${styles[variant]}`}>
      {text}
    </span>
  );
};
