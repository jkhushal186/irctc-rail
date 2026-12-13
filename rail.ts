export type CoachClassCode = '1A' | '2A' | '3A' | '3E' | 'EC' | 'CC' | 'SL' | '2S';

export type QuotaCode = 'GN' | 'TQ' | 'PT' | 'LD' | 'SS' | 'HP' | 'DP';

export type AvailabilityStatusType = 'AVAILABLE' | 'RAC' | 'WAITLIST' | 'REGRET';

export type BerthPreference =
  | 'No Preference'
  | 'Lower'
  | 'Middle'
  | 'Upper'
  | 'Side Lower'
  | 'Side Upper'
  | 'Window Seat'
  | 'Aisle Seat';

export type MealPreference = 'No Meal' | 'Vegetarian' | 'Non-Vegetarian' | 'Jain Meal';

export type Gender = 'Male' | 'Female' | 'Other';

export type ActiveTab = 'book' | 'pnr' | 'live' | 'bookings' | 'coaches';

export type SearchMode = 'ticket' | 'seasonal' | 'platform';

export interface MealSelection {
  diet: 'veg' | 'non-veg' | 'none';
  items: string[];
  notes: string;
  partnerName?: string;
  isBulkOrder?: boolean;
  totalPaid?: number;
  orderId?: string;
}

export interface Station {
  code: string;
  name: string;
  city: string;
  state: string;
  zone: string;
}

export interface RouteStop {
  stationCode: string;
  stationName: string;
  arrives: string;
  departs: string;
  haltMinutes: number;
  distanceKm: number;
  day: number;
  platform: string;
}

export interface ClassAvailability {
  classCode: CoachClassCode;
  className: string;
  baseFare: number;
  statusType: AvailabilityStatusType;
  statusLabel: string;
  count: number;
  confirmChance?: string;
  cateringIncluded?: boolean;
}

export interface Train {
  number: string;
  name: string;
  category:
    | 'Vande Bharat'
    | 'Tejas'
    | 'Rajdhani'
    | 'Duronto'
    | 'Amrit Bharat'
    | 'Humsafar'
    | 'Garib Rath'
    | 'Shatabdi'
    | 'Superfast';
  fromCode: string;
  toCode: string;
  departureTime: string;
  arrivalTime: string;
  dayOffset: number;
  durationMinutes: number;
  durationLabel: string;
  distanceKm: number;
  runsOn: boolean[];
  pantry: boolean;
  amenities: string[];
  classes: ClassAvailability[];
  route: RouteStop[];
  liveStatus: {
    currentStopIndex: number;
    delayMinutes: number;
    lastUpdated: string;
    averageSpeedKmph: number;
    nextStationNote: string;
  };
}

export interface SavedTraveller {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  berthPref: BerthPreference;
  mealPref: MealPreference;
}

export interface BookingPassenger {
  id: string;
  name: string;
  age: string;
  gender: Gender;
  berthPref: BerthPreference;
  mealPref: MealPreference;
  selectedSeat?: {
    coach: string;
    berthNumber: number;
    berthType: string;
  };
}

export interface TicketRecord {
  pnr: string;
  trainNumber: string;
  trainName: string;
  trainCategory: string;
  fromCode: string;
  fromName: string;
  toCode: string;
  toName: string;
  journeyDate: string;
  departureTime: string;
  arrivalTime: string;
  dayOffset: number;
  durationLabel: string;
  classCode: CoachClassCode;
  quota: QuotaCode;
  bookingStatus: 'CONFIRMED' | 'RAC' | 'CANCELLED';
  chartPrepared: boolean;
  bookedAt: string;
  totalPaid: number;
  paymentMethod: string;
  contactPhone: string;
  contactEmail: string;
  autoUpgradeOpted?: boolean;
  petDocket?: {
    docketId: string;
    petType: string;
    petName: string;
    documentName: string;
    verificationEta: string;
  };
  mealDetails?: MealSelection;
  passengers: {
    name: string;
    age: number;
    gender: Gender;
    bookingStatus: string;
    currentStatus: string;
    coach: string;
    berth: string;
    mealPref: MealPreference;
  }[];
}

export interface PlatformPassRecord {
  id: string;
  kind: 'platform';
  stationCode: string;
  stationName: string;
  quantity: number;
  paymentMethod: string;
  totalPaid: number;
  validWindow: string;
  issuedAt: string;
}

export interface SeasonalPassRecord {
  id: string;
  kind: 'seasonal';
  fromCode: string;
  fromName: string;
  toCode: string;
  toName: string;
  durationLabel: string;
  travelClass: '2S' | 'FC';
  holderName: string;
  validUntil: string;
  totalPaid: number;
  issuedAt: string;
}

export interface SearchQuery {
  fromCode: string;
  toCode: string;
  date: string;
  classCode: CoachClassCode | 'ALL';
  quota: QuotaCode;
  divyaangConcession?: boolean;
  foodPreference?: MealPreference;
}
