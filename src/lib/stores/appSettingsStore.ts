import { create } from 'zustand';

type Theme = 'light' | 'dark' | 'system';
type Language = 'en' | 'ar';

interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

interface AppSettingsState {
  theme: Theme;
  language: Language;
  notifications: Notification[];
  rtl: boolean;
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  updateRtl: () => void;
}

export const useAppSettingsStore = create<AppSettingsState>((set) => ({
  theme: 'system',
  language: 'en',
  notifications: [],
  rtl: false,
  setTheme: (theme) => set({ theme }),
  setLanguage: (language) => {
    const rtl = language === 'ar';
    set({ language, rtl });
  },
  addNotification: (notification) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification = { ...notification, id };

    set((state) => ({
      notifications: [...state.notifications, newNotification],
    }));

    if (notification.duration) {
      setTimeout(() => {
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }));
      }, notification.duration);
    }
  },
  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },
  updateRtl: () => {
    set((state) => ({
      rtl: state.language === 'ar',
    }));
  },
}));
