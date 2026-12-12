export type ApartmentStatus = 'booked' | 'free';

export interface IApartment {
  address: string;
  city: string;
  id: number;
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
