import { apartmentStatus } from '../constants/apartmentStatus';

import type { ApartmentStatus } from '../types/mockTypes';

export const getApartmentStatus = (status: ApartmentStatus) =>
  apartmentStatus[status];
