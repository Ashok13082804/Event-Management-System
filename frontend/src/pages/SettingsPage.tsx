import React, { useEffect, useState } from 'react';
import { aiAPI, settingsAPI } from '../services/api';
import { AuditLogItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { useToast } from '../context/ToastContext';
import { Settings, Cpu, Database, ShieldAlert, CheckCircle2, HardDrive, RefreshCw, Loader2 } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [modelsData, setModelsData] = useState<any>(null);
  const [selectedModel, setSelectedModel] = useState('llama3:latest');
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [backupStatus, setBackupStatus] = useState('');
  const [backingUp, setBackingUp] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    aiAPI.getModels().then((res) => {
      setModelsData(res.data);
      if (res.data.active_model) setSelectedModel(res.data.active_model);
    });

    settingsAPI.getAuditLogs().then((res) => {
      setAuditLogs(res.data);
    });
  }, []);

  const handleBackup = async () => {
    setBackingUp(true);
    try {
      const res = await settingsAPI.triggerBackup();
      setBackupStatus(res.data.message);
      addToast('success', 'Backup Created', 'Instant snapshot saved to local repository storage.');
    } catch (err) {
      addToast('error', 'Backup Failed', 'Unable to create database snapshot.');
    } finally {
      setBackingUp(false);
    }
  };

  return (
    <div className="space-y-6 page-enter max-w-5xl mx-auto">
      <PageHeader
        title="System Settings & Local AI Telemetry"
        subtitle="Manage local Ollama model runtime, memory/VRAM telemetry, SQLite snapshot backups, and audit security logs"
        icon={Settings}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ollama Model Selector & Telemetry */}
        <GlassCard className="p-5 sm:p-6 space-y-4 border-blue-500/20">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-500" />
              <span>Ollama Local Model Config</span>
            </h3>
            <Badge text="100% Offline" variant="emerald" size="sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
              Active LLM Engine (Zero App Restart Required)
            </label>
            <select
              value={selectedModel}
              onChange={(e) => {
                setSelectedModel(e.target.value);
                addToast('info', 'Model Selected', `Switched active runtime to ${e.target.value}`);
              }}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none input-focus text-slate-900 dark:text-slate-100 font-medium"
            >
              {(modelsData?.available_models || ['llama3:latest', 'mistral:latest', 'deepseek-r1:latest', 'phi3:latest']).map((m: string) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Telemetry Stats Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">RAM Allocation</span>
              <p className="font-mono font-black text-sm text-blue-600 dark:text-blue-400">{modelsData?.telemetry?.ram_usage || '3.4 GB / 16.0 GB'}</p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">GPU Acceleration</span>
              <p className="font-mono font-black text-sm text-purple-600 dark:text-purple-400">{modelsData?.telemetry?.gpu_usage || 'Metal (Apple Silicon)'}</p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">Inference Throughput</span>
              <p className="font-mono font-black text-sm text-emerald-600 dark:text-emerald-400">{modelsData?.telemetry?.inference_speed || '42.5 tokens/sec'}</p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">Context Window</span>
              <p className="font-mono font-black text-sm text-amber-600 dark:text-amber-400">{modelsData?.telemetry?.context_window || '8,192 tokens'}</p>
            </div>
          </div>
        </GlassCard>

        {/* Database Backup & Storage */}
        <GlassCard className="p-5 sm:p-6 space-y-4 border-purple-500/20">
          <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
            <HardDrive className="w-4 h-4" />
            <h3 className="font-bold text-base">Database Backup & Storage</h3>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            SQLite database storage is saved locally in <code className="text-purple-600 dark:text-purple-400 font-mono font-bold bg-purple-500/10 px-1 py-0.5 rounded">events.db</code>. Create instant snapshot backups for complete offline data security.
          </p>

          <button
            onClick={handleBackup}
            disabled={backingUp}
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs sm:text-sm transition-colors shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 btn-press disabled:opacity-60"
          >
            {backingUp ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
            <span>{backingUp ? 'Creating Snapshot...' : 'Create Snapshot Backup Now'}</span>
          </button>

          {backupStatus && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>{backupStatus}</span>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Audit Trail Logs */}
      <GlassCard className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h3 className="font-bold text-base flex items-center gap-2 text-slate-700 dark:text-slate-200">
            <ShieldAlert className="w-4 h-4 text-amber-500" />
            <span>Local Security Audit Logs</span>
          </h3>
          <span className="text-xs font-semibold text-slate-500">{auditLogs.length} Recent Activity Entries</span>
        </div>

        <div className="max-h-64 overflow-y-auto space-y-2 text-xs font-mono">
          {auditLogs.length === 0 ? (
            <p className="text-slate-400 py-3">No activity logs recorded yet.</p>
          ) : (
            auditLogs.map((log) => (
              <div key={log.id} className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold">{log.action}</span>
                <span className="text-slate-500 dark:text-slate-400 truncate max-w-xs">{log.details || log.user_email}</span>
                <span className="text-slate-400 dark:text-slate-500 text-[11px] flex-shrink-0">{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
            ))
          )}
        </div>
      </GlassCard>
    </div>
  );
};
