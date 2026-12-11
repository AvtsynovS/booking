import type { ApartmentStatus } from '../types/mockTypes';

type TagType = { color: string; label: string };

export const apartmentStatus: Record<ApartmentStatus, TagType> = {
  booked: { label: 'Забронировано', color: 'blue' },
  free: { label: 'Свободна', color: 'green' },
};
