import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { UserSettingsStoreState } from "../interfaces/user-settings-store.interfaces";

const initialSettings = {
  smsNotificationsEnabled: true,
};

const useUserSettingsStore = create<UserSettingsStoreState>()(
  persist(
    (set) => ({
      ...initialSettings,

      setSmsNotificationsEnabled: (enabled) =>
        set({ smsNotificationsEnabled: enabled }),

      resetSettings: () => set(initialSettings),
    }),
    {
      name: "baladsho-user-settings",
    },
  ),
);

export default useUserSettingsStore;