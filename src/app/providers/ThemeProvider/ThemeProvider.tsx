import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  applyTheme,
  getCurrentTheme,
  onChangeTheme,
  ThemeContext,
} from '@common/theme';

import type { SupportedThemeType } from '@common/theme';
import type { PropsWithChildren } from 'react';

import '@common/theme/tokens';

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [theme, setTheme] = useState<SupportedThemeType>(getCurrentTheme);

  const handleChangeTheme = useCallback((newTheme: SupportedThemeType) => {
    applyTheme(newTheme);
    onChangeTheme(newTheme);

    setTheme(newTheme);
  }, []);

  const value = useMemo(
    () => ({
      currentTheme: theme,
      onChangeTheme: handleChangeTheme,
    }),
    [theme, handleChangeTheme],
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    onChangeTheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
