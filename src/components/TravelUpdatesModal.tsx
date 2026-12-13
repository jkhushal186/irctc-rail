import React, { useEffect, useMemo, useState } from 'react';

export type TravelUpdateTab = 'weather' | 'cancelled' | 'delayed';

interface TravelUpdatesModalProps {
  openTab: TravelUpdateTab | null;
  onSelectTab: (tab: TravelUpdateTab) => void;
  onClose: () => void;
}

const WEATHER_CORRIDORS = [
  {
    id: 'gangetic',
    corridor: 'New Delhi – Kanpur – Prayagraj – Varanasi',
    zone: 'NR / NCR',
    condition: 'Light Morning Mist',
    icon: '🌫️',
    temp: '14°C',
    visibility: '650 m',
    signalMode: 'Fog Safe Device + Auto-Block',
    status: 'On Schedule',
    tone: 'ok',
    advisory: 'Vande Bharat & Rajdhani services running within ±5 min threshold.',
  },
  {
    id: 'konkan',
    corridor: 'Mumbai CSMT – Ratnagiri – Madgaon (Konkan)',
    zone: 'CR / KR',
    condition: 'Clear Coastal Breeze',
    icon: '🌤️',
    temp: '29°C',
    visibility: '10 km',
    signalMode: 'Normal Signalling',
    status: 'Clear Ops',
    tone: 'ok',
    advisory: 'No speed restrictions across ghats, tunnels, or viaducts.',
  },
  {
    id: 'chenab',
    corridor: 'Jammu Tawi – Katra – Banihal (Chenab Sector)',
    zone: 'NR',
    condition: 'Cold Mountain Wind',
    icon: '🏔️',
    temp: '7°C',
    visibility: '4.5 km',
    signalMode: 'Anemometer & Kavach Active',
    status: 'Normal Ops',
    tone: 'ok',
    advisory: 'Wind speed 22 km/h across Chenab Bridge — safe for full sectional speed.',
  },
  {
    id: 'eastern',
    corridor: 'Howrah – Asansol – Dhanbad – Gaya',
    zone: 'ER / ECR',
    condition: 'Patchy Haze & Dew',
    icon: '⛅',
    temp: '18°C',
    visibility: '1.2 km',
    signalMode: 'Modified Automatic Block',
    status: 'Minor Watch',
    tone: 'warn',
    advisory: 'Freight & local EMU slots spaced 8 mins apart near Dhanbad.',
  },
  {
    id: 'south',
    corridor: 'Bengaluru – Chennai – Vijayawada',
    zone: 'SWR / SR / SCR',
    condition: 'Scattered Light Showers',
    icon: '🌦️',
    temp: '25°C',
    visibility: '5.5 km',
    signalMode: 'Track Circuit Normal',
    status: 'Clear Ops',
    tone: 'ok',
    advisory: 'Shatabdi and Vande Bharat corridors operating on time.',
  },
];

const CANCELLED_SERVICES = [
  {
    number: '13301',
    name: 'Dhanbad – Tatanagar Swarnarekha Exp',
    route: 'DHN → TATA',
    type: 'Short-Terminated',
    reason: 'Dhanbad Yard Electronic Interlocking & Track Block (09:30–12:30 IST)',
    impact: 'Terminates at Adra Jn (ADRA)',
    refundNote: 'Auto-Refund 100% (No TDR Required)',
  },
  {
    number: '03621',
    name: 'Gaya – Kiul MEMU Passenger',
    route: 'GAYA → KIUL',
    type: 'Cancelled',
    reason: 'Pre-Non-Interlocking Overhead Equipment Upgrade',
    impact: 'Cancelled for 12 Dec 2026',
    refundNote: 'Auto-Refund 100% to Original Source',
  },
  {
    number: '14864',
    name: 'Marudhar Express (Via Ayodhya)',
    route: 'BSB → JU',
    type: 'Diverted',
    reason: 'Double-line commissioning block near Barabanki',
    impact: 'Diverted via Sultanpur — +20 mins transit',
    refundNote: 'Valid Ticket · Free Cancellation Allowed',
  },
  {
    number: '09114',
    name: 'Vadodara – Surat Intercity MEMU',
    route: 'BRC → ST',
    type: 'Short-Originating',
    reason: 'Platform Apron Maintenance at Vadodara PF-3',
    impact: 'Originates from Bharuch Jn (BH)',
    refundNote: 'Auto-Refund for un-travelled leg',
  },
];

