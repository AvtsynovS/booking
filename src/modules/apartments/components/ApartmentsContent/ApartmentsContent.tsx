import { useMemo, useState } from 'react';

import { Button, Flex, Select, Table } from '@common/ui-kit';
import { Container, spaces, useNumberFormat } from '@shared';

import { columnKeys, tableActions } from '../../constants/constants';
import { mockApartments } from '../../constants/mocks';
import { getApartmentColumns } from '../../utils/getApartmentColumns';
import styles from './ApartmentsContent.module.scss';

import type { IApartment } from '../../types';
import type { ApartmentActionType } from '../../types';
import type { OnTableChange, SortsType } from '@shared';

type ApartmentsContentProps = {
  onActions: (action: ApartmentActionType) => void;
};

export const ApartmentsContent = ({ onActions }: ApartmentsContentProps) => {
  const format = useNumberFormat();

  const allColumnKeys = useMemo(
    () => columnKeys.map(({ value }) => value as keyof IApartment),
    [],
  );

  const [sortedInfo, setSortedInfo] = useState<SortsType<IApartment>>();
  const [visibleColumns, setVisibleColumns] =
    useState<(keyof IApartment)[]>(allColumnKeys);

  const columns = useMemo(
    () =>
      getApartmentColumns({
        sorts: sortedInfo,
        visibleColumns,
        actions: tableActions,
        format,
        onActions,
      }),
    [format, onActions, sortedInfo, visibleColumns],
  );

  const handleVisibleChange = (value: (keyof IApartment)[]) => {
    if (!value.length) {
      setVisibleColumns(allColumnKeys);

      return;
    }

    setVisibleColumns(value);
  };

  const handleChange: OnTableChange<IApartment> = (
    pagination,
    filters,
    sorter,
  ) => {
    console.log('Параметры:', pagination, filters, sorter);
    setSortedInfo(sorter);
  };

  const clearAll = () => {
    setSortedInfo(undefined);
  };

  return (
    <Container>
      <Flex className={styles.container} vertical gap={spaces.l}>
        <Flex justify="space-between">
          <Select
            mode="tags"
            value={visibleColumns}
            options={columnKeys}
            className={styles.columnVisible}
            maxTagPlaceholder={(omittedValues) => `+${omittedValues.length}`}
            maxTagCount="responsive"
            allowClear
            onChange={handleVisibleChange}
          />
          <Button onClick={clearAll}>Сбросить сортировку</Button>
        </Flex>

        <Table<IApartment>
          rowKey="id"
          showSorterTooltip={false}
          rowSelection={{
            type: 'checkbox',
            onChange: (
              selectedRowKeys: React.Key[],
              selectedRows: IApartment[],
            ) => {
              console.log(
                `selectedRowKeys: ${selectedRowKeys}`,
                'selectedRows: ',
                selectedRows,
              );
            },
          }}
          onChange={handleChange}
          columns={columns}
          dataSource={mockApartments}
          pagination={{ pageSize: 10 }}
          bordered
        />
      </Flex>
    </Container>
  );
};
