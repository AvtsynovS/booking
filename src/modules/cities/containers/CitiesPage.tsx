import { Flex } from '@common/ui-kit';
import { PageHeader, spaces } from '@shared';

import { CitiesContent } from '../components/CitiesContent/CitiesContent';
import { DataToolbar } from '../components/DataToolbar/DataToolbar';

export const CitiesPage = () => {
  return (
    <Flex vertical gap={spaces.l}>
      <PageHeader
        title="Города"
        description="Статистика по городам"
        icon={undefined}
        label="Добавить город"
      />
      <DataToolbar />
      <CitiesContent />
    </Flex>
  );
};
