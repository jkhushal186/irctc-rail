import React, { useState } from 'react';
import {
  getLiveStationBoard,
  getStationName,
  LiveStationRow,
  STATIONS,
} from '../data/railData';

interface StationBoardCardProps {
  onNotify: (msg: string) => void;
}

function resolveStationCode(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  const upper = trimmed.toUpperCase();
  const byExactCode = STATIONS.find((s) => s.code === upper);
  if (byExactCode) return byExactCode.code;

  const codePrefix = upper.match(/^([A-Z]{2,5})\b/);
  if (codePrefix) {
    const matchedPrefix = STATIONS.find((s) => s.code === codePrefix[1]);
    if (matchedPrefix) return matchedPrefix.code;
  }

  const lower = trimmed.toLowerCase();
  const byNameOrCity = STATIONS.find(
    (s) =>
      s.name.toLowerCase().includes(lower) ||
      s.city.toLowerCase().includes(lower)
  );
  return byNameOrCity ? byNameOrCity.code : upper.slice(0, 4);
}

export const StationBoardCard: React.FC<StationBoardCardProps> = ({ onNotify }) => {
  const [stationBoardInput, setStationBoardInput] = useState<string>('');
  const [stationWindow, setStationWindow] = useState<string>('2');
  const [stationBoardRows, setStationBoardRows] = useState<LiveStationRow[] | null>(null);
  const [stationBoardHeader, setStationBoardHeader] = useState<string>('');

  const handleShowStationBoard = () => {
    const raw = stationBoardInput.trim();
    if (!raw) {
      setStationBoardRows(null);
      setStationBoardHeader('EMPTY');
      return;
    }
    const code = resolveStationCode(raw);
    const hours = Number(stationWindow) || 2;
    const rows = getLiveStationBoard(code, hours);
    setStationBoardHeader(
      `${getStationName(code)} (${code}) · Next ${hours} hour${hours === 1 ? '' : 's'}`
    );
    setStationBoardRows(rows);
    onNotify(`Loaded ${rows.length} upcoming trains at ${code}`);
  };

  return (
    <section className="bookcard station-board-card" id="live-station">
      <div className="secttop">
        <h3>Station train board</h3>
        <small>Next 1–3 hours</small>
      </div>
      <p className="station-board-desc">
        Choose any station to view the upcoming arrival and departure schedule.
      </p>
      <div className="fields station-board-fields">
        <div className="field">
          <label htmlFor="stationInput">STATION NAME OR CODE</label>
          <input
            id="stationInput"
            list="stationSuggestions"
            value={stationBoardInput}
            onChange={(e) => setStationBoardInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleShowStationBoard();
            }}
            placeholder="e.g. GAYA or PNBE"
            autoComplete="off"
          />
        </div>
        <div className="field">
          <label htmlFor="stationWindow">TIME WINDOW</label>
          <select
            id="stationWindow"
            value={stationWindow}
            onChange={(e) => setStationWindow(e.target.value)}
          >
            <option value="1">Next 1 hour</option>
            <option value="2">Next 2 hours</option>
            <option value="3">Next 3 hours</option>
          </select>
        </div>
        <button type="button" className="search" onClick={handleShowStationBoard}>
          View trains →
        </button>
      </div>

      <div id="stationBoardResult" className="results station-board-result">
        {stationBoardHeader === 'EMPTY' ? (
          <>
            <strong style={{ color: '#9b4a12' }}>Enter a station first</strong>
            <br />
            Type a station name or station code to prepare its board.
          </>
        ) : stationBoardRows ? (
          <div>
            <strong style={{ color: '#34495e' }}>{stationBoardHeader}</strong>
            <div style={{ marginTop: '8px', overflowX: 'auto' }}>
              <table className="stop-table" style={{ background: '#fff', borderRadius: '8px' }}>
                <thead>
                  <tr>
                    <th>Train</th>
                    <th>Route</th>
                    <th>Arr.</th>
                    <th>Dep.</th>
                    <th>Platform</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stationBoardRows.map((row) => (
                    <tr key={row.trainNumber}>
                      <td className="stop-name">
                        {row.trainNumber} · {row.trainName}
                      </td>
                      <td>
                        {row.origin} → {row.destination}
                      </td>
                      <td className="stop-time">{row.scheduledArrival}</td>
                      <td className="stop-time">{row.scheduledDeparture}</td>
                      <td>{row.platform}</td>
                      <td
                        style={{
                          fontWeight: 700,
                          color: row.delayMinutes === 0 ? '#16834b' : '#b45309',
                        }}
                      >
                        {row.delayMinutes === 0 ? 'On time' : `+${row.delayMinutes}m`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="station-board-idle">
            <strong style={{ color: '#34495e' }}>Station board ready</strong>
            <span className="station-board-idle-hint">
              {' '}
              — Enter a station and time window for arrivals, departures &amp; platforms.
            </span>
          </div>
        )}
      </div>

      <div className="station-board-meta">
        <span>Arrivals</span>
        <span>•</span>
        <span>Departures</span>
        <span>•</span>
        <span>Platform</span>
        <span>•</span>
        <span>Expected time</span>
      </div>
    </section>
  );
};
