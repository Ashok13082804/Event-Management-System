import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, Calendar, Users, QrCode, Bot, Award, MapPin,
  ArrowRight, CheckCircle2, Shield, Zap, BarChart3,
  ChevronRight, Globe, Lock
} from 'lucide-react';

const features = [
  { icon: Calendar, title: 'Event Lifecycle', desc: 'Create, schedule, and manage events with multi-track agendas and smart conflict detection.' },
  { icon: QrCode, title: 'QR & Face Attendance', desc: 'Real-time check-in via QR ticket scanning and offline MediaPipe facial recognition.' },
  { icon: Bot, title: 'AI Knowledge Hub', desc: 'Local RAG-powered assistant queries your uploaded documents for instant answers.' },
  { icon: Award, title: 'Certificate Engine', desc: 'Design beautiful certificates with 6 themes and digital signature verification.' },
  { icon: MapPin, title: 'Venue & Seating', desc: 'Interactive floor plans with real-time seat booking and equipment tracking.' },
  { icon: BarChart3, title: 'Smart Analytics', desc: 'AI-powered predictions for turnout, budget optimization, and event success scoring.' },
];

const steps = [
  { num: '01', title: 'Create Event', desc: 'Set up your event with details, venue, and capacity in under a minute.' },
  { num: '02', title: 'Register Attendees', desc: 'Bulk import via CSV or let participants self-register with auto QR tickets.' },
  { num: '03', title: 'Track & Scan', desc: 'Check in attendees with QR scan or facial recognition — fully offline.' },
  { num: '04', title: 'Analyze & Certify', desc: 'View analytics dashboards and generate verified digital certificates.' },
];

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Nav */}
      <nav className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">
            EventPulse AI
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm transition-colors shadow-lg shadow-blue-500/25 btn-press"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32 max-w-7xl mx-auto text-center">
        {/* Background orbs */}
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-violet-600/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-semibold text-blue-400">
            <Lock className="w-3.5 h-3.5" />
            <span>100% Offline — Your Data Never Leaves Your Machine</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            Intelligent Event
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400">
              Management Platform
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
            Orchestrate events end-to-end with AI-powered registrations, real-time QR & face attendance, 
            smart analytics, and a local RAG knowledge assistant — all running privately on your machine.
          </p>

          <div className="flex items-center justify-center gap-4 pt-2">
            <Link
              to="/login"
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl text-sm transition-all shadow-xl shadow-blue-500/25 flex items-center gap-2 btn-press"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/signup"
              className="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-2xl text-sm transition-colors border border-slate-700 btn-press"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Product Preview */}
        <div className="relative z-10 mt-16 mx-auto max-w-4xl">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-2 shadow-2xl shadow-blue-500/5">
            <div className="rounded-xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 p-6 sm:p-10 space-y-6">
              {/* Mock Dashboard Header */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-blue-400 font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Executive Dashboard</span>
                  </div>
                  <div className="h-5 w-48 bg-slate-700/60 rounded-lg" />
                </div>
                <div className="h-9 w-28 bg-blue-600/20 rounded-xl border border-blue-500/30" />
              </div>

              {/* Mock Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['1,248', '892', '$8,500', '156'].map((val, i) => (
                  <div key={i} className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/50 space-y-1">
                    <div className="h-2.5 w-16 bg-slate-700/80 rounded" />
                    <p className="text-lg font-extrabold text-white">{val}</p>
                  </div>
                ))}
              </div>

              {/* Mock Chart */}
              <div className="flex items-end gap-1.5 h-20">
                {[35, 50, 40, 65, 55, 80, 70, 90, 75, 95, 85, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-blue-600/40 to-blue-400/20 rounded-t-sm"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem → Solution */}
      <section className="px-6 py-24 bg-slate-900/50 border-y border-slate-800/60">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">The Problem</span>
              <h2 className="text-3xl font-black tracking-tight leading-tight">
                Event management shouldn't be chaotic and scattered
              </h2>
              <div className="space-y-3 text-sm text-slate-400 leading-relaxed">
                <p>Most institutions manage events with spreadsheets, manual attendance sheets, and disconnected tools that create data silos.</p>
                <p>Cloud-dependent platforms raise privacy concerns and fail in areas with limited connectivity.</p>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Our Solution</span>
              <h2 className="text-3xl font-black tracking-tight leading-tight">
                One unified platform that runs entirely offline
              </h2>
              <div className="space-y-3">
                {[
                  'Complete event lifecycle in a single interface',
                  'AI-powered insights without sending data to the cloud',
                  'Real-time attendance with QR + facial recognition',
                  'Institutional knowledge base with local RAG search'
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Everything you need to run exceptional events
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm">
            From planning to post-event analytics — every tool works offline with AI intelligence built in.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 hover:border-blue-500/30 hover:bg-slate-900/70 transition-all duration-300 group space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 group-hover:bg-blue-500/20 flex items-center justify-center transition-colors">
                  <Icon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-base font-bold">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-24 bg-slate-900/50 border-y border-slate-800/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="relative text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-black text-lg flex items-center justify-center mx-auto">
                  {step.num}
                </div>
                <h4 className="font-bold text-sm">{step.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                {i < steps.length - 1 && (
                  <ChevronRight className="w-5 h-5 text-slate-700 absolute top-6 -right-3 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Impact</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Built for Real Results</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '100%', label: 'Offline Capable' },
            { value: '<2s', label: 'QR Scan Speed' },
            { value: '6', label: 'Certificate Themes' },
            { value: '14+', label: 'User Roles (RBAC)' },
          ].map((stat, i) => (
            <div key={i} className="text-center space-y-1 p-6 rounded-2xl border border-slate-800/60 bg-slate-900/30">
              <p className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                {stat.value}
              </p>
              <p className="text-xs text-slate-400 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="px-6 py-16 border-t border-slate-800/60">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Powered By</span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['React', 'TypeScript', 'FastAPI', 'SQLite', 'Ollama LLM', 'RAG Vectors', 'Tailwind CSS', 'MediaPipe'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-slate-800/60 border border-slate-700/60 rounded-xl text-xs font-semibold text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Ready to transform your event management?
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Get started in seconds — no cloud account needed, no data leaves your machine.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/login"
              className="px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl text-sm transition-all shadow-xl shadow-blue-500/25 flex items-center gap-2 btn-press"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="font-semibold">EventPulse AI</span>
          </div>
          <p>Built with ♡ for hackathon excellence — 100% offline, 100% private</p>
        </div>
      </footer>
    </div>
  );
};
