import {
  BuildingsIcon,
  CalendarCheckIcon,
  MapPinIcon,
  SettingsIcon,
} from '@shared';

import type { ItemType } from '@common/types';

export const items: ItemType[] = [
  {
    key: 'bookings',
    label: 'Брони',
    icon: <CalendarCheckIcon />,
  },
  {
    key: 'apartments',
    label: 'Квартиры',
    icon: <BuildingsIcon />,
  },
  {
    key: 'cities',
    label: 'Города',
    icon: <MapPinIcon />,
  },

  {
    key: 'settings',
    label: 'Настройки',
    icon: <SettingsIcon />,
  },
];
