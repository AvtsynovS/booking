import { useMemo, useState } from 'react';

import { Button, Flex, Select, Table } from '@common/ui-kit';
import { Container, type OnTableChange, type SortsType, spaces } from '@shared';

import { cityColumnKeys, tableActions } from '../../constants/constants';
import { mockCities } from '../../constants/mocks';
import { getCityColumns } from '../../utils/getCityColumns';
import styles from './CitiesContent.module.scss';

import type { ICity } from '../../types/mockTypes';

export const CitiesContent = () => {
  const allColumnKeys = useMemo(
    () => cityColumnKeys.map(({ value }) => value as keyof ICity),
    [],
  );

  const [sortedInfo, setSortedInfo] = useState<SortsType<ICity>>();
  const [visibleColumns, setVisibleColumns] =
    useState<(keyof ICity)[]>(allColumnKeys);

  const columns = useMemo(
    () =>
      getCityColumns({
        sorts: sortedInfo,
        visibleColumns,
        actions: tableActions,
        onAction: () => {},
      }),
    [sortedInfo, visibleColumns],
  );

  const handleVisibleChange = (value: (keyof ICity)[]) => {
    if (!value.length) {
      setVisibleColumns(allColumnKeys);

      return;
    }

    setVisibleColumns(value);
  };

  const handleChange: OnTableChange<ICity> = (pagination, filters, sorter) => {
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
            options={cityColumnKeys}
            className={styles.columnVisible}
            maxTagPlaceholder={(omittedValues) => `+${omittedValues.length}`}
            maxTagCount="responsive"
            allowClear
            onChange={handleVisibleChange}
          />
          <Button onClick={clearAll}>Сбросить сортировку</Button>
        </Flex>

        <Table<ICity>
          rowKey="id"
          showSorterTooltip={false}
          rowSelection={{
            type: 'checkbox',
            onChange: (selectedRowKeys: React.Key[], selectedRows: ICity[]) => {
              console.log(
                `selectedRowKeys: ${selectedRowKeys}`,
                'selectedRows: ',
                selectedRows,
              );
            },
          }}
          onChange={handleChange}
          columns={columns}
          dataSource={mockCities}
          pagination={{ pageSize: 10 }}
          bordered
        />
      </Flex>
    </Container>
  );
};
