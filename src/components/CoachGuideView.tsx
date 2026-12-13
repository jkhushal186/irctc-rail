import React, { useState } from 'react';
import { Briefcase, Clock, Utensils } from 'lucide-react';
import { CLASS_META, QUOTA_OPTIONS } from '../data/railData';
import { CoachClassCode } from '../types/rail';

export const CoachGuideView: React.FC = () => {
  const classCodes = Object.keys(CLASS_META) as CoachClassCode[];
  const [selectedClass, setSelectedClass] = useState<CoachClassCode>('3A');
  const activeMeta = CLASS_META[selectedClass];

  return (
    <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Coach Classes, Berth Layouts & Tatkal Rules
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
          Compare Indian Railways accommodation classes, free luggage limits, catering options, and quota booking windows before you reserve.
        </p>
      </div>

      {/* Class Selector Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-6">
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg">
          {classCodes.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setSelectedClass(code)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedClass === code
                  ? 'bg-white text-[#1B365D] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="font-mono mr-1.5">{code}</span>
              {CLASS_META[code].name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-7 space-y-4">
            <div>
              <p className="font-mono text-xs font-semibold text-[#D94E1F]">
                Class {selectedClass} · Coach Codes {activeMeta.coaches}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                {activeMeta.name}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {activeMeta.shortDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-[#F7F8FA] border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Briefcase className="w-4 h-4 text-[#1B365D]" />
                  Free Luggage Allowance
                </div>
                <p className="mt-1 text-sm font-medium text-slate-900">
                  {activeMeta.luggage}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F7F8FA] border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Utensils className="w-4 h-4 text-[#1B365D]" />
                  Catering & Meals
                </div>
                <p className="mt-1 text-sm font-medium text-slate-900">
                  {activeMeta.catering}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-[#F7F8FA] border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Key Onboard Amenities
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-800">
              {activeMeta.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1B365D] shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-200 text-xs text-slate-500 font-mono tabular-nums">
              Standard Bay Capacity: {activeMeta.berthsPerBay} seats/berths per bay
            </div>
          </div>
        </div>
      </div>

      {/* Quota & Tatkal Timing Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#1B365D]" />
          <h2 className="text-lg font-semibold text-slate-900">
            Quota & Tatkal Opening Windows
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2.5 pr-4 font-medium">Code</th>
                <th className="py-2.5 pr-4 font-medium">Quota Name</th>
                <th className="py-2.5 pr-4 font-medium">Booking Rules & Timing</th>
                <th className="py-2.5 text-right font-medium">Fare Factor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70">
              {QUOTA_OPTIONS.map((q) => (
                <tr key={q.code}>
                  <td className="py-3 pr-4 font-mono text-xs font-semibold text-[#1B365D]">
                    {q.code}
                  </td>
                  <td className="py-3 pr-4 font-medium text-slate-900">{q.label}</td>
                  <td className="py-3 pr-4 text-slate-600">{q.note}</td>
                  <td className="py-3 text-right font-mono text-xs text-slate-700 tabular-nums">
                    {q.multiplier === 1 ? 'Base Fare' : `${q.multiplier}× Base`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
