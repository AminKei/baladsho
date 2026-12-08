import { useState } from "react";
import { Outlet } from "react-router-dom";

import MobileContainer from "@/components/common/MobileContainer/MobileContainer";
import AppHeader from "@/components/common/AppHeader/AppHeader";
import AppDrawer from "@/components/common/AppDrawer/AppDrawer";
import BottomNavigation from "@/components/common/BottomNavigation/BottomNavigation";

import "./MainLayout.css";

function MainLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <MobileContainer>
      <AppHeader onMenuClick={() => setDrawerOpen(true)} />

      <AppDrawer
        container={null}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

      <main className="main-layout__content">
        <Outlet />
      </main>

      <BottomNavigation />
    </MobileContainer>
  );
}

export default MainLayout;