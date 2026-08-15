import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI, registrationsAPI } from '../services/api';
import { EventItem, RegistrationItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';
import { SkeletonCard } from '../components/SkeletonLoader';
import {
  Calendar, Search, Plus, Copy, Trash2, Eye, Users, CheckCircle2, UserCheck
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [activeTab, setActiveTab] = useState<'all' | 'registered'>('all');
  const [search, setSearch] = useState('');
  const { addToast } = useToast();

  const fetchEventsAndRegistrations = async () => {
    setLoading(true);
    try {
      const [evRes, regRes] = await Promise.all([
        eventsAPI.getAll({ category: category !== 'All' ? category : undefined, search: search || undefined }),
        registrationsAPI.getAll()
      ]);
      setEvents(evRes.data);
      setRegistrations(regRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventsAndRegistrations();
  }, [category]);

  const registeredEventIds = registrations.map((r) => r.event_id);

  const handleDuplicate = async (id: number) => {
    try {
      await eventsAPI.duplicate(id);
      addToast('success', 'Event duplicated successfully');
      fetchEventsAndRegistrations();
    } catch (err) {
      addToast('error', 'Failed to duplicate event');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    try {
      await eventsAPI.delete(id);
      addToast('success', 'Event deleted');
      fetchEventsAndRegistrations();
    } catch (err) {
      addToast('error', 'Failed to delete event');
    }
  };

  const filteredEvents = events.filter((e) => {
    if (activeTab === 'registered') return registeredEventIds.includes(e.id);
    return true;
  });

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="Events"
        subtitle="Create, schedule, and manage institutional events"
        icon={Calendar}
        action={
          <Link
            to="/events/create"
            className="px-4 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 flex items-center gap-2 btn-press"
          >
            <Plus className="w-4 h-4" />
            <span>New Event</span>
          </Link>
        }
      />

      {/* Tabs */}
      <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'all'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>All Events ({events.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('registered')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
            activeTab === 'registered'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Registered ({registeredEventIds.length})</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 glass-card">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {['All', 'Hackathon', 'Workshop', 'Seminar', 'Cultural', 'Sports'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); fetchEventsAndRegistrations(); }} className="w-full sm:w-64 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events..."
            className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none input-focus"
          />
        </form>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filteredEvents.length === 0 ? (
        <GlassCard>
          <EmptyState
            icon={Calendar}
            title={activeTab === 'registered' ? 'No Registered Events Yet' : 'No Events Found'}
            description={activeTab === 'registered' ? 'Browse all events and register to see them here.' : 'Create a new event or adjust your filters.'}
            action={
              activeTab !== 'registered' ? (
                <Link to="/events/create" className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl text-xs btn-press">
                  Create Event
                </Link>
              ) : undefined
            }
          />
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((e) => {
            const isRegistered = registeredEventIds.includes(e.id);

            return (
              <div key={e.id} className={`glass-card-hover overflow-hidden flex flex-col justify-between group ${isRegistered ? 'border-emerald-500/30' : ''}`}>
                <div>
                  {/* Poster */}
                  <div className="h-40 w-full relative overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <img
                      src={e.poster_url || `https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800`}
                      alt={e.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(ev) => {
                        (ev.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800';
                      }}
                    />
                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                      <Badge text={e.category} variant="purple" size="sm" />
                      <Badge text={e.status} variant={e.status === 'Active' ? 'emerald' : 'amber'} size="sm" />
                      {isRegistered && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500 text-white rounded-full flex items-center gap-1 shadow">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Registered</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-2.5">
                    <h3 className="font-bold text-sm line-clamp-1 leading-snug">{e.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">{e.description}</p>

                    <div className="space-y-1 text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <UserCheck className="w-3 h-3 text-indigo-400" />
                        <span>{e.organizer_name || 'Dr. Alex Rivera'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-blue-400" />
                        <span>{e.start_time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3 h-3 text-emerald-400" />
                        <span>{e.capacity} seats</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <Link
                    to={`/events/${e.id}`}
                    className={`px-3.5 py-1.5 font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5 btn-press ${
                      isRegistered
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow shadow-emerald-500/20'
                        : 'bg-blue-600 text-white hover:bg-blue-700 shadow shadow-blue-500/20'
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    <span>{isRegistered ? 'View Ticket' : 'View & Register'}</span>
                  </Link>

                  <div className="flex items-center gap-0.5">
                    <button
                      onClick={() => handleDuplicate(e.id)}
                      className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(e.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
