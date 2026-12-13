import {
  CoachClassCode,
  PlatformPassRecord,
  QuotaCode,
  SavedTraveller,
  SeasonalPassRecord,
  Station,
  TicketRecord,
  Train,
} from '../types/rail';

export const STATIONS: Station[] = [
  { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', zone: 'NR' },
  { code: 'ANVT', name: 'Anand Vihar Terminal', city: 'Delhi', state: 'Delhi', zone: 'NR' },
  { code: 'MMCT', name: 'Mumbai Central', city: 'Mumbai', state: 'Maharashtra', zone: 'WR' },
  { code: 'CSMT', name: 'C Shivaji Mah T', city: 'Mumbai', state: 'Maharashtra', zone: 'CR' },
  { code: 'HWH', name: 'Howrah Jn', city: 'Kolkata', state: 'West Bengal', zone: 'ER' },
  { code: 'SDAH', name: 'Sealdah', city: 'Kolkata', state: 'West Bengal', zone: 'ER' },
  { code: 'GAYA', name: 'Gaya Jn', city: 'Gaya', state: 'Bihar', zone: 'ECR' },
  { code: 'PNBE', name: 'Patna Jn', city: 'Patna', state: 'Bihar', zone: 'ECR' },
  { code: 'RJPB', name: 'Rajendra Nagar Terminal', city: 'Patna', state: 'Bihar', zone: 'ECR' },
  { code: 'PRYJ', name: 'Prayagraj Jn', city: 'Prayagraj', state: 'Uttar Pradesh', zone: 'NCR' },
  { code: 'SBC', name: 'KSR Bengaluru', city: 'Bengaluru', state: 'Karnataka', zone: 'SWR' },
  { code: 'MAS', name: 'MGR Chennai Central', city: 'Chennai', state: 'Tamil Nadu', zone: 'SR' },
  { code: 'BSB', name: 'Varanasi Jn', city: 'Varanasi', state: 'Uttar Pradesh', zone: 'NR' },
  { code: 'ADI', name: 'Ahmedabad Jn', city: 'Ahmedabad', state: 'Gujarat', zone: 'WR' },
  { code: 'PUNE', name: 'Pune Jn', city: 'Pune', state: 'Maharashtra', zone: 'CR' },
  { code: 'JP', name: 'Jaipur Jn', city: 'Jaipur', state: 'Rajasthan', zone: 'NWR' },
  { code: 'BKN', name: 'Bikaner Jn', city: 'Bikaner', state: 'Rajasthan', zone: 'NWR' },
  { code: 'LKO', name: 'Lucknow Charbagh', city: 'Lucknow', state: 'Uttar Pradesh', zone: 'NR' },
  { code: 'BPL', name: 'Bhopal Jn', city: 'Bhopal', state: 'Madhya Pradesh', zone: 'WCR' },
  { code: 'SC', name: 'Secunderabad Jn', city: 'Hyderabad', state: 'Telangana', zone: 'SCR' },
  { code: 'MAO', name: 'Madgaon Jn', city: 'Goa', state: 'Goa', zone: 'KR' },
  { code: 'AGC', name: 'Agra Cantt', city: 'Agra', state: 'Uttar Pradesh', zone: 'NCR' },
  { code: 'CNB', name: 'Kanpur Central', city: 'Kanpur', state: 'Uttar Pradesh', zone: 'NCR' },
  { code: 'VSKP', name: 'Visakhapatnam', city: 'Visakhapatnam', state: 'Andhra Pradesh', zone: 'ECoR' },
  { code: 'NJP', name: 'New Jalpaiguri', city: 'Siliguri', state: 'West Bengal', zone: 'NFR' },
  { code: 'NZM', name: 'Hazrat Nizamuddin', city: 'New Delhi', state: 'Delhi', zone: 'NR' },
  { code: 'SVDK', name: 'SMVD Katra', city: 'Katra', state: 'Jammu & Kashmir', zone: 'NR' },
  { code: 'MYS', name: 'Mysuru Jn', city: 'Mysuru', state: 'Karnataka', zone: 'SWR' },
  { code: 'BBS', name: 'Bhubaneswar', city: 'Bhubaneswar', state: 'Odisha', zone: 'ECoR' },
  { code: 'BDTS', name: 'Bandra Terminus', city: 'Mumbai', state: 'Maharashtra', zone: 'WR' },
  { code: 'GKP', name: 'Gorakhpur Jn', city: 'Gorakhpur', state: 'Uttar Pradesh', zone: 'NER' },
  { code: 'DBG', name: 'Darbhanga Jn', city: 'Darbhanga', state: 'Bihar', zone: 'ECR' },
  { code: 'MDU', name: 'Madurai Jn', city: 'Madurai', state: 'Tamil Nadu', zone: 'SR' },
  { code: 'MLDT', name: 'Malda Town', city: 'Malda', state: 'West Bengal', zone: 'ER' },
  { code: 'SHC', name: 'Saharsa Jn', city: 'Saharsa', state: 'Bihar', zone: 'ECR' },
  { code: 'ASR', name: 'Amritsar Jn', city: 'Amritsar', state: 'Punjab', zone: 'NR' },
];

export const QUOTA_OPTIONS: { code: QuotaCode; label: string; note: string; multiplier: number }[] = [
  { code: 'GN', label: 'General', note: 'Standard booking up to 60 days ahead', multiplier: 1 },
  { code: 'TQ', label: 'Tatkal', note: 'Opens 10:00 AM AC · 11:00 AM Non-AC', multiplier: 1.3 },
  { code: 'PT', label: 'Premium Tatkal', note: 'Dynamic fare for last-minute seats', multiplier: 1.55 },
  { code: 'LD', label: 'Ladies', note: 'Reserved berths for women & children', multiplier: 1 },
  { code: 'SS', label: 'Senior Citizen', note: 'Lower berth priority (60+ M / 58+ F)', multiplier: 1 },
  { code: 'HP', label: 'Person with Disability', note: 'Divyaang concession & accessible berths', multiplier: 0.75 },
  { code: 'DP', label: 'Duty Pass', note: 'Official railway duty pass reservation', multiplier: 1 },
];

export const CLASS_META: Record<
  CoachClassCode,
  {
    name: string;
    shortDesc: string;
    coaches: string;
    berthsPerBay: number;
    catering: string;
    luggage: string;
    features: string[];
  }
> = {
  '1A': {
    name: 'First AC',
    shortDesc: 'Private 2- and 4-berth lockable cabins with dedicated attendant.',
    coaches: 'H1, H2',
    berthsPerBay: 4,
    catering: 'Included in Rajdhani/Duronto; optional onboard',
    luggage: '70 kg free allowance',
    features: ['Lockable cabin door', 'Fresh linen & blankets', 'Shower & western washrooms', 'Individual reading lamps'],
  },
  '2A': {
    name: 'AC 2 Tier',
    shortDesc: 'Spacious 4-berth bays with privacy curtains and no middle berth.',
    coaches: 'A1, A2, A3',
    berthsPerBay: 6,
    catering: 'Pantry or e-catering delivery to berth',
    luggage: '50 kg free allowance',
    features: ['No middle berth', 'Privacy curtains', '110V/230V sockets per berth', 'Reading lights'],
  },
  '3A': {
    name: 'AC 3 Tier',
    shortDesc: 'Climate-controlled 3-tier sleeper coaches for overnight rail travel.',
    coaches: 'B1 – B8',
    berthsPerBay: 8,
    catering: 'E-catering & onboard pantry service',
    luggage: '40 kg free allowance',
    features: ['64–72 berths per coach', 'Included bedding kit', 'Bio-vacuum toilets', 'USB & power outlets'],
  },
  '3E': {
    name: 'AC 3 Economy',
    shortDesc: 'Modern LHB 3-tier AC coaches with individual AC vents and bottle holders.',
    coaches: 'M1 – M4',
    berthsPerBay: 8,
    catering: 'E-catering & onboard pantry',
    luggage: '40 kg free allowance',
    features: ['Individual AC louvres', 'Foldable snack tables', 'USB charging at every berth', 'Lower fare than 3A'],
  },
  EC: {
    name: 'Executive Chair Car',
    shortDesc: '2×2 ergonomic reclining seats with 180° rotation on Vande Bharat.',
    coaches: 'E1, E2',
    berthsPerBay: 4,
    catering: 'Complimentary gourmet meal & beverages',
    luggage: '40 kg free allowance',
    features: ['Wide 2×2 legroom', '180° rotating seats', 'Automatic plug doors', 'Onboard infotainment Wi-Fi'],
  },
  CC: {
    name: 'Chair Car',
    shortDesc: '3×2 high-speed day seating with panoramic windows and tray tables.',
    coaches: 'C1 – C12',
    berthsPerBay: 5,
    catering: 'Onboard meal options available',
    luggage: '40 kg free allowance',
    features: ['Panoramic UV-tinted glass', 'Overhead baggage racks', 'Under-seat charging', 'Smooth LHB suspension'],
  },
  SL: {
    name: 'Sleeper',
    shortDesc: 'Open-window 3-tier non-AC sleeper coaches across all express routes.',
    coaches: 'S1 – S10',
    berthsPerBay: 8,
    catering: 'Station & e-catering meal delivery',
    luggage: '40 kg free allowance',
    features: ['Most economical sleeper', '72–80 berths per coach', 'Luggage chains under lower berths', 'Ceiling fans & shutters'],
  },
  '2S': {
    name: 'Second Sitting',
    shortDesc: 'Reserved 3×3 day-journey bench seating for short intercity trips.',
    coaches: 'D1 – D6',
    berthsPerBay: 6,
    catering: 'Station vendors & water points',
    luggage: '35 kg free allowance',
    features: ['Lowest reserved fare', 'High capacity day travel', 'Overhead parcel racks', 'Reserved seat number'],
  },
};

export const MEAL_CATEGORIES: Record<string, string[]> = {
  'Thalis & meals': [
    'Veg thali',
    'Mini veg thali',
    'Deluxe veg thali',
    'Jain thali',
    'South Indian meals',
    'Rajma rice',
    'Chole rice',
    'Dal rice',
    'Paneer meal',
    'Curd rice',
    'Khichdi',
    'Plain rice',
    'Jeera rice',
    'Dal tadka',
    'Seasonal sabzi',
    'Paneer butter masala',
    'Roti',
    'Paratha',
    'Chicken thali',
    'Egg curry rice',
    'Chicken biryani',
    'Egg biryani',
    'Fish curry rice',
  ],
  Snacks: [
    'Veg sandwich',
    'Paneer sandwich',
    'Veg cutlet',
    'Samosa',
    'Kachori',
    'Poha',
    'Upma',
    'Idli',
    'Medu vada',
    'Dhokla',
    'Bread pakora',
    'French fries',
    'Masala peanuts',
    'Biscuits',
    'Chips',
    'Egg sandwich',
    'Chicken sandwich',
    'Chicken cutlet',
    'Chicken nuggets',
  ],
  Breakfast: [
    'Aloo paratha',
    'Plain paratha',
    'Puri bhaji',
    'Chole bhature',
    'Idli sambar',
    'Masala dosa',
    'Veg poha',
    'Cornflakes',
    'Bread butter',
    'Jam toast',
    'Boiled eggs',
    'Omelette',
    'Egg bhurji',
    'Chicken sausage',
  ],
  Bakery: ['Veg puff', 'Muffin', 'Cookies', 'Brownie'],
  Sweets: ['Gulab jamun', 'Rasgulla', 'Jalebi', 'Ladoo', 'Kaju katli', 'Rasmalai', 'Fruit bowl', 'Ice cream'],
  'Hot beverages': ['Tea', 'Masala tea', 'Ginger tea', 'Coffee', 'Black coffee', 'Milk', 'Hot chocolate'],
  'Cold beverages': ['Packaged water', 'Soda', 'Lemon water', 'Fresh lime', 'Buttermilk', 'Lassi', 'Cold coffee', 'Juice', 'Soft drink'],
};

export const NON_VEG_MEAL_ITEMS = new Set<string>([
  'Chicken thali',
  'Egg curry rice',
  'Chicken biryani',
  'Egg biryani',
  'Fish curry rice',
  'Egg sandwich',
  'Chicken sandwich',
  'Chicken cutlet',
  'Chicken nuggets',
  'Boiled eggs',
  'Omelette',
  'Egg bhurji',
  'Chicken sausage',
  'Kolkata Fish Fry',
  'Hyderabadi Chicken Dum Biryani',
  'Andhra Chicken Fry Bowl',
  'Goan Prawn Curry Rice',
  'Awadhi Chicken Biryani',
  'Chettinad Chicken Parotta',
  'Tandoori Chicken Roll',
]);

export const MEAL_PRICES: Record<string, number> = {
  'Veg thali': 140,
  'Mini veg thali': 95,
  'Deluxe veg thali': 220,
  'Jain thali': 155,
  'South Indian meals': 135,
  'Rajma rice': 110,
  'Chole rice': 110,
  'Dal rice': 100,
  'Paneer meal': 175,
  'Curd rice': 90,
  Khichdi: 95,
  'Plain rice': 65,
  'Jeera rice': 85,
  'Dal tadka': 95,
  'Seasonal sabzi': 90,
  'Paneer butter masala': 165,
  Roti: 15,
  Paratha: 35,
  'Chicken thali': 210,
  'Egg curry rice': 145,
  'Chicken biryani': 230,
  'Egg biryani': 165,
  'Fish curry rice': 220,
  'Veg sandwich': 60,
  'Paneer sandwich': 85,
  'Veg cutlet': 50,
  Samosa: 25,
  Kachori: 30,
  Poha: 45,
  Upma: 45,
  Idli: 55,
  'Medu vada': 60,
  Dhokla: 55,
  'Bread pakora': 35,
  'French fries': 80,
  'Masala peanuts': 35,
  Biscuits: 25,
  Chips: 30,
  'Egg sandwich': 75,
  'Chicken sandwich': 110,
  'Chicken cutlet': 95,
  'Chicken nuggets': 125,
  'Aloo paratha': 75,
  'Plain paratha': 55,
  'Puri bhaji': 70,
  'Chole bhature': 95,
  'Idli sambar': 65,
  'Masala dosa': 95,
  'Veg poha': 50,
  Cornflakes: 65,
  'Bread butter': 45,
  'Jam toast': 45,
  'Boiled eggs': 45,
  Omelette: 65,
  'Egg bhurji': 80,
  'Chicken sausage': 115,
  'Veg puff': 35,
  Muffin: 45,
  Cookies: 40,
  Brownie: 65,
  'Gulab jamun': 45,
  Rasgulla: 45,
  Jalebi: 50,
  Ladoo: 45,
  'Kaju katli': 125,
  Rasmalai: 75,
  'Fruit bowl': 70,
  'Ice cream': 60,
  Tea: 15,
  'Masala tea': 20,
  'Ginger tea': 20,
  Coffee: 25,
  'Black coffee': 25,
  Milk: 30,
  'Hot chocolate': 55,
  'Packaged water': 20,
  Soda: 25,
  'Lemon water': 30,
  'Fresh lime': 40,
  Buttermilk: 30,
  Lassi: 55,
  'Cold coffee': 75,
  Juice: 50,
  'Soft drink': 40,
  'Old Delhi Chole Kulche': 95,
  'Tandoori Chicken Roll': 145,
  'Thaggu Ke Laddu Box': 110,
  'Banarasi Kachori Sabzi': 75,
  'Tamatar Chaat & Lassi': 90,
  'Allahabad Guava & Peda Pack': 85,
  'Bihari Litti Chokha (4 pcs)': 105,
  'Kolkata Fish Fry': 165,
  'Khaman Dhokla & Fafda': 80,
  'Mumbai Vada Pav Combo': 65,
  'Pav Bhaji Express Box': 125,
  'Bhopali Poha Jalebi': 70,
  'Agra Petha Gift Pack': 120,
  'Mathura Peda Box': 130,
  'Hyderabadi Chicken Dum Biryani': 245,
  'Hyderabadi Veg Dum Biryani': 175,
  'Andhra Chicken Fry Bowl': 195,
  'Mysore Pak & Filter Coffee': 95,
  'Madurai Jigarthanda & Parotta': 120,
  'Chettinad Chicken Parotta': 185,
  'Awadhi Chicken Biryani': 225,
  'Awadhi Paneer Kulcha': 140,
  'Goan Prawn Curry Rice': 235,
  'Alphonso Kokum Cooler': 55,
  'Jaipuri Pyaaz Kachori & Lassi': 90,
  'Amritsari Kulcha & Chole': 135,
  'Bikaneri Bhujia & Kachori': 85,
  'Puri Khichdi Temple Thali': 125,
  'Pune Misal Pav Box': 95,
  'Lonavala Chikki & Fudge': 115,
};

export function getMealPrice(item: string): number {
  return MEAL_PRICES[item] ?? 90;
}

export interface StationStopDish {
  name: string;
  price: number;
  diet: 'veg' | 'nonveg';
  outlet: string;
  badge?: string;
}

export interface StationFoodProfile {
  stationKey: string;
  specialtyNote: string;
  dishes: StationStopDish[];
}

const STATION_FOOD_RULES: { keywords: string[]; profile: StationFoodProfile }[] = [
  {
    keywords: ['new delhi', 'ndls', 'hazrat nizamuddin', 'nzm', 'anand vihar', 'anvt'],
    profile: {
      stationKey: 'Delhi NCR Hubs',
      specialtyNote: '24x7 IRCTC Food Plaza & Cameo Express delivery to berth',
      dishes: [
        { name: 'Old Delhi Chole Kulche', price: 95, diet: 'veg', outlet: 'Haldiram Rail Plaza', badge: 'Station Hit' },
        { name: 'Deluxe veg thali', price: 220, diet: 'veg', outlet: 'IRCTC Comesum Food Plaza' },
        { name: 'Tandoori Chicken Roll', price: 145, diet: 'nonveg', outlet: 'Karim Rail Express', badge: 'Hot' },
        { name: 'Masala tea', price: 20, diet: 'veg', outlet: 'Chai Point PF-1' },
      ],
    },
  },
  {
    keywords: ['kanpur', 'cnb'],
    profile: {
      stationKey: 'Kanpur Central',
      specialtyNote: 'Hot thalis, sweets & snacks delivered right at platform halt',
      dishes: [
        { name: 'Thaggu Ke Laddu Box', price: 110, diet: 'veg', outlet: 'Kanpur Heritage Sweets', badge: 'Local Iconic' },
        { name: 'Paneer meal', price: 175, diet: 'veg', outlet: 'Bikanervala CNB' },
        { name: 'Samosa', price: 25, diet: 'veg', outlet: 'IRCTC Jan Ahaar' },
        { name: 'Egg biryani', price: 165, diet: 'nonveg', outlet: 'RailRestro CNB' },
      ],
    },
  },
  {
    keywords: ['prayagraj', 'pryj'],
    profile: {
      stationKey: 'Prayagraj Jn',
      specialtyNote: 'Fresh north-Indian tiffins & Sangam treats at PF halts',
      dishes: [
        { name: 'Allahabad Guava & Peda Pack', price: 85, diet: 'veg', outlet: 'Sangam Fresh Kiosk', badge: 'Specialty' },
        { name: 'Puri bhaji', price: 70, diet: 'veg', outlet: 'IRCTC Jan Ahaar PRYJ' },
        { name: 'Jain thali', price: 155, diet: 'veg', outlet: 'Satvik Bhojanalay' },
        { name: 'Egg curry rice', price: 145, diet: 'nonveg', outlet: 'Zoop Partner Kitchen' },
      ],
    },
  },
  {
    keywords: ['varanasi', 'bsb'],
    profile: {
      stationKey: 'Varanasi Jn',
      specialtyNote: 'Banarasi street classics & pure veg thalis at Cantt stalls',
      dishes: [
        { name: 'Banarasi Kachori Sabzi', price: 75, diet: 'veg', outlet: 'Kashi Chaat Bhandar', badge: 'Famous' },
        { name: 'Tamatar Chaat & Lassi', price: 90, diet: 'veg', outlet: 'Pehlwan Rail Stall' },
        { name: 'Deluxe veg thali', price: 220, diet: 'veg', outlet: 'IRCTC Executive Lounge' },
        { name: 'Chicken thali', price: 210, diet: 'nonveg', outlet: 'Varanasi Spice Kitchen' },
      ],
    },
  },
  {
    keywords: ['patna', 'pnbe', 'rajendra nagar', 'rjpb', 'ddu', 'gaya', 'saharsa', 'shc', 'darbhanga', 'dbg'],
    profile: {
      stationKey: 'Bihar / Purvanchal Corridor',
      specialtyNote: 'Signature Litti Chokha, hot thalis & travel packs',
      dishes: [
        { name: 'Bihari Litti Chokha (4 pcs)', price: 105, diet: 'veg', outlet: 'Patna Rail Rasoi', badge: 'Must Try' },
        { name: 'Veg thali', price: 140, diet: 'veg', outlet: 'IRCTC Jan Ahaar' },
        { name: 'Chicken biryani', price: 230, diet: 'nonveg', outlet: 'Zoop Mughlai Kitchen' },
        { name: 'Masala tea', price: 20, diet: 'veg', outlet: 'Kulhad Chai Express' },
      ],
    },
  },
  {
    keywords: ['howrah', 'hwh', 'sealdah', 'sdah', 'malda', 'mldt', 'bolpur', 'new jalpaiguri', 'njp', 'dhanbad'],
    profile: {
      stationKey: 'Bengal & Eastern Corridor',
      specialtyNote: 'Kolkata fish cutlets, Roshogolla tins & Darjeeling tea',
      dishes: [
        { name: 'Kolkata Fish Fry', price: 165, diet: 'nonveg', outlet: 'Bengal Heritage Kitchen', badge: 'Popular' },
        { name: 'Fish curry rice', price: 220, diet: 'nonveg', outlet: 'Howrah Rail Food Plaza' },
        { name: 'Rasgulla', price: 45, diet: 'veg', outlet: 'KC Das Express Tin' },
        { name: 'Khichdi', price: 95, diet: 'veg', outlet: 'IRCTC Jan Ahaar' },
      ],
    },
  },
  {
    keywords: ['mumbai', 'mmct', 'csmt', 'bandra', 'bdts', 'kalyan', 'panvel'],
    profile: {
      stationKey: 'Mumbai Rail Terminals',
      specialtyNote: 'Mumbai street snacks, Pav Bhaji & multi-cuisine e-Catering',
      dishes: [
        { name: 'Mumbai Vada Pav Combo', price: 65, diet: 'veg', outlet: 'Jumbo King Rail Stall', badge: 'Quick Bite' },
        { name: 'Pav Bhaji Express Box', price: 125, diet: 'veg', outlet: 'IRCTC Food Plaza' },
        { name: 'Chicken sandwich', price: 110, diet: 'nonveg', outlet: 'Cafe Express CSMT' },
        { name: 'Masala dosa', price: 95, diet: 'veg', outlet: 'Udupi Rail Corner' },
      ],
    },
  },
  {
    keywords: ['surat', 'vadodara', 'brc', 'ahmedabad', 'adi'],
    profile: {
      stationKey: 'Gujarat Express Halt',
      specialtyNote: 'Hot Gujarati farsan, Jain thalis & cold chaas',
      dishes: [
        { name: 'Khaman Dhokla & Fafda', price: 80, diet: 'veg', outlet: 'Jagdish Farsan Rail', badge: 'Local Hit' },
        { name: 'Jain thali', price: 155, diet: 'veg', outlet: 'Kathiyawad Express' },
        { name: 'Buttermilk', price: 30, diet: 'veg', outlet: 'Amul Parlour PF-1' },
        { name: 'Egg bhurji', price: 80, diet: 'nonveg', outlet: 'Zoop Station Express' },
      ],
    },
  },
  {
    keywords: ['pune', 'lonavala', 'solapur'],
    profile: {
      stationKey: 'Pune & Ghat Section',
      specialtyNote: 'Puneri Misal, Lonavala Chikki & hot Deccan snacks',
      dishes: [
        { name: 'Pune Misal Pav Box', price: 95, diet: 'veg', outlet: 'Puneri Rail Kitchen', badge: 'Local Hit' },
        { name: 'Lonavala Chikki & Fudge', price: 115, diet: 'veg', outlet: 'Maganlal Rail Kiosk', badge: 'Gift Pack' },
        { name: 'Veg cutlet', price: 50, diet: 'veg', outlet: 'Deccan Pantry Kiosk' },
        { name: 'Omelette', price: 65, diet: 'nonveg', outlet: 'IRCTC Tea & Toast' },
      ],
    },
  },
  {
    keywords: ['ratnagiri', 'madgaon', 'mao', 'goa', 'kudal'],
    profile: {
      stationKey: 'Konkan Coastal Halts',
      specialtyNote: 'Malvani curries, Kokum coolers & coastal seafood thalis',
      dishes: [
        { name: 'Goan Prawn Curry Rice', price: 235, diet: 'nonveg', outlet: 'Konkan Coastal Spice', badge: 'Coastal' },
        { name: 'Alphonso Kokum Cooler', price: 55, diet: 'veg', outlet: 'Ratnagiri Mango Cart', badge: 'Refreshing' },
        { name: 'Curd rice', price: 90, diet: 'veg', outlet: 'Konkan Rail Pantry' },
        { name: 'Veg cutlet', price: 50, diet: 'veg', outlet: 'IRCTC Platform Stall' },
      ],
    },
  },
  {
    keywords: ['agra', 'agc', 'mathura', 'gwalior', 'jhansi', 'bhopal', 'bpl', 'kota'],
    profile: {
      stationKey: 'Central & Chambal Corridor',
      specialtyNote: 'Bhopali Poha, Agra Petha & Mathura Peda delivered on stop',
      dishes: [
        { name: 'Bhopali Poha Jalebi', price: 70, diet: 'veg', outlet: 'Bhopal Junction Canteen', badge: 'Breakfast Hit' },
        { name: 'Agra Petha Gift Pack', price: 120, diet: 'veg', outlet: 'Panchhi Petha AGC', badge: 'Famous' },
        { name: 'Mathura Peda Box', price: 130, diet: 'veg', outlet: 'Brijwasi Rail Stall' },
        { name: 'Chicken cutlet', price: 95, diet: 'nonveg', outlet: 'Comesum Junction Plaza' },
      ],
    },
  },
  {
    keywords: ['lucknow', 'lko', 'gorakhpur', 'gkp'],
    profile: {
      stationKey: 'Awadh & Purvanchal',
      specialtyNote: 'Lucknowi biryanis, kulchas & hot parathas',
      dishes: [
        { name: 'Awadhi Chicken Biryani', price: 225, diet: 'nonveg', outlet: 'Tunday Rail Express', badge: 'Chef Special' },
        { name: 'Awadhi Paneer Kulcha', price: 140, diet: 'veg', outlet: 'Lucknow Royal Kitchen' },
        { name: 'Aloo paratha', price: 75, diet: 'veg', outlet: 'IRCTC Jan Ahaar LKO' },
        { name: 'Lassi', price: 55, diet: 'veg', outlet: 'Chowk Dairy Stall' },
      ],
    },
  },
  {
    keywords: ['secunderabad', 'sc', 'kacheguda', 'vijayawada', 'visakhapatnam', 'vskp', 'rajahmundry', 'warangal', 'guntakal'],
    profile: {
      stationKey: 'Telugu & Coastal Hubs',
      specialtyNote: 'Authentic Hyderabadi Dum Biryani & crispy Andhra tiffins',
      dishes: [
        { name: 'Hyderabadi Chicken Dum Biryani', price: 245, diet: 'nonveg', outlet: 'Paradise Rail Dispatch', badge: 'Best Seller' },
        { name: 'Hyderabadi Veg Dum Biryani', price: 175, diet: 'veg', outlet: 'Paradise Rail Dispatch' },
        { name: 'Andhra Chicken Fry Bowl', price: 195, diet: 'nonveg', outlet: 'Vijayawada Spice Hub' },
        { name: 'Idli sambar', price: 65, diet: 'veg', outlet: 'IRCTC South Tiffin' },
      ],
    },
  },
  {
    keywords: ['bengaluru', 'sbc', 'mysuru', 'mys', 'chennai', 'mas', 'madurai', 'mdu'],
    profile: {
      stationKey: 'South India Express Hubs',
      specialtyNote: 'Filter coffee, Mysore Pak, Jigarthanda & South Indian meals',
      dishes: [
        { name: 'Mysore Pak & Filter Coffee', price: 95, diet: 'veg', outlet: 'MTR Rail Express', badge: 'Authentic' },
        { name: 'Madurai Jigarthanda & Parotta', price: 120, diet: 'veg', outlet: 'Madurai Famous Stall', badge: 'Regional Hit' },
        { name: 'Chettinad Chicken Parotta', price: 185, diet: 'nonveg', outlet: 'Anjappar Rail Kitchen' },
        { name: 'South Indian meals', price: 135, diet: 'veg', outlet: 'A2B Rail Plaza' },
      ],
    },
  },
  {
    keywords: ['jaipur', 'jp', 'bikaner', 'bkn'],
    profile: {
      stationKey: 'Rajasthan Corridor',
      specialtyNote: 'Crispy Pyaaz Kachori, Bikaneri Bhujia & thalis',
      dishes: [
        { name: 'Jaipuri Pyaaz Kachori & Lassi', price: 90, diet: 'veg', outlet: 'Rawat Rail Mishthan', badge: 'Must Try' },
        { name: 'Bikaneri Bhujia & Kachori', price: 85, diet: 'veg', outlet: 'Bikaji Station Kiosk' },
        { name: 'Paneer butter masala', price: 165, diet: 'veg', outlet: 'Pink City Kitchen' },
        { name: 'Chicken biryani', price: 230, diet: 'nonveg', outlet: 'Zoop Jaipur Plaza' },
      ],
    },
  },
  {
    keywords: ['amritsar', 'asr', 'jammu', 'katra', 'svdk', 'ambala', 'ludhiana'],
    profile: {
      stationKey: 'Punjab & Northern Hills',
      specialtyNote: 'Amritsari Kulcha, Rajma Rice & hot saffron tea',
      dishes: [
        { name: 'Amritsari Kulcha & Chole', price: 135, diet: 'veg', outlet: 'Kesar Rail Dhaba', badge: 'Iconic' },
        { name: 'Rajma rice', price: 110, diet: 'veg', outlet: 'Jammu Vaishno Rasoi' },
        { name: 'Tandoori Chicken Roll', price: 145, diet: 'nonveg', outlet: 'Punjab Grill Rail' },
        { name: 'Ginger tea', price: 20, diet: 'veg', outlet: 'IRCTC Platform Cart' },
      ],
    },
  },
  {
    keywords: ['bhubaneswar', 'bbs', 'puri'],
    profile: {
      stationKey: 'Odisha Coastal Corridor',
      specialtyNote: 'Temple-style pure veg meals & coastal seafood bowls',
      dishes: [
        { name: 'Puri Khichdi Temple Thali', price: 125, diet: 'veg', outlet: 'Utkal Rail Kitchen', badge: 'Pure Veg' },
        { name: 'Fish curry rice', price: 220, diet: 'nonveg', outlet: 'Kalinga Spice Plaza' },
        { name: 'Rasgulla', price: 45, diet: 'veg', outlet: 'Pahala Sweet Box' },
        { name: 'Veg thali', price: 140, diet: 'veg', outlet: 'IRCTC Food Plaza BBS' },
      ],
    },
  },
];

const DEFAULT_STATION_FOOD: StationFoodProfile = {
  stationKey: 'IRCTC Station Pantry & e-Catering',
  specialtyNote: 'Fresh platform stalls, Jan Ahaar & berth e-Catering',
  dishes: [
    { name: 'Mini veg thali', price: 95, diet: 'veg', outlet: 'IRCTC Jan Ahaar' },
    { name: 'Veg sandwich', price: 60, diet: 'veg', outlet: 'Station Refreshment' },
    { name: 'Egg biryani', price: 165, diet: 'nonveg', outlet: 'e-Catering Berth' },
    { name: 'Masala tea', price: 20, diet: 'veg', outlet: 'Platform Tea Cart' },
  ],
};

export function getStationFoodProfile(stationName: string): StationFoodProfile {
  const lower = stationName.toLowerCase();
  const matched = STATION_FOOD_RULES.find((rule) =>
    rule.keywords.some((kw) => lower.includes(kw))
  );
  return matched ? matched.profile : DEFAULT_STATION_FOOD;
}

export interface MealPartnerOffer {
  id: 'irctc' | 'railrestro' | 'zoop' | 'dominos' | 'swiggy';
  name: string;
  tagline: string;
  promoCode: string;
  discountBadge: string;
  minOrder: number;
  discountPercent?: number;
  maxDiscount?: number;
  flatDiscount?: number;
  accentColor: string;
}

export const MEAL_PARTNERS: MealPartnerOffer[] = [
  {
    id: 'irctc',
    name: 'IRCTC e-Catering',
    tagline: 'Official pantry & station delivery',
    promoCode: 'RAIL5',
    discountBadge: '5% Rail Off (₹300+)',
    minOrder: 300,
    discountPercent: 5,
    maxDiscount: 80,
    accentColor: '#102b46',
  },
  {
    id: 'railrestro',
    name: 'RailRestro',
    tagline: 'Hot restaurant thalis at berth',
    promoCode: 'RR15',
    discountBadge: '15% Rail Discount',
    minOrder: 250,
    discountPercent: 15,
    maxDiscount: 150,
    accentColor: '#d94e1f',
  },
  {
    id: 'zoop',
    name: 'Zoop India',
    tagline: 'IRCTC partner · Zero delivery',
    promoCode: 'ZOOP20',
    discountBadge: '20% Off (₹350+)',
    minOrder: 350,
    discountPercent: 20,
    maxDiscount: 180,
    accentColor: '#16834b',
  },
  {
    id: 'dominos',
    name: "Domino's Train",
    tagline: 'Hot pizza delivered at station',
    promoCode: 'DOMTRAIN',
    discountBadge: '₹100 Off (₹400+)',
    minOrder: 400,
    flatDiscount: 100,
    accentColor: '#006491',
  },
  {
    id: 'swiggy',
    name: 'Swiggy Trains',
    tagline: 'Train-seat express combos',
    promoCode: 'SWIGGYRAIL',
    discountBadge: '18% Rail Off',
    minOrder: 299,
    discountPercent: 18,
    maxDiscount: 160,
    accentColor: '#e96f19',
  },
];

export const EXPLORE_TRAIN_TYPES: {
  type: Train['category'];
  label: string;
  subtitle: string;
}[] = [
  { type: 'Vande Bharat', label: 'Vande Bharat', subtitle: 'Modern semi-high-speed' },
  { type: 'Rajdhani', label: 'Rajdhani', subtitle: 'Premium long-distance' },
  { type: 'Duronto', label: 'Duronto', subtitle: 'Limited-stop services' },
  { type: 'Tejas', label: 'Tejas', subtitle: 'Premium express' },
  { type: 'Amrit Bharat', label: 'Amrit Bharat', subtitle: 'Modern non-AC service' },
  { type: 'Humsafar', label: 'Humsafar', subtitle: 'AC 3-tier overnight' },
  { type: 'Garib Rath', label: 'Garib Rath', subtitle: 'Economy air-conditioned' },
];

export const TRAVEL_UPDATES = {
  weather: {
    title: 'Weather & Fog Advisory',
    summary:
      'Light morning mist reported across the Kanpur–Prayagraj–Gaya Gangetic corridor. Automatic signalling active; Rajdhani and Vande Bharat departures running within normal thresholds.',
    affected: 'Northern & North Central Zones · Updated 10 mins ago',
  },
  cancelled: {
    title: 'Cancelled & Short-Terminated Trains',
    summary:
      'No trunk-route Rajdhani, Shatabdi, or Vande Bharat cancellations today. Two regional passenger pairs near Dhanbad are short-terminated for yard track maintenance.',
    affected: 'Dhanbad Division Yard Block (09:30–12:30 IST)',
  },
  delayed: {
    title: 'Delayed Express Services',
    summary:
      '12953 August Kranti Rajdhani (+11m at Kota) and 12393 Sampoorna Kranti (+4m near DDU) are carrying minor signal-clearance delays. Real-time recovery expected before terminal arrival.',
    affected: '2 monitored express services experiencing minor lag',
  },
};

export const POPULAR_CORRIDORS: {
  fromCode: string;
  toCode: string;
  label: string;
  duration: string;
  highlightTrain: string;
}[] = [
  { fromCode: 'NDLS', toCode: 'MMCT', label: 'New Delhi → Mumbai', duration: '15h 37m', highlightTrain: '12951 Tejas Rajdhani' },
  { fromCode: 'HWH', toCode: 'NDLS', label: 'Howrah → New Delhi', duration: '17h 15m', highlightTrain: '12301 Howrah Rajdhani' },
  { fromCode: 'NDLS', toCode: 'BSB', label: 'New Delhi → Varanasi', duration: '8h 00m', highlightTrain: '22436 Vande Bharat' },
  { fromCode: 'CSMT', toCode: 'MAO', label: 'Mumbai → Goa', duration: '8h 50m', highlightTrain: '22119 Madgaon Tejas' },
];

export const CURATED_TRAINS: Train[] = [
  {
    number: '12301',
    name: 'Howrah–New Delhi Rajdhani',
    category: 'Rajdhani',
    fromCode: 'HWH',
    toCode: 'NDLS',
    departureTime: '16:50',
    arrivalTime: '10:05',
    dayOffset: 1,
    durationMinutes: 1035,
    durationLabel: '17h 15m',
    distanceKm: 1451,
    runsOn: [true, true, true, true, true, true, false],
    pantry: true,
    amenities: ['All-Inclusive Catering', 'LHB Coaches', 'Bio-Vacuum Toilets'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2560, statusType: 'AVAILABLE', statusLabel: 'AVL 36', count: 36, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3580, statusType: 'AVAILABLE', statusLabel: 'AVL 14', count: 14, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 5940, statusType: 'AVAILABLE', statusLabel: 'AVL 4', count: 4, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'HWH', stationName: 'Howrah Jn', arrives: 'Origin', departs: '16:50', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 9' },
      { stationCode: 'DHN', stationName: 'Dhanbad Jn', arrives: '20:15', departs: '20:20', haltMinutes: 5, distanceKm: 271, day: 1, platform: 'PF 2' },
      { stationCode: 'GAYA', stationName: 'Gaya Jn', arrives: '22:45', departs: '22:48', haltMinutes: 3, distanceKm: 458, day: 1, platform: 'PF 1' },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Jn', arrives: '02:45', departs: '02:47', haltMinutes: 2, distanceKm: 817, day: 2, platform: 'PF 3' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '04:50', departs: '04:55', haltMinutes: 5, distanceKm: 1011, day: 2, platform: 'PF 1' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '10:05', departs: 'Dest', haltMinutes: 0, distanceKm: 1451, day: 2, platform: 'PF 16' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 88,
      nextStationNote: 'Departed Gaya Jn (PF 1) on schedule toward Prayagraj',
    },
  },
  {
    number: '12309',
    name: 'Rajendra Nagar–New Delhi Rajdhani',
    category: 'Rajdhani',
    fromCode: 'RJPB',
    toCode: 'NDLS',
    departureTime: '19:10',
    arrivalTime: '07:40',
    dayOffset: 1,
    durationMinutes: 750,
    durationLabel: '12h 30m',
    distanceKm: 1004,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['Tejas Rake', 'Dynamic Catering', 'Bio-Vacuum'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2290, statusType: 'AVAILABLE', statusLabel: 'AVL 28', count: 28, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3180, statusType: 'AVAILABLE', statusLabel: 'AVL 11', count: 11, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 5250, statusType: 'RAC', statusLabel: 'RAC 2', count: 2, confirmChance: '92% chance', cateringIncluded: true },
    ],
    route: [
      { stationCode: 'RJPB', stationName: 'Rajendra Nagar Terminal', arrives: 'Origin', departs: '19:10', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'PNBE', stationName: 'Patna Jn', arrives: '19:22', departs: '19:30', haltMinutes: 8, distanceKm: 3, day: 1, platform: 'PF 2' },
      { stationCode: 'DDU', stationName: 'DDU Jn', arrives: '22:15', departs: '22:22', haltMinutes: 7, distanceKm: 215, day: 1, platform: 'PF 4' },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Jn', arrives: '00:12', departs: '00:14', haltMinutes: 2, distanceKm: 368, day: 2, platform: 'PF 1' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '02:20', departs: '02:25', haltMinutes: 5, distanceKm: 564, day: 2, platform: 'PF 1' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '07:40', departs: 'Dest', haltMinutes: 0, distanceKm: 1004, day: 2, platform: 'PF 3' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '2 mins ago',
      averageSpeedKmph: 85,
      nextStationNote: 'Running on schedule approaching Prayagraj Jn',
    },
  },
  {
    number: '12951',
    name: 'Mumbai Tejas Rajdhani',
    category: 'Tejas',
    fromCode: 'NDLS',
    toCode: 'MMCT',
    departureTime: '16:55',
    arrivalTime: '08:32',
    dayOffset: 1,
    durationMinutes: 937,
    durationLabel: '15h 37m',
    distanceKm: 1386,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['Dynamic Catering', 'Bio-Vacuum Toilets', 'Reading Lamps', 'CCTV'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2345, statusType: 'AVAILABLE', statusLabel: 'AVL 42', count: 42, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3290, statusType: 'AVAILABLE', statusLabel: 'AVL 18', count: 18, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 5480, statusType: 'RAC', statusLabel: 'RAC 4', count: 4, confirmChance: '94% chance', cateringIncluded: true },
    ],
    route: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: 'Origin', departs: '16:55', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 3' },
      { stationCode: 'KOTA', stationName: 'Kota Jn', arrives: '21:30', departs: '21:35', haltMinutes: 5, distanceKm: 465, day: 1, platform: 'PF 1' },
      { stationCode: 'RTM', stationName: 'Ratlam Jn', arrives: '00:25', departs: '00:28', haltMinutes: 3, distanceKm: 732, day: 2, platform: 'PF 4' },
      { stationCode: 'BRC', stationName: 'Vadodara Jn', arrives: '03:45', departs: '03:55', haltMinutes: 10, distanceKm: 993, day: 2, platform: 'PF 1' },
      { stationCode: 'ST', stationName: 'Surat', arrives: '05:18', departs: '05:23', haltMinutes: 5, distanceKm: 1122, day: 2, platform: 'PF 2' },
      { stationCode: 'BVI', stationName: 'Borivali', arrives: '07:45', departs: '07:47', haltMinutes: 2, distanceKm: 1356, day: 2, platform: 'PF 6' },
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrives: '08:32', departs: 'Dest', haltMinutes: 0, distanceKm: 1386, day: 2, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 3,
      delayMinutes: 0,
      lastUpdated: '2 mins ago',
      averageSpeedKmph: 89,
      nextStationNote: 'Running on time approaching Surat (PF 2)',
    },
  },
  {
    number: '22436',
    name: 'Varanasi Vande Bharat',
    category: 'Vande Bharat',
    fromCode: 'NDLS',
    toCode: 'BSB',
    departureTime: '06:00',
    arrivalTime: '14:00',
    dayOffset: 0,
    durationMinutes: 480,
    durationLabel: '8h 00m',
    distanceKm: 759,
    runsOn: [true, true, true, false, true, true, true],
    pantry: true,
    amenities: ['160 km/h Rated', 'Automatic Doors', 'Rotating EC Seats', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1750, statusType: 'AVAILABLE', statusLabel: 'AVL 112', count: 112, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 3310, statusType: 'AVAILABLE', statusLabel: 'AVL 19', count: 19, cateringIncluded: true },
      { classCode: '3A', className: 'VB Sleeper 3A', baseFare: 2390, statusType: 'AVAILABLE', statusLabel: 'AVL 44', count: 44, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: 'Origin', departs: '06:00', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 16' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '10:08', departs: '10:10', haltMinutes: 2, distanceKm: 440, day: 1, platform: 'PF 1' },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Jn', arrives: '12:08', departs: '12:10', haltMinutes: 2, distanceKm: 634, day: 1, platform: 'PF 6' },
      { stationCode: 'BSB', stationName: 'Varanasi Jn', arrives: '14:00', departs: 'Dest', haltMinutes: 0, distanceKm: 759, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 96,
      nextStationNote: 'Cruising at 128 km/h between Prayagraj and Varanasi',
    },
  },
  {
    number: '22301',
    name: 'Howrah–New Jalpaiguri Vande Bharat',
    category: 'Vande Bharat',
    fromCode: 'HWH',
    toCode: 'NJP',
    departureTime: '05:55',
    arrivalTime: '13:25',
    dayOffset: 0,
    durationMinutes: 450,
    durationLabel: '7h 30m',
    distanceKm: 561,
    runsOn: [true, true, false, true, true, true, true],
    pantry: true,
    amenities: ['Automatic Doors', 'Rotating EC Seats', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1565, statusType: 'AVAILABLE', statusLabel: 'AVL 74', count: 74, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 2825, statusType: 'AVAILABLE', statusLabel: 'AVL 16', count: 16, cateringIncluded: true },
      { classCode: '3A', className: 'VB Sleeper 3A', baseFare: 2140, statusType: 'AVAILABLE', statusLabel: 'AVL 32', count: 32, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'HWH', stationName: 'Howrah Jn', arrives: 'Origin', departs: '05:55', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'BHP', stationName: 'Bolpur Shantiniketan', arrives: '07:43', departs: '07:45', haltMinutes: 2, distanceKm: 146, day: 1, platform: 'PF 2' },
      { stationCode: 'MLDT', stationName: 'Malda Town', arrives: '10:32', departs: '10:35', haltMinutes: 3, distanceKm: 332, day: 1, platform: 'PF 1' },
      { stationCode: 'NJP', stationName: 'New Jalpaiguri', arrives: '13:25', departs: 'Dest', haltMinutes: 0, distanceKm: 561, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '3 mins ago',
      averageSpeedKmph: 84,
      nextStationNote: 'Departed Malda Town on time toward NJP',
    },
  },
  {
    number: '20833',
    name: 'Visakhapatnam–Secunderabad Vande Bharat',
    category: 'Vande Bharat',
    fromCode: 'VSKP',
    toCode: 'SC',
    departureTime: '05:45',
    arrivalTime: '14:15',
    dayOffset: 0,
    durationMinutes: 510,
    durationLabel: '8h 30m',
    distanceKm: 699,
    runsOn: [true, true, true, true, true, true, false],
    pantry: true,
    amenities: ['Automatic Doors', 'Rotating EC Seats', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1665, statusType: 'AVAILABLE', statusLabel: 'AVL 88', count: 88, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 3120, statusType: 'AVAILABLE', statusLabel: 'AVL 12', count: 12, cateringIncluded: true },
      { classCode: '3A', className: 'VB Sleeper 3A', baseFare: 2290, statusType: 'AVAILABLE', statusLabel: 'AVL 38', count: 38, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'VSKP', stationName: 'Visakhapatnam', arrives: 'Origin', departs: '05:45', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'RJY', stationName: 'Rajahmundry', arrives: '07:58', departs: '08:00', haltMinutes: 2, distanceKm: 201, day: 1, platform: 'PF 1' },
      { stationCode: 'BZA', stationName: 'Vijayawada', arrives: '10:00', departs: '10:05', haltMinutes: 5, distanceKm: 350, day: 1, platform: 'PF 4' },
      { stationCode: 'WL', stationName: 'Warangal', arrives: '12:40', departs: '12:41', haltMinutes: 1, distanceKm: 558, day: 1, platform: 'PF 2' },
      { stationCode: 'SC', stationName: 'Secunderabad Jn', arrives: '14:15', departs: 'Dest', haltMinutes: 0, distanceKm: 699, day: 1, platform: 'PF 10' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 86,
      nextStationNote: 'Running on schedule toward Secunderabad Jn',
    },
  },
  {
    number: '22119',
    name: 'Madgaon Tejas Express',
    category: 'Tejas',
    fromCode: 'CSMT',
    toCode: 'MAO',
    departureTime: '05:50',
    arrivalTime: '14:40',
    dayOffset: 0,
    durationMinutes: 530,
    durationLabel: '8h 50m',
    distanceKm: 581,
    runsOn: [false, true, true, true, false, true, true],
    pantry: true,
    amenities: ['Vistadome Coach', 'Chef Meal', 'LCD Seat Screens', 'Bio-Vacuum'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1680, statusType: 'AVAILABLE', statusLabel: 'AVL 58', count: 58, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 3120, statusType: 'AVAILABLE', statusLabel: 'AVL 9', count: 9, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'CSMT', stationName: 'C Shivaji Mah T', arrives: 'Origin', departs: '05:50', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 12' },
      { stationCode: 'DR', stationName: 'Dadar Central', arrives: '06:02', departs: '06:04', haltMinutes: 2, distanceKm: 9, day: 1, platform: 'PF 6' },
      { stationCode: 'RN', stationName: 'Ratnagiri', arrives: '10:35', departs: '10:40', haltMinutes: 5, distanceKm: 345, day: 1, platform: 'PF 1' },
      { stationCode: 'KUDL', stationName: 'Kudal', arrives: '12:55', departs: '12:57', haltMinutes: 2, distanceKm: 492, day: 1, platform: 'PF 2' },
      { stationCode: 'MAO', stationName: 'Madgaon Jn', arrives: '14:40', departs: 'Dest', haltMinutes: 0, distanceKm: 581, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '1 min ago',
      averageSpeedKmph: 72,
      nextStationNote: 'Crossing Konkan viaducts · On Time',
    },
  },
  {
    number: '12260',
    name: 'Bikaner–Sealdah Duronto',
    category: 'Duronto',
    fromCode: 'BKN',
    toCode: 'SDAH',
    departureTime: '12:15',
    arrivalTime: '12:45',
    dayOffset: 1,
    durationMinutes: 1470,
    durationLabel: '24h 30m',
    distanceKm: 1938,
    runsOn: [true, true, false, true, true, false, false],
    pantry: true,
    amenities: ['Limited Stop', 'All-Inclusive Meals', 'LHB Coaches'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2685, statusType: 'AVAILABLE', statusLabel: 'AVL 24', count: 24, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3740, statusType: 'AVAILABLE', statusLabel: 'AVL 10', count: 10, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 6180, statusType: 'AVAILABLE', statusLabel: 'AVL 2', count: 2, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'BKN', stationName: 'Bikaner Jn', arrives: 'Origin', departs: '12:15', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'JP', stationName: 'Jaipur Jn', arrives: '17:20', departs: '17:30', haltMinutes: 10, distanceKm: 380, day: 1, platform: 'PF 2' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '00:50', departs: '00:55', haltMinutes: 5, distanceKm: 885, day: 2, platform: 'PF 4' },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Jn', arrives: '02:55', departs: '02:57', haltMinutes: 2, distanceKm: 1080, day: 2, platform: 'PF 2' },
      { stationCode: 'SDAH', stationName: 'Sealdah', arrives: '12:45', departs: 'Dest', haltMinutes: 0, distanceKm: 1938, day: 2, platform: 'PF 9A' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '4 mins ago',
      averageSpeedKmph: 80,
      nextStationNote: 'Running on schedule toward Prayagraj Jn',
    },
  },
  {
    number: '22361',
    name: 'Rajendra Nagar–New Delhi Amrit Bharat',
    category: 'Amrit Bharat',
    fromCode: 'RJPB',
    toCode: 'NDLS',
    departureTime: '19:45',
    arrivalTime: '13:10',
    dayOffset: 1,
    durationMinutes: 1045,
    durationLabel: '17h 25m',
    distanceKm: 1004,
    runsOn: [true, false, true, false, true, false, true],
    pantry: true,
    amenities: ['Push-Pull Locos', 'Cushioned Non-AC', 'CCTV & USB'],
    classes: [
      { classCode: '2S', className: 'Second Sitting', baseFare: 335, statusType: 'AVAILABLE', statusLabel: 'AVL 96', count: 96 },
      { classCode: 'SL', className: 'Sleeper', baseFare: 560, statusType: 'AVAILABLE', statusLabel: 'AVL 52', count: 52 },
    ],
    route: [
      { stationCode: 'RJPB', stationName: 'Rajendra Nagar Terminal', arrives: 'Origin', departs: '19:45', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 3' },
      { stationCode: 'PNBE', stationName: 'Patna Jn', arrives: '19:58', departs: '20:05', haltMinutes: 7, distanceKm: 3, day: 1, platform: 'PF 4' },
      { stationCode: 'DDU', stationName: 'DDU Jn', arrives: '23:25', departs: '23:35', haltMinutes: 10, distanceKm: 215, day: 1, platform: 'PF 5' },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Jn', arrives: '02:05', departs: '02:10', haltMinutes: 5, distanceKm: 368, day: 2, platform: 'PF 4' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '05:10', departs: '05:15', haltMinutes: 5, distanceKm: 564, day: 2, platform: 'PF 3' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '13:10', departs: 'Dest', haltMinutes: 0, distanceKm: 1004, day: 2, platform: 'PF 8' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '5 mins ago',
      averageSpeedKmph: 68,
      nextStationNote: 'Running smoothly via Kanpur Central',
    },
  },
  {
    number: '12595',
    name: 'Gorakhpur–Anand Vihar Humsafar',
    category: 'Humsafar',
    fromCode: 'LKO',
    toCode: 'ANVT',
    departureTime: '23:45',
    arrivalTime: '08:50',
    dayOffset: 1,
    durationMinutes: 545,
    durationLabel: '9h 05m',
    distanceKm: 492,
    runsOn: [false, true, false, true, false, false, true],
    pantry: true,
    amenities: ['All AC 3-Tier', 'LED Berth Displays', 'Vending Machines'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 1280, statusType: 'AVAILABLE', statusLabel: 'AVL 61', count: 61 },
    ],
    route: [
      { stationCode: 'LKO', stationName: 'Lucknow Charbagh', arrives: 'Origin', departs: '23:45', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 2' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '01:25', departs: '01:30', haltMinutes: 5, distanceKm: 74, day: 2, platform: 'PF 6' },
      { stationCode: 'ANVT', stationName: 'Anand Vihar Terminal', arrives: '08:50', departs: 'Dest', haltMinutes: 0, distanceKm: 492, day: 2, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 1,
      delayMinutes: 0,
      lastUpdated: '2 mins ago',
      averageSpeedKmph: 74,
      nextStationNote: 'Departed Kanpur Central on time',
    },
  },
  {
    number: '22409',
    name: 'Gaya–Anand Vihar Garib Rath',
    category: 'Garib Rath',
    fromCode: 'GAYA',
    toCode: 'ANVT',
    departureTime: '19:35',
    arrivalTime: '08:55',
    dayOffset: 1,
    durationMinutes: 800,
    durationLabel: '13h 20m',
    distanceKm: 992,
    runsOn: [false, false, false, false, false, false, true],
    pantry: false,
    amenities: ['Economy AC 3-Tier', 'E-Catering Available', 'High Demand'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 945, statusType: 'AVAILABLE', statusLabel: 'AVL 39', count: 39 },
    ],
    route: [
      { stationCode: 'GAYA', stationName: 'Gaya Jn', arrives: 'Origin', departs: '19:35', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 2' },
      { stationCode: 'PNBE', stationName: 'Patna Jn', arrives: '21:10', departs: '21:20', haltMinutes: 10, distanceKm: 92, day: 1, platform: 'PF 3' },
      { stationCode: 'DDU', stationName: 'DDU Jn', arrives: '00:25', departs: '00:35', haltMinutes: 10, distanceKm: 304, day: 2, platform: 'PF 2' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '04:10', departs: '04:15', haltMinutes: 5, distanceKm: 653, day: 2, platform: 'PF 5' },
      { stationCode: 'ANVT', stationName: 'Anand Vihar Terminal', arrives: '08:55', departs: 'Dest', haltMinutes: 0, distanceKm: 992, day: 2, platform: 'PF 3' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 76,
      nextStationNote: 'Running on time toward Kanpur Central',
    },
  },
  {
    number: '12953',
    name: 'August Kranti Rajdhani',
    category: 'Rajdhani',
    fromCode: 'NDLS',
    toCode: 'MMCT',
    departureTime: '17:15',
    arrivalTime: '10:05',
    dayOffset: 1,
    durationMinutes: 1010,
    durationLabel: '16h 50m',
    distanceKm: 1378,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['Pantry Included', 'LHB Coaches', 'USB Charging'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2180, statusType: 'AVAILABLE', statusLabel: 'AVL 27', count: 27, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3065, statusType: 'RAC', statusLabel: 'RAC 9', count: 9, confirmChance: '88% chance', cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 5190, statusType: 'AVAILABLE', statusLabel: 'AVL 3', count: 3, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: 'Origin', departs: '17:15', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 2' },
      { stationCode: 'MTJ', stationName: 'Mathura Jn', arrives: '18:58', departs: '19:00', haltMinutes: 2, distanceKm: 134, day: 1, platform: 'PF 2' },
      { stationCode: 'KOTA', stationName: 'Kota Jn', arrives: '22:15', departs: '22:25', haltMinutes: 10, distanceKm: 458, day: 1, platform: 'PF 1' },
      { stationCode: 'BRC', stationName: 'Vadodara Jn', arrives: '04:40', departs: '04:50', haltMinutes: 10, distanceKm: 985, day: 2, platform: 'PF 2' },
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrives: '10:05', departs: 'Dest', haltMinutes: 0, distanceKm: 1378, day: 2, platform: 'PF 4' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 11,
      lastUpdated: '5 mins ago',
      averageSpeedKmph: 82,
      nextStationNote: 'Delayed 11 min due to signal clearance near Kota',
    },
  },
  {
    number: '12393',
    name: 'Sampoorna Kranti Express',
    category: 'Superfast',
    fromCode: 'PNBE',
    toCode: 'NDLS',
    departureTime: '19:25',
    arrivalTime: '07:55',
    dayOffset: 1,
    durationMinutes: 750,
    durationLabel: '12h 30m',
    distanceKm: 1001,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['E-Catering', 'LHB Coaches', 'High Priority'],
    classes: [
      { classCode: 'SL', className: 'Sleeper', baseFare: 515, statusType: 'RAC', statusLabel: 'RAC 12', count: 12, confirmChance: '84% chance' },
      { classCode: '3E', className: 'AC 3 Economy', baseFare: 1245, statusType: 'AVAILABLE', statusLabel: 'AVL 48', count: 48 },
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 1365, statusType: 'AVAILABLE', statusLabel: 'AVL 29', count: 29 },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 1940, statusType: 'AVAILABLE', statusLabel: 'AVL 9', count: 9 },
    ],
    route: [
      { stationCode: 'PNBE', stationName: 'Patna Jn', arrives: 'Origin', departs: '19:25', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'DDU', stationName: 'DDU Jn', arrives: '22:22', departs: '22:32', haltMinutes: 10, distanceKm: 212, day: 1, platform: 'PF 4' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '02:30', departs: '02:35', haltMinutes: 5, distanceKm: 561, day: 2, platform: 'PF 2' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '07:55', departs: 'Dest', haltMinutes: 0, distanceKm: 1001, day: 2, platform: 'PF 14' },
    ],
    liveStatus: {
      currentStopIndex: 1,
      delayMinutes: 4,
      lastUpdated: '3 mins ago',
      averageSpeedKmph: 80,
      nextStationNote: 'Crossed DDU Jn · Minor 4 min lag',
    },
  },
  {
    number: '12245',
    name: 'Howrah–Bengaluru Duronto',
    category: 'Duronto',
    fromCode: 'HWH',
    toCode: 'SBC',
    departureTime: '10:50',
    arrivalTime: '16:00',
    dayOffset: 1,
    durationMinutes: 1750,
    durationLabel: '29h 10m',
    distanceKm: 1945,
    runsOn: [false, true, true, false, true, true, true],
    pantry: true,
    amenities: ['Non-Stop Trunk Run', 'All-Inclusive Pantry', 'LHB Coaches'],
    classes: [
      { classCode: 'SL', className: 'Sleeper', baseFare: 785, statusType: 'AVAILABLE', statusLabel: 'AVL 54', count: 54 },
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2790, statusType: 'AVAILABLE', statusLabel: 'AVL 22', count: 22, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3920, statusType: 'AVAILABLE', statusLabel: 'AVL 9', count: 9, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'HWH', stationName: 'Howrah Jn', arrives: 'Origin', departs: '10:50', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 17' },
      { stationCode: 'VSKP', stationName: 'Visakhapatnam', arrives: '22:45', departs: '23:05', haltMinutes: 20, distanceKm: 880, day: 1, platform: 'PF 3' },
      { stationCode: 'BZA', stationName: 'Vijayawada', arrives: '04:20', departs: '04:30', haltMinutes: 10, distanceKm: 1230, day: 2, platform: 'PF 1' },
      { stationCode: 'SBC', stationName: 'KSR Bengaluru', arrives: '16:00', departs: 'Dest', haltMinutes: 0, distanceKm: 1945, day: 2, platform: 'PF 5' },
    ],
    liveStatus: {
      currentStopIndex: 1,
      delayMinutes: 0,
      lastUpdated: '4 mins ago',
      averageSpeedKmph: 79,
      nextStationNote: 'Running smoothly along East Coast corridor',
    },
  },
  {
    number: '15557',
    name: 'Darbhanga–Anand Vihar Amrit Bharat',
    category: 'Amrit Bharat',
    fromCode: 'PNBE',
    toCode: 'ANVT',
    departureTime: '17:30',
    arrivalTime: '12:35',
    dayOffset: 1,
    durationMinutes: 1145,
    durationLabel: '19h 05m',
    distanceKm: 1030,
    runsOn: [true, false, false, true, false, false, false],
    pantry: true,
    amenities: ['Push-Pull Twin Locos', 'Cushioned Seats', 'Mobile Charging'],
    classes: [
      { classCode: '2S', className: 'Second Sitting', baseFare: 345, statusType: 'AVAILABLE', statusLabel: 'AVL 84', count: 84 },
      { classCode: 'SL', className: 'Sleeper', baseFare: 575, statusType: 'AVAILABLE', statusLabel: 'AVL 41', count: 41 },
    ],
    route: [
      { stationCode: 'PNBE', stationName: 'Patna Jn', arrives: 'Origin', departs: '17:30', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 5' },
      { stationCode: 'LKO', stationName: 'Lucknow Charbagh', arrives: '03:15', departs: '03:25', haltMinutes: 10, distanceKm: 525, day: 2, platform: 'PF 3' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '05:00', departs: '05:05', haltMinutes: 5, distanceKm: 599, day: 2, platform: 'PF 2' },
      { stationCode: 'ANVT', stationName: 'Anand Vihar Terminal', arrives: '12:35', departs: 'Dest', haltMinutes: 0, distanceKm: 1030, day: 2, platform: 'PF 4' },
    ],
    liveStatus: {
      currentStopIndex: 1,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 66,
      nextStationNote: 'Running on schedule approaching Lucknow Charbagh',
    },
  },
  {
    number: '22913',
    name: 'Bandra–Patna Humsafar Express',
    category: 'Humsafar',
    fromCode: 'MMCT',
    toCode: 'PNBE',
    departureTime: '12:55',
    arrivalTime: '22:15',
    dayOffset: 1,
    durationMinutes: 1990,
    durationLabel: '33h 20m',
    distanceKm: 1756,
    runsOn: [false, false, false, false, false, false, true],
    pantry: true,
    amenities: ['All AC 3-Tier', 'LED Coach Displays', 'Coffee Vending'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2150, statusType: 'AVAILABLE', statusLabel: 'AVL 47', count: 47 },
      { classCode: 'SL', className: 'Sleeper', baseFare: 720, statusType: 'AVAILABLE', statusLabel: 'AVL 63', count: 63 },
    ],
    route: [
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrives: 'Origin', departs: '12:55', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 3' },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', arrives: '02:10', departs: '02:20', haltMinutes: 10, distanceKm: 825, day: 2, platform: 'PF 2' },
      { stationCode: 'PRYJ', stationName: 'Prayagraj Jn', arrives: '14:40', departs: '14:50', haltMinutes: 10, distanceKm: 1412, day: 2, platform: 'PF 5' },
      { stationCode: 'PNBE', stationName: 'Patna Jn', arrives: '22:15', departs: 'Dest', haltMinutes: 0, distanceKm: 1756, day: 2, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '2 mins ago',
      averageSpeedKmph: 72,
      nextStationNote: 'Departed Prayagraj Jn on time toward Patna',
    },
  },
  {
    number: '12909',
    name: 'Mumbai–New Delhi Garib Rath',
    category: 'Garib Rath',
    fromCode: 'MMCT',
    toCode: 'NDLS',
    departureTime: '17:30',
    arrivalTime: '10:15',
    dayOffset: 1,
    durationMinutes: 1005,
    durationLabel: '16h 45m',
    distanceKm: 1366,
    runsOn: [false, true, false, true, false, true, false],
    pantry: false,
    amenities: ['Economy AC 3-Tier', 'E-Catering Ready', 'Fast Overnight'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 1120, statusType: 'AVAILABLE', statusLabel: 'AVL 53', count: 53 },
    ],
    route: [
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrives: 'Origin', departs: '17:30', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 2' },
      { stationCode: 'ADI', stationName: 'Ahmedabad Jn', arrives: '00:10', departs: '00:20', haltMinutes: 10, distanceKm: 492, day: 2, platform: 'PF 4' },
      { stationCode: 'JP', stationName: 'Jaipur Jn', arrives: '05:45', departs: '05:50', haltMinutes: 5, distanceKm: 1060, day: 2, platform: 'PF 1' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '10:15', departs: 'Dest', haltMinutes: 0, distanceKm: 1366, day: 2, platform: 'PF 7' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 82,
      nextStationNote: 'Running smoothly after Jaipur Jn toward New Delhi',
    },
  },
  // Additional Vande Bharat Express services
  {
    number: '22439',
    name: 'New Delhi–SMVD Katra Vande Bharat',
    category: 'Vande Bharat',
    fromCode: 'NDLS',
    toCode: 'SVDK',
    departureTime: '06:00',
    arrivalTime: '14:05',
    dayOffset: 0,
    durationMinutes: 485,
    durationLabel: '8h 05m',
    distanceKm: 655,
    runsOn: [true, true, false, true, true, true, true],
    pantry: true,
    amenities: ['160 km/h Rated', 'Heating & Anti-Frost Glass', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1625, statusType: 'AVAILABLE', statusLabel: 'AVL 92', count: 92, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 3015, statusType: 'AVAILABLE', statusLabel: 'AVL 18', count: 18, cateringIncluded: true },
      { classCode: '3A', className: 'VB Sleeper 3A', baseFare: 2210, statusType: 'AVAILABLE', statusLabel: 'AVL 31', count: 31, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: 'Origin', departs: '06:00', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 16' },
      { stationCode: 'UMB', stationName: 'Ambala Cantt', arrives: '08:10', departs: '08:12', haltMinutes: 2, distanceKm: 198, day: 1, platform: 'PF 1' },
      { stationCode: 'LDH', stationName: 'Ludhiana Jn', arrives: '09:19', departs: '09:21', haltMinutes: 2, distanceKm: 312, day: 1, platform: 'PF 2' },
      { stationCode: 'JAT', stationName: 'Jammu Tawi', arrives: '12:40', departs: '12:42', haltMinutes: 2, distanceKm: 577, day: 1, platform: 'PF 1' },
      { stationCode: 'SVDK', stationName: 'SMVD Katra', arrives: '14:05', departs: 'Dest', haltMinutes: 0, distanceKm: 655, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 89,
      nextStationNote: 'Running on schedule toward Jammu Tawi',
    },
  },
  {
    number: '20901',
    name: 'Mumbai Central–Gandhinagar Vande Bharat',
    category: 'Vande Bharat',
    fromCode: 'MMCT',
    toCode: 'ADI',
    departureTime: '06:00',
    arrivalTime: '11:25',
    dayOffset: 0,
    durationMinutes: 325,
    durationLabel: '5h 25m',
    distanceKm: 492,
    runsOn: [true, true, true, true, true, true, false],
    pantry: true,
    amenities: ['Western Corridor Flagship', 'Rotating EC Seats', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1275, statusType: 'AVAILABLE', statusLabel: 'AVL 104', count: 104, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 2445, statusType: 'AVAILABLE', statusLabel: 'AVL 22', count: 22, cateringIncluded: true },
      { classCode: '3A', className: 'VB Sleeper 3A', baseFare: 1790, statusType: 'AVAILABLE', statusLabel: 'AVL 28', count: 28, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrives: 'Origin', departs: '06:00', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'ST', stationName: 'Surat', arrives: '08:50', departs: '08:53', haltMinutes: 3, distanceKm: 263, day: 1, platform: 'PF 1' },
      { stationCode: 'BRC', stationName: 'Vadodara Jn', arrives: '10:13', departs: '10:16', haltMinutes: 3, distanceKm: 392, day: 1, platform: 'PF 1' },
      { stationCode: 'ADI', stationName: 'Ahmedabad Jn', arrives: '11:25', departs: 'Dest', haltMinutes: 0, distanceKm: 492, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 1,
      delayMinutes: 0,
      lastUpdated: '1 min ago',
      averageSpeedKmph: 94,
      nextStationNote: 'Departed Surat on time toward Vadodara Jn',
    },
  },
  {
    number: '20607',
    name: 'Chennai–Mysuru Vande Bharat',
    category: 'Vande Bharat',
    fromCode: 'MAS',
    toCode: 'MYS',
    departureTime: '05:50',
    arrivalTime: '12:20',
    dayOffset: 0,
    durationMinutes: 390,
    durationLabel: '6h 30m',
    distanceKm: 500,
    runsOn: [true, true, false, true, true, true, true],
    pantry: true,
    amenities: ['Automatic Doors', 'South Indian Pantry', 'Rotating EC Seats'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1365, statusType: 'AVAILABLE', statusLabel: 'AVL 86', count: 86, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 2485, statusType: 'AVAILABLE', statusLabel: 'AVL 14', count: 14, cateringIncluded: true },
      { classCode: '3A', className: 'VB Sleeper 3A', baseFare: 1850, statusType: 'AVAILABLE', statusLabel: 'AVL 24', count: 24, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'MAS', stationName: 'MGR Chennai Central', arrives: 'Origin', departs: '05:50', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 4' },
      { stationCode: 'KPD', stationName: 'Katpadi Jn', arrives: '07:13', departs: '07:15', haltMinutes: 2, distanceKm: 130, day: 1, platform: 'PF 1' },
      { stationCode: 'SBC', stationName: 'KSR Bengaluru', arrives: '10:20', departs: '10:25', haltMinutes: 5, distanceKm: 362, day: 1, platform: 'PF 6' },
      { stationCode: 'MYS', stationName: 'Mysuru Jn', arrives: '12:20', departs: 'Dest', haltMinutes: 0, distanceKm: 500, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 84,
      nextStationNote: 'Cleared KSR Bengaluru on time toward Mysuru Jn',
    },
  },
  {
    number: '20171',
    name: 'Rani Kamalapati–Nizamuddin Vande Bharat',
    category: 'Vande Bharat',
    fromCode: 'BPL',
    toCode: 'NZM',
    departureTime: '05:40',
    arrivalTime: '13:10',
    dayOffset: 0,
    durationMinutes: 450,
    durationLabel: '7h 30m',
    distanceKm: 702,
    runsOn: [true, true, true, true, true, false, true],
    pantry: true,
    amenities: ['160 km/h Capable', 'Panoramic Windows', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1735, statusType: 'AVAILABLE', statusLabel: 'AVL 78', count: 78, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 3185, statusType: 'AVAILABLE', statusLabel: 'AVL 11', count: 11, cateringIncluded: true },
      { classCode: '3A', className: 'VB Sleeper 3A', baseFare: 2290, statusType: 'AVAILABLE', statusLabel: 'AVL 29', count: 29, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'BPL', stationName: 'Bhopal / Rani Kamalapati', arrives: 'Origin', departs: '05:40', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'VGLJ', stationName: 'Virangana Lakshmibai Jhansi', arrives: '08:46', departs: '08:48', haltMinutes: 2, distanceKm: 292, day: 1, platform: 'PF 2' },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrives: '11:23', departs: '11:25', haltMinutes: 2, distanceKm: 514, day: 1, platform: 'PF 1' },
      { stationCode: 'NZM', stationName: 'Hazrat Nizamuddin', arrives: '13:10', departs: 'Dest', haltMinutes: 0, distanceKm: 702, day: 1, platform: 'PF 4' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '2 mins ago',
      averageSpeedKmph: 95,
      nextStationNote: 'Running at 135 km/h after Agra Cantt',
    },
  },
  // Additional Rajdhani Express services
  {
    number: '12313',
    name: 'Sealdah–New Delhi Rajdhani',
    category: 'Rajdhani',
    fromCode: 'SDAH',
    toCode: 'NDLS',
    departureTime: '16:50',
    arrivalTime: '10:50',
    dayOffset: 1,
    durationMinutes: 1080,
    durationLabel: '18h 00m',
    distanceKm: 1458,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['Daily Flagship', 'All-Inclusive Pantry', 'LHB Coaches'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2640, statusType: 'AVAILABLE', statusLabel: 'AVL 33', count: 33, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3680, statusType: 'AVAILABLE', statusLabel: 'AVL 12', count: 12, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 6080, statusType: 'AVAILABLE', statusLabel: 'AVL 3', count: 3, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'SDAH', stationName: 'Sealdah', arrives: 'Origin', departs: '16:50', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 9A' },
      { stationCode: 'DHN', stationName: 'Dhanbad Jn', arrives: '20:25', departs: '20:30', haltMinutes: 5, distanceKm: 263, day: 1, platform: 'PF 2' },
      { stationCode: 'GAYA', stationName: 'Gaya Jn', arrives: '23:05', departs: '23:07', haltMinutes: 2, distanceKm: 450, day: 1, platform: 'PF 1' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '05:25', departs: '05:30', haltMinutes: 5, distanceKm: 1018, day: 2, platform: 'PF 1' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '10:50', departs: 'Dest', haltMinutes: 0, distanceKm: 1458, day: 2, platform: 'PF 15' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 85,
      nextStationNote: 'Departed Gaya Jn on schedule',
    },
  },
  {
    number: '22691',
    name: 'Bengaluru–Nizamuddin Rajdhani',
    category: 'Rajdhani',
    fromCode: 'SBC',
    toCode: 'NZM',
    departureTime: '20:00',
    arrivalTime: '05:30',
    dayOffset: 2,
    durationMinutes: 2010,
    durationLabel: '33h 30m',
    distanceKm: 2368,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['Daily Deccan Trunk', 'All-Inclusive Pantry', 'Bio-Vacuum'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 3190, statusType: 'AVAILABLE', statusLabel: 'AVL 41', count: 41, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 4480, statusType: 'AVAILABLE', statusLabel: 'AVL 15', count: 15, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 7420, statusType: 'AVAILABLE', statusLabel: 'AVL 4', count: 4, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'SBC', stationName: 'KSR Bengaluru', arrives: 'Origin', departs: '20:00', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'SC', stationName: 'Secunderabad Jn', arrives: '07:10', departs: '07:25', haltMinutes: 15, distanceKm: 632, day: 2, platform: 'PF 1' },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', arrives: '20:55', departs: '21:05', haltMinutes: 10, distanceKm: 1666, day: 2, platform: 'PF 2' },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrives: '02:55', departs: '02:57', haltMinutes: 2, distanceKm: 2178, day: 3, platform: 'PF 1' },
      { stationCode: 'NZM', stationName: 'Hazrat Nizamuddin', arrives: '05:30', departs: 'Dest', haltMinutes: 0, distanceKm: 2368, day: 3, platform: 'PF 3' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '3 mins ago',
      averageSpeedKmph: 76,
      nextStationNote: 'Running smoothly after Bhopal Jn',
    },
  },
  {
    number: '12433',
    name: 'Chennai Central–Nizamuddin Rajdhani',
    category: 'Rajdhani',
    fromCode: 'MAS',
    toCode: 'NZM',
    departureTime: '06:05',
    arrivalTime: '10:35',
    dayOffset: 1,
    durationMinutes: 1710,
    durationLabel: '28h 30m',
    distanceKm: 2175,
    runsOn: [false, false, false, false, true, false, true],
    pantry: true,
    amenities: ['Grand Trunk Slot', 'South Indian & North Pantry', 'LHB Coaches'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 3040, statusType: 'AVAILABLE', statusLabel: 'AVL 29', count: 29, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 4250, statusType: 'AVAILABLE', statusLabel: 'AVL 9', count: 9, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 7110, statusType: 'RAC', statusLabel: 'RAC 2', count: 2, confirmChance: '91% chance', cateringIncluded: true },
    ],
    route: [
      { stationCode: 'MAS', stationName: 'MGR Chennai Central', arrives: 'Origin', departs: '06:05', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 5' },
      { stationCode: 'BZA', stationName: 'Vijayawada Jn', arrives: '11:45', departs: '11:55', haltMinutes: 10, distanceKm: 431, day: 1, platform: 'PF 1' },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', arrives: '02:05', departs: '02:13', haltMinutes: 8, distanceKm: 1473, day: 2, platform: 'PF 1' },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrives: '08:10', departs: '08:12', haltMinutes: 2, distanceKm: 1985, day: 2, platform: 'PF 2' },
      { stationCode: 'NZM', stationName: 'Hazrat Nizamuddin', arrives: '10:35', departs: 'Dest', haltMinutes: 0, distanceKm: 2175, day: 2, platform: 'PF 5' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '4 mins ago',
      averageSpeedKmph: 79,
      nextStationNote: 'Running on time toward Agra Cantt',
    },
  },
  {
    number: '22823',
    name: 'Bhubaneswar–New Delhi Tejas Rajdhani',
    category: 'Rajdhani',
    fromCode: 'BBS',
    toCode: 'NDLS',
    departureTime: '09:30',
    arrivalTime: '09:55',
    dayOffset: 1,
    durationMinutes: 1465,
    durationLabel: '24h 25m',
    distanceKm: 1732,
    runsOn: [true, true, false, false, true, true, false],
    pantry: true,
    amenities: ['Tejas Smart Rake', 'All-Inclusive Pantry', 'Coastal Trunk'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2820, statusType: 'AVAILABLE', statusLabel: 'AVL 37', count: 37, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3940, statusType: 'AVAILABLE', statusLabel: 'AVL 14', count: 14, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 6590, statusType: 'AVAILABLE', statusLabel: 'AVL 4', count: 4, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'BBS', stationName: 'Bhubaneswar', arrives: 'Origin', departs: '09:30', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'TATA', stationName: 'Tatanagar Jn', arrives: '15:30', departs: '15:35', haltMinutes: 5, distanceKm: 416, day: 1, platform: 'PF 2' },
      { stationCode: 'GAYA', stationName: 'Gaya Jn', arrives: '21:55', departs: '21:58', haltMinutes: 3, distanceKm: 734, day: 1, platform: 'PF 1' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '04:20', departs: '04:25', haltMinutes: 5, distanceKm: 1292, day: 2, platform: 'PF 3' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '09:55', departs: 'Dest', haltMinutes: 0, distanceKm: 1732, day: 2, platform: 'PF 16' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 76,
      nextStationNote: 'Running smoothly after Gaya Jn',
    },
  },
  // Additional Duronto Express services
  {
    number: '12263',
    name: 'Pune–Nizamuddin Duronto',
    category: 'Duronto',
    fromCode: 'PUNE',
    toCode: 'NZM',
    departureTime: '11:10',
    arrivalTime: '06:45',
    dayOffset: 1,
    durationMinutes: 1175,
    durationLabel: '19h 35m',
    distanceKm: 1528,
    runsOn: [false, true, false, false, true, false, false],
    pantry: true,
    amenities: ['Non-Stop Trunk Run', 'All-Inclusive Pantry', 'LHB Coaches'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2390, statusType: 'AVAILABLE', statusLabel: 'AVL 31', count: 31, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3340, statusType: 'AVAILABLE', statusLabel: 'AVL 11', count: 11, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 5580, statusType: 'AVAILABLE', statusLabel: 'AVL 3', count: 3, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'PUNE', stationName: 'Pune Jn', arrives: 'Origin', departs: '11:10', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'BSR', stationName: 'Vasai Road', arrives: '14:25', departs: '14:30', haltMinutes: 5, distanceKm: 196, day: 1, platform: 'PF 6' },
      { stationCode: 'BRC', stationName: 'Vadodara Jn', arrives: '19:15', departs: '19:25', haltMinutes: 10, distanceKm: 535, day: 1, platform: 'PF 2' },
      { stationCode: 'KOTA', stationName: 'Kota Jn', arrives: '01:25', departs: '01:35', haltMinutes: 10, distanceKm: 1063, day: 2, platform: 'PF 1' },
      { stationCode: 'NZM', stationName: 'Hazrat Nizamuddin', arrives: '06:45', departs: 'Dest', haltMinutes: 0, distanceKm: 1528, day: 2, platform: 'PF 4' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '3 mins ago',
      averageSpeedKmph: 80,
      nextStationNote: 'Running smoothly toward Kota Jn',
    },
  },
  {
    number: '12267',
    name: 'Mumbai Central–Ahmedabad AC Duronto',
    category: 'Duronto',
    fromCode: 'MMCT',
    toCode: 'ADI',
    departureTime: '23:10',
    arrivalTime: '05:55',
    dayOffset: 1,
    durationMinutes: 405,
    durationLabel: '6h 45m',
    distanceKm: 492,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['Zero Commercial Stops', 'All-AC Overnight', 'Fresh Linen Kit'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 1210, statusType: 'AVAILABLE', statusLabel: 'AVL 49', count: 49, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 1680, statusType: 'AVAILABLE', statusLabel: 'AVL 17', count: 17, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 2690, statusType: 'AVAILABLE', statusLabel: 'AVL 5', count: 5, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrives: 'Origin', departs: '23:10', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 3' },
      { stationCode: 'ADI', stationName: 'Ahmedabad Jn', arrives: '05:55', departs: 'Dest', haltMinutes: 0, distanceKm: 492, day: 2, platform: 'PF 2' },
    ],
    liveStatus: {
      currentStopIndex: 0,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 85,
      nextStationNote: 'Non-stop overnight run to Ahmedabad Jn',
    },
  },
  {
    number: '12285',
    name: 'Secunderabad–Nizamuddin Duronto',
    category: 'Duronto',
    fromCode: 'SC',
    toCode: 'NZM',
    departureTime: '13:10',
    arrivalTime: '10:35',
    dayOffset: 1,
    durationMinutes: 1285,
    durationLabel: '21h 25m',
    distanceKm: 1661,
    runsOn: [true, false, false, true, false, false, false],
    pantry: true,
    amenities: ['Deccan Non-Stop', 'All-Inclusive Pantry', 'LHB Coaches'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2540, statusType: 'AVAILABLE', statusLabel: 'AVL 38', count: 38, cateringIncluded: true },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3560, statusType: 'AVAILABLE', statusLabel: 'AVL 12', count: 12, cateringIncluded: true },
      { classCode: '1A', className: 'First AC', baseFare: 5890, statusType: 'AVAILABLE', statusLabel: 'AVL 3', count: 3, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'SC', stationName: 'Secunderabad Jn', arrives: 'Origin', departs: '13:10', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'NGP', stationName: 'Nagpur Jn', arrives: '20:45', departs: '20:55', haltMinutes: 10, distanceKm: 575, day: 1, platform: 'PF 1' },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', arrives: '02:05', departs: '02:13', haltMinutes: 8, distanceKm: 963, day: 2, platform: 'PF 1' },
      { stationCode: 'NZM', stationName: 'Hazrat Nizamuddin', arrives: '10:35', departs: 'Dest', haltMinutes: 0, distanceKm: 1661, day: 2, platform: 'PF 2' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '2 mins ago',
      averageSpeedKmph: 81,
      nextStationNote: 'Running smoothly after Bhopal Jn',
    },
  },
  // Additional Tejas Express services
  {
    number: '82501',
    name: 'Lucknow–New Delhi IRCTC Tejas',
    category: 'Tejas',
    fromCode: 'LKO',
    toCode: 'NDLS',
    departureTime: '06:10',
    arrivalTime: '12:25',
    dayOffset: 0,
    durationMinutes: 375,
    durationLabel: '6h 15m',
    distanceKm: 511,
    runsOn: [true, false, true, true, true, true, true],
    pantry: true,
    amenities: ['IRCTC Corporate Train', 'Hostess Service', 'LCD Seat Screens'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1520, statusType: 'AVAILABLE', statusLabel: 'AVL 66', count: 66, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 2680, statusType: 'AVAILABLE', statusLabel: 'AVL 14', count: 14, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'LKO', stationName: 'Lucknow Charbagh', arrives: 'Origin', departs: '06:10', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'CNB', stationName: 'Kanpur Central', arrives: '07:20', departs: '07:25', haltMinutes: 5, distanceKm: 74, day: 1, platform: 'PF 2' },
      { stationCode: 'GZB', stationName: 'Ghaziabad', arrives: '11:45', departs: '11:47', haltMinutes: 2, distanceKm: 491, day: 1, platform: 'PF 2' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '12:25', departs: 'Dest', haltMinutes: 0, distanceKm: 511, day: 1, platform: 'PF 9' },
    ],
    liveStatus: {
      currentStopIndex: 1,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 86,
      nextStationNote: 'Departed Kanpur Central on time',
    },
  },
  {
    number: '82901',
    name: 'Ahmedabad–Mumbai Central IRCTC Tejas',
    category: 'Tejas',
    fromCode: 'ADI',
    toCode: 'MMCT',
    departureTime: '06:40',
    arrivalTime: '13:05',
    dayOffset: 0,
    durationMinutes: 385,
    durationLabel: '6h 25m',
    distanceKm: 492,
    runsOn: [true, true, true, false, true, true, true],
    pantry: true,
    amenities: ['IRCTC Corporate Train', 'Delay Compensation Cover', 'Executive Lounge Access'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1490, statusType: 'AVAILABLE', statusLabel: 'AVL 72', count: 72, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 2595, statusType: 'AVAILABLE', statusLabel: 'AVL 15', count: 15, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'ADI', stationName: 'Ahmedabad Jn', arrives: 'Origin', departs: '06:40', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'BRC', stationName: 'Vadodara Jn', arrives: '07:50', departs: '07:55', haltMinutes: 5, distanceKm: 100, day: 1, platform: 'PF 1' },
      { stationCode: 'ST', stationName: 'Surat', arrives: '09:30', departs: '09:35', haltMinutes: 5, distanceKm: 229, day: 1, platform: 'PF 1' },
      { stationCode: 'MMCT', stationName: 'Mumbai Central', arrives: '13:05', departs: 'Dest', haltMinutes: 0, distanceKm: 492, day: 1, platform: 'PF 2' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '2 mins ago',
      averageSpeedKmph: 84,
      nextStationNote: 'Running smoothly after Surat',
    },
  },
  {
    number: '22671',
    name: 'Chennai–Madurai Tejas Express',
    category: 'Tejas',
    fromCode: 'MAS',
    toCode: 'MDU',
    departureTime: '06:00',
    arrivalTime: '12:15',
    dayOffset: 0,
    durationMinutes: 375,
    durationLabel: '6h 15m',
    distanceKm: 493,
    runsOn: [true, true, true, false, true, true, true],
    pantry: true,
    amenities: ['South India Tejas', 'LCD Infotainment', 'Bio-Vacuum'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1380, statusType: 'AVAILABLE', statusLabel: 'AVL 81', count: 81, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 2490, statusType: 'AVAILABLE', statusLabel: 'AVL 12', count: 12, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'MAS', stationName: 'Chennai Egmore / Central', arrives: 'Origin', departs: '06:00', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 4' },
      { stationCode: 'TPJ', stationName: 'Tiruchchirappalli Jn', arrives: '10:00', departs: '10:05', haltMinutes: 5, distanceKm: 337, day: 1, platform: 'PF 1' },
      { stationCode: 'MDU', stationName: 'Madurai Jn', arrives: '12:15', departs: 'Dest', haltMinutes: 0, distanceKm: 493, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 1,
      delayMinutes: 0,
      lastUpdated: '3 mins ago',
      averageSpeedKmph: 85,
      nextStationNote: 'On schedule approaching Madurai Jn',
    },
  },
  // Additional Amrit Bharat Express services
  {
    number: '13434',
    name: 'Malda Town–SMVT Bengaluru Amrit Bharat',
    category: 'Amrit Bharat',
    fromCode: 'MLDT',
    toCode: 'SBC',
    departureTime: '08:50',
    arrivalTime: '03:00',
    dayOffset: 2,
    durationMinutes: 2530,
    durationLabel: '42h 10m',
    distanceKm: 2272,
    runsOn: [false, false, false, false, false, false, true],
    pantry: true,
    amenities: ['Twin Push-Pull Locos', 'Cushioned Berths', 'Zero-Jerk Ride'],
    classes: [
      { classCode: '2S', className: 'Second Sitting', baseFare: 525, statusType: 'AVAILABLE', statusLabel: 'AVL 112', count: 112 },
      { classCode: 'SL', className: 'Sleeper', baseFare: 890, statusType: 'AVAILABLE', statusLabel: 'AVL 64', count: 64 },
    ],
    route: [
      { stationCode: 'MLDT', stationName: 'Malda Town', arrives: 'Origin', departs: '08:50', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'BBS', stationName: 'Bhubaneswar', arrives: '21:10', departs: '21:20', haltMinutes: 10, distanceKm: 762, day: 1, platform: 'PF 3' },
      { stationCode: 'VSKP', stationName: 'Visakhapatnam', arrives: '04:05', departs: '04:25', haltMinutes: 20, distanceKm: 1205, day: 2, platform: 'PF 2' },
      { stationCode: 'SBC', stationName: 'KSR / SMVT Bengaluru', arrives: '03:00', departs: 'Dest', haltMinutes: 0, distanceKm: 2272, day: 3, platform: 'PF 4' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '4 mins ago',
      averageSpeedKmph: 64,
      nextStationNote: 'Running on schedule along East Coast',
    },
  },
  {
    number: '19021',
    name: 'Bandra–Gorakhpur Amrit Bharat',
    category: 'Amrit Bharat',
    fromCode: 'BDTS',
    toCode: 'GKP',
    departureTime: '11:45',
    arrivalTime: '20:30',
    dayOffset: 1,
    durationMinutes: 1965,
    durationLabel: '32h 45m',
    distanceKm: 1742,
    runsOn: [false, true, false, false, true, false, false],
    pantry: true,
    amenities: ['Push-Pull Rake', 'Foldable Bottle Holders', 'CCTV Safety'],
    classes: [
      { classCode: '2S', className: 'Second Sitting', baseFare: 445, statusType: 'AVAILABLE', statusLabel: 'AVL 98', count: 98 },
      { classCode: 'SL', className: 'Sleeper', baseFare: 745, statusType: 'AVAILABLE', statusLabel: 'AVL 48', count: 48 },
    ],
    route: [
      { stationCode: 'BDTS', stationName: 'Bandra Terminus', arrives: 'Origin', departs: '11:45', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 2' },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', arrives: '02:35', departs: '02:45', haltMinutes: 10, distanceKm: 820, day: 2, platform: 'PF 3' },
      { stationCode: 'LKO', stationName: 'Lucknow Charbagh', arrives: '14:55', departs: '15:05', haltMinutes: 10, distanceKm: 1470, day: 2, platform: 'PF 4' },
      { stationCode: 'GKP', stationName: 'Gorakhpur Jn', arrives: '20:30', departs: 'Dest', haltMinutes: 0, distanceKm: 1742, day: 2, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 65,
      nextStationNote: 'Cleared Lucknow Charbagh on time',
    },
  },
  // Additional Humsafar Express services
  {
    number: '22887',
    name: 'Howrah–Bengaluru Humsafar',
    category: 'Humsafar',
    fromCode: 'HWH',
    toCode: 'SBC',
    departureTime: '12:40',
    arrivalTime: '20:00',
    dayOffset: 1,
    durationMinutes: 1880,
    durationLabel: '31h 20m',
    distanceKm: 1955,
    runsOn: [false, true, false, false, false, false, false],
    pantry: true,
    amenities: ['All AC 3-Tier', 'Coffee Vending', 'GPS Passenger Displays'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2295, statusType: 'AVAILABLE', statusLabel: 'AVL 52', count: 52 },
    ],
    route: [
      { stationCode: 'HWH', stationName: 'Howrah Jn', arrives: 'Origin', departs: '12:40', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 21' },
      { stationCode: 'BBS', stationName: 'Bhubaneswar', arrives: '18:55', departs: '19:05', haltMinutes: 10, distanceKm: 437, day: 1, platform: 'PF 1' },
      { stationCode: 'VSKP', stationName: 'Visakhapatnam', arrives: '01:05', departs: '01:25', haltMinutes: 20, distanceKm: 880, day: 2, platform: 'PF 4' },
      { stationCode: 'SBC', stationName: 'KSR / SMVT Bengaluru', arrives: '20:00', departs: 'Dest', haltMinutes: 0, distanceKm: 1955, day: 2, platform: 'PF 2' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '3 mins ago',
      averageSpeedKmph: 73,
      nextStationNote: 'Running smoothly after Visakhapatnam',
    },
  },
  {
    number: '19667',
    name: 'Ahmedabad–Mysuru Palace Queen Humsafar',
    category: 'Humsafar',
    fromCode: 'ADI',
    toCode: 'MYS',
    departureTime: '04:05',
    arrivalTime: '15:15',
    dayOffset: 1,
    durationMinutes: 2110,
    durationLabel: '35h 10m',
    distanceKm: 1940,
    runsOn: [true, false, false, false, false, false, false],
    pantry: true,
    amenities: ['AC 3-Tier & Sleeper', 'Curtained Bays', 'Snack Vending'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2240, statusType: 'AVAILABLE', statusLabel: 'AVL 44', count: 44 },
      { classCode: 'SL', className: 'Sleeper', baseFare: 760, statusType: 'AVAILABLE', statusLabel: 'AVL 58', count: 58 },
    ],
    route: [
      { stationCode: 'ADI', stationName: 'Ahmedabad Jn', arrives: 'Origin', departs: '04:05', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 3' },
      { stationCode: 'PUNE', stationName: 'Pune Jn', arrives: '14:20', departs: '14:30', haltMinutes: 10, distanceKm: 635, day: 1, platform: 'PF 2' },
      { stationCode: 'SBC', stationName: 'KSR Bengaluru', arrives: '12:10', departs: '12:20', haltMinutes: 10, distanceKm: 1802, day: 2, platform: 'PF 3' },
      { stationCode: 'MYS', stationName: 'Mysuru Jn', arrives: '15:15', departs: 'Dest', haltMinutes: 0, distanceKm: 1940, day: 2, platform: 'PF 2' },
    ],
    liveStatus: {
      currentStopIndex: 1,
      delayMinutes: 0,
      lastUpdated: '5 mins ago',
      averageSpeedKmph: 69,
      nextStationNote: 'Running on time after Pune Jn',
    },
  },
  // Additional Garib Rath Express services
  {
    number: '12203',
    name: 'Saharsa–Amritsar Garib Rath',
    category: 'Garib Rath',
    fromCode: 'SHC',
    toCode: 'ASR',
    departureTime: '14:30',
    arrivalTime: '21:40',
    dayOffset: 1,
    durationMinutes: 1870,
    durationLabel: '31h 10m',
    distanceKm: 1628,
    runsOn: [true, false, false, true, false, false, true],
    pantry: false,
    amenities: ['Lowest Northern AC Fare', 'E-Catering Ready', 'High-Density 3A'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 1245, statusType: 'AVAILABLE', statusLabel: 'AVL 42', count: 42 },
    ],
    route: [
      { stationCode: 'SHC', stationName: 'Saharsa Jn', arrives: 'Origin', departs: '14:30', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'GKP', stationName: 'Gorakhpur Jn', arrives: '00:10', departs: '00:25', haltMinutes: 15, distanceKm: 445, day: 2, platform: 'PF 2' },
      { stationCode: 'LKO', stationName: 'Lucknow Charbagh', arrives: '05:25', departs: '05:35', haltMinutes: 10, distanceKm: 717, day: 2, platform: 'PF 3' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '13:55', departs: '14:10', haltMinutes: 15, distanceKm: 1180, day: 2, platform: 'PF 6' },
      { stationCode: 'ASR', stationName: 'Amritsar Jn', arrives: '21:40', departs: 'Dest', haltMinutes: 0, distanceKm: 1628, day: 2, platform: 'PF 2' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 68,
      nextStationNote: 'Running smoothly toward New Delhi',
    },
  },
  {
    number: '12735',
    name: 'Secunderabad–Bengaluru Garib Rath',
    category: 'Garib Rath',
    fromCode: 'SC',
    toCode: 'SBC',
    departureTime: '20:30',
    arrivalTime: '08:15',
    dayOffset: 1,
    durationMinutes: 705,
    durationLabel: '11h 45m',
    distanceKm: 632,
    runsOn: [false, false, true, false, true, false, true],
    pantry: false,
    amenities: ['Overnight Economy AC', 'E-Catering Ready', 'Direct IT Corridor'],
    classes: [
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 785, statusType: 'AVAILABLE', statusLabel: 'AVL 64', count: 64 },
    ],
    route: [
      { stationCode: 'SC', stationName: 'Secunderabad Jn', arrives: 'Origin', departs: '20:30', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 4' },
      { stationCode: 'KCG', stationName: 'Kacheguda', arrives: '20:50', departs: '20:55', haltMinutes: 5, distanceKm: 11, day: 1, platform: 'PF 2' },
      { stationCode: 'GTL', stationName: 'Guntakal Jn', arrives: '02:35', departs: '02:40', haltMinutes: 5, distanceKm: 356, day: 2, platform: 'PF 1' },
      { stationCode: 'SBC', stationName: 'KSR / Yesvantpur Bengaluru', arrives: '08:15', departs: 'Dest', haltMinutes: 0, distanceKm: 632, day: 2, platform: 'PF 3' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '2 mins ago',
      averageSpeedKmph: 66,
      nextStationNote: 'Running on time toward Bengaluru',
    },
  },
  // Additional Superfast & Shatabdi Express services
  {
    number: '12001',
    name: 'Rani Kamalapati–New Delhi Shatabdi',
    category: 'Superfast',
    fromCode: 'BPL',
    toCode: 'NDLS',
    departureTime: '15:15',
    arrivalTime: '23:50',
    dayOffset: 0,
    durationMinutes: 515,
    durationLabel: '8h 35m',
    distanceKm: 708,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['150 km/h Shatabdi Slot', 'All-Inclusive Pantry', 'LHB Chair Car'],
    classes: [
      { classCode: 'CC', className: 'Chair Car', baseFare: 1585, statusType: 'AVAILABLE', statusLabel: 'AVL 74', count: 74, cateringIncluded: true },
      { classCode: 'EC', className: 'Executive Chair Car', baseFare: 2890, statusType: 'AVAILABLE', statusLabel: 'AVL 16', count: 16, cateringIncluded: true },
    ],
    route: [
      { stationCode: 'BPL', stationName: 'Bhopal Jn', arrives: 'Origin', departs: '15:15', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
      { stationCode: 'GWL', stationName: 'Gwalior Jn', arrives: '19:45', departs: '19:50', haltMinutes: 5, distanceKm: 395, day: 1, platform: 'PF 1' },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrives: '21:15', departs: '21:20', haltMinutes: 5, distanceKm: 513, day: 1, platform: 'PF 1' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '23:50', departs: 'Dest', haltMinutes: 0, distanceKm: 708, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 92,
      nextStationNote: 'Cleared Agra Cantt on time',
    },
  },
  {
    number: '12627',
    name: 'Karnataka Superfast Express',
    category: 'Superfast',
    fromCode: 'SBC',
    toCode: 'NDLS',
    departureTime: '19:20',
    arrivalTime: '09:00',
    dayOffset: 2,
    durationMinutes: 2260,
    durationLabel: '37h 40m',
    distanceKm: 2406,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['Daily Trunk Express', 'Onboard Pantry', 'LHB Coaches'],
    classes: [
      { classCode: 'SL', className: 'Sleeper', baseFare: 845, statusType: 'AVAILABLE', statusLabel: 'AVL 38', count: 38 },
      { classCode: '3A', className: 'AC 3 Tier', baseFare: 2180, statusType: 'AVAILABLE', statusLabel: 'AVL 24', count: 24 },
      { classCode: '2A', className: 'AC 2 Tier', baseFare: 3120, statusType: 'AVAILABLE', statusLabel: 'AVL 11', count: 11 },
      { classCode: '1A', className: 'First AC', baseFare: 5340, statusType: 'AVAILABLE', statusLabel: 'AVL 2', count: 2 },
    ],
    route: [
      { stationCode: 'SBC', stationName: 'KSR Bengaluru', arrives: 'Origin', departs: '19:20', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 2' },
      { stationCode: 'BPL', stationName: 'Bhopal Jn', arrives: '22:15', departs: '22:25', haltMinutes: 10, distanceKm: 1704, day: 2, platform: 'PF 2' },
      { stationCode: 'AGC', stationName: 'Agra Cantt', arrives: '05:45', departs: '05:50', haltMinutes: 5, distanceKm: 2216, day: 3, platform: 'PF 1' },
      { stationCode: 'NDLS', stationName: 'New Delhi', arrives: '09:00', departs: 'Dest', haltMinutes: 0, distanceKm: 2406, day: 3, platform: 'PF 5' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: '3 mins ago',
      averageSpeedKmph: 74,
      nextStationNote: 'Running smoothly after Agra Cantt',
    },
  },
  {
    number: '12123',
    name: 'Deccan Queen Superfast Express',
    category: 'Superfast',
    fromCode: 'CSMT',
    toCode: 'PUNE',
    departureTime: '17:10',
    arrivalTime: '20:25',
    dayOffset: 0,
    durationMinutes: 195,
    durationLabel: '3h 15m',
    distanceKm: 192,
    runsOn: [true, true, true, true, true, true, true],
    pantry: true,
    amenities: ['Iconic Dining Car', 'Vistadome Coach', 'Western Ghats Scenic'],
    classes: [
      { classCode: '2S', className: 'Second Sitting', baseFare: 115, statusType: 'AVAILABLE', statusLabel: 'AVL 94', count: 94 },
      { classCode: 'CC', className: 'Chair Car', baseFare: 395, statusType: 'AVAILABLE', statusLabel: 'AVL 52', count: 52 },
      { classCode: 'EC', className: 'Executive Vistadome', baseFare: 945, statusType: 'AVAILABLE', statusLabel: 'AVL 11', count: 11 },
    ],
    route: [
      { stationCode: 'CSMT', stationName: 'C Shivaji Mah T', arrives: 'Origin', departs: '17:10', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 10' },
      { stationCode: 'KYN', stationName: 'Kalyan Jn', arrives: '18:02', departs: '18:05', haltMinutes: 3, distanceKm: 53, day: 1, platform: 'PF 4' },
      { stationCode: 'LNL', stationName: 'Lonavala', arrives: '19:22', departs: '19:24', haltMinutes: 2, distanceKm: 128, day: 1, platform: 'PF 2' },
      { stationCode: 'PUNE', stationName: 'Pune Jn', arrives: '20:25', departs: 'Dest', haltMinutes: 0, distanceKm: 192, day: 1, platform: 'PF 1' },
    ],
    liveStatus: {
      currentStopIndex: 2,
      delayMinutes: 0,
      lastUpdated: 'Just now',
      averageSpeedKmph: 72,
      nextStationNote: 'Ascending Bhor Ghat via Lonavala',
    },
  },
];

export interface LiveStationRow {
  trainNumber: string;
  trainName: string;
  origin: string;
  destination: string;
  scheduledArrival: string;
  scheduledDeparture: string;
  platform: string;
  delayMinutes: number;
  etaHours: number;
}

export function getLiveStationBoard(stationCodeInput: string, windowHours: number): LiveStationRow[] {
  const code = stationCodeInput.trim().toUpperCase() || 'GAYA';

  const matchedStops: LiveStationRow[] = [];

  CURATED_TRAINS.forEach((train, idx) => {
    const stop = train.route.find(
      (r) =>
        r.stationCode === code ||
        r.stationName.toUpperCase().includes(code)
    );
    if (stop) {
      matchedStops.push({
        trainNumber: train.number,
        trainName: train.name,
        origin: getStationName(train.fromCode),
        destination: getStationName(train.toCode),
        scheduledArrival: stop.arrives,
        scheduledDeparture: stop.departs,
        platform: stop.platform,
        delayMinutes: train.liveStatus.delayMinutes,
        etaHours: (idx % 3) + 1,
      });
    }
  });

  const stationSpecificTemplates: Record<string, LiveStationRow[]> = {
    GAYA: [
      { trainNumber: '12301', trainName: 'Howrah–NDLS Rajdhani', origin: 'Howrah Jn', destination: 'New Delhi', scheduledArrival: '22:45', scheduledDeparture: '22:48', platform: 'PF 1', delayMinutes: 0, etaHours: 1 },
      { trainNumber: '22409', trainName: 'Gaya–ANVT Garib Rath', origin: 'Gaya Jn', destination: 'Anand Vihar', scheduledArrival: 'Origin', scheduledDeparture: '19:35', platform: 'PF 2', delayMinutes: 0, etaHours: 1 },
      { trainNumber: '12313', trainName: 'Sealdah Rajdhani', origin: 'Sealdah', destination: 'New Delhi', scheduledArrival: '23:05', scheduledDeparture: '23:07', platform: 'PF 1', delayMinutes: 0, etaHours: 2 },
      { trainNumber: '12987', trainName: 'Sealdah–Ajmer SF', origin: 'Sealdah', destination: 'Ajmer Jn', scheduledArrival: '06:18', scheduledDeparture: '06:23', platform: 'PF 3', delayMinutes: 12, etaHours: 3 },
    ],
    PNBE: [
      { trainNumber: '12393', trainName: 'Sampoorna Kranti SF', origin: 'Patna Jn', destination: 'New Delhi', scheduledArrival: 'Origin', scheduledDeparture: '19:25', platform: 'PF 1', delayMinutes: 4, etaHours: 1 },
      { trainNumber: '12309', trainName: 'RJPB–NDLS Rajdhani', origin: 'Rajendra Nagar', destination: 'New Delhi', scheduledArrival: '19:22', scheduledDeparture: '19:30', platform: 'PF 2', delayMinutes: 0, etaHours: 1 },
      { trainNumber: '22361', trainName: 'Amrit Bharat Express', origin: 'Rajendra Nagar', destination: 'New Delhi', scheduledArrival: '19:58', scheduledDeparture: '20:05', platform: 'PF 4', delayMinutes: 0, etaHours: 2 },
      { trainNumber: '22409', trainName: 'Garib Rath Express', origin: 'Gaya Jn', destination: 'Anand Vihar', scheduledArrival: '21:10', scheduledDeparture: '21:20', platform: 'PF 3', delayMinutes: 0, etaHours: 3 },
    ],
  };

  const extra = stationSpecificTemplates[code] ?? [
    { trainNumber: '12301', trainName: 'Howrah–NDLS Rajdhani', origin: 'Howrah Jn', destination: 'New Delhi', scheduledArrival: '14:15', scheduledDeparture: '14:20', platform: 'PF 1', delayMinutes: 0, etaHours: 1 },
    { trainNumber: '22436', trainName: 'Vande Bharat Express', origin: 'New Delhi', destination: 'Varanasi Jn', scheduledArrival: '15:40', scheduledDeparture: '15:42', platform: 'PF 2', delayMinutes: 0, etaHours: 2 },
    { trainNumber: '12951', trainName: 'Mumbai Tejas Rajdhani', origin: 'New Delhi', destination: 'Mumbai Central', scheduledArrival: '17:50', scheduledDeparture: '17:55', platform: 'PF 3', delayMinutes: 5, etaHours: 3 },
  ];

  const merged = [...matchedStops];
  for (const row of extra) {
    if (!merged.some((m) => m.trainNumber === row.trainNumber)) {
      merged.push(row);
    }
  }

  return merged.filter((r) => r.etaHours <= windowHours);
}

export function findTrainsForRoute(
  fromCode: string,
  toCode: string,
  quota: QuotaCode,
  divyaangConcession?: boolean
): Train[] {
  if (!fromCode || !toCode || fromCode === toCode) return [];

  const exactMatches = CURATED_TRAINS.filter(
    (t) =>
      (t.fromCode === fromCode && t.toCode === toCode) ||
      (t.route.some((s) => s.stationCode === fromCode) &&
        t.route.some((s) => s.stationCode === toCode) &&
        t.route.findIndex((s) => s.stationCode === fromCode) <
          t.route.findIndex((s) => s.stationCode === toCode))
  );

  const quotaMult = QUOTA_OPTIONS.find((q) => q.code === quota)?.multiplier ?? 1;
  const concessionMult = divyaangConcession && quota !== 'HP' ? 0.75 : 1;
  const totalMult = quotaMult * concessionMult;

  if (exactMatches.length > 0) {
    return exactMatches.map((train) => ({
      ...train,
      classes: train.classes.map((c) => ({
        ...c,
        baseFare: Math.round(c.baseFare * totalMult),
      })),
    }));
  }

  const fromSt = STATIONS.find((s) => s.code === fromCode);
  const toSt = STATIONS.find((s) => s.code === toCode);
  if (!fromSt || !toSt) return [];

  const seed = (fromCode.charCodeAt(0) * 17 + toCode.charCodeAt(1) * 31) % 100;
  const baseDistance = 420 + seed * 9;
  const vandeDur = Math.round(baseDistance / 1.55);
  const sfDur = Math.round(baseDistance / 1.12);

  const fmtDuration = (mins: number) =>
    `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`;

  return [
    {
      number: `22${String(100 + seed).slice(0, 3)}`,
      name: `${toSt.city} Vande Bharat`,
      category: 'Vande Bharat',
      fromCode,
      toCode,
      departureTime: '06:15',
      arrivalTime: '13:40',
      dayOffset: 0,
      durationMinutes: vandeDur,
      durationLabel: fmtDuration(vandeDur),
      distanceKm: baseDistance,
      runsOn: [true, true, true, false, true, true, true],
      pantry: true,
      amenities: ['Automatic Doors', 'Onboard Wi-Fi', 'Executive Seating'],
      classes: [
        { classCode: 'CC', className: 'Chair Car', baseFare: Math.round((850 + baseDistance * 1.35) * totalMult), statusType: 'AVAILABLE', statusLabel: 'AVL 68', count: 68, cateringIncluded: true },
        { classCode: 'EC', className: 'Executive Chair Car', baseFare: Math.round((1650 + baseDistance * 2.45) * totalMult), statusType: 'AVAILABLE', statusLabel: 'AVL 14', count: 14, cateringIncluded: true },
      ],
      route: [
        { stationCode: fromCode, stationName: fromSt.name, arrives: 'Origin', departs: '06:15', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 1' },
        { stationCode: 'JCT', stationName: 'Midway Junction', arrives: '09:50', departs: '09:53', haltMinutes: 3, distanceKm: Math.round(baseDistance * 0.52), day: 1, platform: 'PF 2' },
        { stationCode: toCode, stationName: toSt.name, arrives: '13:40', departs: 'Dest', haltMinutes: 0, distanceKm: baseDistance, day: 1, platform: 'PF 4' },
      ],
      liveStatus: {
        currentStopIndex: 1,
        delayMinutes: 0,
        lastUpdated: '3 mins ago',
        averageSpeedKmph: 92,
        nextStationNote: `Running on time toward ${toSt.city}`,
      },
    },
    {
      number: `12${String(410 + seed).slice(0, 3)}`,
      name: `${fromSt.city}–${toSt.city} Superfast`,
      category: 'Superfast',
      fromCode,
      toCode,
      departureTime: '19:40',
      arrivalTime: '07:25',
      dayOffset: 1,
      durationMinutes: sfDur,
      durationLabel: fmtDuration(sfDur),
      distanceKm: baseDistance + 28,
      runsOn: [true, true, true, true, true, true, true],
      pantry: true,
      amenities: ['E-Catering', 'LHB Coaches', 'Bio-Vacuum Toilets'],
      classes: [
        { classCode: 'SL', className: 'Sleeper', baseFare: Math.round((280 + baseDistance * 0.42) * totalMult), statusType: 'RAC', statusLabel: 'RAC 11', count: 11, confirmChance: '86% chance' },
        { classCode: '3E', className: 'AC 3 Economy', baseFare: Math.round((680 + baseDistance * 1.05) * totalMult), statusType: 'AVAILABLE', statusLabel: 'AVL 44', count: 44 },
        { classCode: '3A', className: 'AC 3 Tier', baseFare: Math.round((780 + baseDistance * 1.18) * totalMult), statusType: 'AVAILABLE', statusLabel: 'AVL 29', count: 29 },
        { classCode: '2A', className: 'AC 2 Tier', baseFare: Math.round((1150 + baseDistance * 1.65) * totalMult), statusType: 'AVAILABLE', statusLabel: 'AVL 8', count: 8 },
      ],
      route: [
        { stationCode: fromCode, stationName: fromSt.name, arrives: 'Origin', departs: '19:40', haltMinutes: 0, distanceKm: 0, day: 1, platform: 'PF 4' },
        { stationCode: 'JCT', stationName: 'Divisional Halt', arrives: '01:15', departs: '01:22', haltMinutes: 7, distanceKm: Math.round(baseDistance * 0.48), day: 2, platform: 'PF 1' },
        { stationCode: toCode, stationName: toSt.name, arrives: '07:25', departs: 'Dest', haltMinutes: 0, distanceKm: baseDistance + 28, day: 2, platform: 'PF 2' },
      ],
      liveStatus: {
        currentStopIndex: 1,
        delayMinutes: 5,
        lastUpdated: '4 mins ago',
        averageSpeedKmph: 76,
        nextStationNote: `Minor 5 min caution order en route ${toSt.city}`,
      },
    },
  ];
}

export const INITIAL_SAVED_TRAVELLERS: SavedTraveller[] = [
  { id: 't1', name: 'Aarav Sharma', age: 29, gender: 'Male', berthPref: 'Lower', mealPref: 'Vegetarian' },
  { id: 't2', name: 'Meera Nair', age: 27, gender: 'Female', berthPref: 'Side Lower', mealPref: 'Vegetarian' },
  { id: 't3', name: 'Raghavendra Rao', age: 63, gender: 'Male', berthPref: 'Lower', mealPref: 'Jain Meal' },
];

export const SEEDED_PNR_RECORDS: TicketRecord[] = [
  {
    pnr: '4829103847',
    trainNumber: '12951',
    trainName: 'Mumbai Tejas Rajdhani',
    trainCategory: 'Tejas',
    fromCode: 'NDLS',
    fromName: 'New Delhi',
    toCode: 'MMCT',
    toName: 'Mumbai Central',
    journeyDate: '2026-12-18',
    departureTime: '16:55',
    arrivalTime: '08:32',
    dayOffset: 1,
    durationLabel: '15h 37m',
    classCode: '3A',
    quota: 'GN',
    bookingStatus: 'CONFIRMED',
    chartPrepared: false,
    bookedAt: '2026-12-10 14:22 IST',
    totalPaid: 4935,
    paymentMethod: 'UPI (irctc@okicici)',
    contactPhone: '+91 98765 43210',
    contactEmail: 'traveler@railmail.in',
    passengers: [
      {
        name: 'Aarav Sharma',
        age: 29,
        gender: 'Male',
        bookingStatus: 'CNF / B4 / 33 / LB',
        currentStatus: 'CNF / B4 / 33 / LB',
        coach: 'B4',
        berth: '33 (Lower)',
        mealPref: 'Vegetarian',
      },
      {
        name: 'Meera Nair',
        age: 27,
        gender: 'Female',
        bookingStatus: 'CNF / B4 / 39 / SL',
        currentStatus: 'CNF / B4 / 39 / SL',
        coach: 'B4',
        berth: '39 (Side Lower)',
        mealPref: 'Vegetarian',
      },
    ],
  },
  {
    pnr: '8410293756',
    trainNumber: '22436',
    trainName: 'Varanasi Vande Bharat',
    trainCategory: 'Vande Bharat',
    fromCode: 'NDLS',
    fromName: 'New Delhi',
    toCode: 'BSB',
    toName: 'Varanasi Jn',
    journeyDate: '2026-12-12',
    departureTime: '06:00',
    arrivalTime: '14:00',
    dayOffset: 0,
    durationLabel: '8h 00m',
    classCode: 'CC',
    quota: 'TQ',
    bookingStatus: 'CONFIRMED',
    chartPrepared: true,
    bookedAt: '2026-12-11 10:02 IST',
    totalPaid: 2389,
    paymentMethod: 'UPI (GPay)',
    contactPhone: '+91 98111 22334',
    contactEmail: 'varanasi.trip@railmail.in',
    passengers: [
      {
        name: 'Raghavendra Rao',
        age: 63,
        gender: 'Male',
        bookingStatus: 'CNF / C4 / 12 / WS',
        currentStatus: 'CNF / C4 / 12 / WS',
        coach: 'C4',
        berth: '12 (Window)',
        mealPref: 'Jain Meal',
      },
    ],
  },
];

const BOOKINGS_STORAGE_KEY = 'irctc_rail_bookings_v1';
const TRAVELLERS_STORAGE_KEY = 'irctc_rail_travellers_v1';
const PASSES_STORAGE_KEY = 'irctc_rail_passes_v1';

export function loadBookings(): TicketRecord[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(SEEDED_PNR_RECORDS));
      return SEEDED_PNR_RECORDS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEEDED_PNR_RECORDS;
  } catch {
    return SEEDED_PNR_RECORDS;
  }
}

export function saveBookings(records: TicketRecord[]): void {
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // ignore
  }
}

export function loadPasses(): Array<PlatformPassRecord | SeasonalPassRecord> {
  try {
    const raw = localStorage.getItem(PASSES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePasses(passes: Array<PlatformPassRecord | SeasonalPassRecord>): void {
  try {
    localStorage.setItem(PASSES_STORAGE_KEY, JSON.stringify(passes));
  } catch {
    // ignore
  }
}

export function loadSavedTravellers(): SavedTraveller[] {
  try {
    const raw = localStorage.getItem(TRAVELLERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(TRAVELLERS_STORAGE_KEY, JSON.stringify(INITIAL_SAVED_TRAVELLERS));
      return INITIAL_SAVED_TRAVELLERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_SAVED_TRAVELLERS;
  } catch {
    return INITIAL_SAVED_TRAVELLERS;
  }
}

export function saveTravellers(travellers: SavedTraveller[]): void {
  try {
    localStorage.setItem(TRAVELLERS_STORAGE_KEY, JSON.stringify(travellers));
  } catch {
    // ignore
  }
}

export function getStationName(code: string): string {
  return STATIONS.find((s) => s.code === code)?.name ?? code;
}

export function formatRupees(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getRelativeDateISO(daysAhead: number): string {
  const date = new Date('2026-12-11T10:00:00');
  date.setDate(date.getDate() + daysAhead);
  return date.toISOString().split('T')[0];
}
