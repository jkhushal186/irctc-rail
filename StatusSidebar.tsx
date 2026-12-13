import React, { useState } from 'react';
import { CURATED_TRAINS } from '../data/railData';
import { TicketRecord } from '../types/rail';

interface LiveTrainCardProps {
  onNotify: (msg: string) => void;
}

export const LiveTrainCard: React.FC<LiveTrainCardProps> = ({ onNotify }) => {
  const [trainQuery, setTrainQuery] = useState<string>('');
  const [liveTrainResult, setLiveTrainResult] = useState<{
    text: string;
    detail?: string;
    onTime?: boolean;
  } | null>(null);

  const handleCheckLiveTrain = () => {
    const q = trainQuery.trim();
    if (!q) {
      setLiveTrainResult({ text: 'Please enter a train number or name.' });
      return;
    }
    const lower = q.toLowerCase();
    const matched = CURATED_TRAINS.find(
      (t) =>
        t.number.includes(q) ||
        t.name.toLowerCase().includes(lower) ||
        t.category.toLowerCase().includes(lower)
    );
    if (matched) {
      const stop = matched.route[matched.liveStatus.currentStopIndex] ?? matched.route[0];
      const delayStr =
        matched.liveStatus.delayMinutes === 0
          ? 'On Time'
          : `Delayed ${matched.liveStatus.delayMinutes} min`;
      setLiveTrainResult({
        text: `${matched.number} ${matched.name} · ${delayStr}`,
        detail: `${stop.stationName} (${stop.stationCode}) · ${matched.liveStatus.nextStationNote}`,
        onTime: matched.liveStatus.delayMinutes === 0,
      });
      onNotify(`${matched.number}: ${delayStr} at ${stop.stationName}`);
    } else {
      setLiveTrainResult({
        text: `No live feed found for "${q}". Try 12301, 12951, 22436, or Rajdhani.`,
      });
    }
  };

  return (
    <div className="status-tool">
      <div className="status-kicker">PASSENGER SERVICES</div>
      <h3>My Train Status</h3>
      <p>Check the live running position of your train.</p>
      <label htmlFor="myTrainNumber">TRAIN NUMBER / NAME</label>
      <input
        id="myTrainNumber"
        value={trainQuery}
        onChange={(e) => setTrainQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleCheckLiveTrain();
        }}
        placeholder="e.g. 12301 or Rajdhani"
      />
      <button type="button" onClick={handleCheckLiveTrain}>
        Check running status →
      </button>
      {liveTrainResult && (
        <div className="status-output" id="liveTrainOutput">
          <strong style={{ color: liveTrainResult.onTime ? '#16834b' : '#173b58' }}>
            {liveTrainResult.text}
          </strong>
          {liveTrainResult.detail && (
            <div style={{ marginTop: '3px' }}>{liveTrainResult.detail}</div>
          )}
        </div>
      )}
    </div>
  );
};

interface PnrStatusCardProps {
  bookings: TicketRecord[];
  initialPnr?: string;
  onNotify: (msg: string) => void;
}

export const PnrStatusCard: React.FC<PnrStatusCardProps> = ({
  bookings,
  initialPnr = '',
  onNotify,
}) => {
  const [pnrInput, setPnrInput] = useState<string>(initialPnr);
  const [pnrResult, setPnrResult] = useState<{
    text: string;
    detail?: string;
    confirmed?: boolean;
  } | null>(null);

  const handleCheckPnr = () => {
    const clean = pnrInput.trim();
    if (!/^\d{10}$/.test(clean)) {
      setPnrResult({
        text: 'Please enter a valid 10-digit PNR number (e.g. 4829103847).',
      });
      return;
    }
    const found = bookings.find((b) => b.pnr === clean);
    if (found) {
      const p1 = found.passengers[0];
      setPnrResult({
        text: `PNR ${found.pnr} · ${found.bookingStatus}`,
        detail: `${found.trainNumber} ${found.trainName} (${found.fromCode} → ${found.toCode}) · ${p1?.currentStatus || found.classCode}`,
        confirmed: found.bookingStatus === 'CONFIRMED',
      });
      onNotify(`PNR ${found.pnr}: ${found.bookingStatus}`);
    } else {
      setPnrResult({
        text: `PNR ${clean} not found in saved records. Try 4829103847 or 8410293756.`,
      });
    }
  };

  return (
    <div className="status-tool">
      <div className="status-kicker">TICKET DETAILS</div>
      <h3>PNR Status</h3>
      <p>Check booking and reservation status using your PNR.</p>
      <label htmlFor="myPnr">10-DIGIT PNR NUMBER</label>
      <input
        id="myPnr"
        inputMode="numeric"
        maxLength={10}
        value={pnrInput}
        onChange={(e) => setPnrInput(e.target.value.replace(/\D/g, ''))}
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleCheckPnr();
        }}
        placeholder="Enter PNR number"
      />
      <button type="button" onClick={handleCheckPnr}>
        Check PNR status →
      </button>
      {pnrResult && (
        <div className="status-output" id="pnrOutput">
          <strong style={{ color: pnrResult.confirmed ? '#16834b' : '#173b58' }}>
            {pnrResult.text}
          </strong>
          {pnrResult.detail && (
            <div style={{ marginTop: '3px' }}>{pnrResult.detail}</div>
          )}
        </div>
      )}
    </div>
  );
};
