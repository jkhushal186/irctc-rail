import { BerthPreference } from '../types/rail';

export type SeatCode = 'LB' | 'MB' | 'UB' | 'SL' | 'SU' | 'WS' | 'MS' | 'AS';

export interface SeatChargeInfo {
  surcharge: number;
  waivedForSenior: boolean;
  reason: string;
}

export function isDynamicSeatPricingTrain(category?: string): boolean {
  return category === 'Vande Bharat' || category === 'Rajdhani';
}

export function isSeniorCitizen(ageRaw: string | number | undefined): boolean {
  const n = typeof ageRaw === 'number' ? ageRaw : Number(ageRaw);
  return Number.isFinite(n) && n >= 60;
}

export function getRawSeatTypeCharge(seatType: SeatCode): { amount: number; label: string } {
  switch (seatType) {
    case 'LB':
      return { amount: 250, label: 'Lower Berth' };
    case 'SL':
      return { amount: 220, label: 'Side Lower' };
    case 'MB':
      return { amount: 120, label: 'Middle Berth' };
    case 'WS':
      return { amount: 120, label: 'Window Seat' };
    case 'AS':
      return { amount: 40, label: 'Aisle Seat' };
    case 'MS':
      return { amount: 0, label: 'Middle Seat' };
    case 'UB':
      return { amount: 0, label: 'Upper Berth' };
    case 'SU':
      return { amount: 0, label: 'Side Upper' };
  }
}

export function mapPrefToSeatCode(pref: BerthPreference, isChairCar: boolean): SeatCode | null {
  switch (pref) {
    case 'Lower':
      return 'LB';
    case 'Middle':
      return isChairCar ? 'MS' : 'MB';
    case 'Upper':
      return 'UB';
    case 'Side Lower':
      return 'SL';
    case 'Side Upper':
      return 'SU';
    case 'Window Seat':
      return 'WS';
    case 'Aisle Seat':
      return 'AS';
    default:
      return null;
  }
}

export function calculateSeatSurcharge(
  trainCategory: string | undefined,
  seatType: SeatCode | null,
  passengerAge?: string | number
): SeatChargeInfo {
  if (!isDynamicSeatPricingTrain(trainCategory) || !seatType) {
    return { surcharge: 0, waivedForSenior: false, reason: 'Standard fare' };
  }

  const { amount, label } = getRawSeatTypeCharge(seatType);
  if (amount === 0) {
    return { surcharge: 0, waivedForSenior: false, reason: `${label} (Base)` };
  }

  if (isSeniorCitizen(passengerAge)) {
    return {
      surcharge: 0,
      waivedForSenior: true,
      reason: `${label} · ₹0 (60+ waiver)`,
    };
  }

  return {
    surcharge: amount,
    waivedForSenior: false,
    reason: `${label} (+₹${amount})`,
  };
}
