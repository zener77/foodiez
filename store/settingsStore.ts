import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NotificationSettings } from '@/types';

interface SettingsState {
  notifications: NotificationSettings;
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void;
}

const defaultNotificationSettings: NotificationSettings = {
  breakfast: true,
  lunch: true,
  dinner: true,
  breakfastTime: '08:00',
  lunchTime: '12:30',
  dinnerTime: '19:00',
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      notifications: defaultNotificationSettings,
      
      updateNotificationSettings: (settings) => {
        set(state => ({
          notifications: {
            ...state.notifications,
            ...settings,
          },
        }));
      },
    }),
    {
      name: 'foodiez-settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);