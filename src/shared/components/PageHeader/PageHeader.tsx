import { Flex, Typography } from '@common/ui-kit';

import type { ReactNode } from 'react';

const { Title, Text } = Typography;

type PageHeaderProps = {
  actions: ReactNode;
  description: string;
  title: string;
};

export const PageHeader = ({
  description,
  title,
  actions,
}: PageHeaderProps) => {
  return (
    <Flex align="flex-end" justify="space-between">
      <Flex vertical>
        <Title level={3}>{title}</Title>
        <Text type="secondary">{description}</Text>
      </Flex>
      <Flex>{actions}</Flex>
    </Flex>
  );
};
