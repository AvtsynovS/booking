import { Flex } from '@common/ui-kit';
import { PageHeader, spaces } from '@shared';

import { ApartmentsContent } from '../components/ApartmentsContent/ApartmentsContent';
import { ApartmentsStatistics } from '../components/ApartmentsStatistics/ApartmentsStatistics';
import { DataToolbar } from '../components/DataToolbar/DataToolbar';

export const ApartmentsPage = () => {
  return (
    <Flex vertical gap={spaces.l}>
      <PageHeader
        title="Квартиры"
        description="Управление базой квартир"
        icon={undefined}
        label="Добавить квартиру"
      />
      <ApartmentsStatistics />
      <DataToolbar />
      <ApartmentsContent />
    </Flex>
  );
};
