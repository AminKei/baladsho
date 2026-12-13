import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { UserProfileStoreState } from "../interfaces/user-profile-store.interfaces";

const useUserProfileStore = create<UserProfileStoreState>()(
  persist(
    (set) => ({
      profile: null,

      setProfile: (profile) => set({ profile }),

      updateProfile: (updatedProfile) =>
        set((state) => ({
          profile: state.profile
            ? { ...state.profile, ...updatedProfile }
            : null,
        })),

      clearProfile: () => set({ profile: null }),
    }),
    {
      name: "baladsho-user-profile",
    },
  ),
);

export default useUserProfileStore;
