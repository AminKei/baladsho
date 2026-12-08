import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  AccountType,
  AuthSession,
  AuthStatus,
} from "../types/auth.types";

import type {
  AuthStoreState,
} from "../interfaces/auth-store.interfaces";

const initialState = {
  userSession: null,
  teacherSession: null,
  userStatus: "unauthenticated" as AuthStatus,
  teacherStatus: "unauthenticated" as AuthStatus,
};

const useAuthStore = create<AuthStoreState>()(
  persist(
    (set) => ({
      ...initialState,

      setSession: (accountType, session) => {
        if (accountType === "user") {
          set({
            userSession: session,
            userStatus: "authenticated",
          });

          return;
        }

        set({
          teacherSession: session,
          teacherStatus: "authenticated",
        });
      },

      clearSession: (accountType) => {
        if (accountType === "user") {
          set({
            userSession: null,
            userStatus: "unauthenticated",
          });

          return;
        }

        set({
          teacherSession: null,
          teacherStatus: "unauthenticated",
        });
      },

      clearAllSessions: () => {
        set(initialState);
      },
    }),
    {
      name: "baladsho-auth-storage",
      partialize: (state) => ({
        userSession: state.userSession,
        teacherSession: state.teacherSession,
        userStatus: state.userStatus,
        teacherStatus: state.teacherStatus,
      }),
    },
  ),
);

export default useAuthStore;