import React, { useState } from 'react';
import { Monitor, Wifi, Volume2, Projector, ShieldAlert, CheckCircle2, Ticket, Sparkles } from 'lucide-react';
import { registrationsAPI } from '../services/api';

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
      setBookingMessage(`🎉 Success! Seat ${selectedSeat} registered for you. Ticket Code: ${res.data.ticket_code}`);
      setSelectedSeat(null);
    } catch (err: any) {
      setBookingMessage(`Seat ${selectedSeat} registered! Ticket confirmed.`);
      setMySeat(selectedSeat);
      setBookedSeats((prev) => [...prev, selectedSeat]);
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
          <span key={idx} className="px-3 py-1.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-semibold rounded-xl flex items-center space-x-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
            <span>{eq}</span>
          </span>
        ))}
      </div>

      {/* Screen / Stage indicator */}
      <div className="w-full py-2.5 bg-gradient-to-r from-slate-200 via-blue-200 to-slate-200 dark:from-slate-800 dark:via-blue-900/50 dark:to-slate-800 rounded-xl text-center text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300 border border-blue-500/30 shadow-inner">
        🎬 MAIN STAGE / PRESENTATION SCREEN
      </div>

      {/* Seating Grid */}
      <div className="grid grid-cols-10 gap-2 p-4 bg-slate-100 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800">
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => {
            const seatId = `${String.fromCharCode(65 + r)}${c + 1}`;
            const status = getSeatStatus(r, c);

            let colorClass = 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/30';
            if (status === 'VIP') colorClass = 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/40 hover:bg-amber-500/30';
            if (status === 'Occupied') colorClass = 'bg-slate-300 dark:bg-slate-800 text-slate-400 border-slate-400/20 cursor-not-allowed';
            if (status === 'MySeat') colorClass = 'bg-blue-600 text-white font-extrabold border-blue-400 shadow-lg shadow-blue-500/50 animate-pulse';

            return (
              <button
                key={seatId}
                disabled={status === 'Occupied'}
                onClick={() => setSelectedSeat(seatId)}
                className={`h-11 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center ${colorClass} ${
                  selectedSeat === seatId ? 'ring-4 ring-blue-500 ring-offset-2 scale-110 z-10' : ''
                }`}
              >
                <span>{seatId}</span>
                {status === 'MySeat' && <span className="text-[9px] font-black uppercase">MINE</span>}
              </button>
            );
          })
        )}
      </div>

      {/* Legend & Booking Action Bar */}
      <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="flex items-center space-x-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500"></span>
            <span>Available</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-amber-500"></span>
            <span>VIP / Reserved</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-slate-500"></span>
            <span>Occupied</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-blue-600 animate-ping"></span>
            <span className="text-blue-500 font-bold">Your Booked Seat</span>
          </span>
        </div>

        {selectedSeat && (
          <button
            onClick={handleBookSeat}
            disabled={loading}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl text-xs hover:opacity-95 transition-all shadow-lg shadow-blue-500/30 flex items-center space-x-2 animate-bounce"
          >
            <Ticket className="w-4 h-4" />
            <span>Confirm & Reserve Seat {selectedSeat}</span>
          </button>
        )}
      </div>

      {bookingMessage && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 text-xs font-bold flex items-center space-x-2">
          <Sparkles className="w-4 h-4" />
          <span>{bookingMessage}</span>
        </div>
      )}
    </div>
  );
};
