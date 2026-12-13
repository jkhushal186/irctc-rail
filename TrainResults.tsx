import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  SlidersHorizontal,
  Utensils,
} from 'lucide-react';
import { formatRupees, getStationName } from '../data/railData';
import {
  AvailabilityStatusType,
  ClassAvailability,
  SearchQuery,
  Train,
} from '../types/rail';

interface TrainResultsProps {
  trains: Train[];
  query: SearchQuery;
  onSelectTrainClass: (train: Train, classInfo: ClassAvailability) => void;
  onResetSearch: () => void;
}

type SortKey = 'departure' | 'duration' | 'arrival' | 'fare';
type TimeWindow = 'all' | 'morning' | 'afternoon' | 'evening' | 'night';

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function getStatusVisuals(statusType: AvailabilityStatusType) {
  switch (statusType) {
    case 'AVAILABLE':
      return {
        textClass: 'text-[#16A34A]',
        borderClass: 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/40',
        Icon: CheckCircle2,
      };
    case 'RAC':
      return {
        textClass: 'text-[#D97706]',
        borderClass: 'border-amber-200 hover:border-amber-400 bg-amber-50/40',
        Icon: Clock,
      };
    default:
      return {
        textClass: 'text-[#DC2626]',
        borderClass: 'border-rose-200 hover:border-rose-400 bg-rose-50/40',
        Icon: AlertCircle,
      };
  }
}

