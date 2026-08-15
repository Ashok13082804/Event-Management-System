import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { DollarSign, Award, TrendingUp, Sparkles, PieChart, Wallet } from 'lucide-react';

export const SponsorsBudgetPage: React.FC = () => {
  const sponsors = [
    { name: 'Nvidia Deep Learning Institute', tier: 'Diamond', amount: 5000, status: 'Signed', logoBg: 'bg-emerald-500/10 text-emerald-600' },
    { name: 'Quantum Cloud Labs', tier: 'Gold', amount: 2500, status: 'Signed', logoBg: 'bg-amber-500/10 text-amber-600' },
    { name: 'CyberShield Systems', tier: 'Silver', amount: 1000, status: 'Pending Review', logoBg: 'bg-slate-500/10 text-slate-600' },
  ];

  const budgetItems = [
    { label: 'Catering & Food Refreshments', pct: 36, amount: 1800, color: 'bg-blue-500' },
    { label: 'Auditorium Audio & Lighting Rental', pct: 30, amount: 1500, color: 'bg-indigo-500' },
    { label: 'Guest Speaker Travel & Honorarium', pct: 14, amount: 700, color: 'bg-purple-500' },
    { label: 'Certificates, Badges & Merch Printing', pct: 10, amount: 500, color: 'bg-amber-500' },
    { label: 'Emergency Contingency Reserve', pct: 10, amount: 500, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="Sponsorships & AI Budget Optimization"
        subtitle="Track financial inflow from corporate partners, expense allocations, and AI-predicted surplus forecasts"
        icon={DollarSign}
      />

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        <GlassCard className="p-5 space-y-2 border-emerald-500/20">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Inflow</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-3xl font-black text-emerald-600 dark:text-emerald-400">$8,500</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">3 Active Partner Contracts</p>
        </GlassCard>

        <GlassCard className="p-5 space-y-2 border-purple-500/20">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Allocated Budget</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-3xl font-black text-purple-600 dark:text-purple-400">$5,000</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Hackathon & Summit Operations</p>
        </GlassCard>

        <GlassCard className="p-5 space-y-2 border-blue-500/20">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Net Surplus</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <h3 className="text-3xl font-black text-blue-600 dark:text-blue-400">+$3,500</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Reallocated to Cash Prizes</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sponsors Table */}
        <GlassCard className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Sponsor Packages & Contracts</span>
            </h3>
            <Badge text="3 Partners" variant="amber" size="sm" />
          </div>

          <div className="space-y-3">
            {sponsors.map((s, idx) => (
              <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm leading-snug">{s.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{s.status}</p>
                </div>
                <div className="text-right space-y-1">
                  <span className="font-mono font-black text-sm text-emerald-600 dark:text-emerald-400">${s.amount.toLocaleString()}</span>
                  <div>
                    <Badge text={s.tier} variant={s.tier === 'Diamond' ? 'purple' : s.tier === 'Gold' ? 'amber' : 'blue'} size="sm" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* AI Budget Plan Breakdown */}
        <GlassCard className="p-5 sm:p-6 space-y-4 border-indigo-500/20">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-4 h-4 animate-pulse-soft" />
              <h3 className="font-bold text-base">AI Budget Optimization Model</h3>
            </div>
            <span className="text-[11px] font-bold text-slate-500">Target $5,000</span>
          </div>

          <div className="space-y-3">
            {budgetItems.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">${item.amount.toLocaleString()} ({item.pct}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
