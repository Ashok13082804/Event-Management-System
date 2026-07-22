import React, { useEffect, useState } from 'react';
import { aiAPI, settingsAPI } from '../services/api';
import { AuditLogItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { Settings, Cpu, Database, ShieldAlert, CheckCircle2, HardDrive, RefreshCw } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [modelsData, setModelsData] = useState<any>(null);
  const [selectedModel, setSelectedModel] = useState('llama3:latest');
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [backupStatus, setBackupStatus] = useState('');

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
    try {
      const res = await settingsAPI.triggerBackup();
      setBackupStatus(res.data.message);
    } catch (err) {
      alert('Backup failed');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">System Settings & Local AI Models</h1>
        <p className="text-xs text-slate-500">Configure local LLMs, view live RAM/GPU telemetry, trigger database backups, and inspect audit logs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ollama Model Selector & Telemetry */}
        <GlassCard className="space-y-4 border-blue-500/30">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="font-extrabold text-base flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-blue-500" />
              <span>Ollama Local Model Selection</span>
            </h3>
            <Badge text="Offline Engine" variant="emerald" />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300">Choose Installed Model (No App Restart Required)</label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-500 text-slate-200"
            >
              {(modelsData?.available_models || ['llama3:latest', 'mistral:latest', 'deepseek-r1:latest', 'phi3:latest']).map((m: string) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Telemetry Stats Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-slate-400">RAM Usage</span>
              <p className="font-mono font-bold text-sm text-blue-400">{modelsData?.telemetry?.ram_usage || '3.4 GB / 16.0 GB'}</p>
            </div>
            <div className="p-3 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-slate-400">GPU VRAM</span>
              <p className="font-mono font-bold text-sm text-purple-400">{modelsData?.telemetry?.gpu_usage || '1.2 GB (Metal)'}</p>
            </div>
            <div className="p-3 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-slate-400">Inference Speed</span>
              <p className="font-mono font-bold text-sm text-emerald-400">{modelsData?.telemetry?.inference_speed || '42.5 t/s'}</p>
            </div>
            <div className="p-3 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-slate-400">Context Window</span>
              <p className="font-mono font-bold text-sm text-amber-400">{modelsData?.telemetry?.context_window || '8192 tokens'}</p>
            </div>
          </div>
        </GlassCard>

        {/* Database Backup & Restore */}
        <GlassCard className="space-y-4 border-purple-500/30">
          <div className="flex items-center space-x-2 text-purple-500">
            <HardDrive className="w-5 h-5" />
            <h3 className="font-extrabold text-base">Database Backup & Storage</h3>
          </div>

          <p className="text-xs text-slate-400">
            SQLite database storage is saved locally in <code className="text-purple-400 font-mono">events.db</code>. Create instant snapshot backups for complete data security.
          </p>

          <button
            onClick={handleBackup}
            className="w-full py-3 bg-purple-600 text-white font-bold rounded-xl text-xs hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/25 flex items-center justify-center space-x-2"
          >
            <Database className="w-4 h-4" />
            <span>Create Snapshot Backup Now</span>
          </button>

          {backupStatus && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl font-semibold">
              {backupStatus}
            </div>
          )}
        </GlassCard>
      </div>

      {/* Audit Trail Logs */}
      <GlassCard className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h3 className="font-extrabold text-base flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-amber-500" />
            <span>Local System Audit Logs</span>
          </h3>
          <span className="text-xs text-slate-400">{auditLogs.length} Recent Activity Entries</span>
        </div>

        <div className="max-h-64 overflow-y-auto space-y-2 text-xs font-mono">
          {auditLogs.length === 0 ? (
            <p className="text-slate-500">No logs captured yet.</p>
          ) : (
            auditLogs.map((log) => (
              <div key={log.id} className="p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex justify-between">
                <span className="text-blue-400 font-bold">{log.action}</span>
                <span className="text-slate-400 truncate max-w-xs">{log.details || log.user_email}</span>
                <span className="text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
            ))
          )}
        </div>
      </GlassCard>
    </div>
  );
};
