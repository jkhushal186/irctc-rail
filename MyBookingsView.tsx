import React, { useState } from 'react';
import { CheckCircle2, Clock, Printer, Ticket, XCircle } from 'lucide-react';
import { formatRupees } from '../data/railData';
import {
  PlatformPassRecord,
  SeasonalPassRecord,
  TicketRecord,
} from '../types/rail';

interface MyBookingsViewProps {
  bookings: TicketRecord[];
  passes: Array<PlatformPassRecord | SeasonalPassRecord>;
  onCancelBooking: (pnr: string) => void;
  onStartBooking: () => void;
}

export const MyBookingsView: React.FC<MyBookingsViewProps> = ({
  bookings,
  passes,
  onCancelBooking,
  onStartBooking,
}) => {
  const [filter, setFilter] = useState<'ALL' | 'CONFIRMED' | 'CANCELLED' | 'PASSES'>('ALL');
  const [expandedPnr, setExpandedPnr] = useState<string | null>(bookings[0]?.pnr ?? null);

  const visibleBookings =
    filter === 'PASSES'
      ? []
      : bookings.filter((b) => {
          if (filter === 'ALL') return true;
          if (filter === 'CONFIRMED') return b.bookingStatus !== 'CANCELLED';
          return b.bookingStatus === 'CANCELLED';
        });

  const visiblePasses = filter === 'ALL' || filter === 'PASSES' ? passes : [];

  return (
    <section className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            My Bookings & Passes
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            View electronic reservation slips, platform & seasonal passes, or cancel upcoming journeys.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start overflow-x-auto">
          {(
            [
              { id: 'ALL', label: 'All Trips' },
              { id: 'CONFIRMED', label: 'Upcoming' },
              { id: 'PASSES', label: `Passes (${passes.length})` },
              { id: 'CANCELLED', label: 'Cancelled' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-[#1B365D] shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {visibleBookings.length === 0 && visiblePasses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <Ticket className="w-8 h-8 text-slate-400 mx-auto mb-3" />
          <h2 className="text-base font-semibold text-slate-900">
            No bookings or passes in this view
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-md mx-auto">
            Book a train ticket, platform ticket, or commuter season pass to access it here.
          </p>
          <button
            type="button"
            onClick={onStartBooking}
            className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#D94E1F] hover:bg-[#C04116] rounded-lg cursor-pointer"
          >
            Book a Train
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visiblePasses.map((pass) => (
            <article
              key={pass.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#1B365D]">
                    {pass.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {pass.kind === 'platform' ? 'Platform Ticket' : 'Seasonal Pass'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Issued {pass.issuedAt}</span>
                </div>
                {pass.kind === 'platform' ? (
                  <>
                    <h2 className="mt-1 text-lg font-semibold text-slate-900">
                      {pass.stationName} ({pass.stationCode})
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {pass.quantity} visitor{pass.quantity > 1 ? 's' : ''} · {pass.validWindow}
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="mt-1 text-lg font-semibold text-slate-900">
                      {pass.fromName} ({pass.fromCode}) ↔ {pass.toName} ({pass.toCode})
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {pass.holderName} · {pass.durationLabel} ({pass.travelClass}) · Valid until {pass.validUntil}
                    </p>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A]">
                  <CheckCircle2 className="w-4 h-4" />
                  ACTIVE
                </span>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {formatRupees(pass.totalPaid)}
                </span>
              </div>
            </article>
          ))}

          {visibleBookings.map((ticket) => {
            const isExpanded = expandedPnr === ticket.pnr;
            const isCancelled = ticket.bookingStatus === 'CANCELLED';

            return (
              <article
                key={ticket.pnr}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#1B365D]">
                        PNR {ticket.pnr}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{ticket.journeyDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Class {ticket.classCode} · {ticket.passengers.length}{' '}
                        {ticket.passengers.length === 1 ? 'Passenger' : 'Passengers'}
                      </span>
                    </div>

                    <h2 className="mt-1 text-lg font-semibold text-slate-900">
                      <span className="font-mono text-[#1B365D]">{ticket.trainNumber}</span>{' '}
                      {ticket.trainName}
                    </h2>
                    <p className="mt-0.5 font-mono text-xs text-slate-600 tabular-nums">
                      {ticket.departureTime} {ticket.fromCode} ({ticket.fromName}) →{' '}
                      {ticket.arrivalTime} {ticket.toCode} ({ticket.toName})
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-center sm:items-end justify-between gap-2">
                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCancelled
                          ? 'text-[#DC2626]'
                          : ticket.bookingStatus === 'CONFIRMED'
                            ? 'text-[#16A34A]'
                            : 'text-[#D97706]'
                      }`}
                    >
                      {isCancelled ? (
                        <XCircle className="w-4 h-4" />
                      ) : ticket.bookingStatus === 'CONFIRMED' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Clock className="w-4 h-4" />
                      )}
                      {ticket.bookingStatus}
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {formatRupees(ticket.totalPaid)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPnr(isExpanded ? null : ticket.pnr)
                        }
                        className="px-3 py-1.5 text-xs font-semibold text-[#1B365D] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                      >
                        {isExpanded ? 'Hide Details' : 'View E-Ticket'}
                      </button>
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="bg-[#F7F8FA] border-t border-slate-200 p-5 space-y-4">
                    <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                            <th className="py-2 px-3 font-medium">#</th>
                            <th className="py-2 px-3 font-medium">Passenger</th>
                            <th className="py-2 px-3 font-medium">Coach / Berth</th>
                            <th className="py-2 px-3 font-medium">Meal</th>
                            <th className="py-2 px-3 font-medium text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70">
                          {ticket.passengers.map((p, idx) => (
                            <tr key={idx}>
                              <td className="py-2 px-3 font-mono text-slate-500 tabular-nums">
                                {idx + 1}
                              </td>
                              <td className="py-2 px-3 font-medium text-slate-900">
                                {p.name} ({p.age}, {p.gender.charAt(0)})
                              </td>
                              <td className="py-2 px-3 font-mono font-semibold text-[#1B365D]">
                                {isCancelled ? '—' : `${p.coach} · ${p.berth}`}
                              </td>
                              <td className="py-2 px-3 text-slate-600">{p.mealPref}</td>
                              <td
                                className={`py-2 px-3 text-right font-mono font-semibold ${
                                  isCancelled ? 'text-[#DC2626]' : 'text-[#16A34A]'
                                }`}
                              >
                                {isCancelled ? 'CAN' : p.currentStatus}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {ticket.mealDetails && (ticket.mealDetails.items.length > 0 || ticket.mealDetails.notes) && (
                      <div className="bg-white border border-slate-200 rounded-lg p-3 text-xs text-slate-700">
                        <strong className="text-slate-900">Custom Pantry Order ({ticket.mealDetails.diet}):</strong>{' '}
                        {ticket.mealDetails.items.join(', ')}
                        {ticket.mealDetails.notes ? ` · Note: ${ticket.mealDetails.notes}` : ''}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs no-print">
                      <span className="text-slate-500">
                        Paid via {ticket.paymentMethod} · Booked {ticket.bookedAt}
                      </span>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          Print Slip
                        </button>
                        {!isCancelled && (
                          <button
                            type="button"
                            onClick={() => onCancelBooking(ticket.pnr)}
                            className="px-3 py-1.5 font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 cursor-pointer"
                          >
                            Cancel Ticket
                          </button>
                        )}
                      </div>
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
