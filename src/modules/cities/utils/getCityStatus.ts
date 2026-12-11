import { cityStatus } from '../constants/cityStatus';

import type { CityStatus } from '../types/mockTypes';

export const getCityStatus = (status: CityStatus) => cityStatus[status];
