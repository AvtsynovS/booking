import { Flex, Typography } from '@common/ui-kit';

import styles from './EmptyBox.module.scss';

const { Text } = Typography;

type EmptyBoxProps = { description: string };

export const EmptyBox = ({ description }: EmptyBoxProps) => {
  return (
    <Flex className={styles.container} justify="center" align="center">
      <Text>{description}</Text>
    </Flex>
  );
};
