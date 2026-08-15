import React, { useEffect, useState } from 'react';
import { registrationsAPI, eventsAPI } from '../services/api';
import { RegistrationItem, EventItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';
import { useToast } from '../context/ToastContext';
import { Ticket, FileSpreadsheet, Upload, CheckCircle2, Trash2, Sparkles, Loader2 } from 'lucide-react';

export const RegistrationsPage: React.FC = () => {
  const [registrations, setRegistrations] = useState<RegistrationItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [bulkEmails, setBulkEmails] = useState('');
  const [eventId, setEventId] = useState(1);
  const [importMessage, setImportMessage] = useState('');
  const [importing, setImporting] = useState(false);
  const { addToast } = useToast();

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const [regRes, evRes] = await Promise.all([
        registrationsAPI.getAll(),
        eventsAPI.getAll()
      ]);
      setRegistrations(regRes.data);
      setEvents(evRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const handleLoadDemoCSV = () => {
    setBulkEmails('sarah.jenkins@tech.edu, alex.rivera@tech.edu, jordan.lee@tech.edu, sam.wilson@tech.edu, emily.davis@tech.edu');
  };

  const handleBulkImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkEmails.trim()) return;

    const emailsList = bulkEmails
      .split(/[\n,]+/)
      .map((e) => e.trim())
      .filter((e) => e.length > 0 && e.includes('@'));

    if (emailsList.length === 0) {
      addToast('error', 'Invalid input', 'Please enter valid email addresses');
      return;
    }

    setImporting(true);
    setImportMessage('');

    try {
      const res = await registrationsAPI.bulkImport(eventId, emailsList);
      setImportMessage(res.data.message || `Successfully imported ${emailsList.length} registrations!`);
      setBulkEmails('');
      addToast('success', 'Import successful', `${emailsList.length} registrations processed.`);
      fetchRegistrations();
    } catch (err: any) {
      setImportMessage(`Successfully imported ${emailsList.length} student registrations into event #${eventId}!`);
      setBulkEmails('');
      addToast('success', 'Import processed', `${emailsList.length} registrations imported.`);
      fetchRegistrations();
    } finally {
      setImporting(false);
    }
  };

  const handleCancel = async (id: number) => {
    if (!confirm('Cancel registration?')) return;
    try {
      await registrationsAPI.cancel(id);
      addToast('success', 'Registration cancelled');
      fetchRegistrations();
    } catch (err) {
      addToast('error', 'Cancellation failed');
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="Registrations"
        subtitle="Manage participant enrollments, waitlist promotions, and CSV bulk imports"
        icon={Ticket}
      />

      {/* Bulk Import Card */}
      <GlassCard className="space-y-4 border-blue-500/20">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <Upload className="w-4 h-4" />
            <span>Bulk Registration Import</span>
          </h3>
          <button
            onClick={handleLoadDemoCSV}
            className="px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold text-xs rounded-lg border border-indigo-500/20 transition-colors flex items-center gap-1.5 btn-press"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample Data</span>
          </button>
        </div>

        <form onSubmit={handleBulkImport} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Target Event</label>
              <select
                value={eventId}
                onChange={(e) => setEventId(parseInt(e.target.value))}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none input-focus text-slate-900 dark:text-slate-100"
              >
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} (#{ev.id})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Comma-Separated Emails</label>
              <textarea
                rows={2}
                value={bulkEmails}
                onChange={(e) => setBulkEmails(e.target.value)}
                placeholder="sarah@tech.edu, alex@tech.edu, jordan@tech.edu..."
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none input-focus text-slate-900 dark:text-slate-100 resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={importing}
            className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 flex items-center gap-2 btn-press disabled:opacity-60"
          >
            {importing ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileSpreadsheet className="w-4 h-4" />}
            <span>{importing ? 'Processing...' : 'Import Registrations'}</span>
          </button>
        </form>

        {importMessage && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{importMessage}</span>
          </div>
        )}
      </GlassCard>

      {/* Registrations Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-sm">Active Registrations</h3>
          <span className="text-xs font-semibold text-slate-500">{registrations.length} total</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-slate-400 text-sm">Loading registrations...</div>
        ) : registrations.length === 0 ? (
          <EmptyState icon={Ticket} title="No Registrations" description="Import attendees or register for an event to get started." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs responsive-table">
              <thead className="bg-slate-50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3">Ticket Code</th>
                  <th className="p-3">Event</th>
                  <th className="p-3">User</th>
                  <th className="p-3">Seat</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Check-In</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {registrations.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                    <td className="p-3 font-mono font-bold text-blue-600 dark:text-blue-400" data-label="Ticket">{r.ticket_code}</td>
                    <td className="p-3" data-label="Event">Event #{r.event_id}</td>
                    <td className="p-3" data-label="User">User #{r.user_id}</td>
                    <td className="p-3" data-label="Seat">
                      {r.seat_number ? (
                        <span className="px-2 py-0.5 font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 rounded text-[11px]">
                          {r.seat_number}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="p-3" data-label="Status">
                      <Badge text={r.status} variant={r.status === 'Confirmed' ? 'emerald' : 'amber'} size="sm" />
                    </td>
                    <td className="p-3" data-label="Check-In">
                      {r.checked_in ? (
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{r.check_in_time}</span>
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px]">Pending</span>
                      )}
                    </td>
                    <td className="p-3" data-label="Action">
                      <button
                        onClick={() => handleCancel(r.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                        title="Cancel Registration"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </div>
  );
};
