import type {
  ApartmentStatus,
  IApartment,
  IApartmentsStatistics,
} from '../types';

export const apartmentMockStats: IApartmentsStatistics = {
  annualRevenue: 754000,
  bookedApartments: 70,
  totalApartments: 126,
  yearlyBookings: 221,
};

export const STATUS: ApartmentStatus[] = ['free', 'booked', 'archive'];

export const CITIES = [
  {
    id: '1',
    value: 'MSK',
    label: 'Москва',
  },
  {
    id: '2',
    value: 'VRN',
    label: 'Воронеж',
  },
  {
    id: '3',
    value: 'SPB',
    label: 'Санкт-Петербург',
  },
];

export const mockApartments: IApartment[] = [
  {
    id: '1',
    city: 'Москва',
    address: 'ул. Пятницкая, 12, кв. 24',
    rooms: 2,
    price: 4500,
    status: 'booked',
  },
  {
    id: '2',
    city: 'Москва',
    address: 'Красная Площадь, 1',
    rooms: 1,
    price: 45000,
    status: 'free',
  },
  {
    id: '3',
    city: 'Москва',
    address: 'ул. Северная, 56/2, кв. 213',
    rooms: 1,
    price: 4000,
    status: 'booked',
  },
  {
    id: '4',
    city: 'Воронеж',
    address: 'ул. 45 Стрелковой Дивизии, 40, кв. 41',
    rooms: 1,
    price: 2800,
    status: 'free',
  },
  {
    id: '5',
    city: 'Воронеж',
    address: 'ул. Кремлевская, 4, кв. 112',
    rooms: 3,
    price: 4500,
    status: 'free',
  },
  {
    id: '6',
    city: 'Воронеж',
    address: 'ул. Урицкого, 19, кв. 127',
    rooms: 2,
    price: 3800,
    status: 'free',
  },
  {
    id: '7',
    city: 'Санкт-Петербург',
    address: 'ул. Рыбачья, 191, кв. 124',
    rooms: 1,
    price: 4200,
    status: 'booked',
  },
  {
    id: '8',
    city: 'Санкт-Петербург',
    address: 'ул. Газовая, 281, кв. 15',
    rooms: 2,
    price: 5200,
    status: 'free',
  },
  {
    id: '9',
    city: 'Воронеж',
    address: 'ул. Васильковая, 12, кв. 204',
    rooms: 1,
    price: 3000,
    status: 'booked',
  },
  {
    id: '10',
    city: 'Санкт-Петербург',
    address: 'ул. Рыбачья, 191, кв. 124',
    rooms: 1,
    price: 4200,
    status: 'free',
  },
  {
    id: '11',
    city: 'Москва',
    address: 'ул. Павловская, 21, кв. 129',
    rooms: 3,
    price: 7200,
    status: 'archive',
  },
  {
    id: '12',
    city: 'Воронеж',
    address: 'пл. Ленина, 1, кв. 1',
    rooms: 2,
    price: 6000,
    status: 'booked',
  },
];
