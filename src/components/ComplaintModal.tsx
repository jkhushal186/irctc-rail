import React, { useMemo, useState } from 'react';
import { CURATED_TRAINS, formatRupees } from '../data/railData';

export type ComplaintCategoryId =
  | 'washroom'
  | 'bogie'
  | 'theft'
  | 'water_ac'
  | 'catering';

interface ComplaintCategoryMeta {
  id: ComplaintCategoryId;
  icon: string;
  label: string;
  squad: string;
  slaAction: string;
  compensationHeadline: string;
  compensationRupees: number;
  urgency: 'Critical Priority' | 'Rapid Action';
}

const COMPLAINT_CATEGORIES: ComplaintCategoryMeta[] = [
  {
    id: 'theft',
    icon: '🚨',
    label: 'Theft / Lost Belongings & Security',
    squad: 'RPF Rapid Escort & GRP Station Police',
    slaAction:
      'RPF officer & Station Security team board immediately at the next halt for Zero-FIR, CCTV lock, and coach sweep.',
    compensationHeadline: '100% Fare Refund + Travel Security Cover (within 24 hrs of journey end)',
    compensationRupees: 1750,
    urgency: 'Critical Priority',
  },
  {
    id: 'washroom',
    icon: '🧼',
    label: 'Cleaning of Washroom / Bio-Toilet',
    squad: 'OBHS & Platform Jet-Sanitization Crew',
    slaAction:
      'High-pressure jet wash, disinfectant spray, and bio-toilet flush clearing dispatched on arrival at the next stop.',
    compensationHeadline: '25% Ticket Refund + ₹300 Travel Voucher (within 24 hrs of journey end)',
    compensationRupees: 550,
    urgency: 'Rapid Action',
  },
  {
    id: 'bogie',
    icon: '🧹',
    label: 'Cleaning of Bogie / Coach & Linen',
    squad: 'Station Housekeeping & Coach Attendant Squad',
    slaAction:
      'Brooming, mopping, garbage clearance, and fresh linen swap completed during halt at the next immediate station.',
    compensationHeadline: '25% Ticket Refund + ₹300 Travel Voucher (within 24 hrs of journey end)',
    compensationRupees: 550,
    urgency: 'Rapid Action',
  },
  {
    id: 'water_ac',
    icon: '❄️',
    label: 'Water Shortage / AC / Electrical',
    squad: 'C&W Electrical & Coach Maintenance Team',
    slaAction:
      'Overhead water tank refill, AC thermostat reset, or socket repair carried out immediately at the next halt.',
    compensationHeadline: '30% Fare Difference Refund + ₹250 e-Wallet Credit (within 24 hrs)',
    compensationRupees: 600,
    urgency: 'Rapid Action',
  },
  {
    id: 'catering',
    icon: '🍽️',
    label: 'Onboard Catering / Pantry Hygiene',
    squad: 'Station Catering Inspector & Pantry Supervisor',
    slaAction:
      'Immediate meal replacement and vendor hygiene audit triggered at the next station halt.',
    compensationHeadline: 'Full Meal Refund + ₹200 e-Wallet Credit (within 24 hrs of journey end)',
    compensationRupees: 350,
    urgency: 'Rapid Action',
  },
];

type CompensationMethod = 'ewallet' | 'original' | 'voucher';

interface FiledComplaint {
  id: string;
  category: ComplaintCategoryMeta;
  trainLabel: string;
  pnrOrSeat: string;
  nextStation: string;
  nextEta: string;
  description: string;
  filedAt: string;
  status: 'dispatched' | 'resolved' | 'compensated';
  compMethod?: CompensationMethod;
  compEtaNote?: string;
}

interface ComplaintModalProps {
  open: boolean;
  onClose: () => void;
  onCreditWallet: (amount: number, title: string) => void;
  onNotify: (msg: string) => void;
}

