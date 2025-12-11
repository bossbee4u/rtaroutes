import { useEffect } from 'react';
import { useNetworkStore } from '@/lib/stores/networkStore';

export const useNetwork = () => {
  const { isOnline, setIsOnline } = useNetworkStore();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setIsOnline]);

  return { isOnline };
};
