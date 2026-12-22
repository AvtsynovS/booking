import type { ApartmentStatus } from '../types';

export const mapToApartmentStatus = (status: ApartmentStatus) => {
  switch (status) {
    case 'free':
      return { label: 'Свободна', value: status };
    case 'booked':
      return { label: 'Забронирована', value: status };
    case 'archive':
      return { label: 'Архив', value: status };
  }
};
