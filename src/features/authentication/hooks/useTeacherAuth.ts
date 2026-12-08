import useAuthStore from "../store/auth.store";

export function useTeacherAuth() {
  const session = useAuthStore((state) => state.teacherSession);
  const status = useAuthStore((state) => state.teacherStatus);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  return {
    session,
    status,
    isAuthenticated: Boolean(session),
    login: (newSession: Parameters<typeof setSession>[1]) =>
      setSession("teacher", newSession),
    logout: () => clearSession("teacher"),
  };
}