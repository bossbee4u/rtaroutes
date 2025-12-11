'use client';

import React, { ReactNode, useEffect } from 'react';
import { useAppSettingsStore } from '@/lib/stores/appSettingsStore';

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { theme } = useAppSettingsStore();

  useEffect(() => {
    const root = document.documentElement;
    const isDark =
      theme === 'dark' ||
      (theme === 'system' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return <>{children}</>;
};
