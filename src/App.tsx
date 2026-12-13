import { useRef, useState } from 'react';
import { BookingFlow, PreselectedSeatOption } from './components/BookingFlow';
import { BrandMark } from './components/BrandMark';
import { ChenabBackground } from './components/ChenabBackground';
import { ComplaintModal } from './components/ComplaintModal';
import { IntroSplash } from './components/IntroSplash';
import { MealsModal } from './components/MealsModal';
import { RouteExplorer, TrainFoodContext } from './components/RouteExplorer';
import { StationBoardCard } from './components/StationBoardCard';
import { LiveTrainCard, PnrStatusCard } from './components/StatusSidebar';
import { TrainResults } from './components/TrainResults';
import { TravelUpdatesModal, TravelUpdateTab } from './components/TravelUpdatesModal';
import {
  UtilityServiceId,
  UtilityServicesModal,
  WalletTransaction,
} from './components/UtilityServicesModal';
import {
  CURATED_TRAINS,
  findTrainsForRoute,
  formatRupees,
  getStationName,
  INITIAL_SAVED_TRAVELLERS,
  loadBookings,
  loadSavedTravellers,
  saveBookings,
  STATIONS,
  TRAVEL_UPDATES,
} from './data/railData';
import {
  ClassAvailability,
  CoachClassCode,
  MealPreference,
  MealSelection,
  QuotaCode,
  SearchQuery,
  TicketRecord,
  Train,
} from './types/rail';

type BookingTabMode = 'ticket' | 'seasonal' | 'platform';
type UpdateKind = 'weather' | 'cancelled' | 'delayed';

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

function defaultJourneyDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function App() {
  const journeyDateRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [toastText, setToastText] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);

  const notify = (msg: string) => {
    setToastText(msg);
    setToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2800);
  };

  const [bookingTab, setBookingTab] = useState<BookingTabMode>('ticket');
  const [platformHover, setPlatformHover] = useState<boolean>(false);
  const [platformOpen, setPlatformOpen] = useState<boolean>(false);
  const [swapSpinCount, setSwapSpinCount] = useState<number>(0);

  const [fromInput, setFromInput] = useState<string>('');
  const [toInput, setToInput] = useState<string>('');
  const [journeyDate, setJourneyDate] = useState<string>(defaultJourneyDate);
  const [quota, setQuota] = useState<QuotaCode>('GN');
  const [travelClass, setTravelClass] = useState<CoachClassCode | 'ALL'>('ALL');
  const [foodPref, setFoodPref] = useState<string>('none');
  const [divyaang, setDivyaang] = useState<boolean>(false);

  // Seasonal Pass state
  const [seasonFrom, setSeasonFrom] = useState<string>('CSMT — C Shivaji Mah T');
  const [seasonTo, setSeasonTo] = useState<string>('PUNE — Pune Jn');
  const [seasonDuration, setSeasonDuration] = useState<'monthly' | 'quarterly' | 'halfyearly' | 'annual'>('monthly');
  const [seasonClass, setSeasonClass] = useState<'2S' | 'FC' | 'AC'>('2S');
  const [seasonIdType, setSeasonIdType] = useState<'Aadhaar' | 'PAN Card' | 'Student Concession'>('Aadhaar');
  const [seasonPassReceipt, setSeasonPassReceipt] = useState<{
    passId: string;
    corridor: string;
    plan: string;
    validTill: string;
    fare: number;
  } | null>(null);

  const [platformStation, setPlatformStation] = useState<string>('');
  const [platformQty, setPlatformQty] = useState<string>('1');
  const [platformPayment, setPlatformPayment] = useState<string>('UPI');
  const [platformReceipt, setPlatformReceipt] = useState<{
    passId: string;
    station: string;
    qty: number;
    amount: number;
    method: string;
  } | null>(null);

  const [activeUpdate, setActiveUpdate] = useState<UpdateKind | null>(null);
  const [updatesModalTab, setUpdatesModalTab] = useState<TravelUpdateTab | null>(null);
  const [mealsOpen, setMealsOpen] = useState<boolean>(false);
  const [complaintOpen, setComplaintOpen] = useState<boolean>(false);
  const [mealTrainContext, setMealTrainContext] = useState<TrainFoodContext | null>(null);
  const [mealSelection, setMealSelection] = useState<MealSelection>({
    diet: 'veg',
    items: [],
    notes: '',
  });

  const [searchResults, setSearchResults] = useState<Train[] | null>(null);
  const [activeSearchQuery, setActiveSearchQuery] = useState<SearchQuery | null>(null);
  const [bookingContext, setBookingContext] = useState<{
    train: Train;
    classInfo: ClassAvailability;
    initialSeat?: PreselectedSeatOption | null;
  } | null>(null);
  const [bookings, setBookings] = useState<TicketRecord[]>(() => loadBookings());
  const [lastBookedPnr, setLastBookedPnr] = useState<string>('');
  const [savedTravellers] = useState(() => loadSavedTravellers() || INITIAL_SAVED_TRAVELLERS);

  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [userIdInput, setUserIdInput] = useState<string>('');
  const [loggedInUser, setLoggedInUser] = useState<string | null>(() => {
    try { return localStorage.getItem('irctc_demo_user'); } catch { return null; }
  });
  const [myAccountOpen, setMyAccountOpen] = useState<boolean>(false);

  const [activeUtilityService, setActiveUtilityService] = useState<UtilityServiceId | null>(null);
  const [walletBalance, setWalletBalance] = useState<number>(4250);
  const [loyaltyPoints, setLoyaltyPoints] = useState<number>(2480);
  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>([
    { id: 'TX90418', date: '11 Dec 2026', title: 'PNR 8410293756 · Varanasi Vande Bharat', type: 'debit', amount: 2389 },
    { id: 'TX89924', date: '08 Dec 2026', title: 'UPI Instant Top-Up', type: 'credit', amount: 5000 },
    { id: 'TX88410', date: '03 Dec 2026', title: 'Instant Refund · Cancelled WL Ticket', type: 'credit', amount: 1639 },
  ]);

  const handleUpdateWalletBalance = (delta: number, txTitle: string) => {
    setWalletBalance((prev) => Math.max(0, prev + delta));
    const tx: WalletTransaction = {
      id: `TX${Math.floor(10000 + Math.random() * 89999)}`,
      date: '12 Dec 2026',
      title: txTitle,
      type: delta >= 0 ? 'credit' : 'debit',
      amount: Math.abs(delta),
    };
    setWalletTransactions((prev) => [tx, ...prev]);
  };

  const handleRedeemLoyaltyPoints = (pts: number) => {
    setLoyaltyPoints((prev) => Math.max(0, prev - pts));
    handleUpdateWalletBalance(pts, `Loyalty Points Redeemed (${pts} pts)`);
    notify(`Redeemed ${pts} pts for ${formatRupees(pts)} into IRCTC e-Wallet.`);
  };

  const mapFoodPreference = (val: string): MealPreference => {
    switch (val) {
      case 'veg':
        return 'Vegetarian';
      case 'jain':
        return 'Jain Meal';
      case 'nonveg':
        return 'Non-Vegetarian';
      default:
        return 'No Meal';
    }
  };

  const executeTrainSearch = (fromRaw: string, toRaw: string) => {
    const fromCode = resolveStationCode(fromRaw);
    const toCode = resolveStationCode(toRaw);

    if (!fromCode || !toCode) {
      notify('Enter both departure and destination stations to search trains.');
      return;
    }
    if (fromCode === toCode) {
      notify('Departure and destination stations cannot be the same.');
      return;
    }

    const trains = findTrainsForRoute(fromCode, toCode, quota, divyaang);
    const filtered =
      travelClass === 'ALL'
        ? trains
        : trains.filter((t) => t.classes.some((c) => c.classCode === travelClass));

    const queryObj: SearchQuery = {
      fromCode,
      toCode,
      date: journeyDate || defaultJourneyDate(),
      classCode: travelClass,
      quota,
      divyaangConcession: divyaang,
      foodPreference: mapFoodPreference(foodPref),
    };

    setActiveSearchQuery(queryObj);
    setSearchResults(filtered.length > 0 ? filtered : trains);
    notify(
      `Showing ${(filtered.length > 0 ? filtered : trains).length} trains from ${getStationName(fromCode)} to ${getStationName(toCode)}.`
    );
  };

  const handleBookFromRoute = (fromCode: string, toCode: string) => {
    setBookingTab('ticket');
    setPlatformOpen(false);
    setFromInput(`${fromCode} — ${getStationName(fromCode)}`);
    setToInput(`${toCode} — ${getStationName(toCode)}`);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    executeTrainSearch(fromCode, toCode);
  };

  const handleBookWithSeat = (
    trainNumber: string,
    fromCode: string,
    toCode: string,
    classCode: CoachClassCode,
    seat?: PreselectedSeatOption | null
  ) => {
    const train =
      CURATED_TRAINS.find((t) => t.number === trainNumber) ??
      findTrainsForRoute(fromCode, toCode, quota, divyaang)[0];
    if (!train) {
      handleBookFromRoute(fromCode, toCode);
      return;
    }
    const cls =
      train.classes.find((c) => c.classCode === classCode) ?? train.classes[0];
    const queryObj: SearchQuery = {
      fromCode: train.fromCode,
      toCode: train.toCode,
      date: journeyDate || defaultJourneyDate(),
      classCode: cls.classCode,
      quota,
      divyaangConcession: divyaang,
      foodPreference: mapFoodPreference(foodPref),
    };
    setActiveSearchQuery(queryObj);
    setBookingContext({ train, classInfo: cls, initialSeat: seat ?? null });
  };

  const handleSwapStations = () => {
    setSwapSpinCount((c) => c + 1);
    setFromInput(toInput);
    setToInput(fromInput);
  };

  const applyQuickDateOffset = (daysAhead: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    setJourneyDate(d.toISOString().split('T')[0]);
  };

  const computeSeasonPassFare = () => {
    const baseByClass = seasonClass === '2S' ? 420 : seasonClass === 'FC' ? 1480 : 1850;
    const mult =
      seasonDuration === 'monthly'
        ? 1
        : seasonDuration === 'quarterly'
          ? 2.75
          : seasonDuration === 'halfyearly'
            ? 5.15
            : 9.6;
    const raw = Math.round(baseByClass * mult);
    return seasonIdType === 'Student Concession' ? Math.round(raw * 0.5) : raw;
  };

  const handleIssueSeasonPass = () => {
    const fromCode = resolveStationCode(seasonFrom);
    const toCode = resolveStationCode(seasonTo);
    if (!fromCode || !toCode || fromCode === toCode) {
      notify('Choose two distinct stations for your Season Pass corridor.');
      return;
    }
    const days =
      seasonDuration === 'monthly'
        ? 30
        : seasonDuration === 'quarterly'
          ? 90
          : seasonDuration === 'halfyearly'
            ? 180
            : 365;
    const validDate = new Date();
    validDate.setDate(validDate.getDate() + days);
    const fare = computeSeasonPassFare();
    const passId = `MST-${Math.floor(100000 + Math.random() * 899999)}`;
    const planLabel = `${seasonDuration === 'halfyearly' ? 'Half-Yearly' : seasonDuration.charAt(0).toUpperCase() + seasonDuration.slice(1)} · ${seasonClass}`;
    setSeasonPassReceipt({
      passId,
      corridor: `${fromCode} ⇄ ${toCode}`,
      plan: planLabel,
      validTill: validDate.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      fare,
    });
    notify(`Seasonal Pass ${passId} issued (${fromCode} ⇄ ${toCode}).`);
  };

  const handleDemoPlatformPayment = () => {
    const s = platformStation.trim();
    if (!s) {
      notify('Enter a station to continue.');
      return;
    }
    const qty = Number(platformQty) || 1;
    const amount = qty * 10;
    const passId = `PF-${Math.floor(100000 + Math.random() * 899999)}`;
    setPlatformReceipt({
      passId,
      station: s,
      qty,
      amount,
      method: platformPayment,
    });
    notify(`Platform pass ${passId} (${qty}× at ${s} · ₹${amount}) issued.`);
  };

  const handleBookingComplete = (ticket: TicketRecord) => {
    const updated = [ticket, ...bookings];
    setBookings(updated);
    saveBookings(updated);
    setLastBookedPnr(ticket.pnr);
    setBookingContext(null);
    notify(`Ticket booked! PNR: ${ticket.pnr}`);
  };

  return (
    <>
      <IntroSplash />

      <ChenabBackground />

      <main className="layout single">
        <section className="pane">
          <div className="newsite">
            <div className="newnav">
              <div className="newnav-brand-row">
                <BrandMark compact subtitleLines={2} darkSurface />
                <button
                  type="button"
                  className="nav-login-btn"
                  onClick={() => {
                    if (loggedInUser) {
                      setLoggedInUser(null);
                      try { localStorage.removeItem('irctc_demo_user'); } catch { /* ignore */ }
                      setMyAccountOpen(false);
                      notify('Signed out of IRCTC account.');
                    } else {
                      setLoginModalOpen(true);
                    }
                  }}
                >
                  {loggedInUser ? (
                    `${loggedInUser} · My Account / Sign out`
                  ) : (
                    <>
                      <span className="login-label-full">Login / Register</span>
                      <span className="login-label-short">Login</span>
                    </>
                  )}
                </button>
              </div>

              <div className="newnav-dock-row">
                <div className="newlinks quick-shortcuts service-shortcuts">
                  <button
                    type="button"
                    className="quick-shortcut tatkal-quick"
                    onClick={() => {
                      setQuota('TQ');
                      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
                      notify('Tatkal quota selected.');
                    }}
                  >
                    <span className="qs-icon" aria-hidden="true">⚡</span>
                    <span className="qs-text">
                      <b>Tatkal</b>
                      <small>10AM AC · 11AM SL</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="quick-shortcut opening-quick"
                    title="Choose advance reservation date"
                    onClick={() => {
                      journeyDateRef.current?.focus();
                      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
                      notify('Choose your advance booking date.');
                    }}
                  >
                    <span className="qs-icon" aria-hidden="true">◷</span>
                    <span className="qs-text">
                      <b>Advance</b>
                      <small>Booking Date</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="quick-shortcut meals-quick"
                    onClick={() => {
                      setMealTrainContext(null);
                      setMealsOpen(true);
                    }}
                  >
                    <span className="qs-icon" aria-hidden="true">🍽</span>
                    <span className="qs-text">
                      <b>Meals</b>
                      <small>Station &amp; Pantry</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="quick-shortcut complaint-quick"
                    title="Live complaint with next-station action & 24h compensation"
                    onClick={() => setComplaintOpen(true)}
                  >
                    <span className="qs-icon" aria-hidden="true">🛡️</span>
                    <span className="qs-text">
                      <b>Complaint</b>
                      <small>Next-Halt Action</small>
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  className="newnav-live-pill"
                  onClick={() => setUpdatesModalTab('weather')}
                  title="Open Weather, Cancelled & Delayed Trains window"
                >
                  <span className="live-dot" aria-hidden="true" />
                  <span>
                    <b>96.4% Punctual</b> · Weather &amp; Train Alerts
                  </span>
                  <span className="live-pill-arrow">→</span>
                </button>
              </div>

              <div className="utility-inner" aria-label="IRCTC quick services">
                <button
                  type="button"
                  className={activeUtilityService === 'wallet' ? 'active' : ''}
                  onClick={() => setActiveUtilityService('wallet')}
                >
                  e-Wallet
                </button>
                <button
                  type="button"
                  className={activeUtilityService === 'tourism' ? 'active' : ''}
                  onClick={() => setActiveUtilityService('tourism')}
                >
                  Tourism
                </button>
                <button
                  type="button"
                  className={activeUtilityService === 'holidays' ? 'active' : ''}
                  onClick={() => setActiveUtilityService('holidays')}
                >
                  Holiday Packages
                </button>
                <button
                  type="button"
                  className={activeUtilityService === 'loyalty' ? 'active' : ''}
                  onClick={() => setActiveUtilityService('loyalty')}
                >
                  Loyalty
                </button>
                <button
                  type="button"
                  className={activeUtilityService === 'services' ? 'active' : ''}
                  onClick={() => setActiveUtilityService('services')}
                >
                  Other Services
                </button>
                <button
                  type="button"
                  className={activeUtilityService === 'contact' ? 'active' : ''}
                  onClick={() => setActiveUtilityService('contact')}
                >
                  Contact Us
                </button>
                <button
                  type="button"
                  className={activeUtilityService === 'help' ? 'active' : ''}
                  onClick={() => setActiveUtilityService('help')}
                >
                  Help &amp; Support
                </button>
              </div>
            </div>

            <datalist id="stationSuggestions">
              {STATIONS.map((s) => (
                <option key={s.code} value={`${s.code} — ${s.name}`}>
                  {s.city}, {s.state}
                </option>
              ))}
            </datalist>

            {/* Row 1: Book ticket beside My Train Status */}
            <div className="booking-row">
              <div className="booking-main">
                <div className="bookcard" id="book">
                  <div className="bookcard-head">
                    <div className="bookingtabs">
                      <button
                        type="button"
                        className={bookingTab === 'ticket' ? 'active' : ''}
                        onClick={() => {
                          setBookingTab('ticket');
                          setPlatformOpen(false);
                        }}
                      >
                        🎫 Book ticket
                      </button>
                      <button
                        type="button"
                        className={bookingTab === 'seasonal' ? 'active' : ''}
                        onClick={() => {
                          setBookingTab('seasonal');
                          setPlatformOpen(false);
                        }}
                      >
                        🗓️ Seasonal
                      </button>
                      <button
                        type="button"
                        className={`platform-ticket-tab ${
                          bookingTab === 'platform' ? 'active' : ''
                        } ${platformHover ? 'is-hovered' : ''}`}
                        onMouseEnter={() => setPlatformHover(true)}
                        onMouseLeave={() => setPlatformHover(false)}
                        onClick={() => {
                          setBookingTab('platform');
                          setPlatformOpen(true);
                        }}
                      >
                        <span className="tab-label-base">Platform ticket</span>
                        <span className="tab-label-hover" aria-hidden="true">
                          Buy
                        </span>
                      </button>
                    </div>
                    <span className="bookcard-subtle-tag">
                      {bookingTab === 'ticket'
                        ? 'Instant e-Ticket · Zero UPI Fee'
                        : bookingTab === 'seasonal'
                          ? 'Digital MST / QST Commuter Pass'
                          : '₹10 / Passenger · 2 Hr Validity'}
                    </span>
                  </div>

                  {bookingTab === 'seasonal' ? (
                    <div className="book-pane-anim" key="seasonal-pane">
                      <div className="seasonal-corridor-grid">
                        <div className="field">
                          <label htmlFor="seasonFrom">PASS FROM</label>
                          <input
                            id="seasonFrom"
                            list="stationSuggestions"
                            value={seasonFrom}
                            onChange={(e) => setSeasonFrom(e.target.value)}
                            placeholder="Origin station"
                          />
                        </div>
                        <button
                          type="button"
                          className="swap-circle-btn"
                          title="Swap season corridor"
                          onClick={() => {
                            setSwapSpinCount((c) => c + 1);
                            setSeasonFrom(seasonTo);
                            setSeasonTo(seasonFrom);
                          }}
                        >
                          <span style={{ transform: `rotate(${swapSpinCount * 180}deg)` }}>⇄</span>
                        </button>
                        <div className="field">
                          <label htmlFor="seasonTo">PASS TO</label>
                          <input
                            id="seasonTo"
                            list="stationSuggestions"
                            value={seasonTo}
                            onChange={(e) => setSeasonTo(e.target.value)}
                            placeholder="Destination station"
                          />
                        </div>
                      </div>

                      <div className="season-duration-grid" role="group" aria-label="Pass duration">
                        {[
                          { id: 'monthly', title: 'Monthly', sub: '30 Days' },
                          { id: 'quarterly', title: 'Quarterly', sub: '90 Days · Save 8%' },
                          { id: 'halfyearly', title: 'Half-Yearly', sub: '180 Days · Save 14%' },
                          { id: 'annual', title: 'Annual', sub: '365 Days · Save 20%' },
                        ].map((plan) => (
                          <button
                            key={plan.id}
                            type="button"
                            className={`season-plan-btn ${seasonDuration === plan.id ? 'active' : ''}`}
                            onClick={() =>
                              setSeasonDuration(
                                plan.id as 'monthly' | 'quarterly' | 'halfyearly' | 'annual'
                              )
                            }
                          >
                            <b>{plan.title}</b>
                            <small>{plan.sub}</small>
                          </button>
                        ))}
                      </div>

                      <div className="fields booking-options">
                        <div className="field">
                          <label htmlFor="seasonClass">PASS CLASS</label>
                          <select
                            id="seasonClass"
                            value={seasonClass}
                            onChange={(e) => setSeasonClass(e.target.value as '2S' | 'FC' | 'AC')}
                          >
                            <option value="2S">2S — Second Class</option>
                            <option value="FC">FC — First Class</option>
                            <option value="AC">AC — AC MEMU / EMU</option>
                          </select>
                        </div>
                        <div className="field">
                          <label htmlFor="seasonIdType">ID VERIFICATION</label>
                          <select
                            id="seasonIdType"
                            value={seasonIdType}
                            onChange={(e) =>
                              setSeasonIdType(
                                e.target.value as 'Aadhaar' | 'PAN Card' | 'Student Concession'
                              )
                            }
                          >
                            <option value="Aadhaar">Aadhaar Linked</option>
                            <option value="PAN Card">PAN Card</option>
                            <option value="Student Concession">Student ID (50% Off)</option>
                          </select>
                        </div>
                        <div className="season-fare-pill">
                          <small>PASS TOTAL</small>
                          <strong>{formatRupees(computeSeasonPassFare())}</strong>
                        </div>
                      </div>

                      <div className="swaprow">
                        <span className="book-hint-text">
                          Unlimited rides on selected corridor · Digital QR on UTS/IRCTC
                        </span>
                        <button
                          type="button"
                          className="search search-sexy"
                          onClick={handleIssueSeasonPass}
                        >
                          <span>Issue Season Pass</span>
                          <span className="search-arrow">→</span>
                        </button>
                      </div>

                      {seasonPassReceipt && (
                        <div className="instant-pass-card">
                          <div>
                            <b>✓ {seasonPassReceipt.passId} · Active Season Pass</b>
                            <small>
                              {seasonPassReceipt.corridor} · {seasonPassReceipt.plan} · Valid till{' '}
                              {seasonPassReceipt.validTill}
                            </small>
                          </div>
                          <strong>{formatRupees(seasonPassReceipt.fare)}</strong>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="book-pane-anim" key="ticket-pane">
                      <div className="fields book-route-fields">
                        <div className="route-pair-wrap">
                          <div className="field">
                            <label htmlFor="fromStation">FROM</label>
                            <input
                              id="fromStation"
                              list="stationSuggestions"
                              value={fromInput}
                              onChange={(e) => setFromInput(e.target.value)}
                              placeholder="Departure station"
                            />
                          </div>
                          <button
                            type="button"
                            className="swap-circle-btn"
                            onClick={handleSwapStations}
                            title="Swap departure and arrival stations"
                            aria-label="Swap departure and destination stations"
                          >
                            <span style={{ transform: `rotate(${swapSpinCount * 180}deg)` }}>⇄</span>
                          </button>
                          <div className="field">
                            <label htmlFor="toStation">TO</label>
                            <input
                              id="toStation"
                              list="stationSuggestions"
                              value={toInput}
                              onChange={(e) => setToInput(e.target.value)}
                              placeholder="Destination station"
                            />
                          </div>
                        </div>

                        <div className="field date-field-wrap">
                          <div className="date-label-row">
                            <label htmlFor="journeyDate">JOURNEY DATE</label>
                            <div className="date-quick-picks">
                              <button type="button" onClick={() => applyQuickDateOffset(1)}>
                                Tmrw
                              </button>
                              <button type="button" onClick={() => applyQuickDateOffset(3)}>
                                +3d
                              </button>
                              <button type="button" onClick={() => applyQuickDateOffset(7)}>
                                +7d
                              </button>
                            </div>
                          </div>
                          <input
                            id="journeyDate"
                            ref={journeyDateRef}
                            type="date"
                            value={journeyDate}
                            onChange={(e) => setJourneyDate(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="fields booking-options">
                        <div className="field">
                          <label htmlFor="quota">QUOTA</label>
                          <select
                            id="quota"
                            value={quota}
                            onChange={(e) => setQuota(e.target.value as QuotaCode)}
                          >
                            <option value="GN">General</option>
                            <option value="TQ">Tatkal</option>
                            <option value="PT">Premium Tatkal</option>
                            <option value="LD">Ladies</option>
                            <option value="SS">Senior Citizen</option>
                            <option value="HP">Person with Disability</option>
                            <option value="DP">Duty Pass</option>
                          </select>
                        </div>
                        <div className="field">
                          <label htmlFor="travelClass">CLASS</label>
                          <select
                            id="travelClass"
                            value={travelClass}
                            onChange={(e) =>
                              setTravelClass(e.target.value as CoachClassCode | 'ALL')
                            }
                          >
                            <option value="ALL">All classes</option>
                            <option value="1A">1A — First AC</option>
                            <option value="2A">2A — AC 2 Tier</option>
                            <option value="3A">3A — AC 3 Tier</option>
                            <option value="3E">3E — AC 3 Economy</option>
                            <option value="EC">EC — Executive Chair Car</option>
                            <option value="CC">CC — Chair Car</option>
                            <option value="SL">SL — Sleeper</option>
                            <option value="2S">2S — Second Sitting</option>
                          </select>
                        </div>
                        <div className="field">
                          <label htmlFor="foodPreference">FOOD PREFERENCE</label>
                          <select
                            id="foodPreference"
                            value={foodPref}
                            onChange={(e) => setFoodPref(e.target.value)}
                          >
                            <option value="none">No preference</option>
                            <option value="veg">Vegetarian</option>
                            <option value="jain">Jain meal (where available)</option>
                            <option value="nonveg">Non-vegetarian</option>
                            <option value="own">Carry own food</option>
                          </select>
                        </div>
                      </div>

                      <div className="swaprow">
                        <label className="check">
                          <input
                            type="checkbox"
                            checked={divyaang}
                            onChange={(e) => setDivyaang(e.target.checked)}
                          />{' '}
                          Divyaang concession
                        </label>
                        <button
                          type="button"
                          className="search search-sexy"
                          onClick={() => executeTrainSearch(fromInput, toInput)}
                        >
                          <span>Search trains</span>
                          <span className="search-arrow">→</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {platformOpen && (
                    <div id="platformCheckout" className="platform-checkout book-pane-anim">
                      <div className="checkout-head">
                        <div>
                          <b>Platform ticket checkout</b>
                          <small>Instant QR pass · ₹10 per person · Valid 2 hours</small>
                        </div>
                        <button
                          type="button"
                          className="checkout-close"
                          onClick={() => {
                            setPlatformOpen(false);
                            setBookingTab('ticket');
                          }}
                        >
                          ✕
                        </button>
                      </div>
                      <div className="platform-grid">
                        <div className="field">
                          <label htmlFor="platformStation">STATION</label>
                          <input
                            id="platformStation"
                            list="stationSuggestions"
                            value={platformStation}
                            onChange={(e) => setPlatformStation(e.target.value)}
                            placeholder="Station name or code"
                          />
                        </div>
                        <div className="field">
                          <label>PERSONS</label>
                          <div className="platform-stepper">
                            <button
                              type="button"
                              onClick={() =>
                                setPlatformQty((q) => String(Math.max(1, Number(q) - 1)))
                              }
                            >
                              −
                            </button>
                            <span>{platformQty}</span>
                            <button
                              type="button"
                              onClick={() =>
                                setPlatformQty((q) => String(Math.min(8, Number(q) + 1)))
                              }
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <div className="field">
                          <label>PAY VIA</label>
                          <div className="platform-pay-pills">
                            {['UPI', 'Card', 'e-Wallet'].map((m) => (
                              <button
                                key={m}
                                type="button"
                                className={platformPayment === m ? 'active' : ''}
                                onClick={() => setPlatformPayment(m)}
                              >
                                {m}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="platform-pay-row">
                        <span className="platform-total-text">
                          Total: <strong>{formatRupees((Number(platformQty) || 1) * 10)}</strong>
                        </span>
                        <button
                          type="button"
                          className="search search-sexy"
                          onClick={handleDemoPlatformPayment}
                        >
                          <span>Pay &amp; Issue QR</span>
                          <span className="search-arrow">→</span>
                        </button>
                      </div>
                      {platformReceipt ? (
                        <div className="instant-pass-card">
                          <div>
                            <b>✓ {platformReceipt.passId} · QR Platform Pass Issued</b>
                            <small>
                              {platformReceipt.qty}× at {platformReceipt.station} · Paid via{' '}
                              {platformReceipt.method}
                            </small>
                          </div>
                          <strong>{formatRupees(platformReceipt.amount)}</strong>
                        </div>
                      ) : (
                        <p className="checkout-note">
                          Instant QR platform pass valid for 2 hours from issue.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {searchResults && activeSearchQuery && (
                  <div className="bookcard" style={{ marginTop: '12px' }}>
                    <TrainResults
                      trains={searchResults}
                      query={activeSearchQuery}
                      onSelectTrainClass={(train, classInfo) =>
                        setBookingContext({ train, classInfo })
                      }
                      onResetSearch={() => {
                        setSearchResults(null);
                        setActiveSearchQuery(null);
                      }}
                    />
                  </div>
                )}
              </div>

              <LiveTrainCard onNotify={notify} />
            </div>

            {/* Row 2: Station train board beside PNR Status */}
            <div className="booking-row">
              <StationBoardCard onNotify={notify} />
              <PnrStatusCard
                key={lastBookedPnr}
                bookings={bookings}
                initialPnr={lastBookedPnr}
                onNotify={notify}
              />
            </div>

            <RouteExplorer
              onBookRoute={handleBookFromRoute}
              onBookWithSeat={handleBookWithSeat}
              onOpenMeals={(trainCtx) => {
                setMealTrainContext(trainCtx ?? null);
                setMealsOpen(true);
              }}
              hasFoodSelection={mealSelection.items.length > 0}
              onRemoveFood={() => {
                setMealSelection({ diet: 'none', items: [], notes: '' });
                notify('Food selection removed.');
              }}
            />

            <div className="foot">
              <span>IRCTC Rail Services Concept</span>
              <span>Designed for desktop + mobile</span>
            </div>
          </div>
        </section>
      </main>

      <MealsModal
        open={mealsOpen}
        onClose={() => setMealsOpen(false)}
        initialSelection={mealSelection}
        trainFoodContext={mealTrainContext}
        onSaveSelection={(sel) => {
          setMealSelection(sel);
          setMealsOpen(false);
        }}
        onBookMealOrder={(sel) => setMealSelection(sel)}
        onNotify={notify}
      />

      <ComplaintModal
        open={complaintOpen}
        onClose={() => setComplaintOpen(false)}
        onCreditWallet={handleUpdateWalletBalance}
        onNotify={notify}
      />

      <TravelUpdatesModal
        openTab={updatesModalTab}
        onSelectTab={(tab) => {
          setUpdatesModalTab(tab);
          setActiveUpdate(tab);
        }}
        onClose={() => setUpdatesModalTab(null)}
      />

      <UtilityServicesModal
        activeService={activeUtilityService}
        onSelectService={(svc) => setActiveUtilityService(svc)}
        onClose={() => setActiveUtilityService(null)}
        walletBalance={walletBalance}
        onUpdateWalletBalance={handleUpdateWalletBalance}
        walletTransactions={walletTransactions}
        loyaltyPoints={loyaltyPoints}
        onRedeemLoyaltyPoints={handleRedeemLoyaltyPoints}
        onNotify={notify}
      />

      {bookingContext && activeSearchQuery && (
        <div
          role="dialog"
          aria-modal="true"
          className="booking-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBookingContext(null);
          }}
        >
          <div className="booking-modal-sheet">
            <BookingFlow
              train={bookingContext.train}
              classInfo={bookingContext.classInfo}
              journeyDate={activeSearchQuery.date}
              quota={activeSearchQuery.quota}
              savedTravellers={savedTravellers}
              mealSelection={mealSelection}
              initialSeat={bookingContext.initialSeat ?? null}
              onChangeClass={(cls) =>
                setBookingContext((prev) =>
                  prev ? { ...prev, classInfo: cls, initialSeat: null } : prev
                )
              }
              onOpenMealModal={() => setMealsOpen(true)}
              onBack={() => setBookingContext(null)}
              onBookingComplete={handleBookingComplete}
              onOpenMyBookings={() => {
                setBookingContext(null);
                notify('Ticket saved. Check your PNR status in the PNR Status card!');
              }}
            />
          </div>
        </div>
      )}

      {myAccountOpen && loggedInUser && (
        <div role="dialog" aria-modal="true" className="booking-modal-backdrop" onClick={(e) => {
          if (e.target === e.currentTarget) setMyAccountOpen(false);
        }}>
          <div className="booking-modal" style={{ width: 'min(900px, 96vw)', maxHeight: '88vh', overflowY: 'auto', background: '#fff', borderRadius: 16, padding: 20 }}>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <p className="text-xs text-slate-500">SIGNED IN ACCOUNT</p>
                <h2 className="text-lg font-bold text-slate-900">{loggedInUser}</h2>
              </div>
              <button type="button" onClick={() => setMyAccountOpen(false)} className="px-3 py-2 rounded-lg border text-sm">Close</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
              <div className="rounded-lg bg-slate-50 p-3"><small className="text-slate-500">Bookings</small><div className="text-xl font-bold">{bookings.length}</div></div>
              <div className="rounded-lg bg-slate-50 p-3"><small className="text-slate-500">Saved travellers</small><div className="text-xl font-bold">{savedTravellers.length}</div></div>
              <div className="rounded-lg bg-slate-50 p-3"><small className="text-slate-500">e-Wallet balance</small><div className="text-xl font-bold">{formatRupees(walletBalance)}</div></div>
              <div className="rounded-lg bg-slate-50 p-3"><small className="text-slate-500">Loyalty points</small><div className="text-xl font-bold">{loyaltyPoints.toLocaleString('en-IN')}</div></div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <button type="button" className="search" onClick={() => { setMyAccountOpen(false); setActiveUtilityService('wallet'); }}>e-Wallet</button>
              <button type="button" className="search" onClick={() => { setMyAccountOpen(false); setActiveUtilityService('loyalty'); }}>Loyalty</button>
            </div>
            <h3 className="font-bold text-slate-900 mb-2">My Bookings</h3>
            {bookings.length === 0 ? (
              <p className="text-sm text-slate-500 rounded-lg bg-slate-50 p-4">No bookings saved on this browser yet.</p>
            ) : (
              <div className="space-y-2">
                {bookings.map((ticket) => (
                  <div key={ticket.pnr} className="border border-slate-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-sm text-slate-900">{ticket.trainNumber} · {ticket.trainName}</div>
                      <div className="text-xs text-slate-600">{ticket.fromName} ({ticket.fromCode}) → {ticket.toName} ({ticket.toCode}) · {ticket.journeyDate}</div>
                      <div className="text-xs text-slate-500">PNR: {ticket.pnr} · {ticket.classCode} · {ticket.passengers.length} passenger(s)</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">{formatRupees(ticket.totalPaid)}</div>
                      <span className="text-xs font-semibold text-emerald-700">{ticket.bookingStatus}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <h3 className="font-bold text-slate-900 mt-5 mb-2">Saved Travellers</h3>
            <div className="flex flex-wrap gap-2">
              {savedTravellers.map((traveller, index) => (
                <span key={index} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-700">{traveller.name}</span>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-4">This prototype shows bookings and profile data saved in this browser. It does not connect to or retrieve records from an actual IRCTC account.</p>
          </div>
        </div>
      )}

      {loginModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10040,
            background: 'rgba(16, 43, 70, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLoginModalOpen(false);
          }}
        >
          <div
            style={{
              width: 'min(380px, 100%)',
              background: '#fff',
              borderRadius: '14px',
              padding: '20px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <h3 style={{ margin: 0, fontSize: '16px', color: '#102b46' }}>IRCTC Sign In</h3>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                style={{ border: 0, background: 'none', fontSize: '18px', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>
            <div className="field" style={{ marginBottom: '10px' }}>
              <label htmlFor="irctcUserInput">USER ID OR MOBILE</label>
              <input
                id="irctcUserInput"
                value={userIdInput}
                onChange={(e) => setUserIdInput(e.target.value)}
                placeholder="Enter IRCTC username"
              />
            </div>
            <button
              type="button"
              className="search"
              style={{ width: '100%' }}
              onClick={() => {
                const name = userIdInput.trim() || 'Rail Traveller';
                setLoggedInUser(name);
                try { localStorage.setItem('irctc_demo_user', name); } catch { /* ignore */ }
                setLoginModalOpen(false);
                setMyAccountOpen(true);
                notify(`Signed in as ${name}`);
              }}
            >
              Continue →
            </button>
          </div>
        </div>
      )}

      <div className={`toast ${toastVisible ? 'show' : ''}`} id="toast">
        {toastText}
      </div>
    </>
  );
}