const DELAYED_SERVICES = [
  {
    number: '12953',
    name: 'August Kranti Tejas Rajdhani',
    route: 'MMCT → NZM',
    currentLocation: 'Crossing Kota Jn (KOTA)',
    delayMins: 11,
    revisedEta: '09:54 IST',
    recoveryNote: 'Recoverable before Mathura Jn',
    severity: 'minor',
  },
  {
    number: '12393',
    name: 'Sampoorna Kranti Express',
    route: 'RJPB → NDLS',
    currentLocation: 'Approaching Pt. DD Upadhyaya (DDU)',
    delayMins: 16,
    revisedEta: '08:06 IST',
    recoveryNote: 'Signal clearance priority granted',
    severity: 'minor',
  },
  {
    number: '12801',
    name: 'Purushottam Superfast Express',
    route: 'PURI → NDLS',
    currentLocation: 'Departed Kanpur Central (CNB)',
    delayMins: 34,
    revisedEta: '04:34 IST',
    recoveryNote: 'Fog caution in NCR stretch — steady 110 km/h',
    severity: 'moderate',
  },
  {
    number: '12627',
    name: 'Karnataka Superfast Express',
    route: 'SBC → NDLS',
    currentLocation: 'Passing Bhopal Jn (BPL)',
    delayMins: 22,
    revisedEta: '09:22 IST',
    recoveryNote: 'Expected recovery of 12 mins after Jhansi',
    severity: 'minor',
  },
  {
    number: '22691',
    name: 'Bengaluru – Hazrat Nizamuddin Rajdhani',
    route: 'SBC → NZM',
    currentLocation: 'Crossing Nagpur (NGP)',
    delayMins: 7,
    revisedEta: '05:37 IST',
    recoveryNote: 'Virtually on time · Right-time arrival likely',
    severity: 'minor',
  },
];

