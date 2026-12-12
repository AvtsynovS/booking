import { useMemo } from 'react';

import { Col, Row } from '@common/ui-kit';
import { Container, useNumberFormat } from '@shared';

import { apartmentMockStats } from '../../constants/mocks';
import { StatisticCard } from '../StatisticCard/StatisticCard';

import type { IApartmentsStatistics } from '../../types/dto';
import type { NumberFormatConfigType } from '@shared';

interface StatCardConfig {
  description: string;
  format: NumberFormatConfigType;
  key: keyof IApartmentsStatistics;
}

const STATS_APARTMENT_CARDS_CONFIG: StatCardConfig[] = [
  {
    key: 'totalApartments',
    description: 'Всего квартир',
    format: { type: 'number' },
  },
  {
    key: 'bookedApartments',
    description: 'Забронировано',
    format: { type: 'number' },
  },
  {
    key: 'yearlyBookings',
    description: 'Броней в год',
    format: { type: 'number' },
  },
  {
    key: 'annualRevenue',
    description: 'Годовой доход',
    format: { type: 'currency', country: 'RU' },
  },
];

export const ApartmentsStatistics = ({
  stats = apartmentMockStats,
}: {
  stats?: IApartmentsStatistics;
}) => {
  const formatField = useNumberFormat();

  const cards = useMemo(
    () =>
      STATS_APARTMENT_CARDS_CONFIG.map(({ key, description, format }) => {
        const value = formatField(stats[key], format);

        return {
          id: key,
          value,
          description,
        };
      }),
    [formatField, stats],
  );

  return (
    <Container>
      <Row gutter={[16, 8]}>
        {cards.map(({ id, value, description }) => (
          <Col key={id} xs={24} md={12} xl={6}>
            <StatisticCard value={value} description={description} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};
