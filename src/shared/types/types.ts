import type { COUNTRY_CONFIG } from '../constants/dictionaries';
import type { TableProps } from '@common/types';
import type { ReactNode } from 'react';

export type ErrorPageType = {
  status: number;
  title: string;
  children?: ReactNode;
};

export type OnTableChange<T> = NonNullable<TableProps<T>['onChange']>;
export type SortsType<T> = Parameters<OnTableChange<T>>[2];

export type CountryCode = keyof typeof COUNTRY_CONFIG;
export type CurrencyCodeType = (typeof COUNTRY_CONFIG)[CountryCode]['currency'];

export type NumberFormatConfigType =
  | { type: 'number'; country?: CountryCode }
  | { country: CountryCode; type: 'currency'; currency?: CurrencyCodeType };
