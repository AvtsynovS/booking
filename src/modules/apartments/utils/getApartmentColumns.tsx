import { Tag, Typography } from '@common/ui-kit';
import {
  MenuDropdown,
  type NumberFormatConfigType,
  type SortsType,
} from '@shared';

import { getApartmentStatus } from './getApartmentStatus';

import type { ApartmentStatus, IApartment } from '../types/dto';
import type { ItemType, MenuInfo, TableColumnsType } from '@common/types';

const { Link } = Typography;

type ColumnProps<T extends object> = {
  actions: ItemType[];
  visibleColumns: (keyof T)[];
  sorts?: SortsType<T>;
  format: (value: number, config?: NumberFormatConfigType) => string;
  onAction: (key: string, id: number) => void;
};

export const getApartmentColumns = ({
  actions,
  visibleColumns,
  sorts,
  format,
  onAction,
}: ColumnProps<IApartment>): TableColumnsType<IApartment> => {
  const sort = Array.isArray(sorts) ? sorts[0] : sorts;

  return [
    {
      key: 'city',
      title: 'Город',
      dataIndex: 'city',
      width: 200,
      sorter: (a, b) => a.city.localeCompare(b.city),
      sortOrder: sort?.columnKey === 'city' ? sort.order : null,
      hidden: !visibleColumns.includes('city'),
      responsive: ['md'],
    },
    {
      key: 'address',
      title: 'Адрес',
      dataIndex: 'address',
      render: (text: string) => <Link>{text}</Link>,
      sorter: (a, b) => a.address.localeCompare(b.address),
      sortOrder: sort?.columnKey === 'address' ? sort.order : null,
      hidden: !visibleColumns.includes('address'),
    },
    {
      key: 'rooms',
      title: 'Комнат',
      dataIndex: 'rooms',
      sorter: (a, b) => a.rooms - b.rooms,
      sortOrder: sort?.columnKey === 'rooms' ? sort.order : null,
      hidden: !visibleColumns.includes('rooms'),
    },
    {
      key: 'price',
      title: 'Цена',
      dataIndex: 'price',
      render: (_, { price }) =>
        format(price, { type: 'currency', country: 'RU' }),
      sorter: (a, b) => a.price - b.price,
      sortOrder: sort?.columnKey === 'price' ? sort.order : null,
      hidden: !visibleColumns.includes('price'),
    },
    {
      key: 'status',
      title: 'Статус',
      dataIndex: 'status',
      render: (status: ApartmentStatus) => {
        const { label, color } = getApartmentStatus(status);

        return <Tag color={color}>{label}</Tag>;
      },
      sorter: (a, b) => a.status.localeCompare(b.status),
      sortOrder: sort?.columnKey === 'status' ? sort.order : null,
      hidden: !visibleColumns.includes('status'),
    },
    {
      key: 'action',
      title: 'Действия',
      align: 'center',
      fixed: 'end',
      width: 100,
      render: (_, { id }) => (
        <MenuDropdown
          menu={{
            items: actions,
            onClick: ({ key }: MenuInfo) => onAction(key, id),
          }}
        />
      ),

      onCell: () => ({
        onClick: (e: React.MouseEvent) => {
          e.stopPropagation();
        },
      }),
    },
  ];
};
