import type { TableProps } from '@common/types';
import type { ReactNode } from 'react';

export type ErrorPageType = {
  status: number;
  title: string;
  children?: ReactNode;
};

export type OnTableChange<T> = NonNullable<TableProps<T>['onChange']>;
export type SortsType<T> = Parameters<OnTableChange<T>>[2];
