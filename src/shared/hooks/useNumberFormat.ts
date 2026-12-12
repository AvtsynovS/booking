import { COUNTRY_CONFIG } from '../constants/dictionaries';

import type { NumberFormatConfigType } from '@shared';

const formattersCache = new Map<string, Intl.NumberFormat>();

const getFormatter = (
  locale: string,
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat => {
  const key = `${locale}:${JSON.stringify(options ?? {})}`;
  let formatter = formattersCache.get(key);

  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, options);
    formattersCache.set(key, formatter);
  }

  return formatter;
};

export const useNumberFormat = () => {
  return (
    value: number | null | undefined,
    config?: NumberFormatConfigType,
  ): string => {
    if (value == null) return '';

    const country = config?.country ?? 'RU';
    const { locale, currency: defaultCurrency } = COUNTRY_CONFIG[country];

    switch (config?.type) {
      case 'number':
        return getFormatter(locale).format(value);

      case 'currency':
        return getFormatter(locale, {
          style: 'currency',
          currency: config.currency ?? defaultCurrency,
        }).format(value);

      default:
        return String(value);
    }
  };
};
