import { createContext } from 'react';

import { SupportedTheme } from './constants/supportedTheme';
import { onChangeTheme } from './helpers';

import type { SupportedThemeType } from './types/supportedThemeTypes';

type ThemeContextType = {
  currentTheme: SupportedThemeType;
  onChangeTheme: (currentTheme: SupportedThemeType) => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  currentTheme: SupportedTheme.LIGHT,
  onChangeTheme: (currentTheme: SupportedThemeType) =>
    onChangeTheme(currentTheme),
});
