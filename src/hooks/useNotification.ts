import { useAppSettingsStore } from '@/lib/stores/appSettingsStore';

export const useNotification = () => {
  const { addNotification, removeNotification, notifications } =
    useAppSettingsStore();

  const notify = {
    success: (message: string, duration?: number) => {
      addNotification({ message, type: 'success', duration });
    },
    error: (message: string, duration?: number) => {
      addNotification({ message, type: 'error', duration });
    },
    warning: (message: string, duration?: number) => {
      addNotification({ message, type: 'warning', duration });
    },
    info: (message: string, duration?: number) => {
      addNotification({ message, type: 'info', duration });
    },
  };

  return {
    notify,
    removeNotification,
    notifications,
  };
};
