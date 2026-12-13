import React, { useEffect, useState } from 'react';
import { formatRupees, STATIONS } from '../data/railData';

export type UtilityServiceId =
  | 'wallet'
  | 'tourism'
  | 'holidays'
  | 'loyalty'
  | 'services'
  | 'contact'
  | 'help';

export interface WalletTransaction {
  id: string;
  date: string;
  title: string;
  type: 'credit' | 'debit';
  amount: number;
}

interface UtilityServicesModalProps {
  activeService: UtilityServiceId | null;
  onSelectService: (service: UtilityServiceId) => void;
  onClose: () => void;
  walletBalance: number;
  onUpdateWalletBalance: (delta: number, txTitle: string) => void;
  walletTransactions: WalletTransaction[];
  loyaltyPoints: number;
  onRedeemLoyaltyPoints: (points: number) => void;
  onNotify: (msg: string) => void;
}

const SERVICE_TABS: { id: UtilityServiceId; label: string; icon: string }[] = [
  { id: 'wallet', label: 'e-Wallet', icon: '💳' },
  { id: 'tourism', label: 'Tourism', icon: '🏛️' },
  { id: 'holidays', label: 'Holiday Packages', icon: '🧳' },
  { id: 'loyalty', label: 'Loyalty', icon: '⭐' },
  { id: 'services', label: 'Other Services', icon: '🛎️' },
  { id: 'contact', label: 'Contact Us', icon: '☎️' },
  { id: 'help', label: 'Help & Support', icon: '🛟' },
];

const TOURISM_CIRCUITS = [
  {
    id: 'maharaja',
    category: 'Luxury Trains',
    name: "Maharajas' Express — Heritage of India",
    duration: '6 Nights / 7 Days',
    hub: 'Mumbai CSMT → Udaipur → Jaipur → Agra → Delhi',
    fare: 645000,
    highlights: ['Deluxe & Presidential Suites', 'All-Inclusive Royal Dining', 'Guided Monument Tours'],
  },
  {
    id: 'buddhist',
    category: 'Spiritual & Heritage',
    name: 'Buddhist Circuit Tourist Train',
    duration: '7 Nights / 8 Days',
    hub: 'Delhi Safdarjung → Bodhgaya → Nalanda → Varanasi → Lumbini',
    fare: 125500,
    highlights: ['AC First & AC 2-Tier Coaches', 'Onboard Multi-Cuisine Pantry', 'AC Coach Transfers'],
  },
  {
    id: 'ramayana',
    category: 'Bharat Gaurav',
    name: 'Shri Ramayana Yatra Express',
    duration: '16 Nights / 17 Days',
    hub: 'Delhi → Ayodhya → Janakpur → Chitrakoot → Hampi → Rameshwaram',
    fare: 88900,
    highlights: ['3AC Bharat Gaurav Rake', 'Satvik Vegetarian Meals', 'Hotel Stay & Darshan Assist'],
  },
  {
    id: 'golden-chariot',
    category: 'Luxury Trains',
    name: 'Golden Chariot — Pride of Karnataka',
    duration: '5 Nights / 6 Days',
    hub: 'Bengaluru → Mysuru → Hampi → Badami → Goa',
    fare: 368000,
    highlights: ['Private Cabins with Butler', 'Spa & Lounge Car', 'UNESCO Heritage Excursions'],
  },
];

const HOLIDAY_PACKAGES = [
  {
    id: 'tirupati',
    category: 'Pilgrimage',
    name: 'Tirupati Balaji Express Darshan',
    origin: 'Secunderabad / Chennai',
    duration: '3 Nights / 4 Days',
    fare: 9450,
    inclusions: ['3A Return Rail Ticket', '3-Star Hotel Stay', 'Special Entry Darshan Pass', 'AC Transfers'],
  },
  {
    id: 'kashmir',
    category: 'Hill Station',
    name: 'Kashmir Paradise Rail + Shikara Tour',
    origin: 'New Delhi / Jammu',
    duration: '5 Nights / 6 Days',
    fare: 21800,
    inclusions: ['Vande Bharat / Rajdhani Travel', 'Dal Lake Houseboat Night', 'Gulmarg & Pahalgam Cabs', 'MAP Meals'],
  },
  {
    id: 'kerala',
    category: 'Beach & Backwaters',
    name: 'Munnar & Alleppey Backwater Escape',
    origin: 'Bengaluru / Ernakulam',
    duration: '4 Nights / 5 Days',
    fare: 15900,
    inclusions: ['Confirmed Chair Car / 3A', 'Private Houseboat Cruise', 'Tea Estate Sightseeing', 'Breakfast Included'],
  },
  {
    id: 'kashi',
    category: 'Pilgrimage',
    name: 'Kashi – Prayagraj – Ayodhya Tri-City',
    origin: 'New Delhi / Patna',
    duration: '4 Nights / 5 Days',
    fare: 13250,
    inclusions: ['Vande Bharat Reserved Seats', 'Ganga Aarti Boat Reserve', 'Temple Shuttle & Guide', 'Pure Veg Meals'],
  },
];