export const ComplaintModal: React.FC<ComplaintModalProps> = ({
  open,
  onClose,
  onCreditWallet,
  onNotify,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ComplaintCategoryId>('washroom');
  const [selectedTrainNumber, setSelectedTrainNumber] = useState<string>(CURATED_TRAINS[0].number);
  const [pnrOrSeat, setPnrOrSeat] = useState<string>('Coach B4 · Berth 32 (PNR 4829103847)');
  const [customNextStation, setCustomNextStation] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [compMethod, setCompMethod] = useState<CompensationMethod>('ewallet');
  const [dockets, setDockets] = useState<FiledComplaint[]>([]);
  const [tdrPnr, setTdrPnr] = useState('');
  const [tdrJourneyDate, setTdrJourneyDate] = useState('');
  const [tdrReason, setTdrReason] = useState('Train cancelled');
  const [tdrFile, setTdrFile] = useState<File | null>(null);

  const selectedTrain = useMemo(
    () => CURATED_TRAINS.find((t) => t.number === selectedTrainNumber) ?? CURATED_TRAINS[0],
    [selectedTrainNumber]
  );

  const nextStopMeta = useMemo(() => {
    const halt = selectedTrain.route[1] ?? selectedTrain.route[selectedTrain.route.length - 1];
    return {
      stationName: `${halt.stationName} (${halt.stationCode})`,
      eta: halt.arrives !== 'Origin' ? `Arriving ${halt.arrives} · PF ${halt.platform}` : 'Next Halt · 14 mins',
    };
  }, [selectedTrain]);

  if (!open) return null;

  const activeCategory =
    COMPLAINT_CATEGORIES.find((c) => c.id === selectedCategory) ?? COMPLAINT_CATEGORIES[0];

  const effectiveNextStation = customNextStation.trim() || nextStopMeta.stationName;

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `CMP-${Math.floor(100000 + Math.random() * 899999)}`;
    const newDocket: FiledComplaint = {
      id,
      category: activeCategory,
      trainLabel: `${selectedTrain.number} · ${selectedTrain.name}`,
      pnrOrSeat: pnrOrSeat.trim() || 'Coach / Berth Not Specified',
      nextStation: effectiveNextStation,
      nextEta: nextStopMeta.eta,
      description:
        description.trim() ||
        `${activeCategory.label} reported — immediate station team requested at ${effectiveNextStation}.`,
      filedAt: 'Just now',
      status: 'dispatched',
    };
    setDockets((prev) => [newDocket, ...prev]);
    setDescription('');
    onNotify(
      `Complaint ${id} dispatched! Action team alerted for ${effectiveNextStation}.`
    );
  };

  const handleMarkResolved = (id: string) => {
    setDockets((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'resolved' } : d))
    );
    onNotify(`Docket ${id} marked resolved at station halt.`);
  };

  const handleTriggerCompensation = (docket: FiledComplaint) => {
    const amt = docket.category.compensationRupees;
    const methodText =
      compMethod === 'ewallet'
        ? `Credited ${formatRupees(amt)} directly to IRCTC e-Wallet (within 24 hrs SLA)`
        : compMethod === 'original'
          ? `Refund of ${formatRupees(amt)} initiated to original UPI/Bank (guaranteed within 24 hrs of journey end)`
          : `${formatRupees(amt + 200)} Priority Upgrade + Rail Travel Voucher issued within 24 hrs of journey end`;

    if (compMethod === 'ewallet') {
      onCreditWallet(amt, `Rail SLA Compensation · ${docket.id} (${docket.category.label})`);
    }

    setDockets((prev) =>
      prev.map((d) =>
        d.id === docket.id
          ? { ...d, status: 'compensated', compMethod, compEtaNote: methodText }
          : d
      )
    );
    onNotify(`Compensation approved for ${docket.id}: ${formatRupees(amt)} within 24 hrs of journey end.`);
  };

  return (
    <div
      className="utility-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Live Train Complaint & Immediate Station Action"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="utility-modal-sheet complaint-sheet">
        <div className="utility-modal-head complaint-head">
          <div>
            <h2>
              <span>🛡️</span> Immediate Next-Station Complaint &amp; Compensation
            </h2>
            <p>
              Action taken at your next immediate station · Guaranteed compensation within 24 hours of journey end if unresolved
            </p>
          </div>
          <button type="button" className="utility-modal-close" onClick={onClose}>
            ✕ Close
          </button>
        </div>

        <div className="utility-modal-body">
          <div className="util-two-col">
            {/* Left: File Complaint Form */}
            <form className="util-card complaint-form-card" onSubmit={handleSubmitComplaint}>
              <h4>1. Select Issue Type</h4>
              <div className="complaint-cat-grid">
                {COMPLAINT_CATEGORIES.map((cat) => {
                  const isActive = cat.id === selectedCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={`complaint-cat-btn ${isActive ? 'active' : ''} ${
                        cat.id === 'theft' ? 'is-critical' : ''
                      }`}
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      <span className="complaint-cat-icon">{cat.icon}</span>
                      <div>
                        <b>{cat.label}</b>
                        <small>{cat.squad}</small>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="complaint-sla-banner">
                <div>
                  <b>Next Station Squad Dispatch: {effectiveNextStation}</b>
                  <p>{activeCategory.slaAction}</p>
                </div>
                <div className="complaint-guarantee-box">
                  <small>IF ACTION NOT TAKEN AT NEXT STATION</small>
                  <strong>{activeCategory.compensationHeadline}</strong>
                </div>
              </div>

              <div className="util-form-row" style={{ marginTop: '10px' }}>
                <div className="field">
                  <label htmlFor="cmpTrain">RUNNING TRAIN</label>
                  <select
                    id="cmpTrain"
                    value={selectedTrainNumber}
                    onChange={(e) => setSelectedTrainNumber(e.target.value)}
                  >
                    {CURATED_TRAINS.slice(0, 18).map((t) => (
                      <option key={t.number} value={t.number}>
                        {t.number} · {t.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="cmpCoach">PNR / COACH &amp; BERTH</label>
                  <input
                    id="cmpCoach"
                    type="text"
                    value={pnrOrSeat}
                    onChange={(e) => setPnrOrSeat(e.target.value)}
                    placeholder="e.g. Coach B4 · Berth 32"
                  />
                </div>
              </div>

              <div className="util-form-row">
                <div className="field">
                  <label htmlFor="cmpNextStation">
                    NEXT IMMEDIATE STATION ({nextStopMeta.eta})
                  </label>
                  <input
                    id="cmpNextStation"
                    type="text"
                    value={customNextStation}
                    onChange={(e) => setCustomNextStation(e.target.value)}
                    placeholder={`Auto: ${nextStopMeta.stationName}`}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="cmpDesc">DETAILS (OPTIONAL)</label>
                <textarea
                  id="cmpDesc"
                  className="meal-notes"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe coach location, washroom side (e.g. near gate 2), bogie dust/spill, or theft item details..."
                />
              </div>

              <button
                type="submit"
                className="search search-sexy util-full-btn"
                style={{ marginTop: '10px' }}
              >
                <span>Dispatch Team to {effectiveNextStation}</span>
                <span className="search-arrow">→</span>
              </button>
            </form>

            {/* Right: Live Action Docket & 24-Hour Compensation Center */}
            <div className="util-stack">
              <div className="util-card complaint-tdr-card">
                <div className="util-card-head">
                  <h4>File TDR · Ticket Deposit Receipt</h4>
                  <span className="util-meta-text">Refund request</span>
                </div>
                <p className="util-meta-text" style={{ margin: '4px 0 12px' }}>
                  Submit a TDR request for an eligible ticket. Add supporting proof if required.
                </p>
                <div className="util-form-row">
                  <div className="field">
                    <label htmlFor="tdrPnr">PNR NUMBER</label>
                    <input
                      id="tdrPnr"
                      type="text"
                      inputMode="numeric"
                      maxLength={10}
                      value={tdrPnr}
                      onChange={(e) => setTdrPnr(e.target.value.replace(/\\D/g, '').slice(0, 10))}
                      placeholder="Enter 10-digit PNR"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="tdrDate">JOURNEY DATE</label>
                    <input
                      id="tdrDate"
                      type="date"
                      value={tdrJourneyDate}
                      onChange={(e) => setTdrJourneyDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="field" style={{ marginTop: '10px' }}>
                  <label htmlFor="tdrReason">REASON FOR TDR</label>
                  <select id="tdrReason" value={tdrReason} onChange={(e) => setTdrReason(e.target.value)}>
                    <option>Train cancelled</option>
                    <option>Train running more than 3 hours late</option>
                    <option>Passenger did not travel</option>
                    <option>Train diverted and passenger did not travel</option>
                    <option>AC failure</option>
                    <option>Coach not attached</option>
                    <option>Other eligible reason</option>
                  </select>
                </div>
                <div className="field" style={{ marginTop: '10px' }}>
                  <label htmlFor="tdrProof">ATTACH SUPPORTING FILE (OPTIONAL)</label>
                  <input
                    id="tdrProof"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      if (file && file.size > 10 * 1024 * 1024) {
                        onNotify('File is larger than 10 MB. Please choose a smaller file.');
                        e.target.value = '';
                        setTdrFile(null);
                        return;
                      }
                      setTdrFile(file);
                    }}
                  />
                  <small className="util-meta-text">
                    {tdrFile ? `Selected: ${tdrFile.name}` : 'PDF or image · Max 10 MB'}
                  </small>
                </div>
                <button
                  type="button"
                  className="search search-sexy util-full-btn"
                  style={{ marginTop: '12px' }}
                  disabled={tdrPnr.length !== 10 || !tdrJourneyDate}
                  onClick={() => {
                    const ref = `TDR-${Math.floor(100000 + Math.random() * 899999)}`;
                    onNotify(`TDR request ${ref} prepared for PNR ${tdrPnr} · ${tdrReason}. Complete submission through IRCTC TDR services.`);
                    setTdrPnr('');
                    setTdrJourneyDate('');
                    setTdrFile(null);
                  }}
                >
                  File TDR Request <span className="search-arrow">→</span>
                </button>
                <small className="util-meta-text" style={{ display: 'block', marginTop: '8px' }}>
                  This demo prepares the request only; final TDR submission and refund eligibility are handled by IRCTC.
                </small>
              </div>
              <div className="util-card">
                <div className="util-card-head">
                  <h4>2. Next-Station Action &amp; 24h Compensation</h4>
                  <span className="util-meta-text">RailMadad SLA Active</span>
                </div>

                <div className="complaint-comp-modes">
                  <small className="complaint-comp-label">
                    PREFERRED COMPENSATION MODE IF UNRESOLVED
                  </small>
                  <div className="platform-pay-pills">
                    {[
                      { id: 'ewallet', label: 'Instant e-Wallet' },
                      { id: 'original', label: 'UPI / Bank (<24h)' },
                      { id: 'voucher', label: 'Upgrade + Voucher' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={compMethod === opt.id ? 'active' : ''}
                        onClick={() => setCompMethod(opt.id as CompensationMethod)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {dockets.length === 0 ? (
                  <div className="complaint-empty-state">
                    <b>No active complaints filed on this trip</b>
                    <p>
                      File a complaint on the left for theft, washroom cleaning, bogie cleaning, or coach faults. Station staff are alerted for action at <b>{effectiveNextStation}</b>. If unresolved, Railway compensation is guaranteed within <b>24 hours of the end of your journey</b>.
                    </p>
                  </div>
                ) : (
                  <div className="util-list" style={{ marginTop: '10px' }}>
                    {dockets.map((d) => (
                      <div
                        key={d.id}
                        className={`util-item-card ${
                          d.status === 'compensated' || d.status === 'resolved' ? 'selected' : ''
                        }`}
                      >
                        <div className="util-item-top">
                          <b>
                            {d.category.icon} {d.id} · {d.category.label}
                          </b>
                          <span className="util-meta-text">
                            {d.status === 'dispatched'
                              ? 'At Next Stop'
                              : d.status === 'resolved'
                                ? '✓ Resolved'
                                : '✓ Compensated'}
                          </span>
                        </div>
                        <div className="util-item-sub">
                          {d.trainLabel} · {d.pnrOrSeat}
                        </div>
                        <div className="util-item-sub" style={{ color: '#102b46', fontWeight: 700 }}>
                          Target Halt: {d.nextStation} ({d.nextEta})
                        </div>
                        <p>{d.description}</p>

                        {d.status === 'dispatched' && (
                          <div className="complaint-docket-actions">
                            <button
                              type="button"
                              className="complaint-btn-resolve"
                              onClick={() => handleMarkResolved(d.id)}
                            >
                              ✓ Resolved at {d.nextStation.split('(')[0].trim()}
                            </button>
                            <button
                              type="button"
                              className="complaint-btn-comp"
                              onClick={() => handleTriggerCompensation(d)}
                            >
                              Action Not Taken → Claim {formatRupees(d.category.compensationRupees)} (24h)
                            </button>
                          </div>
                        )}

                        {d.status === 'resolved' && (
                          <div className="util-success-note">
                            ✓ Action completed by {d.category.squad} at {d.nextStation}.
                          </div>
                        )}

                        {d.status === 'compensated' && (
                          <div className="util-success-note">
                            ✓ {d.compEtaNote}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="util-card">
                <h4>24-Hour Compensation Promise</h4>
                <div className="util-ledger">
                  <div className="util-ledger-row">
                    <div>
                      <b>Theft / Unresolved Security Breach</b>
                      <small>Zero-FIR + full ticket refund within 24 hrs of journey end</small>
                    </div>
                    <span className="util-tx-amt credit">100% + Support</span>
                  </div>
                  <div className="util-ledger-row">
                    <div>
                      <b>Washroom or Bogie Not Cleaned at Next Halt</b>
                      <small>Auto-triggered 25% fare refund + ₹300 voucher (&lt;24 hrs)</small>
                    </div>
                    <span className="util-tx-amt credit">25% + ₹300</span>
                  </div>
                  <div className="util-ledger-row">
                    <div>
                      <b>Water / AC Fault Unresolved at Next Station</b>
                      <small>Best alternative settlement to Wallet / Bank within 24 hrs</small>
                    </div>
                    <span className="util-tx-amt credit">30% + ₹250</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
