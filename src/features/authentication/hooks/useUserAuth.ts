import useAuthStore from "../store/auth.store";

export function useUserAuth() {
  const session = useAuthStore((state) => state.userSession);
  const status = useAuthStore((state) => state.userStatus);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  return {
    session,
    status,
    isAuthenticated: Boolean(session),
    login: (newSession: Parameters<typeof setSession>[1]) =>
      setSession("user", newSession),
    logout: () => clearSession("user"),
  };
}