import React, { useMemo, useState } from 'react';
import { AlertTriangle, CloudFog, TrainFront, XCircle } from 'lucide-react';
import {
  CURATED_TRAINS,
  EXPLORE_TRAIN_TYPES,
  TRAVEL_UPDATES,
  getStationName,
} from '../data/railData';
import { ClassAvailability, Train } from '../types/rail';

interface RouteExplorerSectionProps {
  onBookTrain: (train: Train, classInfo: ClassAvailability) => void;
  onOpenMealModal: () => void;
}

export const RouteExplorerSection: React.FC<RouteExplorerSectionProps> = ({
  onBookTrain,
  onOpenMealModal,
}) => {
  const [selectedType, setSelectedType] = useState<Train['category']>('Vande Bharat');
  const [selectedTrainNumber, setSelectedTrainNumber] = useState<string>('22436');
  const [activeUpdate, setActiveUpdate] = useState<'weather' | 'cancelled' | 'delayed'>('weather');

  const trainsInType = useMemo(() => {
    const matches = CURATED_TRAINS.filter((t) => t.category === selectedType);
    return matches.length > 0 ? matches : CURATED_TRAINS.slice(0, 2);
  }, [selectedType]);

  const activeTrain = useMemo(() => {
    return (
      trainsInType.find((t) => t.number === selectedTrainNumber) ?? trainsInType[0]
    );
  }, [trainsInType, selectedTrainNumber]);

  const handleSelectType = (type: Train['category']) => {
    setSelectedType(type);
    const first = CURATED_TRAINS.find((t) => t.category === type);
    if (first) {
      setSelectedTrainNumber(first.number);
    }
  };

  const updateData = TRAVEL_UPDATES[activeUpdate];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Explore Trains by Type + Schematic Route Map */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Explore trains by type & route map
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Browse India&apos;s flagship services, inspect schematic stop timelines, and jump straight to seat booking.
            </p>
          </div>
          <span className="text-xs text-slate-500">
            {CURATED_TRAINS.length} curated flagship corridors
          </span>
        </div>

        {/* Train Type Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {EXPLORE_TRAIN_TYPES.map((item) => {
            const isSelected = selectedType === item.type;
            return (
              <button
                key={item.type}
                type="button"
                onClick={() => handleSelectType(item.type)}
                className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#1B365D] bg-slate-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                  <TrainFront className="w-3.5 h-3.5 text-[#1B365D] shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500 truncate">
                  {item.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Route List + Interactive SVG Schematic Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-4 space-y-2">
            {trainsInType.map((train) => {
              const isSelected = activeTrain?.number === train.number;
              return (
                <button
                  key={train.number}
                  type="button"
                  onClick={() => setSelectedTrainNumber(train.number)}
                  className={`w-full p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#1B365D] bg-slate-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#1B365D]">
                      {train.number}
                    </span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {train.durationLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 truncate">
                    {train.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 truncate">
                    {getStationName(train.fromCode)} → {getStationName(train.toCode)}
                  </p>
                </button>
              );
            })}
          </div>

          {activeTrain && (
            <div className="lg:col-span-8 bg-[#F7F8FA] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    <span className="font-mono text-[#1B365D] mr-1.5">
                      {activeTrain.number}
                    </span>
                    {activeTrain.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {getStationName(activeTrain.fromCode)} ({activeTrain.departureTime}) →{' '}
                    {getStationName(activeTrain.toCode)} ({activeTrain.arrivalTime}) · {activeTrain.distanceKm} km
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#1B365D]">
                  {activeTrain.category} · {activeTrain.route.length} stations
                </span>
              </div>

              {/* Clean SVG Route Line Schematic */}
              <div className="bg-white border border-slate-200 rounded-lg p-3 overflow-x-auto">
                <svg
                  className="w-full min-w-[460px] h-16"
                  viewBox="0 0 600 66"
                  role="img"
                  aria-label={`Route connecting ${activeTrain.route.map((r) => r.stationName).join(', ')}`}
                >
                  <line
                    x1="36"
                    y1="26"
                    x2="564"
                    y2="26"
                    stroke="#CBD5E1"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {activeTrain.route.map((stop, idx) => {
                    const count = Math.max(1, activeTrain.route.length - 1);
                    const x = 36 + (idx * (564 - 36)) / count;
                    const isEndpoint = idx === 0 || idx === activeTrain.route.length - 1;
                    return (
                      <g key={stop.stationCode + idx}>
                        <circle
                          cx={x}
                          cy="26"
                          r={isEndpoint ? 6 : 4.5}
                          fill={isEndpoint ? '#D94E1F' : '#1B365D'}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <text
                          x={x}
                          y="49"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fill="#1E293B"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {stop.stationCode}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Compact Station Stops Table */}
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                      <th className="py-2 px-3 font-medium">#</th>
                      <th className="py-2 px-3 font-medium">Station</th>
                      <th className="py-2 px-3 font-medium">Arr.</th>
                      <th className="py-2 px-3 font-medium">Dep.</th>
                      <th className="py-2 px-3 font-medium text-right">Platform</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70">
                    {activeTrain.route.map((stop, idx) => (
                      <tr key={stop.stationCode + idx}>
                        <td className="py-2 px-3 font-mono text-slate-400 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="py-2 px-3 font-medium text-slate-900">
                          <span className="font-mono text-[#1B365D] mr-1.5">
                            {stop.stationCode}
                          </span>
                          {stop.stationName}
                        </td>
                        <td className="py-2 px-3 font-mono tabular-nums text-slate-600">
                          {stop.arrives}
                        </td>
                        <td className="py-2 px-3 font-mono tabular-nums text-slate-600">
                          {stop.departs}
                        </td>
                        <td className="py-2 px-3 font-mono text-right text-slate-600">
                          {stop.platform}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookTrain(activeTrain, activeTrain.classes[0])}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#D94E1F] hover:bg-[#C04116] rounded-lg cursor-pointer"
                >
                  Book Now ({activeTrain.classes[0]?.classCode})
                </button>
                <button
                  type="button"
                  onClick={onOpenMealModal}
                  className="px-4 py-2 text-xs font-semibold text-[#1B365D] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  Food on Train
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Travel Updates Advisory Strip (Weather, Cancelled, Delayed) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Travel updates</h2>
            <p className="text-xs text-slate-500">
              Corridor weather conditions, short-terminations, and live delay notices.
            </p>
          </div>
          <span className="text-xs text-slate-500">{updateData.affected}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setActiveUpdate('weather')}
            className={`p-3.5 rounded-lg border text-left flex items-start gap-3 transition-colors cursor-pointer ${
              activeUpdate === 'weather'
                ? 'border-[#1B365D] bg-slate-50'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <CloudFog className="w-4 h-4 text-[#1B365D] mt-0.5 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-slate-900">Weather</div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Visibility & fog advisories
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveUpdate('cancelled')}
            className={`p-3.5 rounded-lg border text-left flex items-start gap-3 transition-colors cursor-pointer ${
              activeUpdate === 'cancelled'
                ? 'border-[#1B365D] bg-slate-50'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <XCircle className="w-4 h-4 text-[#DC2626] mt-0.5 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-slate-900">Cancelled trains</div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Yard blocks & cancellations
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveUpdate('delayed')}
            className={`p-3.5 rounded-lg border text-left flex items-start gap-3 transition-colors cursor-pointer ${
              activeUpdate === 'delayed'
                ? 'border-[#1B365D] bg-slate-50'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-[#D97706] mt-0.5 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-slate-900">Delayed trains</div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Current express lag notices
              </div>
            </div>
          </button>
        </div>

        <div className="p-4 rounded-lg bg-[#F7F8FA] border border-slate-200 text-xs text-slate-700 leading-relaxed">
          <strong className="text-slate-900 block mb-1">{updateData.title}</strong>
          {updateData.summary}
        </div>
      </div>
    </div>
  );
};
