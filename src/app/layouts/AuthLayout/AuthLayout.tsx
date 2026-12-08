import MobileContainer from "@/components/common/MobileContainer/MobileContainer";
import { Outlet } from "react-router-dom";


function AuthLayout() {
  return (
    <MobileContainer>
      <main className="auth-layout">
        <Outlet />
      </main>
    </MobileContainer>
  );
}

export default AuthLayout;