const FAQ_ITEMS = [
  {
    q: 'When do Tatkal & Premium Tatkal bookings open?',
    a: 'Tatkal booking opens 1 day prior to journey date (excluding departure day) at 10:00 AM IST for AC classes (1A, 2A, 3A, CC, EC, 3E) and 11:00 AM IST for Non-AC Sleeper (SL).',
  },
  {
    q: 'What happens if my e-Ticket stays Waitlisted after chart preparation?',
    a: 'Fully waitlisted e-Tickets are automatically cancelled upon final chart preparation and the full fare (after standard ₹60 clerkage per passenger) is refunded to your original payment source within 3–5 business days.',
  },
  {
    q: 'How does Senior Citizen zero-charge berth preference work?',
    a: 'Passengers aged 60 and above automatically receive zero extra berth surcharge on Lower, Side Lower, and Window seats across Vande Bharat, Rajdhani, and Express bookings.',
  },
  {
    q: 'My UPI payment was debited but PNR was not generated. What should I do?',
    a: 'Do not retry immediately. Failed-booking debits are reconciled automatically by IRCTC within 24–72 hours, or instantly if paid via IRCTC e-Wallet.',
  },
  {
    q: 'When must I file a TDR (Ticket Deposit Receipt)?',
    a: 'File TDR online before train departure (or within 3 hours if the train is delayed by more than 3 hours and passenger has not travelled).',
  },
];

const ZONAL_OFFICES = [
  { zone: 'Northern Railway (NR)', hq: 'Baroda House, New Delhi', helpline: '011-23387227', email: 'ccm.nr@railnet.gov.in' },
  { zone: 'Western Railway (WR)', hq: 'Churchgate, Mumbai', helpline: '022-67641400', email: 'ccrps.wr@railnet.gov.in' },
  { zone: 'Eastern Railway (ER)', hq: 'Fairlie Place, Kolkata', helpline: '033-22300338', email: 'pccm.er@railnet.gov.in' },
  { zone: 'Southern Railway (SR)', hq: 'Park Town, Chennai', helpline: '044-25354141', email: 'sr.support@railnet.gov.in' },
  { zone: 'Central Railway (CR)', hq: 'CSMT, Mumbai', helpline: '022-22621371', email: 'cr.care@railnet.gov.in' },
  { zone: 'East Central Railway (ECR)', hq: 'Hajipur / Patna', helpline: '0612-2222911', email: 'ecr.grievance@railnet.gov.in' },
];

