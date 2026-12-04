import { Flex } from '@common/ui-kit';

import styles from './Container.module.scss';

import type { PropsWithChildren } from 'react';

export const Container = ({ children }: PropsWithChildren) => {
  return (
    <Flex className={styles.container} vertical>
      {children}
    </Flex>
  );
};
