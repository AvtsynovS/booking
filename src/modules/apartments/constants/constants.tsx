import { EyeIcon, PenLineIcon, PlusIcon, TrashIcon } from '@shared';

import type { ItemType } from '@common/types';

export const columnKeys = [
  { id: 1, value: 'city', label: 'Город' },
  { id: 2, value: 'address', label: 'Адрес' },
  { id: 3, value: 'price', label: 'Цена' },
  { id: 4, value: 'rooms', label: 'Комнаты' },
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
