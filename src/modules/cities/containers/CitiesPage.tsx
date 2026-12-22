import { Button, Flex } from '@common/ui-kit';
import { PageHeader, PlusIcon, spaces } from '@shared';

import { CitiesContent } from '../components/CitiesContent/CitiesContent';
import { DataToolbar } from '../components/DataToolbar/DataToolbar';

export const CitiesPage = () => {
  return (
    <Flex vertical gap={spaces.l}>
      <PageHeader
        title="Города"
        description="Статистика по городам"
        actions={
          <Button type="primary" icon={<PlusIcon />}>
            Добавить город
          </Button>
        }
      />
      <DataToolbar />
      <CitiesContent />
    </Flex>
  );
};
