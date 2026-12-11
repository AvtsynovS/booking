export interface IApartment {
  address: string;
  city: string;
  id: number;
  price: number;
  rooms: number;
  status: ApartmentStatus;
}

export type ApartmentStatus = 'booked' | 'free';
