'use client';

import React, { ReactNode } from 'react';
import { useAuth } from '@/hooks';

export const SessionProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  useAuth();
  return <>{children}</>;
};
