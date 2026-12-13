import React, { useState } from 'react';
import { CURATED_TRAINS, formatRupees, getStationFoodProfile } from '../data/railData';
import { CoachClassCode } from '../types/rail';
import { PreselectedSeatOption } from './BookingFlow';

export interface RouteStopPreview {
  name: string;
  arrives: string;
  departs: string;
  food: string;
}

export interface TrainFoodContext {
  trainNumber: string;
  trainName: string;
  stops: { name: string; arrives: string; departs: string }[];
}

interface RouteClassTier {
  classCode: CoachClassCode;
  label: string;
  baseFare: number;
}

interface PrototypeRoute {
  type: string;
  no: string;
  trainNumber: string;
  name: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  availability: string;
  foodNote: string;
  highlights: string[];
  classes: RouteClassTier[];
  stops: RouteStopPreview[];
}

const ROUTE_DATA: PrototypeRoute[] = [
  {
    type: 'Vande Bharat',
    no: '22435 / 22436',
    trainNumber: '22436',
    name: 'New Delhi – Varanasi Vande Bharat Express',
    from: 'New Delhi',
    fromCode: 'NDLS',
    to: 'Varanasi',
    toCode: 'BSB',
    availability: 'CC: AVL 112 (₹1,750) · EC: AVL 19 (₹3,310) · 3A Sleeper: AVL 44 (₹2,390)',
    foodNote: 'Onboard catering included (Breakfast / Lunch & evening tea service).',
    highlights: ['160 km/h Semi-High Speed', '180° Rotating EC Seats', 'Automatic Plug Doors', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1750 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 3310 },
      { classCode: '3A', label: '3A VB Sleeper', baseFare: 2390 },
    ],
    stops: [
      { name: 'New Delhi', arrives: 'Origin', departs: '06:00', food: 'E-Catering' },
      { name: 'Kanpur Central', arrives: '10:08', departs: '10:10', food: 'Station food' },
      { name: 'Prayagraj Jn', arrives: '12:08', departs: '12:10', food: 'Station food' },
      { name: 'Varanasi', arrives: '14:00', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Vande Bharat',
    no: '22301 / 22302',
    trainNumber: '22301',
    name: 'Howrah – New Jalpaiguri Vande Bharat Express',
    from: 'Howrah',
    fromCode: 'HWH',
    to: 'New Jalpaiguri',
    toCode: 'NJP',
    availability: 'CC: AVL 74 (₹1,565) · EC: AVL 16 (₹2,825) · 3A Sleeper: AVL 32 (₹2,140)',
    foodNote: 'Pre-booked executive & chair car meals served directly at seat.',
    highlights: ['Panoramic Glass Windows', 'Bio-Vacuum Washrooms', 'Catering to Seat', 'LED Infotainment'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1565 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 2825 },
      { classCode: '3A', label: '3A VB Sleeper', baseFare: 2140 },
    ],
    stops: [
      { name: 'Howrah', arrives: 'Origin', departs: '05:55', food: 'E-Catering' },
      { name: 'Bolpur Shantiniketan', arrives: '07:43', departs: '07:45', food: '—' },
      { name: 'Malda Town', arrives: '10:32', departs: '10:35', food: 'Station food' },
      { name: 'New Jalpaiguri', arrives: '13:25', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Vande Bharat',
    no: '20833 / 20834',
    trainNumber: '20833',
    name: 'Visakhapatnam – Secunderabad Vande Bharat',
    from: 'Visakhapatnam',
    fromCode: 'VSKP',
    to: 'Secunderabad',
    toCode: 'SC',
    availability: 'CC: AVL 88 (₹1,665) · EC: AVL 12 (₹3,120) · 3A Sleeper: AVL 38 (₹2,290)',
    foodNote: 'South Indian & continental meal trays available onboard.',
    highlights: ['Coastal High-Speed Run', 'Ergonomic Reclining Seats', 'Zero-Jerk Couplers', 'USB Charging'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1665 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 3120 },
      { classCode: '3A', label: '3A VB Sleeper', baseFare: 2290 },
    ],
    stops: [
      { name: 'Visakhapatnam', arrives: 'Origin', departs: '05:45', food: 'E-Catering' },
      { name: 'Rajahmundry', arrives: '07:58', departs: '08:00', food: 'Station food' },
      { name: 'Vijayawada', arrives: '10:00', departs: '10:05', food: 'E-Catering' },
      { name: 'Warangal', arrives: '12:40', departs: '12:41', food: 'Station food' },
      { name: 'Secunderabad', arrives: '14:15', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Rajdhani',
    no: '12309 / 12310',
    trainNumber: '12309',
    name: 'Rajendra Nagar – New Delhi Rajdhani Express',
    from: 'Rajendra Nagar Terminal',
    fromCode: 'RJPB',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: '3A: AVL 28 (₹2,290) · 2A: AVL 11 (₹3,180) · 1A: RAC 2 (₹5,250)',
    foodNote: 'All-inclusive pantry catering (Dinner, Soup, Morning Tea & Breakfast).',
    highlights: ['All-Inclusive Hot Meals', 'LHB Tejas Coaches', 'Fresh Linen Kit', 'Priority Trunk Slot'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2290 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3180 },
      { classCode: '1A', label: '1A First AC', baseFare: 5250 },
    ],
    stops: [
      { name: 'Rajendra Nagar', arrives: 'Origin', departs: '19:10', food: 'Pantry' },
      { name: 'Patna Jn', arrives: '19:22', departs: '19:30', food: 'E-Catering' },
      { name: 'DDU Jn', arrives: '22:15', departs: '22:22', food: 'Station food' },
      { name: 'Prayagraj Jn', arrives: '00:12', departs: '00:14', food: '—' },
      { name: 'Kanpur Central', arrives: '02:20', departs: '02:25', food: '—' },
      { name: 'New Delhi', arrives: '07:40', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Rajdhani',
    no: '12301 / 12302',
    trainNumber: '12301',
    name: 'Howrah – New Delhi Rajdhani Express',
    from: 'Howrah',
    fromCode: 'HWH',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: '3A: AVL 36 (₹2,560) · 2A: AVL 14 (₹3,580) · 1A: AVL 4 (₹5,940)',
    foodNote: 'All-inclusive full-course Rajdhani pantry service included in fare.',
    highlights: ['Flagship Overnight Express', 'Dinner & Breakfast Included', 'Privacy Curtains (2A)', '24×7 Coach Attendant'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2560 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3580 },
      { classCode: '1A', label: '1A First AC', baseFare: 5940 },
    ],
    stops: [
      { name: 'Howrah', arrives: 'Origin', departs: '16:50', food: 'Pantry' },
      { name: 'Dhanbad', arrives: '20:15', departs: '20:20', food: 'Station food' },
      { name: 'Gaya', arrives: '22:45', departs: '22:48', food: '—' },
      { name: 'Prayagraj Jn', arrives: '02:45', departs: '02:47', food: '—' },
      { name: 'Kanpur Central', arrives: '04:50', departs: '04:55', food: '—' },
      { name: 'New Delhi', arrives: '10:05', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Rajdhani',
    no: '12953 / 12954',
    trainNumber: '12953',
    name: 'August Kranti Rajdhani Express',
    from: 'New Delhi',
    fromCode: 'NDLS',
    to: 'Mumbai Central',
    toCode: 'MMCT',
    availability: '3A: AVL 27 (₹2,180) · 2A: RAC 9 (₹3,065) · 1A: AVL 3 (₹5,190)',
    foodNote: 'All-inclusive Rajdhani pantry catering with evening snacks, dinner & breakfast.',
    highlights: ['Western Trunk Corridor', 'All-Inclusive Pantry', 'LHB Coaches', 'USB Charging'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2180 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3065 },
      { classCode: '1A', label: '1A First AC', baseFare: 5190 },
    ],
    stops: [
      { name: 'New Delhi', arrives: 'Origin', departs: '17:15', food: 'Pantry' },
      { name: 'Mathura Jn', arrives: '18:58', departs: '19:00', food: 'Station food' },
      { name: 'Kota Jn', arrives: '22:15', departs: '22:25', food: 'E-Catering' },
      { name: 'Vadodara Jn', arrives: '04:40', departs: '04:50', food: '—' },
      { name: 'Mumbai Central', arrives: '10:05', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Duronto',
    no: '12260',
    trainNumber: '12260',
    name: 'Bikaner – Sealdah Duronto Express',
    from: 'Bikaner',
    fromCode: 'BKN',
    to: 'Sealdah',
    toCode: 'SDAH',
    availability: '3A: AVL 24 (₹2,685) · 2A: AVL 10 (₹3,740) · 1A: AVL 2 (₹6,180)',
    foodNote: 'Onboard Duronto pantry service with optional regional thalis.',
    highlights: ['Point-to-Point Express', 'All-Inclusive Pantry', 'High-Speed LHB Rake'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2685 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3740 },
    ],
    stops: [
      { name: 'Bikaner', arrives: 'Origin', departs: '12:15', food: 'Pantry' },
      { name: 'Jaipur', arrives: '17:20', departs: '17:30', food: 'E-Catering' },
      { name: 'Kanpur Central', arrives: '00:50', departs: '00:55', food: '—' },
      { name: 'Prayagraj', arrives: '02:55', departs: '02:57', food: '—' },
      { name: 'Sealdah', arrives: '12:45', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Duronto',
    no: '12245 / 12246',
    trainNumber: '12245',
    name: 'Howrah – Bengaluru Duronto Express',
    from: 'Howrah',
    fromCode: 'HWH',
    to: 'KSR Bengaluru',
    toCode: 'SBC',
    availability: 'SL: AVL 54 (₹785) · 3A: AVL 22 (₹2,790) · 2A: AVL 9 (₹3,920)',
    foodNote: 'Non-stop East Coast trunk run with onboard Duronto pantry catering.',
    highlights: ['Limited Technical Halts', 'All-Inclusive Meals', 'LHB Coaches', 'Coast-to-Plateau'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2790 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3920 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 785 },
    ],
    stops: [
      { name: 'Howrah Jn', arrives: 'Origin', departs: '10:50', food: 'Pantry' },
      { name: 'Visakhapatnam', arrives: '22:45', departs: '23:05', food: 'E-Catering' },
      { name: 'Vijayawada', arrives: '04:20', departs: '04:30', food: 'Station food' },
      { name: 'KSR Bengaluru', arrives: '16:00', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Tejas',
    no: '12951 / 12952',
    trainNumber: '12951',
    name: 'New Delhi – Mumbai Central Tejas Rajdhani',
    from: 'New Delhi',
    fromCode: 'NDLS',
    to: 'Mumbai Central',
    toCode: 'MMCT',
    availability: '3A: AVL 42 (₹2,345) · 2A: AVL 18 (₹3,290) · 1A: RAC 4 (₹5,480)',
    foodNote: 'Tejas smart-coach pantry service with dinner & breakfast included.',
    highlights: ['Smart Coach Sensors', 'Chef-Curated Thalis', 'Overnight Trunk Link'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2345 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3290 },
    ],
    stops: [
      { name: 'New Delhi', arrives: 'Origin', departs: '16:55', food: 'Pantry' },
      { name: 'Kota Jn', arrives: '21:30', departs: '21:35', food: 'Station food' },
      { name: 'Vadodara Jn', arrives: '03:45', departs: '03:55', food: '—' },
      { name: 'Surat', arrives: '05:18', departs: '05:23', food: 'E-Catering' },
      { name: 'Mumbai Central', arrives: '08:32', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Tejas',
    no: '22119 / 22120',
    trainNumber: '22119',
    name: 'Mumbai CSMT – Madgaon Tejas Express',
    from: 'C Shivaji Mah T',
    fromCode: 'CSMT',
    to: 'Madgaon',
    toCode: 'MAO',
    availability: 'CC: AVL 58 (₹1,680) · EC: AVL 9 (₹3,120)',
    foodNote: 'Konkan coastal route with chef-prepared regional meals & Vistadome option.',
    highlights: ['Vistadome Coach', 'LCD Seat Screens', 'Chef Meal Included', 'Bio-Vacuum'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1680 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 3120 },
    ],
    stops: [
      { name: 'C Shivaji Mah T', arrives: 'Origin', departs: '05:50', food: 'Pantry' },
      { name: 'Dadar Central', arrives: '06:02', departs: '06:04', food: '—' },
      { name: 'Ratnagiri', arrives: '10:35', departs: '10:40', food: 'E-Catering' },
      { name: 'Kudal', arrives: '12:55', departs: '12:57', food: 'Station food' },
      { name: 'Madgaon Jn', arrives: '14:40', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Amrit Bharat',
    no: '22361 / 22362',
    trainNumber: '22361',
    name: 'Rajendra Nagar – New Delhi Amrit Bharat Express',
    from: 'Rajendra Nagar Terminal',
    fromCode: 'RJPB',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: '2S: AVL 96 (₹335) · SL: AVL 52 (₹560)',
    foodNote: 'Pantry car + IRCTC e-Catering delivery at major junctions.',
    highlights: ['Push-Pull Acceleration', 'Zero-Jerk Ride', 'USB & Mobile Holders'],
    classes: [
      { classCode: '2S', label: '2S Second Sitting', baseFare: 335 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 560 },
    ],
    stops: [
      { name: 'Rajendra Nagar', arrives: 'Origin', departs: '19:45', food: 'Pantry' },
      { name: 'Patna Jn', arrives: '19:58', departs: '20:05', food: 'E-Catering' },
      { name: 'DDU Jn', arrives: '23:25', departs: '23:35', food: 'Station food' },
      { name: 'Prayagraj Jn', arrives: '02:05', departs: '02:10', food: '—' },
      { name: 'New Delhi', arrives: '13:10', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Amrit Bharat',
    no: '15557 / 15558',
    trainNumber: '15557',
    name: 'Darbhanga – Anand Vihar Amrit Bharat Express',
    from: 'Patna Jn',
    fromCode: 'PNBE',
    to: 'Anand Vihar Terminal',
    toCode: 'ANVT',
    availability: '2S: AVL 84 (₹345) · SL: AVL 41 (₹575)',
    foodNote: 'Modern non-AC rake with e-Catering meal delivery at Lucknow & Kanpur.',
    highlights: ['Twin Push-Pull Locos', 'Cushioned Seats', 'Foldable Bottle Holders', 'CCTV Safety'],
    classes: [
      { classCode: '2S', label: '2S Second Sitting', baseFare: 345 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 575 },
    ],
    stops: [
      { name: 'Patna Jn', arrives: 'Origin', departs: '17:30', food: 'Pantry' },
      { name: 'Lucknow Charbagh', arrives: '03:15', departs: '03:25', food: 'E-Catering' },
      { name: 'Kanpur Central', arrives: '05:00', departs: '05:05', food: 'Station food' },
      { name: 'Anand Vihar Terminal', arrives: '12:35', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Humsafar',
    no: '12595 / 12596',
    trainNumber: '12595',
    name: 'Gorakhpur – Anand Vihar Humsafar Express',
    from: 'Lucknow Charbagh',
    fromCode: 'LKO',
    to: 'Anand Vihar Terminal',
    toCode: 'ANVT',
    availability: '3A: AVL 61 (₹1,280)',
    foodNote: 'Vending machines, coffee/tea dispensers & IRCTC e-Catering.',
    highlights: ['All AC 3-Tier Rake', 'Snack Vending Points', 'Curtained Bays'],
    classes: [{ classCode: '3A', label: '3A AC 3 Tier', baseFare: 1280 }],
    stops: [
      { name: 'Lucknow Charbagh', arrives: 'Origin', departs: '23:45', food: 'E-Catering' },
      { name: 'Kanpur Central', arrives: '01:25', departs: '01:30', food: 'Station food' },
      { name: 'Anand Vihar Terminal', arrives: '08:50', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Humsafar',
    no: '22913 / 22914',
    trainNumber: '22913',
    name: 'Bandra – Patna Humsafar Express',
    from: 'Mumbai Central',
    fromCode: 'MMCT',
    to: 'Patna Jn',
    toCode: 'PNBE',
    availability: '3A: AVL 47 (₹2,150) · SL: AVL 63 (₹720)',
    foodNote: 'Long-distance weekly express with onboard pantry & station e-Catering.',
    highlights: ['West-to-East Express', 'LED Berth Displays', 'Coffee Vending', 'CCTV Security'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2150 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 720 },
    ],
    stops: [
      { name: 'Mumbai Central', arrives: 'Origin', departs: '12:55', food: 'Pantry' },
      { name: 'Bhopal Jn', arrives: '02:10', departs: '02:20', food: '—' },
      { name: 'Prayagraj Jn', arrives: '14:40', departs: '14:50', food: 'E-Catering' },
      { name: 'Patna Jn', arrives: '22:15', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Garib Rath',
    no: '22409 / 22410',
    trainNumber: '22409',
    name: 'Gaya – Anand Vihar Garib Rath Express',
    from: 'Gaya',
    fromCode: 'GAYA',
    to: 'Anand Vihar Terminal',
    toCode: 'ANVT',
    availability: '3A: AVL 39 (₹945)',
    foodNote: 'Economy AC service · Pre-book IRCTC e-Catering meals by station.',
    highlights: ['Budget AC Comfort', 'Overnight Express', 'E-Catering Ready'],
    classes: [{ classCode: '3A', label: '3A AC 3 Tier', baseFare: 945 }],
    stops: [
      { name: 'Gaya', arrives: 'Origin', departs: '19:35', food: 'E-Catering' },
      { name: 'Patna Jn', arrives: '21:10', departs: '21:20', food: 'E-Catering' },
      { name: 'DDU Jn', arrives: '00:25', departs: '00:35', food: 'Station food' },
      { name: 'Anand Vihar Terminal', arrives: '08:55', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Garib Rath',
    no: '12909 / 12910',
    trainNumber: '12909',
    name: 'Mumbai – New Delhi Garib Rath Express',
    from: 'Mumbai Central',
    fromCode: 'MMCT',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: '3A: AVL 53 (₹1,120)',
    foodNote: 'High-demand overnight economy AC service with e-Catering at Jaipur.',
    highlights: ['Lowest Trunk AC Fare', 'Overnight Link', 'LHB 3-Tier Rake', 'E-Catering Ready'],
    classes: [{ classCode: '3A', label: '3A AC 3 Tier', baseFare: 1120 }],
    stops: [
      { name: 'Mumbai Central', arrives: 'Origin', departs: '17:30', food: 'E-Catering' },
      { name: 'Ahmedabad Jn', arrives: '00:10', departs: '00:20', food: 'Station food' },
      { name: 'Jaipur Jn', arrives: '05:45', departs: '05:50', food: 'E-Catering' },
      { name: 'New Delhi', arrives: '10:15', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Superfast',
    no: '12393 / 12394',
    trainNumber: '12393',
    name: 'Sampoorna Kranti Express',
    from: 'Patna Jn',
    fromCode: 'PNBE',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: 'SL: RAC 12 (₹515) · 3E: AVL 48 (₹1,245) · 3A: AVL 29 (₹1,365) · 2A: AVL 9 (₹1,940)',
    foodNote: 'High-priority overnight Superfast with IRCTC e-Catering at DDU & Kanpur.',
    highlights: ['High-Priority Corridor', 'LHB Coaches', 'Economy 3E & 3A', 'E-Catering Ready'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 1365 },
      { classCode: '3E', label: '3E AC 3 Economy', baseFare: 1245 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 1940 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 515 },
    ],
    stops: [
      { name: 'Patna Jn', arrives: 'Origin', departs: '19:25', food: 'E-Catering' },
      { name: 'DDU Jn', arrives: '22:22', departs: '22:32', food: 'Station food' },
      { name: 'Kanpur Central', arrives: '02:30', departs: '02:35', food: 'Station food' },
      { name: 'New Delhi', arrives: '07:55', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  // Additional Vande Bharat Express routes
  {
    type: 'Vande Bharat',
    no: '22439 / 22440',
    trainNumber: '22439',
    name: 'New Delhi – SMVD Katra Vande Bharat Express',
    from: 'New Delhi',
    fromCode: 'NDLS',
    to: 'SMVD Katra',
    toCode: 'SVDK',
    availability: 'CC: AVL 92 (₹1,625) · EC: AVL 18 (₹3,015) · 3A Sleeper: AVL 31 (₹2,210)',
    foodNote: 'North Indian breakfast & vegetarian meal trays included.',
    highlights: ['160 km/h Northern Trunk', 'Anti-Frost Panoramic Glass', 'Rotating EC Seats', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1625 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 3015 },
      { classCode: '3A', label: '3A VB Sleeper', baseFare: 2210 },
    ],
    stops: [
      { name: 'New Delhi', arrives: 'Origin', departs: '06:00', food: 'E-Catering' },
      { name: 'Ambala Cantt', arrives: '08:10', departs: '08:12', food: 'Station food' },
      { name: 'Ludhiana', arrives: '09:19', departs: '09:21', food: '—' },
      { name: 'Jammu Tawi', arrives: '12:40', departs: '12:42', food: 'Station food' },
      { name: 'SMVD Katra', arrives: '14:05', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Vande Bharat',
    no: '20901 / 20902',
    trainNumber: '20901',
    name: 'Mumbai Central – Gandhinagar Vande Bharat',
    from: 'Mumbai Central',
    fromCode: 'MMCT',
    to: 'Ahmedabad Jn',
    toCode: 'ADI',
    availability: 'CC: AVL 104 (₹1,275) · EC: AVL 22 (₹2,445) · 3A Sleeper: AVL 28 (₹1,790)',
    foodNote: 'Gujarati & continental breakfast service included in fare.',
    highlights: ['Western Corridor Flagship', '5h 25m Express Run', 'Automatic Plug Doors', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1275 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 2445 },
      { classCode: '3A', label: '3A VB Sleeper', baseFare: 1790 },
    ],
    stops: [
      { name: 'Mumbai Central', arrives: 'Origin', departs: '06:00', food: 'E-Catering' },
      { name: 'Surat', arrives: '08:50', departs: '08:53', food: 'Station food' },
      { name: 'Vadodara Jn', arrives: '10:13', departs: '10:16', food: 'Station food' },
      { name: 'Ahmedabad Jn', arrives: '11:25', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Vande Bharat',
    no: '20607 / 20608',
    trainNumber: '20607',
    name: 'MGR Chennai – Mysuru Vande Bharat Express',
    from: 'MGR Chennai Central',
    fromCode: 'MAS',
    to: 'Mysuru Jn',
    toCode: 'MYS',
    availability: 'CC: AVL 86 (₹1,365) · EC: AVL 14 (₹2,485) · 3A Sleeper: AVL 24 (₹1,850)',
    foodNote: 'Authentic South Indian filter coffee & breakfast served at seat.',
    highlights: ['Southern Semi-High Speed', '180° Rotating EC Seats', 'Zero-Jerk Ride', 'USB Charging'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1365 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 2485 },
      { classCode: '3A', label: '3A VB Sleeper', baseFare: 1850 },
    ],
    stops: [
      { name: 'MGR Chennai', arrives: 'Origin', departs: '05:50', food: 'E-Catering' },
      { name: 'Katpadi Jn', arrives: '07:13', departs: '07:15', food: '—' },
      { name: 'KSR Bengaluru', arrives: '10:20', departs: '10:25', food: 'E-Catering' },
      { name: 'Mysuru Jn', arrives: '12:20', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Vande Bharat',
    no: '20171 / 20172',
    trainNumber: '20171',
    name: 'Rani Kamalapati – Nizamuddin Vande Bharat',
    from: 'Bhopal Jn',
    fromCode: 'BPL',
    to: 'Hazrat Nizamuddin',
    toCode: 'NZM',
    availability: 'CC: AVL 78 (₹1,735) · EC: AVL 11 (₹3,185) · 3A Sleeper: AVL 29 (₹2,290)',
    foodNote: 'Central India high-speed catering service included.',
    highlights: ['160 km/h Central Link', 'Kavach Safety Suite', 'Panoramic Windows', 'Onboard Wi-Fi'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1735 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 3185 },
      { classCode: '3A', label: '3A VB Sleeper', baseFare: 2290 },
    ],
    stops: [
      { name: 'Rani Kamalapati', arrives: 'Origin', departs: '05:40', food: 'E-Catering' },
      { name: 'VGL Jhansi', arrives: '08:46', departs: '08:48', food: 'Station food' },
      { name: 'Agra Cantt', arrives: '11:23', departs: '11:25', food: 'Station food' },
      { name: 'Nizamuddin', arrives: '13:10', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  // Additional Rajdhani Express routes
  {
    type: 'Rajdhani',
    no: '12313 / 12314',
    trainNumber: '12313',
    name: 'Sealdah – New Delhi Rajdhani Express',
    from: 'Sealdah',
    fromCode: 'SDAH',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: '3A: AVL 33 (₹2,640) · 2A: AVL 12 (₹3,680) · 1A: AVL 3 (₹6,080)',
    foodNote: 'All-inclusive Bengali & North Indian full-course Rajdhani pantry.',
    highlights: ['Daily Flagship Run', 'Dinner & Breakfast Included', 'LHB Coaches', 'Priority Slot'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2640 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3680 },
      { classCode: '1A', label: '1A First AC', baseFare: 6080 },
    ],
    stops: [
      { name: 'Sealdah', arrives: 'Origin', departs: '16:50', food: 'Pantry' },
      { name: 'Dhanbad Jn', arrives: '20:25', departs: '20:30', food: 'Station food' },
      { name: 'Gaya Jn', arrives: '23:05', departs: '23:07', food: '—' },
      { name: 'Kanpur Central', arrives: '05:25', departs: '05:30', food: '—' },
      { name: 'New Delhi', arrives: '10:50', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Rajdhani',
    no: '22691 / 22692',
    trainNumber: '22691',
    name: 'KSR Bengaluru – Nizamuddin Rajdhani Express',
    from: 'KSR Bengaluru',
    fromCode: 'SBC',
    to: 'Hazrat Nizamuddin',
    toCode: 'NZM',
    availability: '3A: AVL 41 (₹3,190) · 2A: AVL 15 (₹4,480) · 1A: AVL 4 (₹7,420)',
    foodNote: 'All-inclusive pantry catering across 2 nights.',
    highlights: ['Daily Deccan Trunk', 'All-Inclusive Pantry', 'Bio-Vacuum Toilets', 'LHB Rake'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 3190 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 4480 },
      { classCode: '1A', label: '1A First AC', baseFare: 7420 },
    ],
    stops: [
      { name: 'KSR Bengaluru', arrives: 'Origin', departs: '20:00', food: 'Pantry' },
      { name: 'Secunderabad', arrives: '07:10', departs: '07:25', food: 'E-Catering' },
      { name: 'Bhopal Jn', arrives: '20:55', departs: '21:05', food: 'Station food' },
      { name: 'Agra Cantt', arrives: '02:55', departs: '02:57', food: '—' },
      { name: 'Nizamuddin', arrives: '05:30', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Rajdhani',
    no: '12433 / 12434',
    trainNumber: '12433',
    name: 'MGR Chennai – Nizamuddin Rajdhani Express',
    from: 'MGR Chennai Central',
    fromCode: 'MAS',
    to: 'Hazrat Nizamuddin',
    toCode: 'NZM',
    availability: '3A: AVL 29 (₹3,040) · 2A: AVL 9 (₹4,250) · 1A: RAC 2 (₹7,110)',
    foodNote: 'South & North Indian multi-meal Rajdhani pantry included.',
    highlights: ['Grand Trunk Express', 'Fresh Linen Kit', '24×7 Attendant', 'LHB Coaches'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 3040 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 4250 },
      { classCode: '1A', label: '1A First AC', baseFare: 7110 },
    ],
    stops: [
      { name: 'MGR Chennai', arrives: 'Origin', departs: '06:05', food: 'Pantry' },
      { name: 'Vijayawada', arrives: '11:45', departs: '11:55', food: 'E-Catering' },
      { name: 'Bhopal Jn', arrives: '02:05', departs: '02:13', food: '—' },
      { name: 'Agra Cantt', arrives: '08:10', departs: '08:12', food: '—' },
      { name: 'Nizamuddin', arrives: '10:35', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Rajdhani',
    no: '22823 / 22824',
    trainNumber: '22823',
    name: 'Bhubaneswar – New Delhi Tejas Rajdhani',
    from: 'Bhubaneswar',
    fromCode: 'BBS',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: '3A: AVL 37 (₹2,820) · 2A: AVL 14 (₹3,940) · 1A: AVL 4 (₹6,590)',
    foodNote: 'Tejas-upgraded Rajdhani pantry catering included in fare.',
    highlights: ['Tejas Smart Rake', 'Coastal Trunk Link', 'All-Inclusive Meals', 'CCTV & Sensors'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2820 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3940 },
      { classCode: '1A', label: '1A First AC', baseFare: 6590 },
    ],
    stops: [
      { name: 'Bhubaneswar', arrives: 'Origin', departs: '09:30', food: 'Pantry' },
      { name: 'Tatanagar', arrives: '15:30', departs: '15:35', food: 'Station food' },
      { name: 'Gaya Jn', arrives: '21:55', departs: '21:58', food: '—' },
      { name: 'Kanpur Central', arrives: '04:20', departs: '04:25', food: '—' },
      { name: 'New Delhi', arrives: '09:55', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  // Additional Duronto Express routes
  {
    type: 'Duronto',
    no: '12263 / 12264',
    trainNumber: '12263',
    name: 'Pune – Nizamuddin AC Duronto Express',
    from: 'Pune Jn',
    fromCode: 'PUNE',
    to: 'Hazrat Nizamuddin',
    toCode: 'NZM',
    availability: '3A: AVL 31 (₹2,390) · 2A: AVL 11 (₹3,340) · 1A: AVL 3 (₹5,580)',
    foodNote: 'All-inclusive Duronto pantry catering with hot meals.',
    highlights: ['Non-Stop Trunk Run', 'All-AC LHB Rake', 'Fresh Linen Kit', '19h 35m Fast Run'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2390 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3340 },
      { classCode: '1A', label: '1A First AC', baseFare: 5580 },
    ],
    stops: [
      { name: 'Pune Jn', arrives: 'Origin', departs: '11:10', food: 'Pantry' },
      { name: 'Vasai Road', arrives: '14:25', departs: '14:30', food: '—' },
      { name: 'Vadodara Jn', arrives: '19:15', departs: '19:25', food: 'Station food' },
      { name: 'Kota Jn', arrives: '01:25', departs: '01:35', food: '—' },
      { name: 'Nizamuddin', arrives: '06:45', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Duronto',
    no: '12267 / 12268',
    trainNumber: '12267',
    name: 'Mumbai Central – Ahmedabad AC Duronto',
    from: 'Mumbai Central',
    fromCode: 'MMCT',
    to: 'Ahmedabad Jn',
    toCode: 'ADI',
    availability: '3A: AVL 49 (₹1,210) · 2A: AVL 17 (₹1,680) · 1A: AVL 5 (₹2,690)',
    foodNote: 'Zero commercial intermediate stops · Morning tea & snacks onboard.',
    highlights: ['Zero Commercial Stops', 'Overnight Point-to-Point', 'All-AC LHB', '6h 45m Sprint'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 1210 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 1680 },
      { classCode: '1A', label: '1A First AC', baseFare: 2690 },
    ],
    stops: [
      { name: 'Mumbai Central', arrives: 'Origin', departs: '23:10', food: 'Pantry' },
      { name: 'Ahmedabad Jn', arrives: '05:55', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Duronto',
    no: '12285 / 12286',
    trainNumber: '12285',
    name: 'Secunderabad – Nizamuddin Duronto Express',
    from: 'Secunderabad Jn',
    fromCode: 'SC',
    to: 'Hazrat Nizamuddin',
    toCode: 'NZM',
    availability: '3A: AVL 38 (₹2,540) · 2A: AVL 12 (₹3,560) · 1A: AVL 3 (₹5,890)',
    foodNote: 'All-inclusive Deccan trunk pantry service included.',
    highlights: ['Limited Technical Halts', 'All-Inclusive Pantry', 'LHB Coaches', '21h 25m Express'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2540 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3560 },
      { classCode: '1A', label: '1A First AC', baseFare: 5890 },
    ],
    stops: [
      { name: 'Secunderabad', arrives: 'Origin', departs: '13:10', food: 'Pantry' },
      { name: 'Nagpur Jn', arrives: '20:45', departs: '20:55', food: 'E-Catering' },
      { name: 'Bhopal Jn', arrives: '02:05', departs: '02:13', food: '—' },
      { name: 'Nizamuddin', arrives: '10:35', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  // Additional Tejas Express routes
  {
    type: 'Tejas',
    no: '82501 / 82502',
    trainNumber: '82501',
    name: 'Lucknow – New Delhi IRCTC Tejas Express',
    from: 'Lucknow Charbagh',
    fromCode: 'LKO',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: 'CC: AVL 66 (₹1,520) · EC: AVL 14 (₹2,680)',
    foodNote: 'IRCTC corporate train · Hostess-served gourmet meals & chai.',
    highlights: ['IRCTC Corporate Train', 'Hostess Service', 'LCD Seat Screens', 'Delay Compensation'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1520 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 2680 },
    ],
    stops: [
      { name: 'Lucknow', arrives: 'Origin', departs: '06:10', food: 'Pantry' },
      { name: 'Kanpur Central', arrives: '07:20', departs: '07:25', food: 'Station food' },
      { name: 'Ghaziabad', arrives: '11:45', departs: '11:47', food: '—' },
      { name: 'New Delhi', arrives: '12:25', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Tejas',
    no: '82901 / 82902',
    trainNumber: '82901',
    name: 'Ahmedabad – Mumbai Central IRCTC Tejas',
    from: 'Ahmedabad Jn',
    fromCode: 'ADI',
    to: 'Mumbai Central',
    toCode: 'MMCT',
    availability: 'CC: AVL 72 (₹1,490) · EC: AVL 15 (₹2,595)',
    foodNote: 'Chef-curated Gujarati & Western breakfast served at seat.',
    highlights: ['IRCTC Corporate Train', 'Executive Lounge Access', 'Delay Cover', 'Bio-Vacuum'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1490 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 2595 },
    ],
    stops: [
      { name: 'Ahmedabad Jn', arrives: 'Origin', departs: '06:40', food: 'Pantry' },
      { name: 'Vadodara Jn', arrives: '07:50', departs: '07:55', food: 'Station food' },
      { name: 'Surat', arrives: '09:30', departs: '09:35', food: 'E-Catering' },
      { name: 'Mumbai Central', arrives: '13:05', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Tejas',
    no: '22671 / 22672',
    trainNumber: '22671',
    name: 'Chennai – Madurai Tejas Express',
    from: 'MGR Chennai Central',
    fromCode: 'MAS',
    to: 'Madurai Jn',
    toCode: 'MDU',
    availability: 'CC: AVL 81 (₹1,380) · EC: AVL 12 (₹2,490)',
    foodNote: 'South Indian breakfast & evening snacks included onboard.',
    highlights: ['Temple Corridor Sprint', 'LCD Infotainment', 'Automatic Doors', 'Bio-Vacuum'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1380 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 2490 },
    ],
    stops: [
      { name: 'Chennai', arrives: 'Origin', departs: '06:00', food: 'Pantry' },
      { name: 'Tiruchchirappalli', arrives: '10:00', departs: '10:05', food: 'E-Catering' },
      { name: 'Madurai Jn', arrives: '12:15', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  // Additional Amrit Bharat routes
  {
    type: 'Amrit Bharat',
    no: '13433 / 13434',
    trainNumber: '13434',
    name: 'Malda Town – SMVT Bengaluru Amrit Bharat',
    from: 'Malda Town',
    fromCode: 'MLDT',
    to: 'KSR Bengaluru',
    toCode: 'SBC',
    availability: '2S: AVL 112 (₹525) · SL: AVL 64 (₹890)',
    foodNote: 'Long-distance push-pull rake with pantry & e-Catering stops.',
    highlights: ['Twin Push-Pull Locos', 'Cushioned Non-AC', 'Zero-Jerk Ride', 'USB Charging'],
    classes: [
      { classCode: '2S', label: '2S Second Sitting', baseFare: 525 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 890 },
    ],
    stops: [
      { name: 'Malda Town', arrives: 'Origin', departs: '08:50', food: 'Pantry' },
      { name: 'Bhubaneswar', arrives: '21:10', departs: '21:20', food: 'E-Catering' },
      { name: 'Visakhapatnam', arrives: '04:05', departs: '04:25', food: 'E-Catering' },
      { name: 'Bengaluru', arrives: '03:00', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Amrit Bharat',
    no: '19021 / 19022',
    trainNumber: '19021',
    name: 'Bandra – Gorakhpur Amrit Bharat Express',
    from: 'Bandra Terminus',
    fromCode: 'BDTS',
    to: 'Gorakhpur Jn',
    toCode: 'GKP',
    availability: '2S: AVL 98 (₹445) · SL: AVL 48 (₹745)',
    foodNote: 'Pantry car + e-Catering pre-order at Bhopal & Lucknow.',
    highlights: ['Push-Pull Acceleration', 'Foldable Bottle Holders', 'CCTV Safety', 'Modern LHB'],
    classes: [
      { classCode: '2S', label: '2S Second Sitting', baseFare: 445 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 745 },
    ],
    stops: [
      { name: 'Bandra Term', arrives: 'Origin', departs: '11:45', food: 'Pantry' },
      { name: 'Bhopal Jn', arrives: '02:35', departs: '02:45', food: 'E-Catering' },
      { name: 'Lucknow', arrives: '14:55', departs: '15:05', food: 'E-Catering' },
      { name: 'Gorakhpur Jn', arrives: '20:30', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  // Additional Humsafar routes
  {
    type: 'Humsafar',
    no: '22887 / 22888',
    trainNumber: '22887',
    name: 'Howrah – Bengaluru Humsafar Express',
    from: 'Howrah Jn',
    fromCode: 'HWH',
    to: 'KSR Bengaluru',
    toCode: 'SBC',
    availability: '3A: AVL 52 (₹2,295)',
    foodNote: 'All AC 3-Tier rake with vending machines & coastal e-Catering.',
    highlights: ['All AC 3-Tier Rake', 'Coffee Vending', 'GPS Berth Displays', 'CCTV Security'],
    classes: [{ classCode: '3A', label: '3A AC 3 Tier', baseFare: 2295 }],
    stops: [
      { name: 'Howrah Jn', arrives: 'Origin', departs: '12:40', food: 'Pantry' },
      { name: 'Bhubaneswar', arrives: '18:55', departs: '19:05', food: 'E-Catering' },
      { name: 'Visakhapatnam', arrives: '01:05', departs: '01:25', food: 'Station food' },
      { name: 'Bengaluru', arrives: '20:00', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Humsafar',
    no: '19667 / 19668',
    trainNumber: '19667',
    name: 'Ahmedabad – Mysuru Palace Queen Humsafar',
    from: 'Ahmedabad Jn',
    fromCode: 'ADI',
    to: 'Mysuru Jn',
    toCode: 'MYS',
    availability: '3A: AVL 44 (₹2,240) · SL: AVL 58 (₹760)',
    foodNote: 'Weekly long-haul link with onboard pantry & Pune e-Catering.',
    highlights: ['Curtained Bays', 'Snack Vending Points', 'LED Coach Displays', 'USB Charging'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2240 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 760 },
    ],
    stops: [
      { name: 'Ahmedabad Jn', arrives: 'Origin', departs: '04:05', food: 'Pantry' },
      { name: 'Pune Jn', arrives: '14:20', departs: '14:30', food: 'E-Catering' },
      { name: 'KSR Bengaluru', arrives: '12:10', departs: '12:20', food: 'E-Catering' },
      { name: 'Mysuru Jn', arrives: '15:15', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  // Additional Garib Rath routes
  {
    type: 'Garib Rath',
    no: '12203 / 12204',
    trainNumber: '12203',
    name: 'Saharsa – Amritsar Garib Rath Express',
    from: 'Saharsa Jn',
    fromCode: 'SHC',
    to: 'Amritsar Jn',
    toCode: 'ASR',
    availability: '3A: AVL 42 (₹1,245)',
    foodNote: 'Budget AC express with e-Catering delivery at Gorakhpur, Lucknow & Delhi.',
    highlights: ['Lowest Northern AC Fare', 'E-Catering Ready', 'High-Density 3A', 'Fast Trunk Link'],
    classes: [{ classCode: '3A', label: '3A AC 3 Tier', baseFare: 1245 }],
    stops: [
      { name: 'Saharsa Jn', arrives: 'Origin', departs: '14:30', food: 'Station food' },
      { name: 'Gorakhpur Jn', arrives: '00:10', departs: '00:25', food: 'E-Catering' },
      { name: 'Lucknow', arrives: '05:25', departs: '05:35', food: 'E-Catering' },
      { name: 'New Delhi', arrives: '13:55', departs: '14:10', food: 'E-Catering' },
      { name: 'Amritsar Jn', arrives: '21:40', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Garib Rath',
    no: '12735 / 12736',
    trainNumber: '12735',
    name: 'Secunderabad – Bengaluru Garib Rath',
    from: 'Secunderabad Jn',
    fromCode: 'SC',
    to: 'KSR Bengaluru',
    toCode: 'SBC',
    availability: '3A: AVL 64 (₹785)',
    foodNote: 'Overnight IT-corridor economy AC service · Order via e-Catering.',
    highlights: ['Direct Tech Corridor', 'Lowest 3A Fare', 'Overnight Link', 'LHB Comfort'],
    classes: [{ classCode: '3A', label: '3A AC 3 Tier', baseFare: 785 }],
    stops: [
      { name: 'Secunderabad', arrives: 'Origin', departs: '20:30', food: 'E-Catering' },
      { name: 'Kacheguda', arrives: '20:50', departs: '20:55', food: 'Station food' },
      { name: 'Guntakal Jn', arrives: '02:35', departs: '02:40', food: '—' },
      { name: 'Bengaluru', arrives: '08:15', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  // Additional Superfast & Shatabdi routes
  {
    type: 'Superfast',
    no: '12001 / 12002',
    trainNumber: '12001',
    name: 'Rani Kamalapati – New Delhi Shatabdi',
    from: 'Bhopal Jn',
    fromCode: 'BPL',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: 'CC: AVL 74 (₹1,585) · EC: AVL 16 (₹2,890)',
    foodNote: 'All-inclusive evening snacks & dinner served onboard.',
    highlights: ['150 km/h Shatabdi Slot', 'All-Inclusive Pantry', 'LHB Chair Car', 'Priority Signal'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 1585 },
      { classCode: 'EC', label: 'EC Executive', baseFare: 2890 },
    ],
    stops: [
      { name: 'Bhopal Jn', arrives: 'Origin', departs: '15:15', food: 'Pantry' },
      { name: 'Gwalior Jn', arrives: '19:45', departs: '19:50', food: 'Station food' },
      { name: 'Agra Cantt', arrives: '21:15', departs: '21:20', food: 'E-Catering' },
      { name: 'New Delhi', arrives: '23:50', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Superfast',
    no: '12627 / 12628',
    trainNumber: '12627',
    name: 'Karnataka Superfast Express',
    from: 'KSR Bengaluru',
    fromCode: 'SBC',
    to: 'New Delhi',
    toCode: 'NDLS',
    availability: 'SL: AVL 38 (₹845) · 3A: AVL 24 (₹2,180) · 2A: AVL 11 (₹3,120) · 1A: AVL 2 (₹5,340)',
    foodNote: 'Full pantry car + e-Catering across Karnataka, MP & Agra.',
    highlights: ['Daily Iconic Trunk', 'Onboard Pantry Car', 'LHB Coaches', 'All 4 Classes'],
    classes: [
      { classCode: '3A', label: '3A AC 3 Tier', baseFare: 2180 },
      { classCode: '2A', label: '2A AC 2 Tier', baseFare: 3120 },
      { classCode: '1A', label: '1A First AC', baseFare: 5340 },
      { classCode: 'SL', label: 'SL Sleeper', baseFare: 845 },
    ],
    stops: [
      { name: 'KSR Bengaluru', arrives: 'Origin', departs: '19:20', food: 'Pantry' },
      { name: 'Bhopal Jn', arrives: '22:15', departs: '22:25', food: 'E-Catering' },
      { name: 'Agra Cantt', arrives: '05:45', departs: '05:50', food: 'Station food' },
      { name: 'New Delhi', arrives: '09:00', departs: 'Dest', food: 'E-Catering' },
    ],
  },
  {
    type: 'Superfast',
    no: '12123 / 12124',
    trainNumber: '12123',
    name: 'Deccan Queen Superfast Express',
    from: 'C Shivaji Mah T',
    fromCode: 'CSMT',
    to: 'Pune Jn',
    toCode: 'PUNE',
    availability: '2S: AVL 94 (₹115) · CC: AVL 52 (₹395) · EC: AVL 11 (₹945)',
    foodNote: 'Heritage dining car serving freshly cooked snacks across Bhor Ghat.',
    highlights: ['Iconic Dining Car', 'Vistadome Coach', 'Bhor Ghat Scenic', '3h 15m Sprint'],
    classes: [
      { classCode: 'CC', label: 'CC Chair Car', baseFare: 395 },
      { classCode: 'EC', label: 'EC Vistadome', baseFare: 945 },
      { classCode: '2S', label: '2S Second Sitting', baseFare: 115 },
    ],
    stops: [
      { name: 'Mumbai CSMT', arrives: 'Origin', departs: '17:10', food: 'Dining Car' },
      { name: 'Kalyan Jn', arrives: '18:02', departs: '18:05', food: '—' },
      { name: 'Lonavala', arrives: '19:22', departs: '19:24', food: 'Station food' },
      { name: 'Pune Jn', arrives: '20:25', departs: 'Dest', food: 'E-Catering' },
    ],
  },
];

const TRAIN_TYPES = [
  { type: 'Vande Bharat', emoji: '🚄' },
  { type: 'Rajdhani', emoji: '🚆' },
  { type: 'Duronto', emoji: '🚆' },
  { type: 'Tejas', emoji: '🚄' },
  { type: 'Amrit Bharat', emoji: '🚆' },
  { type: 'Humsafar', emoji: '🚆' },
  { type: 'Garib Rath', emoji: '🚆' },
  { type: 'Superfast', emoji: '⚡' },
];

interface RouteExplorerProps {
  onBookRoute: (fromCode: string, toCode: string) => void;
  onBookWithSeat?: (
    trainNumber: string,
    fromCode: string,
    toCode: string,
    classCode: CoachClassCode,
    seat?: PreselectedSeatOption | null
  ) => void;
  onOpenMeals: (trainContext?: TrainFoodContext) => void;
  hasFoodSelection: boolean;
  onRemoveFood: () => void;
}

export const RouteExplorer: React.FC<RouteExplorerProps> = ({
  onBookRoute,
  onBookWithSeat,
  onOpenMeals,
  hasFoodSelection,
  onRemoveFood,
}) => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedRouteIdx, setSelectedRouteIdx] = useState<number>(0);
  const [actionResult, setActionResult] = useState<string>('Choose an option for this train.');

  // Selected class tier for direct Book Now
  const [selectedClassCode, setSelectedClassCode] = useState<CoachClassCode>('CC');

  const filteredRoutes = selectedType
    ? ROUTE_DATA.map((route, idx) => ({ route, idx })).filter(
        (item) => item.route.type === selectedType
      )
    : [];

  const activeRoute = ROUTE_DATA[selectedRouteIdx] ?? ROUTE_DATA[0];

  const activeClassTier =
    activeRoute.classes.find((c) => c.classCode === selectedClassCode) ?? activeRoute.classes[0];

  const triggerBookHere = (overrideClass?: CoachClassCode) => {
    const chosenClass = overrideClass ?? activeClassTier.classCode;
    const matchedTrain = CURATED_TRAINS.find(
      (t) =>
        t.number === activeRoute.trainNumber ||
        (t.fromCode === activeRoute.fromCode && t.toCode === activeRoute.toCode)
    );
    if (onBookWithSeat && matchedTrain) {
      onBookWithSeat(
        matchedTrain.number,
        matchedTrain.fromCode,
        matchedTrain.toCode,
        chosenClass,
        null
      );
    } else {
      onBookRoute(activeRoute.fromCode, activeRoute.toCode);
    }
  };

  const handleSelectType = (type: string) => {
    setSelectedType((prev) => (prev === type ? null : type));
    const firstMatchIdx = ROUTE_DATA.findIndex((r) => r.type === type);
    if (firstMatchIdx >= 0) {
      const r = ROUTE_DATA[firstMatchIdx];
      setSelectedRouteIdx(firstMatchIdx);
      setSelectedClassCode(r.classes[0].classCode);
      setActionResult('Choose an option for this train.');
    }
  };

  const stops = activeRoute.stops;
  const n = stops.length;
  const x0 = 24;
  const x1 = 536;
  const y = 22;
  const step = (x1 - x0) / Math.max(1, n - 1);

  return (
    <>
      <div className="section" id="trains">
        <div className="secttop">
          <h3>Explore trains by type</h3>
          <small>Click any train type for route, fares &amp; instant booking</small>
        </div>

        <div className="trainlist">
          {TRAIN_TYPES.map((item) => (
            <button
              key={item.type}
              type="button"
              className={`train ${selectedType === item.type ? 'active' : ''}`}
              onClick={() => handleSelectType(item.type)}
            >
              <span className="emoji">{item.emoji}</span>
              <b>{item.type}</b>
            </button>
          ))}
        </div>

        <div className={`route-inline ${selectedType ? 'open' : ''}`} id="route-explorer">
          {/* Compact horizontal route tabs across top — zero empty sidebar void */}
          <div className="route-strip" id="routeList">
            {filteredRoutes.map(({ route, idx }) => (
              <button
                key={route.no}
                type="button"
                className={`route-choice ${selectedRouteIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  setSelectedRouteIdx(idx);
                  setSelectedClassCode(route.classes[0].classCode);
                  setActionResult('Choose an option for this train.');
                }}
              >
                <b>{route.name}</b>
                <small>
                  {route.no} · {route.fromCode} → {route.toCode}
                </small>
              </button>
            ))}
          </div>

          {filteredRoutes.length > 0 && (
            <div className="route-compact-grid" id="routeDetail">
              {/* Left Column: Route Schematic, Stops Table & Quick Actions */}
              <div className="route-detail">
                <div className="route-detail-head">
                  <div>
                    <h4>{activeRoute.name}</h4>
                    <p>
                      {activeRoute.no} · {activeRoute.type} · {activeRoute.from} → {activeRoute.to}
                    </p>
                  </div>
                </div>

                <div className="route-map-wrap">
                  <div className="map-caption">
                    <span>ROUTE</span>
                    <span>{n} stops</span>
                  </div>
                  <svg
                    className="route-map"
                    viewBox="0 0 560 52"
                    role="img"
                    aria-label={`Route ${stops.map((s) => s.name).join(', ')}`}
                  >
                    <line
                      x1={x0}
                      y1={y}
                      x2={x1}
                      y2={y}
                      stroke="#d5e2dc"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                    {stops.map((stop, j) => {
                      const x = x0 + j * step;
                      const isEndpoint = j === 0 || j === n - 1;
                      return (
                        <g key={`${stop.name}-${j}`}>
                          <circle
                            cx={x}
                            cy={y}
                            r={4.5}
                            fill={isEndpoint ? '#f07824' : '#16834b'}
                            stroke="#fff"
                            strokeWidth={2}
                          />
                          <text
                            x={x}
                            y={42}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight="650"
                            fill="#34495e"
                          >
                            {stop.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="stop-table-wrap">
                  <table className="stop-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Station</th>
                        <th>Arr.</th>
                        <th>Dep.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stops.map((stop, j) => (
                        <tr key={`${stop.name}-${j}`}>
                          <td className="stop-no">{j + 1}</td>
                          <td className="stop-name">{stop.name}</td>
                          <td className="stop-time">{stop.arrives}</td>
                          <td className="stop-time">{stop.departs}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="route-actions">
                  <button
                    type="button"
                    className="route-action primary route-book-sexy"
                    onClick={() => triggerBookHere()}
                  >
                    <span>Book Now</span>
                    <span className="search-arrow">→</span>
                  </button>
                  <button
                    type="button"
                    className="route-action"
                    onClick={() =>
                      setActionResult(`${activeRoute.no}: ${activeRoute.availability}`)
                    }
                  >
                    Availability
                  </button>
                  <button
                    type="button"
                    className="route-action"
                    onClick={() => {
                      const stopSummary = stops
                        .map(
                          (s) =>
                            `${s.name}: ${getStationFoodProfile(s.name)
                              .dishes.slice(0, 2)
                              .map((d) => d.name)
                              .join(', ')}`
                        )
                        .join(' | ');
                      setActionResult(stopSummary);
                      onOpenMeals({
                        trainNumber: activeRoute.trainNumber,
                        trainName: activeRoute.name,
                        stops: stops.map((s) => ({
                          name: s.name,
                          arrives: s.arrives,
                          departs: s.departs,
                        })),
                      });
                    }}
                  >
                    Food on Train
                  </button>
                </div>

                {actionResult !== 'Choose an option for this train.' && (
                  <div className="route-action-result" id="routeActionResult">
                    {actionResult}
                  </div>
                )}
              </div>

              {/* Right Column: Clean Class Fares & Service Highlights */}
              <div className="route-detail route-highlights-panel">
                <div>
                  <div className="route-detail-head">
                    <div>
                      <h4>Classes &amp; service highlights</h4>
                      <p>{activeRoute.foodNote}</p>
                    </div>
                  </div>

                  <div className="route-class-grid">
                    {activeRoute.classes.map((cls) => {
                      const isActive = activeClassTier.classCode === cls.classCode;
                      return (
                        <button
                          key={cls.classCode}
                          type="button"
                          className={`route-class-card ${isActive ? 'active' : ''}`}
                          onClick={() => setSelectedClassCode(cls.classCode)}
                        >
                          <b>{cls.label}</b>
                          <span>{formatRupees(cls.baseFare)}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="highlight-list">
                    {activeRoute.highlights.map((h) => (
                      <div key={h} className="highlight-row">
                        ✓ {h}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="seat-fare-summary">
                  <div>
                    <small>Selected Class · {activeClassTier.label}</small>
                    <div className="seat-total-line">
                      Starting fare <strong>{formatRupees(activeClassTier.baseFare)}</strong>
                    </div>
                  </div>
                  <div className="route-highlight-actions">
                    {hasFoodSelection && (
                      <button
                        type="button"
                        className="route-remove-food"
                        onClick={onRemoveFood}
                      >
                        Remove food cost
                      </button>
                    )}
                    <button
                      type="button"
                      className="route-action primary route-book-sexy"
                      onClick={() => triggerBookHere(activeClassTier.classCode)}
                    >
                      <span>Book Now</span>
                      <span className="search-arrow">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="results">
        All 8 express &amp; flagship rail categories available above ·{' '}
        <button
          type="button"
          style={{
            background: 'none',
            border: 0,
            padding: 0,
            color: '#12633b',
            fontWeight: 700,
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
          onClick={() => handleSelectType('Vande Bharat')}
        >
          Browse Vande Bharat
        </button>{' '}
        · Antyodaya · Intercity · MEMU / DEMU · Passenger trains
      </div>
    </>
  );
};
