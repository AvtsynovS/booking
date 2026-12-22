import { apartmentStatus } from '../constants/apartmentStatus';

import type { ApartmentStatus } from '../types';

export const getApartmentStatus = (status: ApartmentStatus) =>
  apartmentStatus[status];
