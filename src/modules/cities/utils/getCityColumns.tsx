import { Tag, Typography } from '@common/ui-kit';
import { MenuDropdown } from '@shared';

import { getCityStatus } from './getCityStatus';

import type { CityStatus, ICity } from '../types/mockTypes';
import type { ItemType, MenuInfo, TableColumnsType } from '@common/types';
import type { NumberFormatConfigType, SortsType } from '@shared';

const { Link } = Typography;

type ColumnProps<T extends object> = {
  actions: ItemType[];
  visibleColumns: (keyof T)[];
  sorts?: SortsType<T>;
  format: (value: number, config?: NumberFormatConfigType) => string;
  onAction: (key: string, id: number) => void;
};

export const getCityColumns = ({
  actions,
  visibleColumns,
  sorts,
  format,
  onAction,
}: ColumnProps<ICity>): TableColumnsType<ICity> => {
  const sort = Array.isArray(sorts) ? sorts[0] : sorts;

  return [
    {
      key: 'name',
      title: 'Города',
      dataIndex: 'name',
      width: 200,
      render: (text: string) => <Link>{text}</Link>,
      sorter: (a, b) => a.name.localeCompare(b.name),
      sortOrder: sort?.columnKey === 'name' ? sort.order : null,
      hidden: !visibleColumns.includes('name'),
      responsive: ['md'],
    },
    {
      key: 'apartmentsCount',
      title: 'Квартиры',
      dataIndex: 'apartmentsCount',
      render: (_, { apartmentsCount }) =>
        format(apartmentsCount, { type: 'number', country: 'RU' }),
      sorter: (a, b) => a.apartmentsCount - b.apartmentsCount,
      sortOrder: sort?.columnKey === 'apartmentsCount' ? sort.order : null,
      hidden: !visibleColumns.includes('apartmentsCount'),
    },
    {
      key: 'bookingsCount',
      title: 'Брони',
      dataIndex: 'bookingsCount',
      render: (_, { bookingsCount }) =>
        format(bookingsCount, { type: 'number', country: 'RU' }),
      sorter: (a, b) => a.bookingsCount - b.bookingsCount,
      sortOrder: sort?.columnKey === 'bookingsCount' ? sort.order : null,
      hidden: !visibleColumns.includes('bookingsCount'),
    },
    {
      key: 'avgPrice',
      title: 'Ср. чек',
      dataIndex: 'avgPrice',
      render: (_, { avgPrice }) =>
        format(avgPrice, { type: 'currency', country: 'RU' }),
      sorter: (a, b) => a.avgPrice - b.avgPrice,
      sortOrder: sort?.columnKey === 'avgPrice' ? sort.order : null,
      hidden: !visibleColumns.includes('avgPrice'),
    },
    {
      key: 'status',
      title: 'Статус',
      dataIndex: 'status',
      render: (status: CityStatus) => {
        const { label, color } = getCityStatus(status);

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
