import { useContext } from 'react';

import { ThemeContext } from './ThemeContext';

import type { SupportedThemeType } from './types/supportedThemeTypes';

export const useTheme = () => {
  const { currentTheme, onChangeTheme: setTheme } = useContext(ThemeContext);

  const onChangeTheme = (newTheme: SupportedThemeType) => {
    setTheme(newTheme);
  };

  return {
    theme: currentTheme,
    onChangeTheme,
  };
};
