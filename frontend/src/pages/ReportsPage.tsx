import React, { useEffect, useState } from 'react';
import { reportsAPI } from '../services/api';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { FileSpreadsheet, Download, Sparkles, CheckCircle2, FileText } from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsAPI.getExecutiveSummary()
      .then((res) => setSummary(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleExportCSV = async () => {
    try {
      const res = await reportsAPI.exportCSV();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'events_report_2026.csv');
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      alert('Export failed');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">AI Executive Reports & Data Export</h1>
          <p className="text-xs text-slate-500">Automated annual reports, financial summaries, and CSV data exports.</p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-xs hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/25 flex items-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>Export Events CSV</span>
        </button>
      </div>

      {loading || !summary ? (
        <div className="p-8 text-center text-slate-400">Loading summary report...</div>
      ) : (
        <GlassCard className="space-y-6 p-8 border-blue-500/30">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Official Executive Document</span>
              <h2 className="text-xl font-extrabold">{summary.title}</h2>
              <p className="text-xs text-slate-400">Generated: {summary.generated_at}</p>
            </div>
            <Badge text="100% Offline RAG Audit" variant="emerald" />
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-sm text-slate-300">Executive Briefing</h4>
            <p className="text-xs text-slate-400 leading-relaxed p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              {summary.executive_summary}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-300">Key Highlights & Operations</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {summary.key_highlights.map((h: string, idx: number) => (
                <div key={idx} className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center space-x-2 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
};
