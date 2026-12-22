import type { APARTMENT_ACTIONS } from '../constants/constants';

export type ApartmentStatus = 'booked' | 'free' | 'archive';
export type ActionType = (typeof APARTMENT_ACTIONS)[number];
