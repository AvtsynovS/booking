import type { ApartmentStatus } from './types';

export interface IApartmentDto {
  address: string;
  city: string;
  id: number;
  price: number;
  rooms: number;
  status: ApartmentStatus;
}

export interface IApartmentsStatisticsDto {
  annual_revenue: number;
  booked_apartments: number;
  total_apartments: number;
  yearly_bookings: number;
}
