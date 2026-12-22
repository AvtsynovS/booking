import type { ApartmentStatus } from './types';

export interface IApartment {
  address: string;
  city: string;
  id: string;
  price: number;
  rooms: number;
  status: ApartmentStatus;
}

export interface IApartmentsStatistics {
  annualRevenue: number;
  bookedApartments: number;
  totalApartments: number;
  yearlyBookings: number;
}
