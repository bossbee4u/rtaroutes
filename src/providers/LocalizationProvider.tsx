'use client';

import React, { ReactNode, useEffect } from 'react';
import { useAppSettingsStore } from '@/lib/stores/appSettingsStore';

export const LocalizationProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { language, rtl } = useAppSettingsStore();

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = rtl ? 'rtl' : 'ltr';
  }, [language, rtl]);

  return <>{children}</>;
};
