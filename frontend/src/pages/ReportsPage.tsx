import React, { useEffect, useState } from 'react';
import { reportsAPI } from '../services/api';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { Skeleton } from '../components/SkeletonLoader';
import { useToast } from '../context/ToastContext';
import { Download, CheckCircle2, FileText, Loader2, Sparkles } from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    reportsAPI.getExecutiveSummary()
      .then((res) => setSummary(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleExportCSV = async () => {
    setExporting(true);
    try {
      const res = await reportsAPI.exportCSV();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'events_report_2026.csv');
      document.body.appendChild(link);
      link.click();
      addToast('success', 'Report Exported', 'Downloaded events_report_2026.csv');
    } catch (err) {
      addToast('error', 'Export Failed', 'Unable to download CSV report.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6 page-enter max-w-4xl mx-auto">
      <PageHeader
        title="Executive Reports & CSV Data Export"
        subtitle="Automated institutional governance summaries, financial audits, and participant telemetry downloads"
        icon={FileText}
        action={
          <button
            onClick={handleExportCSV}
            disabled={exporting}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-lg shadow-emerald-500/20 flex items-center gap-2 btn-press disabled:opacity-60"
          >
            {exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            <span>{exporting ? 'Generating CSV...' : 'Export Events CSV'}</span>
          </button>
        }
      />

      {loading || !summary ? (
        <div className="space-y-4">
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      ) : (
        <GlassCard className="p-6 sm:p-8 space-y-6 border-blue-500/20">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                Official Institutional Report
              </span>
              <h2 className="text-xl font-extrabold mt-0.5">{summary.title}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Generated: {summary.generated_at}</p>
            </div>
            <Badge text="100% Offline RAG Audit" variant="emerald" size="sm" />
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">Executive Briefing</h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800">
              {summary.executive_summary}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">Key Operational Highlights</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {summary.key_highlights.map((h: string, idx: number) => (
                <div key={idx} className="p-3.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-2.5 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-slate-700 dark:text-slate-200">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
};
