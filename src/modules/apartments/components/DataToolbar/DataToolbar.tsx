import { useEffect, useMemo, useState } from 'react';

import { Col, Row } from '@common/ui-kit';
import { Container, Filter, Search, useDebounceFn } from '@shared';

import { CITIES, mockApartments } from '../../constants/mocks';

import type { IApartment } from '../../types/mockTypes';

export const DataToolbar = () => {
  const [apartments, setApartments] = useState<IApartment[]>(mockApartments);

  const options = useMemo(() => {
    const all = {
      id: '0',
      value: 'all',
      label: 'Все',
    };

    return [all, ...CITIES];
  }, []);

  // TODO (savtsynov) имитация запроса на бэк, mocks
  const debounce = useDebounceFn((value?: string) => {
    if (!value) return;

    // TODO (savtsynov) запрос на бэк с учетом поиска
    const filtered = mockApartments.filter((apartment) =>
      apartment.address.toLocaleLowerCase().includes(value.toLocaleLowerCase()),
    );

    setApartments(filtered);
  }, 500);

  const handleSearch = (value: string) => debounce(value);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    debounce(event.target.value);
  };

  const handleFilterChange = (value: string[]) => {
    // TODO (savtsynov) запрос на бэк с учетом фильтров
    if (value.includes('all')) {
      setApartments(mockApartments);

      return;
    }

    const filtered = mockApartments.filter((apartment) =>
      value.includes(apartment.city),
    );

    setApartments(filtered);
  };

  useEffect(() => {
    if (apartments.length) {
      console.log('Инвалидация списка квартир, callback');
    }
  }, [apartments.length]);

  return (
    <Container>
      <Row gutter={[16, 8]}>
        <Col xs={24} md={16} lg={18}>
          <Search
            placeholder={'Введите адрес'}
            allowClear
            // TODO пока идет запрос
            disabled={false}
            loading={false}
            onSearch={handleSearch}
            onChange={handleSearchChange}
          />
        </Col>
        <Col xs={24} md={8} lg={6}>
          <Filter
            mode="tags"
            defaultActiveFirstOption
            options={options}
            baseOption={options[0]}
            showSearch={{
              optionFilterProp: 'label',
            }}
            maxTagPlaceholder={(omittedValues) => `+${omittedValues.length}`}
            maxTagCount="responsive"
            allowClear
            onChange={handleFilterChange}
            emptyDescription={'Ничего не найдено'}
          />
        </Col>
      </Row>
    </Container>
  );
};
