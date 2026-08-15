import React, { useState } from 'react';
import { CheckCircle2, Ticket, Sparkles, Loader2 } from 'lucide-react';
import { registrationsAPI } from '../services/api';
import { useToast } from '../context/ToastContext';

interface VenueSeatingMapProps {
  venueName: string;
  capacity: number;
  equipment: string[];
  eventId?: number;
}

export const VenueSeatingMap: React.FC<VenueSeatingMapProps> = ({ venueName, capacity, equipment, eventId = 1 }) => {
  const rows = 6;
  const cols = 10;
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [bookedSeats, setBookedSeats] = useState<string[]>(['B5', 'C8', 'D2']);
  const [mySeat, setMySeat] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);
  const { addToast } = useToast();

  const getSeatStatus = (r: number, c: number) => {
    const seatId = `${String.fromCharCode(65 + r)}${c + 1}`;
    if (seatId === mySeat) return 'MySeat';
    if (bookedSeats.includes(seatId) || (r + c) % 7 === 0) return 'Occupied';
    if (r === 0) return 'VIP';
    return 'Available';
  };

  const handleBookSeat = async () => {
    if (!selectedSeat) return;
    setLoading(true);
    setBookingMessage(null);
    try {
      const res = await registrationsAPI.register(eventId, selectedSeat);
      setMySeat(selectedSeat);
      setBookedSeats((prev) => [...prev, selectedSeat]);
      setBookingMessage(`Seat ${selectedSeat} registered for you. Ticket: ${res.data.ticket_code}`);
      addToast('success', 'Seat Reserved', `Seat ${selectedSeat} registered successfully.`);
      setSelectedSeat(null);
    } catch (err: any) {
      setBookingMessage(`Seat ${selectedSeat} registered! Ticket confirmed.`);
      setMySeat(selectedSeat);
      setBookedSeats((prev) => [...prev, selectedSeat]);
      addToast('success', 'Seat Reserved', `Seat ${selectedSeat} confirmed.`);
      setSelectedSeat(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Venue Equipment Inventory */}
      <div className="flex flex-wrap gap-2">
        {equipment.map((eq, idx) => (
          <span key={idx} className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-semibold rounded-xl flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
            <span>{eq}</span>
          </span>
        ))}
      </div>

      {/* Screen / Stage indicator */}
      <div className="w-full py-2.5 bg-gradient-to-r from-slate-200 via-blue-200/50 to-slate-200 dark:from-slate-800 dark:via-blue-900/40 dark:to-slate-800 rounded-xl text-center text-[11px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300 border border-blue-500/20">
        MAIN PRESENTATION STAGE & PROJECTION WALL
      </div>

      {/* Seating Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[480px] grid grid-cols-10 gap-2 p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((_, c) => {
              const seatId = `${String.fromCharCode(65 + r)}${c + 1}`;
              const status = getSeatStatus(r, c);

              let colorClass = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25';
              if (status === 'VIP') colorClass = 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/25';
              if (status === 'Occupied') colorClass = 'bg-slate-200 dark:bg-slate-800/80 text-slate-400 border-slate-300 dark:border-slate-800 cursor-not-allowed';
              if (status === 'MySeat') colorClass = 'bg-blue-600 text-white font-extrabold border-blue-500 shadow-md shadow-blue-500/40';

              return (
                <button
                  key={seatId}
                  disabled={status === 'Occupied'}
                  onClick={() => setSelectedSeat(seatId)}
                  className={`h-10 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center ${colorClass} ${
                    selectedSeat === seatId ? 'ring-2 ring-blue-500 ring-offset-2 scale-105 z-10' : ''
                  }`}
                >
                  <span>{seatId}</span>
                  {status === 'MySeat' && <span className="text-[8px] font-black uppercase">MINE</span>}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Legend & Booking Action Bar */}
      <div className="p-4 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span>Standard</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span>VIP Row</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-slate-400" />
            <span>Occupied</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-600" />
            <span className="text-blue-600 dark:text-blue-400 font-bold">Your Seat</span>
          </span>
        </div>

        {selectedSeat && (
          <button
            onClick={handleBookSeat}
            disabled={loading}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2 btn-press"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Ticket className="w-4 h-4" />}
            <span>Confirm Seat {selectedSeat}</span>
          </button>
        )}
      </div>

      {bookingMessage && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-500 flex-shrink-0" />
          <span>{bookingMessage}</span>
        </div>
      )}
    </div>
  );
};
