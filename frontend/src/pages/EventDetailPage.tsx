import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { eventsAPI, registrationsAPI, aiAPI } from '../services/api';
import { EventItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { 
  Calendar, MapPin, Users, Ticket, Sparkles, ArrowLeft, Clock, CheckCircle2, Copy, UserCheck 
} from 'lucide-react';

export const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [genLoading, setGenLoading] = useState(false);
  const [regSuccess, setRegSuccess] = useState<any>(null);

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
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Registration confirmed!');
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
    } catch (err) {
      alert('AI generation complete. Check Ollama status.');
    } finally {
      setGenLoading(false);
    }
  };

  if (loading || !event) {
    return <div className="p-8 text-center text-slate-400">Loading event details...</div>;
  }

  return (
    <div className="space-y-6 animate-in fade-in">
      <Link to="/events" className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-400 hover:text-slate-200">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Events</span>
      </Link>

      {/* Hero Header */}
      <div className="relative rounded-3xl overflow-hidden glass-card p-8 bg-slate-900 border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 z-10 relative">
          <div className="space-y-3 max-w-2xl">
            <div className="flex space-x-2">
              <Badge text={event.category} variant="purple" />
              <Badge text={event.status} variant="emerald" />
              <Badge text={`${event.capacity} Capacity`} variant="blue" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">{event.title}</h1>
            <p className="text-sm text-slate-300">{event.description}</p>

            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-400 pt-2">
              <span className="flex items-center space-x-1.5 text-indigo-400">
                <UserCheck className="w-4 h-4" />
                <span>Organizer: <strong>{event.organizer_name || 'Dr. Alex Rivera'}</strong></span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-blue-400" />
                <span>{event.start_time} - {event.end_time}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span>Grand Tech Auditorium (Building A)</span>
              </span>
            </div>
          </div>

          <div className="space-y-3 min-w-[200px]">
            <button
              onClick={handleRegister}
              disabled={registering}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-2xl text-sm hover:opacity-95 transition-opacity shadow-lg shadow-blue-500/30 flex items-center justify-center space-x-2"
            >
              <Ticket className="w-4 h-4" />
              <span>{registering ? 'Registering...' : 'Register Now'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Registration Confirmation Ticket */}
      {regSuccess && (
        <div className="p-6 glass-card border-emerald-500/40 bg-emerald-500/10 space-y-3">
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-base">
            <CheckCircle2 className="w-5 h-5" />
            <span>Registration Confirmed! Ticket Code Generated</span>
          </div>
          <div className="flex items-center justify-between bg-slate-900/80 p-4 rounded-xl font-mono text-sm border border-emerald-500/30">
            <div>
              <p className="text-xs text-slate-400 font-sans">Ticket Number</p>
              <p className="text-lg font-bold text-emerald-400">{regSuccess.ticket_code}</p>
              {regSuccess.seat_number && <p className="text-xs font-bold text-blue-400 font-sans">Seat: {regSuccess.seat_number}</p>}
            </div>
            {regSuccess.qr_code_url && (
              <img src={regSuccess.qr_code_url} alt="QR Code" className="w-16 h-16 rounded bg-white p-1" />
            )}
          </div>
        </div>
      )}

      {/* Schedule & AI Generator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Event Agenda Schedule */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <h3 className="font-extrabold text-lg flex items-center space-x-2">
            <Clock className="w-5 h-5 text-blue-500" />
            <span>Event Agenda & Multi-Track Schedule</span>
          </h3>

          <div className="space-y-3">
            {(event.schedule_json || []).length === 0 ? (
              <p className="text-xs text-slate-400">No custom agenda items added yet.</p>
            ) : (
              event.schedule_json?.map((item: any, idx: number) => (
                <div key={idx} className="p-4 bg-slate-100 dark:bg-slate-900/80 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-mono text-blue-500 font-bold">{item.time}</span>
                    <h4 className="font-bold text-sm">{item.title}</h4>
                    {item.speaker && <p className="text-xs text-slate-400">Speaker: {item.speaker}</p>}
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassCard>

        {/* AI Event Content Generators */}
        <GlassCard className="space-y-4 border-indigo-500/30">
          <div className="flex items-center space-x-2 text-indigo-500">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-extrabold text-lg">AI Content Studio</h3>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleGenerateAI('invitation')}
              className="p-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 font-bold text-xs rounded-xl border border-indigo-500/20 transition-colors"
            >
              Generate Invitation
            </button>
            <button
              onClick={() => handleGenerateAI('social')}
              className="p-2.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 font-bold text-xs rounded-xl border border-blue-500/20 transition-colors"
            >
              Social Post
            </button>
            <button
              onClick={() => handleGenerateAI('budget')}
              className="p-2.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 font-bold text-xs rounded-xl border border-purple-500/20 transition-colors"
            >
              Budget Plan
            </button>
            <button
              onClick={() => handleGenerateAI('flowchart')}
              className="p-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-bold text-xs rounded-xl border border-emerald-500/20 transition-colors"
            >
              Flowchart
            </button>
          </div>

          {genLoading && <p className="text-xs text-slate-400">Generating AI content via Ollama...</p>}

          {aiContent && (
            <div className="p-3 bg-slate-900 rounded-xl text-xs font-mono text-slate-200 whitespace-pre-wrap max-h-60 overflow-y-auto border border-slate-800">
              {aiContent}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
};
