import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  PawPrint,
  Plus,
  Printer,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { formatRupees, getStationName } from '../data/railData';
import {
  BerthPreference,
  BookingPassenger,
  ClassAvailability,
  Gender,
  MealPreference,
  MealSelection,
  QuotaCode,
  SavedTraveller,
  TicketRecord,
  Train,
} from '../types/rail';
import {
  calculateSeatSurcharge,
  isDynamicSeatPricingTrain,
  isSeniorCitizen,
  mapPrefToSeatCode,
  SeatCode,
} from '../utils/seatPricing';

export interface PreselectedSeatOption {
  coach: string;
  berthNumber: number;
  berthType: string;
  seatCode: SeatCode;
  passengerAge?: string;
}

interface BookingFlowProps {
  train: Train;
  classInfo: ClassAvailability;
  journeyDate: string;
  quota: QuotaCode;
  savedTravellers: SavedTraveller[];
  mealSelection: MealSelection;
  initialSeat?: PreselectedSeatOption | null;
  onChangeClass?: (cls: ClassAvailability) => void;
  onOpenMealModal: () => void;
  onBack: () => void;
  onBookingComplete: (ticket: TicketRecord) => void;
  onOpenMyBookings: () => void;
}

interface SeatCell {
  number: number;
  label: string;
  type: SeatCode;
  occupied: boolean;
}

export function buildCoachSeats(classCode: string, coachName: string): SeatCell[] {
  const isChairCar = classCode === 'CC' || classCode === 'EC' || classCode === '2S';
  const seed = coachName.charCodeAt(coachName.length - 1) + classCode.charCodeAt(0);

  if (isChairCar) {
    const seats: SeatCell[] = [];
    const perRow = classCode === 'EC' ? 4 : 5;
    for (let i = 1; i <= (classCode === 'EC' ? 16 : 20); i++) {
      const pos = (i - 1) % perRow;
      let type: SeatCode = 'MS';
      let label = 'Middle';
      if (pos === 0 || pos === perRow - 1) {
        type = 'WS';
        label = 'Window';
      } else if (pos === 2 || (classCode === 'EC' && (pos === 1 || pos === 2))) {
        type = 'AS';
        label = 'Aisle';
      }
      const occupied = (i * 7 + seed) % 6 === 0;
      seats.push({ number: i, label, type, occupied });
    }
    return seats;
  }

  const seats: SeatCell[] = [];
  const pattern: { type: SeatCode; label: string }[] =
    classCode === '2A'
      ? [
          { type: 'LB', label: 'Lower' },
          { type: 'UB', label: 'Upper' },
          { type: 'LB', label: 'Lower' },
          { type: 'UB', label: 'Upper' },
          { type: 'SL', label: 'Side Lower' },
          { type: 'SU', label: 'Side Upper' },
        ]
      : [
          { type: 'LB', label: 'Lower' },
          { type: 'MB', label: 'Middle' },
          { type: 'UB', label: 'Upper' },
          { type: 'LB', label: 'Lower' },
          { type: 'MB', label: 'Middle' },
          { type: 'UB', label: 'Upper' },
          { type: 'SL', label: 'Side Lower' },
          { type: 'SU', label: 'Side Upper' },
        ];

  for (let bay = 0; bay < 3; bay++) {
    for (let j = 0; j < pattern.length; j++) {
      const num = bay * pattern.length + j + 1;
      const occupied = (num * 11 + seed) % 5 === 0;
      seats.push({
        number: num,
        label: pattern[j].label,
        type: pattern[j].type,
        occupied,
      });
    }
  }
  return seats;
}

export function getCoachesForClass(classCode: string): string[] {
  switch (classCode) {
    case '1A':
      return ['H1'];
    case '2A':
      return ['A1', 'A2'];
    case '3A':
      return ['B1', 'B2', 'B3', 'B4'];
    case '3E':
      return ['M1', 'M2', 'M3'];
    case 'EC':
      return ['E1', 'E2'];
    case 'CC':
      return ['C1', 'C2', 'C3', 'C4'];
    case '2S':
      return ['D1', 'D2', 'D3'];
    default:
      return ['S1', 'S2', 'S3', 'S4'];
  }
}

function mapSeatCodeToBerthPref(code: SeatCode): BerthPreference {
  switch (code) {
    case 'LB':
      return 'Lower';
    case 'MB':
      return 'Middle';
    case 'UB':
      return 'Upper';
    case 'SL':
      return 'Side Lower';
    case 'SU':
      return 'Side Upper';
    case 'WS':
      return 'Window Seat';
    case 'AS':
      return 'Aisle Seat';
    default:
      return 'Middle';
  }
}