export const UtilityServicesModal: React.FC<UtilityServicesModalProps> = ({
  activeService,
  onSelectService,
  onClose,
  walletBalance,
  onUpdateWalletBalance,
  walletTransactions,
  loyaltyPoints,
  onRedeemLoyaltyPoints,
  onNotify,
}) => {
  // e-Wallet state
  const [topupAmount, setTopupAmount] = useState<string>('1000');
  const [topupMethod, setTopupMethod] = useState<'UPI' | 'Debit Card' | 'NetBanking'>('UPI');
  const [autoDebit, setAutoDebit] = useState(true);

  // Tourism & Holidays state
  const [tourismFilter, setTourismFilter] = useState<string>('All');
  const [selectedTourId, setSelectedTourId] = useState<string | null>(null);
  const [tourGuests, setTourGuests] = useState<number>(2);
  const [tourDate, setTourDate] = useState<string>('2026-12-24');
  const [tourConfirmMsg, setTourConfirmMsg] = useState<string>('');

  const [holidayFilter, setHolidayFilter] = useState<string>('All');
  const [selectedHolidayId, setSelectedHolidayId] = useState<string | null>(null);
  const [holidayGuests, setHolidayGuests] = useState<number>(2);
  const [holidayConfirmMsg, setHolidayConfirmMsg] = useState<string>('');

  // Loyalty state
  const [redeemSelection, setRedeemSelection] = useState<number>(500);

  // Other Services state
  const [otherTab, setOtherTab] = useState<'coolie' | 'cab' | 'transport' | 'retiring' | 'assist'>('coolie');
  const [svcStation, setSvcStation] = useState('NDLS');
  const [svcDestStation, setSvcDestStation] = useState('CSMT');
  const [svcPnr, setSvcPnr] = useState('4829103847');
  const [svcHours, setSvcHours] = useState('6 hrs');
  const [svcRoomType, setSvcRoomType] = useState('Executive AC Pod (₹299)');
  const [svcBags, setSvcBags] = useState('2');
  const [svcCoachPos, setSvcCoachPos] = useState('PF 1 · Coach B2');
  const [svcCabType, setSvcCabType] = useState('AC Sedan (₹18/km)');
  const [svcCabGate, setSvcCabGate] = useState('Main Exit Gate 1');
  const [svcCabDrop, setSvcCabDrop] = useState('City Centre / Hotel Zone');
  const [svcTransportMode, setSvcTransportMode] = useState('Parcel & Luggage Boxes');
  const [svcWeight, setSvcWeight] = useState('25');
  const [svcReceipt, setSvcReceipt] = useState<string>('');

  // Contact Us state
  const [zoneQuery, setZoneQuery] = useState('');
  const [grievanceCategory, setGrievanceCategory] = useState('Refund / Payment Pending');
  const [grievancePnr, setGrievancePnr] = useState('');
  const [grievanceDesc, setGrievanceDesc] = useState('');
  const [ticketList, setTicketList] = useState<string[]>([
    'INC-492811 · e-Catering Feedback · Resolved',
  ]);

  // Help & Support state
  const [faqSearch, setFaqSearch] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [refundClass, setRefundClass] = useState<'1A' | '2A' | '3A' | 'SL'>('3A');
  const [refundStatus, setRefundStatus] = useState<'CNF' | 'RAC' | 'WL'>('CNF');
  const [refundHours, setRefundHours] = useState<'gt48' | '12to48' | '4to12' | 'lt4'>('gt48');
  const [refundFare, setRefundFare] = useState<string>('2345');

  useEffect(() => {
    if (!activeService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeService, onClose]);

  if (!activeService) return null;

  const currentTabMeta = SERVICE_TABS.find((t) => t.id === activeService) ?? SERVICE_TABS[0];

  const handleWalletTopup = () => {
    const amt = Math.round(Number(topupAmount) || 0);
    if (amt < 100 || amt > 50000) {
      onNotify('Enter a top-up amount between ₹100 and ₹50,000.');
      return;
    }
    onUpdateWalletBalance(amt, `Top-up via ${topupMethod}`);
    onNotify(`${formatRupees(amt)} added to IRCTC e-Wallet via ${topupMethod}.`);
  };

  const calculateRefundEstimate = () => {
    const fare = Math.max(0, Number(refundFare) || 0);
    if (refundStatus === 'RAC' || refundStatus === 'WL') {
      const clerkage = 60;
      const net = Math.max(0, fare - clerkage);
      return { deduction: clerkage, net, note: 'Standard ₹60 clerkage up to 30 mins before departure' };
    }
    if (refundHours === 'lt4') {
      return { deduction: fare, net: 0, note: 'No refund on Confirmed ticket within 4 hours of departure' };
    }
    const flatMap: Record<'1A' | '2A' | '3A' | 'SL', number> = {
      '1A': 240,
      '2A': 200,
      '3A': 180,
      SL: 120,
    };
    let deduction = flatMap[refundClass];
    let note = `Flat ${refundClass} cancellation charge (>48 hrs before departure)`;
    if (refundHours === '12to48') {
      deduction = Math.max(flatMap[refundClass], Math.round(fare * 0.25));
      note = '25% of base fare (subject to class minimum) for 12–48 hrs window';
    } else if (refundHours === '4to12') {
      deduction = Math.max(flatMap[refundClass], Math.round(fare * 0.5));
      note = '50% of base fare (subject to class minimum) for 4–12 hrs window';
    }
    const net = Math.max(0, fare - deduction);
    return { deduction: Math.min(fare, deduction), net, note };
  };

  const refundEst = calculateRefundEstimate();

  const filteredTourism =
    tourismFilter === 'All'
      ? TOURISM_CIRCUITS
      : TOURISM_CIRCUITS.filter((c) => c.category === tourismFilter);

  const filteredHolidays =
    holidayFilter === 'All'
      ? HOLIDAY_PACKAGES
      : HOLIDAY_PACKAGES.filter((p) => p.category === holidayFilter);

  const filteredZones = ZONAL_OFFICES.filter(
    (z) =>
      z.zone.toLowerCase().includes(zoneQuery.toLowerCase()) ||
      z.hq.toLowerCase().includes(zoneQuery.toLowerCase())
  );

  const filteredFaqs = FAQ_ITEMS.filter(
    (f) =>
      f.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
      f.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <div
      className="utility-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={currentTabMeta.label}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="utility-modal-sheet">
        <div className="utility-modal-head">
          <div>
            <h2>
              <span>{currentTabMeta.icon}</span> {currentTabMeta.label}
            </h2>
            <p>IRCTC Rail Services · Instant interactive service desk</p>
          </div>
          <button type="button" className="utility-modal-close" onClick={onClose}>
            ✕ Close
          </button>
        </div>

        <div className="utility-tabs-bar" role="tablist" aria-label="IRCTC Service Sections">
          {SERVICE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeService === tab.id}
              className={activeService === tab.id ? 'active' : ''}
              onClick={() => onSelectService(tab.id)}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        <div className="utility-modal-body">
          {/* 1. e-WALLET */}
          {activeService === 'wallet' && (
            <div className="util-two-col">
              <div className="util-stack">
                <div className="util-wallet-hero">
                  <div>
                    <small>AVAILABLE IRCTC E-WALLET BALANCE</small>
                    <div className="util-wallet-amt font-mono">{formatRupees(walletBalance)}</div>
                    <p>Account EW-8841209 · Zero payment gateway charges · Instant refunds</p>
                  </div>
                  <label className="util-toggle-line">
                    <input
                      type="checkbox"
                      checked={autoDebit}
                      onChange={(e) => {
                        setAutoDebit(e.target.checked);
                        onNotify(
                          e.target.checked
                            ? 'One-tap Tatkal wallet auto-debit enabled.'
                            : 'Wallet auto-debit paused.'
                        );
                      }}
                    />
                    <span>1-Tap Tatkal Checkout</span>
                  </label>
                </div>

                <div className="util-card">
                  <h4>Add Money to e-Wallet</h4>
                  <div className="util-chip-row">
                    {['500', '1000', '2000', '5000'].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className={topupAmount === amt ? 'active' : ''}
                        onClick={() => setTopupAmount(amt)}
                      >
                        +₹{Number(amt).toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>
                  <div className="util-form-row">
                    <div className="field">
                      <label htmlFor="walletTopupInput">AMOUNT (₹)</label>
                      <input
                        id="walletTopupInput"
                        type="number"
                        min={100}
                        max={50000}
                        value={topupAmount}
                        onChange={(e) => setTopupAmount(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="walletMethodSelect">PAYMENT MODE</label>
                      <select
                        id="walletMethodSelect"
                        value={topupMethod}
                        onChange={(e) =>
                          setTopupMethod(e.target.value as 'UPI' | 'Debit Card' | 'NetBanking')
                        }
                      >
                        <option value="UPI">UPI Instant (0% Fee)</option>
                        <option value="Debit Card">RuPay / Debit Card</option>
                        <option value="NetBanking">NetBanking</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="search util-full-btn"
                    onClick={handleWalletTopup}
                  >
                    Add {formatRupees(Math.max(0, Number(topupAmount) || 0))} Instantly →
                  </button>
                </div>
              </div>

              <div className="util-card">
                <div className="util-card-head">
                  <h4>Recent e-Wallet Ledger</h4>
                  <span className="util-meta-text">{walletTransactions.length} entries</span>
                </div>
                <div className="util-ledger">
                  {walletTransactions.map((tx) => (
                    <div key={tx.id} className="util-ledger-row">
                      <div>
                        <b>{tx.title}</b>
                        <small>
                          {tx.date} · Ref {tx.id}
                        </small>
                      </div>
                      <span
                        className={`font-mono util-tx-amt ${
                          tx.type === 'credit' ? 'credit' : 'debit'
                        }`}
                      >
                        {tx.type === 'credit' ? '+' : '−'}
                        {formatRupees(tx.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. TOURISM */}
          {activeService === 'tourism' && (
            <div className="util-stack">
              <div className="util-filter-row">
                {['All', 'Luxury Trains', 'Spiritual & Heritage', 'Bharat Gaurav'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={tourismFilter === cat ? 'active' : ''}
                    onClick={() => setTourismFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="util-grid-2">
                {filteredTourism.map((circuit) => {
                  const isSelected = selectedTourId === circuit.id;
                  return (
                    <div
                      key={circuit.id}
                      className={`util-item-card ${isSelected ? 'selected' : ''}`}
                    >
                      <div className="util-item-top">
                        <b>{circuit.name}</b>
                        <span className="font-mono util-price">{formatRupees(circuit.fare)}</span>
                      </div>
                      <div className="util-item-sub">
                        {circuit.category} · {circuit.duration}
                      </div>
                      <p className="util-route-line">{circuit.hub}</p>
                      <div className="util-bullets">
                        {circuit.highlights.map((h) => (
                          <span key={h}>✓ {h}</span>
                        ))}
                      </div>
                      <div className="util-card-actions">
                        <button
                          type="button"
                          className="route-action primary"
                          onClick={() => {
                            setSelectedTourId(circuit.id);
                            setTourConfirmMsg('');
                          }}
                        >
                          Reserve / Enquire
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedTourId && (
                <div className="util-card util-booking-drawer">
                  <h4>
                    Circuit Hold:{' '}
                    {TOURISM_CIRCUITS.find((c) => c.id === selectedTourId)?.name}
                  </h4>
                  <div className="util-form-row">
                    <div className="field">
                      <label htmlFor="tourDate">PREFERRED DEPARTURE</label>
                      <input
                        id="tourDate"
                        type="date"
                        value={tourDate}
                        onChange={(e) => setTourDate(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="tourGuests">TRAVELLERS</label>
                      <select
                        id="tourGuests"
                        value={tourGuests}
                        onChange={(e) => setTourGuests(Number(e.target.value))}
                      >
                        {[1, 2, 3, 4, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} Guest{n > 1 ? 's' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="button"
                      className="search"
                      onClick={() => {
                        const chosen = TOURISM_CIRCUITS.find((c) => c.id === selectedTourId);
                        const ref = `TRM-${Math.floor(100000 + Math.random() * 899999)}`;
                        const msg = `Enquiry ${ref} confirmed for ${tourGuests} guest(s) on ${tourDate} (${chosen?.name}).`;
                        setTourConfirmMsg(msg);
                        onNotify(msg);
                      }}
                    >
                      Confirm Seat Hold
                    </button>
                  </div>
                  {tourConfirmMsg && <div className="util-success-note">{tourConfirmMsg}</div>}
                </div>
              )}
            </div>
          )}

          {/* 4. HOLIDAY PACKAGES */}
          {activeService === 'holidays' && (
            <div className="util-stack">
              <div className="util-filter-row">
                {['All', 'Pilgrimage', 'Hill Station', 'Beach & Backwaters'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={holidayFilter === cat ? 'active' : ''}
                    onClick={() => setHolidayFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="util-grid-2">
                {filteredHolidays.map((pkg) => {
                  const isSelected = selectedHolidayId === pkg.id;
                  return (
                    <div key={pkg.id} className={`util-item-card ${isSelected ? 'selected' : ''}`}>
                      <div className="util-item-top">
                        <b>{pkg.name}</b>
                        <span className="font-mono util-price">{formatRupees(pkg.fare)}</span>
                      </div>
                      <div className="util-item-sub">
                        {pkg.category} · {pkg.duration} · Ex {pkg.origin}
                      </div>
                      <div className="util-bullets">
                        {pkg.inclusions.map((inc) => (
                          <span key={inc}>✓ {inc}</span>
                        ))}
                      </div>
                      <div className="util-card-actions">
                        <button
                          type="button"
                          className="route-action primary"
                          onClick={() => {
                            setSelectedHolidayId(pkg.id);
                            setHolidayConfirmMsg('');
                          }}
                        >
                          Select Package
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedHolidayId && (
                <div className="util-card util-booking-drawer">
                  {(() => {
                    const pkg = HOLIDAY_PACKAGES.find((p) => p.id === selectedHolidayId);
                    const total = (pkg?.fare ?? 0) * holidayGuests;
                    return (
                      <>
                        <div className="util-card-head">
                          <h4>Package Checkout · {pkg?.name}</h4>
                          <span className="font-mono util-price">{formatRupees(total)}</span>
                        </div>
                        <div className="util-form-row">
                          <div className="field">
                            <label htmlFor="holidayGuests">ADULTS / TRAVELLERS</label>
                            <select
                              id="holidayGuests"
                              value={holidayGuests}
                              onChange={(e) => setHolidayGuests(Number(e.target.value))}
                            >
                              {[1, 2, 3, 4, 5, 6].map((n) => (
                                <option key={n} value={n}>
                                  {n} Traveller{n > 1 ? 's' : ''} ({formatRupees((pkg?.fare ?? 0) * n)})
                                </option>
                              ))}
                            </select>
                          </div>
                          <button
                            type="button"
                            className="search"
                            onClick={() => {
                              const ref = `HOL-${Math.floor(100000 + Math.random() * 899999)}`;
                              const msg = `Holiday package ${ref} reserved (${pkg?.name} × ${holidayGuests}, ${formatRupees(total)}).`;
                              setHolidayConfirmMsg(msg);
                              onNotify(msg);
                            }}
                          >
                            Book Package Now →
                          </button>
                        </div>
                        {holidayConfirmMsg && (
                          <div className="util-success-note">{holidayConfirmMsg}</div>
                        )}
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {/* 5. LOYALTY */}
          {activeService === 'loyalty' && (
            <div className="util-two-col">
              <div className="util-stack">
                <div className="util-wallet-hero">
                  <div>
                    <small>IRCTC GOLD RAIL LOYALTY BALANCE</small>
                    <div className="util-wallet-amt font-mono">
                      {loyaltyPoints.toLocaleString('en-IN')} pts
                    </div>
                    <p>1 Reward Point = ₹1.00 on AC, Executive &amp; Rail Tour bookings</p>
                  </div>
                  <div className="util-loyalty-progress">
                    <span>Tier Progress: Gold → Platinum (2,480 / 5,000 pts)</span>
                    <div className="util-progress-track">
                      <div
                        className="util-progress-fill"
                        style={{ width: `${Math.min(100, Math.round((loyaltyPoints / 5000) * 100))}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="util-card">
                  <h4>Redeem Points to IRCTC e-Wallet</h4>
                  <div className="util-chip-row">
                    {[250, 500, 1000, 2000].map((pts) => (
                      <button
                        key={pts}
                        type="button"
                        className={redeemSelection === pts ? 'active' : ''}
                        onClick={() => setRedeemSelection(pts)}
                      >
                        {pts} pts ({formatRupees(pts)})
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="search util-full-btn"
                    onClick={() => {
                      if (loyaltyPoints < redeemSelection) {
                        onNotify(`You currently have ${loyaltyPoints} points available.`);
                        return;
                      }
                      onRedeemLoyaltyPoints(redeemSelection);
                    }}
                  >
                    Convert {redeemSelection} Points to {formatRupees(redeemSelection)} e-Wallet Credit
                  </button>
                </div>
              </div>

              <div className="util-card">
                <h4>Co-Branded Rail Reward Cards</h4>
                <div className="util-list">
                  <div className="util-item-card">
                    <b>IRCTC SBI Card Premier (RuPay)</b>
                    <p>Up to 10% value back as reward points on 1AC, 2AC, 3AC, EC &amp; CC bookings + 8 complimentary Railway Lounge visits/yr.</p>
                  </div>
                  <div className="util-item-card">
                    <b>IRCTC HDFC Bank Credit Card</b>
                    <p>5% back on SmartBuy + IRCTC bookings, zero 1% payment surcharge, and bonus 500 pts on first ₹1,500 ticket.</p>
                  </div>
                  <div className="util-item-card">
                    <b>IRCTC Bank of Baroda RuPay</b>
                    <p>40 reward points per ₹100 spent on IRCTC train tickets and railway e-Catering orders.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6. OTHER SERVICES */}
          {activeService === 'services' && (
            <div className="util-stack">
              <div className="util-filter-row">
                {[
                  { id: 'coolie', label: '🧳 Coolie Service' },
                  { id: 'cab', label: '🚕 Cab Service' },
                  { id: 'transport', label: '🚚 Transportation Service' },
                  { id: 'retiring', label: '🛏️ Retiring Room & Lounge' },
                  { id: 'assist', label: '♿ Wheelchair / Battery Car' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={otherTab === item.id ? 'active' : ''}
                    onClick={() => {
                      setOtherTab(item.id as typeof otherTab);
                      setSvcReceipt('');
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="util-card">
                <div className="util-card-head">
                  <h4>
                    {otherTab === 'coolie'
                      ? 'Licensed Station Coolie Service'
                      : otherTab === 'cab'
                        ? 'Railway Station Cab & Last-Mile Pickup'
                        : otherTab === 'transport'
                          ? 'Rail Freight, Bike & Luggage Transportation Service'
                          : otherTab === 'retiring'
                            ? 'Retiring Room & Executive Lounge'
                            : 'Divyaang & Senior Battery Car / Wheelchair'}
                  </h4>
                  <span className="util-meta-text">Official IRCTC Partner Desk</span>
                </div>

                <div className="util-form-row">
                  <div className="field">
                    <label htmlFor="svcStation">
                      {otherTab === 'transport' ? 'ORIGIN STATION' : 'STATION'}
                    </label>
                    <select
                      id="svcStation"
                      value={svcStation}
                      onChange={(e) => setSvcStation(e.target.value)}
                    >
                      {STATIONS.slice(0, 14).map((st) => (
                        <option key={st.code} value={st.code}>
                          {st.code} — {st.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="svcPnr">PNR NUMBER</label>
                    <input
                      id="svcPnr"
                      value={svcPnr}
                      onChange={(e) => setSvcPnr(e.target.value)}
                      placeholder="10-digit PNR"
                    />
                  </div>

                  {otherTab === 'coolie' && (
                    <>
                      <div className="field">
                        <label htmlFor="svcBags">LUGGAGE BAGS / TROLLEY</label>
                        <select
                          id="svcBags"
                          value={svcBags}
                          onChange={(e) => setSvcBags(e.target.value)}
                        >
                          {['1', '2', '3', '4', '5', '6'].map((b) => (
                            <option key={b} value={b}>
                              {b} Bag{Number(b) > 1 ? 's' : ''} (₹{Number(b) * 70})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="svcCoachPos">PLATFORM / COACH PICKUP</label>
                        <input
                          id="svcCoachPos"
                          value={svcCoachPos}
                          onChange={(e) => setSvcCoachPos(e.target.value)}
                          placeholder="e.g. PF 1 · Coach B2"
                        />
                      </div>
                    </>
                  )}

                  {otherTab === 'cab' && (
                    <>
                      <div className="field">
                        <label htmlFor="svcCabType">CAB CATEGORY</label>
                        <select
                          id="svcCabType"
                          value={svcCabType}
                          onChange={(e) => setSvcCabType(e.target.value)}
                        >
                          <option>AC Sedan (₹18/km)</option>
                          <option>AC SUV / Innova (₹25/km)</option>
                          <option>EV Mini / Station Auto (₹12/km)</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="svcCabGate">PICKUP POINT</label>
                        <select
                          id="svcCabGate"
                          value={svcCabGate}
                          onChange={(e) => setSvcCabGate(e.target.value)}
                        >
                          <option>Main Exit Gate 1</option>
                          <option>VIP Concourse Lane</option>
                          <option>Second Entry / East Side</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="svcCabDrop">DROP ADDRESS / AREA</label>
                        <input
                          id="svcCabDrop"
                          value={svcCabDrop}
                          onChange={(e) => setSvcCabDrop(e.target.value)}
                          placeholder="Enter city drop area"
                        />
                      </div>
                    </>
                  )}

                  {otherTab === 'transport' && (
                    <>
                      <div className="field">
                        <label htmlFor="svcDestStation">DESTINATION STATION</label>
                        <select
                          id="svcDestStation"
                          value={svcDestStation}
                          onChange={(e) => setSvcDestStation(e.target.value)}
                        >
                          {STATIONS.slice(0, 14).map((st) => (
                            <option key={st.code} value={st.code}>
                              {st.code} — {st.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="svcTransportMode">TRANSPORT ITEM TYPE</label>
                        <select
                          id="svcTransportMode"
                          value={svcTransportMode}
                          onChange={(e) => setSvcTransportMode(e.target.value)}
                        >
                          <option>Parcel &amp; Luggage Boxes</option>
                          <option>Two-Wheeler / Bike Transit</option>
                          <option>Household Goods &amp; Appliances</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="svcWeight">ESTIMATED WEIGHT (KG)</label>
                        <input
                          id="svcWeight"
                          type="number"
                          min={5}
                          max={500}
                          value={svcWeight}
                          onChange={(e) => setSvcWeight(e.target.value)}
                        />
                      </div>
                    </>
                  )}

                  {otherTab === 'retiring' && (
                    <>
                      <div className="field">
                        <label htmlFor="svcRoom">ACCOMMODATION</label>
                        <select
                          id="svcRoom"
                          value={svcRoomType}
                          onChange={(e) => setSvcRoomType(e.target.value)}
                        >
                          <option>Executive AC Pod (₹299)</option>
                          <option>AC Retiring Room (₹650)</option>
                          <option>Executive AC Lounge (₹249)</option>
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="svcHours">DURATION</label>
                        <select
                          id="svcHours"
                          value={svcHours}
                          onChange={(e) => setSvcHours(e.target.value)}
                        >
                          <option>3 hrs</option>
                          <option>6 hrs</option>
                          <option>12 hrs</option>
                          <option>24 hrs</option>
                        </select>
                      </div>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  className="search search-sexy"
                  onClick={() => {
                    const token = `SVC-${Math.floor(100000 + Math.random() * 899999)}`;
                    let msg = '';
                    if (otherTab === 'coolie') {
                      const badge = Math.floor(104 + Math.random() * 780);
                      msg = `${token}: Licensed Coolie (Badge #${badge}) assigned at ${svcStation} (${svcCoachPos}) for ${svcBags} bag(s) · ₹${Number(svcBags) * 70}.`;
                    } else if (otherTab === 'cab') {
                      msg = `${token}: ${svcCabType} booked from ${svcStation} (${svcCabGate}) to ${svcCabDrop || 'City Drop'} for PNR ${svcPnr}. Driver details sent via SMS.`;
                    } else if (otherTab === 'transport') {
                      const wt = Math.max(5, Number(svcWeight) || 25);
                      const base = svcTransportMode.includes('Bike') ? 1450 : svcTransportMode.includes('Household') ? 950 : 180;
                      const estCost = Math.max(base, wt * 16);
                      msg = `${token}: ${svcTransportMode} (${wt} kg) scheduled ${svcStation} → ${svcDestStation} via SLR Brake Van · Est. ${formatRupees(estCost)}.`;
                    } else if (otherTab === 'retiring') {
                      msg = `${token}: ${svcRoomType} (${svcHours}) reserved at ${svcStation} for PNR ${svcPnr}.`;
                    } else {
                      msg = `${token}: Complimentary Divyaang / Senior Battery Car & Wheelchair assigned at ${svcStation} (PF Helpdesk 1).`;
                    }
                    setSvcReceipt(msg);
                    onNotify(msg);
                  }}
                >
                  <span>
                    {otherTab === 'coolie'
                      ? 'Book Coolie Service'
                      : otherTab === 'cab'
                        ? 'Book Station Cab'
                        : otherTab === 'transport'
                          ? 'Schedule Rail Transport'
                          : 'Confirm Station Service'}
                  </span>
                  <span className="search-arrow">→</span>
                </button>

                {svcReceipt && <div className="util-success-note">{svcReceipt}</div>}
              </div>
            </div>
          )}

          {/* 7. CONTACT US */}
          {activeService === 'contact' && (
            <div className="util-two-col">
              <div className="util-stack">
                <div className="util-helpline-grid">
                  <div className="util-item-card">
                    <small>INTEGRATED RAILMADAD</small>
                    <b className="font-mono util-big-num">139</b>
                    <p>24×7 PNR, enquiry, medical &amp; complaint assistance</p>
                  </div>
                  <div className="util-item-card">
                    <small>E-TICKETING &amp; REFUND CARE</small>
                    <b className="font-mono util-big-num">14646</b>
                    <p>Daily 24×7 · care@irctc.co.in</p>
                  </div>
                  <div className="util-item-card">
                    <small>RPF SECURITY HELPLINE</small>
                    <b className="font-mono util-big-num">182</b>
                    <p>Onboard coach &amp; station emergency safety</p>
                  </div>
                </div>

                <div className="util-card">
                  <div className="util-card-head">
                    <h4>Zonal Railway Support Desks</h4>
                    <input
                      type="text"
                      className="util-mini-search"
                      value={zoneQuery}
                      onChange={(e) => setZoneQuery(e.target.value)}
                      placeholder="Filter zone or city..."
                    />
                  </div>
                  <div className="util-ledger">
                    {filteredZones.map((z) => (
                      <div key={z.zone} className="util-ledger-row">
                        <div>
                          <b>{z.zone}</b>
                          <small>
                            {z.hq} · {z.email}
                          </small>
                        </div>
                        <span className="font-mono util-meta-text">{z.helpline}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="util-card">
                <h4>Raise Support / Grievance Ticket</h4>
                <div className="util-stack" style={{ gap: '8px' }}>
                  <div className="field">
                    <label htmlFor="grievanceCat">ISSUE CATEGORY</label>
                    <select
                      id="grievanceCat"
                      value={grievanceCategory}
                      onChange={(e) => setGrievanceCategory(e.target.value)}
                    >
                      <option>Refund / Payment Pending</option>
                      <option>e-Catering / Meal Quality</option>
                      <option>Coach Cleanliness / AC</option>
                      <option>Login / Aadhaar KYC</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="grievancePnr">PNR (OPTIONAL)</label>
                    <input
                      id="grievancePnr"
                      value={grievancePnr}
                      onChange={(e) => setGrievancePnr(e.target.value)}
                      placeholder="10-digit PNR"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="grievanceDesc">MESSAGE</label>
                    <textarea
                      id="grievanceDesc"
                      className="meal-notes"
                      value={grievanceDesc}
                      onChange={(e) => setGrievanceDesc(e.target.value)}
                      placeholder="Describe your request for rapid resolution..."
                    />
                  </div>
                  <button
                    type="button"
                    className="search util-full-btn"
                    onClick={() => {
                      const id = `INC-${Math.floor(100000 + Math.random() * 899999)}`;
                      setTicketList((prev) => [
                        `${id} · ${grievanceCategory}${grievancePnr ? ` (${grievancePnr})` : ''} · Open`,
                        ...prev,
                      ]);
                      setGrievanceDesc('');
                      onNotify(`Support ticket ${id} submitted to IRCTC Care.`);
                    }}
                  >
                    Submit Support Request →
                  </button>
                </div>

                <h4 style={{ marginTop: '12px' }}>Your Submitted Tickets</h4>
                <div className="util-ledger">
                  {ticketList.map((t) => (
                    <div key={t} className="util-ledger-row">
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 8. HELP & SUPPORT */}
          {activeService === 'help' && (
            <div className="util-two-col">
              <div className="util-card">
                <div className="util-card-head">
                  <h4>Quick Help &amp; Railway Rules</h4>
                  <input
                    type="text"
                    className="util-mini-search"
                    value={faqSearch}
                    onChange={(e) => setFaqSearch(e.target.value)}
                    placeholder="Search Tatkal, TDR, refund..."
                  />
                </div>
                <div className="util-faq-list">
                  {filteredFaqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.q} className="util-faq-item">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        >
                          <span>{faq.q}</span>
                          <b>{isOpen ? '−' : '+'}</b>
                        </button>
                        {isOpen && <p>{faq.a}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="util-card">
                <h4>Instant Cancellation &amp; Refund Estimator</h4>
                <div className="util-form-row">
                  <div className="field">
                    <label htmlFor="refStatus">TICKET STATUS</label>
                    <select
                      id="refStatus"
                      value={refundStatus}
                      onChange={(e) => setRefundStatus(e.target.value as 'CNF' | 'RAC' | 'WL')}
                    >
                      <option value="CNF">Confirmed (CNF)</option>
                      <option value="RAC">RAC</option>
                      <option value="WL">Waitlist (WL)</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="refClass">CLASS</label>
                    <select
                      id="refClass"
                      value={refundClass}
                      onChange={(e) => setRefundClass(e.target.value as '1A' | '2A' | '3A' | 'SL')}
                    >
                      <option value="1A">1A / EC</option>
                      <option value="2A">2A</option>
                      <option value="3A">3A / CC / 3E</option>
                      <option value="SL">SL Sleeper</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="refWindow">TIME TO DEPARTURE</label>
                    <select
                      id="refWindow"
                      value={refundHours}
                      onChange={(e) =>
                        setRefundHours(e.target.value as 'gt48' | '12to48' | '4to12' | 'lt4')
                      }
                    >
                      <option value="gt48">&gt; 48 hours</option>
                      <option value="12to48">12 – 48 hours</option>
                      <option value="4to12">4 – 12 hours</option>
                      <option value="lt4">&lt; 4 hours</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="refFare">BASE TICKET FARE (₹)</label>
                    <input
                      id="refFare"
                      type="number"
                      min={100}
                      value={refundFare}
                      onChange={(e) => setRefundFare(e.target.value)}
                    />
                  </div>
                </div>

                <div className="util-refund-box">
                  <div>
                    <small>ESTIMATED REFUND</small>
                    <strong className="font-mono">{formatRupees(refundEst.net)}</strong>
                  </div>
                  <div className="util-refund-meta">
                    <span>Deduction: {formatRupees(refundEst.deduction)}</span>
                    <small>{refundEst.note}</small>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
