import React from 'react';
import { AttendanceScanner } from '../components/AttendanceScanner';
import { GlassCard } from '../components/GlassCard';
import { PageHeader } from '../components/PageHeader';
import { QrCode, ShieldCheck, Cpu, Zap } from 'lucide-react';

export const AttendancePage: React.FC = () => {
  return (
    <div className="space-y-6 page-enter max-w-5xl mx-auto">
      <PageHeader
        title="Attendance & Face AI Verification"
        subtitle="High-throughput check-in desk with real-time QR ticket verification and 100% offline MediaPipe facial biometric authentication"
        icon={QrCode}
        action={
          <div className="flex items-center gap-2 px-3 py-1.5 glass-card text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-700 dark:text-slate-200">Live Gate 1 Ready</span>
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">Scan Mode</p>
            <p className="text-sm font-extrabold">Instant Optical QR</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">Neural Engine</p>
            <p className="text-sm font-extrabold">Offline MediaPipe</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">Privacy Status</p>
            <p className="text-sm font-extrabold">0% Cloud Leakage</p>
          </div>
        </div>
      </div>

      <GlassCard className="p-5 sm:p-7 space-y-5">
        <AttendanceScanner eventId={1} />
      </GlassCard>
    </div>
  );
};
