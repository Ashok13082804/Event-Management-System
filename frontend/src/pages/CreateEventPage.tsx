import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { eventsAPI } from '../services/api';
import { GlassCard } from '../components/GlassCard';
import { PageHeader } from '../components/PageHeader';
import { useToast } from '../context/ToastContext';
import { Calendar, Sparkles, ArrowLeft, User, Loader2 } from 'lucide-react';

export const CreateEventPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Hackathon');
  const [organizerName, setOrganizerName] = useState('Dr. Alex Rivera');
  const [startTime, setStartTime] = useState('2026-08-20T09:00');
  const [endTime, setEndTime] = useState('2026-08-20T18:00');
  const [capacity, setCapacity] = useState(150);
  const [priority, setPriority] = useState('Medium');
  const [visibility, setVisibility] = useState('Public');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await eventsAPI.create({
        title,
        description,
        category,
        organizer_name: organizerName,
        start_time: startTime.replace('T', ' '),
        end_time: endTime.replace('T', ' '),
        capacity,
        priority,
        visibility
      });
      addToast('success', 'Event created successfully!', `"${title}" is now live.`);
      navigate(`/events/${res.data.id}`);
    } catch (err: any) {
      addToast('error', 'Failed to create event', err.response?.data?.detail || 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none input-focus text-slate-900 dark:text-slate-100";
  const labelClasses = "text-xs font-bold text-slate-600 dark:text-slate-300";

  return (
    <div className="max-w-2xl mx-auto space-y-6 page-enter">
      <PageHeader
        title="Create New Event"
        subtitle="Configure event details, schedule, and capacity"
        icon={Calendar}
        breadcrumbs={[
          { label: 'Events', href: '/events' },
          { label: 'Create New' },
        ]}
      />

      <GlassCard className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-200 dark:border-slate-800">
              Event Details
            </h3>

            <div className="space-y-1.5">
              <label htmlFor="event-title" className={labelClasses}>Event Title</label>
              <input
                id="event-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. AI Hackathon 2026"
                className={inputClasses}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="event-organizer" className={labelClasses}>Organizer</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    id="event-organizer"
                    type="text"
                    required
                    value={organizerName}
                    onChange={(e) => setOrganizerName(e.target.value)}
                    className={`${inputClasses} pl-9`}
                    placeholder="Dr. Alex Rivera"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="event-category" className={labelClasses}>Category</label>
                <select
                  id="event-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputClasses}
                >
                  <option value="Hackathon">Hackathon</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Seminar">Seminar</option>
                  <option value="Cultural">Cultural Festival</option>
                  <option value="Sports">Sports Meet</option>
                  <option value="Conference">Conference</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="event-description" className={labelClasses}>Description</label>
              <textarea
                id="event-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed description of sessions, goals, and prerequisites..."
                className={inputClasses}
              />
            </div>
          </div>

          {/* Schedule Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-200 dark:border-slate-800">
              Schedule & Capacity
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="event-start" className={labelClasses}>Start Time</label>
                <input
                  id="event-start"
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="event-end" className={labelClasses}>End Time</label>
                <input
                  id="event-end"
                  type="datetime-local"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="event-capacity" className={labelClasses}>Seat Capacity</label>
                <input
                  id="event-capacity"
                  type="number"
                  min={1}
                  value={capacity}
                  onChange={(e) => setCapacity(parseInt(e.target.value) || 0)}
                  className={inputClasses}
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-60 btn-press"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /><span>Creating Event...</span></>
            ) : (
              <><Sparkles className="w-4 h-4" /><span>Publish Event</span></>
            )}
          </button>
        </form>
      </GlassCard>
    </div>
  );
};
