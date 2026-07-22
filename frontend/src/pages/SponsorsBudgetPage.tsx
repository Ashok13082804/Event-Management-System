import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { DollarSign, Award, TrendingUp, Sparkles, Plus, CheckCircle2 } from 'lucide-react';

export const SponsorsBudgetPage: React.FC = () => {
  const sponsors = [
    { name: 'Nvidia Deep Learning Institute', tier: 'Diamond', amount: 5000, status: 'Signed' },
    { name: 'Quantum Cloud Labs', tier: 'Gold', amount: 2500, status: 'Signed' },
    { name: 'CyberShield Systems', tier: 'Silver', amount: 1000, status: 'Pending Review' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Sponsorship & AI Budget Optimizer</h1>
        <p className="text-xs text-slate-500">Track sponsor contracts, financial income/expenses, and AI budget forecasts.</p>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <GlassCard className="space-y-1 border-emerald-500/30">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Sponsor Inflow</span>
          <h3 className="text-3xl font-black text-emerald-500">$8,500</h3>
          <p className="text-xs text-slate-500">3 Active Partner Contracts</p>
        </GlassCard>

        <GlassCard className="space-y-1 border-purple-500/30">
          <span className="text-xs font-bold text-slate-400 uppercase">Allocated Event Budget</span>
          <h3 className="text-3xl font-black text-purple-500">$5,000</h3>
          <p className="text-xs text-slate-500">Hackathon & Workshop Operational Expenses</p>
        </GlassCard>

        <GlassCard className="space-y-1 border-blue-500/30">
          <span className="text-xs font-bold text-slate-400 uppercase">Net Event Surplus</span>
          <h3 className="text-3xl font-black text-blue-500">+$3,500</h3>
          <p className="text-xs text-slate-500">Reinvested into Student Cash Prizes</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sponsors Table */}
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="font-extrabold text-base flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Sponsor Packages & Contracts</span>
            </h3>
          </div>

          <div className="space-y-3">
            {sponsors.map((s, idx) => (
              <div key={idx} className="p-4 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm">{s.name}</h4>
                  <p className="text-xs text-slate-400">{s.status}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono font-extrabold text-sm text-emerald-500">${s.amount.toLocaleString()}</span>
                  <div>
                    <Badge text={s.tier} variant={s.tier === 'Diamond' ? 'purple' : 'amber'} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* AI Budget Plan Breakdown */}
        <GlassCard className="space-y-4 border-indigo-500/30">
          <div className="flex items-center space-x-2 text-indigo-500">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-extrabold text-base">AI Budget Optimization Plan</h3>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg">
              <span>Catering & Food Refreshments (36%)</span>
              <strong className="font-mono text-slate-200">$1,800</strong>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg">
              <span>Auditorium Audio & Lighting Rental (30%)</span>
              <strong className="font-mono text-slate-200">$1,500</strong>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg">
              <span>Guest Speaker Travel & Honorarium (14%)</span>
              <strong className="font-mono text-slate-200">$700</strong>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-100 dark:bg-slate-900 rounded-lg">
              <span>Certificates & Badges Printing (10%)</span>
              <strong className="font-mono text-slate-200">$500</strong>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
