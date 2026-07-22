import React, { useEffect, useState } from 'react';
import { venuesAPI } from '../services/api';
import { VenueItem } from '../types';
import { VenueSeatingMap } from '../components/VenueSeatingMap';
import { GlassCard } from '../components/GlassCard';
import { MapPin, Users, CheckCircle2, AlertTriangle, Plus } from 'lucide-react';

export const VenuesPage: React.FC = () => {
  const [venues, setVenues] = useState<VenueItem[]>([]);
  const [selectedVenue, setSelectedVenue] = useState<VenueItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    venuesAPI.getAll()
      .then((res) => {
        setVenues(res.data);
        if (res.data.length > 0) setSelectedVenue(res.data[0]);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Venue Booking & Seating Layout</h1>
          <p className="text-xs text-slate-500">Hall mapping, equipment inventory, seating grid layout, and conflict detection.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Venues Selector List */}
        <div className="space-y-4">
          <GlassCard className="p-4 space-y-3">
            <h3 className="font-extrabold text-sm text-slate-400 uppercase tracking-wider">Available Campus Venues</h3>

            {loading ? (
              <p className="text-xs text-slate-400">Loading venues...</p>
            ) : (
              <div className="space-y-2">
                {venues.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVenue(v)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                      selectedVenue?.id === v.id
                        ? 'bg-blue-600/10 border-blue-500/40 text-blue-500 shadow'
                        : 'bg-slate-100 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm">{v.name}</h4>
                      <span className="text-xs font-semibold text-slate-500">{v.capacity} Seats</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{v.building} - {v.room_number}</p>
                  </button>
                ))}
              </div>
            )}
          </GlassCard>
        </div>

        {/* Interactive Floor Plan */}
        <div className="lg:col-span-2">
          {selectedVenue && (
            <GlassCard className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="font-extrabold text-lg">{selectedVenue.name}</h3>
                  <p className="text-xs text-slate-400">{selectedVenue.building} | Room {selectedVenue.room_number}</p>
                </div>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-bold rounded-full border border-emerald-500/20">
                  Available for Booking
                </span>
              </div>

              <VenueSeatingMap
                venueName={selectedVenue.name}
                capacity={selectedVenue.capacity}
                equipment={selectedVenue.equipment_json || ['Projector', 'Audio', 'Wifi']}
              />
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};
