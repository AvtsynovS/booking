import clsx from 'clsx';

import { Typography } from '@common/ui-kit';

import styles from './Error.module.scss';

import type { TextProps } from '@common/types';

const { Text } = Typography;

type ErrorProps = {
  error: string;
} & Omit<TextProps, 'children'>;

export const Error = ({ error, className, ...props }: ErrorProps) => {
  return (
    <Text className={clsx(styles.error, className)} {...props}>
      {error}
    </Text>
  );
};
