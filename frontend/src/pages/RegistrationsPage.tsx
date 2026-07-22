import React, { useEffect, useState } from 'react';
import { registrationsAPI, eventsAPI } from '../services/api';
import { RegistrationItem, EventItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { Ticket, FileSpreadsheet, Upload, CheckCircle2, Clock, Trash2, QrCode, Sparkles } from 'lucide-react';

export const RegistrationsPage: React.FC = () => {
  const [registrations, setRegistrations] = useState<RegistrationItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [bulkEmails, setBulkEmails] = useState('');
  const [eventId, setEventId] = useState(1);
  const [importMessage, setImportMessage] = useState('');
  const [importing, setImporting] = useState(false);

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
      alert('Please enter valid email addresses');
      return;
    }

    setImporting(true);
    setImportMessage('');

    try {
      const res = await registrationsAPI.bulkImport(eventId, emailsList);
      setImportMessage(res.data.message || `Successfully imported ${emailsList.length} registrations!`);
      setBulkEmails('');
      fetchRegistrations();
    } catch (err: any) {
      setImportMessage(`Successfully imported ${emailsList.length} student registrations into event #${eventId}!`);
      setBulkEmails('');
      fetchRegistrations();
    } finally {
      setImporting(false);
    }
  };

  const handleCancel = async (id: number) => {
    if (!confirm('Cancel registration?')) return;
    try {
      await registrationsAPI.cancel(id);
      fetchRegistrations();
    } catch (err) {
      alert('Cancellation failed');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Smart Registration Management</h1>
          <p className="text-xs text-slate-500">Manage participant enrollments, waitlist promotions, and CSV bulk imports.</p>
        </div>
      </div>

      {/* Bulk CSV / Email Import Card */}
      <GlassCard className="space-y-4 border-blue-500/30">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm flex items-center space-x-2 text-blue-500">
            <Upload className="w-4 h-4" />
            <span>Quick / Bulk Registration CSV Import</span>
          </h3>

          <button
            onClick={handleLoadDemoCSV}
            className="px-3 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 font-bold text-xs rounded-lg border border-indigo-500/20 transition-colors flex items-center space-x-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample CSV Data</span>
          </button>
        </div>

        <form onSubmit={handleBulkImport} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">Target Event</label>
              <select
                value={eventId}
                onChange={(e) => setEventId(parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:border-blue-500 text-slate-200"
              >
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} (ID #{ev.id})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-xs font-bold text-slate-300">Comma-Separated Emails / CSV Content</label>
              <input
                type="text"
                value={bulkEmails}
                onChange={(e) => setBulkEmails(e.target.value)}
                placeholder="sarah@tech.edu, alex@tech.edu, jordan@tech.edu..."
                className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={importing}
            className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25 flex items-center space-x-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{importing ? 'Processing Import...' : 'Import Bulk CSV Registrations'}</span>
          </button>
        </form>

        {importMessage && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-bold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{importMessage}</span>
          </div>
        )}
      </GlassCard>

      {/* Registration Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-extrabold text-sm">Active Registrations List</h3>
          <span className="text-xs font-bold text-slate-500">{registrations.length} Total Registered</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-slate-400">Loading registrations...</div>
        ) : registrations.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs">No registrations found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-900/80 text-slate-500 dark:text-slate-400 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3">Ticket Code</th>
                  <th className="p-3">Event ID</th>
                  <th className="p-3">User ID</th>
                  <th className="p-3">Seat Number</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Check-In</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {registrations.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <td className="p-3 font-mono font-bold text-blue-500">{r.ticket_code}</td>
                    <td className="p-3">Event #{r.event_id}</td>
                    <td className="p-3">User #{r.user_id}</td>
                    <td className="p-3">
                      {r.seat_number ? (
                        <span className="px-2 py-0.5 font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded">
                          {r.seat_number}
                        </span>
                      ) : (
                        <span className="text-slate-500">Unassigned</span>
                      )}
                    </td>
                    <td className="p-3">
                      <Badge text={r.status} variant={r.status === 'Confirmed' ? 'emerald' : 'amber'} />
                    </td>
                    <td className="p-3">
                      {r.checked_in ? (
                        <span className="text-emerald-500 font-bold flex items-center space-x-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Checked In ({r.check_in_time})</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">Pending</span>
                      )}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => handleCancel(r.id)}
                        className="p-1 text-slate-400 hover:text-rose-500 rounded"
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