export const TrainResults: React.FC<TrainResultsProps> = ({
  trains,
  query,
  onSelectTrainClass,
  onResetSearch,
}) => {
  const [sortBy, setSortBy] = useState<SortKey>('departure');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [timeWindow, setTimeWindow] = useState<TimeWindow>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [expandedRouteTrain, setExpandedRouteTrain] = useState<string | null>(null);
  const [selectedClassByTrain, setSelectedClassByTrain] = useState<Record<string, string>>({});

  const categories = useMemo(() => {
    const set = new Set(trains.map((t) => t.category));
    return ['ALL', ...Array.from(set)];
  }, [trains]);

  const filteredAndSorted = useMemo(() => {
    return trains
      .filter((train) => {
        if (selectedCategory !== 'ALL' && train.category !== selectedCategory) return false;

        if (query.classCode !== 'ALL') {
          const hasRequestedClass = train.classes.some((c) => c.classCode === query.classCode);
          if (!hasRequestedClass) return false;
        }

        if (availableOnly) {
          const hasAvl = train.classes.some((c) => c.statusType === 'AVAILABLE');
          if (!hasAvl) return false;
        }

        if (timeWindow !== 'all') {
          const depMins = parseMinutes(train.departureTime);
          if (timeWindow === 'morning' && (depMins < 360 || depMins >= 720)) return false;
          if (timeWindow === 'afternoon' && (depMins < 720 || depMins >= 1080)) return false;
          if (timeWindow === 'evening' && (depMins < 1080 || depMins >= 1440)) return false;
          if (timeWindow === 'night' && depMins >= 360) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'departure') {
          return parseMinutes(a.departureTime) - parseMinutes(b.departureTime);
        }
        if (sortBy === 'duration') {
          return a.durationMinutes - b.durationMinutes;
        }
        if (sortBy === 'arrival') {
          return parseMinutes(a.arrivalTime) - parseMinutes(b.arrivalTime);
        }
        const minFareA = Math.min(...a.classes.map((c) => c.baseFare));
        const minFareB = Math.min(...b.classes.map((c) => c.baseFare));
        return minFareA - minFareB;
      });
  }, [trains, selectedCategory, query.classCode, availableOnly, timeWindow, sortBy]);

  return (
    <section className="w-full py-1 space-y-4">
      {/* Results Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {query.fromCode} ({getStationName(query.fromCode)}) → {query.toCode} ({getStationName(query.toCode)}) · {query.date} · Quota: {query.quota}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            {filteredAndSorted.length} {filteredAndSorted.length === 1 ? 'Train' : 'Trains'} Found
          </h2>
        </div>

        {/* Sort segmented buttons */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto">
          {(
            [
              { id: 'departure', label: 'Departure' },
              { id: 'duration', label: 'Fastest' },
              { id: 'arrival', label: 'Arrival' },
              { id: 'fare', label: 'Lowest Fare' },
            ] as { id: SortKey; label: string }[]
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSortBy(option.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sortBy === option.id
                  ? 'bg-white text-[#1B365D] shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
            Filters
          </span>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-[#1B365D] focus:ring-[#1B365D]"
            />
            Confirmed Seats Only
          </label>

          <select
            aria-label="Filter by departure time"
            value={timeWindow}
            onChange={(e) => setTimeWindow(e.target.value as TimeWindow)}
            className="h-8 px-2.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="all">Any Departure Time</option>
            <option value="morning">Morning (06:00 – 12:00)</option>
            <option value="afternoon">Afternoon (12:00 – 18:00)</option>
            <option value="evening">Evening (18:00 – 24:00)</option>
            <option value="night">Early Night (00:00 – 06:00)</option>
          </select>

          <select
            aria-label="Filter by train type"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-8 px-2.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'ALL' ? 'All Train Types' : cat}
              </option>
            ))}
          </select>
        </div>

        {(availableOnly || timeWindow !== 'all' || selectedCategory !== 'ALL') && (
          <button
            type="button"
            onClick={() => {
              setAvailableOnly(false);
              setTimeWindow('all');
              setSelectedCategory('ALL');
            }}
            className="text-xs font-semibold text-[#D94E1F] hover:underline cursor-pointer whitespace-nowrap"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredAndSorted.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <h3 className="text-lg font-semibold text-slate-900">
            No trains match your current filters
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Try clearing your time window or class filter, or switch back to all classes to view available rail connections.
          </p>
          <button
            type="button"
            onClick={() => {
              setAvailableOnly(false);
              setTimeWindow('all');
              setSelectedCategory('ALL');
              onResetSearch();
            }}
            className="mt-5 px-4 py-2 text-sm font-semibold text-white bg-[#1B365D] rounded-lg hover:bg-[#142947] cursor-pointer"
          >
            Show All Trains
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAndSorted.map((train) => {
            const activeClassCode =
              selectedClassByTrain[train.number] ??
              (query.classCode !== 'ALL' &&
              train.classes.some((c) => c.classCode === query.classCode)
                ? query.classCode
                : train.classes[0]?.classCode);

            const activeClassObj =
              train.classes.find((c) => c.classCode === activeClassCode) ??
              train.classes[0];

            const isRouteOpen = expandedRouteTrain === train.number;

            return (
              <article
                key={train.number}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-colors"
              >
                <div className="p-5 space-y-5">
                  {/* Top Train Identity Row — Zero-pill clean typography */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-slate-100">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-mono text-sm font-semibold text-[#1B365D] tabular-nums">
                        {train.number}
                      </span>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {train.name}
                      </h3>
                      <span className="text-xs text-slate-500">
                        · {train.category}
                      </span>
                      {train.pantry && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          · <Utensils className="w-3 h-3" /> Pantry
                        </span>
                      )}
                      {(train.category === 'Vande Bharat' || train.category === 'Rajdhani') && (
                        <span className="text-xs font-medium text-[#12633b]">
                          · Custom seat choice (60+ zero extra)
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1 font-mono" aria-label="Running days">
                        {DAY_LABELS.map((d, idx) => (
                          <span
                            key={idx}
                            className={`w-5 h-5 inline-flex items-center justify-center rounded text-[11px] ${
                              train.runsOn[idx]
                                ? 'font-semibold text-[#1B365D] bg-slate-100'
                                : 'text-slate-300'
                            }`}
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedRouteTrain(isRouteOpen ? null : train.number)
                        }
                        className="inline-flex items-center gap-1 font-medium text-[#1B365D] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {isRouteOpen ? 'Hide Route' : 'View Route'}
                        {isRouteOpen ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Schedule Timeline Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-5 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                          {train.departureTime}
                        </div>
                        <div className="text-xs font-medium text-slate-700 mt-0.5">
                          <span className="font-mono font-semibold text-[#1B365D]">{train.fromCode}</span>{' '}
                          {getStationName(train.fromCode)}
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col items-center px-2">
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {train.durationLabel}
                        </span>
                        <div className="w-full h-px bg-slate-300 my-1.5 relative">
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-slate-400" />
                          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#1B365D]" />
                        </div>
                        <span className="text-[11px] text-slate-500 tabular-nums">
                          {train.distanceKm} km · {Math.max(0, train.route.length - 2)} halts
                        </span>
                      </div>

                      <div className="text-right">
                        <div className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                          {train.arrivalTime}
                          {train.dayOffset > 0 && (
                            <span className="text-xs font-normal text-slate-500 ml-1">
                              +{train.dayOffset}d
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-medium text-slate-700 mt-0.5">
                          <span className="font-mono font-semibold text-[#1B365D]">{train.toCode}</span>{' '}
                          {getStationName(train.toCode)}
                        </div>
                      </div>
                    </div>

                    {/* Class Availability Grid (7 cols) */}
                    <div className="lg:col-span-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1">
                        {train.classes.map((cls) => {
                          const isSelected = activeClassObj?.classCode === cls.classCode;
                          const { textClass, borderClass, Icon } = getStatusVisuals(cls.statusType);

                          return (
                            <button
                              key={cls.classCode}
                              type="button"
                              onClick={() =>
                                setSelectedClassByTrain((prev) => ({
                                  ...prev,
                                  [train.number]: cls.classCode,
                                }))
                              }
                              className={`p-2.5 rounded-lg border text-left transition-all duration-150 cursor-pointer ${
                                isSelected
                                  ? 'border-[#1B365D] ring-1 ring-[#1B365D] bg-white'
                                  : borderClass
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-mono text-xs font-bold text-slate-900">
                                  {cls.classCode}
                                </span>
                                <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                                  {formatRupees(cls.baseFare)}
                                </span>
                              </div>
                              <div className={`mt-1.5 flex items-center gap-1 text-xs font-semibold tabular-nums ${textClass}`}>
                                <Icon className="w-3.5 h-3.5 shrink-0" />
                                <span>{cls.statusLabel}</span>
                              </div>
                              {cls.confirmChance && (
                                <div className="mt-0.5 text-[11px] text-slate-500 truncate">
                                  {cls.confirmChance}
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {activeClassObj && (
                        <button
                          type="button"
                          onClick={() => onSelectTrainClass(train, activeClassObj)}
                          className="h-11 sm:h-auto sm:self-stretch px-5 py-2.5 rounded-lg bg-[#D94E1F] hover:bg-[#C04116] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center justify-center"
                        >
                          Book {activeClassObj.classCode}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expandable Route Schedule Table */}
                {isRouteOpen && (
                  <div className="bg-[#F7F8FA] border-t border-slate-200 px-5 py-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Station Schedule & Platforms ({train.number})
                      </h4>
                      <span className="text-xs text-slate-500">
                        {train.amenities.join(' · ')}
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-slate-500">
                            <th className="py-2 pr-4 font-medium">#</th>
                            <th className="py-2 pr-4 font-medium">Station</th>
                            <th className="py-2 pr-4 font-medium">Arrives</th>
                            <th className="py-2 pr-4 font-medium">Departs</th>
                            <th className="py-2 pr-4 font-medium">Halt</th>
                            <th className="py-2 pr-4 font-medium">Platform</th>
                            <th className="py-2 text-right font-medium">Distance</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70">
                          {train.route.map((stop, idx) => (
                            <tr key={stop.stationCode + idx} className="text-slate-800">
                              <td className="py-2 pr-4 font-mono tabular-nums text-slate-500">
                                {idx + 1}
                              </td>
                              <td className="py-2 pr-4 font-medium">
                                <span className="font-mono font-semibold text-[#1B365D] mr-1.5">
                                  {stop.stationCode}
                                </span>
                                {stop.stationName}
                              </td>
                              <td className="py-2 pr-4 font-mono tabular-nums">
                                {stop.arrives}
                              </td>
                              <td className="py-2 pr-4 font-mono tabular-nums">
                                {stop.departs}
                              </td>
                              <td className="py-2 pr-4 font-mono tabular-nums text-slate-600">
                                {stop.haltMinutes > 0 ? `${stop.haltMinutes}m` : '—'}
                              </td>
                              <td className="py-2 pr-4 font-mono text-slate-700">
                                {stop.platform}
                              </td>
                              <td className="py-2 text-right font-mono tabular-nums text-slate-600">
                                {stop.distanceKm} km
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
