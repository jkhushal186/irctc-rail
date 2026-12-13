import React, { useState } from 'react';
import { CheckCircle2, Clock, Search } from 'lucide-react';
import { formatRupees } from '../data/railData';
import { TicketRecord } from '../types/rail';

interface PnrTrackerProps {
  bookings: TicketRecord[];
}

export const PnrTracker: React.FC<PnrTrackerProps> = ({ bookings }) => {
  const [pnrInput, setPnrInput] = useState(bookings[0]?.pnr ?? '4829103847');
  const [activePnr, setActivePnr] = useState(bookings[0]?.pnr ?? '4829103847');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const matchedTicket = bookings.find((b) => b.pnr === activePnr);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pnrInput.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit PNR number.');
      return;
    }
    setErrorMsg(null);
    setActivePnr(cleaned);
  };

  return (
    <section className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          PNR Status Enquiry
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Check current reservation status, coach allocation, and chart preparation for any 10-digit Indian Railways PNR.
        </p>
      </div>

      {/* Lookup Bar */}
      <form
        onSubmit={handleLookup}
        className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="pnr-input" className="sr-only">
              10-Digit PNR Number
            </label>
            <input
              id="pnr-input"
              type="text"
              maxLength={10}
              value={pnrInput}
              onChange={(e) => setPnrInput(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter 10-digit PNR (e.g. 4829103847)"
              className="w-full h-11 px-4 rounded-lg border border-slate-300 font-mono text-base tracking-wider tabular-nums focus:outline-none focus:border-[#1B365D]"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[#D94E1F] hover:bg-[#C04116] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            Check PNR Status
          </button>
        </div>

        {errorMsg && (
          <p className="text-xs font-medium text-rose-600">{errorMsg}</p>
        )}

        {/* Recent / Sample PNR shortcuts */}
        {bookings.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="text-slate-500">Your Recent PNRs:</span>
            {bookings.slice(0, 4).map((b) => (
              <button
                key={b.pnr}
                type="button"
                onClick={() => {
                  setPnrInput(b.pnr);
                  setActivePnr(b.pnr);
                  setErrorMsg(null);
                }}
                className={`px-2.5 py-1 rounded-md font-mono border transition-colors cursor-pointer ${
                  activePnr === b.pnr
                    ? 'border-[#1B365D] bg-slate-100 text-[#1B365D] font-semibold'
                    : 'border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {b.pnr} ({b.fromCode}→{b.toCode})
              </button>
            ))}
          </div>
        )}
      </form>

      {/* PNR Result */}
      {!matchedTicket ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <h2 className="text-base font-semibold text-slate-900">
            No booking found for PNR <span className="font-mono">{activePnr}</span>
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Book a train in the Book Trains tab to generate a live PNR, or select one of your recent PNRs above.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-[#1B365D]">
                  PNR {matchedTicket.pnr}
                </span>
                <span aria-hidden="true">·</span>
                <span>Booked {matchedTicket.bookedAt}</span>
              </div>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                <span className="font-mono text-[#1B365D]">{matchedTicket.trainNumber}</span>{' '}
                {matchedTicket.trainName}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {matchedTicket.fromCode} ({matchedTicket.fromName}) → {matchedTicket.toCode} ({matchedTicket.toName}) · {matchedTicket.journeyDate}
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-1">
              <div
                className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                  matchedTicket.bookingStatus === 'CONFIRMED'
                    ? 'text-[#16A34A]'
                    : matchedTicket.bookingStatus === 'RAC'
                      ? 'text-[#D97706]'
                      : 'text-[#DC2626]'
                }`}
              >
                {matchedTicket.bookingStatus === 'CONFIRMED' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Clock className="w-4 h-4" />
                )}
                {matchedTicket.bookingStatus}
              </div>
              <span className="text-xs text-slate-500">
                {matchedTicket.chartPrepared ? 'Chart Prepared' : 'Chart Not Prepared (Prepares 4h before dep)'}
              </span>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-slate-100 text-xs">
              <div>
                <span className="text-slate-500 block">Departure</span>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {matchedTicket.departureTime}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Arrival</span>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {matchedTicket.arrivalTime}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Class / Quota</span>
                <span className="font-mono text-sm font-semibold text-slate-900">
                  {matchedTicket.classCode} · {matchedTicket.quota}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Ticket Fare</span>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {formatRupees(matchedTicket.totalPaid)}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2 pr-4 font-medium">#</th>
                    <th className="py-2 pr-4 font-medium">Passenger</th>
                    <th className="py-2 pr-4 font-medium">Booking Status</th>
                    <th className="py-2 pr-4 font-medium">Current Status</th>
                    <th className="py-2 font-medium text-right">Coach / Berth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70">
                  {matchedTicket.passengers.map((p, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 pr-4 font-mono text-xs text-slate-500 tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-2.5 pr-4 font-medium text-slate-900">
                        {p.name} <span className="text-xs text-slate-500">({p.age}, {p.gender.charAt(0)})</span>
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-slate-600">
                        {p.bookingStatus}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-xs font-semibold text-[#16A34A]">
                        {p.currentStatus}
                      </td>
                      <td className="py-2.5 font-mono text-xs font-semibold text-[#1B365D] text-right">
                        {p.coach} · {p.berth}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
