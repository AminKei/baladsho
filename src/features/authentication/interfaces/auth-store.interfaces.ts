import type {
  AccountType,
  AuthSession,
  AuthStatus,
} from "../types/auth.types";

export interface AuthStoreState {
  userSession: AuthSession | null;
  teacherSession: AuthSession | null;

  userStatus: AuthStatus;
  teacherStatus: AuthStatus;

  setSession: (
    accountType: AccountType,
    session: AuthSession,
  ) => void;

  clearSession: (accountType: AccountType) => void;
  clearAllSessions: () => void;
}