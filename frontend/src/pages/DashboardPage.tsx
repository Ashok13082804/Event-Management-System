import React, { useEffect, useState } from 'react';
import { analyticsAPI } from '../services/api';
import { StatsCard } from '../components/StatsCard';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { 
  Calendar, Users, QrCode, DollarSign, Award, Sparkles, TrendingUp, ArrowRight, ShieldCheck, Cpu 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Link } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsAPI.getDashboardStats()
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="p-8 text-center text-slate-400 space-y-4 animate-pulse">
        <Cpu className="w-8 h-8 text-blue-500 mx-auto animate-spin" />
        <p className="text-sm font-semibold">Loading Executive AI Analytics Dashboard...</p>
      </div>
    );
  }

  const { metrics, registration_growth, department_participation, category_counts, ai_predictions } = data;

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-3xl shadow-xl relative overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ollama Llama3 & RAG Vector Engine Connected</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Executive Event Management Hub</h1>
          <p className="text-sm text-blue-100 max-w-xl">
            100% Offline Orchestration, QR/Face AI Attendance, Smart Registrations, and Local ML Predictive Insights.
          </p>
        </div>

        <div className="flex items-center space-x-3 z-10">
          <Link
            to="/events/create"
            className="px-5 py-3 bg-white text-blue-600 font-bold rounded-2xl text-sm hover:bg-slate-100 transition-colors shadow-lg flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Create Event</span>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard title="Total Registrations" value={metrics.total_registrations} change="18.4%" icon={Users} color="blue" />
        <StatsCard title="Checked-In Attendance" value={metrics.checked_in_attendance} change="12.1%" icon={QrCode} color="emerald" />
        <StatsCard title="Total Revenue" value={`$${metrics.total_revenue.toLocaleString()}`} change="24.8%" icon={DollarSign} color="purple" />
        <StatsCard title="Certificates Issued" value={metrics.certificates_issued} change="9.5%" icon={Award} color="amber" />
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Registration Growth Chart */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-lg">Registration Growth & Revenue Trends</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Monthly participant influx and sponsor contributions</p>
            </div>
            <Badge text="Live Analytics" variant="emerald" />
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={registration_growth}>
                <defs>
                  <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="registrations" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorReg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* AI Predictive Analytics Widget */}
        <GlassCard className="space-y-4 border-blue-500/30">
          <div className="flex items-center space-x-2 text-blue-500">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <h3 className="font-extrabold text-lg">AI Predictive Insights</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl space-y-1">
              <span className="font-bold text-blue-600 dark:text-blue-400">Expected Turnout Rate</span>
              <p className="text-xl font-black text-slate-800 dark:text-slate-100">{100 - ai_predictions.dropout_rate_pct}%</p>
              <p className="text-[11px] text-slate-500">Predicted attendance: {ai_predictions.predicted_attendance} participants</p>
            </div>

            <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl space-y-1">
              <span className="font-bold text-purple-600 dark:text-purple-400">Volunteer Requirement</span>
              <p className="text-xl font-black text-slate-800 dark:text-slate-100">{ai_predictions.required_volunteers} Shift Staff</p>
              <p className="text-[11px] text-slate-500">Auto-allocated based on capacity density</p>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-1">
              <span className="font-bold text-amber-600 dark:text-amber-400">Event Success Score</span>
              <p className="text-xl font-black text-slate-800 dark:text-slate-100">{ai_predictions.event_success_score} / 100</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/attendance" className="glass-card-hover p-5 flex items-center justify-between group">
          <div className="space-y-1">
            <h4 className="font-bold text-base group-hover:text-blue-500 transition-colors">QR & Face Attendance</h4>
            <p className="text-xs text-slate-500">Scan tickets & MediaPipe offline face match</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link to="/ai-assistant" className="glass-card-hover p-5 flex items-center justify-between group border-indigo-500/30">
          <div className="space-y-1">
            <h4 className="font-bold text-base group-hover:text-indigo-500 transition-colors">Local RAG Knowledge Base</h4>
            <p className="text-xs text-slate-500">Upload PDF/TXT & query college rules</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link to="/certificates" className="glass-card-hover p-5 flex items-center justify-between group">
          <div className="space-y-1">
            <h4 className="font-bold text-base group-hover:text-amber-500 transition-colors">Certificates Engine</h4>
            <p className="text-xs text-slate-500">Generate & verify digital signature PDFs</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
