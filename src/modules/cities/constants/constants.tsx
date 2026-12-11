import { EyeIcon, PenLineIcon, PlusIcon, TrashIcon } from '@shared';

import type { ItemType } from '@common/types';

export const cityColumnKeys = [
  { id: 1, value: 'name', label: 'Город' },
  { id: 2, value: 'apartmentsCount', label: 'Квартиры' },
  { id: 3, value: 'bookingsCount', label: 'Брони' },
  { id: 4, value: 'avgPrice', label: 'Ср. Чек' },
  { id: 5, value: 'status', label: 'Статус' },
];

export const tableActions: ItemType[] = [
  {
    key: 'info',
    label: 'Посмотреть',
    icon: <EyeIcon />,
  },
  {
    key: 'add',
    label: 'Добавить',
    icon: <PlusIcon />,
  },
  {
    key: 'edit',
    label: 'Изменить',
    icon: <PenLineIcon />,
  },
  {
    key: 'delete',
    label: 'Удалить',
    icon: <TrashIcon />,
    danger: true,
  },
];
