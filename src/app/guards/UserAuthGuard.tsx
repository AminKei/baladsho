import { Navigate, Outlet } from "react-router-dom";

import { useUserAuth } from "@/features/authentication/hooks/useUserAuth";
import { ROUTES } from "@/app/router/paths";

function UserAuthGuard() {
  const { isAuthenticated } = useUserAuth();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.USER_LOGIN} replace />;
  }

  return <Outlet />;
}

export default UserAuthGuard;