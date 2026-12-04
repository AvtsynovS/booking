import { Col, Row } from '@common/ui-kit';
import { Container } from '@shared';

import { apartmentMockStats } from '../../constants/mocks';
import { StatisticCard } from '../StatisticCard/StatisticCard';

export const ApartmentsStatistics = () => {
  return (
    <Container>
      <Row gutter={[16, 8]}>
        {apartmentMockStats.map(({ id, value, description }) => (
          <Col key={id} xs={24} md={12} xl={6}>
            <StatisticCard value={value} description={description} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};
