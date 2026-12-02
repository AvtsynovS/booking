import { SupportedTheme } from '../constants/supportedTheme';

export type SupportedThemeType =
  (typeof SupportedTheme)[keyof typeof SupportedTheme];
