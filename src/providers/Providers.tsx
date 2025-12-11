'use client';

import React, { ReactNode } from 'react';
import { SessionProvider } from './SessionProvider';
import { ThemeProvider } from './ThemeProvider';
import { LocalizationProvider } from './LocalizationProvider';
import { NetworkProvider } from './NetworkProvider';

export const Providers: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <SessionProvider>
      <ThemeProvider>
        <LocalizationProvider>
          <NetworkProvider>{children}</NetworkProvider>
        </LocalizationProvider>
      </ThemeProvider>
    </SessionProvider>
  );
};
