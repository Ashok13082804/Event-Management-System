import React, { useEffect, useState } from 'react';
import { analyticsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StatsCard } from '../components/StatsCard';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { DashboardSkeleton } from '../components/SkeletonLoader';
import {
  Calendar, Users, QrCode, DollarSign, Award, Sparkles, ArrowRight
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    analyticsAPI.getDashboardStats()
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Time-of-day greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  if (loading || !data) {
    return <DashboardSkeleton />;
  }

  const { metrics, registration_growth, department_participation, category_counts, ai_predictions } = data;

  return (
    <div className="space-y-8 page-enter">
      {/* Welcome Banner */}
      <div className="relative p-6 sm:p-8 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm text-blue-100 font-medium">{getGreeting()}, {user?.full_name?.split(' ')[0] || 'Admin'}</p>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Event Dashboard</h1>
            <p className="text-sm text-blue-100/80 max-w-md">
              Monitor registrations, track attendance, and view AI-powered predictions — all in one place.
            </p>
          </div>

          <Link
            to="/events/create"
            className="px-5 py-2.5 bg-white text-blue-600 font-bold rounded-xl text-sm hover:bg-blue-50 transition-colors shadow-lg flex items-center gap-2 w-fit btn-press"
          >
            <Calendar className="w-4 h-4" />
            <span>Create Event</span>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <StatsCard title="Total Registrations" value={metrics.total_registrations} change="18.4%" icon={Users} color="blue" />
        <StatsCard title="Checked-In" value={metrics.checked_in_attendance} change="12.1%" icon={QrCode} color="emerald" />
        <StatsCard title="Total Revenue" value={`$${metrics.total_revenue.toLocaleString()}`} change="24.8%" icon={DollarSign} color="purple" />
        <StatsCard title="Certificates" value={metrics.certificates_issued} change="9.5%" icon={Award} color="amber" />
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {/* Registration Chart */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base">Registration Trends</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Monthly participant growth</p>
            </div>
            <Badge text="Live" variant="emerald" dot />
          </div>

          <div className="h-64 sm:h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={registration_growth}>
                <defs>
                  <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#1e293b',
                    borderRadius: '12px',
                    fontSize: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                  }}
                />
                <Area type="monotone" dataKey="registrations" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorReg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* AI Insights */}
        <GlassCard className="space-y-4">
          <div className="flex items-center gap-2 text-blue-500">
            <Sparkles className="w-4 h-4 animate-pulse-soft" />
            <h3 className="font-bold text-base">AI Predictions</h3>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 bg-blue-500/5 border border-blue-500/15 rounded-xl space-y-1">
              <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Expected Turnout</span>
              <p className="text-2xl font-black">{100 - ai_predictions.dropout_rate_pct}%</p>
              <p className="text-[11px] text-slate-500">{ai_predictions.predicted_attendance} participants predicted</p>
            </div>

            <div className="p-3.5 bg-purple-500/5 border border-purple-500/15 rounded-xl space-y-1">
              <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Volunteers Needed</span>
              <p className="text-2xl font-black">{ai_predictions.required_volunteers}</p>
              <p className="text-[11px] text-slate-500">Based on capacity analysis</p>
            </div>

            <div className="p-3.5 bg-amber-500/5 border border-amber-500/15 rounded-xl space-y-1">
              <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Success Score</span>
              <p className="text-2xl font-black">{ai_predictions.event_success_score}<span className="text-sm font-semibold text-slate-400"> / 100</span></p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/attendance', title: 'QR & Face Attendance', desc: 'Scan tickets & verify identity', color: 'blue' },
          { to: '/ai-assistant', title: 'AI Knowledge Hub', desc: 'Query docs with local RAG', color: 'indigo' },
          { to: '/certificates', title: 'Certificate Engine', desc: 'Generate & verify certificates', color: 'amber' },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="glass-card-hover p-5 flex items-center justify-between group"
          >
            <div className="space-y-1">
              <h4 className="font-bold text-sm group-hover:text-blue-500 transition-colors">{item.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>
    </div>
  );
};
