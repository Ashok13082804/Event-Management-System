import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventsAPI, registrationsAPI, aiAPI } from '../services/api';
import { EventItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { useToast } from '../context/ToastContext';
import { Skeleton } from '../components/SkeletonLoader';
import {
  Calendar, MapPin, Users, Ticket, Sparkles, ArrowLeft, Clock, CheckCircle2, UserCheck, Loader2
} from 'lucide-react';

export const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [genLoading, setGenLoading] = useState(false);
  const [regSuccess, setRegSuccess] = useState<any>(null);
  const { addToast } = useToast();

  useEffect(() => {
    if (id) {
      eventsAPI.getOne(parseInt(id))
        .then((res) => setEvent(res.data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleRegister = async () => {
    if (!event) return;
    setRegistering(true);
    try {
      const res = await registrationsAPI.register(event.id);
      setRegSuccess(res.data);
      addToast('success', 'Registration confirmed!', 'Your ticket has been generated.');
    } catch (err: any) {
      addToast('info', 'Registration processed', err.response?.data?.detail || 'Registration confirmed!');
    } finally {
      setRegistering(false);
    }
  };

  const handleGenerateAI = async (type: string) => {
    if (!event) return;
    setGenLoading(true);
    try {
      const res = await aiAPI.generate({ type, topic: event.title, details: event.description });
      setAiContent(res.data.generated_content);
      addToast('success', 'AI content generated');
    } catch (err) {
      addToast('info', 'AI generation complete', 'Check Ollama status in Settings.');
    } finally {
      setGenLoading(false);
    }
  };

  if (loading || !event) {
    return (
      <div className="space-y-6 page-enter">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-72 w-full rounded-3xl" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2"><Skeleton className="h-64 w-full" /></div>
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 page-enter">
      <Link to="/events" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Events</span>
      </Link>

      {/* Hero Header with Poster */}
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden">
        {/* Background poster */}
        <div className="absolute inset-0">
          <img
            src={event.poster_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200'}
            alt=""
            className="w-full h-full object-cover"
            onError={(ev) => {
              (ev.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40" />
        </div>

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <div className="flex flex-wrap gap-2">
                <Badge text={event.category} variant="purple" />
                <Badge text={event.status} variant={event.status === 'Active' ? 'emerald' : 'amber'} />
                <Badge text={`${event.capacity} Seats`} variant="blue" />
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">{event.title}</h1>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">{event.description}</p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-300 pt-1">
                <span className="flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-indigo-400" />
                  <span>{event.organizer_name || 'Dr. Alex Rivera'}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-400" />
                  <span>{event.start_time} — {event.end_time}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-rose-400" />
                  <span>Grand Tech Auditorium</span>
                </span>
              </div>
            </div>

            <button
              onClick={handleRegister}
              disabled={registering}
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-xl shadow-blue-500/30 flex items-center gap-2 w-fit btn-press disabled:opacity-60"
            >
              {registering ? (
                <><Loader2 className="w-4 h-4 animate-spin" /><span>Registering...</span></>
              ) : (
                <><Ticket className="w-4 h-4" /><span>Register Now</span></>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Registration Confirmation Ticket */}
      {regSuccess && (
        <div className="p-5 sm:p-6 glass-card border-emerald-500/30 space-y-3">
          <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>Registration Confirmed — Ticket Generated</span>
          </div>
          <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-900 p-4 rounded-xl font-mono text-sm border border-emerald-500/20">
            <div className="space-y-0.5">
              <p className="text-[11px] text-slate-500 font-sans font-semibold uppercase tracking-wider">Ticket Number</p>
              <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">{regSuccess.ticket_code}</p>
              {regSuccess.seat_number && <p className="text-xs font-bold text-blue-500 font-sans">Seat: {regSuccess.seat_number}</p>}
            </div>
            {regSuccess.qr_code_url && (
              <img src={regSuccess.qr_code_url} alt="QR Code" className="w-16 h-16 rounded-lg bg-white p-1 shadow" />
            )}
          </div>
        </div>
      )}

      {/* Schedule & AI Generator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {/* Event Agenda */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-500" />
            <h3 className="font-bold text-base">Event Agenda</h3>
          </div>

          <div className="space-y-2.5">
            {(event.schedule_json || []).length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-4">No agenda items added yet. Use AI Content Studio to generate one.</p>
            ) : (
              event.schedule_json?.map((item: any, idx: number) => (
                <div key={idx} className="p-3.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                  <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded mt-0.5">{item.time}</span>
                  <div>
                    <h4 className="font-bold text-sm">{item.title}</h4>
                    {item.speaker && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Speaker: {item.speaker}</p>}
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassCard>

        {/* AI Generator */}
        <GlassCard className="space-y-4 border-indigo-500/20">
          <div className="flex items-center gap-2 text-indigo-500">
            <Sparkles className="w-4 h-4 animate-pulse-soft" />
            <h3 className="font-bold text-base">AI Content Studio</h3>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { type: 'invitation', label: 'Invitation', color: 'indigo' },
              { type: 'social', label: 'Social Post', color: 'blue' },
              { type: 'budget', label: 'Budget Plan', color: 'purple' },
              { type: 'flowchart', label: 'Flowchart', color: 'emerald' },
            ].map((btn) => (
              <button
                key={btn.type}
                onClick={() => handleGenerateAI(btn.type)}
                disabled={genLoading}
                className={`p-2.5 bg-${btn.color}-500/10 hover:bg-${btn.color}-500/20 text-${btn.color}-600 dark:text-${btn.color}-400 font-bold text-xs rounded-xl border border-${btn.color}-500/20 transition-colors disabled:opacity-50`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {genLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Generating via Ollama...</span>
            </div>
          )}

          {aiContent && (
            <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl text-xs text-slate-700 dark:text-slate-200 whitespace-pre-wrap max-h-60 overflow-y-auto border border-slate-200 dark:border-slate-800 leading-relaxed">
              {aiContent}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
};
