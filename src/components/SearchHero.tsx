import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeftRight,
  Calendar,
  MapPin,
  Search,
  ChevronRight,
  TrainFront,
  ShieldCheck,
  Clock,
  Utensils,
  CheckCircle2,
} from 'lucide-react';
import {
  CLASS_META,
  POPULAR_CORRIDORS,
  QUOTA_OPTIONS,
  STATIONS,
  formatRupees,
  getRelativeDateISO,
  getStationName,
} from '../data/railData';
import {
  CoachClassCode,
  MealPreference,
  MealSelection,
  PlatformPassRecord,
  QuotaCode,
  SearchMode,
  SearchQuery,
  SeasonalPassRecord,
  Station,
} from '../types/rail';

interface SearchHeroProps {
  query: SearchQuery;
  mealSelection: MealSelection;
  onOpenMealModal: () => void;
  onSearch: (nextQuery: SearchQuery) => void;
  onIssuePass: (pass: PlatformPassRecord | SeasonalPassRecord) => void;
  hasSearched: boolean;
  onQuickNavigate: (tab: 'pnr' | 'live' | 'coaches' | 'bookings') => void;
}

interface StationInputProps {
  id: string;
  label: string;
  valueCode: string;
  onChangeCode: (code: string) => void;
  excludeCode?: string;
}