export const TravelUpdatesModal: React.FC<TravelUpdatesModalProps> = ({
  openTab,
  onSelectTab,
  onClose,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!openTab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openTab, onClose]);

  const filteredWeather = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WEATHER_CORRIDORS;
    return WEATHER_CORRIDORS.filter(
      (w) =>
        w.corridor.toLowerCase().includes(q) ||
        w.condition.toLowerCase().includes(q) ||
        w.zone.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredCancelled = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CANCELLED_SERVICES;
    return CANCELLED_SERVICES.filter(
      (c) =>
        c.number.includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.route.toLowerCase().includes(q) ||
        c.type.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredDelayed = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DELAYED_SERVICES;
    return DELAYED_SERVICES.filter(
      (d) =>
        d.number.includes(q) ||
        d.name.toLowerCase().includes(q) ||
        d.route.toLowerCase().includes(q) ||
        d.currentLocation.toLowerCase().includes(q)
    );
  }, [query]);

  if (!openTab) return null;

  return (
    <div
      className="utility-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Live Rail Operations, Weather, Cancelled & Delayed Trains"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="utility-modal-sheet updates-modal-sheet">
        <div className="utility-modal-head updates-modal-head">
          <div>
            <h2>
              <span>
                {openTab === 'weather' ? '🌦️' : openTab === 'cancelled' ? '🚫' : '⏱️'}
              </span>{' '}
              {openTab === 'weather'
                ? 'Live Corridor Weather & Fog Radar'
                : openTab === 'cancelled'
                  ? 'Cancelled, Diverted & Short-Terminated Trains'
                  : 'Delayed Express Live Tracker'}
            </h2>
            <p>
              Indian Railways Control Room Feed · Updated 2 mins ago · Zero trunk-line disruption
            </p>
          </div>
          <button type="button" className="utility-modal-close" onClick={onClose}>
            ✕ Close
          </button>
        </div>

        <div className="utility-tabs-bar" role="tablist" aria-label="Travel Update Categories">
          {[
            { id: 'weather', icon: '🌦️', label: 'Weather & Fog' },
            { id: 'cancelled', icon: '🚫', label: 'Cancelled Trains' },
            { id: 'delayed', icon: '⏱️', label: 'Delayed Trains' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={openTab === tab.id}
              className={openTab === tab.id ? 'active' : ''}
              onClick={() => {
                onSelectTab(tab.id as TravelUpdateTab);
                setQuery('');
              }}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}

          <div className="updates-search-wrap">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                openTab === 'weather'
                  ? 'Filter corridor or zone...'
                  : 'Filter by train no. or route...'
              }
              className="util-mini-search"
            />
          </div>
        </div>

        <div className="utility-modal-body">
          {openTab === 'weather' && (
            <div className="util-stack">
              <div className="updates-kpi-strip">
                <div className="updates-kpi">
                  <small>NETWORK PUNCTUALITY</small>
                  <b>96.4% On Time</b>
                </div>
                <div className="updates-kpi">
                  <small>FOG SAFE UNITS</small>
                  <b>Active in NR / NCR</b>
                </div>
                <div className="updates-kpi">
                  <small>TRUNK CORRIDORS</small>
                  <b>All 5 Operational</b>
                </div>
              </div>

              <div className="util-grid-2">
                {filteredWeather.map((w) => (
                  <div key={w.id} className="util-item-card updates-card">
                    <div className="util-item-top">
                      <b>
                        {w.icon} {w.corridor}
                      </b>
                      <span
                        className={`updates-status-badge ${
                          w.tone === 'warn' ? 'is-warn' : 'is-ok'
                        }`}
                      >
                        {w.status}
                      </span>
                    </div>
                    <div className="util-item-sub">
                      {w.zone} · {w.condition} · Temp {w.temp} · Visibility {w.visibility}
                    </div>
                    <p>{w.advisory}</p>
                    <div className="updates-card-foot">
                      <span>Signalling: {w.signalMode}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {openTab === 'cancelled' && (
            <div className="util-stack">
              <div className="updates-kpi-strip">
                <div className="updates-kpi">
                  <small>TRUNK RAJDHANI / VB</small>
                  <b>0 Cancelled Today</b>
                </div>
                <div className="updates-kpi">
                  <small>REGIONAL / BLOCK IMPACT</small>
                  <b>{CANCELLED_SERVICES.length} Notices</b>
                </div>
                <div className="updates-kpi">
                  <small>REFUND POLICY</small>
                  <b>100% Auto-Refund</b>
                </div>
              </div>

              <div className="util-grid-2">
                {filteredCancelled.map((c) => (
                  <div key={c.number} className="util-item-card updates-card">
                    <div className="util-item-top">
                      <b>
                        <span className="font-mono">{c.number}</span> · {c.name}
                      </b>
                      <span className="updates-status-badge is-danger">{c.type}</span>
                    </div>
                    <div className="util-item-sub">
                      Route {c.route} · {c.impact}
                    </div>
                    <p>{c.reason}</p>
                    <div className="updates-card-foot is-green">
                      <span>✓ {c.refundNote}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {openTab === 'delayed' && (
            <div className="util-stack">
              <div className="updates-kpi-strip">
                <div className="updates-kpi">
                  <small>MONITORED TRAINS</small>
                  <b>{DELAYED_SERVICES.length} Running with Lag</b>
                </div>
                <div className="updates-kpi">
                  <small>AVG DELAY</small>
                  <b>18 mins</b>
                </div>
                <div className="updates-kpi">
                  <small>PRIORITY CLEARANCE</small>
                  <b>Active Recovery</b>
                </div>
              </div>

              <div className="util-grid-2">
                {filteredDelayed.map((d) => (
                  <div key={d.number} className="util-item-card updates-card">
                    <div className="util-item-top">
                      <b>
                        <span className="font-mono">{d.number}</span> · {d.name}
                      </b>
                      <span
                        className={`updates-status-badge ${
                          d.severity === 'moderate' ? 'is-danger' : 'is-warn'
                        }`}
                      >
                        +{d.delayMins} mins
                      </span>
                    </div>
                    <div className="util-item-sub">
                      {d.route} · Now at {d.currentLocation}
                    </div>
                    <p>{d.recoveryNote}</p>
                    <div className="updates-card-foot">
                      <span>Revised Terminal ETA: {d.revisedEta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
