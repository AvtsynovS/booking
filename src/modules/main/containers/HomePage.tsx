import { Flex, Typography } from '@common/ui-kit';
import { spaces } from '@shared';

const { Title, Text } = Typography;

export const HomePage = () => {
  return (
    <Flex vertical gap={spaces.l}>
      <Title level={2}>Главная страница</Title>
      <Text>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum
        distinctio dolorum recusandae, cumque incidunt molestiae explicabo
        quidem eum consequatur adipisci.
      </Text>
    </Flex>
  );
};
