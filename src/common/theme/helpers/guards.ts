import { SupportedTheme } from '../constants';

import type { SupportedThemeType } from '../types/supportedThemeTypes';

export const isSupportedTheme = (
  value: string,
): value is SupportedThemeType => {
  return Object.values(SupportedTheme).includes(value as SupportedThemeType);
};