export const BookingFlow: React.FC<BookingFlowProps> = ({
  train,
  classInfo,
  journeyDate,
  quota,
  savedTravellers,
  mealSelection,
  initialSeat,
  onChangeClass,
  onOpenMealModal,
  onBack,
  onBookingComplete,
  onOpenMyBookings,
}) => {
  const coachList = useMemo(() => getCoachesForClass(classInfo.classCode), [classInfo.classCode]);
  const [selectedCoach, setSelectedCoach] = useState(
    initialSeat && coachList.includes(initialSeat.coach) ? initialSeat.coach : coachList[0]
  );
  const coachSeats = useMemo(
    () => buildCoachSeats(classInfo.classCode, selectedCoach),
    [classInfo.classCode, selectedCoach]
  );

  const isChairCar =
    classInfo.classCode === 'CC' ||
    classInfo.classCode === 'EC' ||
    classInfo.classCode === '2S';
  const hasDynamicSeatPricing = isDynamicSeatPricingTrain(train.category);

  const [passengers, setPassengers] = useState<BookingPassenger[]>([
    {
      id: 'p1',
      name: '',
      age: initialSeat?.passengerAge ?? '',
      gender: 'Male',
      berthPref: initialSeat
        ? mapSeatCodeToBerthPref(initialSeat.seatCode)
        : isChairCar
          ? 'Window Seat'
          : 'Lower',
      mealPref: 'Vegetarian',
    },
  ]);

  const [selectedSeats, setSelectedSeats] = useState<
    { coach: string; berthNumber: number; berthType: string; seatCode: SeatCode }[]
  >(
    initialSeat
      ? [
          {
            coach: initialSeat.coach,
            berthNumber: initialSeat.berthNumber,
            berthType: initialSeat.berthType,
            seatCode: initialSeat.seatCode,
          },
        ]
      : []
  );

  const [contactPhone, setContactPhone] = useState('+91 98765 43210');
  const [contactEmail, setContactEmail] = useState('passenger@railmail.in');
  const [autoUpgrade, setAutoUpgrade] = useState(true);
  const [travelInsurance, setTravelInsurance] = useState(true);

  // 1AC-only Pet Travel & Railway Law Document Verification state
  const petFileInputRef = useRef<HTMLInputElement | null>(null);
  const [travelWithPet, setTravelWithPet] = useState(false);
  const [petType, setPetType] = useState<'Dog' | 'Cat' | 'Small Pet'>('Dog');
  const [petNameBreed, setPetNameBreed] = useState('');
  const [petWeightKg, setPetWeightKg] = useState('12');
  const [petVetCertChecked, setPetVetCertChecked] = useState(false);
  const [petCoupeReqChecked, setPetCoupeReqChecked] = useState(false);
  const [petAttachedFileName, setPetAttachedFileName] = useState<string>('');
  const [petSubmittedDocket, setPetSubmittedDocket] = useState<{
    docketId: string;
    petType: string;
    petName: string;
    documentName: string;
    verificationEta: string;
  } | null>(null);

  const [paymentTab, setPaymentTab] = useState<'upi' | 'card' | 'wallet'>('upi');
  const [includeFoodCost, setIncludeFoodCost] = useState(true);
  const [upiId, setUpiId] = useState('traveler@okicici');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8910');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [confirmedTicket, setConfirmedTicket] = useState<TicketRecord | null>(null);

  const firstAcClass = useMemo(
    () => train.classes.find((c) => c.classCode === '1A') ?? null,
    [train.classes]
  );
  const isFirstAcSelected = classInfo.classCode === '1A';

  const toggleSeatSelection = (seat: SeatCell) => {
    if (seat.occupied) return;
    setSelectedSeats((prev) => {
      const exists = prev.find(
        (s) => s.coach === selectedCoach && s.berthNumber === seat.number
      );
      if (exists) {
        return prev.filter(
          (s) => !(s.coach === selectedCoach && s.berthNumber === seat.number)
        );
      }
      const nextEntry = {
        coach: selectedCoach,
        berthNumber: seat.number,
        berthType: seat.label,
        seatCode: seat.type,
      };
      if (prev.length >= passengers.length) {
        return [...prev.slice(1), nextEntry];
      }
      return [...prev, nextEntry];
    });
  };

  const addPassenger = () => {
    if (passengers.length >= 6) return;
    setPassengers((prev) => [
      ...prev,
      {
        id: `p_${Date.now()}`,
        name: '',
        age: '',
        gender: 'Male',
        berthPref: isChairCar ? 'Window Seat' : 'No Preference',
        mealPref: 'Vegetarian',
      },
    ]);
  };

  const removePassenger = (id: string) => {
    if (passengers.length <= 1) return;
    setPassengers((prev) => prev.filter((p) => p.id !== id));
    setSelectedSeats((prev) => prev.slice(0, Math.max(0, passengers.length - 1)));
  };

  const updatePassenger = (id: string, patch: Partial<BookingPassenger>) => {
    setPassengers((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const applySavedTraveller = (traveller: SavedTraveller) => {
    const emptyIdx = passengers.findIndex((p) => !p.name.trim());
    if (emptyIdx !== -1) {
      updatePassenger(passengers[emptyIdx].id, {
        name: traveller.name,
        age: String(traveller.age),
        gender: traveller.gender,
        berthPref: traveller.berthPref,
        mealPref: traveller.mealPref,
      });
      return;
    }
    if (passengers.length >= 6) return;
    setPassengers((prev) => [
      ...prev,
      {
        id: `p_${Date.now()}_${traveller.id}`,
        name: traveller.name,
        age: String(traveller.age),
        gender: traveller.gender,
        berthPref: traveller.berthPref,
        mealPref: traveller.mealPref,
      },
    ]);
  };

  // Dynamic seat/berth surcharges per passenger (₹0 extra for 60+ age)
  const passengerSeatCharges = passengers.map((p, idx) => {
    const assigned = selectedSeats[idx];
    const code = assigned ? assigned.seatCode : mapPrefToSeatCode(p.berthPref, isChairCar);
    return calculateSeatSurcharge(train.category, code, p.age);
  });

  const seatChargeTotal = passengerSeatCharges.reduce((sum, item) => sum + item.surcharge, 0);
  const seniorWaiverCount = passengerSeatCharges.filter((item) => item.waivedForSenior).length;

  const passengerCount = passengers.length;
  const baseTotal = classInfo.baseFare * passengerCount;
  const reservationCharge = (classInfo.classCode === '1A' ? 60 : 40) * passengerCount;
  const gstAmount =
    classInfo.classCode === 'SL' || classInfo.classCode === '2S'
      ? 0
      : Math.round((baseTotal + reservationCharge + seatChargeTotal) * 0.05);
  const insuranceTotal = travelInsurance ? Math.round(passengerCount * 1) : 0;
  const gatewayFee = paymentTab === 'upi' ? 0 : 18;
  const foodCost = mealSelection.items.length > 0 ? (mealSelection.totalPaid ?? 0) : 0;
  const payableFoodCost = includeFoodCost ? foodCost : 0;
  const grandTotal =
    baseTotal + seatChargeTotal + reservationCharge + gstAmount + insuranceTotal + gatewayFee + payableFoodCost;

  const previewAgeForCoach =
    passengers[Math.min(selectedSeats.length, passengers.length - 1)]?.age ?? passengers[0]?.age;

  const handleConfirmAndPay = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.name.trim()) {
        setErrorMsg(`Please enter full name for Passenger ${i + 1}.`);
        return;
      }
      const ageNum = Number(p.age);
      if (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120) {
        setErrorMsg(`Please enter a valid age (1–120) for ${p.name || `Passenger ${i + 1}`}.`);
        return;
      }
    }

    if (!contactPhone.trim() || !contactEmail.includes('@')) {
      setErrorMsg('Please provide a valid mobile number and email for e-ticket delivery.');
      return;
    }

    if (paymentTab === 'upi' && !upiId.includes('@')) {
      setErrorMsg('Please enter a valid UPI ID (e.g. name@bank).');
      return;
    }

    setIsPaying(true);

    setTimeout(() => {
      const pnrDigits = String(Math.floor(4000000000 + Math.random() * 5999999999));
      const availablePool = coachSeats.filter((s) => !s.occupied);

      const ticketPassengers = passengers.map((p, idx) => {
        const chosenSeat = selectedSeats[idx];
        const fallbackSeat = availablePool[idx % Math.max(1, availablePool.length)];
        const finalCoach = chosenSeat ? chosenSeat.coach : selectedCoach;
        const finalNum = chosenSeat
          ? chosenSeat.berthNumber
          : fallbackSeat
            ? fallbackSeat.number
            : 12 + idx;
        const finalType = chosenSeat
          ? chosenSeat.berthType
          : p.berthPref !== 'No Preference'
            ? p.berthPref
            : fallbackSeat?.label ?? 'Confirmed';

        const statusCode =
          classInfo.statusType === 'WAITLIST'
            ? `RAC / ${finalCoach} / ${finalNum}`
            : `CNF / ${finalCoach} / ${finalNum} / ${finalType.slice(0, 2).toUpperCase()}`;

        return {
          name: p.name.trim(),
          age: Number(p.age),
          gender: p.gender,
          bookingStatus: statusCode,
          currentStatus: statusCode,
          coach: finalCoach,
          berth: `${finalNum} (${finalType})`,
          mealPref: p.mealPref,
        };
      });

      const newTicket: TicketRecord = {
        pnr: pnrDigits,
        trainNumber: train.number,
        trainName: train.name,
        trainCategory: train.category,
        fromCode: train.fromCode,
        fromName: getStationName(train.fromCode),
        toCode: train.toCode,
        toName: getStationName(train.toCode),
        journeyDate,
        departureTime: train.departureTime,
        arrivalTime: train.arrivalTime,
        dayOffset: train.dayOffset,
        durationLabel: train.durationLabel,
        classCode: classInfo.classCode,
        quota,
        bookingStatus: classInfo.statusType === 'WAITLIST' ? 'RAC' : 'CONFIRMED',
        chartPrepared: false,
        bookedAt: '2026-12-11 IST',
        totalPaid: grandTotal,
        paymentMethod:
          paymentTab === 'upi'
            ? `UPI (${upiId})`
            : paymentTab === 'card'
              ? 'Card ending 8910'
              : 'IRCTC eWallet',
        contactPhone,
        contactEmail,
        autoUpgradeOpted: autoUpgrade,
        petDocket: isFirstAcSelected && travelWithPet && petSubmittedDocket ? petSubmittedDocket : undefined,
        passengers: ticketPassengers,
      };

      setIsPaying(false);
      setConfirmedTicket(newTicket);
      onBookingComplete(newTicket);
    }, 800);
  };

  if (confirmedTicket) {
    return (
      <section className="max-w-[880px] mx-auto px-2 sm:px-4 py-4">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="bg-[#1B365D] text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs text-white/75">Electronic Reservation Slip (ERS)</p>
                <h2 className="text-lg font-bold tracking-tight">
                  Ticket {confirmedTicket.bookingStatus === 'CONFIRMED' ? 'Confirmed' : 'Booked (RAC)'}
                </h2>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-white/75">10-Digit PNR Number</p>
              <p className="font-mono text-2xl font-bold tracking-wider tabular-nums">
                {confirmedTicket.pnr}
              </p>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">Train</p>
                <p className="text-sm font-semibold text-slate-900 mt-0.5">
                  <span className="font-mono text-[#1B365D]">{confirmedTicket.trainNumber}</span>{' '}
                  {confirmedTicket.trainName}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Class {confirmedTicket.classCode} · Quota {confirmedTicket.quota}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Departure</p>
                <p className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                  {confirmedTicket.departureTime} · {confirmedTicket.fromCode}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {confirmedTicket.fromName} · {confirmedTicket.journeyDate}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Arrival</p>
                <p className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                  {confirmedTicket.arrivalTime} · {confirmedTicket.toCode}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {confirmedTicket.toName} · {confirmedTicket.durationLabel}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2 px-3 font-medium">#</th>
                    <th className="py-2 px-3 font-medium">Passenger</th>
                    <th className="py-2 px-3 font-medium">Age / Sex</th>
                    <th className="py-2 px-3 font-medium">Coach / Seat</th>
                    <th className="py-2 px-3 font-medium">Meal</th>
                    <th className="py-2 px-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {confirmedTicket.passengers.map((p, idx) => (
                    <tr key={idx}>
                      <td className="py-2 px-3 font-mono text-xs text-slate-500 tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-2 px-3 font-medium text-slate-900">{p.name}</td>
                      <td className="py-2 px-3 text-slate-600 tabular-nums">
                        {p.age} · {p.gender.charAt(0)}
                      </td>
                      <td className="py-2 px-3 font-mono text-xs font-semibold text-[#1B365D]">
                        {p.coach} · {p.berth}
                      </td>
                      <td className="py-2 px-3 text-xs text-slate-600">{p.mealPref}</td>
                      <td className="py-2 px-3 text-right font-mono text-xs font-semibold text-[#16A34A]">
                        {p.currentStatus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium">
                {confirmedTicket.autoUpgradeOpted
                  ? '✓ Auto-Upgradation Active: Will auto-upgrade at ₹0 extra if higher-class seats are empty at charting.'
                  : 'Auto-Upgradation: Not opted'}
              </div>
              {confirmedTicket.petDocket && (
                <div className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 font-medium">
                  🐾 1AC Pet Docket {confirmedTicket.petDocket.docketId} ({confirmedTicket.petDocket.petType} ·{' '}
                  {confirmedTicket.petDocket.petName}) · {confirmedTicket.petDocket.verificationEta}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200 no-print">
              <div className="text-xs text-slate-600">
                Total Paid:{' '}
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {formatRupees(confirmedTicket.totalPaid)}
                </span>{' '}
                via {confirmedTicket.paymentMethod}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print E-Ticket
                </button>
                <button
                  type="button"
                  onClick={onOpenMyBookings}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1B365D] rounded-lg hover:bg-[#142947] cursor-pointer"
                >
                  View in My Bookings
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1160px] mx-auto px-1 sm:px-2 py-2">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-gradient-to-r from-[#102b46] to-[#1a4369] text-white px-4 py-3 rounded-xl shadow-md">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-white/95 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-mono tabular-nums">
          <span className="font-bold text-[#ffd089]">{train.number}</span>
          <span className="font-sans font-semibold text-white">{train.name}</span>
          <span className="text-white/75">
            · {train.fromCode} ({train.departureTime}) → {train.toCode} ({train.arrivalTime})
          </span>
          <span className="text-[#86efac] font-semibold">
            · {journeyDate} · {classInfo.classCode}
          </span>
        </div>
      </div>

      <form onSubmit={handleConfirmAndPay} className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-8 space-y-4">
          {/* 01. Interactive Coach & Seat Map */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  01. Select Coach &amp; Seat ({classInfo.className})
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {hasDynamicSeatPricing
                    ? isChairCar
                      ? 'Window +₹120 · Aisle +₹40 · Middle ₹0 · Zero extra cost for age 60+'
                      : 'Lower +₹250 · Side Lower +₹220 · Middle +₹120 · Upper ₹0 · Zero extra cost for age 60+'
                    : `Tap up to ${passengers.length} available ${isChairCar ? 'seats' : 'berths'}.`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {onChangeClass && train.classes.length > 1 && (
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {train.classes.map((cls) => (
                      <button
                        key={cls.classCode}
                        type="button"
                        onClick={() => {
                          if (cls.classCode === classInfo.classCode) return;
                          const nextIsChair =
                            cls.classCode === 'CC' || cls.classCode === 'EC' || cls.classCode === '2S';
                          setSelectedCoach(getCoachesForClass(cls.classCode)[0]);
                          setSelectedSeats([]);
                          setPassengers((prev) =>
                            prev.map((p) => ({
                              ...p,
                              berthPref: nextIsChair ? 'Window Seat' : 'Lower',
                            }))
                          );
                          onChangeClass(cls);
                        }}
                        className={`px-2 py-1 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                          classInfo.classCode === cls.classCode
                            ? 'bg-[#102b46] text-white'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {cls.classCode}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {coachList.map((coach) => (
                    <button
                      key={coach}
                      type="button"
                      onClick={() => setSelectedCoach(coach)}
                      className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                        selectedCoach === coach
                          ? 'bg-white text-[#1B365D] shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {coach}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#F7F8FA] border border-slate-200 rounded-lg p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs text-slate-600">
                <span className="font-mono font-semibold text-[#1B365D]">
                  Coach {selectedCoach} {isSeniorCitizen(previewAgeForCoach) ? '· 60+ Waiver Active (₹0 extra)' : ''}
                </span>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded border border-emerald-500 bg-white inline-block" />
                    Available
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded bg-[#1B365D] inline-block" />
                    Selected
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded bg-slate-200 inline-block" />
                    Booked
                  </span>
                </div>
              </div>

              <div className={`grid gap-1.5 ${isChairCar ? 'grid-cols-3 sm:grid-cols-5' : 'grid-cols-3 sm:grid-cols-6'}`}>
                {coachSeats.map((seat) => {
                  const isChosen = selectedSeats.some(
                    (s) => s.coach === selectedCoach && s.berthNumber === seat.number
                  );
                  const charge = calculateSeatSurcharge(
                    train.category,
                    seat.type,
                    previewAgeForCoach
                  );

                  return (
                    <button
                      key={seat.number}
                      type="button"
                      disabled={seat.occupied}
                      onClick={() => toggleSeatSelection(seat)}
                      className={`py-1.5 px-1 rounded-lg border text-center transition-all duration-150 ${
                        seat.occupied
                          ? 'bg-slate-200/80 border-slate-200 text-slate-400 cursor-not-allowed'
                          : isChosen
                            ? 'bg-[#102b46] border-[#102b46] text-white shadow-sm -translate-y-0.5 cursor-pointer'
                            : 'bg-white border-emerald-400 text-slate-900 hover:bg-emerald-50 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer'
                      }`}
                    >
                      <div className="font-mono text-xs font-bold tabular-nums leading-tight">
                        {seat.number} · {seat.type}
                      </div>
                      {hasDynamicSeatPricing && !seat.occupied && (
                        <div
                          className={`text-[10px] font-mono tabular-nums mt-0.5 ${
                            isChosen
                              ? 'text-amber-200'
                              : charge.waivedForSenior
                                ? 'text-emerald-700 font-semibold'
                                : charge.surcharge > 0
                                  ? 'text-[#D94E1F] font-semibold'
                                  : 'text-slate-500'
                          }`}
                        >
                          {charge.waivedForSenior
                            ? '₹0 (60+)'
                            : charge.surcharge > 0
                              ? `+₹${charge.surcharge}`
                              : 'Base'}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedSeats.length > 0 && (
                <p className="mt-2.5 text-xs font-medium text-[#1B365D]">
                  Selected:{' '}
                  {selectedSeats
                    .map((s) => `${s.coach}-${s.berthNumber} (${s.berthType})`)
                    .join(', ')}
                </p>
              )}
            </div>
          </div>

          {/* 02. Passenger Details */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  02. Passengers ({passengers.length}/6)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Passengers aged 60+ pay ₹0 extra for Lower, Middle, or Window seats.
                </p>
              </div>
              {passengers.length < 6 && (
                <button
                  type="button"
                  onClick={addPassenger}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#1B365D] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Passenger
                </button>
              )}
            </div>

            {savedTravellers.length > 0 && (
              <div className="bg-[#F7F8FA] border border-slate-200 rounded-lg p-2.5 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 mr-1">
                  <UserPlus className="w-3.5 h-3.5" />
                  Quick Fill:
                </span>
                {savedTravellers.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => applySavedTraveller(t)}
                    className="px-2 py-1 text-xs font-medium bg-white border border-slate-300 hover:border-[#1B365D] text-slate-800 rounded-md transition-colors cursor-pointer"
                  >
                    + {t.name} ({t.age})
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-2.5">
              {passengers.map((passenger, idx) => {
                const seatInfo = passengerSeatCharges[idx];
                return (
                  <div
                    key={passenger.id}
                    className="p-3 rounded-lg border border-slate-200 bg-white space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-700">
                        Passenger {idx + 1}
                        {selectedSeats[idx] && (
                          <span className="ml-2 font-mono text-[#1B365D]">
                            · {selectedSeats[idx].coach}/{selectedSeats[idx].berthNumber} ({selectedSeats[idx].berthType})
                          </span>
                        )}
                        {hasDynamicSeatPricing && seatInfo && (
                          <span
                            className={`ml-2 font-mono text-[11px] ${
                              seatInfo.waivedForSenior
                                ? 'text-emerald-700'
                                : seatInfo.surcharge > 0
                                  ? 'text-[#D94E1F]'
                                  : 'text-slate-500'
                            }`}
                          >
                            · {seatInfo.reason}
                          </span>
                        )}
                      </span>
                      {passengers.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePassenger(passenger.id)}
                          className="inline-flex items-center gap-1 text-xs text-rose-600 hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      <div className="sm:col-span-4">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                          FULL NAME
                        </label>
                        <input
                          type="text"
                          required
                          value={passenger.name}
                          onChange={(e) =>
                            updatePassenger(passenger.id, { name: e.target.value })
                          }
                          placeholder="As on Govt ID"
                          className="w-full h-9 px-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#1B365D]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                          AGE
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={120}
                          required
                          value={passenger.age}
                          onChange={(e) =>
                            updatePassenger(passenger.id, { age: e.target.value })
                          }
                          placeholder="28"
                          className="w-full h-9 px-2.5 rounded-lg border border-slate-300 text-xs font-mono tabular-nums focus:outline-none focus:border-[#1B365D]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                          GENDER
                        </label>
                        <select
                          value={passenger.gender}
                          onChange={(e) =>
                            updatePassenger(passenger.id, {
                              gender: e.target.value as Gender,
                            })
                          }
                          className="w-full h-9 px-2 rounded-lg border border-slate-300 text-xs bg-white"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                          SEAT / BERTH
                        </label>
                        <select
                          value={passenger.berthPref}
                          onChange={(e) =>
                            updatePassenger(passenger.id, {
                              berthPref: e.target.value as BerthPreference,
                            })
                          }
                          className="w-full h-9 px-2 rounded-lg border border-slate-300 text-xs bg-white"
                        >
                          <option value="No Preference">Auto</option>
                          {isChairCar ? (
                            <>
                              <option value="Window Seat">Window (+₹120)</option>
                              <option value="Aisle Seat">Aisle (+₹40)</option>
                              <option value="Middle">Middle (₹0)</option>
                            </>
                          ) : (
                            <>
                              <option value="Lower">Lower (+₹250)</option>
                              <option value="Side Lower">Side Lower (+₹220)</option>
                              <option value="Middle">Middle (+₹120)</option>
                              <option value="Upper">Upper (₹0)</option>
                              <option value="Side Upper">Side Upper (₹0)</option>
                            </>
                          )}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                          MEAL
                        </label>
                        <select
                          value={passenger.mealPref}
                          onChange={(e) =>
                            updatePassenger(passenger.id, {
                              mealPref: e.target.value as MealPreference,
                            })
                          }
                          className="w-full h-9 px-2 rounded-lg border border-slate-300 text-xs bg-white"
                        >
                          <option value="Vegetarian">Veg</option>
                          <option value="Non-Vegetarian">Non-Veg</option>
                          <option value="Jain Meal">Jain</option>
                          <option value="No Meal">None</option>
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2.5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Mobile Number (SMS E-Ticket)
                </label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Email Address (PDF ERS)
                </label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-4">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoUpgrade}
                    onChange={(e) => setAutoUpgrade(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-slate-300 text-[#1B365D]"
                  />
                  Auto-Upgradation (Empty higher-class seats upgraded free)
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={travelInsurance}
                    onChange={(e) => setTravelInsurance(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-slate-300 text-[#1B365D]"
                  />
                  Travel Insurance (₹0.45)
                </label>
              </div>

              <button
                type="button"
                onClick={onOpenMealModal}
                className="text-xs font-semibold text-[#1B365D] hover:underline cursor-pointer"
              >
                {mealSelection.items.length > 0
                  ? `Pantry Basket: ${mealSelection.items.length} item${mealSelection.items.length > 1 ? 's' : ''} (Edit)`
                  : 'Customize Onboard Meal Basket'}
              </button>
            </div>

            {autoUpgrade && (
              <div className="p-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200 flex items-start gap-2 text-xs text-emerald-900">
                <Sparkles className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Auto-Upgradation Guarantee:</span>{' '}
                  {isFirstAcSelected || classInfo.classCode === 'EC'
                    ? 'You have selected the top tier class on this rake.'
                    : 'If seats in the next higher class remain empty at final chart preparation, your seat will automatically be upgraded at ₹0 extra fare.'}
                </div>
              </div>
            )}
          </div>

          {/* 03. Separate Pets Section (1AC Only) with Railway Law Document Submission */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PawPrint className="w-4 h-4 text-[#102b46]" />
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    03. Pet Travel &amp; Document Submission (1AC Only)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Allowed exclusively in First AC (1A) Coupe/Cabin as per Indian Railways Pet Carriage Law · Verification takes 24 hrs
                  </p>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap self-start sm:self-auto ${
                  isFirstAcSelected
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                {isFirstAcSelected ? '1A First AC Active' : '1AC (1A) Required'}
              </span>
            </div>

            {!isFirstAcSelected ? (
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-700 leading-relaxed">
                  Under Indian Railways law, dogs and companion pets are permitted inside passenger coaches{' '}
                  <span className="font-semibold text-slate-900">only in 1AC (First AC)</span> with valid veterinary &amp; vaccination documents submitted for{' '}
                  <span className="font-semibold text-slate-900">24-hour verification</span>.
                </p>
                {firstAcClass && onChangeClass ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCoach(getCoachesForClass('1A')[0]);
                      setSelectedSeats([]);
                      onChangeClass(firstAcClass);
                      setTravelWithPet(true);
                    }}
                    className="px-3.5 py-2 rounded-lg bg-[#102b46] hover:bg-[#183d63] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    Switch to 1A First AC →
                  </button>
                ) : (
                  <span className="text-[11px] font-semibold text-slate-500 whitespace-nowrap">
                    1AC not offered on this train
                  </span>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={travelWithPet}
                    onChange={(e) => setTravelWithPet(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#102b46]"
                  />
                  Include Pet in 1AC Coupe / Cabin (Subject to 24-Hour Document Verification)
                </label>

                {travelWithPet && (
                  <div className="p-3.5 rounded-xl bg-[#f7fafc] border border-slate-200 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                          PET TYPE
                        </label>
                        <select
                          value={petType}
                          onChange={(e) =>
                            setPetType(e.target.value as 'Dog' | 'Cat' | 'Small Pet')
                          }
                          className="w-full h-9 px-2.5 rounded-lg border border-slate-300 text-xs bg-white"
                        >
                          <option value="Dog">Dog (1AC Coupe)</option>
                          <option value="Cat">Cat (Carrier Basket)</option>
                          <option value="Small Pet">Small Domestic Pet</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                          PET NAME &amp; BREED
                        </label>
                        <input
                          type="text"
                          value={petNameBreed}
                          onChange={(e) => setPetNameBreed(e.target.value)}
                          placeholder="e.g. Bruno · Labrador"
                          className="w-full h-9 px-2.5 rounded-lg border border-slate-300 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                          APPROX. WEIGHT (KG)
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={60}
                          value={petWeightKg}
                          onChange={(e) => setPetWeightKg(e.target.value)}
                          className="w-full h-9 px-2.5 rounded-lg border border-slate-300 text-xs font-mono bg-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Mandatory Railway Law Documents
                      </p>
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={petVetCertChecked}
                          onChange={(e) => setPetVetCertChecked(e.target.checked)}
                          className="mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-[#102b46]"
                        />
                        <span>
                          Valid Anti-Rabies &amp; Vaccination Certificate + Veterinary Fitness-to-Travel Certificate (issued within 24–48 hrs)
                        </span>
                      </label>
                      <label className="flex items-start gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={petCoupeReqChecked}
                          onChange={(e) => setPetCoupeReqChecked(e.target.checked)}
                          className="mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-[#102b46]"
                        />
                        <span>
                          1AC Exclusive 2-Berth Coupe / 4-Berth Cabin Request &amp; Owner Government Photo ID
                        </span>
                      </label>
                    </div>

                    <input
                      ref={petFileInputRef}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setPetAttachedFileName(file.name);
                          setErrorMsg(null);
                        }
                      }}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => petFileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5 text-[#102b46]" />
                          {petAttachedFileName
                            ? `File: ${petAttachedFileName}`
                            : 'Attach Vet & ID PDF/Image'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!petVetCertChecked || !petCoupeReqChecked) {
                              setErrorMsg(
                                'Confirm both mandatory Indian Railways Pet Law document declarations before submitting.'
                              );
                              return;
                            }
                            setErrorMsg(null);
                            const docketId = `PET-${Math.floor(100000 + Math.random() * 899999)}`;
                            setPetSubmittedDocket({
                              docketId,
                              petType,
                              petName: petNameBreed.trim() || `${petType} (${petWeightKg} kg)`,
                              documentName:
                                petAttachedFileName || 'Vet-Vaccination-Fitness-Dossier.pdf',
                              verificationEta: 'Verification will take 24 hrs',
                            });
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#102b46] hover:bg-[#183d63] text-white text-xs font-bold shadow-sm cursor-pointer transition-colors"
                        >
                          <FileCheck2 className="w-3.5 h-3.5 text-[#ffd089]" />
                          Submit Pet Documents (Railway Law)
                        </button>
                      </div>

                      <span className="text-[11px] font-semibold text-amber-800">
                        ⏱ Document verification will take 24 hrs
                      </span>
                    </div>

                    {petSubmittedDocket && (
                      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                        <span className="font-bold">
                          ✓ {petSubmittedDocket.docketId} Submitted:
                        </span>{' '}
                        {petSubmittedDocket.documentName} received for {petSubmittedDocket.petName}.{' '}
                        <span className="font-semibold">
                          Verification will take 24 hours
                        </span>{' '}
                        via Chief Reservation Supervisor &amp; Parcel Office prior to 1AC coupe allotment.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 04. Payment Method & Booking Gateway */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <h2 className="text-base font-bold text-slate-900">04. Payment &amp; Booking Gateway</h2>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentTab('upi')}
                className={`p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                  paymentTab === 'upi'
                    ? 'border-[#102b46] bg-[#f2f7fc] shadow-sm -translate-y-0.5'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <Smartphone className="w-4 h-4 text-[#1B365D]" />
                <div className="mt-1 text-xs font-semibold text-slate-900">UPI / QR</div>
                <div className="text-[11px] text-[#16A34A] font-medium">₹0 Fee</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentTab('card')}
                className={`p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                  paymentTab === 'card'
                    ? 'border-[#102b46] bg-[#f2f7fc] shadow-sm -translate-y-0.5'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <CreditCard className="w-4 h-4 text-[#1B365D]" />
                <div className="mt-1 text-xs font-semibold text-slate-900">Cards</div>
                <div className="text-[11px] text-slate-500">₹18 PG fee</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentTab('wallet')}
                className={`p-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                  paymentTab === 'wallet'
                    ? 'border-[#102b46] bg-[#f2f7fc] shadow-sm -translate-y-0.5'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                }`}
              >
                <Wallet className="w-4 h-4 text-[#1B365D]" />
                <div className="mt-1 text-xs font-semibold text-slate-900">eWallet</div>
                <div className="text-[11px] text-slate-500">Instant</div>
              </button>
            </div>

            {paymentTab === 'upi' && (
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  UPI ID (GPay, PhonePe, BHIM, Paytm)
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@okicici"
                  className="w-full sm:w-72 h-9 px-2.5 rounded-lg border border-slate-300 text-xs font-mono"
                />
              </div>
            )}

            {paymentTab === 'card' && (
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Saved Card
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full sm:w-72 h-9 px-2.5 rounded-lg border border-slate-300 text-xs font-mono"
                />
              </div>
            )}

            {paymentTab === 'wallet' && (
              <p className="text-xs text-slate-600">
                IRCTC iMudra / eWallet linked to {contactPhone} · Available balance ₹14,500.
              </p>
            )}

            {foodCost > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Food &amp; Catering Charges</p>
                    <p className="text-[11px] text-slate-600">{mealSelection.items.length} selected pantry item{mealSelection.items.length === 1 ? '' : 's'}</p>
                  </div>
                  <span className="font-mono text-sm font-bold text-slate-900">{formatRupees(foodCost)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-amber-200 pt-2">
                  <span className="text-xs text-slate-700">{includeFoodCost ? 'Included in payment' : 'Excluded from payment'}</span>
                  <button type="button" onClick={() => setIncludeFoodCost((value) => !value)} className="text-xs font-bold text-[#1B365D] hover:underline">
                    {includeFoodCost ? 'Remove food cost' : 'Add food cost'}
                  </button>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700">Food payable</span>
                  <span className="font-mono text-slate-900">{formatRupees(payableFoodCost)}</span>
                </div>
              </div>
            )}

            {/* Read-Only Railway Luggage Weight Guideline (No Collection Site / No Button) */}
            <div className="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102b46]">
                  <Scale className="w-3.5 h-3.5 text-[#D94E1F]" />
                  Railway Luggage Weight &amp; Excess Charge Guideline
                </span>
                <span className="text-[10px] font-semibold text-slate-500">
                  Advisory Only · Station Check
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px]">
                {[
                  { cls: '1A', limit: '70 kg free', extra: '+15 kg margin' },
                  { cls: '2A', limit: '50 kg free', extra: '+10 kg margin' },
                  { cls: '3A / 3E / CC / EC / SL', limit: '40 kg free', extra: '+10 kg margin' },
                  { cls: '2S', limit: '35 kg free', extra: '+10 kg margin' },
                ].map((row) => {
                  const isCurrent = row.cls.split(' / ').includes(classInfo.classCode);
                  return (
                    <div
                      key={row.cls}
                      className={`p-2 rounded-lg border ${
                        isCurrent
                          ? 'bg-white border-[#102b46] text-[#102b46]'
                          : 'bg-white/70 border-slate-200 text-slate-700'
                      }`}
                    >
                      <div className="font-mono font-bold text-[10.5px]">{row.cls}</div>
                      <div className="font-semibold">{row.limit}</div>
                      <div className="text-[10px] text-slate-500">{row.extra}</div>
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Luggage exceeding the free allowance per passenger is charged extra according to Indian Railways tariff and must be declared at the Station Parcel/Luggage Office before boarding (undeclared excess weight onboard attracts up to 6× scale penalty). No luggage fee is collected on this booking gateway.
              </p>
            </div>
          </div>
        </div>

        {/* Right Fare Summary Column */}
        <aside className="lg:col-span-4 lg:sticky lg:top-4 bg-white border border-slate-200 rounded-xl p-4 space-y-3">
          <div className="pb-2.5 border-b border-slate-200">
            <p className="text-[11px] font-semibold text-slate-500">Journey Summary</p>
            <h3 className="text-sm font-bold text-slate-900 mt-0.5">
              <span className="font-mono text-[#1B365D]">{train.number}</span> {train.name}
            </h3>
            <p className="font-mono text-xs text-slate-600 mt-0.5 tabular-nums">
              {train.departureTime} {train.fromCode} → {train.arrivalTime} {train.toCode}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {journeyDate} · {classInfo.classCode} ({classInfo.className}) · {classInfo.statusLabel}
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span>Base Fare ({passengerCount} × {formatRupees(classInfo.baseFare)})</span>
              <span className="font-mono tabular-nums text-slate-900">{formatRupees(baseTotal)}</span>
            </div>
            {hasDynamicSeatPricing && (
              <div className="flex items-center justify-between text-slate-600">
                <span>
                  Seat / Berth Choice{' '}
                  {seniorWaiverCount > 0 ? '(60+ Free)' : ''}
                </span>
                <span
                  className={`font-mono tabular-nums font-semibold ${
                    seniorWaiverCount > 0 && seatChargeTotal === 0
                      ? 'text-emerald-700'
                      : 'text-slate-900'
                  }`}
                >
                  {seatChargeTotal === 0 ? '₹0' : `+${formatRupees(seatChargeTotal)}`}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between text-slate-600">
              <span>Reservation &amp; Superfast</span>
              <span className="font-mono tabular-nums text-slate-900">
                {formatRupees(reservationCharge)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>GST (5% AC Classes)</span>
              <span className="font-mono tabular-nums text-slate-900">{formatRupees(gstAmount)}</span>
            </div>
            {foodCost > 0 && (
              <div className="flex items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-slate-700">
                <div className="min-w-0">
                  <span className="font-semibold">Food cost</span>
                  <span className="block text-[10px] text-slate-500">{mealSelection.items.length} pantry item{mealSelection.items.length === 1 ? '' : 's'} · shown separately</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`font-mono tabular-nums font-semibold ${includeFoodCost ? 'text-slate-900' : 'text-slate-400 line-through'}`}>{formatRupees(foodCost)}</span>
                  <button type="button" onClick={() => setIncludeFoodCost((value) => !value)} className="text-[11px] font-semibold text-[#1B365D] hover:underline">
                    {includeFoodCost ? 'Remove' : 'Add back'}
                  </button>
                </div>
              </div>
            )}
            {travelInsurance && (
              <div className="flex items-center justify-between text-slate-600">
                <span>Travel Insurance</span>
                <span className="font-mono tabular-nums text-slate-900">
                  {formatRupees(insuranceTotal)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between text-slate-600">
              <span>Convenience Fee</span>
              <span className="font-mono tabular-nums text-slate-900">
                {gatewayFee === 0 ? '₹0 (UPI)' : formatRupees(gatewayFee)}
              </span>
            </div>

            <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between">
              <span className="font-bold text-slate-900">Total Payable</span>
              <span className="font-mono text-lg font-bold text-[#1B365D] tabular-nums">
                {formatRupees(grandTotal)}
              </span>
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700"
            >
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={isPaying}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-[#f38126] to-[#d94e1f] hover:from-[#eb7317] hover:to-[#c24115] active:scale-[0.98] disabled:opacity-60 text-white text-xs font-bold shadow-lg shadow-orange-600/25 transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 group"
          >
            <span>
              {isPaying ? 'Processing Payment...' : `Pay ${formatRupees(grandTotal)} & Issue Ticket`}
            </span>
            {!isPaying && (
              <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
            Official fare parity · Instant PNR
          </p>
        </aside>
      </form>
    </section>
  );
};
