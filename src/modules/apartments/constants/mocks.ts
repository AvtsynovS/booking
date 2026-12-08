import type { IApartment } from '../types/mockTypes';

export const apartmentMockStats = [
  { id: 1, value: 126, description: 'Всего квартир' },
  { id: 2, value: 70, description: 'Забронировано' },
  { id: 3, value: 221, description: 'Броней в год' },
  { id: 4, value: 754000, description: 'Годовой доход' },
];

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
    id: 1,
    city: 'Москва',
    address: 'ул. Пятницкая, 12, кв. 24',
    rooms: 2,
    price: 4500,
    status: 'Забронировано',
  },
  {
    id: 2,
    city: 'Москва',
    address: 'Красная Площадь, 1',
    rooms: 1,
    price: 45000,
    status: 'Свободна',
  },
  {
    id: 3,
    city: 'Москва',
    address: 'ул. Северная, 56/2, кв. 213',
    rooms: 1,
    price: 4000,
    status: 'Забронировано',
  },
  {
    id: 4,
    city: 'Воронеж',
    address: 'ул. 45 Стрелковой Дивизии, 40, кв. 41',
    rooms: 1,
    price: 2800,
    status: 'Свободна',
  },
  {
    id: 5,
    city: 'Воронеж',
    address: 'ул. Кремлевская, 4, кв. 112',
    rooms: 3,
    price: 4500,
    status: 'Свободна',
  },
  {
    id: 6,
    city: 'Воронеж',
    address: 'ул. Урицкого, 19, кв. 127',
    rooms: 2,
    price: 3800,
    status: 'Свободна',
  },
  {
    id: 7,
    city: 'Санкт-Петербург',
    address: 'ул. Рыбачья, 191, кв. 124',
    rooms: 1,
    price: 4200,
    status: 'Забронировано',
  },
  {
    id: 8,
    city: 'Санкт-Петербург',
    address: 'ул. Газовая, 281, кв. 15',
    rooms: 2,
    price: 5200,
    status: 'Свободна',
  },
  {
    id: 9,
    city: 'Воронеж',
    address: 'ул. Васильковая, 12, кв. 204',
    rooms: 1,
    price: 3000,
    status: 'Забронировано',
  },
  {
    id: 10,
    city: 'Санкт-Петербург',
    address: 'ул. Рыбачья, 191, кв. 124',
    rooms: 1,
    price: 4200,
    status: 'Свободна',
  },
  {
    id: 11,
    city: 'Москва',
    address: 'ул. Павловская, 21, кв. 129',
    rooms: 3,
    price: 7200,
    status: 'Забронировано',
  },
  {
    id: 12,
    city: 'Воронеж',
    address: 'пл. Ленина, 1, кв. 1',
    rooms: 2,
    price: 6000,
    status: 'Забронировано',
  },
];
