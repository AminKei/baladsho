import type { UserSettings } from "../types/user-settings.types";

export interface UserSettingsStoreState extends UserSettings {
  setSmsNotificationsEnabled: (enabled: boolean) => void;
  resetSettings: () => void;
}