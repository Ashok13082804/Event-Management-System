import React from 'react';
import { AttendanceScanner } from '../components/AttendanceScanner';
import { GlassCard } from '../components/GlassCard';
import { QrCode, ShieldCheck, Users } from 'lucide-react';

export const AttendancePage: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Attendance & Face AI Scanner</h1>
        <p className="text-xs text-slate-500">Fast-track participant check-in via QR ticket verification or offline MediaPipe Face AI.</p>
      </div>

      <GlassCard className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <QrCode className="w-5 h-5 text-blue-500" />
            <h3 className="font-extrabold text-base">Check-In Console</h3>
          </div>
          <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-bold rounded-full border border-emerald-500/20">
            Scanner Ready
          </span>
        </div>

        <AttendanceScanner eventId={1} />
      </GlassCard>
    </div>
  );
};
