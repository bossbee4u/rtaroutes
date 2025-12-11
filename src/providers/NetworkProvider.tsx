'use client';

import React, { ReactNode } from 'react';
import { useNetwork } from '@/hooks';

export const NetworkProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  useNetwork();
  return <>{children}</>;
};
