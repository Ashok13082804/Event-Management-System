import React, { useEffect, useState } from 'react';
import { venuesAPI } from '../services/api';
import { VenueItem } from '../types';
import { VenueSeatingMap } from '../components/VenueSeatingMap';
import { GlassCard } from '../components/GlassCard';
import { PageHeader } from '../components/PageHeader';
import { SkeletonCard } from '../components/SkeletonLoader';
import { MapPin, Users, CheckCircle2, Building, ShieldCheck } from 'lucide-react';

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
    <div className="space-y-6 page-enter">
      <PageHeader
        title="Venue Booking & Interactive Seating"
        subtitle="Live hall allocation, AV equipment telemetry, conflict detection, and interactive seat selection"
        icon={MapPin}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Venues Selector List */}
        <div className="space-y-4">
          <GlassCard className="p-4 space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Campus Venues ({venues.length})
            </h3>

            {loading ? (
              <div className="space-y-2">
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : (
              <div className="space-y-2">
                {venues.map((v) => {
                  const isSelected = selectedVenue?.id === v.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVenue(v)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-blue-500/10 border-blue-500/40 text-blue-600 dark:text-blue-400 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm">{v.name}</h4>
                        <span className="text-xs font-semibold text-slate-500">{v.capacity} Seats</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-1">
                        <Building className="w-3.5 h-3.5" />
                        <span>{v.building} • Room {v.room_number}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </GlassCard>
        </div>

        {/* Interactive Floor Plan */}
        <div className="lg:col-span-2">
          {selectedVenue && (
            <GlassCard className="p-5 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="font-extrabold text-lg leading-snug">{selectedVenue.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{selectedVenue.building} | Room {selectedVenue.room_number} • Capacity: {selectedVenue.capacity} Persons</p>
                </div>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20 w-fit flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Available for Allocation</span>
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