const StationCombobox: React.FC<StationInputProps> = ({
  id,
  label,
  valueCode,
  onChangeCode,
  excludeCode,
}) => {
  const selectedStation = STATIONS.find((st) => st.code === valueCode);
  const [searchText, setSearchText] = useState(selectedStation ? selectedStation.name : '');
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearchText(selectedStation ? selectedStation.name : '');
  }, [valueCode]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        const current = STATIONS.find((st) => st.code === valueCode);
        setSearchText(current ? current.name : '');
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [valueCode]);

  const filteredStations: Station[] = STATIONS.filter((st) => {
    if (st.code === excludeCode) return false;
    const q = searchText.trim().toLowerCase();
    if (!q) return true;
    return st.name.toLowerCase().includes(q) ||
      st.code.toLowerCase().includes(q) ||
      st.city.toLowerCase().includes(q);
  }).slice(0, 30);

  return (
    <div ref={wrapperRef} className="relative flex-1 min-w-0">
      <label htmlFor={id} className="block text-xs font-medium text-slate-500 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id={id}
          type="text"
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={`${id}-station-options`}
          value={searchText}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setSearchText(e.target.value);
            setOpen(true);
            const exact = STATIONS.find((st) =>
              st.code.toLowerCase() === e.target.value.trim().toLowerCase() ||
              st.name.toLowerCase() === e.target.value.trim().toLowerCase()
            );
            if (exact && exact.code !== excludeCode) onChangeCode(exact.code);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpen(false);
            if (e.key === 'Enter' && open && filteredStations.length > 0) {
              e.preventDefault();
              const first = filteredStations[0];
              onChangeCode(first.code);
              setSearchText(first.name);
              setOpen(false);
            }
          }}
          placeholder="Type station or city..."
          className="w-full h-8 pl-9 pr-2 rounded-md border-0 bg-transparent text-sm font-semibold text-slate-900 focus:outline-none focus:ring-0"
        />
      </div>
      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
          <ul id={`${id}-station-options`} role="listbox" className="max-h-60 overflow-y-auto divide-y divide-slate-100">
            {filteredStations.length === 0 ? (
              <li className="px-4 py-3 text-sm text-slate-500">No matching stations found</li>
            ) : filteredStations.map((st) => (
              <li key={st.code} role="option" aria-selected={st.code === valueCode}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onChangeCode(st.code);
                    setSearchText(st.name);
                    setOpen(false);
                  }}
                  className="w-full px-3.5 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between gap-3"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-slate-900 truncate">{st.name}</span>
                    <span className="block text-xs text-slate-500 truncate">{st.city}, {st.state}</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#1B365D] shrink-0">{st.code}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const SearchHero: React.FC<SearchHeroProps> = ({
  query,
  mealSelection,
  onOpenMealModal,
  onSearch,
  onIssuePass,
  hasSearched,
  onQuickNavigate,
}) => {
  const [mode, setMode] = useState<SearchMode>('ticket');

  // Book ticket state
  const [fromCode, setFromCode] = useState(query.fromCode);
  const [toCode, setToCode] = useState(query.toCode);
  const [date, setDate] = useState(query.date);
  const [classCode, setClassCode] = useState<CoachClassCode | 'ALL'>(query.classCode);
  const [quota, setQuota] = useState<QuotaCode>(query.quota);
  const [foodPreference, setFoodPreference] = useState<MealPreference>(
    query.foodPreference ?? 'Vegetarian'
  );
  const [divyaangConcession, setDivyaangConcession] = useState(
    Boolean(query.divyaangConcession)
  );
  const dateInputRef = useRef<HTMLInputElement>(null);

  // Platform ticket state (from CSV: platformStation, platformQty, platformPayment)
  const [platformStation, setPlatformStation] = useState('NDLS');
  const [platformQty, setPlatformQty] = useState(1);
  const [platformPayment, setPlatformPayment] = useState('UPI / QR (Zero Fee)');
  const [issuedPlatform, setIssuedPlatform] = useState<PlatformPassRecord | null>(null);

  // Seasonal pass state (from CSV: Seasonal)
  const [seasonalFrom, setSeasonalFrom] = useState('CSMT');
  const [seasonalTo, setSeasonalTo] = useState('PUNE');
  const [seasonalDuration, setSeasonalDuration] = useState<'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Annual'>('Monthly');
  const [seasonalClass, setSeasonalClass] = useState<'2S' | 'FC'>('2S');
  const [seasonalHolder, setSeasonalHolder] = useState('Aarav Sharma');
  const [issuedSeasonal, setIssuedSeasonal] = useState<SeasonalPassRecord | null>(null);

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [concourseImgFailed, setConcourseImgFailed] = useState(false);
  const [konkanImgFailed, setKonkanImgFailed] = useState(false);

  useEffect(() => {
    setFromCode(query.fromCode);
    setToCode(query.toCode);
    setDate(query.date);
    setClassCode(query.classCode);
    setQuota(query.quota);
  }, [query]);

  const handleSwap = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      fromCode,
      toCode,
      date,
      classCode,
      quota,
      divyaangConcession,
      foodPreference,
    });
  };

  const handlePlatformSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record: PlatformPassRecord = {
      id: `PLT${Math.floor(100000 + Math.random() * 899999)}`,
      kind: 'platform',
      stationCode: platformStation,
      stationName: getStationName(platformStation),
      quantity: platformQty,
      paymentMethod: platformPayment,
      totalPaid: platformQty * 10,
      validWindow: '2 Hours from Issue',
      issuedAt: '2026-12-11 IST',
    };
    setIssuedPlatform(record);
    onIssuePass(record);
  };

  const seasonalFareMap = {
    Monthly: seasonalClass === '2S' ? 420 : 1480,
    Quarterly: seasonalClass === '2S' ? 1140 : 4020,
    'Half-Yearly': seasonalClass === '2S' ? 2160 : 7650,
    Annual: seasonalClass === '2S' ? 4100 : 14400,
  };

  const handleSeasonalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seasonalHolder.trim()) return;
    const record: SeasonalPassRecord = {
      id: `MST${Math.floor(100000 + Math.random() * 899999)}`,
      kind: 'seasonal',
      fromCode: seasonalFrom,
      fromName: getStationName(seasonalFrom),
      toCode: seasonalTo,
      toName: getStationName(seasonalTo),
      durationLabel: seasonalDuration,
      travelClass: seasonalClass,
      holderName: seasonalHolder.trim(),
      validUntil:
        seasonalDuration === 'Monthly'
          ? '2027-01-10'
          : seasonalDuration === 'Quarterly'
            ? '2027-03-10'
            : seasonalDuration === 'Half-Yearly'
              ? '2027-06-10'
              : '2027-12-10',
      totalPaid: seasonalFareMap[seasonalDuration],
      issuedAt: '2026-12-11 IST',
    };
    setIssuedSeasonal(record);
    onIssuePass(record);
  };

  const todayISO = getRelativeDateISO(0);
  const tomorrowISO = getRelativeDateISO(1);
  const weekendISO = getRelativeDateISO(3);

  return (
    <section className="w-full">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-10 lg:pt-10 lg:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Copy & 3-Mode Console (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Indian Railways E-Ticketing · Official Fare Parity · Direct UPI Checkout
                </p>
                <h1 className="text-[clamp(2rem,3.6vw,3.05rem)] font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance] max-w-2xl">
                  Book rail journeys across India without the clutter.
                </h1>
              </div>

              {/* Unified Search & Ticket Console with CSV Mode Tabs & Quick Actions */}
              <div className="bg-[#F7F8FA] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* 3 Booking Mode Tabs from CSV */}
                  <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg">
                    {(
                      [
                        { id: 'ticket', label: 'Book ticket' },
                        { id: 'seasonal', label: 'Seasonal' },
                        { id: 'platform', label: 'Platform ticket' },
                      ] as { id: SearchMode; label: string }[]
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setMode(tab.id);
                          setIssuedPlatform(null);
                          setIssuedSeasonal(null);
                        }}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          mode === tab.id
                            ? 'bg-white text-[#1B365D] shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Quick Service Shortcuts from HTML Prototype */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMode('ticket');
                        setQuota('TQ');
                      }}
                      className={`px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        quota === 'TQ'
                          ? 'bg-[#1B365D] border-[#1B365D] text-white'
                          : 'bg-white border-slate-300 text-[#1B365D] hover:bg-slate-50'
                      }`}
                    >
                      Tatkal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('ticket');
                        dateInputRef.current?.focus();
                      }}
                      className="px-2.5 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
                    >
                      60-Day Window
                    </button>
                    <button
                      type="button"
                      onClick={onOpenMealModal}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-amber-300 bg-amber-50/70 hover:bg-amber-100/70 text-xs font-semibold text-amber-900 whitespace-nowrap cursor-pointer"
                    >
                      <Utensils className="w-3 h-3" />
                      Meals{mealSelection.items.length > 0 ? ` (${mealSelection.items.length})` : ''}
                    </button>
                  </div>
                </div>

                {/* Mode 1: Book Ticket */}
                {mode === 'ticket' && (
                  <form onSubmit={handleTicketSubmit} className="space-y-3.5">
                    <div className={`flex flex-col sm:flex-row sm:items-center gap-0 rounded-xl border border-slate-300 bg-white px-3 py-2 ${hasSearched ? 'sm:py-1.5' : ''}`}>
                      <div className="flex-1 min-w-0">
                        <StationCombobox
                          id="fromStation"
                          label="FROM"
                          valueCode={fromCode}
                          onChangeCode={setFromCode}
                          excludeCode={toCode}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={handleSwap}
                        aria-label="Swap departure and destination stations"
                        className="self-center my-1 sm:my-0 sm:mx-3 w-8 h-8 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#1B365D] flex items-center justify-center shrink-0 transition-transform duration-150 active:scale-95 cursor-pointer"
                      >
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex-1 min-w-0">
                        <StationCombobox
                          id="toStation"
                          label="TO"
                          valueCode={toCode}
                          onChangeCode={setToCode}
                          excludeCode={fromCode}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="journeyDate" className="text-xs font-medium text-slate-500">
                            Journey Date
                          </label>
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <button
                              type="button"
                              onClick={() => setDate(todayISO)}
                              className={`cursor-pointer ${
                                date === todayISO ? 'text-[#D94E1F] font-semibold' : 'text-slate-500 hover:text-slate-900'
                              }`}
                            >
                              Today
                            </button>
                            <span className="text-slate-300" aria-hidden="true">·</span>
                            <button
                              type="button"
                              onClick={() => setDate(tomorrowISO)}
                              className={`cursor-pointer ${
                                date === tomorrowISO ? 'text-[#D94E1F] font-semibold' : 'text-slate-500 hover:text-slate-900'
                              }`}
                            >
                              Tmrw
                            </button>
                          </div>
                        </div>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            ref={dateInputRef}
                            id="journeyDate"
                            type="date"
                            min={todayISO}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full h-11 pl-9 pr-2 rounded-lg border border-slate-300 bg-white text-xs font-mono tabular-nums text-slate-900 focus:outline-none focus:border-[#1B365D]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="travelClass" className="block text-xs font-medium text-slate-500 mb-1.5">
                          Travel Class
                        </label>
                        <select
                          id="travelClass"
                          value={classCode}
                          onChange={(e) => setClassCode(e.target.value as CoachClassCode | 'ALL')}
                          className="w-full h-11 px-2.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900 focus:outline-none focus:border-[#1B365D]"
                        >
                          <option value="ALL">All Classes</option>
                          {(Object.keys(CLASS_META) as CoachClassCode[]).map((code) => (
                            <option key={code} value={code}>
                              {code} — {CLASS_META[code].name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="quota" className="block text-xs font-medium text-slate-500 mb-1.5">
                          Quota
                        </label>
                        <select
                          id="quota"
                          value={quota}
                          onChange={(e) => setQuota(e.target.value as QuotaCode)}
                          className="w-full h-11 px-2.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900 focus:outline-none focus:border-[#1B365D]"
                        >
                          {QUOTA_OPTIONS.map((q) => (
                            <option key={q.code} value={q.code}>
                              {q.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="foodPreference" className="block text-xs font-medium text-slate-500 mb-1.5">
                          Food Preference
                        </label>
                        <select
                          id="foodPreference"
                          value={foodPreference}
                          onChange={(e) => setFoodPreference(e.target.value as MealPreference)}
                          className="w-full h-11 px-2.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900 focus:outline-none focus:border-[#1B365D]"
                        >
                          <option value="No Meal">No preference</option>
                          <option value="Vegetarian">Vegetarian</option>
                          <option value="Jain Meal">Jain meal</option>
                          <option value="Non-Vegetarian">Non-vegetarian</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={divyaangConcession}
                          onChange={(e) => setDivyaangConcession(e.target.checked)}
                          className="w-4 h-4 rounded border-slate-300 text-[#1B365D]"
                        />
                        Divyaang concession (25% off eligible fares)
                      </label>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[#D94E1F] hover:bg-[#C04116] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Search className="w-4 h-4" />
                        Search trains →
                      </button>
                    </div>
                  </form>
                )}

                {/* Mode 2: Seasonal Pass */}
                {mode === 'seasonal' && (
                  <form onSubmit={handleSeasonalSubmit} className="space-y-3.5">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5">
                      <StationCombobox
                        id="seasonalFrom"
                        label="Origin Station"
                        valueCode={seasonalFrom}
                        onChangeCode={setSeasonalFrom}
                        excludeCode={seasonalTo}
                      />
                      <StationCombobox
                        id="seasonalTo"
                        label="Destination Station"
                        valueCode={seasonalTo}
                        onChangeCode={setSeasonalTo}
                        excludeCode={seasonalFrom}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1.5">
                          Pass Validity
                        </label>
                        <select
                          value={seasonalDuration}
                          onChange={(e) =>
                            setSeasonalDuration(
                              e.target.value as 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Annual'
                            )
                          }
                          className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900"
                        >
                          <option value="Monthly">Monthly (1 Month)</option>
                          <option value="Quarterly">Quarterly (3 Months)</option>
                          <option value="Half-Yearly">Half-Yearly (6 Months)</option>
                          <option value="Annual">Annual (12 Months)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1.5">
                          Coach Class
                        </label>
                        <select
                          value={seasonalClass}
                          onChange={(e) => setSeasonalClass(e.target.value as '2S' | 'FC')}
                          className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900"
                        >
                          <option value="2S">Second Class (2S / Suburban)</option>
                          <option value="FC">First Class (FC)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1.5">
                          Pass Holder Name
                        </label>
                        <input
                          type="text"
                          required
                          value={seasonalHolder}
                          onChange={(e) => setSeasonalHolder(e.target.value)}
                          className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <p className="text-xs text-slate-600">
                        Season Pass Fare:{' '}
                        <span className="font-mono font-bold text-[#1B365D] tabular-nums">
                          {formatRupees(seasonalFareMap[seasonalDuration])}
                        </span>
                      </p>
                      <button
                        type="submit"
                        className="h-11 px-6 rounded-lg bg-[#D94E1F] hover:bg-[#C04116] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Issue Seasonal Pass →
                      </button>
                    </div>

                    {issuedSeasonal && (
                      <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-slate-800">
                          <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                          <span>
                            Seasonal Pass <strong className="font-mono">{issuedSeasonal.id}</strong> issued for{' '}
                            <strong>{issuedSeasonal.holderName}</strong> ({issuedSeasonal.fromCode} ↔ {issuedSeasonal.toCode}, valid until {issuedSeasonal.validUntil}).
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickNavigate('bookings')}
                          className="text-xs font-semibold text-[#1B365D] hover:underline shrink-0 cursor-pointer"
                        >
                          View Pass
                        </button>
                      </div>
                    )}
                  </form>
                )}

                {/* Mode 3: Platform Ticket */}
                {mode === 'platform' && (
                  <form onSubmit={handlePlatformSubmit} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label htmlFor="platformStation" className="block text-xs font-medium text-slate-500 mb-1.5">
                          Station Name or Code
                        </label>
                        <select
                          id="platformStation"
                          value={platformStation}
                          onChange={(e) => setPlatformStation(e.target.value)}
                          className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900"
                        >
                          {STATIONS.map((s) => (
                            <option key={s.code} value={s.code}>
                              {s.code} — {s.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="platformQty" className="block text-xs font-medium text-slate-500 mb-1.5">
                          Visitors (₹10 / person)
                        </label>
                        <select
                          id="platformQty"
                          value={platformQty}
                          onChange={(e) => setPlatformQty(Number(e.target.value))}
                          className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'Person' : 'Persons'} ({formatRupees(n * 10)})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="platformPayment" className="block text-xs font-medium text-slate-500 mb-1.5">
                          Payment Mode
                        </label>
                        <select
                          id="platformPayment"
                          value={platformPayment}
                          onChange={(e) => setPlatformPayment(e.target.value)}
                          className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-900"
                        >
                          <option value="UPI / QR (Zero Fee)">UPI / QR (Zero Fee)</option>
                          <option value="IRCTC eWallet">IRCTC eWallet</option>
                          <option value="Debit / Credit Card">Debit / Credit Card</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <p className="text-xs text-slate-600">
                        Total Payable:{' '}
                        <span className="font-mono font-bold text-[#1B365D] tabular-nums">
                          {formatRupees(platformQty * 10)}
                        </span>{' '}
                        · Valid 2 hours at {getStationName(platformStation)}
                      </p>
                      <button
                        type="submit"
                        className="h-11 px-6 rounded-lg bg-[#D94E1F] hover:bg-[#C04116] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Continue to payment →
                      </button>
                    </div>

                    {issuedPlatform && (
                      <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-slate-800">
                          <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                          <span>
                            Platform Ticket <strong className="font-mono">{issuedPlatform.id}</strong> active for{' '}
                            <strong>{issuedPlatform.stationName}</strong> ({issuedPlatform.quantity} visitor{issuedPlatform.quantity > 1 ? 's' : ''}).
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickNavigate('bookings')}
                          className="text-xs font-semibold text-[#1B365D] hover:underline shrink-0 cursor-pointer"
                        >
                          View Pass
                        </button>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* Right Visual Focal Carrier (5 cols, stretched cleanly) */}
            <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 min-h-[260px] lg:min-h-0 bg-[#1B365D]">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_vande_bharat_1796990991462.jpg"
                  alt="Vande Bharat Express gliding through green hills at golden hour"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-white/90 bg-gradient-to-br from-[#1B365D] to-[#0F223D]">
                  <TrainFront className="w-12 h-12 mb-3 text-white/75" />
                  <p className="font-display font-semibold text-lg">Vande Bharat & Rajdhani Network</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent flex flex-col justify-end p-5">
                <p className="text-xs font-medium text-white/80">
                  Featured Corridor · Eastern, Western & Northern Trunk
                </p>
                <p className="mt-1 text-lg font-display font-semibold text-white">
                  12301 Howrah Rajdhani · 12951 Tejas · 22436 Vande Bharat
                </p>
                <div className="mt-3 flex items-center gap-4 text-xs text-white/90">
                  <button
                    type="button"
                    onClick={() => onQuickNavigate('live')}
                    className="inline-flex items-center gap-1 font-medium hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Live Running & Station Board
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickNavigate('pnr')}
                    className="inline-flex items-center gap-1 font-medium hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Check PNR
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Popular Corridors Strip below Hero Split */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Popular Trunk Routes
              </h2>
              <span className="text-xs text-slate-500">
                Click any route for instant schedules
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {POPULAR_CORRIDORS.map((corridor) => {
                const isSelected =
                  query.fromCode === corridor.fromCode &&
                  query.toCode === corridor.toCode &&
                  hasSearched;
                return (
                  <button
                    key={`${corridor.fromCode}-${corridor.toCode}`}
                    type="button"
                    onClick={() =>
                      onSearch({
                        fromCode: corridor.fromCode,
                        toCode: corridor.toCode,
                        date: weekendISO,
                        classCode: 'ALL',
                        quota: 'GN',
                        foodPreference,
                        divyaangConcession,
                      })
                    }
                    className={`text-left p-3.5 rounded-xl border transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#1B365D] bg-slate-50'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        {corridor.label}
                      </span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                        {corridor.duration}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 truncate">
                      {corridor.highlightTrain} · {getStationName(corridor.fromCode)} to {getStationName(corridor.toCode)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Context Cards prior to search */}
      {!hasSearched && (
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2.5 text-[#1B365D] font-semibold text-sm">
                <Clock className="w-4 h-4 shrink-0" />
                10-Second Tatkal Readiness
              </div>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Save family and frequent co-travellers in your local master list to fill passenger manifests in one click when Tatkal opens at 10:00 AM.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2.5 text-[#1B365D] font-semibold text-sm">
                <Utensils className="w-4 h-4 shrink-0" />
                Custom Pantry & Meal Notes
              </div>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Choose Veg or Non-Veg combos, add custom requests like Jain preparation or no onion/garlic, and attach them straight to your ticket.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2.5 text-[#1B365D] font-semibold text-sm">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Seasonal & Platform Passes
              </div>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Issue 2-hour digital Platform Tickets or Monthly/Quarterly commuter Season Passes directly alongside reserved train bookings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                {!concourseImgFailed ? (
                  <img
                    src="/src/assets/images/station_concourse_1796990990424.jpg"
                    alt="Sunlit modern Indian railway terminal concourse"
                    referrerPolicy="no-referrer"
                    onError={() => setConcourseImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <TrainFront className="w-10 h-10" />
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Live Station Board · GAYA, PNBE, NDLS & Major Junctions
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">
                    Check upcoming arrivals and platform numbers in real time
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Look up any station like Gaya Jn (GAYA) or Patna Jn (PNBE) across 2-hour, 4-hour, or 8-hour windows before heading to the platform.
                  </p>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onQuickNavigate('live')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:underline cursor-pointer"
                  >
                    Open Live Station Board
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                {!konkanImgFailed ? (
                  <img
                    src="/src/assets/images/scenic_konkan_route_1796990990427.jpg"
                    alt="Express train crossing stone viaduct over misty river valley in Western Ghats"
                    referrerPolicy="no-referrer"
                    onError={() => setKonkanImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <TrainFront className="w-10 h-10" />
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Scenic Routes · Mumbai CSMT to Madgaon (Goa)
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">
                    Vistadome & Tejas coastal corridors across the Konkan viaducts
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Compare morning Vande Bharat and Vistadome Executive Chair Car schedules with interactive berth schematics and instant availability.
                  </p>
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onSearch({
                        fromCode: 'CSMT',
                        toCode: 'MAO',
                        date: weekendISO,
                        classCode: 'ALL',
                        quota: 'GN',
                        foodPreference,
                        divyaangConcession,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] hover:underline cursor-pointer"
                  >
                    Search Mumbai to Goa Trains
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
