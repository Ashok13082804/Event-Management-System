import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI, registrationsAPI } from '../services/api';
import { EventItem, RegistrationItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { 
  Calendar, Search, Plus, Copy, Trash2, Eye, MapPin, Users, Sparkles, Filter, CheckCircle2, UserCheck 
} from 'lucide-react';

export const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [activeTab, setActiveTab] = useState<'all' | 'registered'>('all');
  const [search, setSearch] = useState('');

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
      fetchEventsAndRegistrations();
    } catch (err) {
      alert('Duplicate failed');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    try {
      await eventsAPI.delete(id);
      fetchEventsAndRegistrations();
    } catch (err) {
      alert('Delete failed');
    }
  };

  const filteredEvents = events.filter((e) => {
    if (activeTab === 'registered') return registeredEventIds.includes(e.id);
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Event Lifecycle Management</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Create, schedule, draft, duplicate, archive, and manage institutional events.</p>
        </div>

        <Link
          to="/events/create"
          className="px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25 flex items-center space-x-2 w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>New Event</span>
        </Link>
      </div>

      {/* Primary Section Tabs: All Events vs My Registered Events */}
      <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 transition-all ${
            activeTab === 'all'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>All Events ({events.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('registered')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 transition-all ${
            activeTab === 'registered'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>My Registered Events ({registeredEventIds.length})</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 glass-card">
        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {['All', 'Hackathon', 'Workshop', 'Seminar', 'Cultural', 'Sports'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); fetchEventsAndRegistrations(); }} className="w-full sm:w-72 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events by title..."
            className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:border-blue-500"
          />
        </form>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="p-8 text-center text-slate-400">Loading events...</div>
      ) : filteredEvents.length === 0 ? (
        <div className="p-12 text-center glass-card space-y-2">
          <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="font-bold text-base">
            {activeTab === 'registered' ? 'No Registered Events Yet' : 'No Events Found'}
          </h3>
          <p className="text-xs text-slate-500">
            {activeTab === 'registered' ? 'Browse all events and click Register to enroll.' : 'Create a new event or adjust search filters.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((e) => {
            const isRegistered = registeredEventIds.includes(e.id);

            return (
              <div key={e.id} className={`glass-card-hover overflow-hidden flex flex-col justify-between group ${isRegistered ? 'border-emerald-500/40 shadow-emerald-500/10' : ''}`}>
                <div>
                  {/* Event Poster Banner */}
                  <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                    <img
                      src={e.poster_url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'}
                      alt={e.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <Badge text={e.category} variant="purple" />
                      <Badge text={e.status} variant={e.status === 'Active' ? 'emerald' : 'amber'} />
                      {isRegistered && (
                        <span className="px-2 py-0.5 text-xs font-extrabold bg-emerald-500 text-white rounded-full flex items-center space-x-1 shadow-lg shadow-emerald-500/40">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Registered</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="font-extrabold text-base line-clamp-1 leading-snug">{e.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{e.description}</p>

                    <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                      <div className="flex items-center space-x-2">
                        <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Organizer: <strong>{e.organizer_name || 'Dr. Alex Rivera'}</strong></span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-3.5 h-3.5 text-blue-500" />
                        <span>{e.start_time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Capacity: {e.capacity} Seats</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-4 bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <Link
                    to={`/events/${e.id}`}
                    className={`px-4 py-2 font-bold rounded-xl text-xs transition-colors flex items-center space-x-1.5 ${
                      isRegistered
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-500/25'
                        : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/25'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{isRegistered ? 'View Ticket & Manage' : 'Manage & Register'}</span>
                  </Link>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleDuplicate(e.id)}
                      className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors"
                      title="Duplicate Event"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(e.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                      title="Delete Event"
                    >
                      <Trash2 className="w-4 h-4" />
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
