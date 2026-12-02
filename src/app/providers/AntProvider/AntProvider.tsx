import { useMemo } from 'react';
import { ConfigProvider } from 'antd';

import { useTheme } from '@common/theme';

import { antConfigRu } from './antConfigRu';
import { createAntdTheme } from './createAntTheme';

import type { PropsWithChildren } from 'react';

export const AntProvider = ({ children }: PropsWithChildren) => {
  const { theme } = useTheme();

  const currentTheme = useMemo(() => createAntdTheme(theme), [theme]);

  return (
    <ConfigProvider locale={antConfigRu} theme={currentTheme}>
      {children}
    </ConfigProvider>
  );
};
