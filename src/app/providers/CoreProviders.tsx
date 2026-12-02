import { type PropsWithChildren } from 'react';

import { AntProvider } from './AntProvider/AntProvider';
import { NotificationProvider } from './NotificationProvider/NotificationProvider';
import { TanQueryClientProvider } from './QueryClientProvider/QueryClientProvider';
import { ThemeProvider } from './ThemeProvider/ThemeProvider';

export const CoreProviders = ({ children }: PropsWithChildren) => {
  return (
    <TanQueryClientProvider>
      <ThemeProvider>
        <AntProvider>
          <NotificationProvider>{children}</NotificationProvider>
        </AntProvider>
      </ThemeProvider>
    </TanQueryClientProvider>
  );
};
