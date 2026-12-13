import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Gauge,
  Search,
  TrainFront,
} from 'lucide-react';
import {
  CURATED_TRAINS,
  getLiveStationBoard,
  getStationName,
} from '../data/railData';

export const LiveTrainTracker: React.FC = () => {
  const [subTab, setSubTab] = useState<'train' | 'station'>('train');

  // My Train Status state
  const [queryText, setQueryText] = useState('12301');
  const [selectedNumber, setSelectedNumber] = useState('12301');

  // Station Train Board state (from CSV: stationInput, stationWindow, View trains →)
  const [stationInput, setStationInput] = useState('GAYA');
  const [activeStation, setActiveStation] = useState('GAYA');
  const [stationWindow, setStationWindow] = useState<number>(2);

  const activeTrain = useMemo(() => {
    return (
      CURATED_TRAINS.find((t) => t.number === selectedNumber) ?? CURATED_TRAINS[0]
    );
  }, [selectedNumber]);

  const stationRows = useMemo(() => {
    return getLiveStationBoard(activeStation, stationWindow);
  }, [activeStation, stationWindow]);

  const handleSearchTrain = (e: React.FormEvent) => {
    e.preventDefault();
    const q = queryText.trim().toLowerCase();
    const match = CURATED_TRAINS.find(
      (t) =>
        t.number.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q)
    );
    if (match) {
      setSelectedNumber(match.number);
    }
  };

  const handleStationLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stationInput.trim()) return;
    setActiveStation(stationInput.trim().toUpperCase());
  };

  const isOnTime = activeTrain.liveStatus.delayMinutes === 0;

  return (
    <section className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Live Running & Station Train Board
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Track live train running positions or view upcoming arrivals and departures at any junction.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setSubTab('train')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              subTab === 'train'
                ? 'bg-white text-[#1B365D] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            My Train Status
          </button>
          <button
            type="button"
            onClick={() => setSubTab('station')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              subTab === 'station'
                ? 'bg-white text-[#1B365D] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Station Train Board
          </button>
        </div>
      </div>

      {subTab === 'train' ? (
        <>
          {/* Train Number Search & Quick Chips */}
          <form
            onSubmit={handleSearchTrain}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label htmlFor="myTrainNumber" className="sr-only">
                  Train number or name
                </label>
                <input
                  id="myTrainNumber"
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder="e.g. 12301 or Rajdhani"
                  className="w-full h-11 px-4 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1B365D]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[#D94E1F] hover:bg-[#C04116] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                Check running status →
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500">Tracked Services:</span>
              {CURATED_TRAINS.slice(0, 5).map((t) => (
                <button
                  key={t.number}
                  type="button"
                  onClick={() => {
                    setQueryText(t.number);
                    setSelectedNumber(t.number);
                  }}
                  className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                    activeTrain.number === t.number
                      ? 'border-[#1B365D] bg-slate-100 text-[#1B365D] font-semibold'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="font-mono">{t.number}</span> {t.name}
                </button>
              ))}
            </div>
          </form>

          {/* Running Status Summary Card */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#1B365D]">
                    {activeTrain.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTrain.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Updated {activeTrain.liveStatus.lastUpdated}</span>
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {activeTrain.name}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  {getStationName(activeTrain.fromCode)} ({activeTrain.fromCode}) →{' '}
                  {getStationName(activeTrain.toCode)} ({activeTrain.toCode})
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-1">
                <div
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                    isOnTime ? 'text-[#16A34A]' : 'text-[#D97706]'
                  }`}
                >
                  {isOnTime ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <AlertTriangle className="w-4 h-4" />
                  )}
                  {isOnTime
                    ? 'Running On Time'
                    : `Delayed by ${activeTrain.liveStatus.delayMinutes} min`}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono tabular-nums">
                  <Gauge className="w-3.5 h-3.5" />
                  Avg {activeTrain.liveStatus.averageSpeedKmph} km/h
                </span>
              </div>
            </div>

            <div className="px-5 py-3 bg-[#F7F8FA] border-b border-slate-200 text-xs font-medium text-slate-700 flex items-center gap-2">
              <TrainFront className="w-4 h-4 text-[#1B365D] shrink-0" />
              <span>{activeTrain.liveStatus.nextStationNote}</span>
            </div>

            <div className="p-5">
              <div className="divide-y divide-slate-100">
                {activeTrain.route.map((stop, idx) => {
                  const passed = idx < activeTrain.liveStatus.currentStopIndex;
                  const isCurrent = idx === activeTrain.liveStatus.currentStopIndex;

                  return (
                    <div
                      key={stop.stationCode + idx}
                      className={`py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isCurrent ? 'bg-slate-50 -mx-3 px-3 rounded-lg' : ''
                      }`}
                    >
                      <div className="flex items-start sm:items-center gap-3">
                        <div
                          className={`mt-1 sm:mt-0 w-3 h-3 rounded-full shrink-0 border-2 ${
                            isCurrent
                              ? 'bg-[#D94E1F] border-[#D94E1F]'
                              : passed
                                ? 'bg-[#1B365D] border-[#1B365D]'
                                : 'bg-white border-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#1B365D]">
                              {stop.stationCode}
                            </span>
                            <span className="text-sm font-semibold text-slate-900">
                              {stop.stationName}
                            </span>
                            {isCurrent && (
                              <span className="text-xs font-semibold text-[#D94E1F]">
                                · Current Location
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                            {stop.platform} · Day {stop.day} · {stop.distanceKm} km
                            {stop.haltMinutes > 0 ? ` · ${stop.haltMinutes}m halt` : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 pl-6 sm:pl-0 font-mono text-xs tabular-nums">
                        <div>
                          <span className="text-slate-400 block text-[10px]">Arrives</span>
                          <span className={passed || isCurrent ? 'text-slate-900 font-semibold' : 'text-slate-600'}>
                            {stop.arrives}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">Departs</span>
                          <span className={passed || isCurrent ? 'text-slate-900 font-semibold' : 'text-slate-600'}>
                            {stop.departs}
                          </span>
                        </div>
                        <div className="w-20 text-right">
                          <span
                            className={`font-sans text-xs font-medium ${
                              passed
                                ? 'text-slate-500'
                                : isCurrent
                                  ? isOnTime
                                    ? 'text-[#16A34A]'
                                    : 'text-[#D97706]'
                                  : 'text-slate-500'
                            }`}
                          >
                            {passed
                              ? 'Departed'
                              : isCurrent
                                ? isOnTime
                                  ? 'On Time'
                                  : `+${activeTrain.liveStatus.delayMinutes}m`
                                : 'Upcoming'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Live Station Train Board (from CSV: stationInput, stationWindow, View trains →) */}
          <form
            onSubmit={handleStationLookup}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-6">
                <label htmlFor="stationInput" className="block text-xs font-medium text-slate-500 mb-1.5">
                  Station Name or Code
                </label>
                <input
                  id="stationInput"
                  type="text"
                  value={stationInput}
                  onChange={(e) => setStationInput(e.target.value)}
                  placeholder="e.g. GAYA or PNBE"
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#1B365D]"
                />
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="stationWindow" className="block text-xs font-medium text-slate-500 mb-1.5">
                  Time Window
                </label>
                <select
                  id="stationWindow"
                  value={stationWindow}
                  onChange={(e) => setStationWindow(Number(e.target.value))}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-900"
                >
                  <option value={1}>Next 1 hour</option>
                  <option value={2}>Next 2 hours</option>
                  <option value={3}>Next 3 hours</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full h-11 px-5 rounded-lg bg-[#D94E1F] hover:bg-[#C04116] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  View trains →
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500">Quick Junctions:</span>
              {['GAYA', 'PNBE', 'NDLS', 'MMCT', 'CNB'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setStationInput(code);
                    setActiveStation(code);
                  }}
                  className={`px-2.5 py-1 rounded-md font-mono border transition-colors cursor-pointer ${
                    activeStation === code
                      ? 'border-[#1B365D] bg-slate-100 text-[#1B365D] font-semibold'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </form>

          {/* Station Arrivals & Departures Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#1B365D]" />
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {activeStation} ({getStationName(activeStation)}) Board
                  </h2>
                  <p className="text-xs text-slate-500">
                    Arrivals · Departures · Platform · Expected Time (Next {stationWindow} hour{stationWindow > 1 ? 's' : ''})
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {stationRows.length} trains
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F7F8FA] border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-3 px-4 font-medium">Train</th>
                    <th className="py-3 px-4 font-medium">Route</th>
                    <th className="py-3 px-4 font-medium">Arrives</th>
                    <th className="py-3 px-4 font-medium">Departs</th>
                    <th className="py-3 px-4 font-medium">Platform</th>
                    <th className="py-3 px-4 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70">
                  {stationRows.map((row) => (
                    <tr key={row.trainNumber} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4">
                        <span className="font-mono text-xs font-semibold text-[#1B365D] mr-1.5">
                          {row.trainNumber}
                        </span>
                        <span className="font-medium text-slate-900">{row.trainName}</span>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        {row.origin} → {row.destination}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-800">
                        {row.scheduledArrival}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-800">
                        {row.scheduledDeparture}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-[#1B365D]">
                        {row.platform}
                      </td>
                      <td className="py-3 px-4 text-right text-xs font-semibold">
                        {row.delayMinutes === 0 ? (
                          <span className="text-[#16A34A]">On Time</span>
                        ) : (
                          <span className="text-[#D97706]">+{row.delayMinutes} min</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
