import { Navigate, Outlet } from "react-router-dom";

import { useTeacherAuth } from "@/features/authentication/hooks/useTeacherAuth";
import { ROUTES } from "@/app/router/paths";

function TeacherAuthGuard() {
  const { isAuthenticated } = useTeacherAuth();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.TEACHER_LOGIN} replace />;
  }

  return <Outlet />;
}

export default TeacherAuthGuard;