import { SupportedTheme } from '../constants/supportedTheme';

import type { SupportedThemeType } from '../types/supportedThemeTypes';

const isTheme = (value: string): value is SupportedThemeType => {
  return Object.values<string>(SupportedTheme).includes(value);
};

export const getCurrentTheme = () => {
  const currentTheme = localStorage.getItem('theme');

  if (currentTheme && isTheme(currentTheme)) {
    document.documentElement.dataset.theme = currentTheme;

    return currentTheme;
  } else {
    document.documentElement.dataset.theme = SupportedTheme.LIGHT;

    return SupportedTheme.LIGHT;
  }
};

export const onChangeTheme = (theme: SupportedThemeType) => {
  localStorage.setItem('theme', theme);
};

export const applyTheme = (theme: SupportedThemeType) => {
  document.documentElement.dataset.theme = theme;
};
