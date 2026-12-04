import { Button, Flex, Typography } from '@common/ui-kit';

import { PlusIcon } from '../../assets';

import type { ReactNode } from 'react';

const { Title, Text } = Typography;

type PageHeaderProps = {
  description: string;
  label: string;
  title: string;
  icon?: ReactNode;
};

export const PageHeader = ({
  description,
  label,
  title,
  icon = <PlusIcon />,
}: PageHeaderProps) => {
  return (
    <Flex align="flex-end" justify="space-between">
      <Flex vertical>
        <Title level={3}>{title}</Title>
        <Text type="secondary">{description}</Text>
      </Flex>

      <Button type="primary" icon={icon}>
        {label}
      </Button>
    </Flex>
  );
};
