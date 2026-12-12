import { apartmentStatus } from '../constants/apartmentStatus';

import type { ApartmentStatus } from '../types/dto';

export const getApartmentStatus = (status: ApartmentStatus) =>
  apartmentStatus[status];
