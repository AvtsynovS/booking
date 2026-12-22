import clsx from 'clsx';

import { Flex } from '@common/ui-kit';

import { spaces } from '../../../constants/constants';
import styles from './FieldWrapper.module.scss';

import type { PropsWithChildren } from 'react';

type FieldWrapperProps = { className?: string };

export const FieldWrapper = ({
  className,
  children,
}: PropsWithChildren<FieldWrapperProps>) => {
  return (
    <Flex
      className={clsx(styles.container, className)}
      vertical
      align={'stretch'}
      gap={spaces.xxs}
    >
      {children}
    </Flex>
  );
};
