
import type { UserProfile } from "../types/user-profile.types";

export interface UserProfileStoreState {
  profile: UserProfile | null;

  setProfile: (profile: UserProfile) => void;

  updateProfile: (profile: Partial<UserProfile>) => void;

  clearProfile: () => void;
}
